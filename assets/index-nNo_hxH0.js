(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fl="170",Au=0,ic=1,Ru=2,Eh=1,Th=2,Hn=3,gi=0,Xe=1,wn=2,hi=0,ys=1,sc=2,rc=3,ac=4,Cu=5,Ii=100,Pu=101,Du=102,Lu=103,Iu=104,Uu=200,zu=201,ku=202,Nu=203,go=204,_o=205,Fu=206,Bu=207,Ou=208,Hu=209,Gu=210,Vu=211,Wu=212,Xu=213,$u=214,xo=0,vo=1,Mo=2,ws=3,yo=4,bo=5,So=6,wo=7,Ah=0,qu=1,Yu=2,ui=0,Ku=1,Zu=2,ju=3,Rh=4,Ju=5,Qu=6,td=7,Ch=300,Es=301,Ts=302,Eo=303,To=304,fa=306,Ao=1e3,Ni=1001,Ro=1002,Je=1003,ed=1004,_r=1005,Rn=1006,Ra=1007,Fi=1008,Zn=1009,Ph=1010,Dh=1011,or=1012,pl=1013,Oi=1014,Cn=1015,hr=1016,ml=1017,gl=1018,As=1020,Lh=35902,Ih=1021,Uh=1022,_n=1023,zh=1024,kh=1025,bs=1026,Rs=1027,_l=1028,xl=1029,Nh=1030,vl=1031,Ml=1033,Wr=33776,Xr=33777,$r=33778,qr=33779,Co=35840,Po=35841,Do=35842,Lo=35843,Io=36196,Uo=37492,zo=37496,ko=37808,No=37809,Fo=37810,Bo=37811,Oo=37812,Ho=37813,Go=37814,Vo=37815,Wo=37816,Xo=37817,$o=37818,qo=37819,Yo=37820,Ko=37821,Yr=36492,Zo=36494,jo=36495,Fh=36283,Jo=36284,Qo=36285,tl=36286,nd=3200,id=3201,Bh=0,sd=1,oi="",Ce="srgb",Ps="srgb-linear",pa="linear",ne="srgb",Zi=7680,oc=519,rd=512,ad=513,od=514,Oh=515,ld=516,cd=517,hd=518,ud=519,el=35044,lc="300 es",Xn=2e3,ea=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ca=Math.PI/180,nl=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function dd(i,t){return(i%t+t)%t}function Pa(i,t,e){return(1-e)*i+e*t}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,s,r,a,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],_=n[8],x=s[0],m=s[3],u=s[6],M=s[1],v=s[4],g=s[7],R=s[2],T=s[5],E=s[8];return r[0]=a*x+o*M+l*R,r[3]=a*m+o*v+l*T,r[6]=a*u+o*g+l*E,r[1]=c*x+h*M+d*R,r[4]=c*m+h*v+d*T,r[7]=c*u+h*g+d*E,r[2]=f*x+p*M+_*R,r[5]=f*m+p*v+_*T,r[8]=f*u+p*g+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Bt;function Hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){const i=na("canvas");return i.style.display="block",i}const cc={};function Zs(i){i in cc||(cc[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const hc=[.64,.33,.3,.6,.15,.06],uc=[.2126,.7152,.0722],dc=[.3127,.329],fc=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ps]:{primaries:hc,whitePoint:dc,transfer:pa,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:uc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:hc,whitePoint:dc,transfer:ne,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:uc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let ji;class _d{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=na("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xd=0;class Gh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_d.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class ze extends Ds{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Ni,s=Ni,r=Rn,a=Fi,o=_n,l=Zn,c=ze.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=di(),this.name="",this.source=new Gh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ao:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ao:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Ch;ze.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],_=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,g=(p+1)/2,R=(u+1)/2,T=(h+f)/4,E=(d+x)/4,A=(_+m)/4;return v>g&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):g>R?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=T/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(d-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Md extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yd extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==f||c!==p||h!==_){let m=1-o;const u=l*f+c*p+h*_+d*x,M=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const R=Math.sqrt(v),T=Math.atan2(R,u*M);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const g=o*M;if(l=l*m+f*g,c=c*m+p*g,h=h*m+_*g,d=d*m+x*g,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*p-c*f,t[e+1]=l*_+h*f+c*d-o*p,t[e+2]=c*_+h*p+o*f-l*d,t[e+3]=h*_-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"YXZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"ZXY":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"ZYX":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"YZX":this._x=f*h*d+c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d-f*p*_;break;case"XZY":this._x=f*h*d-c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new k,mc=new ur;class Xi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),vr.subVectors(this.max,Ns),Ji.subVectors(t.a,Ns),Qi.subVectors(t.b,Ns),ts.subVectors(t.c,Ns),ti.subVectors(Qi,Ji),ei.subVectors(ts,Qi),wi.subVectors(Ji,ts);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-wi.z,wi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,wi.z,0,-wi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-wi.y,wi.x,0];return!Ua(e,Ji,Qi,ts,vr)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,Ji,Qi,ts,vr))?!1:(Mr.crossVectors(ti,ei),e=[Mr.x,Mr.y,Mr.z],Ua(e,Ji,Qi,ts,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new k,new k,new k,new k,new k,new k,new k,new k],pn=new k,xr=new Xi,Ji=new k,Qi=new k,ts=new k,ti=new k,ei=new k,wi=new k,Ns=new k,vr=new k,Mr=new k,Ei=new k;function Ua(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);const o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bd=new Xi,Fs=new k,za=new k;class dr{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(za)),this.expandByPoint(Fs.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new k,ka=new k,yr=new k,ni=new k,Na=new k,br=new k,Fa=new k;class Sd{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(ka);const r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=ni.dot(this.direction),l=-ni.dot(yr),c=ni.lengthSq(),h=Math.abs(1-a*a);let d,f,p,_;if(h>0)if(d=a*l-o,f=a*o-l,_=r*h,d>=0)if(f>=-_)if(f<=_){const x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ka).addScaledVector(yr,f),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Na.subVectors(e,t),br.subVectors(n,t),Fa.crossVectors(Na,br);let a=this.direction.dot(Fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(br.crossVectors(ni,br));if(l<0)return null;const c=o*this.direction.dot(Na.cross(ni));if(c<0||l+c>a)return null;const h=-o*ni.dot(Fa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,a,o,l,c,h,d,f,p,_,x,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,p,_,x,m)}set(t,e,n,s,r,a,o,l,c,h,d,f,p,_,x,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=_,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+_*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*d,_=c*h,x=c*d;e[0]=f+x*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*d,_=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*d,_=o*h,x=o*d;e[0]=l*h,e[4]=_*c-p,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=_*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+_,e[10]=f-x*d}else if(t.order==="XZY"){const f=a*l,p=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ed)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),ii.crossVectors(n,qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),ii.crossVectors(n,qe)),ii.normalize(),Sr.crossVectors(qe,ii),s[0]=ii.x,s[4]=Sr.x,s[8]=qe.x,s[1]=ii.y,s[5]=Sr.y,s[9]=qe.y,s[2]=ii.z,s[6]=Sr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],_=n[2],x=n[6],m=n[10],u=n[14],M=n[3],v=n[7],g=n[11],R=n[15],T=s[0],E=s[4],A=s[8],y=s[12],b=s[1],P=s[5],F=s[9],B=s[13],q=s[2],K=s[6],G=s[10],X=s[14],O=s[3],tt=s[7],lt=s[11],pt=s[15];return r[0]=a*T+o*b+l*q+c*O,r[4]=a*E+o*P+l*K+c*tt,r[8]=a*A+o*F+l*G+c*lt,r[12]=a*y+o*B+l*X+c*pt,r[1]=h*T+d*b+f*q+p*O,r[5]=h*E+d*P+f*K+p*tt,r[9]=h*A+d*F+f*G+p*lt,r[13]=h*y+d*B+f*X+p*pt,r[2]=_*T+x*b+m*q+u*O,r[6]=_*E+x*P+m*K+u*tt,r[10]=_*A+x*F+m*G+u*lt,r[14]=_*y+x*B+m*X+u*pt,r[3]=M*T+v*b+g*q+R*O,r[7]=M*E+v*P+g*K+R*tt,r[11]=M*A+v*F+g*G+R*lt,r[15]=M*y+v*B+g*X+R*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],_=t[3],x=t[7],m=t[11],u=t[15];return _*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*p-n*l*p)+x*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],_=t[12],x=t[13],m=t[14],u=t[15],M=d*m*c-x*f*c+x*l*p-o*m*p-d*l*u+o*f*u,v=_*f*c-h*m*c-_*l*p+a*m*p+h*l*u-a*f*u,g=h*x*c-_*d*c+_*o*p-a*x*p-h*o*u+a*d*u,R=_*d*l-h*x*l-_*o*f+a*x*f+h*o*m-a*d*m,T=e*M+n*v+s*g+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=M*E,t[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*E,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*u+n*l*u)*E,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*p-n*l*p)*E,t[4]=v*E,t[5]=(h*m*r-_*f*r+_*s*p-e*m*p-h*s*u+e*f*u)*E,t[6]=(_*l*r-a*m*r-_*s*c+e*m*c+a*s*u-e*l*u)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*E,t[8]=g*E,t[9]=(_*d*r-h*x*r-_*n*p+e*x*p+h*n*u-e*d*u)*E,t[10]=(a*x*r-_*o*r+_*n*c-e*x*c-a*n*u+e*o*u)*E,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*E,t[12]=R*E,t[13]=(h*x*s-_*d*s+_*n*f-e*x*f-h*n*m+e*d*m)*E,t[14]=(_*o*s-a*x*s-_*n*l+e*x*l+a*n*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,_=r*d,x=a*h,m=a*d,u=o*d,M=l*c,v=l*h,g=l*d,R=n.x,T=n.y,E=n.z;return s[0]=(1-(x+u))*R,s[1]=(p+g)*R,s[2]=(_-v)*R,s[3]=0,s[4]=(p-g)*T,s[5]=(1-(f+u))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(_+v)*E,s[9]=(m-M)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/a,d=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Xn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,_;if(o===Xn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ea)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*c,p=(n+s)*h;let _,x;if(o===Xn)_=(a+r)*d,x=-2*d;else if(o===ea)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new k,mn=new re,wd=new k(0,0,0),Ed=new k(1,1,1),ii=new k,Sr=new k,qe=new k,gc=new re,_c=new ur;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Td=0;const xc=new k,ns=new ur,kn=new re,wr=new k,Bs=new k,Ad=new k,Rd=new ur,vc=new k(1,0,0),Mc=new k(0,1,0),yc=new k(0,0,1),bc={type:"added"},Cd={type:"removed"},is={type:"childadded",child:null},Ba={type:"childremoved",child:null};class Se extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new k,e=new Dn,n=new ur,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Bt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Bs,wr,this.up):kn.lookAt(wr,Bs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(kn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new k(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new k,Nn=new k,Oa=new k,Fn=new k,ss=new k,rs=new k,Sc=new k,Ha=new k,Ga=new k,Va=new k,Wa=new se,Xa=new se,$a=new se;class cn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Nn.subVectors(n,e),Oa.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Nn),l=gn.dot(Oa),c=Nn.dot(Nn),h=Nn.dot(Oa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wa.setScalar(0),Xa.setScalar(0),$a.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Nn.subVectors(t,e),gn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),Ha.subVectors(t,n);const l=ss.dot(Ha),c=rs.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,s);const h=ss.dot(Ga),d=rs.dot(Ga);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);Va.subVectors(t,r);const p=ss.dot(Va),_=rs.dot(Va);if(_>=0&&p<=_)return e.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(rs,o);const m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return Sc.subVectors(r,s),o=(d-h)/(d-h+(p-_)),e.copy(s).addScaledVector(Sc,o);const u=1/(m+x+f);return a=x*u,o=f*u,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Er={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=dd(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Zt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(He(Ie.r*255,0,255))*65536+Math.round(He(Ie.g*255,0,255))*256+Math.round(He(Ie.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Ce){Zt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Er);const n=Pa(si.h,Er.h,e),s=Pa(si.s,Er.s,e),r=Pa(si.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new At;At.NAMES=Xh;let Pd=0;class Ls extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=di(),this.name="",this.blending=ys,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $i extends Ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new k,Tr=new zt;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=En(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=En(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=En(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=En(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}}class $h extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qh extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Dd=0;const nn=new re,Ya=new Se,as=new k,Ye=new Xi,Os=new Xi,Re=new k;class Fe extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hh(t)?qh:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Ye.min,Os.min),Ye.expandByPoint(Re),Re.addVectors(Ye.max,Os.max),Ye.expandByPoint(Re)):(Ye.expandByPoint(Os.min),Ye.expandByPoint(Os.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Re.add(as)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new k,l[A]=new k;const c=new k,h=new k,d=new k,f=new zt,p=new zt,_=new zt,x=new k,m=new k;function u(A,y,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,b),h.sub(c),d.sub(c),p.sub(f),_.sub(f);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),o[A].add(x),o[y].add(x),o[b].add(x),l[A].add(m),l[y].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,y=M.length;A<y;++A){const b=M[A],P=b.start,F=b.count;for(let B=P,q=P+F;B<q;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new k,g=new k,R=new k,T=new k;function E(A){R.fromBufferAttribute(s,A),T.copy(R);const y=o[A];v.copy(y),v.sub(R.multiplyScalar(R.dot(y))).normalize(),g.crossVectors(T,y);const P=g.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,y=M.length;A<y;++A){const b=M[A],P=b.start,F=b.count;for(let B=P,q=P+F;B<q;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let u=0;u<h;u++)f[_++]=c[p++]}return new hn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new re,Ti=new Sd,Ar=new dr,Ec=new k,Rr=new k,Cr=new k,Pr=new k,Ka=new k,Dr=new k,Tc=new k,Lr=new k;class Vt extends Se{constructor(t=new Fe,e=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Ka.fromBufferAttribute(d,t),a?Dr.addScaledVector(Ka,h):Dr.addScaledVector(Ka.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Ar.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ar,Ec)===null||Ti.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(wc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const m=f[_],u=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let g=M,R=v;g<R;g+=3){const T=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);s=Ir(this,u,t,n,c,h,d,T,E,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){const M=o.getX(m),v=o.getX(m+1),g=o.getX(m+2);s=Ir(this,a,t,n,c,h,d,M,v,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const m=f[_],u=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let g=M,R=v;g<R;g+=3){const T=g,E=g+1,A=g+2;s=Ir(this,u,t,n,c,h,d,T,E,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){const M=m,v=m+1,g=m+2;s=Ir(this,a,t,n,c,h,d,M,v,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ld(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:i}}function Ir(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Rr),i.getVertexPosition(l,Cr),i.getVertexPosition(c,Pr);const h=Ld(i,t,e,n,Rr,Cr,Pr,Tc);if(h){const d=new k;cn.getBarycoord(Tc,Rr,Cr,Pr,d),s&&(h.uv=cn.getInterpolatedAttribute(s,o,l,c,d,new zt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,l,c,d,new zt)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};cn.getNormal(Rr,Cr,Pr,f.normal),h.face=f,h.barycoord=d}return h}class vi extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function _(x,m,u,M,v,g,R,T,E,A,y){const b=g/E,P=R/A,F=g/2,B=R/2,q=T/2,K=E+1,G=A+1;let X=0,O=0;const tt=new k;for(let lt=0;lt<G;lt++){const pt=lt*P-B;for(let Ot=0;Ot<K;Ot++){const Jt=Ot*b-F;tt[x]=Jt*M,tt[m]=pt*v,tt[u]=q,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[u]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(Ot/E),d.push(1-lt/A),X+=1}}for(let lt=0;lt<A;lt++)for(let pt=0;pt<E;pt++){const Ot=f+pt+K*lt,Jt=f+pt+K*(lt+1),Z=f+(pt+1)+K*(lt+1),at=f+(pt+1)+K*lt;l.push(Ot,Jt,at),l.push(Jt,Z,at),O+=6}o.addGroup(p,O,y),p+=O,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function Id(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Ud={clone:Cs,merge:Ne};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new k,Ac=new zt,Rc=new zt;class on extends Kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Rc),e.subVectors(Rc,Ac)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,ls=1;class Nd extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(os,ls,t,e);s.layers=this.layers,this.add(s);const r=new on(os,ls,t,e);r.layers=this.layers,this.add(r);const a=new on(os,ls,t,e);a.layers=this.layers,this.add(a);const o=new on(os,ls,t,e);o.layers=this.layers,this.add(o);const l=new on(os,ls,t,e);l.layers=this.layers,this.add(l);const c=new on(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Zh extends ze{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fd extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:hi});r.uniforms.tEquirect.value=e;const a=new Vt(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Rn),new Nd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Za=new k,Bd=new k,Od=new Bt;class Pi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Za.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new dr,Ur=new k;class yl{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],_=s[9],x=s[10],m=s[11],u=s[12],M=s[13],v=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,m-p,g-u).normalize(),n[1].setComponents(l+r,f+c,m+p,g+u).normalize(),n[2].setComponents(l+a,f+h,m+_,g+M).normalize(),n[3].setComponents(l-a,f-h,m-_,g-M).normalize(),n[4].setComponents(l-o,f-d,m-x,g-v).normalize(),e===Xn)n[5].setComponents(l+o,f+d,m+x,g+v).normalize();else if(e===ea)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hd(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){const _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){const x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class ma extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,p=[],_=[],x=[],m=[];for(let u=0;u<h;u++){const M=u*f-a;for(let v=0;v<c;v++){const g=v*d-r;_.push(g,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<o;M++){const v=M+c*u,g=M+c*(u+1),R=M+1+c*(u+1),T=M+1+c*u;p.push(v,g,T),p.push(g,R,T)}this.setIndex(p),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.width,t.height,t.widthSegments,t.heightSegments)}}var Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,df=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,zf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ap=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zp=`#define DISTANCE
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
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,am=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Gd,alphahash_pars_fragment:Vd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:$d,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Kd,batching_pars_vertex:Zd,batching_vertex:jd,begin_vertex:Jd,beginnormal_vertex:Qd,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:af,clipping_planes_vertex:of,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:hf,color_vertex:uf,common:df,cube_uv_reflection_fragment:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:_f,emissivemap_pars_fragment:xf,colorspace_fragment:vf,colorspace_pars_fragment:Mf,envmap_fragment:yf,envmap_common_pars_fragment:bf,envmap_pars_fragment:Sf,envmap_pars_vertex:wf,envmap_physical_pars_fragment:zf,envmap_vertex:Ef,fog_vertex:Tf,fog_pars_vertex:Af,fog_fragment:Rf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Df,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:If,lights_pars_begin:Uf,lights_toon_fragment:kf,lights_toon_pars_fragment:Nf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Bf,lights_physical_fragment:Of,lights_physical_pars_fragment:Hf,lights_fragment_begin:Gf,lights_fragment_maps:Vf,lights_fragment_end:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:jf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:tp,morphinstance_vertex:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:ap,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:hp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:_p,premultiplied_alpha_fragment:xp,project_vertex:vp,dithering_fragment:Mp,dithering_pars_fragment:yp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Pp,skinnormal_vertex:Dp,specularmap_fragment:Lp,specularmap_pars_fragment:Ip,tonemapping_fragment:Up,tonemapping_pars_fragment:zp,transmission_fragment:kp,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Bp,uv_vertex:Op,worldpos_vertex:Hp,background_vert:Gp,background_frag:Vp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:$p,cube_frag:qp,depth_vert:Yp,depth_frag:Kp,distanceRGBA_vert:Zp,distanceRGBA_frag:jp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:dm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:_m,shadow_vert:xm,shadow_frag:vm,sprite_vert:Mm,sprite_frag:ym},ht={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},bn={basic:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ne([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ne([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ne([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new At(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ne([ht.points,ht.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ne([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ne([ht.common,ht.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ne([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ne([ht.sprite,ht.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ne([ht.common,ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ne([ht.lights,ht.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};bn.physical={uniforms:Ne([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const zr={r:0,b:0,g:0},Ri=new Dn,bm=new re;function Sm(i,t,e,n,s,r,a){const o=new At(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const g=_(M);g===null?u(o,l):g&&g.isColor&&(u(g,1),v=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const g=_(v);g&&(g.isCubeTexture||g.mapping===fa)?(h===void 0&&(h=new Vt(new vi(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Cs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(Ri)),h.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ne,(d!==g||f!==g.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=g,f=g.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Vt(new ma(2,2),new _i({name:"BackgroundMaterial",uniforms:Cs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ne,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||f!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,f=g.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,v){M.getRGB(zr,Yh(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:x,addToRenderList:m}}function wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,P,F,B,q){let K=!1;const G=d(B,F,P);r!==G&&(r=G,c(r.object)),K=p(b,B,F,q),K&&_(b,B,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,g(b,P,F,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,P,F){const B=F.wireframe===!0;let q=n[b.id];q===void 0&&(q={},n[b.id]=q);let K=q[P.id];K===void 0&&(K={},q[P.id]=K);let G=K[B];return G===void 0&&(G=f(l()),K[B]=G),G}function f(b){const P=[],F=[],B=[];for(let q=0;q<e;q++)P[q]=0,F[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:B,object:b,attributes:{},index:null}}function p(b,P,F,B){const q=r.attributes,K=P.attributes;let G=0;const X=F.getAttributes();for(const O in X)if(X[O].location>=0){const lt=q[O];let pt=K[O];if(pt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(b,P,F,B){const q={},K=P.attributes;let G=0;const X=F.getAttributes();for(const O in X)if(X[O].location>=0){let lt=K[O];lt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),q[O]=pt,G++}r.attributes=q,r.attributesNum=G,r.index=B}function x(){const b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function m(b){u(b,0)}function u(b,P){const F=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;F[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),q[b]!==P&&(i.vertexAttribDivisor(b,P),q[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let F=0,B=P.length;F<B;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(b,P,F,B,q,K,G){G===!0?i.vertexAttribIPointer(b,P,F,q,K):i.vertexAttribPointer(b,P,F,B,q,K)}function g(b,P,F,B){x();const q=B.attributes,K=F.getAttributes(),G=P.defaultAttributeValues;for(const X in K){const O=K[X];if(O.location>=0){let tt=q[X];if(tt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){const lt=tt.normalized,pt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;const Jt=Ot.buffer,Z=Ot.type,at=Ot.bytesPerElement,wt=Z===i.INT||Z===i.UNSIGNED_INT||tt.gpuType===pl;if(tt.isInterleavedBufferAttribute){const dt=tt.data,Dt=dt.stride,kt=tt.offset;if(dt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<O.locationSize;Wt++)u(O.location+Wt,dt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Wt=0;Wt<O.locationSize;Wt++)m(O.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Wt=0;Wt<O.locationSize;Wt++)v(O.location+Wt,pt/O.locationSize,Z,lt,Dt*at,(kt+pt/O.locationSize*Wt)*at,wt)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<O.locationSize;dt++)u(O.location+dt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<O.locationSize;dt++)m(O.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let dt=0;dt<O.locationSize;dt++)v(O.location+dt,pt/O.locationSize,Z,lt,pt*at,pt/O.locationSize*dt*at,wt)}}else if(G!==void 0){const lt=G[X];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(O.location,lt);break;case 3:i.vertexAttrib3fv(O.location,lt);break;case 4:i.vertexAttrib4fv(O.location,lt);break;default:i.vertexAttrib1fv(O.location,lt)}}}}M()}function R(){A();for(const b in n){const P=n[b];for(const F in P){const B=P[F];for(const q in B)h(B[q].object),delete B[q];delete P[F]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const F in P){const B=P[F];for(const q in B)h(B[q].object),delete B[q];delete P[F]}delete n[b.id]}function E(b){for(const P in n){const F=n[P];if(F[b.id]===void 0)continue;const B=F[b.id];for(const q in B)h(B[q].object),delete B[q];delete F[b.id]}}function A(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Em(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==_n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const A=E===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:R,maxSamples:T}}function Am(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Pi,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){const _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,v=M*4;let g=u.clippingState||null;l.value=g,g=h(_,f,v,p);for(let R=0;R!==v;++R)g[R]=e[R];u.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,_){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const u=p+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,g=p;v!==x;++v,g+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(m,g),m[g+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rm(i){let t=new WeakMap;function e(a,o){return o===Eo?a.mapping=Es:o===To&&(a.mapping=Ts),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Eo||o===To)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fd(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class bl extends Kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _s=4,Cc=[.125,.215,.35,.446,.526,.582],Ui=20,ja=new bl,Pc=new At;let Ja=null,Qa=0,to=0,eo=!1;const Di=(1+Math.sqrt(5))/2,cs=1/Di,Dc=[new k(-Di,cs,0),new k(Di,cs,0),new k(-cs,0,Di),new k(cs,0,Di),new k(0,Di,-cs),new k(0,Di,cs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:hr,format:_n,colorSpace:Ps,depthBuffer:!1},s=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Pm(r,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,s){const o=new on(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Pc),h.toneMapping=ui,h.autoClear=!1;const p=new $i({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),_=new Vt(new vi,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Pc),x=!0);for(let u=0;u<6;u++){const M=u%3;M===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):M===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const v=this._cubeSize;kr(s,M*v,u>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Es||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;kr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ja)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dc[(s-r-1)%Dc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Vt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const u=[];let M=0;for(let E=0;E<Ui;++E){const A=E/x,y=Math.exp(-A*A/2);u.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<u.length;E++)u[E]=u[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;const g=this._sizeLods[s],R=3*g*(s>v-_s?s-v+_s:0),T=4*(this._cubeSize-g);kr(e,R,T,3*g,2*g),l.setRenderTarget(e),l.render(d,ja)}}function Cm(i){const t=[],e=[],n=[];let s=i;const r=i-_s+1+Cc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_s?l=Cc[a-i+_s-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,x=3,m=2,u=1,M=new Float32Array(x*_*p),v=new Float32Array(m*_*p),g=new Float32Array(u*_*p);for(let T=0;T<p;T++){const E=T%3*2/3-1,A=T>2?0:-1,y=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(y,x*_*T),v.set(f,m*_*T);const b=[T,T,T,T,T,T];g.set(b,u*_*T)}const R=new Fe;R.setAttribute("position",new hn(M,x)),R.setAttribute("uv",new hn(v,m)),R.setAttribute("faceIndex",new hn(g,u)),t.push(R),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pm(i,t,e){const n=new Float32Array(Ui),s=new k(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Uc(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function zc(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Eo||l===To,h=l===Es||l===Ts;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Lc(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Lc(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Im(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)t.update(f[_],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const _ in p){const x=p[_];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,_=d.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let v=0,g=M.length;v<g;v+=3){const R=M[v+0],T=M[v+1],E=M[v+2];f.push(R,T,T,E,E,R)}}else if(_!==void 0){const M=_.array;x=_.version;for(let v=0,g=M.length/3-1;v<g;v+=3){const R=v+0,T=v+1,E=v+2;f.push(R,T,T,E,E,R)}}else return;const m=new(Hh(f)?qh:$h)(f,1);m.version=x;const u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Um(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*a,_),e.update(p,n,_))}function h(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let u=0;u<_;u++)m+=p[u];e.update(m,n,1)}function d(f,p,_,x){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,_);let u=0;for(let M=0;M<_;M++)u+=p[M]*x[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function km(i,t,e){const n=new WeakMap,s=new se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let g=0;_===!0&&(g=1),x===!0&&(g=2),m===!0&&(g=3);let R=o.attributes.position.count*g,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*T*4*d),A=new Vh(E,R,T,d);A.type=Cn,A.needsUpdate=!0;const y=g*4;for(let P=0;P<d;P++){const F=u[P],B=M[P],q=v[P],K=R*T*4*P;for(let G=0;G<F.count;G++){const X=G*y;_===!0&&(s.fromBufferAttribute(F,G),E[K+X+0]=s.x,E[K+X+1]=s.y,E[K+X+2]=s.z,E[K+X+3]=0),x===!0&&(s.fromBufferAttribute(B,G),E[K+X+4]=s.x,E[K+X+5]=s.y,E[K+X+6]=s.z,E[K+X+7]=0),m===!0&&(s.fromBufferAttribute(q,G),E[K+X+8]=s.x,E[K+X+9]=s.y,E[K+X+10]=s.z,E[K+X+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new zt(R,T)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Jh extends ze{constructor(t,e,n,s,r,a,o,l,c,h=bs){if(h!==bs&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=Oi),n===void 0&&h===Rs&&(n=As),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qh=new ze,kc=new Jh(1,1),tu=new Vh,eu=new yd,nu=new Zh,Nc=[],Fc=[],Bc=new Float32Array(16),Oc=new Float32Array(9),Hc=new Float32Array(4);function Is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Nc[s];if(r===void 0&&(r=new Float32Array(s),Nc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Fc[t];e===void 0&&(e=new Int32Array(t),Fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),Ae(e,n)}}function Vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Oc.set(n),i.uniformMatrix3fv(this.addr,!1,Oc),Ae(e,n)}}function Wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Bc.set(n),i.uniformMatrix4fv(this.addr,!1,Bc),Ae(e,n)}}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=Oh,r=kc):r=Qh,e.setTexture2D(t||r,s)}function t0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eu,s)}function e0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nu,s)}function n0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tu,s)}function i0(i){switch(i){case 5126:return Fm;case 35664:return Bm;case 35665:return Om;case 35666:return Hm;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return $m;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Km;case 36294:return Zm;case 36295:return jm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(i,t){i.uniform1fv(this.addr,t)}function r0(i,t){const e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function a0(i,t){const e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function o0(i,t){const e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function l0(i,t){const e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c0(i,t){const e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h0(i,t){const e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u0(i,t){i.uniform1iv(this.addr,t)}function d0(i,t){i.uniform2iv(this.addr,t)}function f0(i,t){i.uniform3iv(this.addr,t)}function p0(i,t){i.uniform4iv(this.addr,t)}function m0(i,t){i.uniform1uiv(this.addr,t)}function g0(i,t){i.uniform2uiv(this.addr,t)}function _0(i,t){i.uniform3uiv(this.addr,t)}function x0(i,t){i.uniform4uiv(this.addr,t)}function v0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qh,r[a])}function M0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eu,r[a])}function y0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nu,r[a])}function b0(i,t,e){const n=this.cache,s=t.length,r=ga(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tu,r[a])}function S0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return b0}}class w0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i0(e.type)}}class E0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S0(e.type)}}class T0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function A0(i,t,e){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(e,c===void 0?new w0(o,i,t):new E0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new T0(o),Gc(e,d)),e=d}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);A0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Vc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const R0=37297;let C0=0;function P0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Wc=new Bt;function D0(i){Zt._getMatrix(Wc,Zt.workingColorSpace,i);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+P0(i.getShaderSource(t),a)}else return s}function L0(i,t){const e=D0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I0(i,t){let e;switch(t){case Ku:e="Linear";break;case Zu:e="Reinhard";break;case ju:e="Cineon";break;case Rh:e="ACESFilmic";break;case Qu:e="AgX";break;case td:e="Neutral";break;case Ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new k;function U0(){Zt.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function k0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function $c(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(F0,O0)}const B0=new Map;function O0(i,t){let e=Gt[t];if(e===void 0){const n=B0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(i){return i.replace(H0,G0)}function G0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function V0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function W0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function X0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function $0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case qu:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function q0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Y0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=V0(e),c=W0(e),h=X0(e),d=$0(e),f=q0(e),p=z0(e),_=k0(r),x=s.createProgram();let m,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(js).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(js).join(`
`),u.length>0&&(u+=`
`)):(m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),u=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ui?I0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),U0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=il(a),a=$c(a,e),a=qc(a,e),o=il(o),o=$c(o,e),o=qc(o,e),a=Yc(a),o=Yc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=M+m+a,g=M+u+o,R=Vc(s,s.VERTEX_SHADER,v),T=Vc(s,s.FRAGMENT_SHADER,g);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(R).trim(),q=s.getShaderInfoLog(T).trim();let K=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{const X=Xc(s,R,"vertex"),O=Xc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+X+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||q==="")&&(G=!1);G&&(P.diagnostics={runnable:K,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:q,prefix:u}})}s.deleteShader(R),s.deleteShader(T),A=new Kr(s,x),y=N0(s,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,R0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}let K0=0;class Z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new j0(t),e.set(t,n)),n}}class j0{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}}function J0(i,t,e,n,s,r,a){const o=new Wh,l=new Z0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,P,F,B){const q=F.fog,K=B.geometry,G=y.isMeshStandardMaterial?F.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),O=X&&X.mapping===fa?X.image.height:null,tt=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pt=lt!==void 0?lt.length:0;let Ot=0;K.morphAttributes.position!==void 0&&(Ot=1),K.morphAttributes.normal!==void 0&&(Ot=2),K.morphAttributes.color!==void 0&&(Ot=3);let Jt,Z,at,wt;if(tt){const ee=bn[tt];Jt=ee.vertexShader,Z=ee.fragmentShader}else Jt=y.vertexShader,Z=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),wt=l.getFragmentShaderID(y);const dt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Wt=B.isBatchedMesh===!0,me=!!y.map,Yt=!!y.matcap,ye=!!X,N=!!y.aoMap,tn=!!y.lightMap,Xt=!!y.bumpMap,$t=!!y.normalMap,Ct=!!y.displacementMap,he=!!y.emissiveMap,Rt=!!y.metalnessMap,C=!!y.roughnessMap,S=y.anisotropy>0,H=y.clearcoat>0,J=y.dispersion>0,et=y.iridescence>0,j=y.sheen>0,Et=y.transmission>0,ft=S&&!!y.anisotropyMap,xt=H&&!!y.clearcoatMap,Kt=H&&!!y.clearcoatNormalMap,it=H&&!!y.clearcoatRoughnessMap,vt=et&&!!y.iridescenceMap,Pt=et&&!!y.iridescenceThicknessMap,It=j&&!!y.sheenColorMap,Mt=j&&!!y.sheenRoughnessMap,qt=!!y.specularMap,Ht=!!y.specularColorMap,ae=!!y.specularIntensityMap,I=Et&&!!y.transmissionMap,ut=Et&&!!y.thicknessMap,$=!!y.gradientMap,Q=!!y.alphaMap,_t=y.alphaTest>0,mt=!!y.alphaHash,Nt=!!y.extensions;let _e=ui;y.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(_e=i.toneMapping);const De={shaderID:tt,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:Z,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ps,alphaToCoverage:!!y.alphaToCoverage,map:me,matcap:Yt,envMap:ye,envMapMode:ye&&X.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:tn,bumpMap:Xt,normalMap:$t,displacementMap:f&&Ct,emissiveMap:he,normalMapObjectSpace:$t&&y.normalMapType===sd,normalMapTangentSpace:$t&&y.normalMapType===Bh,metalnessMap:Rt,roughnessMap:C,anisotropy:S,anisotropyMap:ft,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:it,dispersion:J,iridescence:et,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:j,sheenColorMap:It,sheenRoughnessMap:Mt,specularMap:qt,specularColorMap:Ht,specularIntensityMap:ae,transmission:Et,transmissionMap:I,thicknessMap:ut,gradientMap:$,opaque:y.transparent===!1&&y.blending===ys&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:mt,combine:y.combine,mapUv:me&&x(y.map.channel),aoMapUv:N&&x(y.aoMap.channel),lightMapUv:tn&&x(y.lightMap.channel),bumpMapUv:Xt&&x(y.bumpMap.channel),normalMapUv:$t&&x(y.normalMap.channel),displacementMapUv:Ct&&x(y.displacementMap.channel),emissiveMapUv:he&&x(y.emissiveMap.channel),metalnessMapUv:Rt&&x(y.metalnessMap.channel),roughnessMapUv:C&&x(y.roughnessMap.channel),anisotropyMapUv:ft&&x(y.anisotropyMap.channel),clearcoatMapUv:xt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(y.sheenRoughnessMap.channel),specularMapUv:qt&&x(y.specularMap.channel),specularColorMapUv:Ht&&x(y.specularColorMap.channel),specularIntensityMapUv:ae&&x(y.specularIntensityMap.channel),transmissionMapUv:I&&x(y.transmissionMap.channel),thicknessMapUv:ut&&x(y.thicknessMap.channel),alphaMapUv:Q&&x(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&($t||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(me||Q),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:me&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===ne,decodeVideoTextureEmissive:he&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wn,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Nt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&y.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function u(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function g(y){const b=_[y.type];let P;if(b){const F=bn[b];P=Ud.clone(F.uniforms)}else P=y.uniforms;return P}function R(y,b){let P;for(let F=0,B=h.length;F<B;F++){const q=h[F];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Y0(i,b,y,r),h.push(P)),P}function T(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:g,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:A}}function Q0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,_,x,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=m),t++,u}function o(d,f,p,_,x,m){const u=a(d,f,p,_,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,_,x,m){const u=a(d,f,p,_,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||tg),n.length>1&&n.sort(f||Zc),s.length>1&&s.sort(f||Zc)}function h(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function eg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new jc,i.set(n,[a])):s>=r.length?(a=new jc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new At};break;case"SpotLight":e={position:new k,direction:new k,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let sg=0;function rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ag(i){const t=new ng,e=ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new re,a=new re;function o(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,x=0,m=0,u=0,M=0,v=0,g=0,R=0,T=0,E=0;c.sort(rg);for(let y=0,b=c.length;y<b;y++){const P=c[y],F=P.color,B=P.intensity,q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*B,d+=F.g*B,f+=F.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);E++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,O=e.get(P);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(B),G.distance=q,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;const X=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,X.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=K,g++}x++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(F).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const X=P.shadow,O=e.get(P);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=P.shadow.matrix,v++}n.point[_]=G,_++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[u]=G,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==p||A.pointLength!==_||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==u||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==g||A.numSpotMaps!==R||A.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.directionalLength=p,A.pointLength=_,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=u,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=g,A.numSpotMaps=R,A.numLightProbes=E,n.version=sg++)}function l(c,h){let d=0,f=0,p=0,_=0,x=0;const m=h.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){const v=c[u];if(v.isDirectionalLight){const g=n.directional[d];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(v.isSpotLight){const g=n.spot[p];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const g=n.point[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const g=n.hemi[x];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Jc(i){const t=new ag(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function og(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Jc(i),t.set(s,[o])):r>=a.length?(o=new Jc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class lg extends Ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cg extends Ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dg(i,t,e){let n=new yl;const s=new zt,r=new zt,a=new se,o=new lg({depthPacking:id}),l=new cg,c={},h=e.maxTextureSize,d={[gi]:Xe,[Xe]:gi,[wn]:wn},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Fe;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Vt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let u=this.type;this.render=function(T,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=u!==Hn&&this.type===Hn,q=u===Hn&&this.type!==Hn;for(let K=0,G=T.length;K<G;K++){const X=T[K],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y)),O.map===null||B===!0||q===!0){const pt=this.type!==Hn?{minFilter:Je,magFilter:Je}:{};O.map!==null&&O.map.dispose(),O.map=new Hi(s.x,s.y,pt),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const lt=O.getViewportCount();for(let pt=0;pt<lt;pt++){const Ot=O.getViewport(pt);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),F.viewport(a),O.updateMatrices(X,pt),n=O.getFrustum(),g(E,A,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===Hn&&M(O,A),O.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,P)};function M(T,E){const A=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,A,p,x,null)}function v(T,E,A,y){let b=null;const P=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=b.uuid,B=E.uuid;let q=c[F];q===void 0&&(q={},c[F]=q);let K=q[B];K===void 0&&(K=b.clone(),q[B]=K,E.addEventListener("dispose",R)),b=K}if(b.visible=E.visible,b.wireframe=E.wireframe,y===Hn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:d[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=A}return b}function g(T,E,A,y,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const B=t.update(T),q=T.material;if(Array.isArray(q)){const K=B.groups;for(let G=0,X=K.length;G<X;G++){const O=K[G],tt=q[O.materialIndex];if(tt&&tt.visible){const lt=v(T,tt,y,b);T.onBeforeShadow(i,T,E,A,B,lt,O),i.renderBufferDirect(A,null,B,lt,T,O),T.onAfterShadow(i,T,E,A,B,lt,O)}}}else if(q.visible){const K=v(T,q,y,b);T.onBeforeShadow(i,T,E,A,B,K,null),i.renderBufferDirect(A,null,B,K,T,null),T.onAfterShadow(i,T,E,A,B,K,null)}}const F=T.children;for(let B=0,q=F.length;B<q;B++)g(F[B],E,A,y,b)}function R(T){T.target.removeEventListener("dispose",R);for(const A in c){const y=c[A],b=T.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const fg={[xo]:vo,[Mo]:So,[yo]:wo,[ws]:bo,[vo]:xo,[So]:Mo,[wo]:yo,[bo]:ws};function pg(i,t){function e(){let I=!1;const ut=new se;let $=null;const Q=new se(0,0,0,0);return{setMask:function(_t){$!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){I=_t},setClear:function(_t,mt,Nt,_e,De){De===!0&&(_t*=_e,mt*=_e,Nt*=_e),ut.set(_t,mt,Nt,_e),Q.equals(ut)===!1&&(i.clearColor(_t,mt,Nt,_e),Q.copy(ut))},reset:function(){I=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ut=!1,$=null,Q=null,_t=null;return{setReversed:function(mt){if(ut!==mt){const Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const _e=_t;_t=null,this.setClear(_e)}ut=mt},getReversed:function(){return ut},setTest:function(mt){mt?dt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(mt){$!==mt&&!I&&(i.depthMask(mt),$=mt)},setFunc:function(mt){if(ut&&(mt=fg[mt]),Q!==mt){switch(mt){case xo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=mt}},setLocked:function(mt){I=mt},setClear:function(mt){_t!==mt&&(ut&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){I=!1,$=null,Q=null,_t=null,ut=!1}}}function s(){let I=!1,ut=null,$=null,Q=null,_t=null,mt=null,Nt=null,_e=null,De=null;return{setTest:function(ee){I||(ee?dt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ee){ut!==ee&&!I&&(i.stencilMask(ee),ut=ee)},setFunc:function(ee,dn,Ln){($!==ee||Q!==dn||_t!==Ln)&&(i.stencilFunc(ee,dn,Ln),$=ee,Q=dn,_t=Ln)},setOp:function(ee,dn,Ln){(mt!==ee||Nt!==dn||_e!==Ln)&&(i.stencilOp(ee,dn,Ln),mt=ee,Nt=dn,_e=Ln)},setLocked:function(ee){I=ee},setClear:function(ee){De!==ee&&(i.clearStencil(ee),De=ee)},reset:function(){I=!1,ut=null,$=null,Q=null,_t=null,mt=null,Nt=null,_e=null,De=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],_=null,x=!1,m=null,u=null,M=null,v=null,g=null,R=null,T=null,E=new At(0,0,0),A=0,y=!1,b=null,P=null,F=null,B=null,q=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,X=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=X>=2);let tt=null,lt={};const pt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Jt=new se().fromArray(pt),Z=new se().fromArray(Ot);function at(I,ut,$,Q){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<$;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ut+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const wt={};wt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(ws),Xt(!1),$t(ic),dt(i.CULL_FACE),N(hi);function dt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function kt(I,ut){return d[I]!==ut?(i.bindFramebuffer(I,ut),d[I]=ut,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ut),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Wt(I,ut){let $=p,Q=!1;if(I){$=f.get(ut),$===void 0&&($=[],f.set(ut,$));const _t=I.textures;if($.length!==_t.length||$[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Nt=_t.length;mt<Nt;mt++)$[mt]=i.COLOR_ATTACHMENT0+mt;$.length=_t.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function me(I){return _!==I?(i.useProgram(I),_=I,!0):!1}const Yt={[Ii]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};Yt[Lu]=i.MIN,Yt[Iu]=i.MAX;const ye={[Uu]:i.ZERO,[zu]:i.ONE,[ku]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,ut,$,Q,_t,mt,Nt,_e,De,ee){if(I===hi){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),I!==Cu){if(I!==m||ee!==y){if((u!==Ii||g!==Ii)&&(i.blendEquation(i.FUNC_ADD),u=Ii,g=Ii),ee)switch(I){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,v=null,R=null,T=null,E.set(0,0,0),A=0,m=I,y=ee}return}_t=_t||ut,mt=mt||$,Nt=Nt||Q,(ut!==u||_t!==g)&&(i.blendEquationSeparate(Yt[ut],Yt[_t]),u=ut,g=_t),($!==M||Q!==v||mt!==R||Nt!==T)&&(i.blendFuncSeparate(ye[$],ye[Q],ye[mt],ye[Nt]),M=$,v=Q,R=mt,T=Nt),(_e.equals(E)===!1||De!==A)&&(i.blendColor(_e.r,_e.g,_e.b,De),E.copy(_e),A=De),m=I,y=!1}function tn(I,ut){I.side===wn?Dt(i.CULL_FACE):dt(i.CULL_FACE);let $=I.side===Xe;ut&&($=!$),Xt($),I.blending===ys&&I.transparent===!1?N(hi):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const Q=I.stencilWrite;o.setTest(Q),Q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function $t(I){I!==Au?(dt(i.CULL_FACE),I!==P&&(I===ic?i.cullFace(i.BACK):I===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),P=I}function Ct(I){I!==F&&(G&&i.lineWidth(I),F=I)}function he(I,ut,$){I?(dt(i.POLYGON_OFFSET_FILL),(B!==ut||q!==$)&&(i.polygonOffset(ut,$),B=ut,q=$)):Dt(i.POLYGON_OFFSET_FILL)}function Rt(I){I?dt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function C(I){I===void 0&&(I=i.TEXTURE0+K-1),tt!==I&&(i.activeTexture(I),tt=I)}function S(I,ut,$){$===void 0&&(tt===null?$=i.TEXTURE0+K-1:$=tt);let Q=lt[$];Q===void 0&&(Q={type:void 0,texture:void 0},lt[$]=Q),(Q.type!==I||Q.texture!==ut)&&(tt!==$&&(i.activeTexture($),tt=$),i.bindTexture(I,ut||wt[I]),Q.type=I,Q.texture=ut)}function H(){const I=lt[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(I){Jt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Jt.copy(I))}function Mt(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function qt(I,ut){let $=c.get(ut);$===void 0&&($=new WeakMap,c.set(ut,$));let Q=$.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(ut,I.name),$.set(I,Q))}function Ht(I,ut){const Q=c.get(ut).get(I);l.get(ut)!==Q&&(i.uniformBlockBinding(ut,Q,I.__bindingPointIndex),l.set(ut,Q))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,lt={},d={},f=new WeakMap,p=[],_=null,x=!1,m=null,u=null,M=null,v=null,g=null,R=null,T=null,E=new At(0,0,0),A=0,y=!1,b=null,P=null,F=null,B=null,q=null,Jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Dt,bindFramebuffer:kt,drawBuffers:Wt,useProgram:me,setBlending:N,setMaterial:tn,setFlipSided:Xt,setCullFace:$t,setLineWidth:Ct,setPolygonOffset:he,setScissorTest:Rt,activeTexture:C,bindTexture:S,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:vt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:Ht,texStorage2D:Kt,texStorage3D:it,texSubImage2D:j,texSubImage3D:Et,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:It,viewport:Mt,reset:ae}}function Qc(i,t,e,n){const s=mg(n);switch(e){case Ih:return i*t;case zh:return i*t;case kh:return i*t*2;case _l:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Lo:return Math.max(i,16)*Math.max(t,8)/4;case Co:case Do:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Zo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mg(i){switch(i){case Zn:case Ph:return{byteLength:1,components:1};case or:case Dh:case hr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Oi:case pl:case Cn:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,S){return p?new OffscreenCanvas(C,S):na("canvas")}function x(C,S,H){let J=1;const et=Rt(C);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(J*et.width),Et=Math.floor(J*et.height);d===void 0&&(d=_(j,Et));const ft=S?_(j,Et):d;return ft.width=j,ft.height=Et,ft.getContext("2d").drawImage(C,0,0,j,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+Et+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function m(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,H,J,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=S;if(S===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),S===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){const Et=et?pa:Zt.getTransfer(J);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Et===ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(C,S){let H;return C?S===null||S===Oi||S===As?H=i.DEPTH24_STENCIL8:S===Cn?H=i.DEPTH32F_STENCIL8:S===or&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===As?H=i.DEPTH_COMPONENT24:S===Cn?H=i.DEPTH_COMPONENT32F:S===or&&(H=i.DEPTH_COMPONENT16),H}function R(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){const S=C.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&h.delete(S)}function E(C){const S=C.target;S.removeEventListener("dispose",E),b(S)}function A(C){const S=n.get(C);if(S.__webglInit===void 0)return;const H=C.source,J=f.get(H);if(J){const et=J[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(C),Object.keys(J).length===0&&f.delete(H)}n.remove(C)}function y(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const H=C.source,J=f.get(H);delete J[S.__cacheKey],a.memory.textures--}function b(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let et=0;et<S.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[J][et]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=C.textures;for(let J=0,et=H.length;J<et;J++){const j=n.get(H[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(C)}let P=0;function F(){P=0}function B(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function q(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function K(C,S){const H=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,C,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function G(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Z(H,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function X(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Z(H,C,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function O(C,S){const H=n.get(C);if(C.version>0&&H.__version!==C.version){at(H,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const tt={[Ao]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},lt={[Je]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},pt={[rd]:i.NEVER,[ud]:i.ALWAYS,[ad]:i.LESS,[Oh]:i.LEQUAL,[od]:i.EQUAL,[hd]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Ot(C,S){if(S.type===Cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===Ra||S.magFilter===_r||S.magFilter===Fi||S.minFilter===Rn||S.minFilter===Ra||S.minFilter===_r||S.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Je||S.minFilter!==_r&&S.minFilter!==Fi||S.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));const J=S.source;let et=f.get(J);et===void 0&&(et={},f.set(J,et));const j=q(S);if(j!==C.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[j].usedTimes++;const Et=et[C.__cacheKey];Et!==void 0&&(et[C.__cacheKey].usedTimes--,Et.usedTimes===0&&y(S)),C.__cacheKey=j,C.__webglTexture=et[j].texture}return H}function Z(C,S,H){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);const et=Jt(C,S),j=S.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+H);const Et=n.get(j);if(j.version!==Et.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ft=Zt.getPrimaries(Zt.workingColorSpace),xt=S.colorSpace===oi?null:Zt.getPrimaries(S.colorSpace),Kt=S.colorSpace===oi||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let it=x(S.image,!1,s.maxTextureSize);it=he(S,it);const vt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type);let It=v(S.internalFormat,vt,Pt,S.colorSpace,S.isVideoTexture);Ot(J,S);let Mt;const qt=S.mipmaps,Ht=S.isVideoTexture!==!0,ae=Et.__version===void 0||et===!0,I=j.dataReady,ut=R(S,it);if(S.isDepthTexture)It=g(S.format===Rs,S.type),ae&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,It,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,It,it.width,it.height,0,vt,Pt,null));else if(S.isDataTexture)if(qt.length>0){Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,It,qt[0].width,qt[0].height);for(let $=0,Q=qt.length;$<Q;$++)Mt=qt[$],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,It,Mt.width,Mt.height,0,vt,Pt,Mt.data);S.generateMipmaps=!1}else Ht?(ae&&e.texStorage2D(i.TEXTURE_2D,ut,It,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,vt,Pt,it.data)):e.texImage2D(i.TEXTURE_2D,0,It,it.width,it.height,0,vt,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,It,qt[0].width,qt[0].height,it.depth);for(let $=0,Q=qt.length;$<Q;$++)if(Mt=qt[$],S.format!==_n)if(vt!==null)if(Ht){if(I)if(S.layerUpdates.size>0){const _t=Qc(Mt.width,Mt.height,S.format,S.type);for(const mt of S.layerUpdates){const Nt=Mt.data.subarray(mt*_t/Mt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,mt,Mt.width,Mt.height,1,vt,Nt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,it.depth,vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,It,Mt.width,Mt.height,it.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,it.depth,vt,Pt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,It,Mt.width,Mt.height,it.depth,0,vt,Pt,Mt.data)}else{Ht&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,It,qt[0].width,qt[0].height);for(let $=0,Q=qt.length;$<Q;$++)Mt=qt[$],S.format!==_n?vt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,It,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,vt,Pt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,It,Mt.width,Mt.height,0,vt,Pt,Mt.data)}else if(S.isDataArrayTexture)if(Ht){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,It,it.width,it.height,it.depth),I)if(S.layerUpdates.size>0){const $=Qc(it.width,it.height,S.format,S.type);for(const Q of S.layerUpdates){const _t=it.data.subarray(Q*$/it.data.BYTES_PER_ELEMENT,(Q+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,vt,Pt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Pt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,it.width,it.height,it.depth,0,vt,Pt,it.data);else if(S.isData3DTexture)Ht?(ae&&e.texStorage3D(i.TEXTURE_3D,ut,It,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Pt,it.data)):e.texImage3D(i.TEXTURE_3D,0,It,it.width,it.height,it.depth,0,vt,Pt,it.data);else if(S.isFramebufferTexture){if(ae)if(Ht)e.texStorage2D(i.TEXTURE_2D,ut,It,it.width,it.height);else{let $=it.width,Q=it.height;for(let _t=0;_t<ut;_t++)e.texImage2D(i.TEXTURE_2D,_t,It,$,Q,0,vt,Pt,null),$>>=1,Q>>=1}}else if(qt.length>0){if(Ht&&ae){const $=Rt(qt[0]);e.texStorage2D(i.TEXTURE_2D,ut,It,$.width,$.height)}for(let $=0,Q=qt.length;$<Q;$++)Mt=qt[$],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,vt,Pt,Mt):e.texImage2D(i.TEXTURE_2D,$,It,vt,Pt,Mt);S.generateMipmaps=!1}else if(Ht){if(ae){const $=Rt(it);e.texStorage2D(i.TEXTURE_2D,ut,It,$.width,$.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,it)}else e.texImage2D(i.TEXTURE_2D,0,It,vt,Pt,it);m(S)&&u(J),Et.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function at(C,S,H){if(S.image.length!==6)return;const J=Jt(C,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const j=n.get(et);if(et.version!==j.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const Et=Zt.getPrimaries(Zt.workingColorSpace),ft=S.colorSpace===oi?null:Zt.getPrimaries(S.colorSpace),xt=S.colorSpace===oi||Et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let Q=0;Q<6;Q++)!Kt&&!it?vt[Q]=x(S.image[Q],!0,s.maxCubemapSize):vt[Q]=it?S.image[Q].image:S.image[Q],vt[Q]=he(S,vt[Q]);const Pt=vt[0],It=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),qt=v(S.internalFormat,It,Mt,S.colorSpace),Ht=S.isVideoTexture!==!0,ae=j.__version===void 0||J===!0,I=et.dataReady;let ut=R(S,Pt);Ot(i.TEXTURE_CUBE_MAP,S);let $;if(Kt){Ht&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,qt,Pt.width,Pt.height);for(let Q=0;Q<6;Q++){$=vt[Q].mipmaps;for(let _t=0;_t<$.length;_t++){const mt=$[_t];S.format!==_n?It!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,mt.width,mt.height,It,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,mt.width,mt.height,It,Mt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,qt,mt.width,mt.height,0,It,Mt,mt.data)}}}else{if($=S.mipmaps,Ht&&ae){$.length>0&&ut++;const Q=Rt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,vt[Q].width,vt[Q].height,It,Mt,vt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,vt[Q].width,vt[Q].height,0,It,Mt,vt[Q].data);for(let _t=0;_t<$.length;_t++){const Nt=$[_t].image[Q].image;Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Nt.width,Nt.height,It,Mt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,qt,Nt.width,Nt.height,0,It,Mt,Nt.data)}}else{Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,Mt,vt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,It,Mt,vt[Q]);for(let _t=0;_t<$.length;_t++){const mt=$[_t];Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,It,Mt,mt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,qt,It,Mt,mt.image[Q])}}}m(S)&&u(i.TEXTURE_CUBE_MAP),j.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function wt(C,S,H,J,et,j){const Et=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),xt=v(H.internalFormat,Et,ft,H.colorSpace),Kt=n.get(S),it=n.get(H);if(it.__renderTarget=S,!Kt.__hasExternalTextures){const vt=Math.max(1,S.width>>j),Pt=Math.max(1,S.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,xt,vt,Pt,S.depth,0,Et,ft,null):e.texImage2D(et,j,xt,vt,Pt,0,Et,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),$t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,it.__webglTexture,0,Xt(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,it.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const J=S.depthTexture,et=J&&J.isDepthTexture?J.type:null,j=g(S.stencilBuffer,et),Et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Xt(S);$t(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,j,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,C)}else{const J=S.textures;for(let et=0;et<J.length;et++){const j=J[et],Et=r.convert(j.format,j.colorSpace),ft=r.convert(j.type),xt=v(j.internalFormat,Et,ft,j.colorSpace),Kt=Xt(S);H&&$t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,xt,S.width,S.height):$t(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);const et=J.__webglTexture,j=Xt(S);if(S.depthTexture.format===bs)$t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===Rs)$t(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(C){const S=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=J}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),dt(S.__webglDepthbuffer[J],C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),dt(S.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,S,H){const J=n.get(C);S!==void 0&&wt(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&kt(C)}function me(C){const S=C.texture,H=n.get(C),J=n.get(S);C.addEventListener("dispose",E);const et=C.textures,j=C.isWebGLCubeRenderTarget===!0,Et=et.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let xt=0;xt<S.mipmaps.length;xt++)H.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else H.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)H.__webglFramebuffer[ft]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ft=0,xt=et.length;ft<xt;ft++){const Kt=n.get(et[ft]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&$t(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const xt=et[ft];H.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const Kt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),vt=v(xt.internalFormat,Kt,it,xt.colorSpace,C.isXRRenderTarget===!0),Pt=Xt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)wt(H.__webglFramebuffer[ft][xt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else wt(H.__webglFramebuffer[ft],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(S)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ft=0,xt=et.length;ft<xt;ft++){const Kt=et[ft],it=n.get(Kt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Ot(i.TEXTURE_2D,Kt),wt(H.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Kt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),Ot(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)wt(H.__webglFramebuffer[xt],C,S,i.COLOR_ATTACHMENT0,ft,xt);else wt(H.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ft,0);m(S)&&u(ft),e.unbindTexture()}C.depthBuffer&&kt(C)}function Yt(C){const S=C.textures;for(let H=0,J=S.length;H<J;H++){const et=S[H];if(m(et)){const j=M(C),Et=n.get(et).__webglTexture;e.bindTexture(j,Et),u(j),e.unbindTexture()}}}const ye=[],N=[];function tn(C){if(C.samples>0){if($t(C)===!1){const S=C.textures,H=C.width,J=C.height;let et=i.COLOR_BUFFER_BIT;const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(C),ft=S.length>1;if(ft)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Kt=n.get(S[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(ye.length=0,N.length=0,ye.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ye.push(j),N.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const Kt=n.get(S[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Xt(C){return Math.min(s.maxSamples,C.samples)}function $t(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ct(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function he(C,S){const H=C.colorSpace,J=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ps&&H!==oi&&(Zt.getTransfer(H)===ne?(J!==_n||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=Wt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$t}function _g(i,t){function e(n,s=oi){let r;const a=Zt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.BYTE;if(n===Dh)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Uh)return i.RGB;if(n===_n)return i.RGBA;if(n===zh)return i.LUMINANCE;if(n===kh)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===$r||n===qr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Do||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Uo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Uo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===No||n===Fo||n===Bo||n===Oo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===$o||n===qo||n===Yo||n===Ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Zo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Jo||n===Qo||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class xg extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class be extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vg={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:Mg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sg extends Ds{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,_=null;const x=new bg,m=e.getContextAttributes();let u=null,M=null;const v=[],g=[],R=new zt;let T=null;const E=new on;E.viewport=new se;const A=new on;A.viewport=new se;const y=[E,A],b=new xg;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=v[Z];return at===void 0&&(at=new io,v[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=v[Z];return at===void 0&&(at=new io,v[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=v[Z];return at===void 0&&(at=new io,v[Z]=at),at.getHandSpace()};function B(Z){const at=g.indexOf(Z.inputSource);if(at===-1)return;const wt=v[at];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<v.length;Z++){const at=g[Z];at!==null&&(g[Z]=null,v[Z].disconnect(at))}P=null,F=null,x.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",q),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Hi(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,wt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?Rs:bs,wt=m.stencil?As:Oi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Hi(f.textureWidth,f.textureHeight,{format:_n,type:Zn,depthTexture:new Jh(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Z){for(let at=0;at<Z.removed.length;at++){const wt=Z.removed[at],dt=g.indexOf(wt);dt>=0&&(g[dt]=null,v[dt].disconnect(wt))}for(let at=0;at<Z.added.length;at++){const wt=Z.added[at];let dt=g.indexOf(wt);if(dt===-1){for(let kt=0;kt<v.length;kt++)if(kt>=g.length){g.push(wt),dt=kt;break}else if(g[kt]===null){g[kt]=wt,dt=kt;break}if(dt===-1)break}const Dt=v[dt];Dt&&Dt.connect(wt)}}const G=new k,X=new k;function O(Z,at,wt){G.setFromMatrixPosition(at.matrixWorld),X.setFromMatrixPosition(wt.matrixWorld);const dt=G.distanceTo(X),Dt=at.projectionMatrix.elements,kt=wt.projectionMatrix.elements,Wt=Dt[14]/(Dt[10]-1),me=Dt[14]/(Dt[10]+1),Yt=(Dt[9]+1)/Dt[5],ye=(Dt[9]-1)/Dt[5],N=(Dt[8]-1)/Dt[0],tn=(kt[8]+1)/kt[0],Xt=Wt*N,$t=Wt*tn,Ct=dt/(-N+tn),he=Ct*-N;if(at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(he),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Rt=Wt+Ct,C=me+Ct,S=Xt-he,H=$t+(dt-he),J=Yt*me/C*Rt,et=ye*me/C*Rt;Z.projectionMatrix.makePerspective(S,H,J,et,Rt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,wt=Z.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),b.near=A.near=E.near=at,b.far=A.far=E.far=wt,(P!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,F=b.far),E.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,b.layers.mask=E.layers.mask|A.layers.mask;const dt=Z.parent,Dt=b.cameras;tt(b,dt);for(let kt=0;kt<Dt.length;kt++)tt(Dt[kt],dt);Dt.length===2?O(b,E,A):b.projectionMatrix.copy(E.projectionMatrix),lt(Z,b,dt)};function lt(Z,at,wt){wt===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let pt=null;function Ot(Z,at){if(h=at.getViewerPose(c||a),_=at,h!==null){const wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let dt=!1;wt.length!==b.cameras.length&&(b.cameras.length=0,dt=!0);for(let kt=0;kt<wt.length;kt++){const Wt=wt[kt];let me=null;if(p!==null)me=p.getViewport(Wt);else{const ye=d.getViewSubImage(f,Wt);me=ye.viewport,kt===0&&(t.setRenderTargetTextures(M,ye.colorTexture,f.ignoreDepthValues?void 0:ye.depthStencilTexture),t.setRenderTarget(M))}let Yt=y[kt];Yt===void 0&&(Yt=new on,Yt.layers.enable(kt),Yt.viewport=new se,y[kt]=Yt),Yt.matrix.fromArray(Wt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Wt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(me.x,me.y,me.width,me.height),kt===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),dt===!0&&b.cameras.push(Yt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const kt=d.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let wt=0;wt<v.length;wt++){const dt=g[wt],Dt=v[wt];dt!==null&&Dt!==void 0&&Dt.update(dt,at,c||a)}pt&&pt(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}const Jt=new jh;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}}const Ci=new Dn,wg=new re;function Eg(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Yh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,M,v,g){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,g)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,M,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Xe&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Xe&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const M=t.get(u),v=M.envMap,g=M.envMapRotation;v&&(m.envMap.value=v,Ci.copy(g),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ci)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,M,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*M,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,M){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Xe&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){const M=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const g=v.program;n.uniformBlockBinding(M,g)}function c(M,v){let g=s[M.id];g===void 0&&(_(M),g=h(M),s[M.id]=g,M.addEventListener("dispose",m));const R=v.program;n.updateUBOMapping(M,R);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const v=d();M.__bindingPointIndex=v;const g=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,g),g}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],g=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=g.length;T<E;T++){const A=Array.isArray(g[T])?g[T]:[g[T]];for(let y=0,b=A.length;y<b;y++){const P=A[y];if(p(P,T,y,R)===!0){const F=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let K=0;K<B.length;K++){const G=B[K],X=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+q,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,g,R){const T=M.value,E=v+"_"+g;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{const A=R[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return R[E]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function _(M){const v=M.uniforms;let g=0;const R=16;for(let E=0,A=v.length;E<A;E++){const y=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=y.length;b<P;b++){const F=y[b],B=Array.isArray(F.value)?F.value:[F.value];for(let q=0,K=B.length;q<K;q++){const G=B[q],X=x(G),O=g%R,tt=O%X.boundary,lt=O+tt;g+=tt,lt!==0&&R-lt<X.storage&&(g+=R-lt),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=X.storage}}}const T=g%R;return T>0&&(g+=R-T),M.__size=g,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const g=a.indexOf(v.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class Ag{constructor(t={}){const{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,u=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=ui,this.toneMappingExposure=1;const g=this;let R=!1,T=0,E=0,A=null,y=-1,b=null;const P=new se,F=new se;let B=null;const q=new At(0);let K=0,G=e.width,X=e.height,O=1,tt=null,lt=null;const pt=new se(0,0,G,X),Ot=new se(0,0,G,X);let Jt=!1;const Z=new yl;let at=!1,wt=!1;const dt=new re,Dt=new re,kt=new k,Wt=new se,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ye(){return A===null?O:1}let N=n;function tn(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){const U="webgl2";if(N=tn(U,w),N===null)throw tn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,$t,Ct,he,Rt,C,S,H,J,et,j,Et,ft,xt,Kt,it,vt,Pt,It,Mt,qt,Ht,ae,I;function ut(){Xt=new Lm(N),Xt.init(),Ht=new _g(N,Xt),$t=new Tm(N,Xt,t,Ht),Ct=new pg(N,Xt),$t.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),he=new zm(N),Rt=new Q0,C=new gg(N,Xt,Ct,Rt,$t,Ht,he),S=new Rm(g),H=new Dm(g),J=new Hd(N),ae=new wm(N,J),et=new Im(N,J,he,ae),j=new Nm(N,et,J,he),It=new km(N,$t,C),it=new Am(Rt),Et=new J0(g,S,H,Xt,$t,ae,it),ft=new Eg(g,Rt),xt=new eg,Kt=new og(Xt),Pt=new Sm(g,S,H,Ct,j,p,l),vt=new dg(g,j,$t),I=new Tg(N,he,$t,Ct),Mt=new Em(N,Xt,he),qt=new Um(N,Xt,he),he.programs=Et.programs,g.capabilities=$t,g.extensions=Xt,g.properties=Rt,g.renderLists=xt,g.shadowMap=vt,g.state=Ct,g.info=he}ut();const $=new Sg(g,N);this.xr=$,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(G,X,!1))},this.getSize=function(w){return w.set(G,X)},this.setSize=function(w,U,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,X=U,e.width=Math.floor(w*O),e.height=Math.floor(U*O),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*O,X*O).floor()},this.setDrawingBufferSize=function(w,U,V){G=w,X=U,O=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,U,V,W){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,U,V,W),Ct.viewport(P.copy(pt).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,U,V,W){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,U,V,W),Ct.scissor(F.copy(Ot).multiplyScalar(O).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){Ct.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){tt=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,U=!0,V=!0){let W=0;if(w){let z=!1;if(A!==null){const rt=A.texture.format;z=rt===Ml||rt===vl||rt===xl}if(z){const rt=A.texture.type,gt=rt===Zn||rt===Oi||rt===or||rt===As||rt===ml||rt===gl,yt=Pt.getClearColor(),bt=Pt.getClearAlpha(),Ut=yt.r,Ft=yt.g,St=yt.b;gt?(_[0]=Ut,_[1]=Ft,_[2]=St,_[3]=bt,N.clearBufferuiv(N.COLOR,0,_)):(x[0]=Ut,x[1]=Ft,x[2]=St,x[3]=bt,N.clearBufferiv(N.COLOR,0,x))}else W|=N.COLOR_BUFFER_BIT}U&&(W|=N.DEPTH_BUFFER_BIT),V&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),Kt.dispose(),Rt.dispose(),S.dispose(),H.dispose(),j.dispose(),ae.dispose(),I.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",Kl),$.removeEventListener("sessionend",Zl),Si.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=he.autoReset,U=vt.enabled,V=vt.autoUpdate,W=vt.needsUpdate,z=vt.type;ut(),he.autoReset=w,vt.enabled=U,vt.autoUpdate=V,vt.needsUpdate=W,vt.type=z}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){const U=w.target;U.removeEventListener("dispose",Nt),_e(U)}function _e(w){De(w),Rt.remove(w)}function De(w){const U=Rt.get(w).programs;U!==void 0&&(U.forEach(function(V){Et.releaseProgram(V)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,W,z,rt){U===null&&(U=me);const gt=z.isMesh&&z.matrixWorld.determinant()<0,yt=wu(w,U,V,W,z);Ct.setMaterial(W,gt);let bt=V.index,Ut=1;if(W.wireframe===!0){if(bt=et.getWireframeAttribute(V),bt===void 0)return;Ut=2}const Ft=V.drawRange,St=V.attributes.position;let jt=Ft.start*Ut,oe=(Ft.start+Ft.count)*Ut;rt!==null&&(jt=Math.max(jt,rt.start*Ut),oe=Math.min(oe,(rt.start+rt.count)*Ut)),bt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,bt.count)):St!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,St.count));const ue=oe-jt;if(ue<0||ue===1/0)return;ae.setup(z,W,yt,V,bt);let Be,Qt=Mt;if(bt!==null&&(Be=J.get(bt),Qt=qt,Qt.setIndex(Be)),z.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*ye()),Qt.setMode(N.LINES)):Qt.setMode(N.TRIANGLES);else if(z.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*ye()),z.isLineSegments?Qt.setMode(N.LINES):z.isLineLoop?Qt.setMode(N.LINE_LOOP):Qt.setMode(N.LINE_STRIP)}else z.isPoints?Qt.setMode(N.POINTS):z.isSprite&&Qt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Tt=z._multiDrawStarts,In=z._multiDrawCounts,te=z._multiDrawCount,fn=bt?J.get(bt).bytesPerElement:1,Ki=Rt.get(W).currentProgram.getUniforms();for(let $e=0;$e<te;$e++)Ki.setValue(N,"_gl_DrawID",$e),Qt.render(Tt[$e]/fn,In[$e])}else if(z.isInstancedMesh)Qt.renderInstances(jt,ue,z.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,In=Math.min(V.instanceCount,Tt);Qt.renderInstances(jt,ue,In)}else Qt.render(jt,ue)};function ee(w,U,V){w.transparent===!0&&w.side===wn&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,gr(w,U,V),w.side=gi,w.needsUpdate=!0,gr(w,U,V),w.side=wn):gr(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),u=Kt.get(V),u.init(U),v.push(u),V.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();const W=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const yt=rt[gt];ee(yt,V,z),W.add(yt)}else ee(rt,V,z),W.add(rt)}),v.pop(),u=null,W},this.compileAsync=function(w,U,V=null){const W=this.compile(w,U,V);return new Promise(z=>{function rt(){if(W.forEach(function(gt){Rt.get(gt).currentProgram.isReady()&&W.delete(gt)}),W.size===0){z(w);return}setTimeout(rt,10)}Xt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let dn=null;function Ln(w){dn&&dn(w)}function Kl(){Si.stop()}function Zl(){Si.start()}const Si=new jh;Si.setAnimationLoop(Ln),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){dn=w,$.setAnimationLoop(w),w===null?Si.stop():Si.start()},$.addEventListener("sessionstart",Kl),$.addEventListener("sessionend",Zl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,U,A),u=Kt.get(w,v.length),u.init(U),v.push(u),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,at=it.init(this.clippingPlanes,wt),m=xt.get(w,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){const rt=g.xr.getDepthSensingMesh();rt!==null&&Aa(rt,U,-1/0,g.sortObjects)}Aa(w,U,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(tt,lt),Yt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(m,w),this.info.render.frame++,at===!0&&it.beginShadows();const V=u.state.shadowsArray;vt.render(V,w,U),at===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(u.setupLights(),U.isArrayCamera){const rt=U.cameras;if(z.length>0)for(let gt=0,yt=rt.length;gt<yt;gt++){const bt=rt[gt];Jl(W,z,w,bt)}Yt&&Pt.render(w);for(let gt=0,yt=rt.length;gt<yt;gt++){const bt=rt[gt];jl(m,w,bt,bt.viewport)}}else z.length>0&&Jl(W,z,w,U),Yt&&Pt.render(w),jl(m,w,U);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(g,w,U),ae.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(u=v[v.length-1],at===!0&&it.setGlobalState(g.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Aa(w,U,V,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){W&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const gt=j.update(w),yt=w.material;yt.visible&&m.push(w,gt,yt,V,Wt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const gt=j.update(w),yt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Wt.copy(gt.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(yt)){const bt=gt.groups;for(let Ut=0,Ft=bt.length;Ut<Ft;Ut++){const St=bt[Ut],jt=yt[St.materialIndex];jt&&jt.visible&&m.push(w,gt,jt,V,Wt.z,St)}}else yt.visible&&m.push(w,gt,yt,V,Wt.z,null)}}const rt=w.children;for(let gt=0,yt=rt.length;gt<yt;gt++)Aa(rt[gt],U,V,W)}function jl(w,U,V,W){const z=w.opaque,rt=w.transmissive,gt=w.transparent;u.setupLightsView(V),at===!0&&it.setGlobalState(g.clippingPlanes,V),W&&Ct.viewport(P.copy(W)),z.length>0&&mr(z,U,V),rt.length>0&&mr(rt,U,V),gt.length>0&&mr(gt,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Jl(w,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new Hi(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?hr:Zn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const rt=u.state.transmissionRenderTarget[W.id],gt=W.viewport||P;rt.setSize(gt.z,gt.w);const yt=g.getRenderTarget();g.setRenderTarget(rt),g.getClearColor(q),K=g.getClearAlpha(),K<1&&g.setClearColor(16777215,.5),g.clear(),Yt&&Pt.render(V);const bt=g.toneMapping;g.toneMapping=ui;const Ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),at===!0&&it.setGlobalState(g.clippingPlanes,W),mr(w,V,W),C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let St=0,jt=U.length;St<jt;St++){const oe=U[St],ue=oe.object,Be=oe.geometry,Qt=oe.material,Tt=oe.group;if(Qt.side===wn&&ue.layers.test(W.layers)){const In=Qt.side;Qt.side=Xe,Qt.needsUpdate=!0,Ql(ue,V,W,Be,Qt,Tt),Qt.side=In,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(C.updateMultisampleRenderTarget(rt),C.updateRenderTargetMipmap(rt))}g.setRenderTarget(yt),g.setClearColor(q,K),Ut!==void 0&&(W.viewport=Ut),g.toneMapping=bt}function mr(w,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let z=0,rt=w.length;z<rt;z++){const gt=w[z],yt=gt.object,bt=gt.geometry,Ut=W===null?gt.material:W,Ft=gt.group;yt.layers.test(V.layers)&&Ql(yt,U,V,bt,Ut,Ft)}}function Ql(w,U,V,W,z,rt){w.onBeforeRender(g,U,V,W,z,rt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(g,U,V,W,w,rt),z.transparent===!0&&z.side===wn&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,g.renderBufferDirect(V,U,W,z,w,rt),z.side=gi,z.needsUpdate=!0,g.renderBufferDirect(V,U,W,z,w,rt),z.side=wn):g.renderBufferDirect(V,U,W,z,w,rt),w.onAfterRender(g,U,V,W,z,rt)}function gr(w,U,V){U.isScene!==!0&&(U=me);const W=Rt.get(w),z=u.state.lights,rt=u.state.shadowsArray,gt=z.state.version,yt=Et.getParameters(w,z.state,rt,U,V),bt=Et.getProgramCacheKey(yt);let Ut=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?H:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Nt),Ut=new Map,W.programs=Ut);let Ft=Ut.get(bt);if(Ft!==void 0){if(W.currentProgram===Ft&&W.lightsStateVersion===gt)return ec(w,yt),Ft}else yt.uniforms=Et.getUniforms(w),w.onBeforeCompile(yt,g),Ft=Et.acquireProgram(yt,bt),Ut.set(bt,Ft),W.uniforms=yt.uniforms;const St=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=it.uniform),ec(w,yt),W.needsLights=Tu(w),W.lightsStateVersion=gt,W.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.directionalShadowMap.value=z.state.directionalShadowMap,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotShadowMap.value=z.state.spotShadowMap,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMap.value=z.state.pointShadowMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Ft,W.uniformsList=null,Ft}function tc(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Kr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function ec(w,U){const V=Rt.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function wu(w,U,V,W,z){U.isScene!==!0&&(U=me),C.resetTextureUnits();const rt=U.fog,gt=W.isMeshStandardMaterial?U.environment:null,yt=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ps,bt=(W.isMeshStandardMaterial?H:S).get(W.envMap||gt),Ut=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,oe=!!V.morphAttributes.color;let ue=ui;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ue=g.toneMapping);const Be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qt=Be!==void 0?Be.length:0,Tt=Rt.get(W),In=u.state.lights;if(at===!0&&(wt===!0||w!==b)){const en=w===b&&W.id===y;it.setState(W,w,en)}let te=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==In.state.version||Tt.outputColorSpace!==yt||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==bt||W.fog===!0&&Tt.fog!==rt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Ft||Tt.morphTargets!==St||Tt.morphNormals!==jt||Tt.morphColors!==oe||Tt.toneMapping!==ue||Tt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Tt.__version=W.version);let fn=Tt.currentProgram;te===!0&&(fn=gr(W,U,z));let Ki=!1,$e=!1,zs=!1;const de=fn.getUniforms(),vn=Tt.uniforms;if(Ct.useProgram(fn.program)&&(Ki=!0,$e=!0,zs=!0),W.id!==y&&(y=W.id,$e=!0),Ki||b!==w){Ct.buffers.depth.getReversed()?(dt.copy(w.projectionMatrix),md(dt),gd(dt),de.setValue(N,"projectionMatrix",dt)):de.setValue(N,"projectionMatrix",w.projectionMatrix),de.setValue(N,"viewMatrix",w.matrixWorldInverse);const Jn=de.map.cameraPosition;Jn!==void 0&&Jn.setValue(N,kt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,$e=!0,zs=!0)}if(z.isSkinnedMesh){de.setOptional(N,z,"bindMatrix"),de.setOptional(N,z,"bindMatrixInverse");const en=z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),de.setValue(N,"boneTexture",en.boneTexture,C))}z.isBatchedMesh&&(de.setOptional(N,z,"batchingTexture"),de.setValue(N,"batchingTexture",z._matricesTexture,C),de.setOptional(N,z,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",z._indirectTexture,C),de.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",z._colorsTexture,C));const ks=V.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&It.update(z,V,fn),($e||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,de.setValue(N,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(vn.envMap.value=bt,vn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),$e&&(de.setValue(N,"toneMappingExposure",g.toneMappingExposure),Tt.needsLights&&Eu(vn,zs),rt&&W.fog===!0&&ft.refreshFogUniforms(vn,rt),ft.refreshMaterialUniforms(vn,W,O,X,u.state.transmissionRenderTarget[w.id]),Kr.upload(N,tc(Tt),vn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(N,tc(Tt),vn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(N,"center",z.center),de.setValue(N,"modelViewMatrix",z.modelViewMatrix),de.setValue(N,"normalMatrix",z.normalMatrix),de.setValue(N,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const en=W.uniformsGroups;for(let Jn=0,Qn=en.length;Jn<Qn;Jn++){const nc=en[Jn];I.update(nc,fn),I.bind(nc,fn)}}return fn}function Eu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Tu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,U,V){Rt.get(w.texture).__webglTexture=U,Rt.get(w.depthTexture).__webglTexture=V;const W=Rt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const V=Rt.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){A=w,T=U,E=V;let W=!0,z=null,rt=!1,gt=!1;if(w){const bt=Rt.get(w);if(bt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(bt.__hasExternalTextures)C.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(gt=!0);const Ft=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?z=Ft[U][V]:z=Ft[U],rt=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?z=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?z=Ft[V]:z=Ft,P.copy(w.viewport),F.copy(w.scissor),B=w.scissorTest}else P.copy(pt).multiplyScalar(O).floor(),F.copy(Ot).multiplyScalar(O).floor(),B=Jt;if(Ct.bindFramebuffer(N.FRAMEBUFFER,z)&&W&&Ct.drawBuffers(w,z),Ct.viewport(P),Ct.scissor(F),Ct.setScissorTest(B),rt){const bt=Rt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,V)}else if(gt){const bt=Rt.get(w.texture),Ut=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.__webglTexture,V||0,Ut)}y=-1},this.readRenderTargetPixels=function(w,U,V,W,z,rt,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Ct.bindFramebuffer(N.FRAMEBUFFER,yt);try{const bt=w.texture,Ut=bt.format,Ft=bt.type;if(!$t.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&V>=0&&V<=w.height-z&&N.readPixels(U,V,W,z,Ht.convert(Ut),Ht.convert(Ft),rt)}finally{const bt=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,W,z,rt,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){const bt=w.texture,Ut=bt.format,Ft=bt.type;if(!$t.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-W&&V>=0&&V<=w.height-z){Ct.bindFramebuffer(N.FRAMEBUFFER,yt);const St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,rt.byteLength,N.STREAM_READ),N.readPixels(U,V,W,z,Ht.convert(Ut),Ht.convert(Ft),0);const jt=A!==null?Rt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,jt);const oe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pd(N,oe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,rt),N.deleteBuffer(St),N.deleteSync(oe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(w.image.width*W),rt=Math.floor(w.image.height*W),gt=U!==null?U.x:0,yt=U!==null?U.y:0;C.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,gt,yt,z,rt),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,W=null,z=0){w.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],U=arguments[2],z=arguments[3]||0,V=null);let rt,gt,yt,bt,Ut,Ft,St,jt,oe;const ue=w.isCompressedTexture?w.mipmaps[z]:w.image;V!==null?(rt=V.max.x-V.min.x,gt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,bt=V.min.x,Ut=V.min.y,Ft=V.isBox3?V.min.z:0):(rt=ue.width,gt=ue.height,yt=ue.depth||1,bt=0,Ut=0,Ft=0),W!==null?(St=W.x,jt=W.y,oe=W.z):(St=0,jt=0,oe=0);const Be=Ht.convert(U.format),Qt=Ht.convert(U.type);let Tt;U.isData3DTexture?(C.setTexture3D(U,0),Tt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Tt=N.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Tt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const In=N.getParameter(N.UNPACK_ROW_LENGTH),te=N.getParameter(N.UNPACK_IMAGE_HEIGHT),fn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ki=N.getParameter(N.UNPACK_SKIP_ROWS),$e=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ft);const zs=w.isDataArrayTexture||w.isData3DTexture,de=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const vn=Rt.get(w),ks=Rt.get(U),en=Rt.get(vn.__renderTarget),Jn=Rt.get(ks.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,en.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<yt;Qn++)zs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,z,Ft+Qn),w.isDepthTexture?(de&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,z,oe+Qn),N.blitFramebuffer(bt,Ut,rt,gt,St,jt,rt,gt,N.DEPTH_BUFFER_BIT,N.NEAREST)):de?N.copyTexSubImage3D(Tt,z,St,jt,oe+Qn,bt,Ut,rt,gt):N.copyTexSubImage2D(Tt,z,St,jt,oe+Qn,bt,Ut,rt,gt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else de?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Tt,z,St,jt,oe,rt,gt,yt,Be,Qt,ue.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,z,St,jt,oe,rt,gt,yt,Be,ue.data):N.texSubImage3D(Tt,z,St,jt,oe,rt,gt,yt,Be,Qt,ue):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,St,jt,rt,gt,Be,Qt,ue.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,St,jt,ue.width,ue.height,Be,ue.data):N.texSubImage2D(N.TEXTURE_2D,z,St,jt,rt,gt,Be,Qt,ue);N.pixelStorei(N.UNPACK_ROW_LENGTH,In),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),N.pixelStorei(N.UNPACK_SKIP_PIXELS,fn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ki),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$e),z===0&&U.generateMipmaps&&N.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,W=null,z=0){return w.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],U=arguments[3],z=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,W,z)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,Ct.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class wl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new wl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rg extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new k;class ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=En(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=En(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=En(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=En(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=En(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _a extends Ls{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const Hs=new k,us=new k,ds=new k,fs=new zt,Gs=new zt,iu=new re,Fr=new k,Vs=new k,Br=new k,th=new zt,so=new zt,eh=new zt;class El extends Se{constructor(t=new _a){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cg(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new ia(n,3,0,!1)),hs.setAttribute("uv",new ia(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Or(Fr.set(-.5,-.5,0),ds,a,us,s,r),Or(Vs.set(.5,-.5,0),ds,a,us,s,r),Or(Br.set(.5,.5,0),ds,a,us,s,r),th.set(0,0),so.set(1,0),eh.set(1,1);let o=t.ray.intersectTriangle(Fr,Vs,Br,!1,Hs);if(o===null&&(Or(Vs.set(-.5,.5,0),ds,a,us,s,r),so.set(0,1),o=t.ray.intersectTriangle(Fr,Br,Vs,!1,Hs),o===null))return;const l=t.ray.origin.distanceTo(Hs);l<t.near||l>t.far||e.push({distance:l,point:Hs.clone(),uv:cn.getInterpolation(Hs,Fr,Vs,Br,th,so,eh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Or(i,t,e,n,s,r){fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gs.x=r*fs.x-s*fs.y,Gs.y=s*fs.x+r*fs.y):Gs.copy(fs),i.copy(t),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(iu)}class Pg extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,h=Je,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nh extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ps=new re,ih=new re,Hr=[],sh=new Xi,Dg=new re,Ws=new Vt,Xs=new dr;class Li extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),sh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Xs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),ih.multiplyMatrices(n,ps),Ws.matrixWorld=ih,Ws.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){const l=Hr[a];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pg(new Float32Array(s*this.count),s,this.count,_l,Cn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Tl extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Al extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new k,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qi extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],p=[];let _=0;const x=[],m=n/2;let u=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function M(){const g=new k,R=new k;let T=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const y=[],b=A/r,P=b*(e-t)+t;for(let F=0;F<=s;F++){const B=F/s,q=B*l+o,K=Math.sin(q),G=Math.cos(q);R.x=P*K,R.y=-b*n+m,R.z=P*G,d.push(R.x,R.y,R.z),g.set(K,E,G).normalize(),f.push(g.x,g.y,g.z),p.push(B,1-b),y.push(_++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){const b=x[y][A],P=x[y+1][A],F=x[y+1][A+1],B=x[y][A+1];(t>0||y!==0)&&(h.push(b,P,B),T+=3),(e>0||y!==r-1)&&(h.push(P,F,B),T+=3)}c.addGroup(u,T,0),u+=T}function v(g){const R=_,T=new zt,E=new k;let A=0;const y=g===!0?t:e,b=g===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),_++;const P=_;for(let F=0;F<=s;F++){const q=F/s*l+o,K=Math.cos(q),G=Math.sin(q);E.x=y*G,E.y=m*b,E.z=y*K,d.push(E.x,E.y,E.z),f.push(0,b,0),T.x=K*.5+.5,T.y=G*.5*b+.5,p.push(T.x,T.y),_++}for(let F=0;F<s;F++){const B=R+F,q=P+F;g===!0?h.push(q,q+1,B):h.push(q+1,q,B),A+=3}c.addGroup(u,A,g===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mi extends qi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Mi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fr extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new k,g=new k,R=new k;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],g),p(e[T+2],R),l(v,g,R,M)}function l(M,v,g,R){const T=R+1,E=[];for(let A=0;A<=T;A++){E[A]=[];const y=M.clone().lerp(g,A/T),b=v.clone().lerp(g,A/T),P=T-A;for(let F=0;F<=P;F++)F===0&&A===T?E[A][F]=y:E[A][F]=y.clone().lerp(b,F/P)}for(let A=0;A<T;A++)for(let y=0;y<2*(T-A)-1;y++){const b=Math.floor(y/2);y%2===0?(f(E[A][b+1]),f(E[A+1][b]),f(E[A][b])):(f(E[A][b+1]),f(E[A+1][b+1]),f(E[A+1][b]))}}function c(M){const v=new k;for(let g=0;g<r.length;g+=3)v.x=r[g+0],v.y=r[g+1],v.z=r[g+2],v.normalize().multiplyScalar(M),r[g+0]=v.x,r[g+1]=v.y,r[g+2]=v.z}function h(){const M=new k;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const g=m(M)/2/Math.PI+.5,R=u(M)/Math.PI+.5;a.push(g,1-R)}_(),d()}function d(){for(let M=0;M<a.length;M+=6){const v=a[M+0],g=a[M+2],R=a[M+4],T=Math.max(v,g,R),E=Math.min(v,g,R);T>.9&&E<.1&&(v<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,v){const g=M*3;v.x=t[g+0],v.y=t[g+1],v.z=t[g+2]}function _(){const M=new k,v=new k,g=new k,R=new k,T=new zt,E=new zt,A=new zt;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),g.set(r[y+6],r[y+7],r[y+8]),T.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),A.set(a[b+4],a[b+5]),R.copy(M).add(v).add(g).divideScalar(3);const P=m(R);x(T,b+0,M,P),x(E,b+2,v,P),x(A,b+4,g,P)}}function x(M,v,g,R){R<0&&M.x===1&&(a[v]=M.x-1),g.x===0&&g.z===0&&(a[v]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.vertices,t.indices,t.radius,t.details)}}class Rl extends fr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rl(t.radius,t.detail)}}class Cl extends fr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cl(t.radius,t.detail)}}class Pl extends fr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pl(t.radius,t.detail)}}class Dl extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,p=new k,_=new zt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const u=r+m/n*a;p.x=d*Math.cos(u),p.y=d*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){const m=x*(n+1);for(let u=0;u<n;u++){const M=u+m,v=M,g=M+n+1,R=M+n+2,T=M+1;o.push(v,g,T),o.push(g,R,T)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xn extends Ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ll extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lg extends Ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ro=new re,rh=new k,ah=new k;class su{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oh=new re,$s=new k,ao=new k;class Ig extends su{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),ao.copy(n.position),ao.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ao),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh)}}class Ug extends Ll{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ig}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zg extends su{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kg extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new zg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);class Ng{ctx=null;master=null;music=null;wanted=!1;started=!1;muted=!1;timer=0;night=!1;step=0;last=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.8,this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=0,this.music.connect(this.master)}this.ctx.state==="suspended"&&this.ctx.resume(),this.wanted=!0,this.master&&(this.master.gain.value=this.muted?0:.8),this.music&&(this.music.gain.value=this.muted?0:.2),this.started=!0}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:.8),this.music&&(this.music.gain.value=this.muted?0:.2),this.muted||(this.unlock(),this.play("ui")),this.muted}setNight(t){this.night=t}suspendIfHidden(){this.ctx&&(document.hidden?this.ctx.suspend():this.wanted&&!this.muted&&this.ctx.resume())}update(t){if(!this.started||!this.ctx||!this.music||this.muted||(this.timer-=t,this.timer>0))return;this.timer=this.night?.55:.72;const e=this.night?[98,116,130,146,174]:[262,294,330,392,440],n=e[this.step%e.length];this.step++,this.tone(n,this.night?.5:.42,this.night?"sine":"triangle",this.night?.028:.016,this.music)}play(t){if(!this.ctx||!this.master||!this.wanted||this.muted)return;const e=this.ctx.currentTime;e-this.last<.028&&(t==="shoot"||t==="hit"||t==="frost")||(this.last=e,t==="shoot"?this.blip(560,190,.055,"triangle",.055):t==="sword"?(this.blip(780,240,.065,"sawtooth",.04),this.noise(.045,.035,1600)):t==="frost"?(this.tone(1180,.08,"sine",.045,this.master),this.tone(1680,.11,"triangle",.035,this.master,.03)):t==="hit"?this.noise(.045,.045,950):t==="coin"?(this.tone(920,.065,"sine",.055,this.master),this.tone(1380,.095,"sine",.045,this.master,.045)):t==="build"?this.sweep(190,680,.2,.075):t==="talent"?(this.tone(587,.09,"triangle",.05,this.master),this.tone(880,.14,"triangle",.05,this.master,.06),this.tone(1174,.18,"sine",.04,this.master,.12)):t==="night"?this.sweep(230,92,.44,.085,"sawtooth"):t==="boss"?(this.sweep(145,62,.55,.1,"sawtooth"),this.noise(.22,.06,180)):t==="dawn"?(this.tone(523,.12,"triangle",.05,this.master),this.tone(659,.14,"triangle",.045,this.master,.08),this.tone(784,.2,"triangle",.04,this.master,.16)):t==="skill"?this.sweep(300,940,.18,.065):t==="slam"?(this.tone(68,.24,"sine",.1,this.master),this.noise(.18,.065,130)):t==="boom"?this.noise(.12,.075,420):t==="win"?[523,659,784,1046].forEach((n,s)=>this.tone(n,.18,"triangle",.055,this.master,s*.1)):t==="lose"?this.sweep(300,78,.52,.075,"sawtooth"):t==="ui"&&this.tone(660,.04,"triangle",.035,this.master))}blip(t,e,n,s,r){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,this.ctx.currentTime),a.frequency.exponentialRampToValueAtTime(Math.max(40,e),this.ctx.currentTime+n),o.gain.setValueAtTime(r,this.ctx.currentTime),o.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+n),a.connect(o),o.connect(this.master),a.start(),a.stop(this.ctx.currentTime+n+.02)}tone(t,e,n,s,r,a=0){if(!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.value=t,c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(s,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(r),l.start(o),l.stop(o+e+.02)}sweep(t,e,n,s,r="triangle"){this.blip(t,e,n,r,s)}noise(t,e,n){if(!this.ctx||!this.master)return;const s=Math.max(1,Math.floor(this.ctx.sampleRate*t)),r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=(Math.random()*2-1)*(1-h/s);const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n;const c=this.ctx.createGain();c.gain.value=e,o.connect(l),l.connect(c),c.connect(this.master),o.start()}}function Fg(i){return{x:Math.cos(i),z:-Math.sin(i)}}function Gr(i,t,e,n){const s=Fg(e),r=s.x*n*.5,a=s.z*n*.5;return[{x:i-r,z:t-a},{x:i+r,z:t+a}]}function yn(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-6;let c=((i-e)*a+(t-n)*o)/l;c=Math.max(0,Math.min(1,c));const h=e+a*c,d=n+o*c;return{d:Math.hypot(i-h,t-d),cx:h,cz:d,t:c}}function Il(i,t,e){let n=1e9;for(let s=0;s<e.length-1;s++){const r=e[s],a=e[s+1];n=Math.min(n,yn(i,t,r.x,r.z,a.x,a.z).d)}return e.length===1&&(n=Math.hypot(i-e[0].x,t-e[0].z)),n}function xa(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vr(i,t,e){return Math.max(t,Math.min(e,i))}function Bg(i,t){const e=Math.hypot(i,t)||1,n=-t/e,s=i/e;return Math.atan2(-s,n)}const Mn={spanX:40,spanZ:30};function xe(i,t,e,n,s,r,a,o=!0){return{id:i,kind:"wall",x:t,z:e,rot:Bg(n,s),len:r,cost:a,gate:o}}function ot(i,t,e,n,s={}){return{id:i,kind:t,x:e,z:n,rot:s.rot??0,len:s.len??1.6,cost:s.cost??0,hero:s.hero,gate:s.gate}}function D(i,t,e,n=0,s=.78){return{path:i,type:t,count:e,delay:n,gap:s}}const $n=[{id:1,name:"溪谷新村",blurb:"东边一条土路。先把墙和塔立上，再自己射。",biome:"valley",nights:6,startGold:2,seed:11,...Mn,castle:{x:-5,z:0},hills:[{x:-14,z:-7,r:7.2,h:2.5},{x:-13,z:7.5,r:5.2,h:1.7},{x:15.5,z:-8,r:4.2,h:1.5}],rivers:[{points:[{x:7,z:-16},{x:10,z:-4},{x:14,z:5},{x:11,z:16}],width:2.05}],pads:[ot("c","castle",-5,0,{len:2.4}),ot("h1","house",-8.3,-3.3),ot("h2","house",-8.2,3.5),xe("w1",2.5,.35,-5,-.4,7.2,4),ot("t1","tower",-.6,-2.5,{cost:3}),ot("b1","barracks",-2.4,4.5)],paths:[{id:"e",points:[{x:11.8,z:.7},{x:6.5,z:.75},{x:2.5,z:.35},{x:-1,z:0},{x:-5,z:0}]}],waves:[[D("e","barrel",6,.4,1.05)],[D("e","barrel",8,0,.8)],[D("e","barrel",11,0,.7)],[D("e","barrel",8,0,.72),D("e","barrel",8,6,.7)],[D("e","barrel",14,0,.62)],[D("e","barrel",10,0,.6),D("e","barrel",10,5,.58)]]},{id:2,name:"双河草甸",blurb:"南北两道渡口。投矛手会站在河对岸丢枪。",biome:"meadow",nights:7,startGold:8,seed:22,...Mn,castle:{x:-5,z:0},hills:[{x:-15,z:-8,r:5,h:1.6},{x:-14,z:9,r:4.5,h:1.4},{x:15,z:11,r:4,h:1.3}],rivers:[{points:[{x:-18,z:-6.6},{x:0,z:-7.3},{x:18,z:-6.2}],width:1.65},{points:[{x:-18,z:6.6},{x:0,z:7.3},{x:18,z:6.2}],width:1.65}],bridges:[{x1:3,z1:-9.2,x2:3,z2:-4.2,w:1.35},{x1:3,z1:4.2,x2:3,z2:9.2,w:1.35}],pads:[ot("c","castle",-5,0,{len:2.4}),ot("h1","house",-8.4,-2.6),ot("h2","house",-8.3,2.8),ot("h3","house",-2.6,-4.4),xe("wn",3,-6.6,0,6,5.4,3),xe("ws",3,6.6,0,-6,5.4,3),ot("t1","tower",-.2,-3.3),ot("t2","tower",-.2,3.5),ot("b1","barracks",-6.4,5)],paths:[{id:"n",points:[{x:3,z:-14},{x:3,z:-6.6},{x:.2,z:-2.2},{x:-5,z:0}]},{id:"s",points:[{x:3,z:14},{x:3,z:6.6},{x:.2,z:2.2},{x:-5,z:0}]}],waves:[[D("n","barrel",5),D("s","barrel",4,2)],[D("n","barrel",7),D("s","barrel",6,2)],[D("n","barrel",6),D("s","thrower",4,1.5),D("n","thrower",3,4)],[D("n","barrel",8),D("s","barrel",8,2)],[D("n","thrower",6),D("s","barrel",8,1),D("s","thrower",4,4)],[D("n","barrel",10),D("s","barrel",8,2),D("n","thrower",4,3)],[D("n","barrel",10),D("s","barrel",10,1.5),D("n","thrower",5,3),D("s","thrower",5,4)]]},{id:3,name:"风车丘陵",blurb:"主城在坡上。第三夜起，蝙蝠会飞过城墙。",biome:"hills",nights:7,startGold:9,seed:33,...Mn,castle:{x:-1.2,z:.2},hills:[{x:-1,z:0,r:7.4,h:1.85},{x:-14,z:-8,r:5,h:1.8},{x:14,z:10,r:4.5,h:1.4}],rivers:[{points:[{x:-18,z:11},{x:-6,z:12},{x:8,z:13}],width:1.4}],pads:[ot("c","castle",-1.2,.2,{len:2.4}),ot("h1","house",-7.2,1.2),ot("h2","house",-6.6,-3.6),ot("m1","mill",-8.6,-1.2),ot("f1","field",-10.4,1.6),ot("f2","field",-10.2,-3.4),xe("w1",4.2,.5,-5,-.2,6.4,4),ot("t1","tower",1.6,-2.6),ot("t2","tower",1.4,3),ot("b1","barracks",-4.6,3.6)],paths:[{id:"e",points:[{x:16,z:.8},{x:8,z:.7},{x:4.2,z:.5},{x:-1.2,z:.2}]},{id:"ne",points:[{x:12,z:-12},{x:6,z:-6},{x:2,z:-2.2},{x:-1.2,z:.2}]},{id:"se",points:[{x:12,z:12},{x:6,z:6.5},{x:2,z:2.4},{x:-1.2,z:.2}]}],waves:[[D("e","barrel",7)],[D("e","barrel",6),D("ne","barrel",5,2)],[D("e","barrel",6),D("ne","bat",4,1.2,.9),D("se","thrower",3,3)],[D("e","barrel",8),D("se","bat",5,2),D("ne","barrel",5,3)],[D("ne","bat",6),D("se","bat",5,1.5),D("e","barrel",8,2)],[D("e","thrower",6),D("ne","bat",6,1),D("se","barrel",8,2)],[D("e","boss",1,1.8,1),D("ne","caster",2,1.2,1.6),D("se","ram",1,2.8,1),D("e","barrel",7,2.2)]]},{id:4,name:"赤砂隘口",blurb:"两处窄口。攻城车专门砸墙，骑士能冲上去。",biome:"desert",nights:8,startGold:10,seed:44,...Mn,castle:{x:-5.2,z:0},hills:[{x:2,z:-8.5,r:4.2,h:2.3},{x:9,z:-9,r:3.4,h:2},{x:8,z:8.6,r:4.2,h:2.4},{x:1,z:9,r:3.2,h:1.8},{x:-14,z:-6,r:4,h:1.6}],rivers:[],pads:[ot("c","castle",-5.2,0,{len:2.4}),ot("h1","house",-8.6,-2.8),ot("h2","house",-8.5,3),ot("m1","mill",-11,.2),ot("f1","field",-11.2,3.2),xe("wn",6.5,-3.3,-6,.2,5.6,4),xe("ws",6.5,4.5,-6,-.2,5.6,4),ot("t1","tower",2.2,-2.2),ot("t2","tower",2.2,3.2),ot("b1","barracks",-2.4,4.6)],paths:[{id:"n",points:[{x:16,z:-3.2},{x:6.5,z:-3.3},{x:1,z:-1.4},{x:-5.2,z:0}]},{id:"s",points:[{x:16,z:4.6},{x:6.5,z:4.5},{x:1,z:1.6},{x:-5.2,z:0}]}],waves:[[D("n","barrel",6),D("s","barrel",5,2)],[D("n","barrel",7),D("s","thrower",4,1.5)],[D("n","barrel",6),D("s","siege",1,2,1),D("n","thrower",4,3)],[D("n","siege",1,0,1),D("s","barrel",8,1),D("n","barrel",6,2)],[D("s","siege",1),D("n","siege",1,3,1),D("n","thrower",5,1),D("s","thrower",4,2)],[D("n","barrel",10),D("s","barrel",8,2),D("n","siege",1,4,1)],[D("n","siege",2,0,2.2),D("s","siege",1,2,1),D("n","thrower",6,1),D("s","barrel",8,3)],[D("n","barrel",10),D("s","barrel",10,1),D("n","siege",2,3,2),D("s","thrower",6,2)]]},{id:5,name:"雪湖冻原",blurb:"湖面结着冰。只堵岸边的话，会有人从冰上绕到后面。",biome:"snow",nights:8,startGold:10,seed:55,...Mn,castle:{x:-6,z:0},hills:[{x:-14,z:-8,r:5.5,h:1.8},{x:-13,z:9,r:4.5,h:1.5},{x:15,z:-10,r:4,h:1.4}],rivers:[],ice:[{x:4.5,z:.4,rx:7.2,rz:5.2}],pads:[ot("c","castle",-6,0,{len:2.4}),ot("h1","house",-9.2,-3),ot("h2","house",-9.2,3.2),ot("m1","mill",-12,.2),ot("f1","field",-9.4,-5.4),ot("f2","field",-9.6,5.6),xe("wn",2,-7.2,-4,2,5.5,4),xe("ws",2.2,7.4,-4,-2,5.5,4),ot("t1","tower",-2.2,-3.6),ot("t2","tower",-2.2,3.8),ot("b1","barracks",-3.4,.2)],paths:[{id:"ice",points:[{x:15,z:.4},{x:4.5,z:.4},{x:-2,z:.2},{x:-6,z:0}]},{id:"n",points:[{x:14,z:-11},{x:6,z:-8.2},{x:2,z:-7.2},{x:-3,z:-3},{x:-6,z:0}]},{id:"s",points:[{x:13,z:11},{x:5,z:8.4},{x:2.2,z:7.4},{x:-3,z:3.2},{x:-6,z:0}]}],waves:[[D("n","barrel",6),D("s","barrel",5,2)],[D("ice","barrel",7),D("n","thrower",3,2)],[D("n","barrel",6),D("s","barrel",6,1.5),D("ice","thrower",4,3)],[D("ice","barrel",8),D("n","troll",1,2,1),D("s","thrower",4,3)],[D("n","barrel",8),D("s","troll",1,2,1),D("ice","barrel",6,3)],[D("ice","troll",2,0,2),D("n","thrower",5,1),D("s","barrel",6,2)],[D("n","troll",1),D("s","troll",1,2,1),D("ice","barrel",10,1),D("n","thrower",4,3)],[D("ice","boss",1,1.2,1),D("n","barrel",8,0),D("s","barrel",8,1.5),D("ice","thrower",4,4)]]},{id:6,name:"断桥峡",blurb:"地面敌人只能过四座桥。火矢手能一次烧一队。",biome:"canyon",nights:8,startGold:11,seed:66,...Mn,castle:{x:-6,z:0},hills:[{x:-15,z:-7,r:5,h:2.4},{x:-14,z:8,r:4.5,h:2.2},{x:15,z:-9,r:4,h:2.6},{x:14,z:9,r:4,h:2.5}],rivers:[{points:[{x:3.2,z:-16},{x:4,z:0},{x:3.2,z:16}],width:1.7}],bridges:[{x1:.6,z1:-7.2,x2:7.2,z2:-7.2,w:1.15},{x1:.6,z1:-2.4,x2:7.2,z2:-2.4,w:1.15},{x1:.6,z1:2.4,x2:7.2,z2:2.4,w:1.15},{x1:.6,z1:7.2,x2:7.2,z2:7.2,w:1.15}],pads:[ot("c","castle",-6,0,{len:2.4}),ot("h1","house",-9.2,-2.8),ot("h2","house",-9.2,3),ot("m1","mill",-12,.1),xe("wa",3.6,-7.2,-4,0,4.2,3),xe("wb",3.6,-2.4,-4,0,4.2,3),xe("wc",3.6,2.4,-4,0,4.2,3),xe("wd",3.6,7.2,-4,0,4.2,3),ot("t1","tower",-1.2,-4.6),ot("t2","tower",-1.2,4.8),ot("b1","barracks",-3.4,-3.6),ot("b2","barracks",-3.2,4.2)],paths:[{id:"a",points:[{x:15,z:-7.2},{x:3.6,z:-7.2},{x:-1,z:-3},{x:-6,z:0}]},{id:"b",points:[{x:15,z:-2.4},{x:3.6,z:-2.4},{x:-1.5,z:-1},{x:-6,z:0}]},{id:"c",points:[{x:15,z:2.4},{x:3.6,z:2.4},{x:-1.5,z:1},{x:-6,z:0}]},{id:"d",points:[{x:15,z:7.2},{x:3.6,z:7.2},{x:-1,z:3},{x:-6,z:0}]}],waves:[[D("b","barrel",6),D("c","barrel",5,2)],[D("a","barrel",5),D("d","barrel",5,1.5),D("b","thrower",3,3)],[D("b","bat",4),D("c","barrel",6,1),D("a","thrower",3,2)],[D("a","ram",1),D("d","caster",2,1.4,1.4),D("b","barrel",6,1),D("c","bat",4,2)],[D("a","barrel",6),D("b","bat",5,1),D("c","bat",5,1.4),D("d","thrower",4,2)],[D("b","siege",1),D("c","siege",1,2,1),D("a","bat",5,.5),D("d","barrel",7,2)],[D("a","barrel",7),D("b","barrel",6,1),D("c","bat",6,.6),D("d","siege",1,3,1)],[D("b","boss",1,2,1),D("a","ram",1,1.2,1),D("c","caster",2,1.8,1.5),D("d","bat",5,.8)]]},{id:7,name:"雨夜沼泽",blurb:"泥地拖慢所有人的脚。软泥死了会裂成两团。",biome:"swamp",nights:9,startGold:12,mud:!0,seed:77,...Mn,castle:{x:-1.5,z:0},hills:[{x:-14,z:-9,r:4,h:1.1},{x:14,z:10,r:4,h:1.1}],rivers:[{points:[{x:-16,z:-12},{x:-8,z:-10},{x:2,z:-12}],width:1.3},{points:[{x:6,z:12},{x:12,z:8},{x:16,z:2}],width:1.2}],pads:[ot("c","castle",-1.5,0,{len:2.4}),ot("h1","house",-5.2,-2.6),ot("h2","house",-5.2,2.8),ot("m1","mill",-7.6,.1),ot("f1","field",-7.8,3.2),xe("wn",-1.2,-5.2,0,5,5.2,4),xe("we",4.6,.2,-5,0,5.4,4),xe("ws",-1.4,5.4,0,-5,5.2,4),ot("t1","tower",1.6,-3.2),ot("t2","tower",1.6,3.4),ot("b1","barracks",-4.2,-5),ot("b2","barracks",-4.2,5.2)],paths:[{id:"n",points:[{x:-1,z:-14},{x:-1.2,z:-5.2},{x:-1.5,z:0}]},{id:"e",points:[{x:16,z:.4},{x:4.6,z:.2},{x:-1.5,z:0}]},{id:"s",points:[{x:-1,z:14},{x:-1.4,z:5.4},{x:-1.5,z:0}]},{id:"w",points:[{x:-16,z:-.4},{x:-8,z:-.2},{x:-1.5,z:0}]}],waves:[[D("e","barrel",7),D("n","barrel",4,2)],[D("e","slime",3,0,1.1),D("s","barrel",6,2)],[D("n","slime",3),D("s","slime",3,1.6),D("e","thrower",4,2)],[D("w","barrel",6),D("e","slime",4,1),D("n","bat",4,2)],[D("e","slime",4),D("w","slime",3,1.4),D("s","thrower",4,2),D("n","barrel",6,3)],[D("n","bat",5),D("s","bat",5,1),D("e","slime",4,2),D("w","barrel",6,2)],[D("e","slime",5),D("w","slime",4,1),D("n","thrower",5,2),D("s","barrel",7,2)],[D("n","slime",4),D("s","slime",4,1),D("e","bat",6,.5),D("w","bat",5,1.2)],[D("e","slime",5),D("w","slime",4,1),D("n","bat",6,.4),D("s","bat",6,.8),D("e","thrower",5,3)]]},{id:8,name:"群岛栈桥",blurb:"岛和岛之间只有栈桥。石魔像适合堵在桥头。",biome:"isles",nights:9,startGold:12,seed:88,...Mn,castle:{x:-3,z:0},hills:[{x:-3,z:0,r:4.6,h:.45}],rivers:[],islands:[{x:-3,z:0,r:5.4},{x:1.2,z:-8.2,r:3.5},{x:8.4,z:1.2,r:3.7},{x:.6,z:8.2,r:3.3}],bridges:[{x1:-1.2,z1:-3.6,x2:.6,z2:-6.2,w:1.15},{x1:1.2,z1:.4,x2:5.6,z2:.8,w:1.15},{x1:-1.4,z1:3.4,x2:-.2,z2:6.2,w:1.15}],pads:[ot("c","castle",-3,0,{len:2.2}),ot("h1","house",-5.2,-1.8),ot("m1","mill",-5.4,1.8),xe("wn",-.2,-5,1.2,-2.4,3.6,3),xe("we",3.2,.6,-4,-.3,3.8,3),ot("t1","tower",-1.2,-2.2),ot("t2","tower",-1,2.4),ot("b1","barracks",-4.6,-3.6),ot("gh","barracks",-.8,3.4,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:14,z:1.4},{x:8.4,z:1.2},{x:3.2,z:.6},{x:-3,z:0}]},{id:"n",points:[{x:4,z:-13},{x:1.2,z:-8.2},{x:-.2,z:-5},{x:-3,z:0}]},{id:"s",points:[{x:2,z:13},{x:.6,z:8.2},{x:-.6,z:4.6},{x:-3,z:0}]}],waves:[[D("e","barrel",7),D("n","barrel",4,2)],[D("e","thrower",4),D("s","barrel",6,1.5)],[D("e","bat",5),D("n","slime",3,1.4),D("s","barrel",5,2)],[D("n","bat",5),D("s","bat",4,1),D("e","siege",1,2,1)],[D("e","slime",4),D("n","troll",1,1.5,1),D("s","thrower",4,2)],[D("e","bat",6),D("s","slime",4,1),D("n","barrel",7,2)],[D("e","siege",1),D("n","bat",6,.6),D("s","bat",5,1),D("e","slime",3,3)],[D("n","troll",1),D("s","troll",1,2.2,1),D("e","bat",6,.4),D("e","barrel",6,2)],[D("e","siege",1),D("n","slime",4,.8),D("s","bat",6,.4),D("e","troll",1,3,1),D("n","thrower",4,2)]]},{id:9,name:"暮色王陵",blurb:"敌人顺着墓圈绕进来。法师会在圈上招木桶兵。",biome:"tomb",nights:9,startGold:13,seed:99,...Mn,castle:{x:0,z:0},hills:[{x:-14,z:0,r:4,h:1.3},{x:14,z:-8,r:3.5,h:1.2},{x:12,z:9,r:3.2,h:1.1}],rivers:[],pads:[ot("c","castle",0,0,{len:2.4}),ot("h1","house",-2.6,-2.4),ot("h2","house",2.6,-2.4),ot("m1","mill",-2.6,2.5),ot("f1","field",2.7,2.6),xe("we",6.2,.2,-4,0,4.6,4),xe("ww",-6.4,0,4,0,4.6,4),ot("t1","tower",3.2,3.3),ot("t2","tower",-3.3,-3.4),ot("b1","barracks",.1,4.2),ot("b2","barracks",.1,-4.3)],paths:[{id:"cw",points:[{x:14,z:-1},{x:8,z:-8.2},{x:-4,z:-9},{x:-11,z:-1},{x:-6.4,z:0},{x:0,z:0}]},{id:"in",points:[{x:14,z:1.2},{x:6.2,z:.2},{x:0,z:0}]},{id:"ccw",points:[{x:13,z:3},{x:8,z:8.4},{x:-3,z:9.2},{x:-10,z:2},{x:-6.4,z:.4},{x:0,z:0}]}],waves:[[D("in","barrel",8)],[D("cw","barrel",7),D("in","thrower",4,2)],[D("ccw","barrel",6),D("in","necro",1,1.5,1),D("cw","thrower",3,3)],[D("cw","necro",1),D("ccw","barrel",8,1),D("in","bat",4,2)],[D("in","barrel",8),D("cw","necro",2,2,2.4),D("ccw","thrower",4,1)],[D("cw","bat",5),D("ccw","bat",5,1),D("in","necro",2,2,2)],[D("cw","troll",1),D("ccw","slime",4,1.2),D("in","necro",2,.6,2),D("in","barrel",6,3)],[D("cw","necro",2,0,2.2),D("ccw","necro",2,1.5,2.2),D("in","bat",6,.4),D("in","troll",1,4,1)],[D("in","boss",1,1.4,1),D("cw","necro",2,0,2),D("ccw","barrel",8,1),D("in","bat",5,3)]]},{id:10,name:"暮守王城",blurb:"桥、高地、河岸一起开。第十夜，暮蚀巨像分三段打过来。",biome:"capital",nights:10,startGold:14,seed:1010,...Mn,castle:{x:-4,z:0},hills:[{x:-2,z:-7.2,r:5.2,h:1.7},{x:-14,z:6,r:4.5,h:1.6},{x:15,z:-9,r:4,h:1.5}],rivers:[{points:[{x:8.2,z:-16},{x:9,z:0},{x:7.6,z:16}],width:1.85}],bridges:[{x1:5.2,z1:.2,x2:12.4,z2:.3,w:1.4}],pads:[ot("c","castle",-4,0,{len:2.6}),ot("h1","house",-7.4,-3.4),ot("h2","house",-7.6,3.2),ot("m1","mill",-10.4,-.6),ot("f1","field",-10.6,2.4),ot("f2","field",-11.6,-3.2),xe("we",6.6,.25,-5,0,5.2,4),xe("wn",.4,-5.6,-3,3,5,4),xe("ws",1.2,6.2,-4,-2,5,4),ot("t1","tower",-1.6,-4.2),ot("t2","tower",2.4,-1.6),ot("t3","tower",2.2,3.4),ot("b1","barracks",-6.2,-5.4),ot("b2","barracks",-1.2,4.6),ot("gh","barracks",-1.4,-1.2,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:16,z:.4},{x:9,z:.3},{x:6.6,z:.25},{x:1,z:0},{x:-4,z:0}]},{id:"n",points:[{x:12,z:-12},{x:4,z:-8},{x:.4,z:-5.6},{x:-2,z:-2},{x:-4,z:0}]},{id:"s",points:[{x:14,z:11},{x:6,z:8},{x:1.2,z:6.2},{x:-2,z:2.4},{x:-4,z:0}]}],waves:[[D("e","barrel",8),D("n","barrel",4,2)],[D("e","barrel",7),D("s","thrower",4,1.5),D("n","barrel",5,3)],[D("e","bat",5),D("n","slime",3,1.2),D("s","barrel",6,2)],[D("e","siege",1),D("n","barrel",7,1),D("s","bat",4,2)],[D("n","troll",1),D("s","slime",4,1),D("e","thrower",5,2),D("e","barrel",6,3)],[D("e","siege",1),D("s","siege",1,2.4,1),D("n","bat",6,.5),D("e","necro",1,3,1)],[D("n","slime",4),D("s","slime",4,1),D("e","bat",6,.4),D("n","thrower",4,2)],[D("e","troll",1),D("n","troll",1,2,1),D("s","necro",2,1,2),D("e","barrel",8,3)],[D("e","siege",2,0,2.2),D("n","bat",7,.4),D("s","bat",6,.8),D("e","necro",2,2,2)],[D("e","boss",1,2,1),D("n","bat",6,.2),D("s","caster",2,1.2,1.5),D("e","ram",1,4.5,1),D("n","necro",1,4,1)]]}],Og={3:{name:"暗影领主·鸦冠",hp:340,phases:2},5:{name:"冰湖巨魔",hp:460,phases:2},6:{name:"暗影领主·蚀桥",hp:540,phases:2},9:{name:"王陵守卫",hp:620,phases:2},10:{name:"暗影领主·暮蚀王",hp:980,phases:3}};for(const i of $n){const t=Og[i.id];if(t)for(const e of i.waves[i.waves.length-1])e.type==="boss"&&(e.boss=t)}function Vn(i){const t=$n.find(e=>e.id===i);if(!t)throw new Error("missing level "+i);return t}function Hg(){return new URLSearchParams(location.search).get("_dw_locale")==="en"?"en":"zh"}const Gg={house:["民居","每天 +2 金"],"house-a":["联排屋","每天 +4 金"],"house-b":["瞭望民居","每天 +3 金，附近的人射得更快"],field:["农田","每天 +1 金。磨坊盖起来以后变成麦田"],mill:["磨坊","每天 +3 金"],"mill-a":["大磨坊","每天 +6 金"],"mill-b":["风车磨坊","每天 +4 金，每块相邻的田额外 +1"],wall:["城墙","挡住这条路上的地面敌人"],"wall-a":["石墙","血量加倍"],"wall-b":["尖刺墙","近战打墙的时候会自己受伤"],tower:["箭塔","自己找最近的敌人射"],"tower-a":["连弩塔","射得快，适合清小怪"],"tower-b":["狙弩塔","射程更远，优先打攻城车、巨魔和飞行单位"],"tower-frost":["冰霜塔","冰晶溅射，冻慢一整片敌人"],"tower-frost-2":["寒晶塔","更强的范围减速与冰霜伤害"],"castle-a":["王城","血量 +60%，附近友军减伤，并架起弩炮"],"castle-b":["指挥所","跟随的部队更快，驻守更耐打，下一局多一个祝福槽"],"castle-3":["加固主城","城墙再厚一截，弩炮射得更快"],"unit-spear":["长矛营","4 名长矛兵，第一下会把人顶开"],"unit-crossbow":["弩手营","4 名弩手，站在墙后点射"],"unit-knight":["骑士营","4 名骑士，会冲锋撞开敌人"],"unit-fire":["火矢营","4 名火矢手，箭落地烧一片"],"golem-a":["石心魔像","一只厚血魔像"],"golem-b":["震地魔像","砸地范围更大"],"golem-3":["加固石躯","血量和砸地再涨一截"],reinforce:["增援","再派 4 个人"],"king-arm":["国王武装","伤害和射程再升一档"],oil:["油锅","箭塔的箭会烧到落点周围"],treb:["投石机","城墙朝远处砸石头"]},Vg={house:["House","+2 gold each dawn"],"house-a":["Row houses","+4 gold each dawn"],"house-b":["Watch house","+3 gold, nearby allies shoot faster"],field:["Field","+1 gold. A mill turns it to wheat"],mill:["Mill","+3 gold each dawn"],"mill-a":["Great mill","+6 gold each dawn"],"mill-b":["Windmill","+4 gold, and +1 for each nearby field"],wall:["Wall","Stops ground enemies on this road"],"wall-a":["Stone wall","Double health"],"wall-b":["Spiked wall","Melee attackers bleed"],tower:["Arrow tower","Shoots the nearest enemy"],"tower-a":["Repeater","Fast shots for small enemies"],"tower-b":["Sniper","Long range, prefers siege, trolls, and fliers"],"tower-frost":["Frost Spire","Chills and slows enemies in an icy splash"],"tower-frost-2":["Glacier Spire","Deeper chill, wider frost burst and damage"],"castle-a":["Royal keep","+60% health, nearby armor, and a ballista"],"castle-b":["Command","Rallied troops move faster. Next run gains a perk slot"],"castle-3":["Reinforce keep","More health, faster ballista"],"unit-spear":["Spearmen","4 spears. The first hit knocks back"],"unit-crossbow":["Crossbows","4 crossbows for the wall"],"unit-knight":["Knights","4 riders with a charge"],"unit-fire":["Fire archers","4 archers. Arrows burn a patch"],"golem-a":["Stone heart","One very tough golem"],"golem-b":["Quake golem","A wider slam"],"golem-3":["Thicker stone","More health and a harder slam"],reinforce:["Reinforce","Send 4 more"],"king-arm":["King's arm","More damage and range"],oil:["Oil","Tower shots burn where they land"],treb:["Trebuchet","The wall throws stones"]};function Wg(i){const t=i==="zh",e=t?Gg:Vg;return{lang:i,title:t?"暮守王国":"Duskkeep",kicker:t?"黄昏王国":"A dusk kingdom",tagline:t?"白天把城建起来，夜里你亲自射。":"Build by day. Ride out and shoot by night.",enter:t?"进入领地":"Enter",choose:t?"今晚守哪一块":"Pick a land",progress:n=>t?`已守下 ${n} / 10`:`${n} / 10 cleared`,start:t?"出发":"March",back:t?"返回":"Back",unlock:t?"全部解锁试玩":"Unlock everything",unlockHelp:t?"十关、六种兵、三把弓、十二个祝福和六个词条都能直接试。关掉以后，还是你自己的通关记录。":"All 10 lands, 6 units, 3 bows, 12 perks, and 6 mutators. Turning it off restores your own progress.",weapon:t?"弓":"Bow",perks:t?"祝福":"Perks",perkSlots:n=>t?`带 ${n} 个`:`Bring ${n}`,mutators:t?"挑战词条":"Mutators",mutatorLock:t?"守下暮守王城后开放":"Clear the last land",endless:t?"长夜":"Long night",endlessHelp:t?"第十夜之后敌人还来。白天可以见好就收。":"After night 10 they keep coming. Bank the run by day.",locked:t?"还没打到":"Locked",nights:n=>t?`${n} 夜`:`${n} nights`,stars:n=>"★".repeat(n)+"☆".repeat(Math.max(0,3-n)),gold:t?"金":"gold",nightLabel:(n,s,r)=>r?t?`第 ${n} 夜 · 长夜`:`Night ${n} · long`:t?`第 ${n} / ${s} 夜`:`Night ${n} / ${s}`,phaseDay:t?"白天":"Day",phaseNight:t?"守夜":"Night",phaseDusk:t?"入夜":"Dusk",phaseDawn:t?"清晨":"Dawn",holdBuild:t?"按住建造":"Hold to build",holdNight:t?"按住入夜":"Hold to start night",holdUpgrade:t?"按住升级":"Hold to upgrade",noGold:t?"金币不够":"Not enough gold",skill:t?"技能":"Skill",rally:t?"号令":"Rally",hold:t?"驻守":"Hold",follow:t?"跟随":"Follow",stay:t?"驻守":"Stay",buildBtn:t?"建造":"Build",nightBtn:t?"入夜":"Night",bank:t?"见好就收":"Bank the run",help:t?"操作":"Controls",helpBody:t?["移动：桌面用 WASD 或方向键，手机拖动左下角摇杆。","战斗：国王会自动射箭，冷却好自动放箭雨；击败敌人掉金币，走近就能吸走。","建造与撤销：走到发光地块旁，点屏幕下方「建造」按钮（或按空格）确认建造或升级，站着不动不会乱扣钱。建完 3 秒内且还没挨打，可点「撤销」全额退回金币。","镜头切换：点右上角「全图 / 跟随」可查看整张战场或切回跟随国王（桌面也能按 V）。","玩法入口：菜单顶部有每日挑战、每周挑战和长夜无尽；往下拉可以配弓、祝福和变体。"].join(`
`):["Move: WASD / Arrow keys on desktop, or drag the lower-left joystick on mobile.","Combat: The King auto-fires arrows and skills. Defeated foes drop gold that magnets to you.","Build & Undo: Step near a glowing pad and tap Build (or press Space) to confirm. Standing idle never auto-spends gold. Within 3s—if undamaged—tap Undo for a full refund.","Camera: Tap Full Map / Follow at the top-right (or press V on desktop) to switch between overview and follow view.","Modes: Daily & Weekly seeded challenges and Endless mode sit at the top of the menu, with Bows, Blessings, and Mutators below."].join(`
`),close:t?"知道了":"Close",king:t?"国王":"King",down:n=>t?`国王倒地，${n.toFixed(0)} 秒后在主城爬起来`:`Down. Back in ${n.toFixed(0)}s`,resultWin:t?"天亮了":"You held till dawn",resultLose:t?"主城被攻破了":"The keep fell",resultNights:n=>t?`守过 ${n} 夜`:`${n} nights held`,resultCastle:n=>t?`主城还剩 ${n}% 血`:`Keep at ${n}%`,resultEconOk:t?"经济建筑一夜都没被拆掉":"Every economy building survived",resultEconBad:t?"有经济建筑被拆过，那天没有入账":"An economy building fell, so that dawn paid nothing",resultScore:n=>t?`分数 ${n}`:`Score ${n}`,next:t?"下一关":"Next land",retry:t?"再守一次":"Retry",map:t?"回领地":"Lands",bossPhase:(n,s)=>t?s===1?`${n}在召人`:s===2?`${n}开始撞墙`:`${n}狂暴了`:s===1?`${n} is calling`:s===2?`${n} is charging the walls`:`${n} is enraged`,action:n=>{const s=e[n.key];return s?n.key==="reinforce"?{label:s[0],detail:t?`再派 4 人，一共 ${n.count} 人`:`4 more, ${n.count} total`}:{label:s[0],detail:s[1]}:{label:n.key,detail:""}},weaponName:n=>t?n==="hunt"?"猎弓":n==="heavy"?"重弩":"符文弓":n==="hunt"?"Hunting bow":n==="heavy"?"Heavy crossbow":"Rune bow",weaponDetail:n=>t?n==="hunt"?"射得快。技能是向前一冲，落下一片箭雨。":n==="heavy"?"一箭很疼，能穿透。技能是一条直线上的贯穿。":"命中后会跳到旁边的敌人。技能给目标加伤。":n==="hunt"?"Fast shots. Skill: dash and rain arrows.":n==="heavy"?"Slow, hard, piercing. Skill: a line through everyone.":"Arrows bounce. Skill: marked enemies take more damage.",weaponLock:n=>t?n==="heavy"?"守下赤砂隘口":"守下群岛栈桥":n==="heavy"?"Clear the red pass":"Clear the isles",perkName:n=>({harvest:["丰收","Harvest"],bastion:["坚壁","Bastion"],quick:["快弦","Quick string"],bounty:["赏金","Bounty"],march:["急行军","Forced march"],mender:["修补匠","Mender"],ember:["余烬","Ember"],cavalry:["铁骑","Cavalry"],heart:["巨石之心","Stone heart"],aegis:["城防护盾","Aegis"],dawn:["黎明馈赠","Dawn gift"],lone:["孤王","Lone king"]})[n][t?0:1],perkDetail:n=>({harvest:["每个还在出钱的经济建筑，每天多 1 金","+1 gold from each paying building"],bastion:["城墙血量 +30%","Walls have +30% health"],quick:["国王射速 +20%","The king shoots 20% faster"],bounty:["击杀更常掉金币","Kills drop coins more often"],march:["部队移动 +25%","Troops move 25% faster"],mender:["入夜结束时，建筑先回复 20% 血","Buildings heal 20% when the night ends"],ember:["燃烧时间翻倍","Burns last twice as long"],cavalry:["骑士冲锋伤害 +50%","Knight charges hit 50% harder"],heart:["石魔像血量 +40%","The golem has +40% health"],aegis:["主城每夜挡下第一下","The keep ignores the first hit each night"],dawn:["每天清晨额外 2 金","+2 gold every dawn"],lone:["没有部队跟随时，国王伤害 +35%","King damage +35% when nobody is following"]})[n][t?0:1],mutatorName:n=>({noTowers:["无箭塔","No towers"],halfGold:["经济减半","Half economy"],haste:["敌人加速","Haste"],longNights:["夜数 +2","+2 nights"],frailKing:["国王血量减半","Frail king"],moreBats:["飞翼增多","More bats"]})[n][t?0:1],mutatorDetail:n=>({noTowers:["这局不能造箭塔","Tower pads are closed"],halfGold:["起始金和清晨入账减半","Start gold and dawn income are halved"],haste:["敌人跑得更快","Enemies move faster"],longNights:["在原有夜数后再守两夜","Two extra nights"],frailKing:["国王最大生命减半","King health is halved"],moreBats:["从第二夜起，每夜多一队蝙蝠","Extra bats from night 2"]})[n][t?0:1],unitName:n=>({spear:["长矛兵","Spear"],crossbow:["弩手","Crossbow"],knight:["骑士","Knight"],fire:["火矢手","Fire archer"],golem:["石魔像","Golem"]})[n][t?0:1],banner:(n,s,r,a)=>t?n==="no-gold"?"金币不够":n==="night"?`第 ${s??1} 夜开始了`:n==="dawn"?"清晨。被拆掉的房子自己立起来，但今天不产金。":n==="aegis"?"城防护盾挡下了这一下":n==="boss-1"?`${r??"巨像"}在召人`:n==="boss-2"?`${r??"巨像"}开始撞墙`:n==="boss-3"?`${r??"暗影领主"}狂暴了`:n==="boss-summon"?`${r??"暗影领主"}召出了暗影兵！`:n==="boss-shock"?`${r??"暗影领主"}震碎了地面！`:n==="down"?"国王倒了，过几秒在主城爬起来":n==="tut-move"?a?"拖动左下摇杆移动，走到发亮的地块旁边。":"WASD 移动。走到发亮的地块旁边。":n==="tut-build"?a?"点下方「建造」按钮确认建造，不会自动扣钱。":"按空格或点下方「建造」确认建造，不会自动扣钱。":n==="tut-night"?a?"准备好了，按住右下角「入夜」。":"准备好了，在空地上按住空格，或者按住右下角的入夜。":n==="win"?"这一片守住了":n==="lose"?"主城没了":"":n==="no-gold"?"Not enough gold":n==="night"?`Night ${s??1}`:n==="dawn"?"Dawn. Ruins stand back up, but they pay nothing today.":n==="aegis"?"The aegis stopped that hit":n==="boss-1"?`${r??"The giant"} is calling`:n==="boss-2"?`${r??"The giant"} charges the walls`:n==="boss-3"?`${r??"Dusk Lord"} is enraged`:n==="boss-summon"?`${r??"Dusk Lord"} summons minions!`:n==="boss-shock"?`${r??"Dusk Lord"} unleashes a shockwave!`:n==="down"?"The king is down":n==="tut-move"?a?"Drag the left stick to ride up to a glowing pad.":"WASD. Ride up to a glowing pad.":n==="tut-build"?a?"Tap Build below to confirm—no auto-spending.":"Press Space or click Build below to confirm.":n==="tut-night"?a?"Ready? Hold Night at the lower right.":"Hold Space on open ground, or hold Night.":n==="win"?"The land held":n==="lose"?"The keep fell":"",padPrice:(n,s)=>t?`${n}  ${s}金`:`${n}  ${s}`,resume:t?"继续选关":"Continue",levelName:(n,s)=>t?s:lh[n]?.name??s,levelBlurb:(n,s)=>t?s:lh[n]?.blurb??s,levelSubtitle:n=>t?Xg[n]??"":$g[n]??"",camFull:t?"全图":"Map",camFollow:t?"跟随":"Follow",dailyTitle:t?"每日挑战":"Daily Challenge",weeklyTitle:t?"每周挑战":"Weekly Challenge",challengePlay:t?"开打":"Play",challengeNone:t?"还没打过":"No record yet",challengeBest:(n,s)=>t?`最佳：第 ${n} 夜${s>0?` · ★${s}`:""}`:`Best: Wave ${n}${s>0?` · ★${s}`:""}`,endlessTitle:t?"长夜无尽":"Endless Night",endlessPlay:t?"进入长夜":"Play Endless",endlessLock:t?"通关第 10 关或勾选「全部解锁」后可进长夜":"Clear Land 10 or enable Unlock All for Endless",loadoutJump:t?"配装 / 变体 ↓":"Loadout ↓",talentsBtn:t?"王廷天赋":"Royal Talents",talentsTitle:t?"王廷天赋":"Royal Talents",talentsReset:t?"重置退还":"Refund All",talentsMax:t?"已满级":"MAX",talentsUpgrade:n=>t?`升级 (${n}👑)`:`Upgrade (${n}👑)`,talentName:n=>({towers:["箭楼精工","Tower Craft"],fortress:["石墙加固","Stone Masonry"],king:["王室剑术","Royal Arms"],treasury:["开局军费","War Chest"],economy:["丰饶税赋","Crown Tithe"],frost:["极寒符文","Permafrost"]})[n][t?0:1],talentDetail:(n,s)=>t?n==="towers"?`箭塔射程与攻速 +${s*6}%（下级 +${(s+1)*6}%）`:n==="fortress"?`城墙与主城血量 +${s*12}%（下级 +${(s+1)*12}%）`:n==="king"?`国王伤害 +${s*10}%、技能冷却 -${s*7}%`:n==="treasury"?`每局开局多带 +${s*3} 金币`:n==="economy"?`民居与风车每波额外产 +${s} 金`:`冰霜减速 +${(s*.6).toFixed(1)} 秒、冰伤 +${s*15}%`:n==="towers"?`Tower range & fire rate +${s*6}%`:n==="fortress"?`Wall & Keep HP +${s*12}%`:n==="king"?`King damage +${s*10}%, skill CD -${s*7}%`:n==="treasury"?`+${s*3} starting gold each run`:n==="economy"?`+${s} dawn gold per house & mill`:`Frost slow +${(s*.6).toFixed(1)}s, frost dmg +${s*15}%`,crownsReward:n=>t?`本局获得：👑 +${n} 王冠徽记`:`Earned: 👑 +${n} Royal Crowns`,onboardHint:t?"点发光地基建一座塔，再点「迎战黑夜」":"Step to a glowing pad to build a tower, then tap Start Night",startNightBtn:t?"迎战黑夜":"Start Night"}}const Xg={1:"溪谷单道 · 筑墙入门",2:"秋河双渡 · 夹岸守桥",3:"风车高地 · 首次防空",4:"赤岩双口 · 攻城车袭",5:"冰湖阔路 · 巨魔压境",6:"深谷四桥 · 取舍防线",7:"雨沼泥途 · 分裂史莱姆",8:"沙洲栈桥 · 唤醒魔像",9:"环道王陵 · 双阶守墓人",10:"石城王都 · 三阶暮蚀巨像"},$g={1:"Single Valley Road · First Stand",2:"Autumn Twin Fords · Bridge Defense",3:"Windmill Ridge · First Air Raid",4:"Red Canyon Gaps · Siege Assault",5:"Frozen Lake Crossing · Troll March",6:"Four-Bridge Chasm · Split Fronts",7:"Rain Marsh · Splitting Slimes",8:"Isle Causeways · Golem Awakening",9:"Ring Tomb · Two-Phase Warden",10:"Stone Royal Capital · Three-Phase Colossus"},lh={1:{name:"Creek Hamlet",blurb:"One dirt road from the east. Wall and tower first, then shoot."},2:{name:"Twin Meadow",blurb:"Two fords. Throwers stand on the far bank."},3:{name:"Mill Hills",blurb:"The keep sits on the hill. Bats cross the wall from night 3."},4:{name:"Red Pass",blurb:"Two rock gaps. Siege carts start on night 3."},5:{name:"Frozen Lake",blurb:"The ice is a road. A troll walks it on the last night."},6:{name:"Broken Span",blurb:"Four bridges. Hold the ones you can afford."},7:{name:"Rain Marsh",blurb:"Mud underfoot. Slimes split when they die."},8:{name:"Isle Bridges",blurb:"Sand islands. A hero pad can raise a golem."},9:{name:"Dusk Tomb",blurb:"A ring road. The tomb guard has two phases."},10:{name:"Duskkeep",blurb:"The last castle. The colossus has three phases."}};function ch(){return{moveX:0,moveZ:0,space:!1,buildButton:!1,confirmBuild:!1,undoBuild:!1,nightButton:!1,choiceHold:-1,choicePick:-1,skill:!1,rally:!1,group:0,swapMelee:!1,swapRanged:!1,bank:!1}}class qg{stickX=0;stickY=0;space=!1;buildButton=!1;confirmBuild=!1;undoBuild=!1;nightButton=!1;choiceHold=-1;choicePick=-1;skill=!1;rally=!1;group=0;swapMelee=!1;swapRanged=!1;bank=!1;choiceMode=!1;keys=new Set;stickPointer=-1;stickOrigin={x:0,y:0};attach(){window.addEventListener("keydown",t=>{if(!t.repeat){if(this.keys.add(t.code),this.choiceMode){const e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(t.code);e>=0&&(this.choicePick=e)}(t.code==="ShiftLeft"||t.code==="ShiftRight"||t.code==="KeyQ")&&(this.skill=!0),t.code==="KeyR"&&(this.rally=!0),t.code==="KeyZ"&&(this.swapMelee=!0),t.code==="KeyX"&&(this.swapRanged=!0),t.code==="KeyB"&&(this.bank=!0),t.code==="Space"&&document.body.dataset.mode==="play"&&(this.confirmBuild=!0),this.choiceMode||(t.code==="Digit1"&&(this.group=1),t.code==="Digit2"&&(this.group=2),t.code==="Digit3"&&(this.group=3),t.code==="Digit4"&&(this.group=4)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault()}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.stickX=0,this.stickY=0,this.stickPointer=-1})}bindStick(t){const e=()=>t.querySelector(".knob"),s=a=>{if(a.pointerId!==this.stickPointer)return;a.preventDefault();const o=a.clientX-this.stickOrigin.x,l=a.clientY-this.stickOrigin.y,c=Math.hypot(o,l);if(c<3){this.stickX=0,this.stickY=0;const f=e();f&&(f.style.transform="translate(0px, 0px)");return}const h=Math.min(46,c);this.stickX=o/c*(h/46),this.stickY=-(l/c)*(h/46);const d=e();d&&(d.style.transform=`translate(${o/c*h}px, ${l/c*h}px)`)};t.addEventListener("pointerdown",a=>{a.preventDefault(),this.stickPointer=a.pointerId,this.stickOrigin={x:a.clientX,y:a.clientY},t.classList.add("active");try{t.setPointerCapture(a.pointerId)}catch{}s(a)}),t.addEventListener("pointermove",s);const r=a=>{if(a.pointerId!==this.stickPointer)return;this.stickPointer=-1,this.stickX=0,this.stickY=0,t.classList.remove("active");const o=e();o&&(o.style.transform="translate(0px, 0px)")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}pickChoice(t){this.choicePick=t}pressConfirm(){this.confirmBuild=!0}pressUndo(){this.undoBuild=!0}dropLatches(){this.confirmBuild=!1,this.undoBuild=!1}snapshot(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);let s=this.choiceHold;if(this.choiceMode){const o=["Digit1","Digit2","Digit3","Digit4","Digit5"].findIndex(l=>this.keys.has(l));o>=0&&(s=o)}const r=this.confirmBuild,a=this.undoBuild;return this.confirmBuild=!1,this.undoBuild=!1,{moveX:t,moveZ:e,space:this.keys.has("Space")||this.keys.has("Enter"),buildButton:this.buildButton,confirmBuild:r,undoBuild:a,nightButton:this.nightButton,choiceHold:s,choicePick:this.choicePick,skill:this.skill,rally:this.rally,group:this.group,swapMelee:this.swapMelee,swapRanged:this.swapRanged,bank:this.bank}}endFrame(){this.choicePick=-1,this.skill=!1,this.rally=!1,this.group=0,this.swapMelee=!1,this.swapRanged=!1,this.bank=!1}}const sa=new vi(1,1,1),Tn=new Mi(1,1,6),ln=new Mi(1,1,4),le=new qi(1,1,1,8),oo=new qi(.78,1,1,8),Gn=new Cl(1,0),Ee=new Pl(1,0),ra=new Map,hh=new Map,sn=new xn({color:"#ffd98a",emissive:new At("#ff9d3b"),emissiveIntensity:.25,roughness:.4,metalness:0,flatShading:!0}),An=new xn({color:"#ffb84d",emissive:new At("#ff7b24"),emissiveIntensity:.55,roughness:.3,metalness:0,flatShading:!0}),fi=new xn({color:"#8ff5eb",emissive:new At("#42e6d8"),emissiveIntensity:.65,roughness:.25,metalness:.1,flatShading:!0});function Yg(i){const t=Math.max(0,Math.min(1,i));sn.emissiveIntensity=.18+t*2.15,An.emissiveIntensity=.45+t*2.35,fi.emissiveIntensity=.55+t*1.45}function Ve(i,t="",e=0){const n="s|"+i+"|"+t+"|"+e;let s=ra.get(n);return s||(s=new xn({color:i,flatShading:!0,roughness:.84,metalness:.04,emissive:new At(t||"#000000"),emissiveIntensity:e}),ra.set(n,s)),s}function un(i,t=.36,e=.58){const n="m|"+i+"|"+t+"|"+e;let s=ra.get(n);return s||(s=new xn({color:i,flatShading:!0,roughness:t,metalness:e}),ra.set(n,s)),s}function nr(i,t=1){const e=i+"|"+t;let n=hh.get(e);return n||(n=new $i({color:i,transparent:t<1,opacity:t,depthWrite:t>=1}),hh.set(e,n)),n}function L(i,t,e,n,s,r,a,o,l="",c=!0){const h=typeof t=="string"?Ve(t):t,d=new Vt(sa,h);return d.scale.set(e,n,s),d.position.set(r,a,o),d.name=l,d.castShadow=c,d.receiveShadow=!0,i.add(d),d}function ct(i,t,e,n,s,r,a,o,l,c="",h=!0){const d=typeof e=="string"?Ve(e):e,f=new Vt(t,d);return f.scale.set(n,s,r),f.position.set(a,o,l),f.name=c,f.castShadow=h,f.receiveShadow=!0,i.add(f),f}function uh(i,t,e,n,s){const r=new Se;return r.name=t,r.position.set(e,n,s),i.add(r),r}function aa(i,t,e,n,s,r,a,o,l="#5e3d26",c=0){const h=new be;h.position.set(t,e,n),h.rotation.y=c;const d=Math.hypot(s*.56,r),f=Math.atan2(r,s*.52),p=new Vt(sa,Ve(o));p.scale.set(d,.09,a+.16),p.position.set(-s*.27,r*.5,0),p.rotation.z=f,p.castShadow=!0,p.receiveShadow=!0,h.add(p);const _=new Vt(sa,Ve(o));_.scale.set(d,.09,a+.16),_.position.set(s*.27,r*.5,0),_.rotation.z=-f,_.castShadow=!0,_.receiveShadow=!0,h.add(_),L(h,l,.1,.1,a+.2,0,r+.02,0,"",!1),L(h,"#efe5d2",s*.72,r*.55,a*.94,0,r*.26,0,"",!1),L(h,"#efe5d2",s*.38,r*.35,a*.94,0,r*.62,0,"",!1),i.add(h)}function lo(i,t,e,n,s,r,a){for(let h=0;h<r;h++){const d=r===1?0:-t/2+.11+h/(r-1)*(t-.22);L(i,s,.22,.22,.2,d,n,-e/2+.2/2,"",!0),L(i,s,.22,.22,.2,d,n,e/2-.2/2,"",!0)}for(let h=1;h<a-1;h++){const d=-e/2+.1+h/(a-1)*(e-.2);L(i,s,.2,.22,.22,-t/2+.2/2,n,d,"",!0),L(i,s,.2,.22,.22,t/2-.2/2,n,d,"",!0)}}function ru(i){const t=new be;t.name="king";const e=un("#f2c244",.28,.72),n=un("#d6dde6",.32,.65);L(t,"#f6f2e9",.68,.42,1.18,0,.66,.04),L(t,"#ede7dc",.56,.36,.38,0,.68,-.44),L(t,"#1d5c8c",.74,.28,.58,0,.7,.04),L(t,e,.76,.07,.6,0,.56,.04,"",!1);const s=L(t,"#f2ede3",.26,.42,.32,0,.94,-.5);s.rotation.x=.32;const r=L(t,"#faf7f0",.22,.22,.46,0,1.08,-.78);r.rotation.x=.18,L(t,"#3b322c",.14,.12,.14,0,1.04,-1.01,"",!1),L(t,e,.25,.06,.1,0,1.1,-.72,"",!1),L(t,"#f6f2e9",.06,.12,.06,-.07,1.22,-.66,"",!1),L(t,"#f6f2e9",.06,.12,.06,.07,1.22,-.66,"",!1),uh(t,"nose",0,1.04,-1.06);for(const l of[-.21,.21])L(t,"#f0ebe1",.12,.48,.12,l,.26,-.36,"leg"),L(t,"#f0ebe1",.12,.48,.12,l,.26,.38,"leg");L(t,"#ded6c8",.1,.32,.18,0,1.02,-.34,"",!1);const a=L(t,"#e5ded0",.12,.38,.16,0,.66,.68);a.rotation.x=.42,L(t,"#1d6c8e",.46,.46,.34,0,1.18,0),L(t,e,.48,.08,.36,0,1,0,"",!1),L(t,"#e8b998",.24,.24,.24,0,1.52,-.04),uh(t,"chest",0,1.26,-.06);const o=L(t,"#c83830",.42,.56,.08,0,1.12,.24);if(o.rotation.x=.28,L(t,e,.28,.09,.28,0,1.66,-.04,"",!1),L(t,e,.06,.12,.06,-.1,1.75,-.12,"",!1),L(t,e,.07,.15,.07,0,1.77,-.14,"",!1),L(t,e,.06,.12,.06,.1,1.75,-.12,"",!1),i==="heavy")L(t,"#5a3822",.12,.1,.62,.26,1.26,-.3),L(t,n,.58,.08,.1,.26,1.28,-.48),L(t,e,.08,.08,.28,.26,1.32,-.52,"",!1);else if(i==="rune"){const l=L(t,"#3e5878",.07,.42,.07,.28,1.44,-.28);l.rotation.x=-.35;const c=L(t,"#3e5878",.07,.42,.07,.28,1.12,-.28);c.rotation.x=.35,ct(t,Ee,fi,.09,.12,.09,.28,1.62,-.36,"",!1),ct(t,Ee,fi,.09,.12,.09,.28,.94,-.36,"",!1),L(t,fi,.05,.05,.42,.28,1.28,-.42,"",!1)}else{const l=L(t,"#7d4e2a",.06,.4,.06,.28,1.42,-.26);l.rotation.x=-.38;const c=L(t,"#7d4e2a",.06,.4,.06,.28,1.12,-.26);c.rotation.x=.38,L(t,"#f5e6c4",.04,.04,.44,.28,1.27,-.4,"",!1)}return t}function au(i){const t=new be;t.name=i;const e=un("#cfd8e2",.34,.6),n=un("#e8b842",.3,.68);if(i==="golem")return ct(t,Gn,"#7f8a96",.78,.68,.64,0,.82,0),ct(t,Gn,"#568a54",.56,.28,.48,0,1.26,.04),ct(t,Gn,"#6b7480",.44,.38,.4,0,1.44,-.04),L(t,"#5a6370",.32,.64,.32,-.64,.84,-.04,"arm"),L(t,"#5a6370",.32,.64,.32,.64,.84,-.04,"arm"),L(t,"#4d5560",.24,.42,.26,-.24,.24,0,"leg"),L(t,"#4d5560",.24,.42,.26,.24,.24,0,"leg"),ct(t,Ee,fi,.16,.24,.12,0,.9,-.34,"",!1),L(t,An,.09,.07,.06,-.12,1.48,-.24,"",!1),L(t,An,.09,.07,.06,.12,1.48,-.24,"",!1),t;if(i==="knight"){L(t,"#594136",.6,.36,.98,0,.58,0),L(t,"#2b5f8e",.64,.24,.56,0,.6,0),L(t,"#4a362c",.22,.3,.36,0,.86,-.44);for(const r of[-.19,.19])L(t,"#3f2e26",.1,.4,.1,r,.24,-.3,"leg"),L(t,"#3f2e26",.1,.4,.1,r,.24,.3,"leg");return L(t,e,.42,.44,.3,0,1.12,-.02),L(t,e,.26,.24,.26,0,1.44,-.04),L(t,"#d64236",.09,.2,.24,0,1.62,.02,"",!1),L(t,"#6e482c",.06,.06,1.48,.26,1.12,-.52),ct(t,ln,e,.09,.26,.09,.26,1.12,-1.32,"",!1).rotation.x=-Math.PI/2,L(t,n,.04,.18,.26,.26,1.22,-1.04,"",!1),L(t,"#2b5f8e",.08,.4,.32,-.26,1.08,-.1,"",!1),L(t,n,.1,.14,.14,-.27,1.1,-.1,"",!1),t}return L(t,i==="fire"?"#c84632":i==="crossbow"?"#2f6b54":"#2b5f8e",.38,.48,.28,0,.76,0),L(t,"#e6b896",.22,.22,.22,0,1.14,0),L(t,"#4c3828",.11,.4,.11,-.11,.26,0,"leg"),L(t,"#4c3828",.11,.4,.11,.11,.26,0,"leg"),i==="spear"?(ct(t,Tn,e,.22,.16,.22,0,1.3,0),L(t,"#7a5230",.06,.06,1.48,.2,.94,-.2),ct(t,ln,e,.08,.24,.08,.2,.94,-1,"",!1).rotation.x=-Math.PI/2,L(t,"#2b5f8e",.08,.48,.34,-.24,.82,-.06,"",!1),L(t,n,.1,.12,.12,-.25,.84,-.06,"",!1)):i==="crossbow"?(ct(t,Tn,"#235240",.22,.22,.22,0,1.3,.02),L(t,"#6d482c",.1,.09,.46,.06,.94,-.28),L(t,e,.48,.07,.09,.06,.96,-.44)):(ct(t,Tn,"#9e2e24",.22,.22,.22,0,1.3,.02),L(t,"#7a3b24",.07,.52,.07,.22,1,-.22),ct(t,Ee,An,.1,.1,.1,.22,1.02,-.4,"",!1)),t}function ou(i){const t=new be;t.name=i;const e=Ve("#ff5c38","#ff4220",1.8),n=Ve("#e8dfd2","#ffffff",.18),s=un("#34384a",.4,.55);if(i==="bat")return ct(t,Gn,"#342d4c",.22,.18,.34,0,.24,0),L(t,"#563b6e",.68,.05,.34,-.38,.28,0,"wing"),L(t,"#563b6e",.68,.05,.34,.38,.28,0,"wing"),L(t,"#e84a5f",.22,.06,.08,-.34,.28,-.15,"",!1),L(t,"#e84a5f",.22,.06,.08,.34,.28,-.15,"",!1),L(t,e,.07,.07,.06,-.07,.28,-.22,"",!1),L(t,e,.07,.07,.06,.07,.28,-.22,"",!1),t;if(i==="slime"||i==="slimelet"){const r=i==="slime"?.56:.34;return ct(t,Gn,Ve("#68d658","#3ea838",.35),r,r*.82,r,0,r*.68,0),L(t,"#162418",.09,.09,.06,-r*.22,r*.82,-r*.55,"",!1),L(t,"#162418",.09,.09,.06,r*.22,r*.82,-r*.55,"",!1),t}if(i==="siege"){L(t,"#5c3a24",.94,.52,1.38,0,.58,0),aa(t,0,.84,0,1.02,.38,1.32,"#9e2e2a","#3a2418"),ct(t,le,"#7a4e30",.18,1.45,.18,0,.56,-.42).rotation.x=Math.PI/2,ct(t,Ee,s,.26,.26,.34,0,.56,-1.18);for(const r of[-.52,.52])for(const a of[-.42,.42]){const o=ct(t,le,"#2c2420",.24,.1,.24,r,.24,a);o.rotation.z=Math.PI/2}return t}if(i==="troll")return ct(t,Gn,"#5f8c4e",.74,.86,.64,0,.94,0),ct(t,Gn,"#4e7840",.42,.38,.38,0,1.64,-.06),L(t,n,.08,.26,.08,-.24,1.88,-.08,"",!1),L(t,n,.08,.26,.08,.24,1.88,-.08,"",!1),L(t,e,.09,.07,.06,-.11,1.68,-.32,"",!1),L(t,e,.09,.07,.06,.11,1.68,-.32,"",!1),L(t,"#5a3820",.18,.18,1.05,.56,1.08,-.32,"arm"),L(t,"#4a6c3c",.22,.42,.22,-.22,.24,0,"leg"),L(t,"#4a6c3c",.22,.42,.22,.22,.24,0,"leg"),t;if(i==="ram"){L(t,"#3e2a1e",1.06,.56,1.54,0,.58,0),aa(t,0,.86,0,1.16,.44,1.48,"#474d5e","#2b2f3a"),L(t,"#b83034",.14,.9,.48,0,1.32,.35,"",!1),ct(t,le,"#6e462a",.22,1.75,.22,0,.54,-.45).rotation.x=Math.PI/2,ct(t,ln,un("#d49b4b",.35,.7),.32,.44,.32,0,.54,-1.42).rotation.x=-Math.PI/2;for(const r of[-.58,.58])for(const a of[-.48,.48]){const o=ct(t,le,"#232024",.26,.12,.26,r,.26,a);o.rotation.z=Math.PI/2}return t}if(i==="caster"){const r=Ve("#b76eff","#9d4edd",2);return ct(t,Tn,"#261c3d",.44,1.02,.44,0,.62,0),L(t,"#1b132e",.26,.26,.26,0,1.24,0),ct(t,Tn,"#3b235a",.3,.36,.3,0,1.48,.02),L(t,r,.08,.06,.05,-.07,1.26,-.14,"",!1),L(t,r,.08,.06,.05,.07,1.26,-.14,"",!1),ct(t,Ee,r,.18,.22,.18,.36,1.38,-.16,"",!1),ct(t,Ee,r,.1,.14,.1,-.34,1.12,.12,"",!1),t}if(i==="boss"){ct(t,Gn,"#2d2846",1.2,1.4,.96,0,1.38,0),L(t,"#b83034",.9,.36,1.02,0,1.62,0),ct(t,Gn,"#1f1a32",.64,.54,.54,0,2.42,-.04),L(t,e,.18,.11,.1,-.2,2.48,-.34,"",!1),L(t,e,.18,.11,.1,.2,2.48,-.34,"",!1),L(t,An,.2,.56,.12,0,1.45,-.5,"",!1);const r=un("#e8b948",.32,.72);return ct(t,le,r,.46,.18,.46,0,2.72,-.04,"",!1),ct(t,ln,r,.14,.48,.14,0,3.04,-.26,"",!1),ct(t,ln,n,.18,.74,.18,-.48,2.86,-.04),ct(t,ln,n,.18,.74,.18,.48,2.86,-.04),L(t,"#5a1d4a",1.28,1.28,.16,0,1.35,.54,"",!1),L(t,s,.38,1.22,.38,.92,1.24,-.1,"arm"),L(t,"#b83034",.56,.44,.44,.92,.62,-.42),t}return i==="thrower"?(L(t,"#a83232",.36,.5,.28,0,.72,0),L(t,n,.2,.2,.2,0,1.1,0),ct(t,Tn,"#7a2024",.22,.22,.22,0,1.26,.02),L(t,e,.06,.05,.05,-.06,1.12,-.11,"",!1),L(t,e,.06,.05,.05,.06,1.12,-.11,"",!1),L(t,"#7a5230",.07,.07,.92,.24,.96,-.26),ct(t,ln,n,.08,.2,.08,.24,.96,-.76,"",!1).rotation.x=-Math.PI/2,t):i==="necro"?(ct(t,Tn,"#302446",.42,.96,.42,0,.52,0),L(t,n,.22,.22,.22,0,1.16,0),ct(t,Tn,"#221836",.26,.3,.26,0,1.36,.02),L(t,fi,.07,.06,.05,-.06,1.18,-.12,"",!1),L(t,fi,.07,.06,.05,.06,1.18,-.12,"",!1),L(t,"#4a382c",.06,1.12,.06,.28,.86,-.08),ct(t,Ee,fi,.14,.18,.14,.28,1.48,-.08,"",!1),t):(ct(t,le,"#b83634",.34,.56,.34,0,.58,0),ct(t,le,s,.36,.08,.36,0,.72,0),L(t,"#342828",.12,.28,.12,-.15,.22,.04,"leg"),L(t,"#342828",.12,.28,.12,.15,.22,.04,"leg"),L(t,n,.28,.24,.24,0,.98,0),ct(t,ln,s,.24,.22,.24,0,1.18,0),L(t,e,.06,.05,.05,-.07,1,-.13,"",!1),L(t,e,.06,.05,.05,.07,1,-.13,"",!1),L(t,n,.09,.12,.46,.26,.72,-.22),t)}function Kg(i){L(i,"#8a8278",.8,.22,.5,-.18,.11,.06,"rubble",!0),L(i,"#6f6860",.48,.18,.42,.28,.09,-.14,"rubble",!0),L(i,"#7a5234",.65,.08,.1,.02,.22,.08,"rubble",!0).rotation.y=.5}function co(i,t,e,n,s,r,a){const o=ct(i,Tn,a,s,r,s,t,e,n);o.rotation.y=Math.PI/6}function Zr(i,t,e,n,s,r,a){const o=new be,l=new be;l.name="intact";const c=new be;c.name="ruin",Kg(c),o.add(l,c);const h="#ece3d0",d="#d6cab4",f="#9e9688",p="#6e462a",_="#b84434",x="#2c4c78",m=un("#ebc046",.3,.7),u=un("#424856",.42,.58);if(i==="castle"){const M=e==="a"?1.28:1,v=t>=3?.38:t>=2?.18:0,g=1.65*M+v;L(l,"#7c766c",2.84,1.4,2.54,0,-.68,0,"",!1),L(l,f,2.75,.34,2.45,0,.17,0),L(l,d,2.48,.42,2.18,0,.52,0),lo(l,2.48,2.18,.82,h,6,5),L(l,h,1.56,g,1.44,0,.72+g/2,0);const R=.72+g;L(l,d,1.72,.18,1.6,0,R+.06,0),lo(l,1.72,1.6,R+.24,h,4,4);const T=ct(l,ln,x,1.15,.92,1.08,0,R+.62,0);T.rotation.y=Math.PI/4,ct(l,Ee,m,.14,.2,.14,0,R+1.14,0,"",!1),L(l,p,.06,.78,.06,0,R+1.42,0,"",!1),L(l,"#cc3a32",.48,.24,.05,.24,R+1.62,0,"",!1),L(l,m,.14,.12,.06,.22,R+1.62,0,"",!1);for(const E of[-1,1])for(const A of[-1,1]){const y=E*1.08,b=A*.94,P=1.25+v*.6;ct(l,le,d,.26,P,.26,y,.34+P/2,b),co(l,y,.34+P+.24,b,.34,.48,_)}L(l,d,.72,.76,.24,0,.72,-.78),L(l,p,.46,.56,.16,0,.64,-.86),L(l,u,.42,.06,.18,0,.72,-.87,"",!1),L(l,sn,.18,.28,.06,-.34,1.38,-.73,"",!1),L(l,sn,.18,.28,.06,.34,1.38,-.73,"",!1),L(l,sn,.18,.28,.06,0,1.48,.73,"",!1),L(l,sn,.06,.28,.18,-.79,1.42,0,"",!1),L(l,sn,.06,.28,.18,.79,1.42,0,"",!1),ct(l,Ee,An,.12,.14,.12,-.44,.92,-.96,"",!1),ct(l,Ee,An,.12,.14,.12,.44,.92,-.96,"",!1),t>=2&&(L(l,p,.68,.24,.42,1.12,1.28,-.18),L(l,m,.36,.36,.08,0,1.14,-.84,"",!1)),e==="b"&&(L(l,m,.46,.68,.08,-1.16,1.36,-.1,"",!1),L(l,"#cc3a32",.32,.48,.1,-1.16,1.36,-.12,"",!1))}else if(i==="house"){const M=e==="a"?3:1;for(let v=0;v<M;v++){const g=(v-(M-1)/2)*.98,R=M===3?v===1?-.16:.14:0,T=M===3&&v===1?.82:.7;L(l,f,.94,1.25,.86,g,-.46,R,"",!1),L(l,f,.92,.16,.84,g,.08,R),L(l,"#f4ecdc",.86,T,.78,g,.16+T/2,R);for(const E of[-.41,.41])for(const A of[-.37,.37])L(l,p,.08,T+.02,.08,g+E,.16+T/2,R+A,"",!1);aa(l,g,.16+T,R,.96,.52,.86,_),L(l,d,.18,.44,.18,g+.24,.16+T+.36,R+.16),L(l,p,.2,.34,.06,g-.14,.32,R-.4,"",!1),L(l,sn,.16,.18,.06,g+.18,.5,R-.4,"",!1),L(l,sn,.06,.18,.16,g+.44,.5,R,"",!1)}e==="b"&&(L(l,d,.54,1.05,.54,.72,.54,.16),lo(l,.58,.58,1.14,h,2,2),ct(l,Ee,An,.14,.16,.14,.72,1.24,.16,"",!1))}else if(i==="field"){L(l,"#6a4c32",1.72,.08,1.28,0,.04,0,"",!1);const M=s?"#ebbf48":"#4ea854",v=s?"#f7d972":"#6cc464";for(let g=0;g<5;g++){const R=-.64+g*.32;L(l,g%2===0?M:v,.2,.36+g%2*.08,.96,R,.24,0,"",!1)}for(const g of[-.84,.84]){for(const R of[-.62,.62])L(l,p,.08,.38,.08,g,.19,R,"",!1);L(l,p,.05,.05,1.26,g,.28,0,"",!1)}L(l,p,1.68,.05,.05,0,.28,.62,"",!1),s&&(ct(l,le,"#f0c858",.2,.3,.2,.66,.2,-.44).rotation.z=Math.PI/2)}else if(i==="mill"){const M=e==="a"?1.85:1.5;ct(l,le,"#7c766c",.88,1.3,.88,0,-.62,0,"",!1),ct(l,le,f,.84,.32,.84,0,.16,0),ct(l,oo,h,.72,M,.72,0,.32+M/2,0),ct(l,le,p,.68,.1,.68,0,.32+M*.52,0),co(l,0,.32+M+.36,0,.86,.74,_),ct(l,Ee,m,.1,.14,.1,0,.32+M+.76,0,"",!1),L(l,p,.24,.44,.1,0,.52,-.66,"",!1),L(l,sn,.16,.2,.08,0,.32+M*.7,.6,"",!1);const v=new be;v.name="blade",v.position.set(0,.32+M*.74,-.74);const g=e==="b"?1.75:1.45,R=e==="b"?"#f7e2a4":"#f5eedc";L(v,p,.12,.12,.2,0,0,.08,"",!1);for(let T=0;T<4;T++){const E=new be;E.rotation.z=T*Math.PI/2+Math.PI/4,L(E,p,.07,g*.55,.05,0,g*.28,0,"",!1),L(E,R,.22,g*.42,.03,.1,g*.34,-.02,"",!1),v.add(E)}l.add(v)}else if(i==="wall"){const M=Math.max(2.2,r),v=e==="a"?1.52:1.2,g=e==="a"?h:d,R=(T,E)=>{const A=Math.max(2,Math.floor(E/.48));for(let y=0;y<A;y++){const b=T+(y+.5)/A*E;L(l,h,.24,.22,.22,b,v+.12,-.14),L(l,h,.24,.18,.16,b,v+.1,.16)}};if(a){const T=Math.max(.75,(M-1.28)/2);L(l,"#7c766c",M+.4,1.35,.62,0,-.66,0,"",!1),L(l,f,T,.26,.58,-(T/2+.64),.13,0),L(l,g,T,v,.48,-(T/2+.64),v/2,0),L(l,f,T,.26,.58,T/2+.64,.13,0),L(l,g,T,v,.48,T/2+.64,v/2,0),R(-(T+.64),T),R(.64,T),L(l,h,.26,v+.34,.64,-.64,(v+.34)/2,0),L(l,h,.26,v+.34,.64,.64,(v+.34)/2,0),L(l,h,1.48,.34,.62,0,v+.18,0),R(-.68,1.36),L(l,p,1.06,.96,.16,0,.48,0,"",!1),L(l,u,1.04,.08,.18,0,.68,0,"",!1),L(l,u,1.04,.08,.18,0,.32,0,"",!1)}else L(l,"#7c766c",M+.4,1.35,.62,0,-.66,0,"",!1),L(l,f,M,.26,.58,0,.13,0),L(l,g,M,v,.48,0,v/2,0),R(-M/2,M);for(const T of[-1,1]){const E=T*(M/2);L(l,h,.56,v+.28,.66,E,(v+.28)/2,0),ct(l,Ee,An,.12,.14,.12,E,v+.38,0,"",!1)}if(e==="a"){const T=Math.max(2,Math.floor(M/1.4));for(let E=0;E<T;E++){const A=-M/2+.5+E/Math.max(1,T-1)*(M-1);a&&Math.abs(A)<.85||L(l,f,.22,v*.72,.74,A,v*.36,0)}}if(e==="b"){const T=Math.max(5,Math.floor(M/.55));for(let E=0;E<T;E++){const A=-M/2+.35+E/Math.max(1,T-1)*(M-.7),y=ct(l,ln,u,.1,.38,.1,A,.45,.36);y.rotation.x=.72}}}else if(i==="tower"&&e==="c"){const M="#b8d0dc",v="#6e8b9c",g=Ve("#7bf3ff","#38bdf8",1.25),R=Ve("#38bdf8","#0ea5e9",.85),T=t>=2?2.85:2.35;ct(l,le,"#6e7f8c",.78,1.35,.78,0,-.65,0,"",!1),ct(l,le,v,.74,.38,.74,0,.19,0),ct(l,oo,M,.56,T,.56,0,.38+T/2,0);const E=.38+T;ct(l,le,v,.7,.24,.7,0,E,0),ct(l,Ee,g,.42,t>=2?1.18:.92,.42,0,E+(t>=2?.82:.65),0,"",!1);for(let A=0;A<4;A++){const y=A*Math.PI/2+Math.PI/4,b=Math.cos(y)*.46,P=Math.sin(y)*.46;ct(l,ln,R,.16,.52,.16,b,E+.34,P,"",!1)}if(t>=2)for(let A=0;A<4;A++){const y=A*Math.PI/2;ct(l,Ee,g,.13,.22,.13,Math.cos(y)*.66,E+.95,Math.sin(y)*.66,"",!1)}}else if(i==="tower"){const M=e==="b",v=M?3.2:e==="a"?2.25:2.45,g=M?.46:.62;ct(l,le,"#7c766c",g+.18,1.35,g+.18,0,-.65,0,"",!1),ct(l,le,f,g+.14,.38,g+.14,0,.19,0),ct(l,oo,h,g,v,g,0,.38+v/2,0);const R=.38+v;ct(l,le,p,g+.18,.36,g+.18,0,R-.06,0),ct(l,le,d,g+.14,.16,g+.14,0,R+.16,0),co(l,0,R+(M?.68:.46),0,g+.34,M?1.1:.72,M?x:_),ct(l,Ee,m,.1,.16,.1,0,R+(M?1.26:.86),0,"",!1),ct(l,Ee,An,.13,.16,.13,0,R+.04,-(g+.2),"",!1),L(l,sn,.12,.24,.08,0,.38+v*.56,-g*.86,"",!1),L(l,"#282220",.08,.28,.08,0,.38+v*.3,-g*.92,"",!1),e==="a"&&(L(l,p,.68,.12,.22,0,R+.02,-g*.6),L(l,u,.58,.08,.12,0,R+.1,-g*.82))}else{L(l,"#7c766c",2.42,1.3,1.4,0,-.62,0,"",!1),L(l,f,2.36,.22,1.34,0,.11,0),L(l,"#e8dec8",2.16,.84,1.14,0,.64,0);for(const v of[-1.04,0,1.04])L(l,p,.12,.88,1.18,v,.64,0,"",!1);aa(l,0,1.06,0,1.36,.54,2.3,_,"#5e3d26",Math.PI/2),L(l,p,.44,.56,.1,0,.5,-.58,"",!1),L(l,sn,.2,.2,.08,-.62,.68,-.58,"",!1),L(l,sn,.2,.2,.08,.62,.68,-.58,"",!1),ct(l,le,un("#c8d2de"),.16,.05,.16,.56,.4,-.62,"",!1).rotation.x=Math.PI/2;const M=n==="knight"?"#d6dde6":n==="fire"?"#e65a28":n==="crossbow"?"#347a5c":n==="golem"?"#8a96a6":"#2b5f8e";L(l,p,.08,1.85,.08,-.96,1.1,-.46,"",!1),L(l,M,.56,.34,.06,-.68,1.82,-.46,"",!1),L(l,m,.12,.12,.12,-.96,2.04,-.46,"",!1)}return o}function Zg(i){const t=new be,e=i==="tower"?"#b84434":i==="barracks"?"#2b5f8e":i==="wall"?"#8c867c":i==="mill"||i==="field"?"#4fa856":i==="castle"?"#ebc046":"#c85a3a";return ct(t,le,"#968e80",.84,.9,.84,0,-.44,0,"",!1),ct(t,le,"#cfc4ae",.82,.1,.82,0,.05,0,"",!1),ct(t,le,"#ebe2cf",.64,.13,.64,0,.065,0,"",!1),ct(t,le,un("#e6bc4a",.35,.55),.72,.04,.72,0,.12,0,"",!1),i==="tower"?(ct(t,le,e,.16,.36,.16,0,.3,0,"",!1),ct(t,Tn,e,.22,.2,.22,0,.56,0,"",!1)):i==="wall"?L(t,e,.52,.2,.16,0,.24,0,"",!1):(L(t,e,.24,.22,.24,0,.24,0,"",!1),ct(t,ln,e,.22,.18,.22,0,.44,0,"",!1).rotation.y=Math.PI/4),t}function jg(){const i=new Vt(le,un("#f2c444",.25,.78));return i.scale.set(.24,.07,.24),i.castShadow=!0,i}function Jg(i){const t=i==="fire",e=i==="frost",n=i==="shadow",s=i==="mark",r=i==="enemy",a=e?"#7bf3ff":n?"#c77dff":t?"#ff8438":s?"#6ef5e8":r?"#ff5448":i==="bolt"?"#eef4ff":"#fff0b0",o=new Vt(e||n?Ee:sa,nr(a)),l=i==="bolt"||r||e||n;return o.scale.set(l?e||n?.2:.11:.07,l?e||n?.2:.11:.07,e||n?.28:t?.42:.72),o}const dh=new Map;function lu(i,t="#1c2a28"){const e=t+"|"+i;let n=dh.get(e);if(!n){const r=document.createElement("canvas");r.width=256,r.height=96;const a=r.getContext("2d");a&&(a.clearRect(0,0,256,96),a.font="700 60px Palatino, 'Songti SC', serif",a.textAlign="center",a.textBaseline="middle",a.lineWidth=10,a.strokeStyle="rgba(250, 245, 232, 0.88)",a.strokeText(i,128,50),a.fillStyle=t,a.fillText(i,128,50)),n=new Tl(r),n.colorSpace=Ce,dh.set(e,n)}const s=new El(new _a({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.7,.64,1),s}const fh=new Map;function Qg(i,t=!0){const e=(t?"1|":"0|")+i;let n=fh.get(e);if(!n){const a=document.createElement("canvas");a.width=192,a.height=192;const o=a.getContext("2d");if(o){o.clearRect(0,0,192,192),o.save(),o.beginPath(),o.arc(96,101,68,0,Math.PI*2),o.fillStyle="rgba(8, 12, 18, 0.52)",o.fill(),o.restore();const h=o.createRadialGradient(82,78,8,96,96,68);t?(h.addColorStop(0,"#2f3542"),h.addColorStop(1,"#161a22")):(h.addColorStop(0,"#2c2926"),h.addColorStop(1,"#1a1816")),o.beginPath(),o.arc(96,96,64,0,Math.PI*2),o.fillStyle=h,o.fill(),o.lineWidth=10,o.strokeStyle=t?"#f3c552":"#8b7d6b",o.stroke(),o.beginPath(),o.arc(96,96,55,0,Math.PI*2),o.lineWidth=2.5,o.strokeStyle=t?"rgba(255, 240, 190, 0.45)":"rgba(200, 185, 165, 0.2)",o.stroke();const d=i.length>=2?72:84;o.font=`800 ${d}px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.lineJoin="round",o.strokeStyle="rgba(10, 12, 18, 0.9)",o.strokeText(i,96,99),o.fillStyle=t?"#fff4cc":"#c7baa4",o.fillText(i,96,99)}n=new Tl(a),n.colorSpace=Ce,n.anisotropy=4,fh.set(e,n)}const s=new El(new _a({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.42,1.42,1),s.renderOrder=10,s}const t_=9460,Sn=new Map;function e_(i){if(typeof i=="number"&&Number.isFinite(i))return i;if(typeof i=="string"){const t=i.trim();if(/^\d+$/.test(t))return Number(t);const e=t.split(".").map(n=>parseInt(n,10));if(e.length>=2&&Number.isFinite(e[0])&&Number.isFinite(e[1]))return e[0]*1e3+e[1]*10+(Number.isFinite(e[2])?e[2]:0)}return null}function va(){if(!(typeof window>"u"))return window.xhs}function Ul(){const i=va();return!!(i&&i.miniTool)}async function cu(){const i=va(),t=i&&i.miniTool;if(!t||typeof t.getStorage!="function"||typeof t.setStorage!="function")return!1;let e=i&&i.launchOptions?i.launchOptions.buildVersion||i.launchOptions.appVersion:void 0;if(e===void 0&&typeof t.getLaunchOptions=="function")try{const s=await t.getLaunchOptions();e=s&&(s.buildVersion!==void 0?s.buildVersion:s.appVersion)}catch{e=void 0}if(e==null||e==="")return!0;const n=e_(e);return n===null?!0:n>=t_}async function n_(i){if(Ul()){const t=va(),e=t&&t.miniTool;if(!await cu()||!e||typeof e.getStorage!="function")return Sn.get(i)??null;try{const n=await e.getStorage({key:i});return n&&typeof n.data=="string"&&n.data.length>0?(Sn.set(i,n.data),n.data):Sn.get(i)??null}catch{return Sn.get(i)??null}}try{const t=typeof localStorage<"u"?localStorage.getItem(i):null;return typeof t=="string"&&Sn.set(i,t),t}catch{return Sn.get(i)??null}}function i_(i){if(Sn.has(i))return Sn.get(i)??null;if(Ul())return null;try{const t=typeof localStorage<"u"?localStorage.getItem(i):null;return typeof t=="string"&&Sn.set(i,t),t}catch{return null}}async function s_(i,t){if(Sn.set(i,t),Ul()){const e=va(),n=e&&e.miniTool;if(!await cu()||!n||typeof n.setStorage!="function")return!1;try{const s=await n.setStorage({key:i,data:t});return!s||!s.errMsg?!0:s.errMsg==="setStorage:ok"}catch{return!1}}try{return typeof localStorage<"u"?(localStorage.setItem(i,t),!0):!1}catch{return!1}}const zl="duskkeep-meta-v1",oa=[{id:"hunt",need:0},{id:"heavy",need:4},{id:"rune",need:8}],Ma=["harvest","quick","bastion","bounty","march","mender","dawn","ember","cavalry","aegis","heart","lone"],kl=["noTowers","halfGold","haste","longNights","frailKing","moreBats"],Nl=["towers","fortress","king","treasury","economy","frost"],ya={towers:{id:"towers",max:5,costs:[2,4,7,11,16],icon:"🏹"},fortress:{id:"fortress",max:5,costs:[2,4,7,11,16],icon:"🧱"},king:{id:"king",max:5,costs:[2,4,7,11,16],icon:"⚔"},treasury:{id:"treasury",max:5,costs:[3,5,8,12,18],icon:"🪙"},economy:{id:"economy",max:5,costs:[3,6,10,15,22],icon:"🌾"},frost:{id:"frost",max:5,costs:[2,4,7,11,16],icon:"❄"}};function Gi(){return{towers:0,fortress:0,king:0,treasury:0,economy:0,frost:0}}function r_(i){const t=Gi();if(!i||typeof i!="object")return t;const e=i;for(const n of Nl){const s=e[n];typeof s=="number"&&Number.isFinite(s)&&(t[n]=Math.max(0,Math.min(ya[n].max,Math.floor(s))))}return t}function hu(i,t){const e=ya[i];return t>=e.max?null:e.costs[t]??null}function la(i){let t=0;for(const e of Nl){const n=i[e]||0,s=ya[e].costs;for(let r=0;r<n&&r<s.length;r++)t+=s[r]}return t}function uu(i,t){const e=i.talents[t]||0,n=hu(t,e);return n===null||i.crowns<n?!1:(i.crowns-=n,i.talents[t]=e+1,!0)}function du(i){const t=la(i.talents);return t<=0?0:(i.crowns+=t,i.talents=Gi(),t)}function fu(i){const t=Math.max(1,i.nights)*2,e=i.win?5+i.stars*2:1,n=i.bossKills*3,s=i.challenge?3:i.endless?2:0;return Math.max(2,t+e+n+s)}function jr(){return{v:1,cleared:[],stars:{},scores:{},unlockAll:!1,weapon:"hunt",perks:[],mutators:[],commandPost:!1,endless:!1,dailyBest:{},weeklyBest:{},crowns:0,crownsEarned:0,talents:Gi(),onboarded:!1}}function Fl(i){if(!i)return jr();try{const t=JSON.parse(i),e=jr(),n=typeof t.crowns=="number"&&Number.isFinite(t.crowns)?Math.max(0,Math.floor(t.crowns)):0,s=r_(t.talents),r=typeof t.crownsEarned=="number"&&Number.isFinite(t.crownsEarned)?Math.max(n+la(s),Math.floor(t.crownsEarned)):n+la(s);return{...e,...t,v:1,cleared:Array.isArray(t.cleared)?t.cleared.filter(a=>typeof a=="number"):[],stars:t.stars&&typeof t.stars=="object"?t.stars:{},scores:t.scores&&typeof t.scores=="object"?t.scores:{},perks:Array.isArray(t.perks)?t.perks.filter(a=>Ma.includes(a)):[],mutators:Array.isArray(t.mutators)?t.mutators.filter(a=>kl.includes(a)):[],weapon:t.weapon==="heavy"||t.weapon==="rune"||t.weapon==="hunt"?t.weapon:"hunt",dailyBest:ph(t.dailyBest),weeklyBest:ph(t.weeklyBest),crowns:n,crownsEarned:r,talents:s,onboarded:!!t.onboarded}}catch{return jr()}}function a_(){return Fl(i_(zl))}async function o_(i){const t=await n_(zl);if(!t)return!1;const e=Fl(t);return Object.assign(i,e),!0}function Qe(i){return s_(zl,JSON.stringify(i))}function pu(i){return Object.values(i.stars).reduce((t,e)=>t+(e||0),0)}function Bl(i,t){if(t.unlockAll)return!0;const e=Ma.indexOf(i);return pu(t)>=e+1}function Ol(i,t){if(t.unlockAll)return!0;const e=oa.find(n=>n.id===i);return!e||e.need===0?!0:t.cleared.some(n=>n>=e.need)}function Hl(i){return i.unlockAll||i.cleared.includes(10)}function pr(i,t){return i<=1||t.unlockAll?!0:t.cleared.includes(i-1)}function Gl(i){return i.commandPost||i.unlockAll?4:3}function Js(i,t){if(i==="spear"||t.unlockAll)return!0;const e=i==="crossbow"?1:i==="knight"?3:i==="fire"?5:7;return t.cleared.some(n=>n>=e)}function qs(i,t){if(t.unlockAll)return!0;const e=i==="house"||i==="mill"?2:i==="tower"?3:i==="wall"?4:6;return t.cleared.some(n=>n>=e)}function Yi(i){Ol(i.weapon,i)||(i.weapon="hunt");const t=Gl(i);i.perks=i.perks.filter(e=>Bl(e,i)).slice(0,t),Hl(i)||(i.mutators=[]),!i.cleared.includes(10)&&!i.unlockAll&&(i.endless=!1)}function ph(i){const t={};if(!i||typeof i!="object")return t;for(const[e,n]of Object.entries(i))if(n&&typeof n=="object"){const s=n;typeof s.wave=="number"&&typeof s.stars=="number"&&(t[e]={wave:Math.max(0,Math.floor(s.wave)),stars:Math.max(0,Math.floor(s.stars))})}return t}function l_(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619)>>>0;return t>>>0}function Qs(i){i.s=i.s+1831565813>>>0;let t=Math.imul(i.s^i.s>>>15,1|i.s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}function mh(i,t,e){const n=[...i],s=[];for(;s.length<t&&n.length>0;){const r=Math.floor(Qs(e)*n.length);s.push(n.splice(r,1)[0])}return s}function c_(i=new Date){const t=i.getFullYear(),e=String(i.getMonth()+1).padStart(2,"0"),n=String(i.getDate()).padStart(2,"0");return`${t}-${e}-${n}`}function h_(i=new Date){const t=new Date(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())),e=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-e);const n=new Date(Date.UTC(t.getUTCFullYear(),0,1)),s=Math.ceil(((t.getTime()-n.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(s).padStart(2,"0")}`}function Bi(i,t=new Date){const e=i==="daily"?c_(t):h_(t),n={s:l_(`duskkeep:${i}:${e}`)},s=i==="daily"?[1,2,3,4,5,6,7,8,9,10]:[4,5,6,7,8,9,10],r=s[Math.floor(Qs(n)*s.length)],a=oa[Math.floor(Qs(n)*oa.length)].id,o=mh(Ma,2,n),l=i==="daily"?1+Math.floor(Qs(n)*2):2+Math.floor(Qs(n)*2),c=mh(kl,l,n);return{kind:i,key:e,levelId:r,weapon:a,perks:o,mutators:c}}const yi={valley:{sky:"#8ecae6",fog:"#b4dfdc",nightSky:"#151f3d",nightFog:"#1b284d",hemiSky:"#cde8ff",hemiGround:"#3b6e56",nightHemiSky:"#6f92e0",nightHemiGround:"#243056",sun:"#fff3d6",moon:"#8eb4f8",treeA:"#68b84c",treeB:"#368649",treeTip:"#88d45c",rock:"#dcd4c0",rockB:"#8f9eae",mountain:"#dfd8c6",mountainDark:"#7e8d9e",cliff:"#9ea39a",cliffDark:"#636c74",snow:"#f7f4ec",trunk:"#6d482e",waterDay:"#3ba4e6",waterNight:"#1f52e0",bank:"#c4b68c",road:"#c49a68",skirtTop:"#2b6c52",skirtRock:"#3d4a58"},meadow:{sky:"#f0c996",fog:"#f2d6ae",nightSky:"#1a1c3b",nightFog:"#24274f",hemiSky:"#ffe8c4",hemiGround:"#8f6230",nightHemiSky:"#7a92e0",nightHemiGround:"#2b294c",sun:"#ffe6b8",moon:"#9ab6f6",treeA:"#d96b2b",treeB:"#9e3f22",treeTip:"#f2a63b",rock:"#dfd4bf",rockB:"#9c8d7a",mountain:"#d9c8ac",mountainDark:"#85715c",cliff:"#b89f80",cliffDark:"#6f5d4b",snow:"#faf3e6",trunk:"#694127",waterDay:"#3a98c8",waterNight:"#1d4ed6",bank:"#dfc48c",road:"#cfa26a",skirtTop:"#8f622c",skirtRock:"#4c433c"},hills:{sky:"#b2d8a4",fog:"#cfe2bc",nightSky:"#182240",nightFog:"#202e50",hemiSky:"#edf5d8",hemiGround:"#668240",nightHemiSky:"#7694dc",nightHemiGround:"#283254",sun:"#fff1c8",moon:"#90b2f0",treeA:"#84ba48",treeB:"#4f8636",treeTip:"#aed65e",rock:"#dbd3b8",rockB:"#8d9278",mountain:"#d2ccb0",mountainDark:"#7c806c",cliff:"#b2a88c",cliffDark:"#6d6858",snow:"#f8f4e6",trunk:"#705036",waterDay:"#42a0d8",waterNight:"#2050d6",bank:"#ccb988",road:"#c49c68",skirtTop:"#5a7c38",skirtRock:"#4c5048"},desert:{sky:"#f2c682",fog:"#f2cc96",nightSky:"#1b1c3e",nightFog:"#252652",hemiSky:"#ffe6be",hemiGround:"#c8823c",nightHemiSky:"#7a88d8",nightHemiGround:"#2e284e",sun:"#fff2d4",moon:"#98aaf2",treeA:"#df7e2c",treeB:"#b45820",treeTip:"#f5a23c",rock:"#4a5f78",rockB:"#d98438",mountain:"#d89258",mountainDark:"#7c4838",cliff:"#c46c3e",cliffDark:"#6a3c36",snow:"#f6ead4",trunk:"#82542e",waterDay:"#369ed8",waterNight:"#1f4ad4",bank:"#e0b468",road:"#d8a45c",skirtTop:"#b87430",skirtRock:"#563834"},snow:{sky:"#c2daf2",fog:"#d4e4f4",nightSky:"#14203c",nightFog:"#1c2d52",hemiSky:"#eef5ff",hemiGround:"#7e9cb8",nightHemiSky:"#7aa0e8",nightHemiGround:"#243658",sun:"#f6f9ff",moon:"#9ec2ff",treeA:"#3c7c66",treeB:"#265a4c",treeTip:"#eef6fc",rock:"#c4d2e0",rockB:"#7e94aa",mountain:"#e8eff6",mountainDark:"#7b92aa",cliff:"#8ca0b6",cliffDark:"#4e627a",snow:"#ffffff",trunk:"#524640",waterDay:"#56a8dc",waterNight:"#2458d8",bank:"#d4e2ee",road:"#c2cdd8",skirtTop:"#b8cade",skirtRock:"#46586e"},canyon:{sky:"#e6c49a",fog:"#dcc2a6",nightSky:"#1a1a36",nightFog:"#262448",hemiSky:"#f4e0c4",hemiGround:"#785a46",nightHemiSky:"#7884cc",nightHemiGround:"#2a2444",sun:"#ffe6c0",moon:"#94a6e8",treeA:"#588c56",treeB:"#386440",treeTip:"#78ac68",rock:"#7a685c",rockB:"#544842",mountain:"#967e6a",mountainDark:"#4c3e38",cliff:"#765d4e",cliffDark:"#3e312d",snow:"#eadcc8",trunk:"#5e4230",waterDay:"#3a94c8",waterNight:"#1e48c8",bank:"#b89672",road:"#c2986c",skirtTop:"#6e5646",skirtRock:"#342a28"},swamp:{sky:"#8ea0a6",fog:"#849a94",nightSky:"#141d30",nightFog:"#1a283e",hemiSky:"#cfe0e2",hemiGround:"#405c4a",nightHemiSky:"#6488c4",nightHemiGround:"#1e2e3c",sun:"#e4ecea",moon:"#82a8e0",treeA:"#467654",treeB:"#2c503c",treeTip:"#629468",rock:"#6e7870",rockB:"#4c5850",mountain:"#66746c",mountainDark:"#3e4a44",cliff:"#5e685e",cliffDark:"#343e3a",snow:"#ccd6d2",trunk:"#463e32",waterDay:"#346a64",waterNight:"#1a3c58",bank:"#687860",road:"#988868",skirtTop:"#344c3c",skirtRock:"#2a3434"},isles:{sky:"#82c4ee",fog:"#a6d4ee",nightSky:"#14203e",nightFog:"#1a2c54",hemiSky:"#d8f0ff",hemiGround:"#c8a464",nightHemiSky:"#7098e4",nightHemiGround:"#223254",sun:"#fff3d6",moon:"#92b8fa",treeA:"#58b454",treeB:"#2f8244",treeTip:"#80d266",rock:"#e8dac0",rockB:"#8ea6b8",mountain:"#dfd6c4",mountainDark:"#7e90a0",cliff:"#9ea296",cliffDark:"#5a646e",snow:"#f8f4ea",trunk:"#6e4e34",waterDay:"#2da6e8",waterNight:"#1a52e4",bank:"#e6ce96",road:"#d4b078",skirtTop:"#206ea8",skirtRock:"#243a54"},tomb:{sky:"#9888aa",fog:"#a89ab8",nightSky:"#16142c",nightFog:"#201c40",hemiSky:"#e0d4ee",hemiGround:"#544c68",nightHemiSky:"#7c78cc",nightHemiGround:"#262244",sun:"#f4e6da",moon:"#9ea0f0",treeA:"#585674",treeB:"#3e3c54",treeTip:"#787498",rock:"#9690a4",rockB:"#666074",mountain:"#7c748c",mountainDark:"#484256",cliff:"#8c849c",cliffDark:"#4c465e",snow:"#e8e0ee",trunk:"#443c46",waterDay:"#4868a0",waterNight:"#263c9e",bank:"#7a7288",road:"#b4a89c",skirtTop:"#4a445c",skirtRock:"#302c3e"},capital:{sky:"#dfa874",fog:"#e8c49e",nightSky:"#121530",nightFog:"#1c2044",hemiSky:"#ffe0ba",hemiGround:"#4f5564",nightHemiSky:"#7690dc",nightHemiGround:"#202642",sun:"#ffe4b4",moon:"#9ab8ff",treeA:"#45685d",treeB:"#2a433d",treeTip:"#6a8e80",rock:"#d5d8de",rockB:"#747d8c",mountain:"#b8bec8",mountainDark:"#5b6372",cliff:"#9ea5b0",cliffDark:"#4e5562",snow:"#f4f6fa",trunk:"#57483e",waterDay:"#367fb8",waterNight:"#1a3fc4",bank:"#b7b2a4",road:"#d4c39e",skirtTop:"#5a616e",skirtRock:"#343a46"}};function Bn(i){const t=parseInt(i.slice(1),16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function On(i,t,e){const n=Math.max(0,Math.min(1,e));return{r:i.r+(t.r-i.r)*n,g:i.g+(t.g-i.g)*n,b:i.b+(t.b-i.b)*n}}function ge(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i||1e-6)));return n*n*(3-2*n)}function ai(i,t,e){return 1-ge(t,t+e,i)}const ho={valley:["#2b7a5e","#246c54","#449e72"],meadow:["#b7863c","#98692c","#d9aa4e"],hills:["#6c9844","#588238","#b2b458"],desert:["#e6a844","#d69436","#f2be5e"],snow:["#e4edf6","#d2e0ee","#f6faff"],canyon:["#9c8268","#826b56","#b89c80"],swamp:["#3f5f4a","#334f3e","#56785e"],isles:["#5ea65a","#488e4e","#d8be82"],tomb:["#544e68","#443f56","#6c6582"],capital:["#7d838e","#5d6470","#a6abb4"]};function sl(i,t,e){let n=1e9;for(const s of i.rivers){const r=Il(t,e,s.points);n=Math.min(n,r-s.width)}return n}function rl(i,t,e){let n=1e9;for(const s of i.paths){const r=Il(t,e,s.points);r<n&&(n=r)}return n}function mu(i,t,e){if(!i.bridges)return{hit:!1,t:0,b:null};for(const n of i.bridges){const s=n.x2-n.x1,r=n.z2-n.z1,a=s*s+r*r||1;let o=((t-n.x1)*s+(e-n.z1)*r)/a;o=Math.max(0,Math.min(1,o));const l=n.x1+s*o,c=n.z1+r*o;if(Math.hypot(t-l,e-c)<n.w)return{hit:!0,t:o,b:n}}return{hit:!1,t:0,b:null}}function al(i,t,e){return mu(i,t,e).hit}function u_(i,t,e){if(!i.islands)return!0;for(const n of i.islands)if(Math.hypot(t-n.x,e-n.z)<n.r)return!0;return al(i,t,e)}function uo(i,t,e){let n=0;if(i.id===1){const s=1-ge(-.8,2.2,t),r=ai(Math.hypot(t+5,e),3.4,2.2);n=s*1.15+r*.35}else if(i.id===2){const s=1-ge(4.2,5.8,Math.abs(e)),r=ge(8.2,10.4,Math.abs(e));n=s*1.2+r*.85}else if(i.id===3){const s=Math.hypot(t+1.2,e-.2),r=ai(s,10.5,2.4)*.95,a=ai(s,5.2,2)*1.15;n=r+a}else if(i.id===4){const s=ge(5.2,7.6,-e)*3.1,r=ge(5.2,7.6,e)*3.1,a=(1-ge(-1.5,1.8,t))*1.45;n=Math.max(a,s,r)}else if(i.id===5){const s=(1-ge(-2.4,.8,t))*1.65,r=ge(9.5,13.5,Math.hypot(t-4.5,e-.4))*1.1;if(n=Math.max(s,r),i.ice)for(const a of i.ice){const o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);if(o<1.25){const l=1-ge(.82,1.22,o);n=n*(1-l)-.36*l}}}else if(i.id===6){const s=(1-ge(.6,2.4,t))*1.65,r=ge(5.4,7.2,t)*1.45;n=s+r}else if(i.id===7){const s=ai(Math.hypot(t+1.5,e),4.6,2.6)*1.2,r=(Math.sin(t*.28)*Math.cos(e*.28)>.15?.55:.1)*ge(6.5,10.5,Math.hypot(t+1.5,e));n=Math.max(.15,s+r)}else if(i.id===8){let s=-1.05;for(let r=0;r<(i.islands?.length??0);r++){const a=i.islands[r],o=Math.hypot(t-a.x,e-a.z),l=r===0?1.55:1.05,c=ai(o,a.r*.72,a.r*.38),h=-1.05+(l+1.05)*c;h>s&&(s=h)}n=s}else if(i.id===9){const s=Math.max(Math.abs(t),Math.abs(e))*.75+Math.hypot(t,e)*.25,r=ai(s,10.2,1.8)*.95,a=ai(s,6.2,1.6)*.95,o=ai(s,2.9,1.3)*.95;n=r+a+o}else if(i.id===10){const s=(1-ge(4.6,6.8,t))*1.35,r=(1-ge(-1.4,1,t))*1.45,a=ge(5.5,8.2,-e)*(1-ge(3.5,6.5,t))*.65;n=s+r+a}if(i.id!==8)for(const s of i.hills){const r=Math.hypot(t-s.x,e-s.z);if(r<s.r){const a=1-r/s.r;n+=s.h*a*a*.85}}return n}function gh(i,t,e){const n=mu(i,t,e);if(n.hit&&n.b){const r=uo(i,n.b.x1,n.b.z1),a=uo(i,n.b.x2,n.b.z2);return r+(a-r)*n.t+Math.sin(n.t*Math.PI)*.16}let s=uo(i,t,e);if(i.rivers.length){const r=sl(i,t,e);if(r<1.1){const a=i.id===6,o=a?-2.35:-.58,l=1-ge(-.35,a?1.05:.75,r);s=s*(1-l)+o*l}}if(i.id===4){const r=rl(i,t,e);if(r<2.2){const a=(1-ge(-1.5,1.8,t))*1.45,o=1-ge(1.1,2.2,r);s=s*(1-o)+a*o}}return s}function Vl(i){const t=yi[i.biome],e=Bn(ho[i.biome][0]),n=Bn(ho[i.biome][1]),s=Bn(ho[i.biome][2]),r=Bn(t.cliff),a=Bn(t.cliffDark),o=Bn(i.biome==="snow"?"#7ea8c8":i.biome==="swamp"?"#223634":i.biome==="canyon"?"#263040":"#1c629c"),l=Bn(t.bank),c=Bn(t.road),h=On(c,e,.32),d=Bn("#cfe8fa"),f=i.pads.filter(x=>x.kind!=="wall").map(x=>({x:x.x,z:x.z,h:gh(i,x.x,x.z),r:x.kind==="castle"?2.4:1.45})),p=(x,m)=>{let u=gh(i,x,m);for(const M of f){const v=Math.hypot(x-M.x,m-M.z);if(v<M.r+1.1){const g=1-ge(M.r,M.r+1.1,v);u=u*(1-g)+M.h*g}}return u},_=(x,m)=>{const M=(p(x+.45,m)-p(x-.45,m))/.9,v=(p(x,m+.45)-p(x,m-.45))/(2*.45);return Math.hypot(M,v)};return{height:p,slope:_,water(x,m){return i.islands&&!u_(i,x,m)?!0:!i.rivers.length||al(i,x,m)?!1:sl(i,x,m)<0},road(x,m){return rl(i,x,m)<1.05},ice(x,m){if(!i.ice)return!1;for(const u of i.ice){const M=(x-u.x)/u.rx,v=(m-u.z)/u.rz;if(M*M+v*v<1)return!0}return!1},rgb(x,m){const u=p(x,m),M=_(x,m);if(this.water(x,m)&&u<-.05)return o;if(this.ice(x,m)&&u<.05)return d;const v=Math.sin(x*.42+m*.27)*.5+Math.cos(x*.21-m*.51)*.35+Math.sin(x*.93+m*.77)*.15;let g=On(e,n,(v+1)*.42);if(u>.65&&(g=On(g,s,Math.min(.85,(u-.65)/2.2))),i.islands&&u<.42&&u>=-.08)g=On(l,g,ge(-.04,.42,u));else if(i.rivers.length&&!al(i,x,m)){const E=sl(i,x,m);E>=0&&E<.65&&(g=On(l,g,E/.65))}const R=rl(i,x,m),T=R<1.38&&!this.water(x,m);if(T)if(R<.92){const E=Math.sin(x*3.1)*Math.cos(m*2.9)*.06;g=On(c,h,.12+Math.max(0,E))}else g=On(h,g,(R-.92)/.46);if(!T&&M>.34){const E=ge(.34,.68,M),A=.5+.5*Math.sin(u*3.6+x*.3),y=On(a,r,.35+A*.65);g=On(g,y,E)}return g}}}const _h={hunt:{reload:.5,dmg:9,range:8.6,speed:7.35,cd:7.2},heavy:{reload:.9,dmg:20,range:9.5,speed:6.55,cd:8},rune:{reload:.62,dmg:10,range:8.3,speed:7.05,cd:7.5}},d_={spear:{hp:34,dmg:7,range:1.55,reload:.68,speed:3.35,r:.32},crossbow:{hp:22,dmg:11,range:7.6,reload:1.1,speed:3.15,r:.3},knight:{hp:74,dmg:15,range:1.7,reload:.8,speed:5.5,r:.42},fire:{hp:22,dmg:8,range:7.1,reload:1.22,speed:3.05,r:.3},golem:{hp:250,dmg:26,range:2.25,reload:1.3,speed:2.15,r:.72}},f_={barrel:{hp:22,dmg:5,range:1.25,reload:.88,speed:1.7,r:.34,aggro:2.7},thrower:{hp:16,dmg:6,range:6.3,reload:1.4,speed:1.58,r:.3,aggro:6.3},bat:{hp:14,dmg:6,range:1.2,reload:.72,speed:3.3,r:.28,aggro:2.4,flying:!0},siege:{hp:100,dmg:18,range:6.5,reload:1.8,speed:1.1,r:.58,aggro:6.5,siege:!0,elite:!0},ram:{hp:165,dmg:32,range:1.45,reload:1.55,speed:1.05,r:.62,aggro:2,siege:!0,elite:!0},caster:{hp:42,dmg:10,range:8.2,reload:1.45,speed:1.25,r:.34,aggro:8.2},troll:{hp:175,dmg:14,range:1.7,reload:1.12,speed:1.3,r:.55,aggro:2.3,elite:!0},slime:{hp:40,dmg:7,range:1.3,reload:.95,speed:1.4,r:.42,aggro:2.2},slimelet:{hp:13,dmg:4,range:1.05,reload:.68,speed:1.85,r:.26,aggro:2},necro:{hp:48,dmg:8,range:7,reload:1.6,speed:1.2,r:.34,aggro:7},boss:{hp:800,dmg:22,range:2.2,reload:1.05,speed:1.32,r:1.05,aggro:3.2,elite:!0}};function fo(){return{id:0,side:"enemy",kind:"barrel",unit:null,x:0,z:0,hp:1,max:1,r:.3,fx:1,fz:0,flying:!1,alive:!0,flash:0,swing:0,speed:1,reload:1,cd:0,dmg:1,range:1,aoe:0,pathId:"",pi:0,follow:!1,homeX:0,homeZ:0,padId:"",burn:0,marked:0,slow:0,slowAmt:0,knock:0,kx:0,kz:0,poise:0,special:2,charge:0,bossPhase:1,bossName:"",phases:1,siege:!1,elite:!1,wobble:Math.random(),moving:!1,aggro:3,struck:[]}}class rn{state;level;opts;terrain;perks;mut;rng;hpScale;dmgScale;nextId=1;queue=[];phaseT=0;goldNag=0;aegis=!1;commandPost;focusId=null;grazed=new Set;undoRec=null;talents;constructor(t){this.opts=t,this.level=t.level,this.terrain=Vl(t.level),this.talents=t.talents?{...Gi(),...t.talents}:Gi(),this.perks=new Set(t.perks),this.mut=new Set(t.mutators),this.rng=xa(t.level.seed*997+13),this.hpScale=1+(t.level.id-1)*.04,this.dmgScale=1+(t.level.id-1)*.028,this.commandPost=!1;const e=_h[t.weapon],n=this.mut.has("frailKing")?56:112,s=t.level.pads.find(p=>p.kind==="castle"),r=s?.x??t.level.castle.x,a=s?.z??t.level.castle.z,o=t.level.pads.filter(p=>!(p.kind==="tower"&&this.mut.has("noTowers")||(p.kind==="mill"||p.kind==="field")&&!t.millOpen||p.hero&&!t.hasGolem)),l=fo();l.side="ally",l.kind="king",l.hp=n,l.max=n,l.speed=e.speed,l.dmg=e.dmg*(1+this.talents.king*.1),l.range=e.range,l.reload=e.reload,l.r=.45;const c=this.findSpawn(r,a);l.x=c.x,l.z=c.z,l.fx=1,l.fz=0;let h=t.level.startGold;this.mut.has("halfGold")&&(h=Math.max(4,Math.round(h*.5))),h+=this.talents.treasury*3;const d=t.endless?0:t.level.nights+(this.mut.has("longNights")?2:0);this.state={phase:"night",light:.14,gold:h,night:1,nightTotal:d,nextWaveIn:0,endless:t.endless,king:l,actors:[],buildings:[],coins:[],shots:[],floats:[],previews:[],hold:null,focusPad:null,actions:[],arm:0,banner:null,bannerT:0,result:null,events:[],skillCd:0,skillMax:e.cd*Math.max(.55,1-this.talents.king*.07),kingDown:0,invuln:0,shake:0,boss:null,econLost:!1,castleMin:1,canBank:!1,wheat:!1,meleeAlt:!1,rangedAlt:!1,weapon:t.weapon,kingRank:0,undoOffer:null,bossKills:0};const f=this.makeBuilding(o.find(p=>p.kind==="castle")??{id:"c",kind:"castle",x:r,z:a,rot:0,len:2.4,cost:0},1,null,null,0);this.state.buildings.push(f),this.beginWave(1,!0)}has(t){return this.perks.has(t)}consumeEvents(){const t=this.state.events;return this.state.events=[],t}grant(t){this.state.gold+=t}teleport(t,e){this.state.king.x=t,this.state.king.z=e,this.state.king.alive=!0,this.state.king.hp=this.state.king.max}forceNight(){this.state.phase==="dawn"?this.finishDawn():this.state.phase==="day"&&this.beginWave(this.state.night,!1)}jumpToNight(t){this.state.night=Math.max(1,t),this.beginWave(this.state.night,!0)}buildAll(){this.grant(240);for(let t=0;t<4;t++)for(const e of this.levelPads()){const n=this.actionsFor(e.id);if(!n.length)continue;const s=n[0];this.state.gold>=s.cost&&this.apply(e.id,s)}}dress(){this.grant(80);for(const e of this.levelPads()){if(e.kind==="castle")continue;const n=this.actionsFor(e.id);n[0]&&(this.state.gold<n[0].cost&&this.grant(n[0].cost),this.apply(e.id,n[0]))}const t=this.state.buildings.find(e=>e.kind==="wall");if(t){let e=0;for(const n of this.state.actors)n.side==="ally"&&(n.x=t.x-1.3,n.z=t.z-1.4+e*.72,n.homeX=n.x,n.homeZ=n.z,n.follow=!1,e++)}this.state.king.x=(t?.x??this.state.king.x)-1.6,this.state.king.z=(t?.z??0)+2.1,this.state.king.fx=1,this.state.king.fz=0,this.state.gold=6,this.state.banner=null}suggest(){let t=null;for(const e of this.levelPads())this.actionsFor(e.id).forEach((s,r)=>{if(s.cost>this.state.gold)return;const a=this.scoreAction(e.kind,s,e.hero??!1);(!t||a>t.score)&&(t={padId:e.id,x:e.x,z:e.z,index:r,score:a})});return t}step(t,e){const n=this.state;if(n.bannerT=Math.max(0,n.bannerT-t),n.shake=Math.max(0,n.shake-t),n.skillCd=Math.max(0,n.skillCd-t),n.invuln=Math.max(0,n.invuln-t),this.goldNag=Math.max(0,this.goldNag-t),this.tickUndo(t),e.undoBuild&&this.tryUndo(),n.phase==="win"||n.phase==="lose"){this.decay(t),this.fadeLight(t);return}if(e.swapMelee&&(n.meleeAlt=!n.meleeAlt),e.swapRanged&&(n.rangedAlt=!n.rangedAlt),e.bank&&n.canBank){this.win();return}n.phase==="dusk"||n.phase==="dawn"?(this.phaseT-=t,n.nextWaveIn=n.phase==="dawn"?Math.max(0,this.phaseT):0,this.phaseT<=0&&(n.phase==="dusk"?this.beginWave(n.night,!1):this.finishDawn())):n.nextWaveIn=0,this.fadeLight(t),this.updateKing(t,e),this.updateBuild(t,e),e.skill&&this.trySkill(!1),e.rally?this.toggleGroup(1):e.group&&this.toggleGroup(e.group),n.phase==="night"&&this.updateSpawns(t),this.updateActors(t),this.updateDefenses(t),this.updateShots(t),this.updateCoins(t),this.decay(t),this.separate(),n.wheat=n.buildings.some(r=>r.kind==="mill"&&r.alive&&r.tier>=1),n.canBank=this.opts.endless&&n.phase==="dawn"&&n.night>=this.level.nights,this.syncBoss(),n.phase==="night"&&this.queue.every(r=>r.left<=0)&&!n.actors.some(r=>r.alive&&r.side==="enemy")&&this.beginDawn();const s=this.castle();s&&s.hp<=0&&this.lose()}actionsFor(t){const e=this.levelPads().find(s=>s.id===t);if(!e||this.state.phase==="win"||this.state.phase==="lose")return[];const n=this.building(t);if(e.kind==="castle")return this.castleActions(n);if(e.kind==="house")return this.tierActions(n,2,4,"house","house-a","house-b",this.opts.houseBranch);if(e.kind==="field")return n?[]:[{cost:1,key:"field",branch:null,unit:null,count:0,mode:"build"}];if(e.kind==="mill")return this.tierActions(n,3,5,"mill","mill-a","mill-b",this.opts.houseBranch);if(e.kind==="wall"){const s=e.cost||4,r=this.tierActions(n,s,4,"wall","wall-a","wall-b",this.opts.wallBranch);return n&&!n.treb&&r.push({cost:14,key:"treb",branch:n.branch,unit:null,count:0,mode:"upgrade"}),r}if(e.kind==="tower"){const s=e.cost||3;if(!n)return[{cost:s,key:"tower",branch:null,unit:null,count:0,mode:"build"},{cost:s+1,key:"tower-frost",branch:"c",unit:null,count:0,mode:"build"}];const r=[];return n.branch==="c"?n.tier<2&&r.push({cost:5,key:"tower-frost-2",branch:"c",unit:null,count:0,mode:"upgrade"}):r.push(...this.tierActions(n,s,5,"tower","tower-a","tower-b",this.opts.towerBranch)),n.oil||r.push({cost:9,key:"oil",branch:n.branch,unit:null,count:0,mode:"upgrade"}),r}return e.kind==="barracks"?this.barracksActions(e.hero??!1,e.cost||(e.hero?5:4),n):[]}scoreAction(t,e,n){const s=this.state.buildings.filter(a=>a.alive),r=a=>s.some(o=>o.kind===a);if(e.mode==="build"){if(t==="tower")return r("tower")?40:100;if(t==="wall")return r("wall")?55:92;if(t==="barracks"&&n)return 84;if(t==="barracks")return r("barracks")?48:78;if(t==="house")return s.filter(a=>a.kind==="house").length>=2?24:70;if(t==="mill")return r("mill")?10:64;if(t==="field")return r("mill")?46:18;if(t==="castle")return 36}return t==="tower"&&e.key==="tower-b"?62:t==="tower"?50:t==="wall"?44:t==="barracks"?42:t==="castle"?34:t==="mill"||t==="house"?30:12}tierActions(t,e,n,s,r,a,o){return t?t.tier>=2||!o?[]:[{cost:n,key:r,branch:"a",unit:null,count:0,mode:"upgrade"},{cost:n,key:a,branch:"b",unit:null,count:0,mode:"upgrade"}]:[{cost:e,key:s,branch:null,unit:null,count:0,mode:"build"}]}castleActions(t){if(!t)return[];const e=[];if(t.tier===1&&this.opts.castleBranch&&(e.push({cost:6,key:"castle-a",branch:"a",unit:null,count:0,mode:"upgrade"}),e.push({cost:6,key:"castle-b",branch:"b",unit:null,count:0,mode:"upgrade"})),t.tier===2&&e.push({cost:12,key:"castle-3",branch:t.branch,unit:null,count:0,mode:"upgrade"}),this.state.kingRank<3){const n=[8,12,18][this.state.kingRank];e.push({cost:n,key:"king-arm",branch:null,unit:null,count:0,mode:"upgrade"})}return e}barracksActions(t,e,n){if(!n){if(t)return[{cost:e,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"},{cost:e,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"}];if(this.opts.unlockAll){const l=[{cost:4,key:"unit-spear",branch:"a",unit:"spear",count:4,mode:"build"}];return this.opts.hasCross&&l.push({cost:4,key:"unit-crossbow",branch:"b",unit:"crossbow",count:4,mode:"build"}),this.opts.hasKnight&&l.push({cost:4,key:"unit-knight",branch:"a",unit:"knight",count:4,mode:"build"}),this.opts.hasFire&&l.push({cost:4,key:"unit-fire",branch:"b",unit:"fire",count:4,mode:"build"}),this.opts.hasGolem&&(l.push({cost:5,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"}),l.push({cost:5,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"})),l}const r=this.meleeUnit(),a=this.rangedUnit(),o=[this.unitAction(r,"a")];return a&&o.push(this.unitAction(a,"b")),o}if(n.unit==="golem")return n.tier>=2?[]:[{cost:6,key:"golem-3",branch:n.branch,unit:"golem",count:1,mode:"upgrade"}];if(n.count>=12)return[];const s=n.count+4;return[{cost:n.count===4?5:6,key:"reinforce",branch:n.branch,unit:n.unit,count:s,mode:"upgrade"}]}unitAction(t,e){return{cost:4,key:"unit-"+t,branch:e,unit:t,count:4,mode:"build"}}meleeUnit(){return this.opts.hasKnight&&this.state.meleeAlt?"spear":this.opts.hasKnight?"knight":"spear"}rangedUnit(){return!this.opts.hasCross&&!this.opts.hasFire?null:this.opts.hasFire&&this.opts.hasCross&&this.state.rangedAlt?"crossbow":this.opts.hasFire?"fire":this.opts.hasCross?"crossbow":null}updateKing(t,e){const n=this.state.king;if(n.flash=Math.max(0,n.flash-t),n.swing=Math.max(0,n.swing-t),n.cd=Math.max(0,n.cd-t),!n.alive){if(this.state.kingDown=Math.max(0,this.state.kingDown-t),this.state.kingDown<=0){const l=this.castle();n.alive=!0,n.hp=n.max*.7;const c=this.findSpawn(l?.x??0,l?.z??0);n.x=c.x,n.z=c.z,this.state.invuln=1.6,n.fx=1,n.fz=0}return}const s=e.moveX,r=e.moveZ,a=Math.hypot(s,r)>.08;if(a){const l=this.speedOf(n);n.x+=s*l*t,n.z+=r*l*t,n.fx=s,n.fz=r,n.moving=!0}else n.moving=!1;this.clamp(n);const o=this.castle();if(o&&Math.hypot(n.x-o.x,n.z-o.z)<3.8&&n.hp<n.max&&(this.state.phase==="dawn"||n.flash<=0)&&(n.hp=Math.min(n.max,n.hp+(this.state.phase==="dawn"?16:6)*t)),n.cd<=0){const l=this.nearestFoe(n.x,n.z,this.rangeOf(n));if(l){if(!a){const d=Math.hypot(l.x-n.x,l.z-n.z)||1;n.fx=(l.x-n.x)/d,n.fz=(l.z-n.z)/d}const c=this.has("lone")&&!this.state.actors.some(d=>d.alive&&d.side==="ally"&&d.follow),h=n.dmg*(c?1.35:1);this.fire({x:n.x,z:n.z,y:1.15,tx:l.x,tz:l.z,ty:l.flying?1.5:.7,dmg:h,targetId:l.id,side:"ally",kind:this.state.weapon==="heavy"?"bolt":this.state.weapon==="rune"?"rune":"arrow",aoe:0,burn:0,bounce:this.state.weapon==="rune"?2:0,pierce:this.state.weapon==="heavy"?1:0,speed:18}),n.cd=n.reload*(this.has("quick")?.83:1)*(this.watch(n.x,n.z)?.88:1),n.swing=.22,this.state.events.push({t:"shoot",x:n.x,z:n.z})}}if(this.state.skillCd<=0&&this.state.phase==="night"){const l=this.foes().filter(h=>Math.hypot(h.x-n.x,h.z-n.z)<9.5),c=l[0]?this.nearestFoe(n.x,n.z,9.5):null;if(c&&(l.length>=2||Math.hypot(c.x-n.x,c.z-n.z)<7.5||c.kind==="boss")){const h=Math.hypot(c.x-n.x,c.z-n.z)||1;a||(n.fx=(c.x-n.x)/h,n.fz=(c.z-n.z)/h),this.trySkill(!0)}}}trySkill(t=!1){const e=this.state.king;if(!(!e.alive||this.state.skillCd>0)&&!(this.state.phase==="win"||this.state.phase==="lose")){if(!t){const n=this.state.weapon==="hunt"?3.2:2.2;e.x+=e.fx*n,e.z+=e.fz*n,this.clamp(e)}if(e.swing=.28,this.state.weapon==="hunt")for(let n=0;n<7;n++){const s=n/7*Math.PI*2;this.fire({x:e.x,z:e.z,y:1.4,tx:e.x+Math.cos(s)*2.4,tz:e.z+Math.sin(s)*2.4,ty:.2,dmg:e.dmg*.75,targetId:0,side:"ally",kind:"arrow",aoe:.85,burn:0,bounce:0,pierce:0,speed:14+n%3})}else if(this.state.weapon==="heavy"){const n=e.x+e.fx*12,s=e.z+e.fz*12;for(const r of this.foes())yn(r.x,r.z,e.x,e.z,n,s).d<.9&&this.hurtActor(r,e.dmg*1.55);this.fire({x:e.x,z:e.z,y:1.1,tx:n,tz:s,ty:.8,dmg:0,targetId:0,side:"ally",kind:"bolt",aoe:0,burn:0,bounce:0,pierce:0,speed:28})}else{const n=this.foes().map(s=>({foe:s,d:Math.hypot(s.x-e.x,s.z-e.z)})).filter(s=>s.d<11).sort((s,r)=>s.d-r.d).slice(0,3);for(const s of n)s.foe.marked=6.5,this.fire({x:e.x,z:e.z,y:1.2,tx:s.foe.x,tz:s.foe.z,ty:1,dmg:0,targetId:s.foe.id,side:"ally",kind:"mark",aoe:0,burn:0,bounce:0,pierce:0,speed:20})}this.state.skillCd=this.state.skillMax,this.state.events.push({t:"skill",x:e.x,z:e.z})}}updateBuild(t,e){const n=this.state;if(n.phase==="win"||n.phase==="lose"||!n.king.alive){n.hold=null,n.focusPad=null,n.actions=[];return}const s=this.findPad();if(s?.id!==this.focusId&&(this.focusId=s?.id??null,n.arm=0,n.hold=null),n.focusPad=s?.id??null,n.actions=s?this.actionsFor(s.id):[],n.hold=null,!s||n.actions.length===0)return;if(n.actions.length>1){const a=e.choicePick;if(a>=0&&a<n.actions.length){const o=n.actions[a];n.gold>=o.cost?(n.arm=a,this.apply(s.id,o)):this.nagGold()}return}if(!e.confirmBuild)return;const r=n.actions[0];n.gold>=r.cost?this.apply(s.id,r):this.nagGold()}nagGold(){this.goldNag>0||(this.say("no-gold"),this.state.shake=.2,this.goldNag=1.1)}apply(t,e){const n=this.levelPads().find(o=>o.id===t);if(!n||this.state.gold<e.cost)return;const s=this.building(t),r=this.captureUndo(t,e.cost,s);if(r.key=e.key,this.state.gold-=e.cost,e.key==="king-arm"){this.state.kingRank=Math.min(3,this.state.kingRank+1),this.applyKingArm(),this.finishUndo(r,this.castle()),this.state.events.push({t:"build",x:n.x,z:n.z});return}if(e.key==="oil"&&s){s.oil=!0,this.finishUndo(r,s),this.state.events.push({t:"build",x:n.x,z:n.z});return}if(e.key==="treb"&&s){s.treb=!0,this.finishUndo(r,s),this.state.events.push({t:"build",x:n.x,z:n.z});return}let a=s;if(!a)a=this.makeBuilding(n,1,e.branch,e.unit,e.count),this.state.buildings.push(a);else{a.tier+=1,e.branch&&(a.branch=e.branch),e.unit&&(a.unit=e.unit),e.count&&(a.count=e.count);const o=a.max;a.max=this.maxHp(a),a.hp=Math.min(a.max,a.hp+(a.max-o)),a.pop=0}a.kind==="castle"&&a.branch==="b"&&(this.commandPost=!0),a.kind==="barracks"&&this.refill(a),a.pop=0,this.finishUndo(r,a),this.state.events.push({t:"build",x:n.x,z:n.z})}beginWave(t,e){this.state.phase="night",this.state.nextWaveIn=0,this.aegis=this.has("aegis");const n=this.waveFor(t);this.queue=n.map((s,r)=>({type:s.type,path:s.path,left:s.count,every:Math.max(.35,s.gap),t:e&&r===0?Math.min(s.delay,.8):s.delay,boss:s.boss}))}beginDawn(){if(this.state.phase==="night"){if(this.state.phase="dawn",this.phaseT=4,this.state.nextWaveIn=4,this.has("mender"))for(const t of this.state.buildings)t.alive&&(t.hp=Math.min(t.max,t.hp+t.max*.2));for(const t of this.state.buildings){const e=t.kind==="house"||t.kind==="mill"||t.kind==="field",n=t.hp<t.max-.75;if(!t.alive)t.alive=!0,t.hp=t.max,t.pop=0;else if(e&&n)t.hp=t.max;else if(e){let s=this.income(t);s>0&&this.has("harvest")&&(s+=1),this.mut.has("halfGold")&&(s=Math.round(s*.5)),s>0&&(this.dropCoin(t.x,t.z,s),this.float(t.x,t.z,"+"+s+"🪙","#ffd86b"))}else t.hp=t.max}if(this.has("dawn")){const t=this.mut.has("halfGold")?1:2,e=this.castle();e&&(this.dropCoin(e.x+1.4,e.z+.4,t),this.float(e.x,e.z,"+"+t))}for(const t of this.state.buildings)t.kind==="barracks"&&t.alive&&this.refill(t);this.refreshPreview(),this.state.events.push({t:"dawn",x:this.state.king.x,z:this.state.king.z})}}finishDawn(){if(this.state.endless||this.state.night<this.state.nightTotal){this.state.night+=1,this.beginWave(this.state.night,!1);return}this.win()}win(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="win",this.state.result=this.makeResult(!0),this.say("win"),this.state.events.push({t:"win",x:this.state.king.x,z:this.state.king.z}))}lose(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="lose",this.state.result=this.makeResult(!1),this.say("lose"),this.state.events.push({t:"lose",x:this.castle()?.x??0,z:this.castle()?.z??0}))}makeResult(t){const e=1+this.opts.mutators.length*.5,n=t?1+(this.state.castleMin>=.7?1:0)+(this.state.econLost?0:1):0,s=Math.round((t?n*120:Math.max(0,this.state.night-1)*25)*e+this.state.gold);return{win:t,stars:n,score:s,nights:t?this.state.night:Math.max(0,this.state.night-1),gold:this.state.gold,econLost:this.state.econLost,castleRatio:this.state.castleMin,commandPost:this.commandPost,bossKills:this.state.bossKills}}updateSpawns(t){for(const e of this.queue){if(e.left<=0||(e.t-=t,e.t>0))continue;if(this.foes().length>=74&&e.type!=="boss"){e.t=.35;continue}const n=this.level.paths.find(r=>r.id===e.path)??this.level.paths[0],s=n.points[0];this.spawnEnemy(e.type,n.id,0,s.x,s.z,e.boss??null),e.left-=1,e.t+=e.every}}updateActors(t){const e=this.state.actors.length;for(let n=0;n<e;n++){const s=this.state.actors[n];if(s.alive){if(s.flash=Math.max(0,s.flash-t),s.swing=Math.max(0,s.swing-t),s.cd=Math.max(0,s.cd-t),s.marked=Math.max(0,s.marked-t),s.slow>0&&(s.slow=Math.max(0,s.slow-t),s.slow<=0&&(s.slowAmt=0)),s.poise=Math.max(0,s.poise-t),s.burn>0&&(s.burn-=t,s.hp-=3.1*t,s.hp<=0)){this.killActor(s);continue}s.side==="ally"?this.updateAlly(s,t):this.updateFoe(s,t)}}this.state.actors=this.state.actors.filter(n=>n.alive)}updateAlly(t,e){const n=this.speedOf(t);if(t.charge>0){t.charge-=e,t.x+=t.fx*n*2.8*e,t.z+=t.fz*n*2.8*e,t.moving=!0;for(const l of this.foes())if(!t.struck.includes(l.id)&&Math.hypot(l.x-t.x,l.z-t.z)<t.r+l.r+.15){t.struck.push(l.id);const c=this.has("cavalry")?2.5:1.65;this.hurtActor(l,t.dmg*c),l.knock=Math.max(l.knock,.2),l.kx=t.fx*7,l.kz=t.fz*7}return}t.special-=e;const s=this.sortieTarget(t),r=s?Math.hypot(s.x-t.x,s.z-t.z):99;if(t.unit==="golem"&&t.special<=0&&s&&r<t.aoe+.3){for(const l of this.foes())Math.hypot(l.x-t.x,l.z-t.z)<=t.aoe&&this.hurtActor(l,t.dmg*1.15);t.special=4.1,t.swing=.35,this.state.shake=Math.max(this.state.shake,.22),this.state.events.push({t:"slam",x:t.x,z:t.z})}if(t.unit==="knight"&&t.special<=0&&s&&r<6.4&&r>1.5){const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l,t.struck=[],t.charge=.36,t.special=5;return}let a=t.homeX,o=t.homeZ;if(t.follow){const l=this.slot(t);a=l.x,o=l.z}if(s&&r<=t.range+.05){t.cd<=0&&this.allyStrike(t,s),t.moving=!1;const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l}else if(s){const l=t.unit==="crossbow"||t.unit==="fire",c=l?Math.max(1.2,t.range-.6):0;if(l&&r<=c+.4){t.moving=!1;const h=r||1;t.fx=(s.x-t.x)/h,t.fz=(s.z-t.z)/h,t.cd<=0&&this.allyStrike(t,s)}else if(l&&r>c){const h=r||1;this.move(t,s.x-(s.x-t.x)/h*c,s.z-(s.z-t.z)/h*c,n,e)}else this.move(t,s.x,s.z,n,e)}else this.move(t,a,o,n,e),Math.hypot(t.x-a,t.z-o)<1.2&&t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+t.max*.12*e))}sortieTarget(t){const e=this.foes();if(!e.length)return null;const n=this.castle();let s=null,r=1/0;for(const a of e){const o=Math.hypot(a.x-t.x,a.z-t.z);if(o>48)continue;const l=n?Math.hypot(a.x-n.x,a.z-n.z):0,c=o+l*.35;c<r&&(r=c,s=a)}return s}allyStrike(t,e){if(t.cd=t.reload*(this.watch(t.x,t.z)?.88:1),t.swing=.18,t.unit==="spear"||t.unit==="knight"||t.unit==="golem"){const s=(t.unit==="golem",t.dmg);if(this.hurtActor(e,s),t.unit==="spear"&&e.poise<=0){const r=Math.hypot(e.x-t.x,e.z-t.z)||1;e.knock=.16,e.kx=(e.x-t.x)/r*6.5,e.kz=(e.z-t.z)/r*6.5,e.poise=2}if(t.unit==="golem")for(const r of this.foes())r!==e&&Math.hypot(r.x-t.x,r.z-t.z)<1.25&&this.hurtActor(r,t.dmg*.45);this.state.events.push({t:"hit",x:e.x,z:e.z});return}const n=t.unit==="fire";this.fire({x:t.x,z:t.z,y:.85,tx:e.x,tz:e.z,ty:e.flying?1.45:.6,dmg:t.dmg,targetId:e.id,side:"ally",kind:n?"fire":"bolt",aoe:n?1.65:0,burn:n?this.has("ember")?4.4:2.2:0,bounce:0,pierce:0,speed:16}),this.state.events.push({t:"shoot",x:t.x,z:t.z})}updateFoe(t,e){if(t.kind==="boss"&&this.updateBoss(t,e),t.kind==="necro"&&(t.special-=e,t.special<=0&&(this.spawnEnemy("barrel",t.pathId,t.pi,t.x+.35,t.z+.2,null),t.special=5.6)),t.knock>0){t.knock-=e,t.x+=t.kx*e,t.z+=t.kz*e,t.kind==="boss"&&this.bossTouch(t);return}if(t.cd=Math.max(0,t.cd-e),t.flying){this.updateBat(t,e);return}const n=this.speedOf(t),s=this.level.paths.find(d=>d.id===t.pathId)??this.level.paths[0],r=this.wallOnRoute(t,s.points);if(t.siege&&r&&Math.hypot(r.x-t.x,r.z-t.z)<t.range+.4){this.strikeBuilding(t,r);return}if(r&&this.touchWall(t,r)){this.strikeBuilding(t,r),r.alive&&t.range<2.2&&(r.branch==="b"?this.hurtActor(t,7):this.nearBridge(r.x,r.z,3.2)&&this.hurtActor(t,4));return}const a=this.castle(),o=this.nearestPrey(t),l=t.pi>=s.points.length?{x:a?.x??0,z:a?.z??0}:s.points[t.pi],c=Math.hypot(t.x-l.x,t.z-l.z);if(t.kind==="caster"){const d=this.nearestTowerOrBuilding(t.x,t.z,t.range);if(d&&(!o||Math.hypot(d.x-t.x,d.z-t.z)<=Math.hypot(o.x-t.x,o.z-t.z)+1.2)){this.strikeBuilding(t,d);return}}if(o&&c<6.2){Math.hypot(o.x-t.x,o.z-t.z)<=t.range+o.r*.2?this.strikeActor(t,o):this.move(t,o.x,o.z,n,e);return}if(t.pi>=s.points.length&&a){Math.hypot(a.x-t.x,a.z-t.z)<=t.range+1.3?this.strikeBuilding(t,a):this.move(t,a.x,a.z,n,e);return}this.move(t,l.x,l.z,n,e)<.42&&t.pi<s.points.length&&(t.pi+=1)}updateBat(t,e){const n=this.nearestPrey(t),s=this.nearestLiveBuilding(t.x,t.z),r=n&&Math.hypot(n.x-t.x,n.z-t.z)<4.2?n:s?{x:s.x,z:s.z}:null;if(!r)return;const a=Math.hypot(r.x-t.x,r.z-t.z);n&&a<=t.range+.2&&r===n?this.strikeActor(t,n):s&&a<=t.range+.8&&!n?this.strikeBuilding(t,s):this.move(t,r.x,r.z,this.speedOf(t),e)}updateBoss(t,e){const n=t.hp/t.max,s=t.phases>=3?n<=.33?3:n<=.66?2:1:n<=.45?2:1;if(s!==t.bossPhase&&(t.bossPhase=s,this.say("boss-"+s,{name:t.bossName}),this.state.events.push({t:"skill",x:t.x,z:t.z})),t.special-=e,!(t.special>0))if(t.bossPhase<=1){for(let r=0;r<3;r++)this.spawnEnemy("barrel",t.pathId,t.pi,t.x+(r-1)*.45,t.z,null);this.say("boss-summon",{name:t.bossName}),this.state.shake=Math.max(this.state.shake,.16),this.state.events.push({t:"boss",x:t.x,z:t.z}),t.special=7.2}else if(t.bossPhase===2){for(const r of this.troops())Math.hypot(r.x-t.x,r.z-t.z)<3.4&&this.hurtActor(r,t.dmg*.65);this.state.king.alive&&Math.hypot(this.state.king.x-t.x,this.state.king.z-t.z)<3.4&&this.hurtActor(this.state.king,t.dmg*.45),t.knock=.42,t.kx=t.fx*8,t.kz=t.fz*8,this.grazed.clear(),t.special=5.2,this.say("boss-shock",{name:t.bossName}),this.state.shake=Math.max(this.state.shake,.34),this.state.events.push({t:"slam",x:t.x,z:t.z})}else{for(const a of this.troops())Math.hypot(a.x-t.x,a.z-t.z)<3.3&&this.hurtActor(a,t.dmg*.8);const r=this.castle();r&&Math.hypot(r.x-t.x,r.z-t.z)<3.6&&this.hurtBuilding(r,t.dmg),this.spawnEnemy("bat",t.pathId,t.pi,t.x,t.z,null),this.spawnEnemy("bat",t.pathId,t.pi,t.x+.5,t.z,null),t.special=4,this.state.shake=.3,this.state.events.push({t:"boom",x:t.x,z:t.z})}}bossTouch(t){for(const e of this.state.buildings){if(!e.alive)continue;const n=e.kind==="wall"?1.3:1.6;this.grazed.has(e.padId)||Math.hypot(e.x-t.x,e.z-t.z)<n&&(this.grazed.add(e.padId),this.hurtBuilding(e,t.dmg*.5))}}updateDefenses(t){if(!(this.state.phase!=="night"&&this.state.phase!=="dusk")){for(const e of this.state.buildings)if(e.alive){if(e.cd=Math.max(0,e.cd-t),e.kind==="tower"){const n=this.towerStats(e);if(e.cd>0)continue;const s=this.towerTarget(e.x,e.z,n.range,n.mode);if(!s)continue;const r=e.branch==="c";this.fire({x:e.x,z:e.z,y:2.1,tx:s.x,tz:s.z,ty:s.flying?1.5:.7,dmg:n.dmg,targetId:s.id,side:"ally",kind:r?"frost":"bolt",aoe:r?n.aoe:e.oil?.85:0,burn:e.oil?this.has("ember")?4.2:2.6:0,bounce:0,pierce:0,slow:r?n.slow:0,slowAmt:r?n.slowAmt:0,speed:r?17:20}),e.cd=n.reload,this.state.events.push({t:r?"frost":"shoot",x:e.x,z:e.z})}if(e.kind==="wall"&&e.treb){if(e.cd>0)continue;const n=this.nearestFoe(e.x,e.z,11);if(!n)continue;this.fire({x:e.x,z:e.z,y:2.2,tx:n.x,tz:n.z,ty:.6,dmg:26,targetId:n.id,side:"ally",kind:"ball",aoe:1.35,burn:0,bounce:0,pierce:0,speed:11}),e.cd=2.4,this.state.events.push({t:"shoot",x:e.x,z:e.z})}if(e.kind==="castle"&&e.tier>=2){if(e.cd>0)continue;const n=this.hill(e.x,e.z)?12.2:10.4,s=this.nearestFoe(e.x,e.z,n);if(!s)continue;this.fire({x:e.x,z:e.z,y:2.4,tx:s.x,tz:s.z,ty:s.flying?1.5:.8,dmg:e.tier>=3?18:14,targetId:s.id,side:"ally",kind:"ball",aoe:0,burn:0,bounce:0,pierce:0,speed:17}),e.cd=e.tier>=3?.85:1.25}}}}updateShots(t){for(const e of this.state.shots){if(e.gone)continue;if(e.targetId){const l=this.actorById(e.targetId);l&&l.alive&&(e.tx+=(l.x-e.tx)*.45,e.tz+=(l.z-e.tz)*.45)}const n=e.tx-e.x,s=e.tz-e.z,r=e.ty-e.y,a=Math.hypot(n,s,r)||1e-4,o=e.speed*t;o>=a?(e.x=e.tx,e.z=e.tz,e.y=e.ty,this.impact(e),e.gone=!0):(e.x+=n/a*o,e.z+=s/a*o,e.y+=r/a*o)}this.state.shots.length>100&&this.state.shots.splice(0,this.state.shots.length-80),this.state.shots=this.state.shots.filter(e=>!e.gone)}impact(t){if(t.dmg<=0&&t.kind!=="fire")return;if(t.side==="ally"){const s=t.targetId?this.actorById(t.targetId):void 0;if(t.aoe>0){for(const r of this.foes())Math.hypot(r.x-t.x,r.z-t.z)<=t.aoe&&(this.hurtActor(r,t.dmg),t.burn>0&&(r.burn=Math.max(r.burn,t.burn)),t.slow&&t.slow>0&&(r.slow=Math.max(r.slow,t.slow),r.slowAmt=Math.max(r.slowAmt,t.slowAmt||.4)));this.state.events.push({t:t.kind==="frost"?"frost":"boom",x:t.x,z:t.z})}else if(s&&s.alive){if(this.hurtActor(s,t.dmg),t.burn>0&&(s.burn=Math.max(s.burn,t.burn)),t.slow&&t.slow>0&&(s.slow=Math.max(s.slow,t.slow),s.slowAmt=Math.max(s.slowAmt,t.slowAmt||.4)),t.pierce>0)for(const r of this.foes())r!==s&&yn(r.x,r.z,t.ox,t.oz,t.tx,t.tz).d<.75&&this.hurtActor(r,t.dmg*.7);if(t.bounce>0){let r=null,a=4.2;for(const o of this.foes()){if(!o.alive||o===s)continue;const l=Math.hypot(o.x-s.x,o.z-s.z);l<a&&(a=l,r=o)}r&&this.fire({x:s.x,z:s.z,y:.8,tx:r.x,tz:r.z,ty:.7,dmg:t.dmg*.75,targetId:r.id,side:"ally",kind:"rune",aoe:0,burn:0,bounce:t.bounce-1,pierce:0,speed:16})}}return}const e=this.state.king;if(e.alive&&Math.hypot(e.x-t.x,e.z-t.z)<.8){this.hurtActor(e,t.dmg);return}for(const s of this.troops())if(Math.hypot(s.x-t.x,s.z-t.z)<.7){this.hurtActor(s,t.dmg);return}const n=this.nearestLiveBuilding(t.x,t.z);n&&Math.hypot(n.x-t.x,n.z-t.z)<1.8&&this.hurtBuilding(n,t.dmg)}updateCoins(t){const e=this.state.king,n=[];for(const s of this.state.coins){if(s.vy-=16*t,s.y+=s.vy*t,s.y<.22&&(s.y=.22,s.vy=Math.abs(s.vy)*.42,s.vy<.35&&(s.vy=0)),s.age+=t,e.alive){const r=e.x-s.x,a=e.z-s.z,o=Math.hypot(r,a);if(o<4.4||s.age>10){const l=o<4.4?14.5:4.2;s.x+=r/(o||1)*l*t,s.z+=a/(o||1)*l*t}if(o<.72){this.state.gold+=s.value,this.float(e.x,e.z,"+"+s.value+"🪙","#ffd86b"),this.state.events.push({t:"coin",x:e.x,z:e.z});continue}}n.push(s)}this.state.coins=n,this.state.floats=this.state.floats.filter(s=>(s.y+=t*.7,s.life-=t,s.life>0))}decay(t){for(const e of this.state.buildings)e.pop=Math.min(1,e.pop+t*2.4),e.flash>0&&(e.flash=Math.max(0,e.flash-t))}fadeLight(t){const e=this.state.phase==="lose"?.38:this.state.phase==="night"||this.state.phase==="dusk"?.14+Math.min(.22,(this.state.night-1)*.035):0;this.state.light+=(e-this.state.light)*(1-Math.exp(-t*1.7))}toggleGroup(t){const e=this.troops().filter(s=>t===1?!0:t===2?s.unit==="spear"||s.unit==="knight":t===3?s.unit==="crossbow"||s.unit==="fire":s.unit==="golem");if(!e.length)return;const n=e.some(s=>!s.follow);for(const s of e)s.follow=n,n||(s.homeX=s.x,s.homeZ=s.z);this.state.events.push({t:"ui",x:this.state.king.x,z:this.state.king.z})}slot(t){const e=this.state.king,n=this.troops().filter(l=>l.follow).sort((l,c)=>l.id-c.id),s=Math.max(0,n.findIndex(l=>l.id===t.id)),r=(s%2===0?-1:1)*Math.ceil((s+1)/2),a=-e.fz,o=e.fx;return{x:e.x-e.fx*1.05+a*r*.78,z:e.z-e.fz*1.05+o*r*.78}}fire(t){this.state.shots.push({...t,id:this.nextId++,ox:t.x,oz:t.z,gone:!1})}spawnEnemy(t,e,n,s,r,a){if(t!=="boss"&&this.foes().length>=78)return;const o=f_[t],l=fo();l.id=this.nextId++,l.side="enemy",l.kind=t;let c=a?a.hp:o.hp*this.hpScale;!a&&this.level.id<=3&&(c*=1.16),l.hp=c,l.max=c,l.dmg=o.dmg*(a?1:this.dmgScale)*(!a&&this.level.id<=3?1.08:1),l.range=o.range,l.reload=o.reload,l.speed=o.speed,l.r=a?1.08:o.r,l.flying=!!o.flying,l.siege=!!o.siege,l.elite=!!o.elite||!!a,l.x=s,l.z=r,l.pathId=e,l.pi=n,l.wobble=this.rng(),l.aggro=o.aggro,a&&(l.bossName=a.name,l.phases=a.phases,l.bossPhase=1,l.special=2.5,this.say("boss-1",{name:a.name}),this.state.events.push({t:"boss",x:s,z:r}));const h=this.castle(),d=(h?.x??0)-s,f=(h?.z??0)-r,p=Math.hypot(d,f)||1;l.fx=d/p,l.fz=f/p,this.state.actors.push(l)}refill(t){if(!t.unit)return;for(const s of this.state.actors)s.padId===t.padId&&s.unit!==t.unit&&(s.alive=!1);const e=this.state.actors.filter(s=>s.alive&&s.padId===t.padId&&s.unit===t.unit);if(t.unit==="golem"){const s=this.golemNumbers(t);if(e[0]){const r=e[0].hp/e[0].max;e[0].max=s.hp,e[0].hp=Math.max(e[0].hp,s.hp*r),e[0].dmg=s.dmg,e[0].aoe=s.aoe;return}this.spawnTroop(t,0,s);return}const n=t.count-e.length;for(let s=0;s<n;s++)this.spawnTroop(t,e.length+s,null)}spawnTroop(t,e,n){const s=t.unit;if(!s)return;const r=d_[s],a=fo();a.id=this.nextId++,a.side="ally",a.kind=s,a.unit=s;const o=n?n.hp:r.hp*(this.has("heart")&&s==="golem"?1.4:1);a.hp=o,a.max=o,a.dmg=n?n.dmg:r.dmg,a.range=r.range,a.reload=r.reload,a.speed=r.speed,a.r=r.r,a.aoe=n?n.aoe:s==="golem"?2.25:0,a.padId=t.padId,a.follow=!1,a.special=1.2+e*.15;const l=-Math.sin(t.rot),c=-Math.cos(t.rot),h=Math.cos(t.rot),d=-Math.sin(t.rot),f=(e-1.5)*.72;a.x=t.x+l*1.35+h*f,a.z=t.z+c*1.35+d*f,a.homeX=a.x,a.homeZ=a.z,a.fx=l||1,a.fz=c,a.wobble=this.rng(),this.state.actors.push(a)}golemNumbers(t){let e=250,n=26,s=2.25;return this.has("heart")&&(e*=1.4),t.branch==="a"&&(e*=1.55),t.branch==="b"&&(s=3.35,n*=1.22),t.tier>=2&&(e*=1.28,n*=1.22),{hp:e,dmg:n,aoe:s}}makeBuilding(t,e,n,s,r){const a={padId:t.id,kind:t.kind,x:t.x,z:t.z,rot:t.rot,len:t.len,tier:e,branch:n,unit:s,count:r,hp:1,max:1,alive:!0,pop:0,cd:.2,gate:!!t.gate,hero:!!t.hero,oil:!1,treb:!1,flash:0};return a.max=this.maxHp(a),a.hp=a.max,a}maxHp(t){let n={castle:580,house:100,field:56,mill:86,wall:240,tower:180,barracks:120}[t.kind];return t.kind==="wall"&&t.branch==="a"&&(n*=2),t.kind==="wall"&&t.branch==="b"&&(n*=1.22),t.kind==="wall"&&this.has("bastion")&&(n*=1.3),t.kind==="castle"&&t.branch==="a"&&(n*=1.6),t.kind==="castle"&&t.tier>=3&&(n*=1.28),t.kind==="wall"&&this.nearBridge(t.x,t.z,3.2)&&(n*=1.4),(t.kind==="wall"||t.kind==="castle")&&(n*=1+this.talents.fortress*.12),n}income(t){return t.kind==="house"?(t.branch==="a"?4:t.branch==="b"?3:2)+this.talents.economy:t.kind==="mill"?(t.branch==="a"?6:t.branch==="b"?4:3)+this.talents.economy:t.kind==="field"?this.state.buildings.some(n=>n.kind==="mill"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t.x,n.z-t.z)<7.5)?2:1:0}towerStats(t){let e=12,n=8.3,s=.8,r="any",a=0,o=0,l=0;if(t.branch==="a")e=6.5,n=7.7,s=.28;else if(t.branch==="b")e=30,n=12.4,s=1.62,r="sniper";else if(t.branch==="c"){const h=this.talents.frost;e=(t.tier>=2?13:8)*(1+h*.15),n=t.tier>=2?8.8:7.8,s=t.tier>=2?.92:1.05,a=(t.tier>=2?3:2.4)+h*.6,o=t.tier>=2?.52:.4,l=t.tier>=2?1.45:1.05}const c=this.talents.towers;return c>0&&(n*=1+c*.06,s/=1+c*.06),this.hill(t.x,t.z)&&(n*=1.18),this.nearBridge(t.x,t.z,6.4)&&(n*=1.2,e*=1.12),{dmg:e,range:n,reload:s,mode:r,slow:a,slowAmt:o,aoe:l}}towerTarget(t,e,n,s){let r=null,a=-1e9;for(const o of this.foes()){const l=Math.hypot(o.x-t,o.z-e);if(l>n)continue;let c=-l;s==="sniper"&&((o.siege||o.kind==="boss"||o.kind==="troll")&&(c+=30),o.flying&&(c+=10)),c>a&&(a=c,r=o)}return r}waveFor(t){let e;return t<=this.level.waves.length?e=this.level.waves[t-1].map(n=>({...n,boss:n.boss?{...n.boss}:void 0})):this.opts.endless?e=this.procedural(t):e=this.level.waves[this.level.waves.length-1].filter(s=>s.type!=="boss").map(s=>({...s,count:Math.ceil(s.count*1.2)})),this.mut.has("moreBats")&&t>=2&&(e=e.concat([{path:this.level.paths[0].id,type:"bat",count:3+Math.floor(t/2),delay:1,gap:.8}])),e}procedural(t){const e=["barrel","thrower","bat","slime","ram","caster","siege","troll"],n=[],s=this.level.paths,r=Math.min(s.length,2+Math.floor(t/5));for(let a=0;a<r;a++){const o=e[(a+Math.floor(t/3))%e.length];n.push({path:s[a%s.length].id,type:o,count:4+Math.floor(t*.7),delay:a*1.4,gap:.7})}return t%4===0&&n.push({path:s[0].id,type:"boss",count:1,delay:3,gap:1,boss:{name:"暗影领主·长夜",hp:620+t*70,phases:3}}),n}refreshPreview(){const t=this.waveFor(this.state.night),e=new Map;for(const s of t){const r=e.get(s.path)??[],a=r.find(o=>o.type===s.type);a?a.count+=s.count:r.push({type:s.type,count:s.count}),e.set(s.path,r)}const n=[];for(const[s,r]of e){const a=this.level.paths.find(f=>f.id===s)??this.level.paths[0],o=a.points[0],l=a.points[1]??o,c=l.x-o.x,h=l.z-o.z,d=Math.hypot(c,h)||1;n.push({path:s,x:o.x+c/d*1.1,z:o.z+h/d*1.1,stacks:r})}this.state.previews=n}spawnClearance(){return this.padClearance(this.state.king.x,this.state.king.z)}tickUndo(t){const e=this.undoRec;if(!e)return;e.left-=t;const n=this.state.buildings.find(a=>a.padId===e.padId),s=!n||!n.alive||n.hp<e.hpAfter-.4,r=e.key==="king-arm"&&this.state.king.hp<e.king.hp-.4;if(e.left<=0||s||r){this.undoRec=null,this.state.undoOffer=null;return}this.state.undoOffer={cost:e.cost,left:e.left}}tryUndo(){const t=this.undoRec;if(t){if(t.before){const e=this.state.buildings.find(n=>n.padId===t.padId);if(e&&t.key!=="king-arm"){e.tier=t.before.tier,e.branch=t.before.branch,e.unit=t.before.unit,e.count=t.before.count,e.hp=t.before.hp,e.max=t.before.max,e.alive=t.before.alive,e.oil=t.before.oil,e.treb=t.before.treb,e.pop=t.before.pop;for(const n of this.state.actors)n.padId===t.padId&&(n.alive=t.troopIds.includes(n.id));e.kind==="barracks"&&this.refill(e)}}else{this.state.buildings=this.state.buildings.filter(e=>e.padId!==t.padId);for(const e of this.state.actors)e.padId===t.padId&&(e.alive=!1)}t.key==="king-arm"&&(this.state.kingRank=t.king.rank,this.state.king.dmg=t.king.dmg,this.state.king.range=t.king.range),t.key==="castle-b"&&(this.commandPost=!1),this.state.gold+=t.cost,this.float(this.state.king.x,this.state.king.z,"+"+t.cost),this.state.events.push({t:"ui",x:this.state.king.x,z:this.state.king.z}),this.undoRec=null,this.state.undoOffer=null}}captureUndo(t,e,n){const s=this.state.king;return{padId:t,cost:e,key:"",left:3,hpAfter:n?.hp??0,before:n?{tier:n.tier,branch:n.branch,unit:n.unit,count:n.count,hp:n.hp,max:n.max,alive:n.alive,oil:n.oil,treb:n.treb,pop:n.pop}:null,king:{rank:this.state.kingRank,dmg:s.dmg,range:s.range,hp:s.hp},troopIds:this.state.actors.filter(r=>r.alive&&r.padId===t).map(r=>r.id)}}finishUndo(t,e){t.left=3,t.hpAfter=e?.hp??t.hpAfter,this.undoRec=t,this.state.undoOffer={cost:t.cost,left:t.left}}applyKingArm(){const t=_h[this.state.weapon],e=this.state.kingRank;this.state.king.dmg=t.dmg*(1+.28*e)*(1+this.talents.king*.1),this.state.king.range=t.range*(1+.1*e)}findSpawn(t,e){const n=this.level.spanX*.46-.4,s=this.level.spanZ*.46-.4;let r=null,a=1e9;const o=(l,c,h)=>{if(Math.abs(l)>n||Math.abs(c)>s||this.padClearance(l,c)<h)return;const d=Math.hypot(l-t,c-e)+this.pathPenalty(l,c);d<a&&(a=d,r={x:l,z:c})};for(const l of[.7,.45]){r=null,a=1e9;for(let c=0;c<28;c++){const h=1.2+c*.38,d=20+c;for(let f=0;f<d;f++){const p=f/d*Math.PI*2;o(t+Math.cos(p)*h,e+Math.sin(p)*h,l)}}if(r)return r}r=null,a=1e9;for(let l=-n;l<=n;l+=.55)for(let c=-s;c<=s;c+=.55)o(l,c,.35);return r||{x:Vr(t,-n,n),z:Vr(e,-s,s)}}padClearance(t,e){let n=1e9;for(const s of this.levelPads()){let r=Math.hypot(t-s.x,e-s.z),a=s.kind==="castle"?3.35:2.15;if(s.kind==="wall"){const[o,l]=Gr(s.x,s.z,s.rot,s.len);r=yn(t,e,o.x,o.z,l.x,l.z).d,a=1.85}n=Math.min(n,r-a)}return n}pathPenalty(t,e){let n=1e9;for(const s of this.level.paths)n=Math.min(n,Il(t,e,s.points));return n>=2.4?0:(2.4-n)*6}nearBridge(t,e,n){for(const s of this.level.bridges??[])if(yn(t,e,s.x1,s.z1,s.x2,s.z2).d<=n)return!0;return!1}bridgeHold(t,e){for(const n of this.level.bridges??[])if(yn(t,e,n.x1,n.z1,n.x2,n.z2).d<=n.w*.5+.15)return!0;return!1}findPad(){const t=this.state.king;let e=null;for(const n of this.levelPads()){if(this.actionsFor(n.id).length===0)continue;let s=Math.hypot(t.x-n.x,t.z-n.z),r=n.kind==="castle"?3.35:2.15;if(n.kind==="wall"){const[a,o]=Gr(n.x,n.z,n.rot,n.len);s=yn(t.x,t.z,a.x,a.z,o.x,o.z).d,r=1.85}s<r&&(!e||s<e.d)&&(e={id:n.id,x:n.x,z:n.z,d:s})}return e}wallOnRoute(t,e){let n=null,s=t.siege?t.range:1.15;for(const r of this.state.buildings){if(r.kind!=="wall"||!r.alive||this.distPath(r.x,r.z,e)>2.3)continue;const[a,o]=Gr(r.x,r.z,r.rot,r.len),l=yn(t.x,t.z,a.x,a.z,o.x,o.z).d;l<s&&(s=l,n=r)}return n}touchWall(t,e){const[n,s]=Gr(e.x,e.z,e.rot,e.len);return yn(t.x,t.z,n.x,n.z,s.x,s.z).d<t.r+.55}distPath(t,e,n){let s=1e9;for(let r=0;r<n.length-1;r++)s=Math.min(s,yn(t,e,n[r].x,n[r].z,n[r+1].x,n[r+1].z).d);return s}nearestPrey(t){let e=null,n=t.aggro;const s=r=>{if(!r.alive||r.side!=="ally")return;const a=Math.hypot(r.x-t.x,r.z-t.z);a<n&&(n=a,e=r)};s(this.state.king);for(const r of this.state.actors)s(r);return e}nearestFoe(t,e,n){let s=null,r=n;for(const a of this.foes()){const o=Math.hypot(a.x-t,a.z-e);o<r&&(r=o,s=a)}return s}nearestLiveBuilding(t,e){let n=null,s=1e9;for(const r of this.state.buildings){if(!r.alive)continue;const a=Math.hypot(r.x-t,r.z-e),o=r.kind==="castle"?-.4:r.kind==="wall"?.8:0;a+o<s&&(s=a+o,n=r)}return n}nearestTowerOrBuilding(t,e,n){let s=null,r=1e9;for(const a of this.state.buildings){if(!a.alive)continue;const o=Math.hypot(a.x-t,a.z-e);if(o>n)continue;const l=a.kind==="tower"?-2:a.kind==="barracks"?-.8:0;o+l<r&&(r=o+l,s=a)}return s}strikeActor(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4){this.fire({x:t.x,z:t.z,y:t.flying?1.5:.8,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:e.id,side:"enemy",kind:t.kind==="caster"?"shadow":"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:t.kind==="caster"?13:12});return}this.hurtActor(e,this.foeDamage(t)),this.state.events.push({t:"hit",x:e.x,z:e.z})}strikeBuilding(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4&&t.kind!=="boss"){this.fire({x:t.x,z:t.z,y:.9,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:0,side:"enemy",kind:t.kind==="caster"?"shadow":"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:t.kind==="caster"?13:11});return}const s=t.kind==="ram"&&e.kind==="wall"?1.8:1;this.hurtBuilding(e,this.foeDamage(t)*s),this.state.events.push({t:"hit",x:e.x,z:e.z})}foeDamage(t){let e=t.dmg;return t.kind==="boss"&&t.bossPhase===3&&(e*=1.65),t.kind==="boss"&&t.bossPhase===2&&(e*=1.25),e}hurtActor(t,e){if(!t.alive||e<=0||t.kind==="king"&&this.state.invuln>0)return;let n=e;t.marked>0&&(n*=1.3),t.side==="ally"&&this.keepAura(t.x,t.z)&&(n*=.85),t.side==="ally"&&t.unit&&!t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(n*=.83),t.hp-=n,t.flash=.12,t.side==="enemy"&&(t.kind==="boss"||n>=18)&&this.float(t.x,t.z,"-"+Math.round(n),t.kind==="boss"?"#ff7b6b":"#ffd08a"),t.hp<=0&&this.killActor(t)}hurtBuilding(t,e){if(!(!t.alive||e<=0)){if(t.kind==="castle"&&this.aegis){this.aegis=!1,this.say("aegis"),this.state.events.push({t:"ui",x:t.x,z:t.z});return}t.hp-=e,t.flash=.12,t.kind==="castle"&&(this.state.castleMin=Math.min(this.state.castleMin,Math.max(0,t.hp)/t.max),this.state.shake=Math.max(this.state.shake,.22)),t.hp<=0&&this.killBuilding(t)}}killActor(t){if(t.alive){if(t.alive=!1,t.hp=0,t.kind==="king"){this.state.kingDown=4.4,this.say("down"),this.state.events.push({t:"hit",x:t.x,z:t.z});return}if(t.side==="enemy"){if(t.kind==="slime"&&(this.spawnEnemy("slimelet",t.pathId,t.pi,t.x+.4,t.z,null),this.spawnEnemy("slimelet",t.pathId,t.pi,t.x-.35,t.z+.2,null)),t.kind==="boss")this.state.bossKills+=1,this.state.shake=Math.max(this.state.shake,.42),this.dropCoin(t.x,t.z,6),this.dropCoin(t.x+.5,t.z-.3,6),this.float(t.x,t.z,"+12🪙 👑","#ffd86b");else{const e=t.elite||this.state.night===1?1:this.has("bounty")?.95:.8;if(this.rng()<e){const n=t.elite?3:1;this.dropCoin(t.x,t.z,n)}}this.state.events.push({t:t.elite?"boom":"hit",x:t.x,z:t.z})}}}killBuilding(t){if(t.alive){if(t.alive=!1,t.hp=0,(t.kind==="house"||t.kind==="mill"||t.kind==="field")&&(this.state.econLost=!0),t.kind==="barracks")for(const e of this.state.actors)e.padId===t.padId&&(e.alive=!1);this.state.events.push({t:"boom",x:t.x,z:t.z}),t.kind==="castle"&&this.lose()}}dropCoin(t,e,n){this.state.coins.push({id:this.nextId++,x:t+(this.rng()-.5)*.7,z:e+(this.rng()-.5)*.7,y:.7,vy:3.4+this.rng()*1.4,value:n,age:0})}float(t,e,n,s="#f4efe4"){this.state.floats.length>=24&&this.state.floats.shift(),this.state.floats.push({id:this.nextId++,x:t,z:e,y:1.4,text:n,life:1.25,color:s})}say(t,e={}){this.state.banner={id:t,...e},this.state.bannerT=t.startsWith("tut")?3.2:2.3}move(t,e,n,s,r){const a=e-t.x,o=n-t.z,l=Math.hypot(a,o);if(l<.04)return t.moving=!1,0;const c=Math.min(l,s*r);return t.x+=a/l*c,t.z+=o/l*c,t.fx=a/l,t.fz=o/l,t.moving=c>.001,(t.side==="ally"||t.kind==="king")&&this.clamp(t),l-c}clamp(t){const e=this.level.spanX*.46,n=this.level.spanZ*.46;t.x=Vr(t.x,-e,e),t.z=Vr(t.z,-n,n)}separate(){const t=this.state.actors.filter(e=>e.alive&&!e.flying);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];if(s.side!==r.side)continue;let a=r.x-s.x,o=r.z-s.z;const l=Math.hypot(a,o)||1e-4,c=s.r+r.r*.85;if(l>=c)continue;const h=(c-l)*.5/l;a*=h,o*=h,s.x-=a,s.z-=o,r.x+=a,r.z+=o}}speedOf(t){let e=t.speed;return t.side==="ally"&&t.unit&&this.has("march")&&(e*=1.25),t.side==="ally"&&t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(e*=1.4),this.level.mud&&!t.flying&&(e*=.84),!t.flying&&this.terrain.water(t.x,t.z)&&(e*=.78),t.side==="enemy"&&this.mut.has("haste")&&(e*=1.28),t.side==="enemy"&&!t.flying&&this.bridgeHold(t.x,t.z)&&(e*=.62),t.kind==="boss"&&t.bossPhase===2&&(e*=1.45),t.kind==="boss"&&t.bossPhase===3&&(e*=1.2),t.slow>0&&t.slowAmt>0&&(e*=Math.max(.35,1-t.slowAmt)),e}rangeOf(t){return t.range*(this.hill(t.x,t.z)?1.18:1)}hill(t,e){return this.terrain.height(t,e)>.85}watch(t,e){return this.state.buildings.some(n=>n.kind==="house"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t,n.z-e)<5.6)}keepAura(t,e){const n=this.castle();return!!(n&&n.alive&&n.branch==="a"&&Math.hypot(n.x-t,n.z-e)<6.6)}syncBoss(){const t=this.state.actors.find(e=>e.alive&&e.kind==="boss");this.state.boss=t?{name:t.bossName,hp:Math.max(0,t.hp),max:t.max,phase:t.bossPhase}:null}castle(){return this.state.buildings.find(t=>t.kind==="castle")}building(t){return this.state.buildings.find(e=>e.padId===t&&e.tier>=1)}levelPads(){return this.level.pads.filter(t=>!(t.kind==="tower"&&this.mut.has("noTowers")||(t.kind==="mill"||t.kind==="field")&&!this.opts.millOpen||t.hero&&!this.opts.hasGolem))}foes(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="enemy"&&t.push(e);return t}troops(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="ally"&&t.push(e);return t}actorById(t){return this.state.king.id===t?this.state.king:this.state.actors.find(e=>e.id===t)}}const Ys=new vi(1,1,1),p_=new qi(.11,.17,1,6),po=new Mi(1,1,6),gu=new Rl(1,0),m_=new Mi(.32,.46,5),mo=new Mi(1,1,6),xh=new qi(.16,.32,1,4),_u=new Mi(.24,.42,3);_u.rotateX(Math.PI/2);function Pn(i,t=.88,e=.02){const n=new xn({color:i,flatShading:!0,roughness:t,metalness:e});return n.userData.unique=!0,n}function g_(i,t,e){const n=new be;n.name="scenery";const s=e?.78:.55;n.add(x_(i,t,s)),n.add(v_(i,t,s));const r=M_(i,t,e?.9:.68);return r&&n.add(r),y_(n,i,t,e),b_(n,i,t),S_(n,i,t),w_(n,i,t),E_(n,i,t,e),T_(n,i,t),n}function __(i){i.traverse(t=>{const e=t;e.userData.uniqueGeo&&e.geometry&&e.geometry.dispose();const n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(const s of n)s.userData.unique&&s.dispose()})}function x_(i,t,e){const n=-i.spanX/2,s=-i.spanZ/2,r=Math.ceil(i.spanX/e),a=Math.ceil(i.spanZ/e),o=i.spanX/r,l=i.spanZ/a,c=[],h=[],d=new At;for(let u=0;u<=a;u++)for(let M=0;M<=r;M++){const v=n+M*o,g=s+u*l,R=t.rgb(v,g);d.setRGB(R.r,R.g,R.b,Ce),c.push(v,t.height(v,g),g),h.push(d.r,d.g,d.b)}const f=[],p=r+1;for(let u=0;u<a;u++)for(let M=0;M<r;M++){const v=u*p+M,g=v+1,R=v+p,T=R+1;f.push(v,R,T,v,T,g)}const _=new Fe;_.setAttribute("position",new pe(c,3)),_.setAttribute("color",new pe(h,3)),_.setIndex(f),_.computeVertexNormals();const x=new xn({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0});x.userData.unique=!0;const m=new Vt(_,x);return m.receiveShadow=!0,m.userData.uniqueGeo=!0,m.name="ground",m}function v_(i,t,e){const n=yi[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-5.6:-4.8,d=[];for(let E=0;E<=a;E++){const A=s+E*l;d.push({x:A,z:r,y:t.height(A,r)})}for(let E=1;E<=o;E++){const A=r+E*c;d.push({x:s+i.spanX,z:A,y:t.height(s+i.spanX,A)})}for(let E=a-1;E>=0;E--){const A=s+E*l;d.push({x:A,z:r+i.spanZ,y:t.height(A,r+i.spanZ)})}for(let E=o-1;E>=1;E--){const A=r+E*c;d.push({x:s,z:A,y:t.height(s,A)})}const f=new At(n.skirtTop),p=new At(n.skirtRock),_=p.clone().multiplyScalar(.58),x=new At,m=[],u=[],M=[],v=(E,A,y,b,P,F,B,q,K,G,X,O)=>{const tt=m.length/3;m.push(E,A,y,P,F,B,K,G,X),u.push(b.r,b.g,b.b,q.r,q.g,q.b,O.r,O.g,O.b),M.push(tt,tt+1,tt+2)};for(let E=0;E<d.length;E++){const A=d[E],y=d[(E+1)%d.length],b=Math.max(A.y,i.islands?-.12:-3),P=Math.max(y.y,i.islands?-.12:-3),F=b-.45,B=P-.45,q=.88+.22*Math.sin(E*1.7);x.copy(p).multiplyScalar(q),v(A.x,b,A.z,f,y.x,P,y.z,f,y.x,B,y.z,f),v(A.x,b,A.z,f,y.x,B,y.z,f,A.x,F,A.z,f);const K=.968,G=A.x*K,X=A.z*K,O=y.x*K,tt=y.z*K;v(A.x,F,A.z,x,y.x,B,y.z,x,O,h,tt,_),v(A.x,F,A.z,x,O,h,tt,_,G,h,X,_)}const g=new Fe;g.setAttribute("position",new pe(m,3)),g.setAttribute("color",new pe(u,3)),g.setIndex(M),g.computeVertexNormals();const R=new xn({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0,side:wn});R.userData.unique=!0;const T=new Vt(g,R);return T.receiveShadow=!0,T.userData.uniqueGeo=!0,T.name="skirt",T}function M_(i,t,e){const n=yi[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-1.45:-.1,d=new Uint8Array(a*o);let f=!1;for(let R=0;R<o;R++)for(let T=0;T<a;T++){const E=s+(T+.5)*l,A=r+(R+.5)*c;(t.water(E,A)||t.height(E,A)<h+.08)&&(d[R*a+T]=1,f=!0)}if(!f)return null;const p=new Uint8Array(a*o);for(let R=0;R<o;R++)for(let T=0;T<a;T++){let E=0;for(let A=-1;A<=1&&!E;A++){const y=R+A;if(!(y<0||y>=o))for(let b=-1;b<=1;b++){const P=T+b;if(P>=0&&P<a&&d[y*a+P]){E=1;break}}}p[R*a+T]=E}const _=[],x=[],m=new Int32Array((a+1)*(o+1)).fill(-1),u=(R,T)=>{const E=T*(a+1)+R;if(m[E]>=0)return m[E];const A=s+R*l,y=r+T*c,b=Math.sin(A*1.4+y*.9)*.015,P=_.length/3;return _.push(A,h+b,y),m[E]=P,P};for(let R=0;R<o;R++)for(let T=0;T<a;T++){if(!p[R*a+T])continue;const E=u(T,R),A=u(T+1,R),y=u(T,R+1),b=u(T+1,R+1);x.push(E,y,b,E,b,A)}const M=new Fe;M.setAttribute("position",new pe(_,3)),M.setIndex(x),M.computeVertexNormals();const v=new xn({color:n.waterDay,emissive:new At(n.waterNight),emissiveIntensity:.05,roughness:.22,metalness:.16,transparent:!0,opacity:.9,flatShading:!0});v.userData.unique=!0;const g=new Vt(M,v);return g.receiveShadow=!0,g.userData.uniqueGeo=!0,g.userData.waterDay=n.waterDay,g.userData.waterNight=n.waterNight,g.name="water",g}function y_(i,t,e,n){if(!t.rivers.length&&!t.islands)return;const s=yi[t.biome],r=xa(t.seed*31+11),a=n?18:34,o=new Li(gu,Pn("#ffffff",.78),a);o.receiveShadow=!0;const l=new Se,c=new At,h=t.id===6?-1.45:-.1;let d=0;for(let f=0;f<180&&d<a;f++){const p=(r()-.5)*t.spanX*.9,_=(r()-.5)*t.spanZ*.9;if(!e.water(p,_))continue;const x=.16+r()*.28;l.position.set(p,h+x*.22,_),l.rotation.set(r()*.4,r()*6,r()*.4),l.scale.set(x*1.15,x*.55,x),l.updateMatrix(),o.setMatrixAt(d,l.matrix),c.set(r()>.35?s.rock:s.snow),o.setColorAt(d,c),d++}if(d===0){o.material.dispose();return}o.count=d,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),i.add(o)}function b_(i,t,e){const n=Ve("#b88956"),s=Ve("#6e492c"),r=Ve("#b8b0a0");for(const a of t.bridges??[]){const o=a.x2-a.x1,l=a.z2-a.z1,c=Math.hypot(o,l)||.1,h=e.height(a.x1,a.z1),d=e.height(a.x2,a.z2),f=(h+d)/2+.14,p=Math.atan2(d-h,c),_=a.w*1.65,x=new be;x.position.set((a.x1+a.x2)/2,f,(a.z1+a.z2)/2),x.rotation.y=Math.atan2(-l,o);const m=new be;m.rotation.z=p,x.add(m);const u=new Vt(Ys,n);u.scale.set(c+.3,.18,_),u.castShadow=!0,u.receiveShadow=!0,m.add(u);const M=new Vt(Ys,s);M.scale.set(c+.1,.24,_*.84),M.position.y=-.18,M.castShadow=!0,m.add(M);for(const R of[-1,1]){const T=R*(_/2-.08),E=new Vt(Ys,s);E.scale.set(c+.2,.09,.09),E.position.set(0,.44,T),E.castShadow=!0,m.add(E);const A=Math.max(3,Math.round(c/1.4));for(let y=0;y<A;y++){const b=-c/2+y/(A-1)*c,P=y===0||y===A-1,F=new Vt(Ys,P?r:s);F.scale.set(P?.28:.11,P?.68:.5,P?.28:.11),F.position.set(b,P?.26:.22,T),F.castShadow=!0,m.add(F)}}const v=Math.max(2,Math.round(c/2.2)+1),g=t.id===6?4.4:2.6;for(let R=0;R<v;R++){const T=-c/2+R/(v-1)*c;for(const E of[-1,1]){const A=new Vt(Ys,r);A.scale.set(.36,g,.36),A.position.set(T,-g/2-.12,E*(_*.38)),A.castShadow=!0,A.receiveShadow=!0,x.add(A)}}i.add(x)}}function S_(i,t,e){const n=yi[t.biome],s=xa(t.seed*23+7),r=Pn(n.mountain,.88),a=Pn(n.mountainDark,.9),o=Pn(n.snow,.8);for(const l of t.hills){if(Math.hypot(l.x-t.castle.x,l.z-t.castle.z)<l.r*.45)continue;const c=e.height(l.x,l.z),h=new be;h.position.set(l.x,c-.35,l.z);const d=l.h*1.35+1.4,f=l.r*.42,p=new Vt(mo,r);if(p.scale.set(f,d,f*.92),p.position.set(0,d*.36,0),p.rotation.y=s()*Math.PI,p.castShadow=!0,p.receiveShadow=!0,h.add(p),d>2.2&&t.biome!=="desert"&&t.biome!=="swamp"){const _=new Vt(mo,o);_.scale.set(f*.46,d*.42,f*.42),_.position.set(0,d*.68,0),_.rotation.y=p.rotation.y,_.receiveShadow=!0,h.add(_)}for(let _=0;_<3;_++){const x=_/3*Math.PI*2+s()*.7,m=f*(.48+s()*.25),u=d*(.46+s()*.24),M=f*(.48+s()*.22),v=new Vt(mo,_%2===0?a:r);v.scale.set(M,u,M*.9),v.position.set(Math.cos(x)*m,u*.28,Math.sin(x)*m),v.rotation.y=s()*Math.PI,v.castShadow=!0,v.receiveShadow=!0,h.add(v)}i.add(h)}}function w_(i,t,e){const n=yi[t.biome];if(t.id===9){const s=Pn(n.cliff,.86),r=[[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6],[-8.6,-2.5],[8.6,2.5],[-2.5,8.6],[2.5,-8.6]];for(const[a,o]of r){if(e.road(a,o)||t.pads.some(h=>Math.hypot(h.x-a,h.z-o)<2.2))continue;const l=e.height(a,o),c=new Vt(xh,s);c.scale.set(1.1,2.1,1.1),c.position.set(a,l+.85,o),c.rotation.y=Math.PI/4,c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}else if(t.id===4){const s=Pn(n.cliff,.9),r=[[-2,-9.2],[5.5,-9.5],[11.5,-8.2],[-1,9.4],[6.5,9.5],[12,8.2]];for(const[a,o]of r){const l=e.height(a,o),c=new Vt(xh,s);c.scale.set(2.2,1.8,1.8),c.position.set(a,l+.55,o),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}}function E_(i,t,e,n){const s=yi[t.biome],r=xa(t.seed*17+3),a=n?76:132,o=n?26:42,l=n?36:70,c=Pn(s.trunk,.92),h=Pn("#ffffff",.84),d=Pn("#ffffff",.86),f=Pn("#ffffff",.9),p=new Li(p_,c,a),_=new Li(po,h,a),x=new Li(po,h,a),m=new Li(po,h,a),u=new Li(gu,d,o),M=new Li(m_,f,l);p.castShadow=!1,_.castShadow=!n,x.castShadow=!n,m.castShadow=!1,_.receiveShadow=!0,x.receiveShadow=!0,m.receiveShadow=!0,u.castShadow=!n,u.receiveShadow=!0,M.castShadow=!1,M.receiveShadow=!0;const v=new Se,g=new At,R=new At,T=new At,E=new At,A=new At(s.treeA),y=new At(s.treeB),b=new At(s.treeTip);let P=0,F=0,B=0;const q=(G,X,O,tt=.4)=>!(Math.abs(G)>t.spanX*.47||Math.abs(X)>t.spanZ*.47||e.water(G,X)||e.road(G,X)||e.ice(G,X)||Math.hypot(G-t.castle.x,X-t.castle.z)<3.4||t.pads.some(lt=>Math.hypot(lt.x-G,lt.z-X)<O)||e.height(G,X)<0||e.slope(G,X)>tt),K=(G,X)=>{const O=e.height(G,X),tt=.72+r()*.62,lt=r()*Math.PI*2,pt=.9+r()*.2;v.position.set(G,O+.22*tt,X),v.rotation.set(0,lt,0),v.scale.set(tt,.58*tt,tt),v.updateMatrix(),p.setMatrixAt(P,v.matrix),v.position.set(G,O+.76*tt,X),v.rotation.set(0,lt,0),v.scale.set(.72*tt,.92*tt,.72*tt),v.updateMatrix(),_.setMatrixAt(P,v.matrix),v.position.set(G,O+1.24*tt,X),v.rotation.set(0,lt+.52,0),v.scale.set(.56*tt,.88*tt,.56*tt),v.updateMatrix(),x.setMatrixAt(P,v.matrix),v.position.set(G,O+1.7*tt,X),v.rotation.set(0,lt+1.05,0),v.scale.set(.36*tt,.78*tt,.36*tt),v.updateMatrix(),m.setMatrixAt(P,v.matrix),g.copy(y).multiplyScalar(pt),R.copy(A).multiplyScalar(pt),T.copy(b).multiplyScalar(pt),_.setColorAt(P,g),x.setColorAt(P,R),m.setColorAt(P,T),P++};for(let G=0;G<18&&P<a;G++){const X=(r()-.5)*t.spanX*.88,O=(r()-.5)*t.spanZ*.88;if(!q(X,O,2.5,.38))continue;const tt=3+Math.floor(r()*5);for(let lt=0;lt<tt&&P<a;lt++){const pt=r()*Math.PI*2,Ot=.6+r()*2.4,Jt=X+Math.cos(pt)*Ot,Z=O+Math.sin(pt)*Ot;q(Jt,Z,2.35,.38)&&K(Jt,Z)}}for(let G=0;G<480&&(P<a||F<o||B<l);G++){const X=(r()-.5)*t.spanX*.92,O=(r()-.5)*t.spanZ*.92;if(!q(X,O,2.3,.45))continue;const tt=e.height(X,O),lt=r();if(lt<.45&&P<a&&e.slope(X,O)<.38)K(X,O);else if(lt<.72&&F<o){const pt=.24+r()*.46;v.position.set(X,tt+pt*.2,O),v.rotation.set(r()*.5,r()*6,r()*.5),v.scale.set(pt*1.15,pt*.68,pt*.95),v.updateMatrix(),u.setMatrixAt(F,v.matrix),E.set(r()>.45?s.rock:s.rockB),u.setColorAt(F,E),F++}else if(B<l&&e.slope(X,O)<.35){const pt=.65+r()*.65;v.position.set(X,tt+.14*pt,O),v.rotation.set((r()-.5)*.25,r()*6,(r()-.5)*.25),v.scale.set(pt,pt*.85,pt),v.updateMatrix(),M.setMatrixAt(B,v.matrix),R.copy(r()>.4?A:b).multiplyScalar(.85+r()*.25),M.setColorAt(B,R),B++}}p.count=P,_.count=P,x.count=P,m.count=P,u.count=F,M.count=B;for(const G of[p,_,x,m,u,M])G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);i.add(p,_,x,m,u,M)}function T_(i,t,e){const n=Ve("#f2dca0");for(const s of t.paths)for(let r=0;r<s.points.length-1;r++){const a=s.points[r],o=s.points[r+1],l=(a.x+o.x)/2,c=(a.z+o.z)/2;if(e.water(l,c))continue;const h=o.x-a.x,d=o.z-a.z,f=new Vt(_u,n);f.scale.set(.85,.25,.85),f.position.set(l,e.height(l,c)+.08,c),f.rotation.y=Math.atan2(h,d),f.receiveShadow=!0,i.add(f)}}const st=Wg(Hg()),Y=a_();Yi(Y);const Vi=document.querySelector("#app");if(!Vi)throw new Error("missing #app");const Wi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ke=new Ng,qn=new qg;qn.attach();const pi=D_(),xi=new Rg;xi.fog=new wl("#b4dfdc",58,118);const Oe=new bl(-16,16,12,-12,.1,180),Jr=new Lg("#d7ecff","#3f7a52",.78),Ze=new kg("#fff1cc",3.15);Ze.castShadow=!0;Ze.shadow.mapSize.set(Kn()?1024:2048,Kn()?1024:2048);Ze.shadow.bias=-5e-4;Ze.shadow.normalBias=.035;const Us=Ze.shadow.camera;Us.near=2;Us.far=70;Us.left=-26;Us.right=26;Us.top=26;Us.bottom=-26;xi.add(Jr,Ze,Ze.target);const ol=[];for(let i=0;i<6;i++){const t=new Ug("#ffa448",0,15,1.6);t.castShadow=!1,xi.add(t),ol.push(t)}const bi=new be,xu=new be;xi.add(bi,xu);const ba=new Dl(.78,.96,28),A_=new Al(1,14),ll=new vi(1,1,1);ba.rotateX(-Math.PI/2);const R_=new $i({color:"#e2b13a",transparent:!0,opacity:.95,depthWrite:!1}),C_=new $i({color:"#f7f3ea",transparent:!0,opacity:.85,depthWrite:!1}),P_=new $i({color:"#f4efe6",transparent:!0,opacity:.9,depthWrite:!1}),ir=new Vt(ba,R_),sr=new Vt(ba,C_),rr=new Vt(ba,P_);ir.visible=!1;sr.visible=!1;rr.visible=!1;xu.add(ir,sr,rr);const vh=new At,Mh=new At,yh=new At,Sa=new $i({color:"#ffffff"}),Wl=new xn({color:"#7bf3ff",emissive:"#38bdf8",emissiveIntensity:.45,roughness:.45}),vu=new Set([Sa,Wl]),bh=new Map;let Pe=Vl(Vn(1)),zi=null,nt=new rn(an(Vn(1))),fe=ql(),Me=!1,wa=!1,lr=!1,Xl=!1,Qr=0,cl=!1,ca=!0,Wn=!1,ve=null,li=0,ki=0,ci=0,Ue=0,gs=0,Sh=0,hl=!1,ul="",ta="",ha="";const tr=new Map,er=new Map,dl=new Map,xs=new Map,vs=new Map,Ms=new Map,ua=new be;bi.add(ua);const ce=rx();We(fe);je();o_(Y).then(i=>{i&&(Yi(Y),fe=ql(),Me||We(fe),je(),Xl&&cr())});document.body.dataset.mode="menu";window.addEventListener("resize",$l);window.visualViewport?.addEventListener("resize",$l);document.addEventListener("visibilitychange",()=>Ke.suspendIfHidden());window.addEventListener("pointerdown",()=>Ke.unlock(),{passive:!0});window.addEventListener("keydown",i=>{Ke.unlock(),i.code==="Escape"&&(wa?Ta(!1):Me&&ar(!lr))});$l();pi.setAnimationLoop(bu);L_();window.__dusk={mode:()=>document.body.dataset.mode??"menu",start:i=>{ve=null,$n.some(t=>t.id===i)&&(fe=i,mi(!0))},unlockAll:i=>{Y.unlockAll=i,Yi(Y),Qe(Y),Me||(We(fe),je())},buildAll:()=>{Ks(),nt.buildAll()},night:()=>{Ks(),nt.forceNight()},grant:i=>{Ks(),nt.grant(i)},teleport:(i,t)=>{Ks(),nt.teleport(i,t)},kingScreen:()=>{const i=nt.state.king,t=new k(i.x,Pe.height(i.x,i.z),i.z);return t.project(Oe),{x:t.x,y:t.y}},pads:()=>nt.level.pads.map(i=>{const t=nt.state.buildings.some(s=>s.padId===i.id),e=nt.actionsFor(i.id),n=e.length?Math.min(...e.map(s=>s.cost)):i.cost;return{id:i.id,kind:i.kind,x:i.x,z:i.z,cost:n,built:t}}),coins:()=>nt.state.coins.length,troops:()=>nt.state.actors.filter(i=>i.side==="ally"&&i.alive).map(i=>({id:i.id,unit:i.unit,padId:i.padId,x:i.x,z:i.z,hp:i.hp})),foes:()=>nt.state.actors.filter(i=>i.side==="enemy"&&i.alive).map(i=>({id:i.id,kind:i.kind,x:i.x,z:i.z,hp:i.hp})),buildingsDetail:()=>nt.state.buildings.map(i=>({padId:i.padId,kind:i.kind,unit:i.unit,alive:i.alive,hp:i.hp})),selfTest:()=>cx(),cameraMode:()=>Wn?"full":"follow",setCameraMode:i=>da(i==="full"),startChallenge:i=>yu(i),grantCrowns:i=>{Y.crowns+=Math.max(0,Math.floor(i)),Y.crownsEarned+=Math.max(0,Math.floor(i)),Qe(Y),je(),Xl&&cr()},getSave:()=>({crowns:Y.crowns,talents:{...Y.talents},onboarded:Y.onboarded}),openTalents:()=>Ea(!0),skipToBossNight:()=>{Ks(),nt.jumpToNight(nt.level.nights)},state:()=>({phase:nt.state.phase,gold:nt.state.gold,night:nt.state.night,king:{x:nt.state.king.x,z:nt.state.king.z,hp:nt.state.king.hp},buildings:nt.state.buildings.length,enemies:nt.state.actors.filter(i=>i.side==="enemy"&&i.alive).length})};function D_(){const i=document.createElement("canvas");Vi.appendChild(i);const t=Kn(),e=new Ag({canvas:i,antialias:!t,powerPreference:"high-performance",preserveDrawingBuffer:!1});return e.outputColorSpace=Ce,e.toneMapping=Rh,e.toneMappingExposure=1.06,e.shadowMap.enabled=!0,e.shadowMap.type=Th,e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),e}function Kn(){return matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<700}function L_(){const i=pi.domElement;i.addEventListener("webglcontextlost",t=>{t.preventDefault(),hl=!0,pi.setAnimationLoop(null)}),i.addEventListener("webglcontextrestored",()=>{hl=!1,pi.setAnimationLoop(bu)})}function $l(){const i=Vi.clientWidth||window.innerWidth,t=Vi.clientHeight||window.innerHeight;document.body.classList.toggle("touch",Kn());const e=Kn()?1.5:2;pi.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),pi.setSize(i,t,!1);const n=Kn()?1024:2048;Ze.shadow.mapSize.x!==n&&Ze.shadow.mapSize.set(n,n)}function ql(){let i=1;for(const t of $n)pr(t.id,Y)&&(i=t.id);return i}function an(i,t=null){return Yi(Y),t?{level:i,weapon:t.weapon,perks:[...t.perks],mutators:[...t.mutators],unlockAll:!0,hasCross:!0,hasKnight:!0,hasFire:!0,hasGolem:!0,houseBranch:!0,millOpen:!0,towerBranch:!0,wallBranch:!0,castleBranch:!0,endless:!1,tutorial:!1,talents:{...Y.talents}}:{level:i,weapon:Y.weapon,perks:[...Y.perks],mutators:[...Y.mutators],unlockAll:Y.unlockAll,hasCross:Js("crossbow",Y),hasKnight:Js("knight",Y),hasFire:Js("fire",Y),hasGolem:Js("golem",Y),houseBranch:qs("house",Y),millOpen:qs("mill",Y),towerBranch:qs("tower",Y),wallBranch:qs("wall",Y),castleBranch:qs("castle",Y),endless:!!(Y.endless&&i.id===10&&(Y.unlockAll||Y.cleared.includes(10))),tutorial:i.id===1&&!Y.cleared.includes(1)&&!Y.unlockAll,talents:{...Y.talents}}}function We(i,t=null){const e=Vn(i);fe=i,zi&&(__(zi),zi.removeFromParent()),Pe=Vl(e),zi=g_(e,Pe,Kn()),xi.add(zi),I_(),nt=new rn(an(e,t)),cl=!1,ul="",ta="",ha="",gs=0,ca=!0,Yl(0)}function I_(){for(const i of[tr,er,dl]){for(const t of i.values())jn(t);i.clear()}for(const i of xs.values())i.removeFromParent();for(const i of vs.values())i.removeFromParent();xs.clear(),vs.clear();for(const i of Ms.values())jn(i);Ms.clear(),Mu()}function jn(i){i.traverse(t=>{const e=t;e.isSprite&&!vu.has(e.material)&&e.material.dispose()}),i.removeFromParent()}function Mu(){for(const i of[...ua.children])jn(i);ha=""}function da(i){Wn=i;const t=document.getElementById("camBtn");t&&(t.classList.toggle("on",Wn),t.setAttribute("aria-pressed",String(Wn)),t.dataset.camMode=Wn?"full":"follow",t.textContent=Wn?`👑 ${st.camFollow}`:`🗺 ${st.camFull}`)}function mi(i=!1){!ve&&!i&&!pr(fe,Y)||(We(fe,ve),Me=!0,da(!1),Ta(!1),ar(!1),Ke.unlock(),document.body.dataset.mode="play",ca=!0,Yl(0))}function yu(i){ve=Bi(i),fe=ve.levelId,mi(!0)}function U_(){!Y.unlockAll&&!Y.cleared.includes(10)||(ve=null,Y.endless=!0,Qe(Y),fe=10,mi(!0))}function Ks(){Me||mi(!0)}function bu(i){if(hl)return;const t=Math.min(.05,Ue===0?1/60:(i-Ue)/1e3||1/60);if(Ue=i,Me&&!wa&&!lr){qn.choiceMode=nt.state.actions.length>1;const e=qn.snapshot(),n=tx(e.moveX,e.moveZ),s={...e,moveX:n.moveX,moveZ:n.moveZ};z_(t,s),qn.endFrame();for(const r of nt.consumeEvents())Ke.play(r.t);N_()}else qn.dropLatches();Ke.setNight(nt.state.phase==="night"||nt.state.phase==="dusk"||nt.state.phase==="lose"),Ke.update(t),F_(),B_(),Me&&nx(),Yl(t),ex(),pi.render(xi,Oe),Sh+=1,Sh===12&&(window.__ready=!0)}function z_(i,t){gs+=Math.min(i,.08);const e=1/60;let n=!0,s=0;for(;gs>=e&&s<4;){const r=n?t:k_(t);nt.step(e,r),n=!1,gs-=e,s+=1}gs>e*2&&(gs=0)}function k_(i){return{...i,skill:!1,rally:!1,group:0,choicePick:-1,swapMelee:!1,swapRanged:!1,bank:!1,confirmBuild:!1,undoBuild:!1}}function N_(){const i=nt.state.result;if(!(!i||cl)){if(cl=!0,ve){const t=ve.kind==="daily"?Y.dailyBest:Y.weeklyBest,e=t[ve.key]??{wave:0,stars:0};t[ve.key]={wave:Math.max(e.wave,i.nights),stars:Math.max(e.stars,i.win?i.stars:0)}}else{if(i.win){Y.cleared.includes(nt.level.id)||Y.cleared.push(nt.level.id);const t=String(nt.level.id);Y.stars[t]=Math.max(Y.stars[t]||0,i.stars),Y.scores[t]=Math.max(Y.scores[t]||0,i.score)}i.commandPost&&(Y.commandPost=!0)}Qr=fu({win:i.win,nights:i.nights,stars:i.stars,bossKills:i.bossKills,challenge:!!ve,endless:nt.state.endless}),Y.crowns+=Qr,Y.crownsEarned+=Qr,Yi(Y),Qe(Y)}}function F_(){const i=Me?nt.state.result?"result":"play":"menu";document.body.dataset.mode!==i&&(document.body.dataset.mode=i),ce.menu.hidden=i!=="menu",ce.result.hidden=i!=="result"}function B_(i){const t=Kn();O_(t),V_(),W_(),q_(),Y_(),K_(),Z_(),Q_()}function Su(i,t){const e=t===Sa?1:t===Wl?2:0;i.userData.tintMode!==e&&(i.userData.tintMode=e,i.traverse(n=>{const s=n;s.isMesh&&(s.name==="bar"||s.name==="barbg"||s.name==="disc"||s.name==="hp"||(e!==0?(s.userData.origMat||(s.userData.origMat=s.material),s.material=t):s.userData.origMat&&(s.material=s.userData.origMat)))}))}function O_(i,t){const e=new Set,n=[nt.state.king,...nt.state.actors];for(const s of n){e.add(s.id);const r=s.kind+":"+(s.unit??"")+":"+(s.kind==="king"?nt.state.weapon:"");let a=tr.get(s.id);(!a||a.userData.sig!==r)&&(a&&jn(a),a=H_(s,i),a.userData.sig=r,tr.set(s.id,a),bi.add(a));const o=Pe.height(s.x,s.z),l=s.flying?1.42+Math.sin(Ue*.006+s.wobble*6)*.16:0,c=s.moving&&!Wi?Math.abs(Math.sin(Ue*.01+s.id))*.05:0;a.position.set(s.x,o+l+c,s.z);const h=Math.atan2(s.fx,-s.fz);a.rotation.set(s.charge>0?.35:0,h,!s.alive&&s.kind==="king"?1.15:0);const d=s.flash>0?.84:1,f=s.swing>0?1.06:1,p=s.kind==="king"&&s.alive&&!Wi?1+Math.sin(Ue*.002)*.012:1;a.scale.set(1+(1-d)*.35,d*f*p,1);const _=s.moving?Math.sin(Ue*.012+s.id)*.45:0;a.traverse(R=>{R.name==="leg"&&(R.rotation.x=_),R.name==="wing"&&(R.rotation.z=Math.sin(Ue*.014+s.id)*.7)});const x=s.max>0?Math.max(0,Math.min(1,s.hp/s.max)):0,m=nt.state.phase==="night"||nt.state.phase==="dusk"||x<.995||s.elite,u=a.getObjectByName("bar"),M=a.getObjectByName("barbg"),v=G_(s.kind);if(u&&M){u.visible=m&&s.alive,M.visible=m&&s.alive;const R=.72*x;u.scale.set(Math.max(.02,R),.07,.07),u.position.set((R-.72)/2,v,0),M.position.set(0,v,0)}Su(a,s.flash>0?Sa:s.slow>0?Wl:null);const g=a.getObjectByName("disc");g&&g.scale.setScalar(Math.max(.42,s.r*1.7)),s.alive?a.visible=!0:a.visible=s.kind==="king"}for(const[s,r]of tr)e.has(s)||(jn(r),tr.delete(s))}function H_(i,t){const e=i.kind==="king"?ru(nt.state.weapon):i.side==="ally"&&i.unit?au(i.unit):ou(i.kind);if(t&&i.kind!=="king"&&e.traverse(r=>{const a=r;a.isMesh&&(a.castShadow=!1)}),i.kind!=="king"){const r=new Vt(A_,nr(i.side==="ally"?"#d7ebe3":"#e24b3a",.92));r.rotation.x=-Math.PI/2,r.position.y=.07,r.name="disc",e.add(r)}const n=new Vt(ll,nr("#1b140f"));n.name="barbg",n.scale.set(.72,.07,.07);const s=new Vt(ll,nr(i.side==="enemy"?"#e23b32":"#7dce8a"));return s.name="bar",e.add(n,s),e}function G_(i){return i==="boss"?2.85:i==="golem"||i==="troll"?1.95:i==="king"||i==="knight"?1.72:i==="bat"?.72:i==="siege"?1.15:1.38}function V_(){const i=new Set;for(const t of nt.state.buildings){i.add(t.padId);const e=[t.kind,t.tier,t.branch,t.unit,t.len,t.gate?1:0,nt.state.wheat?1:0].join(":");let n=er.get(t.padId);(!n||n.userData.sig!==e)&&(n&&jn(n),n=Zr(t.kind,t.tier,t.branch,t.unit,nt.state.wheat,t.len,t.gate),n.userData.sig=e,er.set(t.padId,n),bi.add(n));const s=Pe.height(t.x,t.z);n.position.set(t.x,s,t.z),n.rotation.y=t.rot;const r=t.alive?.78+.22*t.pop:1;n.scale.setScalar(r);const a=n.getObjectByName("intact");a&&Su(a,t.flash>0?Sa:null);const o=n.getObjectByName("ruin");a&&(a.visible=t.alive),o&&(o.visible=!t.alive);const l=n.getObjectByName("blade");l&&!Wi&&(l.rotation.z=Ue*.0016);const c=t.max>0?Math.max(0,t.hp/t.max):0;let h=n.getObjectByName("hp");c<.98&&t.alive?(h||(h=new Vt(ll,nr(t.kind==="castle"?"#7dce8a":"#e2b13a")),h.name="hp",n.add(h)),h.visible=!0,h.scale.set(Math.max(.05,1.1*c),.08,.08),h.position.set((c-1)*.55,t.kind==="tower"?2.6:1.7,0)):h&&(h.visible=!1)}for(const[t,e]of er)i.has(t)||(jn(e),er.delete(t))}function W_(){const i=nt.state.phase!=="win"&&nt.state.phase!=="lose";for(const t of nt.level.pads){const e=nt.state.buildings.some(d=>d.padId===t.id),n=X_(t);let s=dl.get(t.id);if(s||(s=Zg(t.kind),dl.set(t.id,s),bi.add(s)),s.visible=n&&!e,!s.visible)continue;s.position.set(t.x,Pe.height(t.x,t.z),t.z);const r=i?nt.actionsFor(t.id):[],a=r.length?Math.min(...r.map(d=>d.cost)):0,o=a>0&&nt.state.gold>=a,l=nt.state.focusPad===t.id,c=(l||o)&&!Wi?1+Math.sin(Ue*(l?.006:.0042))*(l?.08:.055):1;s.scale.setScalar((l?1.2:o?1.07:1)*c);const h=a>0?`${a}`:"";$_(s,h,o)}}function X_(i){return!(i.kind==="tower"&&Y.mutators.includes("noTowers")||(i.kind==="mill"||i.kind==="field")&&!nt.opts.millOpen||i.hero&&!Js("golem",Y))}function $_(i,t,e){const n=t?(e?"1|":"0|")+t:"",s=i.getObjectByName("price");if(s?.userData.key===n||(s&&jn(s),!t))return;const r=Qg(t,e);r.name="price",r.userData.key=n,r.position.set(0,1.38,0),i.add(r)}function q_(){const i=new Set;for(const t of nt.state.shots){if(t.gone)continue;i.add(t.id);let e=xs.get(t.id);(!e||e.userData.kind!==t.kind)&&(e&&e.removeFromParent(),e=Jg(t.kind),e.userData.kind=t.kind,xs.set(t.id,e),bi.add(e));const n=t.y+Pe.height(t.x,t.z),s=t.ty+Pe.height(t.tx,t.tz);e.position.set(t.x,n,t.z),Math.hypot(t.tx-t.x,s-n,t.tz-t.z)>.05&&e.lookAt(t.tx,s,t.tz)}for(const[t,e]of xs)i.has(t)||(e.removeFromParent(),xs.delete(t))}function Y_(){const i=new Set;for(const t of nt.state.coins){i.add(t.id);let e=vs.get(t.id);e||(e=jg(),vs.set(t.id,e),bi.add(e)),e.position.set(t.x,Pe.height(t.x,t.z)+t.y,t.z),e.rotation.y=Ue*.002+t.id}for(const[t,e]of vs)i.has(t)||(e.removeFromParent(),vs.delete(t))}function K_(){const i=new Set;for(const t of nt.state.floats){i.add(t.id);let e=Ms.get(t.id);e||(e=lu(t.text,t.color||"#f4efe4"),Ms.set(t.id,e),bi.add(e)),e.position.set(t.x,Pe.height(t.x,t.z)+t.y+.4,t.z),e.scale.set(1.15,.42,1)}for(const[t,e]of Ms)i.has(t)||(jn(e),Ms.delete(t))}function Z_(){const i=nt.state.phase==="dawn",t=i?JSON.stringify(nt.state.previews):"";if(t!==ha&&(Mu(),ha=t,!!i))for(const e of nt.state.previews)e.stacks.forEach((n,s)=>{const r=Math.min(n.count,5);for(let a=0;a<r;a++){const o=new El(j_(n.type));o.scale.set(.58,.58,1);const l=Pe.height(e.x,e.z);o.position.set(e.x+(a-(r-1)/2)*.46,l+2.05,e.z+s*.62),ua.add(o)}if(n.count>1){const a=lu(String(n.count),"#1c140f");a.position.set(e.x,Pe.height(e.x,e.z)+2.55,e.z+s*.62),a.scale.set(.8,.3,1),ua.add(a)}})}function j_(i){const t=bh.get(i);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n&&(n.clearRect(0,0,128,128),n.fillStyle="#16120e",n.beginPath(),n.arc(64,64,56,0,Math.PI*2),n.fill(),n.strokeStyle="#f4efe4",n.lineWidth=6,n.stroke(),J_(n,i));const s=new Tl(e);s.colorSpace=Ce;const r=new _a({map:s,transparent:!0,depthWrite:!1});return vu.add(r),bh.set(i,r),r}function J_(i,t){i.save(),i.translate(64,64),i.fillStyle="#f4efe4",i.strokeStyle="#f4efe4",i.lineWidth=8,i.lineCap="round",t==="barrel"?i.fillRect(-22,-28,44,56):t==="thrower"?(i.beginPath(),i.moveTo(-18,26),i.lineTo(24,-30),i.stroke()):t==="bat"?(i.beginPath(),i.moveTo(-42,2),i.lineTo(-8,-10),i.lineTo(0,12),i.lineTo(8,-10),i.lineTo(42,2),i.lineTo(0,18),i.fill()):t==="ram"?(i.fillRect(-36,-16,62,28),i.beginPath(),i.moveTo(26,-18),i.lineTo(44,-2),i.lineTo(26,14),i.fill(),i.beginPath(),i.arc(-18,22,10,0,Math.PI*2),i.arc(16,22,10,0,Math.PI*2),i.fill()):t==="caster"?(i.beginPath(),i.moveTo(0,-34),i.lineTo(22,24),i.lineTo(-22,24),i.closePath(),i.fill(),i.beginPath(),i.arc(22,-16,10,0,Math.PI*2),i.fill()):t==="siege"?(i.fillRect(-34,-14,68,26),i.beginPath(),i.arc(-16,20,10,0,Math.PI*2),i.arc(18,20,10,0,Math.PI*2),i.fill()):t==="troll"?(i.beginPath(),i.arc(0,0,26,0,Math.PI*2),i.fill()):t==="slime"||t==="slimelet"?(i.beginPath(),i.ellipse(0,4,t==="slime"?28:18,22,0,0,Math.PI*2),i.fill()):t==="necro"?(i.beginPath(),i.moveTo(0,-34),i.lineTo(20,22),i.lineTo(-20,22),i.fill()):(i.rotate(Math.PI/4),i.fillRect(-20,-20,40,40)),i.restore()}function Q_(){const i=nt.state.king;rr.visible=i.alive,rr.position.set(i.x,Pe.height(i.x,i.z)+.08,i.z);const t=Wi?1:1+Math.sin(Ue*.003)*.05;rr.scale.setScalar(t);const e=nt.state.hold;ir.visible=!!e,e&&(ir.position.set(e.x,Pe.height(e.x,e.z)+.09,e.z),ir.scale.setScalar(.45+e.p*1.7));const n=nt.state.focusPad,s=nt.level.pads.find(r=>r.id===n);sr.visible=!!s&&nt.state.actions.length>0,s&&(sr.position.set(s.x,Pe.height(s.x,s.z)+.08,s.z),sr.scale.setScalar(s.kind==="wall"?1.8:1.25))}function tx(i,t){if(Math.abs(i)<1e-4&&Math.abs(t)<1e-4)return{moveX:0,moveZ:0};let e=li-Oe.position.x,n=ci-Oe.position.z;const s=Math.hypot(e,n)||1;e/=s,n/=s;const r=-n,a=e;return{moveX:r*i+e*t,moveZ:a*i+n*t}}function Yl(i){const t=Vi.clientWidth||1,e=Vi.clientHeight||1,n=t<e,s=!Me,r=!s&&Wn,a=nt.state.king,o=s?nt.level.castle.x+1.2:r?0:a.x,l=s?nt.level.castle.z:r?0:a.z,c=Math.max(-.4,Pe.height(o,l))+.35;if(ca)li=o,ki=c,ci=l,ca=!1;else{const v=1-Math.exp(-Math.max(i,.001)*(s?2.2:r?5.5:4.2));li+=(o-li)*v,ki+=(c-ki)*v,ci+=(l-ci)*v}const h=(r?62:n?58:50)*Math.PI/180,d=.74,f=r?54:46,p=s&&!Wi?Math.sin(Ue*3e-4)*.7:0,_=r?nt.state.shake*.35:nt.state.shake,x=Math.sin(Ue*.05)*_*.6,m=Math.cos(Ue*.043)*_*.6;Oe.position.set(li+Math.cos(d)*Math.cos(h)*f+p+x,ki+Math.sin(h)*f,ci+Math.sin(d)*Math.cos(h)*f+m),Oe.lookAt(li,ki,ci);const u=t/Math.max(1,e);let M=s?n?14.2:19.5:r?n?21.8:24.5:n?14.6:Kn()?16.8:17.8;r&&M/u<16.5&&(M=16.5*u),Oe.left=-M,Oe.right=M,Oe.top=M/u,Oe.bottom=-Oe.top,s&&n?Oe.setViewOffset(t,e,0,e*.22,t,e):s&&t<980?Oe.setViewOffset(t,e,-t*.14,0,t,e):Oe.clearViewOffset()}function ex(){const i=yi[nt.level.biome],t=nt.state.light;if(ms(vh,i.sky,i.nightSky,t),xi.background=vh,ms(Mh,i.fog,i.nightFog,t),xi.fog.color.copy(Mh),ms(Jr.color,i.hemiSky,i.nightHemiSky,t),ms(Jr.groundColor,i.hemiGround,i.nightHemiGround,t),Jr.intensity=.9+(.95-.9)*t,ms(Ze.color,i.sun,i.moon,t),Ze.intensity=2.45+(1.08-2.45)*t,pi.toneMappingExposure=1.06+(.96-1.06)*t,Ze.position.set(li-20,ki+26,ci+12),Ze.target.position.set(li,ki,ci),Yg(t),zi){const s=zi.getObjectByName("water");s&&s.material instanceof xn&&(ms(s.material.color,s.userData.waterDay||i.waterDay,s.userData.waterNight||i.waterNight,t),s.material.emissiveIntensity=.04+.28*t,Wi||(s.position.y=Math.sin(Ue*.0018)*.014))}const n=[];for(const s of nt.state.buildings)s.alive&&s.kind==="castle"&&n.push({x:s.x,z:s.z,power:9.5,lift:2.8});nt.state.king.alive&&n.push({x:nt.state.king.x,z:nt.state.king.z,power:4.5,lift:1.9});for(const s of nt.state.buildings)!s.alive||n.length>=ol.length||(s.kind==="tower"||s.kind==="house")&&n.push({x:s.x,z:s.z,power:s.kind==="tower"?7.5:5.5,lift:s.kind==="tower"?3:1.8});ol.forEach((s,r)=>{const a=n[r];s.intensity=a?a.power*t:0,s.visible=s.intensity>.02,a&&s.position.set(a.x,Pe.height(a.x,a.z)+a.lift,a.z)})}function ms(i,t,e,n){i.set(t),yh.set(e),i.lerp(yh,n)}function nx(){const i=nt.state;ce.gold.textContent=`🪙 ${i.gold}`;const t=ve?ve.kind==="daily"?Ge("日挑·","Daily·"):Ge("周挑·","Weekly·"):i.endless?Ge("长夜·","Endless·"):"",e=i.endless?`${t}${Ge("波次","Wave")} ${i.night}`:`${t}${Ge("波次","Wave")} ${i.night}/${i.nightTotal}`;ce.night.textContent=i.phase==="dawn"&&i.nextWaveIn>.2?`${e} · ${Math.ceil(i.nextWaveIn)}s`:e;const n=i.buildings.find(a=>a.kind==="castle"),s=n&&n.max>0?Math.max(0,Math.round(n.hp/n.max*100)):0;ce.hp.textContent=`🏰 ${s}%`,ce.down.hidden=i.king.alive||i.kingDown<=0,ce.down.textContent=st.down(i.kingDown),i.boss?(ce.boss.hidden=!1,ce.bossName.textContent=st.bossPhase(i.boss.name,i.boss.phase),ce.bossFill.style.width=`${Math.round(i.boss.hp/i.boss.max*100)}%`):ce.boss.hidden=!0;const r=Me&&!Y.onboarded&&nt.level.id===1&&i.night===1&&i.phase==="night"&&i.buildings.length<=1;ce.onboard.hidden=!r,Me&&!Y.onboarded&&i.buildings.length>1&&i.night>=2&&(Y.onboarded=!0,Qe(Y)),ce.nightNow.hidden=!(Me&&i.phase==="dawn"&&i.nextWaveIn>.3),ix(),sx()}function ix(){const i=nt.state.actions.length>1?nt.state.actions:[],t=nt.state.actions.length===1?nt.state.actions[0]:null,e=nt.state.undoOffer,n=i.map(o=>o.key+":"+o.cost).join("|")+"#"+(t?t.mode+":"+t.key+":"+t.cost:"")+"#"+(e?e.cost:""),s=document.getElementById("confirmBtn"),r=document.getElementById("undoBtn");if(n!==ul){if(ul=n,ce.choices.replaceChildren(),i.length){const o=document.createElement("div");o.className="choice-head",o.textContent=Ge("选择要建造的内容","Choose what to build"),ce.choices.appendChild(o)}if(i.forEach((o,l)=>{const c=document.createElement("button");c.type="button",c.className="choice",c.dataset.choice=String(l);const h=st.action(o),d=document.createElement("span");d.className="choice-top";const f=document.createElement("i");f.textContent=String(l+1);const p=document.createElement("b");p.textContent=h.label;const _=document.createElement("em");_.textContent=o.cost+" "+st.gold,d.append(f,p,_);const x=document.createElement("small");x.textContent=h.detail,c.title=h.detail,c.append(d,x),ce.choices.appendChild(c)}),s)if(!t)s.hidden=!0;else{const o=t.mode==="upgrade"?Ge("升级","Upgrade"):Ge("建造","Build"),l=st.action(t);s.hidden=!1,s.textContent=`${o} ${l.label} (${t.cost}🪙)`}r&&(e?(r.hidden=!1,r.textContent=`${Ge("撤销","Undo")} (+${e.cost}🪙)`):r.hidden=!0)}ce.choices.querySelectorAll(".choice").forEach((o,l)=>{const c=i[l],h=!!c&&nt.state.gold>=c.cost;o.classList.toggle("poor",!h),o.setAttribute("aria-disabled",h?"false":"true")}),s&&t&&s.classList.toggle("poor",nt.state.gold<t.cost)}function sx(){const i=nt.state.result;if(!i){ta="";return}const t=`${i.win}:${i.score}:${i.stars}`;if(t===ta)return;ta=t,ce.resultTitle.textContent=i.win?st.resultWin:st.resultLose;const e=[st.stars(i.stars),st.resultNights(i.nights),st.resultCastle(Math.round(i.castleRatio*100)),i.econLost?st.resultEconBad:st.resultEconOk,st.resultScore(i.score),st.crownsReward(Qr)];if(ve){const n=ve.kind==="daily"?st.dailyTitle:st.weeklyTitle,s=(ve.kind==="daily"?Y.dailyBest:Y.weeklyBest)[ve.key];e.unshift(`${n} (${ve.key})${s?` · ${st.challengeBest(s.wave,s.stars)}`:""}`)}ce.resultBody.textContent=e.join(`
`),ce.next.hidden=!!ve||!(i.win&&nt.level.id<10)}function Ge(i,t){return st.lang==="zh"?i:t}function wh(i){const t=Vn(i.levelId),e=i.kind==="daily"?st.dailyTitle:st.weeklyTitle,n=(i.kind==="daily"?Y.dailyBest:Y.weeklyBest)[i.key],s=n?st.challengeBest(n.wave,n.stars):st.challengeNone,r=[st.weaponName(i.weapon),...i.mutators.map(a=>st.mutatorName(a))].join(" · ");return`<div class="challenge-card ${i.kind}">
    <div class="challenge-head">
      <b>${Lt(e)}</b>
      <small>${Lt(i.key)}</small>
    </div>
    <div class="challenge-map">${i.levelId}. ${Lt(st.levelName(t.id,t.name))}</div>
    <div class="challenge-tags">${Lt(r)}</div>
    <div class="challenge-best">${Lt(s)}</div>
    <button type="button" class="primary" data-challenge="${i.kind}">${Lt(st.challengePlay)}</button>
  </div>`}function je(){const t=ce.menu.querySelector(".sheet")?.scrollTop??0,e=Bi("daily"),n=Bi("weekly"),s=$n.map(p=>{const _=pr(p.id,Y),x=Y.stars[String(p.id)]||0,m=st.levelSubtitle(p.id);return`<button type="button" class="level${_?"":" locked"}${p.id===fe?" on":""}" data-level="${p.id}" ${_?"":"disabled"}>
      <span class="idx">${p.id}</span>
      <span class="name">${Lt(st.levelName(p.id,p.name))}</span>
      <span class="sub">${Lt(m)}</span>
      <span class="meta">${_?`${st.nights(p.nights)} ${st.stars(x)}`:st.locked}</span>
      <span class="blurb">${_?Lt(st.levelBlurb(p.id,p.blurb)):""}</span>
    </button>`}).join(""),r=oa.map(p=>{const _=Ol(p.id,Y),x=Y.weapon===p.id;return`<button type="button" data-weapon="${p.id}" class="${x?"on":""}" ${_?"":"disabled"} title="${Lt(_?st.weaponDetail(p.id):st.weaponLock(p.id))}">${Lt(st.weaponName(p.id))}</button>`}).join(""),a=Gl(Y),o=Ma.map(p=>{const _=Bl(p,Y);return`<button type="button" class="perk${Y.perks.includes(p)?" on":""}" data-perk="${p}" ${_?"":"disabled"} title="${Lt(_?st.perkDetail(p):st.locked)}">${Lt(st.perkName(p))}</button>`}).join(""),l=Hl(Y),c=l?kl.map(p=>{const _=Y.mutators.includes(p);return`<button type="button" data-mut="${p}" class="${_?"on":""}" title="${Lt(st.mutatorDetail(p))}">${Lt(st.mutatorName(p))}</button>`}).join(""):`<p class="locknote">${Lt(st.mutatorLock)}</p>`,h=`<div class="endless-card">
    <div class="endless-info">
      <b>🌙 ${Lt(st.endlessTitle)}</b>
      <small>${Lt(l?st.endlessHelp:st.endlessLock)}</small>
    </div>
    <button type="button" class="${l?"gold":""}" data-act="endless" ${l?"":"disabled"}>${Lt(st.endlessPlay)}</button>
  </div>`,d=Ge(`配装：${st.weaponName(Y.weapon)} · 祝福 ${Y.perks.length}/${a} · 变体 ${Y.mutators.length}`,`Loadout: ${st.weaponName(Y.weapon)} · Blessings ${Y.perks.length}/${a} · Mutators ${Y.mutators.length}`);ce.menu.innerHTML=`
    <div class="head">
      <p class="kicker">${Lt(st.kicker)}</p>
      <h1>${Lt(st.title)}</h1>
      <p class="tag">${Lt(st.tagline)}</p>
      <div class="unlock-box">
        <label class="unlock"><input id="unlockAll" type="checkbox" ${Y.unlockAll?"checked":""}/> ${Lt(st.unlock)}</label>
        <p class="hint">${Lt(st.unlockHelp)}</p>
      </div>
      <p class="progress">${Lt(st.progress(Y.cleared.length))} · ★ ${pu(Y)} · 👑 ${Y.crowns}</p>
    </div>
    <div class="sheet">
      <div class="talent-banner">
        <div class="talent-banner-info">
          <b>👑 ${Lt(st.talentsTitle)}</b>
          <small>${Lt(Ge("可用王冠徽记："+Y.crowns+"（永久强化全关卡）","Royal Crowns: "+Y.crowns+" (permanent upgrades)"))}</small>
        </div>
        <button type="button" class="gold" data-act="talents">${Lt(st.talentsBtn)}</button>
      </div>
      <div class="challenge-grid">
        ${wh(e)}
        ${wh(n)}
      </div>
      ${h}
      <div class="loadout-bar">
        <span>${Lt(d)}</span>
        <button type="button" data-act="jumpLoadout">${Lt(st.loadoutJump)}</button>
      </div>
      <div class="section">${Lt(st.choose)}</div>
      <div class="levels">${s}</div>
      <div class="section" id="loadoutSection">${Lt(st.weapon)}</div>
      <div class="chips">${r}</div>
      <div class="section">${Lt(st.perks)} · ${Lt(st.perkSlots(a))}</div>
      <div class="chips">${o}</div>
      <div class="section">${Lt(st.mutators)}</div>
      <div class="chips">${c}</div>
    </div>
    <div class="launch">
      <div class="row">
        <button type="button" data-act="talents">👑 ${Lt(st.talentsBtn)}</button>
        <button type="button" data-act="help">${Lt(st.help)}</button>
        <button type="button" class="primary" data-act="start">${Lt(st.start)}</button>
      </div>
    </div>`;const f=ce.menu.querySelector(".sheet");f&&(f.scrollTop=t)}function Lt(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function rx(){const i=document.getElementById("splash");i&&i.parentNode&&i.parentNode.removeChild(i);const t=document.createElement("div");t.id="hud",t.innerHTML=`
    <div class="top">
      <div class="status-pills">
        <span class="pill" id="gold"></span>
        <span class="pill" id="night"></span>
        <span class="pill" id="hp"></span>
      </div>
      <div class="top-actions">
        <button type="button" class="cam-btn" id="muteBtn" aria-pressed="false" aria-label="${Ge("静音","Mute")}">🔊</button>
        <button type="button" class="cam-btn" id="camBtn" aria-pressed="false" data-cam-mode="follow">🗺 ${Lt(st.camFull)}</button>
        <button type="button" class="menu-btn" id="pauseBtn" aria-label="${Ge("菜单","Menu")}">☰</button>
      </div>
    </div>
    <div class="boss" id="boss" hidden>
      <div id="bossName"></div>
      <div class="track"><div class="fill" id="bossFill"></div></div>
    </div>
    <div class="onboard-hint" id="onboardHint" hidden>${Lt(st.onboardHint)}</div>
    <div class="down" id="down" hidden></div>
    <div class="stick" id="stick"><div class="knob"></div></div>
    <div class="build-dock" id="buildDock">
      <button type="button" id="nightNowBtn" class="night-now-btn" hidden>⚔ ${Lt(st.startNightBtn)}</button>
      <button type="button" id="undoBtn" class="undo-btn" hidden></button>
      <div class="choice-bar" id="choices"></div>
      <button type="button" id="confirmBtn" class="confirm-btn primary" hidden></button>
    </div>`;const e=document.createElement("div");e.id="menu",e.className="panel";const n=document.createElement("div");n.id="result",n.className="card",n.hidden=!0,n.innerHTML=`
    <h2 id="resultTitle"></h2>
    <p id="resultBody" style="white-space:pre-line"></p>
    <div class="row">
      <button type="button" id="nextBtn" class="primary">${st.next}</button>
      <button type="button" id="resultTalentsBtn" class="gold">👑 ${st.talentsBtn}</button>
      <button type="button" id="retryBtn">${st.retry}</button>
      <button type="button" id="mapBtn">${st.map}</button>
    </div>`;const s=document.createElement("div");s.id="pause",s.className="card",s.hidden=!0,s.innerHTML=`
    <h2>${Ge("暂停","Paused")}</h2>
    <div class="row">
      <button type="button" id="resumeBtn" class="primary">${st.resume}</button>
      <button type="button" id="pauseRetryBtn">${st.retry}</button>
      <button type="button" id="pauseMapBtn">${st.map}</button>
    </div>`;const r=document.createElement("div");r.id="help",r.className="card",r.hidden=!0,r.innerHTML=`<h2>${st.help}</h2><pre id="helpBody"></pre><button type="button" id="helpClose">${st.close}</button>`;const a=document.createElement("div");a.id="talents",a.className="card talents-modal",a.hidden=!0,Vi.append(t,e,n,s,r,a);const o=u=>{const M=document.getElementById(u);if(!M)throw new Error("missing "+u);return M},l=o("stick"),c=o("choices");qn.bindStick(l);const h=o("muteBtn");h.addEventListener("click",()=>{const u=Ke.toggleMute();h.textContent=u?"🔇":"🔊",h.setAttribute("aria-pressed",String(u))}),o("camBtn").addEventListener("click",()=>da(!Wn));const d=o("nightNowBtn");d.addEventListener("click",()=>{Ke.unlock(),Y.onboarded||(Y.onboarded=!0,Qe(Y)),nt.forceNight()}),o("resultTalentsBtn").addEventListener("click",()=>Ea(!0)),a.addEventListener("click",ax),window.addEventListener("keydown",u=>{!u.repeat&&u.code==="KeyV"&&document.body.dataset.mode==="play"&&!wa&&!lr&&da(!Wn)}),o("pauseBtn").addEventListener("click",()=>ar(!lr)),o("resumeBtn").addEventListener("click",()=>ar(!1)),o("pauseRetryBtn").addEventListener("click",()=>mi(!0)),o("pauseMapBtn").addEventListener("click",()=>{ar(!1),ve=null,Me=!1,We(fe),je(),document.body.dataset.mode="menu"}),c.addEventListener("pointerdown",u=>{const M=u.target.closest("[data-choice]");M&&(u.preventDefault(),u.stopPropagation(),M.getAttribute("aria-disabled")!=="true"&&qn.pickChoice(Number(M.dataset.choice)))}),c.addEventListener("touchstart",u=>u.stopPropagation(),{passive:!0});const f=o("confirmBtn"),p=o("undoBtn"),_=u=>{u.preventDefault(),u.stopPropagation(),qn.pressConfirm()},x=u=>{u.preventDefault(),u.stopPropagation(),qn.pressUndo()};f.addEventListener("pointerdown",_),p.addEventListener("pointerdown",x),f.addEventListener("touchstart",u=>u.stopPropagation(),{passive:!0}),p.addEventListener("touchstart",u=>u.stopPropagation(),{passive:!0}),e.addEventListener("click",ox),e.addEventListener("change",lx),o("retryBtn").addEventListener("click",()=>mi(!0)),o("mapBtn").addEventListener("click",()=>{ve=null,Me=!1,We(fe),je(),document.body.dataset.mode="menu"}),o("nextBtn").addEventListener("click",()=>{fe=Math.min(10,nt.level.id+1),mi(!0)}),o("helpClose").addEventListener("click",()=>Ta(!1));const m=o("helpBody");return m.textContent=st.helpBody,{menu:e,result:n,pause:s,talents:a,gold:o("gold"),night:o("night"),hp:o("hp"),down:o("down"),boss:o("boss"),bossName:o("bossName"),bossFill:o("bossFill"),choices:c,onboard:o("onboardHint"),nightNow:d,resultTitle:o("resultTitle"),resultBody:o("resultBody"),next:o("nextBtn")}}function Ea(i){Xl=i,ce.talents.hidden=!i,i&&cr()}function cr(){const i=la(Y.talents),t=Nl.map(e=>{const n=ya[e],s=Y.talents[e]||0,r=hu(e,s),a=r!==null&&Y.crowns>=r,o=r===null?st.talentsMax:st.talentsUpgrade(r);return'<div class="talent-row"><div class="talent-meta"><div class="talent-title"><span>'+n.icon+" "+Lt(st.talentName(e))+"</span><em>Lv."+s+"/"+n.max+'</em></div><div class="talent-desc">'+Lt(st.talentDetail(e,s))+'</div></div><button type="button" class="'+(a?"primary":"")+'" data-talent-buy="'+e+'" '+(a?"":"disabled")+">"+Lt(o)+"</button></div>"}).join("");ce.talents.innerHTML='<div class="talents-head"><h2>👑 '+Lt(st.talentsTitle)+'</h2><span class="pill">👑 '+Y.crowns+'</span></div><div class="talents-list">'+t+'</div><div class="row talents-foot"><button type="button" data-talent-act="reset" '+(i>0?"":"disabled")+">"+Lt(st.talentsReset)+" (+"+i+'👑)</button><button type="button" class="primary" data-talent-act="close">'+Lt(st.close)+"</button></div>"}function ax(i){const t=i.target,e=t.closest("[data-talent-buy]");if(e&&!e.hasAttribute("disabled")){const s=e.dataset.talentBuy;uu(Y,s)&&(Ke.unlock(),Ke.play("talent"),Qe(Y),Me||We(fe),je(),cr());return}const n=t.closest("[data-talent-act]");n&&(n.dataset.talentAct==="reset"?du(Y)>0&&(Ke.unlock(),Ke.play("ui"),Qe(Y),Me||We(fe),je(),cr()):n.dataset.talentAct==="close"&&Ea(!1))}function Ta(i){wa=i;const t=document.getElementById("help");t&&(t.hidden=!i)}function ar(i){lr=i;const t=document.getElementById("pause");t&&(t.hidden=!i)}function ox(i){const t=i.target,e=t.closest("[data-level]");if(e&&!e.hasAttribute("disabled")){const o=Number(e.dataset.level);if(!pr(o,Y))return;fe=o,Me||We(o),je();return}const n=t.closest("[data-weapon]");if(n&&!n.hasAttribute("disabled")){const o=n.dataset.weapon;if(!Ol(o,Y))return;Y.weapon=o,Yi(Y),Qe(Y),Me||We(fe),je();return}const s=t.closest("[data-perk]");if(s&&!s.hasAttribute("disabled")){const o=s.dataset.perk;if(!Bl(o,Y))return;const l=Y.perks.indexOf(o);l>=0?Y.perks.splice(l,1):Y.perks.length<Gl(Y)&&Y.perks.push(o),Qe(Y),Me||We(fe),je();return}const r=t.closest("[data-mut]");if(r){const o=r.dataset.mut;if(!Hl(Y))return;const l=Y.mutators.indexOf(o);l>=0?Y.mutators.splice(l,1):Y.mutators.push(o),Qe(Y),Me||We(fe),je();return}const a=t.closest("[data-challenge]");if(a){const o=a.dataset.challenge==="weekly"?"weekly":"daily";yu(o);return}if(t.closest("[data-act=endless]")){U_();return}if(t.closest("[data-act=jumpLoadout]")){ce.menu.querySelector("#loadoutSection")?.scrollIntoView({behavior:"smooth",block:"start"});return}t.closest("[data-act=start]")&&(ve=null,fe!==10&&Y.endless&&(Y.endless=!1),mi(!1)),t.closest("[data-act=talents]")&&Ea(!0),t.closest("[data-act=help]")&&Ta(!0)}function lx(i){const t=i.target;t.id==="unlockAll"&&(Y.unlockAll=t.checked,Yi(Y),Qe(Y),pr(fe,Y)||(fe=ql()),Me||We(fe),je()),t.id==="endless"&&(Y.endless=t.checked,Qe(Y),Me||We(fe))}function cx(){const i=[];$n.length!==10&&i.push("expected 10 levels, saw "+$n.length);const t=["castle","house","field","mill","wall","tower","barracks"];try{for(const a of["hunt","heavy","rune"])ru(a);for(const a of["spear","crossbow","knight","fire","golem"])au(a);for(const a of["barrel","thrower","bat","siege","ram","caster","troll","slime","slimelet","necro","boss"])ou(a);for(const a of t)Zr(a,1,null,a==="barracks"?"spear":null,!1,4,a==="wall");Zr("tower",1,"c",null,!1,4,!1),Zr("tower",2,"c",null,!1,4,!1)}catch(a){i.push("mesh "+String(a))}for(const a of $n)a.pads.some(o=>o.kind==="castle")||i.push("level "+a.id+" has no castle"),a.paths.length||i.push("level "+a.id+" has no path"),a.waves.length<a.nights&&i.push("level "+a.id+" waves "+a.waves.length+" < nights "+a.nights);try{const a=new rn(an(Vn(1))),o=ch();let l=!1;for(let u=0;u<60;u++)a.step(.1,o),a.state.actors.some(M=>M.side==="enemy")&&(l=!0);l||i.push("level 1 did not auto-spawn enemies");const c=Vn(3),h=an(c);h.unlockAll=!0,h.hasCross=!0,h.hasKnight=!0,h.hasFire=!0,h.hasGolem=!0,h.millOpen=!0,h.houseBranch=!0,h.towerBranch=!0,h.wallBranch=!0,h.castleBranch=!0,h.tutorial=!1;const d=new rn(h);d.buildAll();const f=new Set(d.state.buildings.map(u=>u.kind));for(const u of t)f.has(u)||i.push("level 3 did not build "+u);const p=new Set(d.state.actors.map(u=>u.unit).filter(u=>!!u));!p.has("spear")&&!p.has("knight")&&!p.has("crossbow")&&!p.has("fire")&&i.push("no troops");let _=!1;for(let u=0;u<160;u++)d.step(.1,o),d.state.actors.some(M=>M.side==="enemy")&&(_=!0);_||i.push("level 3 spawned no enemies"),d.state.king.hp<=0&&d.state.phase!=="lose"&&i.push("king state");for(const u of $n){const M=new rn({...an(u),unlockAll:!0,hasCross:!0,hasKnight:!0,hasFire:!0,hasGolem:!0,millOpen:!0,houseBranch:!0,towerBranch:!0,wallBranch:!0,castleBranch:!0}),v=M.spawnClearance();if(v<.45){const T=M.state.king;i.push("spawn L"+u.id+" gap "+v.toFixed(2)+" at "+T.x.toFixed(1)+","+T.z.toFixed(1))}const g=M.state.gold,R=M.state.buildings.length;for(let T=0;T<50;T++)M.step(.1,o);M.state.gold<g&&i.push("L"+u.id+" spent gold while idle"),M.state.buildings.length!==R&&i.push("L"+u.id+" auto built"),M.state.actions.length>0&&i.push("L"+u.id+" offered a build at spawn")}const x=Vn(1),m=x.pads.find(u=>u.kind==="wall");if(!m)i.push("level 1 has no wall");else{const u=new rn({...an(x),mutators:[],unlockAll:!1,wallBranch:!1,castleBranch:!1,millOpen:!1});u.grant(10),u.teleport(m.x-1.2,m.z),u.step(1/60,o);const M=u.state.actions;(M.length!==1||M[0].key!=="wall"||M[0].cost!==4)&&i.push("wall confirm missing "+M.map(y=>y.key).join(","));const v=u.state.gold;u.step(1/60,{...o,confirmBuild:!0});const g=u.state.buildings.find(y=>y.kind==="wall");if(u.state.gold!==v-4||!g)i.push("confirm did not buy the wall");else{g.hp-=8;const y=u.state.gold;u.step(1/60,{...o,undoBuild:!0}),(!u.state.buildings.some(b=>b.kind==="wall")||u.state.gold!==y)&&i.push("damaged wall was undone")}const R=new rn({...an(x),mutators:[],unlockAll:!1,wallBranch:!1,castleBranch:!1,millOpen:!1});R.grant(10),R.teleport(m.x-1.2,m.z),R.step(1/60,o);const T=R.state.gold;R.step(1/60,{...o,confirmBuild:!0}),R.step(1/60,{...o,undoBuild:!0});const E=!R.state.buildings.some(y=>y.kind==="wall");(R.state.gold!==T||!E)&&i.push("undo refund failed gold "+R.state.gold+" pocket "+T);const A=new rn({...an(x),mutators:[],unlockAll:!1,wallBranch:!1,castleBranch:!1,millOpen:!1});A.grant(10),A.teleport(m.x-1.2,m.z),A.step(1/60,o),A.step(1/60,{...o,confirmBuild:!0});for(let y=0;y<200;y++)A.step(1/60,o);A.state.undoOffer&&i.push("undo lasted past 3s"),A.state.buildings.some(y=>y.kind==="wall")||i.push("wall vanished when undo expired")}}catch(a){i.push("sim "+String(a))}const e=Bi("daily",new Date("2026-12-24T00:00:00Z")),n=Bi("daily",new Date("2026-12-24T12:00:00Z")),s=Bi("weekly",new Date("2026-12-24T00:00:00Z")),r=Bi("weekly",new Date("2026-12-26T00:00:00Z"));(e.key!==n.key||e.levelId!==n.levelId||e.weapon!==n.weapon)&&i.push("daily challenge not deterministic"),(s.key!==r.key||s.levelId!==r.levelId||s.weapon!==r.weapon)&&i.push("weekly challenge not deterministic");try{const a=ch(),o=Vn(1),l=new rn({...an(o),mutators:[],talents:Gi()}),c={...Gi(),treasury:2,fortress:2,king:2,towers:2,economy:2,frost:2},h=new rn({...an(o),mutators:[],talents:c});h.state.gold!==l.state.gold+6&&i.push("treasury talent gold mismatch");const d=l.state.buildings.find(A=>A.kind==="castle"),f=h.state.buildings.find(A=>A.kind==="castle");(!d||!f||f.max<=d.max)&&i.push("fortress talent castle hp mismatch"),(h.state.king.dmg<=l.state.king.dmg||h.state.skillMax>=l.state.skillMax)&&i.push("king talent dmg/cd mismatch");const p=o.pads.find(A=>A.kind==="tower");if(!p)i.push("L1 missing tower pad");else{const A=new rn({...an(o),mutators:[],talents:c});A.grant(20),A.teleport(p.x-1.1,p.z),A.step(1/60,a);const y=A.state.actions.findIndex(b=>b.key==="tower-frost");if(y<0)i.push("tower-frost build option missing");else if(A.step(1/60,{...a,choicePick:y}),!A.state.buildings.find(P=>P.padId===p.id&&P.branch==="c"))i.push("frost tower did not build");else{let P=!1;for(let F=0;F<240;F++)if(A.step(.1,a),A.state.actors.some(B=>B.side==="enemy"&&B.slow>0&&B.slowAmt>0)){P=!0;break}P||i.push("frost tower did not apply slow debuff")}}const _=Vn(3),x=new rn({...an(_),mutators:[],unlockAll:!0,hasCross:!0,hasKnight:!0,hasFire:!0,hasGolem:!0,towerBranch:!0,wallBranch:!0,castleBranch:!0,millOpen:!0,houseBranch:!0,talents:c});x.buildAll(),x.jumpToNight(_.nights);let m=!1,u=!1,M=!1;for(let A=0;A<120;A++){x.step(.1,a);for(const y of x.state.actors)y.kind==="boss"&&(m=!0),y.kind==="ram"&&(u=!0),y.kind==="caster"&&(M=!0);if(m&&u&&M)break}m||i.push("L3 milestone boss did not spawn"),u||i.push("L3 battering ram did not spawn"),M||i.push("L3 shadow caster did not spawn");const v=x.state.actors.find(A=>A.alive&&A.kind==="boss");if(v){x.state.king.dmg=999,x.teleport(v.x-1.5,v.z);for(let A=0;A<40&&v.alive;A++)x.step(.1,a);(v.alive||x.state.bossKills<1)&&i.push("boss defeat did not record bossKills")}const g=jr();g.crowns=fu({win:!0,nights:5,stars:3,bossKills:1,challenge:!1,endless:!1}),g.crowns<10&&i.push("crown reward too low: "+g.crowns);const R=g.crowns;(!uu(g,"towers")||g.talents.towers!==1)&&i.push("talent upgrade failed");const T=Fl(JSON.stringify(g));(T.talents.towers!==1||T.crowns!==g.crowns)&&i.push("save round-trip lost talent state"),(du(T)<=0||T.crowns!==R||T.talents.towers!==0)&&i.push("talent refund failed")}catch(a){i.push("v2 test "+String(a))}return i}
