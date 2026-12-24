(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",Yh=0,Rl=1,$h=2,qc=1,Yc=2,Ln=3,ri=0,He=1,dn=2,Jn=0,us=1,Cl=2,Pl=3,Dl=4,Kh=5,Si=100,Zh=101,jh=102,Jh=103,Qh=104,tu=200,eu=201,nu=202,iu=203,Wa=204,Xa=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,qa=0,Ya=1,$a=2,ps=3,Ka=4,Za=5,ja=6,Ja=7,$c=0,fu=1,pu=2,Qn=0,mu=1,gu=2,_u=3,Kc=4,xu=5,vu=6,Mu=7,Zc=300,ms=301,gs=302,Qa=303,to=304,qr=306,eo=1e3,Ci=1001,no=1002,qe=1003,yu=1004,rr=1005,mn=1006,ea=1007,Pi=1008,Fn=1009,jc=1010,Jc=1011,Ks=1012,Xo=1013,Ii=1014,gn=1015,Js=1016,qo=1017,Yo=1018,_s=1020,Qc=35902,th=1021,eh=1022,on=1023,nh=1024,ih=1025,ds=1026,xs=1027,$o=1028,Ko=1029,sh=1030,Zo=1031,jo=1033,Dr=33776,Lr=33777,Ir=33778,Ur=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,vo=37816,Mo=37817,yo=37818,bo=37819,So=37820,wo=37821,Nr=36492,Eo=36494,To=36495,rh=36283,Ao=36284,Ro=36285,Co=36286,bu=3200,Su=3201,ah=0,wu=1,$n="",Ae="srgb",Ms="srgb-linear",Yr="linear",ne="srgb",Oi=7680,Ll=519,Eu=512,Tu=513,Au=514,oh=515,Ru=516,Cu=517,Pu=518,Du=519,Po=35044,Il="300 es",Un=2e3,Br=2001;class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],na=Math.PI/180,Do=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function ia(i,t,e){return(1-e)*i+e*t}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,r,a,o,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],_=n[8],x=s[0],p=s[3],d=s[6],y=s[1],v=s[4],g=s[7],C=s[2],T=s[5],E=s[8];return r[0]=a*x+o*y+l*C,r[3]=a*p+o*v+l*T,r[6]=a*d+o*g+l*E,r[1]=c*x+h*y+u*C,r[4]=c*p+h*v+u*T,r[7]=c*d+h*g+u*E,r[2]=f*x+m*y+_*C,r[5]=f*p+m*v+_*T,r[8]=f*d+m*g+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,_=e*u+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new kt;function lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=Or("canvas");return i.style.display="block",i}const Ul={};function Hs(i){i in Ul||(Ul[i]=!0,console.warn(i))}function Uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Nu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=zn(i.r),i.g=zn(i.g),i.b=zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Yr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nl=[.64,.33,.3,.6,.15,.06],zl=[.2126,.7152,.0722],Fl=[.3127,.329],kl=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ms]:{primaries:Nl,whitePoint:Fl,transfer:Yr,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:zl,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:Nl,whitePoint:Fl,transfer:ne,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:zl,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}});let Hi;class Fu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=Or("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zn(e[n]/255)*255):e[n]=zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ku=0;class ch{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bu=0;class Le extends ys{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Ci,s=Ci,r=mn,a=Pi,o=on,l=Fn,c=Le.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ti(),this.name="",this.source=new ch(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Zc;Le.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],_=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,g=(m+1)/2,C=(d+1)/2,T=(h+f)/4,E=(u+x)/4,R=(_+p)/4;return v>g&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):g>C?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=T/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-_)*(p-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Le(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ch(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Ou{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hh extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(u!==x||l!==f||c!==m||h!==_){let p=1-o;const d=l*f+c*m+h*_+u*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const C=Math.sqrt(v),T=Math.atan2(C,d*y);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}const g=o*y;if(l=l*p+f*g,c=c*p+m*g,h=h*p+_*g,u=u*p+x*g,p===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*m-c*f,t[e+1]=l*_+h*f+c*u-o*m,t[e+2]=c*_+h*m+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"YXZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"ZXY":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"ZYX":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"YZX":this._x=f*h*u+c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u-f*m*_;break;case"XZY":this._x=f*h*u-c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new z,Ol=new Qs;class Fi{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),or.subVectors(this.max,Cs),Gi.subVectors(t.a,Cs),Vi.subVectors(t.b,Cs),Wi.subVectors(t.c,Cs),Hn.subVectors(Vi,Gi),Gn.subVectors(Wi,Vi),fi.subVectors(Gi,Wi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-fi.z,fi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,fi.z,0,-fi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-fi.y,fi.x,0];return!oa(e,Gi,Vi,Wi,or)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Gi,Vi,Wi,or))?!1:(lr.crossVectors(Hn,Gn),e=[lr.x,lr.y,lr.z],oa(e,Gi,Vi,Wi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new z,new z,new z,new z,new z,new z,new z,new z],nn=new z,ar=new Fi,Gi=new z,Vi=new z,Wi=new z,Hn=new z,Gn=new z,fi=new z,Cs=new z,or=new z,lr=new z,pi=new z;function oa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);const o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gu=new Fi,Ps=new z,la=new z;class tr{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(la)),this.expandByPoint(Ps.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new z,ca=new z,cr=new z,Vn=new z,ha=new z,hr=new z,ua=new z;class Vu{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ca.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(ca);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Vn.dot(this.direction),l=-Vn.dot(cr),c=Vn.lengthSq(),h=Math.abs(1-a*a);let u,f,m,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){const x=1/h;u*=x,f*=x,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ca).addScaledVector(cr,f),m}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){ha.subVectors(e,t),hr.subVectors(n,t),ua.crossVectors(ha,hr);let a=this.direction.dot(ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);const l=o*this.direction.dot(hr.crossVectors(Vn,hr));if(l<0)return null;const c=o*this.direction.dot(ha.cross(Vn));if(c<0||l+c>a)return null;const h=-o*Vn.dot(ua);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,a,o,l,c,h,u,f,m,_,x,p){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,m,_,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,m,_,x,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=_,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),a=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,m=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,m=l*u,_=c*h,x=c*u;e[0]=f+x*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,m=l*u,_=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,m=a*u,_=o*h,x=o*u;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+_,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,m=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wu,t,Xu)}lookAt(t,e,n){const s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Wn.crossVectors(n,Ve),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Wn.crossVectors(n,Ve)),Wn.normalize(),ur.crossVectors(Ve,Wn),s[0]=Wn.x,s[4]=ur.x,s[8]=Ve.x,s[1]=Wn.y,s[5]=ur.y,s[9]=Ve.y,s[2]=Wn.z,s[6]=ur.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],_=n[2],x=n[6],p=n[10],d=n[14],y=n[3],v=n[7],g=n[11],C=n[15],T=s[0],E=s[4],R=s[8],S=s[12],M=s[1],D=s[5],k=s[9],B=s[13],Y=s[2],$=s[6],G=s[10],X=s[14],O=s[3],Q=s[7],at=s[11],dt=s[15];return r[0]=a*T+o*M+l*Y+c*O,r[4]=a*E+o*D+l*$+c*Q,r[8]=a*R+o*k+l*G+c*at,r[12]=a*S+o*B+l*X+c*dt,r[1]=h*T+u*M+f*Y+m*O,r[5]=h*E+u*D+f*$+m*Q,r[9]=h*R+u*k+f*G+m*at,r[13]=h*S+u*B+f*X+m*dt,r[2]=_*T+x*M+p*Y+d*O,r[6]=_*E+x*D+p*$+d*Q,r[10]=_*R+x*k+p*G+d*at,r[14]=_*S+x*B+p*X+d*dt,r[3]=y*T+v*M+g*Y+C*O,r[7]=y*E+v*D+g*$+C*Q,r[11]=y*R+v*k+g*G+C*at,r[15]=y*S+v*B+g*X+C*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],_=t[3],x=t[7],p=t[11],d=t[15];return _*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*m-n*l*m)+x*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],_=t[12],x=t[13],p=t[14],d=t[15],y=u*p*c-x*f*c+x*l*m-o*p*m-u*l*d+o*f*d,v=_*f*c-h*p*c-_*l*m+a*p*m+h*l*d-a*f*d,g=h*x*c-_*u*c+_*o*m-a*x*m-h*o*d+a*u*d,C=_*u*l-h*x*l-_*o*f+a*x*f+h*o*p-a*u*p,T=e*y+n*v+s*g+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=y*E,t[1]=(x*f*r-u*p*r-x*s*m+n*p*m+u*s*d-n*f*d)*E,t[2]=(o*p*r-x*l*r+x*s*c-n*p*c-o*s*d+n*l*d)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*m-n*l*m)*E,t[4]=v*E,t[5]=(h*p*r-_*f*r+_*s*m-e*p*m-h*s*d+e*f*d)*E,t[6]=(_*l*r-a*p*r-_*s*c+e*p*c+a*s*d-e*l*d)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*m+e*l*m)*E,t[8]=g*E,t[9]=(_*u*r-h*x*r-_*n*m+e*x*m+h*n*d-e*u*d)*E,t[10]=(a*x*r-_*o*r+_*n*c-e*x*c-a*n*d+e*o*d)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*E,t[12]=C*E,t[13]=(h*x*s-_*u*s+_*n*f-e*x*f-h*n*p+e*u*p)*E,t[14]=(_*o*s-a*x*s-_*n*l+e*x*l+a*n*p-e*o*p)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,_=r*u,x=a*h,p=a*u,d=o*u,y=l*c,v=l*h,g=l*u,C=n.x,T=n.y,E=n.z;return s[0]=(1-(x+d))*C,s[1]=(m+g)*C,s[2]=(_-v)*C,s[3]=0,s[4]=(m-g)*T,s[5]=(1-(f+d))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(_+v)*E,s[9]=(p-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Xi.set(s[0],s[1],s[2]).length();const a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);const c=1/r,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Un){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(o===Un)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Br)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,m=(n+s)*h;let _,x;if(o===Un)_=(a+r)*u,x=-2*u;else if(o===Br)_=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new z,sn=new re,Wu=new z(0,0,0),Xu=new z(1,1,1),Wn=new z,ur=new z,Ve=new z,Hl=new re,Gl=new Qs;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qu=0;const Vl=new z,qi=new Qs,An=new re,dr=new z,Ds=new z,Yu=new z,$u=new Qs,Wl=new z(1,0,0),Xl=new z(0,1,0),ql=new z(0,0,1),Yl={type:"added"},Ku={type:"removed"},Yi={type:"childadded",child:null},da={type:"childremoved",child:null};class Me extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new z,e=new yn,n=new Qs,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ds,dr,this.up):An.lookAt(dr,Ds,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(An),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ku),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,$u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new z(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new z,Rn=new z,fa=new z,Cn=new z,$i=new z,Ki=new z,$l=new z,pa=new z,ma=new z,ga=new z,_a=new se,xa=new se,va=new se;class Je{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),Rn.subVectors(n,e),fa.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(Rn),l=rn.dot(fa),c=Rn.dot(Rn),h=Rn.dot(fa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _a.setScalar(0),xa.setScalar(0),va.setScalar(0),_a.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),va.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(xa,r.y),a.addScaledVector(va,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),Rn.subVectors(t,e),rn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),rn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;$i.subVectors(s,n),Ki.subVectors(r,n),pa.subVectors(t,n);const l=$i.dot(pa),c=Ki.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,s);const h=$i.dot(ma),u=Ki.dot(ma);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($i,a);ga.subVectors(t,r);const m=$i.dot(ga),_=Ki.dot(ga);if(_>=0&&m<=_)return e.copy(r);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ki,o);const p=h*_-m*u;if(p<=0&&u-h>=0&&m-_>=0)return $l.subVectors(r,s),o=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector($l,o);const d=1/(p+x+f);return a=x*d,o=f*d,e.copy(n).addScaledVector($i,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Lu(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ma(a,r,t+1/3),this.g=Ma(a,r,t),this.b=Ma(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return Zt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Be(Pe.r*255,0,255))*65536+Math.round(Be(Pe.g*255,0,255))*256+Math.round(Be(Pe.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ae){Zt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(fr);const n=ia(Xn.h,fr.h,e),s=ia(Xn.s,fr.s,e),r=ia(Xn.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new At;At.NAMES=dh;let Zu=0;class bs extends ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ti(),this.name="",this.blending=us,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ss extends bs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new z,pr=new Ut;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Po,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Po&&(t.usage=this.usage),t}}class fh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ph extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ju=0;const Ke=new re,ya=new Me,Zi=new z,We=new Fi,Ls=new Fi,Ee=new z;class ze extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?ph:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(We.min,Ls.min),We.expandByPoint(Ee),Ee.addVectors(We.max,Ls.max),We.expandByPoint(Ee)):(We.expandByPoint(Ls.min),We.expandByPoint(Ls.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Ee.add(Zi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new z,l[R]=new z;const c=new z,h=new z,u=new z,f=new Ut,m=new Ut,_=new Ut,x=new z,p=new z;function d(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(f),_.sub(f);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),o[R].add(x),o[S].add(x),o[M].add(x),l[R].add(p),l[S].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){const M=y[R],D=M.start,k=M.count;for(let B=D,Y=D+k;B<Y;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new z,g=new z,C=new z,T=new z;function E(R){C.fromBufferAttribute(s,R),T.copy(C);const S=o[R];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),g.crossVectors(T,S);const D=g.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,S=y.length;R<S;++R){const M=y[R],D=M.start,k=M.count;for(let B=D,Y=D+k;B<Y;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let d=0;d<h;d++)f[_++]=c[m++]}return new Qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kl=new re,mi=new Vu,mr=new tr,Zl=new z,gr=new z,_r=new z,xr=new z,ba=new z,vr=new z,jl=new z,Mr=new z;class Gt extends Me{constructor(t=new ze,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ba.fromBufferAttribute(u,t),a?vr.addScaledVector(ba,h):vr.addScaledVector(ba.sub(e),h))}e.add(vr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(mr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(mr,Zl)===null||mi.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const p=f[_],d=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let g=y,C=v;g<C;g+=3){const T=o.getX(g),E=o.getX(g+1),R=o.getX(g+2);s=yr(this,d,t,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=_,d=x;p<d;p+=3){const y=o.getX(p),v=o.getX(p+1),g=o.getX(p+2);s=yr(this,a,t,n,c,h,u,y,v,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const p=f[_],d=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let g=y,C=v;g<C;g+=3){const T=g,E=g+1,R=g+2;s=yr(this,d,t,n,c,h,u,T,E,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=_,d=x;p<d;p+=3){const y=p,v=p+1,g=p+2;s=yr(this,a,t,n,c,h,u,y,v,g),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Ju(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:i}}function yr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,gr),i.getVertexPosition(l,_r),i.getVertexPosition(c,xr);const h=Ju(i,t,e,n,gr,_r,xr,jl);if(h){const u=new z;Je.getBarycoord(jl,gr,_r,xr,u),s&&(h.uv=Je.getInterpolatedAttribute(s,o,l,c,u,new Ut)),r&&(h.uv1=Je.getInterpolatedAttribute(r,o,l,c,u,new Ut)),a&&(h.normal=Je.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new z,materialIndex:0};Je.getNormal(gr,_r,xr,f.normal),h.face=f,h.barycoord=u}return h}class li extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function _(x,p,d,y,v,g,C,T,E,R,S){const M=g/E,D=C/R,k=g/2,B=C/2,Y=T/2,$=E+1,G=R+1;let X=0,O=0;const Q=new z;for(let at=0;at<G;at++){const dt=at*D-B;for(let Bt=0;Bt<$;Bt++){const Jt=Bt*M-k;Q[x]=Jt*y,Q[p]=dt*v,Q[d]=Y,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[p]=0,Q[d]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Bt/E),u.push(1-at/R),X+=1}}for(let at=0;at<R;at++)for(let dt=0;dt<E;dt++){const Bt=f+dt+$*at,Jt=f+dt+$*(at+1),K=f+(dt+1)+$*(at+1),it=f+(dt+1)+$*at;l.push(Bt,Jt,it),l.push(Jt,K,it),O+=6}o.addGroup(m,O,S),m+=O,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Qu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const td={clone:vs,merge:Ne};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends bs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gh extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new z,Jl=new Ut,Ql=new Ut;class je extends gh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,Ql),e.subVectors(Ql,Jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Ji=1;class id extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(ji,Ji,t,e);s.layers=this.layers,this.add(s);const r=new je(ji,Ji,t,e);r.layers=this.layers,this.add(r);const a=new je(ji,Ji,t,e);a.layers=this.layers,this.add(a);const o=new je(ji,Ji,t,e);o.layers=this.layers,this.add(o);const l=new je(ji,Ji,t,e);l.layers=this.layers,this.add(l);const c=new je(ji,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class _h extends Le{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sd extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Jn});r.uniforms.tEquirect.value=e;const a=new Gt(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=mn),new id(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Sa=new z,rd=new z,ad=new kt;class vi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sa.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ad.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new tr,br=new z;class Jo{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],_=s[9],x=s[10],p=s[11],d=s[12],y=s[13],v=s[14],g=s[15];if(n[0].setComponents(l-r,f-c,p-m,g-d).normalize(),n[1].setComponents(l+r,f+c,p+m,g+d).normalize(),n[2].setComponents(l+a,f+h,p+_,g+y).normalize(),n[3].setComponents(l-a,f-h,p-_,g-y).normalize(),n[4].setComponents(l-o,f-u,p-x,g-v).normalize(),e===Un)n[5].setComponents(l+o,f+u,p+x,g+v).normalize();else if(e===Br)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function od(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){const _=u[f],x=u[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){const x=u[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class $r extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,m=[],_=[],x=[],p=[];for(let d=0;d<h;d++){const y=d*f-a;for(let v=0;v<c;v++){const g=v*u-r;_.push(g,-y,0),x.push(0,0,1),p.push(v/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const v=y+c*d,g=y+c*(d+1),C=y+1+c*(d+1),T=y+1+c*d;m.push(v,g,T),m.push(g,C,T)}this.setIndex(m),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(x,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.width,t.height,t.widthSegments,t.heightSegments)}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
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
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dd=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,mp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define TOON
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
}`,Np=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:ld,alphahash_pars_fragment:cd,alphamap_fragment:hd,alphamap_pars_fragment:ud,alphatest_fragment:dd,alphatest_pars_fragment:fd,aomap_fragment:pd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:_d,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:yd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Td,color_fragment:Ad,color_pars_fragment:Rd,color_pars_vertex:Cd,color_vertex:Pd,common:Dd,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ud,displacementmap_vertex:Nd,emissivemap_fragment:zd,emissivemap_pars_fragment:Fd,colorspace_fragment:kd,colorspace_pars_fragment:Bd,envmap_fragment:Od,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Gd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:tf,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:$d,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Qd,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:of,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,logdepthbuf_fragment:uf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:_f,map_particle_pars_fragment:xf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:yf,morphcolor_vertex:bf,morphnormal_vertex:Sf,morphtarget_pars_vertex:wf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Af,normal_pars_fragment:Rf,normal_pars_vertex:Cf,normal_vertex:Pf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Nf,opaque_fragment:zf,packing:Ff,premultiplied_alpha_fragment:kf,project_vertex:Bf,dithering_fragment:Of,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:$f,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:jf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:tp,tonemapping_pars_fragment:ep,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:op,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:up,cube_vert:dp,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:_p,equirect_vert:xp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:yp,meshbasic_vert:bp,meshbasic_frag:Sp,meshlambert_vert:wp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:Ap,meshnormal_vert:Rp,meshnormal_frag:Cp,meshphong_vert:Pp,meshphong_frag:Dp,meshphysical_vert:Lp,meshphysical_frag:Ip,meshtoon_vert:Up,meshtoon_frag:Np,points_vert:zp,points_frag:Fp,shadow_vert:kp,shadow_frag:Bp,sprite_vert:Op,sprite_frag:Hp},ot={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},un={basic:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new At(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ne([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ne([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new At(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ne([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ne([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ne([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ne([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ne([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ne([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ne([ot.common,ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ne([ot.lights,ot.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};un.physical={uniforms:Ne([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Sr={r:0,b:0,g:0},_i=new yn,Gp=new re;function Vp(i,t,e,n,s,r,a){const o=new At(0);let l=r===!0?0:1,c,h,u=null,f=0,m=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const g=_(y);g===null?d(o,l):g&&g.isColor&&(d(g,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){const g=_(v);g&&(g.isCubeTexture||g.mapping===qr)?(h===void 0&&(h=new Gt(new li(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:vs(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(v.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(_i)),h.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ne,(u!==g||f!==g.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,f=g.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Gt(new $r(2,2),new ai({name:"BackgroundMaterial",uniforms:vs(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(g.colorSpace)!==ne,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Sr,mh(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:x,addToRenderList:p}}function Wp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,D,k,B,Y){let $=!1;const G=u(B,k,D);r!==G&&(r=G,c(r.object)),$=m(M,B,k,Y),$&&_(M,B,k,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,g(M,D,k,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,k){const B=k.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let $=Y[D.id];$===void 0&&($={},Y[D.id]=$);let G=$[B];return G===void 0&&(G=f(l()),$[B]=G),G}function f(M){const D=[],k=[],B=[];for(let Y=0;Y<e;Y++)D[Y]=0,k[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,D,k,B){const Y=r.attributes,$=D.attributes;let G=0;const X=k.getAttributes();for(const O in X)if(X[O].location>=0){const at=Y[O];let dt=$[O];if(dt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),at===void 0||at.attribute!==dt||dt&&at.data!==dt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function _(M,D,k,B){const Y={},$=D.attributes;let G=0;const X=k.getAttributes();for(const O in X)if(X[O].location>=0){let at=$[O];at===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const dt={};dt.attribute=at,at&&at.data&&(dt.data=at.data),Y[O]=dt,G++}r.attributes=Y,r.attributesNum=G,r.index=B}function x(){const M=r.newAttributes;for(let D=0,k=M.length;D<k;D++)M[D]=0}function p(M){d(M,0)}function d(M,D){const k=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;k[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),Y[M]!==D&&(i.vertexAttribDivisor(M,D),Y[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let k=0,B=D.length;k<B;k++)D[k]!==M[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function v(M,D,k,B,Y,$,G){G===!0?i.vertexAttribIPointer(M,D,k,Y,$):i.vertexAttribPointer(M,D,k,B,Y,$)}function g(M,D,k,B){x();const Y=B.attributes,$=k.getAttributes(),G=D.defaultAttributeValues;for(const X in $){const O=$[X];if(O.location>=0){let Q=Y[X];if(Q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const at=Q.normalized,dt=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;const Jt=Bt.buffer,K=Bt.type,it=Bt.bytesPerElement,wt=K===i.INT||K===i.UNSIGNED_INT||Q.gpuType===Xo;if(Q.isInterleavedBufferAttribute){const ht=Q.data,Dt=ht.stride,Nt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<O.locationSize;Vt++)d(O.location+Vt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<O.locationSize;Vt++)p(O.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Vt=0;Vt<O.locationSize;Vt++)v(O.location+Vt,dt/O.locationSize,K,at,Dt*it,(Nt+dt/O.locationSize*Vt)*it,wt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)d(O.location+ht,Q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let ht=0;ht<O.locationSize;ht++)v(O.location+ht,dt/O.locationSize,K,at,dt*it,dt/O.locationSize*ht*it,wt)}}else if(G!==void 0){const at=G[X];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(O.location,at);break;case 3:i.vertexAttrib3fv(O.location,at);break;case 4:i.vertexAttrib4fv(O.location,at);break;default:i.vertexAttrib1fv(O.location,at)}}}}y()}function C(){R();for(const M in n){const D=n[M];for(const k in D){const B=D[k];for(const Y in B)h(B[Y].object),delete B[Y];delete D[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const k in D){const B=D[k];for(const Y in B)h(B[Y].object),delete B[Y];delete D[k]}delete n[M.id]}function E(M){for(const D in n){const k=n[D];if(k[M.id]===void 0)continue;const B=k[M.id];for(const Y in B)h(B[Y].object),delete B[Y];delete k[M.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Xp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,n,1)}function l(c,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==on&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==gn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:C,maxSamples:T}}function Yp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new vi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const _=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,v=y*4;let g=d.clippingState||null;l.value=g,g=h(_,f,v,m);for(let C=0;C!==v;++C)g[C]=e[C];d.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,_){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const d=m+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,g=m;v!==x;++v,g+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function $p(i){let t=new WeakMap;function e(a,o){return o===Qa?a.mapping=ms:o===to&&(a.mapping=gs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qa||o===to)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new sd(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Qo extends gh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const os=4,tc=[.125,.215,.35,.446,.526,.582],wi=20,wa=new Qo,ec=new At;let Ea=null,Ta=0,Aa=0,Ra=!1;const Mi=(1+Math.sqrt(5))/2,Qi=1/Mi,nc=[new z(-Mi,Qi,0),new z(Mi,Qi,0),new z(-Qi,0,Mi),new z(Qi,0,Mi),new z(0,Mi,-Qi),new z(0,Mi,Qi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Js,format:on,colorSpace:Ms,depthBuffer:!1},s=sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=Zp(r,t,e)}return s}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ec),h.toneMapping=Qn,h.autoClear=!1;const m=new Ss({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),_=new Gt(new li,m);let x=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(ec),x=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const v=this._cubeSize;wr(s,y*v,d>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;wr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,wa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nc[(s-r-1)%nc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Gt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*wi-1),x=r/_,p=isFinite(r)?1+Math.floor(h*x):wi;p>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);const d=[];let y=0;for(let E=0;E<wi;++E){const R=E/x,S=Math.exp(-R*R/2);d.push(S),E===0?y+=S:E<p&&(y+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-n;const g=this._sizeLods[s],C=3*g*(s>v-os?s-v+os:0),T=4*(this._cubeSize-g);wr(e,C,T,3*g,2*g),l.setRenderTarget(e),l.render(u,wa)}}function Kp(i){const t=[],e=[],n=[];let s=i;const r=i-os+1+tc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=tc[a-i+os-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,x=3,p=2,d=1,y=new Float32Array(x*_*m),v=new Float32Array(p*_*m),g=new Float32Array(d*_*m);for(let T=0;T<m;T++){const E=T%3*2/3-1,R=T>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(S,x*_*T),v.set(f,p*_*T);const M=[T,T,T,T,T,T];g.set(M,d*_*T)}const C=new ze;C.setAttribute("position",new Qe(y,x)),C.setAttribute("uv",new Qe(v,p)),C.setAttribute("faceIndex",new Qe(g,d)),t.push(C),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sc(i,t,e){const n=new Ui(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zp(i,t,e){const n=new Float32Array(wi),s=new z(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function rc(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function ac(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function jp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qa||l===to,h=l===ms||l===gs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ic(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new ic(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let p=0,d=x.length;p<d;p++)t.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const _ in f)t.update(f[_],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const _ in m){const x=m[_];for(let p=0,d=x.length;p<d;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(u){const f=[],m=u.index,_=u.attributes.position;let x=0;if(m!==null){const y=m.array;x=m.version;for(let v=0,g=y.length;v<g;v+=3){const C=y[v+0],T=y[v+1],E=y[v+2];f.push(C,T,T,E,E,C)}}else if(_!==void 0){const y=_.array;x=_.version;for(let v=0,g=y.length/3-1;v<g;v+=3){const C=v+0,T=v+1,E=v+2;f.push(C,T,T,E,E,C)}}else return;const p=new(lh(f)?ph:fh)(f,1);p.version=x;const d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function tm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];e.update(p,n,1)}function u(f,m,_,x){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let d=0;for(let y=0;y<_;y++)d+=m[y]*x[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nm(i,t,e){const n=new WeakMap,s=new se;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let g=0;_===!0&&(g=1),x===!0&&(g=2),p===!0&&(g=3);let C=o.attributes.position.count*g,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*T*4*u),R=new hh(E,C,T,u);R.type=gn,R.needsUpdate=!0;const S=g*4;for(let D=0;D<u;D++){const k=d[D],B=y[D],Y=v[D],$=C*T*4*D;for(let G=0;G<k.count;G++){const X=G*S;_===!0&&(s.fromBufferAttribute(k,G),E[$+X+0]=s.x,E[$+X+1]=s.y,E[$+X+2]=s.z,E[$+X+3]=0),x===!0&&(s.fromBufferAttribute(B,G),E[$+X+4]=s.x,E[$+X+5]=s.y,E[$+X+6]=s.z,E[$+X+7]=0),p===!0&&(s.fromBufferAttribute(Y,G),E[$+X+8]=s.x,E[$+X+9]=s.y,E[$+X+10]=s.z,E[$+X+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Ut(C,T)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function im(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class vh extends Le{constructor(t,e,n,s,r,a,o,l,c,h=ds){if(h!==ds&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Ii),n===void 0&&h===xs&&(n=_s),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Mh=new Le,oc=new vh(1,1),yh=new hh,bh=new Hu,Sh=new _h,lc=[],cc=[],hc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function ws(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kr(i,t){let e=cc[t];e===void 0&&(e=new Int32Array(t),cc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;dc.set(n),i.uniformMatrix2fv(this.addr,!1,dc),we(e,n)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),we(e,n)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),we(e,n)}}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oc.compareFunction=oh,r=oc):r=Mh,e.setTexture2D(t||r,s)}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bh,s)}function ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sh,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yh,s)}function Sm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return bm}}function wm(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){const e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Tm(i,t){const e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Am(i,t){const e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Rm(i,t){const e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cm(i,t){const e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pm(i,t){const e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dm(i,t){i.uniform1iv(this.addr,t)}function Lm(i,t){i.uniform2iv(this.addr,t)}function Im(i,t){i.uniform3iv(this.addr,t)}function Um(i,t){i.uniform4iv(this.addr,t)}function Nm(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function Fm(i,t){i.uniform3uiv(this.addr,t)}function km(i,t){i.uniform4uiv(this.addr,t)}function Bm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mh,r[a])}function Om(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bh,r[a])}function Hm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Sh,r[a])}function Gm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yh,r[a])}function Vm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Rm;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return zm;case 36295:return Fm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function fc(i,t){i.seq.push(t),i.map[t.id]=t}function Ym(i,t,e){const n=i.name,s=n.length;for(Ca.lastIndex=0;;){const r=Ca.exec(n),a=Ca.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fc(e,c===void 0?new Wm(o,i,t):new Xm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qm(o),fc(e,u)),e=u}}}class zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ym(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function pc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $m=37297;let Km=0;function Zm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const mc=new kt;function jm(i){Zt._getMatrix(mc,Zt.workingColorSpace,i);const t=`mat3( ${mc.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zm(i.getShaderSource(t),a)}else return s}function Jm(i,t){const e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qm(i,t){let e;switch(t){case mu:e="Linear";break;case gu:e="Reinhard";break;case _u:e="Cineon";break;case Kc:e="ACESFilmic";break;case vu:e="AgX";break;case Mu:e="Neutral";break;case xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new z;function t0(){Zt.getLuminanceCoefficients(Er);const i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function n0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function _c(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(i){return i.replace(s0,a0)}const r0=new Map;function a0(i,t){let e=Ht[t];if(e===void 0){const n=r0.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lo(e)}const o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(i){return i.replace(o0,l0)}function l0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function h0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function d0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:t="ENVMAP_BLENDING_MULTIPLY";break;case fu:t="ENVMAP_BLENDING_MIX";break;case pu:t="ENVMAP_BLENDING_ADD";break}return t}function f0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function p0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=c0(e),c=h0(e),h=u0(e),u=d0(e),f=f0(e),m=e0(e),_=n0(r),x=s.createProgram();let p,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(p=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),t0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=Lo(a),a=_c(a,e),a=xc(a,e),o=Lo(o),o=_c(o,e),o=xc(o,e),a=vc(a),o=vc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=y+p+a,g=y+d+o,C=pc(s,s.VERTEX_SHADER,v),T=pc(s,s.FRAGMENT_SHADER,g);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(D){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(C).trim(),Y=s.getShaderInfoLog(T).trim();let $=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,T);else{const X=gc(s,C,"vertex"),O=gc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+X+`
`+O)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||Y==="")&&(G=!1);G&&(D.diagnostics={runnable:$,programLog:k,vertexShader:{log:B,prefix:p},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(C),s.deleteShader(T),R=new zr(s,x),S=i0(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,$m)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}let m0=0;class g0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _0(t),e.set(t,n)),n}}class _0{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}}function x0(i,t,e,n,s,r,a){const o=new uh,l=new g0,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,D,k,B){const Y=k.fog,$=B.geometry,G=S.isMeshStandardMaterial?k.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),O=X&&X.mapping===qr?X.image.height:null,Q=_[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const at=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dt=at!==void 0?at.length:0;let Bt=0;$.morphAttributes.position!==void 0&&(Bt=1),$.morphAttributes.normal!==void 0&&(Bt=2),$.morphAttributes.color!==void 0&&(Bt=3);let Jt,K,it,wt;if(Q){const ee=un[Q];Jt=ee.vertexShader,K=ee.fragmentShader}else Jt=S.vertexShader,K=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);const ht=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,Vt=B.isBatchedMesh===!0,fe=!!S.map,$t=!!S.matcap,xe=!!X,F=!!S.aoMap,Ye=!!S.lightMap,Xt=!!S.bumpMap,qt=!!S.normalMap,Ct=!!S.displacementMap,le=!!S.emissiveMap,Rt=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,H=S.clearcoat>0,j=S.dispersion>0,tt=S.iridescence>0,Z=S.sheen>0,Et=S.transmission>0,ut=b&&!!S.anisotropyMap,_t=H&&!!S.clearcoatMap,Kt=H&&!!S.clearcoatNormalMap,et=H&&!!S.clearcoatRoughnessMap,xt=tt&&!!S.iridescenceMap,Pt=tt&&!!S.iridescenceThicknessMap,Lt=Z&&!!S.sheenColorMap,vt=Z&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Ot=!!S.specularColorMap,ae=!!S.specularIntensityMap,L=Et&&!!S.transmissionMap,ct=Et&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,mt=S.alphaTest>0,ft=!!S.alphaHash,zt=!!S.extensions;let me=Qn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(me=i.toneMapping);const Re={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:K,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Vt,batchingColor:Vt&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ms,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:$t,envMap:xe,envMapMode:xe&&X.mapping,envMapCubeUVHeight:O,aoMap:F,lightMap:Ye,bumpMap:Xt,normalMap:qt,displacementMap:f&&Ct,emissiveMap:le,normalMapObjectSpace:qt&&S.normalMapType===wu,normalMapTangentSpace:qt&&S.normalMapType===ah,metalnessMap:Rt,roughnessMap:A,anisotropy:b,anisotropyMap:ut,clearcoat:H,clearcoatMap:_t,clearcoatNormalMap:Kt,clearcoatRoughnessMap:et,dispersion:j,iridescence:tt,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:Z,sheenColorMap:Lt,sheenRoughnessMap:vt,specularMap:Yt,specularColorMap:Ot,specularIntensityMap:ae,transmission:Et,transmissionMap:L,thicknessMap:ct,gradientMap:q,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:mt,alphaHash:ft,combine:S.combine,mapUv:fe&&x(S.map.channel),aoMapUv:F&&x(S.aoMap.channel),lightMapUv:Ye&&x(S.lightMap.channel),bumpMapUv:Xt&&x(S.bumpMap.channel),normalMapUv:qt&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:le&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:A&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Yt&&x(S.specularMap.channel),specularColorMapUv:Ot&&x(S.specularColorMap.channel),specularIntensityMapUv:ae&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(qt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(fe||J),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:le&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dn,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function g(S){const M=_[S.type];let D;if(M){const k=un[M];D=td.clone(k.uniforms)}else D=S.uniforms;return D}function C(S,M){let D;for(let k=0,B=h.length;k<B;k++){const Y=h[k];if(Y.cacheKey===M){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new p0(i,M,S,r),h.push(D)),D}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:g,acquireProgram:C,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:R}}function v0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,m,_,x,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:_,renderOrder:u.renderOrder,z:x,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=x,d.group=p),t++,d}function o(u,f,m,_,x,p){const d=a(u,f,m,_,x,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,_,x,p){const d=a(u,f,m,_,x,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||M0),n.length>1&&n.sort(f||yc),s.length>1&&s.sort(f||yc)}function h(){for(let u=t,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function y0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new bc,i.set(n,[a])):s>=r.length?(a=new bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new At};break;case"SpotLight":e={position:new z,direction:new z,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function S0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let w0=0;function E0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T0(i){const t=new b0,e=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new re,a=new re;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,_=0,x=0,p=0,d=0,y=0,v=0,g=0,C=0,T=0,E=0;c.sort(E0);for(let S=0,M=c.length;S<M;S++){const D=c[S],k=D.color,B=D.intensity,Y=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*B,u+=k.g*B,f+=k.b*B;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],B);E++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,O=e.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=D.shadow.matrix,y++}n.directional[m]=G,m++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(k).multiplyScalar(B),G.distance=Y,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[x]=G;const X=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,X.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,D.castShadow){const O=e.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=$,g++}x++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(k).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=G,p++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const X=D.shadow,O=e.get(D);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=D.shadow.matrix,v++}n.point[_]=G,_++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[d]=G,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==C||R.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,R.directionalLength=m,R.pointLength=_,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=C,R.numLightProbes=E,n.version=w0++)}function l(c,h){let u=0,f=0,m=0,_=0,x=0;const p=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const v=c[d];if(v.isDirectionalLight){const g=n.directional[u];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),u++}else if(v.isSpotLight){const g=n.spot[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const g=n.point[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const g=n.hemi[x];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Sc(i){const t=new T0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function A0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Sc(i),t.set(s,[o])):r>=a.length?(o=new Sc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class R0 extends bs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class C0 extends bs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function L0(i,t,e){let n=new Jo;const s=new Ut,r=new Ut,a=new se,o=new R0({depthPacking:Su}),l=new C0,c={},h=e.maxTextureSize,u={[ri]:He,[He]:ri,[dn]:dn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:P0,fragmentShader:D0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new ze;_.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let d=this.type;this.render=function(T,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Jn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=d!==Ln&&this.type===Ln,Y=d===Ln&&this.type!==Ln;for(let $=0,G=T.length;$<G;$++){const X=T[$],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||B===!0||Y===!0){const dt=this.type!==Ln?{minFilter:qe,magFilter:qe}:{};O.map!==null&&O.map.dispose(),O.map=new Ui(s.x,s.y,dt),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const at=O.getViewportCount();for(let dt=0;dt<at;dt++){const Bt=O.getViewport(dt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),k.viewport(a),O.updateMatrices(X,dt),n=O.getFrustum(),g(E,R,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===Ln&&y(O,R),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(S,M,D)};function y(T,E){const R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ui(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,R,m,x,null)}function v(T,E,R,S){let M=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const k=M.uuid,B=E.uuid;let Y=c[k];Y===void 0&&(Y={},c[k]=Y);let $=Y[B];$===void 0&&($=M.clone(),Y[B]=$,E.addEventListener("dispose",C)),M=$}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Ln?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=R}return M}function g(T,E,R,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const B=t.update(T),Y=T.material;if(Array.isArray(Y)){const $=B.groups;for(let G=0,X=$.length;G<X;G++){const O=$[G],Q=Y[O.materialIndex];if(Q&&Q.visible){const at=v(T,Q,S,M);T.onBeforeShadow(i,T,E,R,B,at,O),i.renderBufferDirect(R,null,B,at,T,O),T.onAfterShadow(i,T,E,R,B,at,O)}}}else if(Y.visible){const $=v(T,Y,S,M);T.onBeforeShadow(i,T,E,R,B,$,null),i.renderBufferDirect(R,null,B,$,T,null),T.onAfterShadow(i,T,E,R,B,$,null)}}const k=T.children;for(let B=0,Y=k.length;B<Y;B++)g(k[B],E,R,S,M)}function C(T){T.target.removeEventListener("dispose",C);for(const R in c){const S=c[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const I0={[qa]:Ya,[$a]:ja,[Ka]:Ja,[ps]:Za,[Ya]:qa,[ja]:$a,[Ja]:Ka,[Za]:ps};function U0(i,t){function e(){let L=!1;const ct=new se;let q=null;const J=new se(0,0,0,0);return{setMask:function(mt){q!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){L=mt},setClear:function(mt,ft,zt,me,Re){Re===!0&&(mt*=me,ft*=me,zt*=me),ct.set(mt,ft,zt,me),J.equals(ct)===!1&&(i.clearColor(mt,ft,zt,me),J.copy(ct))},reset:function(){L=!1,q=null,J.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,q=null,J=null,mt=null;return{setReversed:function(ft){if(ct!==ft){const zt=t.get("EXT_clip_control");ct?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const me=mt;mt=null,this.setClear(me)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?ht(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!L&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(ct&&(ft=I0[ft]),J!==ft){switch(ft){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ft}},setLocked:function(ft){L=ft},setClear:function(ft){mt!==ft&&(ct&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){L=!1,q=null,J=null,mt=null,ct=!1}}}function s(){let L=!1,ct=null,q=null,J=null,mt=null,ft=null,zt=null,me=null,Re=null;return{setTest:function(ee){L||(ee?ht(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ee){ct!==ee&&!L&&(i.stencilMask(ee),ct=ee)},setFunc:function(ee,tn,Sn){(q!==ee||J!==tn||mt!==Sn)&&(i.stencilFunc(ee,tn,Sn),q=ee,J=tn,mt=Sn)},setOp:function(ee,tn,Sn){(ft!==ee||zt!==tn||me!==Sn)&&(i.stencilOp(ee,tn,Sn),ft=ee,zt=tn,me=Sn)},setLocked:function(ee){L=ee},setClear:function(ee){Re!==ee&&(i.clearStencil(ee),Re=ee)},reset:function(){L=!1,ct=null,q=null,J=null,mt=null,ft=null,zt=null,me=null,Re=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,m=[],_=null,x=!1,p=null,d=null,y=null,v=null,g=null,C=null,T=null,E=new At(0,0,0),R=0,S=!1,M=null,D=null,k=null,B=null,Y=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,X=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=X>=2);let Q=null,at={};const dt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Jt=new se().fromArray(dt),K=new se().fromArray(Bt);function it(L,ct,q,J){const mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<q;zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ct+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}const wt={};wt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(ps),Xt(!1),qt(Rl),ht(i.CULL_FACE),F(Jn);function ht(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Dt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Nt(L,ct){return u[L]!==ct?(i.bindFramebuffer(L,ct),u[L]=ct,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Vt(L,ct){let q=m,J=!1;if(L){q=f.get(ct),q===void 0&&(q=[],f.set(ct,q));const mt=L.textures;if(q.length!==mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,zt=mt.length;ft<zt;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=mt.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function fe(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const $t={[Si]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};$t[Jh]=i.MIN,$t[Qh]=i.MAX;const xe={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function F(L,ct,q,J,mt,ft,zt,me,Re,ee){if(L===Jn){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),L!==Kh){if(L!==p||ee!==S){if((d!==Si||g!==Si)&&(i.blendEquation(i.FUNC_ADD),d=Si,g=Si),ee)switch(L){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,v=null,C=null,T=null,E.set(0,0,0),R=0,p=L,S=ee}return}mt=mt||ct,ft=ft||q,zt=zt||J,(ct!==d||mt!==g)&&(i.blendEquationSeparate($t[ct],$t[mt]),d=ct,g=mt),(q!==y||J!==v||ft!==C||zt!==T)&&(i.blendFuncSeparate(xe[q],xe[J],xe[ft],xe[zt]),y=q,v=J,C=ft,T=zt),(me.equals(E)===!1||Re!==R)&&(i.blendColor(me.r,me.g,me.b,Re),E.copy(me),R=Re),p=L,S=!1}function Ye(L,ct){L.side===dn?Dt(i.CULL_FACE):ht(i.CULL_FACE);let q=L.side===He;ct&&(q=!q),Xt(q),L.blending===us&&L.transparent===!1?F(Jn):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function qt(L){L!==Yh?(ht(i.CULL_FACE),L!==D&&(L===Rl?i.cullFace(i.BACK):L===$h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),D=L}function Ct(L){L!==k&&(G&&i.lineWidth(L),k=L)}function le(L,ct,q){L?(ht(i.POLYGON_OFFSET_FILL),(B!==ct||Y!==q)&&(i.polygonOffset(ct,q),B=ct,Y=q)):Dt(i.POLYGON_OFFSET_FILL)}function Rt(L){L?ht(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function A(L){L===void 0&&(L=i.TEXTURE0+$-1),Q!==L&&(i.activeTexture(L),Q=L)}function b(L,ct,q){q===void 0&&(Q===null?q=i.TEXTURE0+$-1:q=Q);let J=at[q];J===void 0&&(J={type:void 0,texture:void 0},at[q]=J),(J.type!==L||J.texture!==ct)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(L,ct||wt[L]),J.type=L,J.texture=ct)}function H(){const L=at[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){Jt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Jt.copy(L))}function vt(L){K.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function Yt(L,ct){let q=c.get(ct);q===void 0&&(q=new WeakMap,c.set(ct,q));let J=q.get(L);J===void 0&&(J=i.getUniformBlockIndex(ct,L.name),q.set(L,J))}function Ot(L,ct){const J=c.get(ct).get(L);l.get(ct)!==J&&(i.uniformBlockBinding(ct,J,L.__bindingPointIndex),l.set(ct,J))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,at={},u={},f=new WeakMap,m=[],_=null,x=!1,p=null,d=null,y=null,v=null,g=null,C=null,T=null,E=new At(0,0,0),R=0,S=!1,M=null,D=null,k=null,B=null,Y=null,Jt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Dt,bindFramebuffer:Nt,drawBuffers:Vt,useProgram:fe,setBlending:F,setMaterial:Ye,setFlipSided:Xt,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:le,setScissorTest:Rt,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:xt,texImage3D:Pt,updateUBOMapping:Yt,uniformBlockBinding:Ot,texStorage2D:Kt,texStorage3D:et,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Lt,viewport:vt,reset:ae}}function wc(i,t,e,n){const s=N0(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case $o:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case jo:return i*t*4/s.components*s.byteLength;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nr:case Eo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rh:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(i){switch(i){case Fn:case jc:return{byteLength:1,components:1};case Ks:case Jc:case Js:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Ii:case Xo:case gn:return{byteLength:4,components:1};case Qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function z0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,b){return m?new OffscreenCanvas(A,b):Or("canvas")}function x(A,b,H){let j=1;const tt=Rt(A);if((tt.width>H||tt.height>H)&&(j=H/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(j*tt.width),Et=Math.floor(j*tt.height);u===void 0&&(u=_(Z,Et));const ut=b?_(Z,Et):u;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(A,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function p(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,b,H,j,tt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=b;if(b===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){const Et=tt?Yr:Zt.getTransfer(j);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=Et===ne?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(A,b){let H;return A?b===null||b===Ii||b===_s?H=i.DEPTH24_STENCIL8:b===gn?H=i.DEPTH32F_STENCIL8:b===Ks&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ii||b===_s?H=i.DEPTH_COMPONENT24:b===gn?H=i.DEPTH_COMPONENT32F:b===Ks&&(H=i.DEPTH_COMPONENT16),H}function C(A,b){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){const b=A.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function E(A){const b=A.target;b.removeEventListener("dispose",E),M(b)}function R(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,j=f.get(H);if(j){const tt=j[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(A),Object.keys(j).length===0&&f.delete(H)}n.remove(A)}function S(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const H=A.source,j=f.get(H);delete j[b.__cacheKey],a.memory.textures--}function M(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let tt=0;tt<b.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let j=0,tt=H.length;j<tt;j++){const Z=n.get(H[j]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(A)}let D=0;function k(){D=0}function B(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function Y(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function $(A,b){const H=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,A,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function G(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){K(H,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function X(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){K(H,A,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function O(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){it(H,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const Q={[eo]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},at={[qe]:i.NEAREST,[yu]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},dt={[Eu]:i.NEVER,[Du]:i.ALWAYS,[Tu]:i.LESS,[oh]:i.LEQUAL,[Au]:i.EQUAL,[Pu]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function Bt(A,b){if(b.type===gn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===ea||b.magFilter===rr||b.magFilter===Pi||b.minFilter===mn||b.minFilter===ea||b.minFilter===rr||b.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,at[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,at[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==rr&&b.minFilter!==Pi||b.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));const j=b.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const Z=Y(b);if(Z!==A.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[Z].usedTimes++;const Et=tt[A.__cacheKey];Et!==void 0&&(tt[A.__cacheKey].usedTimes--,Et.usedTimes===0&&S(b)),A.__cacheKey=Z,A.__webglTexture=tt[Z].texture}return H}function K(A,b,H){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);const tt=Jt(A,b),Z=b.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+H);const Et=n.get(Z);if(Z.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const ut=Zt.getPrimaries(Zt.workingColorSpace),_t=b.colorSpace===$n?null:Zt.getPrimaries(b.colorSpace),Kt=b.colorSpace===$n||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let et=x(b.image,!1,s.maxTextureSize);et=le(b,et);const xt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type);let Lt=v(b.internalFormat,xt,Pt,b.colorSpace,b.isVideoTexture);Bt(j,b);let vt;const Yt=b.mipmaps,Ot=b.isVideoTexture!==!0,ae=Et.__version===void 0||tt===!0,L=Z.dataReady,ct=C(b,et);if(b.isDepthTexture)Lt=g(b.format===xs,b.type),ae&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Lt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,xt,Pt,null));else if(b.isDataTexture)if(Yt.length>0){Ot&&ae&&e.texStorage2D(i.TEXTURE_2D,ct,Lt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)vt=Yt[q],Ot?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,vt.width,vt.height,0,xt,Pt,vt.data);b.generateMipmaps=!1}else Ot?(ae&&e.texStorage2D(i.TEXTURE_2D,ct,Lt,et.width,et.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,xt,Pt,et.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,et.width,et.height,0,xt,Pt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Lt,Yt[0].width,Yt[0].height,et.depth);for(let q=0,J=Yt.length;q<J;q++)if(vt=Yt[q],b.format!==on)if(xt!==null)if(Ot){if(L)if(b.layerUpdates.size>0){const mt=wc(vt.width,vt.height,b.format,b.type);for(const ft of b.layerUpdates){const zt=vt.data.subarray(ft*mt/vt.data.BYTES_PER_ELEMENT,(ft+1)*mt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,vt.width,vt.height,1,xt,zt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,et.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Lt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,et.depth,xt,Pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Lt,vt.width,vt.height,et.depth,0,xt,Pt,vt.data)}else{Ot&&ae&&e.texStorage2D(i.TEXTURE_2D,ct,Lt,Yt[0].width,Yt[0].height);for(let q=0,J=Yt.length;q<J;q++)vt=Yt[q],b.format!==on?xt!==null?Ot?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Lt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,q,Lt,vt.width,vt.height,0,xt,Pt,vt.data)}else if(b.isDataArrayTexture)if(Ot){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Lt,et.width,et.height,et.depth),L)if(b.layerUpdates.size>0){const q=wc(et.width,et.height,b.format,b.type);for(const J of b.layerUpdates){const mt=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,xt,Pt,mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(b.isData3DTexture)Ot?(ae&&e.texStorage3D(i.TEXTURE_3D,ct,Lt,et.width,et.height,et.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Pt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,et.width,et.height,et.depth,0,xt,Pt,et.data);else if(b.isFramebufferTexture){if(ae)if(Ot)e.texStorage2D(i.TEXTURE_2D,ct,Lt,et.width,et.height);else{let q=et.width,J=et.height;for(let mt=0;mt<ct;mt++)e.texImage2D(i.TEXTURE_2D,mt,Lt,q,J,0,xt,Pt,null),q>>=1,J>>=1}}else if(Yt.length>0){if(Ot&&ae){const q=Rt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Lt,q.width,q.height)}for(let q=0,J=Yt.length;q<J;q++)vt=Yt[q],Ot?L&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt,Pt,vt):e.texImage2D(i.TEXTURE_2D,q,Lt,xt,Pt,vt);b.generateMipmaps=!1}else if(Ot){if(ae){const q=Rt(et);e.texStorage2D(i.TEXTURE_2D,ct,Lt,q.width,q.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,et)}else e.texImage2D(i.TEXTURE_2D,0,Lt,xt,Pt,et);p(b)&&d(j),Et.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function it(A,b,H){if(b.image.length!==6)return;const j=Jt(A,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const Z=n.get(tt);if(tt.version!==Z.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const Et=Zt.getPrimaries(Zt.workingColorSpace),ut=b.colorSpace===$n?null:Zt.getPrimaries(b.colorSpace),_t=b.colorSpace===$n||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Kt&&!et?xt[J]=x(b.image[J],!0,s.maxCubemapSize):xt[J]=et?b.image[J].image:b.image[J],xt[J]=le(b,xt[J]);const Pt=xt[0],Lt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),Yt=v(b.internalFormat,Lt,vt,b.colorSpace),Ot=b.isVideoTexture!==!0,ae=Z.__version===void 0||j===!0,L=tt.dataReady;let ct=C(b,Pt);Bt(i.TEXTURE_CUBE_MAP,b);let q;if(Kt){Ot&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,Pt.width,Pt.height);for(let J=0;J<6;J++){q=xt[J].mipmaps;for(let mt=0;mt<q.length;mt++){const ft=q[mt];b.format!==on?Lt!==null?Ot?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Lt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Lt,vt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Yt,ft.width,ft.height,0,Lt,vt,ft.data)}}}else{if(q=b.mipmaps,Ot&&ae){q.length>0&&ct++;const J=Rt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Lt,vt,xt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,xt[J].width,xt[J].height,0,Lt,vt,xt[J].data);for(let mt=0;mt<q.length;mt++){const zt=q[mt].image[J].image;Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,zt.width,zt.height,Lt,vt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Yt,zt.width,zt.height,0,Lt,vt,zt.data)}}else{Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,vt,xt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Lt,vt,xt[J]);for(let mt=0;mt<q.length;mt++){const ft=q[mt];Ot?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Lt,vt,ft.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Yt,Lt,vt,ft.image[J])}}}p(b)&&d(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function wt(A,b,H,j,tt,Z){const Et=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),_t=v(H.internalFormat,Et,ut,H.colorSpace),Kt=n.get(b),et=n.get(H);if(et.__renderTarget=b,!Kt.__hasExternalTextures){const xt=Math.max(1,b.width>>Z),Pt=Math.max(1,b.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,_t,xt,Pt,b.depth,0,Et,ut,null):e.texImage2D(tt,Z,_t,xt,Pt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,et.__webglTexture,0,Xt(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,et.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,tt=j&&j.isDepthTexture?j.type:null,Z=g(b.stencilBuffer,tt),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Xt(b);qt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,A)}else{const j=b.textures;for(let tt=0;tt<j.length;tt++){const Z=j[tt],Et=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),_t=v(Z.internalFormat,Et,ut,Z.colorSpace),Kt=Xt(b);H&&qt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,_t,b.width,b.height):qt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);const tt=j.__webglTexture,Z=Xt(b);if(b.depthTexture.format===ds)qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===xs)qt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Nt(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ht(b.__webglDepthbuffer[j],A,!1);else{const tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ht(b.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(A,b,H){const j=n.get(A);b!==void 0&&wt(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Nt(A)}function fe(A){const b=A.texture,H=n.get(A),j=n.get(b);A.addEventListener("dispose",E);const tt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let _t=0;_t<b.mipmaps.length;_t++)H.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,_t=tt.length;ut<_t;ut++){const Kt=n.get(tt[ut]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&qt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const _t=tt[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const Kt=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),xt=v(_t.internalFormat,Kt,et,_t.colorSpace,A.isXRRenderTarget===!0),Pt=Xt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)wt(H.__webglFramebuffer[ut][_t],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else wt(H.__webglFramebuffer[ut],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,_t=tt.length;ut<_t;ut++){const Kt=tt[ut],et=n.get(Kt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Bt(i.TEXTURE_2D,Kt),wt(H.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),p(Kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Bt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)wt(H.__webglFramebuffer[_t],A,b,i.COLOR_ATTACHMENT0,ut,_t);else wt(H.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,ut,0);p(b)&&d(ut),e.unbindTexture()}A.depthBuffer&&Nt(A)}function $t(A){const b=A.textures;for(let H=0,j=b.length;H<j;H++){const tt=b[H];if(p(tt)){const Z=y(A),Et=n.get(tt).__webglTexture;e.bindTexture(Z,Et),d(Z),e.unbindTexture()}}}const xe=[],F=[];function Ye(A){if(A.samples>0){if(qt(A)===!1){const b=A.textures,H=A.width,j=A.height;let tt=i.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(A),ut=b.length>1;if(ut)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const Kt=n.get(b[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,tt,i.NEAREST),l===!0&&(xe.length=0,F.length=0,xe.push(i.COLOR_ATTACHMENT0+_t),A.depthBuffer&&A.resolveDepthBuffer===!1&&(xe.push(Z),F.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Et.__webglColorRenderbuffer[_t]);const Kt=n.get(b[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Xt(A){return Math.min(s.maxSamples,A.samples)}function qt(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function le(A,b){const H=A.colorSpace,j=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ms&&H!==$n&&(Zt.getTransfer(H)===ne?(j!==on||tt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=Vt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=qt}function F0(i,t){function e(n,s=$n){let r;const a=Zt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Js)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===on)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===$o)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===Dr||n===Lr||n===Ir||n===Ur)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===yo||n===bo||n===So||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Eo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===Ao||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class k0 extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`;class G0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Le,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ai({vertexShader:O0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new $r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends ys{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,_=null;const x=new G0,p=e.getContextAttributes();let d=null,y=null;const v=[],g=[],C=new Ut;let T=null;const E=new je;E.viewport=new se;const R=new je;R.viewport=new se;const S=[E,R],M=new k0;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=v[K];return it===void 0&&(it=new Pa,v[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=v[K];return it===void 0&&(it=new Pa,v[K]=it),it.getGripSpace()},this.getHand=function(K){let it=v[K];return it===void 0&&(it=new Pa,v[K]=it),it.getHandSpace()};function B(K){const it=g.indexOf(K.inputSource);if(it===-1)return;const wt=v[it];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let K=0;K<v.length;K++){const it=g[K];it!==null&&(g[K]=null,v[K].disconnect(it))}D=null,k=null,x.reset(),t.setRenderTarget(d),m=null,f=null,u=null,s=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ui(m.framebufferWidth,m.framebufferHeight,{format:on,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,wt=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?xs:ds,wt=p.stencil?_s:Ii);const Dt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ui(f.textureWidth,f.textureHeight,{format:on,type:Fn,depthTexture:new vh(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(K){for(let it=0;it<K.removed.length;it++){const wt=K.removed[it],ht=g.indexOf(wt);ht>=0&&(g[ht]=null,v[ht].disconnect(wt))}for(let it=0;it<K.added.length;it++){const wt=K.added[it];let ht=g.indexOf(wt);if(ht===-1){for(let Nt=0;Nt<v.length;Nt++)if(Nt>=g.length){g.push(wt),ht=Nt;break}else if(g[Nt]===null){g[Nt]=wt,ht=Nt;break}if(ht===-1)break}const Dt=v[ht];Dt&&Dt.connect(wt)}}const G=new z,X=new z;function O(K,it,wt){G.setFromMatrixPosition(it.matrixWorld),X.setFromMatrixPosition(wt.matrixWorld);const ht=G.distanceTo(X),Dt=it.projectionMatrix.elements,Nt=wt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),fe=Dt[14]/(Dt[10]+1),$t=(Dt[9]+1)/Dt[5],xe=(Dt[9]-1)/Dt[5],F=(Dt[8]-1)/Dt[0],Ye=(Nt[8]+1)/Nt[0],Xt=Vt*F,qt=Vt*Ye,Ct=ht/(-F+Ye),le=Ct*-F;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(le),K.translateZ(Ct),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Dt[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Rt=Vt+Ct,A=fe+Ct,b=Xt-le,H=qt+(ht-le),j=$t*fe/A*Rt,tt=xe*fe/A*Rt;K.projectionMatrix.makePerspective(b,H,j,tt,Rt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let it=K.near,wt=K.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),M.near=R.near=E.near=it,M.far=R.far=E.far=wt,(D!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,k=M.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const ht=K.parent,Dt=M.cameras;Q(M,ht);for(let Nt=0;Nt<Dt.length;Nt++)Q(Dt[Nt],ht);Dt.length===2?O(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),at(K,M,ht)};function at(K,it,wt){wt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Do*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let dt=null;function Bt(K,it){if(h=it.getViewerPose(c||a),_=it,h!==null){const wt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let ht=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Nt=0;Nt<wt.length;Nt++){const Vt=wt[Nt];let fe=null;if(m!==null)fe=m.getViewport(Vt);else{const xe=u.getViewSubImage(f,Vt);fe=xe.viewport,Nt===0&&(t.setRenderTargetTextures(y,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(y))}let $t=S[Nt];$t===void 0&&($t=new je,$t.layers.enable(Nt),$t.viewport=new se,S[Nt]=$t),$t.matrix.fromArray(Vt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Vt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),Nt===0&&(M.matrix.copy($t.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push($t)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Nt=u.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,s.renderState)}}for(let wt=0;wt<v.length;wt++){const ht=g[wt],Dt=v[wt];ht!==null&&Dt!==void 0&&Dt.update(ht,it,c||a)}dt&&dt(K,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),_=null}const Jt=new xh;Jt.setAnimationLoop(Bt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}}const xi=new yn,W0=new re;function X0(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,mh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,v,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,g)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,y,v):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===He&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===He&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const y=t.get(d),v=y.envMap,g=y.envMapRotation;v&&(p.envMap.value=v,xi.copy(g),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),p.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(xi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===He&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){const y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const g=v.program;n.uniformBlockBinding(y,g)}function c(y,v){let g=s[y.id];g===void 0&&(_(y),g=h(y),s[y.id]=g,y.addEventListener("dispose",p));const C=v.program;n.updateUBOMapping(y,C);const T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){const v=u();y.__bindingPointIndex=v;const g=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,g),g}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],g=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=g.length;T<E;T++){const R=Array.isArray(g[T])?g[T]:[g[T]];for(let S=0,M=R.length;S<M;S++){const D=R[S];if(m(D,T,S,C)===!0){const k=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let $=0;$<B.length;$++){const G=B[$],X=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+Y,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,Y),Y+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,v,g,C){const T=y.value,E=v+"_"+g;if(C[E]===void 0)return typeof T=="number"||typeof T=="boolean"?C[E]=T:C[E]=T.clone(),!0;{const R=C[E];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[E]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function _(y){const v=y.uniforms;let g=0;const C=16;for(let E=0,R=v.length;E<R;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,D=S.length;M<D;M++){const k=S[M],B=Array.isArray(k.value)?k.value:[k.value];for(let Y=0,$=B.length;Y<$;Y++){const G=B[Y],X=x(G),O=g%C,Q=O%X.boundary,at=O+Q;g+=Q,at!==0&&C-at<X.storage&&(g+=C-at),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=X.storage}}}const T=g%C;return T>0&&(g+=C-T),y.__size=g,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const g=a.indexOf(v.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Y0{constructor(t={}){const{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),x=new Int32Array(4);let p=null,d=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=Qn,this.toneMappingExposure=1;const g=this;let C=!1,T=0,E=0,R=null,S=-1,M=null;const D=new se,k=new se;let B=null;const Y=new At(0);let $=0,G=e.width,X=e.height,O=1,Q=null,at=null;const dt=new se(0,0,G,X),Bt=new se(0,0,G,X);let Jt=!1;const K=new Jo;let it=!1,wt=!1;const ht=new re,Dt=new re,Nt=new z,Vt=new se,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function xe(){return R===null?O:1}let F=n;function Ye(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){const U="webgl2";if(F=Ye(U,w),F===null)throw Ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,qt,Ct,le,Rt,A,b,H,j,tt,Z,Et,ut,_t,Kt,et,xt,Pt,Lt,vt,Yt,Ot,ae,L;function ct(){Xt=new Jp(F),Xt.init(),Ot=new F0(F,Xt),qt=new qp(F,Xt,t,Ot),Ct=new U0(F,Xt),qt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),le=new em(F),Rt=new v0,A=new z0(F,Xt,Ct,Rt,qt,Ot,le),b=new $p(g),H=new jp(g),j=new od(F),ae=new Wp(F,j),tt=new Qp(F,j,le,ae),Z=new im(F,tt,j,le),Lt=new nm(F,qt,A),et=new Yp(Rt),Et=new x0(g,b,H,Xt,qt,ae,et),ut=new X0(g,Rt),_t=new y0,Kt=new A0(Xt),Pt=new Vp(g,b,H,Ct,Z,m,l),xt=new L0(g,Z,qt),L=new q0(F,le,qt,Ct),vt=new Xp(F,Xt,le),Yt=new tm(F,Xt,le),le.programs=Et.programs,g.capabilities=qt,g.extensions=Xt,g.properties=Rt,g.renderLists=_t,g.shadowMap=xt,g.state=Ct,g.info=le}ct();const q=new V0(g,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(G,X,!1))},this.getSize=function(w){return w.set(G,X)},this.setSize=function(w,U,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,X=U,e.width=Math.floor(w*O),e.height=Math.floor(U*O),V===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(G*O,X*O).floor()},this.setDrawingBufferSize=function(w,U,V){G=w,X=U,O=V,e.width=Math.floor(w*V),e.height=Math.floor(U*V),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,U,V,W){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,U,V,W),Ct.viewport(D.copy(dt).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,U,V,W){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,U,V,W),Ct.scissor(k.copy(Bt).multiplyScalar(O).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){Ct.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(w=!0,U=!0,V=!0){let W=0;if(w){let N=!1;if(R!==null){const nt=R.texture.format;N=nt===jo||nt===Zo||nt===Ko}if(N){const nt=R.texture.type,pt=nt===Fn||nt===Ii||nt===Ks||nt===_s||nt===qo||nt===Yo,yt=Pt.getClearColor(),bt=Pt.getClearAlpha(),It=yt.r,Ft=yt.g,St=yt.b;pt?(_[0]=It,_[1]=Ft,_[2]=St,_[3]=bt,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=It,x[1]=Ft,x[2]=St,x[3]=bt,F.clearBufferiv(F.COLOR,0,x))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT),V&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),Kt.dispose(),Rt.dispose(),b.dispose(),H.dispose(),Z.dispose(),ae.dispose(),L.dispose(),Et.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ml),q.removeEventListener("sessionend",yl),di.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=le.autoReset,U=xt.enabled,V=xt.autoUpdate,W=xt.needsUpdate,N=xt.type;ct(),le.autoReset=w,xt.enabled=U,xt.autoUpdate=V,xt.needsUpdate=W,xt.type=N}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){const U=w.target;U.removeEventListener("dispose",zt),me(U)}function me(w){Re(w),Rt.remove(w)}function Re(w){const U=Rt.get(w).programs;U!==void 0&&(U.forEach(function(V){Et.releaseProgram(V)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,V,W,N,nt){U===null&&(U=fe);const pt=N.isMesh&&N.matrixWorld.determinant()<0,yt=Wh(w,U,V,W,N);Ct.setMaterial(W,pt);let bt=V.index,It=1;if(W.wireframe===!0){if(bt=tt.getWireframeAttribute(V),bt===void 0)return;It=2}const Ft=V.drawRange,St=V.attributes.position;let jt=Ft.start*It,oe=(Ft.start+Ft.count)*It;nt!==null&&(jt=Math.max(jt,nt.start*It),oe=Math.min(oe,(nt.start+nt.count)*It)),bt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,bt.count)):St!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,St.count));const ce=oe-jt;if(ce<0||ce===1/0)return;ae.setup(N,W,yt,V,bt);let Fe,Qt=vt;if(bt!==null&&(Fe=j.get(bt),Qt=Yt,Qt.setIndex(Fe)),N.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*xe()),Qt.setMode(F.LINES)):Qt.setMode(F.TRIANGLES);else if(N.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),Ct.setLineWidth(Tt*xe()),N.isLineSegments?Qt.setMode(F.LINES):N.isLineLoop?Qt.setMode(F.LINE_LOOP):Qt.setMode(F.LINE_STRIP)}else N.isPoints?Qt.setMode(F.POINTS):N.isSprite&&Qt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Tt=N._multiDrawStarts,wn=N._multiDrawCounts,te=N._multiDrawCount,en=bt?j.get(bt).bytesPerElement:1,Bi=Rt.get(W).currentProgram.getUniforms();for(let Ge=0;Ge<te;Ge++)Bi.setValue(F,"_gl_DrawID",Ge),Qt.render(Tt[Ge]/en,wn[Ge])}else if(N.isInstancedMesh)Qt.renderInstances(jt,ce,N.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wn=Math.min(V.instanceCount,Tt);Qt.renderInstances(jt,ce,wn)}else Qt.render(jt,ce)};function ee(w,U,V){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=He,w.needsUpdate=!0,sr(w,U,V),w.side=ri,w.needsUpdate=!0,sr(w,U,V),w.side=dn):sr(w,U,V)}this.compile=function(w,U,V=null){V===null&&(V=w),d=Kt.get(V),d.init(U),v.push(d),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),w!==V&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const W=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let pt=0;pt<nt.length;pt++){const yt=nt[pt];ee(yt,V,N),W.add(yt)}else ee(nt,V,N),W.add(nt)}),v.pop(),d=null,W},this.compileAsync=function(w,U,V=null){const W=this.compile(w,U,V);return new Promise(N=>{function nt(){if(W.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){N(w);return}setTimeout(nt,10)}Xt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let tn=null;function Sn(w){tn&&tn(w)}function Ml(){di.stop()}function yl(){di.start()}const di=new xh;di.setAnimationLoop(Sn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(w){tn=w,q.setAnimationLoop(w),w===null?di.stop():di.start()},q.addEventListener("sessionstart",Ml),q.addEventListener("sessionend",yl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,U,R),d=Kt.get(w,v.length),d.init(U),v.push(d),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,it=et.init(this.clippingPlanes,wt),p=_t.get(w,y.length),p.init(),y.push(p),q.enabled===!0&&q.isPresenting===!0){const nt=g.xr.getDepthSensingMesh();nt!==null&&ta(nt,U,-1/0,g.sortObjects)}ta(w,U,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(Q,at),$t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$t&&Pt.addToRenderList(p,w),this.info.render.frame++,it===!0&&et.beginShadows();const V=d.state.shadowsArray;xt.render(V,w,U),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,N=p.transmissive;if(d.setupLights(),U.isArrayCamera){const nt=U.cameras;if(N.length>0)for(let pt=0,yt=nt.length;pt<yt;pt++){const bt=nt[pt];Sl(W,N,w,bt)}$t&&Pt.render(w);for(let pt=0,yt=nt.length;pt<yt;pt++){const bt=nt[pt];bl(p,w,bt,bt.viewport)}}else N.length>0&&Sl(W,N,w,U),$t&&Pt.render(w),bl(p,w,U);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(g,w,U),ae.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(d=v[v.length-1],it===!0&&et.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ta(w,U,V,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){W&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const pt=Z.update(w),yt=w.material;yt.visible&&p.push(w,pt,yt,V,Vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const pt=Z.update(w),yt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Vt.copy(pt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(yt)){const bt=pt.groups;for(let It=0,Ft=bt.length;It<Ft;It++){const St=bt[It],jt=yt[St.materialIndex];jt&&jt.visible&&p.push(w,pt,jt,V,Vt.z,St)}}else yt.visible&&p.push(w,pt,yt,V,Vt.z,null)}}const nt=w.children;for(let pt=0,yt=nt.length;pt<yt;pt++)ta(nt[pt],U,V,W)}function bl(w,U,V,W){const N=w.opaque,nt=w.transmissive,pt=w.transparent;d.setupLightsView(V),it===!0&&et.setGlobalState(g.clippingPlanes,V),W&&Ct.viewport(D.copy(W)),N.length>0&&ir(N,U,V),nt.length>0&&ir(nt,U,V),pt.length>0&&ir(pt,U,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Sl(w,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Ui(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Js:Fn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const nt=d.state.transmissionRenderTarget[W.id],pt=W.viewport||D;nt.setSize(pt.z,pt.w);const yt=g.getRenderTarget();g.setRenderTarget(nt),g.getClearColor(Y),$=g.getClearAlpha(),$<1&&g.setClearColor(16777215,.5),g.clear(),$t&&Pt.render(V);const bt=g.toneMapping;g.toneMapping=Qn;const It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),it===!0&&et.setGlobalState(g.clippingPlanes,W),ir(w,V,W),A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let St=0,jt=U.length;St<jt;St++){const oe=U[St],ce=oe.object,Fe=oe.geometry,Qt=oe.material,Tt=oe.group;if(Qt.side===dn&&ce.layers.test(W.layers)){const wn=Qt.side;Qt.side=He,Qt.needsUpdate=!0,wl(ce,V,W,Fe,Qt,Tt),Qt.side=wn,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(A.updateMultisampleRenderTarget(nt),A.updateRenderTargetMipmap(nt))}g.setRenderTarget(yt),g.setClearColor(Y,$),It!==void 0&&(W.viewport=It),g.toneMapping=bt}function ir(w,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=w.length;N<nt;N++){const pt=w[N],yt=pt.object,bt=pt.geometry,It=W===null?pt.material:W,Ft=pt.group;yt.layers.test(V.layers)&&wl(yt,U,V,bt,It,Ft)}}function wl(w,U,V,W,N,nt){w.onBeforeRender(g,U,V,W,N,nt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(g,U,V,W,w,nt),N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=He,N.needsUpdate=!0,g.renderBufferDirect(V,U,W,N,w,nt),N.side=ri,N.needsUpdate=!0,g.renderBufferDirect(V,U,W,N,w,nt),N.side=dn):g.renderBufferDirect(V,U,W,N,w,nt),w.onAfterRender(g,U,V,W,N,nt)}function sr(w,U,V){U.isScene!==!0&&(U=fe);const W=Rt.get(w),N=d.state.lights,nt=d.state.shadowsArray,pt=N.state.version,yt=Et.getParameters(w,N.state,nt,U,V),bt=Et.getProgramCacheKey(yt);let It=W.programs;W.environment=w.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(w.isMeshStandardMaterial?H:b).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",zt),It=new Map,W.programs=It);let Ft=It.get(bt);if(Ft!==void 0){if(W.currentProgram===Ft&&W.lightsStateVersion===pt)return Tl(w,yt),Ft}else yt.uniforms=Et.getUniforms(w),w.onBeforeCompile(yt,g),Ft=Et.acquireProgram(yt,bt),It.set(bt,Ft),W.uniforms=yt.uniforms;const St=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=et.uniform),Tl(w,yt),W.needsLights=qh(w),W.lightsStateVersion=pt,W.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Ft,W.uniformsList=null,Ft}function El(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Tl(w,U){const V=Rt.get(w);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Wh(w,U,V,W,N){U.isScene!==!0&&(U=fe),A.resetTextureUnits();const nt=U.fog,pt=W.isMeshStandardMaterial?U.environment:null,yt=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ms,bt=(W.isMeshStandardMaterial?H:b).get(W.envMap||pt),It=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,oe=!!V.morphAttributes.color;let ce=Qn;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ce=g.toneMapping);const Fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qt=Fe!==void 0?Fe.length:0,Tt=Rt.get(W),wn=d.state.lights;if(it===!0&&(wt===!0||w!==M)){const $e=w===M&&W.id===S;et.setState(W,w,$e)}let te=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==wn.state.version||Tt.outputColorSpace!==yt||N.isBatchedMesh&&Tt.batching===!1||!N.isBatchedMesh&&Tt.batching===!0||N.isBatchedMesh&&Tt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Tt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Tt.instancing===!1||!N.isInstancedMesh&&Tt.instancing===!0||N.isSkinnedMesh&&Tt.skinning===!1||!N.isSkinnedMesh&&Tt.skinning===!0||N.isInstancedMesh&&Tt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Tt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Tt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Tt.instancingMorph===!1&&N.morphTexture!==null||Tt.envMap!==bt||W.fog===!0&&Tt.fog!==nt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==It||Tt.vertexTangents!==Ft||Tt.morphTargets!==St||Tt.morphNormals!==jt||Tt.morphColors!==oe||Tt.toneMapping!==ce||Tt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Tt.__version=W.version);let en=Tt.currentProgram;te===!0&&(en=sr(W,U,N));let Bi=!1,Ge=!1,As=!1;const he=en.getUniforms(),cn=Tt.uniforms;if(Ct.useProgram(en.program)&&(Bi=!0,Ge=!0,As=!0),W.id!==S&&(S=W.id,Ge=!0),Bi||M!==w){Ct.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),Nu(ht),zu(ht),he.setValue(F,"projectionMatrix",ht)):he.setValue(F,"projectionMatrix",w.projectionMatrix),he.setValue(F,"viewMatrix",w.matrixWorldInverse);const Bn=he.map.cameraPosition;Bn!==void 0&&Bn.setValue(F,Nt.setFromMatrixPosition(w.matrixWorld)),qt.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ge=!0,As=!0)}if(N.isSkinnedMesh){he.setOptional(F,N,"bindMatrix"),he.setOptional(F,N,"bindMatrixInverse");const $e=N.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),he.setValue(F,"boneTexture",$e.boneTexture,A))}N.isBatchedMesh&&(he.setOptional(F,N,"batchingTexture"),he.setValue(F,"batchingTexture",N._matricesTexture,A),he.setOptional(F,N,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",N._indirectTexture,A),he.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",N._colorsTexture,A));const Rs=V.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Lt.update(N,V,en),(Ge||Tt.receiveShadow!==N.receiveShadow)&&(Tt.receiveShadow=N.receiveShadow,he.setValue(F,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(cn.envMap.value=bt,cn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),Ge&&(he.setValue(F,"toneMappingExposure",g.toneMappingExposure),Tt.needsLights&&Xh(cn,As),nt&&W.fog===!0&&ut.refreshFogUniforms(cn,nt),ut.refreshMaterialUniforms(cn,W,O,X,d.state.transmissionRenderTarget[w.id]),zr.upload(F,El(Tt),cn,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zr.upload(F,El(Tt),cn,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(F,"center",N.center),he.setValue(F,"modelViewMatrix",N.modelViewMatrix),he.setValue(F,"normalMatrix",N.normalMatrix),he.setValue(F,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const $e=W.uniformsGroups;for(let Bn=0,On=$e.length;Bn<On;Bn++){const Al=$e[Bn];L.update(Al,en),L.bind(Al,en)}}return en}function Xh(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function qh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,V){Rt.get(w.texture).__webglTexture=U,Rt.get(w.depthTexture).__webglTexture=V;const W=Rt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const V=Rt.get(w);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,V=0){R=w,T=U,E=V;let W=!0,N=null,nt=!1,pt=!1;if(w){const bt=Rt.get(w);if(bt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(bt.__hasExternalTextures)A.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const St=w.depthTexture;if(bt.__boundDepthTexture!==St){if(St!==null&&Rt.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(pt=!0);const Ft=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][V]:N=Ft[U],nt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?N=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[V]:N=Ft,D.copy(w.viewport),k.copy(w.scissor),B=w.scissorTest}else D.copy(dt).multiplyScalar(O).floor(),k.copy(Bt).multiplyScalar(O).floor(),B=Jt;if(Ct.bindFramebuffer(F.FRAMEBUFFER,N)&&W&&Ct.drawBuffers(w,N),Ct.viewport(D),Ct.scissor(k),Ct.setScissorTest(B),nt){const bt=Rt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,V)}else if(pt){const bt=Rt.get(w.texture),It=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,V||0,It)}S=-1},this.readRenderTargetPixels=function(w,U,V,W,N,nt,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);try{const bt=w.texture,It=bt.format,Ft=bt.type;if(!qt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&V>=0&&V<=w.height-N&&F.readPixels(U,V,W,N,Ot.convert(It),Ot.convert(Ft),nt)}finally{const bt=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,U,V,W,N,nt,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){const bt=w.texture,It=bt.format,Ft=bt.type;if(!qt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-W&&V>=0&&V<=w.height-N){Ct.bindFramebuffer(F.FRAMEBUFFER,yt);const St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),F.readPixels(U,V,W,N,Ot.convert(It),Ot.convert(Ft),0);const jt=R!==null?Rt.get(R).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,jt);const oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Uu(F,oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(St),F.deleteSync(oe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,V=0){w.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(w.image.width*W),nt=Math.floor(w.image.height*W),pt=U!==null?U.x:0,yt=U!==null?U.y:0;A.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,pt,yt,N,nt),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,V=null,W=null,N=0){w.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let nt,pt,yt,bt,It,Ft,St,jt,oe;const ce=w.isCompressedTexture?w.mipmaps[N]:w.image;V!==null?(nt=V.max.x-V.min.x,pt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,bt=V.min.x,It=V.min.y,Ft=V.isBox3?V.min.z:0):(nt=ce.width,pt=ce.height,yt=ce.depth||1,bt=0,It=0,Ft=0),W!==null?(St=W.x,jt=W.y,oe=W.z):(St=0,jt=0,oe=0);const Fe=Ot.convert(U.format),Qt=Ot.convert(U.type);let Tt;U.isData3DTexture?(A.setTexture3D(U,0),Tt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Tt=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Tt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const wn=F.getParameter(F.UNPACK_ROW_LENGTH),te=F.getParameter(F.UNPACK_IMAGE_HEIGHT),en=F.getParameter(F.UNPACK_SKIP_PIXELS),Bi=F.getParameter(F.UNPACK_SKIP_ROWS),Ge=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,bt),F.pixelStorei(F.UNPACK_SKIP_ROWS,It),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const As=w.isDataArrayTexture||w.isData3DTexture,he=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const cn=Rt.get(w),Rs=Rt.get(U),$e=Rt.get(cn.__renderTarget),Bn=Rt.get(Rs.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,$e.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let On=0;On<yt;On++)As&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,N,Ft+On),w.isDepthTexture?(he&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,N,oe+On),F.blitFramebuffer(bt,It,nt,pt,St,jt,nt,pt,F.DEPTH_BUFFER_BIT,F.NEAREST)):he?F.copyTexSubImage3D(Tt,N,St,jt,oe+On,bt,It,nt,pt):F.copyTexSubImage2D(Tt,N,St,jt,oe+On,bt,It,nt,pt);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else he?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Tt,N,St,jt,oe,nt,pt,yt,Fe,Qt,ce.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,N,St,jt,oe,nt,pt,yt,Fe,ce.data):F.texSubImage3D(Tt,N,St,jt,oe,nt,pt,yt,Fe,Qt,ce):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,St,jt,nt,pt,Fe,Qt,ce.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,St,jt,ce.width,ce.height,Fe,ce.data):F.texSubImage2D(F.TEXTURE_2D,N,St,jt,nt,pt,Fe,Qt,ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,wn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,te),F.pixelStorei(F.UNPACK_SKIP_PIXELS,en),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ge),N===0&&U.generateMipmaps&&F.generateMipmap(Tt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,V=null,W=null,N=0){return w.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,V,W,N)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Ct.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class el{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new el(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $0 extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class K0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Po,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new z;class Hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zr extends bs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Is=new z,es=new z,ns=new z,is=new Ut,Us=new Ut,wh=new re,Tr=new z,Ns=new z,Ar=new z,Ec=new Ut,Da=new Ut,Tc=new Ut;class nl extends Me{constructor(t=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new K0(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new Hr(n,3,0,!1)),ts.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new Ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),wh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Rr(Tr.set(-.5,-.5,0),ns,a,es,s,r),Rr(Ns.set(.5,-.5,0),ns,a,es,s,r),Rr(Ar.set(.5,.5,0),ns,a,es,s,r),Ec.set(0,0),Da.set(1,0),Tc.set(1,1);let o=t.ray.intersectTriangle(Tr,Ns,Ar,!1,Is);if(o===null&&(Rr(Ns.set(-.5,.5,0),ns,a,es,s,r),Da.set(0,1),o=t.ray.intersectTriangle(Tr,Ar,Ns,!1,Is),o===null))return;const l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:Je.getInterpolation(Is,Tr,Ns,Ar,Ec,Da,Tc,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Us.x=r*is.x-s*is.y,Us.y=s*is.x+r*is.y):Us.copy(is),i.copy(t),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(wh)}class Z0 extends Le{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,h=qe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ac extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new re,Rc=new re,Cr=[],Cc=new Fi,j0=new re,zs=new Gt,Fs=new tr;class yi extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Cc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Fs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Rc.multiplyMatrices(n,ss),zs.matrixWorld=Rc,zs.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){const l=Cr[a];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Z0(new Float32Array(s*this.count),s,this.count,$o,gn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class il extends Le{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sl extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new z,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ki extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],m=[];let _=0;const x=[],p=n/2;let d=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(m,2));function y(){const g=new z,C=new z;let T=0;const E=(e-t)/n;for(let R=0;R<=r;R++){const S=[],M=R/r,D=M*(e-t)+t;for(let k=0;k<=s;k++){const B=k/s,Y=B*l+o,$=Math.sin(Y),G=Math.cos(Y);C.x=D*$,C.y=-M*n+p,C.z=D*G,u.push(C.x,C.y,C.z),g.set($,E,G).normalize(),f.push(g.x,g.y,g.z),m.push(B,1-M),S.push(_++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const M=x[S][R],D=x[S+1][R],k=x[S+1][R+1],B=x[S][R+1];(t>0||S!==0)&&(h.push(M,D,B),T+=3),(e>0||S!==r-1)&&(h.push(D,k,B),T+=3)}c.addGroup(d,T,0),d+=T}function v(g){const C=_,T=new Ut,E=new z;let R=0;const S=g===!0?t:e,M=g===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),_++;const D=_;for(let k=0;k<=s;k++){const Y=k/s*l+o,$=Math.cos(Y),G=Math.sin(Y);E.x=S*G,E.y=p*M,E.z=S*$,u.push(E.x,E.y,E.z),f.push(0,M,0),T.x=$*.5+.5,T.y=G*.5*M+.5,m.push(T.x,T.y),_++}for(let k=0;k<s;k++){const B=C+k,Y=D+k;g===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),R+=3}c.addGroup(d,R,g===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ci extends ki{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ci(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class er extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const v=new z,g=new z,C=new z;for(let T=0;T<e.length;T+=3)m(e[T+0],v),m(e[T+1],g),m(e[T+2],C),l(v,g,C,y)}function l(y,v,g,C){const T=C+1,E=[];for(let R=0;R<=T;R++){E[R]=[];const S=y.clone().lerp(g,R/T),M=v.clone().lerp(g,R/T),D=T-R;for(let k=0;k<=D;k++)k===0&&R===T?E[R][k]=S:E[R][k]=S.clone().lerp(M,k/D)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const M=Math.floor(S/2);S%2===0?(f(E[R][M+1]),f(E[R+1][M]),f(E[R][M])):(f(E[R][M+1]),f(E[R+1][M+1]),f(E[R+1][M]))}}function c(y){const v=new z;for(let g=0;g<r.length;g+=3)v.x=r[g+0],v.y=r[g+1],v.z=r[g+2],v.normalize().multiplyScalar(y),r[g+0]=v.x,r[g+1]=v.y,r[g+2]=v.z}function h(){const y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const g=p(y)/2/Math.PI+.5,C=d(y)/Math.PI+.5;a.push(g,1-C)}_(),u()}function u(){for(let y=0;y<a.length;y+=6){const v=a[y+0],g=a[y+2],C=a[y+4],T=Math.max(v,g,C),E=Math.min(v,g,C);T>.9&&E<.1&&(v<.2&&(a[y+0]+=1),g<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,v){const g=y*3;v.x=t[g+0],v.y=t[g+1],v.z=t[g+2]}function _(){const y=new z,v=new z,g=new z,C=new z,T=new Ut,E=new Ut,R=new Ut;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),T.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),C.copy(y).add(v).add(g).divideScalar(3);const D=p(C);x(T,M+0,y,D),x(E,M+2,v,D),x(R,M+4,g,D)}}function x(y,v,g,C){C<0&&y.x===1&&(a[v]=y.x-1),g.x===0&&g.z===0&&(a[v]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.vertices,t.indices,t.radius,t.details)}}class rl extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rl(t.radius,t.detail)}}class al extends er{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new al(t.radius,t.detail)}}class ol extends er{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class ll extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,m=new z,_=new Ut;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const d=r+p/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}u+=f}for(let x=0;x<s;x++){const p=x*(n+1);for(let d=0;d<n;d++){const y=d+p,v=y,g=y+n+1,C=y+n+2,T=y+1;o.push(v,g,T),o.push(g,C,T)}}this.setIndex(o),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bn extends bs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cl extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class J0 extends cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const La=new re,Pc=new z,Dc=new z;class Eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dc),e.updateMatrixWorld(),La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lc=new re,ks=new z,Ia=new z;class Q0 extends Eh{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),Ia.copy(n.position),Ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ia),n.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),Lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc)}}class tg extends cl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Q0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class eg extends Eh{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ng extends cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new eg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);class ig{ctx=null;master=null;music=null;wanted=!1;started=!1;timer=0;night=!1;step=0;last=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.8,this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=0,this.music.connect(this.master)}this.ctx.state==="suspended"&&this.ctx.resume(),this.wanted=!0,this.music&&(this.music.gain.value=.22),this.started=!0}setNight(t){this.night=t}suspendIfHidden(){this.ctx&&(document.hidden?this.ctx.suspend():this.wanted&&this.ctx.resume())}update(t){if(!this.started||!this.ctx||!this.music||(this.timer-=t,this.timer>0))return;this.timer=this.night?.55:.72;const e=this.night?[98,116,130,146,174]:[262,294,330,392,440],n=e[this.step%e.length];this.step++,this.tone(n,this.night?.5:.42,this.night?"sine":"triangle",this.night?.03:.018,this.music)}play(t){if(!this.ctx||!this.master||!this.wanted)return;const e=this.ctx.currentTime;e-this.last<.03&&(t==="shoot"||t==="hit")||(this.last=e,t==="shoot"?this.blip(520,180,.06,"triangle",.05):t==="hit"?this.noise(.05,.04,900):t==="coin"?(this.tone(880,.07,"sine",.05,this.master),this.tone(1320,.09,"sine",.04,this.master,.05)):t==="build"?this.sweep(180,640,.22,.07):t==="night"?this.sweep(220,90,.45,.08,"sawtooth"):t==="dawn"?(this.tone(523,.12,"triangle",.05,this.master),this.tone(659,.14,"triangle",.045,this.master,.08),this.tone(784,.2,"triangle",.04,this.master,.16)):t==="skill"?this.sweep(300,900,.18,.06):t==="slam"?(this.tone(70,.22,"sine",.09,this.master),this.noise(.18,.06,120)):t==="boom"?this.noise(.12,.07,400):t==="win"?[523,659,784,1046].forEach((n,s)=>this.tone(n,.18,"triangle",.05,this.master,s*.1)):t==="lose"?this.sweep(300,80,.5,.07,"sawtooth"):t==="ui"&&this.tone(640,.04,"square",.03,this.master))}blip(t,e,n,s,r){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=s,a.frequency.setValueAtTime(t,this.ctx.currentTime),a.frequency.exponentialRampToValueAtTime(Math.max(40,e),this.ctx.currentTime+n),o.gain.setValueAtTime(r,this.ctx.currentTime),o.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+n),a.connect(o),o.connect(this.master),a.start(),a.stop(this.ctx.currentTime+n+.02)}tone(t,e,n,s,r,a=0){if(!this.ctx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.value=t,c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c),c.connect(r),l.start(o),l.stop(o+e+.02)}sweep(t,e,n,s,r="triangle"){this.blip(t,e,n,r,s)}noise(t,e,n){if(!this.ctx||!this.master)return;const s=Math.floor(this.ctx.sampleRate*t),r=this.ctx.createBuffer(1,s,this.ctx.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=Math.random()*2-1;const o=this.ctx.createBufferSource();o.buffer=r;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=n,l.Q.value=.7;const c=this.ctx.createGain();c.gain.setValueAtTime(e,this.ctx.currentTime),c.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+t),o.connect(l),l.connect(c),c.connect(this.master),o.start()}}function sg(i){return{x:Math.cos(i),z:-Math.sin(i)}}function Ua(i,t,e,n){const s=sg(e),r=s.x*n*.5,a=s.z*n*.5;return[{x:i-r,z:t-a},{x:i+r,z:t+a}]}function bi(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1e-6;let c=((i-e)*a+(t-n)*o)/l;c=Math.max(0,Math.min(1,c));const h=e+a*c,u=n+o*c;return{d:Math.hypot(i-h,t-u),cx:h,cz:u,t:c}}function Th(i,t,e){let n=1e9;for(let s=0;s<e.length-1;s++){const r=e[s],a=e[s+1];n=Math.min(n,bi(i,t,r.x,r.z,a.x,a.z).d)}return e.length===1&&(n=Math.hypot(i-e[0].x,t-e[0].z)),n}function jr(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Na(i,t,e){return Math.max(t,Math.min(e,i))}function rg(i,t){const e=Math.hypot(i,t)||1,n=-t/e,s=i/e;return Math.atan2(-s,n)}const hn={spanX:40,spanZ:30};function ge(i,t,e,n,s,r,a,o=!0){return{id:i,kind:"wall",x:t,z:e,rot:rg(n,s),len:r,cost:a,gate:o}}function st(i,t,e,n,s={}){return{id:i,kind:t,x:e,z:n,rot:s.rot??0,len:s.len??1.6,cost:s.cost??0,hero:s.hero,gate:s.gate}}function P(i,t,e,n=0,s=.78){return{path:i,type:t,count:e,delay:n,gap:s}}const ei=[{id:1,name:"溪谷新村",blurb:"东边一条土路。先把墙和塔立上，再自己射。",biome:"valley",nights:6,startGold:8,seed:11,...hn,castle:{x:-5,z:0},hills:[{x:-14,z:-7,r:7.2,h:2.5},{x:-13,z:7.5,r:5.2,h:1.7},{x:15.5,z:-8,r:4.2,h:1.5}],rivers:[{points:[{x:7,z:-16},{x:10,z:-4},{x:14,z:5},{x:11,z:16}],width:2.05}],pads:[st("c","castle",-5,0,{len:2.4}),st("h1","house",-8.3,-3.3),st("h2","house",-8.2,3.5),ge("w1",2.5,.35,-5,-.4,7.2,4),st("t1","tower",-.3,-3.7),st("b1","barracks",-2.4,4.5)],paths:[{id:"e",points:[{x:15.2,z:.7},{x:8,z:.85},{x:2.5,z:.35},{x:-1,z:0},{x:-5,z:0}]}],waves:[[P("e","barrel",6,0,.9)],[P("e","barrel",8,0,.8)],[P("e","barrel",11,0,.7)],[P("e","barrel",8,0,.72),P("e","barrel",8,6,.7)],[P("e","barrel",14,0,.62)],[P("e","barrel",10,0,.6),P("e","barrel",10,5,.58)]]},{id:2,name:"双河草甸",blurb:"南北两道渡口。投矛手会站在河对岸丢枪。",biome:"meadow",nights:7,startGold:8,seed:22,...hn,castle:{x:-5,z:0},hills:[{x:-15,z:-8,r:5,h:1.6},{x:-14,z:9,r:4.5,h:1.4},{x:15,z:11,r:4,h:1.3}],rivers:[{points:[{x:-18,z:-6.6},{x:0,z:-7.3},{x:18,z:-6.2}],width:1.65},{points:[{x:-18,z:6.6},{x:0,z:7.3},{x:18,z:6.2}],width:1.65}],bridges:[{x1:3,z1:-9.2,x2:3,z2:-4.2,w:1.35},{x1:3,z1:4.2,x2:3,z2:9.2,w:1.35}],pads:[st("c","castle",-5,0,{len:2.4}),st("h1","house",-8.4,-2.6),st("h2","house",-8.3,2.8),st("h3","house",-2.6,-4.4),ge("wn",3,-6.6,0,6,5.4,3),ge("ws",3,6.6,0,-6,5.4,3),st("t1","tower",-.2,-3.3),st("t2","tower",-.2,3.5),st("b1","barracks",-6.4,5)],paths:[{id:"n",points:[{x:3,z:-14},{x:3,z:-6.6},{x:.2,z:-2.2},{x:-5,z:0}]},{id:"s",points:[{x:3,z:14},{x:3,z:6.6},{x:.2,z:2.2},{x:-5,z:0}]}],waves:[[P("n","barrel",5),P("s","barrel",4,2)],[P("n","barrel",7),P("s","barrel",6,2)],[P("n","barrel",6),P("s","thrower",4,1.5),P("n","thrower",3,4)],[P("n","barrel",8),P("s","barrel",8,2)],[P("n","thrower",6),P("s","barrel",8,1),P("s","thrower",4,4)],[P("n","barrel",10),P("s","barrel",8,2),P("n","thrower",4,3)],[P("n","barrel",10),P("s","barrel",10,1.5),P("n","thrower",5,3),P("s","thrower",5,4)]]},{id:3,name:"风车丘陵",blurb:"主城在坡上。第三夜起，蝙蝠会飞过城墙。",biome:"hills",nights:7,startGold:9,seed:33,...hn,castle:{x:-1.2,z:.2},hills:[{x:-1,z:0,r:7.4,h:1.85},{x:-14,z:-8,r:5,h:1.8},{x:14,z:10,r:4.5,h:1.4}],rivers:[{points:[{x:-18,z:11},{x:-6,z:12},{x:8,z:13}],width:1.4}],pads:[st("c","castle",-1.2,.2,{len:2.4}),st("h1","house",-7.2,1.2),st("h2","house",-6.6,-3.6),st("m1","mill",-8.6,-1.2),st("f1","field",-10.4,1.6),st("f2","field",-10.2,-3.4),ge("w1",4.2,.5,-5,-.2,6.4,4),st("t1","tower",1.6,-2.6),st("t2","tower",1.4,3),st("b1","barracks",-4.6,3.6)],paths:[{id:"e",points:[{x:16,z:.8},{x:8,z:.7},{x:4.2,z:.5},{x:-1.2,z:.2}]},{id:"ne",points:[{x:12,z:-12},{x:6,z:-6},{x:2,z:-2.2},{x:-1.2,z:.2}]},{id:"se",points:[{x:12,z:12},{x:6,z:6.5},{x:2,z:2.4},{x:-1.2,z:.2}]}],waves:[[P("e","barrel",7)],[P("e","barrel",6),P("ne","barrel",5,2)],[P("e","barrel",6),P("ne","bat",4,1.2,.9),P("se","thrower",3,3)],[P("e","barrel",8),P("se","bat",5,2),P("ne","barrel",5,3)],[P("ne","bat",6),P("se","bat",5,1.5),P("e","barrel",8,2)],[P("e","thrower",6),P("ne","bat",6,1),P("se","barrel",8,2)],[P("e","barrel",10),P("ne","bat",7,1),P("se","bat",6,2),P("e","thrower",4,4)]]},{id:4,name:"赤砂隘口",blurb:"两处窄口。攻城车专门砸墙，骑士能冲上去。",biome:"desert",nights:8,startGold:10,seed:44,...hn,castle:{x:-5.2,z:0},hills:[{x:2,z:-8.5,r:4.2,h:2.3},{x:9,z:-9,r:3.4,h:2},{x:8,z:8.6,r:4.2,h:2.4},{x:1,z:9,r:3.2,h:1.8},{x:-14,z:-6,r:4,h:1.6}],rivers:[],pads:[st("c","castle",-5.2,0,{len:2.4}),st("h1","house",-8.6,-2.8),st("h2","house",-8.5,3),st("m1","mill",-11,.2),st("f1","field",-11.2,3.2),ge("wn",6.5,-3.3,-6,.2,5.6,4),ge("ws",6.5,4.5,-6,-.2,5.6,4),st("t1","tower",2.2,-2.2),st("t2","tower",2.2,3.2),st("b1","barracks",-2.4,4.6)],paths:[{id:"n",points:[{x:16,z:-3.2},{x:6.5,z:-3.3},{x:1,z:-1.4},{x:-5.2,z:0}]},{id:"s",points:[{x:16,z:4.6},{x:6.5,z:4.5},{x:1,z:1.6},{x:-5.2,z:0}]}],waves:[[P("n","barrel",6),P("s","barrel",5,2)],[P("n","barrel",7),P("s","thrower",4,1.5)],[P("n","barrel",6),P("s","siege",1,2,1),P("n","thrower",4,3)],[P("n","siege",1,0,1),P("s","barrel",8,1),P("n","barrel",6,2)],[P("s","siege",1),P("n","siege",1,3,1),P("n","thrower",5,1),P("s","thrower",4,2)],[P("n","barrel",10),P("s","barrel",8,2),P("n","siege",1,4,1)],[P("n","siege",2,0,2.2),P("s","siege",1,2,1),P("n","thrower",6,1),P("s","barrel",8,3)],[P("n","barrel",10),P("s","barrel",10,1),P("n","siege",2,3,2),P("s","thrower",6,2)]]},{id:5,name:"雪湖冻原",blurb:"湖面结着冰。只堵岸边的话，会有人从冰上绕到后面。",biome:"snow",nights:8,startGold:10,seed:55,...hn,castle:{x:-6,z:0},hills:[{x:-14,z:-8,r:5.5,h:1.8},{x:-13,z:9,r:4.5,h:1.5},{x:15,z:-10,r:4,h:1.4}],rivers:[],ice:[{x:4.5,z:.4,rx:7.2,rz:5.2}],pads:[st("c","castle",-6,0,{len:2.4}),st("h1","house",-9.2,-3),st("h2","house",-9.2,3.2),st("m1","mill",-12,.2),st("f1","field",-9.4,-5.4),st("f2","field",-9.6,5.6),ge("wn",2,-7.2,-4,2,5.5,4),ge("ws",2.2,7.4,-4,-2,5.5,4),st("t1","tower",-2.2,-3.6),st("t2","tower",-2.2,3.8),st("b1","barracks",-3.4,.2)],paths:[{id:"ice",points:[{x:15,z:.4},{x:4.5,z:.4},{x:-2,z:.2},{x:-6,z:0}]},{id:"n",points:[{x:14,z:-11},{x:6,z:-8.2},{x:2,z:-7.2},{x:-3,z:-3},{x:-6,z:0}]},{id:"s",points:[{x:13,z:11},{x:5,z:8.4},{x:2.2,z:7.4},{x:-3,z:3.2},{x:-6,z:0}]}],waves:[[P("n","barrel",6),P("s","barrel",5,2)],[P("ice","barrel",7),P("n","thrower",3,2)],[P("n","barrel",6),P("s","barrel",6,1.5),P("ice","thrower",4,3)],[P("ice","barrel",8),P("n","troll",1,2,1),P("s","thrower",4,3)],[P("n","barrel",8),P("s","troll",1,2,1),P("ice","barrel",6,3)],[P("ice","troll",2,0,2),P("n","thrower",5,1),P("s","barrel",6,2)],[P("n","troll",1),P("s","troll",1,2,1),P("ice","barrel",10,1),P("n","thrower",4,3)],[P("ice","boss",1,1.2,1),P("n","barrel",8,0),P("s","barrel",8,1.5),P("ice","thrower",4,4)]]},{id:6,name:"断桥峡",blurb:"地面敌人只能过四座桥。火矢手能一次烧一队。",biome:"canyon",nights:8,startGold:11,seed:66,...hn,castle:{x:-6,z:0},hills:[{x:-15,z:-7,r:5,h:2.4},{x:-14,z:8,r:4.5,h:2.2},{x:15,z:-9,r:4,h:2.6},{x:14,z:9,r:4,h:2.5}],rivers:[{points:[{x:3.2,z:-16},{x:4,z:0},{x:3.2,z:16}],width:1.7}],bridges:[{x1:.6,z1:-7.2,x2:7.2,z2:-7.2,w:1.15},{x1:.6,z1:-2.4,x2:7.2,z2:-2.4,w:1.15},{x1:.6,z1:2.4,x2:7.2,z2:2.4,w:1.15},{x1:.6,z1:7.2,x2:7.2,z2:7.2,w:1.15}],pads:[st("c","castle",-6,0,{len:2.4}),st("h1","house",-9.2,-2.8),st("h2","house",-9.2,3),st("m1","mill",-12,.1),ge("wa",3.6,-7.2,-4,0,4.2,3),ge("wb",3.6,-2.4,-4,0,4.2,3),ge("wc",3.6,2.4,-4,0,4.2,3),ge("wd",3.6,7.2,-4,0,4.2,3),st("t1","tower",-1.2,-4.6),st("t2","tower",-1.2,4.8),st("b1","barracks",-3.4,-3.6),st("b2","barracks",-3.2,4.2)],paths:[{id:"a",points:[{x:15,z:-7.2},{x:3.6,z:-7.2},{x:-1,z:-3},{x:-6,z:0}]},{id:"b",points:[{x:15,z:-2.4},{x:3.6,z:-2.4},{x:-1.5,z:-1},{x:-6,z:0}]},{id:"c",points:[{x:15,z:2.4},{x:3.6,z:2.4},{x:-1.5,z:1},{x:-6,z:0}]},{id:"d",points:[{x:15,z:7.2},{x:3.6,z:7.2},{x:-1,z:3},{x:-6,z:0}]}],waves:[[P("b","barrel",6),P("c","barrel",5,2)],[P("a","barrel",5),P("d","barrel",5,1.5),P("b","thrower",3,3)],[P("b","bat",4),P("c","barrel",6,1),P("a","thrower",3,2)],[P("a","siege",1),P("d","siege",1,2,1),P("b","barrel",6,1),P("c","bat",4,2)],[P("a","barrel",6),P("b","bat",5,1),P("c","bat",5,1.4),P("d","thrower",4,2)],[P("b","siege",1),P("c","siege",1,2,1),P("a","bat",5,.5),P("d","barrel",7,2)],[P("a","barrel",7),P("b","barrel",6,1),P("c","bat",6,.6),P("d","siege",1,3,1)],[P("a","siege",1),P("b","bat",6,.4),P("c","bat",6,.8),P("d","siege",1,2,1),P("b","barrel",6,3)]]},{id:7,name:"雨夜沼泽",blurb:"泥地拖慢所有人的脚。软泥死了会裂成两团。",biome:"swamp",nights:9,startGold:12,mud:!0,seed:77,...hn,castle:{x:-1.5,z:0},hills:[{x:-14,z:-9,r:4,h:1.1},{x:14,z:10,r:4,h:1.1}],rivers:[{points:[{x:-16,z:-12},{x:-8,z:-10},{x:2,z:-12}],width:1.3},{points:[{x:6,z:12},{x:12,z:8},{x:16,z:2}],width:1.2}],pads:[st("c","castle",-1.5,0,{len:2.4}),st("h1","house",-5.2,-2.6),st("h2","house",-5.2,2.8),st("m1","mill",-7.6,.1),st("f1","field",-7.8,3.2),ge("wn",-1.2,-5.2,0,5,5.2,4),ge("we",4.6,.2,-5,0,5.4,4),ge("ws",-1.4,5.4,0,-5,5.2,4),st("t1","tower",1.6,-3.2),st("t2","tower",1.6,3.4),st("b1","barracks",-4.2,-5),st("b2","barracks",-4.2,5.2)],paths:[{id:"n",points:[{x:-1,z:-14},{x:-1.2,z:-5.2},{x:-1.5,z:0}]},{id:"e",points:[{x:16,z:.4},{x:4.6,z:.2},{x:-1.5,z:0}]},{id:"s",points:[{x:-1,z:14},{x:-1.4,z:5.4},{x:-1.5,z:0}]},{id:"w",points:[{x:-16,z:-.4},{x:-8,z:-.2},{x:-1.5,z:0}]}],waves:[[P("e","barrel",7),P("n","barrel",4,2)],[P("e","slime",3,0,1.1),P("s","barrel",6,2)],[P("n","slime",3),P("s","slime",3,1.6),P("e","thrower",4,2)],[P("w","barrel",6),P("e","slime",4,1),P("n","bat",4,2)],[P("e","slime",4),P("w","slime",3,1.4),P("s","thrower",4,2),P("n","barrel",6,3)],[P("n","bat",5),P("s","bat",5,1),P("e","slime",4,2),P("w","barrel",6,2)],[P("e","slime",5),P("w","slime",4,1),P("n","thrower",5,2),P("s","barrel",7,2)],[P("n","slime",4),P("s","slime",4,1),P("e","bat",6,.5),P("w","bat",5,1.2)],[P("e","slime",5),P("w","slime",4,1),P("n","bat",6,.4),P("s","bat",6,.8),P("e","thrower",5,3)]]},{id:8,name:"群岛栈桥",blurb:"岛和岛之间只有栈桥。石魔像适合堵在桥头。",biome:"isles",nights:9,startGold:12,seed:88,...hn,castle:{x:-3,z:0},hills:[{x:-3,z:0,r:4.6,h:.45}],rivers:[],islands:[{x:-3,z:0,r:5.4},{x:1.2,z:-8.2,r:3.5},{x:8.4,z:1.2,r:3.7},{x:.6,z:8.2,r:3.3}],bridges:[{x1:-1.2,z1:-3.6,x2:.6,z2:-6.2,w:1.15},{x1:1.2,z1:.4,x2:5.6,z2:.8,w:1.15},{x1:-1.4,z1:3.4,x2:-.2,z2:6.2,w:1.15}],pads:[st("c","castle",-3,0,{len:2.2}),st("h1","house",-5.2,-1.8),st("m1","mill",-5.4,1.8),ge("wn",-.2,-5,1.2,-2.4,3.6,3),ge("we",3.2,.6,-4,-.3,3.8,3),st("t1","tower",-1.2,-2.2),st("t2","tower",-1,2.4),st("b1","barracks",-4.6,-3.6),st("gh","barracks",-.8,3.4,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:14,z:1.4},{x:8.4,z:1.2},{x:3.2,z:.6},{x:-3,z:0}]},{id:"n",points:[{x:4,z:-13},{x:1.2,z:-8.2},{x:-.2,z:-5},{x:-3,z:0}]},{id:"s",points:[{x:2,z:13},{x:.6,z:8.2},{x:-.6,z:4.6},{x:-3,z:0}]}],waves:[[P("e","barrel",7),P("n","barrel",4,2)],[P("e","thrower",4),P("s","barrel",6,1.5)],[P("e","bat",5),P("n","slime",3,1.4),P("s","barrel",5,2)],[P("n","bat",5),P("s","bat",4,1),P("e","siege",1,2,1)],[P("e","slime",4),P("n","troll",1,1.5,1),P("s","thrower",4,2)],[P("e","bat",6),P("s","slime",4,1),P("n","barrel",7,2)],[P("e","siege",1),P("n","bat",6,.6),P("s","bat",5,1),P("e","slime",3,3)],[P("n","troll",1),P("s","troll",1,2.2,1),P("e","bat",6,.4),P("e","barrel",6,2)],[P("e","siege",1),P("n","slime",4,.8),P("s","bat",6,.4),P("e","troll",1,3,1),P("n","thrower",4,2)]]},{id:9,name:"暮色王陵",blurb:"敌人顺着墓圈绕进来。法师会在圈上招木桶兵。",biome:"tomb",nights:9,startGold:13,seed:99,...hn,castle:{x:0,z:0},hills:[{x:-14,z:0,r:4,h:1.3},{x:14,z:-8,r:3.5,h:1.2},{x:12,z:9,r:3.2,h:1.1}],rivers:[],pads:[st("c","castle",0,0,{len:2.4}),st("h1","house",-2.6,-2.4),st("h2","house",2.6,-2.4),st("m1","mill",-2.6,2.5),st("f1","field",2.7,2.6),ge("we",6.2,.2,-4,0,4.6,4),ge("ww",-6.4,0,4,0,4.6,4),st("t1","tower",3.2,3.3),st("t2","tower",-3.3,-3.4),st("b1","barracks",.1,4.2),st("b2","barracks",.1,-4.3)],paths:[{id:"cw",points:[{x:14,z:-1},{x:8,z:-8.2},{x:-4,z:-9},{x:-11,z:-1},{x:-6.4,z:0},{x:0,z:0}]},{id:"in",points:[{x:14,z:1.2},{x:6.2,z:.2},{x:0,z:0}]},{id:"ccw",points:[{x:13,z:3},{x:8,z:8.4},{x:-3,z:9.2},{x:-10,z:2},{x:-6.4,z:.4},{x:0,z:0}]}],waves:[[P("in","barrel",8)],[P("cw","barrel",7),P("in","thrower",4,2)],[P("ccw","barrel",6),P("in","necro",1,1.5,1),P("cw","thrower",3,3)],[P("cw","necro",1),P("ccw","barrel",8,1),P("in","bat",4,2)],[P("in","barrel",8),P("cw","necro",2,2,2.4),P("ccw","thrower",4,1)],[P("cw","bat",5),P("ccw","bat",5,1),P("in","necro",2,2,2)],[P("cw","troll",1),P("ccw","slime",4,1.2),P("in","necro",2,.6,2),P("in","barrel",6,3)],[P("cw","necro",2,0,2.2),P("ccw","necro",2,1.5,2.2),P("in","bat",6,.4),P("in","troll",1,4,1)],[P("in","boss",1,1.4,1),P("cw","necro",2,0,2),P("ccw","barrel",8,1),P("in","bat",5,3)]]},{id:10,name:"暮守王城",blurb:"桥、高地、河岸一起开。第十夜，暮蚀巨像分三段打过来。",biome:"capital",nights:10,startGold:14,seed:1010,...hn,castle:{x:-4,z:0},hills:[{x:-2,z:-7.2,r:5.2,h:1.7},{x:-14,z:6,r:4.5,h:1.6},{x:15,z:-9,r:4,h:1.5}],rivers:[{points:[{x:8.2,z:-16},{x:9,z:0},{x:7.6,z:16}],width:1.85}],bridges:[{x1:5.2,z1:.2,x2:12.4,z2:.3,w:1.4}],pads:[st("c","castle",-4,0,{len:2.6}),st("h1","house",-7.4,-3.4),st("h2","house",-7.6,3.2),st("m1","mill",-10.4,-.6),st("f1","field",-10.6,2.4),st("f2","field",-11.6,-3.2),ge("we",6.6,.25,-5,0,5.2,4),ge("wn",.4,-5.6,-3,3,5,4),ge("ws",1.2,6.2,-4,-2,5,4),st("t1","tower",-1.6,-4.2),st("t2","tower",2.4,-1.6),st("t3","tower",2.2,3.4),st("b1","barracks",-6.2,-5.4),st("b2","barracks",-1.2,4.6),st("gh","barracks",-1.4,-1.2,{hero:!0,cost:5})],paths:[{id:"e",points:[{x:16,z:.4},{x:9,z:.3},{x:6.6,z:.25},{x:1,z:0},{x:-4,z:0}]},{id:"n",points:[{x:12,z:-12},{x:4,z:-8},{x:.4,z:-5.6},{x:-2,z:-2},{x:-4,z:0}]},{id:"s",points:[{x:14,z:11},{x:6,z:8},{x:1.2,z:6.2},{x:-2,z:2.4},{x:-4,z:0}]}],waves:[[P("e","barrel",8),P("n","barrel",4,2)],[P("e","barrel",7),P("s","thrower",4,1.5),P("n","barrel",5,3)],[P("e","bat",5),P("n","slime",3,1.2),P("s","barrel",6,2)],[P("e","siege",1),P("n","barrel",7,1),P("s","bat",4,2)],[P("n","troll",1),P("s","slime",4,1),P("e","thrower",5,2),P("e","barrel",6,3)],[P("e","siege",1),P("s","siege",1,2.4,1),P("n","bat",6,.5),P("e","necro",1,3,1)],[P("n","slime",4),P("s","slime",4,1),P("e","bat",6,.4),P("n","thrower",4,2)],[P("e","troll",1),P("n","troll",1,2,1),P("s","necro",2,1,2),P("e","barrel",8,3)],[P("e","siege",2,0,2.2),P("n","bat",7,.4),P("s","bat",6,.8),P("e","necro",2,2,2)],[P("e","boss",1,2,1),P("n","bat",6,.2),P("s","slime",4,1),P("e","siege",1,6,1),P("n","necro",1,4,1)]]}],ag={5:{name:"冰湖巨魔",hp:460,phases:2},9:{name:"王陵守卫",hp:620,phases:2},10:{name:"暮蚀巨像",hp:980,phases:3}};for(const i of ei){const t=ag[i.id];if(t)for(const e of i.waves[i.waves.length-1])e.type==="boss"&&(e.boss=t)}function Jr(i){const t=ei.find(e=>e.id===i);if(!t)throw new Error("missing level "+i);return t}function og(){return new URLSearchParams(location.search).get("_dw_locale")==="en"?"en":"zh"}const lg={house:["民居","每天 +2 金"],"house-a":["联排屋","每天 +4 金"],"house-b":["瞭望民居","每天 +3 金，附近的人射得更快"],field:["农田","每天 +1 金。磨坊盖起来以后变成麦田"],mill:["磨坊","每天 +3 金"],"mill-a":["大磨坊","每天 +6 金"],"mill-b":["风车磨坊","每天 +4 金，每块相邻的田额外 +1"],wall:["城墙","挡住这条路上的地面敌人"],"wall-a":["石墙","血量加倍"],"wall-b":["尖刺墙","近战打墙的时候会自己受伤"],tower:["箭塔","自己找最近的敌人射"],"tower-a":["连弩塔","射得快，适合清小怪"],"tower-b":["狙弩塔","射程更远，优先打攻城车、巨魔和飞行单位"],"castle-a":["王城","血量 +60%，附近友军减伤，并架起弩炮"],"castle-b":["指挥所","跟随的部队更快，驻守更耐打，下一局多一个祝福槽"],"castle-3":["加固主城","城墙再厚一截，弩炮射得更快"],"unit-spear":["长矛营","4 名长矛兵，第一下会把人顶开"],"unit-crossbow":["弩手营","4 名弩手，站在墙后点射"],"unit-knight":["骑士营","4 名骑士，会冲锋撞开敌人"],"unit-fire":["火矢营","4 名火矢手，箭落地烧一片"],"golem-a":["石心魔像","一只厚血魔像"],"golem-b":["震地魔像","砸地范围更大"],"golem-3":["加固石躯","血量和砸地再涨一截"],reinforce:["增援","再派 4 个人"]},cg={house:["House","+2 gold each dawn"],"house-a":["Row houses","+4 gold each dawn"],"house-b":["Watch house","+3 gold, nearby allies shoot faster"],field:["Field","+1 gold. A mill turns it to wheat"],mill:["Mill","+3 gold each dawn"],"mill-a":["Great mill","+6 gold each dawn"],"mill-b":["Windmill","+4 gold, and +1 for each nearby field"],wall:["Wall","Stops ground enemies on this road"],"wall-a":["Stone wall","Double health"],"wall-b":["Spiked wall","Melee attackers bleed"],tower:["Arrow tower","Shoots the nearest enemy"],"tower-a":["Repeater","Fast shots for small enemies"],"tower-b":["Sniper","Long range, prefers siege, trolls, and fliers"],"castle-a":["Royal keep","+60% health, nearby armor, and a ballista"],"castle-b":["Command","Rallied troops move faster. Next run gains a perk slot"],"castle-3":["Reinforce keep","More health, faster ballista"],"unit-spear":["Spearmen","4 spears. The first hit knocks back"],"unit-crossbow":["Crossbows","4 crossbows for the wall"],"unit-knight":["Knights","4 riders with a charge"],"unit-fire":["Fire archers","4 archers. Arrows burn a patch"],"golem-a":["Stone heart","One very tough golem"],"golem-b":["Quake golem","A wider slam"],"golem-3":["Thicker stone","More health and a harder slam"],reinforce:["Reinforce","Send 4 more"]};function hg(i){const t=i==="zh",e=t?lg:cg;return{lang:i,title:t?"暮守王国":"Duskkeep",kicker:t?"黄昏王国":"A dusk kingdom",tagline:t?"白天把城建起来，夜里你亲自射。":"Build by day. Ride out and shoot by night.",enter:t?"进入领地":"Enter",choose:t?"今晚守哪一块":"Pick a land",progress:n=>t?`已守下 ${n} / 10`:`${n} / 10 cleared`,start:t?"出发":"March",back:t?"返回":"Back",unlock:t?"全部解锁试玩":"Unlock everything",unlockHelp:t?"十关、六种兵、三把弓、十二个祝福和六个词条都能直接试。关掉以后，还是你自己的通关记录。":"All 10 lands, 6 units, 3 bows, 12 perks, and 6 mutators. Turning it off restores your own progress.",weapon:t?"弓":"Bow",perks:t?"祝福":"Perks",perkSlots:n=>t?`带 ${n} 个`:`Bring ${n}`,mutators:t?"挑战词条":"Mutators",mutatorLock:t?"守下暮守王城后开放":"Clear the last land",endless:t?"长夜":"Long night",endlessHelp:t?"第十夜之后敌人还来。白天可以见好就收。":"After night 10 they keep coming. Bank the run by day.",locked:t?"还没打到":"Locked",nights:n=>t?`${n} 夜`:`${n} nights`,stars:n=>"★".repeat(n)+"☆".repeat(Math.max(0,3-n)),gold:t?"金":"gold",nightLabel:(n,s,r)=>r?t?`第 ${n} 夜 · 长夜`:`Night ${n} · long`:t?`第 ${n} / ${s} 夜`:`Night ${n} / ${s}`,phaseDay:t?"白天":"Day",phaseNight:t?"守夜":"Night",phaseDusk:t?"入夜":"Dusk",phaseDawn:t?"清晨":"Dawn",holdBuild:t?"按住建造":"Hold to build",holdNight:t?"按住入夜":"Hold to start night",holdUpgrade:t?"按住升级":"Hold to upgrade",noGold:t?"金币不够":"Not enough gold",skill:t?"技能":"Skill",rally:t?"号令":"Rally",hold:t?"驻守":"Hold",follow:t?"跟随":"Follow",stay:t?"驻守":"Stay",buildBtn:t?"建造":"Build",nightBtn:t?"入夜":"Night",bank:t?"见好就收":"Bank the run",help:t?"操作":"Controls",helpBody:t?`桌面：WASD 或方向键移动。站在地块上按住空格建造。空地上按住空格入夜。Shift 或 Q 放技能。R 让部队跟随或驻守，2 近战，3 远程，4 魔像。
手机：左下摇杆移动。右边按住按钮建造、入夜、放技能和号令。`:`Desktop: WASD or arrows. Hold Space on a pad to build, or on open ground to start the night. Shift or Q uses the skill. R rallies or holds troops. 2 melee, 3 ranged, 4 the golem.
Phone: stick at the lower left. Hold the buttons on the right.`,close:t?"知道了":"Close",king:t?"国王":"King",down:n=>t?`国王倒地，${n.toFixed(0)} 秒后在主城爬起来`:`Down. Back in ${n.toFixed(0)}s`,resultWin:t?"天亮了":"You held till dawn",resultLose:t?"主城被攻破了":"The keep fell",resultNights:n=>t?`守过 ${n} 夜`:`${n} nights held`,resultCastle:n=>t?`主城还剩 ${n}% 血`:`Keep at ${n}%`,resultEconOk:t?"经济建筑一夜都没被拆掉":"Every economy building survived",resultEconBad:t?"有经济建筑被拆过，那天没有入账":"An economy building fell, so that dawn paid nothing",resultScore:n=>t?`分数 ${n}`:`Score ${n}`,next:t?"下一关":"Next land",retry:t?"再守一次":"Retry",map:t?"回领地":"Lands",bossPhase:(n,s)=>t?s===1?`${n}在召人`:s===2?`${n}开始撞墙`:`${n}狂暴了`:s===1?`${n} is calling`:s===2?`${n} is charging the walls`:`${n} is enraged`,action:n=>{const s=e[n.key];return s?n.key==="reinforce"?{label:s[0],detail:t?`再派 4 人，一共 ${n.count} 人`:`4 more, ${n.count} total`}:{label:s[0],detail:s[1]}:{label:n.key,detail:""}},weaponName:n=>t?n==="hunt"?"猎弓":n==="heavy"?"重弩":"符文弓":n==="hunt"?"Hunting bow":n==="heavy"?"Heavy crossbow":"Rune bow",weaponDetail:n=>t?n==="hunt"?"射得快。技能是向前一冲，落下一片箭雨。":n==="heavy"?"一箭很疼，能穿透。技能是一条直线上的贯穿。":"命中后会跳到旁边的敌人。技能给目标加伤。":n==="hunt"?"Fast shots. Skill: dash and rain arrows.":n==="heavy"?"Slow, hard, piercing. Skill: a line through everyone.":"Arrows bounce. Skill: marked enemies take more damage.",weaponLock:n=>t?n==="heavy"?"守下赤砂隘口":"守下群岛栈桥":n==="heavy"?"Clear the red pass":"Clear the isles",perkName:n=>({harvest:["丰收","Harvest"],bastion:["坚壁","Bastion"],quick:["快弦","Quick string"],bounty:["赏金","Bounty"],march:["急行军","Forced march"],mender:["修补匠","Mender"],ember:["余烬","Ember"],cavalry:["铁骑","Cavalry"],heart:["巨石之心","Stone heart"],aegis:["城防护盾","Aegis"],dawn:["黎明馈赠","Dawn gift"],lone:["孤王","Lone king"]})[n][t?0:1],perkDetail:n=>({harvest:["每个还在出钱的经济建筑，每天多 1 金","+1 gold from each paying building"],bastion:["城墙血量 +30%","Walls have +30% health"],quick:["国王射速 +20%","The king shoots 20% faster"],bounty:["击杀更常掉金币","Kills drop coins more often"],march:["部队移动 +25%","Troops move 25% faster"],mender:["入夜结束时，建筑先回复 20% 血","Buildings heal 20% when the night ends"],ember:["燃烧时间翻倍","Burns last twice as long"],cavalry:["骑士冲锋伤害 +50%","Knight charges hit 50% harder"],heart:["石魔像血量 +40%","The golem has +40% health"],aegis:["主城每夜挡下第一下","The keep ignores the first hit each night"],dawn:["每天清晨额外 2 金","+2 gold every dawn"],lone:["没有部队跟随时，国王伤害 +35%","King damage +35% when nobody is following"]})[n][t?0:1],mutatorName:n=>({noTowers:["无箭塔","No towers"],halfGold:["经济减半","Half economy"],haste:["敌人加速","Haste"],longNights:["夜数 +2","+2 nights"],frailKing:["国王血量减半","Frail king"],moreBats:["飞翼增多","More bats"]})[n][t?0:1],mutatorDetail:n=>({noTowers:["这局不能造箭塔","Tower pads are closed"],halfGold:["起始金和清晨入账减半","Start gold and dawn income are halved"],haste:["敌人跑得更快","Enemies move faster"],longNights:["在原有夜数后再守两夜","Two extra nights"],frailKing:["国王最大生命减半","King health is halved"],moreBats:["从第二夜起，每夜多一队蝙蝠","Extra bats from night 2"]})[n][t?0:1],unitName:n=>({spear:["长矛兵","Spear"],crossbow:["弩手","Crossbow"],knight:["骑士","Knight"],fire:["火矢手","Fire archer"],golem:["石魔像","Golem"]})[n][t?0:1],banner:(n,s,r,a)=>t?n==="no-gold"?"金币不够":n==="night"?`第 ${s??1} 夜开始了`:n==="dawn"?"清晨。被拆掉的房子自己立起来，但今天不产金。":n==="aegis"?"城防护盾挡下了这一下":n==="boss-1"?`${r??"巨像"}在召人`:n==="boss-2"?`${r??"巨像"}开始撞墙`:n==="boss-3"?`${r??"巨像"}狂暴了`:n==="down"?"国王倒了，过几秒在主城爬起来":n==="tut-move"?a?"拖动左下摇杆移动，走到发亮的地块旁边。":"WASD 移动。走到发亮的地块旁边。":n==="tut-build"?a?"按住右下角「建造」，圆环转满就建好。":"按住空格，圆环转满就建好。":n==="tut-night"?a?"准备好了，按住右下角「入夜」。":"准备好了，在空地上按住空格，或者按住右下角的入夜。":n==="win"?"这一片守住了":n==="lose"?"主城没了":"":n==="no-gold"?"Not enough gold":n==="night"?`Night ${s??1}`:n==="dawn"?"Dawn. Ruins stand back up, but they pay nothing today.":n==="aegis"?"The aegis stopped that hit":n==="boss-1"?`${r??"The giant"} is calling`:n==="boss-2"?`${r??"The giant"} charges the walls`:n==="boss-3"?`${r??"The giant"} is enraged`:n==="down"?"The king is down":n==="tut-move"?a?"Drag the left stick to ride up to a glowing pad.":"WASD. Ride up to a glowing pad.":n==="tut-build"?a?"Hold Build until the ring closes.":"Hold Space until the ring closes.":n==="tut-night"?a?"Ready? Hold Night at the lower right.":"Hold Space on open ground, or hold Night.":n==="win"?"The land held":n==="lose"?"The keep fell":"",padPrice:(n,s)=>t?`${n}  ${s}金`:`${n}  ${s}`,resume:t?"继续选关":"Continue",levelName:(n,s)=>t?s:Ic[n]?.name??s,levelBlurb:(n,s)=>t?s:Ic[n]?.blurb??s}}const Ic={1:{name:"Creek Hamlet",blurb:"One dirt road from the east. Wall and tower first, then shoot."},2:{name:"Twin Meadow",blurb:"Two fords. Throwers stand on the far bank."},3:{name:"Mill Hills",blurb:"The keep sits on the hill. Bats cross the wall from night 3."},4:{name:"Red Pass",blurb:"Two rock gaps. Siege carts start on night 3."},5:{name:"Frozen Lake",blurb:"The ice is a road. A troll walks it on the last night."},6:{name:"Broken Span",blurb:"Four bridges. Hold the ones you can afford."},7:{name:"Rain Marsh",blurb:"Mud underfoot. Slimes split when they die."},8:{name:"Isle Bridges",blurb:"Sand islands. A hero pad can raise a golem."},9:{name:"Dusk Tomb",blurb:"A ring road. The tomb guard has two phases."},10:{name:"Duskkeep",blurb:"The last castle. The colossus has three phases."}};function ug(){return{moveX:0,moveZ:0,space:!1,buildButton:!1,nightButton:!1,choiceHold:-1,skill:!1,rally:!1,group:0,swapMelee:!1,swapRanged:!1,bank:!1}}class dg{stickX=0;stickY=0;space=!1;buildButton=!1;nightButton=!1;choiceHold=-1;skill=!1;rally=!1;group=0;swapMelee=!1;swapRanged=!1;bank=!1;choiceMode=!1;keys=new Set;stickPointer=-1;stickOrigin={x:0,y:0};attach(){window.addEventListener("keydown",t=>{t.repeat||(this.keys.add(t.code),(t.code==="ShiftLeft"||t.code==="ShiftRight"||t.code==="KeyQ")&&(this.skill=!0),t.code==="KeyR"&&(this.rally=!0),t.code==="KeyZ"&&(this.swapMelee=!0),t.code==="KeyX"&&(this.swapRanged=!0),t.code==="KeyB"&&(this.bank=!0),this.choiceMode||(t.code==="Digit1"&&(this.group=1),t.code==="Digit2"&&(this.group=2),t.code==="Digit3"&&(this.group=3),t.code==="Digit4"&&(this.group=4)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault())}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.stickX=0,this.stickY=0,this.stickPointer=-1})}bindStick(t){const e=()=>t.querySelector(".knob"),n=r=>{if(r.pointerId!==this.stickPointer)return;const a=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,l=46,c=Math.hypot(a,o)||1,h=Math.min(l,c);this.stickX=a/c*(h/l),this.stickY=-(o/c)*(h/l);const u=e();u&&(u.style.transform=`translate(${a/c*h}px, ${o/c*h}px)`)};t.addEventListener("pointerdown",r=>{r.preventDefault(),this.stickPointer=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY};try{t.setPointerCapture(r.pointerId)}catch{}n(r)}),t.addEventListener("pointermove",n);const s=r=>{if(r.pointerId!==this.stickPointer)return;this.stickPointer=-1,this.stickX=0,this.stickY=0;const a=e();a&&(a.style.transform="translate(0px, 0px)")};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}bindHold(t,e,n=0){const s=a=>{e==="build"?this.buildButton=a:e==="night"?this.nightButton=a:this.choiceHold=a?n:this.choiceHold===n?-1:this.choiceHold};t.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation();try{t.setPointerCapture(a.pointerId)}catch{}s(!0)});const r=()=>s(!1);t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)}bindTap(t,e){t.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),e()})}snapshot(){let t=this.stickX,e=this.stickY;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);let s=this.choiceHold;if(this.choiceMode){const r=["Digit1","Digit2","Digit3","Digit4","Digit5"].findIndex(a=>this.keys.has(a));r>=0&&(s=r)}return{moveX:t,moveZ:e,space:this.keys.has("Space")||this.keys.has("Enter"),buildButton:this.buildButton,nightButton:this.nightButton,choiceHold:s,skill:this.skill,rally:this.rally,group:this.group,swapMelee:this.swapMelee,swapRanged:this.swapRanged,bank:this.bank}}endFrame(){this.skill=!1,this.rally=!1,this.group=0,this.swapMelee=!1,this.swapRanged=!1,this.bank=!1}}const Gr=new li(1,1,1),ni=new ci(1,1,6),Nn=new ci(1,1,4),be=new ki(1,1,1,8),Uc=new ki(.78,1,1,8),In=new al(1,0),ke=new ol(1,0),Vr=new Map,Nc=new Map,Ze=new bn({color:"#ffd98a",emissive:new At("#ff9d3b"),emissiveIntensity:.25,roughness:.4,metalness:0,flatShading:!0}),pn=new bn({color:"#ffb84d",emissive:new At("#ff7b24"),emissiveIntensity:.55,roughness:.3,metalness:0,flatShading:!0}),ii=new bn({color:"#8ff5eb",emissive:new At("#42e6d8"),emissiveIntensity:.65,roughness:.25,metalness:.1,flatShading:!0});function fg(i){const t=Math.max(0,Math.min(1,i));Ze.emissiveIntensity=.18+t*2.15,pn.emissiveIntensity=.45+t*2.35,ii.emissiveIntensity=.55+t*1.45}function ln(i,t="",e=0){const n="s|"+i+"|"+t+"|"+e;let s=Vr.get(n);return s||(s=new bn({color:i,flatShading:!0,roughness:.84,metalness:.04,emissive:new At(t||"#000000"),emissiveIntensity:e}),Vr.set(n,s)),s}function vn(i,t=.36,e=.58){const n="m|"+i+"|"+t+"|"+e;let s=Vr.get(n);return s||(s=new bn({color:i,flatShading:!0,roughness:t,metalness:e}),Vr.set(n,s)),s}function Xs(i,t=1){const e=i+"|"+t;let n=Nc.get(e);return n||(n=new Ss({color:i,transparent:t<1,opacity:t,depthWrite:t>=1}),Nc.set(e,n)),n}function I(i,t,e,n,s,r,a,o,l="",c=!0){const h=typeof t=="string"?ln(t):t,u=new Gt(Gr,h);return u.scale.set(e,n,s),u.position.set(r,a,o),u.name=l,u.castShadow=c,u.receiveShadow=!0,i.add(u),u}function Mt(i,t,e,n,s,r,a,o,l,c="",h=!0){const u=typeof e=="string"?ln(e):e,f=new Gt(t,u);return f.scale.set(n,s,r),f.position.set(a,o,l),f.name=c,f.castShadow=h,f.receiveShadow=!0,i.add(f),f}function zc(i,t,e,n,s){const r=new Me;return r.name=t,r.position.set(e,n,s),i.add(r),r}function Io(i,t,e,n,s,r,a,o,l="#5e3d26",c=0){const h=new ve;h.position.set(t,e,n),h.rotation.y=c;const u=Math.hypot(s*.56,r),f=Math.atan2(r,s*.52),m=new Gt(Gr,ln(o));m.scale.set(u,.09,a+.16),m.position.set(-s*.27,r*.5,0),m.rotation.z=f,m.castShadow=!0,m.receiveShadow=!0,h.add(m);const _=new Gt(Gr,ln(o));_.scale.set(u,.09,a+.16),_.position.set(s*.27,r*.5,0),_.rotation.z=-f,_.castShadow=!0,_.receiveShadow=!0,h.add(_),I(h,l,.1,.1,a+.2,0,r+.02,0,"",!1),I(h,"#efe5d2",s*.72,r*.55,a*.94,0,r*.26,0,"",!1),I(h,"#efe5d2",s*.38,r*.35,a*.94,0,r*.62,0,"",!1),i.add(h)}function za(i,t,e,n,s,r,a){for(let h=0;h<r;h++){const u=r===1?0:-t/2+.11+h/(r-1)*(t-.22);I(i,s,.22,.22,.2,u,n,-e/2+.2/2,"",!0),I(i,s,.22,.22,.2,u,n,e/2-.2/2,"",!0)}for(let h=1;h<a-1;h++){const u=-e/2+.1+h/(a-1)*(e-.2);I(i,s,.2,.22,.22,-t/2+.2/2,n,u,"",!0),I(i,s,.2,.22,.22,t/2-.2/2,n,u,"",!0)}}function Ah(i){const t=new ve;t.name="king";const e=vn("#f2c244",.28,.72),n=vn("#d6dde6",.32,.65);I(t,"#f6f2e9",.68,.42,1.18,0,.66,.04),I(t,"#ede7dc",.56,.36,.38,0,.68,-.44),I(t,"#1d5c8c",.74,.28,.58,0,.7,.04),I(t,e,.76,.07,.6,0,.56,.04,"",!1);const s=I(t,"#f2ede3",.26,.42,.32,0,.94,-.5);s.rotation.x=.32;const r=I(t,"#faf7f0",.22,.22,.46,0,1.08,-.78);r.rotation.x=.18,I(t,"#3b322c",.14,.12,.14,0,1.04,-1.01,"",!1),I(t,e,.25,.06,.1,0,1.1,-.72,"",!1),I(t,"#f6f2e9",.06,.12,.06,-.07,1.22,-.66,"",!1),I(t,"#f6f2e9",.06,.12,.06,.07,1.22,-.66,"",!1),zc(t,"nose",0,1.04,-1.06);for(const l of[-.21,.21])I(t,"#f0ebe1",.12,.48,.12,l,.26,-.36,"leg"),I(t,"#f0ebe1",.12,.48,.12,l,.26,.38,"leg");I(t,"#ded6c8",.1,.32,.18,0,1.02,-.34,"",!1);const a=I(t,"#e5ded0",.12,.38,.16,0,.66,.68);a.rotation.x=.42,I(t,"#1d6c8e",.46,.46,.34,0,1.18,0),I(t,e,.48,.08,.36,0,1,0,"",!1),I(t,"#e8b998",.24,.24,.24,0,1.52,-.04),zc(t,"chest",0,1.26,-.06);const o=I(t,"#c83830",.42,.56,.08,0,1.12,.24);if(o.rotation.x=.28,I(t,e,.28,.09,.28,0,1.66,-.04,"",!1),I(t,e,.06,.12,.06,-.1,1.75,-.12,"",!1),I(t,e,.07,.15,.07,0,1.77,-.14,"",!1),I(t,e,.06,.12,.06,.1,1.75,-.12,"",!1),i==="heavy")I(t,"#5a3822",.12,.1,.62,.26,1.26,-.3),I(t,n,.58,.08,.1,.26,1.28,-.48),I(t,e,.08,.08,.28,.26,1.32,-.52,"",!1);else if(i==="rune"){const l=I(t,"#3e5878",.07,.42,.07,.28,1.44,-.28);l.rotation.x=-.35;const c=I(t,"#3e5878",.07,.42,.07,.28,1.12,-.28);c.rotation.x=.35,Mt(t,ke,ii,.09,.12,.09,.28,1.62,-.36,"",!1),Mt(t,ke,ii,.09,.12,.09,.28,.94,-.36,"",!1),I(t,ii,.05,.05,.42,.28,1.28,-.42,"",!1)}else{const l=I(t,"#7d4e2a",.06,.4,.06,.28,1.42,-.26);l.rotation.x=-.38;const c=I(t,"#7d4e2a",.06,.4,.06,.28,1.12,-.26);c.rotation.x=.38,I(t,"#f5e6c4",.04,.04,.44,.28,1.27,-.4,"",!1)}return t}function Rh(i){const t=new ve;t.name=i;const e=vn("#cfd8e2",.34,.6),n=vn("#e8b842",.3,.68);if(i==="golem")return Mt(t,In,"#7f8a96",.78,.68,.64,0,.82,0),Mt(t,In,"#568a54",.56,.28,.48,0,1.26,.04),Mt(t,In,"#6b7480",.44,.38,.4,0,1.44,-.04),I(t,"#5a6370",.32,.64,.32,-.64,.84,-.04,"arm"),I(t,"#5a6370",.32,.64,.32,.64,.84,-.04,"arm"),I(t,"#4d5560",.24,.42,.26,-.24,.24,0,"leg"),I(t,"#4d5560",.24,.42,.26,.24,.24,0,"leg"),Mt(t,ke,ii,.16,.24,.12,0,.9,-.34,"",!1),I(t,pn,.09,.07,.06,-.12,1.48,-.24,"",!1),I(t,pn,.09,.07,.06,.12,1.48,-.24,"",!1),t;if(i==="knight"){I(t,"#594136",.6,.36,.98,0,.58,0),I(t,"#2b5f8e",.64,.24,.56,0,.6,0),I(t,"#4a362c",.22,.3,.36,0,.86,-.44);for(const r of[-.19,.19])I(t,"#3f2e26",.1,.4,.1,r,.24,-.3,"leg"),I(t,"#3f2e26",.1,.4,.1,r,.24,.3,"leg");return I(t,e,.42,.44,.3,0,1.12,-.02),I(t,e,.26,.24,.26,0,1.44,-.04),I(t,"#d64236",.09,.2,.24,0,1.62,.02,"",!1),I(t,"#6e482c",.06,.06,1.48,.26,1.12,-.52),Mt(t,Nn,e,.09,.26,.09,.26,1.12,-1.32,"",!1).rotation.x=-Math.PI/2,I(t,n,.04,.18,.26,.26,1.22,-1.04,"",!1),I(t,"#2b5f8e",.08,.4,.32,-.26,1.08,-.1,"",!1),I(t,n,.1,.14,.14,-.27,1.1,-.1,"",!1),t}return I(t,i==="fire"?"#c84632":i==="crossbow"?"#2f6b54":"#2b5f8e",.38,.48,.28,0,.76,0),I(t,"#e6b896",.22,.22,.22,0,1.14,0),I(t,"#4c3828",.11,.4,.11,-.11,.26,0,"leg"),I(t,"#4c3828",.11,.4,.11,.11,.26,0,"leg"),i==="spear"?(Mt(t,ni,e,.22,.16,.22,0,1.3,0),I(t,"#7a5230",.06,.06,1.48,.2,.94,-.2),Mt(t,Nn,e,.08,.24,.08,.2,.94,-1,"",!1).rotation.x=-Math.PI/2,I(t,"#2b5f8e",.08,.48,.34,-.24,.82,-.06,"",!1),I(t,n,.1,.12,.12,-.25,.84,-.06,"",!1)):i==="crossbow"?(Mt(t,ni,"#235240",.22,.22,.22,0,1.3,.02),I(t,"#6d482c",.1,.09,.46,.06,.94,-.28),I(t,e,.48,.07,.09,.06,.96,-.44)):(Mt(t,ni,"#9e2e24",.22,.22,.22,0,1.3,.02),I(t,"#7a3b24",.07,.52,.07,.22,1,-.22),Mt(t,ke,pn,.1,.1,.1,.22,1.02,-.4,"",!1)),t}function Ch(i){const t=new ve;t.name=i;const e=ln("#ff5c38","#ff4220",1.8),n=ln("#e8dfd2","#ffffff",.18),s=vn("#34384a",.4,.55);if(i==="bat")return Mt(t,In,"#342d4c",.22,.18,.34,0,.24,0),I(t,"#563b6e",.68,.05,.34,-.38,.28,0,"wing"),I(t,"#563b6e",.68,.05,.34,.38,.28,0,"wing"),I(t,"#e84a5f",.22,.06,.08,-.34,.28,-.15,"",!1),I(t,"#e84a5f",.22,.06,.08,.34,.28,-.15,"",!1),I(t,e,.07,.07,.06,-.07,.28,-.22,"",!1),I(t,e,.07,.07,.06,.07,.28,-.22,"",!1),t;if(i==="slime"||i==="slimelet"){const r=i==="slime"?.56:.34;return Mt(t,In,ln("#68d658","#3ea838",.35),r,r*.82,r,0,r*.68,0),I(t,"#162418",.09,.09,.06,-r*.22,r*.82,-r*.55,"",!1),I(t,"#162418",.09,.09,.06,r*.22,r*.82,-r*.55,"",!1),t}if(i==="siege"){I(t,"#5c3a24",.94,.52,1.38,0,.58,0),Io(t,0,.84,0,1.02,.38,1.32,"#9e2e2a","#3a2418"),Mt(t,be,"#7a4e30",.18,1.45,.18,0,.56,-.42).rotation.x=Math.PI/2,Mt(t,ke,s,.26,.26,.34,0,.56,-1.18);for(const r of[-.52,.52])for(const a of[-.42,.42]){const o=Mt(t,be,"#2c2420",.24,.1,.24,r,.24,a);o.rotation.z=Math.PI/2}return t}return i==="troll"?(Mt(t,In,"#5f8c4e",.74,.86,.64,0,.94,0),Mt(t,In,"#4e7840",.42,.38,.38,0,1.64,-.06),I(t,n,.08,.26,.08,-.24,1.88,-.08,"",!1),I(t,n,.08,.26,.08,.24,1.88,-.08,"",!1),I(t,e,.09,.07,.06,-.11,1.68,-.32,"",!1),I(t,e,.09,.07,.06,.11,1.68,-.32,"",!1),I(t,"#5a3820",.18,.18,1.05,.56,1.08,-.32,"arm"),I(t,"#4a6c3c",.22,.42,.22,-.22,.24,0,"leg"),I(t,"#4a6c3c",.22,.42,.22,.22,.24,0,"leg"),t):i==="boss"?(Mt(t,In,"#2d2846",1.2,1.4,.96,0,1.38,0),I(t,"#b83034",.9,.36,1.02,0,1.62,0),Mt(t,In,"#1f1a32",.64,.54,.54,0,2.42,-.04),I(t,e,.18,.11,.1,-.2,2.48,-.34,"",!1),I(t,e,.18,.11,.1,.2,2.48,-.34,"",!1),I(t,pn,.2,.56,.12,0,1.45,-.5,"",!1),Mt(t,Nn,n,.18,.68,.18,-.48,2.76,-.04),Mt(t,Nn,n,.18,.68,.18,.48,2.76,-.04),I(t,s,.38,1.22,.38,.92,1.24,-.1,"arm"),I(t,"#b83034",.56,.44,.44,.92,.62,-.42),t):i==="thrower"?(I(t,"#a83232",.36,.5,.28,0,.72,0),I(t,n,.2,.2,.2,0,1.1,0),Mt(t,ni,"#7a2024",.22,.22,.22,0,1.26,.02),I(t,e,.06,.05,.05,-.06,1.12,-.11,"",!1),I(t,e,.06,.05,.05,.06,1.12,-.11,"",!1),I(t,"#7a5230",.07,.07,.92,.24,.96,-.26),Mt(t,Nn,n,.08,.2,.08,.24,.96,-.76,"",!1).rotation.x=-Math.PI/2,t):i==="necro"?(Mt(t,ni,"#302446",.42,.96,.42,0,.52,0),I(t,n,.22,.22,.22,0,1.16,0),Mt(t,ni,"#221836",.26,.3,.26,0,1.36,.02),I(t,ii,.07,.06,.05,-.06,1.18,-.12,"",!1),I(t,ii,.07,.06,.05,.06,1.18,-.12,"",!1),I(t,"#4a382c",.06,1.12,.06,.28,.86,-.08),Mt(t,ke,ii,.14,.18,.14,.28,1.48,-.08,"",!1),t):(Mt(t,be,"#b83634",.34,.56,.34,0,.58,0),Mt(t,be,s,.36,.08,.36,0,.72,0),I(t,"#342828",.12,.28,.12,-.15,.22,.04,"leg"),I(t,"#342828",.12,.28,.12,.15,.22,.04,"leg"),I(t,n,.28,.24,.24,0,.98,0),Mt(t,Nn,s,.24,.22,.24,0,1.18,0),I(t,e,.06,.05,.05,-.07,1,-.13,"",!1),I(t,e,.06,.05,.05,.07,1,-.13,"",!1),I(t,n,.09,.12,.46,.26,.72,-.22),t)}function pg(i){I(i,"#8a8278",.8,.22,.5,-.18,.11,.06,"rubble",!0),I(i,"#6f6860",.48,.18,.42,.28,.09,-.14,"rubble",!0),I(i,"#7a5234",.65,.08,.1,.02,.22,.08,"rubble",!0).rotation.y=.5}function Fa(i,t,e,n,s,r,a){const o=Mt(i,ni,a,s,r,s,t,e,n);o.rotation.y=Math.PI/6}function Ph(i,t,e,n,s,r,a){const o=new ve,l=new ve;l.name="intact";const c=new ve;c.name="ruin",pg(c),o.add(l,c);const h="#ece3d0",u="#d6cab4",f="#9e9688",m="#6e462a",_="#b84434",x="#2c4c78",p=vn("#ebc046",.3,.7),d=vn("#424856",.42,.58);if(i==="castle"){const y=e==="a"?1.28:1,v=t>=3?.38:t>=2?.18:0,g=1.65*y+v;I(l,"#7c766c",2.84,1.4,2.54,0,-.68,0,"",!1),I(l,f,2.75,.34,2.45,0,.17,0),I(l,u,2.48,.42,2.18,0,.52,0),za(l,2.48,2.18,.82,h,6,5),I(l,h,1.56,g,1.44,0,.72+g/2,0);const C=.72+g;I(l,u,1.72,.18,1.6,0,C+.06,0),za(l,1.72,1.6,C+.24,h,4,4);const T=Mt(l,Nn,x,1.15,.92,1.08,0,C+.62,0);T.rotation.y=Math.PI/4,Mt(l,ke,p,.14,.2,.14,0,C+1.14,0,"",!1),I(l,m,.06,.78,.06,0,C+1.42,0,"",!1),I(l,"#cc3a32",.48,.24,.05,.24,C+1.62,0,"",!1),I(l,p,.14,.12,.06,.22,C+1.62,0,"",!1);for(const E of[-1,1])for(const R of[-1,1]){const S=E*1.08,M=R*.94,D=1.25+v*.6;Mt(l,be,u,.26,D,.26,S,.34+D/2,M),Fa(l,S,.34+D+.24,M,.34,.48,_)}I(l,u,.72,.76,.24,0,.72,-.78),I(l,m,.46,.56,.16,0,.64,-.86),I(l,d,.42,.06,.18,0,.72,-.87,"",!1),I(l,Ze,.18,.28,.06,-.34,1.38,-.73,"",!1),I(l,Ze,.18,.28,.06,.34,1.38,-.73,"",!1),I(l,Ze,.18,.28,.06,0,1.48,.73,"",!1),I(l,Ze,.06,.28,.18,-.79,1.42,0,"",!1),I(l,Ze,.06,.28,.18,.79,1.42,0,"",!1),Mt(l,ke,pn,.12,.14,.12,-.44,.92,-.96,"",!1),Mt(l,ke,pn,.12,.14,.12,.44,.92,-.96,"",!1),t>=2&&(I(l,m,.68,.24,.42,1.12,1.28,-.18),I(l,p,.36,.36,.08,0,1.14,-.84,"",!1)),e==="b"&&(I(l,p,.46,.68,.08,-1.16,1.36,-.1,"",!1),I(l,"#cc3a32",.32,.48,.1,-1.16,1.36,-.12,"",!1))}else if(i==="house"){const y=e==="a"?3:1;for(let v=0;v<y;v++){const g=(v-(y-1)/2)*.98,C=y===3?v===1?-.16:.14:0,T=y===3&&v===1?.82:.7;I(l,f,.94,1.25,.86,g,-.46,C,"",!1),I(l,f,.92,.16,.84,g,.08,C),I(l,"#f4ecdc",.86,T,.78,g,.16+T/2,C);for(const E of[-.41,.41])for(const R of[-.37,.37])I(l,m,.08,T+.02,.08,g+E,.16+T/2,C+R,"",!1);Io(l,g,.16+T,C,.96,.52,.86,_),I(l,u,.18,.44,.18,g+.24,.16+T+.36,C+.16),I(l,m,.2,.34,.06,g-.14,.32,C-.4,"",!1),I(l,Ze,.16,.18,.06,g+.18,.5,C-.4,"",!1),I(l,Ze,.06,.18,.16,g+.44,.5,C,"",!1)}e==="b"&&(I(l,u,.54,1.05,.54,.72,.54,.16),za(l,.58,.58,1.14,h,2,2),Mt(l,ke,pn,.14,.16,.14,.72,1.24,.16,"",!1))}else if(i==="field"){I(l,"#6a4c32",1.72,.08,1.28,0,.04,0,"",!1);const y=s?"#ebbf48":"#4ea854",v=s?"#f7d972":"#6cc464";for(let g=0;g<5;g++){const C=-.64+g*.32;I(l,g%2===0?y:v,.2,.36+g%2*.08,.96,C,.24,0,"",!1)}for(const g of[-.84,.84]){for(const C of[-.62,.62])I(l,m,.08,.38,.08,g,.19,C,"",!1);I(l,m,.05,.05,1.26,g,.28,0,"",!1)}I(l,m,1.68,.05,.05,0,.28,.62,"",!1),s&&(Mt(l,be,"#f0c858",.2,.3,.2,.66,.2,-.44).rotation.z=Math.PI/2)}else if(i==="mill"){const y=e==="a"?1.85:1.5;Mt(l,be,"#7c766c",.88,1.3,.88,0,-.62,0,"",!1),Mt(l,be,f,.84,.32,.84,0,.16,0),Mt(l,Uc,h,.72,y,.72,0,.32+y/2,0),Mt(l,be,m,.68,.1,.68,0,.32+y*.52,0),Fa(l,0,.32+y+.36,0,.86,.74,_),Mt(l,ke,p,.1,.14,.1,0,.32+y+.76,0,"",!1),I(l,m,.24,.44,.1,0,.52,-.66,"",!1),I(l,Ze,.16,.2,.08,0,.32+y*.7,.6,"",!1);const v=new ve;v.name="blade",v.position.set(0,.32+y*.74,-.74);const g=e==="b"?1.75:1.45,C=e==="b"?"#f7e2a4":"#f5eedc";I(v,m,.12,.12,.2,0,0,.08,"",!1);for(let T=0;T<4;T++){const E=new ve;E.rotation.z=T*Math.PI/2+Math.PI/4,I(E,m,.07,g*.55,.05,0,g*.28,0,"",!1),I(E,C,.22,g*.42,.03,.1,g*.34,-.02,"",!1),v.add(E)}l.add(v)}else if(i==="wall"){const y=Math.max(2.2,r),v=e==="a"?1.52:1.2,g=e==="a"?h:u,C=(T,E)=>{const R=Math.max(2,Math.floor(E/.48));for(let S=0;S<R;S++){const M=T+(S+.5)/R*E;I(l,h,.24,.22,.22,M,v+.12,-.14),I(l,h,.24,.18,.16,M,v+.1,.16)}};if(a){const T=Math.max(.75,(y-1.28)/2);I(l,"#7c766c",y+.4,1.35,.62,0,-.66,0,"",!1),I(l,f,T,.26,.58,-(T/2+.64),.13,0),I(l,g,T,v,.48,-(T/2+.64),v/2,0),I(l,f,T,.26,.58,T/2+.64,.13,0),I(l,g,T,v,.48,T/2+.64,v/2,0),C(-(T+.64),T),C(.64,T),I(l,h,.26,v+.34,.64,-.64,(v+.34)/2,0),I(l,h,.26,v+.34,.64,.64,(v+.34)/2,0),I(l,h,1.48,.34,.62,0,v+.18,0),C(-.68,1.36),I(l,m,1.06,.96,.16,0,.48,0,"",!1),I(l,d,1.04,.08,.18,0,.68,0,"",!1),I(l,d,1.04,.08,.18,0,.32,0,"",!1)}else I(l,"#7c766c",y+.4,1.35,.62,0,-.66,0,"",!1),I(l,f,y,.26,.58,0,.13,0),I(l,g,y,v,.48,0,v/2,0),C(-y/2,y);for(const T of[-1,1]){const E=T*(y/2);I(l,h,.56,v+.28,.66,E,(v+.28)/2,0),Mt(l,ke,pn,.12,.14,.12,E,v+.38,0,"",!1)}if(e==="a"){const T=Math.max(2,Math.floor(y/1.4));for(let E=0;E<T;E++){const R=-y/2+.5+E/Math.max(1,T-1)*(y-1);a&&Math.abs(R)<.85||I(l,f,.22,v*.72,.74,R,v*.36,0)}}if(e==="b"){const T=Math.max(5,Math.floor(y/.55));for(let E=0;E<T;E++){const R=-y/2+.35+E/Math.max(1,T-1)*(y-.7),S=Mt(l,Nn,d,.1,.38,.1,R,.45,.36);S.rotation.x=.72}}}else if(i==="tower"){const y=e==="b",v=y?3.2:e==="a"?2.25:2.45,g=y?.46:.62;Mt(l,be,"#7c766c",g+.18,1.35,g+.18,0,-.65,0,"",!1),Mt(l,be,f,g+.14,.38,g+.14,0,.19,0),Mt(l,Uc,h,g,v,g,0,.38+v/2,0);const C=.38+v;Mt(l,be,m,g+.18,.36,g+.18,0,C-.06,0),Mt(l,be,u,g+.14,.16,g+.14,0,C+.16,0),Fa(l,0,C+(y?.68:.46),0,g+.34,y?1.1:.72,y?x:_),Mt(l,ke,p,.1,.16,.1,0,C+(y?1.26:.86),0,"",!1),Mt(l,ke,pn,.13,.16,.13,0,C+.04,-(g+.2),"",!1),I(l,Ze,.12,.24,.08,0,.38+v*.56,-g*.86,"",!1),I(l,"#282220",.08,.28,.08,0,.38+v*.3,-g*.92,"",!1),e==="a"&&(I(l,m,.68,.12,.22,0,C+.02,-g*.6),I(l,d,.58,.08,.12,0,C+.1,-g*.82))}else{I(l,"#7c766c",2.42,1.3,1.4,0,-.62,0,"",!1),I(l,f,2.36,.22,1.34,0,.11,0),I(l,"#e8dec8",2.16,.84,1.14,0,.64,0);for(const v of[-1.04,0,1.04])I(l,m,.12,.88,1.18,v,.64,0,"",!1);Io(l,0,1.06,0,1.36,.54,2.3,_,"#5e3d26",Math.PI/2),I(l,m,.44,.56,.1,0,.5,-.58,"",!1),I(l,Ze,.2,.2,.08,-.62,.68,-.58,"",!1),I(l,Ze,.2,.2,.08,.62,.68,-.58,"",!1),Mt(l,be,vn("#c8d2de"),.16,.05,.16,.56,.4,-.62,"",!1).rotation.x=Math.PI/2;const y=n==="knight"?"#d6dde6":n==="fire"?"#e65a28":n==="crossbow"?"#347a5c":n==="golem"?"#8a96a6":"#2b5f8e";I(l,m,.08,1.85,.08,-.96,1.1,-.46,"",!1),I(l,y,.56,.34,.06,-.68,1.82,-.46,"",!1),I(l,p,.12,.12,.12,-.96,2.04,-.46,"",!1)}return o}function mg(i){const t=new ve,e=i==="tower"?"#b84434":i==="barracks"?"#2b5f8e":i==="wall"?"#8c867c":i==="mill"||i==="field"?"#4fa856":i==="castle"?"#ebc046":"#c85a3a";return Mt(t,be,"#968e80",.84,.9,.84,0,-.44,0,"",!1),Mt(t,be,"#cfc4ae",.82,.1,.82,0,.05,0,"",!1),Mt(t,be,"#ebe2cf",.64,.13,.64,0,.065,0,"",!1),Mt(t,be,vn("#e6bc4a",.35,.55),.72,.04,.72,0,.12,0,"",!1),i==="tower"?(Mt(t,be,e,.16,.36,.16,0,.3,0,"",!1),Mt(t,ni,e,.22,.2,.22,0,.56,0,"",!1)):i==="wall"?I(t,e,.52,.2,.16,0,.24,0,"",!1):(I(t,e,.24,.22,.24,0,.24,0,"",!1),Mt(t,Nn,e,.22,.18,.22,0,.44,0,"",!1).rotation.y=Math.PI/4),t}function gg(){const i=new Gt(be,vn("#f2c444",.25,.78));return i.scale.set(.24,.07,.24),i.castShadow=!0,i}function _g(i){const t=i==="fire",e=i==="mark",n=i==="enemy",s=t?"#ff8438":e?"#6ef5e8":n?"#ff5448":i==="bolt"?"#eef4ff":"#fff0b0",r=new Gt(Gr,Xs(s)),a=i==="bolt"||n;return r.scale.set(a?.11:.07,a?.11:.07,t?.42:.72),r}const Fc=new Map;function Dh(i,t="#1c2a28"){const e=t+"|"+i;let n=Fc.get(e);if(!n){const r=document.createElement("canvas");r.width=256,r.height=96;const a=r.getContext("2d");a&&(a.clearRect(0,0,256,96),a.font="700 60px Palatino, 'Songti SC', serif",a.textAlign="center",a.textBaseline="middle",a.lineWidth=10,a.strokeStyle="rgba(250, 245, 232, 0.88)",a.strokeText(i,128,50),a.fillStyle=t,a.fillText(i,128,50)),n=new il(r),n.colorSpace=Ae,Fc.set(e,n)}const s=new nl(new Zr({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.7,.64,1),s}const kc=new Map;function xg(i,t=!0){const e=(t?"1|":"0|")+i;let n=kc.get(e);if(!n){const a=document.createElement("canvas");a.width=192,a.height=192;const o=a.getContext("2d");if(o){o.clearRect(0,0,192,192),o.save(),o.beginPath(),o.arc(96,101,68,0,Math.PI*2),o.fillStyle="rgba(8, 12, 18, 0.52)",o.fill(),o.restore();const h=o.createRadialGradient(82,78,8,96,96,68);t?(h.addColorStop(0,"#2f3542"),h.addColorStop(1,"#161a22")):(h.addColorStop(0,"#2c2926"),h.addColorStop(1,"#1a1816")),o.beginPath(),o.arc(96,96,64,0,Math.PI*2),o.fillStyle=h,o.fill(),o.lineWidth=10,o.strokeStyle=t?"#f3c552":"#8b7d6b",o.stroke(),o.beginPath(),o.arc(96,96,55,0,Math.PI*2),o.lineWidth=2.5,o.strokeStyle=t?"rgba(255, 240, 190, 0.45)":"rgba(200, 185, 165, 0.2)",o.stroke();const u=i.length>=2?72:84;o.font=`800 ${u}px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.lineWidth=10,o.lineJoin="round",o.strokeStyle="rgba(10, 12, 18, 0.9)",o.strokeText(i,96,99),o.fillStyle=t?"#fff4cc":"#c7baa4",o.fillText(i,96,99)}n=new il(a),n.colorSpace=Ae,n.anisotropy=4,kc.set(e,n)}const s=new nl(new Zr({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(1.42,1.42,1),s.renderOrder=10,s}const Lh="duskkeep-meta-v1",Ih=[{id:"hunt",need:0},{id:"heavy",need:4},{id:"rune",need:8}],hl=["harvest","quick","bastion","bounty","march","mender","dawn","ember","cavalry","aegis","heart","lone"],Uh=["noTowers","halfGold","haste","longNights","frailKing","moreBats"];function ka(){return{v:1,cleared:[],stars:{},scores:{},unlockAll:!1,weapon:"hunt",perks:[],mutators:[],commandPost:!1,endless:!1}}function vg(){try{const i=localStorage.getItem(Lh);if(!i)return ka();const t=JSON.parse(i);return{...ka(),...t,v:1,cleared:Array.isArray(t.cleared)?t.cleared.filter(n=>typeof n=="number"):[],stars:t.stars&&typeof t.stars=="object"?t.stars:{},scores:t.scores&&typeof t.scores=="object"?t.scores:{},perks:Array.isArray(t.perks)?t.perks.filter(n=>hl.includes(n)):[],mutators:Array.isArray(t.mutators)?t.mutators.filter(n=>Uh.includes(n)):[],weapon:t.weapon==="heavy"||t.weapon==="rune"||t.weapon==="hunt"?t.weapon:"hunt"}}catch{return ka()}}function Di(i){localStorage.setItem(Lh,JSON.stringify(i))}function Nh(i){return Object.values(i.stars).reduce((t,e)=>t+(e||0),0)}function ul(i,t){if(t.unlockAll)return!0;const e=hl.indexOf(i);return Nh(t)>=e+1}function dl(i,t){if(t.unlockAll)return!0;const e=Ih.find(n=>n.id===i);return!e||e.need===0?!0:t.cleared.some(n=>n>=e.need)}function fl(i){return i.unlockAll||i.cleared.includes(10)}function nr(i,t){return i<=1||t.unlockAll?!0:t.cleared.includes(i-1)}function pl(i){return i.commandPost||i.unlockAll?4:3}function Kn(i,t){if(i==="spear"||t.unlockAll)return!0;const e=i==="crossbow"?1:i==="knight"?3:i==="fire"?5:7;return t.cleared.some(n=>n>=e)}function Bs(i,t){if(t.unlockAll)return!0;const e=i==="house"||i==="mill"?2:i==="tower"?3:i==="wall"?4:6;return t.cleared.some(n=>n>=e)}function Es(i){dl(i.weapon,i)||(i.weapon="hunt");const t=pl(i);i.perks=i.perks.filter(e=>ul(e,i)).slice(0,t),fl(i)||(i.mutators=[]),!i.cleared.includes(10)&&!i.unlockAll&&(i.endless=!1)}const hi={valley:{sky:"#8ecae6",fog:"#b4dfdc",nightSky:"#151f3d",nightFog:"#1b284d",hemiSky:"#cde8ff",hemiGround:"#3b6e56",nightHemiSky:"#6f92e0",nightHemiGround:"#243056",sun:"#fff3d6",moon:"#8eb4f8",treeA:"#68b84c",treeB:"#368649",treeTip:"#88d45c",rock:"#dcd4c0",rockB:"#8f9eae",mountain:"#dfd8c6",mountainDark:"#7e8d9e",cliff:"#9ea39a",cliffDark:"#636c74",snow:"#f7f4ec",trunk:"#6d482e",waterDay:"#3ba4e6",waterNight:"#1f52e0",bank:"#c4b68c",road:"#c49a68",skirtTop:"#2b6c52",skirtRock:"#3d4a58"},meadow:{sky:"#98d2ea",fog:"#c0e4d6",nightSky:"#162040",nightFog:"#1d2b52",hemiSky:"#d8f0ff",hemiGround:"#487f50",nightHemiSky:"#7498e4",nightHemiGround:"#26345a",sun:"#fff4d8",moon:"#92b8fa",treeA:"#74c252",treeB:"#3f924b",treeTip:"#98de66",rock:"#d9decb",rockB:"#889a86",mountain:"#d4d8c4",mountainDark:"#788878",cliff:"#9ea694",cliffDark:"#606c64",snow:"#f8f6ee",trunk:"#6e4c32",waterDay:"#40aee8",waterNight:"#2258e6",bank:"#cbbd8e",road:"#c8a06e",skirtTop:"#367c4e",skirtRock:"#46525c"},hills:{sky:"#b2d8a4",fog:"#cfe2bc",nightSky:"#182240",nightFog:"#202e50",hemiSky:"#edf5d8",hemiGround:"#668240",nightHemiSky:"#7694dc",nightHemiGround:"#283254",sun:"#fff1c8",moon:"#90b2f0",treeA:"#84ba48",treeB:"#4f8636",treeTip:"#aed65e",rock:"#dbd3b8",rockB:"#8d9278",mountain:"#d2ccb0",mountainDark:"#7c806c",cliff:"#b2a88c",cliffDark:"#6d6858",snow:"#f8f4e6",trunk:"#705036",waterDay:"#42a0d8",waterNight:"#2050d6",bank:"#ccb988",road:"#c49c68",skirtTop:"#5a7c38",skirtRock:"#4c5048"},desert:{sky:"#f2c682",fog:"#f2cc96",nightSky:"#1b1c3e",nightFog:"#252652",hemiSky:"#ffe6be",hemiGround:"#c8823c",nightHemiSky:"#7a88d8",nightHemiGround:"#2e284e",sun:"#fff2d4",moon:"#98aaf2",treeA:"#df7e2c",treeB:"#b45820",treeTip:"#f5a23c",rock:"#4a5f78",rockB:"#d98438",mountain:"#d89258",mountainDark:"#7c4838",cliff:"#c46c3e",cliffDark:"#6a3c36",snow:"#f6ead4",trunk:"#82542e",waterDay:"#369ed8",waterNight:"#1f4ad4",bank:"#e0b468",road:"#d8a45c",skirtTop:"#b87430",skirtRock:"#563834"},snow:{sky:"#c2daf2",fog:"#d4e4f4",nightSky:"#14203c",nightFog:"#1c2d52",hemiSky:"#eef5ff",hemiGround:"#7e9cb8",nightHemiSky:"#7aa0e8",nightHemiGround:"#243658",sun:"#f6f9ff",moon:"#9ec2ff",treeA:"#3c7c66",treeB:"#265a4c",treeTip:"#eef6fc",rock:"#c4d2e0",rockB:"#7e94aa",mountain:"#e8eff6",mountainDark:"#7b92aa",cliff:"#8ca0b6",cliffDark:"#4e627a",snow:"#ffffff",trunk:"#524640",waterDay:"#56a8dc",waterNight:"#2458d8",bank:"#d4e2ee",road:"#c2cdd8",skirtTop:"#b8cade",skirtRock:"#46586e"},canyon:{sky:"#e6c49a",fog:"#dcc2a6",nightSky:"#1a1a36",nightFog:"#262448",hemiSky:"#f4e0c4",hemiGround:"#785a46",nightHemiSky:"#7884cc",nightHemiGround:"#2a2444",sun:"#ffe6c0",moon:"#94a6e8",treeA:"#588c56",treeB:"#386440",treeTip:"#78ac68",rock:"#7a685c",rockB:"#544842",mountain:"#967e6a",mountainDark:"#4c3e38",cliff:"#765d4e",cliffDark:"#3e312d",snow:"#eadcc8",trunk:"#5e4230",waterDay:"#3a94c8",waterNight:"#1e48c8",bank:"#b89672",road:"#c2986c",skirtTop:"#6e5646",skirtRock:"#342a28"},swamp:{sky:"#8ea0a6",fog:"#849a94",nightSky:"#141d30",nightFog:"#1a283e",hemiSky:"#cfe0e2",hemiGround:"#405c4a",nightHemiSky:"#6488c4",nightHemiGround:"#1e2e3c",sun:"#e4ecea",moon:"#82a8e0",treeA:"#467654",treeB:"#2c503c",treeTip:"#629468",rock:"#6e7870",rockB:"#4c5850",mountain:"#66746c",mountainDark:"#3e4a44",cliff:"#5e685e",cliffDark:"#343e3a",snow:"#ccd6d2",trunk:"#463e32",waterDay:"#346a64",waterNight:"#1a3c58",bank:"#687860",road:"#988868",skirtTop:"#344c3c",skirtRock:"#2a3434"},isles:{sky:"#82c4ee",fog:"#a6d4ee",nightSky:"#14203e",nightFog:"#1a2c54",hemiSky:"#d8f0ff",hemiGround:"#c8a464",nightHemiSky:"#7098e4",nightHemiGround:"#223254",sun:"#fff3d6",moon:"#92b8fa",treeA:"#58b454",treeB:"#2f8244",treeTip:"#80d266",rock:"#e8dac0",rockB:"#8ea6b8",mountain:"#dfd6c4",mountainDark:"#7e90a0",cliff:"#9ea296",cliffDark:"#5a646e",snow:"#f8f4ea",trunk:"#6e4e34",waterDay:"#2da6e8",waterNight:"#1a52e4",bank:"#e6ce96",road:"#d4b078",skirtTop:"#206ea8",skirtRock:"#243a54"},tomb:{sky:"#9888aa",fog:"#a89ab8",nightSky:"#16142c",nightFog:"#201c40",hemiSky:"#e0d4ee",hemiGround:"#544c68",nightHemiSky:"#7c78cc",nightHemiGround:"#262244",sun:"#f4e6da",moon:"#9ea0f0",treeA:"#585674",treeB:"#3e3c54",treeTip:"#787498",rock:"#9690a4",rockB:"#666074",mountain:"#7c748c",mountainDark:"#484256",cliff:"#8c849c",cliffDark:"#4c465e",snow:"#e8e0ee",trunk:"#443c46",waterDay:"#4868a0",waterNight:"#263c9e",bank:"#7a7288",road:"#b4a89c",skirtTop:"#4a445c",skirtRock:"#302c3e"},capital:{sky:"#e8be7e",fog:"#ebd0a4",nightSky:"#161838",nightFog:"#20244c",hemiSky:"#ffe8c8",hemiGround:"#3e7858",nightHemiSky:"#7690dc",nightHemiGround:"#242e54",sun:"#ffe8be",moon:"#94b4f8",treeA:"#5cb052",treeB:"#307e46",treeTip:"#84ce64",rock:"#dfd6c4",rockB:"#8292a2",mountain:"#d8d0be",mountainDark:"#748292",cliff:"#beb6a4",cliffDark:"#6a6e76",snow:"#f8f4e8",trunk:"#6d482e",waterDay:"#3a9ee0",waterNight:"#1e4ee0",bank:"#ccb888",road:"#cfa874",skirtTop:"#2f6e52",skirtRock:"#3e4858"}};function Pn(i){const t=parseInt(i.slice(1),16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function Dn(i,t,e){const n=Math.max(0,Math.min(1,e));return{r:i.r+(t.r-i.r)*n,g:i.g+(t.g-i.g)*n,b:i.b+(t.b-i.b)*n}}function pe(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i||1e-6)));return n*n*(3-2*n)}function Yn(i,t,e){return 1-pe(t,t+e,i)}const Ba={valley:["#2b7a5e","#246c54","#449e72"],meadow:["#3b8d56","#2f7a4a","#6eb25a"],hills:["#6c9844","#588238","#b2b458"],desert:["#e6a844","#d69436","#f2be5e"],snow:["#e4edf6","#d2e0ee","#f6faff"],canyon:["#9c8268","#826b56","#b89c80"],swamp:["#3f5f4a","#334f3e","#56785e"],isles:["#5ea65a","#488e4e","#d8be82"],tomb:["#544e68","#443f56","#6c6582"],capital:["#327f5e","#276c50","#4ea476"]};function Uo(i,t,e){let n=1e9;for(const s of i.rivers){const r=Th(t,e,s.points);n=Math.min(n,r-s.width)}return n}function No(i,t,e){let n=1e9;for(const s of i.paths){const r=Th(t,e,s.points);r<n&&(n=r)}return n}function zh(i,t,e){if(!i.bridges)return{hit:!1,t:0,b:null};for(const n of i.bridges){const s=n.x2-n.x1,r=n.z2-n.z1,a=s*s+r*r||1;let o=((t-n.x1)*s+(e-n.z1)*r)/a;o=Math.max(0,Math.min(1,o));const l=n.x1+s*o,c=n.z1+r*o;if(Math.hypot(t-l,e-c)<n.w)return{hit:!0,t:o,b:n}}return{hit:!1,t:0,b:null}}function zo(i,t,e){return zh(i,t,e).hit}function Mg(i,t,e){if(!i.islands)return!0;for(const n of i.islands)if(Math.hypot(t-n.x,e-n.z)<n.r)return!0;return zo(i,t,e)}function Oa(i,t,e){let n=0;if(i.id===1){const s=1-pe(-.8,2.2,t),r=Yn(Math.hypot(t+5,e),3.4,2.2);n=s*1.15+r*.35}else if(i.id===2){const s=1-pe(4.2,5.8,Math.abs(e)),r=pe(8.2,10.4,Math.abs(e));n=s*1.2+r*.85}else if(i.id===3){const s=Math.hypot(t+1.2,e-.2),r=Yn(s,10.5,2.4)*.95,a=Yn(s,5.2,2)*1.15;n=r+a}else if(i.id===4){const s=pe(5.2,7.6,-e)*3.1,r=pe(5.2,7.6,e)*3.1,a=(1-pe(-1.5,1.8,t))*1.45;n=Math.max(a,s,r)}else if(i.id===5){const s=(1-pe(-2.4,.8,t))*1.65,r=pe(9.5,13.5,Math.hypot(t-4.5,e-.4))*1.1;if(n=Math.max(s,r),i.ice)for(const a of i.ice){const o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);if(o<1.25){const l=1-pe(.82,1.22,o);n=n*(1-l)-.36*l}}}else if(i.id===6){const s=(1-pe(.6,2.4,t))*1.65,r=pe(5.4,7.2,t)*1.45;n=s+r}else if(i.id===7){const s=Yn(Math.hypot(t+1.5,e),4.6,2.6)*1.2,r=(Math.sin(t*.28)*Math.cos(e*.28)>.15?.55:.1)*pe(6.5,10.5,Math.hypot(t+1.5,e));n=Math.max(.15,s+r)}else if(i.id===8){let s=-1.05;for(let r=0;r<(i.islands?.length??0);r++){const a=i.islands[r],o=Math.hypot(t-a.x,e-a.z),l=r===0?1.55:1.05,c=Yn(o,a.r*.72,a.r*.38),h=-1.05+(l+1.05)*c;h>s&&(s=h)}n=s}else if(i.id===9){const s=Math.max(Math.abs(t),Math.abs(e))*.75+Math.hypot(t,e)*.25,r=Yn(s,10.2,1.8)*.95,a=Yn(s,6.2,1.6)*.95,o=Yn(s,2.9,1.3)*.95;n=r+a+o}else if(i.id===10){const s=(1-pe(4.6,6.8,t))*1.35,r=(1-pe(-1.4,1,t))*1.45,a=pe(5.5,8.2,-e)*(1-pe(3.5,6.5,t))*.65;n=s+r+a}if(i.id!==8)for(const s of i.hills){const r=Math.hypot(t-s.x,e-s.z);if(r<s.r){const a=1-r/s.r;n+=s.h*a*a*.85}}return n}function Bc(i,t,e){const n=zh(i,t,e);if(n.hit&&n.b){const r=Oa(i,n.b.x1,n.b.z1),a=Oa(i,n.b.x2,n.b.z2);return r+(a-r)*n.t+Math.sin(n.t*Math.PI)*.16}let s=Oa(i,t,e);if(i.rivers.length){const r=Uo(i,t,e);if(r<1.1){const a=i.id===6,o=a?-2.35:-.58,l=1-pe(-.35,a?1.05:.75,r);s=s*(1-l)+o*l}}if(i.id===4){const r=No(i,t,e);if(r<2.2){const a=(1-pe(-1.5,1.8,t))*1.45,o=1-pe(1.1,2.2,r);s=s*(1-o)+a*o}}return s}function ml(i){const t=hi[i.biome],e=Pn(Ba[i.biome][0]),n=Pn(Ba[i.biome][1]),s=Pn(Ba[i.biome][2]),r=Pn(t.cliff),a=Pn(t.cliffDark),o=Pn(i.biome==="snow"?"#7ea8c8":i.biome==="swamp"?"#223634":i.biome==="canyon"?"#263040":"#1c629c"),l=Pn(t.bank),c=Pn(t.road),h=Dn(c,e,.32),u=Pn("#cfe8fa"),f=i.pads.filter(x=>x.kind!=="wall").map(x=>({x:x.x,z:x.z,h:Bc(i,x.x,x.z),r:x.kind==="castle"?2.4:1.45})),m=(x,p)=>{let d=Bc(i,x,p);for(const y of f){const v=Math.hypot(x-y.x,p-y.z);if(v<y.r+1.1){const g=1-pe(y.r,y.r+1.1,v);d=d*(1-g)+y.h*g}}return d},_=(x,p)=>{const y=(m(x+.45,p)-m(x-.45,p))/.9,v=(m(x,p+.45)-m(x,p-.45))/(2*.45);return Math.hypot(y,v)};return{height:m,slope:_,water(x,p){return i.islands&&!Mg(i,x,p)?!0:!i.rivers.length||zo(i,x,p)?!1:Uo(i,x,p)<0},road(x,p){return No(i,x,p)<1.05},ice(x,p){if(!i.ice)return!1;for(const d of i.ice){const y=(x-d.x)/d.rx,v=(p-d.z)/d.rz;if(y*y+v*v<1)return!0}return!1},rgb(x,p){const d=m(x,p),y=_(x,p);if(this.water(x,p)&&d<-.05)return o;if(this.ice(x,p)&&d<.05)return u;const v=Math.sin(x*.42+p*.27)*.5+Math.cos(x*.21-p*.51)*.35+Math.sin(x*.93+p*.77)*.15;let g=Dn(e,n,(v+1)*.42);if(d>.65&&(g=Dn(g,s,Math.min(.85,(d-.65)/2.2))),i.islands&&d<.42&&d>=-.08)g=Dn(l,g,pe(-.04,.42,d));else if(i.rivers.length&&!zo(i,x,p)){const E=Uo(i,x,p);E>=0&&E<.65&&(g=Dn(l,g,E/.65))}const C=No(i,x,p),T=C<1.38&&!this.water(x,p);if(T)if(C<.92){const E=Math.sin(x*3.1)*Math.cos(p*2.9)*.06;g=Dn(c,h,.12+Math.max(0,E))}else g=Dn(h,g,(C-.92)/.46);if(!T&&y>.34){const E=pe(.34,.68,y),R=.5+.5*Math.sin(d*3.6+x*.3),S=Dn(a,r,.35+R*.65);g=Dn(g,S,E)}return g}}}const yg={hunt:{reload:.5,dmg:9,range:8.6,speed:7.35,cd:7.2},heavy:{reload:.9,dmg:20,range:9.5,speed:6.55,cd:8},rune:{reload:.62,dmg:10,range:8.3,speed:7.05,cd:7.5}},bg={spear:{hp:34,dmg:7,range:1.55,reload:.68,speed:3.35,r:.32},crossbow:{hp:22,dmg:11,range:7.6,reload:1.1,speed:3.15,r:.3},knight:{hp:74,dmg:15,range:1.7,reload:.8,speed:5.5,r:.42},fire:{hp:22,dmg:8,range:7.1,reload:1.22,speed:3.05,r:.3},golem:{hp:250,dmg:26,range:2.25,reload:1.3,speed:2.15,r:.72}},Sg={barrel:{hp:22,dmg:5,range:1.25,reload:.88,speed:1.7,r:.34,aggro:2.7},thrower:{hp:16,dmg:6,range:6.3,reload:1.4,speed:1.58,r:.3,aggro:6.3},bat:{hp:14,dmg:6,range:1.2,reload:.72,speed:3.3,r:.28,aggro:2.4,flying:!0},siege:{hp:100,dmg:18,range:6.5,reload:1.8,speed:1.1,r:.58,aggro:6.5,siege:!0,elite:!0},troll:{hp:175,dmg:14,range:1.7,reload:1.12,speed:1.3,r:.55,aggro:2.3,elite:!0},slime:{hp:40,dmg:7,range:1.3,reload:.95,speed:1.4,r:.42,aggro:2.2},slimelet:{hp:13,dmg:4,range:1.05,reload:.68,speed:1.85,r:.26,aggro:2},necro:{hp:48,dmg:8,range:7,reload:1.6,speed:1.2,r:.34,aggro:7},boss:{hp:800,dmg:22,range:2.2,reload:1.05,speed:1.32,r:1.05,aggro:3.2,elite:!0}};function Ha(){return{id:0,side:"enemy",kind:"barrel",unit:null,x:0,z:0,hp:1,max:1,r:.3,fx:1,fz:0,flying:!1,alive:!0,flash:0,swing:0,speed:1,reload:1,cd:0,dmg:1,range:1,aoe:0,pathId:"",pi:0,follow:!1,homeX:0,homeZ:0,padId:"",burn:0,marked:0,knock:0,kx:0,kz:0,poise:0,special:2,charge:0,bossPhase:1,bossName:"",phases:1,siege:!1,elite:!1,wobble:Math.random(),moving:!1,aggro:3,struck:[]}}class gl{state;level;opts;terrain;perks;mut;rng;hpScale;dmgScale;nextId=1;queue=[];phaseT=0;tut=0;goldNag=0;aegis=!1;commandPost;focusId=null;grazed=new Set;constructor(t){this.opts=t,this.level=t.level,this.terrain=ml(t.level),this.perks=new Set(t.perks),this.mut=new Set(t.mutators),this.rng=jr(t.level.seed*997+13),this.hpScale=1+(t.level.id-1)*.04,this.dmgScale=1+(t.level.id-1)*.028,this.commandPost=!1;const e=yg[t.weapon],n=this.mut.has("frailKing")?56:112,s=t.level.pads.find(f=>f.kind==="castle"),r=s?.x??t.level.castle.x,a=s?.z??t.level.castle.z,o=t.level.pads.filter(f=>!(f.kind==="tower"&&this.mut.has("noTowers")||(f.kind==="mill"||f.kind==="field")&&!t.millOpen||f.hero&&!t.hasGolem)),l=Ha();l.side="ally",l.kind="king",l.hp=n,l.max=n,l.speed=e.speed,l.dmg=e.dmg,l.range=e.range,l.reload=e.reload,l.r=.45,l.x=r+2.55,l.z=a+1.45,l.fx=1,l.fz=0;let c=t.level.startGold;this.mut.has("halfGold")&&(c=Math.max(4,Math.round(c*.5)));const h=t.endless?0:t.level.nights+(this.mut.has("longNights")?2:0);this.state={phase:"day",light:0,gold:c,night:1,nightTotal:h,endless:t.endless,king:l,actors:[],buildings:[],coins:[],shots:[],floats:[],previews:[],hold:null,focusPad:null,actions:[],arm:0,banner:null,bannerT:0,result:null,events:[],skillCd:0,skillMax:e.cd,kingDown:0,invuln:0,shake:0,boss:null,econLost:!1,castleMin:1,canBank:!1,wheat:!1,meleeAlt:!1,rangedAlt:!1,weapon:t.weapon};const u=this.makeBuilding(o.find(f=>f.kind==="castle")??{id:"c",kind:"castle",x:r,z:a,rot:0,len:2.4,cost:0},1,null,null,0);this.state.buildings.push(u),this.refreshPreview()}has(t){return this.perks.has(t)}consumeEvents(){const t=this.state.events;return this.state.events=[],t}grant(t){this.state.gold+=t}teleport(t,e){this.state.king.x=t,this.state.king.z=e,this.state.king.alive=!0,this.state.king.hp=this.state.king.max}forceNight(){this.state.phase==="day"&&this.beginDusk()}buildAll(){this.grant(240);for(let t=0;t<4;t++)for(const e of this.levelPads()){const n=this.actionsFor(e.id);if(!n.length)continue;const s=n[0];this.state.gold>=s.cost&&this.apply(e.id,s)}}dress(){this.grant(80);for(const e of this.levelPads()){if(e.kind==="castle")continue;const n=this.actionsFor(e.id);n[0]&&(this.state.gold<n[0].cost&&this.grant(n[0].cost),this.apply(e.id,n[0]))}const t=this.state.buildings.find(e=>e.kind==="wall");if(t){let e=0;for(const n of this.state.actors)n.side==="ally"&&(n.x=t.x-1.3,n.z=t.z-1.4+e*.72,n.homeX=n.x,n.homeZ=n.z,n.follow=!1,e++)}this.state.king.x=(t?.x??this.state.king.x)-1.6,this.state.king.z=(t?.z??0)+2.1,this.state.king.fx=1,this.state.king.fz=0,this.state.gold=6,this.state.banner=null,this.tut=9}suggest(){let t=null;for(const e of this.levelPads())this.actionsFor(e.id).forEach((s,r)=>{if(s.cost>this.state.gold)return;const a=this.scoreAction(e.kind,s,e.hero??!1);(!t||a>t.score)&&(t={padId:e.id,x:e.x,z:e.z,index:r,score:a})});return t}step(t,e){const n=this.state;if(n.bannerT=Math.max(0,n.bannerT-t),n.shake=Math.max(0,n.shake-t),n.skillCd=Math.max(0,n.skillCd-t),n.invuln=Math.max(0,n.invuln-t),this.goldNag=Math.max(0,this.goldNag-t),n.phase==="win"||n.phase==="lose"){this.decay(t),this.fadeLight(t);return}if(e.swapMelee&&(n.meleeAlt=!n.meleeAlt),e.swapRanged&&(n.rangedAlt=!n.rangedAlt),e.bank&&n.canBank){this.win();return}(n.phase==="dusk"||n.phase==="dawn")&&(this.phaseT-=t,this.phaseT<=0&&(n.phase==="dusk"?this.beginNight():this.finishDawn())),this.fadeLight(t),this.updateKing(t,e),this.updateBuild(t,e),e.skill&&this.trySkill(),e.rally?this.toggleGroup(1):e.group&&this.toggleGroup(e.group),n.phase==="night"&&this.updateSpawns(t),this.updateActors(t),this.updateDefenses(t),this.updateShots(t),this.updateCoins(t),this.decay(t),this.separate(),n.wheat=n.buildings.some(r=>r.kind==="mill"&&r.alive&&r.tier>=1),n.canBank=this.opts.endless&&n.phase==="day"&&n.night>this.level.nights,this.syncBoss(),n.phase==="night"&&this.queue.every(r=>r.left<=0)&&!n.actors.some(r=>r.alive&&r.side==="enemy")&&this.beginDawn();const s=this.castle();s&&s.hp<=0&&this.lose()}actionsFor(t){const e=this.levelPads().find(s=>s.id===t);if(!e||this.state.phase!=="day")return[];const n=this.building(t);if(e.kind==="castle")return this.castleActions(n);if(e.kind==="house")return this.tierActions(n,2,4,"house","house-a","house-b",this.opts.houseBranch);if(e.kind==="field")return n?[]:[{cost:1,key:"field",branch:null,unit:null,count:0,mode:"build"}];if(e.kind==="mill")return this.tierActions(n,3,5,"mill","mill-a","mill-b",this.opts.houseBranch);if(e.kind==="wall"){const s=e.cost||4;return this.tierActions(n,s,4,"wall","wall-a","wall-b",this.opts.wallBranch)}return e.kind==="tower"?this.tierActions(n,3,5,"tower","tower-a","tower-b",this.opts.towerBranch):e.kind==="barracks"?this.barracksActions(e.hero??!1,e.cost||(e.hero?5:4),n):[]}scoreAction(t,e,n){const s=this.state.buildings.filter(a=>a.alive),r=a=>s.some(o=>o.kind===a);if(e.mode==="build"){if(t==="tower")return r("tower")?40:100;if(t==="wall")return r("wall")?55:92;if(t==="barracks"&&n)return 84;if(t==="barracks")return r("barracks")?48:78;if(t==="house")return s.filter(a=>a.kind==="house").length>=2?24:70;if(t==="mill")return r("mill")?10:64;if(t==="field")return r("mill")?46:18;if(t==="castle")return 36}return t==="tower"&&e.key==="tower-b"?62:t==="tower"?50:t==="wall"?44:t==="barracks"?42:t==="castle"?34:t==="mill"||t==="house"?30:12}tierActions(t,e,n,s,r,a,o){return t?t.tier>=2||!o?[]:[{cost:n,key:r,branch:"a",unit:null,count:0,mode:"upgrade"},{cost:n,key:a,branch:"b",unit:null,count:0,mode:"upgrade"}]:[{cost:e,key:s,branch:null,unit:null,count:0,mode:"build"}]}castleActions(t){return t?t.tier===1&&this.opts.castleBranch?[{cost:6,key:"castle-a",branch:"a",unit:null,count:0,mode:"upgrade"},{cost:6,key:"castle-b",branch:"b",unit:null,count:0,mode:"upgrade"}]:t.tier===2?[{cost:12,key:"castle-3",branch:t.branch,unit:null,count:0,mode:"upgrade"}]:[]:[]}barracksActions(t,e,n){if(!n){if(t)return[{cost:e,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"},{cost:e,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"}];if(this.opts.unlockAll){const l=[{cost:4,key:"unit-spear",branch:"a",unit:"spear",count:4,mode:"build"}];return this.opts.hasCross&&l.push({cost:4,key:"unit-crossbow",branch:"b",unit:"crossbow",count:4,mode:"build"}),this.opts.hasKnight&&l.push({cost:4,key:"unit-knight",branch:"a",unit:"knight",count:4,mode:"build"}),this.opts.hasFire&&l.push({cost:4,key:"unit-fire",branch:"b",unit:"fire",count:4,mode:"build"}),this.opts.hasGolem&&(l.push({cost:5,key:"golem-a",branch:"a",unit:"golem",count:1,mode:"build"}),l.push({cost:5,key:"golem-b",branch:"b",unit:"golem",count:1,mode:"build"})),l}const r=this.meleeUnit(),a=this.rangedUnit(),o=[this.unitAction(r,"a")];return a&&o.push(this.unitAction(a,"b")),o}if(n.unit==="golem")return n.tier>=2?[]:[{cost:6,key:"golem-3",branch:n.branch,unit:"golem",count:1,mode:"upgrade"}];if(n.count>=12)return[];const s=n.count+4;return[{cost:n.count===4?5:6,key:"reinforce",branch:n.branch,unit:n.unit,count:s,mode:"upgrade"}]}unitAction(t,e){return{cost:4,key:"unit-"+t,branch:e,unit:t,count:4,mode:"build"}}meleeUnit(){return this.opts.hasKnight&&this.state.meleeAlt?"spear":this.opts.hasKnight?"knight":"spear"}rangedUnit(){return!this.opts.hasCross&&!this.opts.hasFire?null:this.opts.hasFire&&this.opts.hasCross&&this.state.rangedAlt?"crossbow":this.opts.hasFire?"fire":this.opts.hasCross?"crossbow":null}updateKing(t,e){const n=this.state.king;if(n.flash=Math.max(0,n.flash-t),n.swing=Math.max(0,n.swing-t),n.cd=Math.max(0,n.cd-t),!n.alive){if(this.state.kingDown=Math.max(0,this.state.kingDown-t),this.state.kingDown<=0){const l=this.castle();n.alive=!0,n.hp=n.max*.7,n.x=(l?.x??0)+2.1,n.z=(l?.z??0)+1.2,this.state.invuln=1.6,n.fx=1,n.fz=0}return}const s=e.moveX,r=e.moveZ,a=Math.hypot(s,r)>.08;if(a){const l=this.speedOf(n);n.x+=s*l*t,n.z+=r*l*t,n.fx=s,n.fz=r,n.moving=!0}else n.moving=!1;this.clamp(n);const o=this.castle();if(o&&this.state.phase==="day"&&Math.hypot(n.x-o.x,n.z-o.z)<3.8&&n.hp<n.max&&(n.hp=Math.min(n.max,n.hp+14*t)),n.cd<=0&&(this.state.phase==="night"||this.state.phase==="dusk")){const l=this.nearestFoe(n.x,n.z,this.rangeOf(n));if(l){if(!a){const u=Math.hypot(l.x-n.x,l.z-n.z)||1;n.fx=(l.x-n.x)/u,n.fz=(l.z-n.z)/u}const c=this.has("lone")&&!this.state.actors.some(u=>u.alive&&u.side==="ally"&&u.follow),h=n.dmg*(c?1.35:1);this.fire({x:n.x,z:n.z,y:1.15,tx:l.x,tz:l.z,ty:l.flying?1.5:.7,dmg:h,targetId:l.id,side:"ally",kind:this.state.weapon==="heavy"?"bolt":this.state.weapon==="rune"?"rune":"arrow",aoe:0,burn:0,bounce:this.state.weapon==="rune"?2:0,pierce:this.state.weapon==="heavy"?1:0,speed:18}),n.cd=n.reload*(this.has("quick")?.83:1)*(this.watch(n.x,n.z)?.88:1),n.swing=.22,this.state.events.push({t:"shoot",x:n.x,z:n.z})}}}trySkill(){const t=this.state.king;if(!t.alive||this.state.skillCd>0||this.state.phase==="win"||this.state.phase==="lose"||this.state.phase==="day")return;const e=this.state.weapon==="hunt"?4.3:2.5;if(t.x+=t.fx*e,t.z+=t.fz*e,this.clamp(t),this.state.weapon==="hunt")for(let n=0;n<7;n++){const s=n/7*Math.PI*2;this.fire({x:t.x,z:t.z,y:1.4,tx:t.x+Math.cos(s)*2.4,tz:t.z+Math.sin(s)*2.4,ty:.2,dmg:t.dmg*.75,targetId:0,side:"ally",kind:"arrow",aoe:.85,burn:0,bounce:0,pierce:0,speed:14+n%3})}else if(this.state.weapon==="heavy"){const n=t.x+t.fx*12,s=t.z+t.fz*12;for(const r of this.foes())bi(r.x,r.z,t.x,t.z,n,s).d<.9&&this.hurtActor(r,t.dmg*1.55);this.fire({x:t.x,z:t.z,y:1.1,tx:n,tz:s,ty:.8,dmg:0,targetId:0,side:"ally",kind:"bolt",aoe:0,burn:0,bounce:0,pierce:0,speed:28})}else{const n=this.foes().map(s=>({foe:s,d:Math.hypot(s.x-t.x,s.z-t.z)})).filter(s=>s.d<11).sort((s,r)=>s.d-r.d).slice(0,3);for(const s of n)s.foe.marked=6.5,this.fire({x:t.x,z:t.z,y:1.2,tx:s.foe.x,tz:s.foe.z,ty:1,dmg:0,targetId:s.foe.id,side:"ally",kind:"mark",aoe:0,burn:0,bounce:0,pierce:0,speed:20})}this.state.skillCd=this.state.skillMax,this.state.events.push({t:"skill",x:t.x,z:t.z})}updateBuild(t,e){const n=this.state;if(n.phase!=="day"){n.hold=null,n.focusPad=null,n.actions=[];return}const s=this.findPad();s?.id!==this.focusId&&(this.focusId=s?.id??null,n.arm=0),n.focusPad=s?.id??null,n.actions=s?this.actionsFor(s.id):[],e.choiceHold>=0&&e.choiceHold<n.actions.length&&(n.arm=e.choiceHold);const r=n.buildings.some(l=>l.kind!=="castle");this.opts.tutorial&&n.night===1&&(this.tut===0?(this.say("tut-move"),this.tut=1):this.tut===1&&s&&n.bannerT<=0?(this.say("tut-build"),this.tut=2):this.tut===2&&r&&n.bannerT<=0&&(this.say("tut-night"),this.tut=3));let a=-1;if(e.choiceHold>=0&&n.actions[e.choiceHold]?a=e.choiceHold:(e.space||e.buildButton)&&n.actions.length&&(a=Na(n.arm,0,n.actions.length-1)),a>=0&&s){const l=n.actions[a];if(n.gold<l.cost)n.hold=null,this.goldNag<=0&&(this.say("no-gold"),n.shake=.28,this.goldNag=1.1);else{const c=n.hold&&n.hold.mode==="build"?n.hold.p:0,h=Math.min(1,c+t/.62);n.hold={mode:"build",p:h,x:s.x,z:s.z},h>=1&&(this.apply(s.id,l),n.hold=null)}return}if(e.nightButton||e.space&&n.actions.length===0){const l=n.hold&&n.hold.mode==="night"?n.hold.p:0,c=Math.min(1,l+t/.48);n.hold={mode:"night",p:c,x:n.king.x,z:n.king.z},c>=1&&(n.hold=null,this.beginDusk());return}n.hold=null}apply(t,e){const n=this.levelPads().find(r=>r.id===t);if(!n||this.state.gold<e.cost)return;this.state.gold-=e.cost;let s=this.building(t);if(!s)s=this.makeBuilding(n,1,e.branch,e.unit,e.count),this.state.buildings.push(s);else{s.tier+=1,e.branch&&(s.branch=e.branch),e.unit&&(s.unit=e.unit),e.count&&(s.count=e.count);const r=s.max;s.max=this.maxHp(s),s.hp=Math.min(s.max,s.hp+(s.max-r)),s.pop=0}s.kind==="castle"&&s.branch==="b"&&(this.commandPost=!0),s.kind==="barracks"&&this.refill(s),s.pop=0,this.state.events.push({t:"build",x:n.x,z:n.z})}beginDusk(){this.state.phase==="day"&&(this.state.phase="dusk",this.phaseT=2.05,this.state.hold=null,this.state.events.push({t:"night",x:this.state.king.x,z:this.state.king.z}))}beginNight(){this.state.phase="night",this.aegis=this.has("aegis"),this.say("night",{n:this.state.night}),this.queue=this.waveFor(this.state.night).map(t=>({type:t.type,path:t.path,left:t.count,every:Math.max(.35,t.gap),t:t.delay,boss:t.boss}))}beginDawn(){if(this.state.phase==="night"){if(this.state.phase="dawn",this.phaseT=2.15,this.has("mender"))for(const t of this.state.buildings)t.alive&&(t.hp=Math.min(t.max,t.hp+t.max*.2));for(const t of this.state.buildings){const e=t.kind==="house"||t.kind==="mill"||t.kind==="field",n=t.hp<t.max-.75;if(!t.alive)t.alive=!0,t.hp=t.max,t.pop=0;else if(e&&n)t.hp=t.max;else if(e){let s=this.income(t);s>0&&this.has("harvest")&&(s+=1),this.mut.has("halfGold")&&(s=Math.round(s*.5)),s>0&&(this.dropCoin(t.x,t.z,s),this.float(t.x,t.z,"+"+s))}else t.hp=t.max}if(this.has("dawn")){const t=this.mut.has("halfGold")?1:2,e=this.castle();e&&(this.dropCoin(e.x+1.4,e.z+.4,t),this.float(e.x,e.z,"+"+t))}for(const t of this.state.buildings)t.kind==="barracks"&&t.alive&&this.refill(t);this.say("dawn"),this.state.events.push({t:"dawn",x:this.state.king.x,z:this.state.king.z})}}finishDawn(){if(this.state.endless||this.state.night<this.state.nightTotal){this.state.night+=1,this.state.phase="day",this.refreshPreview();return}this.win()}win(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="win",this.state.result=this.makeResult(!0),this.say("win"),this.state.events.push({t:"win",x:this.state.king.x,z:this.state.king.z}))}lose(){this.state.phase==="win"||this.state.phase==="lose"||(this.state.phase="lose",this.state.result=this.makeResult(!1),this.say("lose"),this.state.events.push({t:"lose",x:this.castle()?.x??0,z:this.castle()?.z??0}))}makeResult(t){const e=1+this.opts.mutators.length*.5,n=t?1+(this.state.castleMin>=.7?1:0)+(this.state.econLost?0:1):0,s=Math.round((t?n*120:Math.max(0,this.state.night-1)*25)*e+this.state.gold);return{win:t,stars:n,score:s,nights:t?this.state.night:Math.max(0,this.state.night-1),gold:this.state.gold,econLost:this.state.econLost,castleRatio:this.state.castleMin,commandPost:this.commandPost}}updateSpawns(t){for(const e of this.queue){if(e.left<=0||(e.t-=t,e.t>0))continue;if(this.foes().length>=74&&e.type!=="boss"){e.t=.35;continue}const n=this.level.paths.find(r=>r.id===e.path)??this.level.paths[0],s=n.points[0];this.spawnEnemy(e.type,n.id,0,s.x,s.z,e.boss??null),e.left-=1,e.t+=e.every}}updateActors(t){const e=this.state.actors.length;for(let n=0;n<e;n++){const s=this.state.actors[n];if(s.alive){if(s.flash=Math.max(0,s.flash-t),s.swing=Math.max(0,s.swing-t),s.cd=Math.max(0,s.cd-t),s.marked=Math.max(0,s.marked-t),s.poise=Math.max(0,s.poise-t),s.burn>0&&(s.burn-=t,s.hp-=3.1*t,s.hp<=0)){this.killActor(s);continue}s.side==="ally"?this.updateAlly(s,t):this.updateFoe(s,t)}}this.state.actors=this.state.actors.filter(n=>n.alive)}updateAlly(t,e){const n=this.speedOf(t);if(t.charge>0){t.charge-=e,t.x+=t.fx*n*2.8*e,t.z+=t.fz*n*2.8*e,t.moving=!0;for(const l of this.foes())if(!t.struck.includes(l.id)&&Math.hypot(l.x-t.x,l.z-t.z)<t.r+l.r+.15){t.struck.push(l.id);const c=this.has("cavalry")?2.5:1.65;this.hurtActor(l,t.dmg*c),l.knock=Math.max(l.knock,.2),l.kx=t.fx*7,l.kz=t.fz*7}return}t.special-=e;const s=this.nearestFoe(t.x,t.z,t.follow?7.2:t.range+3.4),r=s?Math.hypot(s.x-t.x,s.z-t.z):99;if(t.unit==="golem"&&t.special<=0&&s&&r<t.aoe+.3){for(const l of this.foes())Math.hypot(l.x-t.x,l.z-t.z)<=t.aoe&&this.hurtActor(l,t.dmg*1.15);t.special=4.1,t.swing=.35,this.state.shake=Math.max(this.state.shake,.22),this.state.events.push({t:"slam",x:t.x,z:t.z})}if(t.unit==="knight"&&t.special<=0&&s&&r<6.4&&r>1.5){const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l,t.struck=[],t.charge=.36,t.special=5;return}let a=t.homeX,o=t.homeZ;if(t.follow){const l=this.slot(t);a=l.x,o=l.z}if(s&&r<=t.range+.05){t.cd<=0&&this.allyStrike(t,s),t.moving=!1;const l=r||1;t.fx=(s.x-t.x)/l,t.fz=(s.z-t.z)/l}else s&&(t.follow||Math.hypot(t.x-t.homeX,t.z-t.homeZ)<4.1)?this.move(t,s.x,s.z,n,e):this.move(t,a,o,n,e)}allyStrike(t,e){if(t.cd=t.reload*(this.watch(t.x,t.z)?.88:1),t.swing=.18,t.unit==="spear"||t.unit==="knight"||t.unit==="golem"){const s=(t.unit==="golem",t.dmg);if(this.hurtActor(e,s),t.unit==="spear"&&e.poise<=0){const r=Math.hypot(e.x-t.x,e.z-t.z)||1;e.knock=.16,e.kx=(e.x-t.x)/r*6.5,e.kz=(e.z-t.z)/r*6.5,e.poise=2}if(t.unit==="golem")for(const r of this.foes())r!==e&&Math.hypot(r.x-t.x,r.z-t.z)<1.25&&this.hurtActor(r,t.dmg*.45);this.state.events.push({t:"hit",x:e.x,z:e.z});return}const n=t.unit==="fire";this.fire({x:t.x,z:t.z,y:.85,tx:e.x,tz:e.z,ty:e.flying?1.45:.6,dmg:t.dmg,targetId:e.id,side:"ally",kind:n?"fire":"bolt",aoe:n?1.65:0,burn:n?this.has("ember")?4.4:2.2:0,bounce:0,pierce:0,speed:16}),this.state.events.push({t:"shoot",x:t.x,z:t.z})}updateFoe(t,e){if(t.kind==="boss"&&this.updateBoss(t,e),t.kind==="necro"&&(t.special-=e,t.special<=0&&(this.spawnEnemy("barrel",t.pathId,t.pi,t.x+.35,t.z+.2,null),t.special=5.6)),t.knock>0){t.knock-=e,t.x+=t.kx*e,t.z+=t.kz*e,t.kind==="boss"&&this.bossTouch(t);return}if(t.cd=Math.max(0,t.cd-e),t.flying){this.updateBat(t,e);return}const n=this.speedOf(t),s=this.level.paths.find(u=>u.id===t.pathId)??this.level.paths[0],r=this.wallOnRoute(t,s.points);if(t.siege&&r&&Math.hypot(r.x-t.x,r.z-t.z)<t.range+.4){this.strikeBuilding(t,r);return}if(r&&this.touchWall(t,r)){this.strikeBuilding(t,r),r.branch==="b"&&r.alive&&t.range<2.2&&this.hurtActor(t,7);return}const a=this.castle(),o=this.nearestPrey(t),l=t.pi>=s.points.length?{x:a?.x??0,z:a?.z??0}:s.points[t.pi],c=Math.hypot(t.x-l.x,t.z-l.z);if(o&&c<6.2){Math.hypot(o.x-t.x,o.z-t.z)<=t.range+o.r*.2?this.strikeActor(t,o):this.move(t,o.x,o.z,n,e);return}if(t.pi>=s.points.length&&a){Math.hypot(a.x-t.x,a.z-t.z)<=t.range+1.3?this.strikeBuilding(t,a):this.move(t,a.x,a.z,n,e);return}this.move(t,l.x,l.z,n,e)<.42&&t.pi<s.points.length&&(t.pi+=1)}updateBat(t,e){const n=this.nearestPrey(t),s=this.nearestLiveBuilding(t.x,t.z),r=n&&Math.hypot(n.x-t.x,n.z-t.z)<4.2?n:s?{x:s.x,z:s.z}:null;if(!r)return;const a=Math.hypot(r.x-t.x,r.z-t.z);n&&a<=t.range+.2&&r===n?this.strikeActor(t,n):s&&a<=t.range+.8&&!n?this.strikeBuilding(t,s):this.move(t,r.x,r.z,this.speedOf(t),e)}updateBoss(t,e){const n=t.hp/t.max,s=t.phases>=3?n<=.33?3:n<=.66?2:1:n<=.45?2:1;if(s!==t.bossPhase&&(t.bossPhase=s,this.say("boss-"+s,{name:t.bossName}),this.state.events.push({t:"skill",x:t.x,z:t.z})),t.special-=e,!(t.special>0))if(t.bossPhase<=1){for(let r=0;r<3;r++)this.spawnEnemy("barrel",t.pathId,t.pi,t.x+(r-1)*.45,t.z,null);t.special=7.2}else if(t.bossPhase===2)t.knock=.42,t.kx=t.fx*8,t.kz=t.fz*8,this.grazed.clear(),t.special=5.2,this.state.events.push({t:"slam",x:t.x,z:t.z});else{for(const a of this.troops())Math.hypot(a.x-t.x,a.z-t.z)<3.3&&this.hurtActor(a,t.dmg*.8);const r=this.castle();r&&Math.hypot(r.x-t.x,r.z-t.z)<3.6&&this.hurtBuilding(r,t.dmg),this.spawnEnemy("bat",t.pathId,t.pi,t.x,t.z,null),this.spawnEnemy("bat",t.pathId,t.pi,t.x+.5,t.z,null),t.special=4,this.state.shake=.3,this.state.events.push({t:"boom",x:t.x,z:t.z})}}bossTouch(t){for(const e of this.state.buildings){if(!e.alive)continue;const n=e.kind==="wall"?1.3:1.6;this.grazed.has(e.padId)||Math.hypot(e.x-t.x,e.z-t.z)<n&&(this.grazed.add(e.padId),this.hurtBuilding(e,t.dmg*.5))}}updateDefenses(t){if(!(this.state.phase!=="night"&&this.state.phase!=="dusk")){for(const e of this.state.buildings)if(e.alive){if(e.cd=Math.max(0,e.cd-t),e.kind==="tower"){const n=this.towerStats(e);if(e.cd>0)continue;const s=this.towerTarget(e.x,e.z,n.range,n.mode);if(!s)continue;this.fire({x:e.x,z:e.z,y:2.1,tx:s.x,tz:s.z,ty:s.flying?1.5:.7,dmg:n.dmg,targetId:s.id,side:"ally",kind:"bolt",aoe:0,burn:0,bounce:0,pierce:0,speed:20}),e.cd=n.reload,this.state.events.push({t:"shoot",x:e.x,z:e.z})}if(e.kind==="castle"&&e.tier>=2){if(e.cd>0)continue;const n=this.hill(e.x,e.z)?12.2:10.4,s=this.nearestFoe(e.x,e.z,n);if(!s)continue;this.fire({x:e.x,z:e.z,y:2.4,tx:s.x,tz:s.z,ty:s.flying?1.5:.8,dmg:e.tier>=3?18:14,targetId:s.id,side:"ally",kind:"ball",aoe:0,burn:0,bounce:0,pierce:0,speed:17}),e.cd=e.tier>=3?.85:1.25}}}}updateShots(t){for(const e of this.state.shots){if(e.gone)continue;if(e.targetId){const l=this.actorById(e.targetId);l&&l.alive&&(e.tx+=(l.x-e.tx)*.45,e.tz+=(l.z-e.tz)*.45)}const n=e.tx-e.x,s=e.tz-e.z,r=e.ty-e.y,a=Math.hypot(n,s,r)||1e-4,o=e.speed*t;o>=a?(e.x=e.tx,e.z=e.tz,e.y=e.ty,this.impact(e),e.gone=!0):(e.x+=n/a*o,e.z+=s/a*o,e.y+=r/a*o)}this.state.shots.length>100&&this.state.shots.splice(0,this.state.shots.length-80),this.state.shots=this.state.shots.filter(e=>!e.gone)}impact(t){if(t.dmg<=0&&t.kind!=="fire")return;if(t.side==="ally"){const s=t.targetId?this.actorById(t.targetId):void 0;if(t.aoe>0){for(const r of this.foes())Math.hypot(r.x-t.x,r.z-t.z)<=t.aoe&&(this.hurtActor(r,t.dmg),t.burn>0&&(r.burn=Math.max(r.burn,t.burn)));this.state.events.push({t:"boom",x:t.x,z:t.z})}else if(s&&s.alive){if(this.hurtActor(s,t.dmg),t.burn>0&&(s.burn=Math.max(s.burn,t.burn)),t.pierce>0)for(const r of this.foes())r!==s&&bi(r.x,r.z,t.ox,t.oz,t.tx,t.tz).d<.75&&this.hurtActor(r,t.dmg*.7);if(t.bounce>0){let r=null,a=4.2;for(const o of this.foes()){if(!o.alive||o===s)continue;const l=Math.hypot(o.x-s.x,o.z-s.z);l<a&&(a=l,r=o)}r&&this.fire({x:s.x,z:s.z,y:.8,tx:r.x,tz:r.z,ty:.7,dmg:t.dmg*.75,targetId:r.id,side:"ally",kind:"rune",aoe:0,burn:0,bounce:t.bounce-1,pierce:0,speed:16})}}return}const e=this.state.king;if(e.alive&&Math.hypot(e.x-t.x,e.z-t.z)<.8){this.hurtActor(e,t.dmg);return}for(const s of this.troops())if(Math.hypot(s.x-t.x,s.z-t.z)<.7){this.hurtActor(s,t.dmg);return}const n=this.nearestLiveBuilding(t.x,t.z);n&&Math.hypot(n.x-t.x,n.z-t.z)<1.8&&this.hurtBuilding(n,t.dmg)}updateCoins(t){const e=this.state.king,n=[];for(const s of this.state.coins){if(s.vy-=16*t,s.y+=s.vy*t,s.y<.22&&(s.y=.22,s.vy=Math.abs(s.vy)*.42,s.vy<.35&&(s.vy=0)),s.age+=t,e.alive){const r=e.x-s.x,a=e.z-s.z,o=Math.hypot(r,a);if(o<2.55||s.age>7){const l=o<2.55?9:2.4;s.x+=r/(o||1)*l*t,s.z+=a/(o||1)*l*t}if(o<.55){this.state.gold+=s.value,this.state.events.push({t:"coin",x:e.x,z:e.z});continue}}n.push(s)}this.state.coins=n,this.state.floats=this.state.floats.filter(s=>(s.y+=t*.7,s.life-=t,s.life>0))}decay(t){for(const e of this.state.buildings)e.pop=Math.min(1,e.pop+t*2.4)}fadeLight(t){const e=this.state.phase==="night"||this.state.phase==="dusk"||this.state.phase==="lose"?1:0;this.state.light+=(e-this.state.light)*(1-Math.exp(-t*1.7))}toggleGroup(t){const e=this.troops().filter(s=>t===1?!0:t===2?s.unit==="spear"||s.unit==="knight":t===3?s.unit==="crossbow"||s.unit==="fire":s.unit==="golem");if(!e.length)return;const n=e.some(s=>!s.follow);for(const s of e)s.follow=n,n||(s.homeX=s.x,s.homeZ=s.z);this.state.events.push({t:"ui",x:this.state.king.x,z:this.state.king.z})}slot(t){const e=this.state.king,n=this.troops().filter(l=>l.follow).sort((l,c)=>l.id-c.id),s=Math.max(0,n.findIndex(l=>l.id===t.id)),r=(s%2===0?-1:1)*Math.ceil((s+1)/2),a=-e.fz,o=e.fx;return{x:e.x-e.fx*1.05+a*r*.78,z:e.z-e.fz*1.05+o*r*.78}}fire(t){this.state.shots.push({...t,id:this.nextId++,ox:t.x,oz:t.z,gone:!1})}spawnEnemy(t,e,n,s,r,a){if(t!=="boss"&&this.foes().length>=78)return;const o=Sg[t],l=Ha();l.id=this.nextId++,l.side="enemy",l.kind=t;const c=a?a.hp:o.hp*this.hpScale;l.hp=c,l.max=c,l.dmg=o.dmg*(a?1:this.dmgScale),l.range=o.range,l.reload=o.reload,l.speed=o.speed,l.r=a?1.08:o.r,l.flying=!!o.flying,l.siege=!!o.siege,l.elite=!!o.elite||!!a,l.x=s,l.z=r,l.pathId=e,l.pi=n,l.wobble=this.rng(),l.aggro=o.aggro,a&&(l.bossName=a.name,l.phases=a.phases,l.bossPhase=1,l.special=2.5,this.say("boss-1",{name:a.name}));const h=this.castle(),u=(h?.x??0)-s,f=(h?.z??0)-r,m=Math.hypot(u,f)||1;l.fx=u/m,l.fz=f/m,this.state.actors.push(l)}refill(t){if(!t.unit)return;for(const s of this.state.actors)s.padId===t.padId&&s.unit!==t.unit&&(s.alive=!1);const e=this.state.actors.filter(s=>s.alive&&s.padId===t.padId&&s.unit===t.unit);if(t.unit==="golem"){const s=this.golemNumbers(t);if(e[0]){const r=e[0].hp/e[0].max;e[0].max=s.hp,e[0].hp=Math.max(e[0].hp,s.hp*r),e[0].dmg=s.dmg,e[0].aoe=s.aoe;return}this.spawnTroop(t,0,s);return}const n=t.count-e.length;for(let s=0;s<n;s++)this.spawnTroop(t,e.length+s,null)}spawnTroop(t,e,n){const s=t.unit;if(!s)return;const r=bg[s],a=Ha();a.id=this.nextId++,a.side="ally",a.kind=s,a.unit=s;const o=n?n.hp:r.hp*(this.has("heart")&&s==="golem"?1.4:1);a.hp=o,a.max=o,a.dmg=n?n.dmg:r.dmg,a.range=r.range,a.reload=r.reload,a.speed=r.speed,a.r=r.r,a.aoe=n?n.aoe:s==="golem"?2.25:0,a.padId=t.padId,a.follow=!1,a.special=1.2+e*.15;const l=-Math.sin(t.rot),c=-Math.cos(t.rot),h=Math.cos(t.rot),u=-Math.sin(t.rot),f=(e-1.5)*.72;a.x=t.x+l*1.35+h*f,a.z=t.z+c*1.35+u*f,a.homeX=a.x,a.homeZ=a.z,a.fx=l||1,a.fz=c,a.wobble=this.rng(),this.state.actors.push(a)}golemNumbers(t){let e=250,n=26,s=2.25;return this.has("heart")&&(e*=1.4),t.branch==="a"&&(e*=1.55),t.branch==="b"&&(s=3.35,n*=1.22),t.tier>=2&&(e*=1.28,n*=1.22),{hp:e,dmg:n,aoe:s}}makeBuilding(t,e,n,s,r){const a={padId:t.id,kind:t.kind,x:t.x,z:t.z,rot:t.rot,len:t.len,tier:e,branch:n,unit:s,count:r,hp:1,max:1,alive:!0,pop:0,cd:.2,gate:!!t.gate,hero:!!t.hero};return a.max=this.maxHp(a),a.hp=a.max,a}maxHp(t){let n={castle:580,house:100,field:56,mill:86,wall:240,tower:180,barracks:120}[t.kind];return t.kind==="wall"&&t.branch==="a"&&(n*=2),t.kind==="wall"&&t.branch==="b"&&(n*=1.22),t.kind==="wall"&&this.has("bastion")&&(n*=1.3),t.kind==="castle"&&t.branch==="a"&&(n*=1.6),t.kind==="castle"&&t.tier>=3&&(n*=1.28),n}income(t){return t.kind==="house"?t.branch==="a"?4:t.branch==="b"?3:2:t.kind==="mill"?t.branch==="a"?6:t.branch==="b"?4:3:t.kind==="field"?this.state.buildings.some(n=>n.kind==="mill"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t.x,n.z-t.z)<7.5)?2:1:0}towerStats(t){let e=12,n=8.3,s=.8,r="any";return t.branch==="a"&&(e=6.5,n=7.7,s=.28),t.branch==="b"&&(e=30,n=12.4,s=1.62,r="sniper"),this.hill(t.x,t.z)&&(n*=1.18),{dmg:e,range:n,reload:s,mode:r}}towerTarget(t,e,n,s){let r=null,a=-1e9;for(const o of this.foes()){const l=Math.hypot(o.x-t,o.z-e);if(l>n)continue;let c=-l;s==="sniper"&&((o.siege||o.kind==="boss"||o.kind==="troll")&&(c+=30),o.flying&&(c+=10)),c>a&&(a=c,r=o)}return r}waveFor(t){let e;return t<=this.level.waves.length?e=this.level.waves[t-1].map(n=>({...n,boss:n.boss?{...n.boss}:void 0})):this.opts.endless?e=this.procedural(t):e=this.level.waves[this.level.waves.length-1].filter(s=>s.type!=="boss").map(s=>({...s,count:Math.ceil(s.count*1.2)})),this.mut.has("moreBats")&&t>=2&&(e=e.concat([{path:this.level.paths[0].id,type:"bat",count:3+Math.floor(t/2),delay:1,gap:.8}])),e}procedural(t){const e=["barrel","thrower","bat","slime","siege","troll"],n=[],s=this.level.paths,r=Math.min(s.length,2+Math.floor(t/5));for(let a=0;a<r;a++){const o=e[(a+Math.floor(t/3))%e.length];n.push({path:s[a%s.length].id,type:o,count:4+Math.floor(t*.7),delay:a*1.4,gap:.7})}return t%5===0&&n.push({path:s[0].id,type:"boss",count:1,delay:3,gap:1,boss:{name:"长夜巨像",hp:700+t*70,phases:3}}),n}refreshPreview(){const t=this.waveFor(this.state.night),e=new Map;for(const s of t){const r=e.get(s.path)??[],a=r.find(o=>o.type===s.type);a?a.count+=s.count:r.push({type:s.type,count:s.count}),e.set(s.path,r)}const n=[];for(const[s,r]of e){const a=this.level.paths.find(f=>f.id===s)??this.level.paths[0],o=a.points[0],l=a.points[1]??o,c=l.x-o.x,h=l.z-o.z,u=Math.hypot(c,h)||1;n.push({path:s,x:o.x+c/u*1.1,z:o.z+h/u*1.1,stacks:r})}this.state.previews=n}findPad(){const t=this.state.king;let e=null;for(const n of this.levelPads()){let s=Math.hypot(t.x-n.x,t.z-n.z),r=n.kind==="castle"?3.35:1.62;if(n.kind==="wall"){const[a,o]=Ua(n.x,n.z,n.rot,n.len);s=bi(t.x,t.z,a.x,a.z,o.x,o.z).d,r=1.45}s<r&&(!e||s<e.d)&&(e={id:n.id,x:n.x,z:n.z,d:s})}return e}wallOnRoute(t,e){let n=null,s=t.siege?t.range:1.15;for(const r of this.state.buildings){if(r.kind!=="wall"||!r.alive||this.distPath(r.x,r.z,e)>2.3)continue;const[a,o]=Ua(r.x,r.z,r.rot,r.len),l=bi(t.x,t.z,a.x,a.z,o.x,o.z).d;l<s&&(s=l,n=r)}return n}touchWall(t,e){const[n,s]=Ua(e.x,e.z,e.rot,e.len);return bi(t.x,t.z,n.x,n.z,s.x,s.z).d<t.r+.55}distPath(t,e,n){let s=1e9;for(let r=0;r<n.length-1;r++)s=Math.min(s,bi(t,e,n[r].x,n[r].z,n[r+1].x,n[r+1].z).d);return s}nearestPrey(t){let e=null,n=t.aggro;const s=r=>{if(!r.alive||r.side!=="ally")return;const a=Math.hypot(r.x-t.x,r.z-t.z);a<n&&(n=a,e=r)};s(this.state.king);for(const r of this.state.actors)s(r);return e}nearestFoe(t,e,n){let s=null,r=n;for(const a of this.foes()){const o=Math.hypot(a.x-t,a.z-e);o<r&&(r=o,s=a)}return s}nearestLiveBuilding(t,e){let n=null,s=1e9;for(const r of this.state.buildings){if(!r.alive)continue;const a=Math.hypot(r.x-t,r.z-e),o=r.kind==="castle"?-.4:r.kind==="wall"?.8:0;a+o<s&&(s=a+o,n=r)}return n}strikeActor(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4){this.fire({x:t.x,z:t.z,y:t.flying?1.5:.8,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:e.id,side:"enemy",kind:"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:12});return}this.hurtActor(e,this.foeDamage(t)),this.state.events.push({t:"hit",x:e.x,z:e.z})}strikeBuilding(t,e){if(t.cd>0)return;t.cd=t.reload,t.swing=.16;const n=Math.hypot(e.x-t.x,e.z-t.z)||1;if(t.fx=(e.x-t.x)/n,t.fz=(e.z-t.z)/n,t.range>2.4&&t.kind!=="boss"){this.fire({x:t.x,z:t.z,y:.9,tx:e.x,tz:e.z,ty:.8,dmg:this.foeDamage(t),targetId:0,side:"enemy",kind:"enemy",aoe:0,burn:0,bounce:0,pierce:0,speed:11});return}this.hurtBuilding(e,this.foeDamage(t)),this.state.events.push({t:"hit",x:e.x,z:e.z})}foeDamage(t){let e=t.dmg;return t.kind==="boss"&&t.bossPhase===3&&(e*=1.65),t.kind==="boss"&&t.bossPhase===2&&(e*=1.25),e}hurtActor(t,e){if(!t.alive||e<=0||t.kind==="king"&&this.state.invuln>0)return;let n=e;t.marked>0&&(n*=1.3),t.side==="ally"&&this.keepAura(t.x,t.z)&&(n*=.85),t.side==="ally"&&t.unit&&!t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(n*=.83),t.hp-=n,t.flash=.1,t.hp<=0&&this.killActor(t)}hurtBuilding(t,e){if(!(!t.alive||e<=0)){if(t.kind==="castle"&&this.aegis){this.aegis=!1,this.say("aegis"),this.state.events.push({t:"ui",x:t.x,z:t.z});return}t.hp-=e,t.kind==="castle"&&(this.state.castleMin=Math.min(this.state.castleMin,Math.max(0,t.hp)/t.max)),t.hp<=0&&this.killBuilding(t)}}killActor(t){if(t.alive){if(t.alive=!1,t.hp=0,t.kind==="king"){this.state.kingDown=4.4,this.say("down"),this.state.events.push({t:"hit",x:t.x,z:t.z});return}if(t.side==="enemy"){t.kind==="slime"&&(this.spawnEnemy("slimelet",t.pathId,t.pi,t.x+.4,t.z,null),this.spawnEnemy("slimelet",t.pathId,t.pi,t.x-.35,t.z+.2,null));const e=t.kind==="boss"||t.elite?1:this.has("bounty")?.42:.12;if(this.rng()<e){const n=t.kind==="boss"?6:t.elite?3:1;this.dropCoin(t.x,t.z,n)}this.state.events.push({t:t.elite?"boom":"hit",x:t.x,z:t.z})}}}killBuilding(t){if(t.alive){if(t.alive=!1,t.hp=0,(t.kind==="house"||t.kind==="mill"||t.kind==="field")&&(this.state.econLost=!0),t.kind==="barracks")for(const e of this.state.actors)e.padId===t.padId&&(e.alive=!1);this.state.events.push({t:"boom",x:t.x,z:t.z}),t.kind==="castle"&&this.lose()}}dropCoin(t,e,n){this.state.coins.push({id:this.nextId++,x:t+(this.rng()-.5)*.7,z:e+(this.rng()-.5)*.7,y:.7,vy:3.4+this.rng()*1.4,value:n,age:0})}float(t,e,n){this.state.floats.push({id:this.nextId++,x:t,z:e,y:1.4,text:n,life:1.3})}say(t,e={}){this.state.banner={id:t,...e},this.state.bannerT=t.startsWith("tut")?3.2:2.3}move(t,e,n,s,r){const a=e-t.x,o=n-t.z,l=Math.hypot(a,o);if(l<.04)return t.moving=!1,0;const c=Math.min(l,s*r);return t.x+=a/l*c,t.z+=o/l*c,t.fx=a/l,t.fz=o/l,t.moving=c>.001,(t.side==="ally"||t.kind==="king")&&this.clamp(t),l-c}clamp(t){const e=this.level.spanX*.46,n=this.level.spanZ*.46;t.x=Na(t.x,-e,e),t.z=Na(t.z,-n,n)}separate(){const t=this.state.actors.filter(e=>e.alive&&!e.flying);for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){const s=t[e],r=t[n];if(s.side!==r.side)continue;let a=r.x-s.x,o=r.z-s.z;const l=Math.hypot(a,o)||1e-4,c=s.r+r.r*.85;if(l>=c)continue;const h=(c-l)*.5/l;a*=h,o*=h,s.x-=a,s.z-=o,r.x+=a,r.z+=o}}speedOf(t){let e=t.speed;return t.side==="ally"&&t.unit&&this.has("march")&&(e*=1.25),t.side==="ally"&&t.follow&&this.commandPost&&this.castle()?.branch==="b"&&(e*=1.4),this.level.mud&&!t.flying&&(e*=.84),!t.flying&&this.terrain.water(t.x,t.z)&&(e*=.78),t.side==="enemy"&&this.mut.has("haste")&&(e*=1.28),t.kind==="boss"&&t.bossPhase===2&&(e*=1.45),t.kind==="boss"&&t.bossPhase===3&&(e*=1.2),e}rangeOf(t){return t.range*(this.hill(t.x,t.z)?1.18:1)}hill(t,e){return this.terrain.height(t,e)>.85}watch(t,e){return this.state.buildings.some(n=>n.kind==="house"&&n.alive&&n.branch==="b"&&Math.hypot(n.x-t,n.z-e)<5.6)}keepAura(t,e){const n=this.castle();return!!(n&&n.alive&&n.branch==="a"&&Math.hypot(n.x-t,n.z-e)<6.6)}syncBoss(){const t=this.state.actors.find(e=>e.alive&&e.kind==="boss");this.state.boss=t?{name:t.bossName,hp:Math.max(0,t.hp),max:t.max,phase:t.bossPhase}:null}castle(){return this.state.buildings.find(t=>t.kind==="castle")}building(t){return this.state.buildings.find(e=>e.padId===t&&e.tier>=1)}levelPads(){return this.level.pads.filter(t=>!(t.kind==="tower"&&this.mut.has("noTowers")||(t.kind==="mill"||t.kind==="field")&&!this.opts.millOpen||t.hero&&!this.opts.hasGolem))}foes(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="enemy"&&t.push(e);return t}troops(){const t=[];for(const e of this.state.actors)e.alive&&e.side==="ally"&&t.push(e);return t}actorById(t){return this.state.king.id===t?this.state.king:this.state.actors.find(e=>e.id===t)}}const Os=new li(1,1,1),wg=new ki(.11,.17,1,6),Ga=new ci(1,1,6),Fh=new rl(1,0),Eg=new ci(.32,.46,5),Va=new ci(1,1,6),Oc=new ki(.16,.32,1,4),kh=new ci(.24,.42,3);kh.rotateX(Math.PI/2);function _n(i,t=.88,e=.02){const n=new bn({color:i,flatShading:!0,roughness:t,metalness:e});return n.userData.unique=!0,n}function Tg(i,t,e){const n=new ve;n.name="scenery";const s=e?.78:.55;n.add(Rg(i,t,s)),n.add(Cg(i,t,s));const r=Pg(i,t,e?.9:.68);return r&&n.add(r),Dg(n,i,t,e),Lg(n,i,t),Ig(n,i,t),Ug(n,i,t),Ng(n,i,t,e),zg(n,i,t),n}function Ag(i){i.traverse(t=>{const e=t;e.userData.uniqueGeo&&e.geometry&&e.geometry.dispose();const n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(const s of n)s.userData.unique&&s.dispose()})}function Rg(i,t,e){const n=-i.spanX/2,s=-i.spanZ/2,r=Math.ceil(i.spanX/e),a=Math.ceil(i.spanZ/e),o=i.spanX/r,l=i.spanZ/a,c=[],h=[],u=new At;for(let d=0;d<=a;d++)for(let y=0;y<=r;y++){const v=n+y*o,g=s+d*l,C=t.rgb(v,g);u.setRGB(C.r,C.g,C.b,Ae),c.push(v,t.height(v,g),g),h.push(u.r,u.g,u.b)}const f=[],m=r+1;for(let d=0;d<a;d++)for(let y=0;y<r;y++){const v=d*m+y,g=v+1,C=v+m,T=C+1;f.push(v,C,T,v,T,g)}const _=new ze;_.setAttribute("position",new de(c,3)),_.setAttribute("color",new de(h,3)),_.setIndex(f),_.computeVertexNormals();const x=new bn({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0});x.userData.unique=!0;const p=new Gt(_,x);return p.receiveShadow=!0,p.userData.uniqueGeo=!0,p.name="ground",p}function Cg(i,t,e){const n=hi[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-5.6:-4.8,u=[];for(let E=0;E<=a;E++){const R=s+E*l;u.push({x:R,z:r,y:t.height(R,r)})}for(let E=1;E<=o;E++){const R=r+E*c;u.push({x:s+i.spanX,z:R,y:t.height(s+i.spanX,R)})}for(let E=a-1;E>=0;E--){const R=s+E*l;u.push({x:R,z:r+i.spanZ,y:t.height(R,r+i.spanZ)})}for(let E=o-1;E>=1;E--){const R=r+E*c;u.push({x:s,z:R,y:t.height(s,R)})}const f=new At(n.skirtTop),m=new At(n.skirtRock),_=m.clone().multiplyScalar(.58),x=new At,p=[],d=[],y=[],v=(E,R,S,M,D,k,B,Y,$,G,X,O)=>{const Q=p.length/3;p.push(E,R,S,D,k,B,$,G,X),d.push(M.r,M.g,M.b,Y.r,Y.g,Y.b,O.r,O.g,O.b),y.push(Q,Q+1,Q+2)};for(let E=0;E<u.length;E++){const R=u[E],S=u[(E+1)%u.length],M=Math.max(R.y,i.islands?-.12:-3),D=Math.max(S.y,i.islands?-.12:-3),k=M-.45,B=D-.45,Y=.88+.22*Math.sin(E*1.7);x.copy(m).multiplyScalar(Y),v(R.x,M,R.z,f,S.x,D,S.z,f,S.x,B,S.z,f),v(R.x,M,R.z,f,S.x,B,S.z,f,R.x,k,R.z,f);const $=.968,G=R.x*$,X=R.z*$,O=S.x*$,Q=S.z*$;v(R.x,k,R.z,x,S.x,B,S.z,x,O,h,Q,_),v(R.x,k,R.z,x,O,h,Q,_,G,h,X,_)}const g=new ze;g.setAttribute("position",new de(p,3)),g.setAttribute("color",new de(d,3)),g.setIndex(y),g.computeVertexNormals();const C=new bn({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0,side:dn});C.userData.unique=!0;const T=new Gt(g,C);return T.receiveShadow=!0,T.userData.uniqueGeo=!0,T.name="skirt",T}function Pg(i,t,e){const n=hi[i.biome],s=-i.spanX/2,r=-i.spanZ/2,a=Math.ceil(i.spanX/e),o=Math.ceil(i.spanZ/e),l=i.spanX/a,c=i.spanZ/o,h=i.id===6?-1.45:-.1,u=new Uint8Array(a*o);let f=!1;for(let C=0;C<o;C++)for(let T=0;T<a;T++){const E=s+(T+.5)*l,R=r+(C+.5)*c;(t.water(E,R)||t.height(E,R)<h+.08)&&(u[C*a+T]=1,f=!0)}if(!f)return null;const m=new Uint8Array(a*o);for(let C=0;C<o;C++)for(let T=0;T<a;T++){let E=0;for(let R=-1;R<=1&&!E;R++){const S=C+R;if(!(S<0||S>=o))for(let M=-1;M<=1;M++){const D=T+M;if(D>=0&&D<a&&u[S*a+D]){E=1;break}}}m[C*a+T]=E}const _=[],x=[],p=new Int32Array((a+1)*(o+1)).fill(-1),d=(C,T)=>{const E=T*(a+1)+C;if(p[E]>=0)return p[E];const R=s+C*l,S=r+T*c,M=Math.sin(R*1.4+S*.9)*.015,D=_.length/3;return _.push(R,h+M,S),p[E]=D,D};for(let C=0;C<o;C++)for(let T=0;T<a;T++){if(!m[C*a+T])continue;const E=d(T,C),R=d(T+1,C),S=d(T,C+1),M=d(T+1,C+1);x.push(E,S,M,E,M,R)}const y=new ze;y.setAttribute("position",new de(_,3)),y.setIndex(x),y.computeVertexNormals();const v=new bn({color:n.waterDay,emissive:new At(n.waterNight),emissiveIntensity:.05,roughness:.22,metalness:.16,transparent:!0,opacity:.9,flatShading:!0});v.userData.unique=!0;const g=new Gt(y,v);return g.receiveShadow=!0,g.userData.uniqueGeo=!0,g.userData.waterDay=n.waterDay,g.userData.waterNight=n.waterNight,g.name="water",g}function Dg(i,t,e,n){if(!t.rivers.length&&!t.islands)return;const s=hi[t.biome],r=jr(t.seed*31+11),a=n?18:34,o=new yi(Fh,_n("#ffffff",.78),a);o.receiveShadow=!0;const l=new Me,c=new At,h=t.id===6?-1.45:-.1;let u=0;for(let f=0;f<180&&u<a;f++){const m=(r()-.5)*t.spanX*.9,_=(r()-.5)*t.spanZ*.9;if(!e.water(m,_))continue;const x=.16+r()*.28;l.position.set(m,h+x*.22,_),l.rotation.set(r()*.4,r()*6,r()*.4),l.scale.set(x*1.15,x*.55,x),l.updateMatrix(),o.setMatrixAt(u,l.matrix),c.set(r()>.35?s.rock:s.snow),o.setColorAt(u,c),u++}if(u===0){o.material.dispose();return}o.count=u,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),i.add(o)}function Lg(i,t,e){const n=ln("#b88956"),s=ln("#6e492c"),r=ln("#b8b0a0");for(const a of t.bridges??[]){const o=a.x2-a.x1,l=a.z2-a.z1,c=Math.hypot(o,l)||.1,h=e.height(a.x1,a.z1),u=e.height(a.x2,a.z2),f=(h+u)/2+.14,m=Math.atan2(u-h,c),_=a.w*1.65,x=new ve;x.position.set((a.x1+a.x2)/2,f,(a.z1+a.z2)/2),x.rotation.y=Math.atan2(-l,o);const p=new ve;p.rotation.z=m,x.add(p);const d=new Gt(Os,n);d.scale.set(c+.3,.18,_),d.castShadow=!0,d.receiveShadow=!0,p.add(d);const y=new Gt(Os,s);y.scale.set(c+.1,.24,_*.84),y.position.y=-.18,y.castShadow=!0,p.add(y);for(const C of[-1,1]){const T=C*(_/2-.08),E=new Gt(Os,s);E.scale.set(c+.2,.09,.09),E.position.set(0,.44,T),E.castShadow=!0,p.add(E);const R=Math.max(3,Math.round(c/1.4));for(let S=0;S<R;S++){const M=-c/2+S/(R-1)*c,D=S===0||S===R-1,k=new Gt(Os,D?r:s);k.scale.set(D?.28:.11,D?.68:.5,D?.28:.11),k.position.set(M,D?.26:.22,T),k.castShadow=!0,p.add(k)}}const v=Math.max(2,Math.round(c/2.2)+1),g=t.id===6?4.4:2.6;for(let C=0;C<v;C++){const T=-c/2+C/(v-1)*c;for(const E of[-1,1]){const R=new Gt(Os,r);R.scale.set(.36,g,.36),R.position.set(T,-g/2-.12,E*(_*.38)),R.castShadow=!0,R.receiveShadow=!0,x.add(R)}}i.add(x)}}function Ig(i,t,e){const n=hi[t.biome],s=jr(t.seed*23+7),r=_n(n.mountain,.88),a=_n(n.mountainDark,.9),o=_n(n.snow,.8);for(const l of t.hills){if(Math.hypot(l.x-t.castle.x,l.z-t.castle.z)<l.r*.45)continue;const c=e.height(l.x,l.z),h=new ve;h.position.set(l.x,c-.35,l.z);const u=l.h*1.35+1.4,f=l.r*.42,m=new Gt(Va,r);if(m.scale.set(f,u,f*.92),m.position.set(0,u*.36,0),m.rotation.y=s()*Math.PI,m.castShadow=!0,m.receiveShadow=!0,h.add(m),u>2.2&&t.biome!=="desert"&&t.biome!=="swamp"){const _=new Gt(Va,o);_.scale.set(f*.46,u*.42,f*.42),_.position.set(0,u*.68,0),_.rotation.y=m.rotation.y,_.receiveShadow=!0,h.add(_)}for(let _=0;_<3;_++){const x=_/3*Math.PI*2+s()*.7,p=f*(.48+s()*.25),d=u*(.46+s()*.24),y=f*(.48+s()*.22),v=new Gt(Va,_%2===0?a:r);v.scale.set(y,d,y*.9),v.position.set(Math.cos(x)*p,d*.28,Math.sin(x)*p),v.rotation.y=s()*Math.PI,v.castShadow=!0,v.receiveShadow=!0,h.add(v)}i.add(h)}}function Ug(i,t,e){const n=hi[t.biome];if(t.id===9){const s=_n(n.cliff,.86),r=[[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6],[-8.6,-2.5],[8.6,2.5],[-2.5,8.6],[2.5,-8.6]];for(const[a,o]of r){if(e.road(a,o)||t.pads.some(h=>Math.hypot(h.x-a,h.z-o)<2.2))continue;const l=e.height(a,o),c=new Gt(Oc,s);c.scale.set(1.1,2.1,1.1),c.position.set(a,l+.85,o),c.rotation.y=Math.PI/4,c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}else if(t.id===4){const s=_n(n.cliff,.9),r=[[-2,-9.2],[5.5,-9.5],[11.5,-8.2],[-1,9.4],[6.5,9.5],[12,8.2]];for(const[a,o]of r){const l=e.height(a,o),c=new Gt(Oc,s);c.scale.set(2.2,1.8,1.8),c.position.set(a,l+.55,o),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}}}function Ng(i,t,e,n){const s=hi[t.biome],r=jr(t.seed*17+3),a=n?76:132,o=n?26:42,l=n?36:70,c=_n(s.trunk,.92),h=_n("#ffffff",.84),u=_n("#ffffff",.86),f=_n("#ffffff",.9),m=new yi(wg,c,a),_=new yi(Ga,h,a),x=new yi(Ga,h,a),p=new yi(Ga,h,a),d=new yi(Fh,u,o),y=new yi(Eg,f,l);m.castShadow=!1,_.castShadow=!n,x.castShadow=!n,p.castShadow=!1,_.receiveShadow=!0,x.receiveShadow=!0,p.receiveShadow=!0,d.castShadow=!n,d.receiveShadow=!0,y.castShadow=!1,y.receiveShadow=!0;const v=new Me,g=new At,C=new At,T=new At,E=new At,R=new At(s.treeA),S=new At(s.treeB),M=new At(s.treeTip);let D=0,k=0,B=0;const Y=(G,X,O,Q=.4)=>!(Math.abs(G)>t.spanX*.47||Math.abs(X)>t.spanZ*.47||e.water(G,X)||e.road(G,X)||e.ice(G,X)||Math.hypot(G-t.castle.x,X-t.castle.z)<3.4||t.pads.some(at=>Math.hypot(at.x-G,at.z-X)<O)||e.height(G,X)<0||e.slope(G,X)>Q),$=(G,X)=>{const O=e.height(G,X),Q=.72+r()*.62,at=r()*Math.PI*2,dt=.9+r()*.2;v.position.set(G,O+.22*Q,X),v.rotation.set(0,at,0),v.scale.set(Q,.58*Q,Q),v.updateMatrix(),m.setMatrixAt(D,v.matrix),v.position.set(G,O+.76*Q,X),v.rotation.set(0,at,0),v.scale.set(.72*Q,.92*Q,.72*Q),v.updateMatrix(),_.setMatrixAt(D,v.matrix),v.position.set(G,O+1.24*Q,X),v.rotation.set(0,at+.52,0),v.scale.set(.56*Q,.88*Q,.56*Q),v.updateMatrix(),x.setMatrixAt(D,v.matrix),v.position.set(G,O+1.7*Q,X),v.rotation.set(0,at+1.05,0),v.scale.set(.36*Q,.78*Q,.36*Q),v.updateMatrix(),p.setMatrixAt(D,v.matrix),g.copy(S).multiplyScalar(dt),C.copy(R).multiplyScalar(dt),T.copy(M).multiplyScalar(dt),_.setColorAt(D,g),x.setColorAt(D,C),p.setColorAt(D,T),D++};for(let G=0;G<18&&D<a;G++){const X=(r()-.5)*t.spanX*.88,O=(r()-.5)*t.spanZ*.88;if(!Y(X,O,2.5,.38))continue;const Q=3+Math.floor(r()*5);for(let at=0;at<Q&&D<a;at++){const dt=r()*Math.PI*2,Bt=.6+r()*2.4,Jt=X+Math.cos(dt)*Bt,K=O+Math.sin(dt)*Bt;Y(Jt,K,2.35,.38)&&$(Jt,K)}}for(let G=0;G<480&&(D<a||k<o||B<l);G++){const X=(r()-.5)*t.spanX*.92,O=(r()-.5)*t.spanZ*.92;if(!Y(X,O,2.3,.45))continue;const Q=e.height(X,O),at=r();if(at<.45&&D<a&&e.slope(X,O)<.38)$(X,O);else if(at<.72&&k<o){const dt=.24+r()*.46;v.position.set(X,Q+dt*.2,O),v.rotation.set(r()*.5,r()*6,r()*.5),v.scale.set(dt*1.15,dt*.68,dt*.95),v.updateMatrix(),d.setMatrixAt(k,v.matrix),E.set(r()>.45?s.rock:s.rockB),d.setColorAt(k,E),k++}else if(B<l&&e.slope(X,O)<.35){const dt=.65+r()*.65;v.position.set(X,Q+.14*dt,O),v.rotation.set((r()-.5)*.25,r()*6,(r()-.5)*.25),v.scale.set(dt,dt*.85,dt),v.updateMatrix(),y.setMatrixAt(B,v.matrix),C.copy(r()>.4?R:M).multiplyScalar(.85+r()*.25),y.setColorAt(B,C),B++}}m.count=D,_.count=D,x.count=D,p.count=D,d.count=k,y.count=B;for(const G of[m,_,x,p,d,y])G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);i.add(m,_,x,p,d,y)}function zg(i,t,e){const n=ln("#f2dca0");for(const s of t.paths)for(let r=0;r<s.points.length-1;r++){const a=s.points[r],o=s.points[r+1],l=(a.x+o.x)/2,c=(a.z+o.z)/2;if(e.water(l,c))continue;const h=o.x-a.x,u=o.z-a.z,f=new Gt(kh,n);f.scale.set(.85,.25,.85),f.position.set(l,e.height(l,c)+.08,c),f.rotation.y=Math.atan2(h,u),f.receiveShadow=!0,i.add(f)}}const gt=hg(og()),lt=vg();Es(lt);const Ni=document.querySelector("#app");if(!Ni)throw new Error("missing #app");const zi=matchMedia("(prefers-reduced-motion: reduce)").matches,Li=new ig,_e=new dg;_e.attach();const si=Hg(),oi=new $0;oi.fog=new el("#b4dfdc",58,118);const an=new Qo(-16,16,12,-12,.1,180),Fr=new J0("#d7ecff","#3f7a52",.78),Xe=new ng("#fff1cc",3.15);Xe.castShadow=!0;Xe.shadow.mapSize.set(Mn()?1024:2048,Mn()?1024:2048);Xe.shadow.bias=-5e-4;Xe.shadow.normalBias=.035;const Ts=Xe.shadow.camera;Ts.near=2;Ts.far=70;Ts.left=-26;Ts.right=26;Ts.top=26;Ts.bottom=-26;oi.add(Fr,Xe,Xe.target);const Fo=[];for(let i=0;i<6;i++){const t=new tg("#ffa448",0,15,1.6);t.castShadow=!1,oi.add(t),Fo.push(t)}const ui=new ve,Bh=new ve;oi.add(ui,Bh);const Qr=new ll(.78,.96,28),Fg=new sl(1,14),ko=new li(1,1,1);Qr.rotateX(-Math.PI/2);const kg=new Ss({color:"#e2b13a",transparent:!0,opacity:.95,depthWrite:!1}),Bg=new Ss({color:"#f7f3ea",transparent:!0,opacity:.85,depthWrite:!1}),Og=new Ss({color:"#f4efe6",transparent:!0,opacity:.9,depthWrite:!1}),qs=new Gt(Qr,kg),Ys=new Gt(Qr,Bg),$s=new Gt(Qr,Og);qs.visible=!1;Ys.visible=!1;$s.visible=!1;Bh.add(qs,Ys,$s);const Hc=new At,Gc=new At,Vc=new At,Oh=new Set,Wc=new Map;let Ie=ml(Jr(1)),Ei=null,rt=new gl(vl(Jr(1))),Te=Hh(),Oe=!1,_l=!1,Bo=!1,Oo=!0,Ti=0,Ai=0,Ri=0,De=0,as=0,Xc=0,Ho=!1,Go="",kr="",Wr="";const Vs=new Map,Ws=new Map,Vo=new Map,ls=new Map,cs=new Map,hs=new Map,Xr=new ve;ui.add(Xr);const Wt=m_();xn(Te);jn();document.body.dataset.mode="menu";window.addEventListener("resize",xl);window.visualViewport?.addEventListener("resize",xl);document.addEventListener("visibilitychange",()=>Li.suspendIfHidden());window.addEventListener("pointerdown",()=>Li.unlock(),{passive:!0});window.addEventListener("keydown",i=>{Li.unlock(),i.code==="Escape"&&_l&&js(!1)});xl();si.setAnimationLoop(Vh);Gg();window.__dusk={mode:()=>document.body.dataset.mode??"menu",start:i=>{ei.some(t=>t.id===i)&&(Te=i,Zs(!0))},unlockAll:i=>{lt.unlockAll=i,Es(lt),Di(lt),Oe||(xn(Te),jn())},buildAll:()=>{Pr(),rt.buildAll()},night:()=>{Pr(),rt.forceNight()},grant:i=>{Pr(),rt.grant(i)},teleport:(i,t)=>{Pr(),rt.teleport(i,t)},selfTest:()=>x_(),state:()=>({phase:rt.state.phase,gold:rt.state.gold,night:rt.state.night,king:{x:rt.state.king.x,z:rt.state.king.z,hp:rt.state.king.hp},buildings:rt.state.buildings.length,enemies:rt.state.actors.filter(i=>i.side==="enemy"&&i.alive).length})};function Hg(){const i=document.createElement("canvas");Ni.appendChild(i);const t=Mn(),e=new Y0({canvas:i,antialias:!t,powerPreference:"high-performance",preserveDrawingBuffer:!1});return e.outputColorSpace=Ae,e.toneMapping=Kc,e.toneMappingExposure=1.06,e.shadowMap.enabled=!0,e.shadowMap.type=Yc,e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),e}function Mn(){return matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<700}function Gg(){const i=si.domElement;i.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ho=!0,si.setAnimationLoop(null)}),i.addEventListener("webglcontextrestored",()=>{Ho=!1,si.setAnimationLoop(Vh)})}function xl(){const i=Ni.clientWidth||window.innerWidth,t=Ni.clientHeight||window.innerHeight;document.body.classList.toggle("touch",Mn());const e=Mn()?1.5:2;si.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),si.setSize(i,t,!1);const n=Mn()?1024:2048;Xe.shadow.mapSize.x!==n&&Xe.shadow.mapSize.set(n,n)}function Hh(){let i=1;for(const t of ei)nr(t.id,lt)&&(i=t.id);return i}function vl(i){return Es(lt),{level:i,weapon:lt.weapon,perks:[...lt.perks],mutators:[...lt.mutators],unlockAll:lt.unlockAll,hasCross:Kn("crossbow",lt),hasKnight:Kn("knight",lt),hasFire:Kn("fire",lt),hasGolem:Kn("golem",lt),houseBranch:Bs("house",lt),millOpen:Bs("mill",lt),towerBranch:Bs("tower",lt),wallBranch:Bs("wall",lt),castleBranch:Bs("castle",lt),endless:!!(lt.endless&&i.id===10&&(lt.unlockAll||lt.cleared.includes(10))),tutorial:i.id===1&&!lt.cleared.includes(1)&&!lt.unlockAll}}function xn(i){const t=Jr(i);Te=i,Ei&&(Ag(Ei),Ei.removeFromParent()),Ie=ml(t),Ei=Tg(t,Ie,Mn()),oi.add(Ei),Vg(),rt=new gl(vl(t)),Bo=!1,Go="",kr="",Wr="",as=0,Oo=!0}function Vg(){for(const i of[Vs,Ws,Vo]){for(const t of i.values())kn(t);i.clear()}for(const i of ls.values())i.removeFromParent();for(const i of cs.values())i.removeFromParent();ls.clear(),cs.clear();for(const i of hs.values())kn(i);hs.clear(),Gh()}function kn(i){i.traverse(t=>{const e=t;e.isSprite&&!Oh.has(e.material)&&e.material.dispose()}),i.removeFromParent()}function Gh(){for(const i of[...Xr.children])kn(i);Wr=""}function Zs(i=!1){!i&&!nr(Te,lt)||(xn(Te),Oe=!0,js(!1),Li.unlock(),document.body.dataset.mode="play")}function Pr(){Oe||Zs(!0)}function Vh(i){if(Ho)return;const t=Math.min(.05,De===0?1/60:(i-De)/1e3||1/60);if(De=i,Oe&&!_l){_e.choiceMode=rt.state.phase==="day"&&rt.state.actions.length>1;const e=_e.snapshot();Wg(t,e),_e.endFrame();for(const n of rt.consumeEvents())Li.play(n.t);qg()}Li.setNight(rt.state.phase==="night"||rt.state.phase==="dusk"||rt.state.phase==="lose"),Li.update(t),Yg(),$g(),Oe&&u_(),c_(t),h_(),si.render(oi,an),Xc+=1,Xc===12&&(window.__ready=!0)}function Wg(i,t){as+=Math.min(i,.08);const e=1/60;let n=!0,s=0;for(;as>=e&&s<4;){const r=n?t:Xg(t);rt.step(e,r),n=!1,as-=e,s+=1}as>e*2&&(as=0)}function Xg(i){return{...i,skill:!1,rally:!1,group:0,swapMelee:!1,swapRanged:!1,bank:!1}}function qg(){const i=rt.state.result;if(!(!i||Bo)){if(Bo=!0,i.win){lt.cleared.includes(rt.level.id)||lt.cleared.push(rt.level.id);const t=String(rt.level.id);lt.stars[t]=Math.max(lt.stars[t]||0,i.stars),lt.scores[t]=Math.max(lt.scores[t]||0,i.score)}i.commandPost&&(lt.commandPost=!0),Es(lt),Di(lt)}}function Yg(){const i=Oe?rt.state.result?"result":"play":"menu";document.body.dataset.mode!==i&&(document.body.dataset.mode=i),Wt.menu.hidden=i!=="menu",Wt.result.hidden=i!=="result"}function $g(i){const t=Mn();Kg(t),Jg(),Qg(),n_(),i_(),s_(),r_(),l_()}function Kg(i,t){const e=new Set,n=[rt.state.king,...rt.state.actors];for(const s of n){e.add(s.id);const r=s.kind+":"+(s.unit??"")+":"+(s.kind==="king"?rt.state.weapon:"");let a=Vs.get(s.id);(!a||a.userData.sig!==r)&&(a&&kn(a),a=Zg(s,i),a.userData.sig=r,Vs.set(s.id,a),ui.add(a));const o=Ie.height(s.x,s.z),l=s.flying?1.42+Math.sin(De*.006+s.wobble*6)*.16:0,c=s.moving&&!zi?Math.abs(Math.sin(De*.01+s.id))*.05:0;a.position.set(s.x,o+l+c,s.z);const h=Math.atan2(s.fx,-s.fz);a.rotation.set(s.charge>0?.35:0,h,!s.alive&&s.kind==="king"?1.15:0);const u=s.flash>0?.84:1,f=s.swing>0?1.06:1,m=s.kind==="king"&&s.alive&&!zi?1+Math.sin(De*.002)*.012:1;a.scale.set(1+(1-u)*.35,u*f*m,1);const _=s.moving?Math.sin(De*.012+s.id)*.45:0;a.traverse(C=>{C.name==="leg"&&(C.rotation.x=_),C.name==="wing"&&(C.rotation.z=Math.sin(De*.014+s.id)*.7)});const x=s.max>0?Math.max(0,Math.min(1,s.hp/s.max)):0,p=rt.state.phase==="night"||rt.state.phase==="dusk"||x<.995||s.elite,d=a.getObjectByName("bar"),y=a.getObjectByName("barbg"),v=jg(s.kind);if(d&&y){d.visible=p&&s.alive,y.visible=p&&s.alive;const C=.72*x;d.scale.set(Math.max(.02,C),.07,.07),d.position.set((C-.72)/2,v,0),y.position.set(0,v,0)}const g=a.getObjectByName("disc");g&&g.scale.setScalar(Math.max(.42,s.r*1.7)),s.alive?a.visible=!0:a.visible=s.kind==="king"}for(const[s,r]of Vs)e.has(s)||(kn(r),Vs.delete(s))}function Zg(i,t){const e=i.kind==="king"?Ah(rt.state.weapon):i.side==="ally"&&i.unit?Rh(i.unit):Ch(i.kind);if(t&&i.kind!=="king"&&e.traverse(r=>{const a=r;a.isMesh&&(a.castShadow=!1)}),i.kind!=="king"){const r=new Gt(Fg,Xs(i.side==="ally"?"#d7ebe3":"#e24b3a",.92));r.rotation.x=-Math.PI/2,r.position.y=.07,r.name="disc",e.add(r)}const n=new Gt(ko,Xs("#1b140f"));n.name="barbg",n.scale.set(.72,.07,.07);const s=new Gt(ko,Xs(i.side==="enemy"?"#e23b32":"#7dce8a"));return s.name="bar",e.add(n,s),e}function jg(i){return i==="boss"?2.85:i==="golem"||i==="troll"?1.95:i==="king"||i==="knight"?1.72:i==="bat"?.72:i==="siege"?1.15:1.38}function Jg(){const i=new Set;for(const t of rt.state.buildings){i.add(t.padId);const e=[t.kind,t.tier,t.branch,t.unit,t.len,t.gate?1:0,rt.state.wheat?1:0].join(":");let n=Ws.get(t.padId);(!n||n.userData.sig!==e)&&(n&&kn(n),n=Ph(t.kind,t.tier,t.branch,t.unit,rt.state.wheat,t.len,t.gate),n.userData.sig=e,Ws.set(t.padId,n),ui.add(n));const s=Ie.height(t.x,t.z);n.position.set(t.x,s,t.z),n.rotation.y=t.rot;const r=t.alive?.78+.22*t.pop:1;n.scale.setScalar(r);const a=n.getObjectByName("intact"),o=n.getObjectByName("ruin");a&&(a.visible=t.alive),o&&(o.visible=!t.alive);const l=n.getObjectByName("blade");l&&!zi&&(l.rotation.z=De*.0016);const c=t.max>0?Math.max(0,t.hp/t.max):0;let h=n.getObjectByName("hp");c<.98&&t.alive?(h||(h=new Gt(ko,Xs(t.kind==="castle"?"#7dce8a":"#e2b13a")),h.name="hp",n.add(h)),h.visible=!0,h.scale.set(Math.max(.05,1.1*c),.08,.08),h.position.set((c-1)*.55,t.kind==="tower"?2.6:1.7,0)):h&&(h.visible=!1)}for(const[t,e]of Ws)i.has(t)||(kn(e),Ws.delete(t))}function Qg(){const i=rt.state.phase==="day";for(const t of rt.level.pads){const e=rt.state.buildings.some(h=>h.padId===t.id),n=t_(t);let s=Vo.get(t.id);if(s||(s=mg(t.kind),Vo.set(t.id,s),ui.add(s)),s.visible=n&&!e,!s.visible)continue;s.position.set(t.x,Ie.height(t.x,t.z),t.z);const r=rt.state.focusPad===t.id,a=r&&!zi?1+Math.sin(De*.004)*.06:1;s.scale.setScalar((r?1.18:1)*a);const o=i?rt.actionsFor(t.id):[],l=o.length?Math.min(...o.map(h=>h.cost)):0,c=l>0?`${l}`:"";e_(s,c,l>0&&rt.state.gold>=l)}}function t_(i){return!(i.kind==="tower"&&lt.mutators.includes("noTowers")||(i.kind==="mill"||i.kind==="field")&&!rt.opts.millOpen||i.hero&&!Kn("golem",lt))}function e_(i,t,e){const n=t?(e?"1|":"0|")+t:"",s=i.getObjectByName("price");if(s?.userData.key===n||(s&&kn(s),!t))return;const r=xg(t,e);r.name="price",r.userData.key=n,r.position.set(0,1.38,0),i.add(r)}function n_(){const i=new Set;for(const t of rt.state.shots){if(t.gone)continue;i.add(t.id);let e=ls.get(t.id);(!e||e.userData.kind!==t.kind)&&(e&&e.removeFromParent(),e=_g(t.kind),e.userData.kind=t.kind,ls.set(t.id,e),ui.add(e));const n=t.y+Ie.height(t.x,t.z),s=t.ty+Ie.height(t.tx,t.tz);e.position.set(t.x,n,t.z),Math.hypot(t.tx-t.x,s-n,t.tz-t.z)>.05&&e.lookAt(t.tx,s,t.tz)}for(const[t,e]of ls)i.has(t)||(e.removeFromParent(),ls.delete(t))}function i_(){const i=new Set;for(const t of rt.state.coins){i.add(t.id);let e=cs.get(t.id);e||(e=gg(),cs.set(t.id,e),ui.add(e)),e.position.set(t.x,Ie.height(t.x,t.z)+t.y,t.z),e.rotation.y=De*.002+t.id}for(const[t,e]of cs)i.has(t)||(e.removeFromParent(),cs.delete(t))}function s_(){const i=new Set;for(const t of rt.state.floats){i.add(t.id);let e=hs.get(t.id);e||(e=Dh(t.text,"#f4efe4"),hs.set(t.id,e),ui.add(e)),e.position.set(t.x,Ie.height(t.x,t.z)+t.y+.4,t.z),e.scale.set(1.15,.42,1)}for(const[t,e]of hs)i.has(t)||(kn(e),hs.delete(t))}function r_(){const i=rt.state.phase==="day",t=i?JSON.stringify(rt.state.previews):"";if(t!==Wr&&(Gh(),Wr=t,!!i))for(const e of rt.state.previews)e.stacks.forEach((n,s)=>{const r=Math.min(n.count,5);for(let a=0;a<r;a++){const o=new nl(a_(n.type));o.scale.set(.58,.58,1);const l=Ie.height(e.x,e.z);o.position.set(e.x+(a-(r-1)/2)*.46,l+2.05,e.z+s*.62),Xr.add(o)}if(n.count>1){const a=Dh(String(n.count),"#1c140f");a.position.set(e.x,Ie.height(e.x,e.z)+2.55,e.z+s*.62),a.scale.set(.8,.3,1),Xr.add(a)}})}function a_(i){const t=Wc.get(i);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n&&(n.clearRect(0,0,128,128),n.fillStyle="#16120e",n.beginPath(),n.arc(64,64,56,0,Math.PI*2),n.fill(),n.strokeStyle="#f4efe4",n.lineWidth=6,n.stroke(),o_(n,i));const s=new il(e);s.colorSpace=Ae;const r=new Zr({map:s,transparent:!0,depthWrite:!1});return Oh.add(r),Wc.set(i,r),r}function o_(i,t){i.save(),i.translate(64,64),i.fillStyle="#f4efe4",i.strokeStyle="#f4efe4",i.lineWidth=8,i.lineCap="round",t==="barrel"?i.fillRect(-22,-28,44,56):t==="thrower"?(i.beginPath(),i.moveTo(-18,26),i.lineTo(24,-30),i.stroke()):t==="bat"?(i.beginPath(),i.moveTo(-42,2),i.lineTo(-8,-10),i.lineTo(0,12),i.lineTo(8,-10),i.lineTo(42,2),i.lineTo(0,18),i.fill()):t==="siege"?(i.fillRect(-34,-14,68,26),i.beginPath(),i.arc(-16,20,10,0,Math.PI*2),i.arc(18,20,10,0,Math.PI*2),i.fill()):t==="troll"?(i.beginPath(),i.arc(0,0,26,0,Math.PI*2),i.fill()):t==="slime"||t==="slimelet"?(i.beginPath(),i.ellipse(0,4,t==="slime"?28:18,22,0,0,Math.PI*2),i.fill()):t==="necro"?(i.beginPath(),i.moveTo(0,-34),i.lineTo(20,22),i.lineTo(-20,22),i.fill()):(i.rotate(Math.PI/4),i.fillRect(-20,-20,40,40)),i.restore()}function l_(){const i=rt.state.king;$s.visible=i.alive,$s.position.set(i.x,Ie.height(i.x,i.z)+.08,i.z);const t=zi?1:1+Math.sin(De*.003)*.05;$s.scale.setScalar(t);const e=rt.state.hold;qs.visible=!!e,e&&(qs.position.set(e.x,Ie.height(e.x,e.z)+.09,e.z),qs.scale.setScalar(.45+e.p*1.7));const n=rt.state.focusPad,s=rt.level.pads.find(r=>r.id===n);Ys.visible=!!s&&rt.state.phase==="day",s&&(Ys.position.set(s.x,Ie.height(s.x,s.z)+.08,s.z),Ys.scale.setScalar(s.kind==="wall"?1.8:1.25))}function c_(i){const t=Ni.clientWidth||1,e=Ni.clientHeight||1,n=t<e,s=!Oe,r=rt.state.king,a=s?rt.level.castle.x+1.2:r.x,o=s?rt.level.castle.z:r.z,l=Math.max(-.4,Ie.height(a,o))+.35;if(Oo)Ti=a,Ai=l,Ri=o,Oo=!1;else{const y=1-Math.exp(-Math.max(i,.001)*(s?2.2:4.2));Ti+=(a-Ti)*y,Ai+=(l-Ai)*y,Ri+=(o-Ri)*y}const c=(n?58:50)*Math.PI/180,h=.74,u=46,f=s&&!zi?Math.sin(De*3e-4)*.7:0,m=rt.state.shake,_=Math.sin(De*.05)*m*.6,x=Math.cos(De*.043)*m*.6;an.position.set(Ti+Math.cos(h)*Math.cos(c)*u+f+_,Ai+Math.sin(c)*u,Ri+Math.sin(h)*Math.cos(c)*u+x),an.lookAt(Ti,Ai,Ri);const p=s?n?13.2:19.5:n?10.4:Mn()?15:17.4,d=t/Math.max(1,e);an.left=-p,an.right=p,an.top=p/d,an.bottom=-an.top,s&&n?an.setViewOffset(t,e,0,e*.22,t,e):s&&t<980?an.setViewOffset(t,e,-t*.14,0,t,e):an.clearViewOffset()}function h_(){const i=hi[rt.level.biome],t=rt.state.light;if(rs(Hc,i.sky,i.nightSky,t),oi.background=Hc,rs(Gc,i.fog,i.nightFog,t),oi.fog.color.copy(Gc),rs(Fr.color,i.hemiSky,i.nightHemiSky,t),rs(Fr.groundColor,i.hemiGround,i.nightHemiGround,t),Fr.intensity=.9+(.95-.9)*t,rs(Xe.color,i.sun,i.moon,t),Xe.intensity=2.45+(1.08-2.45)*t,si.toneMappingExposure=1.06+(.96-1.06)*t,Xe.position.set(Ti-20,Ai+26,Ri+12),Xe.target.position.set(Ti,Ai,Ri),fg(t),Ei){const s=Ei.getObjectByName("water");s&&s.material instanceof bn&&(rs(s.material.color,s.userData.waterDay||i.waterDay,s.userData.waterNight||i.waterNight,t),s.material.emissiveIntensity=.04+.28*t,zi||(s.position.y=Math.sin(De*.0018)*.014))}const n=[];for(const s of rt.state.buildings)s.alive&&s.kind==="castle"&&n.push({x:s.x,z:s.z,power:9.5,lift:2.8});rt.state.king.alive&&n.push({x:rt.state.king.x,z:rt.state.king.z,power:4.5,lift:1.9});for(const s of rt.state.buildings)!s.alive||n.length>=Fo.length||(s.kind==="tower"||s.kind==="house")&&n.push({x:s.x,z:s.z,power:s.kind==="tower"?7.5:5.5,lift:s.kind==="tower"?3:1.8});Fo.forEach((s,r)=>{const a=n[r];s.intensity=a?a.power*t:0,s.visible=s.intensity>.02,a&&s.position.set(a.x,Ie.height(a.x,a.z)+a.lift,a.z)})}function rs(i,t,e,n){i.set(t),Vc.set(e),i.lerp(Vc,n)}function u_(){const i=rt.state;Wt.gold.textContent=`${i.gold} ${gt.gold}`,Wt.night.textContent=gt.nightLabel(i.night,i.nightTotal,i.endless),Wt.phase.textContent=p_(i.phase);const t=i.king.max>0?Math.round(i.king.hp/i.king.max*100):0;Wt.hp.textContent=`${gt.king} ${t}%`;const e=i.banner&&i.bannerT>0?gt.banner(i.banner.id,i.banner.n,i.banner.name,Mn()):"";Wt.banner.hidden=!e,Wt.banner.textContent=e,Wt.down.hidden=i.king.alive||i.kingDown<=0,Wt.down.textContent=gt.down(i.kingDown),i.boss?(Wt.boss.hidden=!1,Wt.bossName.textContent=gt.bossPhase(i.boss.name,i.boss.phase),Wt.bossFill.style.width=`${Math.round(i.boss.hp/i.boss.max*100)}%`):Wt.boss.hidden=!0;const n=i.phase==="day";Wt.build.hidden=!n,Wt.nightBtn.hidden=!n,Wt.skill.disabled=i.phase==="day"||i.phase==="dawn"||i.skillCd>.15,Wt.skill.textContent=i.skillCd>.15?i.skillCd.toFixed(0):gt.skill;const s=i.actors.filter(l=>l.side==="ally"),r=s.some(l=>!l.follow);Wt.rally.textContent=s.length===0?gt.rally:r?gt.follow:gt.stay,Wt.bank.hidden=!i.canBank;const a=i.hold&&i.hold.mode==="night"?i.hold.p:0;Wt.nightFill.style.width=`${Math.round(a*100)}%`;const o=i.hold&&i.hold.mode==="build"?i.hold.p:0;Wt.buildFill.style.width=`${Math.round(o*100)}%`,Wt.swapM.hidden=!n||!Kn("knight",lt),Wt.swapR.hidden=!n||!(Kn("fire",lt)&&Kn("crossbow",lt)),Wt.swapM.textContent=i.meleeAlt?Zn("长矛","Spear"):Zn("骑士","Knight"),Wt.swapR.textContent=i.rangedAlt?Zn("弩","Bow"):Zn("火矢","Fire"),d_(),f_()}function d_(){const i=rt.state.phase==="day"?rt.state.actions:[],t=i.map(n=>n.key+":"+n.cost).join("|");t!==Go&&(Go=t,Wt.choices.replaceChildren(),i.forEach((n,s)=>{const r=document.createElement("button");r.type="button",r.className="choice",r.dataset.choice=String(s);const a=gt.action(n),o=document.createElement("b");o.textContent=a.label;const l=document.createElement("small");l.textContent=`${n.cost} ${gt.gold}`;const c=document.createElement("div");c.className="meter";const h=document.createElement("span");c.appendChild(h),r.title=a.detail,r.append(o,l,c),Wt.choices.appendChild(r)})),Wt.choices.querySelectorAll(".choice").forEach((n,s)=>{const r=i[s];n.classList.toggle("armed",s===rt.state.arm),n.disabled=!r||rt.state.gold<r.cost;const a=n.querySelector("span"),o=rt.state.hold&&rt.state.hold.mode==="build"&&s===(rt.state.arm||0)?rt.state.hold.p:0,l=rt.state.hold&&rt.state.hold.mode==="build"&&(rt.state.actions.length===1||s===rt.state.arm)?rt.state.hold.p:o;a&&(a.style.width=`${Math.round(l*100)}%`)})}function f_(){const i=rt.state.result;if(!i){kr="";return}const t=`${i.win}:${i.score}:${i.stars}`;t!==kr&&(kr=t,Wt.resultTitle.textContent=i.win?gt.resultWin:gt.resultLose,Wt.resultBody.textContent=[gt.stars(i.stars),gt.resultNights(i.nights),gt.resultCastle(Math.round(i.castleRatio*100)),i.econLost?gt.resultEconBad:gt.resultEconOk,gt.resultScore(i.score)].join(`
`),Wt.next.hidden=!(i.win&&rt.level.id<10))}function p_(i){return i==="night"?gt.phaseNight:i==="dusk"?gt.phaseDusk:i==="dawn"?gt.phaseDawn:i==="win"?gt.resultWin:i==="lose"?gt.resultLose:gt.phaseDay}function Zn(i,t){return gt.lang==="zh"?i:t}function jn(){const t=Wt.menu.querySelector(".sheet")?.scrollTop??0,e=ei.map(h=>{const u=nr(h.id,lt),f=lt.stars[String(h.id)]||0;return`<button type="button" class="level${u?"":" locked"}${h.id===Te?" on":""}" data-level="${h.id}" ${u?"":"disabled"}>
      <span class="idx">${h.id}</span>
      <span class="name">${ue(gt.levelName(h.id,h.name))}</span>
      <span class="meta">${u?`${gt.nights(h.nights)} ${gt.stars(f)}`:gt.locked}</span>
      <span class="blurb">${u?ue(gt.levelBlurb(h.id,h.blurb)):""}</span>
    </button>`}).join(""),n=Ih.map(h=>{const u=dl(h.id,lt),f=lt.weapon===h.id;return`<button type="button" data-weapon="${h.id}" class="${f?"on":""}" ${u?"":"disabled"} title="${ue(u?gt.weaponDetail(h.id):gt.weaponLock(h.id))}">${ue(gt.weaponName(h.id))}</button>`}).join(""),s=pl(lt),r=hl.map(h=>{const u=ul(h,lt);return`<button type="button" class="perk${lt.perks.includes(h)?" on":""}" data-perk="${h}" ${u?"":"disabled"} title="${ue(u?gt.perkDetail(h):gt.locked)}">${ue(gt.perkName(h))}</button>`}).join(""),a=fl(lt),o=a?Uh.map(h=>{const u=lt.mutators.includes(h);return`<button type="button" data-mut="${h}" class="${u?"on":""}" title="${ue(gt.mutatorDetail(h))}">${ue(gt.mutatorName(h))}</button>`}).join(""):`<p class="locknote">${ue(gt.mutatorLock)}</p>`,l=Te===10&&a?`<label class="checkline"><input id="endless" type="checkbox" ${lt.endless?"checked":""}/> ${ue(gt.endless)}</label><p class="hint">${ue(gt.endlessHelp)}</p>`:"";Wt.menu.innerHTML=`
    <div class="head">
      <p class="kicker">${ue(gt.kicker)}</p>
      <h1>${ue(gt.title)}</h1>
      <p class="tag">${ue(gt.tagline)}</p>
      <div class="unlock-box">
        <label class="unlock"><input id="unlockAll" type="checkbox" ${lt.unlockAll?"checked":""}/> ${ue(gt.unlock)}</label>
        <p class="hint">${ue(gt.unlockHelp)}</p>
      </div>
      <p class="progress">${ue(gt.progress(lt.cleared.length))} · ★ ${Nh(lt)}</p>
    </div>
    <div class="sheet">
      <div class="section">${ue(gt.choose)}</div>
      <div class="levels">${e}</div>
      <div class="section">${ue(gt.weapon)}</div>
      <div class="chips">${n}</div>
      <div class="section">${ue(gt.perks)} · ${ue(gt.perkSlots(s))}</div>
      <div class="chips">${r}</div>
      <div class="section">${ue(gt.mutators)}</div>
      <div class="chips">${o}</div>
      ${l}
    </div>
    <div class="launch">
      <div class="row">
        <button type="button" data-act="help">${ue(gt.help)}</button>
        <button type="button" class="primary" data-act="start">${ue(gt.start)}</button>
      </div>
    </div>`;const c=Wt.menu.querySelector(".sheet");c&&(c.scrollTop=t)}function ue(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function m_(){const i=document.createElement("div");i.id="hud",i.innerHTML=`
    <div class="top">
      <span class="pill" id="gold"></span>
      <span class="pill" id="night"></span>
      <span class="pill" id="phase"></span>
      <span class="pill" id="hp"></span>
    </div>
    <div class="boss" id="boss" hidden>
      <div id="bossName"></div>
      <div class="track"><div class="fill" id="bossFill"></div></div>
    </div>
    <div class="banner" id="banner" hidden></div>
    <div class="down" id="down" hidden></div>
    <div class="stick" id="stick"><div class="knob"></div></div>
    <div class="dock">
      <div id="choices"></div>
      <div class="row">
        <button type="button" id="skill">${gt.skill}</button>
        <button type="button" id="rally">${gt.rally}</button>
        <button type="button" id="build">${gt.buildBtn}<span class="holdmeter"><span id="buildFill"></span></span></button>
        <button type="button" id="nightBtn">${gt.nightBtn}<span class="holdmeter"><span id="nightFill"></span></span></button>
        <button type="button" id="bank" hidden>${gt.bank}</button>
      </div>
      <div class="row">
        <button type="button" class="tight" data-group="1">${Zn("全军","All")}</button>
        <button type="button" class="tight" data-group="2">${Zn("近战","Melee")}</button>
        <button type="button" class="tight" data-group="3">${Zn("远程","Ranged")}</button>
        <button type="button" class="tight" data-group="4">${Zn("魔像","Golem")}</button>
        <button type="button" class="tight" id="swapM" hidden></button>
        <button type="button" class="tight" id="swapR" hidden></button>
        <button type="button" class="tight help-inline" id="helpBtn">${gt.help}</button>
      </div>
    </div>`;const t=document.createElement("div");t.id="menu",t.className="panel";const e=document.createElement("div");e.id="result",e.className="card",e.hidden=!0,e.innerHTML=`
    <h2 id="resultTitle"></h2>
    <p id="resultBody" style="white-space:pre-line"></p>
    <div class="row">
      <button type="button" id="nextBtn" class="primary">${gt.next}</button>
      <button type="button" id="retryBtn">${gt.retry}</button>
      <button type="button" id="mapBtn">${gt.map}</button>
    </div>`;const n=document.createElement("div");n.id="help",n.className="card",n.hidden=!0,n.innerHTML=`<h2>${gt.help}</h2><pre id="helpBody"></pre><button type="button" id="helpClose">${gt.close}</button>`,Ni.append(i,t,e,n);const s=_=>{const x=document.getElementById(_);if(!x)throw new Error("missing "+_);return x},r=s("stick"),a=s("build"),o=s("nightBtn"),l=s("skill"),c=s("rally"),h=s("bank"),u=s("choices");_e.bindStick(r),_e.bindHold(a,"build"),_e.bindHold(o,"night"),_e.bindTap(l,()=>{_e.skill=!0}),_e.bindTap(c,()=>{_e.rally=!0}),_e.bindTap(h,()=>{_e.bank=!0}),_e.bindTap(s("swapM"),()=>{_e.swapMelee=!0}),_e.bindTap(s("swapR"),()=>{_e.swapRanged=!0}),_e.bindTap(s("helpBtn"),()=>js(!0));for(const _ of i.querySelectorAll("[data-group]"))_e.bindTap(_,()=>{const x=Number(_.dataset.group);(x===1||x===2||x===3||x===4)&&(_e.group=x)});u.addEventListener("pointerdown",_=>{const x=_.target.closest("[data-choice]");x&&(_.preventDefault(),_e.choiceHold=Number(x.dataset.choice))});const f=()=>{_e.choiceHold=-1};u.addEventListener("pointerup",f),u.addEventListener("pointercancel",f),t.addEventListener("click",g_),t.addEventListener("change",__),s("retryBtn").addEventListener("click",()=>Zs(!0)),s("mapBtn").addEventListener("click",()=>{Oe=!1,xn(Te),jn(),document.body.dataset.mode="menu"}),s("nextBtn").addEventListener("click",()=>{Te=Math.min(10,rt.level.id+1),Zs(!0)}),s("helpClose").addEventListener("click",()=>js(!1));const m=s("helpBody");return m.textContent=gt.helpBody+(gt.lang==="zh"?`
声音是运行时合成的，没有外购曲子。`:`
The sounds are synthesized here. No purchased music.`),{menu:t,result:e,gold:s("gold"),night:s("night"),phase:s("phase"),hp:s("hp"),banner:s("banner"),down:s("down"),boss:s("boss"),bossName:s("bossName"),bossFill:s("bossFill"),choices:u,build:a,nightBtn:o,skill:l,rally:c,bank:h,swapM:s("swapM"),swapR:s("swapR"),buildFill:s("buildFill"),nightFill:s("nightFill"),resultTitle:s("resultTitle"),resultBody:s("resultBody"),next:s("nextBtn")}}function js(i){_l=i;const t=document.getElementById("help");t&&(t.hidden=!i)}function g_(i){const t=i.target,e=t.closest("[data-level]");if(e&&!e.hasAttribute("disabled")){const a=Number(e.dataset.level);if(!nr(a,lt))return;Te=a,Oe||xn(a),jn();return}const n=t.closest("[data-weapon]");if(n&&!n.hasAttribute("disabled")){const a=n.dataset.weapon;if(!dl(a,lt))return;lt.weapon=a,Es(lt),Di(lt),Oe||xn(Te),jn();return}const s=t.closest("[data-perk]");if(s&&!s.hasAttribute("disabled")){const a=s.dataset.perk;if(!ul(a,lt))return;const o=lt.perks.indexOf(a);o>=0?lt.perks.splice(o,1):lt.perks.length<pl(lt)&&lt.perks.push(a),Di(lt),Oe||xn(Te),jn();return}const r=t.closest("[data-mut]");if(r){const a=r.dataset.mut;if(!fl(lt))return;const o=lt.mutators.indexOf(a);o>=0?lt.mutators.splice(o,1):lt.mutators.push(a),Di(lt),Oe||xn(Te),jn();return}t.closest("[data-act=start]")&&Zs(!1),t.closest("[data-act=help]")&&js(!0)}function __(i){const t=i.target;t.id==="unlockAll"&&(lt.unlockAll=t.checked,Es(lt),Di(lt),nr(Te,lt)||(Te=Hh()),Oe||xn(Te),jn()),t.id==="endless"&&(lt.endless=t.checked,Di(lt),Oe||xn(Te))}function x_(){const i=[];ei.length!==10&&i.push("expected 10 levels, saw "+ei.length);const t=["castle","house","field","mill","wall","tower","barracks"];try{for(const e of["hunt","heavy","rune"])Ah(e);for(const e of["spear","crossbow","knight","fire","golem"])Rh(e);for(const e of["barrel","thrower","bat","siege","troll","slime","slimelet","necro","boss"])Ch(e);for(const e of t)Ph(e,1,null,e==="barracks"?"spear":null,!1,4,e==="wall")}catch(e){i.push("mesh "+String(e))}for(const e of ei)e.pads.some(n=>n.kind==="castle")||i.push("level "+e.id+" has no castle"),e.paths.length||i.push("level "+e.id+" has no path"),e.waves.length<e.nights&&i.push("level "+e.id+" waves "+e.waves.length+" < nights "+e.nights);try{const e=Jr(3),n=vl(e);n.unlockAll=!0,n.hasCross=!0,n.hasKnight=!0,n.hasFire=!0,n.hasGolem=!0,n.millOpen=!0,n.houseBranch=!0,n.towerBranch=!0,n.wallBranch=!0,n.castleBranch=!0,n.tutorial=!1;const s=new gl(n);s.buildAll();const r=new Set(s.state.buildings.map(c=>c.kind));for(const c of t)r.has(c)||i.push("level 3 did not build "+c);const a=new Set(s.state.actors.map(c=>c.unit).filter(c=>!!c));!a.has("spear")&&!a.has("knight")&&!a.has("crossbow")&&!a.has("fire")&&i.push("no troops"),s.forceNight();const o=ug();let l=!1;for(let c=0;c<240;c++)s.step(.1,o),s.state.actors.some(h=>h.side==="enemy")&&(l=!0);l||i.push("night spawned no enemies"),s.state.king.hp<=0&&s.state.phase!=="lose"&&i.push("king state")}catch(e){i.push("sim "+String(e))}return i}
