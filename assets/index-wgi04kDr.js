(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="170",Kh=0,Dl=1,jh=2,Zc=1,Kc=2,Pn=3,si=0,He=1,fn=2,jn=0,ls=1,Ll=2,Il=3,Ul=4,Jh=5,Si=100,Qh=101,tu=102,eu=103,nu=104,iu=200,su=201,ru=202,au=203,Za=204,Ka=205,ou=206,lu=207,cu=208,hu=209,uu=210,fu=211,du=212,pu=213,mu=214,ja=0,Ja=1,Qa=2,ds=3,to=4,eo=5,no=6,io=7,jc=0,gu=1,_u=2,Jn=0,xu=1,vu=2,Mu=3,Jc=4,yu=5,Su=6,bu=7,Qc=300,ps=301,ms=302,so=303,ro=304,Kr=306,ao=1e3,Ti=1001,oo=1002,qe=1003,wu=1004,ar=1005,mn=1006,aa=1007,Ai=1008,kn=1009,th=1010,eh=1011,Ks=1012,Zo=1013,Pi=1014,gn=1015,Qs=1016,Ko=1017,jo=1018,gs=1020,nh=35902,ih=1021,sh=1022,an=1023,rh=1024,ah=1025,cs=1026,_s=1027,Jo=1028,Qo=1029,oh=1030,tl=1031,el=1033,Lr=33776,Ir=33777,Ur=33778,zr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,_o=37809,xo=37810,vo=37811,Mo=37812,yo=37813,So=37814,bo=37815,wo=37816,Eo=37817,To=37818,Ao=37819,Ro=37820,Co=37821,Nr=36492,Po=36494,Do=36495,lh=36283,Lo=36284,Io=36285,Uo=36286,Eu=3200,Tu=3201,ch=0,Au=1,$n="",Te="srgb",vs="srgb-linear",jr="linear",ee="srgb",ki=7680,zl=519,Ru=512,Cu=513,Pu=514,hh=515,Du=516,Lu=517,Iu=518,Uu=519,zo=35044,Nl="300 es",Ln=2e3,Br=2001;class Ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oa=Math.PI/180,No=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function la(i,t,e){return(1-e)*i+e*t}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,s,r,a,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],_=n[8],v=s[0],p=s[3],f=s[6],y=s[1],x=s[4],g=s[7],C=s[2],T=s[5],E=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*p+o*x+l*T,r[6]=a*f+o*g+l*E,r[1]=c*v+h*y+u*C,r[4]=c*p+h*x+u*T,r[7]=c*f+h*g+u*E,r[2]=d*v+m*y+_*C,r[5]=d*p+m*x+_*T,r[8]=d*f+m*g+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,_=e*u+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new Ft;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){const i=Hr("canvas");return i.style.display="block",i}const kl={};function Bs(i){i in kl||(kl[i]=!0,console.warn(i))}function ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ou(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Fl=[.64,.33,.3,.6,.15,.06],Ol=[.2126,.7152,.0722],Bl=[.3127,.329],Hl=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[vs]:{primaries:Fl,whitePoint:Bl,transfer:jr,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:Ol,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Fl,whitePoint:Bl,transfer:ee,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:Ol,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});let Fi;class Bu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Hr("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hu=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ha(s[a].image)):r.push(ha(s[a]))}else r=ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;class Ie extends Ms{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Ti,s=Ti,r=mn,a=Ai,o=an,l=kn,c=Ie.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Qn(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Qc;Ie.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],_=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,g=(m+1)/2,C=(f+1)/2,T=(h+d)/4,E=(u+v)/4,R=(_+p)/4;return x>g&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=E/n):g>C?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=T/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-_)*(p-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vu extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dh extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==_){let p=1-o;const f=l*d+c*m+h*_+u*v,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const C=Math.sqrt(x),T=Math.atan2(C,f*y);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}const g=o*y;if(l=l*p+d*g,c=c*p+m*g,h=h*p+_*g,u=u*p+v*g,p===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*m-c*d,t[e+1]=l*_+h*d+c*u-o*m,t[e+2]=c*_+h*m+o*d-l*u,t[e+3]=h*_-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u-d*m*_;break;case"YXZ":this._x=d*h*u+c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u+d*m*_;break;case"ZXY":this._x=d*h*u-c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u-d*m*_;break;case"ZYX":this._x=d*h*u-c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u+d*m*_;break;case"YZX":this._x=d*h*u+c*m*_,this._y=c*m*u+d*h*_,this._z=c*h*_-d*m*u,this._w=c*h*u-d*m*_;break;case"XZY":this._x=d*h*u-c*m*_,this._y=c*m*u-d*h*_,this._z=c*h*_+d*m*u,this._w=c*h*u+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new N,Vl=new tr;class Ui{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),lr.subVectors(this.max,Rs),Oi.subVectors(t.a,Rs),Bi.subVectors(t.b,Rs),Hi.subVectors(t.c,Rs),Hn.subVectors(Bi,Oi),Gn.subVectors(Hi,Bi),fi.subVectors(Oi,Hi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-fi.z,fi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,fi.z,0,-fi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-fi.y,fi.x,0];return!fa(e,Oi,Bi,Hi,lr)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,Oi,Bi,Hi,lr))?!1:(cr.crossVectors(Hn,Gn),e=[cr.x,cr.y,cr.z],fa(e,Oi,Bi,Hi,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new N,new N,new N,new N,new N,new N,new N,new N],nn=new N,or=new Ui,Oi=new N,Bi=new N,Hi=new N,Hn=new N,Gn=new N,fi=new N,Rs=new N,lr=new N,cr=new N,di=new N;function fa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Xu=new Ui,Cs=new N,da=new N;class er{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(da)),this.expandByPoint(Cs.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new N,pa=new N,hr=new N,Vn=new N,ma=new N,ur=new N,ga=new N;class qu{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pa.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(pa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(hr),o=Vn.dot(this.direction),l=-Vn.dot(hr),c=Vn.lengthSq(),h=Math.abs(1-a*a);let u,d,m,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){const v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pa).addScaledVector(hr,d),m}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){ma.subVectors(e,t),ur.subVectors(n,t),ga.crossVectors(ma,ur);let a=this.direction.dot(ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);const l=o*this.direction.dot(ur.crossVectors(Vn,ur));if(l<0)return null;const c=o*this.direction.dot(ma.cross(Vn));if(c<0||l+c>a)return null;const h=-o*Vn.dot(ga);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,_,v,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,_,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,_,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=_,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,m=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,_=c*h,v=c*u;e[0]=d+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,_=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*u,_=o*h,v=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,$u)}lookAt(t,e,n){const s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Wn.crossVectors(n,Ve),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Wn.crossVectors(n,Ve)),Wn.normalize(),fr.crossVectors(Ve,Wn),s[0]=Wn.x,s[4]=fr.x,s[8]=Ve.x,s[1]=Wn.y,s[5]=fr.y,s[9]=Ve.y,s[2]=Wn.z,s[6]=fr.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],_=n[2],v=n[6],p=n[10],f=n[14],y=n[3],x=n[7],g=n[11],C=n[15],T=s[0],E=s[4],R=s[8],b=s[12],M=s[1],D=s[5],F=s[9],O=s[13],Y=s[2],$=s[6],G=s[10],X=s[14],B=s[3],Q=s[7],rt=s[11],ft=s[15];return r[0]=a*T+o*M+l*Y+c*B,r[4]=a*E+o*D+l*$+c*Q,r[8]=a*R+o*F+l*G+c*rt,r[12]=a*b+o*O+l*X+c*ft,r[1]=h*T+u*M+d*Y+m*B,r[5]=h*E+u*D+d*$+m*Q,r[9]=h*R+u*F+d*G+m*rt,r[13]=h*b+u*O+d*X+m*ft,r[2]=_*T+v*M+p*Y+f*B,r[6]=_*E+v*D+p*$+f*Q,r[10]=_*R+v*F+p*G+f*rt,r[14]=_*b+v*O+p*X+f*ft,r[3]=y*T+x*M+g*Y+C*B,r[7]=y*E+x*D+g*$+C*Q,r[11]=y*R+x*F+g*G+C*rt,r[15]=y*b+x*O+g*X+C*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],_=t[3],v=t[7],p=t[11],f=t[15];return _*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*m-n*l*m)+v*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],_=t[12],v=t[13],p=t[14],f=t[15],y=u*p*c-v*d*c+v*l*m-o*p*m-u*l*f+o*d*f,x=_*d*c-h*p*c-_*l*m+a*p*m+h*l*f-a*d*f,g=h*v*c-_*u*c+_*o*m-a*v*m-h*o*f+a*u*f,C=_*u*l-h*v*l-_*o*d+a*v*d+h*o*p-a*u*p,T=e*y+n*x+s*g+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=y*E,t[1]=(v*d*r-u*p*r-v*s*m+n*p*m+u*s*f-n*d*f)*E,t[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*f+n*l*f)*E,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*m-n*l*m)*E,t[4]=x*E,t[5]=(h*p*r-_*d*r+_*s*m-e*p*m-h*s*f+e*d*f)*E,t[6]=(_*l*r-a*p*r-_*s*c+e*p*c+a*s*f-e*l*f)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*E,t[8]=g*E,t[9]=(_*u*r-h*v*r-_*n*m+e*v*m+h*n*f-e*u*f)*E,t[10]=(a*v*r-_*o*r+_*n*c-e*v*c-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*E,t[12]=C*E,t[13]=(h*v*s-_*u*s+_*n*d-e*v*d-h*n*p+e*u*p)*E,t[14]=(_*o*s-a*v*s-_*n*l+e*v*l+a*n*p-e*o*p)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,_=r*u,v=a*h,p=a*u,f=o*u,y=l*c,x=l*h,g=l*u,C=n.x,T=n.y,E=n.z;return s[0]=(1-(v+f))*C,s[1]=(m+g)*C,s[2]=(_-x)*C,s[3]=0,s[4]=(m-g)*T,s[5]=(1-(d+f))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(_+x)*E,s[9]=(p-y)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);const c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(o===Ln)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Br)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,m=(n+s)*h;let _,v;if(o===Ln)_=(a+r)*u,v=-2*u;else if(o===Br)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new N,sn=new se,Yu=new N(0,0,0),$u=new N(1,1,1),Wn=new N,fr=new N,Ve=new N,Wl=new se,Xl=new tr;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zu=0;const ql=new N,Vi=new tr,En=new se,dr=new N,Ps=new N,Ku=new N,ju=new tr,Yl=new N(1,0,0),$l=new N(0,1,0),Zl=new N(0,0,1),Kl={type:"added"},Ju={type:"removed"},Wi={type:"childadded",child:null},_a={type:"childremoved",child:null};class ve extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new N,e=new vn,n=new tr,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ft}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Yl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Ps,dr,this.up):En.lookAt(dr,Ps,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(En),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new N(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new N,Tn=new N,xa=new N,An=new N,Xi=new N,qi=new N,jl=new N,va=new N,Ma=new N,ya=new N,Sa=new ie,ba=new ie,wa=new ie;class Je{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),Tn.subVectors(n,e),xa.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(Tn),l=rn.dot(xa),c=Tn.dot(Tn),h=Tn.dot(xa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),ba.setScalar(0),wa.setScalar(0),Sa.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,n),wa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(ba,r.y),a.addScaledVector(wa,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),Tn.subVectors(t,e),rn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),rn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),qi.subVectors(r,n),va.subVectors(t,n);const l=Xi.dot(va),c=qi.dot(va);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,s);const h=Xi.dot(Ma),u=qi.dot(Ma);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);ya.subVectors(t,r);const m=Xi.dot(ya),_=qi.dot(ya);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(qi,o);const p=h*_-m*u;if(p<=0&&u-h>=0&&m-_>=0)return jl.subVectors(r,s),o=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector(jl,o);const f=1/(p+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=zu(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ea(a,r,t+1/3),this.g=Ea(a,r,t),this.b=Ea(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Zt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Be(Pe.r*255,0,255))*65536+Math.round(Be(Pe.g*255,0,255))*256+Math.round(Be(Pe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Te){Zt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(pr);const n=la(Xn.h,pr.h,e),s=la(Xn.s,pr.s,e),r=la(Xn.l,pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Tt;Tt.NAMES=mh;let Qu=0;class ys extends Ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Qn(),this.name="",this.blending=ls,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ka,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ss extends ys{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new N,mr=new Ut;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zo&&(t.usage=this.usage),t}}class gh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _h extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tf=0;const Ze=new se,Ta=new ve,Yi=new N,We=new Ui,Ds=new Ui,Ee=new N;class Ne extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?_h:gh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(We.min,Ds.min),We.expandByPoint(Ee),Ee.addVectors(We.max,Ds.max),We.expandByPoint(Ee)):(We.expandByPoint(Ds.min),We.expandByPoint(Ds.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Ee.add(Yi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const c=new N,h=new N,u=new N,d=new Ut,m=new Ut,_=new Ut,v=new N,p=new N;function f(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),_.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(d),_.sub(d);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),o[R].add(v),o[b].add(v),o[M].add(v),l[R].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){const M=y[R],D=M.start,F=M.count;for(let O=D,Y=D+F;O<Y;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new N,g=new N,C=new N,T=new N;function E(R){C.fromBufferAttribute(s,R),T.copy(C);const b=o[R];x.copy(b),x.sub(C.multiplyScalar(C.dot(b))).normalize(),g.crossVectors(T,b);const D=g.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,b=y.length;R<b;++R){const M=y[R],D=M.start,F=M.count;for(let O=D,Y=D+F;O<Y;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){const _=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[_++]=c[m++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new se,pi=new qu,gr=new er,Ql=new N,_r=new N,xr=new N,vr=new N,Aa=new N,Mr=new N,tc=new N,yr=new N;class Gt extends ve{constructor(t=new Ne,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Aa.fromBufferAttribute(u,t),a?Mr.addScaledVector(Aa,h):Mr.addScaledVector(Aa.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(gr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(gr,Ql)===null||pi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const p=d[_],f=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let g=y,C=x;g<C;g+=3){const T=o.getX(g),E=o.getX(g+1),R=o.getX(g+2);s=Sr(this,f,t,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){const y=o.getX(p),x=o.getX(p+1),g=o.getX(p+2);s=Sr(this,a,t,n,c,h,u,y,x,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const p=d[_],f=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let g=y,C=x;g<C;g+=3){const T=g,E=g+1,R=g+2;s=Sr(this,f,t,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,f=v;p<f;p+=3){const y=p,x=p+1,g=p+2;s=Sr(this,a,t,n,c,h,u,y,x,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ef(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:i}}function Sr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,_r),i.getVertexPosition(l,xr),i.getVertexPosition(c,vr);const h=ef(i,t,e,n,_r,xr,vr,tc);if(h){const u=new N;Je.getBarycoord(tc,_r,xr,vr,u),s&&(h.uv=Je.getInterpolatedAttribute(s,o,l,c,u,new Ut)),r&&(h.uv1=Je.getInterpolatedAttribute(r,o,l,c,u,new Ut)),a&&(h.normal=Je.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};Je.getNormal(_r,xr,vr,d.normal),h.face=d,h.barycoord=u}return h}class oi extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function _(v,p,f,y,x,g,C,T,E,R,b){const M=g/E,D=C/R,F=g/2,O=C/2,Y=T/2,$=E+1,G=R+1;let X=0,B=0;const Q=new N;for(let rt=0;rt<G;rt++){const ft=rt*D-O;for(let Ot=0;Ot<$;Ot++){const jt=Ot*M-F;Q[v]=jt*y,Q[p]=ft*x,Q[f]=Y,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[f]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ot/E),u.push(1-rt/R),X+=1}}for(let rt=0;rt<R;rt++)for(let ft=0;ft<E;ft++){const Ot=d+ft+$*rt,jt=d+ft+$*(rt+1),Z=d+(ft+1)+$*(rt+1),it=d+(ft+1)+$*rt;l.push(Ot,jt,it),l.push(jt,Z,it),B+=6}o.addGroup(m,B,b),m+=B,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=xs(i[e]);for(const s in n)t[s]=n[s]}return t}function nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const sf={clone:xs,merge:ze};var rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends ys{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vh extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new N,ec=new Ut,nc=new Ut;class je extends vh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Zi=1;class of extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je($i,Zi,t,e);s.layers=this.layers,this.add(s);const r=new je($i,Zi,t,e);r.layers=this.layers,this.add(r);const a=new je($i,Zi,t,e);a.layers=this.layers,this.add(a);const o=new je($i,Zi,t,e);o.layers=this.layers,this.add(o);const l=new je($i,Zi,t,e);l.layers=this.layers,this.add(l);const c=new je($i,Zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Mh extends Ie{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lf extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:jn});r.uniforms.tEquirect.value=e;const a=new Gt(s,r),o=e.minFilter;return e.minFilter===Ai&&(e.minFilter=mn),new of(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ra=new N,cf=new N,hf=new Ft;class xi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ra.subVectors(n,e).cross(cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hf.getNormalMatrix(t),s=this.coplanarPoint(Ra).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new er,br=new N;class nl{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],v=s[10],p=s[11],f=s[12],y=s[13],x=s[14],g=s[15];if(n[0].setComponents(l-r,d-c,p-m,g-f).normalize(),n[1].setComponents(l+r,d+c,p+m,g+f).normalize(),n[2].setComponents(l+a,d+h,p+_,g+y).normalize(),n[3].setComponents(l-a,d-h,p-_,g-y).normalize(),n[4].setComponents(l-o,d-u,p-v,g-x).normalize(),e===Ln)n[5].setComponents(l+o,d+u,p+v,g+x).normalize();else if(e===Br)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<u.length;m++){const _=u[d],v=u[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){const v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Jr extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],_=[],v=[],p=[];for(let f=0;f<h;f++){const y=f*d-a;for(let x=0;x<c;x++){const g=x*u-r;_.push(g,-y,0),v.push(0,0,1),p.push(x/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const x=y+c*f,g=y+c*(f+1),C=y+1+c*(f+1),T=y+1+c*f;m.push(x,g,T),m.push(g,C,T)}this.setIndex(m),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.width,t.height,t.widthSegments,t.heightSegments)}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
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
#endif`,hd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yd=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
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
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kd=`float getShadowMask() {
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:_f,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:Mf,batching_vertex:yf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:Df,color_pars_fragment:Lf,color_pars_vertex:If,color_vertex:Uf,common:zf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sd,envmap_vertex:$f,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:jf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:ad,lights_phong_fragment:od,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:fd,lights_fragment_end:dd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:_d,map_fragment:xd,map_pars_fragment:vd,map_particle_fragment:Md,map_particle_pars_fragment:yd,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:bd,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:Ad,morphtarget_vertex:Rd,normal_fragment_begin:Cd,normal_fragment_maps:Pd,normal_pars_fragment:Dd,normal_pars_vertex:Ld,normal_vertex:Id,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Fd,opaque_fragment:Od,packing:Bd,premultiplied_alpha_fragment:Hd,project_vertex:Gd,dithering_fragment:Vd,dithering_pars_fragment:Wd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:$d,shadowmap_vertex:Zd,shadowmask_pars_fragment:Kd,skinbase_vertex:jd,skinning_pars_vertex:Jd,skinning_vertex:Qd,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:vp,distanceRGBA_frag:Mp,equirect_vert:yp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Dp,meshnormal_frag:Lp,meshphong_vert:Ip,meshphong_frag:Up,meshphysical_vert:zp,meshphysical_frag:Np,meshtoon_vert:kp,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Wp},ot={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},un={basic:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ze([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ze([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ze([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:ze([ot.common,ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:ze([ot.lights,ot.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};un.physical={uniforms:ze([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const wr={r:0,b:0,g:0},gi=new vn,Xp=new se;function qp(i,t,e,n,s,r,a){const o=new Tt(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const g=_(y);g===null?f(o,l):g&&g.isColor&&(f(g,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){const g=_(x);g&&(g.isCubeTexture||g.mapping===Kr)?(h===void 0&&(h=new Gt(new oi(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:xs(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(x.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(gi)),h.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ee,(u!==g||d!==g.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Gt(new Jr(2,2),new ri({name:"BackgroundMaterial",uniforms:xs(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(wr,xh(i)),n.buffers.color.setClear(wr.r,wr.g,wr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:v,addToRenderList:p}}function Yp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,D,F,O,Y){let $=!1;const G=u(O,F,D);r!==G&&(r=G,c(r.object)),$=m(M,O,F,Y),$&&_(M,O,F,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,g(M,D,F,O),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,F){const O=F.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let $=Y[D.id];$===void 0&&($={},Y[D.id]=$);let G=$[O];return G===void 0&&(G=d(l()),$[O]=G),G}function d(M){const D=[],F=[],O=[];for(let Y=0;Y<e;Y++)D[Y]=0,F[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:O,object:M,attributes:{},index:null}}function m(M,D,F,O){const Y=r.attributes,$=D.attributes;let G=0;const X=F.getAttributes();for(const B in X)if(X[B].location>=0){const rt=Y[B];let ft=$[B];if(ft===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),rt===void 0||rt.attribute!==ft||ft&&rt.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function _(M,D,F,O){const Y={},$=D.attributes;let G=0;const X=F.getAttributes();for(const B in X)if(X[B].location>=0){let rt=$[B];rt===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));const ft={};ft.attribute=rt,rt&&rt.data&&(ft.data=rt.data),Y[B]=ft,G++}r.attributes=Y,r.attributesNum=G,r.index=O}function v(){const M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function p(M){f(M,0)}function f(M,D){const F=r.newAttributes,O=r.enabledAttributes,Y=r.attributeDivisors;F[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),Y[M]!==D&&(i.vertexAttribDivisor(M,D),Y[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let F=0,O=D.length;F<O;F++)D[F]!==M[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function x(M,D,F,O,Y,$,G){G===!0?i.vertexAttribIPointer(M,D,F,Y,$):i.vertexAttribPointer(M,D,F,O,Y,$)}function g(M,D,F,O){v();const Y=O.attributes,$=F.getAttributes(),G=D.defaultAttributeValues;for(const X in $){const B=$[X];if(B.location>=0){let Q=Y[X];if(Q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const rt=Q.normalized,ft=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;const jt=Ot.buffer,Z=Ot.type,it=Ot.bytesPerElement,bt=Z===i.INT||Z===i.UNSIGNED_INT||Q.gpuType===Zo;if(Q.isInterleavedBufferAttribute){const ht=Q.data,Dt=ht.stride,zt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<B.locationSize;Vt++)f(B.location+Vt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<B.locationSize;Vt++)p(B.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Vt=0;Vt<B.locationSize;Vt++)x(B.location+Vt,ft/B.locationSize,Z,rt,Dt*it,(zt+ft/B.locationSize*Vt)*it,bt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)f(B.location+ht,Q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let ht=0;ht<B.locationSize;ht++)x(B.location+ht,ft/B.locationSize,Z,rt,ft*it,ft/B.locationSize*ht*it,bt)}}else if(G!==void 0){const rt=G[X];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(B.location,rt);break;case 3:i.vertexAttrib3fv(B.location,rt);break;case 4:i.vertexAttrib4fv(B.location,rt);break;default:i.vertexAttrib1fv(B.location,rt)}}}}y()}function C(){R();for(const M in n){const D=n[M];for(const F in D){const O=D[F];for(const Y in O)h(O[Y].object),delete O[Y];delete D[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const F in D){const O=D[F];for(const Y in O)h(O[Y].object),delete O[Y];delete D[F]}delete n[M.id]}function E(M){for(const D in n){const F=n[D];if(F[M.id]===void 0)continue;const O=F[M.id];for(const Y in O)h(O[Y].object),delete O[Y];delete F[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function $p(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,n,1)}function l(c,h,u,d){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*d[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==an&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:C,maxSamples:T}}function Kp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new xi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){const _=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,x=y*4;let g=f.clippingState||null;l.value=g,g=h(_,d,x,m);for(let C=0;C!==x;++C)g[C]=e[C];f.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,_){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const f=m+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let x=0,g=m;x!==v;++x,g+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function jp(i){let t=new WeakMap;function e(a,o){return o===so?a.mapping=ps:o===ro&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ro)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new lf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class il extends vh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ss=4,ic=[.125,.215,.35,.446,.526,.582],bi=20,Ca=new il,sc=new Tt;let Pa=null,Da=0,La=0,Ia=!1;const vi=(1+Math.sqrt(5))/2,Ki=1/vi,rc=[new N(-vi,Ki,0),new N(vi,Ki,0),new N(-Ki,0,vi),new N(Ki,0,vi),new N(0,vi,-Ki),new N(0,vi,Ki),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class ac{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Da,La),this._renderer.xr.enabled=Ia,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Qs,format:an,colorSpace:vs,depthBuffer:!1},s=oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(r)),this._blurMaterial=Qp(r,t,e)}return s}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sc),h.toneMapping=Jn,h.autoClear=!1;const m=new Ss({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),_=new Gt(new oi,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(sc),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const x=this._cubeSize;Er(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rc[(s-r-1)%rc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Gt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*bi-1),v=r/_,p=isFinite(r)?1+Math.floor(h*v):bi;p>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bi}`);const f=[];let y=0;for(let E=0;E<bi;++E){const R=E/v,b=Math.exp(-R*R/2);f.push(b),E===0?y+=b:E<p&&(y+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;const g=this._sizeLods[s],C=3*g*(s>x-ss?s-x+ss:0),T=4*(this._cubeSize-g);Er(e,C,T,3*g,2*g),l.setRenderTarget(e),l.render(u,Ca)}}function Jp(i){const t=[],e=[],n=[];let s=i;const r=i-ss+1+ic.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ss?l=ic[a-i+ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,v=3,p=2,f=1,y=new Float32Array(v*_*m),x=new Float32Array(p*_*m),g=new Float32Array(f*_*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,R=T>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(b,v*_*T),x.set(d,p*_*T);const M=[T,T,T,T,T,T];g.set(M,f*_*T)}const C=new Ne;C.setAttribute("position",new Qe(y,v)),C.setAttribute("uv",new Qe(x,p)),C.setAttribute("faceIndex",new Qe(g,f)),t.push(C),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oc(i,t,e){const n=new Di(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qp(i,t,e){const n=new Float32Array(bi),s=new N(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function lc(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function cc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function tm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===so||l===ro,h=l===ps||l===ms;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ac(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ac(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function em(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)t.update(d[_],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const _ in m){const v=m[_];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,_=u.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let x=0,g=y.length;x<g;x+=3){const C=y[x+0],T=y[x+1],E=y[x+2];d.push(C,T,T,E,E,C)}}else if(_!==void 0){const y=_.array;v=_.version;for(let x=0,g=y.length/3-1;x<g;x+=3){const C=x+0,T=x+1,E=x+2;d.push(C,T,T,E,E,C)}}else return;const p=new(uh(d)?_h:gh)(d,1);p.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function im(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,d*a,_),e.update(m,n,_))}function h(d,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let p=0;for(let f=0;f<_;f++)p+=m[f];e.update(p,n,1)}function u(d,m,_,v){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,_);let f=0;for(let y=0;y<_;y++)f+=m[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,t,e){const n=new WeakMap,s=new ie;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let g=0;_===!0&&(g=1),v===!0&&(g=2),p===!0&&(g=3);let C=o.attributes.position.count*g,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*T*4*u),R=new dh(E,C,T,u);R.type=gn,R.needsUpdate=!0;const b=g*4;for(let D=0;D<u;D++){const F=f[D],O=y[D],Y=x[D],$=C*T*4*D;for(let G=0;G<F.count;G++){const X=G*b;_===!0&&(s.fromBufferAttribute(F,G),E[$+X+0]=s.x,E[$+X+1]=s.y,E[$+X+2]=s.z,E[$+X+3]=0),v===!0&&(s.fromBufferAttribute(O,G),E[$+X+4]=s.x,E[$+X+5]=s.y,E[$+X+6]=s.z,E[$+X+7]=0),p===!0&&(s.fromBufferAttribute(Y,G),E[$+X+8]=s.x,E[$+X+9]=s.y,E[$+X+10]=s.z,E[$+X+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Ut(C,T)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Sh extends Ie{constructor(t,e,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Pi),n===void 0&&h===_s&&(n=gs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new Ie,hc=new Sh(1,1),wh=new dh,Eh=new Wu,Th=new Mh,uc=[],fc=[],dc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qr(i,t){let e=fc[t];e===void 0&&(e=new Int32Array(t),fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;mc.set(n),i.uniformMatrix2fv(this.addr,!1,mc),we(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;pc.set(n),i.uniformMatrix3fv(this.addr,!1,pc),we(e,n)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;dc.set(n),i.uniformMatrix4fv(this.addr,!1,dc),we(e,n)}}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hc.compareFunction=hh,r=hc):r=bh,e.setTexture2D(t||r,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Th,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wh,s)}function Tm(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return Mm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(i,t){i.uniform1fv(this.addr,t)}function Rm(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Cm(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lm(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Im(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function zm(i,t){i.uniform2iv(this.addr,t)}function Nm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function Fm(i,t){i.uniform1uiv(this.addr,t)}function Om(i,t){i.uniform2uiv(this.addr,t)}function Bm(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bh,r[a])}function Vm(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eh,r[a])}function Wm(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Th,r[a])}function Xm(i,t,e){const n=this.cache,s=t.length,r=Qr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wh,r[a])}function qm(i){switch(i){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Dm;case 35675:return Lm;case 35676:return Im;case 5124:case 35670:return Um;case 35667:case 35671:return zm;case 35668:case 35672:return Nm;case 35669:case 35673:return km;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function gc(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),a=Ua.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gc(e,c===void 0?new Ym(o,i,t):new $m(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Zm(o),gc(e,u)),e=u}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Km(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function _c(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jm=37297;let Jm=0;function Qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const xc=new Ft;function t0(i){Zt._getMatrix(xc,Zt.workingColorSpace,i);const t=`mat3( ${xc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qm(i.getShaderSource(t),a)}else return s}function e0(i,t){const e=t0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n0(i,t){let e;switch(t){case xu:e="Linear";break;case vu:e="Reinhard";break;case Mu:e="Cineon";break;case Jc:e="ACESFilmic";break;case Su:e="AgX";break;case bu:e="Neutral";break;case yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new N;function i0(){Zt.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function r0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Hs(i){return i!==""}function Mc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ko(i){return i.replace(o0,c0)}const l0=new Map;function c0(i,t){let e=Ht[t];if(e===void 0){const n=l0.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ko(e)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(i){return i.replace(h0,u0)}function u0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function d0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function m0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:t="ENVMAP_BLENDING_MULTIPLY";break;case gu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function g0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=f0(e),c=d0(e),h=p0(e),u=m0(e),d=g0(e),m=s0(e),_=r0(r),v=s.createProgram();let p,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Hs).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Hs).join(`
`),f.length>0&&(f+=`
`)):(p=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),f=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Jn?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),i0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),a=ko(a),a=Mc(a,e),a=yc(a,e),o=ko(o),o=Mc(o,e),o=yc(o,e),a=Sc(a),o=Sc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=y+p+a,g=y+f+o,C=_c(s,s.VERTEX_SHADER,x),T=_c(s,s.FRAGMENT_SHADER,g);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(D){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(C).trim(),Y=s.getShaderInfoLog(T).trim();let $=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const X=vc(s,C,"vertex"),B=vc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+X+`
`+B)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||Y==="")&&(G=!1);G&&(D.diagnostics={runnable:$,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(C),s.deleteShader(T),R=new kr(s,v),b=a0(s,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let x0=0;class v0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new M0(t),e.set(t,n)),n}}class M0{constructor(t){this.id=x0++,this.code=t,this.usedTimes=0}}function y0(i,t,e,n,s,r,a){const o=new ph,l=new v0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,D,F,O){const Y=F.fog,$=O.geometry,G=b.isMeshStandardMaterial?F.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),B=X&&X.mapping===Kr?X.image.height:null,Q=_[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ft=rt!==void 0?rt.length:0;let Ot=0;$.morphAttributes.position!==void 0&&(Ot=1),$.morphAttributes.normal!==void 0&&(Ot=2),$.morphAttributes.color!==void 0&&(Ot=3);let jt,Z,it,bt;if(Q){const te=un[Q];jt=te.vertexShader,Z=te.fragmentShader}else jt=b.vertexShader,Z=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),bt=l.getFragmentShaderID(b);const ht=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,Vt=O.isBatchedMesh===!0,fe=!!b.map,Yt=!!b.matcap,ge=!!X,k=!!b.aoMap,Ye=!!b.lightMap,Wt=!!b.bumpMap,Xt=!!b.normalMap,Ct=!!b.displacementMap,oe=!!b.emissiveMap,Rt=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,j=b.dispersion>0,tt=b.iridescence>0,K=b.sheen>0,wt=b.transmission>0,ut=S&&!!b.anisotropyMap,gt=H&&!!b.clearcoatMap,$t=H&&!!b.clearcoatNormalMap,et=H&&!!b.clearcoatRoughnessMap,_t=tt&&!!b.iridescenceMap,Pt=tt&&!!b.iridescenceThicknessMap,Lt=K&&!!b.sheenColorMap,xt=K&&!!b.sheenRoughnessMap,qt=!!b.specularMap,Bt=!!b.specularColorMap,re=!!b.specularIntensityMap,L=wt&&!!b.transmissionMap,lt=wt&&!!b.thicknessMap,q=!!b.gradientMap,J=!!b.alphaMap,mt=b.alphaTest>0,dt=!!b.alphaHash,Nt=!!b.extensions;let pe=Jn;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Re={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:jt,fragmentShader:Z,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Vt,batchingColor:Vt&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:Yt,envMap:ge,envMapMode:ge&&X.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Ye,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Ct,emissiveMap:oe,normalMapObjectSpace:Xt&&b.normalMapType===Au,normalMapTangentSpace:Xt&&b.normalMapType===ch,metalnessMap:Rt,roughnessMap:A,anisotropy:S,anisotropyMap:ut,clearcoat:H,clearcoatMap:gt,clearcoatNormalMap:$t,clearcoatRoughnessMap:et,dispersion:j,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:Lt,sheenRoughnessMap:xt,specularMap:qt,specularColorMap:Bt,specularIntensityMap:re,transmission:wt,transmissionMap:L,thicknessMap:lt,gradientMap:q,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:mt,alphaHash:dt,combine:b.combine,mapUv:fe&&v(b.map.channel),aoMapUv:k&&v(b.aoMap.channel),lightMapUv:Ye&&v(b.lightMap.channel),bumpMapUv:Wt&&v(b.bumpMap.channel),normalMapUv:Xt&&v(b.normalMap.channel),displacementMapUv:Ct&&v(b.displacementMap.channel),emissiveMapUv:oe&&v(b.emissiveMap.channel),metalnessMapUv:Rt&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:ut&&v(b.anisotropyMap.channel),clearcoatMapUv:gt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(b.sheenRoughnessMap.channel),specularMapUv:qt&&v(b.specularMap.channel),specularColorMapUv:Bt&&v(b.specularColorMap.channel),specularIntensityMapUv:re&&v(b.specularIntensityMap.channel),transmissionMapUv:L&&v(b.transmissionMap.channel),thicknessMapUv:lt&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Xt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(fe||J),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&Zt.getTransfer(b.map.colorSpace)===ee,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(b.emissiveMap.colorSpace)===ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function g(b){const M=_[b.type];let D;if(M){const F=un[M];D=sf.clone(F.uniforms)}else D=b.uniforms;return D}function C(b,M){let D;for(let F=0,O=h.length;F<O;F++){const Y=h[F];if(Y.cacheKey===M){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new _0(i,M,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:g,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function S0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,m,_,v,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:_,renderOrder:u.renderOrder,z:v,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,m,_,v,p){const f=a(u,d,m,_,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,_,v,p){const f=a(u,d,m,_,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||b0),n.length>1&&n.sort(d||wc),s.length>1&&s.sort(d||wc)}function h(){for(let u=t,d=i.length;u<d;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function w0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ec,i.set(n,[a])):s>=r.length?(a=new Ec,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function E0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Tt};break;case"SpotLight":e={position:new N,direction:new N,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function T0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A0=0;function R0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C0(i){const t=new E0,e=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,_=0,v=0,p=0,f=0,y=0,x=0,g=0,C=0,T=0,E=0;c.sort(R0);for(let b=0,M=c.length;b<M;b++){const D=c[b],F=D.color,O=D.intensity,Y=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*O,u+=F.g*O,d+=F.b*O;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],O);E++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,B=e.get(D);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=D.shadow.matrix,y++}n.directional[m]=G,m++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(F).multiplyScalar(O),G.distance=Y,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[v]=G;const X=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,X.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=X.matrix,D.castShadow){const B=e.get(D);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=$,g++}v++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(F).multiplyScalar(O),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=G,p++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const X=D.shadow,B=e.get(D);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=D.shadow.matrix,x++}n.point[_]=G,_++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(O),G.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[f]=G,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==g||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=m,R.pointLength=_,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=g,R.numSpotMaps=C,R.numLightProbes=E,n.version=A0++)}function l(c,h){let u=0,d=0,m=0,_=0,v=0;const p=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const x=c[f];if(x.isDirectionalLight){const g=n.directional[u];g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),u++}else if(x.isSpotLight){const g=n.spot[m];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const g=n.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const g=n.hemi[v];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Tc(i){const t=new C0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function P0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Tc(i),t.set(s,[o])):r>=a.length?(o=new Tc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class D0 extends ys{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends ys{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function z0(i,t,e){let n=new nl;const s=new Ut,r=new Ut,a=new ie,o=new D0({depthPacking:Tu}),l=new L0,c={},h=e.maxTextureSize,u={[si]:He,[He]:si,[fn]:fn},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:I0,fragmentShader:U0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ne;_.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Gt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let f=this.type;this.render=function(T,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(jn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=f!==Pn&&this.type===Pn,Y=f===Pn&&this.type!==Pn;for(let $=0,G=T.length;$<G;$++){const X=T[$],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||O===!0||Y===!0){const ft=this.type!==Pn?{minFilter:qe,magFilter:qe}:{};B.map!==null&&B.map.dispose(),B.map=new Di(s.x,s.y,ft),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const rt=B.getViewportCount();for(let ft=0;ft<rt;ft++){const Ot=B.getViewport(ft);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),F.viewport(a),B.updateMatrices(X,ft),n=B.getFrustum(),g(E,R,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Pn&&y(B,R),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,D)};function y(T,E){const R=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Di(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,R,m,v,null)}function x(T,E,R,b){let M=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=M.uuid,O=E.uuid;let Y=c[F];Y===void 0&&(Y={},c[F]=Y);let $=Y[O];$===void 0&&($=M.clone(),Y[O]=$,E.addEventListener("dispose",C)),M=$}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Pn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=R}return M}function g(T,E,R,b,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=t.update(T),Y=T.material;if(Array.isArray(Y)){const $=O.groups;for(let G=0,X=$.length;G<X;G++){const B=$[G],Q=Y[B.materialIndex];if(Q&&Q.visible){const rt=x(T,Q,b,M);T.onBeforeShadow(i,T,E,R,O,rt,B),i.renderBufferDirect(R,null,O,rt,T,B),T.onAfterShadow(i,T,E,R,O,rt,B)}}}else if(Y.visible){const $=x(T,Y,b,M);T.onBeforeShadow(i,T,E,R,O,$,null),i.renderBufferDirect(R,null,O,$,T,null),T.onAfterShadow(i,T,E,R,O,$,null)}}const F=T.children;for(let O=0,Y=F.length;O<Y;O++)g(F[O],E,R,b,M)}function C(T){T.target.removeEventListener("dispose",C);for(const R in c){const b=c[R],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const N0={[ja]:Ja,[Qa]:no,[to]:io,[ds]:eo,[Ja]:ja,[no]:Qa,[io]:to,[eo]:ds};function k0(i,t){function e(){let L=!1;const lt=new ie;let q=null;const J=new ie(0,0,0,0);return{setMask:function(mt){q!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){L=mt},setClear:function(mt,dt,Nt,pe,Re){Re===!0&&(mt*=pe,dt*=pe,Nt*=pe),lt.set(mt,dt,Nt,pe),J.equals(lt)===!1&&(i.clearColor(mt,dt,Nt,pe),J.copy(lt))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,q=null,J=null,mt=null;return{setReversed:function(dt){if(lt!==dt){const Nt=t.get("EXT_clip_control");lt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const pe=mt;mt=null,this.setClear(pe)}lt=dt},getReversed:function(){return lt},setTest:function(dt){dt?ht(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(dt){q!==dt&&!L&&(i.depthMask(dt),q=dt)},setFunc:function(dt){if(lt&&(dt=N0[dt]),J!==dt){switch(dt){case ja:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=dt}},setLocked:function(dt){L=dt},setClear:function(dt){mt!==dt&&(lt&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){L=!1,q=null,J=null,mt=null,lt=!1}}}function s(){let L=!1,lt=null,q=null,J=null,mt=null,dt=null,Nt=null,pe=null,Re=null;return{setTest:function(te){L||(te?ht(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(te){lt!==te&&!L&&(i.stencilMask(te),lt=te)},setFunc:function(te,tn,yn){(q!==te||J!==tn||mt!==yn)&&(i.stencilFunc(te,tn,yn),q=te,J=tn,mt=yn)},setOp:function(te,tn,yn){(dt!==te||Nt!==tn||pe!==yn)&&(i.stencilOp(te,tn,yn),dt=te,Nt=tn,pe=yn)},setLocked:function(te){L=te},setClear:function(te){Re!==te&&(i.clearStencil(te),Re=te)},reset:function(){L=!1,lt=null,q=null,J=null,mt=null,dt=null,Nt=null,pe=null,Re=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,m=[],_=null,v=!1,p=null,f=null,y=null,x=null,g=null,C=null,T=null,E=new Tt(0,0,0),R=0,b=!1,M=null,D=null,F=null,O=null,Y=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,X=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=X>=2);let Q=null,rt={};const ft=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),jt=new ie().fromArray(ft),Z=new ie().fromArray(Ot);function it(L,lt,q,J){const mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(L,dt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<q;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(lt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}const bt={};bt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ds),Wt(!1),Xt(Dl),ht(i.CULL_FACE),k(jn);function ht(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Dt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function zt(L,lt){return u[L]!==lt?(i.bindFramebuffer(L,lt),u[L]=lt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Vt(L,lt){let q=m,J=!1;if(L){q=d.get(lt),q===void 0&&(q=[],d.set(lt,q));const mt=L.textures;if(q.length!==mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Nt=mt.length;dt<Nt;dt++)q[dt]=i.COLOR_ATTACHMENT0+dt;q.length=mt.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function fe(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const Yt={[Si]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Yt[eu]=i.MIN,Yt[nu]=i.MAX;const ge={[iu]:i.ZERO,[su]:i.ONE,[ru]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function k(L,lt,q,J,mt,dt,Nt,pe,Re,te){if(L===jn){v===!0&&(Dt(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),L!==Jh){if(L!==p||te!==b){if((f!==Si||g!==Si)&&(i.blendEquation(i.FUNC_ADD),f=Si,g=Si),te)switch(L){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,x=null,C=null,T=null,E.set(0,0,0),R=0,p=L,b=te}return}mt=mt||lt,dt=dt||q,Nt=Nt||J,(lt!==f||mt!==g)&&(i.blendEquationSeparate(Yt[lt],Yt[mt]),f=lt,g=mt),(q!==y||J!==x||dt!==C||Nt!==T)&&(i.blendFuncSeparate(ge[q],ge[J],ge[dt],ge[Nt]),y=q,x=J,C=dt,T=Nt),(pe.equals(E)===!1||Re!==R)&&(i.blendColor(pe.r,pe.g,pe.b,Re),E.copy(pe),R=Re),p=L,b=!1}function Ye(L,lt){L.side===fn?Dt(i.CULL_FACE):ht(i.CULL_FACE);let q=L.side===He;lt&&(q=!q),Wt(q),L.blending===ls&&L.transparent===!1?k(jn):k(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function Xt(L){L!==Kh?(ht(i.CULL_FACE),L!==D&&(L===Dl?i.cullFace(i.BACK):L===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),D=L}function Ct(L){L!==F&&(G&&i.lineWidth(L),F=L)}function oe(L,lt,q){L?(ht(i.POLYGON_OFFSET_FILL),(O!==lt||Y!==q)&&(i.polygonOffset(lt,q),O=lt,Y=q)):Dt(i.POLYGON_OFFSET_FILL)}function Rt(L){L?ht(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+$-1),Q!==L&&(i.activeTexture(L),Q=L)}function S(L,lt,q){q===void 0&&(Q===null?q=i.TEXTURE0+$-1:q=Q);let J=rt[q];J===void 0&&(J={type:void 0,texture:void 0},rt[q]=J),(J.type!==L||J.texture!==lt)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(L,lt||bt[L]),J.type=L,J.texture=lt)}function H(){const L=rt[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){jt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),jt.copy(L))}function xt(L){Z.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Z.copy(L))}function qt(L,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let J=q.get(L);J===void 0&&(J=i.getUniformBlockIndex(lt,L.name),q.set(L,J))}function Bt(L,lt){const J=c.get(lt).get(L);l.get(lt)!==J&&(i.uniformBlockBinding(lt,J,L.__bindingPointIndex),l.set(lt,J))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,rt={},u={},d=new WeakMap,m=[],_=null,v=!1,p=null,f=null,y=null,x=null,g=null,C=null,T=null,E=new Tt(0,0,0),R=0,b=!1,M=null,D=null,F=null,O=null,Y=null,jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Dt,bindFramebuffer:zt,drawBuffers:Vt,useProgram:fe,setBlending:k,setMaterial:Ye,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:oe,setScissorTest:Rt,activeTexture:A,bindTexture:S,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:$t,texStorage3D:et,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Lt,viewport:xt,reset:re}}function Ac(i,t,e,n){const s=F0(n);switch(e){case ih:return i*t;case rh:return i*t;case ah:return i*t*2;case Jo:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case Lr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nr:case Po:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(i){switch(i){case kn:case th:return{byteLength:1,components:1};case Ks:case eh:case Qs:return{byteLength:2,components:1};case Ko:case jo:return{byteLength:2,components:4};case Pi:case Zo:case gn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function O0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return m?new OffscreenCanvas(A,S):Hr("canvas")}function v(A,S,H){let j=1;const tt=Rt(A);if((tt.width>H||tt.height>H)&&(j=H/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(j*tt.width),wt=Math.floor(j*tt.height);u===void 0&&(u=_(K,wt));const ut=S?_(K,wt):u;return ut.width=K,ut.height=wt,ut.getContext("2d").drawImage(A,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+wt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function p(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,S,H,j,tt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=S;if(S===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),S===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){const wt=tt?jr:Zt.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=wt===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(A,S){let H;return A?S===null||S===Pi||S===gs?H=i.DEPTH24_STENCIL8:S===gn?H=i.DEPTH32F_STENCIL8:S===Ks&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===gs?H=i.DEPTH_COMPONENT24:S===gn?H=i.DEPTH_COMPONENT32F:S===Ks&&(H=i.DEPTH_COMPONENT16),H}function C(A,S){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){const S=A.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function E(A){const S=A.target;S.removeEventListener("dispose",E),M(S)}function R(A){const S=n.get(A);if(S.__webglInit===void 0)return;const H=A.source,j=d.get(H);if(j){const tt=j[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(A),Object.keys(j).length===0&&d.delete(H)}n.remove(A)}function b(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const H=A.source,j=d.get(H);delete j[S.__cacheKey],a.memory.textures--}function M(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let tt=0;tt<S.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=A.textures;for(let j=0,tt=H.length;j<tt;j++){const K=n.get(H[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(A)}let D=0;function F(){D=0}function O(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function Y(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function $(A,S){const H=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,A,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function G(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Z(H,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function X(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Z(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function B(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){it(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const Q={[ao]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},rt={[qe]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},ft={[Ru]:i.NEVER,[Uu]:i.ALWAYS,[Cu]:i.LESS,[hh]:i.LEQUAL,[Pu]:i.EQUAL,[Iu]:i.GEQUAL,[Du]:i.GREATER,[Lu]:i.NOTEQUAL};function Ot(A,S){if(S.type===gn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mn||S.magFilter===aa||S.magFilter===ar||S.magFilter===Ai||S.minFilter===mn||S.minFilter===aa||S.minFilter===ar||S.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,rt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,rt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qe||S.minFilter!==ar&&S.minFilter!==Ai||S.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));const j=S.source;let tt=d.get(j);tt===void 0&&(tt={},d.set(j,tt));const K=Y(S);if(K!==A.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[K].usedTimes++;const wt=tt[A.__cacheKey];wt!==void 0&&(tt[A.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),A.__cacheKey=K,A.__webglTexture=tt[K].texture}return H}function Z(A,S,H){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const tt=jt(A,S),K=S.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+H);const wt=n.get(K);if(K.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const ut=Zt.getPrimaries(Zt.workingColorSpace),gt=S.colorSpace===$n?null:Zt.getPrimaries(S.colorSpace),$t=S.colorSpace===$n||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let et=v(S.image,!1,s.maxTextureSize);et=oe(S,et);const _t=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type);let Lt=x(S.internalFormat,_t,Pt,S.colorSpace,S.isVideoTexture);Ot(j,S);let xt;const qt=S.mipmaps,Bt=S.isVideoTexture!==!0,re=wt.__version===void 0||tt===!0,L=K.dataReady,lt=C(S,et);if(S.isDepthTexture)Lt=g(S.format===_s,S.type),re&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Lt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,_t,Pt,null));else if(S.isDataTexture)if(qt.length>0){Bt&&re&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,qt[0].width,qt[0].height);for(let q=0,J=qt.length;q<J;q++)xt=qt[q],Bt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,Pt,xt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,xt.width,xt.height,0,_t,Pt,xt.data);S.generateMipmaps=!1}else Bt?(re&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,et.width,et.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,_t,Pt,et.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,_t,Pt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Lt,qt[0].width,qt[0].height,et.depth);for(let q=0,J=qt.length;q<J;q++)if(xt=qt[q],S.format!==an)if(_t!==null)if(Bt){if(L)if(S.layerUpdates.size>0){const mt=Ac(xt.width,xt.height,S.format,S.type);for(const dt of S.layerUpdates){const Nt=xt.data.subarray(dt*mt/xt.data.BYTES_PER_ELEMENT,(dt+1)*mt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,dt,xt.width,xt.height,1,_t,Nt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,et.depth,_t,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Lt,xt.width,xt.height,et.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,xt.width,xt.height,et.depth,_t,Pt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Lt,xt.width,xt.height,et.depth,0,_t,Pt,xt.data)}else{Bt&&re&&e.texStorage2D(i.TEXTURE_2D,lt,Lt,qt[0].width,qt[0].height);for(let q=0,J=qt.length;q<J;q++)xt=qt[q],S.format!==an?_t!==null?Bt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt.width,xt.height,_t,Pt,xt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,xt.width,xt.height,0,_t,Pt,xt.data)}else if(S.isDataArrayTexture)if(Bt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Lt,et.width,et.height,et.depth),L)if(S.layerUpdates.size>0){const q=Ac(et.width,et.height,S.format,S.type);for(const J of S.layerUpdates){const mt=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,_t,Pt,mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Pt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,et.width,et.height,et.depth,0,_t,Pt,et.data);else if(S.isData3DTexture)Bt?(re&&e.texStorage3D(i.TEXTURE_3D,lt,Lt,et.width,et.height,et.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Pt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,et.width,et.height,et.depth,0,_t,Pt,et.data);else if(S.isFramebufferTexture){if(re)if(Bt)e.texStorage2D(i.TEXTURE_2D,lt,Lt,et.width,et.height);else{let q=et.width,J=et.height;for(let mt=0;mt<lt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Lt,q,J,0,_t,Pt,null),q>>=1,J>>=1}}else if(qt.length>0){if(Bt&&re){const q=Rt(qt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Lt,q.width,q.height)}for(let q=0,J=qt.length;q<J;q++)xt=qt[q],Bt?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t,Pt,xt):e.texImage2D(i.TEXTURE_2D,q,Lt,_t,Pt,xt);S.generateMipmaps=!1}else if(Bt){if(re){const q=Rt(et);e.texStorage2D(i.TEXTURE_2D,lt,Lt,q.width,q.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Pt,et)}else e.texImage2D(i.TEXTURE_2D,0,Lt,_t,Pt,et);p(S)&&f(j),wt.__version=K.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function it(A,S,H){if(S.image.length!==6)return;const j=jt(A,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const K=n.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const wt=Zt.getPrimaries(Zt.workingColorSpace),ut=S.colorSpace===$n?null:Zt.getPrimaries(S.colorSpace),gt=S.colorSpace===$n||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!$t&&!et?_t[J]=v(S.image[J],!0,s.maxCubemapSize):_t[J]=et?S.image[J].image:S.image[J],_t[J]=oe(S,_t[J]);const Pt=_t[0],Lt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),qt=x(S.internalFormat,Lt,xt,S.colorSpace),Bt=S.isVideoTexture!==!0,re=K.__version===void 0||j===!0,L=tt.dataReady;let lt=C(S,Pt);Ot(i.TEXTURE_CUBE_MAP,S);let q;if($t){Bt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,qt,Pt.width,Pt.height);for(let J=0;J<6;J++){q=_t[J].mipmaps;for(let mt=0;mt<q.length;mt++){const dt=q[mt];S.format!==an?Lt!==null?Bt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,qt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,dt.width,dt.height,Lt,xt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,qt,dt.width,dt.height,0,Lt,xt,dt.data)}}}else{if(q=S.mipmaps,Bt&&re){q.length>0&&lt++;const J=Rt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,qt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Lt,xt,_t[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,_t[J].width,_t[J].height,0,Lt,xt,_t[J].data);for(let mt=0;mt<q.length;mt++){const Nt=q[mt].image[J].image;Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Nt.width,Nt.height,Lt,xt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,qt,Nt.width,Nt.height,0,Lt,xt,Nt.data)}}else{Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,xt,_t[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,Lt,xt,_t[J]);for(let mt=0;mt<q.length;mt++){const dt=q[mt];Bt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Lt,xt,dt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,qt,Lt,xt,dt.image[J])}}}p(S)&&f(i.TEXTURE_CUBE_MAP),K.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function bt(A,S,H,j,tt,K){const wt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),gt=x(H.internalFormat,wt,ut,H.colorSpace),$t=n.get(S),et=n.get(H);if(et.__renderTarget=S,!$t.__hasExternalTextures){const _t=Math.max(1,S.width>>K),Pt=Math.max(1,S.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,gt,_t,Pt,S.depth,0,wt,ut,null):e.texImage2D(tt,K,gt,_t,Pt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,et.__webglTexture,0,Wt(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,et.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const j=S.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=g(S.stencilBuffer,tt),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Wt(S);Xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{const j=S.textures;for(let tt=0;tt<j.length;tt++){const K=j[tt],wt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),gt=x(K.internalFormat,wt,ut,K.colorSpace),$t=Wt(S);H&&Xt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,gt,S.width,S.height):Xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);const tt=j.__webglTexture,K=Wt(S);if(S.depthTexture.format===cs)Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===_s)Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function zt(A){const S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=j}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(S.__webglFramebuffer,A)}else if(H){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),ht(S.__webglDepthbuffer[j],A,!1);else{const tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ht(S.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(A,S,H){const j=n.get(A);S!==void 0&&bt(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&zt(A)}function fe(A){const S=A.texture,H=n.get(A),j=n.get(S);A.addEventListener("dispose",E);const tt=A.textures,K=A.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let gt=0;gt<S.mipmaps.length;gt++)H.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<S.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,gt=tt.length;ut<gt;ut++){const $t=n.get(tt[ut]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Xt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const gt=tt[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const $t=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),_t=x(gt.internalFormat,$t,et,gt.colorSpace,A.isXRRenderTarget===!0),Pt=Wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let ut=0;ut<6;ut++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)bt(H.__webglFramebuffer[ut][gt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else bt(H.__webglFramebuffer[ut],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,gt=tt.length;ut<gt;ut++){const $t=tt[ut],et=n.get($t);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Ot(i.TEXTURE_2D,$t),bt(H.__webglFramebuffer,A,$t,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),p($t)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Ot(ut,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)bt(H.__webglFramebuffer[gt],A,S,i.COLOR_ATTACHMENT0,ut,gt);else bt(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ut,0);p(S)&&f(ut),e.unbindTexture()}A.depthBuffer&&zt(A)}function Yt(A){const S=A.textures;for(let H=0,j=S.length;H<j;H++){const tt=S[H];if(p(tt)){const K=y(A),wt=n.get(tt).__webglTexture;e.bindTexture(K,wt),f(K),e.unbindTexture()}}}const ge=[],k=[];function Ye(A){if(A.samples>0){if(Xt(A)===!1){const S=A.textures,H=A.width,j=A.height;let tt=i.COLOR_BUFFER_BIT;const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),ut=S.length>1;if(ut)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const $t=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,tt,i.NEAREST),l===!0&&(ge.length=0,k.length=0,ge.push(i.COLOR_ATTACHMENT0+gt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ge.push(K),k.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const $t=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Wt(A){return Math.min(s.maxSamples,A.samples)}function Xt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ct(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function oe(A,S){const H=A.colorSpace,j=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==vs&&H!==$n&&(Zt.getTransfer(H)===ee?(j!==an||tt!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Vt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Xt}function B0(i,t){function e(n,s=$n){let r;const a=Zt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===an)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===Lr||n===Ir||n===Ur||n===zr)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===_o||n===xo||n===vo||n===Mo||n===yo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Po||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===Lo||n===Io||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class H0 extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xe extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`;class X0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:V0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q0 extends Ms{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,_=null;const v=new X0,p=e.getContextAttributes();let f=null,y=null;const x=[],g=[],C=new Ut;let T=null;const E=new je;E.viewport=new ie;const R=new je;R.viewport=new ie;const b=[E,R],M=new H0;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=x[Z];return it===void 0&&(it=new za,x[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=x[Z];return it===void 0&&(it=new za,x[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=x[Z];return it===void 0&&(it=new za,x[Z]=it),it.getHandSpace()};function O(Z){const it=g.indexOf(Z.inputSource);if(it===-1)return;const bt=x[it];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<x.length;Z++){const it=g[Z];it!==null&&(g[Z]=null,x[Z].disconnect(it))}D=null,F=null,v.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,y=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Di(m.framebufferWidth,m.framebufferHeight,{format:an,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,bt=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?_s:cs,bt=p.stencil?gs:Pi);const Dt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Di(d.textureWidth,d.textureHeight,{format:an,type:kn,depthTexture:new Sh(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Z){for(let it=0;it<Z.removed.length;it++){const bt=Z.removed[it],ht=g.indexOf(bt);ht>=0&&(g[ht]=null,x[ht].disconnect(bt))}for(let it=0;it<Z.added.length;it++){const bt=Z.added[it];let ht=g.indexOf(bt);if(ht===-1){for(let zt=0;zt<x.length;zt++)if(zt>=g.length){g.push(bt),ht=zt;break}else if(g[zt]===null){g[zt]=bt,ht=zt;break}if(ht===-1)break}const Dt=x[ht];Dt&&Dt.connect(bt)}}const G=new N,X=new N;function B(Z,it,bt){G.setFromMatrixPosition(it.matrixWorld),X.setFromMatrixPosition(bt.matrixWorld);const ht=G.distanceTo(X),Dt=it.projectionMatrix.elements,zt=bt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),fe=Dt[14]/(Dt[10]+1),Yt=(Dt[9]+1)/Dt[5],ge=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],Ye=(zt[8]+1)/zt[0],Wt=Vt*k,Xt=Vt*Ye,Ct=ht/(-k+Ye),oe=Ct*-k;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(oe),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Rt=Vt+Ct,A=fe+Ct,S=Wt-oe,H=Xt+(ht-oe),j=Yt*fe/A*Rt,tt=ge*fe/A*Rt;Z.projectionMatrix.makePerspective(S,H,j,tt,Rt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,bt=Z.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),M.near=R.near=E.near=it,M.far=R.far=E.far=bt,(D!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const ht=Z.parent,Dt=M.cameras;Q(M,ht);for(let zt=0;zt<Dt.length;zt++)Q(Dt[zt],ht);Dt.length===2?B(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),rt(Z,M,ht)};function rt(Z,it,bt){bt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=No*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ft=null;function Ot(Z,it){if(h=it.getViewerPose(c||a),_=it,h!==null){const bt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let ht=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let zt=0;zt<bt.length;zt++){const Vt=bt[zt];let fe=null;if(m!==null)fe=m.getViewport(Vt);else{const ge=u.getViewSubImage(d,Vt);fe=ge.viewport,zt===0&&(t.setRenderTargetTextures(y,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(y))}let Yt=b[zt];Yt===void 0&&(Yt=new je,Yt.layers.enable(zt),Yt.viewport=new ie,b[zt]=Yt),Yt.matrix.fromArray(Vt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Vt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(fe.x,fe.y,fe.width,fe.height),zt===0&&(M.matrix.copy(Yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(Yt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const zt=u.getDepthInformation(bt[0]);zt&&zt.isValid&&zt.texture&&v.init(t,zt,s.renderState)}}for(let bt=0;bt<x.length;bt++){const ht=g[bt],Dt=x[bt];ht!==null&&Dt!==void 0&&Dt.update(ht,it,c||a)}ft&&ft(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),_=null}const jt=new yh;jt.setAnimationLoop(Ot),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}}const _i=new vn,Y0=new se;function $0(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,xh(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,x,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,g)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,x):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===He&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===He&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=t.get(f),x=y.envMap,g=y.envMapRotation;x&&(p.envMap.value=x,_i.copy(g),_i.x*=-1,_i.y*=-1,_i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(_i)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,x){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=x*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===He&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const g=x.program;n.uniformBlockBinding(y,g)}function c(y,x){let g=s[y.id];g===void 0&&(_(y),g=h(y),s[y.id]=g,y.addEventListener("dispose",p));const C=x.program;n.updateUBOMapping(y,C);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){const x=u();y.__bindingPointIndex=x;const g=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,g),g}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],g=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,E=g.length;T<E;T++){const R=Array.isArray(g[T])?g[T]:[g[T]];for(let b=0,M=R.length;b<M;b++){const D=R[b];if(m(D,T,b,C)===!0){const F=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let $=0;$<O.length;$++){const G=O[$],X=v(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+Y,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,Y),Y+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,x,g,C){const T=y.value,E=x+"_"+g;if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:C[E]=T.clone(),!0;{const R=C[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function _(y){const x=y.uniforms;let g=0;const C=16;for(let E=0,R=x.length;E<R;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,D=b.length;M<D;M++){const F=b[M],O=Array.isArray(F.value)?F.value:[F.value];for(let Y=0,$=O.length;Y<$;Y++){const G=O[Y],X=v(G),B=g%C,Q=B%X.boundary,rt=B+Q;g+=Q,rt!==0&&C-rt<X.storage&&(g+=C-rt),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=X.storage}}}const T=g%C;return T>0&&(g+=C-T),y.__size=g,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const g=a.indexOf(x.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class K0{constructor(t={}){const{canvas:e=Nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,f=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Jn,this.toneMappingExposure=1;const g=this;let C=!1,T=0,E=0,R=null,b=-1,M=null;const D=new ie,F=new ie;let O=null;const Y=new Tt(0);let $=0,G=e.width,X=e.height,B=1,Q=null,rt=null;const ft=new ie(0,0,G,X),Ot=new ie(0,0,G,X);let jt=!1;const Z=new nl;let it=!1,bt=!1;const ht=new se,Dt=new se,zt=new N,Vt=new ie,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ge(){return R===null?B:1}let k=n;function Ye(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$o}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),k===null){const U="webgl2";if(k=Ye(U,w),k===null)throw Ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Xt,Ct,oe,Rt,A,S,H,j,tt,K,wt,ut,gt,$t,et,_t,Pt,Lt,xt,qt,Bt,re,L;function lt(){Wt=new em(k),Wt.init(),Bt=new B0(k,Wt),Xt=new Zp(k,Wt,t,Bt),Ct=new k0(k,Wt),Xt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),oe=new sm(k),Rt=new S0,A=new O0(k,Wt,Ct,Rt,Xt,Bt,oe),S=new jp(g),H=new tm(g),j=new uf(k),re=new Yp(k,j),tt=new nm(k,j,oe,re),K=new am(k,tt,j,oe),Lt=new rm(k,Xt,A),et=new Kp(Rt),wt=new y0(g,S,H,Wt,Xt,re,et),ut=new $0(g,Rt),gt=new w0,$t=new P0(Wt),Pt=new qp(g,S,H,Ct,K,m,l),_t=new z0(g,K,Xt),L=new Z0(k,oe,Xt,Ct),xt=new $p(k,Wt,oe),qt=new im(k,Wt,oe),oe.programs=wt.programs,g.capabilities=Xt,g.extensions=Wt,g.properties=Rt,g.renderLists=gt,g.shadowMap=_t,g.state=Ct,g.info=oe}lt();const q=new q0(g,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(G,X,!1))},this.getSize=function(w){return w.set(G,X)},this.setSize=function(w,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,X=U,e.width=Math.floor(w*B),e.height=Math.floor(U*B),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*B,X*B).floor()},this.setDrawingBufferSize=function(w,U,V){G=w,X=U,B=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,U,V,W){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,U,V,W),Ct.viewport(D.copy(ft).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,U,V,W){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,U,V,W),Ct.scissor(F.copy(Ot).multiplyScalar(B).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){Ct.setScissorTest(jt=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,U=!0,V=!0){let W=0;if(w){let z=!1;if(R!==null){const nt=R.texture.format;z=nt===el||nt===tl||nt===Qo}if(z){const nt=R.texture.type,pt=nt===kn||nt===Pi||nt===Ks||nt===gs||nt===Ko||nt===jo,Mt=Pt.getClearColor(),yt=Pt.getClearAlpha(),It=Mt.r,kt=Mt.g,St=Mt.b;pt?(_[0]=It,_[1]=kt,_[2]=St,_[3]=yt,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=It,v[1]=kt,v[2]=St,v[3]=yt,k.clearBufferiv(k.COLOR,0,v))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT),V&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),gt.dispose(),$t.dispose(),Rt.dispose(),S.dispose(),H.dispose(),K.dispose(),re.dispose(),L.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",bl),q.removeEventListener("sessionend",wl),ui.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=oe.autoReset,U=_t.enabled,V=_t.autoUpdate,W=_t.needsUpdate,z=_t.type;lt(),oe.autoReset=w,_t.enabled=U,_t.autoUpdate=V,_t.needsUpdate=W,_t.type=z}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){const U=w.target;U.removeEventListener("dispose",Nt),pe(U)}function pe(w){Re(w),Rt.remove(w)}function Re(w){const U=Rt.get(w).programs;U!==void 0&&(U.forEach(function(V){wt.releaseProgram(V)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,W,z,nt){U===null&&(U=fe);const pt=z.isMesh&&z.matrixWorld.determinant()<0,Mt=Yh(w,U,V,W,z);Ct.setMaterial(W,pt);let yt=V.index,It=1;if(W.wireframe===!0){if(yt=tt.getWireframeAttribute(V),yt===void 0)return;It=2}const kt=V.drawRange,St=V.attributes.position;let Kt=kt.start*It,ae=(kt.start+kt.count)*It;nt!==null&&(Kt=Math.max(Kt,nt.start*It),ae=Math.min(ae,(nt.start+nt.count)*It)),yt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,yt.count)):St!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,St.count));const le=ae-Kt;if(le<0||le===1/0)return;re.setup(z,W,Mt,V,yt);let ke,Jt=xt;if(yt!==null&&(ke=j.get(yt),Jt=qt,Jt.setIndex(ke)),z.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*ge()),Jt.setMode(k.LINES)):Jt.setMode(k.TRIANGLES);else if(z.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),Ct.setLineWidth(Et*ge()),z.isLineSegments?Jt.setMode(k.LINES):z.isLineLoop?Jt.setMode(k.LINE_LOOP):Jt.setMode(k.LINE_STRIP)}else z.isPoints?Jt.setMode(k.POINTS):z.isSprite&&Jt.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Et=z._multiDrawStarts,Sn=z._multiDrawCounts,Qt=z._multiDrawCount,en=yt?j.get(yt).bytesPerElement:1,Ni=Rt.get(W).currentProgram.getUniforms();for(let Ge=0;Ge<Qt;Ge++)Ni.setValue(k,"_gl_DrawID",Ge),Jt.render(Et[Ge]/en,Sn[Ge])}else if(z.isInstancedMesh)Jt.renderInstances(Kt,le,z.count);else if(V.isInstancedBufferGeometry){const Et=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Sn=Math.min(V.instanceCount,Et);Jt.renderInstances(Kt,le,Sn)}else Jt.render(Kt,le)};function te(w,U,V){w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=He,w.needsUpdate=!0,rr(w,U,V),w.side=si,w.needsUpdate=!0,rr(w,U,V),w.side=fn):rr(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),f=$t.get(V),f.init(U),x.push(f),V.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const W=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const nt=z.material;if(nt)if(Array.isArray(nt))for(let pt=0;pt<nt.length;pt++){const Mt=nt[pt];te(Mt,V,z),W.add(Mt)}else te(nt,V,z),W.add(nt)}),x.pop(),f=null,W},this.compileAsync=function(w,U,V=null){const W=this.compile(w,U,V);return new Promise(z=>{function nt(){if(W.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){z(w);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let tn=null;function yn(w){tn&&tn(w)}function bl(){ui.stop()}function wl(){ui.start()}const ui=new yh;ui.setAnimationLoop(yn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(w){tn=w,q.setAnimationLoop(w),w===null?ui.stop():ui.start()},q.addEventListener("sessionstart",bl),q.addEventListener("sessionend",wl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,U,R),f=$t.get(w,x.length),f.init(U),x.push(f),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),bt=this.localClippingEnabled,it=et.init(this.clippingPlanes,bt),p=gt.get(w,y.length),p.init(),y.push(p),q.enabled===!0&&q.isPresenting===!0){const nt=g.xr.getDepthSensingMesh();nt!==null&&ra(nt,U,-1/0,g.sortObjects)}ra(w,U,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(Q,rt),Yt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(p,w),this.info.render.frame++,it===!0&&et.beginShadows();const V=f.state.shadowsArray;_t.render(V,w,U),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,z=p.transmissive;if(f.setupLights(),U.isArrayCamera){const nt=U.cameras;if(z.length>0)for(let pt=0,Mt=nt.length;pt<Mt;pt++){const yt=nt[pt];Tl(W,z,w,yt)}Yt&&Pt.render(w);for(let pt=0,Mt=nt.length;pt<Mt;pt++){const yt=nt[pt];El(p,w,yt,yt.viewport)}}else z.length>0&&Tl(W,z,w,U),Yt&&Pt.render(w),El(p,w,U);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(g,w,U),re.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],it===!0&&et.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ra(w,U,V,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){W&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const pt=K.update(w),Mt=w.material;Mt.visible&&p.push(w,pt,Mt,V,Vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const pt=K.update(w),Mt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Vt.copy(pt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Mt)){const yt=pt.groups;for(let It=0,kt=yt.length;It<kt;It++){const St=yt[It],Kt=Mt[St.materialIndex];Kt&&Kt.visible&&p.push(w,pt,Kt,V,Vt.z,St)}}else Mt.visible&&p.push(w,pt,Mt,V,Vt.z,null)}}const nt=w.children;for(let pt=0,Mt=nt.length;pt<Mt;pt++)ra(nt[pt],U,V,W)}function El(w,U,V,W){const z=w.opaque,nt=w.transmissive,pt=w.transparent;f.setupLightsView(V),it===!0&&et.setGlobalState(g.clippingPlanes,V),W&&Ct.viewport(D.copy(W)),z.length>0&&sr(z,U,V),nt.length>0&&sr(nt,U,V),pt.length>0&&sr(pt,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Tl(w,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Di(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Qs:kn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[W.id],pt=W.viewport||D;nt.setSize(pt.z,pt.w);const Mt=g.getRenderTarget();g.setRenderTarget(nt),g.getClearColor(Y),$=g.getClearAlpha(),$<1&&g.setClearColor(16777215,.5),g.clear(),Yt&&Pt.render(V);const yt=g.toneMapping;g.toneMapping=Jn;const It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),it===!0&&et.setGlobalState(g.clippingPlanes,W),sr(w,V,W),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let St=0,Kt=U.length;St<Kt;St++){const ae=U[St],le=ae.object,ke=ae.geometry,Jt=ae.material,Et=ae.group;if(Jt.side===fn&&le.layers.test(W.layers)){const Sn=Jt.side;Jt.side=He,Jt.needsUpdate=!0,Al(le,V,W,ke,Jt,Et),Jt.side=Sn,Jt.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}g.setRenderTarget(Mt),g.setClearColor(Y,$),It!==void 0&&(W.viewport=It),g.toneMapping=yt}function sr(w,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let z=0,nt=w.length;z<nt;z++){const pt=w[z],Mt=pt.object,yt=pt.geometry,It=W===null?pt.material:W,kt=pt.group;Mt.layers.test(V.layers)&&Al(Mt,U,V,yt,It,kt)}}function Al(w,U,V,W,z,nt){w.onBeforeRender(g,U,V,W,z,nt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(g,U,V,W,w,nt),z.transparent===!0&&z.side===fn&&z.forceSinglePass===!1?(z.side=He,z.needsUpdate=!0,g.renderBufferDirect(V,U,W,z,w,nt),z.side=si,z.needsUpdate=!0,g.renderBufferDirect(V,U,W,z,w,nt),z.side=fn):g.renderBufferDirect(V,U,W,z,w,nt),w.onAfterRender(g,U,V,W,z,nt)}function rr(w,U,V){U.isScene!==!0&&(U=fe);const W=Rt.get(w),z=f.state.lights,nt=f.state.shadowsArray,pt=z.state.version,Mt=wt.getParameters(w,z.state,nt,U,V),yt=wt.getProgramCacheKey(Mt);let It=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?H:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Nt),It=new Map,W.programs=It);let kt=It.get(yt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===pt)return Cl(w,Mt),kt}else Mt.uniforms=wt.getUniforms(w),w.onBeforeCompile(Mt,g),kt=wt.acquireProgram(Mt,yt),It.set(yt,kt),W.uniforms=Mt.uniforms;const St=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=et.uniform),Cl(w,Mt),W.needsLights=Zh(w),W.lightsStateVersion=pt,W.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.directionalShadowMap.value=z.state.directionalShadowMap,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotShadowMap.value=z.state.spotShadowMap,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMap.value=z.state.pointShadowMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function Rl(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Cl(w,U){const V=Rt.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Yh(w,U,V,W,z){U.isScene!==!0&&(U=fe),A.resetTextureUnits();const nt=U.fog,pt=W.isMeshStandardMaterial?U.environment:null,Mt=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vs,yt=(W.isMeshStandardMaterial?H:S).get(W.envMap||pt),It=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let le=Jn;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=g.toneMapping);const ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Jt=ke!==void 0?ke.length:0,Et=Rt.get(W),Sn=f.state.lights;if(it===!0&&(bt===!0||w!==M)){const $e=w===M&&W.id===b;et.setState(W,w,$e)}let Qt=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Sn.state.version||Et.outputColorSpace!==Mt||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==yt||W.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==et.numPlanes||Et.numIntersection!==et.numIntersection)||Et.vertexAlphas!==It||Et.vertexTangents!==kt||Et.morphTargets!==St||Et.morphNormals!==Kt||Et.morphColors!==ae||Et.toneMapping!==le||Et.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Et.__version=W.version);let en=Et.currentProgram;Qt===!0&&(en=rr(W,U,z));let Ni=!1,Ge=!1,Ts=!1;const ce=en.getUniforms(),cn=Et.uniforms;if(Ct.useProgram(en.program)&&(Ni=!0,Ge=!0,Ts=!0),W.id!==b&&(b=W.id,Ge=!0),Ni||M!==w){Ct.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),Fu(ht),Ou(ht),ce.setValue(k,"projectionMatrix",ht)):ce.setValue(k,"projectionMatrix",w.projectionMatrix),ce.setValue(k,"viewMatrix",w.matrixWorldInverse);const On=ce.map.cameraPosition;On!==void 0&&On.setValue(k,zt.setFromMatrixPosition(w.matrixWorld)),Xt.logarithmicDepthBuffer&&ce.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ge=!0,Ts=!0)}if(z.isSkinnedMesh){ce.setOptional(k,z,"bindMatrix"),ce.setOptional(k,z,"bindMatrixInverse");const $e=z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ce.setValue(k,"boneTexture",$e.boneTexture,A))}z.isBatchedMesh&&(ce.setOptional(k,z,"batchingTexture"),ce.setValue(k,"batchingTexture",z._matricesTexture,A),ce.setOptional(k,z,"batchingIdTexture"),ce.setValue(k,"batchingIdTexture",z._indirectTexture,A),ce.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(k,"batchingColorTexture",z._colorsTexture,A));const As=V.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Lt.update(z,V,en),(Ge||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,ce.setValue(k,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(cn.envMap.value=yt,cn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),Ge&&(ce.setValue(k,"toneMappingExposure",g.toneMappingExposure),Et.needsLights&&$h(cn,Ts),nt&&W.fog===!0&&ut.refreshFogUniforms(cn,nt),ut.refreshMaterialUniforms(cn,W,B,X,f.state.transmissionRenderTarget[w.id]),kr.upload(k,Rl(Et),cn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(kr.upload(k,Rl(Et),cn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(k,"center",z.center),ce.setValue(k,"modelViewMatrix",z.modelViewMatrix),ce.setValue(k,"normalMatrix",z.normalMatrix),ce.setValue(k,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const $e=W.uniformsGroups;for(let On=0,Bn=$e.length;On<Bn;On++){const Pl=$e[On];L.update(Pl,en),L.bind(Pl,en)}}return en}function $h(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Zh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,V){Rt.get(w.texture).__webglTexture=U,Rt.get(w.depthTexture).__webglTexture=V;const W=Rt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const V=Rt.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){R=w,T=U,E=V;let W=!0,z=null,nt=!1,pt=!1;if(w){const yt=Rt.get(w);if(yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(k.FRAMEBUFFER,null),W=!1;else if(yt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(yt.__hasExternalTextures)A.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const St=w.depthTexture;if(yt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(pt=!0);const kt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?z=kt[U][V]:z=kt[U],nt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?z=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[V]:z=kt,D.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else D.copy(ft).multiplyScalar(B).floor(),F.copy(Ot).multiplyScalar(B).floor(),O=jt;if(Ct.bindFramebuffer(k.FRAMEBUFFER,z)&&W&&Ct.drawBuffers(w,z),Ct.viewport(D),Ct.scissor(F),Ct.setScissorTest(O),nt){const yt=Rt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,V)}else if(pt){const yt=Rt.get(w.texture),It=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,V||0,It)}b=-1},this.readRenderTargetPixels=function(w,U,V,W,z,nt,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){Ct.bindFramebuffer(k.FRAMEBUFFER,Mt);try{const yt=w.texture,It=yt.format,kt=yt.type;if(!Xt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&V>=0&&V<=w.height-z&&k.readPixels(U,V,W,z,Bt.convert(It),Bt.convert(kt),nt)}finally{const yt=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,W,z,nt,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){const yt=w.texture,It=yt.format,kt=yt.type;if(!Xt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-W&&V>=0&&V<=w.height-z){Ct.bindFramebuffer(k.FRAMEBUFFER,Mt);const St=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.bufferData(k.PIXEL_PACK_BUFFER,nt.byteLength,k.STREAM_READ),k.readPixels(U,V,W,z,Bt.convert(It),Bt.convert(kt),0);const Kt=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(k.FRAMEBUFFER,Kt);const ae=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ku(k,ae,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,St),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,nt),k.deleteBuffer(St),k.deleteSync(ae),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),z=Math.floor(w.image.width*W),nt=Math.floor(w.image.height*W),pt=U!==null?U.x:0,Mt=U!==null?U.y:0;A.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,pt,Mt,z,nt),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,W=null,z=0){w.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],U=arguments[2],z=arguments[3]||0,V=null);let nt,pt,Mt,yt,It,kt,St,Kt,ae;const le=w.isCompressedTexture?w.mipmaps[z]:w.image;V!==null?(nt=V.max.x-V.min.x,pt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,yt=V.min.x,It=V.min.y,kt=V.isBox3?V.min.z:0):(nt=le.width,pt=le.height,Mt=le.depth||1,yt=0,It=0,kt=0),W!==null?(St=W.x,Kt=W.y,ae=W.z):(St=0,Kt=0,ae=0);const ke=Bt.convert(U.format),Jt=Bt.convert(U.type);let Et;U.isData3DTexture?(A.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const Sn=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),en=k.getParameter(k.UNPACK_SKIP_PIXELS),Ni=k.getParameter(k.UNPACK_SKIP_ROWS),Ge=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,le.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,yt),k.pixelStorei(k.UNPACK_SKIP_ROWS,It),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const Ts=w.isDataArrayTexture||w.isData3DTexture,ce=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const cn=Rt.get(w),As=Rt.get(U),$e=Rt.get(cn.__renderTarget),On=Rt.get(As.__renderTarget);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,$e.__webglFramebuffer),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Bn=0;Bn<Mt;Bn++)Ts&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,z,kt+Bn),w.isDepthTexture?(ce&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,z,ae+Bn),k.blitFramebuffer(yt,It,nt,pt,St,Kt,nt,pt,k.DEPTH_BUFFER_BIT,k.NEAREST)):ce?k.copyTexSubImage3D(Et,z,St,Kt,ae+Bn,yt,It,nt,pt):k.copyTexSubImage2D(Et,z,St,Kt,ae+Bn,yt,It,nt,pt);Ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ce?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Et,z,St,Kt,ae,nt,pt,Mt,ke,Jt,le.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,z,St,Kt,ae,nt,pt,Mt,ke,le.data):k.texSubImage3D(Et,z,St,Kt,ae,nt,pt,Mt,ke,Jt,le):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,St,Kt,nt,pt,ke,Jt,le.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,St,Kt,le.width,le.height,ke,le.data):k.texSubImage2D(k.TEXTURE_2D,z,St,Kt,nt,pt,ke,Jt,le);k.pixelStorei(k.UNPACK_ROW_LENGTH,Sn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,en),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ni),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ge),z===0&&U.generateMipmaps&&k.generateMipmap(Et),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,W=null,z=0){return w.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],U=arguments[3],z=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,W,z)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Ct.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class rl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new rl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class j0 extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class J0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new N;class Gr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Gr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ta extends ys{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ji;const Ls=new N,Ji=new N,Qi=new N,ts=new Ut,Is=new Ut,Ah=new se,Ar=new N,Us=new N,Rr=new N,Rc=new Ut,Na=new Ut,Cc=new Ut;class al extends ve{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new J0(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new Gr(n,3,0,!1)),ji.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new Ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Ah.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Cr(Ar.set(-.5,-.5,0),Qi,a,Ji,s,r),Cr(Us.set(.5,-.5,0),Qi,a,Ji,s,r),Cr(Rr.set(.5,.5,0),Qi,a,Ji,s,r),Rc.set(0,0),Na.set(1,0),Cc.set(1,1);let o=t.ray.intersectTriangle(Ar,Us,Rr,!1,Ls);if(o===null&&(Cr(Us.set(-.5,.5,0),Qi,a,Ji,s,r),Na.set(0,1),o=t.ray.intersectTriangle(Ar,Rr,Us,!1,Ls),o===null))return;const l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:Je.getInterpolation(Ls,Ar,Us,Rr,Rc,Na,Cc,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(i,t,e,n,s,r){ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Is.x=r*ts.x-s*ts.y,Is.y=s*ts.x+r*ts.y):Is.copy(ts),i.copy(t),i.x+=Is.x,i.y+=Is.y,i.applyMatrix4(Ah)}class Q0 extends Ie{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new se,Dc=new se,Pr=[],Lc=new Ui,tg=new se,zs=new Gt,Ns=new er;class Mi extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Lc.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Ns.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Dc.multiplyMatrices(n,es),zs.matrixWorld=Dc,zs.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Q0(new Float32Array(s*this.count),s,this.count,Jo,gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ol extends Ie{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ll extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new N,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zi extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let _=0;const v=[],p=n/2;let f=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(m,2));function y(){const g=new N,C=new N;let T=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const b=[],M=R/r,D=M*(e-t)+t;for(let F=0;F<=s;F++){const O=F/s,Y=O*l+o,$=Math.sin(Y),G=Math.cos(Y);C.x=D*$,C.y=-M*n+p,C.z=D*G,u.push(C.x,C.y,C.z),g.set($,E,G).normalize(),d.push(g.x,g.y,g.z),m.push(O,1-M),b.push(_++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const M=v[b][R],D=v[b+1][R],F=v[b+1][R+1],O=v[b][R+1];(t>0||b!==0)&&(h.push(M,D,O),T+=3),(e>0||b!==r-1)&&(h.push(D,F,O),T+=3)}c.addGroup(f,T,0),f+=T}function x(g){const C=_,T=new Ut,E=new N;let R=0;const b=g===!0?t:e,M=g===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),_++;const D=_;for(let F=0;F<=s;F++){const Y=F/s*l+o,$=Math.cos(Y),G=Math.sin(Y);E.x=b*G,E.y=p*M,E.z=b*$,u.push(E.x,E.y,E.z),d.push(0,M,0),T.x=$*.5+.5,T.y=G*.5*M+.5,m.push(T.x,T.y),_++}for(let F=0;F<s;F++){const O=C+F,Y=D+F;g===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),R+=3}c.addGroup(f,R,g===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class li extends zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new li(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nr extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new N,g=new N,C=new N;for(let T=0;T<e.length;T+=3)m(e[T+0],x),m(e[T+1],g),m(e[T+2],C),l(x,g,C,y)}function l(y,x,g,C){const T=C+1,E=[];for(let R=0;R<=T;R++){E[R]=[];const b=y.clone().lerp(g,R/T),M=x.clone().lerp(g,R/T),D=T-R;for(let F=0;F<=D;F++)F===0&&R===T?E[R][F]=b:E[R][F]=b.clone().lerp(M,F/D)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){const M=Math.floor(b/2);b%2===0?(d(E[R][M+1]),d(E[R+1][M]),d(E[R][M])):(d(E[R][M+1]),d(E[R+1][M+1]),d(E[R+1][M]))}}function c(y){const x=new N;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(y),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function h(){const y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const g=p(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(g,1-C)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){const x=a[y+0],g=a[y+2],C=a[y+4],T=Math.max(x,g,C),E=Math.min(x,g,C);T>.9&&E<.1&&(x<.2&&(a[y+0]+=1),g<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,x){const g=y*3;x.x=t[g+0],x.y=t[g+1],x.z=t[g+2]}function _(){const y=new N,x=new N,g=new N,C=new N,T=new Ut,E=new Ut,R=new Ut;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),C.copy(y).add(x).add(g).divideScalar(3);const D=p(C);v(T,M+0,y,D),v(E,M+2,x,D),v(R,M+4,g,D)}}function v(y,x,g,C){C<0&&y.x===1&&(a[x]=y.x-1),g.x===0&&g.z===0&&(a[x]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.vertices,t.indices,t.radius,t.details)}}class cl extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class hl extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hl(t.radius,t.detail)}}class ul extends nr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ul(t.radius,t.detail)}}class fl extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,m=new N,_=new Ut;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const f=r+p/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let v=0;v<s;v++){const p=v*(n+1);for(let f=0;f<n;f++){const y=f+p,x=y,g=y+n+1,C=y+n+2,T=y+1;o.push(x,g,T),o.push(g,C,T)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mn extends ys{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class eg extends dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new se,Ic=new N,Uc=new N;class Rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ic.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ic),Uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uc),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zc=new se,ks=new N,Fa=new N;class ng extends Rh{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),Fa.copy(n.position),Fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fa),n.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc)}}class ig extends dl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sg extends Rh{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rg extends dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new sg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);class ag{ctx=null;master=null;music=null;wanted=!1;started=!1;timer=0;night=!1;step=0;last=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.8,this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=0,this.music.connect(this.master)}this.ctx.state==="suspended"&&this.ctx.resume(),this.wanted=!0,this.music&&(this.music.gain.value=.22),this.started=!0}setNight(t){this.night=t}suspendIfHidden(){this.ctx&&(document.hidden?this.ctx.suspend():this.wanted&&this.ctx.resume())}update(t){if(!this.started||!this.ctx||!this.music||(this.timer-=t,this.timer>0))return;this.timer=this.night?.55:.72;const e=this.night?[98,116,130,146,174]:[262,294,330,392,440],n=e[this.step%e.length];this.step++,this.tone(n,this.night?.5:.42,this.night?"sine":"triangle",this.night?.03:.018,this.music)}play(t){if(!this.ctx||!this.master||!this.wanted)return;const e=this.ctx.currentTime;e-this.last<.03&&(t==="shoot"||t==="hit")||(this.last=e,t==="shoot"?this.blip(520,180,.06,"triangle",.05):t==="hit"?this.noise(.05,.04,900):t==="coin"?(this.tone(880,.07,"sine",.05,this.master),this.tone(1320,.09,"sine",.04,this.master,.05)):t==="build"?this.sweep(180,640,.22,.07):t==="night"?this.sweep(220,90,.45,.08,"sawtooth"):t==="dawn"?(this.tone(523,.12,"triangle",.05,this.master),this.tone(659,.14,"triangle",.045,this.master,.08),this.tone(784,.2,"triangle",.04,this.master,.16)):t==="skill"?this.sweep(300,900,.18,.06):t==="slam"?(this.tone(70,.22,"sine",.09,this.master),this.noise(.18,.06,120)):t==="boom"?this.noise(.12,.07,400):t==="win"?[523,659,784,1046].forEach((n,s)=>this.tone(n,.18,"triangle",.05,this.master,s*.1)):t==="lose"?this.sweep(300,80,.5,.07,"sawtooth"):t==="ui"&&this.tone(640,.04,"square",.03,this.master))}blip(t,e,n,s,r){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,this.ctx.currentTime),a.frequency.exponentialRampToValueAtTime(Math.max(40,e),this.ctx.currentTime+n),o.gain.setValueAtTime(r,this.ctx.currentTime),o.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+n),a.connect(o),o.connect(this.master),a.start(),a.stop(this.ctx.currentTime+n+.02)}tone(t,e,n,s,r,a=0){if(!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.value=t,c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c),c.connect(r),l.start(o),l.stop(o+e+.02)}sweep(t,e,n,s,r="triangle"){this.blip(t,e,n,r,s)}noise(t,e,n){if(!this.ctx||!this.master)return;const s=Math.floor(this.ctx.sampleRate*t),r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n,l.Q.value=.7;const c=this.ctx.createGain();c.gain.setValueAtTime(e,this.ctx.currentTime),c.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+t),o.connect(l),l.connect(c),c.connect(this.master),o.start()}}function og(i){return{x:Math.cos(i),z:-Math.sin(i)}}function Oa(i,t,e,n){const s=og(e),r=s.x*n*.5,a=s.z*n*.5;return[{x:i-r,z:t-a},{x:i+r,z:t+a}]}function yi(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-6;let c=((i-e)*a+(t-n)*o)/l;c=Math.max(0,Math.min(1,c));const h=e+a*c,u=n+o*c;return{d:Math.hypot(i-h,t-u),cx:h,cz:u,t:c}}function Ch(i,t,e){let n=1e9;for(let s=0;s<e.length-1;s++){const r=e[s],a=e[s+1];n=Math.min(n,yi(i,t,r.x,r.z,a.x,a.z).d)}return e.length===1&&(n=Math.hypot(i-e[0].x,t-e[0].z)),n}function ea(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ba(i,t,e){return Math.max(t,Math.min(e,i))}function lg(i,t){const e=Math.hypot(i,t)||1,n=-t/e,s=i/e;return Math.atan2(-s,n)}const hn={spanX:40,spanZ:30};function me(i,t,e,n,s,r,a,o=!0){return{id:i,kind:"wall",x:t,z:e,rot:lg(n,s),len:r,cost:a,gate:o}}function st(i,t,e,n,s={}){return{id:i,kind:t,x:e,z:n,rot:s.rot??0,len:s.len??1.6,cost:s.cost??0,hero:s.hero,gate:s.gate}}function P(i,t,e,n=0,s=.78){return{path:i,type:t,count:e,delay:n,gap:s}}const ti=[{id:1,name:"溪谷新村",blurb:"东边一条土路。先把墙和塔立上，再自己射。",biome:"valley",nights:6,startGold:2,seed:11,...hn,castle:{x:-5,z:0},hills:[{x:-14,z:-7,r:7.2,h:2.5},{x:-13,z:7.5,r:5.2,h:1.7},{x:15.5,z:-8,r:4.2,h:1.5}],rivers:[{points:[{x:7,z:-16},{x:10,z:-4},{x:14,z:5},{x:11,z:16}],width:2.05}],pads:[st("c","castle",-5,0,{len:2.4}),st("h1","house",-8.3,-3.3),st("h2","house",-8.2,3.5),me("w1",2.5,.35,-5,-.4,7.2,4),st("t1","tower",-.6,-2.5,{cost:3}),st("b1","barracks",-2.4,4.5)],paths:[{id:"e",points:[{x:11.8,z:.7},{x:6.5,z:.75},{x:2.5,z:.35},{x:-1,z:0},{x:-5,z:0}]}],waves:[[P("e","barrel",6,.4,1.05)],[P("e","barrel",8,0,.8)],[P("e","barrel",11,0,.7)],[P("e","barrel",8,0,.72),P("e","barrel",8,6,.7)],[P("e","barrel",14,0,.62)],[P("e","barrel",10,0,.6),P("e","barrel",10,5,.58)]]},{id:2,name:"双河草甸",blurb:"南北两道渡口。投矛手会站在河对岸丢枪。",biome:"meadow",nights:7,startGold:8,seed:22,...hn,castle:{x:-5,z:0},hills:[{x:-15,z:-8,r:5,h:1.6},{x:-14,z:9,r:4.5,h:1.4},{x:15,z:11,r:4,h:1.3}],rivers:[{points:[{x:-18,z:-6.6},{x:0,z:-7.3},{x:18,z:-6.2}],width:1.65},{points:[{x:-18,z:6.6},{x:0,z:7.3},{x:18,z:6.2}],width:1.65}],bridges:[{x1:3,z1:-9.2,x2:3,z2:-4.2,w:1.35},{x1:3,z1:4.2,x2:3,z2:9.2,w:1.35}],pads:[st("c","castle",-5,0,{len:2.4}),st("h1","house",-8.4,-2.6),st("h2","house",-8.3,2.8),st("h3","house",-2.6,-4.4),me("wn",3,-6.6,0,6,5.4,3),me("ws",3,6.6,0,-6,5.4,3),st("t1","tower",-.2,-3.3),st("t2","tower",-.2,3.5),st("b1","barracks",-6.4,5)],paths:[{id:"n",points:[{x:3,z:-14},{x:3,z:-6.6},{x:.2,z:-2.2},{x:-5,z:0}]},{id:"s",points:[{x:3,z:14},{x:3,z:6.6},{x:.2,z:2.2},{x:-5,z:0}]}],waves:[[P("n","barrel",5),P("s","barrel",4,2)],[P("n","barrel",7),P("s","barrel",6,2)],[P("n","barrel",6),P("s","thrower",4,1.5),P("n","thrower",3,4)],[P("n","barrel",8),P("s","barrel",8,2)],[P("n","thrower",6),P("s","barrel",8,1),P("s","thrower",4,4)],[P("n","barrel",10),P("s","barrel",8,2),P("n","thrower",4,3)],[P("n","barrel",10),P("s","barrel",10,1.5),P("n","thrower",5,3),P("s","thrower",5,4)]]},{id:3,name:"风车丘陵",blurb:"主城在坡上。第三夜起，蝙蝠会飞过城墙。",biome:"hills",nights:7,startGold:9,seed:33,...hn,castle:{x:-1.2,z:.2},hills:[{x:-1,z:0,r:7.4,h:1.85},{x:-14,z:-8,r:5,h:1.8},{x:14,z:10,r:4.5,h:1.4}],rivers:[{points:[{x:-18,z:11},{x:-6,z:12},{x:8,z:13}],width:1.4}],pads:[st("c","castle",-1.2,.2,{len:2.4}),st("h1","house",-7.2,1.2),st("h2","house",-6.6,-3.6),st("m1","mill",-8.6,-1.2),st("f1","field",-10.4,1.6),st("f2","field",-10.2,-3.4),me("w1",4.2,.5,-5,-.2,6.4,4),st("t1","tower",1.6,-2.6),st("t2","tower",1.4,3),st("b1","barracks",-4.6,3.6)],paths:[{id:"e",points:[{x:16,z:.8},{x:8,z:.7},{x:4.2,z:.5},{x:-1.2,z:.2}]},{id:"ne",points:[{x:12,z:-12},{x:6,z:-6},{x:2,z:-2.2},{x:-1.2,z:.2}]},{id:"se",points:[{x:12,z:12},{x:6,z:6.5},{x:2,z:2.4},{x:-1.2,z:.2}]}],waves:[[P("e","barrel",7)],[P("e","barrel",6),P("ne","barrel",5,2)],[P("e","barrel",6),P("ne","bat",4,1.2,.9),P("se","thrower",3,3)],[P("e","barrel",8),P("se","bat",5,2),P("ne","barrel",5,3)],[P("ne","bat",6),P("se","bat",5,1.5),P("e","barrel",8,2)],[P("e","thrower",6),P("ne","bat",6,1),P("se","barrel",8,2)],[P("e","barrel",10),P("ne","bat",7,1),P("se","bat",6,2),P("e","thrower",4,4)]]},{id:4,name:"赤砂隘口",blurb:"两处窄口。攻城车专门砸墙，骑士能冲上去。",biome:"desert",nights:8,startGold:10,seed:44,...hn,castle:{x:-5.2,z:0},hills:[{x:2,z:-8.5,r:4.2,h:2.3},{x:9,z:-9,r:3.4,h:2},{x:8,z:8.6,r:4.2,h:2.4},{x:1,z:9,r:3.2,h:1.8},{x:-14,z:-6,r:4,h:1.6}],rivers:[],pads:[st("c","castle",-5.2,0,{len:2.4}),st("h1","house",-8.6,-2.8),st("h2","house",-8.5,3),st("m1","mill",-11,.2),st("f1","field",-11.2,3.2),me("wn",6.5,-3.3,-6,.2,5.6,4),me("ws",6.5,4.5,-6,-.2,5.6,4),st("t1","tower",2.2,-2.2),st("t2","tower",2.2,3.2),st("b1","barracks",-2.4,4.6)],paths:[{id:"n",points:[{x:16,z:-3.2},{x:6.5,z:-3.3},{x:1,z:-1.4},{x:-5.2,z:0}]},{id:"s",points:[{x:16,z:4.6},{x:6.5,z:4.5},{x:1,z:1.6},{x:-5.2,z:0}]}],waves:[[P("n","barrel",6),P("s","barrel",5,2)],[P("n","barrel",7),P("s","thrower",4,1.5)],[P("n","barrel",6),P("s","siege",1,2,1),P("n","thrower",4,3)],[P("n","siege",1,0,1),P("s","barrel",8,1),P("n","barrel",6,2)],[P("s","siege",1),P("n","siege",1,3,1),P("n","thrower",5,1),P("s","thrower",4,2)],[P("n","barrel",10),P("s","barrel",8,2),P("n","siege",1,4,1)],[P("n","siege",2,0,2.2),P("s","siege",1,2,1),P("n","thrower",6,1),P("s","barrel",8,3)],[P("n","barrel",10),P("s","barrel",10,1),P("n","siege",2,3,2),P("s","thrower",6,2)]]},{id:5,name:"雪湖冻原",blurb:"湖面结着冰。只堵岸边的话，会有人从冰上绕到后面。",biome:"snow",nights:8,startGold:10,seed:55,...hn,castle:{x:-6,z:0},hills:[{x:-14,z:-8,r:5.5,h:1.8},{x:-13,z:9,r:4.5,h:1.5},{x:15,z:-10,r:4,h:1.4}],rivers:[],ice:[{x:4.5,z:.4,rx:7.2,rz:5.2}],pads:[st("c","castle",-6,0,{len:2.4}),st("h1","house",-9.2,-3),st("h2","house",-9.2,3.2),st("m1","mill",-12,.2),st("f1","field",-9.4,-5.4),st("f2","field",-9.6,5.6),me("wn",2,-7.2,-4,2,5.5,4),me("ws",2.2,7.4,-4,-2,5.5,4),st("t1","tower",-2.2,-3.6),st("t2","tower",-2.2,3.8),st("b1","barracks",-3.4,.2)],paths:[{id:"ice",points:[{x:15,z:.4},{x:4.5,z:.4},{x:-2,z:.2},{x:-6,z:0}]},{id:"n",points:[{x:14,z:-11},{x:6,z:-8.2},{x:2,z:-7.2},{x:-3,z:-3},{x:-6,z:0}]},{id:"s",points:[{x:13,z:11},{x:5,z:8.4},{x:2.2,z:7.4},{x:-3,z:3.2},{x:-6,z:0}]}],waves:[[P("n","barrel",6),P("s","barrel",5,2)],[P("ice","barrel",7),P("n","thrower",3,2)],[P("n","barrel",6),P("s","barrel",6,1.5),P("ice","thrower",4,3)],[P("ice","barrel",8),P("n","troll",1,2,1),P("s","thrower",4,3)],[P("n","barrel",8),P("s","troll",1,2,1),P("ice","barrel",6,3)],[P("ice","troll",2,0,2),P("n","thrower",5,1),P("s","barrel",6,2)],[P("n","troll",1),P("s","troll",1,2,1),P("ice","barrel",10,1),P("n","thrower",4,3)],[P("ice","boss",1,1.2,1),P("n","barrel",8,0),P("s","barrel",8,1.5),P("ice","thrower",4,4)]]},{id:6,name:"断桥峡",blurb:"地面敌人只能过四座桥。火矢手能一次烧一队。",biome:"canyon",nights:8,startGold:11,seed:66,...hn,castle:{x:-6,z:0},hills:[{x:-15,z:-7,r:5,h:2.4},{x:-14,z:8,r:4.5,h:2.2},{x:15,z:-9,r:4,h:2.6},{x:14,z:9,r:4,h:2.5}],rivers:[{points:[{x:3.2,z:-16},{x:4,z:0},{x:3.2,z:16}],width:1.7}],bridges:[{x1:.6,z1:-7.2,x2:7.2,z2:-7.2,w:1.15},{x1:.6,z1:-2.4,x2:7.2,z2:-2.4,w:1.15},{x1:.6,z1:2.4,x2:7.2,z2:2.4,w:1.15},{x1:.6,z1:7.2,x2:7.2,z2:7.2,w:1.15}],pads:[st("c","castle",-6,0,{len:2.4}),st("h1","house",-9.2,-2.8),st("h2","house",-9.2,3),st("m1","mill",-12,.1),me("wa",3.6,-7.2,-4,0,4.2,3),me("wb",3.6,-2.4,-4,0,4.2,3),me("wc",3.6,2.4,-4,0,4.2,3),me("wd",3.6,7.2,-4,0,4.2,3),st("t1","tower",-1.2,-4.6),st("t2","tower",-1.2,4.8),st("b1","barracks",-3.4,-3.6),st("b2","barracks",-3.2,4.2)],paths:[{id:"a",points:[{x:15,z:-7.2},{x:3.6,z:-7.2},{x:-1,z:-3},{x:-6,z:0}]},{id:"b",points:[{x:15,z:-2.4},{x:3.6,z:-2.4},{x:-1.5,z:-1},{x:-6,z:0}]},{id:"c",points:[{x:15,z:2.4},{x:3.6,z:2.4},{x:-1.5,z:1},{x:-6,z:0}]},{id:"d",points:[{x:15,z:7.2},{x:3.6,z:7.2},{x:-1,z:3},{x:-6,z:0}]}],waves:[[P("b","barrel",6),P("c","barrel",5,2)],[P("a","barrel",5),P("d","barrel",5,1.5),P("b","thrower",3,3)],[P("b","bat",4),P("c","barrel",6,1),P("a","thrower",3,2)],[P("a","siege",1),P("d","siege",1,2,1),P("b","barrel",6,1),P("c","bat",4,2)],[P("a","barrel",6),P("b","bat",5,1),P("c","bat",5,1.4),P("d","thrower",4,2)],[P("b","siege",1),P("c","siege",1,2,1),P("a","bat",5,.5),P("d","barrel",7,2)],[P("a","barrel",7),P("b","barrel",6,1),P("c","bat",6,.6),P("d","siege",1,3,1)],[P("a","siege",1),P("b","bat",6,.4),P("c","bat",6,.8),P("d","siege",1,2,1),P("b","barrel",6,3)]]},{id:7,name:"雨夜沼泽",blurb:"泥地拖慢所有人的脚。软泥死了会裂成两团。",biome:"swamp",nights:9,startGold:12,mud:!0,seed:77,...hn,castle:{x:-1.5,z:0},hills:[{x:-14,z:-9,r:4,h:1.1},{x:14,z:10,r:4,h:1.1}],rivers:[{points:[{x:-16,z:-12},{x:-8,z:-10},{x:2,z:-12}],width:1.3},{points:[{x:6,z:12},{x:12,z:8},{x:16,z:2}],width:1.2}],pads:[st("c","castle",-1.5,0,{len:2.4}),st("h1","house",-5.2,-2.6),st("h2","house",-5.2,2.8),st("m1","mill",-7.6,.1),st("f1","field",-7.8,3.2),me("wn",-1.2,-5.2,0,5,5.2,4),me("we",4.6,.2,-5,0,5.4,4),me("ws",-1.4,5.4,0,-5,5.2,4),st("t1","tower",1.6,-3.2),st("t2","tower",1.6,3.4),st("b1","barracks",-4.2,-5),st("b2","barracks",-4.2,5.2)],paths:[{id:"n",points:[{x:-1,z:-14},{x:-1.2,z:-5.2},{x:-1.5,z:0}]},{id:"e",points:[{x:16,z:.4},{x:4.6,z:.2},{x:-1.5,z:0}]},{id:"s",points:[{x:-1,z:14},{x:-1.4,z:5.4},{x:-1.5,z:0}]},{id:"w",points:[{x:-16,z:-.4},{x:-8,z:-.2},{x:-1.5,z:0}]}],waves:[[P("e","barrel",7),P("n","barrel",4,2)],[P("e","slime",3,0,1.1),P("s","barrel",6,2)],[P("n","slime",3),P("s","slime",3,1.6),P("e","thrower",4,2)],[P("w","barrel",6),P("e","slime",4,1),P("n","bat",4,2)],[P("e","slime",4),P("w","slime",3,1.4),P("s","thrower",4,2),P("n","barrel",6,3)],[P("n","bat",5),P("s","bat",5,1),P("e","slime",4,2),P("w","barrel",6,2)],[P("e","slime",5),P("w","slime",4,1),P("n","thrower",5,2),P("s","barrel",7,2)],[P("n","slime",4),P("s","slime",4,1),P("e","bat",6,.5),P("w","bat",5,1.2)],[P("e","slime",5),P("w","slime",4,1),P("n","bat",6,.4),P("s","bat",6,.8),P("e","thrower",5,3)]]},{id:8,name:"群岛栈桥",blurb:"岛和岛之间只有栈桥。石魔像适合堵在桥头。",biome:"isles",nights:9,startGold:12,seed:88,...hn,castle:{x:-3,z:0},hills:[{x:-3,z:0,r:4.6,h:.45}],rivers:[],islands:[{x:-3,z:0,r:5.4},{x:1.2,z:-8.2,r:3.5},{x:8.4,z:1.2,r:3.7},{x:.6,z:8.2,r:3.3}],bridges:[{x1:-1.2,z1:-3.6,x2:.6,z2:-6.2,w:1.15},{x1:1.2,z1:.4,x2:5.6,z2:.8,w:1.15},{x1:-1.4,z1:3.4,x2:-.2,z2:6.2,w:1.15}],pads:[st("c","castle",-3,0,{len:2.2}),st("h1","house",-5.2,-1.8),st("m1","mill",-5.4,1.8),me("wn",-.2,-5,1.2,-2.4,3.6,3),me("we",3.2,.6,-4,-.3,3.8,3),st("t1","tower",-1.2,-2.2),st("t2","tower",-1,2.4),st("b1","barracks",-4.6,-3.6),st("gh","barracks",-.8,3.4,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:14,z:1.4},{x:8.4,z:1.2},{x:3.2,z:.6},{x:-3,z:0}]},{id:"n",points:[{x:4,z:-13},{x:1.2,z:-8.2},{x:-.2,z:-5},{x:-3,z:0}]},{id:"s",points:[{x:2,z:13},{x:.6,z:8.2},{x:-.6,z:4.6},{x:-3,z:0}]}],waves:[[P("e","barrel",7),P("n","barrel",4,2)],[P("e","thrower",4),P("s","barrel",6,1.5)],[P("e","bat",5),P("n","slime",3,1.4),P("s","barrel",5,2)],[P("n","bat",5),P("s","bat",4,1),P("e","siege",1,2,1)],[P("e","slime",4),P("n","troll",1,1.5,1),P("s","thrower",4,2)],[P("e","bat",6),P("s","slime",4,1),P("n","barrel",7,2)],[P("e","siege",1),P("n","bat",6,.6),P("s","bat",5,1),P("e","slime",3,3)],[P("n","troll",1),P("s","troll",1,2.2,1),P("e","bat",6,.4),P("e","barrel",6,2)],[P("e","siege",1),P("n","slime",4,.8),P("s","bat",6,.4),P("e","troll",1,3,1),P("n","thrower",4,2)]]},{id:9,name:"暮色王陵",blurb:"敌人顺着墓圈绕进来。法师会在圈上招木桶兵。",biome:"tomb",nights:9,startGold:13,seed:99,...hn,castle:{x:0,z:0},hills:[{x:-14,z:0,r:4,h:1.3},{x:14,z:-8,r:3.5,h:1.2},{x:12,z:9,r:3.2,h:1.1}],rivers:[],pads:[st("c","castle",0,0,{len:2.4}),st("h1","house",-2.6,-2.4),st("h2","house",2.6,-2.4),st("m1","mill",-2.6,2.5),st("f1","field",2.7,2.6),me("we",6.2,.2,-4,0,4.6,4),me("ww",-6.4,0,4,0,4.6,4),st("t1","tower",3.2,3.3),st("t2","tower",-3.3,-3.4),st("b1","barracks",.1,4.2),st("b2","barracks",.1,-4.3)],paths:[{id:"cw",points:[{x:14,z:-1},{x:8,z:-8.2},{x:-4,z:-9},{x:-11,z:-1},{x:-6.4,z:0},{x:0,z:0}]},{id:"in",points:[{x:14,z:1.2},{x:6.2,z:.2},{x:0,z:0}]},{id:"ccw",points:[{x:13,z:3},{x:8,z:8.4},{x:-3,z:9.2},{x:-10,z:2},{x:-6.4,z:.4},{x:0,z:0}]}],waves:[[P("in","barrel",8)],[P("cw","barrel",7),P("in","thrower",4,2)],[P("ccw","barrel",6),P("in","necro",1,1.5,1),P("cw","thrower",3,3)],[P("cw","necro",1),P("ccw","barrel",8,1),P("in","bat",4,2)],[P("in","barrel",8),P("cw","necro",2,2,2.4),P("ccw","thrower",4,1)],[P("cw","bat",5),P("ccw","bat",5,1),P("in","necro",2,2,2)],[P("cw","troll",1),P("ccw","slime",4,1.2),P("in","necro",2,.6,2),P("in","barrel",6,3)],[P("cw","necro",2,0,2.2),P("ccw","necro",2,1.5,2.2),P("in","bat",6,.4),P("in","troll",1,4,1)],[P("in","boss",1,1.4,1),P("cw","necro",2,0,2),P("ccw","barrel",8,1),P("in","bat",5,3)]]},{id:10,name:"暮守王城",blurb:"桥、高地、河岸一起开。第十夜，暮蚀巨像分三段打过来。",biome:"capital",nights:10,startGold:14,seed:1010,...hn,castle:{x:-4,z:0},hills:[{x:-2,z:-7.2,r:5.2,h:1.7},{x:-14,z:6,r:4.5,h:1.6},{x:15,z:-9,r:4,h:1.5}],rivers:[{points:[{x:8.2,z:-16},{x:9,z:0},{x:7.6,z:16}],width:1.85}],bridges:[{x1:5.2,z1:.2,x2:12.4,z2:.3,w:1.4}],pads:[st("c","castle",-4,0,{len:2.6}),st("h1","house",-7.4,-3.4),st("h2","house",-7.6,3.2),st("m1","mill",-10.4,-.6),st("f1","field",-10.6,2.4),st("f2","field",-11.6,-3.2),me("we",6.6,.25,-5,0,5.2,4),me("wn",.4,-5.6,-3,3,5,4),me("ws",1.2,6.2,-4,-2,5,4),st("t1","tower",-1.6,-4.2),st("t2","tower",2.4,-1.6),st("t3","tower",2.2,3.4),st("b1","barracks",-6.2,-5.4),st("b2","barracks",-1.2,4.6),st("gh","barracks",-1.4,-1.2,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:16,z:.4},{x:9,z:.3},{x:6.6,z:.25},{x:1,z:0},{x:-4,z:0}]},{id:"n",points:[{x:12,z:-12},{x:4,z:-8},{x:.4,z:-5.6},{x:-2,z:-2},{x:-4,z:0}]},{id:"s",points:[{x:14,z:11},{x:6,z:8},{x:1.2,z:6.2},{x:-2,z:2.4},{x:-4,z:0}]}],waves:[[P("e","barrel",8),P("n","barrel",4,2)],[P("e","barrel",7),P("s","thrower",4,1.5),P("n","barrel",5,3)],[P("e","bat",5),P("n","slime",3,1.2),P("s","barrel",6,2)],[P("e","siege",1),P("n","barrel",7,1),P("s","bat",4,2)],[P("n","troll",1),P("s","slime",4,1),P("e","thrower",5,2),P("e","barrel",6,3)],[P("e","siege",1),P("s","siege",1,2.4,1),P("n","bat",6,.5),P("e","necro",1,3,1)],[P("n","slime",4),P("s","slime",4,1),P("e","bat",6,.4),P("n","thrower",4,2)],[P("e","troll",1),P("n","troll",1,2,1),P("s","necro",2,1,2),P("e","barrel",8,3)],[P("e","siege",2,0,2.2),P("n","bat",7,.4),P("s","bat",6,.8),P("e","necro",2,2,2)],[P("e","boss",1,2,1),P("n","bat",6,.2),P("s","slime",4,1),P("e","siege",1,6,1),P("n","necro",1,4,1)]]}],cg={5:{name:"冰湖巨魔",hp:460,phases:2},9:{name:"王陵守卫",hp:620,phases:2},10:{name:"暮蚀巨像",hp:980,phases:3}};for(const i of ti){const t=cg[i.id];if(t)for(const e of i.waves[i.waves.length-1])e.type==="boss"&&(e.boss=t)}function js(i){const t=ti.find(e=>e.id===i);if(!t)throw new Error("missing level "+i);return t}function hg(){return new URLSearchParams(location.search).get("_dw_locale")==="en"?"en":"zh"}const ug={house:["民居","每天 +2 金"],"house-a":["联排屋","每天 +4 金"],"house-b":["瞭望民居","每天 +3 金，附近的人射得更快"],field:["农田","每天 +1 金。磨坊盖起来以后变成麦田"],mill:["磨坊","每天 +3 金"],"mill-a":["大磨坊","每天 +6 金"],"mill-b":["风车磨坊","每天 +4 金，每块相邻的田额外 +1"],wall:["城墙","挡住这条路上的地面敌人"],"wall-a":["石墙","血量加倍"],"wall-b":["尖刺墙","近战打墙的时候会自己受伤"],tower:["箭塔","自己找最近的敌人射"],"tower-a":["连弩塔","射得快，适合清小怪"],"tower-b":["狙弩塔","射程更远，优先打攻城车、巨魔和飞行单位"],"castle-a":["王城","血量 +60%，附近友军减伤，并架起弩炮"],"castle-b":["指挥所","跟随的部队更快，驻守更耐打，下一局多一个祝福槽"],"castle-3":["加固主城","城墙再厚一截，弩炮射得更快"],"unit-spear":["长矛营","4 名长矛兵，第一下会把人顶开"],"unit-crossbow":["弩手营","4 名弩手，站在墙后点射"],"unit-knight":["骑士营","4 名骑士，会冲锋撞开敌人"],"unit-fire":["火矢营","4 名火矢手，箭落地烧一片"],"golem-a":["石心魔像","一只厚血魔像"],"golem-b":["震地魔像","砸地范围更大"],"golem-3":["加固石躯","血量和砸地再涨一截"],reinforce:["增援","再派 4 个人"]},fg={house:["House","+2 gold each dawn"],"house-a":["Row houses","+4 gold each dawn"],"house-b":["Watch house","+3 gold, nearby allies shoot faster"],field:["Field","+1 gold. A mill turns it to wheat"],mill:["Mill","+3 gold each dawn"],"mill-a":["Great mill","+6 gold each dawn"],"mill-b":["Windmill","+4 gold, and +1 for each nearby field"],wall:["Wall","Stops ground enemies on this road"],"wall-a":["Stone wall","Double health"],"wall-b":["Spiked wall","Melee attackers bleed"],tower:["Arrow tower","Shoots the nearest enemy"],"tower-a":["Repeater","Fast shots for small enemies"],"tower-b":["Sniper","Long range, prefers siege, trolls, and fliers"],"castle-a":["Royal keep","+60% health, nearby armor, and a ballista"],"castle-b":["Command","Rallied troops move faster. Next run gains a perk slot"],"castle-3":["Reinforce keep","More health, faster ballista"],"unit-spear":["Spearmen","4 spears. The first hit knocks back"],"unit-crossbow":["Crossbows","4 crossbows for the wall"],"unit-knight":["Knights","4 riders with a charge"],"unit-fire":["Fire archers","4 archers. Arrows burn a patch"],"golem-a":["Stone heart","One very tough golem"],"golem-b":["Quake golem","A wider slam"],"golem-3":["Thicker stone","More health and a harder slam"],reinforce:["Reinforce","Send 4 more"]};function dg(i){const t=i==="zh",e=t?ug:fg;return{lang:i,title:t?"暮守王国":"Duskkeep",kicker:t?"黄昏王国":"A dusk kingdom",tagline:t?"白天把城建起来，夜里你亲自射。":"Build by day. Ride out and shoot by night.",enter:t?"进入领地":"Enter",choose:t?"今晚守哪一块":"Pick a land",progress:n=>t?`已守下 ${n} / 10`:`${n} / 10 cleared`,start:t?"出发":"March",back:t?"返回":"Back",unlock:t?"全部解锁试玩":"Unlock everything",unlockHelp:t?"十关、六种兵、三把弓、十二个祝福和六个词条都能直接试。关掉以后，还是你自己的通关记录。":"All 10 lands, 6 units, 3 bows, 12 perks, and 6 mutators. Turning it off restores your own progress.",weapon:t?"弓":"Bow",perks:t?"祝福":"Perks",perkSlots:n=>t?`带 ${n} 个`:`Bring ${n}`,mutators:t?"挑战词条":"Mutators",mutatorLock:t?"守下暮守王城后开放":"Clear the last land",endless:t?"长夜":"Long night",endlessHelp:t?"第十夜之后敌人还来。白天可以见好就收。":"After night 10 they keep coming. Bank the run by day.",locked:t?"还没打到":"Locked",nights:n=>t?`${n} 夜`:`${n} nights`,stars:n=>"★".repeat(n)+"☆".repeat(Math.max(0,3-n)),gold:t?"金":"gold",nightLabel:(n,s,r)=>r?t?`第 ${n} 夜 · 长夜`:`Night ${n} · long`:t?`第 ${n} / ${s} 夜`:`Night ${n} / ${s}`,phaseDay:t?"白天":"Day",phaseNight:t?"守夜":"Night",phaseDusk:t?"入夜":"Dusk",phaseDawn:t?"清晨":"Dawn",holdBuild:t?"按住建造":"Hold to build",holdNight:t?"按住入夜":"Hold to start night",holdUpgrade:t?"按住升级":"Hold to upgrade",noGold:t?"金币不够":"Not enough gold",skill:t?"技能":"Skill",rally:t?"号令":"Rally",hold:t?"驻守":"Hold",follow:t?"跟随":"Follow",stay:t?"驻守":"Stay",buildBtn:t?"建造":"Build",nightBtn:t?"入夜":"Night",bank:t?"见好就收":"Bank the run",help:t?"操作":"Controls",helpBody:t?`桌面：WASD 或方向键移动。站在地块上按住空格建造。空地上按住空格入夜。Shift 或 Q 放技能。R 让部队跟随或驻守，2 近战，3 远程，4 魔像。
手机：左下摇杆移动。右边按住按钮建造、入夜、放技能和号令。`:`Desktop: WASD or arrows. Hold Space on a pad to build, or on open ground to start the night. Shift or Q uses the skill. R rallies or holds troops. 2 melee, 3 ranged, 4 the golem.
Phone: stick at the lower left. Hold the buttons on the right.`,close:t?"知道了":"Close",king:t?"国王":"King",down:n=>t?`国王倒地，${n.toFixed(0)} 秒后在主城爬起来`:`Down. Back in ${n.toFixed(0)}s`,resultWin:t?"天亮了":"You held till dawn",resultLose:t?"主城被攻破了":"The keep fell",resultNights:n=>t?`守过 ${n} 夜`:`${n} nights held`,resultCastle:n=>t?`主城还剩 ${n}% 血`:`Keep at ${n}%`,resultEconOk:t?"经济建筑一夜都没被拆掉":"Every economy building survived",resultEconBad:t?"有经济建筑被拆过，那天没有入账":"An economy building fell, so that dawn paid nothing",resultScore:n=>t?`分数 ${n}`:`Score ${n}`,next:t?"下一关":"Next land",retry:t?"再守一次":"Retry",map:t?"回领地":"Lands",bossPhase:(n,s)=>t?s===1?`${n}在召人`:s===2?`${n}开始撞墙`:`${n}狂暴了`:s===1?`${n} is calling`:s===2?`${n} is charging the walls`:`${n} is enraged`,action:n=>{const s=e[n.key];return s?n.key==="reinforce"?{label:s[0],detail:t?`再派 4 人，一共 ${n.count} 人`:`4 more, ${n.count} total`}:{label:s[0],detail:s[1]}:{label:n.key,detail:""}},weaponName:n=>t?n==="hunt"?"猎弓":n==="heavy"?"重弩":"符文弓":n==="hunt"?"Hunting bow":n==="heavy"?"Heavy crossbow":"Rune bow",weaponDetail:n=>t?n==="hunt"?"射得快。技能是向前一冲，落下一片箭雨。":n==="heavy"?"一箭很疼，能穿透。技能是一条直线上的贯穿。":"命中后会跳到旁边的敌人。技能给目标加伤。":n==="hunt"?"Fast shots. Skill: dash and rain arrows.":n==="heavy"?"Slow, hard, piercing. Skill: a line through everyone.":"Arrows bounce. Skill: marked enemies take more damage.",weaponLock:n=>t?n==="heavy"?"守下赤砂隘口":"守下群岛栈桥":n==="heavy"?"Clear the red pass":"Clear the isles",perkName:n=>({harvest:["丰收","Harvest"],bastion:["坚壁","Bastion"],quick:["快弦","Quick string"],bounty:["赏金","Bounty"],march:["急行军","Forced march"],mender:["修补匠","Mender"],ember:["余烬","Ember"],cavalry:["铁骑","Cavalry"],heart:["巨石之心","Stone heart"],aegis:["城防护盾","Aegis"],dawn:["黎明馈赠","Dawn gift"],lone:["孤王","Lone king"]})[n][t?0:1],perkDetail:n=>({harvest:["每个还在出钱的经济建筑，每天多 1 金","+1 gold from each paying building"],bastion:["城墙血量 +30%","Walls have +30% health"],quick:["国王射速 +20%","The king shoots 20% faster"],bounty:["击杀更常掉金币","Kills drop coins more often"],march:["部队移动 +25%","Troops move 25% faster"],mender:["入夜结束时，建筑先回复 20% 血","Buildings heal 20% when the night ends"],ember:["燃烧时间翻倍","Burns last twice as long"],cavalry:["骑士冲锋伤害 +50%","Knight charges hit 50% harder"],heart:["石魔像血量 +40%","The golem has +40% health"],aegis:["主城每夜挡下第一下","The keep ignores the first hit each night"],dawn:["每天清晨额外 2 金","+2 gold every dawn"],lone:["没有部队跟随时，国王伤害 +35%","King damage +35% when nobody is following"]})[n][t?0:1],mutatorName:n=>({noTowers:["无箭塔","No towers"],halfGold:["经济减半","Half economy"],haste:["敌人加速","Haste"],longNights:["夜数 +2","+2 nights"],frailKing:["国王血量减半","Frail king"],moreBats:["飞翼增多","More bats"]})[n][t?0:1],mutatorDetail:n=>({noTowers:["这局不能造箭塔","Tower pads are closed"],halfGold:["起始金和清晨入账减半","Start gold and dawn income are halved"],haste:["敌人跑得更快","Enemies move faster"],longNights:["在原有夜数后再守两夜","Two extra nights"],frailKing:["国王最大生命减半","King health is halved"],moreBats:["从第二夜起，每夜多一队蝙蝠","Extra bats from night 2"]})[n][t?0:1],unitName:n=>({spear:["长矛兵","Spear"],crossbow:["弩手","Crossbow"],knight:["骑士","Knight"],fire:["火矢手","Fire archer"],golem:["石魔像","Golem"]})[n][t?0:1],banner:(n,s,r,a)=>t?n==="no-gold"?"金币不够":n==="night"?`第 ${s??1} 夜开始了`:n==="dawn"?"清晨。被拆掉的房子自己立起来，但今天不产金。":n==="aegis"?"城防护盾挡下了这一下":n==="boss-1"?`${r??"巨像"}在召人`:n==="boss-2"?`${r??"巨像"}开始撞墙`:n==="boss-3"?`${r??"巨像"}狂暴了`:n==="down"?"国王倒了，过几秒在主城爬起来":n==="tut-move"?a?"拖动左下摇杆移动，走到发亮的地块旁边。":"WASD 移动。走到发亮的地块旁边。":n==="tut-build"?a?"按住右下角「建造」，圆环转满就建好。":"按住空格，圆环转满就建好。":n==="tut-night"?a?"准备好了，按住右下角「入夜」。":"准备好了，在空地上按住空格，或者按住右下角的入夜。":n==="win"?"这一片守住了":n==="lose"?"主城没了":"":n==="no-gold"?"Not enough gold":n==="night"?`Night ${s??1}`:n==="dawn"?"Dawn. Ruins stand back up, but they pay nothing today.":n==="aegis"?"The aegis stopped that hit":n==="boss-1"?`${r??"The giant"} is calling`:n==="boss-2"?`${r??"The giant"} charges the walls`:n==="boss-3"?`${r??"The giant"} is enraged`:n==="down"?"The king is down":n==="tut-move"?a?"Drag the left stick to ride up to a glowing pad.":"WASD. Ride up to a glowing pad.":n==="tut-build"?a?"Hold Build until the ring closes.":"Hold Space until the ring closes.":n==="tut-night"?a?"Ready? Hold Night at the lower right.":"Hold Space on open ground, or hold Night.":n==="win"?"The land held":n==="lose"?"The keep fell":"",padPrice:(n,s)=>t?`${n}  ${s}金`:`${n}  ${s}`,resume:t?"继续选关":"Continue",levelName:(n,s)=>t?s:Nc[n]?.name??s,levelBlurb:(n,s)=>t?s:Nc[n]?.blurb??s}}const Nc={1:{name:"Creek Hamlet",blurb:"One dirt road from the east. Wall and tower first, then shoot."},2:{name:"Twin Meadow",blurb:"Two fords. Throwers stand on the far bank."},3:{name:"Mill Hills",blurb:"The keep sits on the hill. Bats cross the wall from night 3."},4:{name:"Red Pass",blurb:"Two rock gaps. Siege carts start on night 3."},5:{name:"Frozen Lake",blurb:"The ice is a road. A troll walks it on the last night."},6:{name:"Broken Span",blurb:"Four bridges. Hold the ones you can afford."},7:{name:"Rain Marsh",blurb:"Mud underfoot. Slimes split when they die."},8:{name:"Isle Bridges",blurb:"Sand islands. A hero pad can raise a golem."},9:{name:"Dusk Tomb",blurb:"A ring road. The tomb guard has two phases."},10:{name:"Duskkeep",blurb:"The last castle. The colossus has three phases."}};function pg(){return{moveX:0,moveZ:0,space:!1,buildButton:!1,nightButton:!1,choiceHold:-1,choicePick:-1,skill:!1,rally:!1,group:0,swapMelee:!1,swapRanged:!1,bank:!1}}class mg{stickX=0;stickY=0;space=!1;buildButton=!1;nightButton=!1;choiceHold=-1;choicePick=-1;skill=!1;rally=!1;group=0;swapMelee=!1;swapRanged=!1;bank=!1;choiceMode=!1;keys=new Set;stickPointer=-1;stickOrigin={x:0,y:0};attach(){window.addEventListener("keydown",t=>{if(!t.repeat){if(this.keys.add(t.code),this.choiceMode){const e=["Digit1","Digit2","Digit3","Digit4","Digit5"].indexOf(t.code);e>=0&&(this.choicePick=e)}(t.code==="ShiftLeft"||t.code==="ShiftRight"||t.code==="KeyQ")&&(this.skill=!0),t.code==="KeyR"&&(this.rally=!0),t.code==="KeyZ"&&(this.swapMelee=!0),t.code==="KeyX"&&(this.swapRanged=!0),t.code==="KeyB"&&(this.bank=!0),this.choiceMode||(t.code==="Digit1"&&(this.group=1),t.code==="Digit2"&&(this.group=2),t.code==="Digit3"&&(this.group=3),t.code==="Digit4"&&(this.group=4)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault()}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.stickX=0,this.stickY=0,this.stickPointer=-1})}bindStick(t){const e=()=>t.querySelector(".knob"),s=a=>{if(a.pointerId!==this.stickPointer)return;a.preventDefault();const o=a.clientX-this.stickOrigin.x,l=a.clientY-this.stickOrigin.y,c=Math.hypot(o,l);if(c<3){this.stickX=0,this.stickY=0;const d=e();d&&(d.style.transform="translate(0px, 0px)");return}const h=Math.min(46,c);this.stickX=o/c*(h/46),this.stickY=-(l/c)*(h/46);const u=e();u&&(u.style.transform=`translate(${o/c*h}px, ${l/c*h}px)`)};t.addEventListener("pointerdown",a=>{a.preventDefault(),this.stickPointer=a.pointerId,this.stickOrigin={x:a.clientX,y:a.clientY},t.classList.add("active");try{t.setPointerCapture(a.pointerId)}catch{}s(a)}),t.addEventListener("pointermove",s);const r=a=>{if(a.pointerId!==this.stickPointer)return;this.stickPointer=-1,this.stickX=0,this.stickY=0,t.classList.remove("active");const o=e();o&&(o.style.transform="translate(0px, 0px)")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}pickChoice(t){this.choicePick=t}snapshot(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);let s=this.choiceHold;if(this.choiceMode){const r=["Digit1","Digit2","Digit3","Digit4","Digit5"].findIndex(a=>this.keys.has(a));r>=0&&(s=r)}return{moveX:t,moveZ:e,space:this.keys.has("Space")||this.keys.has("Enter"),buildButton:this.buildButton,nightButton:this.nightButton,choiceHold:s,choicePick:this.choicePick,skill:this.skill,rally:this.rally,group:this.group,swapMelee:this.swapMelee,swapRanged:this.swapRanged,bank:this.bank}}endFrame(){this.choicePick=-1,this.skill=!1,this.rally=!1,this.group=0,this.swapMelee=!1,this.swapRanged=!1,this.bank=!1}}const Vr=new oi(1,1,1),ei=new li(1,1,6),In=new li(1,1,4),ye=new zi(1,1,1,8),kc=new zi(.78,1,1,8),Dn=new hl(1,0),Oe=new ul(1,0),Wr=new Map,Fc=new Map,Ke=new Mn({color:"#ffd98a",emissive:new Tt("#ff9d3b"),emissiveIntensity:.25,roughness:.4,metalness:0,flatShading:!0}),pn=new Mn({color:"#ffb84d",emissive:new Tt("#ff7b24"),emissiveIntensity:.55,roughness:.3,metalness:0,flatShading:!0}),ni=new Mn({color:"#8ff5eb",emissive:new Tt("#42e6d8"),emissiveIntensity:.65,roughness:.25,metalness:.1,flatShading:!0});function gg(i){const t=Math.max(0,Math.min(1,i));Ke.emissiveIntensity=.18+t*2.15,pn.emissiveIntensity=.45+t*2.35,ni.emissiveIntensity=.55+t*1.45}function ln(i,t="",e=0){const n="s|"+i+"|"+t+"|"+e;let s=Wr.get(n);return s||(s=new Mn({color:i,flatShading:!0,roughness:.84,metalness:.04,emissive:new Tt(t||"#000000"),emissiveIntensity:e}),Wr.set(n,s)),s}function xn(i,t=.36,e=.58){const n="m|"+i+"|"+t+"|"+e;let s=Wr.get(n);return s||(s=new Mn({color:i,flatShading:!0,roughness:t,metalness:e}),Wr.set(n,s)),s}function Xs(i,t=1){const e=i+"|"+t;let n=Fc.get(e);return n||(n=new Ss({color:i,transparent:t<1,opacity:t,depthWrite:t>=1}),Fc.set(e,n)),n}function I(i,t,e,n,s,r,a,o,l="",c=!0){const h=typeof t=="string"?ln(t):t,u=new Gt(Vr,h);return u.scale.set(e,n,s),u.position.set(r,a,o),u.name=l,u.castShadow=c,u.receiveShadow=!0,i.add(u),u}function vt(i,t,e,n,s,r,a,o,l,c="",h=!0){const u=typeof e=="string"?ln(e):e,d=new Gt(t,u);return d.scale.set(n,s,r),d.position.set(a,o,l),d.name=c,d.castShadow=h,d.receiveShadow=!0,i.add(d),d}function Oc(i,t,e,n,s){const r=new ve;return r.name=t,r.position.set(e,n,s),i.add(r),r}function Fo(i,t,e,n,s,r,a,o,l="#5e3d26",c=0){const h=new xe;h.position.set(t,e,n),h.rotation.y=c;const u=Math.hypot(s*.56,r),d=Math.atan2(r,s*.52),m=new Gt(Vr,ln(o));m.scale.set(u,.09,a+.16),m.position.set(-s*.27,r*.5,0),m.rotation.z=d,m.castShadow=!0,m.receiveShadow=!0,h.add(m);const _=new Gt(Vr,ln(o));_.scale.set(u,.09,a+.16),_.position.set(s*.27,r*.5,0),_.rotation.z=-d,_.castShadow=!0,_.receiveShadow=!0,h.add(_),I(h,l,.1,.1,a+.2,0,r+.02,0,"",!1),I(h,"#efe5d2",s*.72,r*.55,a*.94,0,r*.26,0,"",!1),I(h,"#efe5d2",s*.38,r*.35,a*.94,0,r*.62,0,"",!1),i.add(h)}function Ha(i,t,e,n,s,r,a){for(let h=0;h<r;h++){const u=r===1?0:-t/2+.11+h/(r-1)*(t-.22);I(i,s,.22,.22,.2,u,n,-e/2+.2/2,"",!0),I(i,s,.22,.22,.2,u,n,e/2-.2/2,"",!0)}for(let h=1;h<a-1;h++){const u=-e/2+.1+h/(a-1)*(e-.2);I(i,s,.2,.22,.22,-t/2+.2/2,n,u,"",!0),I(i,s,.2,.22,.22,t/2-.2/2,n,u,"",!0)}}function Ph(i){const t=new xe;t.name="king";const e=xn("#f2c244",.28,.72),n=xn("#d6dde6",.32,.65);I(t,"#f6f2e9",.68,.42,1.18,0,.66,.04),I(t,"#ede7dc",.56,.36,.38,0,.68,-.44),I(t,"#1d5c8c",.74,.28,.58,0,.7,.04),I(t,e,.76,.07,.6,0,.56,.04,"",!1);const s=I(t,"#f2ede3",.26,.42,.32,0,.94,-.5);s.rotation.x=.32;const r=I(t,"#faf7f0",.22,.22,.46,0,1.08,-.78);r.rotation.x=.18,I(t,"#3b322c",.14,.12,.14,0,1.04,-1.01,"",!1),I(t,e,.25,.06,.1,0,1.1,-.72,"",!1),I(t,"#f6f2e9",.06,.12,.06,-.07,1.22,-.66,"",!1),I(t,"#f6f2e9",.06,.12,.06,.07,1.22,-.66,"",!1),Oc(t,"nose",0,1.04,-1.06);for(const l of[-.21,.21])I(t,"#f0ebe1",.12,.48,.12,l,.26,-.36,"leg"),I(t,"#f0ebe1",.12,.48,.12,l,.26,.38,"leg");I(t,"#ded6c8",.1,.32,.18,0,1.02,-.34,"",!1);const a=I(t,"#e5ded0",.12,.38,.16,0,.66,.68);a.rotation.x=.42,I(t,"#1d6c8e",.46,.46,.34,0,1.18,0),I(t,e,.48,.08,.36,0,1,0,"",!1),I(t,"#e8b998",.24,.24,.24,0,1.52,-.04),Oc(t,"chest",0,1.26,-.06);const o=I(t,"#c83830",.42,.56,.08,0,1.12,.24);if(o.rotation.x=.28,I(t,e,.28,.09,.28,0,1.66,-.04,"",!1),I(t,e,.06,.12,.06,-.1,1.75,-.12,"",!1),I(t,e,.07,.15,.07,0,1.77,-.14,"",!1),I(t,e,.06,.12,.06,.1,1.75,-.12,"",!1),i==="heavy")I(t,"#5a3822",.12,.1,.62,.26,1.26,-.3),I(t,n,.58,.08,.1,.26,1.28,-.48),I(t,e,.08,.08,.28,.26,1.32,-.52,"",!1);else if(i==="rune"){const l=I(t,"#3e5878",.07,.42,.07,.28,1.44,-.28);l.rotation.x=-.35;const c=I(t,"#3e5878",.07,.42,.07,.28,1.12,-.28);c.rotation.x=.35,vt(t,Oe,ni,.09,.12,.09,.28,1.62,-.36,"",!1),vt(t,Oe,ni,.09,.12,.09,.28,.94,-.36,"",!1),I(t,ni,.05,.05,.42,.28,1.28,-.42,"",!1)}else{const l=I(t,"#7d4e2a",.06,.4,.06,.28,1.42,-.26);l.rotation.x=-.38;const c=I(t,"#7d4e2a",.06,.4,.06,.28,1.12,-.26);c.rotation.x=.38,I(t,"#f5e6c4",.04,.04,.44,.28,1.27,-.4,"",!1)}return t}function Dh(i){const t=new xe;t.name=i;const e=xn("#cfd8e2",.34,.6),n=xn("#e8b842",.3,.68);if(i==="golem")return vt(t,Dn,"#7f8a96",.78,.68,.64,0,.82,0),vt(t,Dn,"#568a54",.56,.28,.48,0,1.26,.04),vt(t,Dn,"#6b7480",.44,.38,.4,0,1.44,-.04),I(t,"#5a6370",.32,.64,.32,-.64,.84,-.04,"arm"),I(t,"#5a6370",.32,.64,.32,.64,.84,-.04,"arm"),I(t,"#4d5560",.24,.42,.26,-.24,.24,0,"leg"),I(t,"#4d5560",.24,.42,.26,.24,.24,0,"leg"),vt(t,Oe,ni,.16,.24,.12,0,.9,-.34,"",!1),I(t,pn,.09,.07,.06,-.12,1.48,-.24,"",!1),I(t,pn,.09,.07,.06,.12,1.48,-.24,"",!1),t;if(i==="knight"){I(t,"#594136",.6,.36,.98,0,.58,0),I(t,"#2b5f8e",.64,.24,.56,0,.6,0),I(t,"#4a362c",.22,.3,.36,0,.86,-.44);for(const r of[-.19,.19])I(t,"#3f2e26",.1,.4,.1,r,.24,-.3,"leg"),I(t,"#3f2e26",.1,.4,.1,r,.24,.3,"leg");return I(t,e,.42,.44,.3,0,1.12,-.02),I(t,e,.26,.24,.26,0,1.44,-.04),I(t,"#d64236",.09,.2,.24,0,1.62,.02,"",!1),I(t,"#6e482c",.06,.06,1.48,.26,1.12,-.52),vt(t,In,e,.09,.26,.09,.26,1.12,-1.32,"",!1).rotation.x=-Math.PI/2,I(t,n,.04,.18,.26,.26,1.22,-1.04,"",!1),I(t,"#2b5f8e",.08,.4,.32,-.26,1.08,-.1,"",!1),I(t,n,.1,.14,.14,-.27,1.1,-.1,"",!1),t}return I(t,i==="fire"?"#c84632":i==="crossbow"?"#2f6b54":"#2b5f8e",.38,.48,.28,0,.76,0),I(t,"#e6b896",.22,.22,.22,0,1.14,0),I(t,"#4c3828",.11,.4,.11,-.11,.26,0,"leg"),I(t,"#4c3828",.11,.4,.11,.11,.26,0,"leg"),i==="spear"?(vt(t,ei,e,.22,.16,.22,0,1.3,0),I(t,"#7a5230",.06,.06,1.48,.2,.94,-.2),vt(t,In,e,.08,.24,.08,.2,.94,-1,"",!1).rotation.x=-Math.PI/2,I(t,"#2b5f8e",.08,.48,.34,-.24,.82,-.06,"",!1),I(t,n,.1,.12,.12,-.25,.84,-.06,"",!1)):i==="crossbow"?(vt(t,ei,"#235240",.22,.22,.22,0,1.3,.02),I(t,"#6d482c",.1,.09,.46,.06,.94,-.28),I(t,e,.48,.07,.09,.06,.96,-.44)):(vt(t,ei,"#9e2e24",.22,.22,.22,0,1.3,.02),I(t,"#7a3b24",.07,.52,.07,.22,1,-.22),vt(t,Oe,pn,.1,.1,.1,.22,1.02,-.4,"",!1)),t}function Lh(i){const t=new xe;t.name=i;const e=ln("#ff5c38","#ff4220",1.8),n=ln("#e8dfd2","#ffffff",.18),s=xn("#34384a",.4,.55);if(i==="bat")return vt(t,Dn,"#342d4c",.22,.18,.34,0,.24,0),I(t,"#563b6e",.68,.05,.34,-.38,.28,0,"wing"),I(t,"#563b6e",.68,.05,.34,.38,.28,0,"wing"),I(t,"#e84a5f",.22,.06,.08,-.34,.28,-.15,"",!1),I(t,"#e84a5f",.22,.06,.08,.34,.28,-.15,"",!1),I(t,e,.07,.07,.06,-.07,.28,-.22,"",!1),I(t,e,.07,.07,.06,.07,.28,-.22,"",!1),t;if(i==="slime"||i==="slimelet"){const r=i==="slime"?.56:.34;return vt(t,Dn,ln("#68d658","#3ea838",.35),r,r*.82,r,0,r*.68,0),I(t,"#162418",.09,.09,.06,-r*.22,r*.82,-r*.55,"",!1),I(t,"#162418",.09,.09,.06,r*.22,r*.82,-r*.55,"",!1),t}if(i==="siege"){I(t,"#5c3a24",.94,.52,1.38,0,.58,0),Fo(t,0,.84,0,1.02,.38,1.32,"#9e2e2a","#3a2418"),vt(t,ye,"#7a4e30",.18,1.45,.18,0,.56,-.42).rotation.x=Math.PI/2,vt(t,Oe,s,.26,.26,.34,0,.56,-1.18);for(const r of[-.52,.52])for(const a of[-.42,.42]){const o=vt(t,ye,"#2c2420",.24,.1,.24,r,.24,a);o.rotation.z=Math.PI/2}return t}return i==="troll"?(vt(t,Dn,"#5f8c4e",.74,.86,.64,0,.94,0),vt(t,Dn,"#4e7840",.42,.38,.38,0,1.64,-.06),I(t,n,.08,.26,.08,-.24,1.88,-.08,"",!1),I(t,n,.08,.26,.08,.24,1.88,-.08,"",!1),I(t,e,.09,.07,.06,-.11,1.68,-.32,"",!1),I(t,e,.09,.07,.06,.11,1.68,-.32,"",!1),I(t,"#5a3820",.18,.18,1.05,.56,1.08,-.32,"arm"),I(t,"#4a6c3c",.22,.42,.22,-.22,.24,0,"leg"),I(t,"#4a6c3c",.22,.42,.22,.22,.24,0,"leg"),t):i==="boss"?(vt(t,Dn,"#2d2846",1.2,1.4,.96,0,1.38,0),I(t,"#b83034",.9,.36,1.02,0,1.62,0),vt(t,Dn,"#1f1a32",.64,.54,.54,0,2.42,-.04),I(t,e,.18,.11,.1,-.2,2.48,-.34,"",!1),I(t,e,.18,.11,.1,.2,2.48,-.34,"",!1),I(t,pn,.2,.56,.12,0,1.45,-.5,"",!1),vt(t,In,n,.18,.68,.18,-.48,2.76,-.04),vt(t,In,n,.18,.68,.18,.48,2.76,-.04),I(t,s,.38,1.22,.38,.92,1.24,-.1,"arm"),I(t,"#b83034",.56,.44,.44,.92,.62,-.42),t):i==="thrower"?(I(t,"#a83232",.36,.5,.28,0,.72,0),I(t,n,.2,.2,.2,0,1.1,0),vt(t,ei,"#7a2024",.22,.22,.22,0,1.26,.02),I(t,e,.06,.05,.05,-.06,1.12,-.11,"",!1),I(t,e,.06,.05,.05,.06,1.12,-.11,"",!1),I(t,"#7a5230",.07,.07,.92,.24,.96,-.26),vt(t,In,n,.08,.2,.08,.24,.96,-.76,"",!1).rotation.x=-Math.PI/2,t):i==="necro"?(vt(t,ei,"#302446",.42,.96,.42,0,.52,0),I(t,n,.22,.22,.22,0,1.16,0),vt(t,ei,"#221836",.26,.3,.26,0,1.36,.02),I(t,ni,.07,.06,.05,-.06,1.18,-.12,"",!1),I(t,ni,.07,.06,.05,.06,1.18,-.12,"",!1),I(t,"#4a382c",.06,1.12,.06,.28,.86,-.08),vt(t,Oe,ni,.14,.18,.14,.28,1.48,-.08,"",!1),t):(vt(t,ye,"#b83634",.34,.56,.34,0,.58,0),vt(t,ye,s,.36,.08,.36,0,.72,0),I(t,"#342828",.12,.28,.12,-.15,.22,.04,"leg"),I(t,"#342828",.12,.28,.12,.15,.22,.04,"leg"),I(t,n,.28,.24,.24,0,.98,0),vt(t,In,s,.24,.22,.24,0,1.18,0),I(t,e,.06,.05,.05,-.07,1,-.13,"",!1),I(t,e,.06,.05,.05,.07,1,-.13,"",!1),I(t,n,.09,.12,.46,.26,.72,-.22),t)}function _g(i){I(i,"#8a8278",.8,.22,.5,-.18,.11,.06,"rubble",!0),I(i,"#6f6860",.48,.18,.42,.28,.09,-.14,"rubble",!0),I(i,"#7a5234",.65,.08,.1,.02,.22,.08,"rubble",!0).rotation.y=.5}function Ga(i,t,e,n,s,r,a){const o=vt(i,ei,a,s,r,s,t,e,n);o.rotation.y=Math.PI/6}function Ih(i,t,e,n,s,r,a){const o=new xe,l=new xe;l.name="intact";const c=new xe;c.name="ruin",_g(c),o.add(l,c);const h="#ece3d0",u="#d6cab4",d="#9e9688",m="#6e462a",_="#b84434",v="#2c4c78",p=xn("#ebc046",.3,.7),f=xn("#424856",.42,.58);if(i==="castle"){const y=e==="a"?1.28:1,x=t>=3?.38:t>=2?.18:0,g=1.65*y+x;I(l,"#7c766c",2.84,1.4,2.54,0,-.68,0,"",!1),I(l,d,2.75,.34,2.45,0,.17,0),I(l,u,2.48,.42,2.18,0,.52,0),Ha(l,2.48,2.18,.82,h,6,5),I(l,h,1.56,g,1.44,0,.72+g/2,0);const C=.72+g;I(l,u,1.72,.18,1.6,0,C+.06,0),Ha(l,1.72,1.6,C+.24,h,4,4);const T=vt(l,In,v,1.15,.92,1.08,0,C+.62,0);T.rotation.y=Math.PI/4,vt(l,Oe,p,.14,.2,.14,0,C+1.14,0,"",!1),I(l,m,.06,.78,.06,0,C+1.42,0,"",!1),I(l,"#cc3a32",.48,.24,.05,.24,C+1.62,0,"",!1),I(l,p,.14,.12,.06,.22,C+1.62,0,"",!1);for(const E of[-1,1])for(const R of[-1,1]){const b=E*1.08,M=R*.94,D=1.25+x*.6;vt(l,ye,u,.26,D,.26,b,.34+D/2,M),Ga(l,b,.34+D+.24,M,.34,.48,_)}I(l,u,.72,.76,.24,0,.72,-.78),I(l,m,.46,.56,.16,0,.64,-.86),I(l,f,.42,.06,.18,0,.72,-.87,"",!1),I(l,Ke,.18,.28,.06,-.34,1.38,-.73,"",!1),I(l,Ke,.18,.28,.06,.34,1.38,-.73,"",!1),I(l,Ke,.18,.28,.06,0,1.48,.73,"",!1),I(l,Ke,.06,.28,.18,-.79,1.42,0,"",!1),I(l,Ke,.06,.28,.18,.79,1.42,0,"",!1),vt(l,Oe,pn,.12,.14,.12,-.44,.92,-.96,"",!1),vt(l,Oe,pn,.12,.14,.12,.44,.92,-.96,"",!1),t>=2&&(I(l,m,.68,.24,.42,1.12,1.28,-.18),I(l,p,.36,.36,.08,0,1.14,-.84,"",!1)),e==="b"&&(I(l,p,.46,.68,.08,-1.16,1.36,-.1,"",!1),I(l,"#cc3a32",.32,.48,.1,-1.16,1.36,-.12,"",!1))}else if(i==="house"){const y=e==="a"?3:1;for(let x=0;x<y;x++){const g=(x-(y-1)/2)*.98,C=y===3?x===1?-.16:.14:0,T=y===3&&x===1?.82:.7;I(l,d,.94,1.25,.86,g,-.46,C,"",!1),I(l,d,.92,.16,.84,g,.08,C),I(l,"#f4ecdc",.86,T,.78,g,.16+T/2,C);for(const E of[-.41,.41])for(const R of[-.37,.37])I(l,m,.08,T+.02,.08,g+E,.16+T/2,C+R,"",!1);Fo(l,g,.16+T,C,.96,.52,.86,_),I(l,u,.18,.44,.18,g+.24,.16+T+.36,C+.16),I(l,m,.2,.34,.06,g-.14,.32,C-.4,"",!1),I(l,Ke,.16,.18,.06,g+.18,.5,C-.4,"",!1),I(l,Ke,.06,.18,.16,g+.44,.5,C,"",!1)}e==="b"&&(I(l,u,.54,1.05,.54,.72,.54,.16),Ha(l,.58,.58,1.14,h,2,2),vt(l,Oe,pn,.14,.16,.14,.72,1.24,.16,"",!1))}else if(i==="field"){I(l,"#6a4c32",1.72,.08,1.28,0,.04,0,"",!1);const y=s?"#ebbf48":"#4ea854",x=s?"#f7d972":"#6cc464";for(let g=0;g<5;g++){const C=-.64+g*.32;I(l,g%2===0?y:x,.2,.36+g%2*.08,.96,C,.24,0,"",!1)}for(const g of[-.84,.84]){for(const C of[-.62,.62])I(l,m,.08,.38,.08,g,.19,C,"",!1);I(l,m,.05,.05,1.26,g,.28,0,"",!1)}I(l,m,1.68,.05,.05,0,.28,.62,"",!1),s&&(vt(l,ye,"#f0c858",.2,.3,.2,.66,.2,-.44).rotation.z=Math.PI/2)}else if(i==="mill"){const y=e==="a"?1.85:1.5;vt(l,ye,"#7c766c",.88,1.3,.88,0,-.62,0,"",!1),vt(l,ye,d,.84,.32,.84,0,.16,0),vt(l,kc,h,.72,y,.72,0,.32+y/2,0),vt(l,ye,m,.68,.1,.68,0,.32+y*.52,0),Ga(l,0,.32+y+.36,0,.86,.74,_),vt(l,Oe,p,.1,.14,.1,0,.32+y+.76,0,"",!1),I(l,m,.24,.44,.1,0,.52,-.66,"",!1),I(l,Ke,.16,.2,.08,0,.32+y*.7,.6,"",!1);const x=new xe;x.name="blade",x.position.set(0,.32+y*.74,-.74);const g=e==="b"?1.75:1.45,C=e==="b"?"#f7e2a4":"#f5eedc";I(x,m,.12,.12,.2,0,0,.08,"",!1);for(let T=0;T<4;T++){const E=new xe;E.rotation.z=T*Math.PI/2+Math.PI/4,I(E,m,.07,g*.55,.05,0,g*.28,0,"",!1),I(E,C,.22,g*.42,.03,.1,g*.34,-.02,"",!1),x.add(E)}l.add(x)}else if(i==="wall"){const y=Math.max(2.2,r),x=e==="a"?1.52:1.2,g=e==="a"?h:u,C=(T,E)=>{const R=Math.max(2,Math.floor(E/.48));for(let b=0;b<R;b++){const M=T+(b+.5)/R*E;I(l,h,.24,.22,.22,M,x+.12,-.14),I(l,h,.24,.18,.16,M,x+.1,.16)}};if(a){const T=Math.max(.75,(y-1.28)/2);I(l,"#7c766c",y+.4,1.35,.62,0,-.66,0,"",!1),I(l,d,T,.26,.58,-(T/2+.64),.13,0),I(l,g,T,x,.48,-(T/2+.64),x/2,0),I(l,d,T,.26,.58,T/2+.64,.13,0),I(l,g,T,x,.48,T/2+.64,x/2,0),C(-(T+.64),T),C(.64,T),I(l,h,.26,x+.34,.64,-.64,(x+.34)/2,0),I(l,h,.26,x+.34,.64,.64,(x+.34)/2,0),I(l,h,1.48,.34,.62,0,x+.18,0),C(-.68,1.36),I(l,m,1.06,.96,.16,0,.48,0,"",!1),I(l,f,1.04,.08,.18,0,.68,0,"",!1),I(l,f,1.04,.08,.18,0,.32,0,"",!1)}else I(l,"#7c766c",y+.4,1.35,.62,0,-.66,0,"",!1),I(l,d,y,.26,.58,0,.13,0),I(l,g,y,x,.48,0,x/2,0),C(-y/2,y);for(const T of[-1,1]){const E=T*(y/2);I(l,h,.56,x+.28,.66,E,(x+.28)/2,0),vt(l,Oe,pn,.12,.14,.12,E,x+.38,0,"",!1)}if(e==="a"){const T=Math.max(2,Math.floor(y/1.4));for(let E=0;E<T;E++){const R=-y/2+.5+E/Math.max(1,T-1)*(y-1);a&&Math.abs(R)<.85||I(l,d,.22,x*.72,.74,R,x*.36,0)}}if(e==="b"){const T=Math.max(5,Math.floor(y/.55));for(let E=0;E<T;E++){const R=-y/2+.35+E/Math.max(1,T-1)*(y-.7),b=vt(l,In,f,.1,.38,.1,R,.45,.36);b.rotation.x=.72}}}else if(i==="tower"){const y=e==="b",x=y?3.2:e==="a"?2.25:2.45,g=y?.46:.62;vt(l,ye,"#7c766c",g+.18,1.35,g+.18,0,-.65,0,"",!1),vt(l,ye,d,g+.14,.38,g+.14,0,.19,0),vt(l,kc,h,g,x,g,0,.38+x/2,0);const C=.38+x;vt(l,ye,m,g+.18,.36,g+.18,0,C-.06,0),vt(l,ye,u,g+.14,.16,g+.14,0,C+.16,0),Ga(l,0,C+(y?.68:.46),0,g+.34,y?1.1:.72,y?v:_),vt(l,Oe,p,.1,.16,.1,0,C+(y?1.26:.86),0,"",!1),vt(l,Oe,pn,.13,.16,.13,0,C+.04,-(g+.2),"",!1),I(l,Ke,.12,.24,.08,0,.38+x*.56,-g*.86,"",!1),I(l,"#282220",.08,.28,.08,0,.38+x*.3,-g*.92,"",!1),e==="a"&&(I(l,m,.68,.12,.22,0,C+.02,-g*.6),I(l,f,.58,.08,.12,0,C+.1,-g*.82))}else{I(l,"#7c766c",2.42,1.3,1.4,0,-.62,0,"",!1),I(l,d,2.36,.22,1.34,0,.11,0),I(l,"#e8dec8",2.16,.84,1.14,0,.64,0);for(const x of[-1.04,0,1.04])I(l,m,.12,.88,1.18,x,.64,0,"",!1);Fo(l,0,1.06,0,1.36,.54,2.3,_,"#5e3d26",Math.PI/2),I(l,m,.44,.56,.1,0,.5,-.58,"",!1),I(l,Ke,.2,.2,.08,-.62,.68,-.58,"",!1),I(l,Ke,.2,.2,.08,.62,.68,-.58,"",!1),vt(l,ye,xn("#c8d2de"),.16,.05,.16,.56,.4,-.62,"",!1).rotation.x=Math.PI/2;const y=n==="knight"?"#d6dde6":n==="fire"?"#e65a28":n==="crossbow"?"#347a5c":n==="golem"?"#8a96a6":"#2b5f8e";I(l,m,.08,1.85,.08,-.96,1.1,-.46,"",!1),I(l,y,.56,.34,.06,-.68,1.82,-.46,"",!1),I(l,p,.12,.12,.12,-.96,2.04,-.46,"",!1)}return o}function xg(i){const t=new xe,e=i==="tower"?"#b84434":i==="barracks"?"#2b5f8e":i==="wall"?"#8c867c":i==="mill"||i==="field"?"#4fa856":i==="castle"?"#ebc046":"#c85a3a";return vt(t,ye,"#968e80",.84,.9,.84,0,-.44,0,"",!1),vt(t,ye,"#cfc4ae",.82,.1,.82,0,.05,0,"",!1),vt(t,ye,"#ebe2cf",.64,.13,.64,0,.065,0,"",!1),vt(t,ye,xn("#e6bc4a",.35,.55),.72,.04,.72,0,.12,0,"",!1),i==="tower"?(vt(t,ye,e,.16,.36,.16,0,.3,0,"",!1),vt(t,ei,e,.22,.2,.22,0,.56,0,"",!1)):i==="wall"?I(t,e,.52,.2,.16,0,.24,0,"",!1):(I(t,e,.24,.22,.24,0,.24,0,"",!1),vt(t,In,e,.22,.18,.22,0,.44,0,"",!1).rotation.y=Math.PI/4),t}function vg(){const i=new Gt(ye,xn("#f2c444",.25,.78));return i.scale.set(.24,.07,.24),i.castShadow=!0,i}function Mg(i){const t=i==="fire",e=i==="mark",n=i==="enemy",s=t?"#ff8438":e?"#6ef5e8":n?"#ff5448":i==="bolt"?"#eef4ff":"#fff0b0",r=new Gt(Vr,Xs(s)),a=i==="bolt"||n;return r.scale.set(a?.11:.07,a?.11:.07,t?.42:.72),r}const Bc=new Map;function Uh(i,t="#1c2a28"){const e=t+"|"+i;let n=Bc.get(e);if(!n){const r=document.createElement("canvas");r.width=256,r.height=96;const a=r.getContext("2d");a&&(a.clearRect(0,0,256,96),a.font="700 60px Palatino, 'Songti SC', serif",a.textAlign="center",a.textBaseline="middle",a.lineWidth=10,a.strokeStyle="rgba(250, 245, 232, 0.88)",a.strokeText(i,128,50),a.fillStyle=t,a.fillText(i,128,50)),n=new ol(r),n.colorSpace=Te,Bc.set(e,n)}const s=new al(new ta({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.7,.64,1),s}const Hc=new Map;function yg(i,t=!0){const e=(t?"1|":"0|")+i;let n=Hc.get(e);if(!n){const a=document.createElement("canvas");a.width=192,a.height=192;const o=a.getContext("2d");if(o){o.clearRect(0,0,192,192),o.save(),o.beginPath(),o.arc(96,101,68,0,Math.PI*2),o.fillStyle="rgba(8, 12, 18, 0.52)",o.fill(),o.restore();const h=o.createRadialGradient(82,78,8,96,96,68);t?(h.addColorStop(0,"#2f3542"),h.addColorStop(1,"#161a22")):(h.addColorStop(0,"#2c2926"),h.addColorStop(1,"#1a1816")),o.beginPath(),o.arc(96,96,64,0,Math.PI*2),o.fillStyle=h,o.fill(),o.lineWidth=10,o.strokeStyle=t?"#f3c552":"#8b7d6b",o.stroke(),o.beginPath(),o.arc(96,96,55,0,Math.PI*2),o.lineWidth=2.5,o.strokeStyle=t?"rgba(255, 240, 190, 0.45)":"rgba(200, 185, 165, 0.2)",o.stroke();const u=i.length>=2?72:84;o.font=`800 ${u}px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.lineJoin="round",o.strokeStyle="rgba(10, 12, 18, 0.9)",o.strokeText(i,96,99),o.fillStyle=t?"#fff4cc":"#c7baa4",o.fillText(i,96,99)}n=new ol(a),n.colorSpace=Te,n.anisotropy=4,Hc.set(e,n)}const s=new al(new ta({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.42,1.42,1),s.renderOrder=10,s}const zh="duskkeep-meta-v1",Nh=[{id:"hunt",need:0},{id:"heavy",need:4},{id:"rune",need:8}],pl=["harvest","quick","bastion","bounty","march","mender","dawn","ember","cavalry","aegis","heart","lone"],kh=["noTowers","halfGold","haste","longNights","frailKing","moreBats"];function Va(){return{v:1,cleared:[],stars:{},scores:{},unlockAll:!1,weapon:"hunt",perks:[],mutators:[],commandPost:!1,endless:!1}}function Sg(){try{const i=localStorage.getItem(zh);if(!i)return Va();const t=JSON.parse(i);return{...Va(),...t,v:1,cleared:Array.isArray(t.cleared)?t.cleared.filter(n=>typeof n=="number"):[],stars:t.stars&&typeof t.stars=="object"?t.stars:{},scores:t.scores&&typeof t.scores=="object"?t.scores:{},perks:Array.isArray(t.perks)?t.perks.filter(n=>pl.includes(n)):[],mutators:Array.isArray(t.mutators)?t.mutators.filter(n=>kh.includes(n)):[],weapon:t.weapon==="heavy"||t.weapon==="rune"||t.weapon==="hunt"?t.weapon:"hunt"}}catch{return Va()}}function Ri(i){localStorage.setItem(zh,JSON.stringify(i))}function Fh(i){return Object.values(i.stars).reduce((t,e)=>t+(e||0),0)}function ml(i,t){if(t.unlockAll)return!0;const e=pl.indexOf(i);return Fh(t)>=e+1}function gl(i,t){if(t.unlockAll)return!0;const e=Nh.find(n=>n.id===i);return!e||e.need===0?!0:t.cleared.some(n=>n>=e.need)}function _l(i){return i.unlockAll||i.cleared.includes(10)}function ir(i,t){return i<=1||t.unlockAll?!0:t.cleared.includes(i-1)}function xl(i){return i.commandPost||i.unlockAll?4:3}function Gs(i,t){if(i==="spear"||t.unlockAll)return!0;const e=i==="crossbow"?1:i==="knight"?3:i==="fire"?5:7;return t.cleared.some(n=>n>=e)}function Fs(i,t){if(t.unlockAll)return!0;const e=i==="house"||i==="mill"?2:i==="tower"?3:i==="wall"?4:6;return t.cleared.some(n=>n>=e)}function ws(i){gl(i.weapon,i)||(i.weapon="hunt");const t=xl(i);i.perks=i.perks.filter(e=>ml(e,i)).slice(0,t),_l(i)||(i.mutators=[]),!i.cleared.includes(10)&&!i.unlockAll&&(i.endless=!1)}const ci={valley:{sky:"#8ecae6",fog:"#b4dfdc",nightSky:"#151f3d",nightFog:"#1b284d",hemiSky:"#cde8ff",hemiGround:"#3b6e56",nightHemiSky:"#6f92e0",nightHemiGround:"#243056",sun:"#fff3d6",moon:"#8eb4f8",treeA:"#68b84c",treeB:"#368649",treeTip:"#88d45c",rock:"#dcd4c0",rockB:"#8f9eae",mountain:"#dfd8c6",mountainDark:"#7e8d9e",cliff:"#9ea39a",cliffDark:"#636c74",snow:"#f7f4ec",trunk:"#6d482e",waterDay:"#3ba4e6",waterNight:"#1f52e0",bank:"#c4b68c",road:"#c49a68",skirtTop:"#2b6c52",skirtRock:"#3d4a58"},meadow:{sky:"#98d2ea",fog:"#c0e4d6",nightSky:"#162040",nightFog:"#1d2b52",hemiSky:"#d8f0ff",hemiGround:"#487f50",nightHemiSky:"#7498e4",nightHemiGround:"#26345a",sun:"#fff4d8",moon:"#92b8fa",treeA:"#74c252",treeB:"#3f924b",treeTip:"#98de66",rock:"#d9decb",rockB:"#889a86",mountain:"#d4d8c4",mountainDark:"#788878",cliff:"#9ea694",cliffDark:"#606c64",snow:"#f8f6ee",trunk:"#6e4c32",waterDay:"#40aee8",waterNight:"#2258e6",bank:"#cbbd8e",road:"#c8a06e",skirtTop:"#367c4e",skirtRock:"#46525c"},hills:{sky:"#b2d8a4",fog:"#cfe2bc",nightSky:"#182240",nightFog:"#202e50",hemiSky:"#edf5d8",hemiGround:"#668240",nightHemiSky:"#7694dc",nightHemiGround:"#283254",sun:"#fff1c8",moon:"#90b2f0",treeA:"#84ba48",treeB:"#4f8636",treeTip:"#aed65e",rock:"#dbd3b8",rockB:"#8d9278",mountain:"#d2ccb0",mountainDark:"#7c806c",cliff:"#b2a88c",cliffDark:"#6d6858",snow:"#f8f4e6",trunk:"#705036",waterDay:"#42a0d8",waterNight:"#2050d6",bank:"#ccb988",road:"#c49c68",skirtTop:"#5a7c38",skirtRock:"#4c5048"},desert:{sky:"#f2c682",fog:"#f2cc96",nightSky:"#1b1c3e",nightFog:"#252652",hemiSky:"#ffe6be",hemiGround:"#c8823c",nightHemiSky:"#7a88d8",nightHemiGround:"#2e284e",sun:"#fff2d4",moon:"#98aaf2",treeA:"#df7e2c",treeB:"#b45820",treeTip:"#f5a23c",rock:"#4a5f78",rockB:"#d98438",mountain:"#d89258",mountainDark:"#7c4838",cliff:"#c46c3e",cliffDark:"#6a3c36",snow:"#f6ead4",trunk:"#82542e",waterDay:"#369ed8",waterNight:"#1f4ad4",bank:"#e0b468",road:"#d8a45c",skirtTop:"#b87430",skirtRock:"#563834"},snow:{sky:"#c2daf2",fog:"#d4e4f4",nightSky:"#14203c",nightFog:"#1c2d52",hemiSky:"#eef5ff",hemiGround:"#7e9cb8",nightHemiSky:"#7aa0e8",nightHemiGround:"#243658",sun:"#f6f9ff",moon:"#9ec2ff",treeA:"#3c7c66",treeB:"#265a4c",treeTip:"#eef6fc",rock:"#c4d2e0",rockB:"#7e94aa",mountain:"#e8eff6",mountainDark:"#7b92aa",cliff:"#8ca0b6",cliffDark:"#4e627a",snow:"#ffffff",trunk:"#524640",waterDay:"#56a8dc",waterNight:"#2458d8",bank:"#d4e2ee",road:"#c2cdd8",skirtTop:"#b8cade",skirtRock:"#46586e"},canyon:{sky:"#e6c49a",fog:"#dcc2a6",nightSky:"#1a1a36",nightFog:"#262448",hemiSky:"#f4e0c4",hemiGround:"#785a46",nightHemiSky:"#7884cc",nightHemiGround:"#2a2444",sun:"#ffe6c0",moon:"#94a6e8",treeA:"#588c56",treeB:"#386440",treeTip:"#78ac68",rock:"#7a685c",rockB:"#544842",mountain:"#967e6a",mountainDark:"#4c3e38",cliff:"#765d4e",cliffDark:"#3e312d",snow:"#eadcc8",trunk:"#5e4230",waterDay:"#3a94c8",waterNight:"#1e48c8",bank:"#b89672",road:"#c2986c",skirtTop:"#6e5646",skirtRock:"#342a28"},swamp:{sky:"#8ea0a6",fog:"#849a94",nightSky:"#141d30",nightFog:"#1a283e",hemiSky:"#cfe0e2",hemiGround:"#405c4a",nightHemiSky:"#6488c4",nightHemiGround:"#1e2e3c",sun:"#e4ecea",moon:"#82a8e0",treeA:"#467654",treeB:"#2c503c",treeTip:"#629468",rock:"#6e7870",rockB:"#4c5850",mountain:"#66746c",mountainDark:"#3e4a44",cliff:"#5e685e",cliffDark:"#343e3a",snow:"#ccd6d2",trunk:"#463e32",waterDay:"#346a64",waterNight:"#1a3c58",bank:"#687860",road:"#988868",skirtTop:"#344c3c",skirtRock:"#2a3434"},isles:{sky:"#82c4ee",fog:"#a6d4ee",nightSky:"#14203e",nightFog:"#1a2c54",hemiSky:"#d8f0ff",hemiGround:"#c8a464",nightHemiSky:"#7098e4",nightHemiGround:"#223254",sun:"#fff3d6",moon:"#92b8fa",treeA:"#58b454",treeB:"#2f8244",treeTip:"#80d266",rock:"#e8dac0",rockB:"#8ea6b8",mountain:"#dfd6c4",mountainDark:"#7e90a0",cliff:"#9ea296",cliffDark:"#5a646e",snow:"#f8f4ea",trunk:"#6e4e34",waterDay:"#2da6e8",waterNight:"#1a52e4",bank:"#e6ce96",road:"#d4b078",skirtTop:"#206ea8",skirtRock:"#243a54"},tomb:{sky:"#9888aa",fog:"#a89ab8",nightSky:"#16142c",nightFog:"#201c40",hemiSky:"#e0d4ee",hemiGround:"#544c68",nightHemiSky:"#7c78cc",nightHemiGround:"#262244",sun:"#f4e6da",moon:"#9ea0f0",treeA:"#585674",treeB:"#3e3c54",treeTip:"#787498",rock:"#9690a4",rockB:"#666074",mountain:"#7c748c",mountainDark:"#484256",cliff:"#8c849c",cliffDark:"#4c465e",snow:"#e8e0ee",trunk:"#443c46",waterDay:"#4868a0",waterNight:"#263c9e",bank:"#7a7288",road:"#b4a89c",skirtTop:"#4a445c",skirtRock:"#302c3e"},capital:{sky:"#e8be7e",fog:"#ebd0a4",nightSky:"#161838",nightFog:"#20244c",hemiSky:"#ffe8c8",hemiGround:"#3e7858",nightHemiSky:"#7690dc",nightHemiGround:"#242e54",sun:"#ffe8be",moon:"#94b4f8",treeA:"#5cb052",treeB:"#307e46",treeTip:"#84ce64",rock:"#dfd6c4",rockB:"#8292a2",mountain:"#d8d0be",mountainDark:"#748292",cliff:"#beb6a4",cliffDark:"#6a6e76",snow:"#f8f4e8",trunk:"#6d482e",waterDay:"#3a9ee0",waterNight:"#1e4ee0",bank:"#ccb888",road:"#cfa874",skirtTop:"#2f6e52",skirtRock:"#3e4858"}};function Rn(i){const t=parseInt(i.slice(1),16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function Cn(i,t,e){const n=Math.max(0,Math.min(1,e));return{r:i.r+(t.r-i.r)*n,g:i.g+(t.g-i.g)*n,b:i.b+(t.b-i.b)*n}}function de(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i||1e-6)));return n*n*(3-2*n)}function Yn(i,t,e){return 1-de(t,t+e,i)}const Wa={valley:["#2b7a5e","#246c54","#449e72"],meadow:["#3b8d56","#2f7a4a","#6eb25a"],hills:["#6c9844","#588238","#b2b458"],desert:["#e6a844","#d69436","#f2be5e"],snow:["#e4edf6","#d2e0ee","#f6faff"],canyon:["#9c8268","#826b56","#b89c80"],swamp:["#3f5f4a","#334f3e","#56785e"],isles:["#5ea65a","#488e4e","#d8be82"],tomb:["#544e68","#443f56","#6c6582"],capital:["#327f5e","#276c50","#4ea476"]};function Oo(i,t,e){let n=1e9;for(const s of i.rivers){const r=Ch(t,e,s.points);n=Math.min(n,r-s.width)}return n}function Bo(i,t,e){let n=1e9;for(const s of i.paths){const r=Ch(t,e,s.points);r<n&&(n=r)}return n}function Oh(i,t,e){if(!i.bridges)return{hit:!1,t:0,b:null};for(const n of i.bridges){const s=n.x2-n.x1,r=n.z2-n.z1,a=s*s+r*r||1;let o=((t-n.x1)*s+(e-n.z1)*r)/a;o=Math.max(0,Math.min(1,o));const l=n.x1+s*o,c=n.z1+r*o;if(Math.hypot(t-l,e-c)<n.w)return{hit:!0,t:o,b:n}}return{hit:!1,t:0,b:null}}function Ho(i,t,e){return Oh(i,t,e).hit}function bg(i,t,e){if(!i.islands)return!0;for(const n of i.islands)if(Math.hypot(t-n.x,e-n.z)<n.r)return!0;return Ho(i,t,e)}function Xa(i,t,e){let n=0;if(i.id===1){const s=1-de(-.8,2.2,t),r=Yn(Math.hypot(t+5,e),3.4,2.2);n=s*1.15+r*.35}else if(i.id===2){const s=1-de(4.2,5.8,Math.abs(e)),r=de(8.2,10.4,Math.abs(e));n=s*1.2+r*.85}else if(i.id===3){const s=Math.hypot(t+1.2,e-.2),r=Yn(s,10.5,2.4)*.95,a=Yn(s,5.2,2)*1.15;n=r+a}else if(i.id===4){const s=de(5.2,7.6,-e)*3.1,r=de(5.2,7.6,e)*3.1,a=(1-de(-1.5,1.8,t))*1.45;n=Math.max(a,s,r)}else if(i.id===5){const s=(1-de(-2.4,.8,t))*1.65,r=de(9.5,13.5,Math.hypot(t-4.5,e-.4))*1.1;if(n=Math.max(s,r),i.ice)for(const a of i.ice){const o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);if(o<1.25){const l=1-de(.82,1.22,o);n=n*(1-l)-.36*l}}}else if(i.id===6){const s=(1-de(.6,2.4,t))*1.65,r=de(5.4,7.2,t)*1.45;n=s+r}else if(i.id===7){const s=Yn(Math.hypot(t+1.5,e),4.6,2.6)*1.2,r=(Math.sin(t*.28)*Math.cos(e*.28)>.15?.55:.1)*de(6.5,10.5,Math.hypot(t+1.5,e));n=Math.max(.15,s+r)}else if(i.id===8){let s=-1.05;for(let r=0;r<(i.islands?.length??0);r++){const a=i.islands[r],o=Math.hypot(t-a.x,e-a.z),l=r===0?1.55:1.05,c=Yn(o,a.r*.72,a.r*.38),h=-1.05+(l+1.05)*c;h>s&&(s=h)}n=s}else if(i.id===9){const s=Math.max(Math.abs(t),Math.abs(e))*.75+Math.hypot(t,e)*.25,r=Yn(s,10.2,1.8)*.95,a=Yn(s,6.2,1.6)*.95,o=Yn(s,2.9,1.3)*.95;n=r+a+o}else if(i.id===10){const s=(1-de(4.6,6.8,t))*1.35,r=(1-de(-1.4,1,t))*1.45,a=de(5.5,8.2,-e)*(1-de(3.5,6.5,t))*.65;n=s+r+a}if(i.id!==8)for(const s of i.hills){const r=Math.hypot(t-s.x,e-s.z);if(r<s.r){const a=1-r/s.r;n+=s.h*a*a*.85}}return n}function Gc(i,t,e){const n=Oh(i,t,e);if(n.hit&&n.b){const r=Xa(i,n.b.x1,n.b.z1),a=Xa(i,n.b.x2,n.b.z2);return r+(a-r)*n.t+Math.sin(n.t*Math.PI)*.16}let s=Xa(i,t,e);if(i.rivers.length){const r=Oo(i,t,e);if(r<1.1){const a=i.id===6,o=a?-2.35:-.58,l=1-de(-.35,a?1.05:.75,r);s=s*(1-l)+o*l}}if(i.id===4){const r=Bo(i,t,e);if(r<2.2){const a=(1-de(-1.5,1.8,t))*1.45,o=1-de(1.1,2.2,r);s=s*(1-o)+a*o}}return s}function vl(i){const t=ci[i.biome],e=Rn(Wa[i.biome][0]),n=Rn(Wa[i.biome][1]),s=Rn(Wa[i.biome][2]),r=Rn(t.cliff),a=Rn(t.cliffDark),o=Rn(i.biome==="snow"?"#7ea8c8":i.biome==="swamp"?"#223634":i.biome==="canyon"?"#263040":"#1c629c"),l=Rn(t.bank),c=Rn(t.road),h=Cn(c,e,.32),u=Rn("#cfe8fa"),d=i.pads.filter(v=>v.kind!=="wall").map(v=>({x:v.x,z:v.z,h:Gc(i,v.x,v.z),r:v.kind==="castle"?2.4:1.45})),m=(v,p)=>{let f=Gc(i,v,p);for(const y of d){const x=Math.hypot(v-y.x,p-y.z);if(x<y.r+1.1){const g=1-de(y.r,y.r+1.1,x);f=f*(1-g)+y.h*g}}return f},_=(v,p)=>{const y=(m(v+.45,p)-m(v-.45,p))/.9,x=(m(v,p+.45)-m(v,p-.45))/(2*.45);return Math.hypot(y,x)};return{height:m,slope:_,water(v,p){return i.islands&&!bg(i,v,p)?!0:!i.rivers.length||Ho(i,v,p)?!1:Oo(i,v,p)<0},road(v,p){return Bo(i,v,p)<1.05},ice(v,p){if(!i.ice)return!1;for(const f of i.ice){const y=(v-f.x)/f.rx,x=(p-f.z)/f.rz;if(y*y+x*x<1)return!0}return!1},rgb(v,p){const f=m(v,p),y=_(v,p);if(this.water(v,p)&&f<-.05)return o;if(this.ice(v,p)&&f<.05)return u;const x=Math.sin(v*.42+p*.27)*.5+Math.cos(v*.21-p*.51)*.35+Math.sin(v*.93+p*.77)*.15;let g=Cn(e,n,(x+1)*.42);if(f>.65&&(g=Cn(g,s,Math.min(.85,(f-.65)/2.2))),i.islands&&f<.42&&f>=-.08)g=Cn(l,g,de(-.04,.42,f));else if(i.rivers.length&&!Ho(i,v,p)){const E=Oo(i,v,p);E>=0&&E<.65&&(g=Cn(l,g,E/.65))}const C=Bo(i,v,p),T=C<1.38&&!this.water(v,p);if(T)if(C<.92){const E=Math.sin(v*3.1)*Math.cos(p*2.9)*.06;g=Cn(c,h,.12+Math.max(0,E))}else g=Cn(h,g,(C-.92)/.46);if(!T&&y>.34){const E=de(.34,.68,y),R=.5+.5*Math.sin(f*3.6+v*.3),b=Cn(a,r,.35+R*.65);g=Cn(g,b,E)}return g}}}const wg={hunt:{reload:.5,dmg:9,range:8.6,speed:7.35,cd:7.2},heavy:{reload:.9,dmg:20,range:9.5,speed:6.55,cd:8},rune:{reload:.62,dmg:10,range:8.3,speed:7.05,cd:7.5}},Eg={spear:{hp:34,dmg:7,range:1.55,reload:.68,speed:3.35,r:.32},crossbow:{hp:22,dmg:11,range:7.6,reload:1.1,speed:3.15,r:.3},knight:{hp:74,dmg:15,range:1.7,reload:.8,speed:5.5,r:.42},fire:{hp:22,dmg:8,range:7.1,reload:1.22,speed:3.05,r:.3},golem:{hp:250,dmg:26,range:2.25,reload:1.3,speed:2.15,r:.72}},Tg={barrel:{hp:22,dmg:5,range:1.25,reload:.88,speed:1.7,r:.34,aggro:2.7},thrower:{hp:16,dmg:6,range:6.3,reload:1.4,speed:1.58,r:.3,aggro:6.3},bat:{hp:14,dmg:6,range:1.2,reload:.72,speed:3.3,r:.28,aggro:2.4,flying:!0},siege:{hp:100,dmg:18,range:6.5,reload:1.8,speed:1.1,r:.58,aggro:6.5,siege:!0,elite:!0},troll:{hp:175,dmg:14,range:1.7,reload:1.12,speed:1.3,r:.55,aggro:2.3,elite:!0},slime:{hp:40,dmg:7,range:1.3,reload:.95,speed:1.4,r:.42,aggro:2.2},slimelet:{hp:13,dmg:4,range:1.05,reload:.68,speed:1.85,r:.26,aggro:2},necro:{hp:48,dmg:8,range:7,reload:1.6,speed:1.2,r:.34,aggro:7},boss:{hp:800,dmg:22,range:2.2,reload:1.05,speed:1.32,r:1.05,aggro:3.2,elite:!0}};function qa(){return{id:0,side:"enemy",kind:"barrel",unit:null,x:0,z:0,hp:1,max:1,r:.3,fx:1,fz:0,flying:!1,alive:!0,flash:0,swing:0,speed:1,reload:1,cd:0,dmg:1,range:1,aoe:0,pathId:"",pi:0,follow:!1,homeX:0,homeZ:0,padId:"",burn:0,marked:0,knock:0,kx:0,kz:0,poise:0,special:2,charge:0,bossPhase:1,bossName:"",phases:1,siege:!1,elite:!1,wobble:Math.random(),moving:!1,aggro:3,struck:[]}}class Xr{state;level;opts;terrain;perks;mut;rng;hpScale;dmgScale;nextId=1;queue=[];phaseT=0;goldNag=0;aegis=!1;commandPost;focusId=null;grazed=new Set;constructor(t){this.opts=t,this.level=t.level,this.terrain=vl(t.level),this.perks=new Set(t.perks),this.mut=new Set(t.mutators),this.rng=ea(t.level.seed*997+13),this.hpScale=1+(t.level.id-1)*.04,this.dmgScale=1+(t.level.id-1)*.028,this.commandPost=!1;const e=wg[t.weapon],n=this.mut.has("frailKing")?56:112,s=t.level.pads.find(d=>d.kind==="castle"),r=s?.x??t.level.castle.x,a=s?.z??t.level.castle.z,o=t.level.pads.filter(d=>!(d.kind==="tower"&&this.mut.has("noTowers")||(d.kind==="mill"||d.kind==="field")&&!t.millOpen||d.hero&&!t.hasGolem)),l=qa();l.side="ally",l.kind="king",l.hp=n,l.max=n,l.speed=e.speed,l.dmg=e.dmg,l.range=e.range,l.reload=e.reload,l.r=.45,l.x=r+2.55,l.z=a+1.45,l.fx=1,l.fz=0;let c=t.level.startGold;this.mut.has("halfGold")&&(c=Math.max(4,Math.round(c*.5)));const h=t.endless?0:t.level.nights+(this.mut.has("longNights")?2:0);this.state={phase:"night",light:.14,gold:c,night:1,nightTotal:h,nextWaveIn:0,endless:t.endless,king:l,actors:[],buildings:[],coins:[],shots:[],floats:[],previews:[],hold:null,focusPad:null,actions:[],arm:0,banner:null,bannerT:0,result:null,events:[],skillCd:0,skillMax:e.cd,kingDown:0,invuln:0,shake:0,boss:null,econLost:!1,castleMin:1,canBank:!1,wheat:!1,meleeAlt:!1,rangedAlt:!1,weapon:t.weapon};const u=this.makeBuilding(o.find(d=>d.kind==="castle")??{id:"c",kind:"castle",x:r,z:a,rot:0,len:2.4,cost:0},1,null,null,0);this.state.buildings.push(u),this.beginWave(1,!0)}has(t){return this.perks.has(t)}consumeEvents(){const t=this.state.events;return this.state.events=[],t}grant(t){this.state.gold+=t}teleport(t,e){this.state.king.x=t,this.state.king.z=e,this.state.king.alive=!0,this.state.king.hp=this.state.king.max}forceNight(){this.state.phase==="dawn"?this.finishDawn():this.state.phase==="day"&&this.beginWave(this.state.night,!1)}buildAll(){this.grant(240);for(let t=0;t<4;t++)for(const e of this.levelPads()){const n=this.actionsFor(e.id);if(!n.length)continue;const s=n[0];this.state.gold>=s.cost&&this.apply(e.id,s)}}dress(){this.grant(80);for(const e of this.levelPads()){if(e.kind==="castle")continue;const n=this.actionsFor(e.id);n[0]&&(this.state.gold<n[0].cost&&this.grant(n[0].cost),this.apply(e.id,n[0]))}const t=this.state.buildings.find(e=>e.kind==="wall");if(t){let e=0;for(const n of this.state.actors)n.side==="ally"&&(n.x=t.x-1.3,n.z=t.z-1.4+e*.72,n.homeX=n.x,n.homeZ=n.z,n.follow=!1,e++)}this.state.king.x=(t?.x??this.state.king.x)-1.6,this.state.king.z=(t?.z??0)+2.1,this.state.king.fx=1,this.state.king.fz=0,this.state.gold=6,this.state.banner=null}suggest(){let t=null;for(const e of this.levelPads())this.actionsFor(e.id).forEach((s,r)=>{if(s.cost>this.state.gold)return;const a=this.scoreAction(e.kind,s,e.hero??!1);(!t||a>t.score)&&(t={padId:e.id,x:e.x,z:e.z,index:r,score:a})});return t}step(t,e){const n=this.state;if(n.bannerT=Math.max(0,n.bannerT-t),n.shake=Math.max(0,n.shake-t),n.skillCd=Math.max(0,n.skillCd-t),n.invuln=Math.max(0,n.invuln-t),this.goldNag=Math.max(0,this.goldNag-t),n.phase==="win"||n.phase==="lose"){this.decay(t),this.fadeLight(t);return}if(e.swapMelee&&(n.meleeAlt=!n.meleeAlt),e.swapRanged&&(n.rangedAlt=!n.rangedAlt),e.bank&&n.canBank){this.win();return}n.phase==="dusk"||n.phase==="dawn"?(this.phaseT-=t,n.nextWaveIn=n.phase==="dawn"?Math.max(0,this.phaseT):0,this.phaseT<=0&&(n.phase==="dusk"?this.beginWave(n.night,!1):this.finishDawn())):n.nextWaveIn=0,this.fadeLight(t),this.updateKing(t,e),this.updateBuild(t,e),e.skill&&this.trySkill(!1),e.rally?this.toggleGroup(1):e.group&&this.toggleGroup(e.group),n.phase==="night"&&this.updateSpawns(t),this.updateActors(t),this.updateDefenses(t),this.updateShots(t),this.updateCoins(t),this.decay(t),this.separate(),n.wheat=n.buildings.some(r=>r.kind==="mill"&&r.alive&&r.tier>=1),n.canBank=this.opts.endless&&n.phase==="dawn"&&n.night>=this.level.nights,this.syncBoss(),n.phase==="night"&&this.queue.every(r=>r.left<=0)&&!n.actors.some(r=>r.alive&&r.side==="enemy")&&this.beginDawn();const s=this.castle();s&&s.hp<=0&&this.lose()}actionsFor(t){const e=this.levelPads().find(s=>s.id===t);if(!e||this.state.phase==="win"||this.state.phase==="lose")return[];const n=this.building(t);if(e.kind==="castle")return this.castleActions(n);if(e.kind==="house")return this.tierActions(n,2,4,"house","house-a","house-b",this.opts.houseBranch);if(e.kind==="field")return n?[]:[{cost:1,key:"field",branch:null,unit:null,count:0,mode:"build"}];if(e.kind==="mill")return this.tierActions(n,3,5,"mill","mill-a","mill-b",this.opts.houseBranch);if(e.kind==="wall"){const s=e.cost||4;return this.tierActions(n,s,4,"wall","wall-a","wall-b",this.opts.wallBranch)}return e.kind==="tower"?this.tierActions(n,e.cost||3,5,"tower","tower-a","tower-b",this.opts.towerBranch):e.kind==="barracks"?this.barracksActions(e.hero??!1,e.cost||(e.hero?5:4),n):[]}scoreAction(t,e,n){const s=this.state.buildings.filter(a=>a.alive),r=a=>s.some(o=>o.kind===a);if(e.mode==="build"){if(t==="tower")return r("tower")?40:100;if(t==="wall")return r("wall")?55:92;if(t==="barracks"&&n)return 84;if(t==="barracks")return r("barracks")?48:78;if(t==="house")return s.filter(a=>a.kind==="house").length>=2?24:70;if(t==="mill")return r("mill")?10:64;if(t==="field")return r("mill")?46:18;if(t==="castle")return 36}return t==="tower"&&e.key==="tower-b"?62:t==="tower"?50:t==="wall"?44:t==="barracks"?42:t==="castle"?34:t==="mill"||t==="house"?30:12}tierActions(t,e,n,s,r,a,o){return t?t.tier>=2||!o?[]:[{cost:n,key:r,branch:"a",unit:null,count:0,mode:"upgrade"},{cost:n,key:a,branch:"b",unit:null,count:0,mode:"upgrade"}]:[{cost:e,key:s,branch:null,unit:null,count:0,mode:"build"}]}castleActions(t){return t?t.tier===1&&this.opts.castleBranch?[{cost:6,key:"castle-a",branch:"a",unit:null,count:0,mode:"upgrade"},{cost:6,key:"castle-b",branch:"b",unit:null,count:0,mode:"upgrade"}]:t.tier===2?[{cost:12,key:"castle-3",branch:t.branch,unit:null,count:0,mode:"upgrade"}]:[]:[]}barracksActions(t,e,n){if(!n){if(t)return[{cost:e,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"},{cost:e,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"}];if(this.opts.unlockAll){const l=[{cost:4,key:"unit-spear",branch:"a",unit:"spear",count:4,mode:"build"}];return this.opts.hasCross&&l.push({cost:4,key:"unit-crossbow",branch:"b",unit:"crossbow",count:4,mode:"build"}),this.opts.hasKnight&&l.push({cost:4,key:"unit-knight",branch:"a",unit:"knight",count:4,mode:"build"}),this.opts.hasFire&&l.push({cost:4,key:"unit-fire",branch:"b",unit:"fire",count:4,mode:"build"}),this.opts.hasGolem&&(l.push({cost:5,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"}),l.push({cost:5,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"})),l}const r=this.meleeUnit(),a=this.rangedUnit(),o=[this.unitAction(r,"a")];return a&&o.push(this.unitAction(a,"b")),o}if(n.unit==="golem")return n.tier>=2?[]:[{cost:6,key:"golem-3",branch:n.branch,unit:"golem",count:1,mode:"upgrade"}];if(n.count>=12)return[];const s=n.count+4;return[{cost:n.count===4?5:6,key:"reinforce",branch:n.branch,unit:n.unit,count:s,mode:"upgrade"}]}unitAction(t,e){return{cost:4,key:"unit-"+t,branch:e,unit:t,count:4,mode:"build"}}meleeUnit(){return this.opts.hasKnight&&this.state.meleeAlt?"spear":this.opts.hasKnight?"knight":"spear"}rangedUnit(){return!this.opts.hasCross&&!this.opts.hasFire?null:this.opts.hasFire&&this.opts.hasCross&&this.state.rangedAlt?"crossbow":this.opts.hasFire?"fire":this.opts.hasCross?"crossbow":null}updateKing(t,e){const n=this.state.king;if(n.flash=Math.max(0,n.flash-t),n.swing=Math.max(0,n.swing-t),n.cd=Math.max(0,n.cd-t),!n.alive){if(this.state.kingDown=Math.max(0,this.state.kingDown-t),this.state.kingDown<=0){const l=this.castle();n.alive=!0,n.hp=n.max*.7,n.x=(l?.x??0)+2.1,n.z=(l?.z??0)+1.2,this.state.invuln=1.6,n.fx=1,n.fz=0}return}const s=e.moveX,r=e.moveZ,a=Math.hypot(s,r)>.08;if(a){const l=this.speedOf(n);n.x+=s*l*t,n.z+=r*l*t,n.fx=s,n.fz=r,n.moving=!0}else n.moving=!1;this.clamp(n);const o=this.castle();if(o&&Math.hypot(n.x-o.x,n.z-o.z)<3.8&&n.hp<n.max&&(this.state.phase==="dawn"||n.flash<=0)&&(n.hp=Math.min(n.max,n.hp+(this.state.phase==="dawn"?16:6)*t)),n.cd<=0){const l=this.nearestFoe(n.x,n.z,this.rangeOf(n));if(l){if(!a){const u=Math.hypot(l.x-n.x,l.z-n.z)||1;n.fx=(l.x-n.x)/u,n.fz=(l.z-n.z)/u}const c=this.has("lone")&&!this.state.actors.some(u=>u.alive&&u.side==="ally"&&u.follow),h=n.dmg*(c?1.35:1);this.fire({x:n.x,z:n.z,y:1.15,tx:l.x,tz:l.z,ty:l.flying?1.5:.7,dmg:h,targetId:l.id,side:"ally",kind:this.state.weapon==="heavy"?"bolt":this.state.weapon==="rune"?"rune":"arrow",aoe:0,burn:0,bounce:this.state.weapon==="rune"?2:0,pierce:this.state.weapon==="heavy"?1:0,speed:18}),n.cd=n.reload*(this.has("quick")?.83:1)*(this.watch(n.x,n.z)?.88:1),n.swing=.22,this.state.events.push({t:"shoot",x:n.x,z:n.z})}}if(this.state.skillCd<=0&&this.state.phase==="night"){const l=this.foes().filter(h=>Math.hypot(h.x-n.x,h.z-n.z)<9.5),c=l[0]?this.nearestFoe(n.x,n.z,9.5):null;if(c&&(l.length>=2||Math.hypot(c.x-n.x,c.z-n.z)<7.5||c.kind==="boss")){const h=Math.hypot(c.x-n.x,c.z-n.z)||1;a||(n.fx=(c.x-n.x)/h,n.fz=(c.z-n.z)/h),this.trySkill(!0)}}}trySkill(t=!1){const e=this.state.king;if(!(!e.alive||this.state.skillCd>0)&&!(this.state.phase==="win"||this.state.phase==="lose")){if(!t){const n=this.state.weapon==="hunt"?3.2:2.2;e.x+=e.fx*n,e.z+=e.fz*n,this.clamp(e)}if(e.swing=.28,this.state.weapon==="hunt")for(let n=0;n<7;n++){const s=n/7*Math.PI*2;this.fire({x:e.x,z:e.z,y:1.4,tx:e.x+Math.cos(s)*2.4,tz:e.z+Math.sin(s)*2.4,ty:.2,dmg:e.dmg*.75,targetId:0,side:"ally",kind:"arrow",aoe:.85,burn:0,bounce:0,pierce:0,speed:14+n%3})}else if(this.state.weapon==="heavy"){const n=e.x+e.fx*12,s=e.z+e.fz*12;for(const r of this.foes())yi(r.x,r.z,e.x,e.z,n,s).d<.9&&this.hurtActor(r,e.dmg*1.55);this.fire({x:e.x,z:e.z,y:1.1,tx:n,tz:s,ty:.8,dmg:0,targetId:0,side:"ally",kind:"bolt",aoe:0,burn:0,bounce:0,pierce:0,speed:28})}else{const n=this.foes().map(s=>({foe:s,d:Math.hypot(s.x-e.x,s.z-e.z)})).filter(s=>s.d<11).sort((s,r)=>s.d-r.d).slice(0,3);for(const s of n)s.foe.marked=6.5,this.fire({x:e.x,z:e.z,y:1.2,tx:s.foe.x,tz:s.foe.z,ty:1,dmg:0,targetId:s.foe.id,side:"ally",kind:"mark",aoe:0,burn:0,bounce:0,pierce:0,speed:20})}this.state.skillCd=this.state.skillMax,this.state.events.push({t:"skill",x:e.x,z:e.z})}}updateBuild(t,e){const n=this.state;if(n.phase==="win"||n.phase==="lose"||!n.king.alive){n.hold=null,n.focusPad=null,n.actions=[];return}const s=this.findPad();if(s?.id!==this.focusId&&(this.focusId=s?.id??null,n.arm=0,n.hold=null),n.focusPad=s?.id??null,n.actions=s?this.actionsFor(s.id):[],s&&n.actions.length>1){const r=e.choicePick;if(n.arm=-1,r>=0&&r<n.actions.length){const a=n.actions[r];n.gold>=a.cost?(n.arm=r,this.apply(s.id,a)):this.goldNag<=0&&(this.say("no-gold"),n.shake=.2,this.goldNag=1.1)}n.hold=null;return}if(s&&n.actions.length===1){const r=Ba(n.arm,0,n.actions.length-1),a=n.actions[r];if(n.gold>=a.cost){const l=n.hold&&n.hold.mode==="build"&&Math.abs(n.hold.x-s.x)<.05&&Math.abs(n.hold.z-s.z)<.05&&n.hold?n.hold.p:0,c=Math.min(1,l+t/.55);n.hold={mode:"build",p:c,x:s.x,z:s.z},c>=1&&(this.apply(s.id,a),n.hold=null);return}}n.hold=null}apply(t,e){const n=this.levelPads().find(r=>r.id===t);if(!n||this.state.gold<e.cost)return;this.state.gold-=e.cost;let s=this.building(t);if(!s)s=this.makeBuilding(n,1,e.branch,e.unit,e.count),this.state.buildings.push(s);else{s.tier+=1,e.branch&&(s.branch=e.branch),e.unit&&(s.unit=e.unit),e.count&&(s.count=e.count);const r=s.max;s.max=this.maxHp(s),s.hp=Math.min(s.max,s.hp+(s.max-r)),s.pop=0}s.kind==="castle"&&s.branch==="b"&&(this.commandPost=!0),s.kind==="barracks"&&this.refill(s),s.pop=0,this.state.events.push({t:"build",x:n.x,z:n.z})}beginWave(t,e){this.state.phase="night",this.state.nextWaveIn=0,this.aegis=this.has("aegis");const n=this.waveFor(t);this.queue=n.map((s,r)=>({type:s.type,path:s.path,left:s.count,every:Math.max(.35,s.gap),t:e&&r===0?Math.min(s.delay,.8):s.delay,boss:s.boss}))}beginDawn(){if(this.state.phase==="night"){if(this.state.phase="dawn",this.phaseT=4,this.state.nextWaveIn=4,this.has("mender"))for(const t of this.state.buildings)t.alive&&(t.hp=Math.min(t.max,t.hp+t.max*.2));for(const t of this.state.buildings){const e=t.kind==="house"||t.kind==="mill"||t.kind==="field",n=t.hp<t.max-.75;if(!t.alive)t.alive=!0,t.hp=t.max,t.pop=0;else if(e&&n)t.hp=t.max;else if(e){let s=this.income(t);s>0&&this.has("harvest")&&(s+=1),this.mut.has("halfGold")&&(s=Math.round(s*.5)),s>0&&(this.dropCoin(t.x,t.z,s),this.float(t.x,t.z,"+"+s))}else t.hp=t.max}if(this.has("dawn")){const t=this.mut.has("halfGold")?1:2,e=this.castle();e&&(this.dropCoin(e.x+1.4,e.z+.4,t),this.float(e.x,e.z,"+"+t))}for(const t of this.state.buildings)t.kind==="barracks"&&t.alive&&this.refill(t);this.refreshPreview(),this.state.events.push({t:"dawn",x:this.state.king.x,z:this.state.king.z})}}finishDawn(){if(this.state.endless||this.state.night<this.state.nightTotal){this.state.night+=1,this.beginWave(this.state.night,!1);return}this.win()}win(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="win",this.state.result=this.makeResult(!0),this.say("win"),this.state.events.push({t:"win",x:this.state.king.x,z:this.state.king.z}))}lose(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="lose",this.state.result=this.makeResult(!1),this.say("lose"),this.state.events.push({t:"lose",x:this.castle()?.x??0,z:this.castle()?.z??0}))}makeResult(t){const e=1+this.opts.mutators.length*.5,n=t?1+(this.state.castleMin>=.7?1:0)+(this.state.econLost?0:1):0,s=Math.round((t?n*120:Math.max(0,this.state.night-1)*25)*e+this.state.gold);return{win:t,stars:n,score:s,nights:t?this.state.night:Math.max(0,this.state.night-1),gold:this.state.gold,econLost:this.state.econLost,castleRatio:this.state.castleMin,commandPost:this.commandPost}}updateSpawns(t){for(const e of this.queue){if(e.left<=0||(e.t-=t,e.t>0))continue;if(this.foes().length>=74&&e.type!=="boss"){e.t=.35;continue}const n=this.level.paths.find(r=>r.id===e.path)??this.level.paths[0],s=n.points[0];this.spawnEnemy(e.type,n.id,0,s.x,s.z,e.boss??null),e.left-=1,e.t+=e.every}}updateActors(t){const e=this.state.actors.length;for(let n=0;n<e;n++){const s=this.state.actors[n];if(s.alive){if(s.flash=Math.max(0,s.flash-t),s.swing=Math.max(0,s.swing-t),s.cd=Math.max(0,s.cd-t),s.marked=Math.max(0,s.marked-t),s.poise=Math.max(0,s.poise-t),s.burn>0&&(s.burn-=t,s.hp-=3.1*t,s.hp<=0)){this.killActor(s);continue}s.side==="ally"?this.updateAlly(s,t):this.updateFoe(s,t)}}this.state.actors=this.state.actors.filter(n=>n.alive)}updateAlly(t,e){const n=this.speedOf(t);if(t.charge>0){t.charge-=e,t.x+=t.fx*n*2.8*e,t.z+=t.fz*n*2.8*e,t.moving=!0;for(const l of this.foes())if(!t.struck.includes(l.id)&&Math.hypot(l.x-t.x,l.z-t.z)<t.r+l.r+.15){t.struck.push(l.id);const c=this.has("cavalry")?2.5:1.65;this.hurtActor(l,t.dmg*c),l.knock=Math.max(l.knock,.2),l.kx=t.fx*7,l.kz=t.fz*7}return}t.special-=e;const s=this.sortieTarget(t),r=s?Math.hypot(s.x-t.x,s.z-t.z):99;if(t.unit==="golem"&&t.special<=0&&s&&r<t.aoe+.3){for(const l of this.foes())Math.hypot(l.x-t.x,l.z-t.z)<=t.aoe&&this.hurtActor(l,t.dmg*1.15);t.special=4.1,t.swing=.35,this.state.shake=Math.max(this.state.shake,.22),this.state.events.push({t:"slam",x:t.x,z:t.z})}if(t.unit==="knight"&&t.special<=0&&s&&r<6.4&&r>1.5){const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l,t.struck=[],t.charge=.36,t.special=5;return}let a=t.homeX,o=t.homeZ;if(t.follow){const l=this.slot(t);a=l.x,o=l.z}if(s&&r<=t.range+.05){t.cd<=0&&this.allyStrike(t,s),t.moving=!1;const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l}else if(s){const l=t.unit==="crossbow"||t.unit==="fire",c=l?Math.max(1.2,t.range-.6):0;if(l&&r<=c+.4){t.moving=!1;const h=r||1;t.fx=(s.x-t.x)/h,t.fz=(s.z-t.z)/h,t.cd<=0&&this.allyStrike(t,s)}else if(l&&r>c){const h=r||1;this.move(t,s.x-(s.x-t.x)/h*c,s.z-(s.z-t.z)/h*c,n,e)}else this.move(t,s.x,s.z,n,e)}else this.move(t,a,o,n,e),Math.hypot(t.x-a,t.z-o)<1.2&&t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+t.max*.12*e))}sortieTarget(t){const e=this.foes();if(!e.length)return null;const n=this.castle();let s=null,r=1/0;for(const a of e){const o=Math.hypot(a.x-t.x,a.z-t.z);if(o>48)continue;const l=n?Math.hypot(a.x-n.x,a.z-n.z):0,c=o+l*.35;c<r&&(r=c,s=a)}return s}allyStrike(t,e){if(t.cd=t.reload*(this.watch(t.x,t.z)?.88:1),t.swing=.18,t.unit==="spear"||t.unit==="knight"||t.unit==="golem"){const s=(t.unit==="golem",t.dmg);if(this.hurtActor(e,s),t.unit==="spear"&&e.poise<=0){const r=Math.hypot(e.x-t.x,e.z-t.z)||1;e.knock=.16,e.kx=(e.x-t.x)/r*6.5,e.kz=(e.z-t.z)/r*6.5,e.poise=2}if(t.unit==="golem")for(const r of this.foes())r!==e&&Math.hypot(r.x-t.x,r.z-t.z)<1.25&&this.hurtActor(r,t.dmg*.45);this.state.events.push({t:"hit",x:e.x,z:e.z});return}const n=t.unit==="fire";this.fire({x:t.x,z:t.z,y:.85,tx:e.x,tz:e.z,ty:e.flying?1.45:.6,dmg:t.dmg,targetId:e.id,side:"ally",kind:n?"fire":"bolt",aoe:n?1.65:0,burn:n?this.has("ember")?4.4:2.2:0,bounce:0,pierce:0,speed:16}),this.state.events.push({t:"shoot",x:t.x,z:t.z})}updateFoe(t,e){if(t.kind==="boss"&&this.updateBoss(t,e),t.kind==="necro"&&(t.special-=e,t.special<=0&&(this.spawnEnemy("barrel",t.pathId,t.pi,t.x+.35,t.z+.2,null),t.special=5.6)),t.knock>0){t.knock-=e,t.x+=t.kx*e,t.z+=t.kz*e,t.kind==="boss"&&this.bossTouch(t);return}if(t.cd=Math.max(0,t.cd-e),t.flying){this.updateBat(t,e);return}const n=this.speedOf(t),s=this.level.paths.find(u=>u.id===t.pathId)??this.level.paths[0],r=this.wallOnRoute(t,s.points);if(t.siege&&r&&Math.hypot(r.x-t.x,r.z-t.z)<t.range+.4){this.strikeBuilding(t,r);return}if(r&&this.touchWall(t,r)){this.strikeBuilding(t,r),r.branch==="b"&&r.alive&&t.range<2.2&&this.hurtActor(t,7);return}const a=this.castle(),o=this.nearestPrey(t),l=t.pi>=s.points.length?{x:a?.x??0,z:a?.z??0}:s.points[t.pi],c=Math.hypot(t.x-l.x,t.z-l.z);if(o&&c<6.2){Math.hypot(o.x-t.x,o.z-t.z)<=t.range+o.r*.2?this.strikeActor(t,o):this.move(t,o.x,o.z,n,e);return}if(t.pi>=s.points.length&&a){Math.hypot(a.x-t.x,a.z-t.z)<=t.range+1.3?this.strikeBuilding(t,a):this.move(t,a.x,a.z,n,e);return}this.move(t,l.x,l.z,n,e)<.42&&t.pi<s.points.length&&(t.pi+=1)}updateBat(t,e){const n=this.nearestPrey(t),s=this.nearestLiveBuilding(t.x,t.z),r=n&&Math.hypot(n.x-t.x,n.z-t.z)<4.2?n:s?{x:s.x,z:s.z}:null;if(!r)return;const a=Math.hypot(r.x-t.x,r.z-t.z);n&&a<=t.range+.2&&r===n?this.strikeActor(t,n):s&&a<=t.range+.8&&!n?this.strikeBuilding(t,s):this.move(t,r.x,r.z,this.speedOf(t),e)}updateBoss(t,e){const n=t.hp/t.max,s=t.phases>=3?n<=.33?3:n<=.66?2:1:n<=.45?2:1;if(s!==t.bossPhase&&(t.bossPhase=s,this.say("boss-"+s,{name:t.bossName}),this.state.events.push({t:"skill",x:t.x,z:t.z})),t.special-=e,!(t.special>0))if(t.bossPhase<=1){for(let r=0;r<3;r++)this.spawnEnemy("barrel",t.pathId,t.pi,t.x+(r-1)*.45,t.z,null);t.special=7.2}else if(t.bossPhase===2)t.knock=.42,t.kx=t.fx*8,t.kz=t.fz*8,this.grazed.clear(),t.special=5.2,this.state.events.push({t:"slam",x:t.x,z:t.z});else{for(const a of this.troops())Math.hypot(a.x-t.x,a.z-t.z)<3.3&&this.hurtActor(a,t.dmg*.8);const r=this.castle();r&&Math.hypot(r.x-t.x,r.z-t.z)<3.6&&this.hurtBuilding(r,t.dmg),this.spawnEnemy("bat",t.pathId,t.pi,t.x,t.z,null),this.spawnEnemy("bat",t.pathId,t.pi,t.x+.5,t.z,null),t.special=4,this.state.shake=.3,this.state.events.push({t:"boom",x:t.x,z:t.z})}}bossTouch(t){for(const e of this.state.buildings){if(!e.alive)continue;const n=e.kind==="wall"?1.3:1.6;this.grazed.has(e.padId)||Math.hypot(e.x-t.x,e.z-t.z)<n&&(this.grazed.add(e.padId),this.hurtBuilding(e,t.dmg*.5))}}updateDefenses(t){if(!(this.state.phase!=="night"&&this.state.phase!=="dusk")){for(const e of this.state.buildings)if(e.alive){if(e.cd=Math.max(0,e.cd-t),e.kind==="tower"){const n=this.towerStats(e);if(e.cd>0)continue;const s=this.towerTarget(e.x,e.z,n.range,n.mode);if(!s)continue;this.fire({x:e.x,z:e.z,y:2.1,tx:s.x,tz:s.z,ty:s.flying?1.5:.7,dmg:n.dmg,targetId:s.id,side:"ally",kind:"bolt",aoe:0,burn:0,bounce:0,pierce:0,speed:20}),e.cd=n.reload,this.state.events.push({t:"shoot",x:e.x,z:e.z})}if(e.kind==="castle"&&e.tier>=2){if(e.cd>0)continue;const n=this.hill(e.x,e.z)?12.2:10.4,s=this.nearestFoe(e.x,e.z,n);if(!s)continue;this.fire({x:e.x,z:e.z,y:2.4,tx:s.x,tz:s.z,ty:s.flying?1.5:.8,dmg:e.tier>=3?18:14,targetId:s.id,side:"ally",kind:"ball",aoe:0,burn:0,bounce:0,pierce:0,speed:17}),e.cd=e.tier>=3?.85:1.25}}}}updateShots(t){for(const e of this.state.shots){if(e.gone)continue;if(e.targetId){const l=this.actorById(e.targetId);l&&l.alive&&(e.tx+=(l.x-e.tx)*.45,e.tz+=(l.z-e.tz)*.45)}const n=e.tx-e.x,s=e.tz-e.z,r=e.ty-e.y,a=Math.hypot(n,s,r)||1e-4,o=e.speed*t;o>=a?(e.x=e.tx,e.z=e.tz,e.y=e.ty,this.impact(e),e.gone=!0):(e.x+=n/a*o,e.z+=s/a*o,e.y+=r/a*o)}this.state.shots.length>100&&this.state.shots.splice(0,this.state.shots.length-80),this.state.shots=this.state.shots.filter(e=>!e.gone)}impact(t){if(t.dmg<=0&&t.kind!=="fire")return;if(t.side==="ally"){const s=t.targetId?this.actorById(t.targetId):void 0;if(t.aoe>0){for(const r of this.foes())Math.hypot(r.x-t.x,r.z-t.z)<=t.aoe&&(this.hurtActor(r,t.dmg),t.burn>0&&(r.burn=Math.max(r.burn,t.burn)));this.state.events.push({t:"boom",x:t.x,z:t.z})}else if(s&&s.alive){if(this.hurtActor(s,t.dmg),t.burn>0&&(s.burn=Math.max(s.burn,t.burn)),t.pierce>0)for(const r of this.foes())r!==s&&yi(r.x,r.z,t.ox,t.oz,t.tx,t.tz).d<.75&&this.hurtActor(r,t.dmg*.7);if(t.bounce>0){let r=null,a=4.2;for(const o of this.foes()){if(!o.alive||o===s)continue;const l=Math.hypot(o.x-s.x,o.z-s.z);l<a&&(a=l,r=o)}r&&this.fire({x:s.x,z:s.z,y:.8,tx:r.x,tz:r.z,ty:.7,dmg:t.dmg*.75,targetId:r.id,side:"ally",kind:"rune",aoe:0,burn:0,bounce:t.bounce-1,pierce:0,speed:16})}}return}const e=this.state.king;if(e.alive&&Math.hypot(e.x-t.x,e.z-t.z)<.8){this.hurtActor(e,t.dmg);return}for(const s of this.troops())if(Math.hypot(s.x-t.x,s.z-t.z)<.7){this.hurtActor(s,t.dmg);return}const n=this.nearestLiveBuilding(t.x,t.z);n&&Math.hypot(n.x-t.x,n.z-t.z)<1.8&&this.hurtBuilding(n,t.dmg)}updateCoins(t){const e=this.state.king,n=[];for(const s of this.state.coins){if(s.vy-=16*t,s.y+=s.vy*t,s.y<.22&&(s.y=.22,s.vy=Math.abs(s.vy)*.42,s.vy<.35&&(s.vy=0)),s.age+=t,e.alive){const r=e.x-s.x,a=e.z-s.z,o=Math.hypot(r,a);if(o<4.4||s.age>10){const l=o<4.4?14.5:4.2;s.x+=r/(o||1)*l*t,s.z+=a/(o||1)*l*t}if(o<.72){this.state.gold+=s.value,this.float(e.x,e.z,"+"+s.value),this.state.events.push({t:"coin",x:e.x,z:e.z});continue}}n.push(s)}this.state.coins=n,this.state.floats=this.state.floats.filter(s=>(s.y+=t*.7,s.life-=t,s.life>0))}decay(t){for(const e of this.state.buildings)e.pop=Math.min(1,e.pop+t*2.4)}fadeLight(t){const e=this.state.phase==="lose"?.38:this.state.phase==="night"||this.state.phase==="dusk"?.14+Math.min(.22,(this.state.night-1)*.035):0;this.state.light+=(e-this.state.light)*(1-Math.exp(-t*1.7))}toggleGroup(t){const e=this.troops().filter(s=>t===1?!0:t===2?s.unit==="spear"||s.unit==="knight":t===3?s.unit==="crossbow"||s.unit==="fire":s.unit==="golem");if(!e.length)return;const n=e.some(s=>!s.follow);for(const s of e)s.follow=n,n||(s.homeX=s.x,s.homeZ=s.z);this.state.events.push({t:"ui",x:this.state.king.x,z:this.state.king.z})}slot(t){const e=this.state.king,n=this.troops().filter(l=>l.follow).sort((l,c)=>l.id-c.id),s=Math.max(0,n.findIndex(l=>l.id===t.id)),r=(s%2===0?-1:1)*Math.ceil((s+1)/2),a=-e.fz,o=e.fx;return{x:e.x-e.fx*1.05+a*r*.78,z:e.z-e.fz*1.05+o*r*.78}}fire(t){this.state.shots.push({...t,id:this.nextId++,ox:t.x,oz:t.z,gone:!1})}spawnEnemy(t,e,n,s,r,a){if(t!=="boss"&&this.foes().length>=78)return;const o=Tg[t],l=qa();l.id=this.nextId++,l.side="enemy",l.kind=t;const c=a?a.hp:o.hp*this.hpScale;l.hp=c,l.max=c,l.dmg=o.dmg*(a?1:this.dmgScale),l.range=o.range,l.reload=o.reload,l.speed=o.speed,l.r=a?1.08:o.r,l.flying=!!o.flying,l.siege=!!o.siege,l.elite=!!o.elite||!!a,l.x=s,l.z=r,l.pathId=e,l.pi=n,l.wobble=this.rng(),l.aggro=o.aggro,a&&(l.bossName=a.name,l.phases=a.phases,l.bossPhase=1,l.special=2.5,this.say("boss-1",{name:a.name}));const h=this.castle(),u=(h?.x??0)-s,d=(h?.z??0)-r,m=Math.hypot(u,d)||1;l.fx=u/m,l.fz=d/m,this.state.actors.push(l)}refill(t){if(!t.unit)return;for(const s of this.state.actors)s.padId===t.padId&&s.unit!==t.unit&&(s.alive=!1);const e=this.state.actors.filter(s=>s.alive&&s.padId===t.padId&&s.unit===t.unit);if(t.unit==="golem"){const s=this.golemNumbers(t);if(e[0]){const r=e[0].hp/e[0].max;e[0].max=s.hp,e[0].hp=Math.max(e[0].hp,s.hp*r),e[0].dmg=s.dmg,e[0].aoe=s.aoe;return}this.spawnTroop(t,0,s);return}const n=t.count-e.length;for(let s=0;s<n;s++)this.spawnTroop(t,e.length+s,null)}spawnTroop(t,e,n){const s=t.unit;if(!s)return;const r=Eg[s],a=qa();a.id=this.nextId++,a.side="ally",a.kind=s,a.unit=s;const o=n?n.hp:r.hp*(this.has("heart")&&s==="golem"?1.4:1);a.hp=o,a.max=o,a.dmg=n?n.dmg:r.dmg,a.range=r.range,a.reload=r.reload,a.speed=r.speed,a.r=r.r,a.aoe=n?n.aoe:s==="golem"?2.25:0,a.padId=t.padId,a.follow=!1,a.special=1.2+e*.15;const l=-Math.sin(t.rot),c=-Math.cos(t.rot),h=Math.cos(t.rot),u=-Math.sin(t.rot),d=(e-1.5)*.72;a.x=t.x+l*1.35+h*d,a.z=t.z+c*1.35+u*d,a.homeX=a.x,a.homeZ=a.z,a.fx=l||1,a.fz=c,a.wobble=this.rng(),this.state.actors.push(a)}golemNumbers(t){let e=250,n=26,s=2.25;return this.has("heart")&&(e*=1.4),t.branch==="a"&&(e*=1.55),t.branch==="b"&&(s=3.35,n*=1.22),t.tier>=2&&(e*=1.28,n*=1.22),{hp:e,dmg:n,aoe:s}}makeBuilding(t,e,n,s,r){const a={padId:t.id,kind:t.kind,x:t.x,z:t.z,rot:t.rot,len:t.len,tier:e,branch:n,unit:s,count:r,hp:1,max:1,alive:!0,pop:0,cd:.2,gate:!!t.gate,hero:!!t.hero};return a.max=this.maxHp(a),a.hp=a.max,a}maxHp(t){let n={castle:580,house:100,field:56,mill:86,wall:240,tower:180,barracks:120}[t.kind];return t.kind==="wall"&&t.branch==="a"&&(n*=2),t.kind==="wall"&&t.branch==="b"&&(n*=1.22),t.kind==="wall"&&this.has("bastion")&&(n*=1.3),t.kind==="castle"&&t.branch==="a"&&(n*=1.6),t.kind==="castle"&&t.tier>=3&&(n*=1.28),n}income(t){return t.kind==="house"?t.branch==="a"?4:t.branch==="b"?3:2:t.kind==="mill"?t.branch==="a"?6:t.branch==="b"?4:3:t.kind==="field"?this.state.buildings.some(n=>n.kind==="mill"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t.x,n.z-t.z)<7.5)?2:1:0}towerStats(t){let e=12,n=8.3,s=.8,r="any";return t.branch==="a"&&(e=6.5,n=7.7,s=.28),t.branch==="b"&&(e=30,n=12.4,s=1.62,r="sniper"),this.hill(t.x,t.z)&&(n*=1.18),{dmg:e,range:n,reload:s,mode:r}}towerTarget(t,e,n,s){let r=null,a=-1e9;for(const o of this.foes()){const l=Math.hypot(o.x-t,o.z-e);if(l>n)continue;let c=-l;s==="sniper"&&((o.siege||o.kind==="boss"||o.kind==="troll")&&(c+=30),o.flying&&(c+=10)),c>a&&(a=c,r=o)}return r}waveFor(t){let e;return t<=this.level.waves.length?e=this.level.waves[t-1].map(n=>({...n,boss:n.boss?{...n.boss}:void 0})):this.opts.endless?e=this.procedural(t):e=this.level.waves[this.level.waves.length-1].filter(s=>s.type!=="boss").map(s=>({...s,count:Math.ceil(s.count*1.2)})),this.mut.has("moreBats")&&t>=2&&(e=e.concat([{path:this.level.paths[0].id,type:"bat",count:3+Math.floor(t/2),delay:1,gap:.8}])),e}procedural(t){const e=["barrel","thrower","bat","slime","siege","troll"],n=[],s=this.level.paths,r=Math.min(s.length,2+Math.floor(t/5));for(let a=0;a<r;a++){const o=e[(a+Math.floor(t/3))%e.length];n.push({path:s[a%s.length].id,type:o,count:4+Math.floor(t*.7),delay:a*1.4,gap:.7})}return t%5===0&&n.push({path:s[0].id,type:"boss",count:1,delay:3,gap:1,boss:{name:"长夜巨像",hp:700+t*70,phases:3}}),n}refreshPreview(){const t=this.waveFor(this.state.night),e=new Map;for(const s of t){const r=e.get(s.path)??[],a=r.find(o=>o.type===s.type);a?a.count+=s.count:r.push({type:s.type,count:s.count}),e.set(s.path,r)}const n=[];for(const[s,r]of e){const a=this.level.paths.find(d=>d.id===s)??this.level.paths[0],o=a.points[0],l=a.points[1]??o,c=l.x-o.x,h=l.z-o.z,u=Math.hypot(c,h)||1;n.push({path:s,x:o.x+c/u*1.1,z:o.z+h/u*1.1,stacks:r})}this.state.previews=n}findPad(){const t=this.state.king;let e=null;for(const n of this.levelPads()){if(this.actionsFor(n.id).length===0)continue;let s=Math.hypot(t.x-n.x,t.z-n.z),r=n.kind==="castle"?3.35:2.15;if(n.kind==="wall"){const[a,o]=Oa(n.x,n.z,n.rot,n.len);s=yi(t.x,t.z,a.x,a.z,o.x,o.z).d,r=1.85}s<r&&(!e||s<e.d)&&(e={id:n.id,x:n.x,z:n.z,d:s})}return e}wallOnRoute(t,e){let n=null,s=t.siege?t.range:1.15;for(const r of this.state.buildings){if(r.kind!=="wall"||!r.alive||this.distPath(r.x,r.z,e)>2.3)continue;const[a,o]=Oa(r.x,r.z,r.rot,r.len),l=yi(t.x,t.z,a.x,a.z,o.x,o.z).d;l<s&&(s=l,n=r)}return n}touchWall(t,e){const[n,s]=Oa(e.x,e.z,e.rot,e.len);return yi(t.x,t.z,n.x,n.z,s.x,s.z).d<t.r+.55}distPath(t,e,n){let s=1e9;for(let r=0;r<n.length-1;r++)s=Math.min(s,yi(t,e,n[r].x,n[r].z,n[r+1].x,n[r+1].z).d);return s}nearestPrey(t){let e=null,n=t.aggro;const s=r=>{if(!r.alive||r.side!=="ally")return;const a=Math.hypot(r.x-t.x,r.z-t.z);a<n&&(n=a,e=r)};s(this.state.king);for(const r of this.state.actors)s(r);return e}nearestFoe(t,e,n){let s=null,r=n;for(const a of this.foes()){const o=Math.hypot(a.x-t,a.z-e);o<r&&(r=o,s=a)}return s}nearestLiveBuilding(t,e){let n=null,s=1e9;for(const r of this.state.buildings){if(!r.alive)continue;const a=Math.hypot(r.x-t,r.z-e),o=r.kind==="castle"?-.4:r.kind==="wall"?.8:0;a+o<s&&(s=a+o,n=r)}return n}strikeActor(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4){this.fire({x:t.x,z:t.z,y:t.flying?1.5:.8,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:e.id,side:"enemy",kind:"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:12});return}this.hurtActor(e,this.foeDamage(t)),this.state.events.push({t:"hit",x:e.x,z:e.z})}strikeBuilding(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4&&t.kind!=="boss"){this.fire({x:t.x,z:t.z,y:.9,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:0,side:"enemy",kind:"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:11});return}this.hurtBuilding(e,this.foeDamage(t)),this.state.events.push({t:"hit",x:e.x,z:e.z})}foeDamage(t){let e=t.dmg;return t.kind==="boss"&&t.bossPhase===3&&(e*=1.65),t.kind==="boss"&&t.bossPhase===2&&(e*=1.25),e}hurtActor(t,e){if(!t.alive||e<=0||t.kind==="king"&&this.state.invuln>0)return;let n=e;t.marked>0&&(n*=1.3),t.side==="ally"&&this.keepAura(t.x,t.z)&&(n*=.85),t.side==="ally"&&t.unit&&!t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(n*=.83),t.hp-=n,t.flash=.1,t.hp<=0&&this.killActor(t)}hurtBuilding(t,e){if(!(!t.alive||e<=0)){if(t.kind==="castle"&&this.aegis){this.aegis=!1,this.say("aegis"),this.state.events.push({t:"ui",x:t.x,z:t.z});return}t.hp-=e,t.kind==="castle"&&(this.state.castleMin=Math.min(this.state.castleMin,Math.max(0,t.hp)/t.max)),t.hp<=0&&this.killBuilding(t)}}killActor(t){if(t.alive){if(t.alive=!1,t.hp=0,t.kind==="king"){this.state.kingDown=4.4,this.say("down"),this.state.events.push({t:"hit",x:t.x,z:t.z});return}if(t.side==="enemy"){t.kind==="slime"&&(this.spawnEnemy("slimelet",t.pathId,t.pi,t.x+.4,t.z,null),this.spawnEnemy("slimelet",t.pathId,t.pi,t.x-.35,t.z+.2,null));const e=t.kind==="boss"||t.elite||this.state.night===1?1:this.has("bounty")?.95:.8;if(this.rng()<e){const n=t.kind==="boss"?6:t.elite?3:1;this.dropCoin(t.x,t.z,n)}this.state.events.push({t:t.elite?"boom":"hit",x:t.x,z:t.z})}}}killBuilding(t){if(t.alive){if(t.alive=!1,t.hp=0,(t.kind==="house"||t.kind==="mill"||t.kind==="field")&&(this.state.econLost=!0),t.kind==="barracks")for(const e of this.state.actors)e.padId===t.padId&&(e.alive=!1);this.state.events.push({t:"boom",x:t.x,z:t.z}),t.kind==="castle"&&this.lose()}}dropCoin(t,e,n){this.state.coins.push({id:this.nextId++,x:t+(this.rng()-.5)*.7,z:e+(this.rng()-.5)*.7,y:.7,vy:3.4+this.rng()*1.4,value:n,age:0})}float(t,e,n){this.state.floats.push({id:this.nextId++,x:t,z:e,y:1.4,text:n,life:1.3})}say(t,e={}){this.state.banner={id:t,...e},this.state.bannerT=t.startsWith("tut")?3.2:2.3}move(t,e,n,s,r){const a=e-t.x,o=n-t.z,l=Math.hypot(a,o);if(l<.04)return t.moving=!1,0;const c=Math.min(l,s*r);return t.x+=a/l*c,t.z+=o/l*c,t.fx=a/l,t.fz=o/l,t.moving=c>.001,(t.side==="ally"||t.kind==="king")&&this.clamp(t),l-c}clamp(t){const e=this.level.spanX*.46,n=this.level.spanZ*.46;t.x=Ba(t.x,-e,e),t.z=Ba(t.z,-n,n)}separate(){const t=this.state.actors.filter(e=>e.alive&&!e.flying);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];if(s.side!==r.side)continue;let a=r.x-s.x,o=r.z-s.z;const l=Math.hypot(a,o)||1e-4,c=s.r+r.r*.85;if(l>=c)continue;const h=(c-l)*.5/l;a*=h,o*=h,s.x-=a,s.z-=o,r.x+=a,r.z+=o}}speedOf(t){let e=t.speed;return t.side==="ally"&&t.unit&&this.has("march")&&(e*=1.25),t.side==="ally"&&t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(e*=1.4),this.level.mud&&!t.flying&&(e*=.84),!t.flying&&this.terrain.water(t.x,t.z)&&(e*=.78),t.side==="enemy"&&this.mut.has("haste")&&(e*=1.28),t.kind==="boss"&&t.bossPhase===2&&(e*=1.45),t.kind==="boss"&&t.bossPhase===3&&(e*=1.2),e}rangeOf(t){return t.range*(this.hill(t.x,t.z)?1.18:1)}hill(t,e){return this.terrain.height(t,e)>.85}watch(t,e){return this.state.buildings.some(n=>n.kind==="house"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t,n.z-e)<5.6)}keepAura(t,e){const n=this.castle();return!!(n&&n.alive&&n.branch==="a"&&Math.hypot(n.x-t,n.z-e)<6.6)}syncBoss(){const t=this.state.actors.find(e=>e.alive&&e.kind==="boss");this.state.boss=t?{name:t.bossName,hp:Math.max(0,t.hp),max:t.max,phase:t.bossPhase}:null}castle(){return this.state.buildings.find(t=>t.kind==="castle")}building(t){return this.state.buildings.find(e=>e.padId===t&&e.tier>=1)}levelPads(){return this.level.pads.filter(t=>!(t.kind==="tower"&&this.mut.has("noTowers")||(t.kind==="mill"||t.kind==="field")&&!this.opts.millOpen||t.hero&&!this.opts.hasGolem))}foes(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="enemy"&&t.push(e);return t}troops(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="ally"&&t.push(e);return t}actorById(t){return this.state.king.id===t?this.state.king:this.state.actors.find(e=>e.id===t)}}const Os=new oi(1,1,1),Ag=new zi(.11,.17,1,6),Ya=new li(1,1,6),Bh=new cl(1,0),Rg=new li(.32,.46,5),$a=new li(1,1,6),Vc=new zi(.16,.32,1,4),Hh=new li(.24,.42,3);Hh.rotateX(Math.PI/2);function _n(i,t=.88,e=.02){const n=new Mn({color:i,flatShading:!0,roughness:t,metalness:e});return n.userData.unique=!0,n}function Cg(i,t,e){const n=new xe;n.name="scenery";const s=e?.78:.55;n.add(Dg(i,t,s)),n.add(Lg(i,t,s));const r=Ig(i,t,e?.9:.68);return r&&n.add(r),Ug(n,i,t,e),zg(n,i,t),Ng(n,i,t),kg(n,i,t),Fg(n,i,t,e),Og(n,i,t),n}function Pg(i){i.traverse(t=>{const e=t;e.userData.uniqueGeo&&e.geometry&&e.geometry.dispose();const n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(const s of n)s.userData.unique&&s.dispose()})}function Dg(i,t,e){const n=-i.spanX/2,s=-i.spanZ/2,r=Math.ceil(i.spanX/e),a=Math.ceil(i.spanZ/e),o=i.spanX/r,l=i.spanZ/a,c=[],h=[],u=new Tt;for(let f=0;f<=a;f++)for(let y=0;y<=r;y++){const x=n+y*o,g=s+f*l,C=t.rgb(x,g);u.setRGB(C.r,C.g,C.b,Te),c.push(x,t.height(x,g),g),h.push(u.r,u.g,u.b)}const d=[],m=r+1;for(let f=0;f<a;f++)for(let y=0;y<r;y++){const x=f*m+y,g=x+1,C=x+m,T=C+1;d.push(x,C,T,x,T,g)}const _=new Ne;_.setAttribute("position",new ue(c,3)),_.setAttribute("color",new ue(h,3)),_.setIndex(d),_.computeVertexNormals();const v=new Mn({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0});v.userData.unique=!0;const p=new Gt(_,v);return p.receiveShadow=!0,p.userData.uniqueGeo=!0,p.name="ground",p}function Lg(i,t,e){const n=ci[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-5.6:-4.8,u=[];for(let E=0;E<=a;E++){const R=s+E*l;u.push({x:R,z:r,y:t.height(R,r)})}for(let E=1;E<=o;E++){const R=r+E*c;u.push({x:s+i.spanX,z:R,y:t.height(s+i.spanX,R)})}for(let E=a-1;E>=0;E--){const R=s+E*l;u.push({x:R,z:r+i.spanZ,y:t.height(R,r+i.spanZ)})}for(let E=o-1;E>=1;E--){const R=r+E*c;u.push({x:s,z:R,y:t.height(s,R)})}const d=new Tt(n.skirtTop),m=new Tt(n.skirtRock),_=m.clone().multiplyScalar(.58),v=new Tt,p=[],f=[],y=[],x=(E,R,b,M,D,F,O,Y,$,G,X,B)=>{const Q=p.length/3;p.push(E,R,b,D,F,O,$,G,X),f.push(M.r,M.g,M.b,Y.r,Y.g,Y.b,B.r,B.g,B.b),y.push(Q,Q+1,Q+2)};for(let E=0;E<u.length;E++){const R=u[E],b=u[(E+1)%u.length],M=Math.max(R.y,i.islands?-.12:-3),D=Math.max(b.y,i.islands?-.12:-3),F=M-.45,O=D-.45,Y=.88+.22*Math.sin(E*1.7);v.copy(m).multiplyScalar(Y),x(R.x,M,R.z,d,b.x,D,b.z,d,b.x,O,b.z,d),x(R.x,M,R.z,d,b.x,O,b.z,d,R.x,F,R.z,d);const $=.968,G=R.x*$,X=R.z*$,B=b.x*$,Q=b.z*$;x(R.x,F,R.z,v,b.x,O,b.z,v,B,h,Q,_),x(R.x,F,R.z,v,B,h,Q,_,G,h,X,_)}const g=new Ne;g.setAttribute("position",new ue(p,3)),g.setAttribute("color",new ue(f,3)),g.setIndex(y),g.computeVertexNormals();const C=new Mn({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0,side:fn});C.userData.unique=!0;const T=new Gt(g,C);return T.receiveShadow=!0,T.userData.uniqueGeo=!0,T.name="skirt",T}function Ig(i,t,e){const n=ci[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-1.45:-.1,u=new Uint8Array(a*o);let d=!1;for(let C=0;C<o;C++)for(let T=0;T<a;T++){const E=s+(T+.5)*l,R=r+(C+.5)*c;(t.water(E,R)||t.height(E,R)<h+.08)&&(u[C*a+T]=1,d=!0)}if(!d)return null;const m=new Uint8Array(a*o);for(let C=0;C<o;C++)for(let T=0;T<a;T++){let E=0;for(let R=-1;R<=1&&!E;R++){const b=C+R;if(!(b<0||b>=o))for(let M=-1;M<=1;M++){const D=T+M;if(D>=0&&D<a&&u[b*a+D]){E=1;break}}}m[C*a+T]=E}const _=[],v=[],p=new Int32Array((a+1)*(o+1)).fill(-1),f=(C,T)=>{const E=T*(a+1)+C;if(p[E]>=0)return p[E];const R=s+C*l,b=r+T*c,M=Math.sin(R*1.4+b*.9)*.015,D=_.length/3;return _.push(R,h+M,b),p[E]=D,D};for(let C=0;C<o;C++)for(let T=0;T<a;T++){if(!m[C*a+T])continue;const E=f(T,C),R=f(T+1,C),b=f(T,C+1),M=f(T+1,C+1);v.push(E,b,M,E,M,R)}const y=new Ne;y.setAttribute("position",new ue(_,3)),y.setIndex(v),y.computeVertexNormals();const x=new Mn({color:n.waterDay,emissive:new Tt(n.waterNight),emissiveIntensity:.05,roughness:.22,metalness:.16,transparent:!0,opacity:.9,flatShading:!0});x.userData.unique=!0;const g=new Gt(y,x);return g.receiveShadow=!0,g.userData.uniqueGeo=!0,g.userData.waterDay=n.waterDay,g.userData.waterNight=n.waterNight,g.name="water",g}function Ug(i,t,e,n){if(!t.rivers.length&&!t.islands)return;const s=ci[t.biome],r=ea(t.seed*31+11),a=n?18:34,o=new Mi(Bh,_n("#ffffff",.78),a);o.receiveShadow=!0;const l=new ve,c=new Tt,h=t.id===6?-1.45:-.1;let u=0;for(let d=0;d<180&&u<a;d++){const m=(r()-.5)*t.spanX*.9,_=(r()-.5)*t.spanZ*.9;if(!e.water(m,_))continue;const v=.16+r()*.28;l.position.set(m,h+v*.22,_),l.rotation.set(r()*.4,r()*6,r()*.4),l.scale.set(v*1.15,v*.55,v),l.updateMatrix(),o.setMatrixAt(u,l.matrix),c.set(r()>.35?s.rock:s.snow),o.setColorAt(u,c),u++}if(u===0){o.material.dispose();return}o.count=u,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),i.add(o)}function zg(i,t,e){const n=ln("#b88956"),s=ln("#6e492c"),r=ln("#b8b0a0");for(const a of t.bridges??[]){const o=a.x2-a.x1,l=a.z2-a.z1,c=Math.hypot(o,l)||.1,h=e.height(a.x1,a.z1),u=e.height(a.x2,a.z2),d=(h+u)/2+.14,m=Math.atan2(u-h,c),_=a.w*1.65,v=new xe;v.position.set((a.x1+a.x2)/2,d,(a.z1+a.z2)/2),v.rotation.y=Math.atan2(-l,o);const p=new xe;p.rotation.z=m,v.add(p);const f=new Gt(Os,n);f.scale.set(c+.3,.18,_),f.castShadow=!0,f.receiveShadow=!0,p.add(f);const y=new Gt(Os,s);y.scale.set(c+.1,.24,_*.84),y.position.y=-.18,y.castShadow=!0,p.add(y);for(const C of[-1,1]){const T=C*(_/2-.08),E=new Gt(Os,s);E.scale.set(c+.2,.09,.09),E.position.set(0,.44,T),E.castShadow=!0,p.add(E);const R=Math.max(3,Math.round(c/1.4));for(let b=0;b<R;b++){const M=-c/2+b/(R-1)*c,D=b===0||b===R-1,F=new Gt(Os,D?r:s);F.scale.set(D?.28:.11,D?.68:.5,D?.28:.11),F.position.set(M,D?.26:.22,T),F.castShadow=!0,p.add(F)}}const x=Math.max(2,Math.round(c/2.2)+1),g=t.id===6?4.4:2.6;for(let C=0;C<x;C++){const T=-c/2+C/(x-1)*c;for(const E of[-1,1]){const R=new Gt(Os,r);R.scale.set(.36,g,.36),R.position.set(T,-g/2-.12,E*(_*.38)),R.castShadow=!0,R.receiveShadow=!0,v.add(R)}}i.add(v)}}function Ng(i,t,e){const n=ci[t.biome],s=ea(t.seed*23+7),r=_n(n.mountain,.88),a=_n(n.mountainDark,.9),o=_n(n.snow,.8);for(const l of t.hills){if(Math.hypot(l.x-t.castle.x,l.z-t.castle.z)<l.r*.45)continue;const c=e.height(l.x,l.z),h=new xe;h.position.set(l.x,c-.35,l.z);const u=l.h*1.35+1.4,d=l.r*.42,m=new Gt($a,r);if(m.scale.set(d,u,d*.92),m.position.set(0,u*.36,0),m.rotation.y=s()*Math.PI,m.castShadow=!0,m.receiveShadow=!0,h.add(m),u>2.2&&t.biome!=="desert"&&t.biome!=="swamp"){const _=new Gt($a,o);_.scale.set(d*.46,u*.42,d*.42),_.position.set(0,u*.68,0),_.rotation.y=m.rotation.y,_.receiveShadow=!0,h.add(_)}for(let _=0;_<3;_++){const v=_/3*Math.PI*2+s()*.7,p=d*(.48+s()*.25),f=u*(.46+s()*.24),y=d*(.48+s()*.22),x=new Gt($a,_%2===0?a:r);x.scale.set(y,f,y*.9),x.position.set(Math.cos(v)*p,f*.28,Math.sin(v)*p),x.rotation.y=s()*Math.PI,x.castShadow=!0,x.receiveShadow=!0,h.add(x)}i.add(h)}}function kg(i,t,e){const n=ci[t.biome];if(t.id===9){const s=_n(n.cliff,.86),r=[[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6],[-8.6,-2.5],[8.6,2.5],[-2.5,8.6],[2.5,-8.6]];for(const[a,o]of r){if(e.road(a,o)||t.pads.some(h=>Math.hypot(h.x-a,h.z-o)<2.2))continue;const l=e.height(a,o),c=new Gt(Vc,s);c.scale.set(1.1,2.1,1.1),c.position.set(a,l+.85,o),c.rotation.y=Math.PI/4,c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}else if(t.id===4){const s=_n(n.cliff,.9),r=[[-2,-9.2],[5.5,-9.5],[11.5,-8.2],[-1,9.4],[6.5,9.5],[12,8.2]];for(const[a,o]of r){const l=e.height(a,o),c=new Gt(Vc,s);c.scale.set(2.2,1.8,1.8),c.position.set(a,l+.55,o),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}}function Fg(i,t,e,n){const s=ci[t.biome],r=ea(t.seed*17+3),a=n?76:132,o=n?26:42,l=n?36:70,c=_n(s.trunk,.92),h=_n("#ffffff",.84),u=_n("#ffffff",.86),d=_n("#ffffff",.9),m=new Mi(Ag,c,a),_=new Mi(Ya,h,a),v=new Mi(Ya,h,a),p=new Mi(Ya,h,a),f=new Mi(Bh,u,o),y=new Mi(Rg,d,l);m.castShadow=!1,_.castShadow=!n,v.castShadow=!n,p.castShadow=!1,_.receiveShadow=!0,v.receiveShadow=!0,p.receiveShadow=!0,f.castShadow=!n,f.receiveShadow=!0,y.castShadow=!1,y.receiveShadow=!0;const x=new ve,g=new Tt,C=new Tt,T=new Tt,E=new Tt,R=new Tt(s.treeA),b=new Tt(s.treeB),M=new Tt(s.treeTip);let D=0,F=0,O=0;const Y=(G,X,B,Q=.4)=>!(Math.abs(G)>t.spanX*.47||Math.abs(X)>t.spanZ*.47||e.water(G,X)||e.road(G,X)||e.ice(G,X)||Math.hypot(G-t.castle.x,X-t.castle.z)<3.4||t.pads.some(rt=>Math.hypot(rt.x-G,rt.z-X)<B)||e.height(G,X)<0||e.slope(G,X)>Q),$=(G,X)=>{const B=e.height(G,X),Q=.72+r()*.62,rt=r()*Math.PI*2,ft=.9+r()*.2;x.position.set(G,B+.22*Q,X),x.rotation.set(0,rt,0),x.scale.set(Q,.58*Q,Q),x.updateMatrix(),m.setMatrixAt(D,x.matrix),x.position.set(G,B+.76*Q,X),x.rotation.set(0,rt,0),x.scale.set(.72*Q,.92*Q,.72*Q),x.updateMatrix(),_.setMatrixAt(D,x.matrix),x.position.set(G,B+1.24*Q,X),x.rotation.set(0,rt+.52,0),x.scale.set(.56*Q,.88*Q,.56*Q),x.updateMatrix(),v.setMatrixAt(D,x.matrix),x.position.set(G,B+1.7*Q,X),x.rotation.set(0,rt+1.05,0),x.scale.set(.36*Q,.78*Q,.36*Q),x.updateMatrix(),p.setMatrixAt(D,x.matrix),g.copy(b).multiplyScalar(ft),C.copy(R).multiplyScalar(ft),T.copy(M).multiplyScalar(ft),_.setColorAt(D,g),v.setColorAt(D,C),p.setColorAt(D,T),D++};for(let G=0;G<18&&D<a;G++){const X=(r()-.5)*t.spanX*.88,B=(r()-.5)*t.spanZ*.88;if(!Y(X,B,2.5,.38))continue;const Q=3+Math.floor(r()*5);for(let rt=0;rt<Q&&D<a;rt++){const ft=r()*Math.PI*2,Ot=.6+r()*2.4,jt=X+Math.cos(ft)*Ot,Z=B+Math.sin(ft)*Ot;Y(jt,Z,2.35,.38)&&$(jt,Z)}}for(let G=0;G<480&&(D<a||F<o||O<l);G++){const X=(r()-.5)*t.spanX*.92,B=(r()-.5)*t.spanZ*.92;if(!Y(X,B,2.3,.45))continue;const Q=e.height(X,B),rt=r();if(rt<.45&&D<a&&e.slope(X,B)<.38)$(X,B);else if(rt<.72&&F<o){const ft=.24+r()*.46;x.position.set(X,Q+ft*.2,B),x.rotation.set(r()*.5,r()*6,r()*.5),x.scale.set(ft*1.15,ft*.68,ft*.95),x.updateMatrix(),f.setMatrixAt(F,x.matrix),E.set(r()>.45?s.rock:s.rockB),f.setColorAt(F,E),F++}else if(O<l&&e.slope(X,B)<.35){const ft=.65+r()*.65;x.position.set(X,Q+.14*ft,B),x.rotation.set((r()-.5)*.25,r()*6,(r()-.5)*.25),x.scale.set(ft,ft*.85,ft),x.updateMatrix(),y.setMatrixAt(O,x.matrix),C.copy(r()>.4?R:M).multiplyScalar(.85+r()*.25),y.setColorAt(O,C),O++}}m.count=D,_.count=D,v.count=D,p.count=D,f.count=F,y.count=O;for(const G of[m,_,v,p,f,y])G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);i.add(m,_,v,p,f,y)}function Og(i,t,e){const n=ln("#f2dca0");for(const s of t.paths)for(let r=0;r<s.points.length-1;r++){const a=s.points[r],o=s.points[r+1],l=(a.x+o.x)/2,c=(a.z+o.z)/2;if(e.water(l,c))continue;const h=o.x-a.x,u=o.z-a.z,d=new Gt(Hh,n);d.scale.set(.85,.25,.85),d.position.set(l,e.height(l,c)+.08,c),d.rotation.y=Math.atan2(h,u),d.receiveShadow=!0,i.add(d)}}const At=dg(hg()),ct=Sg();ws(ct);const Li=document.querySelector("#app");if(!Li)throw new Error("missing #app");const Ii=matchMedia("(prefers-reduced-motion: reduce)").matches,Ci=new ag,us=new mg;us.attach();const ii=Wg(),ai=new j0;ai.fog=new rl("#b4dfdc",58,118);const Fe=new il(-16,16,12,-12,.1,180),Fr=new eg("#d7ecff","#3f7a52",.78),Xe=new rg("#fff1cc",3.15);Xe.castShadow=!0;Xe.shadow.mapSize.set(Nn()?1024:2048,Nn()?1024:2048);Xe.shadow.bias=-5e-4;Xe.shadow.normalBias=.035;const Es=Xe.shadow.camera;Es.near=2;Es.far=70;Es.left=-26;Es.right=26;Es.top=26;Es.bottom=-26;ai.add(Fr,Xe,Xe.target);const Go=[];for(let i=0;i<6;i++){const t=new ig("#ffa448",0,15,1.6);t.castShadow=!1,ai.add(t),Go.push(t)}const hi=new xe,Gh=new xe;ai.add(hi,Gh);const na=new fl(.78,.96,28),Bg=new ll(1,14),Vo=new oi(1,1,1);na.rotateX(-Math.PI/2);const Hg=new Ss({color:"#e2b13a",transparent:!0,opacity:.95,depthWrite:!1}),Gg=new Ss({color:"#f7f3ea",transparent:!0,opacity:.85,depthWrite:!1}),Vg=new Ss({color:"#f4efe6",transparent:!0,opacity:.9,depthWrite:!1}),qs=new Gt(na,Hg),Ys=new Gt(na,Gg),$s=new Gt(na,Vg);qs.visible=!1;Ys.visible=!1;$s.visible=!1;Gh.add(qs,Ys,$s);const Wc=new Tt,Xc=new Tt,qc=new Tt,Vh=new Set,Yc=new Map;let Ae=vl(js(1)),wi=null,at=new Xr(Zr(js(1))),Se=Wh(),Le=!1,Ml=!1,ia=!1,Wo=!1,qr=!0,Zn=0,Ei=0,Kn=0,De=0,is=0,$c=0,Xo=!1,qo="",Or="",Yr="";const Vs=new Map,Ws=new Map,Yo=new Map,rs=new Map,as=new Map,os=new Map,$r=new xe;hi.add($r);const _e=__();on(Se);Un();document.body.dataset.mode="menu";window.addEventListener("resize",yl);window.visualViewport?.addEventListener("resize",yl);document.addEventListener("visibilitychange",()=>Ci.suspendIfHidden());window.addEventListener("pointerdown",()=>Ci.unlock(),{passive:!0});window.addEventListener("keydown",i=>{Ci.unlock(),i.code==="Escape"&&(Ml?sa(!1):Le&&Zs(!ia))});yl();ii.setAnimationLoop(qh);Xg();window.__dusk={mode:()=>document.body.dataset.mode??"menu",start:i=>{ti.some(t=>t.id===i)&&(Se=i,fs(!0))},unlockAll:i=>{ct.unlockAll=i,ws(ct),Ri(ct),Le||(on(Se),Un())},buildAll:()=>{Dr(),at.buildAll()},night:()=>{Dr(),at.forceNight()},grant:i=>{Dr(),at.grant(i)},teleport:(i,t)=>{Dr(),at.teleport(i,t)},kingScreen:()=>{const i=at.state.king,t=new N(i.x,Ae.height(i.x,i.z),i.z);return t.project(Fe),{x:t.x,y:t.y}},pads:()=>at.level.pads.map(i=>{const t=at.state.buildings.some(s=>s.padId===i.id),e=at.actionsFor(i.id),n=e.length?Math.min(...e.map(s=>s.cost)):i.cost;return{id:i.id,kind:i.kind,x:i.x,z:i.z,cost:n,built:t}}),coins:()=>at.state.coins.length,troops:()=>at.state.actors.filter(i=>i.side==="ally"&&i.alive).map(i=>({id:i.id,unit:i.unit,padId:i.padId,x:i.x,z:i.z,hp:i.hp})),foes:()=>at.state.actors.filter(i=>i.side==="enemy"&&i.alive).map(i=>({id:i.id,kind:i.kind,x:i.x,z:i.z,hp:i.hp})),buildingsDetail:()=>at.state.buildings.map(i=>({padId:i.padId,kind:i.kind,unit:i.unit,alive:i.alive,hp:i.hp})),selfTest:()=>M_(),state:()=>({phase:at.state.phase,gold:at.state.gold,night:at.state.night,king:{x:at.state.king.x,z:at.state.king.z,hp:at.state.king.hp},buildings:at.state.buildings.length,enemies:at.state.actors.filter(i=>i.side==="enemy"&&i.alive).length})};function Wg(){const i=document.createElement("canvas");Li.appendChild(i);const t=Nn(),e=new K0({canvas:i,antialias:!t,powerPreference:"high-performance",preserveDrawingBuffer:!1});return e.outputColorSpace=Te,e.toneMapping=Jc,e.toneMappingExposure=1.06,e.shadowMap.enabled=!0,e.shadowMap.type=Kc,e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),e}function Nn(){return matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<700}function Xg(){const i=ii.domElement;i.addEventListener("webglcontextlost",t=>{t.preventDefault(),Xo=!0,ii.setAnimationLoop(null)}),i.addEventListener("webglcontextrestored",()=>{Xo=!1,ii.setAnimationLoop(qh)})}function yl(){const i=Li.clientWidth||window.innerWidth,t=Li.clientHeight||window.innerHeight;document.body.classList.toggle("touch",Nn());const e=Nn()?1.5:2;ii.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),ii.setSize(i,t,!1);const n=Nn()?1024:2048;Xe.shadow.mapSize.x!==n&&Xe.shadow.mapSize.set(n,n)}function Wh(){let i=1;for(const t of ti)ir(t.id,ct)&&(i=t.id);return i}function Zr(i){return ws(ct),{level:i,weapon:ct.weapon,perks:[...ct.perks],mutators:[...ct.mutators],unlockAll:ct.unlockAll,hasCross:Gs("crossbow",ct),hasKnight:Gs("knight",ct),hasFire:Gs("fire",ct),hasGolem:Gs("golem",ct),houseBranch:Fs("house",ct),millOpen:Fs("mill",ct),towerBranch:Fs("tower",ct),wallBranch:Fs("wall",ct),castleBranch:Fs("castle",ct),endless:!!(ct.endless&&i.id===10&&(ct.unlockAll||ct.cleared.includes(10))),tutorial:i.id===1&&!ct.cleared.includes(1)&&!ct.unlockAll}}function on(i){const t=js(i);Se=i,wi&&(Pg(wi),wi.removeFromParent()),Ae=vl(t),wi=Cg(t,Ae,Nn()),ai.add(wi),qg(),at=new Xr(Zr(t)),Wo=!1,qo="",Or="",Yr="",is=0,qr=!0,Sl(0)}function qg(){for(const i of[Vs,Ws,Yo]){for(const t of i.values())Fn(t);i.clear()}for(const i of rs.values())i.removeFromParent();for(const i of as.values())i.removeFromParent();rs.clear(),as.clear();for(const i of os.values())Fn(i);os.clear(),Xh()}function Fn(i){i.traverse(t=>{const e=t;e.isSprite&&!Vh.has(e.material)&&e.material.dispose()}),i.removeFromParent()}function Xh(){for(const i of[...$r.children])Fn(i);Yr=""}function fs(i=!1){!i&&!ir(Se,ct)||(on(Se),Le=!0,sa(!1),Zs(!1),Ci.unlock(),document.body.dataset.mode="play",qr=!0,Sl(0))}function Dr(){Le||fs(!0)}function qh(i){if(Xo)return;const t=Math.min(.05,De===0?1/60:(i-De)/1e3||1/60);if(De=i,Le&&!Ml&&!ia){us.choiceMode=at.state.actions.length>1;const e=us.snapshot(),n=f_(e.moveX,e.moveZ),s={...e,moveX:n.moveX,moveZ:n.moveZ};Yg(t,s),us.endFrame();for(const r of at.consumeEvents())Ci.play(r.t);Zg()}Ci.setNight(at.state.phase==="night"||at.state.phase==="dusk"||at.state.phase==="lose"),Ci.update(t),Kg(),jg(),Le&&p_(),Sl(t),d_(),ii.render(ai,Fe),$c+=1,$c===12&&(window.__ready=!0)}function Yg(i,t){is+=Math.min(i,.08);const e=1/60;let n=!0,s=0;for(;is>=e&&s<4;){const r=n?t:$g(t);at.step(e,r),n=!1,is-=e,s+=1}is>e*2&&(is=0)}function $g(i){return{...i,skill:!1,rally:!1,group:0,choicePick:-1,swapMelee:!1,swapRanged:!1,bank:!1}}function Zg(){const i=at.state.result;if(!(!i||Wo)){if(Wo=!0,i.win){ct.cleared.includes(at.level.id)||ct.cleared.push(at.level.id);const t=String(at.level.id);ct.stars[t]=Math.max(ct.stars[t]||0,i.stars),ct.scores[t]=Math.max(ct.scores[t]||0,i.score)}i.commandPost&&(ct.commandPost=!0),ws(ct),Ri(ct)}}function Kg(){const i=Le?at.state.result?"result":"play":"menu";document.body.dataset.mode!==i&&(document.body.dataset.mode=i),_e.menu.hidden=i!=="menu",_e.result.hidden=i!=="result"}function jg(i){const t=Nn();Jg(t),e_(),n_(),r_(),a_(),o_(),l_(),u_()}function Jg(i,t){const e=new Set,n=[at.state.king,...at.state.actors];for(const s of n){e.add(s.id);const r=s.kind+":"+(s.unit??"")+":"+(s.kind==="king"?at.state.weapon:"");let a=Vs.get(s.id);(!a||a.userData.sig!==r)&&(a&&Fn(a),a=Qg(s,i),a.userData.sig=r,Vs.set(s.id,a),hi.add(a));const o=Ae.height(s.x,s.z),l=s.flying?1.42+Math.sin(De*.006+s.wobble*6)*.16:0,c=s.moving&&!Ii?Math.abs(Math.sin(De*.01+s.id))*.05:0;a.position.set(s.x,o+l+c,s.z);const h=Math.atan2(s.fx,-s.fz);a.rotation.set(s.charge>0?.35:0,h,!s.alive&&s.kind==="king"?1.15:0);const u=s.flash>0?.84:1,d=s.swing>0?1.06:1,m=s.kind==="king"&&s.alive&&!Ii?1+Math.sin(De*.002)*.012:1;a.scale.set(1+(1-u)*.35,u*d*m,1);const _=s.moving?Math.sin(De*.012+s.id)*.45:0;a.traverse(C=>{C.name==="leg"&&(C.rotation.x=_),C.name==="wing"&&(C.rotation.z=Math.sin(De*.014+s.id)*.7)});const v=s.max>0?Math.max(0,Math.min(1,s.hp/s.max)):0,p=at.state.phase==="night"||at.state.phase==="dusk"||v<.995||s.elite,f=a.getObjectByName("bar"),y=a.getObjectByName("barbg"),x=t_(s.kind);if(f&&y){f.visible=p&&s.alive,y.visible=p&&s.alive;const C=.72*v;f.scale.set(Math.max(.02,C),.07,.07),f.position.set((C-.72)/2,x,0),y.position.set(0,x,0)}const g=a.getObjectByName("disc");g&&g.scale.setScalar(Math.max(.42,s.r*1.7)),s.alive?a.visible=!0:a.visible=s.kind==="king"}for(const[s,r]of Vs)e.has(s)||(Fn(r),Vs.delete(s))}function Qg(i,t){const e=i.kind==="king"?Ph(at.state.weapon):i.side==="ally"&&i.unit?Dh(i.unit):Lh(i.kind);if(t&&i.kind!=="king"&&e.traverse(r=>{const a=r;a.isMesh&&(a.castShadow=!1)}),i.kind!=="king"){const r=new Gt(Bg,Xs(i.side==="ally"?"#d7ebe3":"#e24b3a",.92));r.rotation.x=-Math.PI/2,r.position.y=.07,r.name="disc",e.add(r)}const n=new Gt(Vo,Xs("#1b140f"));n.name="barbg",n.scale.set(.72,.07,.07);const s=new Gt(Vo,Xs(i.side==="enemy"?"#e23b32":"#7dce8a"));return s.name="bar",e.add(n,s),e}function t_(i){return i==="boss"?2.85:i==="golem"||i==="troll"?1.95:i==="king"||i==="knight"?1.72:i==="bat"?.72:i==="siege"?1.15:1.38}function e_(){const i=new Set;for(const t of at.state.buildings){i.add(t.padId);const e=[t.kind,t.tier,t.branch,t.unit,t.len,t.gate?1:0,at.state.wheat?1:0].join(":");let n=Ws.get(t.padId);(!n||n.userData.sig!==e)&&(n&&Fn(n),n=Ih(t.kind,t.tier,t.branch,t.unit,at.state.wheat,t.len,t.gate),n.userData.sig=e,Ws.set(t.padId,n),hi.add(n));const s=Ae.height(t.x,t.z);n.position.set(t.x,s,t.z),n.rotation.y=t.rot;const r=t.alive?.78+.22*t.pop:1;n.scale.setScalar(r);const a=n.getObjectByName("intact"),o=n.getObjectByName("ruin");a&&(a.visible=t.alive),o&&(o.visible=!t.alive);const l=n.getObjectByName("blade");l&&!Ii&&(l.rotation.z=De*.0016);const c=t.max>0?Math.max(0,t.hp/t.max):0;let h=n.getObjectByName("hp");c<.98&&t.alive?(h||(h=new Gt(Vo,Xs(t.kind==="castle"?"#7dce8a":"#e2b13a")),h.name="hp",n.add(h)),h.visible=!0,h.scale.set(Math.max(.05,1.1*c),.08,.08),h.position.set((c-1)*.55,t.kind==="tower"?2.6:1.7,0)):h&&(h.visible=!1)}for(const[t,e]of Ws)i.has(t)||(Fn(e),Ws.delete(t))}function n_(){const i=at.state.phase!=="win"&&at.state.phase!=="lose";for(const t of at.level.pads){const e=at.state.buildings.some(u=>u.padId===t.id),n=i_(t);let s=Yo.get(t.id);if(s||(s=xg(t.kind),Yo.set(t.id,s),hi.add(s)),s.visible=n&&!e,!s.visible)continue;s.position.set(t.x,Ae.height(t.x,t.z),t.z);const r=i?at.actionsFor(t.id):[],a=r.length?Math.min(...r.map(u=>u.cost)):0,o=a>0&&at.state.gold>=a,l=at.state.focusPad===t.id,c=(l||o)&&!Ii?1+Math.sin(De*(l?.006:.0042))*(l?.08:.055):1;s.scale.setScalar((l?1.2:o?1.07:1)*c);const h=a>0?`${a}`:"";s_(s,h,o)}}function i_(i){return!(i.kind==="tower"&&ct.mutators.includes("noTowers")||(i.kind==="mill"||i.kind==="field")&&!at.opts.millOpen||i.hero&&!Gs("golem",ct))}function s_(i,t,e){const n=t?(e?"1|":"0|")+t:"",s=i.getObjectByName("price");if(s?.userData.key===n||(s&&Fn(s),!t))return;const r=yg(t,e);r.name="price",r.userData.key=n,r.position.set(0,1.38,0),i.add(r)}function r_(){const i=new Set;for(const t of at.state.shots){if(t.gone)continue;i.add(t.id);let e=rs.get(t.id);(!e||e.userData.kind!==t.kind)&&(e&&e.removeFromParent(),e=Mg(t.kind),e.userData.kind=t.kind,rs.set(t.id,e),hi.add(e));const n=t.y+Ae.height(t.x,t.z),s=t.ty+Ae.height(t.tx,t.tz);e.position.set(t.x,n,t.z),Math.hypot(t.tx-t.x,s-n,t.tz-t.z)>.05&&e.lookAt(t.tx,s,t.tz)}for(const[t,e]of rs)i.has(t)||(e.removeFromParent(),rs.delete(t))}function a_(){const i=new Set;for(const t of at.state.coins){i.add(t.id);let e=as.get(t.id);e||(e=vg(),as.set(t.id,e),hi.add(e)),e.position.set(t.x,Ae.height(t.x,t.z)+t.y,t.z),e.rotation.y=De*.002+t.id}for(const[t,e]of as)i.has(t)||(e.removeFromParent(),as.delete(t))}function o_(){const i=new Set;for(const t of at.state.floats){i.add(t.id);let e=os.get(t.id);e||(e=Uh(t.text,"#f4efe4"),os.set(t.id,e),hi.add(e)),e.position.set(t.x,Ae.height(t.x,t.z)+t.y+.4,t.z),e.scale.set(1.15,.42,1)}for(const[t,e]of os)i.has(t)||(Fn(e),os.delete(t))}function l_(){const i=at.state.phase==="dawn",t=i?JSON.stringify(at.state.previews):"";if(t!==Yr&&(Xh(),Yr=t,!!i))for(const e of at.state.previews)e.stacks.forEach((n,s)=>{const r=Math.min(n.count,5);for(let a=0;a<r;a++){const o=new al(c_(n.type));o.scale.set(.58,.58,1);const l=Ae.height(e.x,e.z);o.position.set(e.x+(a-(r-1)/2)*.46,l+2.05,e.z+s*.62),$r.add(o)}if(n.count>1){const a=Uh(String(n.count),"#1c140f");a.position.set(e.x,Ae.height(e.x,e.z)+2.55,e.z+s*.62),a.scale.set(.8,.3,1),$r.add(a)}})}function c_(i){const t=Yc.get(i);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n&&(n.clearRect(0,0,128,128),n.fillStyle="#16120e",n.beginPath(),n.arc(64,64,56,0,Math.PI*2),n.fill(),n.strokeStyle="#f4efe4",n.lineWidth=6,n.stroke(),h_(n,i));const s=new ol(e);s.colorSpace=Te;const r=new ta({map:s,transparent:!0,depthWrite:!1});return Vh.add(r),Yc.set(i,r),r}function h_(i,t){i.save(),i.translate(64,64),i.fillStyle="#f4efe4",i.strokeStyle="#f4efe4",i.lineWidth=8,i.lineCap="round",t==="barrel"?i.fillRect(-22,-28,44,56):t==="thrower"?(i.beginPath(),i.moveTo(-18,26),i.lineTo(24,-30),i.stroke()):t==="bat"?(i.beginPath(),i.moveTo(-42,2),i.lineTo(-8,-10),i.lineTo(0,12),i.lineTo(8,-10),i.lineTo(42,2),i.lineTo(0,18),i.fill()):t==="siege"?(i.fillRect(-34,-14,68,26),i.beginPath(),i.arc(-16,20,10,0,Math.PI*2),i.arc(18,20,10,0,Math.PI*2),i.fill()):t==="troll"?(i.beginPath(),i.arc(0,0,26,0,Math.PI*2),i.fill()):t==="slime"||t==="slimelet"?(i.beginPath(),i.ellipse(0,4,t==="slime"?28:18,22,0,0,Math.PI*2),i.fill()):t==="necro"?(i.beginPath(),i.moveTo(0,-34),i.lineTo(20,22),i.lineTo(-20,22),i.fill()):(i.rotate(Math.PI/4),i.fillRect(-20,-20,40,40)),i.restore()}function u_(){const i=at.state.king;$s.visible=i.alive,$s.position.set(i.x,Ae.height(i.x,i.z)+.08,i.z);const t=Ii?1:1+Math.sin(De*.003)*.05;$s.scale.setScalar(t);const e=at.state.hold;qs.visible=!!e,e&&(qs.position.set(e.x,Ae.height(e.x,e.z)+.09,e.z),qs.scale.setScalar(.45+e.p*1.7));const n=at.state.focusPad,s=at.level.pads.find(r=>r.id===n);Ys.visible=!!s&&at.state.actions.length>0,s&&(Ys.position.set(s.x,Ae.height(s.x,s.z)+.08,s.z),Ys.scale.setScalar(s.kind==="wall"?1.8:1.25))}function f_(i,t){if(Math.abs(i)<1e-4&&Math.abs(t)<1e-4)return{moveX:0,moveZ:0};let e=Zn-Fe.position.x,n=Kn-Fe.position.z;const s=Math.hypot(e,n)||1;e/=s,n/=s;const r=-n,a=e;return{moveX:r*i+e*t,moveZ:a*i+n*t}}function Sl(i){const t=Li.clientWidth||1,e=Li.clientHeight||1,n=t<e,s=!Le,r=at.state.king,a=s?at.level.castle.x+1.2:r.x,o=s?at.level.castle.z:r.z,l=Math.max(-.4,Ae.height(a,o))+.35;if(qr)Zn=a,Ei=l,Kn=o,qr=!1;else{const y=1-Math.exp(-Math.max(i,.001)*(s?2.2:4.2));Zn+=(a-Zn)*y,Ei+=(l-Ei)*y,Kn+=(o-Kn)*y}const c=(n?58:50)*Math.PI/180,h=.74,u=46,d=s&&!Ii?Math.sin(De*3e-4)*.7:0,m=at.state.shake,_=Math.sin(De*.05)*m*.6,v=Math.cos(De*.043)*m*.6;Fe.position.set(Zn+Math.cos(h)*Math.cos(c)*u+d+_,Ei+Math.sin(c)*u,Kn+Math.sin(h)*Math.cos(c)*u+v),Fe.lookAt(Zn,Ei,Kn);const p=s?n?13.2:19.5:n?10.4:Nn()?15:17.4,f=t/Math.max(1,e);Fe.left=-p,Fe.right=p,Fe.top=p/f,Fe.bottom=-Fe.top,s&&n?Fe.setViewOffset(t,e,0,e*.22,t,e):s&&t<980?Fe.setViewOffset(t,e,-t*.14,0,t,e):Fe.clearViewOffset()}function d_(){const i=ci[at.level.biome],t=at.state.light;if(ns(Wc,i.sky,i.nightSky,t),ai.background=Wc,ns(Xc,i.fog,i.nightFog,t),ai.fog.color.copy(Xc),ns(Fr.color,i.hemiSky,i.nightHemiSky,t),ns(Fr.groundColor,i.hemiGround,i.nightHemiGround,t),Fr.intensity=.9+(.95-.9)*t,ns(Xe.color,i.sun,i.moon,t),Xe.intensity=2.45+(1.08-2.45)*t,ii.toneMappingExposure=1.06+(.96-1.06)*t,Xe.position.set(Zn-20,Ei+26,Kn+12),Xe.target.position.set(Zn,Ei,Kn),gg(t),wi){const s=wi.getObjectByName("water");s&&s.material instanceof Mn&&(ns(s.material.color,s.userData.waterDay||i.waterDay,s.userData.waterNight||i.waterNight,t),s.material.emissiveIntensity=.04+.28*t,Ii||(s.position.y=Math.sin(De*.0018)*.014))}const n=[];for(const s of at.state.buildings)s.alive&&s.kind==="castle"&&n.push({x:s.x,z:s.z,power:9.5,lift:2.8});at.state.king.alive&&n.push({x:at.state.king.x,z:at.state.king.z,power:4.5,lift:1.9});for(const s of at.state.buildings)!s.alive||n.length>=Go.length||(s.kind==="tower"||s.kind==="house")&&n.push({x:s.x,z:s.z,power:s.kind==="tower"?7.5:5.5,lift:s.kind==="tower"?3:1.8});Go.forEach((s,r)=>{const a=n[r];s.intensity=a?a.power*t:0,s.visible=s.intensity>.02,a&&s.position.set(a.x,Ae.height(a.x,a.z)+a.lift,a.z)})}function ns(i,t,e,n){i.set(t),qc.set(e),i.lerp(qc,n)}function p_(){const i=at.state;_e.gold.textContent=`🪙 ${i.gold}`;const t=i.endless?`${Js("波次","Wave")} ${i.night}`:`${Js("波次","Wave")} ${i.night}/${i.nightTotal}`;_e.night.textContent=i.phase==="dawn"&&i.nextWaveIn>.2?`${t} · ${Math.ceil(i.nextWaveIn)}s`:t;const e=i.buildings.find(s=>s.kind==="castle"),n=e&&e.max>0?Math.max(0,Math.round(e.hp/e.max*100)):0;_e.hp.textContent=`🏰 ${n}%`,_e.down.hidden=i.king.alive||i.kingDown<=0,_e.down.textContent=At.down(i.kingDown),i.boss?(_e.boss.hidden=!1,_e.bossName.textContent=At.bossPhase(i.boss.name,i.boss.phase),_e.bossFill.style.width=`${Math.round(i.boss.hp/i.boss.max*100)}%`):_e.boss.hidden=!0,m_(),g_()}function m_(){const i=at.state.actions.length>1?at.state.actions:[],t=i.map(n=>n.key+":"+n.cost).join("|");if(t!==qo){if(qo=t,_e.choices.replaceChildren(),i.length){const n=document.createElement("div");n.className="choice-head",n.textContent=Js("选择要建造的内容","Choose what to build"),_e.choices.appendChild(n)}i.forEach((n,s)=>{const r=document.createElement("button");r.type="button",r.className="choice",r.dataset.choice=String(s);const a=At.action(n),o=document.createElement("span");o.className="choice-top";const l=document.createElement("i");l.textContent=String(s+1);const c=document.createElement("b");c.textContent=a.label;const h=document.createElement("em");h.textContent=n.cost+" "+At.gold,o.append(l,c,h);const u=document.createElement("small");u.textContent=a.detail,r.title=a.detail,r.append(o,u),_e.choices.appendChild(r)})}_e.choices.querySelectorAll(".choice").forEach((n,s)=>{const r=i[s],a=!!r&&at.state.gold>=r.cost;n.classList.toggle("poor",!a),n.setAttribute("aria-disabled",a?"false":"true")})}function g_(){const i=at.state.result;if(!i){Or="";return}const t=`${i.win}:${i.score}:${i.stars}`;t!==Or&&(Or=t,_e.resultTitle.textContent=i.win?At.resultWin:At.resultLose,_e.resultBody.textContent=[At.stars(i.stars),At.resultNights(i.nights),At.resultCastle(Math.round(i.castleRatio*100)),i.econLost?At.resultEconBad:At.resultEconOk,At.resultScore(i.score)].join(`
`),_e.next.hidden=!(i.win&&at.level.id<10))}function Js(i,t){return At.lang==="zh"?i:t}function Un(){const t=_e.menu.querySelector(".sheet")?.scrollTop??0,e=ti.map(h=>{const u=ir(h.id,ct),d=ct.stars[String(h.id)]||0;return`<button type="button" class="level${u?"":" locked"}${h.id===Se?" on":""}" data-level="${h.id}" ${u?"":"disabled"}>
      <span class="idx">${h.id}</span>
      <span class="name">${he(At.levelName(h.id,h.name))}</span>
      <span class="meta">${u?`${At.nights(h.nights)} ${At.stars(d)}`:At.locked}</span>
      <span class="blurb">${u?he(At.levelBlurb(h.id,h.blurb)):""}</span>
    </button>`}).join(""),n=Nh.map(h=>{const u=gl(h.id,ct),d=ct.weapon===h.id;return`<button type="button" data-weapon="${h.id}" class="${d?"on":""}" ${u?"":"disabled"} title="${he(u?At.weaponDetail(h.id):At.weaponLock(h.id))}">${he(At.weaponName(h.id))}</button>`}).join(""),s=xl(ct),r=pl.map(h=>{const u=ml(h,ct);return`<button type="button" class="perk${ct.perks.includes(h)?" on":""}" data-perk="${h}" ${u?"":"disabled"} title="${he(u?At.perkDetail(h):At.locked)}">${he(At.perkName(h))}</button>`}).join(""),a=_l(ct),o=a?kh.map(h=>{const u=ct.mutators.includes(h);return`<button type="button" data-mut="${h}" class="${u?"on":""}" title="${he(At.mutatorDetail(h))}">${he(At.mutatorName(h))}</button>`}).join(""):`<p class="locknote">${he(At.mutatorLock)}</p>`,l=Se===10&&a?`<label class="checkline"><input id="endless" type="checkbox" ${ct.endless?"checked":""}/> ${he(At.endless)}</label><p class="hint">${he(At.endlessHelp)}</p>`:"";_e.menu.innerHTML=`
    <div class="head">
      <p class="kicker">${he(At.kicker)}</p>
      <h1>${he(At.title)}</h1>
      <p class="tag">${he(At.tagline)}</p>
      <div class="unlock-box">
        <label class="unlock"><input id="unlockAll" type="checkbox" ${ct.unlockAll?"checked":""}/> ${he(At.unlock)}</label>
        <p class="hint">${he(At.unlockHelp)}</p>
      </div>
      <p class="progress">${he(At.progress(ct.cleared.length))} · ★ ${Fh(ct)}</p>
    </div>
    <div class="sheet">
      <div class="section">${he(At.choose)}</div>
      <div class="levels">${e}</div>
      <div class="section">${he(At.weapon)}</div>
      <div class="chips">${n}</div>
      <div class="section">${he(At.perks)} · ${he(At.perkSlots(s))}</div>
      <div class="chips">${r}</div>
      <div class="section">${he(At.mutators)}</div>
      <div class="chips">${o}</div>
      ${l}
    </div>
    <div class="launch">
      <div class="row">
        <button type="button" data-act="help">${he(At.help)}</button>
        <button type="button" class="primary" data-act="start">${he(At.start)}</button>
      </div>
    </div>`;const c=_e.menu.querySelector(".sheet");c&&(c.scrollTop=t)}function he(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function __(){const i=document.createElement("div");i.id="hud",i.innerHTML=`
    <div class="top">
      <div class="status-pills">
        <span class="pill" id="gold"></span>
        <span class="pill" id="night"></span>
        <span class="pill" id="hp"></span>
      </div>
      <button type="button" class="menu-btn" id="pauseBtn" aria-label="${Js("菜单","Menu")}">☰</button>
    </div>
    <div class="boss" id="boss" hidden>
      <div id="bossName"></div>
      <div class="track"><div class="fill" id="bossFill"></div></div>
    </div>
    <div class="down" id="down" hidden></div>
    <div class="stick" id="stick"><div class="knob"></div></div>
    <div class="choice-bar" id="choices"></div>`;const t=document.createElement("div");t.id="menu",t.className="panel";const e=document.createElement("div");e.id="result",e.className="card",e.hidden=!0,e.innerHTML=`
    <h2 id="resultTitle"></h2>
    <p id="resultBody" style="white-space:pre-line"></p>
    <div class="row">
      <button type="button" id="nextBtn" class="primary">${At.next}</button>
      <button type="button" id="retryBtn">${At.retry}</button>
      <button type="button" id="mapBtn">${At.map}</button>
    </div>`;const n=document.createElement("div");n.id="pause",n.className="card",n.hidden=!0,n.innerHTML=`
    <h2>${Js("暂停","Paused")}</h2>
    <div class="row">
      <button type="button" id="resumeBtn" class="primary">${At.resume}</button>
      <button type="button" id="pauseRetryBtn">${At.retry}</button>
      <button type="button" id="pauseMapBtn">${At.map}</button>
    </div>`;const s=document.createElement("div");s.id="help",s.className="card",s.hidden=!0,s.innerHTML=`<h2>${At.help}</h2><pre id="helpBody"></pre><button type="button" id="helpClose">${At.close}</button>`,Li.append(i,t,e,n,s);const r=c=>{const h=document.getElementById(c);if(!h)throw new Error("missing "+c);return h},a=r("stick"),o=r("choices");us.bindStick(a),r("pauseBtn").addEventListener("click",()=>Zs(!ia)),r("resumeBtn").addEventListener("click",()=>Zs(!1)),r("pauseRetryBtn").addEventListener("click",()=>fs(!0)),r("pauseMapBtn").addEventListener("click",()=>{Zs(!1),Le=!1,on(Se),Un(),document.body.dataset.mode="menu"}),o.addEventListener("pointerdown",c=>{const h=c.target.closest("[data-choice]");h&&(c.preventDefault(),c.stopPropagation(),h.getAttribute("aria-disabled")!=="true"&&us.pickChoice(Number(h.dataset.choice)))}),o.addEventListener("touchstart",c=>c.stopPropagation(),{passive:!0}),t.addEventListener("click",x_),t.addEventListener("change",v_),r("retryBtn").addEventListener("click",()=>fs(!0)),r("mapBtn").addEventListener("click",()=>{Le=!1,on(Se),Un(),document.body.dataset.mode="menu"}),r("nextBtn").addEventListener("click",()=>{Se=Math.min(10,at.level.id+1),fs(!0)}),r("helpClose").addEventListener("click",()=>sa(!1));const l=r("helpBody");return l.textContent=At.lang==="zh"?["拖动摇杆（或 WASD / 方向键）控制国王走位。","国王会自动射箭并按冷却释放箭雨技能；击败敌人掉落金币，靠近自动拾取。","走到发光且金币足够的地块旁会自动读圈建造或升级。"].join(`
`):["Drag the joystick (or WASD / Arrow keys) to move the King.","The King auto-fires arrows and skills; defeated enemies drop gold coins that magnet to you.","Walk onto any glowing affordable pad to auto-build or upgrade."].join(`
`),{menu:t,result:e,pause:n,gold:r("gold"),night:r("night"),hp:r("hp"),down:r("down"),boss:r("boss"),bossName:r("bossName"),bossFill:r("bossFill"),choices:o,resultTitle:r("resultTitle"),resultBody:r("resultBody"),next:r("nextBtn")}}function sa(i){Ml=i;const t=document.getElementById("help");t&&(t.hidden=!i)}function Zs(i){ia=i;const t=document.getElementById("pause");t&&(t.hidden=!i)}function x_(i){const t=i.target,e=t.closest("[data-level]");if(e&&!e.hasAttribute("disabled")){const a=Number(e.dataset.level);if(!ir(a,ct))return;Se=a,Le||on(a),Un();return}const n=t.closest("[data-weapon]");if(n&&!n.hasAttribute("disabled")){const a=n.dataset.weapon;if(!gl(a,ct))return;ct.weapon=a,ws(ct),Ri(ct),Le||on(Se),Un();return}const s=t.closest("[data-perk]");if(s&&!s.hasAttribute("disabled")){const a=s.dataset.perk;if(!ml(a,ct))return;const o=ct.perks.indexOf(a);o>=0?ct.perks.splice(o,1):ct.perks.length<xl(ct)&&ct.perks.push(a),Ri(ct),Le||on(Se),Un();return}const r=t.closest("[data-mut]");if(r){const a=r.dataset.mut;if(!_l(ct))return;const o=ct.mutators.indexOf(a);o>=0?ct.mutators.splice(o,1):ct.mutators.push(a),Ri(ct),Le||on(Se),Un();return}t.closest("[data-act=start]")&&fs(!1),t.closest("[data-act=help]")&&sa(!0)}function v_(i){const t=i.target;t.id==="unlockAll"&&(ct.unlockAll=t.checked,ws(ct),Ri(ct),ir(Se,ct)||(Se=Wh()),Le||on(Se),Un()),t.id==="endless"&&(ct.endless=t.checked,Ri(ct),Le||on(Se))}function M_(){const i=[];ti.length!==10&&i.push("expected 10 levels, saw "+ti.length);const t=["castle","house","field","mill","wall","tower","barracks"];try{for(const e of["hunt","heavy","rune"])Ph(e);for(const e of["spear","crossbow","knight","fire","golem"])Dh(e);for(const e of["barrel","thrower","bat","siege","troll","slime","slimelet","necro","boss"])Lh(e);for(const e of t)Ih(e,1,null,e==="barracks"?"spear":null,!1,4,e==="wall")}catch(e){i.push("mesh "+String(e))}for(const e of ti)e.pads.some(n=>n.kind==="castle")||i.push("level "+e.id+" has no castle"),e.paths.length||i.push("level "+e.id+" has no path"),e.waves.length<e.nights&&i.push("level "+e.id+" waves "+e.waves.length+" < nights "+e.nights);try{const e=new Xr(Zr(js(1))),n=pg();let s=!1;for(let u=0;u<60;u++)e.step(.1,n),e.state.actors.some(d=>d.side==="enemy")&&(s=!0);s||i.push("level 1 did not auto-spawn enemies");const r=js(3),a=Zr(r);a.unlockAll=!0,a.hasCross=!0,a.hasKnight=!0,a.hasFire=!0,a.hasGolem=!0,a.millOpen=!0,a.houseBranch=!0,a.towerBranch=!0,a.wallBranch=!0,a.castleBranch=!0,a.tutorial=!1;const o=new Xr(a);o.buildAll();const l=new Set(o.state.buildings.map(u=>u.kind));for(const u of t)l.has(u)||i.push("level 3 did not build "+u);const c=new Set(o.state.actors.map(u=>u.unit).filter(u=>!!u));!c.has("spear")&&!c.has("knight")&&!c.has("crossbow")&&!c.has("fire")&&i.push("no troops");let h=!1;for(let u=0;u<160;u++)o.step(.1,n),o.state.actors.some(d=>d.side==="enemy")&&(h=!0);h||i.push("level 3 spawned no enemies"),o.state.king.hp<=0&&o.state.phase!=="lose"&&i.push("king state")}catch(e){i.push("sim "+String(e))}return i}
