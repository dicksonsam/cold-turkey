(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var Eo=1e3,el=1001,tl=1002,fl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,N=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,I=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,L(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:z,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new H,pn=new dn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new U,hn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:I,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=yt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new H,er=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=el,i=el,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x-=Math.floor(e.x);break;case el:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y-=Math.floor(e.y);break;case el:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fl,this.minFilter=fl,this.wrapR=el,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ar=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fl,this.minFilter=fl,this.wrapR=el,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new H,cr=new or,lr=new H(0,0,0),ur=new H(1,1,1),dr=new H,fr=new H,pr=new H,mr=new or,hr=new dn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new H,br=new dn,xr=new or,Sr=new H,Cr=new H,wr=new H,Tr=new dn,Er=new H(1,0,0),ei=new H(0,1,0),ti=new H(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new gr,r=new dn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new U}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new H(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=an(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=fi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return _n.workingToColorSpace(gi.copy(this),e),Math.round(z(gi.r*255,0,255))*65536+Math.round(z(gi.g*255,0,255))*256+Math.round(z(gi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=mt){_n.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=on(pi.h,mi.h,t),r=on(pi.s,mi.s,t),i=on(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new W;W.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new H,bi=new H,xi=new H,Si=new H,Ci=new H,wi=new H,Ti=new H,Ei=new H,ea=new H,ta=new H,na=new tr,ra=new tr,ia=new tr,aa=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new H,new H,new H,new H,new H,new H,new H,new H],ca=new H,la=new oa,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,_a=new H,va=new H,ya=new H,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new H,Ca=new V,wa=0,Ta=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new oa,no=new H,ro=new H,io=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new or,so=new ci,co=new H,lo=new oa,uo=new oa,fo=new H,po=new H,mo=new H,ho=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=new H,_o=new H,vo=new U,yo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(_o.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(go),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bo=0,xo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},So=new H,Co=new H,wo=new H,To=new H,e=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,So)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=So.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(So.copy(this.origin).addScaledVector(this.direction,t),So.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Co.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Co);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=To.dot(this.direction),s=-To.dot(wo),c=To.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Co).addScaledVector(wo,d),f}intersectSphere(e,t){if(e.radius<0)return null;So.subVectors(e.center,this.origin);let n=So.dot(this.direction),r=So.dot(So)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,So)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,N=ee-re*k,se=te-j*A,ce=ne-re*A,le=se*N-ce*oe,ue=ae*ce-M*se,de=oe*M-N*ae;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ie*(le*D+ue*k+de*A);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ts=new or,ns=new e,rs=new io,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new H,us=new H,ds=new V,fs=new V,ps=new V,ms=new tr,hs=new tr,gs=new H,_s=new H,K=class extends ci{constructor(e=new ho,t=new es){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ms.fromBufferAttribute(a[e],t),o?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(n),r))}n.add(hs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(i),ns.copy(e.ray).recast(e.near),rs.containsPoint(ns.origin)===!1&&(ns.intersectSphere(rs,is)===null||ns.origin.distanceToSquared(is)>(e.far-e.near)**2)||(ts.copy(i).invert(),ns.copy(e.ray).applyMatrix4(ts),(n.boundingBox===null||ns.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,as),e.getVertexAttribute(`position`,c,os),e.getVertexAttribute(`position`,l,ss);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}(e,t,n,r,as,os,ss,gs);if(u){let t=new H;aa.getBarycoord(gs,as,os,ss,t),i&&(e.getVertexAttribute(`uv`,s,ds),e.getVertexAttribute(`uv`,c,fs),e.getVertexAttribute(`uv`,l,ps),u.uv=new V().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ds),e.getVertexAttribute(`uv1`,c,fs),e.getVertexAttribute(`uv1`,l,ps),u.uv1=new V().addScaledVector(ds,t.x).addScaledVector(fs,t.y).addScaledVector(ps,t.z)),o&&(e.getVertexAttribute(`normal`,s,cs),e.getVertexAttribute(`normal`,c,ls),e.getVertexAttribute(`normal`,l,us),u.normal=new H().addScaledVector(cs,t.x).addScaledVector(ls,t.y).addScaledVector(us,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};aa.getNormal(as,os,ss,n.normal),u.face=n,u.barycoord=t}return u}var ys=class extends er{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fl,l=fl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new or,Ss=new or,Cs=[],ws=new oa,Ts=new or,Es=new K,ec=new io,tc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ts)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ws.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ws)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ec.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xs),Ss.multiplyMatrices(n,xs),Es.matrixWorld=Ss,Es.raycast(e,Cs);for(let e=0,n=Cs.length;e<n;e++){let n=Cs[e];n.instanceId=i,n.object=this,t.push(n)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nc=new io,rc=new V(.5,.5),ic=new H,ac=class{constructor(e=new yo,t=new yo,n=new yo,r=new yo,i=new yo,a=new yo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nc)}intersectsSprite(e){return nc.center.set(0,0,0),nc.radius=.7071067811865476+rc.distanceTo(e.center),nc.applyMatrix4(e.matrixWorld),this.intersectsSphere(nc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new or,sc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ac),n[e].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ac),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cc=class extends xo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lc=new or,uc=new e,dc=new io,fc=new H,pc=class extends ci{constructor(e=new ho,t=new cc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),dc.radius+=i,e.ray.intersectsSphere(dc)===!1)return;lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fc.fromBufferAttribute(l,n),mc(fc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fc.fromBufferAttribute(l,a),mc(fc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=uc.distanceSqToPoint(e);if(s<n){let n=new H;uc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hc=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends er{constructor(e,t,n=m,r,i,a,o=fl,s=fl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_c=class extends gc{constructor(e,t=m,n=301,r,i,a=fl,o=fl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vc=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yc=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bc=class e extends ho{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xc=class e extends ho{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sc=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends Sc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new or;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ec=class extends Tc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends Ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nl=new H,rl=new H,il=new n,al=new n,ol=new n,sl=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(rl.subVectors(n[0],n[1]).add(n[0]),s=rl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(nl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),il.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),al.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ol.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(il.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),al.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ol.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(il.calc(o),al.calc(o),ol.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ll(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ul(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var dl=class extends Tc{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends Tc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y),ul(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Tc{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tc{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Tc{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Tc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y),ll(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Tc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(cl(a,o.x,s.x,c.x,l.x),cl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:sl,CubicBezierCurve:dl,CubicBezierCurve3:r,EllipseCurve:Ec,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:_l}),yl=class extends Tc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},bl=class extends yl{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pl(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hl(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dl(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _l([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ec(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends bl{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bl().fromJSON(n))}return this}};function Sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(su(o))}i.sort(ru);for(let e=0;e<i.length;e++)n=iu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tl(a,o,n,s,c,l,0),o}function Cl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=vu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=vu(i/r|0,e[i],e[i+1],a);return a&&fu(a,a.next)&&(yu(a),a=a.next),a}function wl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fu(n,n.next)||du(n.prev,n,n.next)===0)){if(yu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ou(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?eu(e,r,i,a):El(e))t.push(c.i,e.i,l.i),yu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tu(wl(e),t),Tl(e,t,n,r,i,a,2)):o===2&&nu(e,t,n,r,i,a):Tl(wl(e),t,n,r,i,a,1);break}}}function El(e){let t=e.prev,n=e.next;if(du(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&lu(r,o,i,s,a,c,p.x,p.y)&&du(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eu(e,t,n,r){let i=e.prev,a=e.next;if(du(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ou(f,p,t,n,r),_=ou(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&lu(o,l,s,u,c,d,v.x,v.y)&&du(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&lu(o,l,s,u,c,d,y.x,y.y)&&du(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&lu(o,l,s,u,c,d,v.x,v.y)&&du(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&lu(o,l,s,u,c,d,y.x,y.y)&&du(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fu(r,i)&&pu(r,n,n.next,i)&&gu(r,i)&&gu(i,r)&&(t.push(r.i,n.i,i.i),yu(n),yu(n.next),n=e=i),n=n.next}while(n!==e);return wl(n)}function nu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&uu(o,e)){let s=_u(o,e);o=wl(o,o.next),s=wl(s,s.next),Tl(o,t,n,r,i,a,0),Tl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ru(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function iu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fu(e,n))return n;do{if(fu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&cu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&au(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=_u(n,e);return wl(r,r.next),wl(n,n.next)}function au(e,t){return du(e.prev,e,t.prev)<0&&du(t.next,e,e.next)<0}function ou(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function su(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function cu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function lu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&cu(e,t,n,r,i,a,o,s)}function uu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&pu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(gu(e,t)&&gu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(du(e.prev,e,t.prev)||du(e,t.prev,t))||fu(e,t)&&du(e.prev,e,e.next)>0&&du(t.prev,t,t.next)>0)}function du(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fu(e,t){return e.x===t.x&&e.y===t.y}function pu(e,t,n,r){let i=hu(du(e,t,n)),a=hu(du(e,t,r)),o=hu(du(n,r,e)),s=hu(du(n,r,t));return!!(i!==a&&o!==s||i===0&&mu(e,n,t)||a===0&&mu(e,r,t)||o===0&&mu(n,e,r)||s===0&&mu(n,t,r))}function mu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hu(e){return e>0?1:e<0?-1:0}function gu(e,t){return du(e.prev,e,e.next)<0?du(e,t,e.next)>=0&&du(e,e.prev,t)>=0:du(e,t,e.prev)<0||du(e,e.next,t)<0}function _u(e,t){let n=bu(e.i,e.x,e.y),r=bu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function vu(e,t,n,r){let i=bu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function yu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function bu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var xu=class{static triangulate(e,t,n=2){return Sl(e,t,n)}},Su=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cu(e),wu(n,e);let a=e.length;t.forEach(Cu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wu(n,t[e]);let o=xu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tu=class e extends ho{constructor(e=new xl([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Eu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Su.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Su.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let re;if(p===0)re=Su.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=Su.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];N(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];N(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];N(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];N(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function N(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vl[i.type]().fromJSON(i)),new e(r,t.options)}},Eu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},ed=class e extends wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},td=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nd=class e extends ho{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},rd=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},id=class e extends wc{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ad=class e extends ho{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},od=class e extends ho{constructor(e=new gl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ld(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ld(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cd(e){let t={};for(let n=0;n<e.length;n++){let r=sd(e[n]);for(let e in r)t[e]=r[e]}return t}function ld(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ud(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var dd={clone:sd,merge:cd},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,md=class extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hd=class extends md{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gd=class extends xo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_d=class extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vd=class extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sd=class extends xd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Td=class extends xd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tf(n,t,g,y,r);i[p]=Ed(x,o,_,b,m)}return i}};function Ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ef(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ef(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yd(t,this.TimeBufferType),this.values=yd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yd(e.times,Array),values:yd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bd(e.settings)&&(n.settings={inTangents:yd(e.settings.inTangents,Array),outTangents:yd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bd(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nf.prototype.ValueTypeName=``,nf.prototype.TimeBufferType=Float32Array,nf.prototype.ValueBufferType=Float32Array,nf.prototype.DefaultInterpolation=ct;var of=class extends nf{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`bool`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=st,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`color`;var cf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`number`;var lf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},uf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}};uf.prototype.ValueTypeName=`quaternion`,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends nf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`string`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=st,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`vector`;var pf=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mf=class extends pf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new or,gf=new H,_f=new H,vf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new or,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yf=new H,bf=new dn,xf=new H,Sf=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cf=new H,wf=new V,Tf=new V,Ef=class extends Sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z),Cf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ep=class extends vf{constructor(){super(new Ef(90,1,.5,500)),this.isPointLightShadow=!0}},tp=class extends pf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},np=class extends Sf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rp=class extends vf{constructor(){super(new np(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ip=class extends pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ap=-90,op=1,sp=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ef(ap,op,e,t);r.layers=this.layers,this.add(r);let i=new Ef(ap,op,e,t);i.layers=this.layers,this.add(i);let a=new Ef(ap,op,e,t);a.layers=this.layers,this.add(a);let o=new Ef(ap,op,e,t);o.layers=this.layers,this.add(o);let s=new Ef(ap,op,e,t);s.layers=this.layers,this.add(s);let c=new Ef(ap,op,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cp=class extends Ef{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=up.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function up(){this._document.hidden===!1&&this.reset()}var dp=RegExp(`[\\[\\]\\.:\\/]`,`g`),fp=`[^\\[\\]\\.:\\/]`,pp=`((?:WC+[\\/:])*)`.replace(`WC`,fp),mp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fp),hp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fp),gp=RegExp(`^`+pp+`([^\\[\\]:\\/]+)?`+mp+hp+`$`),_p=[`material`,`materials`,`bones`,`map`],vp=[`__proto__`,`constructor`,`prototype`],yp=class{constructor(e,t,n){let r=n||bp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dp,``)}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_p.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vp.includes(r)||vp.includes(n.objectIndex)||vp.includes(i)||vp.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function xp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case N:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}bp.Composite=yp,bp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bp.prototype.GetterByBindingType=[bp.prototype._getValue_direct,bp.prototype._getValue_array,bp.prototype._getValue_arrayElement,bp.prototype._getValue_toArray],bp.prototype.SetterByBindingTypeAndVersioning=[[bp.prototype._setValue_direct,bp.prototype._setValue_direct_setNeedsUpdate,bp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_array,bp.prototype._setValue_array_setNeedsUpdate,bp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_arrayElement,bp.prototype._setValue_arrayElement_setNeedsUpdate,bp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_fromArray,bp.prototype._setValue_fromArray_setNeedsUpdate,bp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},wp=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yc(5,5,5),i=new md({name:`CubemapFromEquirect`,uniforms:sd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new sp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sp(1,10,null),this._boxMesh=new K(new yc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ep(e,t,n){return new wp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function em(e,t,n){return new md({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tm(e){return em(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function nm(e){return em(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rm=256,im=256,am=512,om=class{constructor(e){this._cubeMapGenerator=new Tp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),rm),s=Math.min(2*a,im),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ep(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=em(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),im),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ep(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},sm={basic:{uniforms:cd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:cd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:cd([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:cd([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:cd([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:cd([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:cd([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:cd([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:cd([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:cd([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:cd([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:cd([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:cd([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};sm.physical={uniforms:cd([sm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var cm={r:0,b:0,g:0},lm=new or,um=new U;um.set(-1,0,0,0,1,0,0,0,1);function dm(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new om(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cm,ud(e)),n.buffers.color.setClear(cm.r,cm.g,cm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new yc(1,1,1),new md({name:`BackgroundCubeMaterial`,uniforms:sd(sm.backgroundCube.uniforms),vertexShader:sm.backgroundCube.vertexShader,fragmentShader:sm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(um),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==I,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new td(2,2),new md({name:`BackgroundMaterial`,uniforms:sd(sm.background.uniforms),vertexShader:sm.background.vertexShader,fragmentShader:sm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==I,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yo,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gm=256,_m=3,vm=20,ym=256,bm=16,xm=3,Sm=new H,Cm=new W,wm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cm));let h=new sp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ep(e,!1,!1),n=Math.log2(e)-_m;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ep(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=em(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ym}u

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
	`),this._integrationMaterial=em(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ym*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=em(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Tm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Em(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function rh(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ir(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ih(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ah={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oh(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new np(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ah[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sh=new er,ch=new gc(1,1),lh=new _c(1),uh=new ir,dh=new ar,fh=new hc,ph=[],mh=[],hh=new Float32Array(16),gh=new Float32Array(9),_h=new Float32Array(4);function vh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ph[i];if(a===void 0&&(a=new Float32Array(i),ph[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xh(e,t){let n=mh[t];n===void 0&&(n=new Int32Array(t),mh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2fv(this.addr,t),bh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yh(n,t))return;e.uniform3fv(this.addr,t),bh(n,t)}}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4fv(this.addr,t),bh(n,t)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;_h.set(r),e.uniformMatrix2fv(this.addr,!1,_h),bh(n,r)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;gh.set(r),e.uniformMatrix3fv(this.addr,!1,gh),bh(n,r)}}function tg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bh(n,t)}else{if(yh(n,r))return;hh.set(r),e.uniformMatrix4fv(this.addr,!1,hh),bh(n,r)}}function ng(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2iv(this.addr,t),bh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yh(n,t))return;e.uniform3iv(this.addr,t),bh(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4iv(this.addr,t),bh(n,t)}}function og(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yh(n,t))return;e.uniform2uiv(this.addr,t),bh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yh(n,t))return;e.uniform3uiv(this.addr,t),bh(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yh(n,t))return;e.uniform4uiv(this.addr,t),bh(n,t)}}function ug(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ug(ch):sh,n.setTexture2D(t||a,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dh,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ug(lh):fh,n.setTextureCube(t||a,i)}function mg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uh,i)}function hg(e,t){e.uniform1fv(this.addr,t)}function gg(e,t){let n=vh(t,this.size,2);e.uniform2fv(this.addr,n)}function _g(e,t){let n=vh(t,this.size,3);e.uniform3fv(this.addr,n)}function vg(e,t){let n=vh(t,this.size,4);e.uniform4fv(this.addr,n)}function yg(e,t){let n=vh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bg(e,t){let n=vh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xg(e,t){let n=vh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sg(e,t){e.uniform1iv(this.addr,t)}function Cg(e,t){e.uniform2iv(this.addr,t)}function wg(e,t){e.uniform3iv(this.addr,t)}function Tg(e,t){e.uniform4iv(this.addr,t)}function Eg(e,t){e.uniform1uiv(this.addr,t)}function e_(e,t){e.uniform2uiv(this.addr,t)}function t_(e,t){e.uniform3uiv(this.addr,t)}function n_(e,t){e.uniform4uiv(this.addr,t)}function r_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i),o;yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ug(ch):sh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i);yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dh,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i),o;yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ug(lh):fh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=xh(n,i);yh(r,a)||(e.uniform1iv(this.addr,a),bh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uh,a[e])}var s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Sh;case 35664:return Ch;case 35665:return wh;case 35666:return Th;case 35674:return Eh;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return rg;case 35668:case 35672:return ig;case 35669:case 35673:return ag;case 5125:return og;case 36294:return sg;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}(t.type)}},c_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}(t.type)}},l_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u_=/(\w+)(\])?(\[|\.)?/g;function d_(e,t){e.seq.push(t),e.map[t.id]=t}function f_(e,t,n){let r=e.name,i=r.length;for(u_.lastIndex=0;;){let a=u_.exec(r),o=u_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d_(n,l===void 0?new s_(s,e,t):new c_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l_(s),d_(n,e)),n=e}}}var p_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h_=37297,g_=0,__=new U;function v_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b_=new H;function x_(e){return e!==``}function S_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function T_(e){return e.replace(w_,E_)}function E_(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T_(n)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t1(e){return e.replace(e1,n1)}function n1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function r1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var i1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},a1={302:`ENVMAP_MODE_REFRACTION`},o1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function s1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return i1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:a1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:o1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x_).join(`
`)).length>0&&(g+=`
`)):(h=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x_).join(`
`),g=[r1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y_[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(__,_n.workingColorSpace,e);let t=`mat3( ${__.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(b_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b_.x.toFixed(4)}, ${b_.y.toFixed(4)}, ${b_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x_).join(`
`)),o=T_(o),o=S_(o,n),o=C_(o,n),s=T_(s),s=S_(s,n),s=C_(s,n),o=t1(o),s=t1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m_(i,i.VERTEX_SHADER,v),x=m_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v_(i,b,`vertex`),n=v_(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var c1=0,l1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new u1(e),t.set(e,n)),n}},u1=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function d1(e,t,n,r,i,a){let o=new _r,s=new l1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,N=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?pt.length-1:null,envMapSize:M?pt[0].width:null,aoMap:oe,lightMap:N,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sm[t];n=dd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new s1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function f1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function p1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||p1),r.length>1&&r.sort(t||m1),i.length>1&&i.sort(t||m1)}}}function g1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new h1,e.set(t,[i])):n>=r.length?(i=new h1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var v1=0;function y1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function b1(e){let t=new _1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new or,o=new or;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(y1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=v1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function x1(e){let t=new b1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function S1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new x1(e),t.set(n,[a])):r>=i.length?(a=new x1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,T1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],E1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],e0=new or,t0=new H,n0=new H;function r0(e,t,n){let r=new ac,i=new V,a=new V,s=new tr,c=new _d,l=new vd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new md({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:C1,fragmentShader:w1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ho;v.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new K(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new rr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new gc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=fl,f.map.depthTexture.magFilter=fl}else u.isPointLight?(f.map=new wp(i.x),f.map.depthTexture=new _c(i.x,m)):(f.map=new rr(i.x,i.y),f.map.depthTexture=new gc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=fl,f.map.depthTexture.magFilter=fl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t0.setFromMatrixPosition(u.matrixWorld),e.position.copy(t0),n0.copy(e.position),n0.add(T1[t]),e.up.copy(E1[t]),e.lookAt(n0),e.updateMatrixWorld(),n.makeTranslation(-t0.x,-t0.y,-t0.z),e0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(e0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i0(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new tr().fromArray(re),M=new tr().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new V,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[Eo]:e.REPEAT,[el]:e.CLAMP_TO_EDGE,[tl]:e.MIRRORED_REPEAT},ce={[fl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=fl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:fl),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=xp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=xp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function o0(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c0=`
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

}`,l0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new md({vertexShader:s0,fragmentShader:c0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new td(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u0=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new l0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,ee=null,k=null,te=new Ef;te.viewport=new tr;let ne=new Ef;ne.viewport=new tr;let A=[te,ne],j=new cp,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new gc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;N(j,i);for(let e=0;e<a.length;e++)N(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new Sp;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new Ef,o.layers.enable(n),o.viewport=new tr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new vc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},d0=new or,f0=new U;f0.set(-1,0,0,0,1,0,0,0,1);function p0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ud(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g0=null,_0=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,N=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new tr,ge=new tr,_e=null,ve=new W(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new tr(0,0,be,xe),Ee=new tr(0,0,be,xe),et=!1,tt=new ac,nt=new sc,rt=!1,it=!1,at=new or,ot=new H,st=new tr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,z,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,V,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new Em(P),ft.init(),sn=new o0(P,ft),pt=new mm(P,ft,e,sn),F=new i0(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new nh(P),I=new f1,gt=new a0(P,ft,F,I,pt,sn,ht),_t=new Tm(M),bt=new Cp(P),cn=new fm(P,bt),St=new eh(P,bt,ht,cn),Ct=new ih(P,St,bt,cn,ht),z=new rh(P,pt,gt),tn=new hm(I),wt=new d1(M,_t,ft,pt,cn,tn),Tt=new p0(M,I),Et=new g1,en=new S1(ft),rn=new dm(M,_t,F,Ct,S,u),nn=new r0(M,Ct,pt),ln=new m0(P,ht,pt,F),an=new pm(P,ft,ht),on=new th(P,ft,ht),ht.programs=wt.programs,M.capabilities=pt,M.extensions=ft,M.properties=I,M.renderLists=Et,M.shadowMap=nn,M.state=F,M.info=ht}C!==1009&&(ae=new oh(C,t.width,t.height,s,r,i));let B=new u0(M,P);function V(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),oe=!0}function dn(){xt(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function fn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function U(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=B,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){B.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),ae!==null&&ae.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),Ct.dispose(),St.dispose(),cn.dispose(),ln.dispose(),wt.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,hn),B.removeEventListener(`sessionend`,gn),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?M.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===wn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&z.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(g0===null&&(g0=new ys(h0,16,16,ee,g),g0.name=`DFG_LUT`,g0.minFilter=o,g0.magFilter=o,g0.wrapS=el,g0.wrapT=el,g0.generateMipmaps=!1,g0.needsUpdate=!0),g0)),E){if(O.setValue(P,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Tt.refreshFogUniforms(k,a),Tt.refreshMaterialUniforms(k,r,Se,xe,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}p_.upload(P,En(b),k,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p_.upload(P,En(b),k,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let _,v=an;if(l!==null&&(_=bt.get(l),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?bt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),j=en.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),N!==null&&N.updateLights(j.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),N!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];U(o,n,t,e),r.add(o)}else U(i,n,t,e),r.add(i)}}),j=ie.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){vn.stop()}function gn(){vn.start()}let vn=new Sp;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=Ct.update(e),a=e.material;a.visible&&A.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,st.z,s,t)}}else a.visible&&A.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&tn.setGlobalState(M.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ve),(ye=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),lt&&rn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&tn.setGlobalState(M.clippingPlanes,r),Sn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=wt.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){mn=e,B.setAnimationLoop(e),e===null?vn.stop():vn.start()},B.addEventListener(`sessionstart`,hn),B.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;N!==null&&N.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=ae!==null&&(fe===null||n)&&ae.begin(M,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,fe),j=en.get(e,ie.length),j.init(t),j.state.textureUnits=gt.getTextureUnits(),ie.push(j),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,vt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),A=Et.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,M.sortObjects)}yn(e,t,0,M.sortObjects),A.finish(),N!==null&&N.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(Ce,we),(lt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&rn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(A,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),lt&&rn.render(e),bn(A,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),pe=-1,me=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],gt.setTextureUnits(j.state.textureUnits),rt===!0&&tn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}},v0={menu:{tempo:104,bar:3,feel:`gentle`,tune:`G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1.5 G4:.5 E4:1 G4:1.5 F4:.5 D4:1 C4:3 -:3`,chords:`C C C C G G C C F F C C F F C C G G C C C G C C`},jolly:{tempo:196,bar:4,feel:`jolly`,tune:`E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:1 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:1 G4:1 G4:1 F4:1 D4:1 C4:4 G3:1 E4:1 D4:1 C4:1 G3:4 G3:1 E4:1 D4:1 C4:1 A3:4 A3:1 F4:1 E4:1 D4:1 B3:4 G4:1 G4:1 F4:1 D4:1 E4:4`,chords:`C C C C F C D G C C C C F C G C C C C F F G G C`},hall:{tempo:184,bar:4,feel:`jolly`,tune:`G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2`,chords:`C C G C C C G C G C G G C C F C`},dark:{tempo:160,bar:4,feel:`dark`,tune:`-:3 E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3 B4:1 C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 E4:1 F#4:1 G4:1 A4:2 G4:1 A4:1 B4:2 C5:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:2 G4:.5 F#4:.5 E4:1 A4:2 G4:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1 A4:1 G4:1 F#4:1 E4:3 -:1`,chords:`Em Em G Am B Em G Am B Am G Em D G Em Em D G B Em`},boss:{tempo:208,bar:3,feel:`fury`,tune:`G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1 B5:1 A5:.5 B5:.5 G5:1 B5:1 A5:.5 B5:.5 G5:1 B5:1 A5:.5 B5:.5 G5:1 B5:1 A5:.5 B5:.5 G5:1 E6:.5 E6:.5 D6:.5 C6:.5 B5:.5 B5:.5 A5:.5 A5:.5 B5:.5 C6:.5 B5:1 E5:.5 E5:.5 F#5:.5 G5:.5 F#5:1 E5:.5 E5:.5 F#5:.5 G5:.5 F#5:1 B4:.5 C#5:.5 D#5:.5 E5:.5 F#5:.5 G5:.5 A5:.5 B5:.5 A5:1 G5:1 B4:.5 C#5:.5 D#5:.5 E5:.5 F#5:.5 G5:.5 A5:.5 B5:.5 A5:1 G5:1 G5:1 F#5:.5 G5:.5 E5:1 G5:1 F#5:.5 G5:.5 E5:1`,chords:`Em D C B Em D C B G D C B Am Em B Em B Am B Am Em Em`},midnight:{tempo:172,bar:4,feel:`jolly`,tune:`-:3 G4:1 C5:1.5 C5:.5 C5:1 E5:1 D5:1.5 C5:.5 D5:1 E5:1 C5:1.5 C5:.5 E5:1 G5:1 A5:3 A5:1 G5:1.5 E5:.5 E5:1 C5:1 D5:1.5 C5:.5 D5:1 E5:1 C5:1.5 A4:.5 A4:1 G4:1 C5:3 A5:1 G5:1.5 E5:.5 E5:1 C5:1 D5:1.5 C5:.5 D5:1 A5:1 G5:1.5 E5:.5 E5:1 G5:1 A5:3 C6:1 G5:1.5 E5:.5 E5:1 C5:1 D5:1.5 C5:.5 D5:1 E5:1 C5:1.5 A4:.5 A4:1 G4:1 C5:4`,chords:`C C G C F C G F C C G C F C G F C`},victory:{tempo:176,bar:3,feel:`jolly`,tune:`-:2 G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2 G4:1 C5:1 C5:1 C5:1 B4:2 B4:1 C5:1 B4:1 A4:1 G4:2 D5:1 E5:1 D5:1 C5:1 G5:1 G4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2`,chords:`C C F D G E Am G C C G D G C G G C`}},y0={C:[48,52,55],D:[50,54,57],E:[52,56,59],F:[53,57,60],G:[43,47,50],Am:[45,48,52],Em:[40,43,47],B:[47,51,54]},b0={C:0,D:2,E:4,F:5,G:7,A:9,B:11},x0=e=>{let t=+!!e.includes(`#`);return b0[e[0]]+t+(Number(e[e.length-1])+1)*12},S0=e=>440*2**((e-69)/12),C0=class{sound;enabled=!0;intensity=0;song=null;id=null;notes=[];length=0;beat=0;when=0;bus=null;echo=[];timer=0;snap;constructor(e){this.sound=e}play(e){if(this.id===e&&this.song||(this.id=e,this.stop(),!e))return;this.song=v0[e];let{notes:t,beats:n}=function(e){let t=0;return{notes:e.split(` `).map(e=>{let[n,r]=e.split(`:`),i={beat:t,midi:n===`-`?null:x0(n),beats:Number(r)};return t+=i.beats,i}),beats:t}}(this.song.tune);this.notes=t,this.length=Math.ceil(n/this.song.bar)*this.song.bar,this.beat=0,this.when=0,this.timer=window.setInterval(()=>this.schedule(),90)}stop(){clearInterval(this.timer),this.song=null;let{context:e}=this.sound;if(this.bus&&this.bus.context!==e&&(this.bus=null),this.bus&&e){let t=[this.bus,...this.echo];this.bus.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{for(let e of t)e.disconnect()},1500),this.bus=null}}schedule(){let{context:e}=this.sound;if(e&&e.state===`running`&&this.song){if(!this.enabled)this.bus&&this.bus.gain.setTargetAtTime(0,e.currentTime,.05),this.when=0;else{if(this.bus?.context!==e){this.when=0,this.bus=e.createGain(),this.bus.connect(this.sound.output);let t=e.createDelay(1);t.delayTime.value=.23;let n=e.createGain();n.gain.value=.26,this.bus.connect(t),t.connect(n),n.connect(t),n.connect(this.sound.output),this.echo=[t,n];let r=e.createGain();r.gain.value=.16,this.bus.connect(r).connect(this.sound.room),this.echo.push(r),this.snap=e.createBuffer(1,e.sampleRate*.3,e.sampleRate);let i=this.snap.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}for(this.bus.gain.setTargetAtTime(.85,e.currentTime,.1),this.when<e.currentTime&&(this.when=e.currentTime+.06);this.when<e.currentTime+.28;){let e=60/(this.song.tempo*(1+this.intensity*.16));this.half(this.when,e),this.when+=e/2,this.beat=(this.beat+.5)%this.length}}}}half(e,t){let n=this.song,{feel:r}=n;for(let n of this.notes)if(n.midi!==null&&n.beat>=this.beat-.001&&n.beat<this.beat+.499){let i=e+(n.beat-this.beat)*t;this.bell(i,n.midi+(r===`fury`?0:12),Math.max(.35,n.beats*t),r===`gentle`?.16:.13),r===`fury`&&this.saw(i,n.midi-12,n.beats*t*.9,.05),r===`dark`&&this.saw(i,n.midi-12,n.beats*t,.028)}let i=n.chords.split(` `),a=y0[i[Math.floor(this.beat/n.bar)%i.length]],o=this.beat%n.bar,s=this.beat%1==0;if(o===0&&this.strings(e,a,n.bar*t,r===`gentle`?.02:r===`jolly`?.013:.02),r===`gentle`){s&&this.pluck(e,a[o%3]+12,.9,.075),o===0&&this.pluck(e,a[0],1.6,.13);return}if(s){let t=o%2==0;if(this.bass(e,a[t?0:2]-(r===`jolly`?0:12),.3,.2),!t||n.bar===3)for(let t of a)this.pluck(e,t+12,.14,.04);this.jingle(e,t?.035:.06)}else this.jingle(e,.022);let c=r===`fury`?1:this.intensity;c>.25&&((o===0||s&&r===`fury`||o===2)&&this.kick(e,.32*c),s&&o%2==1&&this.snare(e,.13*c),r===`fury`&&this.saw(e,a[0]-12,t*.42,.085))}voice(e,t,n,r,i,a){let o=this.sound.context,s=o.createOscillator();s.type=t,s.frequency.value=n;let c=o.createGain();if(c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(i,e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+r),a){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,s.connect(e).connect(c)}else s.connect(c);c.connect(this.bus),s.start(e),s.stop(e+r+.02)}bell(e,t,n,r){let i=S0(t);this.voice(e,`sine`,i,n+.5,r),this.voice(e,`sine`,i*2.756,.32,r*.32),this.voice(e,`sine`,i*5.4,.1,r*.16)}saw(e,t,n,r){this.voice(e,`sawtooth`,S0(t),n,r,1500),this.voice(e,`sawtooth`,S0(t)*1.007,n,r,1500)}bass(e,t,n,r){this.voice(e,`triangle`,S0(t),n,r),this.voice(e,`sawtooth`,S0(t),n*.6,r*.3,900)}strings(e,t,n,r){let i=this.sound.context,a=i.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(r,e+n*.35),a.gain.linearRampToValueAtTime(1e-4,e+n*1.15);let o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1300,o.connect(a).connect(this.bus);for(let r of t)for(let t of[.996,1.005]){let a=i.createOscillator();a.type=`sawtooth`,a.frequency.value=S0(r+12)*t,a.connect(o),a.start(e),a.stop(e+n*1.2)}}pluck(e,t,n,r){this.voice(e,`triangle`,S0(t),n,r)}burst(e,t,n,r,i){let a=this.sound.context,o=a.createBufferSource();o.buffer=this.snap;let s=a.createBiquadFilter();s.type=t,s.frequency.value=n;let c=a.createGain();c.gain.setValueAtTime(i,e),c.gain.exponentialRampToValueAtTime(1e-4,e+r),o.connect(s).connect(c).connect(this.bus),o.start(e),o.stop(e+r)}jingle(e,t){this.burst(e,`highpass`,7800,.07,t),this.burst(e+.018,`highpass`,9500,.05,t*.6)}snare(e,t){this.burst(e,`bandpass`,1900,.13,t*1.5),this.burst(e,`highpass`,5200,.09,t*.5),this.voice(e,`triangle`,196,.08,t*.7)}kick(e,t){let n=this.sound.context,r=n.createOscillator();r.frequency.setValueAtTime(135,e),r.frequency.exponentialRampToValueAtTime(42,e+.12);let i=n.createGain();i.gain.setValueAtTime(t*1.5,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.18),r.connect(i).connect(this.bus),r.start(e),r.stop(e+.2)}};function w0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var T0=(e,t,n)=>t+(n-t)*e(),E0=(e,t)=>t[Math.floor(e()*t.length)];function ev(e,t){let n=Object.entries(t),r=n.reduce((e,[,t])=>e+t,0),i=e()*r;for(let[e,t]of n)if((i-=t)<0)return e;return n[n.length-1][0]}var tv=[`popper`,`double`,`repeater`,`tommy`,`longjohn`,`sprout`,`candy`,`fairy`],nv={pellets:1,spread:0,auto:!1,spinUp:0,zoom:1,pierce:1,splash:0,chain:0},rv={popper:{...nv,id:`popper`,name:`Grandad's Rifle`,blurb:`Older than Grandad. Still shoots straight.`,price:0,damage:10,magazine:6,reload:1.2,rate:2.6,kick:1.1},double:{...nv,id:`double`,name:`Double Trouble`,blurb:`Two barrels. Hard to miss up close.`,price:250,damage:6,pellets:9,spread:2.6,magazine:2,reload:1.35,rate:3.2,kick:3.2},repeater:{...nv,id:`repeater`,name:`Winter Repeater`,blurb:`Lever-action. One shot, one dinner.`,price:600,damage:28,magazine:8,reload:1.6,rate:2.8,kick:1.8},tommy:{...nv,id:`tommy`,name:`Tinsel Tommy`,blurb:`Hold the trigger and say Merry Christmas.`,price:1400,damage:11,spread:.9,magazine:40,reload:1.8,rate:10,auto:!0,kick:.5},longjohn:{...nv,id:`longjohn`,name:`Long John`,blurb:`Scoped. Goes through a whole row of turkeys.`,price:2200,damage:130,magazine:5,reload:2,rate:1.3,zoom:2.6,pierce:5,kick:4},sprout:{...nv,id:`sprout`,name:`Sprout Launcher`,blurb:`Finally, a use for Brussels sprouts.`,price:3200,damage:130,magazine:6,reload:1.9,rate:2,splash:5.5,kick:3},candy:{...nv,id:`candy`,name:`The Candy Cane`,blurb:`Six barrels of peppermint. No manners.`,price:6e3,damage:16,spread:1.3,magazine:120,reload:2.6,rate:18,auto:!0,spinUp:.35,kick:.35},fairy:{...nv,id:`fairy`,name:`Fairy Light Zapper`,blurb:`Lightning that jumps from bird to bird.`,price:1e4,damage:34,magazine:50,reload:1.9,rate:8,auto:!0,chain:3,kick:.3}};function iv(e,t,n=0){let r=rv[e];return{damage:r.damage*(1+.25*t),pellets:r.pellets,spread:r.spread*(1-.1*t),magazine:Math.round(r.magazine*(1+.2*t)),reload:r.reload*(1-.08*t)*(1-n),rate:r.rate}}function av(e,t){if(t>=3)return null;let n=Math.max(rv[e].price,300);return Math.round(n*[.4,.65,.95][t]/10)*10}var ov=44100,sv=class{low=0;band=0;high=0;a=0;b=0;g=0;k=1;set(e,t=.7){this.g=Math.tan(Math.PI*Math.min(ov*.45,Math.max(20,e))/ov),this.k=1/t}run(e){let t=e-this.b,n=(this.a+this.g*t)/(1+this.g*(this.g+this.k)),r=this.b+this.g*n;this.a=2*n-this.a,this.b=2*r-this.b,this.low=r,this.band=n*this.k,this.high=e-this.k*n-r}},cv=class{rng;data;constructor(e,t){this.rng=t,this.data=new Float32Array(Math.ceil(e*ov))}vary(e,t){return e+this.rng()*(t-e)}span(e,t){let n=Math.round(e*ov);return[n,Math.min(this.data.length,n+Math.ceil(t*ov))]}blast(e,t,n=0){let[r,i]=this.span(n,e*9);for(let n=r;n<i;n++){let i=(n-r)/ov/e;this.data[n]+=t*(1-i)*Math.exp(-i*.9)*Math.min(1,(n-r+1)/3)}return this}noise({at:e=0,attack:t=5e-4,decay:n,gain:r,type:i,from:a,to:o=a,glide:s=n,q:c=.7}){let[l,u]=this.span(e,t+n*7),d=new sv;for(let e=l;e<u;e++){let u=(e-l)/ov;(e-l)%16==0&&d.set(o+(a-o)*Math.exp(-u/s),c),d.run(this.rng()*2-1),this.data[e]+=d[i]*r*(u<t?u/t:Math.exp(-(u-t)/n))}return this}tone({at:e=0,attack:t=.001,decay:n,gain:r,from:i,to:a=i,glide:o=n}){let[s,c]=this.span(e,t+n*7),l=0;for(let e=s;e<c;e++){let c=(e-s)/ov;l+=(a+(i-a)*Math.exp(-c/o))/ov*Math.PI*2,this.data[e]+=Math.sin(l)*r*(c<t?c/t:Math.exp(-(c-t)/n))}return this}boom(e,t,n,r,i=0){return this.tone({at:i,from:e,to:t,glide:n*.25,decay:Math.min(.035,n*.35),gain:r*.75}),this.noise({at:i,decay:n*.8,gain:r*1.5,type:`low`,from:e*2.6,to:t*3,glide:n*.4}),this.noise({at:i,decay:n*.6,gain:r*.7,type:`band`,from:e*1.5,to:t*3.4,q:.8})}punch(e,t){return this.shape(n=>t+(1-t)*Math.exp(-((n/e)**1.5)))}ring(e,t,n=0){for(let[r,i,a]of e)this.tone({at:n,from:r,decay:i,gain:t*a,attack:7e-4});return this}clack(e,t,n=1,r=1){return this.noise({at:e,decay:.004,gain:t*1.1,type:`high`,from:2600*n}),this.noise({at:e,decay:.014,gain:t*.9,type:`band`,from:1500*n,q:2.2}),this.tone({at:e,from:420*n,to:230*n,decay:.012,gain:t*.5}),this.ring([[2140*n,.02*r,.3],[3370*n,.015*r,.24],[5230*n,.01*r,.14]],t*this.vary(.8,1.1),e)}scrape(e,t,n,r,i){return this.noise({at:e,attack:t*.5,decay:t*.22,gain:n,type:`band`,from:r,to:i,glide:t*.6,q:2.6})}voice({at:e=0,length:t,pitch:n,loud:r,formants:i,breath:a=.08,rough:o=.1,gain:s=1}){let[c,l]=this.span(e,t),u=i.map(()=>new sv),d=0,f=0,p=0;for(let e=c;e<l;e++){let l=(e-c)/(t*ov);(e-c)%32==0&&(i.forEach((e,t)=>u[t].set(e.at(l),e.q)),p+=(this.rng()*2-1-p)*.12);let m=n(l)*(1+f*o+p*o*.6)/ov;(d+=m)>=1&&(--d,f=this.rng()*2-1);let h=2*d-1;d<m?h-=-((d/m-1)**2):d>1-m&&(h-=((d-1)/m+1)**2),h+=(this.rng()*2-1)*a*(.5+d);let g=0;for(let e=0;e<u.length;e++)u[e].run(h),g+=u[e].band*i[e].gain;this.data[e]+=g*r(l)*s}return this}echo(e,t,n){let r=this.data.slice(),i=new sv;i.set(n);let a=Math.round(e*ov);for(let e=a;e<this.data.length;e++)i.run(r[e-a]),this.data[e]+=i.low*t;return this}drive(e){let t=Math.tanh(e);for(let n=0;n<this.data.length;n++)this.data[n]=Math.tanh(this.data[n]*e)/t;return this}shape(e){for(let t=0;t<this.data.length;t++)this.data[t]*=e(t/ov);return this}finish(e=.95){let{data:t}=this,n=new sv;n.set(32);let r=1e-6;for(let e=0;e<t.length;e++)n.run(t[e]),t[e]=n.high,r=Math.max(r,Math.abs(t[e]));let i=Math.min(t.length,Math.round(ov*.02));for(let n=0;n<t.length;n++)t[n]*=e/r*Math.min(1,(t.length-1-n)/i);return t}};function lv(e,t){let n=new cv(t.seconds,e),r=n.vary(.94,1.06),i=t.wave/1e3*r;n.blast(i,1.5).blast(i*3.2,.8,6e-4),t.crack&&(n.blast(16e-5,t.crack*1.6).noise({decay:.007,gain:t.crack*1.5,type:`high`,from:3200}),n.noise({at:n.vary(.004,.007),decay:.009,gain:t.crack*.7,type:`high`,from:2100}));let[a,o,s,c]=t.gas;n.noise({decay:s,gain:c,type:`low`,from:a*r,to:o,glide:s*.55}),n.noise({decay:s*.3,gain:c*.9,type:`low`,from:a*1.3});let[l,u,d]=t.body;n.noise({decay:u,gain:d,type:`band`,from:l*1.7*r,to:l,glide:u*.4,q:.9}),n.noise({decay:u*.6,gain:d*.6,type:`band`,from:l*2.9*r,to:l*2,q:1.2});let[f,p,m,h]=t.thump;n.boom(f*r,p,m,h),n.drive(t.drive).punch(t.wave*.016+.012,.62);let[g,_]=t.tail;n.noise({at:.012,attack:.02,decay:g,gain:_,type:`low`,from:1900,to:320,glide:g*.7});for(let[e,r,i]of t.echoes??[])n.echo(e*n.vary(.93,1.07),r,i);return n}var uv={popper:e=>lv(e,{seconds:.95,wave:.55,crack:1,gas:[8500,700,.05,1.5],body:[640,.055,1.3],thump:[230,78,.075,1.3],tail:[.16,.2],drive:2.6,echoes:[[.11,.14,1900],[.23,.08,1200]]}).clack(.17,.16,1.05).scrape(.18,.06,.1,1700,2500).clack(.27,.2,.9),double:e=>lv(e,{seconds:1.5,wave:1.5,crack:.35,gas:[5200,260,.12,2],body:[380,.12,1.7],thump:[170,44,.17,2],tail:[.3,.34],drive:3.4,echoes:[[.13,.2,1300],[.29,.12,800]]}),repeater:e=>lv(e,{seconds:1.15,wave:.85,crack:.8,gas:[7600,420,.075,1.8],body:[500,.08,1.5],thump:[205,58,.11,1.7],tail:[.22,.27],drive:3,echoes:[[.12,.17,1700],[.26,.1,1e3]]}).clack(.15,.2,.85,1.6).scrape(.155,.07,.12,1300,2100).clack(.255,.26,1.1,1.6),tommy:e=>lv(e,{seconds:.42,wave:.75,crack:.3,gas:[5600,620,.034,1.7],body:[560,.04,1.6],thump:[215,84,.05,1.5],tail:[.07,.14],drive:2.8}).clack(.043,.2,.8),longjohn:e=>lv(e,{seconds:3,wave:1.25,crack:1.5,gas:[9500,210,.15,2.2],body:[420,.15,1.8],thump:[185,36,.24,2.3],tail:[.55,.42],drive:3.8,echoes:[[.17,.26,1500],[.41,.2,900],[.83,.13,600]]}).clack(.42,.13,.8).scrape(.43,.09,.09,1200,1900).clack(.6,.16,.95),sprout:e=>lv(e,{seconds:.9,wave:2.4,crack:0,gas:[1700,260,.06,1.3],body:[310,.09,2.2],thump:[260,72,.13,2.4],tail:[.12,.2],drive:2.4,echoes:[[.14,.12,900]]}).ring([[176,.09,1],[352,.05,.5],[529,.035,.3]],.34,.002).clack(.2,.12,.7),candy:e=>lv(e,{seconds:.3,wave:.6,crack:.7,gas:[7200,760,.024,1.7],body:[690,.028,1.6],thump:[240,96,.036,1.5],tail:[.05,.12],drive:3}).ring([[1870,.012,.6],[2930,.01,.5]],.12,.02),fairy:e=>{let t=lv(e,{seconds:.7,wave:.5,crack:1.2,gas:[9e3,900,.03,1.4],body:[820,.035,1.2],thump:[260,80,.06,1.4],tail:[.08,.12],drive:2.6}),n=.008;for(;n<.24;){let e=1-n/.26;t.blast(12e-5,.5*e*t.vary(.4,1),n).noise({at:n,decay:.004,gain:.8*e,type:`high`,from:t.vary(2500,6e3)}),n+=t.vary(.004,.017)}return t.voice({length:.3,pitch:()=>100,loud:e=>(1-e)**2,formants:[{at:e=>3400-2300*e,q:3,gain:.6},{at:()=>1200,q:2,gain:.4}],breath:.5,rough:.3})}},dv=e=>t=>uv[e](t).finish(),fv=(e,t,n,r=0,i=1)=>e.ring([[t*.5,2.4*i,.5],[t,1.5*i,.8],[t*1.004,1.4*i,.4],[t*1.19,1.1*i,.55],[t*1.5,.8*i,.35],[t*2,.9*i,.7],[t*2.52,.4*i,.3],[t*3.01,.3*i,.25],[t*4.17,.16*i,.2],[t*5.43,.08*i,.15]],n,r),pv=(e,t,n,r=0,i=1)=>e.ring([[t,.42*i,1],[t*1.003,.38*i,.4],[t*2.756,.14*i,.36],[t*5.404,.05*i,.2]],n,r).noise({at:r,decay:.003,gain:n*.35,type:`high`,from:5e3});function mv(e,t,n){for(let r=0;r<9;r++){let r=e.vary(3300,7600);e.ring([[r,.06,1],[r*1.42,.04,.6]],n*e.vary(.1,.3),t+e.vary(0,.045))}e.noise({at:t,attack:.004,decay:.035,gain:n*.35,type:`high`,from:6500})}var hv=(e,t,n,r,i,a=1)=>{for(let[o,s]of[[1,.997],[1,1.004],[.5,1]])e.voice({at:n,length:r,gain:i*(o===1?1:.7),rough:.006,breath:.03,pitch:e=>t*o*s*(1+(a-1)*e**2)*(1+.007*Math.sin(e*r*34)*Math.min(1,e*r*3)),loud:e=>Math.min(1,e*r/.025)*Math.min(1,(1-e)*6)*(.75+.25*Math.exp(-e*6)),formants:[{at:e=>t*o*(1.4+1.2*Math.min(1,e*r*14)),q:.8,gain:1},{at:()=>1250,q:1.3,gain:.5},{at:()=>2300,q:1.6,gain:.25}]})},gv=(e,t)=>{let n=Array.from({length:t},(n,r)=>({at:(r+e.vary(-.12,.12))/t,loud:e.vary(.75,1)}));return e=>{let r=.05;for(let i of n){let n=(e-i.at)*t;n>0&&n<1.4&&(r+=i.loud*Math.min(1,n*7)*Math.exp(-n*2.6))}return r}},_v={click:e=>new cv(.12,e).clack(0,1,1.25).finish(),clunk:e=>new cv(.2,e).tone({from:260,to:120,decay:.022,gain:.8}).clack(0,1,.72,1.5).clack(.018,.4,.95).finish(),rack:e=>new cv(.36,e).clack(0,.7,.9).scrape(.015,.11,.6,1300,2300).clack(.15,1,.78,1.8).clack(.166,.45,1.2).finish(),round:e=>new cv(.2,e).scrape(0,.05,.4,2100,3e3).clack(.055,.9,1.1).ring([[3900,.03,.4],[5600,.02,.3]],.35,.055).finish(),pin:e=>new cv(.6,e).scrape(0,.035,.5,2600,4200).clack(.045,.8,1.3).ring([[2480,.16,1],[3910,.11,.7],[5630,.07,.5],[7350,.04,.3]],.42,.05).clack(.13,.35,1.6).finish(),snap:e=>new cv(.3,e).noise({decay:.005,gain:1.4,type:`high`,from:1600}).noise({decay:.03,gain:.7,type:`band`,from:1900}).tone({from:900,to:260,glide:.01,decay:.012,gain:.8}).finish(),cork:e=>new cv(.3,e).tone({from:240,to:520,glide:.02,decay:.03,gain:1}).noise({decay:.015,gain:.6,type:`band`,from:900}).clack(.07,.3,.6).finish()};function vv(e,t,n,r=1){let i=new cv(t.length*n+1.4*r,e);return t.forEach((e,t)=>pv(i,e,.5,t*n,r)),i.finish()}var yv=(e,...t)=>t.map(t=>e*2**(t/12)),bv={gobble:{takes:5,make:function(e){let t=new cv(.91,e),n=Math.round(t.vary(10,13)),r=gv(t,n),i=t.vary(560,660),a=e=>Math.abs(e*n%1-.35);return t.voice({length:.86,rough:.09,breath:.16,pitch:e=>i*Math.min(1,.72+e*3)*(1-.52*e**1.3)*(1.13-a(e)*.42),loud:e=>r(e)*Math.min(1,e*30)*(1-e**4),formants:[{at:e=>780+420*(1-a(e)*1.6),q:3.2,gain:1},{at:e=>1750-350*e,q:4,gain:.8},{at:()=>2950,q:5,gain:.45}]}),t.drive(1.7).finish()}},squawk:{takes:5,make:function(e){let t=new cv(.36,e),n=t.vary(620,860),r=t.vary(.15,.35);return t.voice({length:.28,rough:.3,breath:.35,pitch:e=>n*(e<r?.75+e/r*.45:1.2-(e-r)*.95),loud:e=>Math.min(1,e*25)*(1-e)**.8,formants:[{at:e=>1150-350*e,q:2.6,gain:1},{at:()=>2300,q:3,gain:.8},{at:()=>3600,q:4,gain:.4}]}),t.drive(2.4).finish()}},cluck:{takes:4,make:function(e){let t=new cv(.5,e),n=e()<.5?1:2;for(let e=0;e<n;e++)t.voice({at:e*t.vary(.16,.22),length:.12,rough:.12,breath:.12,gain:1-e*.2,pitch:e=>470*(1+.5*Math.sin(e*Math.PI))*(1-e*.3),loud:e=>Math.min(1,e*14)*(1-e)**1.6,formants:[{at:()=>900,q:3,gain:1},{at:()=>1900,q:4,gain:.6}]});return t.finish()}},roar:{takes:2,make:function(e){let t=new cv(2.5,e),n=e=>Math.min(1,e*9)*(1-e)**.7,r=gv(t,17);for(let[e,i,a]of[[92,.35,1],[139,.2,.7],[58,.5,1]])t.voice({length:2.4,rough:i,breath:.5,gain:a,pitch:t=>e*(.8+.75*Math.sin(Math.min(1,t*1.5)*Math.PI*.62))*(1-.35*t),loud:e=>n(e)*(.55+.6*r(e)),formants:[{at:e=>330+420*Math.sin(Math.min(1,e*1.3)*Math.PI),q:2,gain:1.2},{at:e=>950+600*Math.sin(e*Math.PI),q:2.6,gain:1},{at:()=>2300,q:2.5,gain:.55}]});return t.noise({attack:.12,decay:.8,gain:.4,type:`low`,from:1300,to:240}),t.drive(3.4).echo(.19,.25,1200).echo(.43,.15,800).finish()}},explosion:{takes:3,make:function(e){let t=new cv(2.4,e);t.blast(.003,1.6).blast(.011,1,.001),t.noise({decay:.05,gain:1.6,type:`low`,from:9e3,to:1200}),t.noise({decay:.3,gain:2.2,type:`low`,from:2600,to:130,glide:.16}),t.noise({decay:.16,gain:1.5,type:`band`,from:800,to:300,q:.9}),t.boom(150,38,.36,1.8),t.drive(3.6).punch(.06,.6),t.noise({at:.05,attack:.06,decay:.6,gain:.5,type:`low`,from:900,to:140});for(let n=0;n<26;n++){let n=.16+e()**1.4*1.1;t.noise({at:n,decay:t.vary(.004,.02),gain:t.vary(.03,.16)*(1.4-n),type:`band`,from:t.vary(700,4200),q:2.5})}return t.echo(.21,.16,900).finish()}},falling:{takes:1,make:function(e){let t=new cv(1.6,e);for(let[e,n]of[[1,1],[1.006,.6],[2.01,.25]])t.voice({length:1.5,rough:.004,breath:.16,gain:n,pitch:t=>e*(1750-1150*t**1.5),loud:e=>Math.min(1,e*8)*(.35+.65*e)*Math.min(1,(1-e)*30),formants:[{at:e=>1800-1100*e,q:1.4,gain:1},{at:()=>2600,q:1.5,gain:.3}]});return t.finish()}},bigBang:{takes:1,make:function(e){let t=new cv(5,e);t.blast(.004,1.8).blast(.016,1.4,.002),t.noise({decay:.09,gain:1.7,type:`low`,from:9e3,to:900}),t.noise({decay:.75,gain:2.4,type:`low`,from:2200,to:90,glide:.4}),t.noise({decay:.3,gain:1.4,type:`band`,from:620,to:190,q:.8}),t.boom(120,27,.9,2.2).boom(190,52,.4,1.2),t.drive(4).punch(.12,.62);for(let e=0;e<6;e++)t.noise({at:.3+e*t.vary(.24,.36),attack:.12,decay:.55,gain:.55-e*.07,type:`low`,from:t.vary(320,620),to:90});for(let n=0;n<60;n++){let n=.4+e()**1.3*2.6;t.noise({at:n,decay:t.vary(.004,.025),gain:t.vary(.03,.15)*(3.2-n)*.5,type:`band`,from:t.vary(500,3800),q:2.2})}return t.echo(.31,.24,700).echo(.67,.14,480).finish()}},firework:{takes:3,make:function(e){let t=new cv(2.2,e);t.blast(.002,1.2).noise({decay:.09,gain:1.6,type:`low`,from:3600,to:240}).boom(170,55,.16,1.2).drive(2.6).punch(.03,.6),t.noise({at:.02,attack:.03,decay:.4,gain:.25,type:`low`,from:800,to:200});for(let n=0;n<110;n++){let n=.22+e()*1.3;t.noise({at:n,decay:t.vary(.0015,.006),gain:t.vary(.1,.5)*(1.6-n),type:`high`,from:t.vary(2200,6500)})}return t.echo(.27,.22,1300).finish()}},clang:{takes:3,make:function(e){let t=new cv(1,e),n=t.vary(430,520);return t.noise({decay:.005,gain:1,type:`high`,from:3e3}),t.ring([1,1.51,2.24,2.87,3.63,4.61,5.87,7.4].map((e,r)=>[n*e*t.vary(.98,1.02),.26/(1+r*.42),1/(1+r*.22)]),.3),t.drive(1.5).finish()}},thwack:{takes:4,make:function(e){let t=new cv(.22,e);return t.blast(.0012,.7).noise({decay:.02,gain:1.4,type:`band`,from:1500,to:520,q:.9}).tone({from:290,to:110,decay:.03,gain:1.1}),t.drive(2.2).noise({at:.012,attack:.012,decay:.035,gain:.3,type:`high`,from:2600}),t.finish()}},feathers:{takes:4,make:function(e){let t=new cv(.5,e);t.boom(330,110,.05,.9).noise({decay:.03,gain:1.3,type:`low`,from:3800,to:500}).drive(2);for(let e=0;e<7;e++)t.noise({at:.02+e*t.vary(.03,.042),attack:.01,decay:.02,gain:.34-e*.04,type:`band`,from:t.vary(1800,3400),q:1.2});return t.finish()}},parp:{takes:5,make:function(e){let t=new cv(.52,e),n=t.vary(105,150),r=t.vary(.24,.34);return t.voice({length:r,rough:.38,breath:.3,pitch:e=>n*(1.15-.55*e+.16*Math.sin(e*17)),loud:e=>Math.min(1,e*22)*(1-e**5),formants:[{at:e=>420-120*e,q:1.8,gain:1.2},{at:e=>1050-300*e,q:2.4,gain:.8},{at:()=>2300,q:2,gain:.25}]}).drive(2.6),t.tone({at:r,from:260,to:1050,glide:.03,decay:.014,gain:1}).noise({at:r,decay:.012,gain:.4,type:`band`,from:1400}),t.finish()}},splat:{takes:4,make:function(e){let t=new cv(.55,e);t.noise({decay:.035,gain:1.6,type:`low`,from:5200,to:480}).boom(250,90,.05,1).drive(2.4);for(let n=0;n<9;n++){let n=.03+e()*.27,r=t.vary(280,900);t.tone({at:n,attack:.004,from:r,to:r*t.vary(1.4,2.2),glide:.02,decay:.014,gain:.34*(1-n*2.4)}),t.noise({at:n,attack:.003,decay:.012,gain:.3*(1-n*2.4),type:`band`,from:r*2.4,q:2})}return t.finish()}},crack:{takes:3,make:function(e){let t=new cv(.3,e);for(let e=0,n=0;e<.16;e+=t.vary(.004,.03),n++)t.noise({at:e,decay:t.vary(.002,.007),gain:n?t.vary(.2,.6):1,type:`band`,from:t.vary(1700,4300),q:2}).ring([[t.vary(1900,3900),.006,.4]],n?.4:1,e);return t.finish()}},stomp:{takes:2,make:function(e){let t=new cv(1.3,e);t.blast(.009,1.2).boom(140,36,.28,2).noise({decay:.09,gain:1.7,type:`low`,from:1300,to:130}).drive(3);for(let n=0;n<40;n++)t.noise({at:.012+e()**2*.4,decay:t.vary(.004,.012),gain:t.vary(.05,.2),type:`band`,from:t.vary(900,3600),q:1.5});return t.noise({at:.04,attack:.05,decay:.3,gain:.3,type:`low`,from:420,to:110}),t.finish()}},whoosh:{takes:3,make:function(e){let t=new cv(.5,e),n=t.vary(.11,.15);return t.noise({decay:.4,gain:1,type:`band`,from:480,to:2100,glide:.2,q:1.7}).noise({decay:.4,gain:.35,type:`band`,from:1300,to:4300,glide:.2,q:1.2}),t.shape(e=>Math.exp(-(((e-n)/.07)**2))).finish()}},hurt:{takes:3,make:function(e){let t=new cv(.6,e);return t.blast(.004,1).boom(190,60,.1,1.5).noise({decay:.05,gain:1.3,type:`low`,from:2400,to:300}).drive(3),t.voice({at:.03,length:.3,rough:.12,breath:.4,gain:.7,pitch:e=>175-70*e,loud:e=>Math.min(1,e*14)*(1-e)**1.5,formants:[{at:e=>560-180*e,q:3,gain:1},{at:()=>1050,q:4,gain:.6},{at:()=>2450,q:4,gain:.2}]}),t.finish()}},laserCharge:{takes:1,make:function(e){let t=new cv(2.8,e),n=e=>e**1.4*Math.min(1,(1-e)*25);for(let[e,r]of[[1,1],[1.007,1],[1.5,.6],[2.01,.5]])t.voice({length:2.7,rough:.01,breath:.05,gain:r,pitch:t=>e*62*2**(t*3.6),loud:e=>n(e)*(.7+.3*Math.sin(e*e*260)),formants:[{at:e=>300+3300*e*e,q:2,gain:1},{at:e=>900+900*e,q:1.5,gain:.5}]});for(let n=0;n<50;n++){let n=2.6*Math.sqrt(e());t.noise({at:n,decay:.003,gain:n/2.6*.25,type:`high`,from:3500})}return t.finish()}},laser:{takes:1,make:function(e){let t=new cv(1.6,e);t.blast(.004,1.2).noise({decay:.06,gain:1.4,type:`low`,from:6e3,to:500}).boom(170,50,.2,1.2);for(let e of[1,1.013,.502])t.voice({length:1.2,rough:.08,breath:.3,pitch:t=>e*(170+900*Math.exp(-t*9)),loud:e=>Math.min(1,e*60)*(1-e)**.9*(.75+.25*Math.sin(e*200)),formants:[{at:e=>2800-2e3*e,q:1.6,gain:1},{at:()=>700,q:1.4,gain:.8}]});return t.drive(2.8).finish()}},click:{takes:2,make:_v.click},clunk:{takes:2,make:_v.clunk},rack:{takes:2,make:_v.rack},round:{takes:3,make:_v.round},cork:{takes:2,make:_v.cork},pin:{takes:2,make:_v.pin},snap:{takes:3,make:_v.snap},poof:{takes:2,make:e=>new cv(.7,e).tone({from:210,to:80,decay:.05,gain:.8}).noise({attack:.01,decay:.13,gain:1.2,type:`band`,from:1500,to:340,q:.7}).finish()},chime:{takes:1,make:e=>pv(new cv(1.6,e),784,1).finish()},tap:{takes:2,make:e=>new cv(.12,e).tone({from:1150,to:760,glide:.01,decay:.014,gain:1}).ring([[2300,.008,.5]],.6).noise({decay:.002,gain:.4,type:`high`,from:3e3}).finish()},refuse:{takes:1,make:e=>{let t=new cv(.45,e);for(let[e,n]of[[0,150],[.14,118]])t.voice({at:e,length:.13,rough:.05,breath:.1,pitch:()=>n,loud:e=>Math.min(1,e*15)*(1-e)**.5,formants:[{at:()=>480,q:1.6,gain:1},{at:()=>1200,q:2,gain:.5}]});return t.finish()}},till:{takes:1,make:e=>{let t=new cv(1.5,e).clack(0,.5,.9).clack(.06,.35,.7);pv(t,2093,.4,.13,1.6),pv(t,2637,.4,.2,1.8),t.scrape(.24,.12,.25,700,1500).clack(.4,.45,.55,2);for(let n=0;n<9;n++)t.ring([[t.vary(4200,7600),.03,1]],.09,.42+e()*.2);return t.finish()}},gift:{takes:1,make:e=>{let t=new cv(1.8,e);for(let e=0;e<4;e++)mv(t,e*.11,.9);return yv(1047,0,4,7,12,16).forEach((e,n)=>pv(t,e,.42,n*.06,1.3)),t.finish()}},heal:{takes:1,make:e=>vv(e,yv(659,0,5,9,12),.085,1.2)},golden:{takes:1,make:e=>vv(e,yv(1047,0,4,7,12,16,19,24),.055,1.2)},toll:{takes:1,make:e=>fv(new cv(5,e).noise({decay:.006,gain:.4,type:`band`,from:1800}),294,.3).finish()},tick:{takes:2,make:e=>new cv(.1,e).ring([[1850,.012,1],[2900,.008,.6]],.8).noise({decay:.002,gain:.8,type:`high`,from:2500}).finish()},fanfare:{takes:1,make:e=>{let t=new cv(2.7,e);for(let[e,n,r]of[[0,0,.1],[0,.12,.1],[0,.24,.1],[7,.36,.22],[4,.6,.13],[7,.74,.14],[12,.9,1.1]])for(let[i,a]of[[0,1],[e===7?-3:-5,.6],[e===0||e===12?-8:-7,.5]])hv(t,523*2**((e+i)/12),n,r,a);for(let e of[.36,.9])t.tone({at:e,from:190,to:65,decay:.16,gain:1.6}).noise({at:e,decay:e>.8?.5:.09,gain:.5,type:`high`,from:4500});return mv(t,.9,1.4),t.drive(1.4).finish()}},lose:{takes:1,make:e=>{let t=new cv(2.3,e);return[0,-1,-2,-4].forEach((e,n)=>hv(t,294*2**(e/12),n*.31,n===3?1.1:.27,1,n===3?.88:.99)),t.drive(1.5).finish()}},whistle:{takes:1,make:e=>{let t=new cv(2.2,e);for(let[e,n]of[[0,.32],[.5,1.3]]){for(let r of[494,622,740,988])t.voice({at:e,length:n,rough:.008,breath:.25,gain:.6,pitch:e=>r*(.93+.07*Math.min(1,e*n*9))*(1-.05*Math.max(0,e-.8)*5),loud:e=>Math.min(1,e*n*16)*Math.min(1,(1-e)*7),formants:[{at:()=>r,q:1.3,gain:1},{at:()=>r*2,q:2,gain:.3}]});t.noise({at:e,attack:.04,decay:n*.6,gain:.35,type:`band`,from:3200,q:.8})}return t.finish()}}};function xv(e){return e.startsWith(`shot:`)?{takes:e===`shot:candy`||e===`shot:tommy`?5:3,make:dv(e.slice(5))}:bv[e]}var Sv=[...Object.keys(bv),...tv.map(e=>`shot:${e}`)],Cv=(e,t)=>xv(e).make(w0(t*977+13)),wv=(e,t)=>e+Math.random()*(t-e),Tv=[1,2.02,5.04],Ev=[`fanfare`,`laserCharge`,`gift`,`golden`,`roar`,`toll`,`heal`,`whistle`,`lose`,`till`,`explosion`,`laser`,`falling`,`bigBang`],ey={popper:{volume:.8,echo:.34},double:{volume:1,echo:.42},repeater:{volume:.92,echo:.38},tommy:{volume:.62,echo:.16},longjohn:{volume:1.05,echo:.5},sprout:{volume:.95,echo:.3},candy:{volume:.56,echo:.1},fairy:{volume:.95,echo:.24}},ty={popper:[[.04,`click`],[.12,`rack`,1.1],[.36,`round`],[.5,`round`],[.64,`round`],[.86,`rack`,.95]],double:[[.04,`clunk`,.9],[.14,`click`,.8],[.45,`round`,.8],[.62,`round`,.84],[.88,`clunk`,.75]],repeater:[[.05,`click`],[.18,`round`],[.32,`round`,1.04],[.46,`round`,.98],[.6,`round`,1.02],[.84,`rack`,.9]],tommy:[[.05,`click`],[.14,`clunk`,1.15],[.55,`clunk`,.85],[.62,`click`,.8],[.84,`rack`,1.05]],longjohn:[[.04,`rack`,.8],[.26,`clunk`,.9],[.58,`clunk`,.7],[.84,`rack`,.75]],sprout:[[.06,`clunk`,.7],[.4,`cork`],[.6,`cork`,1.15],[.86,`clunk`,.62]],candy:[[.05,`clunk`,.8],[.3,`rack`,.7],[.5,`round`,.7],[.6,`round`,.75],[.7,`round`,.8],[.87,`clunk`,.6]],fairy:[[.05,`click`],[.2,`clunk`,1.2],[.6,`clunk`,1],[.86,`click`,1.3]]},ny=1500,ry=4e3,iy=1e3,ay=[`village`,`rooftops`,`highstreet`,`newyear`,`fortress`,`railway`,`graveyard`],oy=class{context=null;enabled=!0;output;room;echoes;effects;motor=null;maker=null;live=new Set;town=!1;buffers=new Map;lastTake=new Map;last=new Map;queue=[];begun=!1;doubtful=!1;asked=null;seen=null;renewed=-1/0;rooms=new Map;working=!1;wake(e=!0){if(!this.context&&!this.open())return;let{context:t}=this,n=performance.now();if(e&&n-this.renewed>ry){let e=this.asked!==null&&t.state!==`running`&&n-this.asked>ny;if(this.doubtful||e){this.renew();return}}t.state===`running`?this.asked=null:(e&&(this.asked??=n),t.resume().catch(()=>void 0))}rest(){this.context&&(this.doubtful=!0,this.context.suspend().catch(()=>void 0))}distrust(){this.doubtful=!0}renew(){let e=this.context;return!e||!this.open()?Promise.resolve():(this.doubtful=!1,this.asked=performance.now(),this.motor=null,this.live.clear(),this.last.clear(),setTimeout(()=>void e.close().catch(()=>void 0),250),this.context.resume().catch(()=>void 0))}watch(){let{context:e}=this,t=performance.now(),n=this.seen;if(!e||e.state!==`running`){this.seen=null;return}let r=n?.context===e&&t-n.at>iy/2&&e.currentTime<=n.clock?n.stopped+1:0;this.seen={context:e,clock:e.currentTime,at:t,stopped:r},r>1&&t-this.renewed>1e4&&(this.doubtful=!0)}open(){let e=window.AudioContext??window.webkitAudioContext;if(!e)return!1;let t;try{t=new e}catch(e){return console.error(`Could not start sound`,e),!1}this.context=t,this.renewed=performance.now();let n=t.createDynamicsCompressor();n.threshold.value=-5,n.ratio.value=14,n.attack.value=.002,n.release.value=.12;let r=t.createGain();r.gain.value=.5;let i=t.createWaveShaper();i.curve=Float32Array.from({length:2049},(e,t)=>(e=>Math.abs(e)<.7?e:Math.sign(e)*(.7+.29*Math.tanh((Math.abs(e)-.7)/.29)))((t/1024-1)*2)),n.connect(r).connect(i).connect(t.destination),this.output=t.createGain(),this.output.gain.value=.8,this.output.connect(n);let a=t.createDynamicsCompressor();a.threshold.value=-16,a.ratio.value=3.5,a.attack.value=.006,a.release.value=.16,a.connect(this.output),this.effects=t.createGain(),this.effects.connect(a),this.echoes=t.createConvolver(),this.echoes.buffer=this.surroundings();let o=t.createGain();return o.gain.value=1.3,this.echoes.connect(o).connect(this.output),this.room=this.echoes,t.addEventListener(`statechange`,()=>{this.context===t&&t.state===`interrupted`&&(this.doubtful=!0)}),this.begun||(this.begun=!0,setInterval(()=>this.watch(),iy),this.hire(),this.prepare(Sv)),!0}prepare(e){this.context&&(this.maker?this.maker.postMessage(e):(this.queue=[...e,...this.queue.filter(t=>!e.includes(t))],this.makeHere()))}hire(){if(typeof Worker<`u`)try{this.maker=new Worker(new URL(new URL(`clip-maker-BStpiFs_.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.maker.onmessage=({data:e})=>this.keep(e.name,e.take,e.samples),this.maker.onerror=()=>{this.maker=null,this.prepare(Sv)}}catch{this.maker=null}}makeHere(){if(this.working)return;this.working=!0;let e=()=>{let t=this.queue[0];if(!t){this.working=!1;return}let n=Array.from({length:xv(t).takes},(e,t)=>t).find(e=>!this.buffers.has(`${t}/${e}`));try{n===void 0?this.queue.shift():this.keep(t,n,Cv(t,n))}catch(e){this.queue.shift(),console.error(`Could not make a sound`,t,e)}setTimeout(e,n===void 0?0:12)};setTimeout(e,0)}goTo(e,t,n=!1,r=!1){this.prepare([...new Set([...r?[`bigBang`,`falling`]:[],...n?[`pin`,`whoosh`,`snap`,`explosion`]:[],...t.map(e=>`shot:${e}`),`gobble`,`thwack`,`feathers`,`squawk`,`chime`,...t.flatMap(e=>ty[e].map(([,e])=>e))])]);let i=ay.includes(e);i!==this.town&&(this.town=i,this.context&&(this.echoes.buffer=this.surroundings()))}surroundings(){let e=this.town?1.1:1.9,t=this.context.sampleRate,n=`${this.town}/${t}`,r=this.rooms.get(n);if(r)return r;let i=this.context.createBuffer(2,Math.ceil(e*t),t);this.rooms.set(n,i);let a=this.town?[[.045,.5],[.083,.42],[.131,.3],[.19,.22]]:[[.12,.26],[.27,.2],[.46,.13]];for(let e of[0,1]){let n=w0(31+e),r=i.getChannelData(e),o=new sv;for(let i=0;i<r.length;i++){let s=i/t;i%64==0&&o.set(((this.town?5200:3600)*Math.exp(-s*2.2)+320)*(ov/t));let c=(n()*2-1)*Math.exp(-s/(this.town?.16:.34))*Math.min(1,s/.02)*(this.town?.2:.11);for(let[t,r]of a){let i=s-t*(e?1.07:.96);i>=0&&i<.012&&(c+=(n()*2-1)*r*(1-i/.012))}o.run(c),r[i]=o.low}}return i}keep(e,t,n){let r=this.context.createBuffer(1,n.length,ov);return r.getChannelData(0).set(n),this.buffers.set(`${e}/${t}`,r),r}choose(e){let t=Array.from({length:xv(e).takes},(e,t)=>t).filter(t=>this.buffers.has(`${e}/${t}`));if(!t.length)return this.maker&&Ev.includes(e)?null:this.keep(e,0,Cv(e,0));let n=t.filter(t=>t!==this.lastTake.get(e)),r=n.length?n:t,i=r[Math.floor(Math.random()*r.length)];return this.lastTake.set(e,i),this.buffers.get(`${e}/${i}`)}ready(e,t){if(!this.context||!this.enabled||this.context.state!==`running`)return!1;let n=this.context.currentTime;return n-(this.last.get(e)??-9)<t?!1:(this.last.set(e,n),!0)}play(e,t={}){try{this.start(e,t)}catch(t){console.error(`Could not play a sound`,e,t)}}start(e,{volume:t=1,rate:n=1,pan:r=0,echo:i=.12,delay:a=0,group:o}){let s=this.context,c=this.choose(e);if(!c)return;let l=s.createBufferSource();l.buffer=c,l.playbackRate.value=n;let u=s.createGain();u.gain.value=t;let d=l.connect(u);if(r&&typeof s.createStereoPanner==`function`){let e=s.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,r)),d=d.connect(e)}d.connect(this.effects);let f=[u,d];if(i){let e=s.createGain();e.gain.value=i,d.connect(e).connect(this.room),f.push(e)}let p={source:l,gain:u,group:o};this.live.add(p),l.onended=()=>{this.live.delete(p);for(let e of f)e.disconnect()},l.start(s.currentTime+a)}hush(e){if(!this.context)return;let t=this.context.currentTime;for(let n of[...this.live])e&&n.group!==e||(this.live.delete(n),n.gain.gain.setTargetAtTime(0,t,.015),n.source.stop(t+.08));e||this.spin(0)}shot(e){if(!this.ready(`shot`,.03))return;let{volume:t,echo:n}=ey[e];this.play(`shot:${e}`,{volume:t*wv(.94,1.04),rate:wv(.965,1.035),echo:n})}reload(e,t,n=0){if(this.ready(`reload`,.1))for(let[r,i,a=1]of ty[e])r>=n&&this.play(i,{volume:.95,rate:a*wv(.97,1.03),delay:(r-n)*t,echo:.05,group:`reload`})}swap(){this.hush(`reload`),this.ready(`swap`,.05)&&(this.play(`whoosh`,{volume:.28,rate:1.5}),this.play(`clunk`,{volume:.5,delay:.12,rate:1.1}))}grenade(){this.ready(`grenade`,.1)&&(this.play(`pin`,{volume:.8,rate:wv(.96,1.05),echo:.08}),this.play(`whoosh`,{volume:.55,rate:wv(.95,1.08),delay:.09}))}spin(e){if(!this.context)return;let t=this.enabled?e:0,n=this.context.currentTime;if(t<=0){if(!this.motor)return;this.motor.gain.gain.setTargetAtTime(0,n,.05);for(let e of this.motor.oscillators)e.stop(n+.5);this.motor=null}else this.motor??=this.startMotor(),Math.abs(t-this.motor.speed)<.01||(this.motor.speed=t,this.motor.gain.gain.setTargetAtTime(t*.13,n,.05),this.motor.filter.frequency.setTargetAtTime(300+t*1500,n,.06),this.motor.oscillators.forEach((e,r)=>e.frequency.setTargetAtTime((38+t*120)*Tv[r],n,.06)))}startMotor(){let e=this.context,t=e.createBiquadFilter();t.type=`bandpass`,t.Q.value=1.1;let n=e.createGain();n.gain.value=0,t.connect(n).connect(this.effects);let r=Tv.map(n=>{let r=e.createOscillator();return r.type=`sawtooth`,r.frequency.value=40*n,r.connect(t),r.start(),r});return r[0].onended=()=>n.disconnect(),{oscillators:r,filter:t,gain:n,speed:0}}gobble(e=1,t=.3,n=0){this.ready(`gobble`,.16)&&this.play(`gobble`,{volume:t*1.5,rate:e*wv(.94,1.08),pan:n,echo:.22})}cluck(e=1,t=.3,n=0){this.ready(`gobble`,.16)&&this.play(`cluck`,{volume:t*1.3,rate:e*wv(.92,1.1),pan:n,echo:.15})}roar(){this.ready(`roar`,.6)&&this.play(`roar`,{volume:.9,rate:wv(.95,1.05),echo:.45})}dinner(e,t=!1,n=0,r=1){if(!this.ready(`dinner`,.03))return;this.play(`feathers`,{volume:.7,rate:wv(.92,1.1),pan:n}),this.ready(`squawk`,.12)&&this.play(`squawk`,{volume:.36,rate:r*wv(.9,1.15),pan:n,echo:.2});let i=[0,2,4,7,9,12,14,16,19,21,24],a=i[Math.max(0,Math.min(i.length-1,e))];this.play(`chime`,{volume:.24,rate:2**(a/12),delay:.05,echo:.25}),t&&this.play(`golden`,{volume:.5,delay:.08,echo:.3})}hit(e=!1,t=0){this.ready(`hit`,.04)&&(this.play(`thwack`,{volume:.55,rate:wv(.9,1.12),pan:t}),e&&this.play(`chime`,{volume:.2,rate:2}))}clang(e=0){this.ready(`clang`,.05)&&this.play(`clang`,{volume:.5,rate:wv(.92,1.1),pan:e,echo:.25})}parp(e=0){this.ready(`parp`,.08)&&this.play(`parp`,{volume:.8,rate:wv(.88,1.12),pan:e,echo:.2})}splat(e=0){this.ready(`splat`,.05)&&this.play(`splat`,{volume:.75,rate:wv(.9,1.12),pan:e})}crack(){this.ready(`crack`,.06)&&this.play(`crack`,{volume:.7,rate:wv(.92,1.1)})}throwing(e=0){this.ready(`throw`,.08)&&this.play(`whoosh`,{volume:.6,rate:wv(.92,1.1),pan:e})}smoke(e=0){this.ready(`smoke`,.1)&&this.play(`poof`,{volume:.6,pan:e})}hurt(){this.ready(`hurt`,.2)&&this.play(`hurt`,{volume:.9})}cracker(e=0){this.ready(`snap`,.06)&&this.play(`snap`,{volume:1,rate:wv(.92,1.1),pan:e,echo:.3})}explosion(e=1,t=0){this.ready(`explosion`,.06)&&this.play(`explosion`,{volume:Math.min(1.15,.55+e*.45),rate:1.25-Math.min(.5,e*.3),pan:t,echo:.4})}bomb(e){this.ready(`bomb ${e}`,.2)&&(e===`armed`&&this.play(`clunk`,{volume:.9,rate:.7}),e===`falling`&&this.play(`falling`,{volume:.6,echo:.3}),e===`lands`&&this.play(`bigBang`,{volume:1.25,echo:.55}))}firework(e=0){this.ready(`firework`,.09)&&this.play(`firework`,{volume:wv(.35,.6),rate:wv(.85,1.15),pan:e,echo:.5})}stomp(e=.8){this.ready(`stomp`,.12)&&this.play(`stomp`,{volume:Math.min(1.2,e),rate:e>1?.88:1.05,echo:.3})}laserCharge(){this.ready(`charge`,1)&&this.play(`laserCharge`,{volume:.55,echo:.2})}laser(){this.ready(`laser`,.5)&&this.play(`laser`,{volume:.85,echo:.35})}whistle(){this.ready(`whistle`,2)&&this.play(`whistle`,{volume:.32,echo:.6})}midnight(){if(this.ready(`midnight`,5))for(let e=0;e<12;e++)this.play(`toll`,{volume:.5,delay:.7+e*.68,echo:.35,group:`bells`})}click(){this.ready(`click`,.04)&&this.play(`tap`,{volume:.5,echo:.04})}refuse(){this.ready(`refuse`,.1)&&this.play(`refuse`,{volume:.5,echo:0})}buy(){this.ready(`buy`,.1)&&this.play(`till`,{volume:.75})}gift(){this.ready(`gift`,.1)&&this.play(`gift`,{volume:.6,echo:.25})}heal(){this.ready(`heal`,.1)&&this.play(`heal`,{volume:.5,echo:.3})}star(e){if(!this.ready(`star${e}`,.05))return;let t=2**(([5,9,12][e]??12)/12);this.play(`chime`,{volume:.6,rate:t,echo:.35}),this.play(`chime`,{volume:.25,rate:t*2,delay:.05,echo:.35})}fanfare(){this.ready(`fanfare`,1)&&this.play(`fanfare`,{volume:.6,echo:.35})}lose(){this.ready(`lose`,1)&&this.play(`lose`,{volume:.6,echo:.3})}tick(){this.ready(`tick`,.3)&&this.play(`tick`,{volume:.55,echo:.1})}},sy=class{save;level;paid=0;dinners=0;constructor(e,t){this.save=e,this.level=t}settle(e){let{save:t,level:n}=this,r=e.earned+e.bonus;t.cash+=r-this.paid,this.paid=r,t.totalDinners+=e.dinners-this.dinners,this.dinners=e.dinners,e.outcome===`won`&&(t.stars[n.id]=Math.max(t.stars[n.id]??0,e.stars)),n.endless&&(t.bestEndless=Math.max(t.bestEndless,e.dinners))}},cy=[{id:1,day:15,name:`The Back Garden`,feeds:`Mum and Dad`,place:`garden`,story:`The freezer is empty and Christmas is ten days away. Luckily, something is gobbling by the shed.`,quota:10,time:80,par:35,maxAlive:4,attackEvery:4.8,spawnEvery:1.6,hpScale:1,cashScale:1,speedScale:1,winBonus:100,birds:{bronze:1},introduces:`bronze`},{id:2,day:16,name:`Frosty Farm`,feeds:`Nan and Grandad`,place:`farm`,story:`Nan wants seconds. The farm turkeys have taken up jogging.`,quota:15,time:85,par:30,maxAlive:5,attackEvery:4.8,spawnEvery:1.5,hpScale:1,cashScale:1.05,speedScale:1,winBonus:130,birds:{bronze:5,runner:4,golden:.3},introduces:`runner`},{id:3,day:17,name:`Pinewood`,feeds:`Uncle Barry`,place:`pinewood`,story:`Uncle Barry counts as three people. Look up: some of these can fly.`,quota:18,time:90,par:30,maxAlive:6,attackEvery:4.8,spawnEvery:1.4,hpScale:1.2,cashScale:1.1,speedScale:1.05,winBonus:160,birds:{bronze:4,runner:3,flyer:4,golden:.3},introduces:`flyer`},{id:4,day:18,name:`The Frozen Lake`,feeds:`the cousins`,place:`lake`,story:`All six cousins are coming. The turkeys on the ice have started fighting back.`,quota:22,time:95,par:30,maxAlive:6,attackEvery:3.5,spawnEvery:1.4,hpScale:1.4,cashScale:1.15,speedScale:1.05,winBonus:200,birds:{bronze:4,runner:3,flyer:2,charger:4,golden:.3},introduces:`charger`},{id:5,day:19,name:`Market Square`,feeds:`the carol singers`,place:`village`,story:`Turkeys have taken the Christmas market and they are throwing snowballs at the choir.`,quota:26,time:105,par:30,maxAlive:7,attackEvery:3.2,spawnEvery:1.3,hpScale:1.7,cashScale:1.2,speedScale:1.1,winBonus:250,birds:{bronze:3,runner:3,flyer:2,charger:2,snowballer:4,golden:.35},introduces:`snowballer`},{id:6,day:20,name:`Blizzard Ridge`,feeds:`the mountain rescue`,place:`blizzard`,story:`You can hear them before you can see them. Some are wearing saucepans.`,quota:30,time:110,par:28,maxAlive:7,attackEvery:3,spawnEvery:1.25,hpScale:2,cashScale:1.3,speedScale:1.1,winBonus:300,birds:{bronze:2,runner:2,charger:3,snowballer:3,tinhead:4,golden:.35},introduces:`tinhead`},{id:7,day:21,name:`The Christmas Express`,feeds:`the whole train`,place:`railway`,story:`They have hijacked the 4.15 and found the fireworks in the luggage van.`,quota:34,time:115,par:28,maxAlive:8,attackEvery:2.8,spawnEvery:1.15,hpScale:2.4,cashScale:1.35,speedScale:1.15,winBonus:360,birds:{bronze:2,runner:3,flyer:2,charger:2,snowballer:2,tinhead:2,rocket:4,golden:.4},introduces:`rocket`},{id:8,day:22,name:`Gobblers’ Graveyard`,feeds:`the vicar`,place:`graveyard`,story:`The vicar swears that turkey vanished in front of him. He had only had one sherry.`,quota:38,time:120,par:28,maxAlive:8,attackEvery:2.5,spawnEvery:1.1,hpScale:2.8,cashScale:1.4,speedScale:1.15,winBonus:430,birds:{runner:2,flyer:2,charger:3,snowballer:2,tinhead:2,rocket:1.5,ninja:5,golden:.4},introduces:`ninja`},{id:9,day:23,name:`Rooftop Rumble`,feeds:`the whole street`,place:`rooftops`,story:`They are blocking the chimneys. If Santa cannot land, nobody gets anything.`,quota:42,time:125,par:28,maxAlive:9,attackEvery:2.3,spawnEvery:1,hpScale:3.2,cashScale:1.5,speedScale:1.2,winBonus:500,birds:{runner:2,flyer:5,charger:3,snowballer:3,tinhead:2,rocket:4,ninja:3,golden:.5}},{id:10,day:24,name:`Fort Gobble`,feeds:`the entire village`,place:`fortress`,story:`Christmas Eve. This is where they have been coming from, and something enormous is moving behind the wall.`,quota:50,time:140,par:28,maxAlive:10,attackEvery:2,spawnEvery:.9,hpScale:3.7,cashScale:1.6,speedScale:1.25,winBonus:600,birds:{bronze:1,runner:3,flyer:3,charger:5,snowballer:4,tinhead:4,rocket:3,ninja:3,golden:.5}},{id:11,day:25,name:`Gobzilla`,feeds:`everybody, for a month`,place:`arena`,boss:!0,story:`Christmas morning. The biggest turkey that ever lived would like a word about the other turkeys.`,quota:1,time:600,par:0,maxAlive:14,attackEvery:2.4,spawnEvery:1,hpScale:2.6,cashScale:1.6,speedScale:1.1,winBonus:5e3,birds:{chick:1},introduces:`chick`},{id:13,day:26,name:`Boxing Day Sales`,feeds:`the whole queue`,place:`highstreet`,story:`Everything is half price and the turkeys got there first. They will not be queuing.`,quota:52,time:145,par:30,maxAlive:10,attackEvery:2.6,spawnEvery:.9,hpScale:3.7,cashScale:1.7,speedScale:1.25,winBonus:1500,birds:{bronze:2,runner:6,charger:4,snowballer:3,tinhead:3,golden:.6}},{id:14,day:27,name:`The Egg Farm`,feeds:`the farmer`,place:`eggfarm`,story:`The farmer wanted eggs for breakfast. He did not want them at ninety miles an hour.`,quota:54,time:150,par:30,maxAlive:10,attackEvery:2.3,spawnEvery:.88,hpScale:4,cashScale:1.8,speedScale:1.25,winBonus:1500,birds:{bronze:2,runner:2,flyer:2,charger:2,tinhead:2,blaster:6,golden:.6},introduces:`blaster`},{id:15,day:28,name:`Seaside Dip`,feeds:`the winter swimmers`,place:`beach`,story:`A bracing walk by the sea, they said. The turkeys have taken the pier and most of the chips.`,quota:57,time:155,par:30,maxAlive:11,attackEvery:2.05,spawnEvery:.86,hpScale:5,cashScale:1.9,speedScale:1.3,winBonus:1500,birds:{runner:3,flyer:6,charger:3,snowballer:2,rocket:4,ninja:2,golden:.6}},{id:16,day:29,name:`Slippery Slopes`,feeds:`the ski club`,place:`slopes`,story:`They have found the ski lift. None of them have found the brakes.`,quota:60,time:160,par:30,maxAlive:11,attackEvery:1.85,spawnEvery:.84,hpScale:5.9,cashScale:2,speedScale:1.35,winBonus:1800,birds:{runner:6,charger:5,snowballer:4,tinhead:3,rocket:2,ninja:2,golden:.6}},{id:17,day:30,name:`The Winter Fair`,feeds:`everyone on the big wheel`,place:`funfair`,story:`Roll up, roll up. Every shot wins a prize, and the prize is dinner.`,quota:64,time:165,par:30,maxAlive:11,attackEvery:1.7,spawnEvery:.82,hpScale:6.8,cashScale:2.1,speedScale:1.35,winBonus:2e3,birds:{runner:3,flyer:3,charger:3,snowballer:3,tinhead:3,rocket:3,ninja:5,golden:.7}},{id:18,day:31,name:`New Year’s Eve`,feeds:`the whole town`,place:`newyear`,finale:!0,story:`Nearly midnight, and every turkey left has come to the party. See the year out properly.`,quota:75,time:180,par:30,maxAlive:11,attackEvery:1.85,spawnEvery:.78,hpScale:7,cashScale:2.2,speedScale:1.4,winBonus:5e3,birds:{bronze:1,runner:3,flyer:3,charger:4,snowballer:3,tinhead:3,rocket:3,ninja:3,blaster:4,golden:.8}}],ly={id:12,day:0,name:`Endless Leftovers`,feeds:`anyone still hungry`,place:`village`,endless:!0,story:`No quota and no clock. Last as long as you can.`,quota:1/0,time:1/0,par:0,maxAlive:6,attackEvery:2.9,spawnEvery:1.3,hpScale:1.8,cashScale:1.1,speedScale:1.1,winBonus:0,birds:{bronze:2,runner:3,flyer:3,charger:3,snowballer:3,tinhead:2,rocket:2,ninja:2,golden:.5}},uy=[...cy,ly],dy=e=>Math.min(.85,e.id/14),fy=e=>e.endless?null:cy[cy.indexOf(e)+1]??null,py={name:`The Big Pudding`,blurb:`Half a ton of Christmas pudding, dropped from a great height.`,price:15e3,boss:6e3,carry:1,fall:1.5},my={name:`Crackernade`,blurb:`Half cracker, half grenade. Paper hat included.`,price:100,damage:250,splash:7,carry:6,wait:.6},hy=[`pies`,`gloves`,`sprig`],gy=()=>({version:1,cash:0,guns:{popper:0},loadout:[`popper`],grenades:0,bombs:0,gear:{pies:0,gloves:0,sprig:0},stars:{},bestEndless:0,totalDinners:0,settings:{music:!0,sound:!0,vibration:!0,leftFire:!1,aim:1}}),_y=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,Math.floor(e))):r,vy=e=>typeof e==`object`&&e?e:{};function yy(e){let t=gy(),n;try{n=vy(JSON.parse(e??`{}`))}catch{return t}t.cash=_y(n.cash,0,9999999,0);let r=vy(n.guns);for(let e of tv)e in r&&(t.guns[e]=_y(r[e],0,3,0));if(Array.isArray(n.loadout)){let e=[...new Set(n.loadout)].filter(e=>typeof e==`string`&&e in rv&&t.guns[e]!==void 0);e.length&&(t.loadout=e.slice(0,2))}t.grenades=_y(n.grenades,0,my.carry,0),t.bombs=_y(n.bombs,0,py.carry,0);let i=vy(n.gear);for(let e of hy)t.gear[e]=_y(i[e],0,3,0);let a=vy(n.stars);for(let e of uy)String(e.id)in a&&(t.stars[e.id]=_y(a[e.id],0,3,0));t.bestEndless=_y(n.bestEndless,0,9999999,0),t.totalDinners=_y(n.totalDinners,0,9999999,0);let o=vy(n.settings);for(let e of[`music`,`sound`,`vibration`,`leftFire`])typeof o[e]==`boolean`&&(t.settings[e]=o[e]);return typeof o.aim==`number`&&o.aim>=.5&&o.aim<=2&&(t.settings.aim=o.aim),t}var by=(e,t)=>{let n=(e=>e.endless?cy.find(e=>e.boss):cy[cy.indexOf(e)-1]??null)(function(e){let t=uy.find(t=>t.id===e);if(!t)throw Error(`No level ${e}`);return t}(t));return n===null||(e.stars[n.id]??0)>0},xy=e=>{let t=cy.filter(t=>by(e,t.id));return t[t.length-1].id};function Sy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ho;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Cy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Cy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Cy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ta(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var wy=new or,Ty=new gr,Ey=new dn;function Y(e,t,n={}){let r=e.index?e.toNonIndexed():e;r.deleteAttribute(`uv`),r.deleteAttribute(`uv1`);let i=n.size??1,a=typeof i==`number`?new H(i,i,i):new H(...i),o=r.attributes.position,s=r.attributes.normal,c=new Float32Array(o.count*3),l=new W,u=new H,d=new H;for(let e=0;e<o.count;e++)typeof t==`function`?t(u.fromBufferAttribute(o,e),d.fromBufferAttribute(s,e),l):l.set(t),l.toArray(c,e*3);return r.setAttribute(`color`,new Ta(c,3)),wy.compose(new H(...n.at??[0,0,0]),Ey.setFromEuler(Ty.set(...n.turn??[0,0,0])),a),r.applyMatrix4(wy)}function e2(e){let t=Sy(e);if(!t)throw Error(`Parts could not be merged`);return t}var X=(e,t=14)=>new rd(e,t,Math.max(6,Math.round(t*.7))),Z=(e,t,n,r=10)=>new Sc(e,t,n,r),Q=(e,t,n)=>new yc(e,t,n);function t2(e,t,n=12,r=10){let i=new sl(e.map(e=>new H(...e))),a=new od(i,n,1,r),o=a.attributes.position,s=new H,c=new H;for(let e=0;e<=n;e++){let a=e/n;i.getPointAt(a,s);let l=typeof t==`number`?t:t(a);for(let t=0;t<=r;t++){let n=e*(r+1)+t;c.fromBufferAttribute(o,n).sub(s).multiplyScalar(l).add(s),o.setXYZ(n,c.x,c.y,c.z)}}return a.computeVertexNormals(),a}function n2(e,t,n,r=.15,i=6){let a=[],o=[];for(let n=0;n<=i;n++){let s=n/i,c=t*.5*Math.sin(Math.PI*Math.min(.94,.16+s*.78))**.6;for(let o=-1;o<=1;o++)a.push(o*c,(o===0?.16*t:0)-r*e*s*s,e*(s-(o!==0&&n===i?.07:0)));if(n<i){let e=n*3;o.push(e,e+3,e+1,e+1,e+3,e+4,e+1,e+4,e+2,e+2,e+4,e+5)}}let s=new ho;s.setAttribute(`position`,new G(a,3)),s.setIndex(o),s.computeVertexNormals();let c=n.map(([e,t])=>[e,new W(t)]);return Y(s,(t,n,r)=>{let i=B.clamp(t.z/e,0,1),a=0;for(;a<c.length-2&&i>c[a+1][0];)a++;let[o,s]=c[a],[l,u]=c[Math.min(a+1,c.length-1)];r.copy(s).lerp(u,B.clamp((i-o)/Math.max(1e-4,l-o),0,1))})}function r2(e,t){let n=t.size??1,r=typeof n==`number`?new H(n,n,n):new H(...n);return wy.compose(new H(...t.at??[0,0,0]),Ey.setFromEuler(Ty.set(...t.turn??[0,0,0])),r),e.applyMatrix4(wy)}function i2(e,t=0,n=0){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function a2(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=i2(n,r)*(1-o)+i2(n+1,r)*o,l=i2(n,r+1)*(1-o)+i2(n+1,r+1)*o;return c*(1-s)+l*s}var o2=null,s2=null,c2=()=>s2??=new K(function(){if(o2)return o2;let e=new W(`#4a2412`),t=new W(`#8a4a1e`),n=[Y(X(.31,28),(n,r,i)=>i.copy(e).lerp(t,i2(Math.floor(n.x*22),Math.floor(n.y*22),Math.floor(n.z*22))*.6),{at:[0,-.12,0],size:[1,1.2,1]})];for(let e=0;e<26;e++){let t=e*2.4,r=-.85+e/26*1.05,i=Math.sqrt(1-r*r)*.305;n.push(Y(X(.026,7),e%3?`#1c0b06`:`#a8231c`,{at:[Math.cos(t)*i,-.12+r*.366,Math.sin(t)*i]}))}n.push(Y(new rd(.325,32,10,0,Math.PI*2,0,1.12),`#fffaf0`,{at:[0,-.12,0],size:[1,1.2,1]}));for(let e=0;e<11;e++){let t=e/11*Math.PI*2,r=.06+i2(e,3)*.12,i=Y(new bc(.043,r,5,10),`#fffaf0`,{at:[0,.06-r/2,.298],turn:[.28,0,0]});n.push(r2(i,{turn:[0,t,0]}))}n.push(Y(Z(.07,.13,.26,18),`#c8202f`,{at:[0,.34,0]}),Y(Z(.225,.225,.1,28),`#ffd84a`,{at:[0,.45,0],size:[1,1,1]}),Y(Z(.2,.2,.104,28),`#7a1019`,{at:[0,.45,0]}));for(let e=0;e<4;e++)n.push(r2(Y(Q(.022,.24,.17),`#e83545`,{at:[0,.38,.14]}),{turn:[0,e*Math.PI/2+.4,0]}));for(let e of[-1,1])n.push(r2(Y(X(.09,10),`#1f8f4a`,{at:[e*.1,0,0],size:[1.25,.22,.6]}),{at:[0,.215,.18],turn:[.65,e*-.25,e*-.2]}));for(let[e,t]of[[-.035,.235],[.035,.235],[0,.2]])n.push(Y(X(.036,10),`#e8202f`,{at:[e,t,.215]}));return o2=e2(n)}(),new gd({vertexColors:!0,roughness:.42,side:2})),l2=null;function u2(e){let t=new Sc(.135,.045,.13,32,3,!0),{position:n}=t.attributes,r=new W(`#d81f35`),i=new W(`#ffd257`);for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=(r+.065)/.13,o=Math.cos(Math.atan2(i,t)*8);n.setXYZ(e,t*(1+o*.13*a),r+(a>.95?o*.018:0),i*(1+o*.13*a))}return t.computeVertexNormals(),r2(Y(t,(e,t,n)=>n.copy(e.y>.03?i:r)),{at:[e*.262,0,0],turn:[0,0,-e*Math.PI/2]})}function d2(){if(l2)return l2;let e=Math.PI/2,t=[Y(Z(.112,.112,.31,28),`#8f1020`,{turn:[0,0,e]})];for(let e=-2;e<=2;e++)for(let n=0;n<9;n++){let r=Y(Q(.05,.03,.074),e===0?`#ffcf4a`:`#e8283c`,{at:[e*.06,.112,0]});t.push(r2(r,{turn:[n/9*Math.PI*2,0,0]}))}for(let n of[-1,1])t.push(Y(Z(.119,.119,.022,28),`#ffd84a`,{at:[n*.162,0,0],turn:[0,0,e]}),Y(n>0?Z(.045,.108,.05,20):Z(.108,.045,.05,20),`#c81c30`,{at:[n*.182,0,0],turn:[0,0,-e]}),Y(new ad(.046,.016,8,18),`#1f9a52`,{at:[n*.206,0,0],turn:[0,e,0]}),u2(n));return t.push(Y(Z(.05,.062,.07,14),`#c9cdd2`,{at:[0,.145,0]}),Y(Z(.034,.04,.045,12),`#8d949c`,{at:[0,.198,0]}),Y(Q(.12,.016,.05),`#d9dde2`,{at:[.045,.224,0],turn:[0,0,-.12]}),Y(Q(.016,.15,.05),`#d9dde2`,{at:[.125,.155,0],turn:[0,0,.3]}),Y(new ad(.054,.011,8,20),`#ffd84a`,{at:[-.085,.205,.02],turn:[0,.35,0]}),...[-1,1].map(e=>Y(X(.05,10),`#1f9a52`,{at:[e*.05,.03,.128],size:[1.2,.6,.3],turn:[0,e*.2,e*.35]})),...[[-.018,.022],[.018,.022],[0,-.006]].map(([e,t])=>Y(X(.021,8),`#fff2d8`,{at:[e,t,.15]}))),l2=e2(t)}var f2=null,p2=new H;function m2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;p2.copy(t),p2[r]=0,p2.normalize();let l=.5*o/(o+s),u=1-p2.angleTo(e)/c;return Math.sign(p2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var h2=class e extends yc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=m2(m,c,`z`,`y`,i,n),f[a+1]=1-m2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-m2(m,c,`z`,`y`,i,n),f[a+1]=1-m2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-m2(m,c,`x`,`z`,i,e),f[a+1]=m2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-m2(m,c,`x`,`z`,i,e),f[a+1]=1-m2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-m2(m,c,`x`,`y`,i,e),f[a+1]=1-m2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=m2(m,c,`x`,`y`,i,e),f[a+1]=1-m2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},g2=new gd({vertexColors:!0,metalness:.88,roughness:.3}),_2=new gd({vertexColors:!0,metalness:0,roughness:.55}),v2=new es({vertexColors:!0});v2.color.setScalar(2);var y2=Math.PI/2,b2=(e,t)=>{let n=new W(e),r=new W(t);return(e,t,i)=>i.copy(n).lerp(r,a2(e.x*60+e.y*90,e.z*7)*.65+a2(e.y*160,e.z*14)*.35)},x2=b2(`#4a2210`,`#a8622c`),S2=`#8b96a3`,C2=`#2b3038`,w2=`#e0a83c`,T2=(e,t,n,r,i={},a=.012)=>Y(new h2(e,t,n,3,Math.min(a,e/2.1,t/2.1,n/2.1)),r,i),E2=(e,t,n,r,i=0,a=0,o=e)=>Y(Z(o,e,t,18),r,{at:[i,a,n],turn:[-y2,0,0]}),e4=(e,t,n,r,i=0,a=0)=>Y(new ad(e,t,8,20),r,{at:[i,a,n]}),t4=(e,t,n,r,i={})=>Y(new bc(.5,1,6,14,24).rotateX(y2),r,{...i,size:[e,t,n/2]}),n4=(e,t=.3)=>[Y(t2([[0,0,.02],[0,-.03,.14],[0,-.075,t],[0,-.1,t+.17]],e=>.026+.04*e*e,18,14),e,{size:[.72,1.25,1]}),T2(.05,.155,.02,C2,{at:[0,-.125,t+.175],turn:[.12,0,0]})],r4=(e=0,t=-.055)=>Y(new ad(.032,.005,6,18),w2,{at:[0,t,e],turn:[0,y2,0]}),i4=(e,t,n)=>n.set(Math.sin(e.y*46+Math.atan2(e.z,e.x)*2)>0?`#f0162c`:`#ffffff`),a4=[`#ff3b3b`,`#ffd23a`,`#38e07a`,`#3aa8ff`,`#ff5ad0`],o4={popper:()=>({muzzle:[0,.03,-.72],hold:[0,-.03,-.3],metal:[E2(.014,.62,-.4,S2,0,.03),T2(.042,.055,.2,`#78828e`,{at:[0,.018,0]}),e4(.018,.005,-.69,w2,0,.03),T2(.006,.026,.012,C2,{at:[0,.055,-.69]}),T2(.02,.018,.02,C2,{at:[0,.055,-.06]}),r4()],matte:[...n4(x2),t4(.044,.042,.42,x2,{at:[0,0,-.27]})],action:{metal:[E2(.009,.1,.05,`#dfe6ee`,0,.045),Y(Z(.006,.006,.05),`#dfe6ee`,{at:[.03,.04,.08],turn:[0,0,1.2]}),Y(X(.012),`#dfe6ee`,{at:[.056,.031,.08]})]}}),double:()=>({muzzle:[0,.03,-.6],hold:[0,-.03,-.26],metal:[E2(.023,.56,-.32,`#5c6672`,-.024,.03),E2(.023,.56,-.32,`#5c6672`,.024,.03),...[-.024,.024].flatMap(e=>[e4(.021,.005,-.6,`#aeb8c4`,e,.03),Y(new xc(.018,14),`#050506`,{at:[e,.03,-.602],turn:[0,Math.PI,0]})]),T2(.088,.075,.15,`#c4ccd6`,{at:[0,.012,.02]},.02),Y(X(.008),w2,{at:[0,.058,-.58]}),r4(.03),T2(.012,.03,.016,C2,{at:[-.02,.06,.09],turn:[.6,0,0]}),T2(.012,.03,.016,C2,{at:[.02,.06,.09],turn:[.6,0,0]})],matte:[...n4(b2(`#3a130c`,`#b0482a`),.31),t4(.082,.05,.27,b2(`#3a130c`,`#b0482a`),{at:[0,-.008,-.22]})]}),repeater:()=>({muzzle:[0,.042,-.74],hold:[0,-.02,-.32],metal:[E2(.016,.66,-.4,`#4d5763`,0,.042),E2(.013,.56,-.36,`#4d5763`,0,.008),T2(.046,.098,.2,w2,{at:[0,.012,0]},.016),e4(.026,.006,-.4,w2,0,.026),e4(.026,.006,-.6,w2,0,.026),T2(.006,.03,.02,w2,{at:[0,.07,-.71]}),T2(.03,.02,.014,C2,{at:[0,.07,-.08]}),T2(.012,.035,.018,C2,{at:[0,.07,.1],turn:[.7,0,0]})],matte:[...n4(b2(`#5a2a10`,`#c98138`)),t4(.05,.055,.26,b2(`#5a2a10`,`#c98138`),{at:[0,.008,-.23]})],action:{metal:[Y(t2([[0,-.035,-.02],[0,-.09,0],[0,-.1,.06],[0,-.09,.13],[0,-.055,.12],[0,-.045,.06]],.0065,24,8),w2)]}}),tommy:()=>({muzzle:[0,.03,-.6],hold:[0,-.07,-.3],metal:[E2(.016,.36,-.4,`#59636f`,0,.03),...Array.from({length:9},(e,t)=>e4(.024,.0045,-.27-t*.024,`#7b8693`,0,.03)),E2(.024,.07,-.56,C2,0,.03),T2(.056,.082,.36,`#454e59`,{at:[0,.018,-.05]},.014),Y(Z(.098,.098,.058,30),`#59636f`,{at:[0,-.105,-.12],turn:[y2,0,0]}),Y(Z(.08,.08,.063,26),`#8a95a2`,{at:[0,-.105,-.12],turn:[y2,0,0]}),Y(Z(.02,.02,.072,12),w2,{at:[0,-.105,-.12],turn:[y2,0,0]}),r4(.03)],matte:[...n4(x2,.3),Y(t2([[0,0,-.27],[0,-.05,-.29],[0,-.11,-.28]],.021,10,12),x2),t4(.044,.04,.16,x2,{at:[0,0,-.29]}),Y(t2([[0,-.02,.09],[0,-.07,.11],[0,-.13,.13]],.021,10,12),x2),...Array.from({length:46},(e,t)=>Y(new id(.013),t%3?`#e01f36`:`#ffd84a`,{at:[Math.cos(t*.85)*.032,.03+Math.sin(t*.85)*.032,-.25-t*.0058],turn:[t,t*2,t*3]}))]}),longjohn:()=>({muzzle:[0,.03,-.98],hold:[0,-.03,-.32],metal:[E2(.02,.82,-.5,`#3b444f`,0,.03,.015),E2(.028,.11,-.93,C2,0,.03),T2(.05,.066,.27,`#59636f`,{at:[0,.018,-.03]}),E2(.023,.27,-.03,`#20252c`,0,.112),E2(.026,.09,-.2,`#20252c`,0,.112,.036),E2(.034,.07,.13,`#20252c`,0,.112,.026),e4(.035,.004,-.245,w2,0,.112),T2(.018,.045,.024,C2,{at:[0,.075,-.1]}),T2(.018,.045,.024,C2,{at:[0,.075,.05]}),Y(Z(.013,.013,.035),w2,{at:[0,.145,-.03]}),r4(.04),...[-1,1].map(e=>Y(Z(.006,.006,.22),S2,{at:[e*.05,-.055,-.6],turn:[.5,0,e*.45]}))],matte:[...n4(b2(`#8f1420`,`#e04a48`),.33),t4(.052,.052,.42,b2(`#8f1420`,`#e04a48`),{at:[0,-.006,-.28]}),Y(X(.034,14),`#58c8ff`,{at:[0,.112,-.24],size:[1,1,.25]})],action:{metal:[Y(Z(.007,.007,.07),`#dfe6ee`,{at:[.045,.03,.06],turn:[0,0,1.2]}),Y(X(.015),`#dfe6ee`,{at:[.082,.018,.06]})]}}),sprout:()=>({muzzle:[0,.04,-.6],hold:[0,-.03,-.33],metal:[E2(.058,.42,-.36,`#4c8a4a`,0,.04),e4(.06,.012,-.57,w2,0,.04),e4(.06,.008,-.2,w2,0,.04),Y(new xc(.052,20),`#070a07`,{at:[0,.04,-.572],turn:[0,Math.PI,0]}),T2(.05,.06,.18,C2,{at:[0,.01,.06]}),T2(.03,.04,.014,w2,{at:[0,.115,-.42]}),r4(.05)],matte:[...n4(x2,.31),t4(.05,.045,.2,x2,{at:[0,-.03,-.32]})],spinner:{at:[0,.02,-.08],metal:[E2(.09,.03,.065,`#4c8a4a`),E2(.09,.03,-.065,`#4c8a4a`)],matte:Array.from({length:6},(e,t)=>Y(X(.04,12),(e,t,n)=>n.set(`#4f9a2c`).lerp(new W(`#c4e87a`),a2(e.x*90,e.y*90+e.z*50)),{at:[Math.cos(t*1.047)*.062,Math.sin(t*1.047)*.062,0]}))}}),candy:()=>({muzzle:[0,0,-.72],hold:[-.02,.06,-.12],metal:[E2(.085,.2,.05,`#39424d`),e4(.086,.01,-.05,w2),e4(.086,.01,.14,w2),T2(.14,.1,.16,`#59636f`,{at:[0,-.02,.2]},.03),T2(.12,.14,.17,`#c01f2c`,{at:[-.13,-.06,.05]},.02),Y(Z(.012,.012,.16),S2,{at:[0,.13,.02],turn:[y2,0,0]})],matte:[Y(t2([[0,-.06,.24],[0,-.13,.26],[0,-.17,.27]],.024,8,12),C2),Y(Z(.02,.02,.14,12),`#1f8f4a`,{at:[0,.135,.02],turn:[y2,0,0]})],spinner:{at:[0,0,-.36],matte:Array.from({length:6},(e,t)=>Y(new Sc(.02,.02,.68,12,40),i4,{at:[Math.cos(t*1.047)*.05,Math.sin(t*1.047)*.05,0],turn:[-y2,0,0]})),metal:[E2(.082,.02,-.3,w2),E2(.082,.02,.05,w2),E2(.014,.66,0,C2)]}}),fairy:()=>({muzzle:[0,.03,-.62],hold:[0,-.02,-.28],metal:[E2(.03,.34,-.3,`#d6dee8`,0,.03,.02),T2(.075,.1,.26,`#f2f6fb`,{at:[0,.015,0]},.03),...[0,1,2,3].map(e=>e4(.062-e*.009,.008,-.2-e*.08,w2,0,.03)),Y(X(.022),w2,{at:[0,.03,-.49]}),...[0,1,2].map(e=>Y(Z(.005,.003,.17),w2,{at:[Math.cos(e*2.09)*.028,.03+Math.sin(e*2.09)*.028,-.55],turn:[-y2,0,0]})),r4(.05)],matte:[Y(t2([[0,-.02,.08],[0,-.08,.11],[0,-.14,.13]],.026,8,12),`#1f8f4a`),...n4(`#1f8f4a`,.28)],light:[Y(X(.036,16),`#8ff4ff`,{at:[0,.03,-.62]}),...Array.from({length:16},(e,t)=>Y(X(.0115,8),a4[t%5],{at:[Math.cos(t*1.25)*.056,.02+Math.sin(t*1.25)*.066,.1-t*.024]}))]})};function s4(e,t){let n=(e,n)=>{e?.length&&t.add(new K(e2(e),n))};n(e.metal,g2),n(e.matte,_2),n(e.light,v2)}var c4=new Map;function l4(e){let t=c4.get(e);if(t)return t;let n=o4[e](),r=new li;s4(n,r),s4({matte:[...u4([0,-.075,.1],1),...u4(n.hold,-1)]},r),r.children[r.children.length-1].name=`hands`;let i=null;n.spinner&&((i=new li).position.set(...n.spinner.at),s4(n.spinner,i),r.add(i));let a=null;n.action&&(a=new li,s4(n.action,a),r.add(a));let o=new ci;o.position.set(...n.muzzle),r.add(o);let s={root:r,muzzle:o,spinner:i,action:a};return c4.set(e,s),s}function u4([e,t,n],r){let i=(e,t,n)=>n.set(`#1c7f45`).lerp(new W(`#38b56a`),a2(e.x*14+9,e.y*22)*.9),a=(e,t,n)=>n.set(`#a3121e`).lerp(new W(`#e63240`),a2(e.x*8,e.y*9+e.z*5)),o=r===1?[.1,-.13,.27]:[-.2,-.22,.3],s=(r,i=0)=>[e+o[0]*r,t-.012+o[1]*r+i,n+o[2]*r];return[Y(X(.056,16),i,{at:s(0),size:[.95,.8,1.2]}),Y(X(.026,12),i,{at:[e-r*.046,t+.022,n-.008],size:[.8,1.5,.9]}),Y(t2([s(.1),s(.3)],.044,4,14),i),Y(t2([s(.26),s(.42)],e=>.054+.012*Math.sin(e*Math.PI),8,16),`#ffffff`),Y(t2([s(.38),s(1.2),s(2.4)],e=>.052+.02*e,10,16),a)]}var d4=(e,t)=>{let n=e.root.getObjectByName(`hands`);n&&(n.visible=t)},f4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},p4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},m4=new np(-1,1,1,-1,0,1),h4=new class extends ho{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},g4=class{constructor(e){this._mesh=new K(h4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_4=class extends p4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof md?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dd.clone(e.uniforms),this.material=new md({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new g4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},v4=class extends p4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},y4=class extends p4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},b4=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new rr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _4(f4),this.copyPass.material.blending=0,this.timer=new lp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}v4!==void 0&&(r instanceof v4?n=!0:r instanceof y4&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},x4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},S4=class extends p4{constructor(){super(),this.isOutputPass=!0,this.uniforms=dd.clone(x4.uniforms),this.material=new hd({name:x4.name,uniforms:this.uniforms,vertexShader:x4.vertexShader,fragmentShader:x4.fragmentShader}),this._fsQuad=new g4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_n.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},C4=class extends p4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},w4={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},T4=class e extends p4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new rr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new rr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=w4;this.highPassUniforms=dd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new md({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dd.clone(f4.uniforms),this.blendMaterial=new md({uniforms:this.copyUniforms,vertexShader:f4.vertexShader,fragmentShader:f4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new es,this._fsQuad=new g4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new md({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new md({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};T4.BlurDirectionX=new V(1,0),T4.BlurDirectionY=new V(0,1);var E4={colour:{value:new W(`#bfe0ff`)},strength:{value:.55}};function e3(e={}){let t=new gd({vertexColors:!0,roughness:.72,metalness:0,side:2,...e});return t.onBeforeCompile=e=>{e.uniforms.rimColour=E4.colour,e.uniforms.rimStrength=E4.strength,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 rimColour;
uniform float rimStrength;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float rimEdge = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += rimColour * rimEdge * rimStrength * (0.35 + 0.65 * clamp(normal.y * 0.5 + 0.5, 0.0, 1.0));`)},t.customProgramCacheKey=()=>`character`,t}var t3=new gd({vertexColors:!0,roughness:.9}),n3=new es({vertexColors:!0,toneMapped:!0});n3.color.setScalar(2.4);var r3={body:[[0,`#2a130a`],[.55,`#6d3516`],[.8,`#a45f25`],[1,`#f0c98a`]],chest:[[0,`#3a1a0c`],[.6,`#8d4a1e`],[.85,`#c97f38`],[1,`#ffe0a8`]],tail:[[0,`#5a2a12`],[.45,`#9a5222`],[.62,`#1c0d08`],[.76,`#1c0d08`],[.84,`#d98f3e`],[1,`#fff0cf`]],wing:[[0,`#3a1d10`],[.5,`#7a4a2a`],[.8,`#d9bfa0`],[1,`#fff4e2`]],neck:`#d8453a`,face:`#7fb4d6`,leg:`#f08a2c`,wattle:`#e3231c`},i3=e=>({...r3,...e}),a3={bronze:r3,runner:i3({body:[[0,`#8a6a4e`],[.6,`#d8b890`],[1,`#fff6e6`]],chest:[[0,`#a98360`],[.6,`#ecd3b0`],[1,`#ffffff`]],tail:[[0,`#a87a50`],[.55,`#e2bd8c`],[.66,`#d0352b`],[.78,`#d0352b`],[.86,`#ffffff`],[1,`#ffffff`]],wing:[[0,`#a98360`],[.6,`#e8cfae`],[1,`#ffffff`]]}),flyer:i3({body:[[0,`#1c2f44`],[.6,`#3f6a8c`],[1,`#c4e4f4`]],chest:[[0,`#35526b`],[.6,`#7ea9c4`],[1,`#f0fbff`]],tail:[[0,`#26425c`],[.5,`#4d83ab`],[.65,`#12202f`],[.78,`#12202f`],[.86,`#ffcf4a`],[1,`#fff3c0`]],wing:[[0,`#26425c`],[.55,`#5e96bd`],[1,`#eefaff`]]}),charger:i3({body:[[0,`#240505`],[.6,`#7a1512`],[1,`#e8603a`]],chest:[[0,`#3a0a08`],[.6,`#a12a1a`],[1,`#ffa05a`]],tail:[[0,`#4a0c0a`],[.5,`#b52a1c`],[.64,`#160505`],[.78,`#160505`],[.86,`#ff9a2e`],[1,`#ffe08a`]],wing:[[0,`#3a0a08`],[.6,`#8f2318`],[1,`#ffb070`]]}),snowballer:i3({body:[[0,`#8fa6b8`],[.6,`#dbe8f0`],[1,`#ffffff`]],chest:[[0,`#a5bccc`],[.6,`#f0f6fa`],[1,`#ffffff`]],tail:[[0,`#9ab4c6`],[.5,`#e6f0f6`],[.64,`#5a8fb8`],[.78,`#5a8fb8`],[.86,`#ffffff`],[1,`#ffffff`]],wing:[[0,`#9ab4c6`],[.6,`#e2edf4`],[1,`#ffffff`]]}),tinhead:i3({body:[[0,`#1c1a16`],[.6,`#54493a`],[1,`#cbb58c`]],chest:[[0,`#2a251d`],[.6,`#6f5f48`],[1,`#e2cda0`]]}),rocket:i3({body:[[0,`#2a0b38`],[.6,`#74309a`],[1,`#e6a8ff`]],chest:[[0,`#3d1452`],[.6,`#9a4cc0`],[1,`#f6d4ff`]],tail:[[0,`#3d1452`],[.5,`#8d3cb4`],[.64,`#1a0626`],[.78,`#1a0626`],[.86,`#5ff0d0`],[1,`#d8fff6`]],wing:[[0,`#3d1452`],[.6,`#8a45ac`],[1,`#f0c8ff`]]}),ninja:i3({body:[[0,`#07080c`],[.6,`#20242e`],[1,`#596378`]],chest:[[0,`#0b0d12`],[.6,`#2b303c`],[1,`#6d7890`]],tail:[[0,`#0b0d12`],[.5,`#262b36`],[.64,`#c01f2a`],[.76,`#c01f2a`],[.84,`#1a1d25`],[1,`#79859c`]],wing:[[0,`#0b0d12`],[.6,`#2a2f3b`],[1,`#6d7890`]],face:`#c9a184`,neck:`#1a1d25`}),golden:i3({body:[[0,`#8a5200`],[.6,`#eaa81a`],[1,`#fff0a0`]],chest:[[0,`#a86a00`],[.6,`#ffc93a`],[1,`#fff7c8`]],tail:[[0,`#9a6000`],[.5,`#f5b822`],[.66,`#b87400`],[.76,`#b87400`],[.84,`#ffe27a`],[1,`#fffbe0`]],wing:[[0,`#a86a00`],[.6,`#f7bd2c`],[1,`#fff6c0`]],neck:`#ffb52e`,face:`#ffe48a`,leg:`#ffc02e`,wattle:`#ff6a2a`}),chick:i3({body:[[0,`#b8741a`],[.6,`#ffc93f`],[1,`#fff2a8`]],chest:[[0,`#c9851f`],[.6,`#ffd75a`],[1,`#fff7c4`]],tail:[[0,`#c9851f`],[.6,`#ffcf4a`],[1,`#fff2a8`]],wing:[[0,`#c9851f`],[.6,`#ffcf4a`],[1,`#fff2a8`]],neck:`#ffcf4a`,face:`#ffd968`,wattle:`#ff7a3a`}),blaster:i3({body:[[0,`#0c4a44`],[.6,`#2aa58c`],[1,`#b8fbe2`]],chest:[[0,`#126458`],[.6,`#4fd0b0`],[1,`#e4fff4`]],tail:[[0,`#0f5a50`],[.5,`#35b89a`],[.62,`#ffffff`],[.74,`#ffffff`],[.8,`#ffb81e`],[1,`#ffd95a`]],wing:[[0,`#126458`],[.6,`#3dbd9e`],[1,`#dcfff2`]],face:`#9fdcc8`}),boss:i3({body:[[0,`#160606`],[.5,`#4a1512`],[.8,`#8f3018`],[1,`#ffb45a`]],chest:[[0,`#260a08`],[.6,`#7a2416`],[.85,`#c85a24`],[1,`#ffd58a`]],tail:[[0,`#2a0a0a`],[.4,`#7a1a16`],[.56,`#0c0404`],[.68,`#0c0404`],[.76,`#ff7a1e`],[.88,`#ffd24a`],[1,`#fff6c8`]],wing:[[0,`#200808`],[.5,`#5f1a14`],[.8,`#d2622a`],[1,`#ffe0a0`]],neck:`#c2281f`,face:`#6c8fb8`,leg:`#e0661e`,wattle:`#ff1f14`})},o3={x:.4,y:.42,z:.52};function s3(e,t,n){let r=[Y(X(.5,10),e.wing[1][1],{at:[.17,0,.02],size:[.42,.13,.32]})],i=n?4:8;for(let t=0;t<i;t++){let a=t/(i-1);r.push(r2(n2(n?.26:.34+.34*a,n?.16:.17,e.wing,.05,6),{at:[.06+a*.28,.02-t*.004,.04],turn:[0,Math.PI-a*1.35,0]}))}for(let t=0;t<(n?0:5);t++){let n=t/4;r.push(r2(n2(.25,.16,e.body,.02,4),{at:[.04+n*.26,.05,.08],turn:[.1,Math.PI-n*1.1,0]}))}let a=e2(r);return t===-1&&a.scale(-1,1,1),a}function c3(e,t,n,r,i=`#d4202a`){return[Y(new ad(.19,.055,8,18),`#ffffff`,{at:[e,t,n],turn:[Math.PI/2-.15,0,0],size:r}),Y(t2([[0,0,0],[0,.16,-.02],[.06,.29,-.09],[.19,.27,-.16]],e=>.185*(1-e)+.02,10,14),i,{at:[e,t,n],size:r}),Y(X(.06,10),`#ffffff`,{at:[e+.2*r,t+.25*r,n-.17*r],size:r})]}function l3(e,[,t,n],r){let i=(e,i,a)=>Y(new ad(+r,a,8,22),e,{at:[0,t+i,n],turn:[Math.PI/2-.12,0,0],size:[1,1.04,1.5]});switch(e){case`bronze`:return c3(0,t+.14,n-.03,.9);case`chick`:return c3(0,t+.18,n-.03,1,`#1f8f4a`);case`golden`:return c3(0,t+.14,n-.03,.9,`#fff4c4`);case`runner`:return[i(`#e8302a`,.115,.026),i(`#ffffff`,.125,.018)];case`flyer`:return[Y(X(r*1.09,16),`#6a3c1e`,{at:[0,t+.035,n-.035],size:[1,1,.98]}),...[-1,1].flatMap(e=>[Y(new ad(.075,.02,8,16),`#d9a441`,{at:[e*.095,t+.175,n+.125],turn:[-.6,0,0]}),Y(X(.07,10),`#9fe6ff`,{at:[e*.095,t+.175,n+.12],turn:[-.6,0,0],size:[1,1,.4]})]),Y(new ad(.15,.055,8,18),`#e63b2e`,{at:[0,t-.29,n-.09],turn:[Math.PI/2,0,0]}),Y(Q(.1,.04,.42),`#e63b2e`,{at:[.08,t-.27,n-.38],turn:[.25,-.2,0]})];case`charger`:return[Y(new rd(r*1.12,18,8,0,Math.PI*2,0,Math.PI/2),`#8d97a3`,{at:[0,t+.075,n-.02]}),Y(new ad(r*1.1,.028,8,20),`#d9a441`,{at:[0,t+.085,n-.02],turn:[Math.PI/2,0,0]}),...[-1,1].map(e=>Y(t2([[e*.17,t+.16,n-.02],[e*.33,t+.18,n-.02],[e*.39,t+.36,n+.02]],e=>.062*(1-e)+.006,8,10),`#fff2d4`))];case`snowballer`:return[Y(new rd(r*1.12,16,10,0,Math.PI*2,0,Math.PI/2),(e,t,n)=>n.set(Math.floor((e.y+1)*26)%2?`#1f9d6a`:`#f4fbff`),{at:[0,t+.085,n-.02],size:[1,1.15,1]}),i(`#d8343a`,.09,.034),Y(X(.075,10),`#ffffff`,{at:[0,t+.37,n-.02]}),Y(new ad(.15,.06,8,18),`#1f9d6a`,{at:[0,t-.3,n-.09],turn:[Math.PI/2,0,0]})];case`ninja`:return[Y(X(r*1.07,18),`#15171e`,{at:[0,t+.045,n-.045]}),i(`#d01f2c`,.125,.028),Y(Q(.05,.02,.34),`#d01f2c`,{at:[.05,t+.1,n-.36],turn:[.35,.25,0]}),Y(Q(.05,.02,.28),`#d01f2c`,{at:[-.04,t+.07,n-.33],turn:[.6,-.2,0]})];case`blaster`:return[Y(new rd(r*1.2,18,8,0,Math.PI*2,0,Math.PI/2),`#fff6e2`,{at:[0,t+.07,n-.03],size:[1,1.25,1]}),...Array.from({length:9},(e,t)=>t/9*Math.PI*2).map(e=>Y(new Cc(.075,.1,4),`#fff6e2`,{at:[Math.sin(e)*r*1.13,t+.045,n-.03+Math.cos(e)*r*1.13],turn:[Math.PI,e,0],size:[1,1,.35]})),...[[.1,.24,.12],[-.12,.22,.09],[.02,.3,.06],[-.05,.2,.2]].map(([e,r,i])=>Y(X(.022,7),`#b8743a`,{at:[e,t+r,n+i-.03]}))];case`boss`:{let e=[Y(new Sc(.2,.185,.12,24,1,!0),`#8a2be2`,{at:[0,t+.2,n-.03]})];for(let r=0;r<8;r++){let i=r/8*Math.PI*2;e.push(Y(new Cc(.078,.17,4),r%2?`#a23cf5`:`#7a1fd0`,{at:[Math.sin(i)*.195,t+.32,n-.03+Math.cos(i)*.195],turn:[0,i,0],size:[1,1,.25]})),e.push(Y(X(.022,8),`#ffd84a`,{at:[Math.sin(i)*.2,t+.41,n-.03+Math.cos(i)*.2]}))}return e}default:return[]}}var u3=new Map,d3=()=>({stride:0,effort:0,wings:0,flap:0,peck:0,fan:1,look:0,moon:0}),f3=.88,p3=class{costume;root=new li;torso=new li;head;tail;material;wings;legs;pan=null;constructor(e){this.costume=e;let t=function(e){let t=u3.get(e);if(!t){let n=a3[e],r=e===`chick`;t={body:e2([...function(e,t){let n=[Y(X(1,20),(t,n,r)=>r.set(e.body[1][1]).lerp(new W(e.chest[1][1]),B.clamp(t.z,0,1)),{size:[o3.x,o3.y,o3.z]})],r=t?7:11,i=new H,a=new H,o=new H,s=new H,c=new or;for(let l=0;l<r;l++){let u=B.lerp(.94,.1,l/(r-1))*Math.PI,d=Math.sin(u),f=Math.max(5,Math.round((t?11:17)*d));for(let r=0;r<f;r++){let p=(r+l%2*.5)/f*Math.PI*2;s.set(Math.cos(p)*d*o3.x,Math.sin(p)*d*o3.y,Math.cos(u)*o3.z),i.set(s.x/o3.x**2,s.y/o3.y**2,s.z/o3.z**2).normalize(),a.set(0,-.25,-1).addScaledVector(i,-a.dot(i)).normalize(),o.crossVectors(i,a).normalize(),a.crossVectors(o,i);let m=Math.cos(u)>.25?e.chest:e.body,h=(t?.3:.26)*(.85+.3*Math.abs(Math.sin(r*12.9+l*4.1))),g=n2(h,h*.78,m,t?-.25:-.06,4);c.makeBasis(o,i,a).setPosition(s.multiplyScalar(.99)),n.push(g.applyMatrix4(c))}}return n}(n,r),...function(e){if(e===`rocket`){let e=[Y(Z(.11,.11,.62,14),(e,t,n)=>n.set(Math.floor((e.y+1)*11)%2?`#ff3a4a`:`#fff3d0`),{at:[0,.5,-.12],turn:[Math.PI/2-.1,0,0]}),Y(new Cc(.15,.24,14),`#ffd23a`,{at:[0,.54,.31],turn:[Math.PI/2-.1,0,0]})];for(let t of[-.2,.2])e.push(Y(Q(.03,.5,.06),`#2b2f3a`,{at:[t*1.5,.3,0],turn:[0,0,-t*2.6]}));return e}return e===`runner`?[Y(new rd(1,20,12,0,Math.PI*2,1.15,.7),`#e8302a`,{size:[o3.x*1.17,o3.z*.95,o3.y*1.17],turn:[Math.PI/2,0,0],at:[0,0,-.05]})]:e===`blaster`?[...[-1,1].map(e=>Y(X(.21,18),(e,t,n)=>n.set(`#ff9aa8`).lerp(new W(`#ffd0d2`),B.clamp(.5+e.y*2.4,0,1)),{at:[e*.155,-.04,-.53],size:[.95,1.05,.95]})),Y(X(.085,12),`#fff6e2`,{at:[0,-.04,-.68],size:[1,1,1.25]})]:e===`boss`?[Y(new xc(.34,24,Math.PI,Math.PI),(e,t,n)=>n.set((Math.floor(e.x*13+50)+Math.floor(e.y*13+50))%2?`#ffffff`:`#e0332c`),{at:[0,.2,.535],turn:[-.5,0,0],size:[1,1.25,1]})]:[]}(e)]),head:function(e,t){let n=[],r=e===`chick`,i=[`charger`,`ninja`,`rocket`,`boss`,`snowballer`,`tinhead`,`chick`,`blaster`].includes(e),a=r?.24:.52,o=r?.25:.2,s=[0,a,r?.12:.17],c=new W(t.neck),l=new W(t.face);if(n.push(Y(t2([[0,-.12,-.12],[0,.12,.06],[0,a*.65,.07],s],e=>.17-.075*Math.sin(Math.min(1,e*1.15)*Math.PI*.5),10,12),(e,t,n)=>n.copy(c).lerp(l,B.smoothstep(e.y,a*.3,a*.95))),Y(X(o,20),t.face,{at:s,size:[.95,1,1.04]})),!r&&e!==`ninja`)for(let e=0;e<16;e++){let r=e*2.4,i=.03+e%5*.045;n.push(Y(X(.032+e%3*.008,7),t.wattle,{at:[Math.cos(r)*.115,i,.05+Math.sin(r)*.115]}))}let[,u,d]=s;n.push(Y(new Cc(.075,.2,10),`#ffb52e`,{at:[0,u-.015,d+o+.055],turn:[Math.PI/2+.18,0,0],size:[1,1,.75]}),Y(new Cc(.055,.13,10),`#e08a1a`,{at:[0,u-.07,d+o+.02],turn:[Math.PI/2+.3,0,0],size:[1,1,.6]})),r||n.push(Y(t2([[0,u+.1,d+o*.85],[.02,u+.09,d+o+.07],[.075,u-.01,d+o+.09],[.085,u-.13,d+o+.07]],e=>.026+.018*e,10,8),t.wattle),Y(X(.047,8),t.wattle,{at:[.085,u-.14,d+o+.07]}),Y(X(.075,12),t.wattle,{at:[0,u-.2,d+.13],size:[.8,1.7,.8]}));let f=r?.085:.078;for(let t of[-1,1]){let a=[t*.095,u+.055,d+o*.78];n.push(Y(X(f,14),e===`boss`?`#ffe9a0`:`#ffffff`,{at:a}),Y(X(f*.55,10),e===`boss`?`#d01010`:`#0b0b12`,{at:[a[0]-t*.012,a[1]-.004,a[2]+f*.62]}),Y(X(f*.18,6),`#ffffff`,{at:[a[0]+.012,a[1]+.025,a[2]+f*1.1]})),i&&n.push(Y(Q(.16,.036,.07),e===`ninja`?`#11131a`:r?`#8a4a10`:`#2a0c08`,{at:[a[0],a[1]+.075,a[2]+.04],turn:[.1,0,t*.45]}))}return n.push(...l3(e,s,o)),e2(n)}(e,n),tail:function(e,t){let n=[],r=t?[{n:19,length:1.12,width:.27,spread:1.75,z:0},{n:15,length:.82,width:.24,spread:1.55,z:.05},{n:11,length:.52,width:.2,spread:1.35,z:.1}]:[{n:15,length:.86,width:.25,spread:1.6,z:0},{n:11,length:.56,width:.22,spread:1.4,z:.05}];for(let t of r)for(let r=0;r<t.n;r++){let i=r/(t.n-1)*2-1,a=n2(t.length*(1-.1*i*i),t.width,e.tail,.1,9);r2(a,{turn:[-Math.PI/2,0,0]}),r2(a,{turn:[0,Math.PI,0]}),r2(a,{at:[0,0,t.z+r%2*.012],turn:[0,0,-i*t.spread]}),n.push(a)}return e2(n)}(n,e===`boss`),wings:[s3(n,1,r),s3(n,-1,r)],leg:function(e,t){let n=e.leg,r=[Y(X(.12,10),e.body[1][1],{at:[0,-.02,0],size:[1,1.5,1.1]}),Y(Z(.032,.036,.32,8),n,{at:[0,-.28,0]})];if(t)r.push(Y(X(.09,10),t,{at:[0,-.44,.05],size:[.85,.62,1.55]}),Y(Q(.15,.035,.28),`#ffffff`,{at:[0,-.485,.055]}));else for(let e of[-.55,0,.55,Math.PI]){let t=e===Math.PI?.1:.19;r.push(Y(Z(.012,.03,t,6),n,{at:[Math.sin(e)*t*.5,-.455,Math.cos(e)*t*.5],turn:[Math.PI/2,0,-e]}))}return e2(r)}(n,e===`runner`?`#2a6fe0`:void 0)},u3.set(e,t)}return t}(e);this.material=e3(e===`golden`?{roughness:.25,metalness:.75}:{});let n=t=>{let n=new K(t,this.material);return n.castShadow=!0,n.receiveShadow=e===`boss`,n};this.root.add(this.torso),this.torso.position.y=f3,this.torso.add(n(t.body)),this.head=n(t.head),this.head.position.set(0,.2,.36),this.tail=n(t.tail),this.tail.position.set(0,.02,-.4),this.wings=t.wings.map(n),this.wings[0].position.set(o3.x*.82,.12,.12),this.wings[1].position.set(-o3.x*.82,.12,.12),this.legs=[n(t.leg),n(t.leg)],this.legs[0].position.set(.17,.5,0),this.legs[1].position.set(-.17,.5,0),this.torso.add(this.head,this.tail,...this.wings),this.root.add(...this.legs),e===`chick`&&this.tail.scale.setScalar(.42),e===`tinhead`&&(this.pan=new K(g3(),h3),this.pan.castShadow=!0,this.pan.position.set(0,.6,.15),this.pan.rotation.set(-.12,.5,0),this.head.add(this.pan))}pose(e){let t=Math.sin(e.stride);this.legs[0].rotation.x=t*.85*e.effort,this.legs[1].rotation.x=-t*.85*e.effort,this.legs[0].position.y=.5+Math.max(0,Math.cos(e.stride))*.1*e.effort,this.legs[1].position.y=.5+Math.max(0,-Math.cos(e.stride))*.1*e.effort,this.torso.position.y=f3+Math.abs(t)*.07*e.effort,this.torso.rotation.x=e.peck*.5+e.effort*.12-e.wings*.05+e.moon*.62,this.torso.rotation.z=t*.09*e.effort,this.head.rotation.x=e.peck*1.15-e.effort*.1+e.moon*.5,this.head.rotation.y=e.look,this.head.position.z=.36+Math.sin(e.stride*2)*.05*e.effort,this.wings.forEach((t,n)=>{let r=n===0?1:-1,i=1-e.wings;t.rotation.y=r*i*1.25,t.rotation.z=r*(e.flap*.95*e.wings-i*.28),t.rotation.x=i*.1;let a=1+e.wings*.45;t.scale.set(a,a,a)});let n=this.costume===`chick`?.42:.35+.65*e.fan;this.tail.scale.set(n*(this.costume===`chick`?1:.25+.75*e.fan),n,this.costume===`chick`?.42:1),this.tail.rotation.x=-.32-(1-e.fan)*.95+e.moon*.9}glow(e,t){this.material.emissive.set(e),this.material.emissiveIntensity=t}dispose(){this.material.dispose()}},m3=null,h3=new gd({vertexColors:!0,metalness:.85,roughness:.28,side:2});function g3(){return m3??=e2([Y(new Sc(.25,.27,.26,24,1,!0),`#c9d2dc`,{at:[0,.12,0]}),Y(new xc(.25,24),`#e2e9f0`,{at:[0,.25,0],turn:[-Math.PI/2,0,0]}),Y(new ad(.272,.016,8,26),`#f4f8fc`,{at:[0,-.01,0],turn:[Math.PI/2,0,0]}),Y(Z(.026,.034,.42,8),`#20232b`,{at:[0,.16,-.46],turn:[Math.PI/2,0,0]})])}var _3=40;function v3(e,t){let n=Float32Array.from({length:e**3*3},t),r=new Float32Array(_3**3),i=t=>(t+e)%e,a=0;for(let t=0;t<_3;t++)for(let o=0;o<_3;o++)for(let s=0;s<_3;s++){let c=s/_3*e,l=o/_3*e,u=t/_3*e,d=Math.floor(c),f=Math.floor(l),p=Math.floor(u),m=9;for(let t=-1;t<=1;t++)for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){let o=(i(d+a)+i(f+r)*e+i(p+t)*e*e)*3,s=(d+a+n[o]-c)**2+(f+r+n[o+1]-l)**2+(p+t+n[o+2]-u)**2;s<m&&(m=s)}r[a++]=1-Math.min(1,m)}return r}function y3(e=Math.random){let t=v3(5,e),n=v3(10,e),r=new ar(Uint8Array.from(t,(e,t)=>(e*.65+n[t]*.35)*255),_3,_3,_3);return r.format=D,r.minFilter=r.magFilter=o,r.wrapS=r.wrapT=r.wrapR=Eo,r.unpackAlignment=1,r.needsUpdate=!0,r}var b3={value:null};function x3(){b3.value??=y3()}var S3=`
  uniform highp sampler3D lumps;
  float billow(vec3 p) { return texture(lumps, p * 0.2).r; }`,C3=`${S3}
  uniform float age, roll, size, swell; varying vec3 where; varying float edge; varying float up;
  void main() {
    where = position * size + vec3(0.0, -age * roll, age * 0.1);
    vec3 p = position + normal * (billow(where) - 0.6) * swell;
    vec4 seen = modelViewMatrix * vec4(p, 1.0);
    edge = clamp(dot(normalize(normalMatrix * normal), normalize(-seen.xyz)), 0.0, 1.0);
    up = normal.y;
    gl_Position = projectionMatrix * seen;
  }`,w3=`${S3}
  uniform float heat, solid, glare; varying vec3 where; varying float edge; varying float up;
  void main() {
    float big = billow(where), fine = billow(where * 2.7 + 0.37);
    float height = big * 0.68 + fine * 0.32;
    // Compared with the smoke a little nearer the light, which shades each lump as if it were round.
    vec3 toLight = vec3(0.10, 0.17, 0.10);
    float lit = clamp(0.5 + (height - billow(where + toLight) * 0.68 - billow(where * 2.7 + 0.37 + toLight * 1.6) * 0.32) * 1.9 + up * 0.22, 0.0, 1.0);
    vec3 smoke = mix(vec3(0.075, 0.045, 0.055), vec3(0.62, 0.46, 0.38), lit) * (0.45 + 0.55 * smoothstep(0.35, 0.8, height));
    smoke += vec3(0.75, 0.20, 0.04) * glare * 1.5 * (0.25 + 0.75 * max(0.0, -up)) * (1.0 - smoothstep(0.4, 0.9, height));
    // The crests cool first and the fire is last seen down in the creases.
    float hot = clamp((heat * 1.5 - 0.2 - (height - 0.45) * 1.5) * 1.15, 0.0, 1.0) * smoothstep(0.0, 0.1, heat);
    vec3 fire = mix(vec3(0.42, 0.03, 0.01), vec3(1.0, 0.27, 0.03), smoothstep(0.0, 0.35, hot));
    fire = mix(fire, vec3(1.25, 0.66, 0.16), smoothstep(0.3, 0.7, hot));
    fire = mix(fire, vec3(1.5, 1.25, 0.75), smoothstep(0.7, 1.0, hot));
    vec3 c = mix(smoke, fire * (0.72 + 0.4 * height), smoothstep(0.0, 0.22, hot));
    float cover = smoothstep(0.02, 0.4, edge + (height - 0.6) * 0.3) * smoothstep(0.0, 0.4, solid * 1.5 - 0.1 - (1.0 - height) * 0.9);
    if (cover < 0.01) discard;
    gl_FragColor = vec4(c, cover);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,T3=(e,t,n)=>new md({transparent:!0,vertexShader:C3,fragmentShader:w3,uniforms:{lumps:b3,age:{value:0},heat:{value:1},solid:{value:1},glare:{value:0},roll:{value:e},size:{value:t},swell:{value:n}}}),E3=()=>new md({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{power:{value:1}},vertexShader:`varying float rim; void main() { vec4 seen = modelViewMatrix * vec4(position, 1.0); rim = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(-seen.xyz))); gl_Position = projectionMatrix * seen; }`,fragmentShader:`uniform float power; varying float rim; void main() { gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * pow(max(rim, 0.0), 7.0) * power, 1.0); }`});function e6(e,t){e.uniforms.solid.value=Math.max(0,t),e.depthWrite=t>.65}var t6=e=>1-(1-Math.min(1,Math.max(0,e)))**3,n6=(e,t)=>Math.floor(e*t+Math.random()),r6=1.25,i6=3.2,a6=[`#ff3b4e`,`#ffd23a`,`#2fd07a`,`#3aa8ff`,`#ff6ad5`,`#fff6e0`],o6=e=>(Math.random()-.5)*2*e,s6=new H,c6=class{smoke;sparks;group=new li;ball;wave;hat;hatSpeed=new H;fizzers=Array.from({length:11},()=>({at:new H,speed:new H,colour:``,life:0}));at=new H;reach=1;floor=0;age=1/0;constructor(e,t,n){this.smoke=e,this.sparks=t,this.ball=new K(n.ball,T3(.9,1.5,.9)),this.wave=new K(n.wave,E3()),this.hat=new K(n.hat,new gd({side:2,roughness:.6})),this.ball.frustumCulled=this.wave.frustumCulled=this.hat.frustumCulled=!1,this.group.add(this.ball,this.wave,this.hat),this.clear()}clear(){this.age=1/0,this.group.visible=!1;for(let e of this.fizzers)e.life=0}start(e,t,n){x3(),this.age=0,this.reach=t,this.floor=n,this.at.copy(e),this.group.visible=this.ball.visible=this.wave.visible=this.hat.visible=!0,this.ball.rotation.y=Math.random()*6,this.hat.position.copy(e),this.hat.material.color.set(a6[Math.floor(Math.random()*a6.length)]),this.hatSpeed.set(o6(2.5),11+Math.random()*3,o6(2.5)),this.fizzers.forEach((t,n)=>{let r=(n+Math.random()*.7)/this.fizzers.length*Math.PI*2;t.at.copy(e),t.speed.set(Math.cos(r)*(6+Math.random()*6),7+Math.random()*8,Math.sin(r)*(6+Math.random()*6)),t.colour=a6[n%a6.length],t.life=.7+Math.random()*.6}),this.pose()}get burning(){return this.age<r6}update(e){if(this.age!==1/0){if(this.age+=e,this.age>i6)this.clear();else{this.pose(),this.hatSpeed.y=Math.max(-1.7,this.hatSpeed.y-15*e),this.hat.position.addScaledVector(this.hatSpeed,e),this.hat.position.x+=Math.sin(this.age*5)*e*.9,this.hat.position.y=Math.max(this.floor+.15,this.hat.position.y),this.hat.rotation.set(Math.sin(this.age*4)*.5,this.age*3,Math.cos(this.age*3.3)*.5),this.hat.scale.setScalar(1.7*Math.min(1,this.age*8,(i6-this.age)*3));for(let t of this.fizzers)if(!(t.life<=0)){t.life-=e,t.speed.y-=16*e,t.at.addScaledVector(t.speed,e),t.at.y<this.floor&&(t.life=0);for(let n=n6(48,e);n>0;n--)this.sparks.add(t.at,s6.set(o6(.8),.3+o6(.6),o6(.8)),t.colour,.55,.42,-.9,3,1,1,2.4);n6(9,e)&&this.smoke.add(t.at,s6.set(0,.5,0),`#e9e4ea`,.2,.6,.6,-.2,1,.45)}}}}pose(){let{age:e,at:t,reach:n}=this;this.ball.visible=e<r6;let r=n*(.1+t6(e/.22)*.3+Math.min(e,r6)*.07);this.ball.position.copy(t).setY(t.y+t6(e/r6)*n*.22),this.ball.scale.set(r,r*.92,r);let{uniforms:i}=this.ball.material;i.age.value=e*1.6,i.heat.value=Math.max(0,.82-e/1.25),i.glare.value=Math.max(0,1-e),e6(this.ball.material,1-Math.max(0,e-.4)/.85);let a=Math.max(.1,e*34);this.wave.visible=a<n*2,this.wave.position.copy(t),this.wave.scale.setScalar(a),this.wave.material.uniforms.power.value=Math.max(0,1-a/(n*2))*1.4}},l6=7,u6=e=>(Math.random()-.5)*2*e,d6=new H,f6=class{smoke;sparks;group=new li;cap=new K(new rd(1,88,56),T3(.5,1.5,.75));collar=new K(new ad(1,.42,26,72).rotateX(Math.PI/2),T3(.6,1.9,.7));stalk=new K(new Sc(.72,1,1,36,20,!0).translate(0,.5,0),T3(1.3,1.7,.5));skirt=new K(new ad(1,.5,18,80).rotateX(Math.PI/2),T3(.3,3.4,.55));wave=new K(new rd(1,48,28),E3());mark=new K(new xc(1,40).rotateX(-Math.PI/2),new es({color:`#1a0c08`,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));chunks=Array.from({length:14},()=>({at:new H,speed:new H,life:0}));age=1/0;at=new H;size=1;constructor(e,t){this.smoke=e,this.sparks=t,this.group.add(this.mark,this.stalk,this.skirt,this.collar,this.cap,this.wave);for(let e of this.group.children)e.frustumCulled=!1;this.clear()}get glow(){return this.age>3.6?0:(1-this.age/3.6)**1.6}get burning(){return this.age<1/0}clear(){this.age=1/0,this.group.visible=!1;for(let e of this.group.children)e.visible=!1;for(let e of this.chunks)e.life=0}warn(e,t){this.group.visible=this.mark.visible=!0,this.mark.position.copy(e).setY(e.y+.12),this.mark.scale.setScalar(1.2+t*3.2),this.mark.material.opacity=.12+t*.5}start(e,t=1){x3(),this.size=t,this.age=0,this.at.copy(e),this.group.visible=!0;for(let e of this.group.children)e.visible=!0;for(let t of this.chunks)t.at.copy(e).setY(e.y+2),t.speed.set(u6(17),13+Math.random()*15,u6(13)+4),t.life=1.6+Math.random()*1.3;this.pose()}update(e){this.age!==1/0&&(this.age+=e,this.age>l6?this.clear():(this.pose(),this.scatter(e)))}pose(){let{age:e,at:t,size:n}=this,r=t6(e/.32),i=t6((e-.22)/2.6),a=t.y+(1.5+i*13.5)*n,o=(1+r*4.4+i*2.8+Math.max(0,e-2.6)*.45)*n,s=Math.max(0,1-e/4.6),c=1-Math.max(0,(e-4.2)/2.8);this.cap.position.set(t.x,a,t.z),this.cap.scale.set(o,o*(1-i*.36),o),this.collar.position.set(t.x,a-o*.26,t.z),this.collar.scale.set(o*.92,o*.62,o*.92),this.stalk.position.set(t.x,t.y-.4,t.z);let l=(1.4+r*1.1+i*.5)*n;this.stalk.scale.set(l,Math.max(.1,a-t.y),l);let u=2+t6(e/1.4)*6.4+e*.5;this.skirt.position.set(t.x,t.y+.4,t.z),this.skirt.scale.set(u,(2.4+i)*n,u);for(let[t,n]of[[this.cap,0],[this.collar,.05],[this.stalk,.12],[this.skirt,.3]]){let{uniforms:r}=t.material;r.age.value=e,r.heat.value=Math.max(0,s-n),e6(t.material,c),r.glare.value=this.glow}let d=Math.max(.1,e*62);this.wave.visible=d<95,this.wave.position.copy(t),this.wave.scale.setScalar(d),this.wave.material.uniforms.power.value=Math.max(0,1-d/95)*1.5,this.mark.position.copy(t).setY(t.y+.12),this.mark.scale.setScalar(7.5),this.mark.material.opacity=.72*Math.min(1,c*1.4)}scatter(e){for(let t of this.chunks)if(!(t.life<=0)){t.life-=e,t.speed.y-=17*e,t.at.addScaledVector(t.speed,e),t.at.y<this.at.y&&(t.life=0);for(let n=n6(40,e);n>0;n--)this.sparks.add(t.at,d6.set(u6(.5),.4,u6(.5)),Math.random()<.5?`#ffd27a`:`#ff7a1e`,.75,.3,-1.4,0,1,1,2);n6(22,e)&&this.smoke.add(t.at,d6.set(0,.6,0),`#6a5650`,.35,.9,.7,-.2,1,.55)}if(this.age>.5&&this.age<4.5)for(let t=n6(85,e);t>0;t--){let e=d6.set(u6(17),11+Math.random()*9,-3-Math.random()*24);this.sparks.add(e,new H(u6(1.2),-2.4-Math.random()*2,u6(1.2)),Math.random()<.6?`#ff9a3a`:`#ffe08a`,.07+Math.random()*.09,2.6,0,.6,.3,1,2.6)}}},p6=new H,m6=new or,h6=new dn,g6=new H,_6=new W,v6=new or().makeScale(0,0,0),y6=e=>(Math.random()-.5)*2*e,b6=class{points;pool;next=0;positions;tints;looks;constructor(e,t){this.pool=Array.from({length:e},()=>({life:0,span:1,at:new H,speed:new H,size:0,grow:0,drag:0,fall:0,alpha:1})),this.positions=new Float32Array(e*3),this.tints=new Float32Array(e*3),this.looks=new Float32Array(e*2);let n=new ho;n.setAttribute(`position`,new Ta(this.positions,3)),n.setAttribute(`tint`,new Ta(this.tints,3)),n.setAttribute(`looks`,new Ta(this.looks,2)),this.points=new pc(n,new md({transparent:!0,depthWrite:!1,blending:t?2:1,uniforms:{height:{value:800}},vertexShader:`attribute vec3 tint; attribute vec2 looks; uniform float height; varying vec4 colour; void main() { vec4 seen = modelViewMatrix * vec4(position, 1.0); colour = vec4(tint, looks.y); gl_PointSize = looks.y > 0.0 ? min(looks.x * height / max(0.2, -seen.z), height * 0.8) : 0.0; gl_Position = projectionMatrix * seen; }`,fragmentShader:`varying vec4 colour; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; float a = ${t?`pow(max(0.0, 1.0 - r), 1.7)`:`smoothstep(1.0, 0.25, r)`} * colour.a; if (a < 0.004) discard; gl_FragColor = vec4(colour.rgb, a); }`})),this.points.frustumCulled=!1}add(e,t,n,r,i,a=0,o=0,s=1.5,c=1,l=1){let u=this.next;this.next=(this.next+1)%this.pool.length;let d=this.pool[u];d.life=d.span=i,d.at.copy(e),d.speed.copy(t),d.size=r,d.grow=a,d.fall=o,d.drag=s,d.alpha=c,_6.set(n).multiplyScalar(l).toArray(this.tints,u*3)}update(e,t){this.pool.forEach((t,n)=>{if(t.life<=0){this.looks[n*2+1]=0;return}t.life-=e,t.speed.multiplyScalar(Math.exp(-t.drag*e)),t.speed.y-=t.fall*e,t.at.addScaledVector(t.speed,e),t.size+=t.grow*e,t.at.toArray(this.positions,n*3);let r=Math.max(0,t.life/t.span);this.looks[n*2]=t.size,this.looks[n*2+1]=t.alpha*Math.min(1,r*1.8)*Math.min(1,(1-r)*12+.3)});for(let e of[`position`,`tint`,`looks`])this.points.geometry.attributes[e].needsUpdate=!0;this.points.material.uniforms.height.value=t}clear(){for(let e of this.pool)e.life=0}},x6=320,S6=90,C6=class{group=new li;smoke=new b6(420,!1);sparks=new b6(900,!0);mushroom=new f6(this.smoke,this.sparks);shapes={ball:new rd(1,36,24),wave:new rd(1,28,18),hat:function(){let e=new Sc(.34,.31,.3,16,1,!0),{position:t}=e.attributes;for(let e=0;e<t.count;e++)t.getY(e)>0&&Math.round(Math.atan2(t.getX(e),t.getZ(e))/Math.PI*8)%2&&t.setY(e,-.02);return e2([Y(e,`#ffffff`)])}()};bangs=Array.from({length:my.carry},()=>new c6(this.smoke,this.sparks,this.shapes));flash=new tp(`#ffc070`,0,30,1.5);plumes;plumeMesh;nextPlume=0;streaks;streakMesh;nextStreak=0;roasts;nextRoast=0;rings;nextRing=0;flashFade=10;roastGeometry=function(){let e=(e,t,n)=>n.set(`#8a3a0c`).lerp(new W(`#f0a040`),B.clamp(.45+e.y*1.1,0,1)),t=[Y(new Sc(.72,.5,.07,28),`#f4f7fb`,{at:[0,-.32,0]}),Y(new ad(.7,.03,8,30),`#d4a030`,{at:[0,-.285,0],turn:[Math.PI/2,0,0]}),Y(X(.42,20),e,{size:[.95,.8,1.15]}),Y(X(.25,14),e,{at:[0,.12,.2],size:[1.2,.9,1.2]})];for(let n of[-1,1])t.push(Y(X(.19,14),e,{at:[n*.32,.02,-.22],turn:[.7,n*.4,0],size:[.9,.9,1.5]}),Y(Z(.045,.05,.26,8),`#fff2dc`,{at:[n*.3,.22,-.5],turn:[-.95,0,n*.1]}),Y(X(.075,10),`#ffffff`,{at:[n*.29,.3,-.61]}),Y(X(.13,10),e,{at:[n*.38,0,.2],size:[.7,.8,1.6]}));for(let e=0;e<14;e++){let n=e*.45;t.push(Y(X(.075,9),e%3?`#3f9a35`:`#e8b04a`,{at:[Math.cos(n)*.56,-.23,Math.sin(n)*.56]}))}return e2(t)}();roastMaterial=new gd({vertexColors:!0,roughness:.32});height=()=>0;constructor(){let e=e2([n2(.36,.15,[[0,`#9a9a9a`],[.55,`#cfcfcf`],[1,`#ffffff`]],.35,5),Y(new Sc(.006,.01,.12,5),`#ffffff`,{at:[0,0,-.05],turn:[Math.PI/2,0,0]})]);this.plumeMesh=new tc(e,e3(),x6),this.plumeMesh.frustumCulled=!1,this.plumes=Array.from({length:x6},(e,t)=>(this.plumeMesh.setMatrixAt(t,v6),this.plumeMesh.setColorAt(t,_6.set(`#ffffff`)),{life:0,at:new H,speed:new H,spin:new H,turn:new gr,size:1,landed:!1})),this.streakMesh=new tc(new yc(1,1,1).translate(0,0,.5),new es({transparent:!0,blending:2,depthWrite:!1,fog:!1}),S6),this.streakMesh.frustumCulled=!1,this.streaks=Array.from({length:S6},(e,t)=>(this.streakMesh.setMatrixAt(t,v6),this.streakMesh.setColorAt(t,_6.set(`#ffffff`)),{life:0,span:1,from:new H,to:new H,width:0})),this.roasts=Array.from({length:9},()=>{let e=new K(this.roastGeometry,this.roastMaterial);return e.visible=!1,this.group.add(e),{mesh:e,life:0,speed:new H,size:1}}),this.rings=Array.from({length:5},()=>{let e=new K(new nd(.82,1,56).rotateX(-Math.PI/2),new es({transparent:!0,blending:2,depthWrite:!1,side:2}));return e.visible=!1,this.group.add(e),{mesh:e,life:0,span:1,reach:1}}),this.group.add(this.mushroom.group,...this.bangs.map(e=>e.group),this.smoke.points,this.sparks.points,this.plumeMesh,this.streakMesh,this.flash)}feathers(e,t,n,r=4,i=1){for(let a=0;a<n;a++){let n=this.nextPlume;this.nextPlume=(n+1)%x6;let o=this.plumes[n];o.life=2.2+Math.random()*1.6,o.at.copy(e).add(p6.set(y6(.3),y6(.3),y6(.3)).multiplyScalar(i)),o.speed.set(y6(1),Math.random()*1.1+.1,y6(1)).normalize().multiplyScalar(r*(.4+Math.random())),o.spin.set(y6(7),y6(7),y6(7)),o.turn.set(y6(3),y6(3),y6(3)),o.size=i*(.6+Math.random()*.8),o.landed=!1,this.plumeMesh.setColorAt(n,_6.set(t[a%t.length]))}this.plumeMesh.instanceColor&&(this.plumeMesh.instanceColor.needsUpdate=!0)}streak(e,t,n,r=.02,i=.07,a=2){let o=this.nextStreak;this.nextStreak=(o+1)%S6;let s=this.streaks[o];s.life=s.span=i,s.from.copy(e),s.to.copy(t),s.width=r,this.streakMesh.setColorAt(o,_6.set(n).multiplyScalar(a)),this.streakMesh.instanceColor&&(this.streakMesh.instanceColor.needsUpdate=!0)}lightning(e,t,n){let r=Math.min(9,3+Math.round(e.distanceTo(t)/3)),i=e.clone();for(let a=1;a<=r;a++){let o=e.clone().lerp(t,a/r);a<r&&o.add(p6.set(y6(.35),y6(.35),y6(.35))),this.streak(i,o,n,.035,.11,3),i.copy(o)}}puff(e,t,n,r=.5,i=1.6){for(let a=0;a<n;a++)this.smoke.add(e,p6.set(y6(i),Math.random()*i,y6(i)),t,r*(.6+Math.random()*.7),.5+Math.random()*.6,r*1.6,-.3,2.5,.75)}burst(e,t,n,r=6,i=.16,a=.6){for(let o=0;o<n;o++)p6.set(y6(1),y6(1)+.25,y6(1)).normalize().multiplyScalar(r*(.35+Math.random()*.9)),this.sparks.add(e,p6,t[o%t.length],i*(.6+Math.random()*.8),a*(.6+Math.random()*.8),-i*.6,7,1.6,1,2.2)}splash(e,t=`#ffffff`){for(let n=0;n<7;n++)this.smoke.add(e,p6.set(y6(1.1),1.5+Math.random()*2.4,y6(1.1)),t,.1+Math.random()*.18,.55,.25,8,.8,.9)}light(e,t,n,r=12){this.flash.position.copy(e),this.flash.color.set(t),this.flash.intensity=Math.max(this.flash.intensity,n),this.flashFade=r}get exploding(){return this.mushroom.burning||this.bangs.some(e=>e.burning)}cracker(e,t){let n=this.height(e.x,e.z);if(this.bangs.reduce((e,t)=>t.age>e.age?t:e).start(e,t,n),this.sparks.add(e,g6.set(0,0,0),`#fff4c8`,t*.9,.12,t*2,0,0,.9,1.6),this.burst(e,[`#fff2b0`,`#ffd23a`,`#ff8a1e`],46,t*3.6,.3,.8),this.burst(e,a6,40,t*2.6,.42,1.2),this.feathers(e,a6,60,t*2.6,1.7),e.y<n+2.5)for(let r=0;r<7;r++){let i=r/7*Math.PI*2;this.splash(p6.set(e.x+Math.cos(i)*t*.3,n+.2,e.z+Math.sin(i)*t*.3).clone())}this.ring(e,t,`#fff2b0`,.4),this.ring(e,t*1.5,`#ff5a6a`,.7),this.light(e,`#ff9a3a`,150,5)}explosion(e,t,n){for(let r=0;r<9;r++)this.sparks.add(p6.copy(e).add(g6.set(y6(.5),y6(.4),y6(.5)).multiplyScalar(t*.35)),g6.set(y6(2),Math.random()*3,y6(2)),n[r%n.length],t*.55,.32+Math.random()*.25,t*.7,0,2,.8,1.6);this.burst(e,n,34,t*3.2,.24,.8),this.puff(e,`#7d7a84`,8,t*.32,t*.8),this.ring(e,t,n[0],.45),this.light(e,n[0],160,6)}ring(e,t,n,r=.5){let i=this.rings[this.nextRing];this.nextRing=(this.nextRing+1)%this.rings.length,i.life=i.span=r,i.reach=t,i.mesh.position.set(e.x,Math.max(e.y,this.height(e.x,e.z)+.15),e.z),i.mesh.material.color.set(n).multiplyScalar(1.8),i.mesh.visible=!0}roast(e,t=1){let n=this.roasts[this.nextRoast];this.nextRoast=(this.nextRoast+1)%this.roasts.length,n.life=1.15,n.size=t,n.mesh.position.copy(e),n.mesh.visible=!0,n.speed.set(0,5.2,0)}update(e,t,n){for(let t of n)Math.random()>t.rate*e||(t.colour===`fire`?(this.sparks.add(p6.copy(t.at).add(g6.set(y6(.25),0,y6(.25))),g6.set(y6(.3),1.8+Math.random()*1.6,y6(.3)),Math.random()<.6?`#ff7a1e`:`#ffc23a`,.75,.65,-.7,-.5,.6,.75,1.2),Math.random()<.2&&this.sparks.add(t.at,g6.set(y6(.9),3+Math.random()*2,y6(.9)),`#ffb03a`,.07,1.8,0,-.4,.4,1,2.5)):this.smoke.add(t.at,p6.set(.35,1.1,0),t.colour,.5,3.4,.62,-.1,.3,.4));this.mushroom.update(e);for(let t of this.bangs)t.update(e);this.smoke.update(e,t),this.sparks.update(e,t),this.flash.intensity*=Math.exp(-this.flashFade*e),this.flash.intensity<.05&&(this.flash.intensity=0),this.plumes.forEach((t,n)=>{if(t.life<=0)return;if(t.life-=e,!t.landed){t.speed.multiplyScalar(Math.exp(-2.6*e)),t.speed.y-=2.6*e,t.at.addScaledVector(t.speed,e),t.at.x+=Math.sin(t.life*5+n)*.6*e,t.turn.x+=t.spin.x*e,t.turn.y+=t.spin.y*e,t.turn.z+=t.spin.z*e;let r=this.height(t.at.x,t.at.z)+.04;t.at.y<r&&(t.at.y=r,t.landed=!0,t.turn.set(0,t.turn.y,0))}let r=t.size*Math.min(1,t.life*2);this.plumeMesh.setMatrixAt(n,t.life>0?m6.compose(t.at,h6.setFromEuler(t.turn),g6.setScalar(r)):v6)}),this.plumeMesh.instanceMatrix.needsUpdate=!0,this.streaks.forEach((t,n)=>{if(t.life<=0)return;if(t.life-=e,t.life<=0){this.streakMesh.setMatrixAt(n,v6);return}let r=t.width*t.life/t.span;p6.subVectors(t.to,t.from);let i=p6.length();h6.setFromUnitVectors(g6.set(0,0,1),p6.normalize()),this.streakMesh.setMatrixAt(n,m6.compose(t.from,h6,g6.set(r,r,i)))}),this.streakMesh.instanceMatrix.needsUpdate=!0;for(let t of this.roasts){if(t.life<=0)continue;t.life-=e,t.speed.y-=8.5*e,t.mesh.position.addScaledVector(t.speed,e),t.mesh.rotation.y+=e*9;let n=1.15-t.life;t.mesh.scale.setScalar(t.size*Math.min(1,n*9)*Math.min(1,Math.max(0,t.life*4))),t.life<=0&&(t.mesh.visible=!1)}for(let t of this.rings){if(t.life<=0)continue;t.life-=e;let n=1-Math.max(0,t.life/t.span);t.mesh.scale.setScalar(.3+t.reach*(1-(1-n)**2)),t.mesh.material.opacity=1-n,t.life<=0&&(t.mesh.visible=!1)}}clear(){this.smoke.clear(),this.sparks.clear(),this.flash.intensity=0,this.mushroom.clear();for(let e of this.bangs)e.clear();this.plumes.forEach((e,t)=>{e.life=0,this.plumeMesh.setMatrixAt(t,v6)}),this.streaks.forEach((e,t)=>{e.life=0,this.streakMesh.setMatrixAt(t,v6)});for(let e of this.roasts)e.life=0,e.mesh.visible=!1;for(let e of this.rings)e.life=0,e.mesh.visible=!1}},w6=(e,t=.6)=>{let n=new W(e),r=new W(`#f4f9ff`);return(e,i,a)=>a.copy(n).lerp(r,B.smoothstep(i.y+i2(e.x*3,e.y*3,e.z*3)*.25,1-t,1.05-t*.5))},T6=[],E6=new md({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0},height:{value:800}},vertexShader:`
    attribute vec3 tint; attribute vec2 kind; uniform float time, height; varying vec3 colour;
    void main() {
      vec4 seen = modelViewMatrix * vec4(position, 1.0);
      float twinkle = kind.y > 0.0 ? 0.55 + 0.45 * sin(time * 3.0 + kind.y * 40.0) : 1.0;
      colour = tint * twinkle * exp(-0.004 * -seen.z);
      gl_PointSize = clamp(kind.x * height / -seen.z, 2.0, height * 0.4);
      gl_Position = projectionMatrix * seen;
    }`,fragmentShader:`
    varying vec3 colour;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float core = smoothstep(0.3, 0.12, r);
      gl_FragColor = vec4(colour * (core * 1.9 + pow(max(0.0, 1.0 - r), 2.4) * 0.55), 1.0);
    }`}),eb=[`#ff4038`,`#ffc83a`,`#3fe07c`,`#46a8ff`,`#ff62d0`],tb=class{look;height;group=new li;posts=[];hides=[];smoke=[];midnight=!1;resets=[];updates=[];solid=[];bright=[];far=[];trees=Array.from({length:3},()=>[]);bulbs=[];constructor(e,t){this.look=e,this.height=t}add(...e){this.solid.push(...e)}addFar(...e){this.far.push(...e)}glow(...e){this.bright.push(...e)}bulb(e,t=`#ffd58a`,n=.5,r=0){this.bulbs.push({at:e,colour:t,size:n,twinkle:r})}post(e,t,n,r,i=!1){let a=this.height(e,t);this.posts.push({x:e,z:t,radius:n,bottom:a-.5,top:a+r}),i&&this.hides.push(new V(e,t))}light(e,t,n,r,i=!1){let a=new tp(t,n,r,1.6);a.position.set(...e),this.group.add(a),i&&this.updates.push(t=>{a.intensity=n*(.82+.18*Math.sin(t*11+e[0])*Math.sin(t*7.3))})}pine(e,t,n=1,r=!1){let i=new or,a=(i2(e,t)-.5)*.08;i.compose(new H(e,this.height(e,t)-.1,t),new dn().setFromEuler(new gr(a,i2(t,e)*6.3,a)),new H(n,n*(.95+i2(e+t)*.35),n)),this.trees[Math.floor(i2(e*3,t*7)*3)].push(i),r&&this.post(e,t,.3*n,1.1*n,!0),r&&this.posts.push({x:e,z:t,radius:.75*n,bottom:this.height(e,t)+.9*n,top:this.height(e,t)+3*n})}forest(e,t=36,n=95,r=1.7,i=1){for(let a=0;a<e;a++){let e=t+(n-t)*Math.sqrt(i2(a,i)),o=(i2(a,i+5)*2-1)*r;this.pine(Math.sin(o)*e,-Math.cos(o)*e,1.5+i2(a,i+9)*1.5)}}fence(e,t,n,r=`#a5764c`){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),a=-Math.atan2(t[1]-e[1],t[0]-e[0]),o=n?.32:2;for(let s=0;s<=i;s+=o){let o=e[0]+(t[0]-e[0])*s/i,c=e[1]+(t[1]-e[1])*s/i,l=this.height(o,c);n?this.add(Y(Q(.13,.95,.05),w6(r,.3),{at:[o,l+.42,c],turn:[0,a,(i2(s,o)-.5)*.05]}),Y(X(.085,7),`#ffffff`,{at:[o,l+.92,c],size:[1,.55,.8]})):this.add(Y(Z(.09,.11,1.35,8),r,{at:[o,l+.55,c]}),Y(X(.14,8),`#ffffff`,{at:[o,l+1.24,c],size:[1,.6,1]}))}let s=[(e[0]+t[0])/2,0,(e[1]+t[1])/2],c=this.height(s[0],s[2]);for(let e of n?[.25,.65]:[.45,.95])this.add(Y(Q(i,.09,.05),r,{at:[s[0],c+e,s[2]],turn:[0,a,0]})),n||this.add(Y(Q(i,.06,.1),`#ffffff`,{at:[s[0],c+e+.07,s[2]],turn:[0,a,0]}))}house(e,t,n,r,i,a,o,s=`#6e3b30`,c=!1,l=`#fff6e6`){let u=c?0:this.height(e,t),d=new or().compose(new H(e,u,t),new dn().setFromEuler(new gr(0,n,0)),new H(1,1,1)),f=[],p=[],m=new W(o);f.push(Y(Q(r,i,a),(e,t,n)=>n.copy(m).multiplyScalar(.82+.2*(e.y/i+.5)),{at:[0,i/2,0]}));let h=r*.42,g=new xl([new V(-r/2,0),new V(r/2,0),new V(0,h)]);f.push(Y(new Tu(g,{depth:a,bevelEnabled:!1}),o,{at:[0,i,-a/2]}));let _=Math.hypot(r/2,h),v=Math.atan2(h,r/2);for(let n of[-1,1]){f.push(Y(Q(_+.55,.12,a+.7),s,{at:[n*r/4+n*.12,i+h/2-.02,0],turn:[0,0,-n*v]}));let o=new yc(_+.65,.24,a+.8,8,1,8),c=o.attributes.position;for(let n=0;n<c.count;n++)c.getY(n)>0&&c.setY(n,c.getY(n)+a2(c.getX(n)*1.6+e,c.getZ(n)*1.6+t)*.16);o.computeVertexNormals(),f.push(Y(o,`#f7fbff`,{at:[n*r/4+n*.14,i+h/2+.16,0],turn:[0,0,-n*v]}));for(let t=0;t<6;t++){let o=.2+i2(t,e,n)*.35;f.push(Y(new Cc(.05,o,6),`#d8f0ff`,{at:[n*(r/2+.3),i-.1-o/2,-a/2+(t+.5)*a/6],turn:[Math.PI,0,0]}))}}let y=(e,t,n)=>{p.push(Y(Q(n,n*1.15,.06),`#ffb347`,{at:[e,t,a/2+.01]})),f.push(Y(Q(n+.2,.12,.2),l,{at:[e,t-n*.6,a/2+.06]}),Y(Q(n+.2,.12,.12),l,{at:[e,t+n*.62,a/2+.05]}),Y(Q(.06,n*1.15,.05),l,{at:[e,t,a/2+.05]}),Y(Q(n,.06,.05),l,{at:[e,t,a/2+.05]}),Y(Q(.1,n*1.3,.1),l,{at:[e-n/2-.05,t,a/2+.05]}),Y(Q(.1,n*1.3,.1),l,{at:[e+n/2+.05,t,a/2+.05]}),Y(Q(n+.24,.09,.22),`#ffffff`,{at:[e,t-n*.6+.09,a/2+.08]}))},b=Math.min(1,r*.17);for(let e=0;e<Math.max(1,Math.floor(i/2.6));e++){let t=1.6+e*2.4;y(-r*.3,t,b),y(r*.3,t,b),e&&y(0,t,b)}h>1.6&&y(0,i+h*.3,b*.75),f.push(Y(Q(1,2,.12),`#8d2a24`,{at:[0,1,a/2+.02]}),Y(Q(1.25,.14,.3),l,{at:[0,2.1,a/2+.08]}),Y(X(.05,8),`#f0c050`,{at:[.35,1,a/2+.1]})),f.push(Y(new ad(.24,.075,8,16),`#1f7a3c`,{at:[0,1.45,a/2+.12]}),Y(X(.06,8),`#e82a30`,{at:[0,1.22,a/2+.18]})),f.push(Y(Q(.7,1.7,.7),`#8a4a3a`,{at:[r*.27,i+h*.72,-a*.2]}),Y(Q(.85,.2,.85),`#ffffff`,{at:[r*.27,i+h*.72+.92,-a*.2]}));for(let e of[...f,...p])e.applyMatrix4(d);c?this.addFar(...f):this.add(...f),this.glow(...p);let x=new H(r*.27,i+h*.72+1.1,-a*.2).applyMatrix4(d);if(c||this.smoke.push({at:x,colour:`#e6ecf4`,rate:1.6}),!c)for(let e of[-1,1])for(let t=0;t<=9;t++){let n=t/9,o=new H(e*(r/2+.25)*n,i+h*(1-n)-.1*n+.02,a/2+.38).applyMatrix4(d);this.bulb([o.x,o.y,o.z],eb[(t+(e>0?2:0))%5],.42,.1+i2(t,e))}}lights(e,t,n=1,r=.7){let i=[(e[0]+t[0])/2,(e[1]+t[1])/2-n,(e[2]+t[2])/2],a=new gl(new H(...e),new H(...i),new H(...t));this.add(Y(new od(a,16,.014,4),`#1a2a22`));let o=Math.round(a.getLength()/r);for(let t=0;t<=o;t++){let n=a.getPoint(t/o);this.bulb([n.x,n.y-.07,n.z],eb[t%5],.5,.05+i2(t,e[0]))}}lamp(e,t,n=!0){let r=this.height(e,t);this.add(Y(Z(.05,.08,3.2,10),`#1c2830`,{at:[e,r+1.6,t]}),Y(Z(.16,.22,.4,10),`#1c2830`,{at:[e,r+.2,t]}),Y(new Cc(.34,.3,6),w6(`#1c2830`,.8),{at:[e,r+3.85,t]}),Y(Z(.2,.12,.08,6),`#1c2830`,{at:[e,r+3.24,t]}),Y(t2([[e,r+2.5,t],[e+.18,r+2.4,t+.08],[e,r+2.2,t+.1]],.05,8,6),`#d8262e`)),this.glow(Y(Z(.2,.13,.44,6),`#ffcf7a`,{at:[e,r+3.48,t]})),n&&this.bulb([e,r+3.5,t],`#ffb85a`,2.6),this.post(e,t,.13,3.8)}snowman(e,t,n=0){let r=this.height(e,t),i=new or().compose(new H(e,r,t),new dn().setFromEuler(new gr(0,n,0)),new H(1,1,1)),a=[Y(X(.72,18),`#ffffff`,{at:[0,.55,0]}),Y(X(.52,18),`#ffffff`,{at:[0,1.42,0]}),Y(X(.37,16),`#ffffff`,{at:[0,2.08,0]}),Y(new Cc(.075,.42,8),`#ff8a1e`,{at:[0,2.08,.5],turn:[Math.PI/2,0,0]}),Y(new ad(.36,.1,8,20),`#d8262e`,{at:[0,1.8,0],turn:[Math.PI/2,0,0]}),Y(Q(.2,.62,.07),`#d8262e`,{at:[.2,1.5,.5],turn:[-.15,.2,.1]}),Y(Z(.29,.29,.42,18),`#20242e`,{at:[0,2.6,0],turn:[-.08,0,.08]}),Y(Z(.46,.46,.05,20),`#20242e`,{at:[0,2.39,0],turn:[-.08,0,.08]}),Y(Z(.297,.297,.1,18),`#d8262e`,{at:[0,2.48,0],turn:[-.08,0,.08]}),...[-1,1].flatMap(e=>[Y(X(.05,8),`#14161c`,{at:[e*.13,2.2,.33]}),Y(t2([[e*.4,1.5,0],[e*.85,1.75,.1],[e*1.15,2.05,.12]],.035,6,6),`#5a3a26`)]),...[0,1,2].map(e=>Y(X(.055,8),`#14161c`,{at:[0,1.2+e*.2,.5-Math.abs(e-1)*.03]}))];this.add(...a.map(e=>e.applyMatrix4(i))),this.post(e,t,.6,2.6,!0)}present(e,t,n,r,i=`#ffd84a`,a=.4){let o=this.height(e,t);this.add(Y(Q(n,n*.85,n),w6(r,.12),{at:[e,o+n*.42,t],turn:[0,a,0]}),Y(Q(n*1.06,n*.18,n*1.06),r,{at:[e,o+n*.86,t],turn:[0,a,0]}),Y(Q(n*1.08,n*.98,n*.16),i,{at:[e,o+n*.47,t],turn:[0,a,0]}),Y(Q(n*.16,n*.98,n*1.08),i,{at:[e,o+n*.47,t],turn:[0,a,0]}),...[-1,1].map(r=>Y(new ad(n*.16,n*.05,8,14),i,{at:[e+r*n*.14,o+n*1.06,t],turn:[0,a,r*.7]}))),this.post(e,t,n*.6,n,n>1.2)}candyCane(e,t,n,r=0){let i=this.height(e,t),a=n*.17,o=t2([[0,-.5,0],[0,n*.4,0],[0,n*.8,0],[a*.4,n*.96,0],[a*1.2,n,0],[a*2,n*.92,0],[a*2.15,n*.78,0]],n*.05,64,14);this.add(Y(o,(e,t,r)=>r.set(Math.sin(e.y*11/n*2.6+Math.atan2(e.z,e.x)*1)>.05?`#ee1c30`:`#ffffff`),{at:[e,i,t],turn:[0,r,0]})),this.post(e,t,n*.055,n,!0)}christmasTree(e,t,n){let r=this.height(e,t);for(let i=0;i<7;i++){let a=i/6,o=B.lerp(2.5,.5,a)*n,s=(1+a*5.4)*n,c=new Cc(o,1.7*n,26,1,!0);this.add(Y(c,(e,t,n)=>n.set(`#0f4a30`).lerp(new W(e.y<0?`#2f8a50`:`#f4faff`),e.y<0?.65:.2+t.y*.2),{at:[e,r+s,t]}));for(let a=0;a<16-i*1.5;a++){let c=a/(16-i*1.5)*Math.PI*2+i;this.bulb([e+Math.cos(c)*o*.96,r+s-.75*n,t+Math.sin(c)*o*.96],eb[(a+i)%5],.75*n,.1+i2(a,i))}}this.add(Y(Z(.3*n,.38*n,1.4*n,10),`#5a3a26`,{at:[e,r+.3*n,t]}));let i=new xl;for(let e=0;e<10;e++)i[e?`lineTo`:`moveTo`](Math.sin(e*Math.PI/5)*(e%2?.22:.55)*n,Math.cos(e*Math.PI/5)*(e%2?.22:.55)*n);this.glow(Y(new Tu(i,{depth:.12*n,bevelEnabled:!1}),`#ffd23a`,{at:[e,r+7.6*n,t]})),this.bulb([e,r+7.6*n,t],`#ffcf5a`,5*n),this.post(e,t,1.5*n,6*n,!0)}rock(e,t,n){let r=new ed(n,2),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=.8+a2(i.getX(r)*1.4/n+e,i.getY(r)*1.4/n+i.getZ(r)/n+t)*.45;i.setXYZ(r,i.getX(r)*a,i.getY(r)*a*.8,i.getZ(r)*a)}r.computeVertexNormals(),this.add(Y(r,w6(`#6d7484`,.62),{at:[e,this.height(e,t)+n*.3,t]})),this.post(e,t,n*.85,n*1.05,n>.9)}fire(e,t,n=1){let r=this.height(e,t);for(let i=0;i<5;i++)this.add(Y(Z(.09*n,.11*n,1.3*n,7),`#4a2a1a`,{at:[e,r+.3*n,t],turn:[.95,i*1.256,0]}));this.glow(Y(X(.32*n,10),`#ff6a1a`,{at:[e,r+.35*n,t],size:[1,1.2,1]})),this.bulb([e,r+.8*n,t],`#ff7a22`,5*n),this.smoke.push({at:new H(e,r+.6*n,t),colour:`fire`,rate:16*n})}moving(e,t=[],n=!1){let r=new li,i=new K(e2(e),t3);return i.castShadow=n,r.add(i),t.length&&r.add(new K(e2(t),n3)),this.group.add(r),r}finish(){if(this.solid.length){let e=new K(e2(this.solid),t3);e.castShadow=e.receiveShadow=!0,this.group.add(e)}if(this.far.length&&this.group.add(new K(e2(this.far),t3)),this.bright.length&&this.group.add(new K(e2(this.bright),n3)),this.trees.forEach((e,t)=>{if(!e.length)return;let n=new tc(function(e){if(T6[e])return T6[e];let t=[Y(Z(.09,.2,1.1,7),`#5a3a26`,{at:[0,.5,0]})],n=5+e%2;for(let r=0;r<n;r++){let i=r/(n-1),a=B.lerp(1.42,.4,i)*(1+(i2(r,e)-.5)*.2),o=B.lerp(1.35,.95,i),s=new Cc(a,o,18,2,!0),c=s.attributes.position;for(let t=0;t<c.count;t++){let n=c.getY(t);if(n>o*.49)continue;let i=Math.atan2(c.getZ(t),c.getX(t)),a=1+.2*Math.cos(i*9)+(i2(Math.round(i*20),r,e)-.5)*.14;c.setXYZ(t,c.getX(t)*a,n-(n<-o*.4?.16*Math.cos(i*9):0),c.getZ(t)*a)}s.computeVertexNormals();let l=new W(`#0c4a30`),u=new W(`#35975a`),d=new W(`#f6faff`);t.push(Y(s,(t,n,i)=>{let a=.5-t.y/o,s=a2(Math.atan2(t.z,t.x)*3.2+r*7+e*3,t.y*2.2);i.copy(u).lerp(l,1-a*.9).lerp(d,B.smoothstep(s+(1-a)*.22,.58,.74))},{at:[0,1.15+i*(2.5+e*.35),0],turn:[0,r*1.3,0]}))}return T6[e]=e2(t)}(t),t3,e.length);e.forEach((e,t)=>n.setMatrixAt(t,e)),n.castShadow=n.receiveShadow=!0,n.userData.sharedGeometry=!0,this.group.add(n)}),this.bulbs.length){let e=new ho;e.setAttribute(`position`,new G(this.bulbs.flatMap(e=>e.at),3)),e.setAttribute(`tint`,new G(this.bulbs.flatMap(e=>new W(e.colour).toArray()),3)),e.setAttribute(`kind`,new G(this.bulbs.flatMap(e=>[e.size,e.twinkle]),2));let t=new pc(e,E6);t.frustumCulled=!1,this.group.add(t),this.updates.push(e=>{E6.uniforms.time.value=e})}return this.group}},nb=e=>{E6.uniforms.height.value=e};function rb(e,t,n,r,i=0){let a=new or().makeRotationY(i).setPosition(t,n,r);return e.map(e=>e.applyMatrix4(a))}function ib(e,t,n,r=0,i=0){e.add(Y(new Sc(.85,.85,1.3,22),(e,t,n)=>n.set(`#a8781e`).lerp(new W(`#f0cc62`),a2(e.x*9+e.z*9,e.y*12)),{at:[t,e.height(t,n)+.82+i,n],turn:[Math.PI/2,0,r]}),Y(new rd(.8,14,6,0,Math.PI*2,0,.85),`#ffffff`,{at:[t,e.height(t,n)+.98+i,n],size:[.9,.95,.85]})),i||e.post(t,n,.85,1.65,!0)}function ab(e,t,n,r,i){let a=[Y(Q(3,1,1.1),`#8a5a3a`,{at:[0,.5,0]}),Y(Q(3.1,.08,1.3),`#c08a5a`,{at:[0,1.04,0]})];for(let e of[-1.45,1.45])for(let t of[-.5,.6])a.push(Y(Z(.05,.05,2.5),`#6a4630`,{at:[e,1.25,t]}));for(let e=0;e<8;e++)a.push(Y(Q(.42,.07,1.8),e%2?`#ffffff`:i,{at:[-1.47+e*.42,2.6,.1],turn:[.28,0,0]}));a.push(Y(Q(3.3,.14,1.1),`#ffffff`,{at:[0,2.8,-.35],turn:[.28,0,0]}));for(let e=0;e<9;e++)a.push(Y(X(.13,9),eb[e%5],{at:[-1.25+e*.31,1.2,.15+e%2*.22]}));e.add(...rb(a,t,e.height(t,n),n,r)),e.post(t,n,1.2,1.1,!0)}var ob={A:[`010`,`101`,`111`,`101`,`101`],E:[`111`,`100`,`110`,`100`,`111`],F:[`111`,`100`,`110`,`100`,`100`],G:[`0111`,`1000`,`1011`,`1001`,`0111`],H:[`101`,`101`,`111`,`101`,`101`],I:[`1`,`1`,`1`,`1`,`1`],L:[`100`,`100`,`100`,`100`,`111`],N:[`1001`,`1101`,`1011`,`1001`,`1001`],P:[`110`,`101`,`110`,`100`,`100`],R:[`110`,`101`,`110`,`101`,`101`],S:[`111`,`100`,`111`,`001`,`111`],W:[`10001`,`10001`,`10101`,`10101`,`01010`],Y:[`101`,`101`,`010`,`010`,`010`]," ":[`0`,`0`,`0`,`0`,`0`]};function sb(e,t,n,r,i,a=0,o=`#1a1626`){let s=[...t].map(e=>ob[e]),c=s.reduce((e,t)=>e+t[0].length+1,-1),l=[],u=-c/2;for(let e of s)e.forEach((e,t)=>[...e].forEach((e,n)=>{e===`1`&&l.push(Y(Q(r*.9,r*.9,.08),i,{at:[(u+n+.5)*r,(2-t)*r,.09]}))})),u+=e[0].length+1;e.glow(...rb(l,...n,a)),e.add(...rb([Y(Q((c+2)*r,7*r,.12),o),Y(Q((c+2.4)*r,.14,.3),`#ffffff`,{at:[0,3.55*r,0]})],...n,a))}function cb(e,t,n,r,i,a,o,s,c=`SALE`){let l=[Y(Q(i,a,5),(e,t,n)=>n.set(o).multiplyScalar(.8+.22*(e.y/a+.5)),{at:[0,a/2,0]}),Y(Q(i+.4,.35,5.4),`#f2e6d4`,{at:[0,a,0]}),Y(Q(i+.5,.26,5.5),`#ffffff`,{at:[0,a+.28,0]}),Y(Q(i*.94,.3,.3),`#f2e6d4`,{at:[0,.3,2.5]}),Y(Q(1.1,2.2,.12),`#3a2a2a`,{at:[i*.36,1.1,2.53]})],u=[Y(Q(i*.62,1.8,.08),`#ffc45a`,{at:[-i*.12,1.45,2.5]})];for(let e=0;e<5;e++)l.push(Y(e%2?X(.28,9):Q(.45,.6,.12),eb[e],{at:[i*(-.36+e*.12),.95,2.6]}));let d=Math.round(i/.5);for(let e=0;e<d;e++)l.push(Y(Q(i/d,.08,1.3),e%2?`#ffffff`:s,{at:[(-.5+(e+.5)/d)*i,2.75,3.05],turn:[.42,0,0]}));for(let e=0;e<Math.floor((a-4.6)/2);e++)for(let t of[-.3,0,.3]){let n=5.4+e*2;u.push(Y(Q(.9,1.1,.06),(e+Math.round(t*10))%2?`#ffb347`:`#ff9a4a`,{at:[t*i,n,2.5]})),l.push(Y(Q(1.15,.12,.25),`#ffffff`,{at:[t*i,n-.62,2.58]}),Y(Q(.06,1.1,.08),`#f2e6d4`,{at:[t*i,n,2.52]}))}let f=e.height(t,n);e.add(...rb(l,t,f,n,r)),e.glow(...rb(u,t,f,n,r)),sb(e,c,[t+Math.sin(r)*2.62,f+3.85,n+Math.cos(r)*2.62],.2,`#ffe04a`,r,s)}var lb=`#fff1dc`,ub=(e,t,n)=>n.set(a2(e.x*9+e.z*5+20,e.y*10+e.z*6+20)>.7?`#a8764a`:lb),db=(e,t,n=[0,0,0])=>Y(X(1,e>.6?64:10),e>.6?ub:lb,{at:t,turn:n,size:[e*.78,e,e*.78]});function fb(e,t,n,r){let i=[Y(Q(.9,.06,1.3),`#8a94a4`,{at:[0,.62,0]})];for(let e of[-1,1]){for(let t=0;t<6;t++)i.push(Y(Q(.03,.62,.03),`#b4bece`,{at:[e*.45,.93,-.62+t*.25]}));for(let t of[.9,1.24])i.push(Y(Q(.04,.04,1.3),`#b4bece`,{at:[e*.45,t,0]}));for(let t of[-.5,.5])i.push(Y(Z(.11,.11,.07,10),`#20242e`,{at:[e*.4,.11,t],turn:[0,0,Math.PI/2]}),Y(Z(.03,.03,.5,6),`#8a94a4`,{at:[e*.4,.38,t]}))}for(let e of[-.65,.65])for(let t of[.9,1.24])i.push(Y(Q(.9,.04,.04),`#b4bece`,{at:[0,t,e]}));i.push(Y(Q(1,.09,.09),`#e0303a`,{at:[0,1.36,.78]})),[`#e0303a`,`#2a6fe0`,`#ffc83a`,`#1f9d5a`].forEach((e,t)=>i.push(Y(Q(.38,.5+t%2*.25,.5),e,{at:[t%2?.2:-.2,.95,t>1?.3:-.3],turn:[0,t,0]}))),e.add(...rb(i,t,e.height(t,n),n,r)),e.post(t,n,.6,1.4,!0)}function pb(e,t,n,r,i){let a=[Y(Q(2.6,1.5,1.9),i,{at:[0,1.4,0]}),Y(new xc(.42,18),`#2a1a18`,{at:[-.5,1.25,.96]}),Y(Q(.6,.07,1.6),`#a5764c`,{at:[-.5,.42,1.6],turn:[.55,0,0]})];for(let e of[-1,1]){a.push(Y(Q(1.75,.12,2.3),w6(`#7a3a2e`,.9),{at:[e*.7,2.55,0],turn:[0,0,-e*.62]}));for(let t of[-.8,.8])a.push(Y(Z(.09,.09,.9,8),`#6a4630`,{at:[e*1.15,.35,t]}))}a.push(Y(new Sc(.001,1.3,1,4,1),i,{at:[0,2.6,0],turn:[0,Math.PI/4,0],size:[1.4,.95,.95]}));let o=e.height(t,n);e.add(...rb(a,t,o,n,r)),e.glow(...rb([Y(Q(.55,.55,.05),`#ffb347`,{at:[.7,1.5,.96]})],t,o,n,r)),e.post(t,n,1.25,2.6,!0)}function mb(e,t,n,r){let i=e.height(t,n);for(let a=0;a<3;a++)e.add(Y(new ad(r*(.8+a*.1),r*.2,7,22),(e,t,n)=>n.set(`#9a6a20`).lerp(new W(`#f0cc62`),a2(e.x*12,e.y*12+a*4)),{at:[t,i+r*(.12+a*.16),n],turn:[Math.PI/2,0,a]}))}function hb(e,t,n,r,i){let a=[-2,-1,0,1,2].map(e=>Y(Q(.2,.05,1.7),e%2?`#ffffff`:i,{at:[e*.2,.75,0],turn:[.62,0,0]}));for(let e of[-1,1])a.push(Y(Q(.07,.07,2),`#a5764c`,{at:[e*.54,.75,0],turn:[.62,0,0]}),Y(Q(.07,.07,1.6),`#a5764c`,{at:[e*.54,.55,.05],turn:[-.7,0,0]}));e.add(...rb(a,t,e.height(t,n),n,r)),e.post(t,n,.55,1.1,!0)}function gb(e,t,n,r){let i=`#d9a75e`,a=[Y(Q(2,.8,2),i,{at:[0,.4,0]}),Y(Z(.42,.5,1.5,14),i,{at:[0,1.4,0]}),Y(new Cc(.5,.6,14),w6(i,.6),{at:[0,2.4,0]}),Y(Q(.5,.3,.02),`#e0303a`,{at:[.26,3.1,0]}),Y(Z(.025,.025,.8,6),`#6a4630`,{at:[0,2.9,0]}),Y(Q(.44,.5,.04),`#6a4a28`,{at:[0,.3,1.01]})];for(let e of[-1,1])for(let t of[-1,1])a.push(Y(Z(.34,.42,1.3,14),i,{at:[e,.65,t]}),...[0,1,2,3].map(n=>Y(Q(.16,.2,.16),i,{at:[e+Math.cos(n*1.57)*.25,1.38,t+Math.sin(n*1.57)*.25]})));e.add(...rb(a.map(e=>e.scale(r,r,r)),t,e.height(t,n),n,.3)),e.post(t,n,1.1*r,1.9*r,!0)}function _b(e,t,n,r){let i=[Y(Q(1.7,.75,1),w6(`#8a6246`,.25),{at:[0,.37,0]}),Y(Q(1.74,.12,1.04),`#d8262e`,{at:[0,.5,0]})];for(let e=0;e<5;e++){let t=(e-2)*.12,n=(e-2)*.32;i.push(Y(Z(.13,.13,.8,10),eb[e],{at:[n,1.25,0],turn:[0,0,-t]}),Y(new Cc(.18,.34,10),`#ffffff`,{at:[n+Math.sin(t)*.55,1.25+Math.cos(t)*.55,0],turn:[0,0,-t]}))}e.add(...rb(i,t,e.height(t,n),n,r)),e.post(t,n,.8,1.7,!0)}var vb={highstreet(e){cb(e,-17.5,-23,.95,8,7,`#b8605a`,`#1f7a8a`),cb(e,-10.5,-32.5,.38,8,9,`#6a88a8`,`#d8262e`),cb(e,10.5,-32.5,-.38,8,8.8,`#c99a5a`,`#7a3ab0`),cb(e,17.5,-23,-.95,8,7,`#7a9a78`,`#e0701e`),cb(e,0,-38,0,11,11,`#a8546a`,`#1f5fc0`),sb(e,`SALE`,[0,13.2,-36],.5,`#ff4a5a`);for(let[t,n]of[[-7,-14.5],[7,-14.5],[-9,-24],[9,-24]])e.lamp(t,n);e.light([-7,3.4,-14.5],`#ffb060`,42,17),e.light([7,3.4,-14.5],`#ffb060`,42,17),e.light([0,4,-31],`#ffc890`,60,22),e.lights([-7,3.9,-14.5],[7,3.9,-14.5],.9),e.lights([-9,3.9,-24],[9,3.9,-24],1),e.lights([-13,6.5,-28],[13,6.5,-28],1.4),fb(e,-3.6,-13,.5),fb(e,4.6,-19,-.9),fb(e,-5.8,-21.5,1.9);for(let[t,n,r,i,a]of[[9.8,-17.5,1.5,`#8a3ae0`,`#ffd84a`],[11,-16.4,.9,`#e0303a`,`#ffffff`],[-10.5,-17.5,1.6,`#1f9d5a`,`#ffd84a`],[-11.8,-16.5,1,`#2a6fe0`,`#ffffff`],[.6,-26,1.4,`#e08a1e`,`#ffffff`]])e.present(t,n,r,i,a,t);e.forest(60,56,100)},eggfarm(e){e.house(-15,-31,.35,9,4.6,8,`#c8453a`,`#4a4f5a`,!1,`#ffffff`),pb(e,-9.5,-17.5,.5,`#e8b048`),pb(e,10.5,-17,-.5,`#5aa0b8`),pb(e,-2.8,-25.5,.1,`#d8705a`),mb(e,8.5,-29,2.6),e.add(db(3.4,[8.5,e.height(8.5,-29)+3.5,-29],[0,.4,.1])),e.post(8.5,-29,2.5,6.6,!0);for(let t of[-1.9,1.9])e.add(Y(Z(.1,.12,5.4,8),`#6a4630`,{at:[t,2.6,-31]}));sb(e,`EGGS`,[0,4.8,-30.8],.3,`#ff9a10`,0,`#5a2418`);for(let[t,n,r]of[[3.8,-13.5,.75],[-5,-12.5,.7],[5,-22,.85]]){mb(e,t,n,r);for(let i=0;i<3;i++)e.add(db(r*.42,[t+Math.cos(i*2.1)*r*.38,e.height(t,n)+r*.6,n+Math.sin(i*2.1)*r*.38],[.3,i,.3]));e.post(t,n,r,r*.95,r>.8)}ib(e,.9,-19,.4),ib(e,14.5,-23.5,-.3),ib(e,-13.5,-23.5,.8);for(let t=0;t<4;t++){e.add(Y(Q(1.5,.14,1.1),`#a8988a`,{at:[-7.6,.2+t*.36,-13.4],turn:[0,.3,0]}));for(let n=0;n<12;n++)e.add(db(.17,[-8.15+n%4*.36,.4+t*.36,-13.75+Math.floor(n/4)*.35]))}e.post(-7.6,-13.4,.75,1.6,!0),e.fence([-26,-34],[26,-34],!0,`#f2ead8`),e.forest(100,46,100)},beach(e){let t=new K(new td(420,240).rotateX(-Math.PI/2),new gd({color:`#2f8fb8`,roughness:.14,metalness:.2,envMapIntensity:1.3}));t.position.set(0,-1.1,-158),t.name=`ice`,e.group.add(t);for(let t=0;t<4;t++){let n=e.moving([Y(t2(Array.from({length:23},(e,n)=>[(n-11)*9,0,Math.sin(n*1.7+t*2)*.8]),.24,90,6),`#ffffff`,{size:[1,.4,1.6]})]);e.updates.push(e=>{let r=(e*.09+t/4)%1;n.position.set(Math.sin(t*5)*4,-1.04+Math.sin(r*Math.PI)*.12,-66+r*26),n.scale.y=Math.sin(r*Math.PI)+.01})}[`#e0503a`,`#2a8fc0`,`#f0b030`,`#3aa070`].forEach((t,n)=>function(e,t,n,r,i){let a=[];for(let e=0;e<6;e++)a.push(Y(Q(.44,2.4,2.4),e%2?`#ffffff`:i,{at:[-1.1+e*.44,1.5,0]}));let o=new xl([new V(-1.32,0),new V(1.32,0),new V(0,1.15)]);a.push(Y(new Tu(o,{depth:2.4,bevelEnabled:!1}),`#ffffff`,{at:[0,2.7,-1.2]}));for(let e of[-1,1])a.push(Y(Q(1.95,.12,2.8),w6(i,.7),{at:[e*.72,3.32,0],turn:[0,0,-e*.716]}));a.push(Y(Q(.95,1.8,.1),`#fff6e6`,{at:[0,1.2,1.22]}),Y(X(.06,8),`#f0c050`,{at:[.32,1.2,1.3]}),Y(new ad(.26,.09,8,18),`#e0303a`,{at:[0,3.05,1.26]}),Y(Q(2.9,.18,3.1),`#a5764c`,{at:[0,.22,.2]})),e.add(...rb(a,t,e.height(t,n),n,r)),e.post(t,n,1.35,3.6,!0)}(e,-17+n*3.7,-23-n*2.4,.5-n*.1,t));let n=e=>12+(-e-30)*.12;for(let t=-29;t>-72;--t)e.add(Y(Q(4,.16,.86),w6(`#8a6246`,.3),{at:[n(t),1.5,t]}));for(let t=-30;t>-72;t-=5)for(let r of[-1.8,1.8])e.add(Y(Z(.16,.18,5,8),`#4a3a30`,{at:[n(t)+r,-.9,t]}),Y(Z(.05,.05,1.1,6),`#f2ead8`,{at:[n(t)+r,2.1,t]})),e.bulb([n(t)+r,2.8,t],eb[Math.abs(Math.round(t))%5],.9,.2);e.house(n(-75),-75,-.1,9,4.6,7,`#f0e0c8`,`#2a7a8a`,!0);for(let t=0;t<6;t++)e.addFar(Y(Z(2.1-t*.18,2.28-t*.18,2.6,20),t%2?`#e0303a`:`#ffffff`,{at:[-20,1.5+t*2.6,-62]}));e.addFar(Y(new ed(5.5,1),w6(`#6d7484`,.4),{at:[-20,-1.6,-62],size:[1.4,.5,1]}),Y(new Cc(1.5,1.4,16),`#e0303a`,{at:[-20,18.6,-62]})),e.glow(Y(Z(.95,.95,1.5,14),`#ffe08a`,{at:[-20,17.1,-62]})),e.bulb([-20,17.1,-61],`#ffd87a`,7),hb(e,3.6,-13.5,-.5,`#2a6fe0`),hb(e,5.4,-14.3,-.3,`#e0303a`),hb(e,-9,-14,.6,`#1f9d5a`),e.add(Y(Z(.05,.05,2.9,8),`#f2ead8`,{at:[4.5,1.4,-15]}),Y(new Cc(1.7,.75,12,1,!0),(e,t,n)=>n.set(Math.floor((Math.atan2(e.z,e.x)+Math.PI)/Math.PI*6+.01)%2?`#ffffff`:`#ff8a1e`),{at:[4.5,2.9,-15]})),e.post(4.5,-15,.08,2.6),gb(e,-3.4,-17.5,1.1),gb(e,8.8,-22,1.4),e.snowman(-1,-26,.2),e.add(Y(X(.75,24),(e,t,n)=>n.set([`#e0303a`,`#ffffff`,`#2a6fe0`,`#ffffff`,`#ffc83a`,`#ffffff`][Math.floor((Math.atan2(e.z,e.x)+Math.PI)/(Math.PI*2)*5.99)]),{at:[.8,.72,-12.6],turn:[.5,0,.5]})),e.post(.8,-12.6,.7,1.4),e.rock(12.5,-16,1.3),e.rock(-12.5,-17,1.1)},slopes(e){e.house(-14,-30,.4,8,4.4,6,`#8a5a3a`,`#5a3a2e`),[[-3.5,-12],[3.2,-15.5],[-4.2,-20],[4.4,-24],[-2.4,-29]].forEach(([t,n],r)=>function(e,t,n,r){let i=e.height(t,n);for(let a of[-1,1])e.add(Y(Z(.04,.04,2.1,8),r,{at:[t+a*.65,i+.95,n]})),e.post(t+a*.65,n,.07,1.9);e.add(Y(Q(1.26,.7,.04),r,{at:[t,i+1.5,n]}),Y(Q(1.27,.14,.05),`#ffffff`,{at:[t,i+1.5,n]}))}(e,t,n,r%2?`#2a6fe0`:`#e0303a`));for(let[t,n,r]of[[-8.5,-14,1.3],[9,-13.5,1.4],[12.5,-20,1.7],[-12,-20.5,1.6],[8.5,-27.5,1.8],[15.5,-28,2]])e.pine(t,n,r,!0);e.rock(-7,-24.5,1.2),e.rock(6.8,-19.5,1),[`#e0303a`,`#ffc83a`,`#2a6fe0`].forEach((t,n)=>{for(let r of[-.09,.09])e.add(Y(Q(.13,2,.04),t,{at:[-9.6+n*.6+r,e.height(-9.6+n*.6,-25.5)+.95,-25.5],turn:[.1,0,r]}))});let t=new H(-34,8,-33),n=new H(34,17,-45);for(let r of[.14,.5,.86]){let i=t.clone().lerp(n,r),a=e.height(i.x,i.z);e.add(Y(Z(.24,.36,i.y-a+1,10),`#5a6a7c`,{at:[i.x,(i.y+a)/2,i.z]}),Y(Q(.35,.3,3.2),`#5a6a7c`,{at:[i.x,i.y+.3,i.z]}))}for(let r of[-1.3,1.3])e.add(Y(t2([[t.x,t.y+.2,t.z+r],[(t.x+n.x)/2,(t.y+n.y)/2+.2,(t.z+n.z)/2+r],[n.x,n.y+.2,n.z+r]],.035,20,5),`#2a323c`));for(let r=0;r<10;r++){let i=r%2==0,a=e.moving([Y(Z(.035,.035,1.9,6),`#2a323c`,{at:[0,-.75,0]}),Y(Q(1.6,.12,.7),eb[r%5],{at:[0,-1.75,.2]}),Y(Q(1.6,.8,.1),eb[r%5],{at:[0,-1.35,-.12]}),Y(Q(1.6,.1,.7),`#ffffff`,{at:[0,-1.65,.2]})]);e.updates.push(e=>{let o=(e*.022+r/10)%1;a.position.lerpVectors(t,n,i?o:1-o),a.position.z+=i?1.3:-1.3,a.rotation.z=Math.sin(e*1.3+r)*.06})}e.forest(190,40,100)},funfair(e){let t=new H(-3,12.6,-45),n=10.5,r=[],i=[];for(let e of[-.9,.9])r.push(Y(new ad(n,.16,6,56),`#e8ecf6`,{at:[0,0,e]}),Y(new ad(n*.55,.1,6,40),`#e8ecf6`,{at:[0,0,e]}));for(let e=0;e<10;e++){let t=e/10*Math.PI*2;for(let e of[-.9,.9])r.push(Y(Q(n,.12,.12),`#c8d0e4`,{at:[Math.cos(t)*n/2,Math.sin(t)*n/2,e],turn:[0,0,t]}));for(let r=1;r<=6;r++)i.push(Y(X(.17,6),eb[(e+r)%5],{at:[Math.cos(t)*n*r/6.4,Math.sin(t)*n*r/6.4,1.05]}))}for(let e=0;e<40;e++)i.push(Y(X(.2,6),eb[e%5],{at:[Math.cos(e/40*Math.PI*2)*n,Math.sin(e/40*Math.PI*2)*n,1.1]}));i.push(Y(X(.9,14),`#ffd23a`,{at:[0,0,1],size:[1,1,.4]}));let a=e.moving(r,i);a.position.copy(t);for(let n of[-1,1])for(let r of[-1.7,1.7])e.add(Y(Z(.24,.3,14.4,8),`#c03a5a`,{at:[t.x+n*2.9,6,t.z+r],turn:[0,0,n*.43]}));let o=Array.from({length:10},(t,n)=>e.moving([Y(Z(.85,.65,.9,12),eb[n%5],{at:[0,-1.5,0]}),Y(new Cc(1,.6,12),`#ffffff`,{at:[0,.1,0]}),Y(Z(.05,.05,1.4,6),`#e8ecf6`,{at:[.6,-.6,0]}),Y(Z(.05,.05,1.4,6),`#e8ecf6`,{at:[-.6,-.6,0]})]));e.updates.push(e=>{a.rotation.z=e*.12,o.forEach((r,i)=>{let a=e*.12+i/10*Math.PI*2;r.position.set(t.x+Math.cos(a)*n,t.y+Math.sin(a)*n,t.z)})});let[s,c]=[13,-29];for(let t=0;t<8;t++)e.add(Y(Z(1.75-t*.12,1.87-t*.12,1.15,20),t%2?`#ffffff`:`#e0303a`,{at:[s,.57+t*1.15,c]}));e.add(Y(t2(Array.from({length:26},(e,t)=>[s+Math.cos(t*.7)*(2.75-t*.045),.4+t*.33,c+Math.sin(t*.7)*(2.75-t*.045)]),.34,130,7),`#ffc83a`),Y(new Cc(1.6,2,16),w6(`#2a5fc0`,.5),{at:[s,10.6,c]})),e.bulb([s,11.8,c],`#ffd23a`,3),e.post(s,c,2.3,9,!0);let[l,u]=[-10.5,-25],d=[Y(Z(3.3,3.4,.4,28),`#c03a5a`,{at:[0,.35,0]}),Y(Z(.6,.6,3.6,14),`#ffd84a`,{at:[0,2.2,0]}),Y(new Cc(3.7,1.6,24),(e,t,n)=>n.set(Math.floor((Math.atan2(e.z,e.x)+Math.PI)/Math.PI*6+.01)%2?`#ffffff`:`#e0303a`),{at:[0,4.7,0]})],f=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=[Y(Z(.05,.05,3.4,6),`#ffd84a`,{at:[0,2.2,0]}),Y(X(.42,12),e%2?`#ffffff`:`#c8864a`,{at:[0,1.5,0],size:[.65,.75,1.35]}),Y(X(.24,10),e%2?`#ffffff`:`#c8864a`,{at:[0,2.12,.68],size:[.7,.8,1.35]}),Y(Z(.13,.2,.65,8),e%2?`#ffffff`:`#c8864a`,{at:[0,1.85,.5],turn:[.45,0,0]}),Y(Q(.5,.1,.42),eb[e%5],{at:[0,1.84,-.05]})];for(let t of[-.16,.16])for(let r of[-.36,.36])n.push(Y(Z(.06,.05,.7,6),e%2?`#ffffff`:`#c8864a`,{at:[t,.98,r],turn:[r,0,0]}));d.push(...rb(n,Math.cos(t)*2.5,0,Math.sin(t)*2.5,-t))}for(let e=0;e<20;e++)f.push(Y(X(.12,6),e%2?`#ffd23a`:`#ff7ae0`,{at:[Math.cos(e/20*Math.PI*2)*3.65,3.9,Math.sin(e/20*Math.PI*2)*3.65]}));let p=e.moving(d,f,!0);p.position.set(l,0,u),e.updates.push(e=>{p.rotation.y=-e*.5}),e.post(l,u,3,4.6,!0),ab(e,7.6,-18,-.45,`#7a3ab0`),ab(e,-4.4,-19,.2,`#e0701e`),ab(e,3.2,-27,-.1,`#1f9d5a`);for(let t of[-3.4,3.4])e.add(Y(Z(.12,.15,7.6,8),`#ffd84a`,{at:[t,3.8,-33]}));sb(e,`FAIR`,[0,7.4,-32.8],.38,`#ff7ae0`);for(let[t,n]of[[-6.5,-13],[6.8,-13.2]])e.lamp(t,n);e.light([-6.5,3.4,-13],`#ffb060`,42,17),e.light([6.8,3.4,-13.2],`#ff8ad0`,42,17),e.light([0,5,-26],`#ffc890`,65,24),e.lights([-6.5,3.9,-13],[6.8,3.9,-13.2],.9),e.lights([-10.5,5.4,-25],[0,9,-33],.8),e.lights([13,9.4,-29],[0,9,-33],.8),e.present(.4,-15.5,1.3,`#2a6fe0`,`#ffffff`),e.forest(80,58,100)},newyear(e){for(let[t,n,r,i,a,o]of[[-23,-23,.9,6,6.2,`#8a5a78`],[-15,-34,.35,6.5,6.6,`#5a7aa8`],[15,-34,-.35,6.5,6.6,`#b8705a`],[23,-23,-.9,6,6,`#6a8a72`]])e.house(t,n,r,i,a,6,o);let[t,n]=[-46,17],r=`#8a7f98`;e.add(Y(Q(6.4,22,6.4),(e,t,n)=>n.set(r).multiplyScalar(.75+i2(Math.floor(e.x*1.2),Math.floor(e.y*1.4))*.35),{at:[0,11,t]}),Y(Q(7.3,.6,7.3),w6(r,.5),{at:[0,13.2,t]}),Y(Q(7.5,.7,7.5),w6(r,.6),{at:[0,21.6,t]}),Y(new Cc(5.3,8.5,4),w6(`#2f3a6a`,.4),{at:[0,26.1,t],turn:[0,Math.PI/4,0]}));for(let n of[-1,1])e.add(Y(new Cc(.6,2.4,8),w6(`#2f3a6a`,.4),{at:[n*3.4,23,t+3.4]}));e.glow(Y(new xc(2.7,40),`#a8742c`,{at:[0,n,t+3.24]}),...[-1.6,0,1.6].map(e=>Y(Q(.8,2.6,.06),`#ffb347`,{at:[e,10,t+3.22]}))),e.add(Y(new ad(2.75,.22,8,40),`#d8a83a`,{at:[0,n,t+3.3]}));for(let r=0;r<12;r++)e.add(Y(Q(.2,r%3?.35:.6,.06),`#0c0810`,{at:[Math.sin(r*Math.PI/6)*2.25,n+Math.cos(r*Math.PI/6)*2.25,t+3.3],turn:[0,0,-r*Math.PI/6]}));let i=(r,i,a)=>{let o=e.moving([Y(Q(i,r,.08),`#0c0810`,{at:[0,r/2-.2,0]})]);return o.position.set(0,n,t+3.38+a),o.name=`hand`,o},a=i(2.4,.3,.1),o=i(1.6,.46,0),s=6;e.resets.push(()=>{s=6}),e.updates.push((t,n)=>{s=e.midnight?Math.max(0,s-n*4):Math.max(.5,s-n/20),a.rotation.z=s/60*Math.PI*2,o.rotation.z=s/720*Math.PI*2});for(let t of[-6.2,6.2])e.add(Y(Z(.13,.16,9.6,8),`#d8a83a`,{at:[t,4.8,-36]}));sb(e,`HAPPY`,[0,8.6,-35.8],.34,`#ffd84a`),sb(e,`NEW YEAR`,[0,5.9,-35.8],.34,`#ff7ae0`),e.christmasTree(-8.6,-27.5,.95);for(let[t,n]of[[-6.5,-14],[6.5,-14],[11,-24.5]])e.lamp(t,n);e.light([-6.5,3.4,-14],`#ffb060`,42,17),e.light([6.5,3.4,-14],`#ffb060`,42,17),e.fire(3.2,-24.5,1),e.post(3.2,-24.5,.5,.9),e.light([3.2,2,-24.5],`#ff8a3a`,65,20,!0),_b(e,-3.4,-18,.2),_b(e,8,-19.5,-.4),_b(e,-11,-18.5,.5),ab(e,9.5,-29,-.35,`#2a5fc0`),e.lights([-6.5,3.9,-14],[6.5,3.9,-14],1),e.lights([-6.2,9.4,-36],[-8.6,7,-27.5],.7),e.lights([6.2,9.4,-36],[11,3.9,-24.5],.8),e.forest(60,58,100)}},yb={top:`#2f74c9`,mid:`#86bdec`,low:`#fbe3c6`,sun:[.55,.62,.45],sunColour:`#ffe2b8`,sunPower:3.1,skyLight:`#b4d6ff`,groundLight:`#dfe6f4`,ambient:1.15,fog:`#d5e2f0`,fogDensity:.0075,stars:0,aurora:0,auroraColours:[`#3affb0`,`#8a5aff`],moon:!1,clouds:.55,snowfall:.25,wind:.3,snow:`#ffffff`,shade:`#b9d2f0`,rim:`#d9ecff`,rimPower:.35,exposure:.92},bb={...yb,top:`#050b22`,mid:`#142a58`,low:`#35568c`,sun:[-.45,.6,.35],sunColour:`#a9c8ff`,sunPower:1.7,skyLight:`#5f84c8`,groundLight:`#3a4c78`,ambient:1.3,fog:`#22386a`,fogDensity:.012,stars:1,moon:!0,clouds:.25,snow:`#dce8ff`,shade:`#7f9bd0`,rim:`#9cc4ff`,rimPower:.8,exposure:1.1},xb={garden:yb,farm:{...yb,top:`#3a6fc0`,mid:`#a4c6ea`,low:`#ffd9a8`,sun:[-.7,.42,.4],sunColour:`#ffd39a`,sunPower:3.4,fog:`#ecdcca`,snowfall:.15,shade:`#b4c8ec`},pinewood:{...yb,top:`#2b3f80`,mid:`#c4748c`,low:`#ffb35c`,sun:[.75,.3,-.05],sunColour:`#ffab62`,sunPower:4,skyLight:`#a79ade`,groundLight:`#e6b7a4`,ambient:1,fog:`#eaa57c`,fogDensity:.0125,snowfall:.35,snow:`#fff2ea`,shade:`#a79ad8`,rim:`#ffc890`,rimPower:.6,clouds:.8},lake:{...yb,top:`#1f5fae`,mid:`#7cc4e4`,low:`#dff4fb`,sun:[.35,.55,-.45],sunColour:`#fff4dc`,sunPower:3,fog:`#d2eaf4`,fogDensity:.009,snowfall:.3,shade:`#a8d0ea`,rim:`#e4f8ff`,rimPower:.5},village:{...bb,top:`#070d2a`,mid:`#1f2f66`,low:`#5a4a86`,fog:`#2f3566`,snowfall:.6,groundLight:`#7a5a5a`,ambient:1.5,stars:.7},blizzard:{...yb,top:`#7f93ac`,mid:`#a3b6ca`,low:`#c4d2e0`,sun:[.3,.7,.4],sunColour:`#dfeaf8`,sunPower:1.5,skyLight:`#c2d2e6`,groundLight:`#aebdd0`,ambient:1.7,fog:`#b6c6d8`,fogDensity:.034,snowfall:1,wind:3.4,shade:`#9db2cc`,rim:`#ffffff`,rimPower:.25,clouds:.2,exposure:.88},railway:{...yb,top:`#27336f`,mid:`#6c6cb0`,low:`#ff9f86`,sun:[-.65,.34,.35],sunColour:`#ffbc94`,sunPower:2.8,skyLight:`#a5a8ec`,groundLight:`#cbb0c8`,ambient:1.2,fog:`#b796b8`,fogDensity:.011,stars:.35,snowfall:.4,shade:`#9a9ad6`,rim:`#ffc4b0`,rimPower:.6},graveyard:{...bb,top:`#04100f`,mid:`#0e3236`,low:`#2f7a5c`,sunColour:`#b4ffd8`,sunPower:1.8,skyLight:`#4aa08a`,groundLight:`#24483e`,ambient:1.25,fog:`#1d4c42`,fogDensity:.022,snowfall:.25,snow:`#d2f0e2`,shade:`#5f9a8c`,rim:`#90ffc8`,rimPower:.8},rooftops:{...bb,top:`#081138`,mid:`#28367c`,low:`#8a5aa0`,sun:[.4,.6,.4],fog:`#3a3878`,fogDensity:.009,snowfall:.5,aurora:.25,ambient:1.45},fortress:{...bb,top:`#12060e`,mid:`#4a1024`,low:`#d2481e`,sun:[.4,.5,.5],sunColour:`#ffb08a`,sunPower:2.2,skyLight:`#a85a78`,groundLight:`#7a3a34`,ambient:1.4,fog:`#6e2426`,fogDensity:.0125,aurora:.8,auroraColours:[`#ff5a2a`,`#ff2a7a`],moon:!1,snowfall:.45,snow:`#ffe2d8`,shade:`#a86a86`,rim:`#ff9a6a`,rimPower:.8},arena:{...bb,top:`#060a28`,mid:`#23205c`,low:`#a8407a`,sun:[.45,.55,.5],sunColour:`#ffd6c4`,sunPower:2.4,skyLight:`#7a78d0`,groundLight:`#6a4a70`,ambient:1.4,fog:`#4a2c62`,fogDensity:.0075,aurora:1,snowfall:.5,moon:!1,snow:`#f0e8ff`,shade:`#8a80c8`,rim:`#8affd8`,rimPower:.8},highstreet:{...bb,top:`#141a4a`,mid:`#54468e`,low:`#f08a6a`,fog:`#6a5080`,fogDensity:.0095,skyLight:`#8a88d8`,groundLight:`#8a6a68`,ambient:1.55,stars:.4,moon:!1,snowfall:.45,rim:`#ffb890`},eggfarm:{...yb,top:`#4a86d0`,mid:`#f0b8c0`,low:`#ffe08a`,sun:[.62,.36,.42],sunColour:`#ffd488`,sunPower:3.4,skyLight:`#d8c8ee`,groundLight:`#f0d8b8`,fog:`#eec4a6`,fogDensity:.0075,exposure:.84,snowfall:.12,snow:`#fff8ec`,shade:`#c4bce4`,rim:`#ffe0a0`,rimPower:.5},beach:{...yb,top:`#2a86d8`,mid:`#8ad0f0`,low:`#c4e6f2`,sun:[.4,.62,.45],sunColour:`#fff0cc`,sunPower:2.7,groundLight:`#f0dcb4`,fog:`#a9d3e6`,fogDensity:.007,snowfall:.1,wind:.8,ambient:.95,exposure:.78,snow:`#f2cd88`,shade:`#cfa468`,clouds:.7},slopes:{...yb,top:`#1652b0`,mid:`#62acec`,low:`#b4daf6`,sun:[-.5,.66,.35],sunColour:`#fff6e0`,sunPower:2.8,fog:`#a4cbea`,fogDensity:.006,snowfall:.3,wind:.9,ambient:.95,exposure:.76,snow:`#eef5ff`,shade:`#86b4ea`,clouds:.35},funfair:{...bb,top:`#0c0a30`,mid:`#3a1f6a`,low:`#c04a90`,fog:`#4a2a68`,fogDensity:.008,skyLight:`#8a70d0`,groundLight:`#805070`,ambient:1.5,stars:.8,snowfall:.35,rim:`#ff9ae0`},newyear:{...bb,top:`#040824`,mid:`#152460`,low:`#4a55a8`,fog:`#26306c`,fogDensity:.0075,skyLight:`#7088d8`,groundLight:`#5a5478`,ambient:1.5,snowfall:.4,aurora:.3,auroraColours:[`#5a8aff`,`#ff6ad0`],rim:`#ffd890`}},Sb=(e=1,t=.35)=>(n,r)=>{let i=Math.hypot(n,r),a=B.smoothstep(i,34,95);return(a2(n*.12+7,r*.12)-.5)*t*B.smoothstep(i,2,9)+a*e*(4+a2(n*.035+3,r*.035)*15)},Cb=Sb(.7,0),wb={...vb,garden(e){e.house(-13,-24,.45,8,4.6,7,`#c98a5a`,`#7a3a2e`),e.house(17,-30,-.4,4.2,2.6,4,`#7fa08a`,`#4a5a5a`),e.fence([-22,-33],[22,-33],!0,`#f2ead8`),e.fence([-22,-33],[-22,-8],!0,`#f2ead8`),e.snowman(5.2,-15,-.4),e.christmasTree(7.5,-26,.75);for(let[t,n,r]of[[-7,-17,1.1],[12.5,-19,1.35],[-16,-13,1.2]])e.pine(t,n,r,!0);e.add(Y(Z(.06,.08,1.5),`#8a5a3a`,{at:[-2.8,.7,-12]}),Y(Q(1,.08,1),`#a8744a`,{at:[-2.8,1.45,-12]}),Y(new Cc(.85,.5,4),w6(`#8a3a2a`,.8),{at:[-2.8,2.25,-12],turn:[0,Math.PI/4,0]}));for(let t of[-1,1])e.add(Y(Z(.03,.03,.6),`#8a5a3a`,{at:[-2.8+t*.42,1.75,-12+t*.42]}));e.post(-2.8,-12,.12,2),e.present(6.2,-23,.7,`#d8262e`),e.present(8.8,-23.4,.9,`#2a6fe0`,`#ffffff`,.9),e.present(7.4,-22.6,.5,`#1f9d5a`,`#ffd84a`,.1),e.forest(120,40)},farm(e){e.house(-14,-29,.35,10,5,9,`#b3281f`,`#4a4f5a`,!1,`#ffffff`),e.fence([-24,-21],[-6,-21],!1),e.fence([6,-25],[26,-20],!1);for(let[t,n,r]of[[-5,-13,.3],[4,-18,-.5],[10.5,-13,.9],[-11,-16,0]])ib(e,t,n,r);ib(e,5.3,-18.6,.4),ib(e,4.7,-18.3,0,1.4),e.add(Y(Z(.05,.06,2.6),`#6a4630`,{at:[.5,1.2,-26]}),Y(Z(.04,.04,1.9),`#6a4630`,{at:[.5,1.75,-26],turn:[0,0,Math.PI/2]}),Y(X(.3,14),`#e0b874`,{at:[.5,2.5,-26]}),Y(new Cc(.42,.55,14),`#8a5a2a`,{at:[.5,2.92,-26],turn:[0,0,.15]}),Y(Z(.55,.55,.04,16),`#8a5a2a`,{at:[.5,2.68,-26]}),Y(Z(.28,.4,1,10),`#3a6ab0`,{at:[.5,1.6,-26]}),Y(Q(1.7,.24,.24),`#3a6ab0`,{at:[.5,1.78,-26]})),e.add(Y(Z(1.9,1.9,9,22),`#aab6c4`,{at:[-23,4.5,-33]}),Y(X(1.95,18),`#ffffff`,{at:[-23,9,-33],size:[1,.7,1]}));for(let t of[2,4,6,8])e.add(Y(new ad(1.92,.06,6,24),`#7c8896`,{at:[-23,t,-33],turn:[Math.PI/2,0,0]}));e.pine(15,-28,1.8,!0),e.forest(90,46,100)},pinewood(e){for(let[t,n,r]of[[-4.5,-12,1.2],[6.5,-14,1.4],[-10,-17,1.6],[12,-20,1.7],[1.5,-23,1.5],[-6,-26,1.8],[8.5,-28,1.9],[-15,-24,1.8],[17,-14,1.6],[-17,-13,1.5]])e.pine(t,n,r,!0);for(let[t,[n,r]]of[[0,0],[.62,0],[1.24,0],[.31,.53],[.93,.53],[.62,1.06]].entries())e.add(Y(Z(.3,.3,2.6,14),w6(t%2?`#7a5236`:`#6a452c`,.3),{at:[-1.4+n,.3+r,-17],turn:[Math.PI/2,0,0]}),Y(new xc(.26,16),`#e0b684`,{at:[-1.4+n,.3+r,-15.68]}));e.post(-.8,-17,1.1,1.6,!0),e.house(16,-34,-.45,5,2.9,5,`#7a5236`,`#4a3a34`),e.rock(4,-20,.9),e.forest(210,31,90)},lake(e){let t=new K(new xc(33,72).rotateX(-Math.PI/2),new gd({color:`#9fd4ee`,roughness:.09,metalness:.35,transparent:!0,opacity:.93,envMapIntensity:1.6}));t.position.set(0,.05,-27),t.receiveShadow=!0,t.name=`ice`,e.group.add(t);for(let t=0;t<26;t++){let n=i2(t,2)*6.3,r=4+i2(t,3)*24,i=Math.cos(n)*r,a=-27+Math.sin(n)*r;e.addFar(Y(t2([[i,.065,a],[i+(i2(t,4)-.5)*4,.065,a+(i2(t,5)-.5)*3],[i+(i2(t,6)-.5)*8,.065,a+(i2(t,7)-.5)*6]],.018,8,4),`#eefaff`,{size:[1,1,1]}))}for(let t=0;t<9;t++)e.add(Y(Q(2.2,.12,.5),w6(`#8a6246`,.25),{at:[-9,.75,-7-t*.62],turn:[0,.12,0]}));for(let[t,n]of[[-10,-7],[-8,-7],[-10.5,-11.5],[-8.6,-11.7]])e.add(Y(Z(.12,.12,1.9,8),`#6a4630`,{at:[t,.6,n]}),Y(X(.16,8),`#ffffff`,{at:[t,1.55,n],size:[1,.6,1]})),e.post(t,n,.14,1.6);e.house(11,-25,-.35,3,2.3,2.8,`#c2453a`,`#5a4038`),e.post(11,-25,1.9,3.4,!0),e.rock(-13,-20,1.4),e.rock(-3,-29,1.1),e.rock(16,-15,1.2),e.present(3.4,-17,1.3,`#8a3ae0`),e.snowman(-6,-22,.4),e.forest(190,58,100,1.7,4)},village(e){for(let[t,n,r,i,a,o]of[[-24,-22,.9,6,5.4,`#c2705a`],[-16,-34,.35,6.5,6.2,`#6a8aa8`],[-6.5,-39,.1,6,5.4,`#d8a85a`],[6.5,-39,-.1,6.5,6.4,`#b85a62`],[16,-34,-.35,6.2,5.4,`#7a9a72`],[24,-22,-.9,6,6.2,`#a878a8`]])e.house(t,n,r,i,a,6,o);e.christmasTree(0,-27,1.25);for(let[t,n]of[[-6.5,-14],[6.5,-14],[-12.5,-24],[12.5,-24]])e.lamp(t,n);e.light([-6.5,3.4,-14],`#ffb060`,42,17),e.light([6.5,3.4,-14],`#ffb060`,42,17),e.light([0,5,-21],`#ffc890`,60,24),ab(e,-11.5,-17,.55,`#e0303a`),ab(e,11.5,-17.5,-.55,`#1f9d5a`),ab(e,-3.8,-21,.1,`#3a7ae0`),e.lights([-6.5,3.9,-14],[6.5,3.9,-14],1),e.lights([-12.5,4,-24],[-6.5,3.9,-14],.8),e.lights([12.5,4,-24],[6.5,3.9,-14],.8),e.forest(70,55,100)},blizzard(e){for(let[t,n,r]of[[-7,-13,1.7],[8,-16,2],[-1.5,-21,1.3],[-13,-20,2.4],[14,-24,2.6],[4,-26,1.9],[-6,-28,2.2]])e.rock(t,n,r);for(let[t,n,r]of[[-10,-11,1.2],[11,-11,1.3],[3,-14.5,1.1],[-4,-17,1.2]])e.pine(t,n,r,!0);for(let[t,n]of[[-4.5,-9.5],[5.5,-10.5],[.5,-18],[-9.5,-17],[9.5,-20]])e.add(Y(Z(.05,.06,2.3,8),`#e85a1e`,{at:[t,1.1,n]}),Y(Q(.7,.4,.04),`#e82a30`,{at:[t+.36,2.05,n],turn:[0,.2,.05]})),e.glow(Y(X(.13,10),`#ffb040`,{at:[t,2.35,n]})),e.bulb([t,2.35,n],`#ff9a3a`,2.6),e.post(t,n,.09,2.2);e.forest(80,32,70)},railway(e){for(let t=-60;t<=60;t+=1.1)e.add(Y(Q(.34,.12,2.6),w6(`#4a3426`,.35),{at:[t,.12,-21]}));for(let t of[-20.3,-21.7])e.add(Y(Q(124,.14,.1),`#9aa6b4`,{at:[0,.24,t]}));e.house(-15,-29.5,.12,9,3.6,4.5,`#b8543e`,`#3a4a5a`),e.add(Y(Q(13,.7,3.2),w6(`#8a8f9c`,.2),{at:[-14,.3,-25.2]})),e.lamp(-9,-24.6),e.lamp(-19,-24.6),e.light([-9,3.5,-23],`#ffb060`,40,16),e.add(Y(Z(.08,.1,5,8),`#e8ecf2`,{at:[9,2.5,-18.4]}),Y(Q(1.5,.3,.06),`#e0262e`,{at:[9.7,4.6,-18.4],turn:[0,0,.5]}),Y(Q(.16,.3,.07),`#ffffff`,{at:[10.1,4.82,-18.4],turn:[0,0,.5]})),e.glow(Y(X(.13,10),`#38ff7a`,{at:[9,4.4,-18.25]})),e.bulb([9,4.4,-18.2],`#38ff7a`,1.6),e.post(9,-18.4,.12,5);for(let[t,n,r]of[[-6.5,-13,1.2],[11.5,-13.5,1.4],[15,-27,1.8],[5,-28,1.7],[-16,-14,1.3]])e.pine(t,n,r,!0);e.present(2.6,-14.5,1.3,`#d8262e`),e.present(4,-13.8,.8,`#2a6fe0`,`#ffffff`,1),e.forest(130,38,95)},graveyard(e){let t=`#56666a`;e.add(Y(Q(9,8,14),t,{at:[-9,4,-39]}),Y(Q(4,15,4),t,{at:[-3,7.5,-33]}),Y(new Cc(3.3,8.5,4),w6(`#27383c`,.35),{at:[-3,19,-33],turn:[0,Math.PI/4,0]}));let n=new xl([new V(-5.1,0),new V(5.1,0),new V(0,5)]);e.add(Y(new Tu(n,{depth:14.5,bevelEnabled:!1}),w6(`#27383c`,.75),{at:[-9,8,-46.2]})),e.glow(Y(new xc(1,24),`#ffb040`,{at:[-3,11.4,-30.97]}),Y(new xc(1.15,5),`#ff7a3a`,{at:[-9.6,5.4,-31.96]}),Y(Q(.9,2.6,.05),`#ff9a3a`,{at:[-3,5,-30.97]})),e.add(...[0,1,2].map(e=>Y(Q(2.1,.09,.08),`#1c2628`,{at:[-3,11.4,-30.94],turn:[0,0,e*Math.PI/3]})));let r=0;for(let t=0;t<5;t++)for(let n=0;n<6;n++){r++;let i=-14+n*5.4+t%2*2.4+(i2(r,1)-.5)*1.3,a=-10.5-t*4.2+(i2(r,2)-.5)*1.3;if(Math.abs(i)>Math.abs(a)*1.15)continue;let o=(i2(r,3)-.5)*.25,s=e.height(i,a);r%4==0?e.add(Y(Q(.3,1.9,.24),w6(`#7f8f92`,.15),{at:[i,s+.9,a],turn:[0,o,o]}),Y(Q(1.1,.3,.24),w6(`#7f8f92`,.4),{at:[i-o*.4,s+1.35,a],turn:[0,o,o]})):e.add(Y(Q(1,1,.26),w6(`#74858a`,.15),{at:[i,s+.45,a],turn:[0,o,o]}),Y(new Sc(.5,.5,.26,18),w6(`#74858a`,.35),{at:[i-o*.9,s+.95,a],turn:[Math.PI/2,o,0]})),e.add(Y(X(.7,10),`#e4f6ee`,{at:[i,s-.12,a+.45],size:[1,.4,1.4]})),e.post(i,a,.5,1.4,!0)}for(let[t,n,r]of[[-12.5,-15,1],[13.5,-19,1.3],[8,-31,1.5]]){let i=e.height(t,n);e.add(Y(t2([[t,i-.2,n],[t+.2*r,i+1.8*r,n],[t-.3*r,i+3.4*r,n+.2],[t+.3*r,i+5*r,n]],e=>.3*r*(1-e*.85),12,8),w6(`#24302e`,.3)));for(let a=0;a<7;a++){let o=a*2.1,s=i+(2+a*.42)*r;e.add(Y(t2([[t,s,n],[t+Math.cos(o)*.9*r,s+.7*r,n+Math.sin(o)*.9*r],[t+Math.cos(o+.4)*1.9*r,s+1*r,n+Math.sin(o+.4)*1.9*r]],e=>.1*r*(1-e)+.01,7,5),w6(`#24302e`,.4)))}e.post(t,n,.32*r,4*r,!0)}e.fence([-26,-30],[26,-30],!1,`#26343a`);for(let[t,n]of[[-5.5,-11],[6.8,-13]])e.lamp(t,n);e.light([-5.5,3.4,-11],`#9affc0`,34,15),e.light([6.8,3.4,-13],`#ffb060`,34,15),e.forest(80,46,90)},rooftops(e){e.add(Y(Q(46,.9,.7),w6(`#8a5a4a`,.5),{at:[0,.35,-33]}),Y(Q(46.4,.22,.95),`#ffffff`,{at:[0,.88,-33]}));for(let t of[-1,1])e.add(Y(Q(.7,.9,40),w6(`#8a5a4a`,.5),{at:[t*23,.35,-14]}));for(let[t,n,r]of[[-6,-14,2.4],[7,-17,2.8],[-12,-22,3.2],[1,-25,2.6],[13,-25,3],[-15,-12,2.2]]){e.add(Y(Q(1.5,r,1.5),(e,t,n)=>n.set(`#9a4a3a`).lerp(new W(`#6a2e26`),i2(Math.floor(e.x*5),Math.floor(e.y*7),Math.floor(e.z*5))*.7),{at:[t,r/2,n]}),Y(Q(1.8,.24,1.8),`#5a4a48`,{at:[t,r,n]}),Y(Q(1.84,.2,1.84),`#ffffff`,{at:[t,r+.2,n]}));for(let i of[-.36,.36])e.add(Y(Z(.2,.24,.6,12),`#c2704a`,{at:[t+i,r+.55,n]}));e.smoke.push({at:new H(t+.36,r+1,n),colour:`#c8c4e6`,rate:1.4}),e.post(t,n,.95,r+.7,!0)}for(let[t,n]of[[-2.5,-11],[11,-12],[-8,-27],[6,-29]])e.glow(Y(Q(1.6,.08,1.2),`#ffb347`,{at:[t,.2,n],turn:[.16,0,0]})),e.add(Y(Q(1.85,.14,1.45),`#4a3a44`,{at:[t,.12,n],turn:[.16,0,0]})),e.light([t,1.2,n],`#ffb060`,9,7);for(let t=0;t<34;t++){let n=(t/33-.5)*2.5,r=48+i2(t,1)*42,i=4+i2(t,2)*7;e.house(Math.sin(n)*r,-Math.cos(n)*r,-n,6+i2(t,3)*4,i,7,[`#6a5a7a`,`#7a5060`,`#50607e`,`#806a5a`][t%4],`#3a3048`,!0)}e.addFar(Y(Q(6,26,6),`#7a6a72`,{at:[12,13,-68]}),Y(new Cc(5,10,4),w6(`#3a3048`,.4),{at:[12,31,-68],turn:[0,Math.PI/4,0]})),e.glow(Y(new xc(2.3,32),`#ffd27a`,{at:[12,21.5,-64.95]})),e.addFar(Y(Q(.24,1.9,.1),`#20182a`,{at:[11.7,22.3,-64.85],turn:[0,0,.5]}),Y(Q(.24,1.4,.1),`#20182a`,{at:[11.95,22.1,-64.85],turn:[0,0,.04]})),e.lights([-15,3,-12],[-6,3.2,-14],.7),e.lights([-6,3.2,-14],[7,3.6,-17],1),e.lights([7,3.6,-17],[13,3.8,-25],.8)},fortress(e){for(let t=0;t<64;t++){let n=(t/63-.5)*2.1,r=Math.sin(n)*34,i=-Math.cos(n)*34;if(Math.abs(r)<3)continue;let a=5+i2(t,4)*.9;e.add(Y(Z(.52,.56,a,9),w6(t%2?`#5a3a2a`:`#6a4632`,.2),{at:[r,a/2-.3,i]}),Y(new Cc(.54,1.1,9),w6(`#8a6246`,.55),{at:[r,a+.2,i]}))}for(let t of[-3.7,3.7])e.add(Y(Q(1.4,8,1.4),`#4a3024`,{at:[t,4,-34]})),e.post(t,-34,.8,8);e.add(Y(Q(10,1.1,1.3),`#4a3024`,{at:[0,7.6,-34]}),Y(Q(10.4,.3,1.6),`#ffffff`,{at:[0,8.3,-34]}));for(let[t,n,r]of[[0,5.9,-33.2],[-13,4.8,-30.2],[13,4.8,-30.2]])e.add(Y(Q(2.4,3,.05),`#a81420`,{at:[t,n,r]}),...[-2,-1,0,1,2].map(e=>Y(X(.3,10),`#ffc93a`,{at:[t+Math.sin(e*.55)*.62,n-.15+Math.cos(e*.55)*.62,r+.05],size:[.55,1.15,.15],turn:[0,0,-e*.55]})),Y(X(.4,12),`#ffc93a`,{at:[t,n-.3,r+.06],size:[1,1,.15]}));for(let t of[-15,15]){for(let n of[-1.1,1.1])for(let r of[-1.1,1.1])e.add(Y(Z(.16,.2,7,8),`#5a3a2a`,{at:[t+n,3.4,-24+r]}));e.add(Y(Q(3.4,.3,3.4),`#7a5238`,{at:[t,6,-24]}),Y(Q(3.4,.9,.16),`#6a4632`,{at:[t,6.6,-22.4]}),Y(new Cc(3,2.2,4),w6(`#4a3024`,.75),{at:[t,9.4,-24],turn:[0,Math.PI/4,0]}));for(let n of[-1.4,1.4])e.add(Y(Z(.1,.1,2.4,6),`#5a3a2a`,{at:[t+n,7.3,-22.6]}));e.post(t,-24,1.4,6,!0),e.glow(Y(X(.2,8),`#ffb040`,{at:[t,7.6,-23]})),e.bulb([t,7.6,-23],`#ff9a3a`,3)}for(let[t,n]of[[-6.5,-17],[6.5,-17]])e.fire(t,n,1.1),e.post(t,n,.5,.9);e.light([-6.5,1.8,-17],`#ff7a2a`,70,19,!0),e.light([6.5,1.8,-17],`#ff7a2a`,70,19,!0),e.light([0,4,-30],`#ff8a3a`,60,20,!0);for(let[t,n,r]of[[-2.5,-23,.2],[3.5,-25,-.3],[-11,-13,.5],[11,-13,-.5]]){let i=new or().makeRotationY(r).setPosition(t,0,n),a=[Y(Z(.11,.11,2.8,8),w6(`#6a4632`,.4),{at:[0,.75,0],turn:[0,0,Math.PI/2]})];for(let e=0;e<5;e++)for(let t of[-1,1])a.push(Y(new Cc(.1,1.9,7),`#7a5238`,{at:[-1.1+e*.55,.75,0],turn:[t*.75,0,0]}));e.add(...a.map(e=>e.applyMatrix4(i))),e.post(t,n,1,1.2,!0)}e.forest(60,52,90)},arena(e){for(let[t,n,r,i]of[[-13,-24,9,0],[13,-24,9,Math.PI],[-20,-34,13,.3],[20,-34,13,Math.PI-.3],[-9,-14.5,4.5,0],[9,-14.5,4.5,Math.PI]])e.candyCane(t,n,r,i);for(let[t,n,r,i,a,o]of[[-16,-28,4,`#d8262e`,`#ffd84a`,.4],[17,-29,4.6,`#1f8f5a`,`#ffffff`,-.4],[-12.5,-19,2,`#2a6fe0`,`#ffffff`,.9],[12,-19,2.2,`#8a3ae0`,`#ffd84a`,.2],[-24,-26,3.2,`#e08a1e`,`#ffffff`,.7],[25,-25,3.4,`#d8262e`,`#ffffff`,.1]])e.present(t,n,r,i,a,o);e.christmasTree(-30,-48,2.6),e.christmasTree(31,-50,2.8);for(let[t,n]of[[-10.5,-21],[10.5,-21]])e.fire(t,n,1.1);e.light([-10.5,2.4,-21],`#ff8a3a`,80,24,!0),e.light([10.5,2.4,-21],`#ff8a3a`,80,24,!0),e.house(-40,-44,.8,8,5,8,`#8a6a7a`,`#4a3a58`),e.house(41,-44,-.8,8,5,8,`#6a6a8a`,`#4a3a58`),e.lights([-13,8.7,-24],[13,8.7,-24],-1.5,1),e.forest(150,56,100)}},Tb=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1) * 0.27 + noise(p * 4.3) * 0.15 + noise(p * 8.7) * 0.08; }`,Eb=class{dome;snow;flakes=1500;constructor(){this.dome=new K(new rd(400,32,20),new md({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new W},mid:{value:new W},low:{value:new W},sunColour:{value:new W},sun:{value:new H},stars:{value:0},aurora:{value:0},auroraA:{value:new W},auroraB:{value:new W},moon:{value:0},clouds:{value:0},time:{value:0},fury:{value:0},blaze:{value:0}},vertexShader:`varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,fragmentShader:`
          varying vec3 way;
          uniform vec3 top, mid, low, sunColour, sun, auroraA, auroraB;
          uniform float stars, aurora, moon, clouds, time, fury, blaze;
          ${Tb}
          void main() {
            vec3 d = normalize(way);
            float h = max(d.y, 0.0);
            vec3 c = mix(low, mid, smoothstep(0.0, 0.22, h));
            c = mix(c, top, smoothstep(0.15, 0.75, h));
            float toSun = max(dot(d, sun), 0.0);
            vec2 flatWay = d.xz / (d.y + 0.18);
            if (stars > 0.0) {
              vec2 grid = flatWay * 95.0;
              float s = hash(floor(grid));
              float spot = smoothstep(0.34, 0.0, length(fract(grid) - 0.5 - (vec2(hash(floor(grid) + 3.0), hash(floor(grid) + 7.0)) - 0.5) * 0.5));
              c += step(0.95, s) * spot * stars * smoothstep(0.06, 0.4, h) * (0.6 + 0.4 * sin(time * 2.0 + s * 900.0)) * vec3(0.9, 0.95, 1.0) * 1.3;
            }
            if (aurora > 0.0) {
              for (int i = 0; i < 3; i++) {
                float k = float(i);
                float line = noise(vec2(flatWay.x * 1.3 + time * 0.04 + k * 9.0, k * 5.0 + time * 0.03)) * 2.2 - 1.5 + k * 0.42;
                float away = -flatWay.y * 0.55 - 0.6 + line;
                float curtain = smoothstep(0.0, 0.06, away) * exp(-away * 3.6);
                float rays = 0.45 + 0.55 * noise(vec2(flatWay.x * 15.0 + k * 4.0 + time * 0.25, time * 0.12));
                c += mix(auroraA, auroraB, clamp(away * 1.8, 0.0, 1.0)) * curtain * rays * aurora * 0.75 * smoothstep(0.03, 0.22, h);
              }
            }
            if (clouds > 0.0) {
              float n = cloud(flatWay * 1.7 + time * 0.008);
              float cover = smoothstep(0.72 - clouds * 0.3, 0.86, n) * smoothstep(0.02, 0.25, h);
              vec3 lit = mix(mid, sunColour, 0.45 + 0.4 * pow(toSun, 3.0));
              c = mix(c, lit, cover * (0.35 + clouds * 0.4));
            }
            if (moon > 0.5) {
              float disc = smoothstep(0.9975, 0.998, toSun);
              float marks = 0.82 + 0.18 * noise(d.xy * 60.0);
              c = mix(c, vec3(1.0, 0.98, 0.9) * marks * 1.5, disc);
              c += sunColour * (pow(toSun, 260.0) * 0.35 + pow(toSun, 24.0) * 0.16);
            } else {
              c += sunColour * (pow(toSun, 900.0) * 3.0 + pow(toSun, 40.0) * 0.32 + pow(toSun, 6.0) * 0.12);
            }
            c = mix(c, vec3(0.9, 0.1, 0.05) * (0.25 + 0.75 * (1.0 - h)), fury * 0.45);
            c = mix(c, vec3(1.0, 0.42, 0.12) * (0.35 + 0.9 * (1.0 - h)), blaze * 0.8);
            gl_FragColor = vec4(c, 1.0);
          }`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10;let e=new Float32Array(this.flakes*3);for(let t=0;t<e.length;t++)e[t]=Math.random();let t=new ho;t.setAttribute(`position`,new Ta(e,3)),this.snow=new pc(t,new md({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},wind:{value:0},eye:{value:new H},height:{value:800},tint:{value:new W(`#ffffff`)}},vertexShader:`
          uniform float time, wind, height; uniform vec3 eye; varying float fade;
          void main() {
            vec3 room = vec3(34.0, 20.0, 34.0);
            float own = fract(position.x * 91.7 + position.z * 13.3);
            vec3 p = position * room;
            p.y -= time * (1.3 + own * 1.4);
            p.x += time * wind * (1.6 + own) + sin(time * 0.9 + own * 40.0) * 0.5;
            p.z += sin(time * 0.7 + own * 60.0) * 0.5;
            p = mod(p - eye + room * 0.5, room) - room * 0.5 + eye;
            vec4 seen = modelViewMatrix * vec4(p, 1.0);
            fade = smoothstep(17.0, 10.0, length(p - eye)) * smoothstep(0.6, 2.2, -seen.z);
            gl_PointSize = min((0.028 + own * 0.04) * height / -seen.z, height * 0.018);
            gl_Position = projectionMatrix * seen;
          }`,fragmentShader:`varying float fade; uniform vec3 tint; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(tint, smoothstep(0.5, 0.12, r) * fade * 0.85); }`})),this.snow.frustumCulled=!1}apply(e){let t=this.dome.material.uniforms;t.top.value.set(e.top),t.mid.value.set(e.mid),t.low.value.set(e.low),t.sunColour.value.set(e.sunColour),t.sun.value.set(...e.sun).normalize(),t.stars.value=e.stars,t.aurora.value=e.aurora,t.auroraA.value.set(e.auroraColours[0]),t.auroraB.value.set(e.auroraColours[1]),t.moon.value=+!!e.moon,t.clouds.value=e.clouds,t.fury.value=0,this.snow.geometry.setDrawRange(0,Math.round(this.flakes*e.snowfall)),this.snow.material.uniforms.wind.value=e.wind,this.snow.material.uniforms.tint.value.set(e.snow)}set blaze(e){this.dome.material.uniforms.blaze.value=e}set fury(e){this.dome.material.uniforms.fury.value=e}update(e,t,n){this.dome.material.uniforms.time.value=e,this.dome.position.copy(t);let r=this.snow.material.uniforms;r.time.value=e,r.eye.value.copy(t),r.height.value=n}},e8=1.65,t8=new W(`#ff8a3a`),n8=[{ratio:2,bloom:!0,samples:4,shadow:2048},{ratio:1.6,bloom:!0,samples:2,shadow:1536},{ratio:1.25,bloom:!0,samples:0,shadow:1024},{ratio:1,bloom:!1,samples:0,shadow:1024}],r8=class{renderer;scene=new vi;camera=new Ef(60,1,.05,900);sky=new Eb;place;effects=new C6;time=0;yaw=0;pitch=0;zoom=1;sun=new ip(`#ffffff`,3);hemi=new mf(`#ffffff`,`#ffffff`,1);composer;bloom;output;quality=0;slow=0;trial=null;settled=!1;measured=0;shake=0;kick=0;rumbling=0;shaking=matchMedia(`(prefers-reduced-motion: reduce)`).matches?.25:1;widestFov=50;lit=!1;environment=null;director=null;onLost=()=>void 0;constructor(e){this.renderer=new _0({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.toneMapping=4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.camera.rotation.order=`YXZ`,this.camera.position.set(0,e8,0),this.sun.castShadow=!0;let t=this.sun.shadow.camera;t.left=-30,t.right=30,t.top=26,t.bottom=-26,t.near=5,t.far=130,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.scene.fog=new _i(`#ffffff`,.01),this.scene.add(this.sky.dome,this.sky.snow,this.sun,this.sun.target,this.hemi,this.camera,this.effects.group);let n=new K(new ho().setAttribute(`position`,new G(9,3)).setAttribute(`normal`,new G(9,3)).setAttribute(`color`,new G(9,3)),e3());n.frustumCulled=!1,this.scene.add(n),e.addEventListener(`webglcontextlost`,()=>this.onLost()),e.addEventListener(`webglcontextrestored`,()=>{this.place&&this.bakeReflections()}),this.applyQuality(),addEventListener(`resize`,()=>this.resize())}get qualityLevel(){return this.quality}applyQuality(){let e=n8[this.quality];this.composer?.dispose(),this.bloom?.dispose(),this.output?.dispose(),this.composer=new b4(this.renderer,new rr(1,1,{type:g,samples:e.samples})),this.composer.addPass(new C4(this.scene,this.camera)),this.bloom=new T4(new V(256,256),.42,.55,.96),e.bloom&&this.composer.addPass(this.bloom),this.output=new S4,this.composer.addPass(this.output),this.sun.shadow.mapSize.setScalar(e.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.resize()}resize(){let{innerWidth:e,innerHeight:t}=window,n=Math.min(devicePixelRatio,n8[this.quality].ratio);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.camera.aspect=e/t,this.updateLens()}updateLens(){let e=Math.atan(Math.tan(B.degToRad(23))/this.camera.aspect),t=B.clamp(B.radToDeg(e)*2,50,82);this.widestFov=t,this.camera.fov=B.radToDeg(2*Math.atan(Math.tan(B.degToRad(t/2))/this.zoom)),this.camera.updateProjectionMatrix()}setPlace(e){this.place&&(this.scene.remove(this.place.group),this.place.dispose()),this.place=function(e){let t=xb[e],n={lake:Cb,village:Cb,railway:Cb,fortress:Cb,arena:Sb(1.2,0),blizzard:Sb(1.4,.5),highstreet:Cb,funfair:Cb,newyear:Cb,slopes:Sb(2.1,.4),beach:(e,t)=>(a2(e*.12+7,t*.12)-.5)*.3*B.smoothstep(Math.hypot(e,t),2,9)+B.smoothstep(Math.abs(e),26,70)*5*(1-B.smoothstep(-t,20,48))-B.smoothstep(-t,31,52)*3.4,rooftops:(e,t)=>Math.abs(e)>23.5||t<-33.5?-7:0}[e]??Sb(),r=new tb(t,n);r.group.add(function(e,t){let n=new td(260,230,130,115).rotateX(-Math.PI/2).translate(0,0,-75),r=n.attributes.position,i=new Float32Array(r.count*3),a=new W(e.snow),o=new W(e.shade),s=new W;for(let e=0;e<r.count;e++){let n=r.getX(e),c=r.getZ(e);r.setY(e,t(n,c)),s.copy(o).lerp(a,B.clamp(.35+a2(n*.16+40,c*.16)*.8,0,1)).toArray(i,e*3)}n.setAttribute(`color`,new Ta(i,3)),n.computeVertexNormals();let c=new gd({vertexColors:!0,roughness:.88});c.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 spot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
spot = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 spot;
        float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(grain(i), grain(i + vec2(1, 0)), f.x), mix(grain(i + vec2(0, 1)), grain(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float near = smoothstep(45.0, 6.0, length(vViewPosition));
        vec2 q = spot.xz * 1.7;
        vec3 dent = vec3(soft(q) - soft(q + vec2(0.25, 0.0)), 0.0, soft(q) - soft(q + vec2(0.0, 0.25))) * 0.9 + vec3(soft(q * 6.0) - soft(q * 6.0 + vec2(0.3, 0.0)), 0.0, soft(q * 6.0) - soft(q * 6.0 + vec2(0.0, 0.3))) * 0.28;
        normal = normalize(normal + (viewMatrix * vec4(dent, 0.0)).xyz * near);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        vec2 cell = floor(spot.xz * 26.0);
        float glint = step(0.988, grain(cell)) * smoothstep(0.75, 1.0, sin(grain(cell + 9.0) * 60.0 + dot(normalize(vViewPosition), vec3(70.0, 50.0, 60.0))));
        totalEmissiveRadiance += diffuseColor.rgb * glint * smoothstep(20.0, 4.0, length(vViewPosition)) * 0.9;`)};let l=new K(n,c);return l.receiveShadow=!0,l.name=`ground`,l}(t,n)),e!==`beach`&&r.group.add(function(e){let t=[],n=new W(e.low),r=new W(e.mid);for(let[i,a,o,s]of[[260,62,3,.72],[205,36,8,.45]]){let c=[],l=[],u=[],d=e=>{let t=e*.11,n=1-Math.abs(a2(t*1.3+o*10,o)*2-1);return a*(.3+.55*n+.22*a2(t*5+o,4)+.08*a2(t*17,o))},f=new W(e.shade).multiplyScalar(.42).lerp(r,s),p=new W(e.snow).lerp(r,s*.75);for(let e=0;e<=180;e++){let t=e/180*Math.PI*1.5-Math.PI*.75,r=d(e);for(let a=0;a<=5;a++){let s=a/5;c.push(Math.sin(t)*i,-8+(r+8)*s,-Math.cos(t)*i);let u=a2(e*.9+a*2.7,o+a)>.5?.35:0,d=f.clone().lerp(p,B.smoothstep(s+u*+(s>.3),.5,.95)).lerp(n,(1-s)*.75);l.push(d.r,d.g,d.b)}}for(let e=0;e<180;e++)for(let t=0;t<5;t++){let n=e*6+t;u.push(n,n+6,n+1,n+1,n+6,n+7)}let m=new ho;m.setAttribute(`position`,new G(c,3)),m.setAttribute(`color`,new G(l,3)),m.setIndex(u),t.push(m)}let i=new K(e2(t),new es({vertexColors:!0,fog:!1,side:2}));return i.name=`mountains`,i.renderOrder=-5,i}(t)),e!==`rooftops`&&function(e){e.add(Y(new Sc(.17,.19,5.4,14,8),(e,t,n)=>n.set(`#5a3a26`).lerp(new W(`#8a5f3e`),a2(e.y*2,Math.atan2(e.z,e.x)*5)),{at:[0,.36,-1.75],turn:[0,0,Math.PI/2]}),Y(new bc(.15,4.9,6,14),`#ffffff`,{at:[0,.5,-1.75],turn:[0,0,Math.PI/2],size:[.6,1,1.05]}));for(let t of[-2.1,2.1])e.add(Y(Z(.14,.16,.9,9),`#5a3a26`,{at:[t,.2,-1.9],turn:[.3,0,0]}))}(r),wb[e](r);let i=e===`railway`?function(e){let t=new li,n=`#176a42`,r=`#c8202c`,i=`#e8b040`,a=[Y(Q(4.6,.4,1.7),`#1c2028`,{at:[0,.85,0]}),Y(Z(.78,.78,3,22),n,{at:[.7,1.85,0],turn:[0,0,Math.PI/2]}),Y(Z(.8,.8,.2,22),`#1c2028`,{at:[2.25,1.85,0],turn:[0,0,Math.PI/2]}),Y(Q(1.5,2.3,1.8),n,{at:[-1.5,2.1,0]}),Y(Q(1.9,.18,2.1),`#ffffff`,{at:[-1.5,3.34,0]}),Y(Z(.3,.2,.9,14),`#1c2028`,{at:[1.7,2.95,0]}),Y(X(.32,12),i,{at:[.6,2.62,0]}),Y(new Cc(.85,1,4),r,{at:[2.7,.65,0],turn:[0,Math.PI/4,-Math.PI/2],size:[1,1,1]}),...[-.4,.5,1.4].map(e=>Y(new ad(.79,.035,6,22),i,{at:[e,1.85,0],turn:[0,Math.PI/2,0]})),Y(new ad(.5,.13,8,20),`#2a9a50`,{at:[2.4,1.85,0],turn:[0,Math.PI/2,0]}),Y(X(.13,8),r,{at:[2.5,1.36,0]})],o=(e,t)=>t.flatMap(t=>[-.8,.8].flatMap(n=>[Y(Z(.42,.42,.14,18),r,{at:[e+t,.62,n],turn:[Math.PI/2,0,0]}),Y(Z(.13,.13,.2,10),i,{at:[e+t,.62,n],turn:[Math.PI/2,0,0]})])),s=[...a,...o(0,[-1.6,-.3,.9,1.9])],c=[];[r,`#2a5fc0`,i].forEach((e,n)=>{let r=-5-n*4.4;s.push(Y(Q(3.9,1.5,1.7),e,{at:[r,1.75,0]}),Y(Q(4,.24,1.9),`#1c2028`,{at:[r,.95,0]}),Y(Q(4.1,.22,2),`#ffffff`,{at:[r,2.6,0]}),Y(Q(.6,.12,.2),`#1c2028`,{at:[r+2.2,.9,0]}),...[-1.2,0,1.2].map(e=>Y(Q(.75,.7,1.76),`#fff0c8`,{at:[r+e,1.9,0]})),...o(r,[-1.2,1.2]));let i=new ci;i.position.set(r,2.7,0),t.add(i),c.push(i)});let l=new K(e2(s),t3);l.castShadow=l.receiveShadow=!0,t.add(l),t.position.set(-60,0,-21),e.group.add(t);let u={seats:c,running:!1},d={at:new H,colour:`#e8e4f0`,rate:0};e.smoke.push(d);let f=3;return e.updates.push((e,n)=>{u.running?(t.position.x+=n*5.2,d.rate=14,d.at.set(t.position.x+1.7,3.5,-21),t.position.x>62&&(u.running=!1,f=6)):(f-=n,d.rate=0,f<=0&&(u.running=!0,t.position.x=-46))}),u}(r):null;return r.finish(),{id:e,look:t,group:r.group,posts:r.posts,hides:r.hides,smoke:r.smoke,height:n,train:i,slippery:e===`lake`||e===`slopes`,reset:()=>{r.midnight=!1;for(let e of r.resets)e()},strike:()=>{r.midnight=!0},update:(e,t)=>{for(let n of r.updates)n(e,t)},dispose(){r.group.traverse(e=>{e instanceof tc?e.dispose():(e instanceof K||e instanceof pc)&&e.geometry.dispose(),e instanceof K&&[`ground`,`mountains`,`ice`].includes(e.name)&&e.material.dispose()})}}}(e);let{look:t}=this.place;this.calm(),this.effects.height=this.place.height,this.scene.add(this.place.group),this.sky.apply(t),this.sun.color.set(t.sunColour),this.sun.intensity=t.sunPower,this.sun.target.position.set(0,0,-20),this.sun.position.set(...t.sun).normalize().multiplyScalar(65).add(this.sun.target.position),this.hemi.color.set(t.skyLight),this.hemi.groundColor.set(t.groundLight),this.hemi.intensity=t.ambient,this.scene.fog.color.set(t.fog),this.scene.fog.density=t.fogDensity,this.renderer.toneMappingExposure=t.exposure,E4.colour.value.set(t.rim),E4.strength.value=t.rimPower,this.bakeReflections(),this.renderer.compile(this.scene,this.camera)}bakeReflections(){this.sky.blaze=0;let e=new wm(this.renderer),t=new vi;this.scene.remove(this.sky.dome),this.sky.dome.position.set(0,0,0),this.sky.dome.scale.setScalar(.2),t.add(this.sky.dome);let n=new K(new xc(70,24).rotateX(-Math.PI/2).translate(0,-2,0),new es({color:new W(this.place.look.shade).multiplyScalar(.55)}));t.add(n),this.environment?.dispose(),this.environment=e.fromScene(t,.02,.1,200),e.dispose(),n.geometry.dispose(),n.material.dispose(),this.sky.dome.scale.setScalar(1),this.scene.add(this.sky.dome),this.scene.environment=this.environment.texture,this.scene.environmentIntensity=.35}jolt(e){this.shake=Math.min(1.4,this.shake+e*this.shaking)}rehearse(e){x3();let t=new H(0,-80,0);this.effects.cracker(t,1),e&&(this.effects.mushroom.start(t,.5),e.position.copy(t),e.frustumCulled=!1,this.scene.add(e)),this.composer.render(0),e&&(e.removeFromParent(),e.frustumCulled=!0),this.calm()}calm(){this.effects.clear(),this.shake=this.rumbling=0,this.light(0)}rumble(e){this.rumbling=e*this.shaking}light(e){if(e<=0&&!this.lit)return;this.lit=e>0;let{look:t}=this.place;this.sky.blaze=e,this.hemi.color.set(t.skyLight).lerp(t8,e*.75),this.hemi.intensity=t.ambient*(1+e*1.1),this.scene.fog.color.set(t.fog).lerp(t8,e*.6)}recoil(e){this.kick=Math.min(9,this.kick+e)}render(e){this.time+=e,this.shake=Math.max(0,this.shake-e*1.9),this.kick*=Math.exp(-9*e),this.rumbling=Math.max(0,this.rumbling-e);let t=this.shake**2+Math.min(.4,this.rumbling*.16);this.director?this.director(this.camera,this.time):(this.camera.position.set(0,e8+Math.sin(this.time*1.4)*.012,0),this.camera.rotation.set(this.pitch+B.degToRad(this.kick)+Math.sin(this.time*47)*t*.035,this.yaw+Math.sin(this.time*41+2)*t*.035,Math.sin(this.time*37+1)*t*.03)),this.updateLens();let n=innerHeight*this.renderer.getPixelRatio()/(2*Math.tan(B.degToRad(this.camera.fov/2)));nb(n),this.sky.update(this.time,this.camera.position,n),this.place.update(this.time,e),this.effects.update(e,n,this.place.smoke),this.light(this.effects.mushroom.glow),this.composer.render(e)}measure(e){if(this.settled||e>.25||(this.measured+=e,this.slow=this.slow*.97+e*.03,this.measured<2.5))return;let{trial:t}=this;if(t&&this.slow>t.slow*.88){if(this.quality-t.quality>=2||this.quality===n8.length-1){this.quality=t.quality,this.settled=!0,this.applyQuality();return}}else this.trial=null;this.slow<=1/42||(this.quality===n8.length-1?this.settled=!0:(this.trial??={quality:this.quality,slow:this.slow},this.quality++,this.resetMeasure(),this.applyQuality()))}resetMeasure(){this.measured=0,this.slow=1/60}},i8={dinners:1,scale:1,armour:0,blast:0},a8={bronze:{...i8,name:`Plain Turkey`,intro:`Potters about. Dinner.`,hp:10,speed:1.5,cash:12,behaviour:`wander`},runner:{...i8,name:`Jogger`,intro:`Always training. Aim ahead.`,hp:10,speed:6.5,cash:18,behaviour:`dash`},flyer:{...i8,name:`Flying Ace`,intro:`Turkeys can fly. This one shows off.`,hp:10,speed:6,cash:22,behaviour:`fly`},charger:{...i8,name:`Viking`,intro:`Runs straight at you. Stop it first.`,hp:18,speed:4.6,cash:24,scale:1.12,behaviour:`charge`},snowballer:{...i8,name:`Snowballer`,intro:`Throws snowballs. You can shoot them down.`,hp:14,speed:2,cash:26,behaviour:`throw`},tinhead:{...i8,name:`Tin Head`,intro:`Wears a saucepan. Knock it off.`,hp:20,armour:24,speed:1.7,cash:34,scale:1.15,behaviour:`wander`},rocket:{...i8,name:`Rocket Bird`,intro:`Strapped to a firework. Explodes near its friends.`,hp:14,speed:7.5,cash:32,blast:6.5,behaviour:`dive`},ninja:{...i8,name:`Ninja`,intro:`Vanishes in a puff of smoke.`,hp:16,speed:3.6,cash:36,behaviour:`blink`},golden:{...i8,name:`Golden Turkey`,intro:`Rare, fast and worth a fortune.`,hp:14,speed:8.5,cash:120,dinners:3,scale:.9,behaviour:`dash`},chick:{...i8,name:`Little Turkey`,intro:`Small, angry and there are lots of them.`,hp:6,speed:4.2,cash:6,scale:.62,behaviour:`charge`},blaster:{...i8,name:`Bum Blaster`,intro:`Bends over and fires eggs out of his bum. That is your chance.`,hp:18,speed:2.2,cash:44,scale:1.18,behaviour:`moon`}},o8=e=>[`charge`,`throw`,`dive`,`blink`,`moon`].includes(a8[e].behaviour),s8=3.2,c8=3,l8=class{level;maxHearts;cashBonus;outcome=`playing`;elapsed=0;hearts;dinners=0;earned=0;streak=0;bestStreak=0;headshots=0;shots=0;hits=0;heartsLost=0;comboLeft=0;safe=0;constructor(e,t,n=1){this.level=e,this.maxHearts=t,this.cashBonus=n,this.hearts=t}get timeLeft(){return Math.max(0,this.level.time-this.elapsed)}get combo(){return Math.min(4,Math.floor(this.streak/c8))}get multiplier(){return 1+this.combo*.25}tick(e){this.outcome===`playing`&&(this.elapsed+=e,this.safe=Math.max(0,this.safe-e),this.comboLeft>0&&(this.comboLeft-=e,this.comboLeft<=0&&(this.streak=0)),this.timeLeft<=0&&(this.outcome=`time`))}shot(e){this.shots++,e&&this.hits++}kill(e,t){if(this.outcome!==`playing`)return{cash:0,multiplier:1,dinners:0};let n=a8[e];this.streak++,this.bestStreak=Math.max(this.bestStreak,this.streak),this.comboLeft=s8,t&&this.headshots++;let r=this.multiplier,i=Math.round(n.cash*this.level.cashScale*r*(t?1.5:1)*this.cashBonus);this.earned+=i;let a=this.level.boss?0:n.dinners;return this.dinners+=a,!this.level.boss&&this.dinners>=this.level.quota&&(this.outcome=`won`),{cash:i,multiplier:r,dinners:a}}bonusCash(e){if(this.outcome!==`playing`)return 0;let t=Math.round(e*this.level.cashScale*this.cashBonus);return this.earned+=t,t}hurt(){return this.outcome!==`playing`||this.safe>0?!1:(this.hearts--,this.heartsLost++,this.safe=2,this.streak=0,this.comboLeft=0,this.hearts<=0&&(this.outcome=`hearts`),!0)}heal(){return this.hearts>=this.maxHearts?!1:(this.hearts++,!0)}bossBeaten(){this.outcome===`playing`&&(this.dinners=this.level.quota,this.outcome=`won`)}result(){let e=this.outcome===`won`,t=this.level.boss?this.elapsed<=180:this.timeLeft>=this.level.par,n=e?1+ +!!t+ +(this.heartsLost===0):0;return{outcome:this.outcome,stars:n,earned:this.earned,bonus:e?Math.round(this.level.winBonus*(1+.25*(n-1))):0,dinners:this.dinners,accuracy:this.shots?this.hits/this.shots:null,headshots:this.headshots,bestStreak:this.bestStreak,timeLeft:this.timeLeft}}};function $(e,t={},...n){let r=document.createElement(e);t.class&&(r.className=t.class),t.html&&(r.innerHTML=t.html),t.label&&r.setAttribute(`aria-label`,t.label),t.style&&(r.style.cssText=t.style),t.disabled&&`disabled`in r&&(r.disabled=!0),t.tap&&r.addEventListener(`click`,t.tap);for(let e of n)e&&r.append(e);return r}function u8(e,t=``,n=``){let r=$(`img`,{class:n});return r.src=e,r.alt=t,r.draggable=!1,r}var d8=e=>`£${Math.round(e).toLocaleString(`en-GB`)}`,f8=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,p8={heart:f8(`<path d="M12 21S3 15.2 3 8.9A4.9 4.9 0 0 1 12 6.200A4.900 4.900 0 0 1 21 8.900C21 15.200 12 21 12 21Z" fill="currentColor"/><path d="M6.300 8.800a2 2 0 0 1 2-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".8"/>`),roast:f8(`<ellipse cx="12" cy="18.8" rx="10.5" ry="2.2" fill="#fff"/><path d="M4 15.500C4 10.500 7.500 7 12 7s8 3.500 8 8.500c0 2-3.500 3-8 3s-8-1-8-3Z" fill="#d9822b"/><path d="M6 12.500c1.200-2.600 3.300-3.900 5.500-4" stroke="#ffd08a" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M16 12.500 20.500 7" stroke="#d9822b" stroke-width="4" stroke-linecap="round"/><circle cx="20.3" cy="5.5" r="1.7" fill="#fff"/><circle cx="22" cy="7.2" r="1.7" fill="#fff"/>`),clock:f8(`<circle cx="12" cy="13" r="8.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 8.500V13l3 2M9.500 2.500h5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>`),pause:f8(`<rect x="6" y="4.5" width="4.2" height="15" rx="1.5" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.5" fill="currentColor"/>`),reload:f8(`<path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M18.500 2v5.500H13Z" fill="currentColor"/>`),scope:f8(`<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`),crosshair:f8(`<circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M24 4v11M24 33v11M4 24h11M33 24h11" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="24" r="2.6" fill="currentColor"/>`,48),star:f8(`<path d="M12 2.300l2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.8Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`),lock:f8(`<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" fill="currentColor"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/>`),back:f8(`<path d="M14.500 4.500 7 12l7.500 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`),cog:f8(`<path d="M12 1.800l1 3 2.300.9 2.800-1.400 1.700 1.700-1.400 2.800.9 2.300 3 1v2.400l-3 1-.9 2.300 1.400 2.800-1.700 1.700-2.800-1.400-2.300.9-1 3h-2.400l-1-3-2.300-.9-2.800 1.400L1.800 19l1.400-2.800-.9-2.300-1-1" fill="none"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="3.2"/><g stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.4"/></g>`),pie:f8(`<path d="M3.500 11.500h17L18 19.500a1.500 1.500 0 0 1-1.500 1H7.500a1.500 1.500 0 0 1-1.500-1Z" fill="#cfd6de"/><path d="M2.500 11.500c0-3.500 4.200-5.500 9.500-5.5s9.500 2 9.500 5.500c0 1.300-1.200 1.600-2 .800-.800 1.100-2.200 1.100-3 0-.800 1.100-2.200 1.100-3 0-.800 1.100-2.200 1.100-3 0-.800 1.100-2.200 1.100-3 0-.800 1.100-2.200 1.100-3 0-.800.800-2 .500-2-.800Z" fill="#e6a44e"/><path d="M12 4.500c-1.500-1.800-3.500-1.500-4.500-.5 1 1.300 3 1.500 4.500.5Zm0 0c1.500-1.800 3.500-1.500 4.500-.5-1 1.300-3 1.500-4.500.5Z" fill="#1f8f4a"/><circle cx="12" cy="5.3" r="1.5" fill="#e02a3a"/>`),glove:f8(`<path d="M7 14V7.500a4.500 4.500 0 0 1 9 0V10l1.200-1.500a2 2 0 0 1 3.200 2.300L16.500 16v.5H7Z" fill="#2a9a58"/><rect x="6" y="16.5" width="11.5" height="5" rx="1.8" fill="#fff"/><path d="M8.500 12.500h6M8.500 9.500h6" stroke="#fff" stroke-width="1.3" opacity=".7"/>`),holly:f8(`<path d="M12 13C8 15 4 14 2 10c2 .500 2.500-1 2-3 2 1 3.500 0 4-2 1.500 1.500 3.500 3.500 4 8Zm0 0c4 2 8 1 10-3-2 .500-2.500-1-2-3-2 1-3.500 0-4-2-1.500 1.500-3.500 3.500-4 8Z" fill="#1f8f4a"/><circle cx="9.8" cy="15.5" r="2.5" fill="#e02a3a"/><circle cx="14.2" cy="15.5" r="2.5" fill="#e02a3a"/><circle cx="12" cy="19" r="2.5" fill="#c41f30"/>`)},m8=2*Math.PI*46,h8=class{stage;element;dinners=$(`b`);dinnerBox;clock=$(`b`);clockBox;hearts=$(`div`,{class:`hearts`});cash=$(`div`,{class:`cash`});combo=$(`div`,{class:`combo`});cross=$(`div`,{class:`cross`,html:`<i></i><i></i><i></i><i></i><em></em>`});mark=$(`div`,{class:`mark`,html:`<i></i><i></i><i></i><i></i>`});bannerBox=$(`div`,{class:`banner`});alertBox=$(`div`,{class:`alert`});bossBar=$(`div`,{class:`bossbar`});bossFill=$(`i`);stopFill=$(`i`);stopBar;fireButton;ammo=$(`span`,{class:`ammo`});swapButton;scopeButton;grenadeButton;grenades=$(`span`,{class:`count`});bombButton;white=$(`div`,{class:`whiteout`});lens=$(`div`,{class:`lens`});pain=$(`div`,{class:`pain`});snow=$(`div`,{class:`splat`});newcomer=$(`div`,{class:`newcomer`});hint=$(`div`,{class:`hint`});arrows=[];popups=[];shown=new Map;met=new Set;timers=new Map;hintStep=99;hadGrenades=!1;hadBomb=!1;hintTurn=0;constructor(e,t,n,r){this.stage=t,this.dinnerBox=$(`div`,{class:`pill dinners`,html:p8.roast},this.dinners),this.clockBox=$(`div`,{class:`pill clock`,html:p8.clock},this.clock),this.fireButton=$(`button`,{class:`fire`,label:`Fire`,html:`<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="full" cx="50" cy="50" r="46" stroke-dasharray="${m8}" /></svg>${p8.crosshair}`},this.ammo),n.bindFire(this.fireButton);let i=(e,t,n,r)=>{let i=$(`button`,{class:`round ${e}`,label:t,html:n});return i.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),r()}),i};this.swapButton=i(`swap`,`Swap gun`,``,r.swap),this.scopeButton=i(`scope`,`Look through the scope`,p8.scope,r.scope),this.grenadeButton=i(`grenade`,`Throw a Crackernade`,``,r.grenade),this.grenadeButton.append(u8(`./guns/grenade.webp`),this.grenades),this.bombButton=i(`bomb`,`Drop the super weapon`,``,r.bomb),this.bombButton.append(u8(`./guns/bomb.webp`));let a=i(`reload`,`Reload`,p8.reload,r.reload),o=i(`pause`,`Pause`,p8.pause,r.pause);this.stopBar=$(`div`,{class:`stopbar`},this.stopFill),this.bossBar.append($(`span`,{},`GOBZILLA`),$(`div`,{class:`track`},this.bossFill));let s=$(`div`,{class:`arrows`});for(let e=0;e<6;e++){let e=$(`i`);this.arrows.push(e),s.append(e)}this.element=$(`div`,{class:`hud`,style:`display:none`},this.lens,this.snow,this.pain,this.white,s,this.cross,this.mark,$(`div`,{class:`top`},this.dinnerBox,this.clockBox,o),$(`div`,{class:`second`},this.hearts,this.cash),this.bossBar,this.alertBox,this.stopBar,this.bannerBox,this.combo,this.newcomer,this.hint,$(`div`,{class:`pad`},this.bombButton,this.grenadeButton,this.scopeButton,this.swapButton,a,this.fireButton)),e.append(this.element)}set(e,t,n){this.shown.get(e)!==t&&(this.shown.set(e,t),n(t))}pulse(e,t,n){e.classList.remove(t),e.offsetWidth,e.classList.add(t),n&&(clearTimeout(this.timers.get(e)),this.timers.set(e,window.setTimeout(()=>e.classList.remove(t),n*1e3)))}set leftFire(e){this.element.classList.toggle(`lefty`,e)}begin(e,t){this.shown.clear(),this.hadGrenades=!1,this.hadBomb=!1,this.met.clear(),this.element.style.display=``,this.element.classList.toggle(`boss`,t!==null),this.element.classList.toggle(`endless`,e.level.endless===!0),this.hearts.innerHTML=Array.from({length:e.maxHearts},()=>`<span>${p8.heart}</span>`).join(``),this.alert(``);for(let e of[this.snow,this.pain,this.mark,this.white])e.classList.remove(`on`);this.newcomer.classList.remove(`on`),this.bannerBox.classList.remove(`on`),this.hintStep=e.level.id===1?0:99,this.hintTurn=this.stage.yaw,this.hint.textContent=``}end(){this.element.style.display=`none`;for(let e of this.popups)e.element.remove();this.popups.length=0}frame(e,t){let{round:n,weapon:r,level:i}=e;this.set(`dinners`,n.dinners,e=>{this.dinners.textContent=i.endless?String(e):`${Math.min(e,i.quota)}/${i.quota}`});let a=i.endless||i.boss?Math.floor(n.elapsed):Math.ceil(n.timeLeft);this.set(`clock`,a,e=>{this.clock.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`;let t=!i.endless&&!i.boss&&e<=10;this.clockBox.classList.toggle(`late`,t),t&&this.pulse(this.clockBox,`beat`)}),this.set(`hearts`,n.hearts,e=>[...this.hearts.children].forEach((t,n)=>t.classList.toggle(`gone`,n>=e))),this.set(`cash`,n.earned,e=>{this.cash.textContent=d8(e)}),this.set(`combo`,n.outcome===`playing`?n.combo:0,e=>{this.combo.innerHTML=e?`<b>×${n.multiplier}</b><span>${[``,`Tasty`,`Sizzling`,`Roasting`,`STUFFED!`][e]}</span><i></i>`:``,this.combo.dataset.level=String(e),e&&this.pulse(this.combo,`pop`)}),n.combo&&n.outcome===`playing`&&(this.combo.lastElementChild.style.transform=`scaleX(${Math.max(0,n.comboLeft/s8).toFixed(2)})`);let o=r.reloadProgress;this.set(`ammo`,o===null?r.frenzy>0?`∞`:String(r.ammo):`reload`,e=>{this.ammo.textContent=e===`reload`?``:e,this.fireButton.classList.toggle(`busy`,e===`reload`),this.fireButton.classList.toggle(`frenzy`,e===`∞`)});let s=o??(r.frenzy>0?1:r.ammo/r.stats.magazine);if(this.set(`ring`,Math.round(s*60),e=>{this.fireButton.querySelector(`.full`).style.strokeDashoffset=String(m8*(1-e/60))}),this.set(`other`,r.other?.id??null,e=>{this.swapButton.style.display=e?``:`none`,this.swapButton.replaceChildren(e?u8(`./guns/${e}.webp`):``)}),this.set(`scope`,r.gun.zoom>1,e=>{this.scopeButton.style.display=e?``:`none`}),this.set(`scoped`,r.scoped,e=>{this.element.classList.toggle(`scoped`,e),this.scopeButton.classList.toggle(`on`,e)}),this.set(`grenades`,e.grenades,e=>{this.hadGrenades||=e>0,this.grenadeButton.style.display=this.hadGrenades?``:`none`,this.grenades.textContent=String(e)}),this.set(`mayThrow`,e.mayThrow,e=>this.grenadeButton.classList.toggle(`spent`,!e)),this.set(`bombs`,e.bombs,e=>{this.hadBomb||=e>0,this.bombButton.style.display=this.hadBomb?``:`none`,this.element.classList.toggle(`bomber`,this.hadBomb)}),this.set(`mayBomb`,e.mayBomb,e=>this.bombButton.classList.toggle(`spent`,!e)),this.set(`bombArmed`,e.bombArmed,e=>this.bombButton.classList.toggle(`armed`,e)),this.set(`spread`,r.stats.spread,e=>this.cross.style.setProperty(`--gap`,`${7+e*5}px`)),e.boss){let{brain:t}=e.boss;this.set(`bosshp`,Math.round(t.health*400),e=>{this.bossFill.style.transform=`scaleX(${e/400})`}),this.set(`phase`,t.phase,e=>{this.bossBar.dataset.phase=String(e)});let n=t.openSpot;this.set(`stop`,n!==null,e=>this.stopBar.classList.toggle(`on`,e)),n&&(this.stopFill.style.transform=`scaleX(${t.interruptProgress.toFixed(2)})`)}this.arrows.forEach((e,n)=>{let r=t[n];this.set(`arrow${n}`,r?`${r.angle>0?`right`:`left`}${r.urgent?` urgent`:``}`:``,t=>{e.className=t}),r&&(e.style.top=`${44+n*7%28}%`)}),this.teach(e)}teach(e){if(this.hintStep>2)return;let t=matchMedia(`(pointer: coarse)`).matches;this.hintStep===0&&Math.abs(this.stage.yaw-this.hintTurn)>.22&&(this.hintStep=1),this.hintStep<=1&&e.round.shots>0&&(this.hintStep=2),this.hintStep===2&&e.round.dinners>1&&(this.hintStep=3);let n=t?[`Drag anywhere to aim`,`Hold the red button to shoot`,`Or tap a turkey to shoot it`,``]:[`Click, then move the mouse to aim`,`Click or press space to shoot`,`Heads are worth more`,``];this.set(`hint`,this.hintStep,e=>{this.hint.textContent=n[e]})}float(e){for(let t=this.popups.length-1;t>=0;t--){let n=this.popups[t];if(n.age+=e,n.age>n.span){n.element.remove(),this.popups.splice(t,1);continue}let r=n.at.clone().project(this.stage.camera),i=1-(1-Math.min(1,n.age/n.span))**3;n.element.style.opacity=String(r.z>1?0:Math.min(1,(n.span-n.age)*4)),n.element.style.transform=`translate(${(r.x+1)/2*innerWidth}px, ${(1-r.y)/2*innerHeight-24-i*58}px) translate(-50%, -50%) scale(${Math.min(1,n.age*9+.3)})`}}popup(e,t,n,r=``){this.popups.length>16&&this.popups.shift().element.remove();let i=$(`div`,{class:`popup ${n}`},$(`b`,{},t),r&&$(`span`,{},r));this.element.append(i),this.popups.push({element:i,at:e.clone(),age:0,span:n===`damage`?.7:1.1})}banner(e,t,n){this.bannerBox.replaceChildren(...e?[$(`b`,{},e)]:[],$(`span`,{},t)),this.pulse(this.bannerBox,`on`,n)}alert(e){this.set(`alert`,e,e=>{this.alertBox.textContent=e,e&&this.bannerBox.classList.remove(`on`),this.alertBox.classList.toggle(`on`,e!==``)})}introduce(e){this.met.has(e)||(this.met.add(e),this.shown.get(`introduced`)||e===this.fresh&&(this.shown.set(`introduced`,!0),this.newcomer.replaceChildren(u8(`./birds/${e}.webp`),$(`div`,{},$(`b`,{},a8[e].name),$(`span`,{},a8[e].intro))),this.pulse(this.newcomer,`on`,4.2)))}fresh=null;hitMark(e){this.mark.classList.toggle(`strong`,e),this.pulse(this.mark,`on`)}bag(){this.pulse(this.dinnerBox,`beat`)}hurt(e){this.pain.style.setProperty(`--turn`,`${e}rad`),this.pulse(this.pain,`on`)}whiteout(){this.pulse(this.white,`on`,.6)}splat(e,t=!1){this.snow.classList.toggle(`big`,e),this.snow.classList.toggle(`egg`,t),this.pulse(this.snow,`on`,e?2.4:1.7)}},g8={pies:{name:`Mince Pies`,blurb:`+1 heart each`,prices:[300,1e3,2500]},gloves:{name:`Woolly Gloves`,blurb:`Reload 10% faster each`,prices:[250,900,2200]},sprig:{name:`Lucky Holly`,blurb:`+15% cash each`,prices:[400,1200,3e3]}};function _8(e,t){return e.cash<t?!1:(e.cash-=t,!0)}var v8=(e,t)=>g8[t].prices[e.gear[t]]??null;function y8(e,t){let n=v8(e,t);return n===null||!_8(e,n)?!1:(e.gear[t]++,!0)}function b8(e,t){return t<1||e.grenades+t>my.carry||!_8(e,t*my.price)?!1:(e.grenades+=t,!0)}var x8=e=>u8(`./places/${e.endless?`leftovers`:e.place}.webp`),S8=e=>e.endless?`Any day`:`${e.day} December`,C8=(e,t=3)=>$(`div`,{class:`stars`,label:`${e} of ${t} stars`,html:Array.from({length:t},(t,n)=>`<span class="${n<e?`on`:``}">${p8.star}</span>`).join(``)}),w8=class{root;act;constructor(e,t){this.root=e,this.act=t}clear(){this.act.showGun(null),this.root.replaceChildren(),this.root.className=``}show(e,...t){this.root.className=`screen ${e}`,this.root.replaceChildren(...t.filter(e=>!!e)),this.root.scrollTop=0}holdButtons(){let{root:e}=this;e.classList.add(`hold`);let t=performance.now(),n=t,r=()=>{n=performance.now()};e.addEventListener(`pointerdown`,r);let i=setInterval(()=>{let a=performance.now();e.classList.contains(`hold`)&&(a-t<900||a-n<400)||(clearInterval(i),e.removeEventListener(`pointerdown`,r),e.classList.remove(`hold`))},50)}button(e,t,n,r=!1){return $(`button`,{class:`button ${t}`,disabled:r,tap:()=>{this.act.sound.click(),n()}},e)}icon(e,t,n,r=``){return $(`button`,{class:`round ${r}`,label:t,html:e,tap:()=>{this.act.sound.click(),n()}})}purse(){return $(`div`,{class:`purse`},d8(this.act.save.cash))}title(){let{save:e}=this.act;this.act.showGun(null);let t=!Object.keys(e.stars).length;this.show(`title`,$(`div`,{class:`logo`},$(`span`,{},`Cold`),$(`span`,{},`Turkey`),$(`p`,{},`Ten days to Christmas. One empty freezer.`)),$(`div`,{class:`stack`},this.button(t?`Start hunting`:`Keep hunting`,`big`,()=>t?this.act.brief(cy[0]):this.act.calendar()),$(`div`,{class:`pair`},this.button(`Gun shop`,`green`,()=>this.act.shop(()=>this.act.title())),this.button(`Settings`,`plain`,()=>this.settings(()=>this.act.title())))))}calendar(){let{save:e}=this.act;this.act.showGun(null);let t=xy(e),n=cy.reduce((t,n)=>t+(e.stars[n.id]??0),0),r=uy.map(n=>{let r=by(e,n.id),i=e.stars[n.id]??0,a=$(`button`,{class:`door ${r?`open`:`shut`} ${n.boss?`boss`:``} ${n.id===t&&!i?`next`:``}`,label:`${S8(n)}, ${n.name}${r?``:`, locked`}`,tap:()=>{r?(this.act.sound.click(),this.act.brief(n)):(this.act.sound.refuse(),a.classList.remove(`shake`),a.offsetWidth,a.classList.add(`shake`))}},r&&x8(n),$(`b`,{},n.endless?`∞`:String(n.day)),r?$(`span`,{},n.name):$(`i`,{html:p8.lock}),i>0&&!n.endless&&C8(i),n.endless===!0&&e.bestEndless>0&&$(`em`,{},`Best ${e.bestEndless}`));return a});this.show(`calendar`,$(`header`,{},this.icon(p8.back,`Back`,()=>this.act.title()),$(`h1`,{},`December`),this.purse()),$(`div`,{class:`doors`},...r),$(`footer`,{},$(`div`,{class:`tally`,html:p8.star},`${n} of ${cy.length*3}`),this.button(`Gun shop`,`green`,()=>this.act.shop(()=>this.act.calendar()))));let i=this.root.querySelector(`.doors`),a=this.root.querySelector(`.door.next`)??this.root.querySelector(`.door:last-child`);i&&a&&(i.scrollTop=a.offsetTop-i.offsetTop-(i.clientHeight-a.offsetHeight)/2)}brief(e){let{save:t}=this.act;this.act.showGun(null);let n=e.introduces?a8[e.introduces]:null,r=e.boss?[[`Target`,`One. Very big.`],[`Time`,`Until it is over`]]:e.endless?[[`Target`,`As many as you can`],[`Best so far`,String(t.bestEndless)]]:[[`Dinners`,String(e.quota)],[`Time`,`${e.time} seconds`]],i=e.endless?null:e.boss?[`Beat Gobzilla`,`In under 3 minutes`,`Without losing a heart`]:[`Bag every dinner`,`With ${e.par} seconds left`,`Without losing a heart`];this.show(`brief`,$(`div`,{class:`card`},$(`div`,{class:`columns`},$(`div`,{class:`photo`},x8(e),$(`b`,{},S8(e))),$(`h1`,{},e.name),$(`p`,{},e.story),$(`dl`,{},...r.map(([e,t])=>$(`div`,{},$(`dt`,{},e),$(`dd`,{},t)))),n&&$(`div`,{class:`fresh`},u8(`./birds/${e.introduces}.webp`),$(`div`,{},$(`small`,{},`New`),$(`b`,{},n.name),$(`span`,{},n.intro))),i&&$(`ul`,{class:`goals`},...i.map(e=>$(`li`,{html:p8.star},e))),$(`div`,{class:`carry ${t.bombs&&t.grenades?`laden`:``}`},$(`small`,{},`Carrying`),...t.loadout.map(e=>$(`div`,{},u8(`./guns/${e}.webp`),$(`span`,{},rv[e].name))),t.grenades>0&&$(`div`,{},u8(`./guns/grenade.webp`),$(`span`,{},`Cracker­nades ×${t.grenades}`)),t.bombs>0&&$(`div`,{},u8(`./guns/bomb.webp`),$(`span`,{},py.name))))),$(`div`,{class:`row`},this.icon(p8.back,`Back to the calendar`,()=>this.act.calendar()),this.button(`Guns`,`green`,()=>this.act.shop(()=>this.act.brief(e))),this.button(`Go!`,`big`,()=>this.act.play(e))))}ware=`popper`;tab=`guns`;lastTrade=0;shop(e,t=!0){let{save:n,sound:r}=this.act;t&&(this.ware=[...tv].reverse().find(e=>n.guns[e]===void 0&&rv[e].price<=n.cash)??n.loadout[0]);let i=()=>this.shop(e,!1),a=e=>{if(performance.now()-this.lastTrade<450)return;let t=e();t&&(this.lastTrade=performance.now()),t?r.buy():r.refuse(),this.act.store(),i()},o=$(`header`,{},this.icon(p8.back,`Back`,e),$(`div`,{class:`tabs`},...[`guns`,`gear`].map(e=>$(`button`,{class:this.tab===e?`on`:``,tap:()=>{r.click(),this.tab=e,i()}},e===`guns`?`Guns`:`Gear`))),this.purse());if(this.tab===`gear`){this.act.showGun(null);let e={pies:p8.pie,gloves:p8.glove,sprig:p8.holly};this.show(`shop gear`,o,$(`div`,{class:`shelf`},...hy.map(t=>{let r=v8(n,t);return $(`div`,{class:`item`},$(`i`,{html:e[t]}),$(`div`,{},$(`b`,{},g8[t].name),$(`span`,{},g8[t].blurb),T8(n.gear[t],3)),r===null?$(`em`,{},`All bought`):$(`button`,{class:`button ${n.cash>=r?``:`dear`}`,tap:()=>a(()=>y8(n,t))},d8(r)))})));return}let s=this.ware;this.act.showGun(s);let c=e=>()=>{r.click(),this.ware=e,i()};this.show(`shop`,o,$(`div`,{class:`window`}),$(`div`,{class:`counter`},...s===`grenade`?this.grenadeDeal(a):s===`bomb`?this.bombDeal(a):this.gunDeal(s,a),$(`div`,{class:`rack`},$(`button`,{class:`slot pinned ${s===`grenade`?`on`:``} ${n.grenades?`held`:``}`,label:my.name,tap:c(`grenade`)},u8(`./guns/grenade.webp`),$(`span`,{},n.grenades?`Got ${n.grenades}`:d8(my.price))),...tv.map(e=>{let t=n.guns[e]!==void 0;return $(`button`,{class:`slot ${e===s?`on`:``} ${t?`have`:``} ${n.loadout.includes(e)?`held`:``}`,label:rv[e].name,tap:c(e)},u8(`./guns/${e}.webp`),$(`span`,{},t?n.loadout.includes(e)?`Carrying`:`Owned`:d8(rv[e].price)))}),$(`button`,{class:`slot ${s===`bomb`?`on`:``} ${n.bombs?`have held`:``}`,label:py.name,tap:c(`bomb`)},u8(`./guns/bomb.webp`),$(`span`,{},n.bombs?`Carrying`:d8(py.price))))));let l=this.root.querySelector(`.rack`),u=this.root.querySelector(`.slot.on:not(.pinned)`),d=this.root.querySelector(`.slot.pinned`);l&&u&&d&&(l.scrollLeft=u.offsetLeft-l.offsetLeft-(l.clientWidth+d.offsetWidth-u.offsetWidth)/2)}grenadeDeal(e){let{save:t}=this.act,{price:n,carry:r,damage:i,splash:a}=my,o=(e=>Math.min(my.carry-e.grenades,Math.floor(e.cash/my.price)))(t),s=(r,i,a=``)=>$(`button`,{class:`button ${t.cash>=n*r?``:`dear`} ${a}`,tap:()=>e(()=>b8(t,r))},i),c=t.grenades>=r;return[$(`div`,{class:`name many`},$(`h1`,{},my.name),T8(t.grenades,r,`Crackernades`)),$(`p`,{},my.blurb),$(`dl`,{class:`facts`},...[[`Damage`,String(i)],[`Blast`,`${a} m`],[`Carry up to`,String(r)]].map(([e,t])=>$(`div`,{},$(`dt`,{},e),$(`dd`,{},t)))),$(`small`,{class:`special`},`Carried as well as your two guns`),$(`div`,{class:`deals`},c?$(`em`,{class:`full`},`You cannot carry any more`):o>1?$(`div`,{class:`pair`},s(1,`1 for ${d8(n)}`),s(o,`${o} for ${d8(n*o)}`,`green`)):s(1,t.cash>=n?`Buy ${d8(n)}`:`${d8(n-t.cash)} short`,`big`))]}bombDeal(e){let{save:t}=this.act,{price:n,boss:r}=py;return[$(`div`,{class:`name`},$(`h1`,{},py.name)),$(`p`,{},py.blurb),$(`dl`,{class:`facts`},...[[`Turkeys`,`All`],[`Gobzilla`,`−${r.toLocaleString(`en-GB`)}`],[`Uses`,`One`]].map(([e,t])=>$(`div`,{},$(`dt`,{},e),$(`dd`,{},t)))),$(`small`,{class:`special`},`Super weapon. Carried as an extra`),$(`div`,{class:`deals`},t.bombs>=py.carry?$(`em`,{class:`full`},`You can only carry one`):$(`button`,{class:`button big ${t.cash>=n?``:`dear`}`,tap:()=>e(()=>{var e=t;return e.bombs>=py.carry||!_8(e,py.price)?!1:(e.bombs++,!0)})},t.cash>=n?`Buy ${d8(n)}`:`${d8(n-t.cash)} short`))]}gunDeal(e,t){let{save:n}=this.act,r=rv[e],i=n.guns[e],a=n.loadout.includes(e),o=iv(e,i??0),s=i!==void 0&&i<3?iv(e,i+1):o,c=(e,t,n)=>$(`div`,{class:`bar`},$(`span`,{},e),$(`div`,{},$(`u`,{style:`width:${Math.min(100,n*100)}%`}),$(`i`,{style:`width:${Math.min(100,t*100)}%`}))),l=e=>Math.sqrt(function(e){let t=e.magazine/e.rate+e.reload;return e.damage*e.pellets*e.magazine/t}(e)*(r.chain?2:r.splash?1.8:r.pierce>1?1.5:1)/640),u=r.splash?`Explodes`:r.chain?`Jumps to ${r.chain} more birds`:r.pierce>1?`Scope, and goes through ${r.pierce} birds`:r.pellets>1?`${r.pellets} pellets a shot`:r.auto?`Hold to keep firing`:`Accurate`,d=i===void 0?r.price:av(e,i);return[$(`div`,{class:`name`},$(`h1`,{},r.name),i!==void 0&&T8(i,3)),$(`p`,{},r.blurb),$(`div`,{class:`bars`},c(`Power`,l(o),l(s)),c(`Speed`,Math.sqrt(o.rate/18),Math.sqrt(s.rate/18)),c(`Reload`,1.15-o.reload/3,1.15-s.reload/3),c(`Ammo`,Math.sqrt(o.magazine/192),Math.sqrt(s.magazine/192))),$(`small`,{class:`special`},u),$(`div`,{class:`deals`},i===void 0?$(`button`,{class:`button big ${n.cash>=r.price?``:`dear`}`,tap:()=>t(()=>function(e,t){return e.guns[t]!==void 0||!_8(e,rv[t].price)?!1:(e.guns[t]=0,e.loadout=[t,[...e.loadout].sort((e,t)=>rv[t].price-rv[e].price)[0]],!0)}(n,e))},n.cash>=r.price?`Buy ${d8(r.price)}`:`${d8(r.price-n.cash)} short`):[a&&n.loadout.length===1?$(`em`,{},`Your only gun in hand`):$(`button`,{class:`button ${a?`plain`:`green`}`,tap:()=>t(()=>function(e,t){return e.guns[t]===void 0?!1:e.loadout.includes(t)?e.loadout.length!==1&&(e.loadout=e.loadout.filter(e=>e!==t),!0):(e.loadout=[t,e.loadout[0]],!0)}(n,e))},a?`Carrying`:`Carry this`),d===null?$(`em`,{},`Fully upgraded`):$(`button`,{class:`button ${n.cash>=d?``:`dear`}`,tap:()=>t(()=>function(e,t){let n=e.guns[t];if(n===void 0)return!1;let r=av(t,n);return r===null||!_8(e,r)?!1:(e.guns[t]=n+1,!0)}(n,e))},`Upgrade ${d8(d)}`)].reduce((e,t)=>(e.append(t),e),$(`div`,{class:`pair`})))]}results(e,t,n){let{save:r,sound:i}=this.act,a=t.outcome===`won`,o=fy(e),s=t.earned+t.bonus,c=$(`b`,{},d8(n)),l=C8(t.stars),u=e.endless?`${t.dinners} dinners`:a?`Dinner is served!`:t.outcome===`time`?`Out of time`:`Gobbled!`,d=e.endless?t.dinners>=r.bestEndless&&t.dinners>0?`A new record!`:`Your best is ${r.bestEndless}`:a?`You have fed ${e.feeds}.`:s>0?`You keep the money. A better gun might help.`:`Not a single bird. Have another go.`,f=[[`Turkeys`,d8(t.earned)],...t.bonus?[[`Level bonus`,d8(t.bonus)]]:[],[`Headshots`,String(t.headshots)],[`Best run`,String(t.bestStreak)],...t.accuracy===null?[]:[[`Accuracy`,`${Math.round(t.accuracy*100)}%`]]],p=function(e){let t=Math.max(...tv.filter(t=>e.guns[t]!==void 0).map(e=>rv[e].price));return tv.filter(n=>rv[n].price>t&&rv[n].price<=e.cash).sort((e,t)=>rv[t].price-rv[e].price)[0]??null}(r);this.show(`results ${a?`won`:`lost`}`,$(`div`,{class:`card`},$(`h1`,{},u),!e.endless&&l,$(`p`,{},d),$(`dl`,{},...f.map(([e,t])=>$(`div`,{},$(`dt`,{},e),$(`dd`,{},t)))),$(`div`,{class:`total`},$(`span`,{},`+${d8(s)}`),c),p&&$(`div`,{class:`tip`},u8(`./guns/${p}.webp`),$(`span`,{},`You can afford the ${rv[p].name.replace(/^The /,``)}`))),$(`div`,{class:`stack`},a&&o?this.button(o.boss?`Face the boss`:`Next day`,`big`,()=>this.act.brief(o)):this.button(e.endless?`Again`:a?`Calendar`:`Try again`,`big`,()=>a?this.act.calendar():this.act.play(e)),$(`div`,{class:`pair`},this.button(`Gun shop`,`green`,()=>this.act.shop(()=>this.act.calendar())),this.button(a&&o?`Play again`:`Calendar`,`plain`,()=>a&&o?this.act.play(e):this.act.calendar())))),this.holdButtons(),[...l.children].forEach((e,n)=>{n>=t.stars||(e.classList.remove(`on`),setTimeout(()=>{e.isConnected&&(e.classList.add(`on`,`land`),i.star(n))},450+n*380))});let m=performance.now(),h=()=>{if(!c.isConnected)return;let e=Math.min(1,(performance.now()-m-500)/1100);e>0&&(c.textContent=d8(n+s*(1-(1-e)**3))),e<1&&requestAnimationFrame(h)};h()}ending(e,t){let{save:n}=this.act,r=fy(e),i=r?cy.slice(cy.indexOf(r)).filter(e=>!n.stars[e.id]).length:0,a=i?`It is not over. ${i} more ${i===1?`hunt`:`hunts`} to New Year’s Eve, and one that never ends`:`You have already seen in the New Year, but Boxing Day is always open`;this.show(`ending`,$(`div`,{class:`card`},$(`small`,{},S8(e)),$(`h1`,{},e.finale?`Happy New Year!`:`Merry Christmas!`),C8(t.stars),$(`p`,{},e.finale?`The town is fed, the turkeys are finished and the freezer will not shut. Your resolution is to eat more vegetables.`:`Gobzilla feeds the whole village, with enough left for sandwiches until March. Mum says you still have to do the washing up.`),$(`dl`,{},...[[e.boss?`Fight`:`Hunt`,`${Math.floor(e.time-t.timeLeft)} seconds`],[`Dinners bagged`,String(n.totalDinners)],[`Earned`,d8(t.earned+t.bonus)]].map(([e,t])=>$(`div`,{},$(`dt`,{},e),$(`dd`,{},t)))),r?$(`div`,{class:`tip`},x8(r),$(`span`,{},a)):$(`div`,{class:`tip`},u8(`./places/leftovers.webp`),$(`span`,{},`Still hungry? Endless Leftovers never runs out`))),$(`div`,{class:`stack`},r&&this.button(`Boxing Day`,`big`,()=>this.act.brief(r)),this.button(`Calendar`,r?`plain`:`big`,()=>this.act.calendar()))),this.holdButtons()}pause(e){this.show(`pause`,$(`div`,{class:`card`},$(`h1`,{},`Paused`),$(`p`,{},`${e.name}. You keep the money you have earned if you stop.`),$(`div`,{class:`stack`},this.button(`Carry on`,`big`,()=>this.act.resume()),this.button(`Start again`,`green`,()=>this.act.play(e)),$(`div`,{class:`pair`},this.button(`Settings`,`plain`,()=>this.settings(()=>this.pause(e))),this.button(`Give up`,`plain`,()=>this.act.calendar())))))}settings(e){let{settings:t}=this.act.save,n=()=>{this.act.applySettings(),this.act.store(),this.act.sound.click()},r=(e,r,i=``)=>{let a=$(`button`,{class:`switch ${t[r]?`on`:``}`,tap:()=>{t[r]=!t[r],a.classList.toggle(`on`,t[r]),a.setAttribute(`aria-checked`,String(t[r])),n()}},$(`i`));return a.setAttribute(`role`,`switch`),a.setAttribute(`aria-label`,e),a.setAttribute(`aria-checked`,String(t[r])),$(`div`,{class:`setting`},$(`span`,{},e,i&&$(`small`,{},i)),a)},i=$(`input`);Object.assign(i,{type:`range`,min:`0.5`,max:`2`,step:`0.1`,value:String(t.aim)}),i.setAttribute(`aria-label`,`Aim speed`),i.addEventListener(`change`,()=>{t.aim=Number(i.value),n()}),this.show(`settings`,$(`div`,{class:`card`},$(`h1`,{},`Settings`),r(`Fire with left thumb`,`leftFire`),r(`Music`,`music`),r(`Sound`,`sound`),`vibrate`in navigator&&r(`Vibration`,`vibration`,`No buzz? Check silent mode, battery saver and phone settings`),$(`div`,{class:`setting`},$(`span`,{},`Aim speed`),i),this.button(`Done`,`big`,e)))}},T8=(e,t,n=`upgrades`)=>$(`div`,{class:`pips`,label:`${e} of ${t} ${n}`,html:Array.from({length:t},(t,n)=>`<i class="${n<e?`on`:``}"></i>`).join(``)}),E8=.68,ex=Math.PI*2,tx=3,nx=new H,rx=class{kind;world;spec;model;at=new H;velocity=new H;hp;armour;dead=!1;escaped=!1;mood=`arrive`;hidden=!1;yaw=0;pose=d3();goal=new H;clock=0;wait=0;crossings=0;direction=1;height=0;flash=0;squash=0;phase;seat=null;cleared=!1;eggs=0;constructor(e,t,n,r){this.kind=e,this.world=t,this.spec=a8[e],this.model=new p3(e),this.model.root.scale.setScalar(this.spec.scale),this.hp=this.spec.hp*n,this.armour=this.spec.armour*n,this.phase=t.rng()*ex,r?(this.at.copy(r),this.mood=r.y>3?`drop`:`arrive`,this.mood===`arrive`&&this.begin()):this.arrive(),this.place()}get standsOff(){return this.spec.behaviour===`throw`||this.spec.behaviour===`moon`}get mooning(){return this.mood===`moon`}get rng(){return this.world.rng}get floor(){return this.world.place.height(this.at.x,this.at.z)}spotAt(e,t,n=E8){let r=T0(this.rng,e,t),i=T0(this.rng,-n,n);return nx.set(Math.sin(i)*r,0,-Math.cos(i)*r)}arrive(){let{train:e}=this.world.place;if(e?.running&&[`wander`,`throw`].includes(this.spec.behaviour)&&this.rng()<.65){let t=e.seats.filter(e=>!e.userData.rider&&e.getWorldPosition(nx).x<-12);if(t.length){this.seat=E0(this.rng,t),this.seat.userData.rider=this,this.seat.getWorldPosition(this.at),this.mood=`ride`,this.wait=T0(this.rng,2,4);return}}this.at.copy(this.spotAt(29,33)),this.begin()}begin(){switch(this.clock=0,this.wait=0,this.spec.behaviour){case`wander`:case`throw`:case`moon`:this.mood=`arrive`,this.goal.copy(this.spotAt(10,21));break;case`charge`:this.mood=`charge`;break;case`dash`:this.mood=`dash`,this.startCrossing();break;case`fly`:case`dive`:this.mood=`fly`,this.startCrossing();break;case`blink`:this.mood=`gone`,this.hidden=!0,this.wait=.3}}startCrossing(e=!1){this.direction=this.crossings===0?this.rng()<.5?-1:1:-this.direction,this.crossings++;let t=e?B.clamp(-this.at.z,9,22):T0(this.rng,9,22),n=Math.min(24,t*.95+4);e||this.at.set(-this.direction*n,0,-t),this.goal.set(this.direction*n,0,-B.clamp(t+T0(this.rng,-6,6),8,24)),this.height=this.spec.behaviour===`dash`?0:T0(this.rng,2.8,6.8),e||(this.at.y=this.floor+this.height)}startle(){this.mood!==`potter`&&this.mood!==`arrive`||this.standsOff||(this.mood=`panic`,this.wait=T0(this.rng,1,1.9),this.goal.copy(this.spotAt(11,25)))}hurt(){this.flash=1,this.squash=1,this.startle()}update(e){this.clock+=e,this.wait-=e,this.flash=Math.max(0,this.flash-e*7),this.squash=Math.max(0,this.squash-e*6);let t=this.pose,n=this.spec.speed*this.world.speedScale,r=0,i=0,a=0,o=1,s=0,c=0;switch(this.mood){case`arrive`:this.walk(this.goal,Math.max(4.4,n*2),e)&&this.settle();break;case`potter`:this.wait>0?(this.stop(e),this.standsOff?this.face(0,0,e):(a=Math.sin(this.clock*2.2+this.phase)>.1?.55+.45*Math.sin(this.clock*13):0,s=Math.sin(this.clock*1.7+this.phase)*.6)):this.standsOff&&this.clock>1&&this.world.mayAttack()?(this.mood=this.spec.behaviour===`moon`?`moon`:`aim`,this.wait=this.mooning?1.5:.95,this.eggs=tx,this.clock=0):this.walk(this.goal,n,e)&&this.settle();break;case`aim`:this.stop(e),this.face(0,0,e),i=.9,r=.5+.5*Math.sin(this.clock*22),this.wait<=0&&(this.world.throwAt(this.headAt(new H),`snowball`),this.settle());break;case`moon`:if(this.stop(e),this.turnTo(Math.atan2(this.at.x,this.at.z)+(this.eggs===tx?Math.sin(this.clock*11)*.5:0),e),c=1,i=.35,r=this.eggs?.5+.5*Math.sin(this.clock*22):0,this.wait>0)break;if(this.eggs===0){this.settle();break}this.eggs--,this.world.throwAt(this.rearAt(new H),`shell`),this.squash=1,this.distance<22&&this.velocity.set(this.at.x,0,this.at.z).setLength(3.5),this.wait=this.eggs?.3:.55;break;case`panic`:i=.55,o=.3,this.walk(this.goal,Math.max(5,n*3.2),e)&&this.goal.copy(this.spotAt(11,25)),this.wait<=0&&this.settle();break;case`dash`:o=.25,this.walk(this.goal,n,e,2.4)&&(this.kind===`golden`&&this.crossings>=3?this.escaped=!0:this.startCrossing());break;case`charge`:{let t=Math.hypot(this.at.x,this.at.z),a=this.kind===`chick`?9:12;if(!this.cleared&&t<a+1&&(this.cleared=this.world.mayAttack()),!this.cleared&&t<a+1){let t=Math.sin(this.clock*.55+this.phase)*E8;this.goal.set(Math.sin(t)*a,0,-Math.cos(t)*a),this.walk(this.goal,n*.75,e);break}let s=Math.sin(this.clock*2.6+this.phase)*Math.min(4.5,t*.28);this.goal.set(-this.at.z/Math.max(1,t)*s*-1,0,0),this.goal.x+=this.at.x*.25,i=t<9?.7:0,o=.6,r=t<7?.45+.45*Math.sin(this.clock*18):0,this.walk(this.goal,n,e),t<2.5&&(this.world.bite(this),this.cleared=!1,this.mood=`retreat`,this.goal.copy(this.spotAt(14,20)));break}case`retreat`:i=.5,this.walk(this.goal,n*1.3,e)&&(this.mood=`charge`);break;case`fly`:{i=1,o=.7;let t=this.height+Math.sin(this.clock*1.7+this.phase)*1.3,r=this.walk(this.goal,n,e,1.5);this.at.y+=(Math.max(this.floor+1.2,this.floor+t)-this.at.y)*(1-Math.exp(-4*e)),this.spec.behaviour===`dive`&&this.clock>4.2&&Math.abs(this.at.x)<11&&this.world.mayAttack()?(this.mood=`dive`,this.clock=0,this.world.gobble(this)):r&&this.startCrossing();break}case`dive`:{i=.35,o=.2,r=.5+.5*Math.sin(this.clock*26),nx.set(0,1.4,0).sub(this.at);let t=nx.length(),a=this.clock<.7?.5:n*1.15;this.velocity.lerp(nx.normalize().multiplyScalar(a),1-Math.exp(-4*e)),this.at.addScaledVector(this.velocity,e),this.yaw=Math.atan2(this.velocity.x,this.velocity.z),t<2.4&&this.world.crash(this);break}case`gone`:if(this.wait<=0){let e=this.world.place.hides.filter(e=>e.length()>9&&e.length()<27&&Math.abs(Math.atan2(e.x,-e.y))<E8);if(e.length&&this.rng()<.6){let t=E0(this.rng,e),n=this.rng()<.5?-1:1;this.at.set(t.x+n*1.15,0,t.y+.4)}else this.at.copy(this.spotAt(9,22));this.at.y=this.floor,this.hidden=!1,this.mood=`hide`,this.wait=T0(this.rng,2.1,2.9)/Math.sqrt(this.world.speedScale),this.clock=0,this.yaw=Math.atan2(-this.at.x,-this.at.z),this.world.smoke(this.bodyAt(new H))}break;case`hide`:this.stop(e),this.face(0,0,e),!this.cleared&&this.wait<1&&this.wait>.8&&(this.cleared=this.world.mayAttack()),i=this.cleared?.8:0,r=this.cleared?.5+.5*Math.sin(this.clock*24):0,this.wait<=0&&(this.cleared&&this.world.throwAt(this.headAt(new H),`star`),this.cleared=!1,this.world.smoke(this.bodyAt(new H)),this.mood=`gone`,this.hidden=!0,this.wait=T0(this.rng,.5,1));break;case`ride`:this.seat.getWorldPosition(this.at),this.yaw=0,s=Math.sin(this.clock*2)*.5,i=.25+.25*Math.sin(this.clock*9),this.spec.behaviour===`throw`&&this.wait<.8&&(r=.5+.5*Math.sin(this.clock*22)),this.wait<=0&&(this.spec.behaviour===`throw`&&Math.abs(this.at.x)<20&&this.world.mayAttack()&&this.world.throwAt(this.headAt(new H),`snowball`),this.wait=3),this.at.x>13&&(this.leaveSeat(),this.mood=`drop`,this.velocity.set(2,4,5));break;case`drop`:i=1,this.velocity.y=Math.max(-5.5,this.velocity.y-12*e),this.velocity.x*=Math.exp(-e),this.velocity.z*=Math.exp(-e),this.at.addScaledVector(this.velocity,e),this.yaw=Math.atan2(-this.at.x,-this.at.z),this.at.y<=this.floor&&this.velocity.y<0&&(this.at.y=this.floor,this.velocity.set(0,0,0),this.squash=1,this.spec.behaviour===`charge`?this.mood=`charge`:this.spec.behaviour===`wander`||this.standsOff?this.settle():this.spec.behaviour===`blink`?this.begin():(this.mood=this.spec.behaviour===`dash`?`dash`:`fly`,this.clock=0,this.startCrossing(!0)))}let l=1-Math.exp(-11*e);t.wings+=(i-t.wings)*l,t.peck+=(a-t.peck)*l,t.fan+=(o-t.fan)*l,t.look+=(s-t.look)*l,t.moon+=(c-t.moon)*l;let u=this.mood===`fly`||this.mood===`drop`||this.mood===`dive`;t.flap=u?Math.sin(this.clock*15+this.phase):Math.sin(this.clock*24)*.6;let d=Math.hypot(this.velocity.x,this.velocity.z);t.effort+=((u?0:Math.min(1,d/5))-t.effort)*l,t.stride+=e*Math.min(24,4+d*3.1)*+(d>.2),this.flash>0?this.model.glow(`#ffffff`,this.flash*1.6):r>0?this.model.glow(`#ff3a1a`,r*.7):this.model.glow(`#000000`,0),this.place()}settle(){this.mood=`potter`,this.clock=0,this.wait=this.standsOff?T0(this.rng,.7,1.7)/this.world.speedScale:T0(this.rng,.8,2.6),this.goal.copy(this.spotAt(9,22))}walk(e,t,n,r=.8){let i=e.x-this.at.x,a=e.z-this.at.z,o=Math.hypot(i,a),s=this.world.place.slippery&&this.at.y<1?1.7:8,c=1-Math.exp(-s*n),l=o>.01?t/o:0;return this.velocity.x+=(i*l-this.velocity.x)*c,this.velocity.z+=(a*l-this.velocity.z)*c,this.velocity.y=0,this.at.x+=this.velocity.x*n,this.at.z+=this.velocity.z*n,this.mood!==`fly`&&(this.dodge(),this.at.y=this.floor),this.turnTo(Math.atan2(this.velocity.x,this.velocity.z),n),o<r}stop(e){let t=Math.exp(-(this.world.place.slippery?1.5:9)*e);this.velocity.multiplyScalar(t),this.at.x+=this.velocity.x*e,this.at.z+=this.velocity.z*e,this.at.y=this.floor}dodge(){for(let e of this.world.place.posts){if(e.bottom>this.at.y+.6)continue;let t=this.at.x-e.x,n=this.at.z-e.z,r=e.radius+.5*this.spec.scale,i=Math.hypot(t,n);i<r&&i>.001&&(this.at.x=e.x+t/i*r-n/i*.03,this.at.z=e.z+n/i*r+t/i*.03)}}face(e,t,n){this.turnTo(Math.atan2(e-this.at.x,t-this.at.z),n)}turnTo(e,t){let n=(e-this.yaw+Math.PI*3)%ex-Math.PI;this.yaw+=n*(1-Math.exp(-8*t))}place(){let{root:e}=this.model;e.visible=!this.hidden,e.position.copy(this.at),e.rotation.set(this.mood===`dive`?.6:0,this.yaw,this.mood===`fly`?Math.sin(this.clock*1.7+this.phase)*.15:0);let t=this.squash*.18;e.scale.set(this.spec.scale*(1+t),this.spec.scale*(1-t),this.spec.scale*(1+t)),this.model.pose(this.pose)}headAt(e){return this.model.root.updateWorldMatrix(!0,!0),this.model.head.localToWorld(this.kind===`chick`?e.set(0,.24,.12):e.set(0,.52,.17))}bodyAt(e){return e.set(this.at.x,this.at.y+.92*this.spec.scale,this.at.z)}tailAt(e){return e.set(this.at.x-Math.sin(this.yaw)*.45*this.spec.scale,this.at.y+1.3*this.spec.scale,this.at.z-Math.cos(this.yaw)*.45*this.spec.scale)}rearAt(e){return this.model.root.updateWorldMatrix(!0,!0),this.model.torso.localToWorld(e.set(0,-.04,-.72))}get distance(){return Math.hypot(this.at.x,this.at.z)}leaveSeat(){this.seat&&(this.seat.userData.rider=null),this.seat=null}dispose(){this.leaveSeat(),this.model.root.removeFromParent(),this.model.dispose()}},ix={shot:{rank:0,pattern:[50]},throw:{rank:1,pattern:[55]},bang:{rank:2,pattern:[130]},hurt:{rank:3,pattern:[120,50,200]},bomb:{rank:4,pattern:[500,60,350]},finale:{rank:4,pattern:[250,80,400]},test:{rank:5,pattern:[120,80,200]}},ax=40,ox=class{enabled=!0;rank=0;until=0;feel(e,t=1){if(!this.enabled||typeof navigator>`u`||typeof navigator.vibrate!=`function`)return;let{rank:n,pattern:r}=ix[e],i=performance.now();if(i<this.until&&n<this.rank||e===`shot`&&i<this.until+ax)return;let a=r.map(e=>Math.max(35,Math.round(e*t)));navigator.vibrate(a)&&(this.rank=n,this.until=i+a.reduce((e,t)=>e+t,0))}stop(){this.until<=performance.now()||(this.until=0,navigator.vibrate(0))}};function sx(e,t,n,r){let i=n.x-e.x,a=n.y-e.y,o=n.z-e.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-s*s,l=r*r-c;if(l<0)return null;let u=s-Math.sqrt(l);return u>=0?u:s+Math.sqrt(l)>=0?0:null}function cx(e,t,n){let r=e.x-n.x,i=e.z-n.z,a=t.x*t.x+t.z*t.z;if(a<1e-9)return null;let o=r*t.x+i*t.z,s=r*r+i*i-n.radius*n.radius,c=o*o-a*s;if(c<0)return null;let l=(-o-Math.sqrt(c))/a;if(l<0)return null;let u=e.y+t.y*l;return u>=n.bottom&&u<=n.top?l:null}var lx=e=>Math.min(.32,.05+e*.009),ux=17e3,dx={entering:{length:5,at:99},idle:{length:1.6,at:99},eggs:{length:2.6,at:1.1},boulder:{length:2.4,at:1.3},stomp:{length:4.4,at:3.4},laser:{length:4.4,at:3.2},rain:{length:2.8,at:1},stunned:{length:4,at:99},changing:{length:3.2,at:99},dead:{length:99,at:99}},fx={stomp:`belly`,laser:`head`},px=.017,mx=class{rng;hp=ux;phase=1;move=`entering`;clock=0;interruptLeft=0;landed=!1;lastAttack=`idle`;pieWait=24;queue=[];constructor(e){this.rng=e}get health(){return this.hp/ux}get interruptProgress(){return fx[this.move]&&!this.landed?1-this.interruptLeft/(ux*px):0}get vulnerable(){return![`entering`,`changing`,`dead`].includes(this.move)}get openSpot(){return this.landed?null:fx[this.move]??null}tick(e,t){if(this.move===`dead`)return this.drain();let n=[`stunned`,`changing`,`entering`].includes(this.move)?1:.66+this.phase*.16;this.clock+=e*n,this.pieWait-=e,this.pieWait<=0&&this.vulnerable&&(this.pieWait=26,this.queue.push({type:`pie`}));let{length:r,at:i}=dx[this.move];return!this.landed&&this.clock>=i&&(this.landed=!0,this.land()),this.clock>=r&&this.start(this.next(t)),this.drain()}hit(e,t,n=!1){if(!this.vulnerable)return 0;let r=this.openSpot===e,i=n?1:this.move===`stunned`?1.75:r?2:e===`head`?1.5:1,a=Math.min(this.hp,t*i);if(this.hp-=a,this.hp<=0)return this.start(`dead`),this.queue.push({type:`dead`}),a;let o=this.health<=1/3?3:this.health<=2/3?2:1;return o>this.phase?(this.phase=o,this.start(`changing`),this.queue.push({type:`phase`,phase:o})):r&&(this.interruptLeft-=a,this.interruptLeft<=0&&(this.queue.push({type:`interrupted`}),this.start(`stunned`))),a}land(){this.move===`eggs`&&this.queue.push({type:`eggs`,count:2+this.phase}),this.move===`boulder`&&this.queue.push({type:`boulder`}),this.move===`stomp`&&this.queue.push({type:`stompLands`}),this.move===`laser`&&this.queue.push({type:`laserFires`}),this.move===`rain`&&this.queue.push({type:`rain`,count:3+this.phase})}next(e){if(this.move!==`idle`)return`idle`;let t=e>=9,n={eggs:t?0:4,boulder:3,stomp:2.5,laser:this.phase>=2?3:0,rain:this.phase>=3&&!t?4:0};return n[this.lastAttack]=0,this.lastAttack=ev(this.rng,n),this.lastAttack}start(e){this.move=e,this.clock=0,this.landed=!1,this.interruptLeft=ux*px,this.queue.push({type:`move`,move:e})}drain(){let e=this.queue;return this.queue=[],e}},hx=class e{level;rng;wait=.4;sent=0;constructor(e,t){this.level=e,this.rng=t}static heat(e,t){return e.endless?t/60:0}maxAlive(e,t){return Math.min(16,this.level.maxAlive+(e>.75?2:0)+Math.floor(t*1.5))}tick(t,n,r,i){let a=e.heat(this.level,i);return this.wait-=t,n>=this.maxAlive(r,a)||this.wait>0&&n>0||(this.wait>.5&&(this.wait=.5),this.wait>0)?null:(this.wait=this.level.spawnEvery*(r>.75?.75:1)/(1+a*.25),this.sent++,this.sent===2&&this.level.introduces?this.level.introduces:ev(this.rng,this.level.birds))}},gx=class{gap;wait=0;constructor(e){this.gap=e}setGap(e){this.gap=e}tick(e){this.wait=Math.max(0,this.wait-e)}ask(){return this.wait>0?!1:(this.wait=this.gap,!0)}},_x=-29,vx=new H,yx=class{brain;model=new p3(`boss`);at=new H(0,0,-78);pose=d3();clock=0;flash=0;lift=0;step=0;pace=0;lean=0;target;stomped=!1;constructor(e){this.brain=e,this.model.root.scale.setScalar(10),this.target=new K(new nd(.8,1,40),new es({color:new W(`#ffe03a`).multiplyScalar(2),transparent:!0,depthTest:!1,side:2})),this.target.renderOrder=5,this.update(0,null)}get group(){return[this.model.root,this.target]}hurt(){this.flash=Math.min(1,this.flash+.45)}update(e,t){this.clock+=e,this.flash=Math.max(0,this.flash-e*6);let{brain:n,pose:r}=this,i=n.clock,a=dx[n.move].length,o=.12,s=Math.sin(this.clock*3)*.3,c=1,l=0,u=Math.sin(this.clock*.8)*.25,d=Math.sin(this.clock*.22)*5.5,f=0,p=0,m=1,h=0;switch(n.move){case`entering`:{let e=Math.min(1,i/(a-.9));this.at.z=B.lerp(-78,_x,e),d=0,m=e<1?2.2:0,e>=1&&(o=1,s=Math.sin(this.clock*9));break}case`eggs`:m=0,d=this.at.x,l=i<1.1?-.5*Math.min(1,i*2):.4,o=.8,s=Math.sin(this.clock*12);break;case`boulder`:m=0,d=this.at.x,l=i<.7?Math.min(1,i*2.2):i<1.3?-.45:0,o=.5;break;case`stomp`:{m=0,d=this.at.x,o=1,s=Math.sin(this.clock*16);let{at:e}=dx.stomp;f=i<.6?i/.6*-.9:i<e-.35?7*Math.min(1,(i-.6)/.5)+Math.sin(this.clock*5)*.3:i<e?7*((e-i)/.35):0,p=i>.6&&i<e-.3?-.42:0;break}case`laser`:if(m=0,d=this.at.x,u=0,c=.7,l=i<3.2?.15:.3,h=.4+.4*Math.sin(this.clock*(8+i*7)),t&&i<3.2&&this.model.head)for(let e of[-1,1]){let n=this.eyeAt(e,new H);t.sparks.add(n,vx.set(0,0,0),`#ff2a1a`,1.2+i*.9,.1,0,0,0,.9,1.6)}break;case`rain`:m=0,d=this.at.x,l=-.6,o=1,s=Math.sin(this.clock*18);break;case`stunned`:if(m=0,d=this.at.x,p=.28+Math.sin(this.clock*3)*.06,l=.5,u=Math.sin(this.clock*4)*.7,c=.35,t)for(let e=0;e<2;e++){let n=this.clock*4+e*Math.PI;this.headAt(vx),t.sparks.add(vx.add(new H(Math.cos(n)*4,5.5+Math.sin(this.clock*6+e)*.4,Math.sin(n)*4)),new H,`#ffe25a`,1.5,.35,-2.2,0,0,1,2)}break;case`changing`:m=0,d=this.at.x,o=1,s=Math.sin(this.clock*20),l=-.55,h=.5+.5*Math.sin(this.clock*14);break;case`dead`:m=0,d=this.at.x,o=.9,s=Math.sin(this.clock*26),p=Math.sin(this.clock*19)*.12,u=Math.sin(this.clock*13),h=.7}let g=1-Math.exp(-7*e),_=B.clamp(d-this.at.x,-1,1)*m*e*1.8;this.at.x+=_,this.pace+=(+(Math.abs(_)/Math.max(e,1e-4)>.4||n.move===`entering`&&m>0)-this.pace)*g,this.lift=f,this.lean+=(p-this.lean)*g,r.wings+=(o-r.wings)*g,r.flap=s,r.fan+=(c-r.fan)*g,r.peck+=(l-r.peck)*g,r.look+=(u-r.look)*g,r.effort=this.pace*.55;let v=Math.floor(this.step/Math.PI);this.step+=e*(n.move===`entering`?5.2:3.4)*this.pace,Math.floor(this.step/Math.PI)!==v&&this.pace>.5&&(this.stomped=!0),r.stride=this.step;let{root:y}=this.model;y.position.set(this.at.x,this.lift,this.at.z),y.rotation.set(this.lean,Math.atan2(-this.at.x,-this.at.z)*.8,n.move===`stunned`?Math.sin(this.clock*2.2)*.09:0),this.model.pose(r),this.flash>.05?this.model.glow(`#ffffff`,this.flash*.28):h>0?this.model.glow(`#ff2010`,h*.55):this.model.glow(`#ff2010`,(n.phase-1)*(.07+.05*Math.sin(this.clock*5)));let b=n.openSpot;if(this.target.visible=b!==null,b){let{centre:e,radius:t}=this.zone(b);this.target.position.copy(e).multiplyScalar(.86),this.target.lookAt(0,1.65,0),this.target.scale.setScalar(t*(1.05+.16*Math.sin(this.clock*11)))}}headAt(e){return this.model.root.updateWorldMatrix(!0,!0),this.model.head.localToWorld(e.set(0,.52,.2))}eyeAt(e,t){return this.model.root.updateWorldMatrix(!0,!0),this.model.head.localToWorld(t.set(e*.095,.575,.42))}zone(e){if(e===`head`)return{centre:this.headAt(new H),radius:.36*10};this.model.root.updateWorldMatrix(!0,!0);let{torso:t}=this.model;return e===`belly`?{centre:t.localToWorld(new H(0,-.14,.3)),radius:.36*10}:{centre:t.localToWorld(new H(0,.05,-.05)),radius:5.5}}middle(e){return e.set(this.at.x,this.lift+f3*10,this.at.z)}dispose(){for(let e of this.group)e.removeFromParent();this.model.dispose(),this.target.geometry.dispose(),this.target.material.dispose()}},bx=new Map,xx=t3.clone();xx.side=2;var Sx=new gd({vertexColors:!0,metalness:.7,roughness:.25,emissive:`#a06a00`,emissiveIntensity:.7}),Cx=class{kind;gift;mesh;velocity=new H;age=0;dead=!1;landed=!1;hp;nearest=1/0;radius;gravity;constructor(e,t,n=1,r){this.kind=e,this.gift=r,this.mesh=new K(function(e,t){let n=e+(t??``),r=bx.get(n);if(r)return r;switch(e){case`snowball`:r=Y(new ed(.24,2),`#ffffff`);break;case`boulder`:r=Y(new ed(1.5,2),(e,t,n)=>n.set(`#ffffff`).lerp(new W(`#9cc0ec`),Math.max(0,Math.sin(e.x*5)*Math.sin(e.y*6)*Math.sin(e.z*5))*1.6));break;case`egg`:r=Y(X(.62,18),(e,t,n)=>n.set(Math.sin(e.x*17+2)*Math.sin(e.y*13)*Math.sin(e.z*15+1)>.32?`#b8743a`:`#fff4dc`),{size:[1,1.3,1]});break;case`shell`:r=Y(X(.2,14),(e,t,n)=>n.set(Math.sin(e.x*40+2)*Math.sin(e.y*34)*Math.sin(e.z*37+1)>.4?`#b8743a`:`#fff4dc`),{size:[1,1.35,1]});break;case`sprout`:r=e2([Y(X(.15,12),`#7cc43a`),Y(X(.11,8),`#c8ee80`,{at:[0,.07,0]})]);break;case`grenade`:r=d2();break;case`star`:{let e=[];for(let t=0;t<10;t++)e.push(new V(Math.sin(t*Math.PI/5),Math.cos(t*Math.PI/5)).multiplyScalar(t%2?.13:.33));r=Y(new Tu(new xl(e),{depth:.06,bevelEnabled:!1}),`#ffd23a`);break}case`gift`:{let e=t===`pie`?`#e02a3a`:t===`frenzy`?`#8a35e8`:`#1f9d5a`,n=[`#ff4a4a`,`#ffffff`],i=[Y(new rd(1.15,20,8,0,Math.PI*2,0,1.25),(e,t,r)=>r.set(n[Math.floor((Math.atan2(e.z,e.x)+Math.PI)/(Math.PI*2)*10+.01)%2]),{at:[0,1.75,0]})];for(let[e,t]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.push(Y(t2([[0,.45,0],[e*.38,1.25,t*.38],[e*.76,2.1,t*.76]],.012,4,4),`#fff8e8`));t===`pie`?i.push(Y(new Sc(.5,.36,.32,22),`#d8923c`),Y(new Sc(.47,.5,.1,22),`#f0bc68`,{at:[0,.2,0]}),Y(X(.09,8),`#e02a3a`,{at:[.05,.3,.05]}),Y(X(.09,8),`#e02a3a`,{at:[-.08,.3,-.04]}),Y(X(.13,8),`#1f8f4a`,{at:[.12,.27,-.08],size:[1.4,.3,.7]}),Y(new Sc(.42,.33,.33,22),`#d8e0e8`,{at:[0,-.04,0]})):i.push(Y(new yc(.8,.7,.8),e),Y(new yc(.84,.72,.17),`#ffd84a`),Y(new yc(.17,.72,.84),`#ffd84a`),...[-1,1].map(e=>Y(new ad(.13,.045,8,14),`#ffd84a`,{at:[e*.12,.42,0],turn:[0,0,e*.7]}))),r=e2(i)}}return bx.set(n,r),r}(e,r),e===`star`?Sx:xx),this.mesh.position.copy(t),this.mesh.castShadow=!0,this.hp=n,this.radius={snowball:.42,star:.45,boulder:1.6,egg:.8,shell:.42,sprout:.2,grenade:.2,gift:1}[e],this.gravity={snowball:6,star:2.5,boulder:5,egg:13,shell:5,sprout:9,grenade:15,gift:0}[e]}get friendly(){return this.kind===`sprout`||this.kind===`grenade`}get at(){return this.mesh.position}lob(e,t){return this.velocity.subVectors(e,this.at).divideScalar(t),this.velocity.y+=.5*this.gravity*t,this}update(e){if(this.age+=e,this.landed){let e=Math.min(.5,this.age*.22);this.mesh.rotation.set(Math.sin(this.age*17)*e*.4,0,Math.sin(this.age*21)*e*.6)}else this.kind===`gift`?(this.at.y-=1.45*e,this.at.x+=Math.sin(this.age*1.3)*.7*e,this.mesh.rotation.set(0,this.age*.6,Math.sin(this.age*1.6)*.18)):(this.velocity.y-=this.gravity*e,this.at.addScaledVector(this.velocity,e),this.kind===`star`?this.mesh.rotation.z+=e*18:this.mesh.rotation.set(this.age*5,this.age*3,0))}dispose(){this.mesh.removeFromParent()}},wx=class{sound;holder=new li;slots;current=0;cooldown=0;reloading=0;swapping=0;spin=0;heldBefore=!1;back=0;tip=0;slide=0;sway=new V;clock=0;scoped=!1;leftHanded=!1;frenzy=0;constructor(e,t,n,r){this.sound=r,this.slots=e.map(e=>{let r=iv(e,t[e]??0,n);return{gun:rv[e],stats:r,ammo:r.magazine,model:l4(e)}});for(let e of this.slots)d4(e.model,!0),e.model.root.position.set(0,0,0),e.model.root.rotation.set(0,0,0),e.model.root.scale.setScalar(1),e.model.root.visible=!1,this.holder.add(e.model.root);this.slot.model.root.visible=!0,this.swapping=.3}get slot(){return this.slots[this.current]}get gun(){return this.slot.gun}get stats(){return this.slot.stats}get ammo(){return this.slot.ammo}get spinning(){return this.gun.spinUp?Math.min(1,this.spin/this.gun.spinUp):0}get reloadProgress(){return this.reloading>0?1-this.reloading/this.stats.reload:null}get other(){return this.slots.length>1?this.slots[1-this.current].gun:null}swap(){this.slots.length<2||(this.slot.model.root.visible=!1,this.current=1-this.current,this.slot.model.root.visible=!0,this.reloading=0,this.swapping=.3,this.spin=0,this.scoped=!1,this.sound(`swap`))}reload(){this.reloading>0||this.ammo===this.stats.magazine||this.frenzy>0||(this.reloading=this.stats.reload,this.scoped=!1,this.sound(`reload`))}toggleScope(){this.gun.zoom>1&&!this.reloading&&(this.scoped=!this.scoped)}startFrenzy(e){this.frenzy=e,this.reloading=0;for(let e of this.slots)e.ammo=e.stats.magazine}tick(e,t){this.cooldown=Math.max(-e,this.cooldown-e),this.swapping=Math.max(0,this.swapping-e),this.frenzy=Math.max(0,this.frenzy-e),this.reloading>0&&(this.reloading-=e,this.reloading<=0&&(this.slot.ammo=this.stats.magazine)),this.spin=B.clamp(this.spin+(t?e:-e*1.5),0,Math.max(.35,this.gun.spinUp));let n=t&&!this.heldBefore;if(this.heldBefore=t,!t||this.reloading>0||this.swapping>0)return 0;let r=this.stats.rate*(this.frenzy>0?1.6:1);if(this.spin<this.gun.spinUp&&this.frenzy<=0)return 0;if(this.ammo<=0)return this.reload(),0;if(this.cooldown>0&&!(n&&this.cooldown<.06))return 0;let i=0;for(;this.cooldown<=1e-4&&this.ammo>0&&i<4&&(this.cooldown+=1/r,this.frenzy<=0&&this.slot.ammo--,i++,this.gun.auto););return i&&(this.back=Math.min(1.2,this.back+(this.gun.auto?.35:1)),this.slide=1,this.ammo<=0&&this.reload()),i}animate(e,t,n,r){this.clock+=e,this.back*=Math.exp(-13*e),this.slide=Math.max(0,this.slide-e*4.5);let i=1-Math.exp(-9*e);this.sway.x+=(B.clamp(-n*.004,-.05,.05)-this.sway.x)*i,this.sway.y+=(B.clamp(r*.004,-.04,.04)-this.sway.y)*i;let a=this.reloadProgress,o=a===null?0:Math.sin(Math.min(1,a*1.02)*Math.PI);this.tip+=(o-this.tip)*(1-Math.exp(-14*e));let s=t<1,c=Math.max(0,this.swapping/.3)*.4,l=this.gun.id===`candy`&&s?.8:1,u=this.leftHanded?-1:1,d=this.sway.x*u;this.holder.scale.set(l*u,l,l),this.holder.position.set(u*((s?.125:.24)+d+Math.sin(this.clock*1.3)*.0025),(s?-.3:-.235)+this.sway.y-this.tip*.13-c+Math.sin(this.clock*2.1)*.003,(s?-.62:-.5)+this.back*.075),this.holder.rotation.set(this.back*.11-this.tip*.45-c,u*((s?.07:.05)+d*1.5),u*(-this.tip*.6+d*2)),this.holder.visible=!this.scoped;let{spinner:f,action:p}=this.slot.model;f&&(f.rotation.z+=e*(this.gun.spinUp?this.spin/this.gun.spinUp*28:this.slide*9)),p&&(p.position.z=Math.sin(this.slide*Math.PI)*.07)}muzzleAt(e){return this.slot.model.muzzle.getWorldPosition(e)}dispose(){for(let e of this.slots)e.model.root.removeFromParent();this.holder.removeFromParent()}},Tx=1.15,Ex=.95,e5=-.55,t5=.0046,n5=.0021,r5={bronze:[`#6d3516`,`#a45f25`,`#f0c98a`,`#3a1a0c`],runner:[`#d8b890`,`#ffffff`,`#d0352b`],flyer:[`#3f6a8c`,`#c4e4f4`,`#ffcf4a`],charger:[`#7a1512`,`#e8603a`,`#ff9a2e`],snowballer:[`#ffffff`,`#dbe8f0`,`#5a8fb8`],tinhead:[`#54493a`,`#cbb58c`,`#1c1a16`],rocket:[`#74309a`,`#e6a8ff`,`#5ff0d0`],ninja:[`#20242e`,`#596378`,`#c01f2a`],golden:[`#ffc93a`,`#fff0a0`,`#eaa81a`],chick:[`#ffc93f`,`#fff2a8`,`#ffd75a`],blaster:[`#2aa58c`,`#b8fbe2`,`#ffb81e`],boss:[`#8f3018`,`#ffb45a`,`#4a1512`,`#ff7a1e`]},i5=new H,a5=new H,o5=45,s5=3.5,c5=3,l5=new H(0,e8,0),u5=class{stage;sound;music;hud;level;save;feel;round;birds=[];missiles=[];weapon;boss=null;finished=!1;spawner;turns;rng=w0(Math.floor(Math.random()*1e9));world;debris=[];lead=1.9;ending=0;gazing=!1;slowTime=0;giftWait;lookX=0;lookY=0;snap=null;snapShot=!1;assisted=null;gobbleWait=1;tickSecond=99;deathClock=0;bossDamage=0;bossDamageWait=0;lastWave=0;throwWait=0;armed=0;bomb=null;wave=null;shouting=0;unsaid=null;bossDue=0;constructor(e,t,n,r,i,a,o){if(this.stage=e,this.sound=t,this.music=n,this.hud=r,this.level=i,this.save=a,this.feel=o,this.round=new l8(i,(e=>4+e.gear.pies)(a),(e=>1+.15*e.gear.sprig)(a)),this.spawner=new hx(i,this.rng),this.turns=new gx(i.attackEvery),this.giftWait=i.id===1?1e9:14,this.weapon=new wx(a.loadout,a.guns,(e=>.1*e.gear.gloves)(a),e=>{e===`reload`&&this.sound.reload(this.weapon.gun.id,this.weapon.stats.reload),e===`swap`&&this.sound.swap()}),this.weapon.leftHanded=a.settings.leftFire,t.goTo(i.place,a.loadout,a.grenades>0,a.bombs>0),e.camera.add(this.weapon.holder),e.yaw=0,e.pitch=i.boss?B.clamp(.2+(760-innerHeight)*9e-4,.2,.36):0,e.director=null,e.effects.clear(),e.place.reset(),(a.bombs>0||a.grenades>0)&&e.rehearse(a.bombs>0?c2():null),this.world={place:e.place,rng:this.rng,speedScale:i.speedScale,bite:e=>(this.stage.effects.feathers(e.headAt(i5),r5[e.kind],5,3),this.hurt(e.at)),throwAt:(e,t)=>{let n=new Cx(t,e),r=Math.max(.85,e.length()/(t===`star`?15:12.5))/Math.sqrt(i.speedScale);this.addMissile(n.lob(i5.set(0,e8-.1,0),r)),t===`shell`?(this.sound.parp(this.side(e)),this.stage.effects.puff(e,`#d8f09a`,5,.4)):this.sound.throwing(this.side(e))},smoke:e=>{this.stage.effects.puff(e,`#3a3f52`,12,.75,2.2),this.sound.smoke(this.side(e))},crash:e=>{if(this.wave)return this.kill(e,!1);this.hurt(e.at),this.blowUp(e)},gobble:e=>this.sound.gobble(1.5/e.spec.scale,.4,this.side(e.at)),mayAttack:()=>this.round.outcome===`playing`&&!this.wave&&this.turns.ask()},i.boss){let t=new mx(this.rng);this.boss={brain:t,body:new yx(t)},e.scene.add(...this.boss.body.group),this.lead=.4}r.begin(this.round,i.boss?`GOBZILLA`:null),r.banner(i.boss?`What was that?`:i.endless?`Survive!`:`Bag ${i.quota} dinners`,i.boss?`The ground is shaking`:i.name,2)}look(e,t,n){if(this.ending>0&&!this.boss&&!this.level.finale)return;this.gazing=!1;let r=(n?t5:n5)*this.save.settings.aim;this.weapon.scoped&&(r/=this.weapon.gun.zoom),n&&this.nearestToAim(.045)&&(r*=.62),this.stage.yaw=B.clamp(this.stage.yaw-e*r,-1.15,Tx),this.stage.pitch=B.clamp(this.stage.pitch-t*r,e5,Ex),this.lookX+=e,this.lookY+=t,this.snap=null}tapShot(e,t){this.lead>0||this.round.outcome!==`playing`||(i5.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(this.stage.camera).sub(this.stage.camera.position).normalize(),this.snap={yaw:B.clamp(Math.atan2(-i5.x,-i5.z),-1.15,Tx),pitch:B.clamp(Math.asin(i5.y),e5,Ex),left:.09})}nearestToAim(e){let t=null,n=e;this.forward(a5);for(let e of this.birds){if(e.hidden)continue;e.bodyAt(i5).sub(l5);let r=i5.length(),i=i5.normalize().angleTo(a5)-.75*e.spec.scale/r;i<n&&(n=i,t=e)}return t}forward(e){let{yaw:t,pitch:n}=this.stage;return e.set(-Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))}say(e,t,n){this.shouting>0?this.unsaid=[e,t,n]:this.hud.banner(e,t,n)}update(e,t){this.slowTime=Math.max(0,this.slowTime-e),this.shouting=Math.max(0,this.shouting-e),this.unsaid&&this.shouting<=0&&(this.hud.banner(...this.unsaid),this.unsaid=null);let n=e*(this.slowTime>0?.28:1),{stage:r,round:i,weapon:a}=this,o=i.outcome===`playing`;if(this.lead>0?(this.lead-=n,this.lead<=0&&!this.boss&&this.sound.gobble(1,.4)):o&&(this.wave||this.boss&&this.boss.brain.move===`entering`||i.tick(n),this.spawn(n),this.turns.tick(n),this.level.endless&&this.turns.setGap(Math.max(1,this.level.attackEvery-i.elapsed/100))),this.snap){let t=Math.min(1,e/this.snap.left);r.yaw+=(this.snap.yaw-r.yaw)*t,r.pitch+=(this.snap.pitch-r.pitch)*t,this.snap.left-=e,this.snap.left<=.001&&(this.snap=null,this.snapShot=!0)}else this.follow(t);let s=this.lead<=0&&(o||this.boss?.brain.move===`dead`),c=a.tick(n,s&&(t||this.snapShot));(c>0||a.reloadProgress!==null)&&(this.snapShot=!1),a.animate(e,r.camera.aspect,this.lookX,this.lookY),r.zoom+=((a.scoped?a.gun.zoom:1)-r.zoom)*(1-Math.exp(-16*e)),this.lookX=this.lookY=0;for(let e=0;e<c;e++)this.fire();this.sound.spin(a.spinning);for(let e of[...this.birds])e.dead||(e.update(n),e.escaped&&!e.dead&&(this.wave?.doomed.includes(e)?this.kill(e,!1):this.remove(e)));this.throwWait-=n,this.updateBomb(n),this.updateWave(e),this.updateMissiles(n),this.updateDebris(n),this.boss&&this.updateBoss(n),this.chatter(n),this.warnings(),i.outcome!==`playing`&&this.wrapUp(e),this.level.finale&&this.rng()<e*(i.outcome===`won`?4.5:.22)&&this.firework(i.outcome===`won`?22:40),this.hud.frame(this,this.threats())}follow(e){let t=this.nearestToAim(.02);if(!t){this.assisted=null;return}let n=Math.atan2(-t.at.x,-t.at.z);if(this.assisted?.bird===t){let t=n-this.assisted.yaw;Math.abs(t)<.08&&(this.stage.yaw=B.clamp(this.stage.yaw+t*(e?.5:.3),-1.15,Tx))}this.assisted={bird:t,yaw:n}}spawn(e){if(this.level.boss){this.boss.brain.vulnerable&&this.gifts(e,!0);return}let t=this.level.endless?0:this.round.dinners/this.level.quota,n=this.spawner.tick(e,this.birds.length,t,this.round.elapsed);if(n&&this.addBird(n),this.gifts(e,!1),this.level.endless){let e=Math.floor(this.round.elapsed/45);e>this.lastWave&&(this.lastWave=e,this.say(`Wave ${e+1}`,`They are getting angrier`,1.6),this.sound.gobble(.7,.6))}!this.level.endless&&t>.75&&this.lastWave===0&&(this.lastWave=1,this.say(`Final rush!`,`Here they come`,1.4),this.sound.gobble(.8,.6)),this.music.intensity=Math.min(1,Math.max(dy(this.level),t>.75?.9:0,this.level.endless?.3+this.round.elapsed/240:0))}addBird(e,t){let n=new rx(e,this.world,this.level.hpScale,t);return this.birds.push(n),this.stage.scene.add(n.model.root),this.hud.introduce(e),n}addMissile(e){this.missiles.push(e),this.stage.scene.add(e.mesh)}gifts(e,t){if(this.giftWait-=e,this.giftWait>0)return;this.giftWait=T0(this.rng,16,22);let n=1-this.round.hearts/this.round.maxHearts,r=n>0&&this.rng()<.35+n*.6?`pie`:this.rng()<.5&&!t?`cash`:`frenzy`;this.dropGift(r)}dropGift(e){this.addMissile(new Cx(`gift`,new H(T0(this.rng,-7,7),13,T0(this.rng,-17,-12)),1,e)),this.say(``,e===`pie`?`Mince pie! Shoot it for a heart`:`Present! Shoot it`,1.6)}fire(){let{stage:e,weapon:t}=this,{gun:n,stats:r}=t;this.sound.shot(n.id),this.feel(`shot`,n.auto?1:1+n.kick*.2);let i=t.muzzleAt(new H),a=this.forward(new H),o=new H(Math.cos(e.yaw),0,-Math.sin(e.yaw)),s=new H().crossVectors(o,a);if(e.recoil(n.kick*(t.scoped?.5:1)),!t.scoped){let t=n.id===`fairy`?`#7df0ff`:n.id===`sprout`?`#b8ff7a`:`#ffc060`;e.effects.sparks.add(i,i5.set(0,0,0),t,n.auto?.34:.42,.06,2,0,0,.85,1.4),n.id!==`fairy`&&e.effects.smoke.add(i,i5.copy(a).multiplyScalar(1.4),`#dfe3ea`,.08,.4,.55,-.5,1.5,.35),e.effects.light(i,t,n.auto?6:7,22)}if(n.splash>0){let e=new Cx(`sprout`,i),t=this.reach(l5,a),n=l5.clone().addScaledVector(a,t);e.lob(n,Math.max(.05,n.distanceTo(i)/62)),this.addMissile(e),this.round.shot(!1);return}let c=!1;for(let e=0;e<r.pellets;e++){let e=this.rng()*Math.PI*2,n=Math.tan(B.degToRad(r.spread))*Math.sqrt(this.rng())*+!t.scoped,l=a.clone().addScaledVector(o,Math.cos(e)*n).addScaledVector(s,Math.sin(e)*n).normalize();c=this.trace(l,i,r.damage)||c}this.round.shot(c)}get grenades(){return this.save.grenades}get mayThrow(){return this.save.grenades>0&&this.lead<=0&&this.round.outcome===`playing`&&(!this.boss||this.boss.brain.vulnerable)}throwGrenade(){if(!this.mayThrow||this.throwWait>0)return!1;this.save.grenades--,this.throwWait=my.wait;let e=this.weapon.leftHanded?1:-1,{yaw:t}=this.stage,n=new H(e*.34*Math.cos(t)-.7*Math.sin(t),e8-.2,-e*.34*Math.sin(t)-.7*Math.cos(t)),r=this.forward(new H),i=l5.clone().addScaledVector(r,Math.min(o5,this.reach(l5,r)));return this.addMissile(new Cx(`grenade`,n).lob(i,.25+n.distanceTo(i)/30)),this.sound.grenade(),this.feel(`throw`),!0}get bombs(){return this.save.bombs}get mayBomb(){return this.save.bombs>0&&!this.bomb&&this.lead<=0&&this.round.outcome===`playing`&&(!this.boss||this.boss.brain.vulnerable)}get bombArmed(){return this.armed>0}pressBomb(){if(!this.mayBomb)return;if(this.armed<=0){this.armed=c5,this.sound.bomb(`armed`),this.hud.banner(``,`Tap the bomb again to drop it`,c5);return}if(this.armed>2.75)return;this.armed=0,this.weapon.scoped=!1;let{yaw:e}=this.stage,t=this.boss?32:30,n=new H(-Math.sin(e)*t,0,-Math.cos(e)*t),r=c2();r.scale.setScalar(6),r.rotation.set(0,0,0),r.castShadow=!0,r.position.copy(n),this.bomb={mesh:r,floor:this.stage.place.height(n.x,n.z),left:py.fall},this.placeBomb(),this.stage.scene.add(r),this.sound.bomb(`falling`),this.hud.banner(``,`Take cover!`,py.fall)}disarmBomb(){this.armed=0}placeBomb(){let{mesh:e,floor:t,left:n}=this.bomb,r=1-n/py.fall;e.position.y=t+1.6+46*(1-r**1.7),this.stage.effects.mushroom.warn(i5.copy(e.position).setY(t),r),e.rotation.set(Math.sin(r*9)*.06,r*5,Math.cos(r*8)*.06)}updateBomb(e){if(this.armed=this.mayBomb?Math.max(0,this.armed-e):0,!this.bomb)return;if(this.bomb.left-=e,this.bomb.left>0){this.placeBomb();let{x:e,y:t,z:n}=this.bomb.mesh.position;for(let r=0;r<3;r++)this.stage.effects.smoke.add(i5.set(e+(Math.random()-.5)*.7,t+5+Math.random()*1.6,n+(Math.random()-.5)*.7),a5.set(0,1,0),r?`#f4ead8`:`#ffb45a`,1+Math.random()*.6,.75,1.6,0,1,.45);return}let t=this.bomb.mesh.position.clone().setY(this.bomb.floor+1);this.bomb.mesh.removeFromParent(),this.bomb=null,this.bombLands(t)}bombLands(e){let{effects:t}=this.stage,n=this.stage.widestFov;if(t.mushroom.start(e,B.clamp(Math.tan(B.degToRad(n/2))*1.45,.5,1)),t.burst(e,[`#fff2b0`,`#ffb03a`,`#ff6a1e`],90,34,.42,1.1),t.ring(e,30,`#fff2b0`,.6),t.light(e,`#ffb060`,150,1.8),this.stage.jolt(1.6),this.stage.rumble(3),this.hud.whiteout(),this.sound.bomb(`lands`),this.feel(`bomb`),this.wave={from:e,reach:0,doomed:this.birds.filter(e=>!e.dead)},this.round.outcome!==`playing`||this.boss?.brain.move===`dead`)return;this.save.bombs--,this.clearSky(),this.boss&&(this.bossDue=py.boss);let r=this.wave.doomed.length;this.hud.banner(`KABOOM!`,this.boss?`He felt that`:r===1?`One turkey. One pudding.`:r?`${r} turkeys. One pudding.`:`Nobody was home`,1.7),this.shouting=1.4,this.slowTime=Math.max(this.slowTime,1.5)}clearSky(){for(let e of[...this.missiles])e.friendly||this.damageMissile(e,1/0)}updateWave(e){let{wave:t}=this;if(!t)return;t.reach+=62*e;let n=t.reach>70;t.doomed=t.doomed.filter(e=>e.dead||!this.birds.includes(e)?!1:!n&&e.at.distanceTo(t.from)>t.reach||(this.kill(e,!1),!1)),n&&(this.wave=null,this.round.outcome===`playing`&&this.clearSky())}reach(e,t){let n=this.solid(e,t);for(let r of this.birds){if(r.hidden)continue;let i=sx(e,t,r.bodyAt(i5),.6*r.spec.scale+lx(r.distance));i!==null&&(n=Math.min(n,i))}if(this.boss)for(let r of[`head`,`belly`,`body`]){let{centre:i,radius:a}=this.boss.body.zone(r),o=sx(e,t,i,a);o!==null&&(n=Math.min(n,o))}return n}solid(e,t){let n=t.y<-.002?Math.min(90,(e.y-.05)/-t.y):90;for(let r of this.stage.place.posts){let i=cx(e,t,r);i!==null&&i<n&&(n=i)}return n}trace(e,t,n){let{gun:r}=this.weapon,i=this.solid(l5,e),a=[];for(let t of this.birds){if(t.hidden||t.dead)continue;let{scale:n}=t.spec,r=lx(t.distance),o=sx(l5,e,t.headAt(i5),.27*n+r*.35),s=sx(l5,e,t.bodyAt(i5),.5*n+r)??sx(l5,e,t.tailAt(i5),.55*n+r*.5),c=o??s;c!==null&&c<i+.4&&a.push({d:c,bird:t,head:o!==null||t.mooning})}for(let t of this.missiles){if(t.friendly)continue;let n=sx(l5,e,t.kind===`gift`?i5.copy(t.at).add(a5.set(0,.5,0)):t.at,t.radius+lx(t.at.length()));n!==null&&n<i+.4&&a.push({d:n,missile:t})}if(this.boss){let t=null;for(let n of[`head`,`belly`,`body`]){let{centre:r,radius:i}=this.boss.body.zone(n),a=sx(l5,e,r,i);a!==null&&(!t||a<t.d)&&(t={d:a,part:n})}t&&a.push(t)}a.sort((e,t)=>e.d-t.d);let o=r.pierce,s=Math.min(i,80),c=!1;for(let t of a){let a=l5.clone().addScaledVector(e,t.d);if(t.bird?this.damageBird(t.bird,n,t.head??!1,a):t.missile?this.damageMissile(t.missile,n):t.part&&this.damageBoss(t.part,n,a),c=!0,r.chain>0&&!t.missile&&this.jump(a,t.bird??null,n*.7,r.chain),o--,s=t.d,o<=0||t.part)break;s=Math.min(i,80)}let l=l5.clone().addScaledVector(e,s);if(r.id===`fairy`?this.stage.effects.lightning(t,l,E0(this.rng,[`#7df0ff`,`#ff8af0`,`#ffe06a`,`#8aff9a`])):this.stage.effects.streak(t,l,r.id===`candy`?E0(this.rng,[`#ff5a6a`,`#ffffff`]):`#ffe2a0`,r.id===`longjohn`?.06:.022,r.id===`longjohn`?.16:.06),!c||o>0){let t=l5.clone().addScaledVector(e,i);if(i<60){this.stage.effects.splash(t);for(let e of this.birds)e.at.distanceToSquared(t)<16&&e.startle()}}return c}jump(e,t,n,r){let i=new Set(t?[t]:[]),a=e;for(let e=0;e<r;e++){let e=null,t=7.5;for(let n of this.birds){if(n.hidden||n.dead||i.has(n))continue;let r=n.bodyAt(i5).distanceTo(a);r<t&&(t=r,e=n)}if(!e)return;i.add(e);let r=e.bodyAt(new H);this.stage.effects.lightning(a,r,`#a8f4ff`),this.damageBird(e,n,!1,r),a=r}}damageBird(e,t,n,r){e.dead||(this.hud.hitMark(n),e.armour>0?(e.armour-=t,this.sound.clang(this.side(r)),this.stage.effects.burst(r,[`#ffffff`,`#ffe08a`],6,5,.1,.3),e.hurt(),e.armour<=0&&this.knockPan(e)):(e.hp-=t*(n?2:1),e.hp<=0?this.kill(e,n):(e.hurt(),this.sound.hit(n,this.side(r)),this.stage.effects.feathers(r,r5[e.kind],3,2.4,.8))))}knockPan(e){let{pan:t}=e.model;if(!t)return;let n=new K(g3(),h3);t.getWorldPosition(n.position),n.scale.setScalar(e.spec.scale),t.visible=!1,this.stage.scene.add(n),this.debris.push({mesh:n,velocity:new H(T0(this.rng,-3,3),8,-3),life:2.5}),this.hud.popup(n.position,`CLANG!`,`note`)}kill(e,t){let n=e.mooning&&t;e.dead=!0;let r=e.bodyAt(new H),{effects:i}=this.stage,{cash:a,multiplier:o}=this.round.kill(e.kind,t),s=e.kind===`golden`;i.feathers(r,r5[e.kind],e.kind===`chick`?9:24,6,e.spec.scale),i.puff(r,`#ffffff`,5,.6*e.spec.scale),i.burst(r,s?[`#ffd84a`,`#fff2a0`]:[`#ffe2a0`,`#ff9a4a`],s?40:10,s?8:5),e.kind!==`chick`&&i.roast(r,.75*e.spec.scale),this.sound.dinner(this.round.streak-1,s,this.side(r),e.kind===`chick`?1.7:1/e.spec.scale),a>0&&this.hud.popup(r,`£${a}`,s?`gold`:t?`head`:`cash`,n?`BUMSHOT!`:o>1?`×${o}`:t?`HEADSHOT`:``),this.hud.hitMark(!0),this.hud.bag(),this.stage.jolt(.1),this.remove(e),e.spec.blast>0&&this.blast(r,e.spec.blast,30*this.level.hpScale,[`#5ff0d0`,`#ff5ad0`,`#ffe06a`]),this.round.outcome===`won`&&(this.slowTime=1.1)}blowUp(e){e.dead=!0,this.stage.effects.explosion(e.bodyAt(new H),3,[`#5ff0d0`,`#ff5ad0`,`#ffe06a`]),this.sound.explosion(.8),this.remove(e)}remove(e){let t=this.birds.indexOf(e);t>=0&&this.birds.splice(t,1),this.assisted?.bird===e&&(this.assisted=null),e.dispose()}blast(e,t,n,r){r===`cracker`?(this.stage.effects.cracker(e,t),this.sound.cracker(this.side(e)),this.stage.jolt(.35)):this.stage.effects.explosion(e,t,r),this.sound.explosion(Math.min(1.3,t/5),this.side(e)),this.stage.jolt(.35),this.feel(`bang`,t/6);let i=!1;for(let r of[...this.birds]){if(r.hidden||r.dead)continue;let a=r.bodyAt(i5).distanceTo(e);a>t+.5||(i=!0,this.damageBird(r,n*(1-.55*a/(t+.5)),!1,r.bodyAt(new H)))}for(let r of[...this.missiles])!r.friendly&&r.at.distanceTo(e)<t+r.radius&&this.damageMissile(r,n);if(this.boss){let r=null;for(let n of[`head`,`belly`,`body`]){let{centre:i,radius:a}=this.boss.body.zone(n),o=i.distanceTo(e)-a;o<t*.6&&(!r||o<r.gap)&&(r={part:n,gap:o})}r&&(this.damageBoss(r.part,n,e),i=!0)}return i}damageMissile(e,t){if(e.dead)return;let{effects:n}=this.stage;if(e.hp-=t,this.hud.hitMark(!1),e.hp>0){n.splash(e.at),this.sound.hit();return}e.dead=!0;let r=e.at.clone();switch(e.kind){case`gift`:this.openGift(e.gift,r);break;case`egg`:n.burst(r,[`#ffd23a`,`#ff9a1e`],16,6,.22),n.puff(r,`#fff4dc`,7,.5),this.sound.splat(this.side(r)),this.payBonus(r,8,`cash`,`SCRAMBLED`);break;case`shell`:n.burst(r,[`#ffd23a`,`#ffffff`],9,4,.14),this.sound.splat(this.side(r)),this.payBonus(r,5,`cash`,`SCRAMBLED`);break;case`boulder`:n.puff(r,`#ffffff`,26,1.4,5),n.burst(r,[`#ffffff`,`#bfe0ff`],26,9,.24),this.sound.explosion(.6),this.payBonus(r,20,`cash`,`SMASHED`);break;default:n.puff(r,e.kind===`star`?`#ffd84a`:`#ffffff`,8,.4),this.sound.splat(),this.payBonus(r,3,`cash`,`BLOCKED`)}}payBonus(e,t,n,r){let i=this.round.bonusCash(t);i>0&&this.hud.popup(e,`£${i}`,n,r)}openGift(e,t){this.stage.effects.burst(t,[`#ff4a5a`,`#ffd84a`,`#4ae08a`,`#5ab4ff`],44,8,.2,.9),this.stage.effects.ring(t,2.4,`#ffe28a`),this.sound.gift(),e===`cash`&&this.payBonus(t,60,`gold`,`PRESENT`),e===`pie`&&(this.round.heal(),this.sound.heal(),this.hud.popup(t,`+1 HEART`,`heal`)),e===`frenzy`&&(this.weapon.startFrenzy(7),this.sound.hush(`reload`),this.say(`Frenzy!`,`No reloading for 7 seconds`,1.5))}updateMissiles(e){for(let t of[...this.missiles]){if(!t.dead){let n=a5.copy(t.at);t.update(e);let r=this.stage.place.height(t.at.x,t.at.z);switch(t.kind){case`sprout`:case`grenade`:this.flyBomb(t,n.clone(),r);break;case`gift`:t.at.y<r-.2&&(t.dead=!0);break;case`egg`:t.landed?t.age>2.1&&this.hatch(t):t.at.y<r+.7&&(t.at.y=r+.7,t.landed=!0,t.age=0,this.stage.effects.splash(t.at),this.sound.stomp(.25));break;default:t.at.z>-1.2||t.at.distanceTo(l5)<1.1+t.radius*.4?(t.dead=!0,this.hurt(t.at)&&this.hud.splat(t.kind===`boulder`,t.kind===`shell`),this.stage.effects.puff(i5.set(t.at.x*.5,1.5,-1.6),`#ffffff`,8,.5),this.sound.splat()):t.at.y<r-.5?t.dead=!0:this.rng()<e*30&&this.stage.effects.smoke.add(t.at,i5.set(0,.2,0),t.kind===`star`?`#ffd84a`:`#ffffff`,t.kind===`boulder`?.9:.2,.4,.2,0,1,.5)}}t.dead&&(this.missiles.splice(this.missiles.indexOf(t),1),t.dispose())}}hatch(e){e.dead=!0;let t=e.at.clone();this.sound.crack(),this.sound.gobble(2,.35),this.stage.effects.puff(t,`#fff4dc`,8,.5),this.stage.effects.burst(t,[`#fff4dc`,`#b8743a`],14,5,.18);for(let e of[-.6,.6])this.addBird(`chick`,new H(t.x+e,0,t.z))}flyBomb(e,t,n){let r=i5.subVectors(e.at,t),i=r.length(),a=e.at.y<n+.1||e.age>4;if(i>1e-4){r.divideScalar(i),this.solid(t,r)<=i&&(a=!0);for(let e of this.birds){if(a||e.hidden)continue;let n=sx(t,r,e.bodyAt(new H),.75*e.spec.scale);n!==null&&n<=i&&(a=!0)}for(let t of this.missiles)!t.friendly&&t.at.distanceTo(e.at)<t.radius+.5&&(a=!0);if(this.boss)for(let t of[`head`,`belly`,`body`]){let{centre:n,radius:r}=this.boss.body.zone(t);n.distanceTo(e.at)<r&&(a=!0)}}if(e.kind===`grenade`){let t=this.gapTo(e.at);t>e.nearest&&e.nearest<s5&&(a=!0),e.nearest=Math.min(e.nearest,t)}this.rng()<.7&&this.stage.effects.smoke.add(e.at,new H,e.kind===`grenade`?`#e8ecf2`:`#b8e07a`,.16,.35,.3,0,1,.5),a&&(e.dead=!0,e.kind===`grenade`?this.blast(e.at.clone(),my.splash,my.damage,`cracker`):this.blast(e.at.clone(),rv.sprout.splash,this.sproutDamage,[`#a8ff5a`,`#e8ff9a`,`#4fbf2a`])&&this.round.hits++)}gapTo(e){let t=1/0;for(let n of this.birds)!n.hidden&&!n.dead&&n.at.y>this.stage.place.height(n.at.x,n.at.z)+1.5&&(t=Math.min(t,n.bodyAt(i5).distanceTo(e)+1));if(this.boss?.brain.vulnerable)for(let n of[`head`,`belly`,`body`]){let{centre:r,radius:i}=this.boss.body.zone(n);t=Math.min(t,r.distanceTo(e)-i)}return t}get sproutDamage(){return iv(`sprout`,this.save.guns.sprout??0).damage}updateDebris(e){for(let t of[...this.debris]){t.life-=e,t.velocity.y-=18*e,t.mesh.position.addScaledVector(t.velocity,e),t.mesh.rotation.x+=e*9,t.mesh.rotation.z+=e*6;let n=this.stage.place.height(t.mesh.position.x,t.mesh.position.z);t.mesh.position.y<n&&t.velocity.y<0&&(t.velocity.multiplyScalar(.45),t.velocity.y*=-.8),t.life<=0&&(t.mesh.removeFromParent(),this.debris.splice(this.debris.indexOf(t),1))}}hurt(e){return this.wave||!this.round.hurt()?!1:(this.stage.jolt(.75),this.sound.hurt(),this.feel(`hurt`),this.hud.hurt(Math.atan2(e.x,-e.z)+this.stage.yaw),!0)}updateBoss(e){let{brain:t,body:n}=this.boss;if(!(this.lead>0)){for(let n of t.tick(e,this.birds.length+this.missiles.filter(e=>e.kind===`egg`).length))this.bossEvent(n);if(this.round.outcome!==`playing`&&(this.bossDue=0),this.bossDue>0&&t.vulnerable&&(this.damageBoss(`body`,this.bossDue,n.middle(new H),!0),this.bossDue=0),n.update(e,this.stage.effects),n.stomped){n.stomped=!1,this.sound.stomp(.6),this.stage.jolt(t.move===`entering`?.5:.16);for(let e=0;e<5;e++)this.stage.effects.splash(i5.set(n.at.x+T0(this.rng,-3,3),.2,n.at.z+2))}this.bossDamageWait-=e,this.bossDamage>0&&this.bossDamageWait<=0&&(this.hud.popup(n.headAt(i5).add(a5.set(T0(this.rng,-3,3),1.5,0)),String(Math.round(this.bossDamage)),`damage`),this.bossDamage=0,this.bossDamageWait=.22),t.move===`dead`&&this.bossDies(e)}}damageBoss(e,t,n,r=!1){let{brain:i,body:a}=this.boss,o=i.hit(e,t,r);o<=0?i.move!==`dead`&&this.sound.clang():(this.bossDamage+=o,a.hurt(),this.hud.hitMark(e===`head`||i.openSpot===e),this.sound.hit(e===`head`),this.stage.effects.feathers(n,r5.boss,t>60?9:2,5,2))}bossEvent(e){let{brain:t,body:n}=this.boss,{effects:r}=this.stage;switch(e.type){case`move`:e.move===`idle`&&this.round.elapsed<.1&&this.say(`GOBZILLA`,`Shoot the head for extra damage`,2.4),e.move===`stomp`&&this.hud.alert(`SHOOT THE BELLY!`),e.move===`laser`&&(this.hud.alert(`SHOOT THE HEAD!`),this.sound.laserCharge()),(e.move===`rain`||e.move===`changing`||e.move===`idle`&&this.round.elapsed<.1)&&this.sound.roar(),(e.move===`idle`||e.move===`stunned`)&&this.hud.alert(``);break;case`eggs`:for(let t=0;t<e.count;t++){let e=n.headAt(new H),t=T0(this.rng,-.55,.55),r=T0(this.rng,10,18),i=new Cx(`egg`,e,14*this.level.hpScale);this.addMissile(i.lob(new H(Math.sin(t)*r,0,-Math.cos(t)*r),T0(this.rng,1.3,1.9)))}this.sound.gobble(.45,.7);break;case`boulder`:this.addMissile(new Cx(`boulder`,n.headAt(new H).add(i5.set(0,0,3)),70+30*t.phase).lob(i5.set(0,e8,0),3.4-t.phase*.25)),this.sound.throwing(),this.hud.alert(`SMASH THE SNOWBALL!`);break;case`stompLands`:this.sound.stomp(1.4),this.sound.explosion(1.2),this.stage.jolt(1.2),r.ring(i5.set(n.at.x,.3,n.at.z),40,`#bfe4ff`,.8);for(let e=0;e<30;e++)r.splash(i5.set(n.at.x+T0(this.rng,-9,9),.2,n.at.z+T0(this.rng,0,12)));this.hurt(n.at),this.hud.alert(``);break;case`laserFires`:this.sound.laser();for(let e of[-1,1])r.streak(n.eyeAt(e,new H),new H(e*.35,e8-.25,-1),`#ff2a1a`,.5,.55,3);r.light(i5.set(0,2,-5),`#ff3a1a`,120,5),this.hurt(n.at),this.hud.alert(``);break;case`rain`:for(let t=0;t<e.count;t++){let e=E0(this.rng,[`chick`,`chick`,`charger`,`snowballer`,`rocket`]),t=T0(this.rng,-.6,.6),n=T0(this.rng,12,20);this.addBird(e,new H(Math.sin(t)*n,T0(this.rng,14,21),-Math.cos(t)*n))}this.say(``,`It is raining turkeys`,1.4);break;case`phase`:this.say(e.phase===2?`Now it is cross`:`NOW IT IS FURIOUS`,e.phase===2?`Laser eyes!`:`Everything at once`,2),this.hud.alert(``),this.stage.sky.fury=e.phase===2?.4:1,this.music.intensity=e.phase===2?.5:1,this.stage.jolt(1),r.ring(i5.set(n.at.x,.4,n.at.z),30,`#ff5a2a`,.9);break;case`interrupted`:this.say(`Stunned!`,`Extra damage, quick!`,1.5),this.hud.alert(``),this.sound.stomp(1.2),this.sound.gift(),this.stage.jolt(.6),r.feathers(n.middle(new H),r5.boss,40,13,2.6),this.payBonus(n.headAt(i5),50,`gold`,`INTERRUPTED`);break;case`pie`:this.round.hearts<this.round.maxHearts&&this.dropGift(`pie`);break;case`dead`:this.round.bossBeaten(),this.slowTime=1.6,this.music.play(null),this.hud.alert(``);for(let e of[...this.birds])r.feathers(e.bodyAt(new H),r5[e.kind],14,6),this.remove(e);for(let e of this.missiles)e.dead=!0}}bossDies(e){let{body:t}=this.boss,{effects:n}=this.stage,r=this.deathClock;this.deathClock+=e;let i=e=>r<e&&this.deathClock>=e,a=t.middle(new H);if(this.deathClock<3.4&&this.rng()<e*6){let e=a.clone().add(i5.set(T0(this.rng,-4,4),T0(this.rng,-4,6),T0(this.rng,0,4)));n.explosion(e,T0(this.rng,1.5,3.5),[`#ffb03a`,`#ff5a2a`,`#fff0b0`]),n.feathers(e,r5.boss,14,9,2.4),this.sound.explosion(.7),this.stage.jolt(.3)}if(i(.05)&&this.sound.roar(),i(3.4)){for(let e=0;e<4;e++)n.explosion(a.clone().add(i5.set(T0(this.rng,-4,4),T0(this.rng,-3,5),2)),9,[`#fff0b0`,`#ffb03a`,`#ff5a2a`]);n.feathers(a,r5.boss,260,24,2.8),n.ring(i5.set(t.at.x,.4,t.at.z),60,`#ffe0a0`,1.2),t.model.root.visible=!1,this.sound.explosion(1.8),this.stage.jolt(1.4),this.stage.sky.fury=0,this.feel(`finale`)}i(4.4)&&this.serveFeast(t.at),this.deathClock>4.4&&this.dropFeast(e),i(5.6)&&(this.sound.fanfare(),this.music.intensity=.4,this.music.play(`victory`),this.say(`Christmas is saved!`,`That should do for the sandwiches too`,5)),this.deathClock>5.6&&this.rng()<e*3.2&&this.firework()}firework(e=26){let{effects:t}=this.stage,n=new H(T0(this.rng,-20,20),T0(this.rng,11,24),T0(this.rng,-e-18,-e)),r=E0(this.rng,[`#ff4a5a`,`#ffd84a`,`#4ae08a`,`#5ab4ff`,`#ff7ae0`]);t.burst(n,[r,`#ffffff`],70,13,.55,1.3),t.light(n,r,90,4),this.sound.firework(this.side(n))}feast=null;serveFeast(e){let t=new K(this.stage.effects.roastGeometry,this.stage.effects.roastMaterial);t.scale.setScalar(11),t.castShadow=!0,t.position.set(e.x*.4,48,e.z+2),this.stage.scene.add(t),this.feast={mesh:t,speed:0}}dropFeast(e){let{feast:t}=this;if(!(!t||(t.mesh.rotation.y+=e*.35,t.mesh.position.y<=3.8&&Math.abs(t.speed)<1.5))&&(t.speed-=52*e,t.mesh.position.y+=t.speed*e,t.mesh.position.y<3.8)){if(t.mesh.position.y=3.8,t.speed<-10){this.sound.stomp(1.5),this.stage.jolt(1.2),this.stage.effects.ring(i5.set(t.mesh.position.x,.4,t.mesh.position.z),34,`#ffffff`,.8);for(let e=0;e<24;e++)this.stage.effects.splash(i5.set(t.mesh.position.x+T0(this.rng,-8,8),.2,t.mesh.position.z+T0(this.rng,-2,9)))}t.speed*=-.3}}get bossHealth(){return this.boss?this.boss.brain.hp/ux:null}chatter(e){if(this.gobbleWait-=e,this.gobbleWait>0||!this.birds.length||this.round.outcome!==`playing`)return;this.gobbleWait=T0(this.rng,1.2,3.4);let t=E0(this.rng,this.birds);if(!t.hidden){let e=t.kind===`chick`?2.1:1/t.spec.scale,n=.12+1.6/Math.max(6,t.distance);this.rng()<.35?this.sound.cluck(e,n,this.side(t.at)):this.sound.gobble(e,n,this.side(t.at))}this.stage.place.train?.running&&this.rng()<.12&&this.sound.whistle()}warnings(){let e=Math.ceil(this.round.timeLeft);e<=10&&e>0&&e<this.tickSecond&&this.round.outcome===`playing`&&this.sound.tick(),this.tickSecond=e}side(e){return Math.sin(Math.atan2(e.x,-e.z)+this.stage.yaw)*.85}threats(){let e=B.degToRad(this.stage.camera.fov/2),t=Math.atan(Math.tan(e)*this.stage.camera.aspect),n=[],r=(e,r)=>{let i=Math.atan2(e.x,-e.z)+this.stage.yaw;Math.abs(i)>t*.96&&n.push({angle:i,urgent:r})};for(let e of this.birds)!e.hidden&&o8(e.kind)&&r(e.at,e.distance<11||e.mood===`dive`||e.mood===`aim`||e.mooning);for(let e of this.missiles)!e.friendly&&e.kind!==`egg`&&r(e.at,e.kind!==`gift`);if(!n.length&&this.birds.length&&!this.boss){let e=this.birds.some(e=>!e.hidden&&Math.abs(Math.atan2(e.at.x,-e.at.z)+this.stage.yaw)<t),n=this.birds.filter(e=>!e.hidden).sort((e,t)=>e.distance-t.distance)[0];!e&&n&&r(n.at,!1)}return n}wrapUp(e){let t=this.ending===0;if(this.ending+=e,t){if(this.weapon.scoped=!1,this.round.outcome===`won`&&!this.boss){if(this.level.finale){this.stage.place.strike(),this.sound.midnight(),this.say(`Happy New Year!`,`And not a turkey left in the county`,7);for(let e of[...this.birds])this.stage.effects.feathers(e.bodyAt(new H),r5[e.kind],14,6),this.remove(e);for(let e of this.missiles)e.dead=!0;this.gazing=!0}else this.say(`Dinner is served!`,`${this.level.feeds[0].toUpperCase()}${this.level.feeds.slice(1)} will be fed`,2.4);this.sound.fanfare();for(let e of this.birds)e.startle()}this.round.outcome===`time`&&this.say(`Out of time`,`${this.level.quota-this.round.dinners} short`,2.4),this.round.outcome===`hearts`&&this.say(this.level.endless?`Overrun!`:`Gobbled!`,`The turkeys win this one`,2.4),this.round.outcome!==`won`&&(this.music.play(null),this.sound.lose())}if(this.gazing){let t=1-Math.exp(-e*2.5);this.stage.yaw-=this.stage.yaw*t,this.stage.pitch+=(.24-this.stage.pitch)*t}this.ending>(this.round.outcome===`won`?this.boss?14:this.level.finale?9:2.5:2.5)&&this.stage.effects.mushroom.glow<=0&&(this.finished=!0)}dispose(){for(let e of[...this.birds])this.remove(e);for(let e of this.missiles)e.dispose();for(let e of this.debris)e.mesh.removeFromParent();this.feast?.mesh.removeFromParent(),this.bomb?.mesh.removeFromParent(),this.stage.calm(),this.boss?.body.dispose(),this.weapon.dispose(),this.sound.spin(0),this.sound.hush(`reload`),this.stage.zoom=1,this.stage.sky.fury=0,this.hud.end()}},d5=230,f5=11,p5=class{surface;controls;trigger=!1;active=!1;fingers=new Map;constructor(e,t){this.surface=e,this.controls=t,e.addEventListener(`pointerdown`,e=>this.down(e,!1)),e.addEventListener(`mousedown`,e=>{this.active&&document.pointerLockElement&&(e.button===2&&this.controls.scope(),e.button===0&&(this.trigger=!0))}),addEventListener(`mouseup`,e=>{e.button===0&&document.pointerLockElement&&(this.trigger=!1)}),addEventListener(`pointermove`,e=>this.move(e)),addEventListener(`pointerup`,e=>this.up(e,!0)),addEventListener(`pointercancel`,e=>this.up(e,!1)),addEventListener(`blur`,()=>this.release()),addEventListener(`keydown`,e=>this.key(e,!0)),addEventListener(`keyup`,e=>this.key(e,!1)),document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&this.active&&(this.release(),this.controls.pause())});for(let t of[`touchstart`,`touchmove`,`gesturestart`,`contextmenu`,`dblclick`])e.addEventListener(t,e=>e.preventDefault(),{passive:!1})}bindFire(e){e.addEventListener(`pointerdown`,e=>{e.stopPropagation(),e.preventDefault(),this.down(e,!0)});for(let t of[`touchstart`,`contextmenu`])e.addEventListener(t,e=>e.preventDefault(),{passive:!1})}release(){this.fingers.clear(),this.trigger=!1}freeMouse(){document.pointerLockElement&&document.exitPointerLock()}down(e,t){if(this.active){if(e.pointerType===`mouse`&&!t){if(document.pointerLockElement)return;this.surface.requestPointerLock&&Promise.resolve(this.surface.requestPointerLock()).catch(()=>void 0)}this.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,at:performance.now(),fire:t}),t&&(this.trigger=!0)}}move(e){if(!this.active)return;if(document.pointerLockElement){this.controls.look(e.movementX,e.movementY,!1);return}let t=this.fingers.get(e.pointerId);t&&(this.controls.look(e.clientX-t.x,e.clientY-t.y,!0),t.x=e.clientX,t.y=e.clientY)}up(e,t){let n=this.fingers.get(e.pointerId);if(!n||(this.fingers.delete(e.pointerId),document.pointerLockElement))return;[...this.fingers.values()].some(e=>e.fire)||(this.trigger=!1);let r=Math.hypot(e.clientX-n.startX,e.clientY-n.startY)<f5;t&&this.active&&!n.fire&&r&&performance.now()-n.at<d5&&this.controls.tapShot(e.clientX,e.clientY)}key(e,t){this.active&&(e.code===`Space`&&(this.trigger=t,e.preventDefault()),t&&!e.repeat&&(e.code===`KeyR`&&this.controls.reload(),(e.code===`KeyQ`||e.code===`Tab`)&&(this.controls.swap(),e.preventDefault()),e.code===`KeyE`&&this.controls.scope(),e.code===`KeyG`&&this.controls.grenade(),e.code===`KeyB`&&this.controls.bomb(),e.code===`Escape`||e.code===`KeyP`)&&this.controls.pause())}},m5=`cold-turkey-save`,h5=[`graveyard`,`blizzard`,`fortress`],g5=e=>e.boss?`boss`:e.finale?`midnight`:h5.includes(e.place)?`dark`:e.id%2?`jolly`:`hall`,_5=e=>e in rv,v5=e=>_5(e)?l4(e).root:e===`grenade`?f2??=new K(d2(),new gd({vertexColors:!0,metalness:.3,roughness:.36,side:2})):c2(),y5=class{fade;save=function(){try{return yy(localStorage.getItem(m5))}catch{return yy(null)}}();stage;sound=new oy;music=new C0(this.sound);hud;input;screens;hunt=null;paused=!1;extras=[];shownGun=null;last=0;buzz=new ox;bank=null;starting=0;constructor(e,t,n){this.fade=n,this.stage=new r8(e),this.input=new p5(e,{look:(e,t,n)=>this.hunt?.look(e,t,n),tapShot:(e,t)=>this.hunt?.tapShot(e,t),reload:()=>this.hunt?.weapon.reload(),swap:()=>this.hunt?.weapon.swap(),scope:()=>this.hunt?.weapon.toggleScope(),grenade:()=>this.throwGrenade(),bomb:()=>{this.paused||this.hunt?.pressBomb()},pause:()=>this.pause()}),this.hud=new h8(t,this.stage,this.input,{pause:()=>this.pause(),swap:()=>this.hunt?.weapon.swap(),reload:()=>this.hunt?.weapon.reload(),scope:()=>this.hunt?.weapon.toggleScope(),grenade:()=>this.throwGrenade(),bomb:()=>{this.paused||this.hunt?.pressBomb()}});let r=document.createElement(`div`);t.append(r),this.screens=new w8(r,this),this.applySettings();for(let e of[`pointerdown`,`pointerup`,`touchend`,`keydown`])addEventListener(e,t=>this.sound.wake(e!==`pointerdown`||t.pointerType===`mouse`),{capture:!0});document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.pause(),this.sound.rest(),this.buzz.stop()):this.sound.context&&this.sound.wake(!1)}),this.stage.onLost=()=>{this.pause(),this.sound.distrust()},this.showcase(),this.title(),this.fade.classList.add(`clear`),requestAnimationFrame(e=>this.frame(e))}store(){try{localStorage.setItem(m5,JSON.stringify(this.save))}catch{}}applySettings(){let{sound:e,music:t,vibration:n}=this.save.settings,r=e&&!this.sound.enabled;this.sound.enabled=e,(r||t&&!this.music.enabled)&&this.sound.renew().then(()=>{r&&this.sound.click()}),this.sound.enabled||this.sound.hush(),this.music.enabled=t;let i=n&&!this.buzz.enabled;this.buzz.enabled=n,i&&this.buzz.feel(`test`),n||this.buzz.stop(),this.hud.leftFire=this.save.settings.leftFire,this.hunt&&(this.hunt.weapon.leftHanded=this.save.settings.leftFire,this.hunt.weapon.animate(0,this.stage.camera.aspect,0,0))}title(){this.leaveHunt(),this.music.play(`menu`),this.screens.title()}calendar(){this.sound.hush(`bells`),this.leaveHunt(),this.music.play(`menu`),this.screens.calendar()}shop(e){this.leaveHunt(),this.music.play(`menu`),this.screens.shop(e)}brief(e){this.leaveHunt(),this.screens.brief(e)}showcase(){this.stage.setPlace(`village`);let e=w0(12),t={place:this.stage.place,rng:e,speedScale:.7,bite:()=>!1,throwAt:()=>void 0,smoke:()=>void 0,crash:()=>void 0,gobble:()=>void 0,mayAttack:()=>!1};for(let[e,n,r]of[[`bronze`,-1.6,-7],[`golden`,9,-14],[`bronze`,2.6,-9.5],[`tinhead`,-4.5,-12],[`bronze`,4,-14],[`flyer`,-9,-15]]){let i=new rx(e,t,1);i.at.set(n,e===`flyer`?4:0,r),i.mood=e===`flyer`?`fly`:`potter`,this.extras.push(i),this.stage.scene.add(i.model.root)}this.stage.director=(e,t)=>{this.shownGun?(e.position.set(0,e8,0),e.rotation.set(.12,0,0)):(e.position.set(Math.sin(t*.11)*2.4,1.5+Math.sin(t*.17)*.25,.4),e.lookAt(Math.sin(t*.09)*1.5,2.1,-16))}}showGun(e){if(this.shownGun===e||(this.shownGun&&(v5(this.shownGun).removeFromParent(),_5(this.shownGun)&&d4(l4(this.shownGun),!0)),this.shownGun=e,!e))return;_5(e)&&d4(l4(e),!1);let t=v5(e);t.visible=!0,this.stage.camera.add(t)}turnGun(e){if(!this.shownGun)return;let t=v5(this.shownGun),n=document.querySelector(`.window`)?.getBoundingClientRect();if(!n)return;let{camera:r}=this.stage,i=3*Math.tan(B.degToRad(r.fov/2))/innerHeight;t.position.set((n.left+n.width/2-innerWidth/2)*i,(innerHeight/2-n.top-n.height/2)*i-.03,-1.5),t.rotation.set(Math.sin(e*.8)*.1+.12,e*.75+1.2,0);let a={grenade:1.25,bomb:.8}[this.shownGun];t.scale.setScalar(a?Math.min(a,n.height*i*a,n.width*i*a):Math.min(1,n.width*i*.68,n.height*i*1.7))}play(e){this.starting||=(this.music.play(null),this.sound.renew(),this.fade.classList.remove(`clear`),window.setTimeout(()=>{this.screens.clear(),this.leaveHunt();for(let e of this.extras)e.dispose();this.extras=[],this.stage.place.id!==e.place&&this.stage.setPlace(e.place),this.hud.fresh=e.introduces&&!this.save.stars[e.id]?e.introduces:null,this.hunt=new u5(this.stage,this.sound,this.music,this.hud,e,this.save,(e,t)=>this.buzz.feel(e,t)),this.bank=new sy(this.save,e),this.paused=!1,this.input.active=!0,this.stage.resetMeasure(),this.music.intensity=dy(e),this.music.play(g5(e)),this.fade.classList.add(`clear`),document.hidden&&this.pause()},320))}throwGrenade(){!this.paused&&this.hunt?.throwGrenade()&&this.store()}pause(){this.hunt&&!this.paused&&this.hunt.round.outcome===`playing`&&(this.paused=!0,this.hunt.disarmBomb(),this.settle(),this.input.active=!1,this.input.release(),this.input.freeMouse(),this.music.play(null),this.sound.hush(),this.buzz.stop(),this.screens.pause(this.hunt.level))}resume(){if(!this.hunt)return;this.screens.clear(),this.paused=!1,this.input.active=!0,this.stage.resetMeasure(),this.music.play(g5(this.hunt.level));let{weapon:e}=this.hunt;e.reloadProgress!==null&&this.sound.reload(e.gun.id,e.stats.reload,e.reloadProgress)}settle(){this.hunt&&this.bank&&(this.bank.settle(this.hunt.round.result()),this.store())}leaveHunt(){clearTimeout(this.starting),this.starting=0,this.fade.classList.add(`clear`),this.settle(),this.bank=null,this.input.active=!1,this.input.release(),this.input.freeMouse(),this.hunt?.dispose(),this.hunt=null,this.paused=!1,this.stage.director||(this.stage.director=(e,t)=>{e.position.set(0,e8,0),e.rotation.set(this.shownGun?.12:.05,this.shownGun?0:Math.sin(t*.12)*.35,0)})}finish(e){let{level:t}=e,n=e.round.result();this.leaveHunt();let r=this.save.cash-n.earned-n.bonus;(t.boss||t.finale)&&n.outcome===`won`?this.screens.ending(t,n):(this.music.play(`menu`),this.screens.results(t,n,r))}frame(e){requestAnimationFrame(e=>this.frame(e));let t=Math.min(.5,(e-this.last)/1e3||.016);this.last=e,this.step(t)}step(e){let t=Math.min(e,.05);if(this.hunt&&!this.paused){let{round:e}=this.hunt,n=e.outcome,{bombs:r}=this.save;this.hunt.update(t,this.input.trigger),e.outcome!==n&&this.settle(),this.save.bombs!==r&&this.store(),this.hunt.finished&&this.finish(this.hunt)}for(let e of this.extras)e.update(t);this.turnGun(this.stage.time),this.stage.render(this.paused?0:t),this.hud.float(this.paused?0:t),!this.paused&&!this.stage.effects.exploding&&this.stage.measure(e)}},b5=document.getElementById(`fade`),x5=()=>{try{let e=new y5(document.getElementById(`view`),document.getElementById(`ui`),b5);Object.assign(window,{game:e})}catch(e){console.error(e),b5.innerHTML=`<p style="color:#fff;padding:30px;text-align:center;font:600 18px system-ui">This phone or browser cannot show 3D graphics, so the game cannot start. Try an up-to-date Safari or Chrome.</p>`}};Promise.race([Promise.all([document.fonts.load(`20px "Luckiest Guy"`),document.fonts.load(`600 16px "Baloo 2 Variable"`)]),new Promise(e=>setTimeout(e,1500))]).then(()=>requestAnimationFrame(x5),x5),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./offline.js`).catch(()=>void 0);