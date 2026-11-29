(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const m0="170",G2=0,Sd=1,H2=2,Xp=1,$p=2,Ci=3,yo=0,on=1,Un=2,Vi=0,zs=1,Dl=2,bd=3,xd=4,V2=5,ko=100,W2=101,X2=102,$2=103,Y2=104,q2=200,Z2=201,j2=202,K2=203,Zu=204,ju=205,J2=206,Q2=207,tg=208,eg=209,ng=210,ig=211,og=212,sg=213,rg=214,Ku=0,Ju=1,Qu=2,Ks=3,tf=4,ef=5,nf=6,of=7,Yp=0,ag=1,lg=2,go=0,qp=1,Zp=2,jp=3,g0=4,cg=5,Kp=6,Jp=7,Qp=300,Js=301,Qs=302,sf=303,rf=304,oc=306,ua=1e3,Xo=1001,af=1002,Fn=1003,ug=1004,Ua=1005,On=1006,Nc=1007,ho=1008,$i=1009,tm=1010,em=1011,fa=1012,v0=1013,ts=1014,Di=1015,Wi=1016,_0=1017,y0=1018,tr=1020,nm=35902,im=1021,om=1022,Yn=1023,sm=1024,rm=1025,Bs=1026,er=1027,am=1028,S0=1029,lm=1030,b0=1031,x0=1033,wl=33776,Tl=33777,El=33778,Al=33779,lf=35840,cf=35841,uf=35842,ff=35843,df=36196,hf=37492,pf=37496,mf=37808,gf=37809,vf=37810,_f=37811,yf=37812,Sf=37813,bf=37814,xf=37815,Mf=37816,wf=37817,Tf=37818,Ef=37819,Af=37820,Rf=37821,Rl=36492,Cf=36494,Pf=36495,cm=36283,If=36284,Lf=36285,Nf=36286,fg=3200,dg=3201,um=0,hg=1,co="",An="srgb",ur="srgb-linear",sc="linear",Te="srgb",us=7680,Md=519,pg=512,mg=513,gg=514,fm=515,vg=516,_g=517,yg=518,Sg=519,wd=35044,Td="300 es",Oi=2e3,Ol=2001;class fr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(n);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cl=Math.PI/180,Uf=180/Math.PI;function dr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function nn(e,t,n){return Math.max(t,Math.min(n,e))}function bg(e,t){return(e%t+t)%t}function Uc(e,t,n){return(1-n)*e+n*t}function Er(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Mn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}class mt{constructor(t=0,n=0){mt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6],this.y=o[1]*n+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),o=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*o+t.x,this.y=s*o+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,n,i,o,s,r,a,c,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,o,s,r,a,c,l)}set(t,n,i,o,s,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=o,u[2]=a,u[3]=n,u[4]=s,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,o=n.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=o[0],m=o[3],p=o[6],_=o[1],S=o[4],y=o[7],P=o[2],E=o[5],A=o[8];return s[0]=r*v+a*_+c*P,s[3]=r*m+a*S+c*E,s[6]=r*p+a*y+c*A,s[1]=l*v+u*_+f*P,s[4]=l*m+u*S+f*E,s[7]=l*p+u*y+f*A,s[2]=d*v+h*_+g*P,s[5]=d*m+h*S+g*E,s[8]=d*p+h*y+g*A,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return n*r*u-n*a*l-i*s*u+i*a*c+o*s*l-o*r*c}invert(){const t=this.elements,n=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,d=a*c-u*s,h=l*s-r*c,g=n*f+i*d+o*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(o*l-u*i)*v,t[2]=(a*i-o*r)*v,t[3]=d*v,t[4]=(u*n-o*c)*v,t[5]=(o*s-a*n)*v,t[6]=h*v,t[7]=(i*c-l*n)*v,t[8]=(r*n-i*s)*v,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-o*l,o*c,-o*(-l*r+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Dc.makeScale(t,n)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Dc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let o=0;o<9;o++)if(n[o]!==i[o])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Dc=new le;function dm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Fl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function xg(){const e=Fl("canvas");return e.style.display="block",e}const Ed={};function Vr(e){e in Ed||(Ed[e]=!0,console.warn(e))}function Mg(e,t,n){return new Promise(function(i,o){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:o();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function wg(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tg(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ge={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Te&&(e.r=Xi(e.r),e.g=Xi(e.g),e.b=Xi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Te&&(e.r=ks(e.r),e.g=ks(e.g),e.b=ks(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===co?sc:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ks(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Pd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ur]:{primaries:Ad,whitePoint:Cd,transfer:sc,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:Ad,whitePoint:Cd,transfer:Te,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});let fs;class Eg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Fl("canvas")),fs.width=t.width,fs.height=t.height;const i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Fl("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Xi(s[r]/255)*255;return i.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xi(n[i]/255)*255):n[i]=Xi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ag=0;class hm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Oc(o[r].image)):s.push(Oc(o[r]))}else s=Oc(o);i.url=s}return n||(t.images[this.uuid]=i),i}}function Oc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Eg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rg=0;class dn extends fr{constructor(t=dn.DEFAULT_IMAGE,n=dn.DEFAULT_MAPPING,i=Xo,o=Xo,s=On,r=ho,a=Yn,c=$i,l=dn.DEFAULT_ANISOTROPY,u=co){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=dr(),this.name="",this.source=new hm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Xo:t.x=t.x<0?0:1;break;case af:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Xo:t.y=t.y<0?0:1;break;case af:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Qp;dn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,n=0,i=0,o=1){Oe.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,o){return this.x=t,this.y=n,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,o,s;const c=t.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(l+1)/2,y=(h+1)/2,P=(p+1)/2,E=(u+d)/4,A=(f+v)/4,R=(g+m)/4;return S>y&&S>P?S<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(S),o=E/i,s=A/i):y>P?y<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),i=E/o,s=R/o):P<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(P),i=A/s,o=R/s),this.set(i,o,s,n),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cg extends fr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Oe(0,0,t,n),this.scissorTest=!1,this.viewport=new Oe(0,0,t,n);const o={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new dn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,o=t.textures.length;i<o;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new hm(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Cg{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class pm extends dn{constructor(t=null,n=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pg extends dn{constructor(t=null,n=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ba{constructor(t=0,n=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=o}static slerpFlat(t,n,i,o,s,r,a){let c=i[o+0],l=i[o+1],u=i[o+2],f=i[o+3];const d=s[r+0],h=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=u,t[n+3]=f;return}if(a===1){t[n+0]=d,t[n+1]=h,t[n+2]=g,t[n+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a;const p=c*d+l*h+u*g+f*v,_=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const P=Math.sqrt(S),E=Math.atan2(P,p*_);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}const y=a*_;if(c=c*m+d*y,l=l*m+h*y,u=u*m+g*y,f=f*m+v*y,m===1-a){const P=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=P,l*=P,u*=P,f*=P}}t[n]=c,t[n+1]=l,t[n+2]=u,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,o,s,r){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],f=s[r],d=s[r+1],h=s[r+2],g=s[r+3];return t[n]=a*g+u*f+c*h-l*d,t[n+1]=c*g+u*d+l*f-a*h,t[n+2]=l*g+u*h+a*d-c*f,t[n+3]=u*g-a*f-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,o){return this._x=t,this._y=n,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),f=a(s/2),d=c(i/2),h=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],o=n[4],s=n[8],r=n[1],a=n[5],c=n[9],l=n[2],u=n[6],f=n[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(r-o)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(o+r)/h,this._z=(s+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-l)/h,this._x=(o+r)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(r-o)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,n/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,o=t._y,s=t._z,r=t._w,a=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-i*l,this._z=s*u+r*l+i*c-o*a,this._w=r*u-i*a-o*c-s*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-n;return this._w=h*r+n*this._w,this._x=h*i+n*this._x,this._y=h*o+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-n)*u)/l,d=Math.sin(n*u)/l;return this._w=r*f+this._w*d,this._x=i*f+this._x*d,this._y=o*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,n=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ld.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*o,this.y=s[1]*n+s[4]*i+s[7]*o,this.z=s[2]*n+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,o=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(t){const n=this.x,i=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*o-a*i),u=2*(a*n-s*o),f=2*(s*i-r*n);return this.x=n+c*l+r*f-a*u,this.y=i+c*u+a*l-s*f,this.z=o+c*f+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*o,this.y=s[1]*n+s[5]*i+s[9]*o,this.z=s[2]*n+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,o=t.y,s=t.z,r=n.x,a=n.y,c=n.z;return this.x=o*c-s*a,this.y=s*r-i*c,this.z=i*a-o*r,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return n*n+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const o=Math.sin(n)*t;return this.x=o*Math.sin(i),this.y=Math.cos(n)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fc=new B,Ld=new ba;class xa{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Kn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Kn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Kn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Kn):Kn.fromBufferAttribute(s,r),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),Oa.subVectors(this.max,Ar),ds.subVectors(t.a,Ar),hs.subVectors(t.b,Ar),ps.subVectors(t.c,Ar),Ji.subVectors(hs,ds),Qi.subVectors(ps,hs),Mo.subVectors(ds,ps);let n=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Mo.z,Mo.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Mo.z,0,-Mo.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Mo.y,Mo.x,0];return!zc(n,ds,hs,ps,Oa)||(n=[1,0,0,0,1,0,0,0,1],!zc(n,ds,hs,ps,Oa))?!1:(Fa.crossVectors(Ji,Qi),n=[Fa.x,Fa.y,Fa.z],zc(n,ds,hs,ps,Oa))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new B,new B,new B,new B,new B,new B,new B,new B],Kn=new B,Da=new xa,ds=new B,hs=new B,ps=new B,Ji=new B,Qi=new B,Mo=new B,Ar=new B,Oa=new B,Fa=new B,wo=new B;function zc(e,t,n,i,o){for(let s=0,r=e.length-3;s<=r;s+=3){wo.fromArray(e,s);const a=o.x*Math.abs(wo.x)+o.y*Math.abs(wo.y)+o.z*Math.abs(wo.z),c=t.dot(wo),l=n.dot(wo),u=i.dot(wo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ig=new xa,Rr=new B,Bc=new B;class Ma{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):Ig.setFromPoints(t).getCenter(i);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);const n=Rr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),o=(i-this.radius)*.5;this.center.addScaledVector(Rr,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Bc)),this.expandByPoint(Rr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new B,kc=new B,za=new B,to=new B,Gc=new B,Ba=new B,Hc=new B;class rc{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=wi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,n),wi.distanceToSquared(t))}distanceSqToSegment(t,n,i,o){kc.copy(t).add(n).multiplyScalar(.5),za.copy(n).sub(t).normalize(),to.copy(this.origin).sub(kc);const s=t.distanceTo(n)*.5,r=-this.direction.dot(za),a=to.dot(this.direction),c=-to.dot(za),l=to.lengthSq(),u=Math.abs(1-r*r);let f,d,h,g;if(u>0)if(f=r*c-a,d=r*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){const v=1/u;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-r*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(r*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=r>0?-s:s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(kc).addScaledVector(za,d),h}intersectSphere(t,n){wi.subVectors(t.center,this.origin);const i=wi.dot(this.direction),o=wi.dot(wi)-i*i,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,o=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,o=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,n)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,n,i,o,s){Gc.subVectors(n,t),Ba.subVectors(i,t),Hc.crossVectors(Gc,Ba);let r=this.direction.dot(Hc),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;to.subVectors(this.origin,t);const c=a*this.direction.dot(Ba.crossVectors(to,Ba));if(c<0)return null;const l=a*this.direction.dot(Gc.cross(to));if(l<0||c+l>r)return null;const u=-a*to.dot(Hc);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m)}set(t,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,o=1/ms.setFromMatrixColumn(t,0).length(),s=1/ms.setFromMatrixColumn(t,1).length(),r=1/ms.setFromMatrixColumn(t,2).length();return n[0]=i[0]*o,n[1]=i[1]*o,n[2]=i[2]*o,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,o=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const d=r*u,h=r*f,g=a*u,v=a*f;n[0]=c*u,n[4]=-c*f,n[8]=l,n[1]=h+g*l,n[5]=d-v*l,n[9]=-a*c,n[2]=v-d*l,n[6]=g+h*l,n[10]=r*c}else if(t.order==="YXZ"){const d=c*u,h=c*f,g=l*u,v=l*f;n[0]=d+v*a,n[4]=g*a-h,n[8]=r*l,n[1]=r*f,n[5]=r*u,n[9]=-a,n[2]=h*a-g,n[6]=v+d*a,n[10]=r*c}else if(t.order==="ZXY"){const d=c*u,h=c*f,g=l*u,v=l*f;n[0]=d-v*a,n[4]=-r*f,n[8]=g+h*a,n[1]=h+g*a,n[5]=r*u,n[9]=v-d*a,n[2]=-r*l,n[6]=a,n[10]=r*c}else if(t.order==="ZYX"){const d=r*u,h=r*f,g=a*u,v=a*f;n[0]=c*u,n[4]=g*l-h,n[8]=d*l+v,n[1]=c*f,n[5]=v*l+d,n[9]=h*l-g,n[2]=-l,n[6]=a*c,n[10]=r*c}else if(t.order==="YZX"){const d=r*c,h=r*l,g=a*c,v=a*l;n[0]=c*u,n[4]=v-d*f,n[8]=g*f+h,n[1]=f,n[5]=r*u,n[9]=-a*u,n[2]=-l*u,n[6]=h*f+g,n[10]=d-v*f}else if(t.order==="XZY"){const d=r*c,h=r*l,g=a*c,v=a*l;n[0]=c*u,n[4]=-f,n[8]=l*u,n[1]=d*f+v,n[5]=r*u,n[9]=h*f-g,n[2]=g*f-h,n[6]=a*u,n[10]=v*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Ng)}lookAt(t,n,i){const o=this.elements;return In.subVectors(t,n),In.lengthSq()===0&&(In.z=1),In.normalize(),eo.crossVectors(i,In),eo.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),eo.crossVectors(i,In)),eo.normalize(),ka.crossVectors(In,eo),o[0]=eo.x,o[4]=ka.x,o[8]=In.x,o[1]=eo.y,o[5]=ka.y,o[9]=In.y,o[2]=eo.z,o[6]=ka.z,o[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,o=n.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],S=i[7],y=i[11],P=i[15],E=o[0],A=o[4],R=o[8],M=o[12],x=o[1],T=o[5],N=o[9],U=o[13],F=o[2],k=o[6],z=o[10],Y=o[14],H=o[3],q=o[7],nt=o[11],it=o[15];return s[0]=r*E+a*x+c*F+l*H,s[4]=r*A+a*T+c*k+l*q,s[8]=r*R+a*N+c*z+l*nt,s[12]=r*M+a*U+c*Y+l*it,s[1]=u*E+f*x+d*F+h*H,s[5]=u*A+f*T+d*k+h*q,s[9]=u*R+f*N+d*z+h*nt,s[13]=u*M+f*U+d*Y+h*it,s[2]=g*E+v*x+m*F+p*H,s[6]=g*A+v*T+m*k+p*q,s[10]=g*R+v*N+m*z+p*nt,s[14]=g*M+v*U+m*Y+p*it,s[3]=_*E+S*x+y*F+P*H,s[7]=_*A+S*T+y*k+P*q,s[11]=_*R+S*N+y*z+P*nt,s[15]=_*M+S*U+y*Y+P*it,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*f-o*l*f-s*a*d+i*l*d+o*a*h-i*c*h)+v*(+n*c*h-n*l*d+s*r*d-o*r*h+o*l*u-s*c*u)+m*(+n*l*f-n*a*h-s*r*f+i*r*h+s*a*u-i*l*u)+p*(-o*a*u-n*c*f+n*a*d+o*r*f-i*r*d+i*c*u)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,S=g*d*l-u*m*l-g*c*h+r*m*h+u*c*p-r*d*p,y=u*v*l-g*f*l+g*a*h-r*v*h-u*a*p+r*f*p,P=g*f*c-u*v*c-g*a*d+r*v*d+u*a*m-r*f*m,E=n*_+i*S+o*y+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(v*d*s-f*m*s-v*o*h+i*m*h+f*o*p-i*d*p)*A,t[2]=(a*m*s-v*c*s+v*o*l-i*m*l-a*o*p+i*c*p)*A,t[3]=(f*c*s-a*d*s-f*o*l+i*d*l+a*o*h-i*c*h)*A,t[4]=S*A,t[5]=(u*m*s-g*d*s+g*o*h-n*m*h-u*o*p+n*d*p)*A,t[6]=(g*c*s-r*m*s-g*o*l+n*m*l+r*o*p-n*c*p)*A,t[7]=(r*d*s-u*c*s+u*o*l-n*d*l-r*o*h+n*c*h)*A,t[8]=y*A,t[9]=(g*f*s-u*v*s-g*i*h+n*v*h+u*i*p-n*f*p)*A,t[10]=(r*v*s-g*a*s+g*i*l-n*v*l-r*i*p+n*a*p)*A,t[11]=(u*a*s-r*f*s-u*i*l+n*f*l+r*i*h-n*a*h)*A,t[12]=P*A,t[13]=(u*v*o-g*f*o+g*i*d-n*v*d-u*i*m+n*f*m)*A,t[14]=(g*a*o-r*v*o-g*i*c+n*v*c+r*i*m-n*a*m)*A,t[15]=(r*f*o-u*a*o+u*i*c-n*f*c-r*i*d+n*a*d)*A,this}scale(t){const n=this.elements,i=t.x,o=t.y,s=t.z;return n[0]*=i,n[4]*=o,n[8]*=s,n[1]*=i,n[5]*=o,n[9]*=s,n[2]*=i,n[6]*=o,n[10]*=s,n[3]*=i,n[7]*=o,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,o))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),o=Math.sin(n),s=1-i,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,o,s,r){return this.set(1,i,s,0,t,1,r,0,n,o,1,0,0,0,0,1),this}compose(t,n,i){const o=this.elements,s=n._x,r=n._y,a=n._z,c=n._w,l=s+s,u=r+r,f=a+a,d=s*l,h=s*u,g=s*f,v=r*u,m=r*f,p=a*f,_=c*l,S=c*u,y=c*f,P=i.x,E=i.y,A=i.z;return o[0]=(1-(v+p))*P,o[1]=(h+y)*P,o[2]=(g-S)*P,o[3]=0,o[4]=(h-y)*E,o[5]=(1-(d+p))*E,o[6]=(m+_)*E,o[7]=0,o[8]=(g+S)*A,o[9]=(m-_)*A,o[10]=(1-(d+v))*A,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,i){const o=this.elements;let s=ms.set(o[0],o[1],o[2]).length();const r=ms.set(o[4],o[5],o[6]).length(),a=ms.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Jn.copy(this);const l=1/s,u=1/r,f=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,n.setFromRotationMatrix(Jn),i.x=s,i.y=r,i.z=a,this}makePerspective(t,n,i,o,s,r,a=Oi){const c=this.elements,l=2*s/(n-t),u=2*s/(i-o),f=(n+t)/(n-t),d=(i+o)/(i-o);let h,g;if(a===Oi)h=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ol)h=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,o,s,r,a=Oi){const c=this.elements,l=1/(n-t),u=1/(i-o),f=1/(r-s),d=(n+t)*l,h=(i+o)*u;let g,v;if(a===Oi)g=(r+s)*f,v=-2*f;else if(a===Ol)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let o=0;o<16;o++)if(n[o]!==i[o])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const ms=new B,Jn=new Ee,Lg=new B(0,0,0),Ng=new B(1,1,1),eo=new B,ka=new B,In=new B,Nd=new Ee,Ud=new ba;class Yi{constructor(t=0,n=0,i=0,o=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,o=this._order){return this._x=t,this._y=n,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],f=o[2],d=o[6],h=o[10];switch(n){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class M0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ug=0;const Dd=new B,gs=new ba,Ti=new Ee,Ga=new B,Cr=new B,Dg=new B,Og=new ba,Od=new B(1,0,0),Fd=new B(0,1,0),zd=new B(0,0,1),Bd={type:"added"},Fg={type:"removed"},vs={type:"childadded",child:null},Vc={type:"childremoved",child:null};class $e extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new B,n=new Yi,i=new ba,o=new B(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ee},normalMatrix:{value:new le}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new M0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return gs.setFromAxisAngle(t,n),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,n){return gs.setFromAxisAngle(t,n),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Od,t)}rotateY(t){return this.rotateOnAxis(Fd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,n){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Od,t)}translateY(t){return this.translateOnAxis(Fd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ga.copy(t):Ga.set(t,n,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Cr,Ga,this.up):Ti.lookAt(Ga,Cr,this.up),this.quaternion.setFromRotationMatrix(Ti),o&&(Ti.extractRotation(o.matrixWorld),gs.setFromRotationMatrix(Ti),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Fg),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(n){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),d=r(t.skeletons),h=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=o,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}$e.DEFAULT_UP=new B(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new B,Ei=new B,Wc=new B,Ai=new B,_s=new B,ys=new B,kd=new B,Xc=new B,$c=new B,Yc=new B,qc=new Oe,Zc=new Oe,jc=new Oe;class Xn{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,o){o.subVectors(i,n),Qn.subVectors(t,n),o.cross(Qn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,n,i,o,s){Qn.subVectors(o,n),Ei.subVectors(i,n),Wc.subVectors(t,n);const r=Qn.dot(Qn),a=Qn.dot(Ei),c=Qn.dot(Wc),l=Ei.dot(Ei),u=Ei.dot(Wc),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(l*c-a*u)*d,g=(r*u-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(t,n,i,o){return this.getBarycoord(t,n,i,o,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,n,i,o,s,r,a,c){return this.getBarycoord(t,n,i,o,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ai.x),c.addScaledVector(r,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(t,n,i,o,s,r){return qc.setScalar(0),Zc.setScalar(0),jc.setScalar(0),qc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,i),jc.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(qc,s.x),r.addScaledVector(Zc,s.y),r.addScaledVector(jc,s.z),r}static isFrontFacing(t,n,i,o){return Qn.subVectors(i,n),Ei.subVectors(t,n),Qn.cross(Ei).dot(o)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,o){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,i,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Qn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Xn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,o,s){return Xn.getInterpolation(t,this.a,this.b,this.c,n,i,o,s)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,o=this.b,s=this.c;let r,a;_s.subVectors(o,i),ys.subVectors(s,i),Xc.subVectors(t,i);const c=_s.dot(Xc),l=ys.dot(Xc);if(c<=0&&l<=0)return n.copy(i);$c.subVectors(t,o);const u=_s.dot($c),f=ys.dot($c);if(u>=0&&f<=u)return n.copy(o);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),n.copy(i).addScaledVector(_s,r);Yc.subVectors(t,s);const h=_s.dot(Yc),g=ys.dot(Yc);if(g>=0&&h<=g)return n.copy(s);const v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(ys,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return kd.subVectors(s,o),a=(f-u)/(f-u+(h-g)),n.copy(o).addScaledVector(kd,a);const p=1/(m+v+d);return r=v*p,a=d*p,n.copy(i).addScaledVector(_s,r).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},no={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Kc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class At{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,n),this}setRGB(t,n,i,o=ge.workingColorSpace){return this.r=t,this.g=n,this.b=i,ge.toWorkingColorSpace(this,o),this}setHSL(t,n,i,o=ge.workingColorSpace){if(t=bg(t,1),n=nn(n,0,1),i=nn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Kc(r,s,t+1/3),this.g=Kc(r,s,t),this.b=Kc(r,s,t-1/3)}return ge.toWorkingColorSpace(this,o),this}setStyle(t,n=An){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=An){const i=mm[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return ge.fromWorkingColorSpace(ln.copy(this),t),Math.round(nn(ln.r*255,0,255))*65536+Math.round(nn(ln.g*255,0,255))*256+Math.round(nn(ln.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ge.workingColorSpace){ge.fromWorkingColorSpace(ln.copy(this),n);const i=ln.r,o=ln.g,s=ln.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(o-s)/f+(o<s?6:0);break;case o:c=(s-i)/f+2;break;case s:c=(i-o)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,n=ge.workingColorSpace){return ge.fromWorkingColorSpace(ln.copy(this),n),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=An){ge.fromWorkingColorSpace(ln.copy(this),t);const n=ln.r,i=ln.g,o=ln.b;return t!==An?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,n,i){return this.getHSL(no),this.setHSL(no.h+t,no.s+n,no.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(no),t.getHSL(Ha);const i=Uc(no.h,Ha.h,n),o=Uc(no.s,Ha.s,n),s=Uc(no.l,Ha.l,n);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*o,this.g=s[1]*n+s[4]*i+s[7]*o,this.b=s[2]*n+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new At;At.NAMES=mm;let zg=0;class is extends fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=dr(),this.name="",this.blending=zs,this.side=yo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=ju,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==yo&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zu&&(i.blendSrc=this.blendSrc),this.blendDst!==ju&&(i.blendDst=this.blendDst),this.blendEquation!==ko&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Md&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(n){const s=o(t.textures),r=o(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const o=n.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new B,Va=new mt;class hn{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=wd,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=n.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Va.fromBufferAttribute(this,n),Va.applyMatrix3(t),this.setXY(n,Va.x,Va.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)We.fromBufferAttribute(this,n),We.applyMatrix3(t),this.setXYZ(n,We.x,We.y,We.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)We.fromBufferAttribute(this,n),We.applyMatrix4(t),this.setXYZ(n,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)We.fromBufferAttribute(this,n),We.applyNormalMatrix(t),this.setXYZ(n,We.x,We.y,We.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)We.fromBufferAttribute(this,n),We.transformDirection(t),this.setXYZ(n,We.x,We.y,We.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Er(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Er(n,this.array)),n}setX(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Er(n,this.array)),n}setY(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Er(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Er(n,this.array)),n}setW(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,o){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),o=Mn(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,n,i,o,s){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),o=Mn(o,this.array),s=Mn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wd&&(t.usage=this.usage),t}}class gm extends hn{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class vm extends hn{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class Zt extends hn{constructor(t,n,i){super(new Float32Array(t),n,i)}}let Bg=0;const kn=new Ee,Jc=new $e,Ss=new B,Ln=new xa,Pr=new xa,Ze=new B;class pe extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dm(t)?vm:gm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new le().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,n,i){return kn.makeTranslation(t,n,i),this.applyMatrix4(kn),this}scale(t,n,i){return kn.makeScale(t,n,i),this.applyMatrix4(kn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(i,3))}else{for(let i=0,o=n.count;i<o;i++){const s=t[i];n.setXYZ(i,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,o=n.length;i<o;i++){const s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){const a=n[s];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Ln.min,Pr.min),Ln.expandByPoint(Ze),Ze.addVectors(Ln.max,Pr.max),Ln.expandByPoint(Ze)):(Ln.expandByPoint(Pr.min),Ln.expandByPoint(Pr.max))}Ln.getCenter(i);let o=0;for(let s=0,r=t.count;s<r;s++)Ze.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(Ze));if(n)for(let s=0,r=n.length;s<r;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ze.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(t,l),Ze.add(Ss)),o=Math.max(o,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,o=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new B,c[R]=new B;const l=new B,u=new B,f=new B,d=new mt,h=new mt,g=new mt,v=new B,m=new B;function p(R,M,x){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,x),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),u.sub(l),f.sub(l),h.sub(d),g.sub(d);const T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(T),a[R].add(v),a[M].add(v),a[x].add(v),c[R].add(m),c[M].add(m),c[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,M=_.length;R<M;++R){const x=_[R],T=x.start,N=x.count;for(let U=T,F=T+N;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const S=new B,y=new B,P=new B,E=new B;function A(R){P.fromBufferAttribute(o,R),E.copy(P);const M=a[R];S.copy(M),S.sub(P.multiplyScalar(P.dot(M))).normalize(),y.crossVectors(E,M);const T=y.dot(c[R])<0?-1:1;r.setXYZW(R,S.x,S.y,S.z,T)}for(let R=0,M=_.length;R<M;++R){const x=_[R],T=x.start,N=x.count;for(let U=T,F=T+N;U<F;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const o=new B,s=new B,r=new B,a=new B,c=new B,l=new B,u=new B,f=new B;if(t)for(let d=0,h=t.count;d<h;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);o.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,m),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=n.count;d<h;d+=3)o.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),r.fromBufferAttribute(n,d+2),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ze.fromBufferAttribute(t,n),Ze.normalize(),t.setXYZ(n,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new hn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new pe,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=t(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=t(d,i);c.push(h)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(o[c]=u,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const o=t.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(n))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(n));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gd=new Ee,To=new rc,Wa=new Ma,Hd=new B,Xa=new B,$a=new B,Ya=new B,Qc=new B,qa=new B,Vd=new B,Za=new B;class gt extends $e{constructor(t=new pe,n=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){qa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(Qc.fromBufferAttribute(f,t),r?qa.addScaledVector(Qc,u):qa.addScaledVector(Qc.sub(n),u))}n.add(qa)}return n}raycast(t,n){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),To.copy(t.ray).recast(t.near),!(Wa.containsPoint(To.origin)===!1&&(To.intersectSphere(Wa,Hd)===null||To.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(Gd.copy(s).invert(),To.copy(t.ray).applyMatrix4(Gd),!(i.boundingBox!==null&&To.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,To)))}_computeIntersections(t,n,i){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,P=S;y<P;y+=3){const E=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);o=ja(this,p,t,i,l,u,f,E,A,R),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,n.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);o=ja(this,r,t,i,l,u,f,_,S,y),o&&(o.faceIndex=Math.floor(m/3),n.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,P=S;y<P;y+=3){const E=y,A=y+1,R=y+2;o=ja(this,p,t,i,l,u,f,E,A,R),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,n.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=m,S=m+1,y=m+2;o=ja(this,r,t,i,l,u,f,_,S,y),o&&(o.faceIndex=Math.floor(m/3),n.push(o))}}}}function kg(e,t,n,i,o,s,r,a){let c;if(t.side===on?c=i.intersectTriangle(r,s,o,!0,a):c=i.intersectTriangle(o,s,r,t.side===yo,a),c===null)return null;Za.copy(a),Za.applyMatrix4(e.matrixWorld);const l=n.ray.origin.distanceTo(Za);return l<n.near||l>n.far?null:{distance:l,point:Za.clone(),object:e}}function ja(e,t,n,i,o,s,r,a,c,l){e.getVertexPosition(a,Xa),e.getVertexPosition(c,$a),e.getVertexPosition(l,Ya);const u=kg(e,t,n,i,Xa,$a,Ya,Vd);if(u){const f=new B;Xn.getBarycoord(Vd,Xa,$a,Ya,f),o&&(u.uv=Xn.getInterpolatedAttribute(o,a,c,l,f,new mt)),s&&(u.uv1=Xn.getInterpolatedAttribute(s,a,c,l,f,new mt)),r&&(u.normal=Xn.getInterpolatedAttribute(r,a,c,l,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new B,materialIndex:0};Xn.getNormal(Xa,$a,Ya,d.normal),u.face=d,u.barycoord=f}return u}class te extends pe{constructor(t=1,n=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,n,t,r,s,0),g("z","y","x",1,-1,i,n,-t,r,s,1),g("x","z","y",1,1,t,i,n,o,r,2),g("x","z","y",1,-1,t,i,-n,o,r,3),g("x","y","z",1,-1,t,n,i,o,s,4),g("x","y","z",-1,-1,t,n,-i,o,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(f,2));function g(v,m,p,_,S,y,P,E,A,R,M){const x=y/A,T=P/R,N=y/2,U=P/2,F=E/2,k=A+1,z=R+1;let Y=0,H=0;const q=new B;for(let nt=0;nt<z;nt++){const it=nt*T-U;for(let St=0;St<k;St++){const Lt=St*x-N;q[v]=Lt*_,q[m]=it*S,q[p]=F,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=E>0?1:-1,u.push(q.x,q.y,q.z),f.push(St/A),f.push(1-nt/R),Y+=1}}for(let nt=0;nt<R;nt++)for(let it=0;it<A;it++){const St=d+it+k*nt,Lt=d+it+k*(nt+1),G=d+(it+1)+k*(nt+1),K=d+(it+1)+k*nt;c.push(St,Lt,K),c.push(Lt,G,K),H+=6}a.addGroup(h,H,M),h+=H,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function nr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const o=e[n][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=o.clone():Array.isArray(o)?t[n][i]=o.slice():t[n][i]=o}}return t}function vn(e){const t={};for(let n=0;n<e.length;n++){const i=nr(e[n]);for(const o in i)t[o]=i[o]}return t}function Gg(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _m(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}const da={clone:nr,merge:vn};var Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?n.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[o]={type:"m4",value:r.toArray()}:n.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ym extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Oi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const io=new B,Wd=new mt,Xd=new mt;class Wn extends ym{constructor(t=50,n=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Uf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uf*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){io.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(io.x,io.y).multiplyScalar(-t/io.z),io.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(io.x,io.y).multiplyScalar(-t/io.z)}getViewSize(t,n){return this.getViewBounds(t,Wd,Xd),n.subVectors(Xd,Wd)}setViewOffset(t,n,i,o,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*n,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,n-=r.offsetY*i/l,o*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const bs=-90,xs=1;class Wg extends $e{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Wn(bs,xs,t,n);o.layers=this.layers,this.add(o);const s=new Wn(bs,xs,t,n);s.layers=this.layers,this.add(s);const r=new Wn(bs,xs,t,n);r.layers=this.layers,this.add(r);const a=new Wn(bs,xs,t,n);a.layers=this.layers,this.add(a);const c=new Wn(bs,xs,t,n);c.layers=this.layers,this.add(c);const l=new Wn(bs,xs,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,o,s,r,a,c]=n;for(const l of n)this.remove(l);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(n,s),t.setRenderTarget(i,1,o),t.render(n,r),t.setRenderTarget(i,2,o),t.render(n,a),t.setRenderTarget(i,3,o),t.render(n,c),t.setRenderTarget(i,4,o),t.render(n,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,o),t.render(n,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Sm extends dn{constructor(t,n,i,o,s,r,a,c,l,u){t=t!==void 0?t:[],n=n!==void 0?n:Js,super(t,n,i,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xg extends ci{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new Sm(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:On}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new te(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Vi});s.uniforms.tEquirect.value=n;const r=new gt(o,s),a=n.minFilter;return n.minFilter===ho&&(n.minFilter=On),new Wg(1,10,this).update(t,r),n.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,n,i,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,o);t.setRenderTarget(s)}}const tu=new B,$g=new B,Yg=new le;class ao{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,o){return this.normal.set(t,n,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const o=tu.subVectors(i,n).cross($g.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(tu),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Yg.getNormalMatrix(t),o=this.coplanarPoint(tu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Eo=new Ma,Ka=new B;class w0{constructor(t=new ao,n=new ao,i=new ao,o=new ao,s=new ao,r=new ao){this.planes=[t,n,i,o,s,r]}set(t,n,i,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Oi){const i=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],f=o[6],d=o[7],h=o[8],g=o[9],v=o[10],m=o[11],p=o[12],_=o[13],S=o[14],y=o[15];if(i[0].setComponents(c-s,d-l,m-h,y-p).normalize(),i[1].setComponents(c+s,d+l,m+h,y+p).normalize(),i[2].setComponents(c+r,d+u,m+g,y+_).normalize(),i[3].setComponents(c-r,d-u,m-g,y-_).normalize(),i[4].setComponents(c-a,d-f,m-v,y-S).normalize(),n===Oi)i[5].setComponents(c+a,d+f,m+v,y+S).normalize();else if(n===Ol)i[5].setComponents(a,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(t){return Eo.center.set(0,0,0),Eo.radius=.7071067811865476,Eo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(t){const n=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const o=n[i];if(Ka.x=o.normal.x>0?t.max.x:t.min.x,Ka.y=o.normal.y>0?t.max.y:t.min.y,Ka.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bm(){let e=null,t=!1,n=null,i=null;function o(s,r){n(s,r),i=e.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(o),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function qg(e){const t=new WeakMap;function n(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=e.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=e.SHORT;else if(l instanceof Uint32Array)h=e.UNSIGNED_INT;else if(l instanceof Int32Array)h=e.INT;else if(l instanceof Int8Array)h=e.BYTE;else if(l instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(e.bindBuffer(l,a),f.length===0)e.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];e.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class wa extends pe{constructor(t=1,n=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:o};const s=t/2,r=n/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,f=t/a,d=n/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const _=p*d-r;for(let S=0;S<l;S++){const y=S*f-s;g.push(y,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const S=_+l*p,y=_+l*(p+1),P=_+1+l*(p+1),E=_+1+l*p;h.push(S,y,E),h.push(y,P,E)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wa(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Yv=`struct PhysicalMaterial {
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
}`,qv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,by=`#define TOON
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
}`,xy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ty=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Zg,alphahash_pars_fragment:jg,alphamap_fragment:Kg,alphamap_pars_fragment:Jg,alphatest_fragment:Qg,alphatest_pars_fragment:tv,aomap_fragment:ev,aomap_pars_fragment:nv,batching_pars_vertex:iv,batching_vertex:ov,begin_vertex:sv,beginnormal_vertex:rv,bsdfs:av,iridescence_fragment:lv,bumpmap_pars_fragment:cv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:hv,color_fragment:pv,color_pars_fragment:mv,color_pars_vertex:gv,color_vertex:vv,common:_v,cube_uv_reflection_fragment:yv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:bv,displacementmap_vertex:xv,emissivemap_fragment:Mv,emissivemap_pars_fragment:wv,colorspace_fragment:Tv,colorspace_pars_fragment:Ev,envmap_fragment:Av,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Cv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Gv,envmap_vertex:Iv,fog_vertex:Lv,fog_pars_vertex:Nv,fog_fragment:Uv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Fv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:Bv,lights_pars_begin:kv,lights_toon_fragment:Hv,lights_toon_pars_fragment:Vv,lights_phong_fragment:Wv,lights_phong_pars_fragment:Xv,lights_physical_fragment:$v,lights_physical_pars_fragment:Yv,lights_fragment_begin:qv,lights_fragment_maps:Zv,lights_fragment_end:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:Qv,logdepthbuf_vertex:t_,map_fragment:e_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:o_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:u_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:h_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:b_,opaque_fragment:x_,packing:M_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:E_,dithering_pars_fragment:A_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:N_,skinbase_vertex:U_,skinning_pars_vertex:D_,skinning_vertex:O_,skinnormal_vertex:F_,specularmap_fragment:z_,specularmap_pars_fragment:B_,tonemapping_fragment:k_,tonemapping_pars_fragment:G_,transmission_fragment:H_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:$_,worldpos_vertex:Y_,background_vert:q_,background_frag:Z_,backgroundCube_vert:j_,backgroundCube_frag:K_,cube_vert:J_,cube_frag:Q_,depth_vert:ty,depth_frag:ey,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:oy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:ay,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:hy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:vy,meshphysical_vert:_y,meshphysical_frag:yy,meshtoon_vert:Sy,meshtoon_frag:by,points_vert:xy,points_frag:My,shadow_vert:wy,shadow_frag:Ty,sprite_vert:Ey,sprite_frag:Ay},Ft={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},vi={basic:{uniforms:vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new At(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:vn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:vn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new At(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:vn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:vn([Ft.points,Ft.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:vn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:vn([Ft.common,Ft.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:vn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:vn([Ft.sprite,Ft.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:vn([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:vn([Ft.lights,Ft.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};vi.physical={uniforms:vn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Ja={r:0,b:0,g:0},Ao=new Yi,Ry=new Ee;function Cy(e,t,n,i,o,s,r){const a=new At(0);let c=s===!0?0:1,l,u,f=null,d=0,h=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?n:t).get(S)),S}function v(_){let S=!1;const y=g(_);y===null?p(a,c):y&&y.isColor&&(p(y,1),S=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(_,S){const y=g(S);y&&(y.isCubeTexture||y.mapping===oc)?(u===void 0&&(u=new gt(new te(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:nr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Ao.copy(S.backgroundRotation),Ao.x*=-1,Ao.y*=-1,Ao.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ao.y*=-1,Ao.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Ao)),u.material.toneMapped=ge.getTransfer(y.colorSpace)!==Te,(f!==y||d!==y.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,h=e.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new wa(2,2),new un({name:"BackgroundMaterial",uniforms:nr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:yo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(y.colorSpace)!==Te,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(Ja,_m(e)),i.buffers.color.setClear(Ja.r,Ja.g,Ja.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m}}function Py(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},o=d(null);let s=o,r=!1;function a(x,T,N,U,F){let k=!1;const z=f(U,N,T);s!==z&&(s=z,l(s.object)),k=h(x,U,N,F),k&&g(x,U,N,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,y(x,T,N,U),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return e.createVertexArray()}function l(x){return e.bindVertexArray(x)}function u(x){return e.deleteVertexArray(x)}function f(x,T,N){const U=N.wireframe===!0;let F=i[x.id];F===void 0&&(F={},i[x.id]=F);let k=F[T.id];k===void 0&&(k={},F[T.id]=k);let z=k[U];return z===void 0&&(z=d(c()),k[U]=z),z}function d(x){const T=[],N=[],U=[];for(let F=0;F<n;F++)T[F]=0,N[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:N,attributeDivisors:U,object:x,attributes:{},index:null}}function h(x,T,N,U){const F=s.attributes,k=T.attributes;let z=0;const Y=N.getAttributes();for(const H in Y)if(Y[H].location>=0){const nt=F[H];let it=k[H];if(it===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),nt===void 0||nt.attribute!==it||it&&nt.data!==it.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function g(x,T,N,U){const F={},k=T.attributes;let z=0;const Y=N.getAttributes();for(const H in Y)if(Y[H].location>=0){let nt=k[H];nt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor));const it={};it.attribute=nt,nt&&nt.data&&(it.data=nt.data),F[H]=it,z++}s.attributes=F,s.attributesNum=z,s.index=U}function v(){const x=s.newAttributes;for(let T=0,N=x.length;T<N;T++)x[T]=0}function m(x){p(x,0)}function p(x,T){const N=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;N[x]=1,U[x]===0&&(e.enableVertexAttribArray(x),U[x]=1),F[x]!==T&&(e.vertexAttribDivisor(x,T),F[x]=T)}function _(){const x=s.newAttributes,T=s.enabledAttributes;for(let N=0,U=T.length;N<U;N++)T[N]!==x[N]&&(e.disableVertexAttribArray(N),T[N]=0)}function S(x,T,N,U,F,k,z){z===!0?e.vertexAttribIPointer(x,T,N,F,k):e.vertexAttribPointer(x,T,N,U,F,k)}function y(x,T,N,U){v();const F=U.attributes,k=N.getAttributes(),z=T.defaultAttributeValues;for(const Y in k){const H=k[Y];if(H.location>=0){let q=F[Y];if(q===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),q!==void 0){const nt=q.normalized,it=q.itemSize,St=t.get(q);if(St===void 0)continue;const Lt=St.buffer,G=St.type,K=St.bytesPerElement,dt=G===e.INT||G===e.UNSIGNED_INT||q.gpuType===v0;if(q.isInterleavedBufferAttribute){const j=q.data,pt=j.stride,Mt=q.offset;if(j.isInstancedInterleavedBuffer){for(let Rt=0;Rt<H.locationSize;Rt++)p(H.location+Rt,j.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)m(H.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,Lt);for(let Rt=0;Rt<H.locationSize;Rt++)S(H.location+Rt,it/H.locationSize,G,nt,pt*K,(Mt+it/H.locationSize*Rt)*K,dt)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,q.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);e.bindBuffer(e.ARRAY_BUFFER,Lt);for(let j=0;j<H.locationSize;j++)S(H.location+j,it/H.locationSize,G,nt,it*K,it/H.locationSize*j*K,dt)}}else if(z!==void 0){const nt=z[Y];if(nt!==void 0)switch(nt.length){case 2:e.vertexAttrib2fv(H.location,nt);break;case 3:e.vertexAttrib3fv(H.location,nt);break;case 4:e.vertexAttrib4fv(H.location,nt);break;default:e.vertexAttrib1fv(H.location,nt)}}}}_()}function P(){R();for(const x in i){const T=i[x];for(const N in T){const U=T[N];for(const F in U)u(U[F].object),delete U[F];delete T[N]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;const T=i[x.id];for(const N in T){const U=T[N];for(const F in U)u(U[F].object),delete U[F];delete T[N]}delete i[x.id]}function A(x){for(const T in i){const N=i[T];if(N[x.id]===void 0)continue;const U=N[x.id];for(const F in U)u(U[F].object),delete U[F];delete N[x.id]}}function R(){M(),r=!0,s!==o&&(s=o,l(s.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Iy(e,t,n){let i;function o(l){i=l}function s(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function r(l,u,f){f!==0&&(e.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];n.update(h,i,1)}function c(l,u,f,d){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];n.update(g,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ly(e,t,n,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");o=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==Yn&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$i&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!R)}function c(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:P,maxSamples:E}}function Ny(e){const t=this;let n=null,i=0,o=!1,s=!1;const r=new ao,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||o;return o=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=e.get(f);if(!o||g===null||g.length===0||s&&!m)s?u(null):l();else{const _=s?0:i,S=_*4;let y=p.clippingState||null;c.value=y,y=u(g,d,S,h);for(let P=0;P!==S;++P)y[P]=n[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=h;S!==v;++S,y+=4)r.copy(f[S]).applyMatrix4(_,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Uy(e){let t=new WeakMap;function n(r,a){return a===sf?r.mapping=Js:a===rf&&(r.mapping=Qs),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===sf||a===rf)if(t.has(r)){const c=t.get(r).texture;return n(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Xg(c.height);return l.fromEquirectangularTexture(e,r),t.set(r,l),r.addEventListener("dispose",o),n(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class T0 extends ym{constructor(t=-1,n=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=o+n,c=o-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Us=4,$d=[.125,.215,.35,.446,.526,.582],Go=20,eu=new T0,Yd=new At;let nu=null,iu=0,ou=0,su=!1;const Oo=(1+Math.sqrt(5))/2,Ms=1/Oo,qd=[new B(-Oo,Ms,0),new B(Oo,Ms,0),new B(-Ms,0,Oo),new B(Ms,0,Oo),new B(0,Oo,-Ms),new B(0,Oo,Ms),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Zd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,o=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,o,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nu,iu,ou),this._renderer.xr.enabled=su,t.scissorTest=!1,Qa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Wi,format:Yn,colorSpace:ur,depthBuffer:!1},o=jd(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dy(s)),this._blurMaterial=Oy(s,t,n)}return o}_compileMaterial(t){const n=new gt(this._lodPlanes[0],t);this._renderer.compile(n,eu)}_sceneToCubeUV(t,n,i,o){const a=new Wn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yd),u.toneMapping=go,u.autoClear=!1;const h=new Rn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new gt(new te,h);let v=!1;const m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,v=!0):(h.color.copy(Yd),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;Qa(o,_*S,p>2?S:0,S,S),u.setRenderTarget(o),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,o=t.mapping===Js||t.mapping===Qs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Qa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(r,eu)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qd[(o-s-1)%qd.length];this._blur(t,s-1,s,r,a)}n.autoClear=i}_blur(t,n,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,o,"latitudinal",s),this._halfBlur(r,t,i,i,o,"longitudinal",s)}_halfBlur(t,n,i,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new gt(this._lodPlanes[o],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Go-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Go;m>Go&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Go}`);const p=[];let _=0;for(let A=0;A<Go;++A){const R=A/v,M=Math.exp(-R*R/2);p.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const y=this._sizeLods[o],P=3*y*(o>S-Us?o-S+Us:0),E=4*(this._cubeSize-y);Qa(n,P,E,3*y,2*y),c.setRenderTarget(n),c.render(f,eu)}}function Dy(e){const t=[],n=[],i=[];let o=e;const s=e-Us+1+$d.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);n.push(a);let c=1/a;r>e-Us?c=$d[r-e+Us-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),S=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let E=0;E<h;E++){const A=E%3*2/3-1,R=E>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(M,v*g*E),S.set(d,m*g*E);const x=[E,E,E,E,E,E];y.set(x,p*g*E)}const P=new pe;P.setAttribute("position",new hn(_,v)),P.setAttribute("uv",new hn(S,m)),P.setAttribute("faceIndex",new hn(y,p)),t.push(P),o>Us&&o--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function jd(e,t,n){const i=new ci(e,t,n);return i.texture.mapping=oc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(e,t,n,i,o){e.viewport.set(t,n,i,o),e.scissor.set(t,n,i,o)}function Oy(e,t,n){const i=new Float32Array(Go),o=new B(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Go,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:E0(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Kd(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:E0(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Jd(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:E0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function E0(){return`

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
	`}function Fy(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===sf||c===rf,u=c===Js||c===Qs;if(l||u){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Zd(e)),f=l?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&o(h)?(n===null&&(n=new Zd(e)),f=l?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function zy(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=e.getExtension(i)}return t[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&Vr("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function By(e,t,n,i){const o={},s=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete o[d.id];const h=s.get(d);h&&(t.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return o[d.id]===!0||(d.addEventListener("dispose",r),o[d.id]=!0,n.memory.geometries++),d}function c(f){const d=f.attributes;for(const g in d)t.update(d[g],e.ARRAY_BUFFER);const h=f.morphAttributes;for(const g in h){const v=h[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],e.ARRAY_BUFFER)}}function l(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(h!==null){const _=h.array;v=h.version;for(let S=0,y=_.length;S<y;S+=3){const P=_[S+0],E=_[S+1],A=_[S+2];d.push(P,E,E,A,A,P)}}else if(g!==void 0){const _=g.array;v=g.version;for(let S=0,y=_.length/3-1;S<y;S+=3){const P=S+0,E=S+1,A=S+2;d.push(P,E,E,A,A,P)}}else return;const m=new(dm(d)?vm:gm)(d,1);m.version=v;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function ky(e,t,n){let i;function o(d){i=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function c(d,h){e.drawElements(i,h,s,d*r),n.update(h,i,1)}function l(d,h,g){g!==0&&(e.drawElementsInstanced(i,h,s,d*r,g),n.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];n.update(m,i,1)}function f(d,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];n.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Gy(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:i}}function Hy(e,t,n){const i=new WeakMap,o=new Oe;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*P*4*f),A=new pm(E,y,P,f);A.type=Di,A.needsUpdate=!0;const R=S*4;for(let x=0;x<f;x++){const T=m[x],N=p[x],U=_[x],F=y*P*4*x;for(let k=0;k<T.count;k++){const z=k*R;h===!0&&(o.fromBufferAttribute(T,k),E[F+z+0]=o.x,E[F+z+1]=o.y,E[F+z+2]=o.z,E[F+z+3]=0),g===!0&&(o.fromBufferAttribute(N,k),E[F+z+4]=o.x,E[F+z+5]=o.y,E[F+z+6]=o.z,E[F+z+7]=0),v===!0&&(o.fromBufferAttribute(U,k),E[F+z+8]=o.x,E[F+z+9]=o.y,E[F+z+10]=o.z,E[F+z+11]=U.itemSize===4?o.w:1)}}d={count:f,texture:A,size:new mt(y,P)},i.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function Vy(e,t,n,i){let o=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=t.get(c,u);if(o.get(f)!==l&&(t.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==l&&(d.update(),o.set(d,l))}return f}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:r}}class xm extends dn{constructor(t,n,i,o,s,r,a,c,l,u=Bs){if(u!==Bs&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Bs&&(i=ts),i===void 0&&u===er&&(i=tr),super(null,o,s,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Mm=new dn,Qd=new xm(1,1),wm=new pm,Tm=new Pg,Em=new Sm,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),oh=new Float32Array(4);function hr(e,t,n){const i=e[0];if(i<=0||i>0)return e;const o=t*n;let s=th[o];if(s===void 0&&(s=new Float32Array(o),th[o]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=n,e[r].toArray(s,a)}return s}function Ye(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function qe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ac(e,t){let n=eh[t];n===void 0&&(n=new Int32Array(t),eh[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Wy(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Xy(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;e.uniform2fv(this.addr,t),qe(n,t)}}function $y(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ye(n,t))return;e.uniform3fv(this.addr,t),qe(n,t)}}function Yy(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;e.uniform4fv(this.addr,t),qe(n,t)}}function qy(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ye(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qe(n,t)}else{if(Ye(n,i))return;oh.set(i),e.uniformMatrix2fv(this.addr,!1,oh),qe(n,i)}}function Zy(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ye(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qe(n,t)}else{if(Ye(n,i))return;ih.set(i),e.uniformMatrix3fv(this.addr,!1,ih),qe(n,i)}}function jy(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ye(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qe(n,t)}else{if(Ye(n,i))return;nh.set(i),e.uniformMatrix4fv(this.addr,!1,nh),qe(n,i)}}function Ky(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jy(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;e.uniform2iv(this.addr,t),qe(n,t)}}function Qy(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ye(n,t))return;e.uniform3iv(this.addr,t),qe(n,t)}}function tS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;e.uniform4iv(this.addr,t),qe(n,t)}}function eS(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ye(n,t))return;e.uniform2uiv(this.addr,t),qe(n,t)}}function iS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ye(n,t))return;e.uniform3uiv(this.addr,t),qe(n,t)}}function oS(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ye(n,t))return;e.uniform4uiv(this.addr,t),qe(n,t)}}function sS(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o);let s;this.type===e.SAMPLER_2D_SHADOW?(Qd.compareFunction=fm,s=Qd):s=Mm,n.setTexture2D(t||s,o)}function rS(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(t||Tm,o)}function aS(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(t||Em,o)}function lS(e,t,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(e.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(t||wm,o)}function cS(e){switch(e){case 5126:return Wy;case 35664:return Xy;case 35665:return $y;case 35666:return Yy;case 35674:return qy;case 35675:return Zy;case 35676:return jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return tS;case 5125:return eS;case 36294:return nS;case 36295:return iS;case 36296:return oS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return lS}}function uS(e,t){e.uniform1fv(this.addr,t)}function fS(e,t){const n=hr(t,this.size,2);e.uniform2fv(this.addr,n)}function dS(e,t){const n=hr(t,this.size,3);e.uniform3fv(this.addr,n)}function hS(e,t){const n=hr(t,this.size,4);e.uniform4fv(this.addr,n)}function pS(e,t){const n=hr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mS(e,t){const n=hr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gS(e,t){const n=hr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vS(e,t){e.uniform1iv(this.addr,t)}function _S(e,t){e.uniform2iv(this.addr,t)}function yS(e,t){e.uniform3iv(this.addr,t)}function SS(e,t){e.uniform4iv(this.addr,t)}function bS(e,t){e.uniform1uiv(this.addr,t)}function xS(e,t){e.uniform2uiv(this.addr,t)}function MS(e,t){e.uniform3uiv(this.addr,t)}function wS(e,t){e.uniform4uiv(this.addr,t)}function TS(e,t,n){const i=this.cache,o=t.length,s=ac(n,o);Ye(i,s)||(e.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==o;++r)n.setTexture2D(t[r]||Mm,s[r])}function ES(e,t,n){const i=this.cache,o=t.length,s=ac(n,o);Ye(i,s)||(e.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==o;++r)n.setTexture3D(t[r]||Tm,s[r])}function AS(e,t,n){const i=this.cache,o=t.length,s=ac(n,o);Ye(i,s)||(e.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==o;++r)n.setTextureCube(t[r]||Em,s[r])}function RS(e,t,n){const i=this.cache,o=t.length,s=ac(n,o);Ye(i,s)||(e.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==o;++r)n.setTexture2DArray(t[r]||wm,s[r])}function CS(e){switch(e){case 5126:return uS;case 35664:return fS;case 35665:return dS;case 35666:return hS;case 35674:return pS;case 35675:return mS;case 35676:return gS;case 5124:case 35670:return vS;case 35667:case 35671:return _S;case 35668:case 35672:return yS;case 35669:case 35673:return SS;case 5125:return bS;case 36294:return xS;case 36295:return MS;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return RS}}class PS{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=cS(n.type)}}class IS{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=CS(n.type)}}class LS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,n[a.id],i)}}}const ru=/(\w+)(\])?(\[|\.)?/g;function sh(e,t){e.seq.push(t),e.map[t.id]=t}function NS(e,t,n){const i=e.name,o=i.length;for(ru.lastIndex=0;;){const s=ru.exec(i),r=ru.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){sh(n,l===void 0?new PS(a,e,t):new IS(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new LS(a),sh(n,f)),n=f}}}class Pl{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(n,o),r=t.getUniformLocation(n,s.name);NS(s,r,this)}}setValue(t,n,i,o){const s=this.map[n];s!==void 0&&s.setValue(t,i,o)}setOptional(t,n,i){const o=n[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,n,i,o){for(let s=0,r=n.length;s!==r;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,n){const i=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in n&&i.push(r)}return i}}function rh(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const US=37297;let DS=0;function OS(e,t){const n=e.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${n[r]}`)}return i.join(`
`)}const ah=new le;function FS(e){ge._getMatrix(ah,ge.workingColorSpace,e);const t=`mat3( ${ah.elements.map(n=>n.toFixed(4))} )`;switch(ge.getTransfer(e)){case sc:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function lh(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),o=e.getShaderInfoLog(t).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+OS(e.getShaderSource(t),r)}else return o}function zS(e,t){const n=FS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function BS(e,t){let n;switch(t){case qp:n="Linear";break;case Zp:n="Reinhard";break;case jp:n="Cineon";break;case g0:n="ACESFilmic";break;case Kp:n="AgX";break;case Jp:n="Neutral";break;case cg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const tl=new B;function kS(){ge.getLuminanceCoefficients(tl);const e=tl.x.toFixed(4),t=tl.y.toFixed(4),n=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function HS(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function VS(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=e.getActiveAttrib(t,o),r=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:a}}return n}function Wr(e){return e!==""}function ch(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(e){return e.replace(WS,$S)}const XS=new Map;function $S(e,t){let n=ce[t];if(n===void 0){const i=XS.get(t);if(i!==void 0)n=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Df(n)}const YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(e){return e.replace(YS,qS)}function qS(e,t,n,i){let o="";for(let s=parseInt(t);s<parseInt(n);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function dh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ZS(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Xp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===$p?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function jS(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Js:case Qs:t="ENVMAP_TYPE_CUBE";break;case oc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function KS(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function JS(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Yp:t="ENVMAP_BLENDING_MULTIPLY";break;case ag:t="ENVMAP_BLENDING_MIX";break;case lg:t="ENVMAP_BLENDING_ADD";break}return t}function QS(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function tb(e,t,n,i){const o=e.getContext(),s=n.defines;let r=n.vertexShader,a=n.fragmentShader;const c=ZS(n),l=jS(n),u=KS(n),f=JS(n),d=QS(n),h=GS(n),g=HS(s),v=o.createProgram();let m,p,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Wr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Wr).join(`
`),p.length>0&&(p+=`
`)):(m=[dh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),p=[dh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==go?"#define TONE_MAPPING":"",n.toneMapping!==go?ce.tonemapping_pars_fragment:"",n.toneMapping!==go?BS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,zS("linearToOutputTexel",n.outputColorSpace),kS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wr).join(`
`)),r=Df(r),r=ch(r,n),r=uh(r,n),a=Df(a),a=ch(a,n),a=uh(a,n),r=fh(r),a=fh(a),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=_+m+r,y=_+p+a,P=rh(o,o.VERTEX_SHADER,S),E=rh(o,o.FRAGMENT_SHADER,y);o.attachShader(v,P),o.attachShader(v,E),n.index0AttributeName!==void 0?o.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function A(T){if(e.debug.checkShaderErrors){const N=o.getProgramInfoLog(v).trim(),U=o.getShaderInfoLog(P).trim(),F=o.getShaderInfoLog(E).trim();let k=!0,z=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,v,P,E);else{const Y=lh(o,P,"vertex"),H=lh(o,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+Y+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(z=!1);z&&(T.diagnostics={runnable:k,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}o.deleteShader(P),o.deleteShader(E),R=new Pl(o,v),M=VS(o,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=o.getProgramParameter(v,US)),x},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=DS++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}let eb=0;class nb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(n),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new ib(t),n.set(t,i)),i}}class ib{constructor(t){this.id=eb++,this.code=t,this.usedTimes=0}}function ob(e,t,n,i,o,s,r){const a=new M0,c=new nb,l=new Set,u=[],f=o.logarithmicDepthBuffer,d=o.vertexTextures;let h=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,T,N,U){const F=N.fog,k=U.geometry,z=M.isMeshStandardMaterial?N.environment:null,Y=(M.isMeshStandardMaterial?n:t).get(M.envMap||z),H=Y&&Y.mapping===oc?Y.image.height:null,q=g[M.type];M.precision!==null&&(h=o.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=nt!==void 0?nt.length:0;let St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let Lt,G,K,dt;if(q){const ae=vi[q];Lt=ae.vertexShader,G=ae.fragmentShader}else Lt=M.vertexShader,G=M.fragmentShader,c.update(M),K=c.getVertexShaderID(M),dt=c.getFragmentShaderID(M);const j=e.getRenderTarget(),pt=e.state.buffers.depth.getReversed(),Mt=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,qt=!!M.map,Z=!!M.matcap,lt=!!Y,O=!!M.aoMap,vt=!!M.lightMap,ct=!!M.bumpMap,Tt=!!M.normalMap,_t=!!M.displacementMap,$t=!!M.emissiveMap,It=!!M.metalnessMap,D=!!M.roughnessMap,w=M.anisotropy>0,X=M.clearcoat>0,tt=M.dispersion>0,rt=M.iridescence>0,st=M.sheen>0,Vt=M.transmission>0,xt=w&&!!M.anisotropyMap,Et=X&&!!M.clearcoatMap,ne=X&&!!M.clearcoatNormalMap,yt=X&&!!M.clearcoatRoughnessMap,Wt=rt&&!!M.iridescenceMap,Yt=rt&&!!M.iridescenceThicknessMap,Jt=st&&!!M.sheenColorMap,Dt=st&&!!M.sheenRoughnessMap,de=!!M.specularMap,oe=!!M.specularColorMap,ve=!!M.specularIntensityMap,V=Vt&&!!M.transmissionMap,Ct=Vt&&!!M.thicknessMap,et=!!M.gradientMap,ut=!!M.alphaMap,Nt=M.alphaTest>0,Bt=!!M.alphaHash,se=!!M.extensions;let Re=go;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Re=e.toneMapping);const ze={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:Lt,fragmentShader:G,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&U.instanceColor!==null,instancingMorph:Mt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur,alphaToCoverage:!!M.alphaToCoverage,map:qt,matcap:Z,envMap:lt,envMapMode:lt&&Y.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:vt,bumpMap:ct,normalMap:Tt,displacementMap:d&&_t,emissiveMap:$t,normalMapObjectSpace:Tt&&M.normalMapType===hg,normalMapTangentSpace:Tt&&M.normalMapType===um,metalnessMap:It,roughnessMap:D,anisotropy:w,anisotropyMap:xt,clearcoat:X,clearcoatMap:Et,clearcoatNormalMap:ne,clearcoatRoughnessMap:yt,dispersion:tt,iridescence:rt,iridescenceMap:Wt,iridescenceThicknessMap:Yt,sheen:st,sheenColorMap:Jt,sheenRoughnessMap:Dt,specularMap:de,specularColorMap:oe,specularIntensityMap:ve,transmission:Vt,transmissionMap:V,thicknessMap:Ct,gradientMap:et,opaque:M.transparent===!1&&M.blending===zs&&M.alphaToCoverage===!1,alphaMap:ut,alphaTest:Nt,alphaHash:Bt,combine:M.combine,mapUv:qt&&v(M.map.channel),aoMapUv:O&&v(M.aoMap.channel),lightMapUv:vt&&v(M.lightMap.channel),bumpMapUv:ct&&v(M.bumpMap.channel),normalMapUv:Tt&&v(M.normalMap.channel),displacementMapUv:_t&&v(M.displacementMap.channel),emissiveMapUv:$t&&v(M.emissiveMap.channel),metalnessMapUv:It&&v(M.metalnessMap.channel),roughnessMapUv:D&&v(M.roughnessMap.channel),anisotropyMapUv:xt&&v(M.anisotropyMap.channel),clearcoatMapUv:Et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(M.sheenRoughnessMap.channel),specularMapUv:de&&v(M.specularMap.channel),specularColorMapUv:oe&&v(M.specularColorMap.channel),specularIntensityMapUv:ve&&v(M.specularIntensityMap.channel),transmissionMapUv:V&&v(M.transmissionMap.channel),thicknessMapUv:Ct&&v(M.thicknessMap.channel),alphaMapUv:ut&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Tt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(qt||ut),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:St,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&T.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:qt&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Te,decodeVideoTextureEmissive:$t&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Te,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Un,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const T in M.defines)x.push(T),x.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(x,M),S(x,M),x.push(e.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function _(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const x=g[M.type];let T;if(x){const N=vi[x];T=da.clone(N.uniforms)}else T=M.uniforms;return T}function P(M,x){let T;for(let N=0,U=u.length;N<U;N++){const F=u[N];if(F.cacheKey===x){T=F,++T.usedTimes;break}}return T===void 0&&(T=new tb(e,x,M,s),u.push(T)),T}function E(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function sb(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let a=e.get(r);return a===void 0&&(a={},e.set(r,a)),a}function i(r){e.delete(r)}function o(r,a,c){e.get(r)[a]=c}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:o,dispose:s}}function rb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function hh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ph(){const e=[];let t=0;const n=[],i=[],o=[];function s(){t=0,n.length=0,i.length=0,o.length=0}function r(f,d,h,g,v,m){let p=e[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},e[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,d,h,g,v,m){const p=r(f,d,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?o.push(p):n.push(p)}function c(f,d,h,g,v,m){const p=r(f,d,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?o.unshift(p):n.unshift(p)}function l(f,d){n.length>1&&n.sort(f||rb),i.length>1&&i.sort(d||hh),o.length>1&&o.sort(d||hh)}function u(){for(let f=t,d=e.length;f<d;f++){const h=e[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function ab(){let e=new WeakMap;function t(i,o){const s=e.get(i);let r;return s===void 0?(r=new ph,e.set(i,[r])):o>=s.length?(r=new ph,s.push(r)):r=s[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function lb(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new At};break;case"SpotLight":n={position:new B,direction:new B,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new At,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new At,groundColor:new At};break;case"RectAreaLight":n={color:new At,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function cb(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let ub=0;function fb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function db(e){const t=new lb,n=cb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const o=new B,s=new Ee,r=new Ee;function a(l){let u=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,S=0,y=0,P=0,E=0,A=0;l.sort(fb);for(let M=0,x=l.length;M<x;M++){const T=l[M],N=T.color,U=T.intensity,F=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=N.r*U,f+=N.g*U,d+=N.b*U;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],U);A++}else if(T.isDirectionalLight){const z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const Y=T.shadow,H=n.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=k,i.directionalShadowMatrix[h]=T.shadow.matrix,_++}i.directional[h]=z,h++}else if(T.isSpotLight){const z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(N).multiplyScalar(U),z.distance=F,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[v]=z;const Y=T.shadow;if(T.map&&(i.spotLightMap[P]=T.map,P++,Y.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[v]=Y.matrix,T.castShadow){const H=n.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=k,y++}v++}else if(T.isRectAreaLight){const z=t.get(T);z.color.copy(N).multiplyScalar(U),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=z,m++}else if(T.isPointLight){const z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const Y=T.shadow,H=n.get(T);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=z,g++}else if(T.isHemisphereLight){const z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(U),z.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[p]=z,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==P||R.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=P,R.numLightProbes=A,i.version=ub++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const S=l[p];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),f++}else if(S.isSpotLight){const y=i.spot[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),h++}else if(S.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function mh(e){const t=new db(e),n=[],i=[];function o(u){l.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function r(u){i.push(u)}function a(){t.setup(n)}function c(u){t.setupView(n,u)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function hb(e){let t=new WeakMap;function n(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new mh(e),t.set(o,[a])):s>=r.length?(a=new mh(e),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class pb extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mb extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`;function _b(e,t,n){let i=new w0;const o=new mt,s=new mt,r=new Oe,a=new pb({depthPacking:dg}),c=new mb,l={},u=n.maxTextureSize,f={[yo]:on,[on]:yo,[Un]:Un},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:gb,fragmentShader:vb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new pe;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let p=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=e.getRenderTarget(),x=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),N=e.state;N.setBlending(Vi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==Ci&&this.type===Ci,F=p===Ci&&this.type!==Ci;for(let k=0,z=E.length;k<z;k++){const Y=E[k],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const q=H.getFrameExtents();if(o.multiply(q),s.copy(H.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/q.x),o.x=s.x*q.x,H.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/q.y),o.y=s.y*q.y,H.mapSize.y=s.y)),H.map===null||U===!0||F===!0){const it=this.type!==Ci?{minFilter:Fn,magFilter:Fn}:{};H.map!==null&&H.map.dispose(),H.map=new ci(o.x,o.y,it),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const nt=H.getViewportCount();for(let it=0;it<nt;it++){const St=H.getViewport(it);r.set(s.x*St.x,s.y*St.y,s.x*St.z,s.y*St.w),N.viewport(r),H.updateMatrices(Y,it),i=H.getFrustum(),y(A,R,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Ci&&_(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(M,x,T)};function _(E,A){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(o.x,o.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(A,null,R,d,v,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(A,null,R,h,v,null)}function S(E,A,R,M){let x=null;const T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)x=T;else if(x=R.isPointLight===!0?c:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,U=A.uuid;let F=l[N];F===void 0&&(F={},l[N]=F);let k=F[U];k===void 0&&(k=x.clone(),F[U]=k,A.addEventListener("dispose",P)),x=k}if(x.visible=A.visible,x.wireframe=A.wireframe,M===Ci?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:f[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=e.properties.get(x);N.light=R}return x}function y(E,A,R,M,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Ci)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),F=E.material;if(Array.isArray(F)){const k=U.groups;for(let z=0,Y=k.length;z<Y;z++){const H=k[z],q=F[H.materialIndex];if(q&&q.visible){const nt=S(E,q,M,x);E.onBeforeShadow(e,E,A,R,U,nt,H),e.renderBufferDirect(R,null,U,nt,E,H),E.onAfterShadow(e,E,A,R,U,nt,H)}}}else if(F.visible){const k=S(E,F,M,x);E.onBeforeShadow(e,E,A,R,U,k,null),e.renderBufferDirect(R,null,U,k,E,null),E.onAfterShadow(e,E,A,R,U,k,null)}}const N=E.children;for(let U=0,F=N.length;U<F;U++)y(N[U],A,R,M,x)}function P(E){E.target.removeEventListener("dispose",P);for(const R in l){const M=l[R],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const yb={[Ku]:Ju,[Qu]:nf,[tf]:of,[Ks]:ef,[Ju]:Ku,[nf]:Qu,[of]:tf,[ef]:Ks};function Sb(e,t){function n(){let V=!1;const Ct=new Oe;let et=null;const ut=new Oe(0,0,0,0);return{setMask:function(Nt){et!==Nt&&!V&&(e.colorMask(Nt,Nt,Nt,Nt),et=Nt)},setLocked:function(Nt){V=Nt},setClear:function(Nt,Bt,se,Re,ze){ze===!0&&(Nt*=Re,Bt*=Re,se*=Re),Ct.set(Nt,Bt,se,Re),ut.equals(Ct)===!1&&(e.clearColor(Nt,Bt,se,Re),ut.copy(Ct))},reset:function(){V=!1,et=null,ut.set(-1,0,0,0)}}}function i(){let V=!1,Ct=!1,et=null,ut=null,Nt=null;return{setReversed:function(Bt){if(Ct!==Bt){const se=t.get("EXT_clip_control");Ct?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const Re=Nt;Nt=null,this.setClear(Re)}Ct=Bt},getReversed:function(){return Ct},setTest:function(Bt){Bt?j(e.DEPTH_TEST):pt(e.DEPTH_TEST)},setMask:function(Bt){et!==Bt&&!V&&(e.depthMask(Bt),et=Bt)},setFunc:function(Bt){if(Ct&&(Bt=yb[Bt]),ut!==Bt){switch(Bt){case Ku:e.depthFunc(e.NEVER);break;case Ju:e.depthFunc(e.ALWAYS);break;case Qu:e.depthFunc(e.LESS);break;case Ks:e.depthFunc(e.LEQUAL);break;case tf:e.depthFunc(e.EQUAL);break;case ef:e.depthFunc(e.GEQUAL);break;case nf:e.depthFunc(e.GREATER);break;case of:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ut=Bt}},setLocked:function(Bt){V=Bt},setClear:function(Bt){Nt!==Bt&&(Ct&&(Bt=1-Bt),e.clearDepth(Bt),Nt=Bt)},reset:function(){V=!1,et=null,ut=null,Nt=null,Ct=!1}}}function o(){let V=!1,Ct=null,et=null,ut=null,Nt=null,Bt=null,se=null,Re=null,ze=null;return{setTest:function(ae){V||(ae?j(e.STENCIL_TEST):pt(e.STENCIL_TEST))},setMask:function(ae){Ct!==ae&&!V&&(e.stencilMask(ae),Ct=ae)},setFunc:function(ae,Pn,jn){(et!==ae||ut!==Pn||Nt!==jn)&&(e.stencilFunc(ae,Pn,jn),et=ae,ut=Pn,Nt=jn)},setOp:function(ae,Pn,jn){(Bt!==ae||se!==Pn||Re!==jn)&&(e.stencilOp(ae,Pn,jn),Bt=ae,se=Pn,Re=jn)},setLocked:function(ae){V=ae},setClear:function(ae){ze!==ae&&(e.clearStencil(ae),ze=ae)},reset:function(){V=!1,Ct=null,et=null,ut=null,Nt=null,Bt=null,se=null,Re=null,ze=null}}}const s=new n,r=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,S=null,y=null,P=null,E=null,A=new At(0,0,0),R=0,M=!1,x=null,T=null,N=null,U=null,F=null;const k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let q=null,nt={};const it=e.getParameter(e.SCISSOR_BOX),St=e.getParameter(e.VIEWPORT),Lt=new Oe().fromArray(it),G=new Oe().fromArray(St);function K(V,Ct,et,ut){const Nt=new Uint8Array(4),Bt=e.createTexture();e.bindTexture(V,Bt),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<et;se++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(Ct,0,e.RGBA,1,1,ut,0,e.RGBA,e.UNSIGNED_BYTE,Nt):e.texImage2D(Ct+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Nt);return Bt}const dt={};dt[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),dt[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),dt[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(e.DEPTH_TEST),r.setFunc(Ks),ct(!1),Tt(Sd),j(e.CULL_FACE),O(Vi);function j(V){u[V]!==!0&&(e.enable(V),u[V]=!0)}function pt(V){u[V]!==!1&&(e.disable(V),u[V]=!1)}function Mt(V,Ct){return f[V]!==Ct?(e.bindFramebuffer(V,Ct),f[V]=Ct,V===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Ct),V===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Rt(V,Ct){let et=h,ut=!1;if(V){et=d.get(Ct),et===void 0&&(et=[],d.set(Ct,et));const Nt=V.textures;if(et.length!==Nt.length||et[0]!==e.COLOR_ATTACHMENT0){for(let Bt=0,se=Nt.length;Bt<se;Bt++)et[Bt]=e.COLOR_ATTACHMENT0+Bt;et.length=Nt.length,ut=!0}}else et[0]!==e.BACK&&(et[0]=e.BACK,ut=!0);ut&&e.drawBuffers(et)}function qt(V){return g!==V?(e.useProgram(V),g=V,!0):!1}const Z={[ko]:e.FUNC_ADD,[W2]:e.FUNC_SUBTRACT,[X2]:e.FUNC_REVERSE_SUBTRACT};Z[$2]=e.MIN,Z[Y2]=e.MAX;const lt={[q2]:e.ZERO,[Z2]:e.ONE,[j2]:e.SRC_COLOR,[Zu]:e.SRC_ALPHA,[ng]:e.SRC_ALPHA_SATURATE,[tg]:e.DST_COLOR,[J2]:e.DST_ALPHA,[K2]:e.ONE_MINUS_SRC_COLOR,[ju]:e.ONE_MINUS_SRC_ALPHA,[eg]:e.ONE_MINUS_DST_COLOR,[Q2]:e.ONE_MINUS_DST_ALPHA,[ig]:e.CONSTANT_COLOR,[og]:e.ONE_MINUS_CONSTANT_COLOR,[sg]:e.CONSTANT_ALPHA,[rg]:e.ONE_MINUS_CONSTANT_ALPHA};function O(V,Ct,et,ut,Nt,Bt,se,Re,ze,ae){if(V===Vi){v===!0&&(pt(e.BLEND),v=!1);return}if(v===!1&&(j(e.BLEND),v=!0),V!==V2){if(V!==m||ae!==M){if((p!==ko||y!==ko)&&(e.blendEquation(e.FUNC_ADD),p=ko,y=ko),ae)switch(V){case zs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dl:e.blendFunc(e.ONE,e.ONE);break;case bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case zs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dl:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case bd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}_=null,S=null,P=null,E=null,A.set(0,0,0),R=0,m=V,M=ae}return}Nt=Nt||Ct,Bt=Bt||et,se=se||ut,(Ct!==p||Nt!==y)&&(e.blendEquationSeparate(Z[Ct],Z[Nt]),p=Ct,y=Nt),(et!==_||ut!==S||Bt!==P||se!==E)&&(e.blendFuncSeparate(lt[et],lt[ut],lt[Bt],lt[se]),_=et,S=ut,P=Bt,E=se),(Re.equals(A)===!1||ze!==R)&&(e.blendColor(Re.r,Re.g,Re.b,ze),A.copy(Re),R=ze),m=V,M=!1}function vt(V,Ct){V.side===Un?pt(e.CULL_FACE):j(e.CULL_FACE);let et=V.side===on;Ct&&(et=!et),ct(et),V.blending===zs&&V.transparent===!1?O(Vi):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),s.setMask(V.colorWrite);const ut=V.stencilWrite;a.setTest(ut),ut&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$t(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ct(V){x!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),x=V)}function Tt(V){V!==G2?(j(e.CULL_FACE),V!==T&&(V===Sd?e.cullFace(e.BACK):V===H2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pt(e.CULL_FACE),T=V}function _t(V){V!==N&&(z&&e.lineWidth(V),N=V)}function $t(V,Ct,et){V?(j(e.POLYGON_OFFSET_FILL),(U!==Ct||F!==et)&&(e.polygonOffset(Ct,et),U=Ct,F=et)):pt(e.POLYGON_OFFSET_FILL)}function It(V){V?j(e.SCISSOR_TEST):pt(e.SCISSOR_TEST)}function D(V){V===void 0&&(V=e.TEXTURE0+k-1),q!==V&&(e.activeTexture(V),q=V)}function w(V,Ct,et){et===void 0&&(q===null?et=e.TEXTURE0+k-1:et=q);let ut=nt[et];ut===void 0&&(ut={type:void 0,texture:void 0},nt[et]=ut),(ut.type!==V||ut.texture!==Ct)&&(q!==et&&(e.activeTexture(et),q=et),e.bindTexture(V,Ct||dt[V]),ut.type=V,ut.texture=Ct)}function X(){const V=nt[q];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{e.texSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Vt(){try{e.texSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{e.texStorage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{e.texStorage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{e.texImage2D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{e.texImage3D.apply(e,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(V){Lt.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),Lt.copy(V))}function Dt(V){G.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function de(V,Ct){let et=l.get(Ct);et===void 0&&(et=new WeakMap,l.set(Ct,et));let ut=et.get(V);ut===void 0&&(ut=e.getUniformBlockIndex(Ct,V.name),et.set(V,ut))}function oe(V,Ct){const ut=l.get(Ct).get(V);c.get(Ct)!==ut&&(e.uniformBlockBinding(Ct,ut,V.__bindingPointIndex),c.set(Ct,ut))}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},q=null,nt={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,S=null,y=null,P=null,E=null,A=new At(0,0,0),R=0,M=!1,x=null,T=null,N=null,U=null,F=null,Lt.set(0,0,e.canvas.width,e.canvas.height),G.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:j,disable:pt,bindFramebuffer:Mt,drawBuffers:Rt,useProgram:qt,setBlending:O,setMaterial:vt,setFlipSided:ct,setCullFace:Tt,setLineWidth:_t,setPolygonOffset:$t,setScissorTest:It,activeTexture:D,bindTexture:w,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Wt,texImage3D:Yt,updateUBOMapping:de,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:yt,texSubImage2D:st,texSubImage3D:Vt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Jt,viewport:Dt,reset:ve}}function gh(e,t,n,i){const o=bb(i);switch(n){case im:return e*t;case sm:return e*t;case rm:return e*t*2;case am:return e*t/o.components*o.byteLength;case S0:return e*t/o.components*o.byteLength;case lm:return e*t*2/o.components*o.byteLength;case b0:return e*t*2/o.components*o.byteLength;case om:return e*t*3/o.components*o.byteLength;case Yn:return e*t*4/o.components*o.byteLength;case x0:return e*t*4/o.components*o.byteLength;case wl:case Tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case El:case Al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cf:case ff:return Math.max(e,16)*Math.max(t,8)/4;case lf:case uf:return Math.max(e,8)*Math.max(t,8)/2;case df:case hf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _f:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Tf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ef:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Af:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Rf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cf:case Pf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cm:case If:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Lf:case Nf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function bb(e){switch(e){case $i:case tm:return{byteLength:1,components:1};case fa:case em:case Wi:return{byteLength:2,components:1};case _0:case y0:return{byteLength:2,components:4};case ts:case v0:case Di:return{byteLength:4,components:1};case nm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function xb(e,t,n,i,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return h?new OffscreenCanvas(D,w):Fl("canvas")}function v(D,w,X){let tt=1;const rt=It(D);if((rt.width>X||rt.height>X)&&(tt=X/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const st=Math.floor(tt*rt.width),Vt=Math.floor(tt*rt.height);f===void 0&&(f=g(st,Vt));const xt=w?g(st,Vt):f;return xt.width=st,xt.height=Vt,xt.getContext("2d").drawImage(D,0,0,st,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+st+"x"+Vt+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){e.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(D,w,X,tt,rt=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let st=w;if(w===e.RED&&(X===e.FLOAT&&(st=e.R32F),X===e.HALF_FLOAT&&(st=e.R16F),X===e.UNSIGNED_BYTE&&(st=e.R8)),w===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(st=e.R8UI),X===e.UNSIGNED_SHORT&&(st=e.R16UI),X===e.UNSIGNED_INT&&(st=e.R32UI),X===e.BYTE&&(st=e.R8I),X===e.SHORT&&(st=e.R16I),X===e.INT&&(st=e.R32I)),w===e.RG&&(X===e.FLOAT&&(st=e.RG32F),X===e.HALF_FLOAT&&(st=e.RG16F),X===e.UNSIGNED_BYTE&&(st=e.RG8)),w===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(st=e.RG8UI),X===e.UNSIGNED_SHORT&&(st=e.RG16UI),X===e.UNSIGNED_INT&&(st=e.RG32UI),X===e.BYTE&&(st=e.RG8I),X===e.SHORT&&(st=e.RG16I),X===e.INT&&(st=e.RG32I)),w===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(st=e.RGB8UI),X===e.UNSIGNED_SHORT&&(st=e.RGB16UI),X===e.UNSIGNED_INT&&(st=e.RGB32UI),X===e.BYTE&&(st=e.RGB8I),X===e.SHORT&&(st=e.RGB16I),X===e.INT&&(st=e.RGB32I)),w===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(st=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(st=e.RGBA16UI),X===e.UNSIGNED_INT&&(st=e.RGBA32UI),X===e.BYTE&&(st=e.RGBA8I),X===e.SHORT&&(st=e.RGBA16I),X===e.INT&&(st=e.RGBA32I)),w===e.RGB&&X===e.UNSIGNED_INT_5_9_9_9_REV&&(st=e.RGB9_E5),w===e.RGBA){const Vt=rt?sc:ge.getTransfer(tt);X===e.FLOAT&&(st=e.RGBA32F),X===e.HALF_FLOAT&&(st=e.RGBA16F),X===e.UNSIGNED_BYTE&&(st=Vt===Te?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(st=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(st=e.RGB5_A1)}return(st===e.R16F||st===e.R32F||st===e.RG16F||st===e.RG32F||st===e.RGBA16F||st===e.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(D,w){let X;return D?w===null||w===ts||w===tr?X=e.DEPTH24_STENCIL8:w===Di?X=e.DEPTH32F_STENCIL8:w===fa&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ts||w===tr?X=e.DEPTH_COMPONENT24:w===Di?X=e.DEPTH_COMPONENT32F:w===fa&&(X=e.DEPTH_COMPONENT16),X}function P(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fn&&D.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function E(D){const w=D.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&u.delete(w)}function A(D){const w=D.target;w.removeEventListener("dispose",A),x(w)}function R(D){const w=i.get(D);if(w.__webglInit===void 0)return;const X=D.source,tt=d.get(X);if(tt){const rt=tt[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(D),Object.keys(tt).length===0&&d.delete(X)}i.remove(D)}function M(D){const w=i.get(D);e.deleteTexture(w.__webglTexture);const X=D.source,tt=d.get(X);delete tt[w.__cacheKey],r.memory.textures--}function x(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let rt=0;rt<w.__webglFramebuffer[tt].length;rt++)e.deleteFramebuffer(w.__webglFramebuffer[tt][rt]);else e.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)e.deleteFramebuffer(w.__webglFramebuffer[tt]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=D.textures;for(let tt=0,rt=X.length;tt<rt;tt++){const st=i.get(X[tt]);st.__webglTexture&&(e.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove(X[tt])}i.remove(D)}let T=0;function N(){T=0}function U(){const D=T;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),T+=1,D}function F(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function k(D,w){const X=i.get(D);if(D.isVideoTexture&&_t(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,D,w);return}}n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+w)}function z(D,w){const X=i.get(D);if(D.version>0&&X.__version!==D.version){G(X,D,w);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+w)}function Y(D,w){const X=i.get(D);if(D.version>0&&X.__version!==D.version){G(X,D,w);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+w)}function H(D,w){const X=i.get(D);if(D.version>0&&X.__version!==D.version){K(X,D,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+w)}const q={[ua]:e.REPEAT,[Xo]:e.CLAMP_TO_EDGE,[af]:e.MIRRORED_REPEAT},nt={[Fn]:e.NEAREST,[ug]:e.NEAREST_MIPMAP_NEAREST,[Ua]:e.NEAREST_MIPMAP_LINEAR,[On]:e.LINEAR,[Nc]:e.LINEAR_MIPMAP_NEAREST,[ho]:e.LINEAR_MIPMAP_LINEAR},it={[pg]:e.NEVER,[Sg]:e.ALWAYS,[mg]:e.LESS,[fm]:e.LEQUAL,[gg]:e.EQUAL,[yg]:e.GEQUAL,[vg]:e.GREATER,[_g]:e.NOTEQUAL};function St(D,w){if(w.type===Di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===On||w.magFilter===Nc||w.magFilter===Ua||w.magFilter===ho||w.minFilter===On||w.minFilter===Nc||w.minFilter===Ua||w.minFilter===ho)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,q[w.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,q[w.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,q[w.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,nt[w.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==Ua&&w.minFilter!==ho||w.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Lt(D,w){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",E));const tt=w.source;let rt=d.get(tt);rt===void 0&&(rt={},d.set(tt,rt));const st=F(w);if(st!==D.__cacheKey){rt[st]===void 0&&(rt[st]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,X=!0),rt[st].usedTimes++;const Vt=rt[D.__cacheKey];Vt!==void 0&&(rt[D.__cacheKey].usedTimes--,Vt.usedTimes===0&&M(w)),D.__cacheKey=st,D.__webglTexture=rt[st].texture}return X}function G(D,w,X){let tt=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=e.TEXTURE_3D);const rt=Lt(D,w),st=w.source;n.bindTexture(tt,D.__webglTexture,e.TEXTURE0+X);const Vt=i.get(st);if(st.version!==Vt.__version||rt===!0){n.activeTexture(e.TEXTURE0+X);const xt=ge.getPrimaries(ge.workingColorSpace),Et=w.colorSpace===co?null:ge.getPrimaries(w.colorSpace),ne=w.colorSpace===co||xt===Et?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let yt=v(w.image,!1,o.maxTextureSize);yt=$t(w,yt);const Wt=s.convert(w.format,w.colorSpace),Yt=s.convert(w.type);let Jt=S(w.internalFormat,Wt,Yt,w.colorSpace,w.isVideoTexture);St(tt,w);let Dt;const de=w.mipmaps,oe=w.isVideoTexture!==!0,ve=Vt.__version===void 0||rt===!0,V=st.dataReady,Ct=P(w,yt);if(w.isDepthTexture)Jt=y(w.format===er,w.type),ve&&(oe?n.texStorage2D(e.TEXTURE_2D,1,Jt,yt.width,yt.height):n.texImage2D(e.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Wt,Yt,null));else if(w.isDataTexture)if(de.length>0){oe&&ve&&n.texStorage2D(e.TEXTURE_2D,Ct,Jt,de[0].width,de[0].height);for(let et=0,ut=de.length;et<ut;et++)Dt=de[et],oe?V&&n.texSubImage2D(e.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Wt,Yt,Dt.data):n.texImage2D(e.TEXTURE_2D,et,Jt,Dt.width,Dt.height,0,Wt,Yt,Dt.data);w.generateMipmaps=!1}else oe?(ve&&n.texStorage2D(e.TEXTURE_2D,Ct,Jt,yt.width,yt.height),V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,yt.width,yt.height,Wt,Yt,yt.data)):n.texImage2D(e.TEXTURE_2D,0,Jt,yt.width,yt.height,0,Wt,Yt,yt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&ve&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ct,Jt,de[0].width,de[0].height,yt.depth);for(let et=0,ut=de.length;et<ut;et++)if(Dt=de[et],w.format!==Yn)if(Wt!==null)if(oe){if(V)if(w.layerUpdates.size>0){const Nt=gh(Dt.width,Dt.height,w.format,w.type);for(const Bt of w.layerUpdates){const se=Dt.data.subarray(Bt*Nt/Dt.data.BYTES_PER_ELEMENT,(Bt+1)*Nt/Dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,et,0,0,Bt,Dt.width,Dt.height,1,Wt,se)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,yt.depth,Wt,Dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,et,Jt,Dt.width,Dt.height,yt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?V&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,yt.depth,Wt,Yt,Dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,et,Jt,Dt.width,Dt.height,yt.depth,0,Wt,Yt,Dt.data)}else{oe&&ve&&n.texStorage2D(e.TEXTURE_2D,Ct,Jt,de[0].width,de[0].height);for(let et=0,ut=de.length;et<ut;et++)Dt=de[et],w.format!==Yn?Wt!==null?oe?V&&n.compressedTexSubImage2D(e.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Wt,Dt.data):n.compressedTexImage2D(e.TEXTURE_2D,et,Jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?V&&n.texSubImage2D(e.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Wt,Yt,Dt.data):n.texImage2D(e.TEXTURE_2D,et,Jt,Dt.width,Dt.height,0,Wt,Yt,Dt.data)}else if(w.isDataArrayTexture)if(oe){if(ve&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ct,Jt,yt.width,yt.height,yt.depth),V)if(w.layerUpdates.size>0){const et=gh(yt.width,yt.height,w.format,w.type);for(const ut of w.layerUpdates){const Nt=yt.data.subarray(ut*et/yt.data.BYTES_PER_ELEMENT,(ut+1)*et/yt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ut,yt.width,yt.height,1,Wt,Yt,Nt)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Wt,Yt,yt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,Wt,Yt,yt.data);else if(w.isData3DTexture)oe?(ve&&n.texStorage3D(e.TEXTURE_3D,Ct,Jt,yt.width,yt.height,yt.depth),V&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Wt,Yt,yt.data)):n.texImage3D(e.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,Wt,Yt,yt.data);else if(w.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,Ct,Jt,yt.width,yt.height);else{let et=yt.width,ut=yt.height;for(let Nt=0;Nt<Ct;Nt++)n.texImage2D(e.TEXTURE_2D,Nt,Jt,et,ut,0,Wt,Yt,null),et>>=1,ut>>=1}}else if(de.length>0){if(oe&&ve){const et=It(de[0]);n.texStorage2D(e.TEXTURE_2D,Ct,Jt,et.width,et.height)}for(let et=0,ut=de.length;et<ut;et++)Dt=de[et],oe?V&&n.texSubImage2D(e.TEXTURE_2D,et,0,0,Wt,Yt,Dt):n.texImage2D(e.TEXTURE_2D,et,Jt,Wt,Yt,Dt);w.generateMipmaps=!1}else if(oe){if(ve){const et=It(yt);n.texStorage2D(e.TEXTURE_2D,Ct,Jt,et.width,et.height)}V&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Wt,Yt,yt)}else n.texImage2D(e.TEXTURE_2D,0,Jt,Wt,Yt,yt);m(w)&&p(tt),Vt.__version=st.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function K(D,w,X){if(w.image.length!==6)return;const tt=Lt(D,w),rt=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+X);const st=i.get(rt);if(rt.version!==st.__version||tt===!0){n.activeTexture(e.TEXTURE0+X);const Vt=ge.getPrimaries(ge.workingColorSpace),xt=w.colorSpace===co?null:ge.getPrimaries(w.colorSpace),Et=w.colorSpace===co||Vt===xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const ne=w.isCompressedTexture||w.image[0].isCompressedTexture,yt=w.image[0]&&w.image[0].isDataTexture,Wt=[];for(let ut=0;ut<6;ut++)!ne&&!yt?Wt[ut]=v(w.image[ut],!0,o.maxCubemapSize):Wt[ut]=yt?w.image[ut].image:w.image[ut],Wt[ut]=$t(w,Wt[ut]);const Yt=Wt[0],Jt=s.convert(w.format,w.colorSpace),Dt=s.convert(w.type),de=S(w.internalFormat,Jt,Dt,w.colorSpace),oe=w.isVideoTexture!==!0,ve=st.__version===void 0||tt===!0,V=rt.dataReady;let Ct=P(w,Yt);St(e.TEXTURE_CUBE_MAP,w);let et;if(ne){oe&&ve&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,de,Yt.width,Yt.height);for(let ut=0;ut<6;ut++){et=Wt[ut].mipmaps;for(let Nt=0;Nt<et.length;Nt++){const Bt=et[Nt];w.format!==Yn?Jt!==null?oe?V&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,Bt.width,Bt.height,Jt,Bt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,de,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,0,0,Bt.width,Bt.height,Jt,Dt,Bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt,de,Bt.width,Bt.height,0,Jt,Dt,Bt.data)}}}else{if(et=w.mipmaps,oe&&ve){et.length>0&&Ct++;const ut=It(Wt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,de,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(yt){oe?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Wt[ut].width,Wt[ut].height,Jt,Dt,Wt[ut].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,de,Wt[ut].width,Wt[ut].height,0,Jt,Dt,Wt[ut].data);for(let Nt=0;Nt<et.length;Nt++){const se=et[Nt].image[ut].image;oe?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,se.width,se.height,Jt,Dt,se.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,de,se.width,se.height,0,Jt,Dt,se.data)}}else{oe?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Jt,Dt,Wt[ut]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,de,Jt,Dt,Wt[ut]);for(let Nt=0;Nt<et.length;Nt++){const Bt=et[Nt];oe?V&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,0,0,Jt,Dt,Bt.image[ut]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Nt+1,de,Jt,Dt,Bt.image[ut])}}}m(w)&&p(e.TEXTURE_CUBE_MAP),st.__version=rt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function dt(D,w,X,tt,rt,st){const Vt=s.convert(X.format,X.colorSpace),xt=s.convert(X.type),Et=S(X.internalFormat,Vt,xt,X.colorSpace),ne=i.get(w),yt=i.get(X);if(yt.__renderTarget=w,!ne.__hasExternalTextures){const Wt=Math.max(1,w.width>>st),Yt=Math.max(1,w.height>>st);rt===e.TEXTURE_3D||rt===e.TEXTURE_2D_ARRAY?n.texImage3D(rt,st,Et,Wt,Yt,w.depth,0,Vt,xt,null):n.texImage2D(rt,st,Et,Wt,Yt,0,Vt,xt,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),Tt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,rt,yt.__webglTexture,0,ct(w)):(rt===e.TEXTURE_2D||rt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,rt,yt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function j(D,w,X){if(e.bindRenderbuffer(e.RENDERBUFFER,D),w.depthBuffer){const tt=w.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,st=y(w.stencilBuffer,rt),Vt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=ct(w);Tt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt,st,w.width,w.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,st,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,st,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Vt,e.RENDERBUFFER,D)}else{const tt=w.textures;for(let rt=0;rt<tt.length;rt++){const st=tt[rt],Vt=s.convert(st.format,st.colorSpace),xt=s.convert(st.type),Et=S(st.internalFormat,Vt,xt,st.colorSpace),ne=ct(w);X&&Tt(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,Et,w.width,w.height):Tt(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,Et,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,Et,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pt(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);const rt=tt.__webglTexture,st=ct(w);if(w.depthTexture.format===Bs)Tt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0,st):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0);else if(w.depthTexture.format===er)Tt(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0,st):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Mt(D){const w=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=tt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");pt(w.__webglFramebuffer,D)}else if(X){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=e.createRenderbuffer(),j(w.__webglDepthbuffer[tt],D,!1);else{const rt=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[tt];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,st)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),j(w.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,rt),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,rt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(D,w,X){const tt=i.get(D);w!==void 0&&dt(tt.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&Mt(D)}function qt(D){const w=D.texture,X=i.get(D),tt=i.get(w);D.addEventListener("dispose",A);const rt=D.textures,st=D.isWebGLCubeRenderTarget===!0,Vt=rt.length>1;if(Vt||(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=w.version,r.memory.textures++),st){X.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[xt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)X.__webglFramebuffer[xt][Et]=e.createFramebuffer()}else X.__webglFramebuffer[xt]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)X.__webglFramebuffer[xt]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Vt)for(let xt=0,Et=rt.length;xt<Et;xt++){const ne=i.get(rt[xt]);ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture(),r.memory.textures++)}if(D.samples>0&&Tt(D)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){const Et=rt[xt];X.__webglColorRenderbuffer[xt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);const ne=s.convert(Et.format,Et.colorSpace),yt=s.convert(Et.type),Wt=S(Et.internalFormat,ne,yt,Et.colorSpace,D.isXRRenderTarget===!0),Yt=ct(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,Yt,Wt,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xt,e.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),j(X.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),St(e.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)dt(X.__webglFramebuffer[xt][Et],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else dt(X.__webglFramebuffer[xt],D,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(w)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Vt){for(let xt=0,Et=rt.length;xt<Et;xt++){const ne=rt[xt],yt=i.get(ne);n.bindTexture(e.TEXTURE_2D,yt.__webglTexture),St(e.TEXTURE_2D,ne),dt(X.__webglFramebuffer,D,ne,e.COLOR_ATTACHMENT0+xt,e.TEXTURE_2D,0),m(ne)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let xt=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xt,tt.__webglTexture),St(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)dt(X.__webglFramebuffer[Et],D,w,e.COLOR_ATTACHMENT0,xt,Et);else dt(X.__webglFramebuffer,D,w,e.COLOR_ATTACHMENT0,xt,0);m(w)&&p(xt),n.unbindTexture()}D.depthBuffer&&Mt(D)}function Z(D){const w=D.textures;for(let X=0,tt=w.length;X<tt;X++){const rt=w[X];if(m(rt)){const st=_(D),Vt=i.get(rt).__webglTexture;n.bindTexture(st,Vt),p(st),n.unbindTexture()}}}const lt=[],O=[];function vt(D){if(D.samples>0){if(Tt(D)===!1){const w=D.textures,X=D.width,tt=D.height;let rt=e.COLOR_BUFFER_BIT;const st=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Vt=i.get(D),xt=w.length>1;if(xt)for(let Et=0;Et<w.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Vt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=e.STENCIL_BUFFER_BIT)),xt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Vt.__webglColorRenderbuffer[Et]);const ne=i.get(w[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,X,tt,0,0,X,tt,rt,e.NEAREST),c===!0&&(lt.length=0,O.length=0,lt.push(e.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.resolveDepthBuffer===!1&&(lt.push(st),O.push(st),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,O)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,lt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<w.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,Vt.__webglColorRenderbuffer[Et]);const ne=i.get(w[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Vt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,ne,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function ct(D){return Math.min(o.maxSamples,D.samples)}function Tt(D){const w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(D){const w=r.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function $t(D,w){const X=D.colorSpace,tt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==ur&&X!==co&&(ge.getTransfer(X)===Te?(tt!==Yn||rt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function It(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=Rt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Tt}function Mb(e,t){function n(i,o=co){let s;const r=ge.getTransfer(o);if(i===$i)return e.UNSIGNED_BYTE;if(i===_0)return e.UNSIGNED_SHORT_4_4_4_4;if(i===y0)return e.UNSIGNED_SHORT_5_5_5_1;if(i===nm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===tm)return e.BYTE;if(i===em)return e.SHORT;if(i===fa)return e.UNSIGNED_SHORT;if(i===v0)return e.INT;if(i===ts)return e.UNSIGNED_INT;if(i===Di)return e.FLOAT;if(i===Wi)return e.HALF_FLOAT;if(i===im)return e.ALPHA;if(i===om)return e.RGB;if(i===Yn)return e.RGBA;if(i===sm)return e.LUMINANCE;if(i===rm)return e.LUMINANCE_ALPHA;if(i===Bs)return e.DEPTH_COMPONENT;if(i===er)return e.DEPTH_STENCIL;if(i===am)return e.RED;if(i===S0)return e.RED_INTEGER;if(i===lm)return e.RG;if(i===b0)return e.RG_INTEGER;if(i===x0)return e.RGBA_INTEGER;if(i===wl||i===Tl||i===El||i===Al)if(r===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lf||i===cf||i===uf||i===ff)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ff)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===df||i===hf||i===pf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===df||i===hf)return r===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mf||i===gf||i===vf||i===_f||i===yf||i===Sf||i===bf||i===xf||i===Mf||i===wf||i===Tf||i===Ef||i===Af||i===Rf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_f)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ef)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Af)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rf)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cf||i===Pf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Rl)return r===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cm||i===If||i===Lf||i===Nf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===If)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class wb extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class at extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tb={type:"move"};class au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=n.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=n.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tb)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`;class Rb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const o=new dn,s=t.properties.get(o);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new un({vertexShader:Eb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cb extends fr{constructor(t,n){super();const i=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null;const v=new Rb,m=n.getContextAttributes();let p=null,_=null;const S=[],y=[],P=new mt;let E=null;const A=new Wn;A.viewport=new Oe;const R=new Wn;R.viewport=new Oe;const M=[A,R],x=new wb;let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=S[G];return K===void 0&&(K=new au,S[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=S[G];return K===void 0&&(K=new au,S[G]=K),K.getGripSpace()},this.getHand=function(G){let K=S[G];return K===void 0&&(K=new au,S[G]=K),K.getHandSpace()};function U(G){const K=y.indexOf(G.inputSource);if(K===-1)return;const dt=S[K];dt!==void 0&&(dt.update(G.inputSource,G.frame,l||r),dt.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",k);for(let G=0;G<S.length;G++){const K=y[G];K!==null&&(y[G]=null,S[G].disconnect(K))}T=null,N=null,v.reset(),t.setRenderTarget(p),h=null,d=null,f=null,o=null,_=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(G){if(o=G,o!==null){if(p=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),o.renderState.layers===void 0){const K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(o,n,K),o.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new ci(h.framebufferWidth,h.framebufferHeight,{format:Yn,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,dt=null,j=null;m.depth&&(j=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=m.stencil?er:Bs,dt=m.stencil?tr:ts);const pt={colorFormat:n.RGBA8,depthFormat:j,scaleFactor:s};f=new XRWebGLBinding(o,n),d=f.createProjectionLayer(pt),o.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ci(d.textureWidth,d.textureHeight,{format:Yn,type:$i,depthTexture:new xm(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),Lt.setContext(o),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(G){for(let K=0;K<G.removed.length;K++){const dt=G.removed[K],j=y.indexOf(dt);j>=0&&(y[j]=null,S[j].disconnect(dt))}for(let K=0;K<G.added.length;K++){const dt=G.added[K];let j=y.indexOf(dt);if(j===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=y.length){y.push(dt),j=Mt;break}else if(y[Mt]===null){y[Mt]=dt,j=Mt;break}if(j===-1)break}const pt=S[j];pt&&pt.connect(dt)}}const z=new B,Y=new B;function H(G,K,dt){z.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(dt.matrixWorld);const j=z.distanceTo(Y),pt=K.projectionMatrix.elements,Mt=dt.projectionMatrix.elements,Rt=pt[14]/(pt[10]-1),qt=pt[14]/(pt[10]+1),Z=(pt[9]+1)/pt[5],lt=(pt[9]-1)/pt[5],O=(pt[8]-1)/pt[0],vt=(Mt[8]+1)/Mt[0],ct=Rt*O,Tt=Rt*vt,_t=j/(-O+vt),$t=_t*-O;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX($t),G.translateZ(_t),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pt[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const It=Rt+_t,D=qt+_t,w=ct-$t,X=Tt+(j-$t),tt=Z*qt/D*It,rt=lt*qt/D*It;G.projectionMatrix.makePerspective(w,X,tt,rt,It,D),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function q(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(o===null)return;let K=G.near,dt=G.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),x.near=R.near=A.near=K,x.far=R.far=A.far=dt,(T!==x.near||N!==x.far)&&(o.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,N=x.far),A.layers.mask=G.layers.mask|2,R.layers.mask=G.layers.mask|4,x.layers.mask=A.layers.mask|R.layers.mask;const j=G.parent,pt=x.cameras;q(x,j);for(let Mt=0;Mt<pt.length;Mt++)q(pt[Mt],j);pt.length===2?H(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),nt(G,x,j)};function nt(G,K,dt){dt===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(dt.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Uf*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let it=null;function St(G,K){if(u=K.getViewerPose(l||r),g=K,u!==null){const dt=u.views;h!==null&&(t.setRenderTargetFramebuffer(_,h.framebuffer),t.setRenderTarget(_));let j=!1;dt.length!==x.cameras.length&&(x.cameras.length=0,j=!0);for(let Mt=0;Mt<dt.length;Mt++){const Rt=dt[Mt];let qt=null;if(h!==null)qt=h.getViewport(Rt);else{const lt=f.getViewSubImage(d,Rt);qt=lt.viewport,Mt===0&&(t.setRenderTargetTextures(_,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(_))}let Z=M[Mt];Z===void 0&&(Z=new Wn,Z.layers.enable(Mt),Z.viewport=new Oe,M[Mt]=Z),Z.matrix.fromArray(Rt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Rt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(qt.x,qt.y,qt.width,qt.height),Mt===0&&(x.matrix.copy(Z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),j===!0&&x.cameras.push(Z)}const pt=o.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const Mt=f.getDepthInformation(dt[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,o.renderState)}}for(let dt=0;dt<S.length;dt++){const j=y[dt],pt=S[dt];j!==null&&pt!==void 0&&pt.update(j,K,l||r)}it&&it(G,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Lt=new bm;Lt.setAnimationLoop(St),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}}const Ro=new Yi,Pb=new Ee;function Ib(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_m(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,_,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),S=_.envMap,y=_.envMapRotation;S&&(m.envMap.value=S,Ro.copy(y),Ro.x*=-1,Ro.y*=-1,Ro.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ro.y*=-1,Ro.z*=-1),m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(Ro)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=S*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Lb(e,t,n,i){let o={},s={},r=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){const y=S.program;i.uniformBlockBinding(_,y)}function l(_,S){let y=o[_.id];y===void 0&&(g(_),y=u(_),o[_.id]=y,_.addEventListener("dispose",m));const P=S.program;i.updateUBOMapping(_,P);const E=t.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function u(_){const S=f();_.__bindingPointIndex=S;const y=e.createBuffer(),P=_.__size,E=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,P,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,y),y}function f(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const S=o[_.id],y=_.uniforms,P=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let E=0,A=y.length;E<A;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,x=R.length;M<x;M++){const T=R[M];if(h(T,E,M,P)===!0){const N=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let k=0;k<U.length;k++){const z=U[k],Y=v(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,N+F,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(_,S,y,P){const E=_.value,A=S+"_"+y;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const R=P[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return P[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(_){const S=_.uniforms;let y=0;const P=16;for(let A=0,R=S.length;A<R;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,T=M.length;x<T;x++){const N=M[x],U=Array.isArray(N.value)?N.value:[N.value];for(let F=0,k=U.length;F<k;F++){const z=U[F],Y=v(z),H=y%P,q=H%Y.boundary,nt=H+q;y+=q,nt!==0&&P-nt<Y.storage&&(y+=P-nt),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Y.storage}}}const E=y%P;return E>0&&(y+=P-E),_.__size=y,_.__cache={},this}function v(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){const S=_.target;S.removeEventListener("dispose",m);const y=r.indexOf(S.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function p(){for(const _ in o)e.deleteBuffer(o[_]);r=[],o={},s={}}return{bind:c,update:l,dispose:p}}class Nb{constructor(t={}){const{canvas:n=xg(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=go,this.toneMappingExposure=1;const y=this;let P=!1,E=0,A=0,R=null,M=-1,x=null;const T=new Oe,N=new Oe;let U=null;const F=new At(0);let k=0,z=n.width,Y=n.height,H=1,q=null,nt=null;const it=new Oe(0,0,z,Y),St=new Oe(0,0,z,Y);let Lt=!1;const G=new w0;let K=!1,dt=!1;const j=new Ee,pt=new Ee,Mt=new B,Rt=new Oe,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function lt(){return R===null?H:1}let O=i;function vt(I,$){return n.getContext(I,$)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${m0}`),n.addEventListener("webglcontextlost",ut,!1),n.addEventListener("webglcontextrestored",Nt,!1),n.addEventListener("webglcontextcreationerror",Bt,!1),O===null){const $="webgl2";if(O=vt($,I),O===null)throw vt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ct,Tt,_t,$t,It,D,w,X,tt,rt,st,Vt,xt,Et,ne,yt,Wt,Yt,Jt,Dt,de,oe,ve,V;function Ct(){ct=new zy(O),ct.init(),oe=new Mb(O,ct),Tt=new Ly(O,ct,t,oe),_t=new Sb(O,ct),Tt.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),$t=new Gy(O),It=new sb,D=new xb(O,ct,_t,It,Tt,oe,$t),w=new Uy(y),X=new Fy(y),tt=new qg(O),ve=new Py(O,tt),rt=new By(O,tt,$t,ve),st=new Vy(O,rt,tt,$t),Jt=new Hy(O,Tt,D),yt=new Ny(It),Vt=new ob(y,w,X,ct,Tt,ve,yt),xt=new Ib(y,It),Et=new ab,ne=new hb(ct),Yt=new Cy(y,w,X,_t,st,h,c),Wt=new _b(y,st,Tt),V=new Lb(O,$t,Tt,_t),Dt=new Iy(O,ct,$t),de=new ky(O,ct,$t),$t.programs=Vt.programs,y.capabilities=Tt,y.extensions=ct,y.properties=It,y.renderLists=Et,y.shadowMap=Wt,y.state=_t,y.info=$t}Ct();const et=new Cb(y,O);this.xr=et,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const I=ct.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ct.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(z,Y,!1))},this.getSize=function(I){return I.set(z,Y)},this.setSize=function(I,$,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,Y=$,n.width=Math.floor(I*H),n.height=Math.floor($*H),J===!0&&(n.style.width=I+"px",n.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(z*H,Y*H).floor()},this.setDrawingBufferSize=function(I,$,J){z=I,Y=$,H=J,n.width=Math.floor(I*J),n.height=Math.floor($*J),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,$,J,Q){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,$,J,Q),_t.viewport(T.copy(it).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(St)},this.setScissor=function(I,$,J,Q){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,$,J,Q),_t.scissor(N.copy(St).multiplyScalar(H).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(I){_t.setScissorTest(Lt=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(I=!0,$=!0,J=!0){let Q=0;if(I){let L=!1;if(R!==null){const ot=R.texture.format;L=ot===x0||ot===b0||ot===S0}if(L){const ot=R.texture.type,ft=ot===$i||ot===ts||ot===fa||ot===tr||ot===_0||ot===y0,wt=Yt.getClearColor(),bt=Yt.getClearAlpha(),zt=wt.r,jt=wt.g,Ot=wt.b;ft?(g[0]=zt,g[1]=jt,g[2]=Ot,g[3]=bt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=zt,v[1]=jt,v[2]=Ot,v[3]=bt,O.clearBufferiv(O.COLOR,0,v))}else Q|=O.COLOR_BUFFER_BIT}$&&(Q|=O.DEPTH_BUFFER_BIT),J&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ut,!1),n.removeEventListener("webglcontextrestored",Nt,!1),n.removeEventListener("webglcontextcreationerror",Bt,!1),Et.dispose(),ne.dispose(),It.dispose(),w.dispose(),X.dispose(),st.dispose(),ve.dispose(),V.dispose(),Vt.dispose(),et.dispose(),et.removeEventListener("sessionstart",bi),et.removeEventListener("sessionend",Ia),di.stop()};function ut(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const I=$t.autoReset,$=Wt.enabled,J=Wt.autoUpdate,Q=Wt.needsUpdate,L=Wt.type;Ct(),$t.autoReset=I,Wt.enabled=$,Wt.autoUpdate=J,Wt.needsUpdate=Q,Wt.type=L}function Bt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){const $=I.target;$.removeEventListener("dispose",se),Re($)}function Re(I){ze(I),It.remove(I)}function ze(I){const $=It.get(I).programs;$!==void 0&&($.forEach(function(J){Vt.releaseProgram(J)}),I.isShaderMaterial&&Vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,J,Q,L,ot){$===null&&($=qt);const ft=L.isMesh&&L.matrixWorld.determinant()<0,wt=Na(I,$,J,Q,L);_t.setMaterial(Q,ft);let bt=J.index,zt=1;if(Q.wireframe===!0){if(bt=rt.getWireframeAttribute(J),bt===void 0)return;zt=2}const jt=J.drawRange,Ot=J.attributes.position;let ee=jt.start*zt,Qt=(jt.start+jt.count)*zt;ot!==null&&(ee=Math.max(ee,ot.start*zt),Qt=Math.min(Qt,(ot.start+ot.count)*zt)),bt!==null?(ee=Math.max(ee,0),Qt=Math.min(Qt,bt.count)):Ot!=null&&(ee=Math.max(ee,0),Qt=Math.min(Qt,Ot.count));const fe=Qt-ee;if(fe<0||fe===1/0)return;ve.setup(L,Q,wt,J,bt);let me,ue=Dt;if(bt!==null&&(me=tt.get(bt),ue=de,ue.setIndex(me)),L.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*lt()),ue.setMode(O.LINES)):ue.setMode(O.TRIANGLES);else if(L.isLine){let Gt=Q.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*lt()),L.isLineSegments?ue.setMode(O.LINES):L.isLineLoop?ue.setMode(O.LINE_LOOP):ue.setMode(O.LINE_STRIP)}else L.isPoints?ue.setMode(O.POINTS):L.isSprite&&ue.setMode(O.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ue.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ue.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Gt=L._multiDrawStarts,mn=L._multiDrawCounts,Kt=L._multiDrawCount,Ce=bt?tt.get(bt).bytesPerElement:1,hi=It.get(Q).currentProgram.getUniforms();for(let gn=0;gn<Kt;gn++)hi.setValue(O,"_gl_DrawID",gn),ue.render(Gt[gn]/Ce,mn[gn])}else if(L.isInstancedMesh)ue.renderInstances(ee,fe,L.count);else if(J.isInstancedBufferGeometry){const Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,mn=Math.min(J.instanceCount,Gt);ue.renderInstances(ee,fe,mn)}else ue.render(ee,fe)};function ae(I,$,J){I.transparent===!0&&I.side===Un&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,xi(I,$,J),I.side=yo,I.needsUpdate=!0,xi(I,$,J),I.side=Un):xi(I,$,J)}this.compile=function(I,$,J=null){J===null&&(J=I),p=ne.get(J),p.init($),S.push(p),J.traverseVisible(function(L){L.isLight&&L.layers.test($.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),I!==J&&I.traverseVisible(function(L){L.isLight&&L.layers.test($.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),p.setupLights();const Q=new Set;return I.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const ot=L.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){const wt=ot[ft];ae(wt,J,L),Q.add(wt)}else ae(ot,J,L),Q.add(ot)}),S.pop(),p=null,Q},this.compileAsync=function(I,$,J=null){const Q=this.compile(I,$,J);return new Promise(L=>{function ot(){if(Q.forEach(function(ft){It.get(ft).currentProgram.isReady()&&Q.delete(ft)}),Q.size===0){L(I);return}setTimeout(ot,10)}ct.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Pn=null;function jn(I){Pn&&Pn(I)}function bi(){di.stop()}function Ia(){di.start()}const di=new bm;di.setAnimationLoop(jn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(I){Pn=I,et.setAnimationLoop(I),I===null?di.stop():di.start()},et.addEventListener("sessionstart",bi),et.addEventListener("sessionend",Ia),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera($),$=et.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,$,R),p=ne.get(I,S.length),p.init($),S.push(p),pt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G.setFromProjectionMatrix(pt),dt=this.localClippingEnabled,K=yt.init(this.clippingPlanes,dt),m=Et.get(I,_.length),m.init(),_.push(m),et.enabled===!0&&et.isPresenting===!0){const ot=y.xr.getDepthSensingMesh();ot!==null&&as(ot,$,-1/0,y.sortObjects)}as(I,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,nt),Z=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Z&&Yt.addToRenderList(m,I),this.info.render.frame++,K===!0&&yt.beginShadows();const J=p.state.shadowsArray;Wt.render(J,I,$),K===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,L=m.transmissive;if(p.setupLights(),$.isArrayCamera){const ot=$.cameras;if(L.length>0)for(let ft=0,wt=ot.length;ft<wt;ft++){const bt=ot[ft];La(Q,L,I,bt)}Z&&Yt.render(I);for(let ft=0,wt=ot.length;ft<wt;ft++){const bt=ot[ft];xr(m,I,bt,bt.viewport)}}else L.length>0&&La(Q,L,I,$),Z&&Yt.render(I),xr(m,I,$);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,$),ve.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],K===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function as(I,$,J,Q){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||G.intersectsSprite(I)){Q&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pt);const ft=st.update(I),wt=I.material;wt.visible&&m.push(I,ft,wt,J,Rt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||G.intersectsObject(I))){const ft=st.update(I),wt=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(pt)),Array.isArray(wt)){const bt=ft.groups;for(let zt=0,jt=bt.length;zt<jt;zt++){const Ot=bt[zt],ee=wt[Ot.materialIndex];ee&&ee.visible&&m.push(I,ft,ee,J,Rt.z,Ot)}}else wt.visible&&m.push(I,ft,wt,J,Rt.z,null)}}const ot=I.children;for(let ft=0,wt=ot.length;ft<wt;ft++)as(ot[ft],$,J,Q)}function xr(I,$,J,Q){const L=I.opaque,ot=I.transmissive,ft=I.transparent;p.setupLightsView(J),K===!0&&yt.setGlobalState(y.clippingPlanes,J),Q&&_t.viewport(T.copy(Q)),L.length>0&&ls(L,$,J),ot.length>0&&ls(ot,$,J),ft.length>0&&ls(ft,$,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function La(I,$,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new ci(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Wi:$i,minFilter:ho,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));const ot=p.state.transmissionRenderTarget[Q.id],ft=Q.viewport||T;ot.setSize(ft.z,ft.w);const wt=y.getRenderTarget();y.setRenderTarget(ot),y.getClearColor(F),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Z&&Yt.render(J);const bt=y.toneMapping;y.toneMapping=go;const zt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),K===!0&&yt.setGlobalState(y.clippingPlanes,Q),ls(I,J,Q),D.updateMultisampleRenderTarget(ot),D.updateRenderTargetMipmap(ot),ct.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ot=0,ee=$.length;Ot<ee;Ot++){const Qt=$[Ot],fe=Qt.object,me=Qt.geometry,ue=Qt.material,Gt=Qt.group;if(ue.side===Un&&fe.layers.test(Q.layers)){const mn=ue.side;ue.side=on,ue.needsUpdate=!0,Mr(fe,J,Q,me,ue,Gt),ue.side=mn,ue.needsUpdate=!0,jt=!0}}jt===!0&&(D.updateMultisampleRenderTarget(ot),D.updateRenderTargetMipmap(ot))}y.setRenderTarget(wt),y.setClearColor(F,k),zt!==void 0&&(Q.viewport=zt),y.toneMapping=bt}function ls(I,$,J){const Q=$.isScene===!0?$.overrideMaterial:null;for(let L=0,ot=I.length;L<ot;L++){const ft=I[L],wt=ft.object,bt=ft.geometry,zt=Q===null?ft.material:Q,jt=ft.group;wt.layers.test(J.layers)&&Mr(wt,$,J,bt,zt,jt)}}function Mr(I,$,J,Q,L,ot){I.onBeforeRender(y,$,J,Q,L,ot),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),L.onBeforeRender(y,$,J,Q,I,ot),L.transparent===!0&&L.side===Un&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,y.renderBufferDirect(J,$,Q,L,I,ot),L.side=yo,L.needsUpdate=!0,y.renderBufferDirect(J,$,Q,L,I,ot),L.side=Un):y.renderBufferDirect(J,$,Q,L,I,ot),I.onAfterRender(y,$,J,Q,L,ot)}function xi(I,$,J){$.isScene!==!0&&($=qt);const Q=It.get(I),L=p.state.lights,ot=p.state.shadowsArray,ft=L.state.version,wt=Vt.getParameters(I,L.state,ot,$,J),bt=Vt.getProgramCacheKey(wt);let zt=Q.programs;Q.environment=I.isMeshStandardMaterial?$.environment:null,Q.fog=$.fog,Q.envMap=(I.isMeshStandardMaterial?X:w).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,zt===void 0&&(I.addEventListener("dispose",se),zt=new Map,Q.programs=zt);let jt=zt.get(bt);if(jt!==void 0){if(Q.currentProgram===jt&&Q.lightsStateVersion===ft)return cs(I,wt),jt}else wt.uniforms=Vt.getUniforms(I),I.onBeforeCompile(wt,y),jt=Vt.acquireProgram(wt,bt),zt.set(bt,jt),Q.uniforms=wt.uniforms;const Ot=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=yt.uniform),cs(I,wt),Q.needsLights=Lc(I),Q.lightsStateVersion=ft,Q.needsLights&&(Ot.ambientLightColor.value=L.state.ambient,Ot.lightProbe.value=L.state.probe,Ot.directionalLights.value=L.state.directional,Ot.directionalLightShadows.value=L.state.directionalShadow,Ot.spotLights.value=L.state.spot,Ot.spotLightShadows.value=L.state.spotShadow,Ot.rectAreaLights.value=L.state.rectArea,Ot.ltc_1.value=L.state.rectAreaLTC1,Ot.ltc_2.value=L.state.rectAreaLTC2,Ot.pointLights.value=L.state.point,Ot.pointLightShadows.value=L.state.pointShadow,Ot.hemisphereLights.value=L.state.hemi,Ot.directionalShadowMap.value=L.state.directionalShadowMap,Ot.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Ot.spotShadowMap.value=L.state.spotShadowMap,Ot.spotLightMatrix.value=L.state.spotLightMatrix,Ot.spotLightMap.value=L.state.spotLightMap,Ot.pointShadowMap.value=L.state.pointShadowMap,Ot.pointShadowMatrix.value=L.state.pointShadowMatrix),Q.currentProgram=jt,Q.uniformsList=null,jt}function wr(I){if(I.uniformsList===null){const $=I.currentProgram.getUniforms();I.uniformsList=Pl.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function cs(I,$){const J=It.get(I);J.outputColorSpace=$.outputColorSpace,J.batching=$.batching,J.batchingColor=$.batchingColor,J.instancing=$.instancing,J.instancingColor=$.instancingColor,J.instancingMorph=$.instancingMorph,J.skinning=$.skinning,J.morphTargets=$.morphTargets,J.morphNormals=$.morphNormals,J.morphColors=$.morphColors,J.morphTargetsCount=$.morphTargetsCount,J.numClippingPlanes=$.numClippingPlanes,J.numIntersection=$.numClipIntersection,J.vertexAlphas=$.vertexAlphas,J.vertexTangents=$.vertexTangents,J.toneMapping=$.toneMapping}function Na(I,$,J,Q,L){$.isScene!==!0&&($=qt),D.resetTextureUnits();const ot=$.fog,ft=Q.isMeshStandardMaterial?$.environment:null,wt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ur,bt=(Q.isMeshStandardMaterial?X:w).get(Q.envMap||ft),zt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ot=!!J.morphAttributes.position,ee=!!J.morphAttributes.normal,Qt=!!J.morphAttributes.color;let fe=go;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(fe=y.toneMapping);const me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ue=me!==void 0?me.length:0,Gt=It.get(Q),mn=p.state.lights;if(K===!0&&(dt===!0||I!==x)){const Bn=I===x&&Q.id===M;yt.setState(Q,I,Bn)}let Kt=!1;Q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==mn.state.version||Gt.outputColorSpace!==wt||L.isBatchedMesh&&Gt.batching===!1||!L.isBatchedMesh&&Gt.batching===!0||L.isBatchedMesh&&Gt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Gt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Gt.instancing===!1||!L.isInstancedMesh&&Gt.instancing===!0||L.isSkinnedMesh&&Gt.skinning===!1||!L.isSkinnedMesh&&Gt.skinning===!0||L.isInstancedMesh&&Gt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Gt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Gt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Gt.instancingMorph===!1&&L.morphTexture!==null||Gt.envMap!==bt||Q.fog===!0&&Gt.fog!==ot||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==yt.numPlanes||Gt.numIntersection!==yt.numIntersection)||Gt.vertexAlphas!==zt||Gt.vertexTangents!==jt||Gt.morphTargets!==Ot||Gt.morphNormals!==ee||Gt.morphColors!==Qt||Gt.toneMapping!==fe||Gt.morphTargetsCount!==ue)&&(Kt=!0):(Kt=!0,Gt.__version=Q.version);let Ce=Gt.currentProgram;Kt===!0&&(Ce=xi(Q,$,L));let hi=!1,gn=!1,xo=!1;const we=Ce.getUniforms(),xn=Gt.uniforms;if(_t.useProgram(Ce.program)&&(hi=!0,gn=!0,xo=!0),Q.id!==M&&(M=Q.id,gn=!0),hi||x!==I){_t.buffers.depth.getReversed()?(j.copy(I.projectionMatrix),wg(j),Tg(j),we.setValue(O,"projectionMatrix",j)):we.setValue(O,"projectionMatrix",I.projectionMatrix),we.setValue(O,"viewMatrix",I.matrixWorldInverse);const ji=we.map.cameraPosition;ji!==void 0&&ji.setValue(O,Mt.setFromMatrixPosition(I.matrixWorld)),Tt.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&we.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,gn=!0,xo=!0)}if(L.isSkinnedMesh){we.setOptional(O,L,"bindMatrix"),we.setOptional(O,L,"bindMatrixInverse");const Bn=L.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),we.setValue(O,"boneTexture",Bn.boneTexture,D))}L.isBatchedMesh&&(we.setOptional(O,L,"batchingTexture"),we.setValue(O,"batchingTexture",L._matricesTexture,D),we.setOptional(O,L,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",L._indirectTexture,D),we.setOptional(O,L,"batchingColorTexture"),L._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",L._colorsTexture,D));const Tr=J.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&Jt.update(L,J,Ce),(gn||Gt.receiveShadow!==L.receiveShadow)&&(Gt.receiveShadow=L.receiveShadow,we.setValue(O,"receiveShadow",L.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(xn.envMap.value=bt,xn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&$.environment!==null&&(xn.envMapIntensity.value=$.environmentIntensity),gn&&(we.setValue(O,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Ic(xn,xo),ot&&Q.fog===!0&&xt.refreshFogUniforms(xn,ot),xt.refreshMaterialUniforms(xn,Q,H,Y,p.state.transmissionRenderTarget[I.id]),Pl.upload(O,wr(Gt),xn,D)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Pl.upload(O,wr(Gt),xn,D),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&we.setValue(O,"center",L.center),we.setValue(O,"modelViewMatrix",L.modelViewMatrix),we.setValue(O,"normalMatrix",L.normalMatrix),we.setValue(O,"modelMatrix",L.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Bn=Q.uniformsGroups;for(let ji=0,Ki=Bn.length;ji<Ki;ji++){const yd=Bn[ji];V.update(yd,Ce),V.bind(yd,Ce)}}return Ce}function Ic(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Lc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,$,J){It.get(I.texture).__webglTexture=$,It.get(I.depthTexture).__webglTexture=J;const Q=It.get(I);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,$){const J=It.get(I);J.__webglFramebuffer=$,J.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,J=0){R=I,E=$,A=J;let Q=!0,L=null,ot=!1,ft=!1;if(I){const bt=It.get(I);if(bt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(bt.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(bt.__hasExternalTextures)D.rebindTextures(I,It.get(I.texture).__webglTexture,It.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ot=I.depthTexture;if(bt.__boundDepthTexture!==Ot){if(Ot!==null&&It.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}const zt=I.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ft=!0);const jt=It.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(jt[$])?L=jt[$][J]:L=jt[$],ot=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?L=It.get(I).__webglMultisampledFramebuffer:Array.isArray(jt)?L=jt[J]:L=jt,T.copy(I.viewport),N.copy(I.scissor),U=I.scissorTest}else T.copy(it).multiplyScalar(H).floor(),N.copy(St).multiplyScalar(H).floor(),U=Lt;if(_t.bindFramebuffer(O.FRAMEBUFFER,L)&&Q&&_t.drawBuffers(I,L),_t.viewport(T),_t.scissor(N),_t.setScissorTest(U),ot){const bt=It.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,bt.__webglTexture,J)}else if(ft){const bt=It.get(I.texture),zt=$||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,J||0,zt)}M=-1},this.readRenderTargetPixels=function(I,$,J,Q,L,ot,ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ft!==void 0&&(wt=wt[ft]),wt){_t.bindFramebuffer(O.FRAMEBUFFER,wt);try{const bt=I.texture,zt=bt.format,jt=bt.type;if(!Tt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-Q&&J>=0&&J<=I.height-L&&O.readPixels($,J,Q,L,oe.convert(zt),oe.convert(jt),ot)}finally{const bt=R!==null?It.get(R).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(I,$,J,Q,L,ot,ft){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=It.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ft!==void 0&&(wt=wt[ft]),wt){const bt=I.texture,zt=bt.format,jt=bt.type;if(!Tt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=I.width-Q&&J>=0&&J<=I.height-L){_t.bindFramebuffer(O.FRAMEBUFFER,wt);const Ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels($,J,Q,L,oe.convert(zt),oe.convert(jt),0);const ee=R!==null?It.get(R).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,ee);const Qt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mg(O,Qt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(Ot),O.deleteSync(Qt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,$=null,J=0){I.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,I=arguments[1]);const Q=Math.pow(2,-J),L=Math.floor(I.image.width*Q),ot=Math.floor(I.image.height*Q),ft=$!==null?$.x:0,wt=$!==null?$.y:0;D.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,ft,wt,L,ot),_t.unbindTexture()},this.copyTextureToTexture=function(I,$,J=null,Q=null,L=0){I.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,I=arguments[1],$=arguments[2],L=arguments[3]||0,J=null);let ot,ft,wt,bt,zt,jt,Ot,ee,Qt;const fe=I.isCompressedTexture?I.mipmaps[L]:I.image;J!==null?(ot=J.max.x-J.min.x,ft=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,bt=J.min.x,zt=J.min.y,jt=J.isBox3?J.min.z:0):(ot=fe.width,ft=fe.height,wt=fe.depth||1,bt=0,zt=0,jt=0),Q!==null?(Ot=Q.x,ee=Q.y,Qt=Q.z):(Ot=0,ee=0,Qt=0);const me=oe.convert($.format),ue=oe.convert($.type);let Gt;$.isData3DTexture?(D.setTexture3D($,0),Gt=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),Gt=O.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),Gt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);const mn=O.getParameter(O.UNPACK_ROW_LENGTH),Kt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ce=O.getParameter(O.UNPACK_SKIP_PIXELS),hi=O.getParameter(O.UNPACK_SKIP_ROWS),gn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,fe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);const xo=I.isDataArrayTexture||I.isData3DTexture,we=$.isDataArrayTexture||$.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const xn=It.get(I),Tr=It.get($),Bn=It.get(xn.__renderTarget),ji=It.get(Tr.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Ki=0;Ki<wt;Ki++)xo&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(I).__webglTexture,L,jt+Ki),I.isDepthTexture?(we&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get($).__webglTexture,L,Qt+Ki),O.blitFramebuffer(bt,zt,ot,ft,Ot,ee,ot,ft,O.DEPTH_BUFFER_BIT,O.NEAREST)):we?O.copyTexSubImage3D(Gt,L,Ot,ee,Qt+Ki,bt,zt,ot,ft):O.copyTexSubImage2D(Gt,L,Ot,ee,Qt+Ki,bt,zt,ot,ft);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else we?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Gt,L,Ot,ee,Qt,ot,ft,wt,me,ue,fe.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,L,Ot,ee,Qt,ot,ft,wt,me,fe.data):O.texSubImage3D(Gt,L,Ot,ee,Qt,ot,ft,wt,me,ue,fe):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,L,Ot,ee,ot,ft,me,ue,fe.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,L,Ot,ee,fe.width,fe.height,me,fe.data):O.texSubImage2D(O.TEXTURE_2D,L,Ot,ee,ot,ft,me,ue,fe);O.pixelStorei(O.UNPACK_ROW_LENGTH,mn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Kt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),O.pixelStorei(O.UNPACK_SKIP_ROWS,hi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,gn),L===0&&$.generateMipmaps&&O.generateMipmap(Gt),_t.unbindTexture()},this.copyTextureToTexture3D=function(I,$,J=null,Q=null,L=0){return I.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,I=arguments[2],$=arguments[3],L=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,$,J,Q,L)},this.initRenderTarget=function(I){It.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),_t.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,_t.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),n.unpackColorSpace=ge._getUnpackColorSpace()}}class A0{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=n,this.far=i}clone(){return new A0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Am extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ub extends dn{constructor(t=null,n=1,i=1,o,s,r,a,c,l=Fn,u=Fn,f,d){super(null,r,a,c,l,u,o,s,f,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi extends is{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zl=new B,Bl=new B,vh=new Ee,Ir=new rc,el=new Ma,lu=new B,_h=new B;class R0 extends $e{constructor(t=new pe,n=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let o=1,s=n.count;o<s;o++)zl.fromBufferAttribute(n,o-1),Bl.fromBufferAttribute(n,o),i[o]=i[o-1],i[o]+=zl.distanceTo(Bl);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(o),el.radius+=s,t.ray.intersectsSphere(el)===!1)return;vh.copy(o).invert(),Ir.copy(t.ray).applyMatrix4(vh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=l){const p=u.getX(v),_=u.getX(v+1),S=nl(this,t,Ir,c,p,_);S&&n.push(S)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(h),p=nl(this,t,Ir,c,v,m);p&&n.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=l){const p=nl(this,t,Ir,c,v,v+1);p&&n.push(p)}if(this.isLineLoop){const v=nl(this,t,Ir,c,g-1,h);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nl(e,t,n,i,o,s){const r=e.geometry.attributes.position;if(zl.fromBufferAttribute(r,o),Bl.fromBufferAttribute(r,s),n.distanceSqToSegment(zl,Bl,lu,_h)>i)return;lu.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(lu);if(!(c<t.near||c>t.far))return{distance:c,point:_h.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}const yh=new B,Sh=new B;class Ta extends R0{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let o=0,s=n.count;o<s;o+=2)yh.fromBufferAttribute(n,o),Sh.fromBufferAttribute(n,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+yh.distanceTo(Sh);t.setAttribute("lineDistance",new Zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rm extends R0{constructor(t,n){super(t,n),this.isLineLoop=!0,this.type="LineLoop"}}class lc extends is{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bh=new Ee,Of=new rc,il=new Ma,ol=new B;class C0 extends $e{constructor(t=new pe,n=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(o),il.radius+=s,t.ray.intersectsSphere(il)===!1)return;bh.copy(o).invert(),Of.copy(t.ray).applyMatrix4(bh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let g=d,v=h;g<v;g++){const m=l.getX(g);ol.fromBufferAttribute(f,m),xh(ol,m,c,o,t,n,this)}}else{const d=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let g=d,v=h;g<v;g++)ol.fromBufferAttribute(f,g),xh(ol,g,c,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xh(e,t,n,i,o,s,r){const a=Of.distanceSqToPoint(e);if(a<n){const c=new B;Of.closestPointToPoint(e,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Db extends dn{constructor(t,n,i,o,s,r,a,c,l){super(t,n,i,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){const i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){const n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,o=this.getPoint(0),s=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(o),n.push(s),o=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){const i=this.getLengths();let o=0;const s=i.length;let r;n?r=n:r=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===r)return o/(s-1);const u=i[o],d=i[o+1]-u,h=(r-u)/d;return(o+h)/(s-1)}getTangent(t,n){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=n||(r.isVector2?new mt:new B);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,n){const i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){const i=new B,o=[],s=[],r=[],a=new B,c=new Ee;for(let h=0;h<=t;h++){const g=h/t;o[h]=this.getTangentAt(g,new B)}s[0]=new B,r[0]=new B;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(o[h-1],o[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(o[h-1].dot(o[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(o[h],s[h])}if(n===!0){let h=Math.acos(nn(s[0].dot(s[t]),-1,1));h/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],h*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class P0 extends Si{constructor(t=0,n=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,n=new mt){const i=n,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ob extends P0{constructor(t,n,i,o,s,r){super(t,n,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function I0(){let e=0,t=0,n=0,i=0;function o(s,r,a,c){e=s,t=a,n=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,f){let d=(r-s)/l-(a-s)/(l+u)+(a-r)/u,h=(a-r)/u-(c-r)/(u+f)+(c-a)/f;d*=u,h*=u,o(r,a,d,h)},calc:function(s){const r=s*s,a=r*s;return e+t*s+n*r+i*a}}}const sl=new B,cu=new I0,uu=new I0,fu=new I0;class Fb extends Si{constructor(t=[],n=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=o}getPoint(t,n=new B){const i=n,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(sl.subVectors(o[0],o[1]).add(o[0]),l=sl);const f=o[a%s],d=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(sl.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=sl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),cu.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,v,m),uu.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,v,m),fu.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),uu.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),fu.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(cu.calc(c),uu.calc(c),fu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const o=t.points[n];this.points.push(new B().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mh(e,t,n,i,o){const s=(i-t)*.5,r=(o-n)*.5,a=e*e,c=e*a;return(2*n-2*i+s+r)*c+(-3*n+3*i-2*s-r)*a+s*e+n}function zb(e,t){const n=1-e;return n*n*t}function Bb(e,t){return 2*(1-e)*e*t}function kb(e,t){return e*e*t}function Zr(e,t,n,i){return zb(e,t)+Bb(e,n)+kb(e,i)}function Gb(e,t){const n=1-e;return n*n*n*t}function Hb(e,t){const n=1-e;return 3*n*n*e*t}function Vb(e,t){return 3*(1-e)*e*e*t}function Wb(e,t){return e*e*e*t}function jr(e,t,n,i,o){return Gb(e,t)+Hb(e,n)+Vb(e,i)+Wb(e,o)}class Cm extends Si{constructor(t=new mt,n=new mt,i=new mt,o=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=o}getPoint(t,n=new mt){const i=n,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(jr(t,o.x,s.x,r.x,a.x),jr(t,o.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xb extends Si{constructor(t=new B,n=new B,i=new B,o=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=o}getPoint(t,n=new B){const i=n,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(jr(t,o.x,s.x,r.x,a.x),jr(t,o.y,s.y,r.y,a.y),jr(t,o.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pm extends Si{constructor(t=new mt,n=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new mt){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new mt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $b extends Si{constructor(t=new B,n=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new B){const i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new B){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Im extends Si{constructor(t=new mt,n=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new mt){const i=n,o=this.v0,s=this.v1,r=this.v2;return i.set(Zr(t,o.x,s.x,r.x),Zr(t,o.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yb extends Si{constructor(t=new B,n=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new B){const i=n,o=this.v0,s=this.v1,r=this.v2;return i.set(Zr(t,o.x,s.x,r.x),Zr(t,o.y,s.y,r.y),Zr(t,o.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new mt){const i=n,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return i.set(Mh(a,c.x,l.x,u.x,f.x),Mh(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){const o=t.points[n];this.points.push(new mt().fromArray(o))}return this}}var Ff=Object.freeze({__proto__:null,ArcCurve:Ob,CatmullRomCurve3:Fb,CubicBezierCurve:Cm,CubicBezierCurve3:Xb,EllipseCurve:P0,LineCurve:Pm,LineCurve3:$b,QuadraticBezierCurve:Im,QuadraticBezierCurve3:Yb,SplineCurve:Lm});class qb extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ff[i](n,t))}return this}getPoint(t,n){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,n)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let i=0,o=this.curves.length;i<o;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){const o=t.curves[n];this.curves.push(new Ff[o.type]().fromJSON(o))}return this}}class zf extends qb{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const i=new Pm(this.currentPoint.clone(),new mt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,o){const s=new Im(this.currentPoint.clone(),new mt(t,n),new mt(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,n,i,o,s,r){const a=new Cm(this.currentPoint.clone(),new mt(t,n),new mt(i,o),new mt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),i=new Lm(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,n+c,i,o,s,r),this}absarc(t,n,i,o,s,r){return this.absellipse(t,n,i,i,o,s,r),this}ellipse(t,n,i,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,n+u,i,o,s,r,a,c),this}absellipse(t,n,i,o,s,r,a,c){const l=new P0(t,n,i,o,s,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cc extends pe{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],n=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:o},n=Math.floor(n),o=nn(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/n,f=new B,d=new mt,h=new B,g=new B,v=new B;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=n;_++){const S=i+_*u*o,y=Math.sin(S),P=Math.cos(S);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*P,r.push(f.x,f.y,f.z),d.x=_/n,d.y=E/(t.length-1),a.push(d.x,d.y);const A=c[3*E+0]*y,R=c[3*E+1],M=c[3*E+0]*P;l.push(A,R,M)}}for(let _=0;_<n;_++)for(let S=0;S<t.length-1;S++){const y=S+_*t.length,P=y,E=y+t.length,A=y+t.length+1,R=y+1;s.push(P,E,R),s.push(A,R,E)}this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.points,t.segments,t.phiStart,t.phiLength)}}class Ea extends cc{constructor(t=1,n=1,i=4,o=8){const s=new zf;s.absarc(0,-n/2,t,Math.PI*1.5,0),s.absarc(0,n/2,t,0,Math.PI*.5),super(s.getPoints(i),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:i,radialSegments:o}}static fromJSON(t){return new Ea(t.radius,t.length,t.capSegments,t.radialSegments)}}class uc extends pe{constructor(t=1,n=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:o},n=Math.max(3,n);const s=[],r=[],a=[],c=[],l=new B,u=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){const h=i+f/n*o;l.x=t*Math.cos(h),l.y=t*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class he extends pe{constructor(t=1,n=1,i=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],f=[],d=[],h=[];let g=0;const v=[],m=i/2;let p=0;_(),r===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function _(){const y=new B,P=new B;let E=0;const A=(n-t)/i;for(let R=0;R<=s;R++){const M=[],x=R/s,T=x*(n-t)+t;for(let N=0;N<=o;N++){const U=N/o,F=U*c+a,k=Math.sin(F),z=Math.cos(F);P.x=T*k,P.y=-x*i+m,P.z=T*z,f.push(P.x,P.y,P.z),y.set(k,A,z).normalize(),d.push(y.x,y.y,y.z),h.push(U,1-x),M.push(g++)}v.push(M)}for(let R=0;R<o;R++)for(let M=0;M<s;M++){const x=v[M][R],T=v[M+1][R],N=v[M+1][R+1],U=v[M][R+1];(t>0||M!==0)&&(u.push(x,T,U),E+=3),(n>0||M!==s-1)&&(u.push(T,N,U),E+=3)}l.addGroup(p,E,0),p+=E}function S(y){const P=g,E=new mt,A=new B;let R=0;const M=y===!0?t:n,x=y===!0?1:-1;for(let N=1;N<=o;N++)f.push(0,m*x,0),d.push(0,x,0),h.push(.5,.5),g++;const T=g;for(let N=0;N<=o;N++){const F=N/o*c+a,k=Math.cos(F),z=Math.sin(F);A.x=M*z,A.y=m*x,A.z=M*k,f.push(A.x,A.y,A.z),d.push(0,x,0),E.x=k*.5+.5,E.y=z*.5*x+.5,h.push(E.x,E.y),g++}for(let N=0;N<o;N++){const U=P+N,F=T+N;y===!0?u.push(F,F+1,U):u.push(F+1,F,U),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class os extends he{constructor(t=1,n=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,n,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new os(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class L0 extends pe{constructor(t=[],n=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:o};const s=[],r=[];a(o),l(i),u(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new B,y=new B,P=new B;for(let E=0;E<n.length;E+=3)h(n[E+0],S),h(n[E+1],y),h(n[E+2],P),c(S,y,P,_)}function c(_,S,y,P){const E=P+1,A=[];for(let R=0;R<=E;R++){A[R]=[];const M=_.clone().lerp(y,R/E),x=S.clone().lerp(y,R/E),T=E-R;for(let N=0;N<=T;N++)N===0&&R===E?A[R][N]=M:A[R][N]=M.clone().lerp(x,N/T)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){const x=Math.floor(M/2);M%2===0?(d(A[R][x+1]),d(A[R+1][x]),d(A[R][x])):(d(A[R][x+1]),d(A[R+1][x+1]),d(A[R+1][x]))}}function l(_){const S=new B;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(_),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function u(){const _=new B;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];const y=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;r.push(y,1-P)}g(),f()}function f(){for(let _=0;_<r.length;_+=6){const S=r[_+0],y=r[_+2],P=r[_+4],E=Math.max(S,y,P),A=Math.min(S,y,P);E>.9&&A<.1&&(S<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),P<.2&&(r[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function h(_,S){const y=_*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){const _=new B,S=new B,y=new B,P=new B,E=new mt,A=new mt,R=new mt;for(let M=0,x=0;M<s.length;M+=9,x+=6){_.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),E.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),R.set(r[x+4],r[x+5]),P.copy(_).add(S).add(y).divideScalar(3);const T=m(P);v(E,x+0,_,T),v(A,x+2,S,T),v(R,x+4,y,T)}}function v(_,S,y,P){P<0&&_.x===1&&(r[S]=_.x-1),y.x===0&&y.z===0&&(r[S]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new L0(t.vertices,t.indices,t.radius,t.details)}}const rl=new B,al=new B,du=new B,ll=new Xn;class N0 extends pe{constructor(t=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:n},t!==null){const o=Math.pow(10,4),s=Math.cos(Cl*n),r=t.getIndex(),a=t.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),d={},h=[];for(let g=0;g<c;g+=3){r?(l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:m,c:p}=ll;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ll.getNormal(du),f[0]=`${Math.round(v.x*o)},${Math.round(v.y*o)},${Math.round(v.z*o)}`,f[1]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,f[2]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){const S=(_+1)%3,y=f[_],P=f[S],E=ll[u[_]],A=ll[u[S]],R=`${y}_${P}`,M=`${P}_${y}`;M in d&&d[M]?(du.dot(d[M].normal)<=s&&(h.push(E.x,E.y,E.z),h.push(A.x,A.y,A.z)),d[M]=null):R in d||(d[R]={index0:l[_],index1:l[S],normal:du.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];rl.fromBufferAttribute(a,v),al.fromBufferAttribute(a,m),h.push(rl.x,rl.y,rl.z),h.push(al.x,al.y,al.z)}this.setAttribute("position",new Zt(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class pr extends zf{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let i=0,o=this.holes.length;i<o;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){const o=t.holes[n];this.holes.push(new zf().fromJSON(o))}return this}}const Zb={triangulate:function(e,t,n=2){const i=t&&t.length,o=i?t[0]*n:e.length;let s=Nm(e,0,o,n,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,f,d,h;if(i&&(s=tx(e,t,s,n)),e.length>80*n){a=l=e[0],c=u=e[1];for(let g=n;g<o;g+=n)f=e[g],d=e[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return ha(s,r,n,a,c,h,0),r}};function Nm(e,t,n,i,o){let s,r;if(o===fx(e,t,n,i)>0)for(s=t;s<n;s+=i)r=wh(s,e[s],e[s+1],r);else for(s=n-i;s>=t;s-=i)r=wh(s,e[s],e[s+1],r);return r&&fc(r,r.next)&&(ma(r),r=r.next),r}function es(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(fc(n,n.next)||Le(n.prev,n,n.next)===0)){if(ma(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function ha(e,t,n,i,o,s,r){if(!e)return;!r&&s&&sx(e,i,o,s);let a=e,c,l;for(;e.prev!==e.next;){if(c=e.prev,l=e.next,s?Kb(e,i,o,s):jb(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),ma(e),e=l.next,a=l.next;continue}if(e=l,e===a){r?r===1?(e=Jb(es(e),t,n),ha(e,t,n,i,o,s,2)):r===2&&Qb(e,t,n,i,o,s):ha(es(e),t,n,i,o,s,1);break}}}function jb(e){const t=e.prev,n=e,i=e.next;if(Le(t,n,i)>=0)return!1;const o=t.x,s=n.x,r=i.x,a=t.y,c=n.y,l=i.y,u=o<s?o<r?o:r:s<r?s:r,f=a<c?a<l?a:l:c<l?c:l,d=o>s?o>r?o:r:s>r?s:r,h=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Ds(o,a,s,c,r,l,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kb(e,t,n,i){const o=e.prev,s=e,r=e.next;if(Le(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,f=s.y,d=r.y,h=a<c?a<l?a:l:c<l?c:l,g=u<f?u<d?u:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,m=u>f?u>d?u:d:f>d?f:d,p=Bf(h,g,t,n,i),_=Bf(v,m,t,n,i);let S=e.prevZ,y=e.nextZ;for(;S&&S.z>=p&&y&&y.z<=_;){if(S.x>=h&&S.x<=v&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&Ds(a,u,c,f,l,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==o&&y!==r&&Ds(a,u,c,f,l,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=v&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&Ds(a,u,c,f,l,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==o&&y!==r&&Ds(a,u,c,f,l,d,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jb(e,t,n){let i=e;do{const o=i.prev,s=i.next.next;!fc(o,s)&&Um(o,i,i.next,s)&&pa(o,s)&&pa(s,o)&&(t.push(o.i/n|0),t.push(i.i/n|0),t.push(s.i/n|0),ma(i),ma(i.next),i=e=s),i=i.next}while(i!==e);return es(i)}function Qb(e,t,n,i,o,s){let r=e;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&lx(r,a)){let c=Dm(r,a);r=es(r,r.next),c=es(c,c.next),ha(r,t,n,i,o,s,0),ha(c,t,n,i,o,s,0);return}a=a.next}r=r.next}while(r!==e)}function tx(e,t,n,i){const o=[];let s,r,a,c,l;for(s=0,r=t.length;s<r;s++)a=t[s]*i,c=s<r-1?t[s+1]*i:e.length,l=Nm(e,a,c,i,!1),l===l.next&&(l.steiner=!0),o.push(ax(l));for(o.sort(ex),s=0;s<o.length;s++)n=nx(o[s],n);return n}function ex(e,t){return e.x-t.x}function nx(e,t){const n=ix(e,t);if(!n)return t;const i=Dm(n,e);return es(i,i.next),es(n,n.next)}function ix(e,t){let n=t,i=-1/0,o;const s=e.x,r=e.y;do{if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>i&&(i=d,o=n.x<n.next.x?n:n.next,d===s))return o}n=n.next}while(n!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,f;n=o;do s>=n.x&&n.x>=c&&s!==n.x&&Ds(r<l?s:i,r,c,l,r<l?i:s,r,n.x,n.y)&&(f=Math.abs(r-n.y)/(s-n.x),pa(n,e)&&(f<u||f===u&&(n.x>o.x||n.x===o.x&&ox(o,n)))&&(o=n,u=f)),n=n.next;while(n!==a);return o}function ox(e,t){return Le(e.prev,e,t.prev)<0&&Le(t.next,e,e.next)<0}function sx(e,t,n,i){let o=e;do o.z===0&&(o.z=Bf(o.x,o.y,t,n,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==e);o.prevZ.nextZ=null,o.prevZ=null,rx(o)}function rx(e){let t,n,i,o,s,r,a,c,l=1;do{for(n=e,e=null,s=null,r=0;n;){for(r++,i=n,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||n.z<=i.z)?(o=n,n=n.nextZ,a--):(o=i,i=i.nextZ,c--),s?s.nextZ=o:e=o,o.prevZ=s,s=o;n=i}s.nextZ=null,l*=2}while(r>1);return e}function Bf(e,t,n,i,o){return e=(e-n)*o|0,t=(t-i)*o|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ax(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ds(e,t,n,i,o,s,r,a){return(o-r)*(t-a)>=(e-r)*(s-a)&&(e-r)*(i-a)>=(n-r)*(t-a)&&(n-r)*(s-a)>=(o-r)*(i-a)}function lx(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cx(e,t)&&(pa(e,t)&&pa(t,e)&&ux(e,t)&&(Le(e.prev,e,t.prev)||Le(e,t.prev,t))||fc(e,t)&&Le(e.prev,e,e.next)>0&&Le(t.prev,t,t.next)>0)}function Le(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fc(e,t){return e.x===t.x&&e.y===t.y}function Um(e,t,n,i){const o=ul(Le(e,t,n)),s=ul(Le(e,t,i)),r=ul(Le(n,i,e)),a=ul(Le(n,i,t));return!!(o!==s&&r!==a||o===0&&cl(e,n,t)||s===0&&cl(e,i,t)||r===0&&cl(n,e,i)||a===0&&cl(n,t,i))}function cl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ul(e){return e>0?1:e<0?-1:0}function cx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Um(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function pa(e,t){return Le(e.prev,e,e.next)<0?Le(e,t,e.next)>=0&&Le(e,e.prev,t)>=0:Le(e,t,e.prev)<0||Le(e,e.next,t)<0}function ux(e,t){let n=e,i=!1;const o=(e.x+t.x)/2,s=(e.y+t.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&o<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function Dm(e,t){const n=new kf(e.i,e.x,e.y),i=new kf(t.i,t.x,t.y),o=e.next,s=t.prev;return e.next=t,t.prev=e,n.next=o,o.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function wh(e,t,n,i){const o=new kf(e,t,n);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function ma(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function kf(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(e,t,n,i){let o=0;for(let s=t,r=n-i;s<n;s+=i)o+=(e[r]-e[s])*(e[s+1]+e[r+1]),r=s;return o}class vo{static area(t){const n=t.length;let i=0;for(let o=n-1,s=0;s<n;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return vo.area(t)<0}static triangulateShape(t,n){const i=[],o=[],s=[];Th(t),Eh(i,t);let r=t.length;n.forEach(Th);for(let c=0;c<n.length;c++)o.push(r),r+=n[c].length,Eh(i,n[c]);const a=Zb.triangulate(i,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Th(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ir extends pe{constructor(t=new pr([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function r(a){const c=[],l=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,h=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:h-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:dx;let S,y=!1,P,E,A,R;p&&(S=p.getSpacedPoints(u),y=!0,d=!1,P=p.computeFrenetFrames(u,!1),E=new B,A=new B,R=new B),d||(m=0,h=0,g=0,v=0);const M=a.extractPoints(l);let x=M.shape;const T=M.holes;if(!vo.isClockWise(x)){x=x.reverse();for(let Z=0,lt=T.length;Z<lt;Z++){const O=T[Z];vo.isClockWise(O)&&(T[Z]=O.reverse())}}const U=vo.triangulateShape(x,T),F=x;for(let Z=0,lt=T.length;Z<lt;Z++){const O=T[Z];x=x.concat(O)}function k(Z,lt,O){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(lt,O)}const z=x.length,Y=U.length;function H(Z,lt,O){let vt,ct,Tt;const _t=Z.x-lt.x,$t=Z.y-lt.y,It=O.x-Z.x,D=O.y-Z.y,w=_t*_t+$t*$t,X=_t*D-$t*It;if(Math.abs(X)>Number.EPSILON){const tt=Math.sqrt(w),rt=Math.sqrt(It*It+D*D),st=lt.x-$t/tt,Vt=lt.y+_t/tt,xt=O.x-D/rt,Et=O.y+It/rt,ne=((xt-st)*D-(Et-Vt)*It)/(_t*D-$t*It);vt=st+_t*ne-Z.x,ct=Vt+$t*ne-Z.y;const yt=vt*vt+ct*ct;if(yt<=2)return new mt(vt,ct);Tt=Math.sqrt(yt/2)}else{let tt=!1;_t>Number.EPSILON?It>Number.EPSILON&&(tt=!0):_t<-Number.EPSILON?It<-Number.EPSILON&&(tt=!0):Math.sign($t)===Math.sign(D)&&(tt=!0),tt?(vt=-$t,ct=_t,Tt=Math.sqrt(w)):(vt=_t,ct=$t,Tt=Math.sqrt(w/2))}return new mt(vt/Tt,ct/Tt)}const q=[];for(let Z=0,lt=F.length,O=lt-1,vt=Z+1;Z<lt;Z++,O++,vt++)O===lt&&(O=0),vt===lt&&(vt=0),q[Z]=H(F[Z],F[O],F[vt]);const nt=[];let it,St=q.concat();for(let Z=0,lt=T.length;Z<lt;Z++){const O=T[Z];it=[];for(let vt=0,ct=O.length,Tt=ct-1,_t=vt+1;vt<ct;vt++,Tt++,_t++)Tt===ct&&(Tt=0),_t===ct&&(_t=0),it[vt]=H(O[vt],O[Tt],O[_t]);nt.push(it),St=St.concat(it)}for(let Z=0;Z<m;Z++){const lt=Z/m,O=h*Math.cos(lt*Math.PI/2),vt=g*Math.sin(lt*Math.PI/2)+v;for(let ct=0,Tt=F.length;ct<Tt;ct++){const _t=k(F[ct],q[ct],vt);j(_t.x,_t.y,-O)}for(let ct=0,Tt=T.length;ct<Tt;ct++){const _t=T[ct];it=nt[ct];for(let $t=0,It=_t.length;$t<It;$t++){const D=k(_t[$t],it[$t],vt);j(D.x,D.y,-O)}}}const Lt=g+v;for(let Z=0;Z<z;Z++){const lt=d?k(x[Z],St[Z],Lt):x[Z];y?(A.copy(P.normals[0]).multiplyScalar(lt.x),E.copy(P.binormals[0]).multiplyScalar(lt.y),R.copy(S[0]).add(A).add(E),j(R.x,R.y,R.z)):j(lt.x,lt.y,0)}for(let Z=1;Z<=u;Z++)for(let lt=0;lt<z;lt++){const O=d?k(x[lt],St[lt],Lt):x[lt];y?(A.copy(P.normals[Z]).multiplyScalar(O.x),E.copy(P.binormals[Z]).multiplyScalar(O.y),R.copy(S[Z]).add(A).add(E),j(R.x,R.y,R.z)):j(O.x,O.y,f/u*Z)}for(let Z=m-1;Z>=0;Z--){const lt=Z/m,O=h*Math.cos(lt*Math.PI/2),vt=g*Math.sin(lt*Math.PI/2)+v;for(let ct=0,Tt=F.length;ct<Tt;ct++){const _t=k(F[ct],q[ct],vt);j(_t.x,_t.y,f+O)}for(let ct=0,Tt=T.length;ct<Tt;ct++){const _t=T[ct];it=nt[ct];for(let $t=0,It=_t.length;$t<It;$t++){const D=k(_t[$t],it[$t],vt);y?j(D.x,D.y+S[u-1].y,S[u-1].x+O):j(D.x,D.y,f+O)}}}G(),K();function G(){const Z=o.length/3;if(d){let lt=0,O=z*lt;for(let vt=0;vt<Y;vt++){const ct=U[vt];pt(ct[2]+O,ct[1]+O,ct[0]+O)}lt=u+m*2,O=z*lt;for(let vt=0;vt<Y;vt++){const ct=U[vt];pt(ct[0]+O,ct[1]+O,ct[2]+O)}}else{for(let lt=0;lt<Y;lt++){const O=U[lt];pt(O[2],O[1],O[0])}for(let lt=0;lt<Y;lt++){const O=U[lt];pt(O[0]+z*u,O[1]+z*u,O[2]+z*u)}}i.addGroup(Z,o.length/3-Z,0)}function K(){const Z=o.length/3;let lt=0;dt(F,lt),lt+=F.length;for(let O=0,vt=T.length;O<vt;O++){const ct=T[O];dt(ct,lt),lt+=ct.length}i.addGroup(Z,o.length/3-Z,1)}function dt(Z,lt){let O=Z.length;for(;--O>=0;){const vt=O;let ct=O-1;ct<0&&(ct=Z.length-1);for(let Tt=0,_t=u+m*2;Tt<_t;Tt++){const $t=z*Tt,It=z*(Tt+1),D=lt+vt+$t,w=lt+ct+$t,X=lt+ct+It,tt=lt+vt+It;Mt(D,w,X,tt)}}}function j(Z,lt,O){c.push(Z),c.push(lt),c.push(O)}function pt(Z,lt,O){Rt(Z),Rt(lt),Rt(O);const vt=o.length/3,ct=_.generateTopUV(i,o,vt-3,vt-2,vt-1);qt(ct[0]),qt(ct[1]),qt(ct[2])}function Mt(Z,lt,O,vt){Rt(Z),Rt(lt),Rt(vt),Rt(lt),Rt(O),Rt(vt);const ct=o.length/3,Tt=_.generateSideWallUV(i,o,ct-6,ct-3,ct-2,ct-1);qt(Tt[0]),qt(Tt[1]),qt(Tt[3]),qt(Tt[1]),qt(Tt[2]),qt(Tt[3])}function Rt(Z){o.push(c[Z*3+0]),o.push(c[Z*3+1]),o.push(c[Z*3+2])}function qt(Z){s.push(Z.x),s.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return hx(n,i,t)}static fromJSON(t,n){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=n[t.shapes[s]];i.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Ff[o.type]().fromJSON(o)),new ir(i,t.options)}}const dx={generateTopUV:function(e,t,n,i,o){const s=t[n*3],r=t[n*3+1],a=t[i*3],c=t[i*3+1],l=t[o*3],u=t[o*3+1];return[new mt(s,r),new mt(a,c),new mt(l,u)]},generateSideWallUV:function(e,t,n,i,o,s){const r=t[n*3],a=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[o*3],h=t[o*3+1],g=t[o*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new mt(r,1-c),new mt(l,1-f),new mt(d,1-g),new mt(v,1-p)]:[new mt(a,1-c),new mt(u,1-f),new mt(h,1-g),new mt(m,1-p)]}};function hx(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,o=e.length;i<o;i++){const s=e[i];n.shapes.push(s.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class ss extends L0{constructor(t=1,n=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new ss(t.radius,t.detail)}}class jo extends pe{constructor(t=new pr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};const i=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2));function l(u){const f=o.length/3,d=u.extractPoints(n);let h=d.shape;const g=d.holes;vo.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){const _=g[m];vo.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=vo.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){const _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){const _=h[m];o.push(_.x,_.y,0),s.push(0,0,1),r.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){const _=v[m],S=_[0]+f,y=_[1]+f,P=_[2]+f;i.push(S,y,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes;return px(n,t)}static fromJSON(t,n){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=n[t.shapes[o]];i.push(r)}return new jo(i,t.curveSegments)}}function px(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){const o=e[n];t.shapes.push(o.uuid)}else t.shapes.push(e.uuid);return t}class sn extends pe{constructor(t=1,n=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new B,d=new B,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],S=p/i;let y=0;p===0&&r===0?y=.5/n:p===i&&c===Math.PI&&(y=-.5/n);for(let P=0;P<=n;P++){const E=P/n;f.x=-t*Math.cos(o+E*s)*Math.sin(r+S*a),f.y=t*Math.cos(r+S*a),f.z=t*Math.sin(o+E*s)*Math.sin(r+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-S),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<n;_++){const S=u[p][_+1],y=u[p][_],P=u[p+1][_],E=u[p+1][_+1];(p!==0||r>0)&&h.push(S,y,E),(p!==i-1||c<Math.PI)&&h.push(y,P,E)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rs extends pe{constructor(t=1,n=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new B,f=new B,d=new B;for(let h=0;h<=i;h++)for(let g=0;g<=o;g++){const v=g/o*s,m=h/i*Math.PI*2;f.x=(t+n*Math.cos(m))*Math.cos(v),f.y=(t+n*Math.cos(m))*Math.sin(v),f.z=n*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/o),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=o;g++){const v=(o+1)*h+g-1,m=(o+1)*(h-1)+g-1,p=(o+1)*(h-1)+g,_=(o+1)*h+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mx extends un{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ye extends is{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new At(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=um,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Om extends $e{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class Fm extends Om{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const hu=new Ee,Ah=new B,Rh=new B;class gx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new w0,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Rh),n.updateMatrixWorld(),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vx extends gx{constructor(){super(new T0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zm extends Om{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _x{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ch(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Ch();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}function Ch(){return performance.now()}const Ph=new Ee;class yx{constructor(t,n,i=0,o=1/0){this.ray=new rc(t,n),this.near=i,this.far=o,this.camera=null,this.layers=new M0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(t,n=!0,i=[]){return Gf(t,this,i,n),i.sort(Ih),i}intersectObjects(t,n=!0,i=[]){for(let o=0,s=t.length;o<s;o++)Gf(t[o],this,i,n);return i.sort(Ih),i}}function Ih(e,t){return e.distance-t.distance}function Gf(e,t,n,i){let o=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(o=!1),o===!0&&i===!0){const s=e.children;for(let r=0,a=s.length;r<a;r++)Gf(s[r],t,n,!0)}}class Sx extends Ta{constructor(t=10,n=10,i=4473924,o=8947848){i=new At(i),o=new At(o);const s=n/2,r=t/n,a=t/2,c=[],l=[];for(let d=0,h=0,g=-a;d<=n;d++,g+=r){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const v=d===s?i:o;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}const u=new pe;u.setAttribute("position",new Zt(c,3)),u.setAttribute("color",new Zt(l,3));const f=new yi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:m0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=m0);const Bm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class mr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bx=new T0(-1,1,1,-1,0,1);class xx extends pe{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const Mx=new xx;class U0{constructor(t){this._mesh=new gt(Mx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class km extends mr{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof un?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=da.clone(t.uniforms),this.material=new un({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new U0(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Lh extends mr{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class wx extends mr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Tx{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new mt);this._width=i.width,this._height=i.height,n=new ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new km(Bm),this.copyPass.material.blending=Vi,this.clock=new _x}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lh!==void 0&&(r instanceof Lh?i=!0:r instanceof wx&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ex={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ax extends mr{constructor(){super();const t=Ex;this.uniforms=da.clone(t.uniforms),this.material=new mx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new U0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===g0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rx extends mr{constructor(t,n,i=null,o=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,n,i){const o=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=o}}const Cx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class or extends mr{constructor(t,n,i,o){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ci(s,r,{type:Wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new ci(s,r,{type:Wi});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new ci(s,r,{type:Wi});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),r=Math.round(r/2)}const a=Cx;this.highPassUniforms=da.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new mt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Bm;this.copyUniforms=da.clone(u.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Dl,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new Rn,this.fsQuad=new U0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),o=Math.round(n/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new mt(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,n,i,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=or.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=or.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new un({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new un({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}or.BlurDirectionX=new mt(1,0);or.BlurDirectionY=new mt(0,1);const Px={uniforms:{tDiffuse:{value:null},uResolution:{value:new mt(1280,720)},uStrength:{value:1},uKuwaharaStrength:{value:0},uPaperStrength:{value:.015},uWarmTint:{value:new B(1.03,1.01,.95)},uShadowLiftTint:{value:new B(.95,.99,1.06)},uShadowLiftAdd:{value:new B(.014,.016,.024)},uContrastMix:{value:.1},uSaturation:{value:1},uVignetteStrength:{value:.12},uGodRaysStrength:{value:0},uGodRaysColor:{value:new At("#ffe8c4")},uLensFlareStrength:{value:0},uChromaticStrength:{value:0},uSunScreenPos:{value:new mt(.5,.75)},uSunVisibility:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uStrength;
    uniform float uKuwaharaStrength;
    uniform float uPaperStrength;
    uniform vec3 uWarmTint;
    uniform vec3 uShadowLiftTint;
    uniform vec3 uShadowLiftAdd;
    uniform float uContrastMix;
    uniform float uSaturation;
    uniform float uVignetteStrength;
    uniform float uGodRaysStrength;
    uniform vec3 uGodRaysColor;
    uniform float uLensFlareStrength;
    uniform float uChromaticStrength;
    uniform vec2 uSunScreenPos;
    uniform float uSunVisibility;
    varying vec2 vUv;

    float paperGrain(vec2 px) {
      vec2 p1 = floor(px * 0.5);
      vec2 p2 = floor(px * 0.25);
      float n1 = fract(sin(dot(p1, vec2(127.1, 311.7))) * 43758.5453);
      float n2 = fract(sin(dot(p2, vec2(269.5, 183.3))) * 43758.5453);
      return mix(n1, n2, 0.5) - 0.5;
    }

    vec3 kuwaharaSample(vec2 uv, vec2 texel) {
      vec3 m0 = vec3(0.0); vec3 s0 = vec3(0.0);
      vec3 m1 = vec3(0.0); vec3 s1 = vec3(0.0);
      vec3 m2 = vec3(0.0); vec3 s2 = vec3(0.0);
      vec3 m3 = vec3(0.0); vec3 s3 = vec3(0.0);

      for (int j = -2; j <= 0; j++) {
        for (int i = -2; i <= 0; i++) {
          vec3 c0 = texture2D(tDiffuse, uv + vec2(float(i), float(j)) * texel).rgb;
          m0 += c0; s0 += c0 * c0;
          vec3 c1 = texture2D(tDiffuse, uv + vec2(float(-i), float(j)) * texel).rgb;
          m1 += c1; s1 += c1 * c1;
          vec3 c2 = texture2D(tDiffuse, uv + vec2(float(i), float(-j)) * texel).rgb;
          m2 += c2; s2 += c2 * c2;
          vec3 c3 = texture2D(tDiffuse, uv + vec2(float(-i), float(-j)) * texel).rgb;
          m3 += c3; s3 += c3 * c3;
        }
      }

      const float invN = 1.0 / 9.0;
      m0 *= invN; s0 = abs(s0 * invN - m0 * m0);
      m1 *= invN; s1 = abs(s1 * invN - m1 * m1);
      m2 *= invN; s2 = abs(s2 * invN - m2 * m2);
      m3 *= invN; s3 = abs(s3 * invN - m3 * m3);

      float v0 = s0.r + s0.g + s0.b;
      float v1 = s1.r + s1.g + s1.b;
      float v2 = s2.r + s2.g + s2.b;
      float v3 = s3.r + s3.g + s3.b;

      vec3 bestCol = m0;
      float minVar = v0;
      if (v1 < minVar) { minVar = v1; bestCol = m1; }
      if (v2 < minVar) { minVar = v2; bestCol = m2; }
      if (v3 < minVar) { bestCol = m3; }
      return bestCol;
    }

    vec3 computeGodRays(vec2 uv, vec2 sunPos) {
      vec2 delta = (uv - sunPos) * (0.78 / 14.0);
      vec2 coord = uv;
      float illuDecay = 1.0;
      float accum = 0.0;
      for (int i = 0; i < 14; i++) {
        coord -= delta;
        vec2 cUv = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, cUv).rgb;
        float sLuma = dot(s, vec3(0.299, 0.587, 0.114));
        float bright = smoothstep(0.66, 0.98, sLuma);
        accum += bright * illuDecay * 0.095;
        illuDecay *= 0.91;
      }
      return uGodRaysColor * accum;
    }

    vec3 computeLensFlare(vec2 uv, vec2 sunPos, float aspect) {
      vec2 diff = uv - sunPos;
      vec2 adiff = vec2(diff.x * aspect, diff.y);
      float dist = length(adiff);
      float coreGlow = exp(-dist * 7.5) * 0.42;
      float anamorphicStreak = exp(-abs(diff.y) * 34.0) * exp(-abs(diff.x) * 2.2) * 0.48;

      vec2 axis = vec2(0.5) - sunPos;
      vec2 g1 = sunPos + axis * 0.55;
      vec2 g2 = sunPos + axis * 1.10;
      vec2 g3 = sunPos + axis * 1.65;
      float d1 = length(vec2((uv.x - g1.x) * aspect, uv.y - g1.y));
      float d2 = length(vec2((uv.x - g2.x) * aspect, uv.y - g2.y));
      float d3 = length(vec2((uv.x - g3.x) * aspect, uv.y - g3.y));

      float ring1 = smoothstep(0.065, 0.015, abs(d1 - 0.055)) * 0.18;
      float disc2 = smoothstep(0.08, 0.0, d2) * 0.14;
      float disc3 = smoothstep(0.045, 0.0, d3) * 0.16;

      vec3 flare = uGodRaysColor * (coreGlow + anamorphicStreak);
      flare += vec3(0.45, 0.78, 1.0) * ring1;
      flare += vec3(1.0, 0.74, 0.48) * disc2;
      flare += vec3(0.62, 0.88, 1.0) * disc3;
      return flare;
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 col = base.rgb;
      vec2 d = vUv - vec2(0.5);

      if (uChromaticStrength > 0.0001) {
        float edgeWeight = dot(d, d) * 2.4;
        vec2 offset = d * uChromaticStrength * edgeWeight;
        float r = texture2D(tDiffuse, clamp(vUv + offset, vec2(0.001), vec2(0.999))).r;
        float b = texture2D(tDiffuse, clamp(vUv - offset, vec2(0.001), vec2(0.999))).b;
        col = vec3(r, col.g, b);
      }

      if (uKuwaharaStrength > 0.01) {
        vec2 texel = 1.0 / max(uResolution, vec2(1.0));
        vec3 oilCol = kuwaharaSample(vUv, texel);
        col = mix(col, oilCol, uKuwaharaStrength);
      }

      if (uGodRaysStrength > 0.005 && uSunVisibility > 0.01) {
        col += computeGodRays(vUv, uSunScreenPos) * uGodRaysStrength * uSunVisibility;
      }

      if (uLensFlareStrength > 0.005 && uSunVisibility > 0.01) {
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        col += computeLensFlare(vUv, uSunScreenPos, aspect) * uLensFlareStrength * uSunVisibility;
      }

      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      // 高光暖金柔染 ＋ 暗部透氣冷青提亮（可依主題調整參數）
      vec3 warmLit = col * uWarmTint;
      vec3 airyShadow = mix(col, col * uShadowLiftTint + uShadowLiftAdd, 0.45);
      vec3 graded = mix(airyShadow, warmLit, smoothstep(0.22, 0.78, luma));

      // 輕柔對比與邊角暈影
      graded = mix(graded, smoothstep(vec3(0.0), vec3(1.0), graded), uContrastMix);
      if (abs(uSaturation - 1.0) > 0.005) {
        float gLuma = dot(graded, vec3(0.299, 0.587, 0.114));
        graded = mix(vec3(gLuma), graded, uSaturation);
      }

      float vig = 1.0 - dot(d, d) * uVignetteStrength;
      graded *= clamp(vig, 0.80, 1.0);

      // 微弱水彩冷壓紙紋
      float grain = paperGrain(vUv * uResolution);
      graded += grain * uPaperStrength * uStrength;

      gl_FragColor = vec4(mix(base.rgb, graded, uStrength), base.a);
    }
  `};function Ix(e,t,n){const i=new mt;e.getSize(i);const o=Math.max(1,i.x),s=Math.max(1,i.y),r=new Tx(e);r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),r.setSize(o,s);const a=new Rx(n,t),c=new or(new mt(o,s),.2,.65,.87),l=new km(Px);l.uniforms.uResolution.value.set(o,s);const u=new Ax;return r.addPass(a),r.addPass(c),r.addPass(l),r.addPass(u),{applyTheme(f){const d=(f==null?void 0:f.postprocess)||{},h=l.uniforms;c.strength=d.bloomStrength??.2,c.radius=d.bloomRadius??.65,c.threshold=d.bloomThreshold??.87,h.uKuwaharaStrength.value=d.kuwaharaStrength??0,h.uPaperStrength.value=d.paperStrength??.015;const g=Array.isArray(d.warmTint)?d.warmTint:[1.03,1.01,.95];h.uWarmTint.value.set(g[0],g[1],g[2]);const v=Array.isArray(d.shadowLiftTint)?d.shadowLiftTint:[.95,.99,1.06];h.uShadowLiftTint.value.set(v[0],v[1],v[2]);const m=Array.isArray(d.shadowLiftAdd)?d.shadowLiftAdd:[.014,.016,.024];h.uShadowLiftAdd.value.set(m[0],m[1],m[2]),h.uContrastMix.value=d.contrastMix??.1,h.uSaturation.value=d.saturation??1,h.uVignetteStrength.value=d.vignetteStrength??.12,h.uGodRaysStrength.value=d.godRaysStrength??0,h.uLensFlareStrength.value=d.lensFlareStrength??0,h.uChromaticStrength.value=d.chromaticStrength??0},updateAtmosphere({sunScreenPos:f,sunVisibility:d,sunColor:h}={}){const g=l.uniforms;f&&typeof f.x=="number"?g.uSunScreenPos.value.set(f.x,f.y):Array.isArray(f)&&f.length>=2&&g.uSunScreenPos.value.set(f[0],f[1]),Number.isFinite(Number(d))&&(g.uSunVisibility.value=Math.max(0,Math.min(1,Number(d)))),h&&g.uGodRaysColor.value.set(h)},render(f){a.scene=f;try{r.render()}catch{e.render(f,t)}},resize(f,d){const h=Math.max(1,f),g=Math.max(1,d);r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),r.setSize(h,g),c.resolution.set(h,g),l.uniforms.uResolution.value.set(h,g)},dispose(){var f,d;(f=c.dispose)==null||f.call(c),(d=r.dispose)==null||d.call(r)}}}let Aa=!1,ga=!1;function Gm(){if(typeof navigator>"u")return!1;const e=navigator.userAgent||"",t=navigator.maxTouchPoints||0;return/iPad|iPhone|iPod/i.test(e)||navigator.platform==="MacIntel"&&t>1}function Hm(){return Gm()}function va(){var s,r;if(typeof window>"u"||typeof navigator>"u")return!1;const e=navigator.userAgent||"",t=navigator.maxTouchPoints||0,n=!!((r=(s=window.matchMedia)==null?void 0:s.call(window,"(pointer: coarse)"))!=null&&r.matches),i=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet|Mobile/i.test(e),o=navigator.platform==="MacIntel"&&t>1;return i||o||n&&t>0}function Nh(){if(!va())return"desktop";const e=typeof navigator<"u"&&navigator.userAgent||"",t=typeof navigator<"u"&&navigator.maxTouchPoints||0,n=typeof navigator<"u"&&navigator.platform==="MacIntel"&&t>1,i=typeof window<"u"?Math.min(window.innerWidth||0,window.innerHeight||0):0;return/iPad|Tablet/i.test(e)||n||i>=600?"tablet":"phone"}function Vm(){return Aa}function Wm(){if(typeof window>"u")return{width:1280,height:720,rotated:!1};const e=window.visualViewport,t=Math.max(1,Math.round((e==null?void 0:e.width)||window.innerWidth||1280)),n=Math.max(1,Math.round((e==null?void 0:e.height)||window.innerHeight||720));return Aa?{width:n,height:t,rotated:!0}:{width:t,height:n,rotated:!1}}function D0(e,t,n=Aa){return n?{dx:t,dy:-e}:{dx:e,dy:t}}function Xm(e,t,n,i=Aa){const o=n.left+n.width/2,s=n.top+n.height/2;return D0(e-o,t-s,i)}async function Xr(){if(typeof screen>"u"||!screen.orientation||typeof screen.orientation.lock!="function")return!1;for(const e of["landscape","landscape-primary"])try{return await screen.orientation.lock(e),!0}catch{}return!1}function $m(){var e,t,n,i,o;if(typeof window>"u")return!1;try{if((t=(e=window.matchMedia)==null?void 0:e.call(window,"(display-mode: fullscreen)"))!=null&&t.matches||(i=(n=window.matchMedia)==null?void 0:n.call(window,"(display-mode: standalone)"))!=null&&i.matches||((o=window.navigator)==null?void 0:o.standalone)===!0)return!0}catch{}return!1}function Uh(){if(typeof document>"u")return!1;const e=document.documentElement;return!e||document.fullscreenEnabled===!1?!1:!!(e.requestFullscreen||e.webkitRequestFullscreen)}function Ko(){return typeof document>"u"?!1:!!(document.fullscreenElement||document.webkitFullscreenElement)}function Ym(){var n;const e=va();if(Hm()){if(ga=!0,typeof document<"u"&&((n=document.body)==null||n.classList.add("pseudo-fullscreen")),typeof window<"u"){try{window.scrollTo(0,1)}catch{}window.dispatchEvent(new Event("resize"))}return e&&Xr(),Promise.resolve(!0)}if(typeof document>"u"||$m()||Ko())return e&&Xr(),Promise.resolve(!0);const t=document.documentElement;if(!t)return Promise.resolve(!1);try{if(typeof t.requestFullscreen=="function"){let i;try{i=t.requestFullscreen({navigationUI:"hide"})}catch{i=t.requestFullscreen()}return Promise.resolve(i).then(()=>(e&&Xr(),!0)).catch(()=>!1)}if(typeof t.webkitRequestFullscreen=="function")return t.webkitRequestFullscreen(),e&&Xr(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}function Lx(){var e;if(ga)return ga=!1,typeof document<"u"&&((e=document.body)==null||e.classList.remove("pseudo-fullscreen")),Promise.resolve(!0);if(typeof document>"u"||!Ko())return Promise.resolve(!1);try{if(typeof document.exitFullscreen=="function")return Promise.resolve(document.exitFullscreen()).then(()=>!0).catch(()=>!1);if(typeof document.webkitExitFullscreen=="function")return document.webkitExitFullscreen(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}async function Nx(){if(Ko())return await Lx(),{supported:Uh(),active:Ko()};const e=Uh(),t=await Ym();return{supported:e&&t,active:Ko()}}function Ux(e){var r,a;if(typeof window>"u"||typeof document>"u")return()=>{};va()&&Xr();let t=0,n=0;const i=()=>{const c=window.visualViewport,l=Math.round((c==null?void 0:c.width)||window.innerWidth||0),u=Math.round((c==null?void 0:c.height)||window.innerHeight||0),f=Math.round((c==null?void 0:c.offsetLeft)||0),d=Math.round((c==null?void 0:c.offsetTop)||0),h=va(),g=Gm();g&&(ga=!0);const v=h&&u>l&&l>0;Aa=v,document.body&&(document.body.classList.toggle("mobile-auto-landscape",v),document.body.classList.toggle("mobile-landscape",h),document.body.classList.toggle("apple-touch",g),document.body.classList.toggle("pseudo-fullscreen",ga),document.body.classList.toggle("app-fullscreen",Ko()));const m=v?u:l,p=v?l:u,_=document.documentElement.style;_.setProperty("--app-offset-x",`${f}px`),_.setProperty("--app-offset-y",`${d}px`),l>0&&_.setProperty("--app-width",`${l}px`),u>0&&_.setProperty("--app-height",`${u}px`),m>0&&_.setProperty("--stage-width",`${m}px`),p>0&&_.setProperty("--stage-height",`${p}px`),e==null||e()},o=()=>{t&&(window.clearTimeout(t),t=0),n&&(window.clearTimeout(n),n=0)},s=()=>{i(),o(),t=window.setTimeout(i,120),n=window.setTimeout(i,350)};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",s),document.addEventListener("fullscreenchange",s),document.addEventListener("webkitfullscreenchange",s),(r=window.visualViewport)==null||r.addEventListener("resize",i),(a=window.visualViewport)==null||a.addEventListener("scroll",i),()=>{var c,l;o(),window.removeEventListener("resize",i),window.removeEventListener("orientationchange",s),document.removeEventListener("fullscreenchange",s),document.removeEventListener("webkitfullscreenchange",s),(c=window.visualViewport)==null||c.removeEventListener("resize",i),(l=window.visualViewport)==null||l.removeEventListener("scroll",i)}}const Xt=new Am;Xt.fog=new A0("#cfe8f7",180,1250);const en=new Wn(50,window.innerWidth/window.innerHeight,.2,2600),Ve=new Nb({antialias:!0,preserveDrawingBuffer:!0});Ve.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ve.setSize(window.innerWidth,window.innerHeight,!1);Ve.outputColorSpace=An;Ve.toneMapping=g0;Ve.toneMappingExposure=1.08;Ve.shadowMap.enabled=!0;Ve.shadowMap.type=$p;const Dx=new sn(1800,28,18),qm=new un({side:on,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new At("#3d8ae6")},midColor:{value:new At("#7eb9ee")},horizonColor:{value:new At("#d4ebf7")},uSunDir:{value:new B(.45,.72,-.3).normalize()},uSunGlowColor:{value:new At("#fff2c4")},uSunGlowStrength:{value:0},uHorizonGlowColor:{value:new At("#ffd0a6")},uHorizonGlowStrength:{value:0}},vertexShader:`
    varying vec3 vLocalDir;
    void main() {
      vLocalDir = normalize(position);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    uniform vec3 topColor;
    uniform vec3 midColor;
    uniform vec3 horizonColor;
    uniform vec3 uSunDir;
    uniform vec3 uSunGlowColor;
    uniform float uSunGlowStrength;
    uniform vec3 uHorizonGlowColor;
    uniform float uHorizonGlowStrength;
    varying vec3 vLocalDir;
    void main() {
      vec3 dir = normalize(vLocalDir);
      float h = clamp(dir.y, 0.0, 1.0);
      vec3 lowMix = mix(horizonColor, midColor, smoothstep(0.0, 0.28, h));
      vec3 fullMix = mix(lowMix, topColor, smoothstep(0.22, 0.85, h));

      if (uHorizonGlowStrength > 0.001) {
        float hBand = exp(-abs(dir.y - 0.02) * 8.5);
        fullMix = mix(fullMix, uHorizonGlowColor, hBand * uHorizonGlowStrength * 0.48);
      }

      if (uSunGlowStrength > 0.001) {
        float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
        float mieWide = pow(sunCos, 6.0) * 0.28;
        float mieCore = pow(sunCos, 42.0) * 0.65;
        fullMix += uSunGlowColor * (mieWide + mieCore) * uSunGlowStrength;
      }

      gl_FragColor = vec4(fullMix, 1.0);
    }
  `}),O0=new gt(Dx,qm);O0.name="sky-dome";Xt.add(O0);const Zm=new Fm("#bfe0ff","#a89a7a",.88);Xt.add(Zm);const bn=new zm("#fff2d6",1.65);bn.position.set(45,72,30);bn.castShadow=!0;bn.shadow.mapSize.set(2048,2048);bn.shadow.camera.near=5;bn.shadow.camera.far=220;bn.shadow.camera.left=-80;bn.shadow.camera.right=80;bn.shadow.camera.top=80;bn.shadow.camera.bottom=-80;bn.shadow.bias=-5e-4;Xt.add(bn);Xt.add(bn.target);const jm={scene:Xt,skyMat:qm,hemiLight:Zm,sunLight:bn};function Ox(e,t,n=[45,72,30]){bn.position.set(e+n[0],n[1],t+n[2]),bn.target.position.set(e,0,t),O0.position.set(e,0,t)}let fn=null,kl=!1;function Km(e){var t;fn&&e&&((t=fn.applyTheme)==null||t.call(fn,e))}function pu(e){var t;fn&&kl&&((t=fn.updateAtmosphere)==null||t.call(fn,e))}function Jm(e,t=null){if(kl=!!e,kl&&!fn){fn=Ix(Ve,en,Xt);const{width:n,height:i}=Wm();fn.resize(n,i)}t&&Km(t)}function Qm(e=Xt){if(kl&&fn){fn.render(e);return}Ve.render(e,en)}function Fx(){const{width:e,height:t}=Wm();en.aspect=e/t,en.updateProjectionMatrix(),Ve.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Ve.setSize(e,t,!1),fn==null||fn.resize(e,t)}function zx(e){return e.appendChild(Ve.domElement),Ux(Fx)}const mu={uniforms:{colorMap:{value:[new At("#427062"),new At("#33594E"),new At("#234549"),new At("#1E363F")]},brightnessThresholds:{value:[.9,.45,.001]},lightPosition:{value:new B(15,15,15)}}},Dh={h:0,s:0,l:0},Bx=new At("#fff4d4"),kx=new At("#234549"),Gx=new At("#1e363f"),Hx=[.6,.35,.001],Vx=["#427062","#33594e","#234549","#1e363f"].map(e=>new At(e)),Wx=["#4a8d7e","#377f6a","#184f52","#143b36"].map(e=>new At(e)),fl=new At;function t1(e,t=null){const i=Array.isArray(t)&&t.length===4&&t.every(c=>c&&c.isColor&&typeof c.copy=="function")?t:[new At,new At,new At,new At];e!=null&&e.isColor?fl.copy(e):fl.set(e??"#ffffff"),i[0].copy(fl),i[0].getHSL(Dh);const{h:o,s,l:r}=Dh;if(s>=.14&&o>=.2&&o<=.46){const c=r>=.42?Wx:Vx,l=r>=.48?.26:r<=.28?-.14:.06;for(let u=0;u<4;u++)i[u].copy(c[u]),l>0?i[u].lerp(fl,l):l<0&&i[u].multiplyScalar(1+l);return i}const a=(o+(o>.15&&o<.62?-.02:.015)+1)%1;return i[0].setHSL(a,Math.min(.88,s*1.06),Math.min(.92,r*1.12+.06)),i[0].lerp(Bx,.12),i[1].setHSL(o,Math.min(.85,s*1.02),Math.min(.86,r*1.02+.01)),i[2].setHSL(o,Math.min(.8,s*.92),Math.max(.12,r*.78)),i[2].lerp(kx,.26),i[3].setHSL(o,Math.min(.75,s*.85),Math.max(.08,r*.62)),i[3].lerp(Gx,.38),i}const e1={id:"ghibli-4tone",name:"吉卜力四階色塊（CraftzDog）",outlineVisible:!1,outlineColor:"#234549",npcStyleDefault:"storybook",postprocessDefault:!1,rampMode:"ghibli",postprocess:{mode:"watercolor",bloomStrength:.12,bloomThreshold:.92,kuwaharaStrength:0,paperStrength:0},toonShader:{ghibliBlend:0,oilBandBlend:0,craftzMode:1,craftzThresholds:[...Hx],shadowTint:"#234549",highlightTint:"#fff4d4",brushStrength:0},colorTransform(e,t){const n=t1(e);t.copy(n[1])},atmosphere:{keyframeSet:"ghibli",clearFogNear:150,clearFogFar:1120,cumulusEnabled:!0,cloudFloor:36},npcTag:{style:"ghibli",bg:"#e5efe9",stripe:"#377f6a",border:"#1e363f",text:"#16292e",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"🍃"}},Oh={h:0,s:0,l:0},Xx=new At("#f4e2bc"),$x=new At("#35261a"),Yx=new At("#ffecc2");var Dp,Op;const qx=((Op=(Dp=mu==null?void 0:mu.uniforms)==null?void 0:Dp.brightnessThresholds)==null?void 0:Op.value)||[.9,.45,.001],n1={id:"ghibli-oil",name:"吉卜力油畫厚塗（開源著色器）",outlineColor:"#3a2b1e",npcStyleDefault:"storybook",postprocessDefault:!0,rampMode:"ghibli-oil",postprocess:{mode:"kuwahara-oil",bloomStrength:.16,bloomThreshold:.88,kuwaharaStrength:.72,paperStrength:.022},toonShader:{ghibliBlend:1,oilBandBlend:1,thresholds:[...qx],shadowTint:"#486796",highlightTint:"#ffe8b8",brushStrength:.085},colorTransform(e,t){t.copy(e),t.getHSL(Oh);let{h:n,s:i,l:o}=Oh;i>=.14&&n>=.2&&n<=.45?(n=Math.max(.14,n-.02),i=Math.min(.84,i*1.15),o=Math.max(.24,Math.min(.8,o*.98+.01)),t.setHSL(n,i,o)):i>=.14&&n>=.48&&n<=.7?(n=Math.max(.46,n-.01),i=Math.min(.82,i*.94),o=Math.min(.84,o+.02),t.setHSL(n,i,o)):i<.14&&o>.45?t.lerp(Xx,.16):o<.28?t.lerp($x,.2):(i=Math.min(.85,i*1.04),t.setHSL(n,i,o),t.lerp(Yx,.07))},atmosphere:{keyframeSet:"ghibli-oil",clearFogNear:120,clearFogFar:940,cumulusEnabled:!0,cloudFloor:48},npcTag:{style:"ghibli",bg:"#e7d9bc",stripe:"#b8763c",border:"#4a3525",text:"#2b1d12",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✿"}},Fh={h:0,s:0,l:0},Zx=new At("#f7edd8"),jx=new At("#3d3530"),Kx=new At("#fff5df"),F0={id:"ghibli",name:"吉卜力手繪水彩",outlineColor:"#4a382b",npcStyleDefault:"storybook",postprocessDefault:!0,rampMode:"ghibli",postprocess:{mode:"watercolor",bloomStrength:.2,bloomThreshold:.87,kuwaharaStrength:0,paperStrength:.015},toonShader:{ghibliBlend:1,oilBandBlend:0,shadowTint:"#627aa8",highlightTint:"#fff2cf",brushStrength:.045},colorTransform(e,t){t.copy(e),t.getHSL(Fh);let{h:n,s:i,l:o}=Fh;i>=.14&&n>=.2&&n<=.44?(n=Math.max(.14,n-.025),i=Math.min(.76,i*1.08),o=Math.min(.86,o+.03),t.setHSL(n,i,o)):i>=.14&&n>=.48&&n<=.69?(n=Math.max(.45,n-.015),i=i*.86,o=Math.min(.88,o+.04),t.setHSL(n,i,o)):i<.14&&o>.45?t.lerp(Zx,.12):o<.28?t.lerp(jx,.14):(i=Math.min(.78,i*.96),t.setHSL(n,i,o),t.lerp(Kx,.05))},atmosphere:{keyframeSet:"ghibli",clearFogNear:135,clearFogFar:1020,cumulusEnabled:!0,cloudFloor:42},npcTag:{style:"ghibli",bg:"#e9dfca",stripe:"#5f966e",border:"#5c4636",text:"#2d2016",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✦"}},Jx=[F0,e1,n1],_a={ghibli:F0,"ghibli-4tone":e1,"ghibli-oil":n1},dc=["blocky","storybook"],i1="simple_rpg_engine.theme.v1",o1="simple_rpg_engine.npc_style.v1",z0="simple_rpg_engine.postprocess.v1";let Dn="ghibli",Fi="auto",$n=!0;const Hf=new Set;function hc(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function gu(e){if(typeof window>"u")return null;try{const t=new URLSearchParams(window.location.search).get(e);if(t!==null)return t;const n=String(window.location.hash||""),i=n.indexOf("?");if(i>=0)return new URLSearchParams(n.slice(i)).get(e)}catch{}return null}function s1(){typeof document>"u"||!document.body||(document.body.classList.toggle("theme-ghibli",Dn==="ghibli"||Dn==="ghibli-oil"||Dn==="ghibli-4tone"),document.body.classList.toggle("theme-ghibli-oil",Dn==="ghibli-oil"),document.body.classList.toggle("theme-ghibli-4tone",Dn==="ghibli-4tone"))}function pc(){const e={theme:Cn(),themeId:Dn,npcStylePreference:Fi,effectiveNpcStyle:B0(),postProcessEnabled:$n};for(const t of Hf)try{t(e)}catch(n){console.error("[themes] 主題訂閱回呼錯誤：",n)}}function Cn(){return _a[Dn]||F0}function Qx(){return Dn}function tM(){return Fi}function B0(){return dc.includes(Fi)?Fi:Cn().npcStyleDefault||"blocky"}function r1(){return $n}function eM(){const e=hc(),t=String(gu("theme")||"").trim().toLowerCase(),n=String((e==null?void 0:e.getItem(i1))||"").trim().toLowerCase();_a[t]?Dn=t:_a[n]?Dn=n:Dn="ghibli";const i=String(gu("npcStyle")||"").trim().toLowerCase(),o=String((e==null?void 0:e.getItem(o1))||"").trim().toLowerCase(),s=["auto",...dc];s.includes(i)?Fi=i:s.includes(o)?Fi=o:Fi="auto";const r=gu("post"),a=e==null?void 0:e.getItem(z0);return r==="1"||r==="true"?$n=!0:r==="0"||r==="false"?$n=!1:a==="1"||a==="0"?$n=a==="1":$n=!!Cn().postprocessDefault,s1(),pc(),{theme:Cn(),themeId:Dn,npcStylePreference:Fi,effectiveNpcStyle:B0(),postProcessEnabled:$n}}function a1(e,{persist:t=!0,syncPost:n=!0}={}){const i=_a[e]?e:"ghibli";Dn=i,n&&($n=!!_a[i].postprocessDefault);const o=hc();if(t&&o)try{o.setItem(i1,i),n&&o.setItem(z0,$n?"1":"0")}catch{}return s1(),pc(),Cn()}function l1(e,{persist:t=!0}={}){const n=e==="auto"||dc.includes(e)?e:"auto";Fi=n;const i=hc();if(t&&i)try{i.setItem(o1,n)}catch{}return pc(),n}function c1(e,{persist:t=!0}={}){$n=!!e;const n=hc();if(t&&n)try{n.setItem(z0,$n?"1":"0")}catch{}return pc(),$n}function u1(e){return typeof e!="function"?()=>{}:(Hf.add(e),()=>Hf.delete(e))}const Jo=256;function Gs(e,t,n){const i=Math.max(0,Math.min(1,(n-e)/Math.max(1e-5,t-e)));return i*i*(3-2*i)}function nM(){const e=new Uint8Array(Jo*4);for(let t=0;t<Jo;t++){const n=t/(Jo-1),i=Gs(.14,.36,n),o=Gs(.38,.64,n),s=Gs(.76,.96,n),r=.57+.17*i+.2*o+.06*s,a=Math.min(255,Math.round(r*255));e[t*4]=e[t*4+1]=e[t*4+2]=a,e[t*4+3]=255}return e}function iM(){const e=new Uint8Array(Jo*4);for(let t=0;t<Jo;t++){const n=t/(Jo-1),i=Gs(.08,.16,n),o=Gs(.36,.45,n),s=Gs(.74,.84,n),r=.48+.18*i+.22*o+.12*s,a=Math.min(255,Math.round(r*255));e[t*4]=e[t*4+1]=e[t*4+2]=a,e[t*4+3]=255}return e}const k0=nM(),oM=iM(),sM={ghibli:k0,"ghibli-oil":oM};function rM(){const e=new Uint8Array(k0),t=new Ub(e,Jo,1,Yn);return t.minFilter=On,t.magFilter=On,t.generateMipmaps=!1,t.needsUpdate=!0,t}const _e=rM(),re={uTime:{value:0},uGhibliBlend:{value:0},uOilBandBlend:{value:0},uOilThresholds:{value:new B(.9,.45,.001)},uGhibliShadowTint:{value:new At("#627aa8")},uShadowTintStrength:{value:.4},uGhibliHighlightTint:{value:new At("#fff2cf")},uHighlightBoost:{value:.24},uShadowLift:{value:0},uAnimeRimStrength:{value:0},uAnimeRimColor:{value:new At("#eef7ff")},uSpecularStrength:{value:0},uSpecularCutoff:{value:.9},uCloudShadowStrength:{value:0},uCloudShadowScale:{value:.014},uGrassShimmerStrength:{value:0},uGhibliBrushStrength:{value:0},uCraftzMode:{value:0},uCraftzThresholds:{value:new B(.6,.35,.001)},uSunDir:{value:new B(.48,.78,.38).normalize()},uCraftzEnvTint:{value:new At("#ffffff")},uCraftzEnvBrightness:{value:1}};function aM(e){const t=Number(e);Number.isFinite(t)&&(re.uTime.value=t)}function zh(e,t="#ffffff",n=1){Array.isArray(e)&&e.length>=3?re.uSunDir.value.set(e[0],e[1],e[2]).normalize():e&&typeof e.x=="number"&&re.uSunDir.value.copy(e).normalize(),t&&re.uCraftzEnvTint.value.set(t),Number.isFinite(Number(n))&&(re.uCraftzEnvBrightness.value=Math.max(.35,Math.min(1.2,Number(n))))}const Bh=new WeakMap;function G0(e){var i;if(!e)return null;let t=Bh.get(e);(!Array.isArray(t)||t.length!==4||!t.every(o=>o&&o.isColor))&&(t=[new At,new At,new At,new At],Bh.set(e,t)),e.userData&&"craftzColors"in e.userData&&delete e.userData.craftzColors;const n=((i=e.userData)==null?void 0:i.baseColor)||e.color;return n&&t1(n,t),t}function f1(e){var n;if(!e||(n=e.userData)!=null&&n.themeHooked)return e;e.userData=e.userData||{},e.userData.themeHooked=!0;const t=G0(e);return e.customProgramCacheKey=()=>"simple-rpg-engine-toon-theme-v4",e.onBeforeCompile=i=>{i.uniforms.uTime=re.uTime,i.uniforms.uGhibliBlend=re.uGhibliBlend,i.uniforms.uOilBandBlend=re.uOilBandBlend,i.uniforms.uOilThresholds=re.uOilThresholds,i.uniforms.uGhibliShadowTint=re.uGhibliShadowTint,i.uniforms.uShadowTintStrength=re.uShadowTintStrength,i.uniforms.uGhibliHighlightTint=re.uGhibliHighlightTint,i.uniforms.uHighlightBoost=re.uHighlightBoost,i.uniforms.uShadowLift=re.uShadowLift,i.uniforms.uAnimeRimStrength=re.uAnimeRimStrength,i.uniforms.uAnimeRimColor=re.uAnimeRimColor,i.uniforms.uSpecularStrength=re.uSpecularStrength,i.uniforms.uSpecularCutoff=re.uSpecularCutoff,i.uniforms.uCloudShadowStrength=re.uCloudShadowStrength,i.uniforms.uCloudShadowScale=re.uCloudShadowScale,i.uniforms.uGrassShimmerStrength=re.uGrassShimmerStrength,i.uniforms.uGhibliBrushStrength=re.uGhibliBrushStrength,i.uniforms.uCraftzMode=re.uCraftzMode,i.uniforms.uCraftzThresholds=re.uCraftzThresholds,i.uniforms.uSunDir=re.uSunDir,i.uniforms.uCraftzEnvTint=re.uCraftzEnvTint,i.uniforms.uCraftzEnvBrightness=re.uCraftzEnvBrightness,i.uniforms.uCraftzColors={value:t},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vBwWorldNormal;
        varying vec3 vBwWorldPos;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 bwObjNorm = objectNormal;
        #ifdef USE_INSTANCING
          bwObjNorm = mat3( instanceMatrix ) * bwObjNorm;
        #endif
        vBwWorldNormal = normalize( mat3( modelMatrix ) * bwObjNorm );`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 bwWorldPos = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          bwWorldPos = instanceMatrix * bwWorldPos;
        #endif
        bwWorldPos = modelMatrix * bwWorldPos;
        vBwWorldPos = bwWorldPos.xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vBwWorldNormal;
        varying vec3 vBwWorldPos;
        uniform float uTime;
        uniform float uGhibliBlend;
        uniform float uOilBandBlend;
        uniform vec3 uOilThresholds;
        uniform vec3 uGhibliShadowTint;
        uniform float uShadowTintStrength;
        uniform vec3 uGhibliHighlightTint;
        uniform float uHighlightBoost;
        uniform float uShadowLift;
        uniform float uAnimeRimStrength;
        uniform vec3 uAnimeRimColor;
        uniform float uSpecularStrength;
        uniform float uSpecularCutoff;
        uniform float uCloudShadowStrength;
        uniform float uCloudShadowScale;
        uniform float uGrassShimmerStrength;
        uniform float uGhibliBrushStrength;
        uniform float uCraftzMode;
        uniform vec3 uCraftzThresholds;
        uniform vec3 uSunDir;
        uniform vec3 uCraftzEnvTint;
        uniform float uCraftzEnvBrightness;
        uniform vec3 uCraftzColors[4];
        float bwBrushNoise(vec2 p) {
          vec2 q = vec2(p.x * 0.14 + p.y * 0.05, p.y * 0.22 - p.x * 0.03);
          float w = sin(q.x * 1.7 + sin(q.y * 1.3)) * 0.5 + 0.5;
          float g = fract(sin(dot(floor(p * 0.45), vec2(12.9898, 78.233))) * 43758.5453);
          return mix(w, g, 0.35);
        }
        float bwHash2(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float bwValueNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(bwHash2(i + vec2(0.0, 0.0)), bwHash2(i + vec2(1.0, 0.0)), u.x),
            mix(bwHash2(i + vec2(0.0, 1.0)), bwHash2(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float bwCloudNoise(vec2 p) {
          return bwValueNoise(p) * 0.65 + bwValueNoise(p * 2.13 + vec2(5.2, 1.3)) * 0.35;
        }`).replace("#include <opaque_fragment>",`{
          if (uCraftzMode > 0.5) {
            float czBright = dot(normalize(vBwWorldNormal), normalize(uSunDir));
            vec3 lumaW = vec3(0.299, 0.587, 0.114);
            float baseLuma = max(0.06, dot(diffuseColor.rgb, lumaW));
            float outLuma = dot(outgoingLight, lumaW);
            float castShadowMask = smoothstep(0.32, 0.72, outLuma / baseLuma);
            float effBright = mix(min(czBright, -0.05), czBright, castShadowMask);

            vec3 bandCol;
            if (effBright > uCraftzThresholds.x) {
              bandCol = uCraftzColors[0];
            } else if (effBright > uCraftzThresholds.y) {
              bandCol = uCraftzColors[1];
            } else if (effBright > uCraftzThresholds.z) {
              bandCol = uCraftzColors[2];
            } else {
              bandCol = uCraftzColors[3];
            }

            #ifdef USE_MAP
              vec3 ratioTint = bandCol / max(uCraftzColors[1], vec3(0.06));
              outgoingLight = diffuseColor.rgb * ratioTint * uCraftzEnvTint * uCraftzEnvBrightness;
            #else
              outgoingLight = bandCol * uCraftzEnvTint * uCraftzEnvBrightness;
            #endif
          } else {
            float rimD = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
            float celRim = smoothstep(0.62, 0.80, rimD) * 0.30 * clamp(normal.y * 0.5 + 0.6, 0.0, 1.0);
            float ghibliRim = smoothstep(0.48, 0.78, rimD) * 0.28 * clamp(normal.y * 0.55 + 0.65, 0.0, 1.0);
            vec3 rimCol = mix(vec3(1.0, 0.95, 0.86), uGhibliHighlightTint, uGhibliBlend);
            outgoingLight += diffuseColor.rgb * rimCol * mix(celRim, ghibliRim, uGhibliBlend);

            if (uGhibliBlend > 0.001) {
              vec3 lumaW = vec3(0.299, 0.587, 0.114);
              float baseLuma = max(0.08, dot(diffuseColor.rgb, lumaW));
              float outLuma = dot(outgoingLight, lumaW);
              float litRatio = clamp(outLuma / baseLuma, 0.0, 1.5);
              float shadowAmt = 1.0 - smoothstep(0.55, 0.88, litRatio);
              float litAmt = smoothstep(0.84, 1.05, litRatio);

              if (uOilBandBlend > 0.001) {
                float tLow = clamp(uOilThresholds.z + 0.52, 0.45, 0.72);
                float tMid = clamp(uOilThresholds.y + 0.32, 0.68, 0.92);
                float tHigh = clamp(uOilThresholds.x + 0.14, 0.90, 1.18);
                float bandGain = mix(0.68, 0.86, smoothstep(tLow - 0.04, tLow + 0.04, litRatio));
                bandGain = mix(bandGain, 1.04, smoothstep(tMid - 0.04, tMid + 0.04, litRatio));
                bandGain = mix(bandGain, 1.16, smoothstep(tHigh - 0.05, tHigh + 0.05, litRatio));
                vec3 oilLit = diffuseColor.rgb * bandGain;
                outgoingLight = mix(outgoingLight, oilLit, 0.36 * uOilBandBlend);
              }

              vec3 tintedShadow = outgoingLight * mix(vec3(1.0), uGhibliShadowTint * 1.36, uShadowTintStrength);
              outgoingLight = mix(outgoingLight, tintedShadow, shadowAmt * uGhibliBlend);
              outgoingLight += diffuseColor.rgb * (uGhibliHighlightTint - vec3(0.88)) * (litAmt * uHighlightBoost * uGhibliBlend);

              float brush = bwBrushNoise(gl_FragCoord.xy);
              outgoingLight *= 1.0 + (brush - 0.5) * uGhibliBrushStrength * uGhibliBlend;
            }

            vec3 bwWorldN = normalize(vBwWorldNormal);
            vec3 bwSun = normalize(uSunDir);
            if (uSpecularStrength > 0.001) {
              vec3 bwViewDir = normalize(cameraPosition - vBwWorldPos);
              vec3 bwH = normalize(bwSun + bwViewDir);
              float bwNdotH = max(dot(bwWorldN, bwH), 0.0);
              float bwNdotL = dot(bwWorldN, bwSun);
              float specStep = smoothstep(uSpecularCutoff - 0.03, uSpecularCutoff + 0.03, bwNdotH) * smoothstep(0.15, 0.45, bwNdotL);
              outgoingLight += mix(diffuseColor.rgb, uGhibliHighlightTint, 0.65) * specStep * uSpecularStrength;
            }
            if (uAnimeRimStrength > 0.001) {
              float animeRim = smoothstep(0.56, 0.72, rimD) * clamp(dot(bwWorldN, bwSun) * 0.55 + 0.55, 0.2, 1.0);
              outgoingLight += mix(diffuseColor.rgb, uAnimeRimColor, 0.55) * animeRim * uAnimeRimStrength;
            }
            if (uCloudShadowStrength > 0.001 || uGrassShimmerStrength > 0.001) {
              vec2 cloudUv = vBwWorldPos.xz * uCloudShadowScale + vec2(uTime * 0.045, uTime * 0.024);
              float cloudMask = smoothstep(0.46, 0.76, bwCloudNoise(cloudUv));
              float upMask = smoothstep(0.05, 0.75, bwWorldN.y);
              if (uCloudShadowStrength > 0.001) {
                vec3 cloudShaded = outgoingLight * mix(vec3(1.0), vec3(0.58, 0.74, 0.90), 0.55);
                outgoingLight = mix(outgoingLight, cloudShaded, cloudMask * upMask * uCloudShadowStrength);
              }
              if (uGrassShimmerStrength > 0.001) {
                float greenness = clamp((diffuseColor.g - max(diffuseColor.r, diffuseColor.b)) * 4.5, 0.0, 1.0);
                float windWave = sin(vBwWorldPos.x * 0.22 + vBwWorldPos.z * 0.17 - uTime * 2.1 + bwCloudNoise(vBwWorldPos.xz * 0.04) * 3.0) * 0.5 + 0.5;
                float sunLit = (1.0 - cloudMask * 0.85) * smoothstep(0.15, 0.65, dot(bwWorldN, bwSun));
                outgoingLight += vec3(0.18, 0.24, 0.04) * (greenness * windWave * sunLit * upMask * uGrassShimmerStrength);
              }
            }
            if (uShadowLift > 0.001) {
              outgoingLight += diffuseColor.rgb * uShadowLift;
            }
          }
        }
        #include <opaque_fragment>`)},e}function mc(e,t){const n=Cn();typeof(n==null?void 0:n.colorTransform)=="function"?n.colorTransform(e,t):t.copy(e)}const Il={};function Ht(e,t){const n=e+JSON.stringify(t||{});if(!Il[n]){const i=new ye(Object.assign({color:e,gradientMap:_e},t||{}));i.userData.baseColor=i.color.clone(),mc(i.userData.baseColor,i.color),f1(i),Il[n]=i}return Il[n]}function Pt(e){return new Rn(e)}const Gl=new Rn({color:"#2a2c4a",side:on});function d1(e=Cn()){var i;if(!e)return;const t=sM[e.rampMode]||k0;_e.image.data.set(t),_e.needsUpdate=!0,Gl.visible=e.outlineVisible!==!1,Gl.color.set(e.outlineColor||"#2a2c4a");const n=e.toonShader||{};re.uGhibliBlend.value=n.ghibliBlend??0,re.uOilBandBlend.value=n.oilBandBlend??0,re.uCraftzMode.value=n.craftzMode??0,Array.isArray(n.thresholds)&&n.thresholds.length>=3&&re.uOilThresholds.value.set(Number(n.thresholds[0])||.9,Number(n.thresholds[1])||.45,Number(n.thresholds[2])||.001),Array.isArray(n.craftzThresholds)&&n.craftzThresholds.length>=3&&re.uCraftzThresholds.value.set(Number(n.craftzThresholds[0])||.6,Number(n.craftzThresholds[1])||.35,Number(n.craftzThresholds[2])||.001),re.uGhibliShadowTint.value.set(n.shadowTint||"#627aa8"),re.uShadowTintStrength.value=n.shadowTintStrength??.4,re.uGhibliHighlightTint.value.set(n.highlightTint||"#fff2cf"),re.uHighlightBoost.value=n.highlightBoost??.24,re.uShadowLift.value=n.shadowLift??0,re.uAnimeRimStrength.value=n.animeRimStrength??0,re.uAnimeRimColor.value.set(n.animeRimColor||"#eef7ff"),re.uSpecularStrength.value=n.specularStrength??0,re.uSpecularCutoff.value=n.specularCutoff??.9,re.uCloudShadowStrength.value=n.cloudShadowStrength??0,re.uCloudShadowScale.value=n.cloudShadowScale??.014,re.uGrassShimmerStrength.value=n.grassShimmerStrength??0,re.uGhibliBrushStrength.value=n.brushStrength??0;for(const o of Object.values(Il))(i=o==null?void 0:o.userData)!=null&&i.baseColor&&(mc(o.userData.baseColor,o.color),G0(o))}function Se(e,t){const n=e.geometry;n.boundingBox||n.computeBoundingBox();const i=new B;n.boundingBox.getSize(i);const o=new gt(n,Gl);return t>0&&o.scale.set(1+2*t/Math.max(i.x,.01),1+2*t/Math.max(i.y,.01),1+2*t/Math.max(i.z,.01)),o.castShadow=!1,o.receiveShadow=!1,e.add(o),o}const h1=new te(1,1,1),Hs=new ss(1,1);function W(e,t,n,i,o,s={}){const r=new gt(e,typeof t=="string"?Ht(t):t);return r.position.set(n,i,o),r.castShadow=s.cast!==!1,r.receiveShadow=s.receive!==!1,s.out&&Se(r,s.out),(s.parent||Xt).add(r),r}function b(e,t,n,i,o,s,r,a=0,c=null){const l=W(h1,r,e,t,n,{parent:c});return l.scale.set(i,o,s),a&&Se(l,0).scale.set(1+2*a/i,1+2*a/o,1+2*a/s),l}function ht(e,t,n,i,o,s,r=0,a=0,c=null){const l=new gt(new wa(e,t),typeof n=="string"?Ht(n):n);return l.position.set(i,o,s),l.rotation.x=r,l.rotation.y=a,l.receiveShadow=!0,(c||Xt).add(l),l}function kt(e,t,n,i,o,s,r=null){const a=typeof n=="string"?Ht(n):n;return ht(e,t,a,i,o,s,-Math.PI/2,0,r)}function Ut(e,t,n,i=null){const o=document.createElement("canvas");o.width=e,o.height=t;const s=o.getContext("2d");n(s,e,t);const r=new Db(o);return r.colorSpace=An,r.anisotropy=4,i&&(r.wrapS=ua,r.wrapT=ua,r.repeat.set(i[0],i[1])),r}const lM="https://api.open-meteo.com/v1/forecast?latitude=25.0396&longitude=121.535&current=temperature_2m,weather_code,cloud_cover,is_day,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FTaipei&forecast_days=1";let Hl=null;try{Hl=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{Hl=null}function H0(e=new Date){var i,o;try{if(Hl){const s=Hl.formatToParts(e),r=Number(((i=s.find(c=>c.type==="hour"))==null?void 0:i.value)??12),a=Number(((o=s.find(c=>c.type==="minute"))==null?void 0:o.value)??0);if(Number.isFinite(r)&&Number.isFinite(a)){const c=r%24,l=a%60;return{hour:c,minute:l,hourFloat:c+l/60,timeText:`${String(c).padStart(2,"0")}:${String(l).padStart(2,"0")}`}}}}catch{}const t=e.getHours(),n=e.getMinutes();return{hour:t,minute:n,hourFloat:t+n/60,timeText:`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}}function p1(e=0,t=0,n=20){const i=Number(e)||0;return i>=95?{condition:"storm",label:"雷陣雨"}:i>=51&&i<=67||i>=80&&i<=82||Number(t)>.15?{condition:"rain",label:"下雨"}:i===45||i===48?{condition:"fog",label:"薄霧"}:i===3||Number(n)>=75?{condition:"cloudy",label:"陰天"}:i===1||i===2||Number(n)>=30?{condition:"partly-cloudy",label:"多雲時晴"}:{condition:"clear",label:"晴朗"}}function kh(e,t){if(!e||typeof e!="string")return t;const n=e.match(/T(\d{2}):(\d{2})/);if(!n)return t;const i=Number(n[1])+Number(n[2])/60;return Number.isFinite(i)?i:t}function Lr(e,t){const n=Number(e);return Number.isFinite(n)?n:t}function Ho(){const e=H0();return{source:"default",temperatureC:23,weatherCode:2,cloudCover:38,precipitation:0,windKmh:11,sunriseHour:6.25,sunsetHour:17.15,isDay:e.hourFloat>=6&&e.hourFloat<17.5,...p1(2,0,38),fetchedAt:Date.now()}}async function cM(){var n,i;if(typeof fetch!="function"||typeof navigator<"u"&&navigator.onLine===!1)return Ho();const e=typeof AbortController<"u"?new AbortController:null,t=e?setTimeout(()=>e.abort(),4500):null;try{const o=await fetch(lM,e?{signal:e.signal}:void 0);if(!o||!o.ok)return Ho();const s=await o.json(),r=s==null?void 0:s.current;if(!r||typeof r!="object")return Ho();const a=(s==null?void 0:s.daily)||{},c=Lr(r.weather_code,2),l=Math.max(0,Math.min(100,Lr(r.cloud_cover,38))),u=Math.max(0,Lr(r.precipitation,0)),f=Math.round(Lr(r.temperature_2m,23)),d=Math.max(0,Lr(r.wind_speed_10m,10)),h=p1(c,u,l);return{source:"open-meteo",temperatureC:f,weatherCode:c,cloudCover:l,precipitation:u,windKmh:d,sunriseHour:kh((n=a.sunrise)==null?void 0:n[0],6.25),sunsetHour:kh((i=a.sunset)==null?void 0:i[0],17.15),isDay:r.is_day!==void 0?!!r.is_day:!0,...h,fetchedAt:Date.now()}}catch{return Ho()}finally{t&&clearTimeout(t)}}const Vf={morning:7.8,noon:12.5,sunset:17.5,night:21.5},Wf={clear:{condition:"clear",label:"晴朗",cloudCover:12,windKmh:8},cloudy:{condition:"cloudy",label:"多雲",cloudCover:82,windKmh:14},rain:{condition:"rain",label:"下雨",cloudCover:95,windKmh:18}},V0=[{h:0,top:"#142b4f",mid:"#264b78",hor:"#4d7399",fog:"#385678",sunCol:"#cde0ff",sunInt:1,hemiSky:"#8cb3de",hemiGnd:"#526168",hemiInt:.92,night:1},{h:5.2,top:"#24477a",mid:"#567ea8",hor:"#c9a6a1",fog:"#8c8396",sunCol:"#ffd3a8",sunInt:1.12,hemiSky:"#9ec0e6",hemiGnd:"#6b6d68",hemiInt:.9,night:.62},{h:6.8,top:"#2877cc",mid:"#80c4eb",hor:"#ffe2b8",fog:"#eae5cf",sunCol:"#ffe1a8",sunInt:1.42,hemiSky:"#c4e6ff",hemiGnd:"#95ad72",hemiInt:.94,night:.12},{h:12,top:"#1c6ed6",mid:"#6cc4f2",hor:"#e6f5ea",fog:"#d5edf2",sunCol:"#ffe8b2",sunInt:1.72,hemiSky:"#a8dcff",hemiGnd:"#8eb868",hemiInt:.98,night:0},{h:16.5,top:"#2576d1",mid:"#7ac5eb",hor:"#f2ead2",fog:"#e3ebd8",sunCol:"#ffe0a3",sunInt:1.56,hemiSky:"#b8e0f7",hemiGnd:"#96b36c",hemiInt:.95,night:.04},{h:17.8,top:"#315499",mid:"#d18a92",hor:"#ffba85",fog:"#e6c0a8",sunCol:"#ffb87d",sunInt:1.32,hemiSky:"#e8b6a8",hemiGnd:"#807864",hemiInt:.9,night:.38},{h:19.2,top:"#19325c",mid:"#2f5282",hor:"#5b7ca1",fog:"#446082",sunCol:"#cde0ff",sunInt:1.02,hemiSky:"#8cb3de",hemiGnd:"#56646c",hemiInt:.92,night:.9},{h:24,top:"#142b4f",mid:"#264b78",hor:"#4d7399",fog:"#385678",sunCol:"#cde0ff",sunInt:1,hemiSky:"#8cb3de",hemiGnd:"#526168",hemiInt:.92,night:1}],uM=[{h:0,top:"#020238",mid:"#093286",hor:"#264f94",fog:"#16356b",sunCol:"#bcd5ff",sunInt:1.05,hemiSky:"#4370c4",hemiGnd:"#47575e",hemiInt:.94,night:1},{h:5.2,top:"#244b8f",mid:"#5680b8",hor:"#d9b2a3",fog:"#8c8396",sunCol:"#ffd8a8",sunInt:1.18,hemiSky:"#a8c8ed",hemiGnd:"#6b6d68",hemiInt:.94,night:.58},{h:6.8,top:"#1c77d6",mid:"#6bc4f0",hor:"#ffe6bd",fog:"#eadfc4",sunCol:"#ffe29e",sunInt:1.5,hemiSky:"#c7e8ff",hemiGnd:"#87ab5e",hemiInt:.98,night:.1},{h:12,top:"#1462cc",mid:"#51b4eb",hor:"#dcf4eb",fog:"#cdecf2",sunCol:"#ffebb8",sunInt:1.78,hemiSky:"#a8dfff",hemiGnd:"#7fb354",hemiInt:1.02,night:0},{h:16.5,top:"#1d6ec9",mid:"#66bde8",hor:"#f5e6c4",fog:"#e3e4ce",sunCol:"#ffe09c",sunInt:1.62,hemiSky:"#b8e0f7",hemiGnd:"#88aa58",hemiInt:.98,night:.04},{h:17.8,top:"#be779d",mid:"#e08982",hor:"#ffd6a6",fog:"#ebb79e",sunCol:"#ff9568",sunInt:1.42,hemiSky:"#ffdbbe",hemiGnd:"#7a6658",hemiInt:.94,night:.36},{h:19.2,top:"#093286",mid:"#234a94",hor:"#466899",fog:"#284578",sunCol:"#bcd5ff",sunInt:1.08,hemiSky:"#587fc7",hemiGnd:"#4d5d66",hemiInt:.94,night:.9},{h:24,top:"#020238",mid:"#093286",hor:"#264f94",fog:"#16356b",sunCol:"#bcd5ff",sunInt:1.05,hemiSky:"#4370c4",hemiGnd:"#47575e",hemiInt:.94,night:1}],fM={ghibli:V0,"ghibli-oil":uM},Gh=new At,Hh=new At,Co=new At,Nr=new B,Vh=new B,Wh=new B,vu=new ss(1,1);let Xf=!1,zi=0,Vn=null,gi=null,Vl=null,Os=null,Vo=null,Wl=null,wn=null;const $f=[];let Fs=null,Xl=null,Kr=null,Tn=null,Yf=null,Jr=null;const qf=[],Zf=[],jf=[],Kf=[];let Vs=null,Xh=null,yn=null,Ws="live",Xs="live",Qr=Ho(),m1=0,_u=0;function dM(e,t,n){const i=Math.max(0,Math.min(1,(n-e)/Math.max(1e-5,t-e)));return i*i*(3-2*i)}function Po(e,t,n,i){return Gh.set(e),Hh.set(t),i.copy(Gh).lerp(Hh,n),i}function hM(e){return e>=5.2&&e<7.2?"清晨":e>=7.2&&e<11?"早晨":e>=11&&e<15.8?"正午":e>=15.8&&e<18.6?"黃昏":"夜晚"}function pM(e){qf.length=0,Zf.length=0,jf.length=0,Kf.length=0;for(let t=0;t<24;t++){const n=new ye({color:"#ffffff"});Zf.push(n);const i=new Rn({color:"#fffdf2",fog:!1}),o=new Rn({color:"#b8cde6",fog:!1});jf.push(i),Kf.push(o);const s=new at,r=t/24*Math.PI*2+t%3*.21,a=160+t%5*95,c=128+t%4*24;s.position.set(Math.cos(r)*a,c,Math.sin(r)*a);const l=7+t%4*3.5,u=new at,f=[[0,0,0,1.35,.72,.95],[-1.05,-.15,.2,.95,.58,.8],[1.1,-.12,-.15,1,.6,.85],[.25,.35,.15,.82,.55,.75]];for(const[v,m,p,_,S,y]of f){const P=new gt(vu,n);P.position.set(v*l,m*l,p*l),P.scale.set(_*l,S*l,y*l),u.add(P)}const d=new at;d.visible=!1;const h=[[0,-.22,0,1.85,.56,1.25],[-1.4,-.28,.2,1.25,.48,1.05],[1.45,-.25,-.15,1.3,.5,1.05]];for(const[v,m,p,_,S,y]of h){const P=new gt(vu,o);P.position.set(v*l,m*l,p*l),P.scale.set(_*l,S*l,y*l),d.add(P)}const g=[[0,.22,0,1.45,.95,1.15],[-.95,.1,.25,1.05,.74,.92],[1.05,.14,-.18,1.12,.78,.95],[.2,.78,.08,.92,.76,.85],[-.45,.56,-.12,.78,.65,.75]];for(const[v,m,p,_,S,y]of g){const P=new gt(vu,i);P.position.set(v*l,m*l,p*l),P.scale.set(_*l,S*l,y*l),d.add(P)}s.add(u,d),e.add(s),qf.push({group:s,celGroup:u,cumulusGroup:d,speed:2.2+t%5*.65,baseY:c,threshold:t/24*96})}}function mM(e){const n=new Float32Array(720);for(let o=0;o<240;o++){const s=o*2.399963%(Math.PI*2),r=.16+o*73%100/118,a=Math.sqrt(Math.max(.01,1-r*r)),c=1560;n[o*3]=Math.cos(s)*a*c,n[o*3+1]=r*c,n[o*3+2]=Math.sin(s)*a*c}const i=new pe;i.setAttribute("position",new hn(n,3)),Jr=new lc({color:"#fff8de",size:7.5,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Yf=new C0(i,Jr),e.add(Yf)}function gM(e){yn=new Float32Array(320*6);for(let i=0;i<320;i++){const o=(Math.random()-.5)*84,s=Math.random()*44,r=(Math.random()-.5)*84;yn[i*6]=o,yn[i*6+1]=s,yn[i*6+2]=r,yn[i*6+3]=o-.25,yn[i*6+4]=s-1.65,yn[i*6+5]=r-.15}const n=new pe;n.setAttribute("position",new hn(yn,3)),Xh=new yi({color:"#cce6ff",transparent:!0,opacity:.58}),Vs=new Ta(n,Xh),Vs.visible=!1,e.add(Vs)}function vM(e){Vo=new at,Vo.visible=!1;const t=60;wn=new Float32Array(t*3);for(let s=0;s<t;s++)wn[s*3]=(Math.random()-.5)*76,wn[s*3+1]=.8+Math.random()*11,wn[s*3+2]=(Math.random()-.5)*76;const n=new pe;n.setAttribute("position",new hn(wn,3));const i=new lc({color:"#fff8d4",size:.36,sizeAttenuation:!0,transparent:!0,opacity:.72,depthWrite:!1});Wl=new C0(n,i),Vo.add(Wl),$f.length=0;const o=10;for(let s=0;s<8;s++){const r=new Float32Array((o+1)*3);for(let u=0;u<=o;u++){const f=u/o;r[u*3]=f*11,r[u*3+1]=Math.sin(f*Math.PI*2)*.35,r[u*3+2]=Math.cos(f*Math.PI)*.45}const a=new pe;a.setAttribute("position",new hn(r,3));const c=new yi({color:"#ffffff",transparent:!0,opacity:.25,depthWrite:!1}),l=new R0(a,c);l.position.set((Math.random()-.5)*70,1.8+Math.random()*9,(Math.random()-.5)*70),Vo.add(l),$f.push({line:l,mat:c,speed:7+s%4*2.2,phase:s*.9,baseY:l.position.y})}e.add(Vo)}function _M(e){Fs=new at,Fs.visible=!1;const t=Ut(64,64,(o,s,r)=>{const a=o.createRadialGradient(s/2,r/2,2,s/2,r/2,s/2);a.addColorStop(0,"rgba(255, 255, 255, 1.0)"),a.addColorStop(.4,"rgba(255, 248, 210, 0.72)"),a.addColorStop(1,"rgba(255, 240, 180, 0.0)"),o.fillStyle=a,o.fillRect(0,0,s,r)}),n=48;Tn=new Float32Array(n*3);for(let o=0;o<n;o++)Tn[o*3]=(Math.random()-.5)*68,Tn[o*3+1]=.8+Math.random()*8.5,Tn[o*3+2]=(Math.random()-.5)*68;const i=new pe;i.setAttribute("position",new hn(Tn,3)),Kr=new lc({map:t,color:"#ffe59c",size:.82,sizeAttenuation:!0,transparent:!0,opacity:.78,blending:Dl,depthWrite:!1,fog:!1}),Xl=new C0(i,Kr),Fs.add(Xl),e.add(Fs)}function g1(){Xf||(Xf=!0,Vn=new at,Vn.name="taipei-atmosphere",jm.scene.add(Vn),gi=new gt(new sn(48,16,12),new Rn({color:"#fff3b8",fog:!1})),Vl=new gt(new sn(76,16,12),new Rn({color:"#ffd984",transparent:!0,opacity:.26,depthWrite:!1,fog:!1})),Os=new gt(new sn(36,14,12),new Rn({color:"#f5efd4",fog:!1})),Vn.add(gi,Vl,Os),vM(Vn),_M(Vn),mM(Vn),pM(Vn),gM(Vn))}async function W0(){try{Qr=await cM()}catch{Qr=Ho()}return Qr}function v1(e){Ws=e==="live"||Vf[e]!==void 0?e:"live"}function _1(e){Xs=e==="live"||Wf[e]?e:"live"}function y1(){return Ws!=="live"&&Vf[Ws]!==void 0?Vf[Ws]:H0().hourFloat}function S1(){return Xs!=="live"&&Wf[Xs]?{...Qr,...Wf[Xs]}:Qr}function yM(e,t=V0){const n=(e%24+24)%24;for(let i=0;i<t.length-1;i++){const o=t[i],s=t[i+1];if(n>=o.h&&n<=s.h){const r=(n-o.h)/Math.max(.001,s.h-o.h);return{a:o,b:s,t:r}}}return{a:t[3],b:t[3],t:0}}function SM(e,t,n){if(Vo&&(Vo.visible=t,!!t)){if(wn&&Wl){for(let i=0;i<wn.length;i+=3)wn[i]+=4.8*n*e,wn[i+1]+=Math.sin(zi*1.6+i)*.45*e,wn[i+2]+=1.8*n*e,wn[i]>38&&(wn[i]=-38),wn[i+2]>38&&(wn[i+2]=-38);Wl.geometry.attributes.position.needsUpdate=!0}for(const i of $f)i.line.position.x+=i.speed*n*e,i.line.position.y=i.baseY+Math.sin(zi*1.3+i.phase)*.55,i.line.position.x>42&&(i.line.position.x=-46),i.mat.opacity=.14+.16*(.5+.5*Math.sin(zi*2+i.phase))}}function bM(e,t,n){if(Fs&&(Fs.visible=t,!(!t||!Tn||!Xl||!Kr))){for(let i=0;i<Tn.length;i+=3)Tn[i]+=Math.cos(zi*.6+i)*.8*e,Tn[i+1]+=Math.sin(zi*1.2+i*.7)*.55*e,Tn[i+2]+=Math.sin(zi*.55+i)*.8*e,Tn[i+1]<.7&&(Tn[i+1]=1.1),Tn[i+1]>9.5&&(Tn[i+1]=8.5);Xl.geometry.attributes.position.needsUpdate=!0,Kr.color.set(n>.35?"#b8ffd8":"#ffe59c"),Kr.opacity=(n>.35?.88:.46)*(.72+.28*Math.sin(zi*2.4))}}function $h(e=0,t=0,n=0,i=!0){if(Xf||g1(),zi+=e,aM(zi),Vn.position.set(t,0,n),Vn.visible=!!i,!i)return zh([.35,.85,.4],"#ffffff",1),pu({sunVisibility:0}),{nightFactor:0,envBrightness:1};const s=Cn().atmosphere||{},r=s.keyframeSet||"ghibli",a=!!s.cumulusEnabled,c=fM[r]||V0,l=y1(),u=S1(),{a:f,b:d,t:h}=yM(l,c),g=f.night+(d.night-f.night)*h;m1=g;const v=u.condition==="rain"||u.condition==="storm",m=v||u.condition==="cloudy"||u.condition==="fog",p=v?.55:m?.35:0,{skyMat:_,hemiLight:S,sunLight:y,scene:P}=jm;Po(f.top,d.top,h,_.uniforms.topColor.value),Po(f.mid,d.mid,h,_.uniforms.midColor.value),Po(f.hor,d.hor,h,_.uniforms.horizonColor.value),Po(f.fog,d.fog,h,P.fog.color),p>0&&(Co.set(g>.5?"#263047":"#8e9eb0"),_.uniforms.topColor.value.lerp(Co,p),_.uniforms.midColor.value.lerp(Co,p*.9),_.uniforms.horizonColor.value.lerp(Co,p*.75),P.fog.color.lerp(Co,p*.75));const E=s.clearFogNear??180,A=s.clearFogFar??1250;P.fog.near=v?95:u.condition==="fog"?70:E,P.fog.far=v?720:u.condition==="fog"?560:A;const R=(l-6)/12*Math.PI,M=1480,x=Math.cos(R)*M*-.95,T=Math.sin(R)*M,N=-380;gi.position.set(x,T,N),Vl.position.copy(gi.position),gi.visible=T>-90&&!v,Vl.visible=gi.visible,Os.position.set(-x,-T,-N*.6),Os.visible=-T>-60&&!v,Po(f.hemiSky,d.hemiSky,h,S.color),Po(f.hemiGnd,d.hemiGnd,h,S.groundColor),S.intensity=(f.hemiInt+(d.hemiInt-f.hemiInt)*h)*(v?.9:1),Po(f.sunCol,d.sunCol,h,y.color);let U=(f.sunInt+(d.sunInt-f.sunInt)*h)*(v?.84:m?.92:1);u.condition==="storm"&&(_u-=e,_u<=0&&(_u=4+Math.random()*8,U+=1.4)),y.intensity=U;const F=Math.max(.45,Math.min(1,(U+S.intensity)/(1.65+.88))),k=T>-90?gi.position:Os.position;_.uniforms.uSunDir.value.copy(k).normalize(),_.uniforms.uSunGlowColor.value.copy(y.color),_.uniforms.uSunGlowStrength.value=(s.sunGlowStrength??0)*(v?.15:m?.45:1),_.uniforms.uHorizonGlowColor.value.copy(_.uniforms.horizonColor.value),_.uniforms.uHorizonGlowStrength.value=(s.horizonGlowStrength??0)*(v?.2:1);const z=T>=80?gi.position:Os.position,Y=Math.max(1,Math.hypot(z.x,z.z)),H=z.x/Y*58,q=z.z/Y*58,nt=Math.max(38,Math.min(82,Math.abs(z.y)*.06+34));if(Ox(t,n,[H,nt,q]),Co.set(g>.55?"#9dbce8":l>16.5&&l<18.8?"#ffdcb8":"#ffffff"),zh([H,nt,q],Co,F),gi.visible){Nr.copy(gi.position).add(Vn.position),en.getWorldDirection(Vh),Wh.copy(Nr).sub(en.position).normalize();const j=Wh.dot(Vh);Nr.project(en);const pt=Math.max(-.35,Math.min(1.35,Nr.x*.5+.5)),Mt=Math.max(-.35,Math.min(1.35,Nr.y*.5+.5)),Rt=j>.15?dM(.15,.55,j)*(m?.35:1):0;pu({sunScreenPos:[pt,Mt],sunVisibility:Rt,sunColor:y.color})}else pu({sunVisibility:0});Jr&&(Jr.opacity=Math.max(0,(g-.35)*(m?.25:1.15)),Yf.visible=Jr.opacity>.02);const it=Math.max(.4,(u.windKmh||10)/10);SM(e,!!s.windMotesEnabled&&!v,it),bM(e,!!s.firefliesEnabled&&!v,g);const St=v?g>.5?"#48546b":"#9aa7b8":g>.6?"#4f5e82":l>16.5&&l<18.8?"#ffd3b5":"#ffffff";for(const j of Zf)j.color.set(St);const Lt=s.cloudStyle==="dramatic",G=v?"#9aa6b5":g>.6?Lt?"#6e85bd":"#6a82ad":l>16.5&&l<18.8?Lt?"#ffd5b5":"#ffe2c2":Lt?"#fffdf7":"#fffdf2",K=v?"#6c7a8d":g>.6?Lt?"#3a4875":"#435578":l>16.5&&l<18.8?Lt?"#8e558a":"#cfa2ae":Lt?"#7f96cc":"#b8cde6";for(const j of jf)j.color.set(G);for(const j of Kf)j.color.set(K);const dt=Math.max(u.cloudCover??40,s.cloudFloor??0);for(const j of qf)j.celGroup.visible=!a,j.cumulusGroup.visible=a,j.group.visible=j.threshold<=dt,j.group.visible&&(j.group.position.x+=j.speed*it*e,j.group.position.x>460&&(j.group.position.x=-460));if(Vs&&yn&&(Vs.visible=v,v)){for(let pt=0;pt<yn.length;pt+=6)if(yn[pt+1]-=28*e,yn[pt+4]-=28*e,yn[pt+1]<0){const Mt=36+Math.random()*10;yn[pt+1]=Mt,yn[pt+4]=Mt-1.65}Vs.geometry.attributes.position.needsUpdate=!0}return{nightFactor:g,envBrightness:F}}function b1(){const e=y1(),t=S1();return{timeText:Ws==="live"?H0().timeText:`${String(Math.floor(e)).padStart(2,"0")}:${String(Math.round(e%1*60)).padStart(2,"0")}`,phaseLabel:hM(e),weatherLabel:t.label,temperatureC:t.temperatureC,cloudCover:Math.round(t.cloudCover??0),source:Xs==="live"?t.source:"manual",timeMode:Ws,weatherMode:Xs,nightFactor:m1}}const xM={schemaVersion:1,id:"standalone",title:"simple_rpg_engine",subtitle:"3D 實景探索引擎・預設參考模型",badge:"simple_rpg_engine・參考模式",returningBadge:"simple_rpg_engine・歡迎回來",welcomeTitle:"歡迎來到 simple_rpg_engine",description:"目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。",saveNamespace:"simple_rpg_engine_ref",screenshotPrefix:"simple-rpg-engine",player:{defaultModelId:"default-hero",startPosition:{x:0,y:0,z:0,yaw:3.141592653589793,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}},home:{objectId:"",roomId:"",name:"",floor:1,coords:null},camera:{yaw:0,pitch:.4,distance:13.5}},je=xM||{id:"standalone",title:"simple_rpg_engine",subtitle:"3D 實景探索引擎・預設參考模型",badge:"simple_rpg_engine・參考模式",returningBadge:"simple_rpg_engine・歡迎回來",welcomeTitle:"歡迎來到 simple_rpg_engine",description:"目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。",saveNamespace:"simple_rpg_engine_ref",screenshotPrefix:"simple-rpg-engine",player:{defaultModelId:"default-hero",startPosition:{x:0,y:0,z:0,yaw:Math.PI,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}},home:{objectId:"",roomId:"",name:"",floor:1,coords:null},camera:{yaw:0,pitch:.4,distance:13.5}};function gc(){return je.saveNamespace||je.id||"game_world"}function gr(){var e;return((e=je.player)==null?void 0:e.startPosition)||{x:0,y:0,z:0,yaw:Math.PI,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}}function Ra(){return je.camera||{yaw:0,pitch:.4,distance:13.5}}function MM(){return je.screenshotPrefix||je.id||"game-world"}const ws=gr(),Ur=Ra();var Fp;const C={player:{x:Number(ws.x)||0,y:Number(ws.y)||0,z:Number(ws.z)||0,yaw:Number.isFinite(Number(ws.yaw))?Number(ws.yaw):Math.PI,vy:0,grounded:!0,moving:!1,sprinting:!1,sprintBlend:0},playerModelId:((Fp=je.player)==null?void 0:Fp.defaultModelId)||"default-hero",camera:{yaw:Number(Ur.yaw)||0,pitch:Number.isFinite(Number(Ur.pitch))?Number(Ur.pitch):.4,distance:Number.isFinite(Number(Ur.distance))?Number(Ur.distance):13.5,override:null},showGrid:!1,isGodMode:!1,miniMapMode:"taipei",currentRoom:"world",currentZone:ws.zoneName||"大安區・民輝公園",worldRadius:460,worldBounds:{minX:-5600,maxX:6200,minZ:-1600,maxZ:36e3},activeInteraction:null,dialog:null,boundaryHitAt:0,gameStarted:!1,input:{isTouchDevice:!1,mobileMode:!1,joyX:0,joyY:0,touchSprint:!1,touchJump:!1}},Pe=new Set,wM=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","Space"]),TM=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"]);function po(){if(typeof document>"u")return;const e=document.activeElement;e&&e!==document.body&&typeof e.blur=="function"&&e.blur()}function x1(){const e=va();return C.input.isTouchDevice=e,C.input.mobileMode=e,e}function EM(e,{onToggleGrid:t,onResetCamera:n,onCapture:i,onInteract:o,onEscape:s,onSelectChoice:r}={}){x1();const a=_=>{var y,P,E;if(!C.gameStarted)return;const S=(y=document.activeElement)==null?void 0:y.tagName;if(!(S==="INPUT"||S==="TEXTAREA"||S==="SELECT")&&!document.querySelector(".qe-overlay, .csv-importer-overlay")&&((_.code==="ShiftLeft"||_.code==="ShiftRight")&&Pe.add(_.code),wM.has(_.code)&&(_.preventDefault(),TM.has(_.code)&&C.dialog&&s&&s(),Pe.add(_.code),_.code!=="Space"&&!C.dialog&&(C.camera.override=null)),!_.repeat)){if(((E=(P=C.dialog)==null?void 0:P.choices)==null?void 0:E.length)>0&&r){const A=_.code.match(/^Digit([1-9])$/);if(A){const R=Number(A[1])-1;if(R<C.dialog.choices.length){_.preventDefault(),r(R);return}}}_.code==="KeyE"&&o&&o(),_.code==="Escape"&&s&&s(),_.code==="KeyG"&&t&&t(),_.code==="KeyR"&&n&&n(),_.code==="KeyP"&&i&&i()}},c=_=>{Pe.delete(_.code)},l=()=>{Pe.clear(),C.input.joyX=0,C.input.joyY=0,C.input.touchSprint=!1,C.input.touchJump=!1},u=new Map;let f=null;function d(){const _=[...u.values()];return _.length<2?null:Math.hypot(_[0].x-_[1].x,_[0].y-_[1].y)}const h=_=>{C.gameStarted&&_.target===e&&(_.pointerType==="mouse"&&_.button!==0||(_.pointerType==="touch"&&po(),u.set(_.pointerId,{x:_.clientX,y:_.clientY}),f=d()))},g=_=>{if(!C.gameStarted||!u.has(_.pointerId))return;const S=u.get(_.pointerId),y=_.clientX-S.x,P=_.clientY-S.y;if(u.set(_.pointerId,{x:_.clientX,y:_.clientY}),u.size>=2){const x=d();if(x!=null&&f!=null){const T=f-x;C.camera.override=null;const N=C.currentRoom==="world"?6:2.6,U=C.currentRoom==="world"?36:7.2;C.camera.distance=Math.max(N,Math.min(U,C.camera.distance+T*.05))}f=x;return}f=null;const{dx:E,dy:A}=D0(y,P);C.camera.override=null,C.camera.yaw-=E*.0065;const R=C.currentRoom==="world"?-.82:-.22,M=C.currentRoom==="world"?1.38:.65;C.camera.pitch=Math.max(R,Math.min(M,C.camera.pitch+A*.0055))},v=_=>{u.delete(_.pointerId),f=d()},m=_=>{if(!C.gameStarted)return;_.preventDefault(),C.camera.override=null;const S=C.currentRoom==="world"?6:2.6,y=C.currentRoom==="world"?36:7.2;C.camera.distance=Math.max(S,Math.min(y,C.camera.distance+_.deltaY*.01))},p=_=>_.preventDefault();return window.addEventListener("keydown",a),window.addEventListener("keyup",c),window.addEventListener("blur",l),e.addEventListener("pointerdown",h),e.addEventListener("contextmenu",p),e.addEventListener("selectstart",p),window.addEventListener("pointermove",g),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v),e.addEventListener("wheel",m,{passive:!1}),()=>{window.removeEventListener("keydown",a),window.removeEventListener("keyup",c),window.removeEventListener("blur",l),e.removeEventListener("pointerdown",h),e.removeEventListener("contextmenu",p),e.removeEventListener("selectstart",p),window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),e.removeEventListener("wheel",m)}}const uo={version:"v2026.11.29-r18+rename-simple-rpg-engine-gh-pages",shortVersion:"v2026.11.29-r18",date:"2026-11-29",revision:18,tag:"rename-simple-rpg-engine-gh-pages",summary:"將專案更名為 simple_rpg_engine 並新增 docs/index.html 供 GitHub Pages 展示預設參考模型",history:[{version:"v2026.11.29-r18+rename-simple-rpg-engine-gh-pages",date:"2026-11-29",revision:18,tag:"rename-simple-rpg-engine-gh-pages",summary:"將專案更名為 simple_rpg_engine 並新增 docs/index.html 供 GitHub Pages 展示預設參考模型"},{version:"v2026.11.29-r17+fix-bluescreen-standalone-docs",date:"2026-11-29",revision:17,tag:"fix-bluescreen-standalone-docs",summary:"修復資料包循環依賴開機藍屏、支援純引擎獨立參考模式、重整全專案文件並新增技術與PM復盤指南"},{version:"v2026.11.29-r16+ghibli-only-game-pack-split",date:"2026-11-29",revision:16,tag:"ghibli-only-game-pack-split",summary:"僅保留三種吉卜力風格並將任務、NPC、照片建模資料與起點分離為獨立遊戲資料包與工具鏈"},{version:"v2026.11.29-r15+wenshan-nccu-osm-no-ymrt",date:"2026-11-29",revision:15,tag:"wenshan-nccu-osm-no-ymrt",summary:"取消政大環狀線站並依OSM擴充動物園至政大操場北政國中政大實小清溪綠地政大附中街區與地標"},{version:"v2026.11.29-r14+ipad-pseudofs-responsive-mobile-ui",date:"2026-11-29",revision:14,tag:"ipad-pseudofs-responsive-mobile-ui",summary:"改採 iPad 偽全螢幕滿版配置、左側緊貼自適應搖桿與小地圖、放大右側按鈕並最佳化行動對話視窗尺寸與防干涉排版"},{version:"v2026.11.29-r13+mobile-controls-gps-godmode",date:"2026-11-29",revision:13,tag:"mobile-controls-gps-godmode",summary:"放大行動裝置方向搖桿、全螢幕左下角避讓、將小地圖移至搖桿上方，並限定 /iamgod 才顯示真實世界 GPS 座標"},{version:"v2026.11.29-r12+fix-mobile-viewport-layout",date:"2026-11-29",revision:12,tag:"fix-mobile-viewport-layout",summary:"修正行動裝置自動橫向旋轉時 inset 覆寫位移與 visualViewport 安全區對齊問題"},{version:"v2026.11.29-r11+xiuming-dacheng-wanxing-boundary",date:"2026-11-29",revision:11,tag:"xiuming-dacheng-wanxing-boundary",summary:"校正秀明路・大誠高中・萬興國小實景模型與公車站座標，重劃分區與校園合理邊界"},{version:"v2026.11.29-r10+npc-appear-after-quests",date:"2026-11-29",revision:10,tag:"npc-appear-after-quests",summary:"支援 NPC 綁定前置任務出現條件（appearAfterQuests），並同步更新整合工坊、批次 CSV 與建模工具"},{version:"v2026.11.29-r09+hide-default-space-label",date:"2026-11-29",revision:9,tag:"hide-default-space-label",summary:"隱藏所有大樓進入樓層選單中的 Default 空間字樣"},{version:"v2026.11.29-r08+auto-building-size-by-floors",date:"2026-11-29",revision:8,tag:"auto-building-size-by-floors",summary:"建築外觀尺寸全面改由 OSM 與 interior.floors 自動調整，並將秀明托兒所更新為 4 樓層住家大樓"},{version:"v2026.11.29-r07+bus-network-same-district-review",date:"2026-11-29",revision:7,tag:"bus-network-same-district-review",summary:"建立同行政區公車站共用接駁網路，並修正萬興國小與政大附中公車站座標碰撞與互動範圍"},{version:"v2026.11.29-r06+quest-npc-giver-unlock",date:"2026-11-29",revision:6,tag:"quest-npc-giver-unlock",summary:"非自動接取任務改為與發佈 NPC 說完話後才出現於任務面板，畫面僅顯示可接數量而不直接列出未接任務"},{version:"v2026.11.29-r05+npc-info-auto-appearance",date:"2026-11-29",revision:5,tag:"npc-info-auto-appearance",summary:"取消 NPC info.json 的 hairStyle、colors、accessories 手動欄位，改由 appearance.description 自動解析產生"},{version:"v2026.11.29-r04+indoor-npc-info-json",date:"2026-11-29",revision:4,tag:"indoor-npc-info-json",summary:"支援 NPC info.json 設定初始室內房間與樓層（location.roomId / floor）並更新 _template 範本"},{version:"v2026.11.29-r03+unified-tools-npc-csv-quest-moves",date:"2026-11-29",revision:3,tag:"unified-tools-npc-csv-quest-moves",summary:"合併 tools 單一整合工坊 Web App、新增單一 NPC 表單寫回 tools/data CSV，並支援任務完成後複選 NPC 移動至室內外指定地點與預設對話"},{version:"v2026.11.29-r02+no-mountains-wenshan-bus-kaohsiung-npust",date:"2026-11-29",revision:2,tag:"no-mountains-wenshan-bus-kaohsiung-npust",summary:"移除全圖山峰改綠地並於北科大設噴水池、拓展文山大生活圈與動物園公車路線、新增高鐵左營站與屏東科技大學及計程車接駁"},{version:"v2026.11.29-r01+ntut-zone-boundary-picker",date:"2026-11-29",revision:1,tag:"ntut-zone-boundary-picker",summary:"新增臺北科技大學週邊生活圈與四座精雕地標、升級選取大樓 info.json 複製與亂數 ID、新增未開放區域邊界防護"},{version:"v2026.11.28-r04+interior-no-stairs-mobile-landscape",date:"2026-11-28",revision:4,tag:"interior-no-stairs-mobile-landscape",summary:"移除室內樓梯改由外部選單進出各層且每層可回門口，並新增行動裝置自動轉橫向"},{version:"v2026.11.28-r03+hud-gps-coords",date:"2026-11-28",revision:3,tag:"hud-gps-coords",summary:"左上角座標面板新增真實世界 GPS 經緯度顯示與點擊複製"},{version:"v2026.11.28-r02+themed-npc-styles",date:"2026-11-28",revision:2,tag:"themed-npc-styles",summary:"新增原神、薩爾達與新海誠三套主題化 NPC 造型與專屬名牌（跟隨世界主題自動切換）"},{version:"v2026.11.28-r01+seven-visual-themes",date:"2026-11-28",revision:1,tag:"seven-visual-themes",summary:"新增原神、薩爾達與新海誠三種即時視覺風格（共 7 套主題切換）"},{version:"v2026.11.27-r10+docs-reorg-handover",date:"2026-11-27",revision:10,tag:"docs-reorg-handover",summary:"重整文件目錄至 docs/ 分類結構並補齊主程式與三大獨立工具交接文件"},{version:"v2026.11.27-r09+quest-editor-rooms",date:"2026-11-27",revision:9,tag:"quest-editor-rooms",summary:"修正任務編輯器掃描 interior.js 並補齊 enter_room 室內房間與樓層下拉選單"},{version:"v2026.11.27-r08+fix-craftz-clone-crash",date:"2026-11-27",revision:8,tag:"fix-craftz-clone-crash",summary:"修正主角材質 clone 時 userData.craftzColors 被 JSON 序列化導致開機藍屏崩潰問題"},{version:"v2026.11.27-r07+craftzdog-4tone-style",date:"2026-11-27",revision:7,tag:"craftzdog-4tone-style",summary:"採用craftzdog/ghibli-style-shader四階色相偏移格式新增第四種視覺風格(ghibli-4tone)"},{version:"v2026.11.27-r06+npc-gps-cyclist-font",date:"2026-11-27",revision:6,tag:"npc-gps-cyclist-font",summary:"批次匯入改用真實GPS座標與範本、新增騎腳踏車NPC、調整老鄭/阿煎/阿包/橘貓外觀與名稱、升級NPC高解析清晰名牌字體"},{version:"v2026.11.27-r05+bread-adventure-tools",date:"2026-11-27",revision:5,tag:"bread-adventure-tools",summary:"改名麵包探險記、預設吉卜力風、新增開源油畫厚塗風格、獨立三大編輯建模工具、修正NPC揮手與手機對話框"},{version:"v2026.11.27-r04+ghibli-storybook",date:"2026-11-27",revision:4,tag:"ghibli-storybook",summary:"新增吉卜力手繪水彩主題切換、EffectComposer 柔光後處理與方案 A 繪本圓潤 NPC"},{version:"v2026.11.27-r03+iamgod-mobile-fs",date:"2026-11-27",revision:3,tag:"iamgod-mobile-fs",summary:"任務編輯器限 /iamgod、任意前綴 /iamgod 判斷、版號制度與行動裝置全螢幕模式"}]},X0=`${gc()}.save.v1`;let mi=null;function $0(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function vc(){var t,n,i,o;const e=$0();if(!e)return null;try{const s=e.getItem(X0);if(!s)return null;const r=JSON.parse(s);if(!r||r.version!==1||!r.player)return null;const a=Number(r.player.x),c=Number(r.player.z);if(!Number.isFinite(a)||!Number.isFinite(c))return null;const l=Number(r.player.y),u=Number(r.player.yaw),f=Number((t=r.camera)==null?void 0:t.yaw),d=Number((n=r.camera)==null?void 0:n.pitch),h=Number((i=r.camera)==null?void 0:i.distance),g=gr(),v=Ra(),m=((o=je.player)==null?void 0:o.defaultModelId)||"default-hero";return{version:1,savedAt:typeof r.savedAt=="string"?r.savedAt:new Date().toISOString(),player:{x:a,y:Number.isFinite(l)?l:0,z:c,yaw:Number.isFinite(u)?u:Number(g.yaw??Math.PI),modelId:typeof r.player.modelId=="string"?r.player.modelId:m},currentRoom:typeof r.currentRoom=="string"&&r.currentRoom?r.currentRoom:"world",currentFloor:r.currentFloor==="RF"||Number.isFinite(Number(r.currentFloor))?r.currentFloor==="RF"?"RF":Number(r.currentFloor):1,currentZone:typeof r.currentZone=="string"?r.currentZone:g.zoneName||"大安區・民輝公園",camera:{yaw:Number.isFinite(f)?f:Number(v.yaw||0),pitch:Number.isFinite(d)?d:Number(v.pitch??.4),distance:Number.isFinite(h)?h:Number(v.distance??13.5)}}}catch{return null}}function AM(){return!!vc()}function M1(e,{force:t=!1}={}){var f,d,h,g;const n=$0();if(!n||!(e!=null&&e.player))return!1;const i=Number(e.player.x),o=Number(e.player.y)||0,s=Number(e.player.z),r=Number(e.player.yaw);if(!Number.isFinite(i)||!Number.isFinite(s))return!1;const a=gr(),c=Ra(),l=((f=je.player)==null?void 0:f.defaultModelId)||"default-hero",u={version:1,savedAt:new Date().toISOString(),player:{x:Math.round(i*100)/100,y:Math.round(o*100)/100,z:Math.round(s*100)/100,yaw:Math.round((Number.isFinite(r)?r:Number(a.yaw??Math.PI))*1e3)/1e3,modelId:e.player.modelId||l},currentRoom:e.currentRoom||"world",currentFloor:e.currentFloor??1,currentZone:e.currentZone||a.zoneName||"大安區・民輝公園",camera:{yaw:Math.round((Number((d=e.camera)==null?void 0:d.yaw)||Number(c.yaw||0))*1e3)/1e3,pitch:Math.round((Number((h=e.camera)==null?void 0:h.pitch)||Number(c.pitch??.4))*1e3)/1e3,distance:Math.round((Number((g=e.camera)==null?void 0:g.distance)||Number(c.distance??13.5))*100)/100}};if(!t&&mi){const v=Math.hypot(u.player.x-mi.player.x,u.player.z-mi.player.z),m=Math.abs(u.player.yaw-mi.player.yaw);if(u.currentRoom===mi.currentRoom&&u.currentFloor===mi.currentFloor&&u.currentZone===mi.currentZone&&u.player.modelId===mi.player.modelId&&v<.35&&m<.25)return!1}try{return n.setItem(X0,JSON.stringify(u)),mi=u,!0}catch{return!1}}function w1(){mi=null;const e=$0();if(e)try{e.removeItem(X0)}catch{}}function T1(e){if(!e)return null;const t=e.currentZone||"大安區・民輝公園",i=e.currentRoom&&e.currentRoom!=="world"?`室內 ${e.currentFloor==="RF"?"RF 頂樓":`${e.currentFloor}F`}`:"室外街道",o=`(${Number(e.player.x).toFixed(1)}, ${Number(e.player.z).toFixed(1)})`;let s="";try{const r=new Date(e.savedAt);if(!Number.isNaN(r.getTime())){const a=r.getFullYear(),c=String(r.getMonth()+1).padStart(2,"0"),l=String(r.getDate()).padStart(2,"0"),u=String(r.getHours()).padStart(2,"0"),f=String(r.getMinutes()).padStart(2,"0");s=`${a}/${c}/${l} ${u}:${f}`}}catch{s=""}return{zoneLabel:t,floorLabel:i,coordsText:o,timeText:s,line:`${t}（${i}）・座標 ${o}`}}const RM=Object.freeze(Object.defineProperty({__proto__:null,clearSave:w1,formatSaveSummary:T1,hasExistingSave:AM,loadSave:vc,writeSave:M1},Symbol.toStringTag,{value:"Module"})),Yh=111320,$s={lat:25.039563,lon:121.535034},CM={name:"高鐵左營站",district:"高雄市左營區",lat:22.687141,lon:120.30769,offsetX:-3e3,offsetZ:25e3},PM={name:"國立屏東科技大學",district:"屏東縣內埔鄉",lat:22.643024,lon:120.610006,offsetX:3e3,offsetZ:32e3},fi=[{id:"daan",name:"大安區・民輝公園",shortName:"大安區",lat:25.039563,lon:121.535034,center:[0,0],bbox:[-440,440,-360,360],spawn:[0,0],osmBbox:"121.5305,25.0362,121.5395,25.0428"},{id:"ntut",name:"臺北科技大學週邊（長安東路以南・建國南路以西）",shortName:"臺北科技大學",lat:25.0434,lon:121.5346,center:[-120,-675],bbox:[-440,185,-990,-360],spawn:[22,-395],osmBbox:"121.5305,25.0428,121.5369,25.0486"},{id:"taipei-station",name:"台北車站週邊",shortName:"台北車站",lat:25.0478,lon:121.517,center:[-1819,-917],bbox:[-2139,-1499,-1197,-637],spawn:[-1905,-876],osmBbox:"121.5138,25.0453,121.5202,25.0503"},{id:"taipei-zoo",name:"臺北市立動物園・新光路二段週邊",shortName:"動物園",lat:24.9979,lon:121.5798,center:[4384,4621],bbox:[3792,4976,4282,4960],spawn:[4480.76,4605.34],osmBbox:"121.5724,24.9950,121.5844,25.0011"},{id:"xiuming-dacheng",name:"秀明路・萬興國小・大誠高中週邊",shortName:"秀明路・大誠・萬興",lat:24.9914,lon:121.576,center:[4132,5282.5],bbox:[3792,4472,4960,5605],spawn:[4216,5480],osmBbox:"121.5724,24.9890,121.5796,24.9952"},{id:"nccu",name:"政治大學・政大操場・北政國中週邊",shortName:"政治大學",lat:24.9874,lon:121.576,center:[4096,5922.5],bbox:[3720,4472,5605,6240],spawn:[4134,5805],osmBbox:"121.5718,24.9834,121.5796,24.9894"},{id:"nccu-ahs",name:"政大附中・政大一街週邊",shortName:"政大附中",lat:24.9877,lon:121.5852,center:[4916,5753],bbox:[4472,5360,5496,6010],spawn:[5050,5832],osmBbox:"121.5793,24.9856,121.5882,24.9902"},{id:"nccu-es",name:"政大實小・清溪綠地・指南國小",shortName:"政大實小・清溪・指南",lat:24.9825,lon:121.5825,center:[4916,6605],bbox:[4472,5360,6010,7200],spawn:[4526,6134],osmBbox:"121.5793,24.9748,121.5882,24.9856"},{id:"taichung-hsr",name:"高鐵台中站週邊",shortName:"高鐵台中站",lat:24.111186,lon:120.615736,center:[-3e3,16e3],bbox:[-3460,-2540,15540,16460],spawn:[-3007,15915],osmBbox:"120.6112,24.1072,120.6202,24.1152",projection:{lat:24.111186,lon:120.615736,offsetX:-3e3,offsetZ:16e3}},{id:"tunghai",name:"東海大學週邊",shortName:"東海大學",lat:24.178898,lon:120.600529,center:[-4355,8362],bbox:[-4920,-3780,7860,8900],spawn:[-4336,8095],osmBbox:"120.5968,24.1750,120.6082,24.1844",projection:{lat:24.111186,lon:120.615736,offsetX:-3e3,offsetZ:16e3}},{id:"kaohsiung-hsr",name:"高雄高鐵站（左營站）週邊",shortName:"高雄高鐵站",lat:22.687141,lon:120.30769,center:[-3e3,25e3],bbox:[-3480,-2520,24520,25480],spawn:[-3e3,25115],osmBbox:"120.3030,22.6828,120.3124,22.6915",projection:CM},{id:"npust",name:"國立屏東科技大學週邊",shortName:"屏東科技大學",lat:22.643024,lon:120.610006,center:[3e3,32e3],bbox:[2480,3560,31440,32560],spawn:[2982,32024],osmBbox:"120.6048,22.6380,120.6152,22.6480",projection:PM}];function _c(e){return fi.find(t=>t.id===e)||null}function vr(e,t,n){if(!Array.isArray(n)||n.length<4)return 1/0;const[i,o,s,r]=n,a=Math.max(i-e,0,e-o),c=Math.max(s-t,0,t-r);return Math.hypot(a,c)}function E1(e,t,n=0){return fi.some(i=>vr(e,t,i.bbox)<=n)}function Y0(e,t,n=40){let i=null,o=1/0;for(const s of fi){const r=vr(e,t,s.bbox);r<=n&&r<o&&(o=r,i=s)}return i}function IM(e,t){let n=null,i=1/0;for(const o of fi){const s=vr(e,t,o.bbox);s<i&&(i=s,n=o)}return n}function qh(e,t){const n=Number(e),i=Number(t);if(!Number.isFinite(n)||!Number.isFinite(i))return{lat:$s.lat,lon:$s.lon};const o=IM(n,i),s=(o==null?void 0:o.projection)||$s,r=s.offsetX||0,a=s.offsetZ||0,c=Yh*Math.cos(s.lat*Math.PI/180);return{lat:s.lat-(i-a)/Yh,lon:s.lon+(n-r)/c}}function A1(e,t){const n=Number(e),i=Number(t);if(!Number.isFinite(n)||!Number.isFinite(i))return{x:0,z:0,clamped:!0,zoneId:"daan"};for(const c of fi){const[l,u,f,d]=c.bbox;if(n>=l&&n<=u&&i>=f&&i<=d)return{x:n,z:i,clamped:!1,zoneId:c.id}}let o=n,s=i,r=1/0,a="daan";for(const c of fi){const[l,u,f,d]=c.bbox,h=Math.max(l,Math.min(u,n)),g=Math.max(f,Math.min(d,i)),v=(n-h)*(n-h)+(i-g)*(i-g);v<r&&(r=v,o=h,s=g,a=c.id)}return{x:o,z:s,clamped:!0,zoneId:a}}function dl(e,t,n){let i=[[e,t]];for(const[o,s]of n){if(s<=o)continue;const r=[];for(const[a,c]of i)s<=a||o>=c?r.push([a,c]):(o>a&&r.push([a,o]),s<c&&r.push([s,c]));i=r}return i.filter(([o,s])=>s-o>=2)}function LM(e,t=1){const n=_c(e);if(!n||!Array.isArray(n.bbox))return[];const[i,o,s,r]=n.bbox,a=fi.filter(h=>h.id!==e&&Array.isArray(h.bbox)),c=[],l=[],u=[],f=[];for(const h of a){const[g,v,m,p]=h.bbox;m<=s+t&&p>=s-t&&c.push([g,v]),m<=r+t&&p>=r-t&&l.push([g,v]),g<=i+t&&v>=i-t&&u.push([m,p]),g<=o+t&&v>=o-t&&f.push([m,p])}const d=[];for(const[h,g]of dl(i,o,c))d.push({side:"n",x1:h,z1:s,x2:g,z2:s});for(const[h,g]of dl(i,o,l))d.push({side:"s",x1:h,z1:r,x2:g,z2:r});for(const[h,g]of dl(s,r,u))d.push({side:"w",x1:i,z1:h,x2:i,z2:g});for(const[h,g]of dl(s,r,f))d.push({side:"e",x1:o,z1:h,x2:o,z2:g});return d}function R1(e=null){return{boxes:[],circles:[],polygons:[],zoneLayers:new Map,bounds:e}}const zn=R1();let ai=zn,_i=zn;zn.boxes;zn.circles;zn.polygons;function yc(){return zn}function NM(){return ai}function C1(e){ai=e||zn,_i=ai}function Sc(e,t){const n=ai,i=_i;ai=e||zn,_i=ai;try{return t()}finally{ai=n,_i=i}}function UM(e,t){let n=zn.zoneLayers.get(e);n||(n={boxes:[],circles:[],polygons:[]},zn.zoneLayers.set(e,n));const i=ai,o=_i;ai=zn,_i=n;try{return t()}finally{ai=i,_i=o}}function DM(e){zn.zoneLayers.delete(e)}function Me(e,t,n,i,o={}){_i.boxes.push({x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(n,i),z1:Math.max(n,i),minY:o.minY??0,maxY:o.maxY??100})}function pn(e,t,n,i={}){const o={x:e,z:t,r:n,...i.minY!==void 0?{minY:i.minY}:{},...i.maxY!==void 0?{maxY:i.maxY}:{}};return _i.circles.push(o),o}function P1(e,t){if(!t)return!1;const n=e||zn,i=n.circles.indexOf(t);return i!==-1?(n.circles.splice(i,1),!0):!1}function Fe(e,t=null){if(!Array.isArray(e)||e.length<3)return;let n=t;if(!n){let i=1/0,o=-1/0,s=1/0,r=-1/0;for(const[a,c]of e)a<i&&(i=a),a>o&&(o=a),c<s&&(s=c),c>r&&(r=c);n=[i,o,s,r]}_i.polygons.push({points:e,bbox:n})}function OM(e,t,n){let i=!1;for(let o=0,s=n.length-1;o<n.length;s=o++){const r=n[o][0],a=n[o][1],c=n[s][0],l=n[s][1];a>t!=l>t&&e<(c-r)*(t-a)/(l-a+1e-12)+r&&(i=!i)}return i}function Zh(e,t,n,i){let{x:o,z:s}=t;for(const r of e.boxes){if(i>=r.maxY-.15||i+1.4<=r.minY)continue;const a=Math.max(r.x0,Math.min(o,r.x1)),c=Math.max(r.z0,Math.min(s,r.z1)),l=o-a,u=s-c,f=l*l+u*u;if(f<n*n)if(f>1e-6){const d=Math.sqrt(f),h=n-d;o+=l/d*h,s+=u/d*h}else{const d=Math.abs(o-r.x0),h=Math.abs(r.x1-o),g=Math.abs(s-r.z0),v=Math.abs(r.z1-s),m=Math.min(d,h,g,v);m===d?o=r.x0-n:m===h?o=r.x1+n:m===g?s=r.z0-n:s=r.z1+n}}for(const r of e.circles){if(r.minY!==void 0&&i+1.4<=r.minY||r.maxY!==void 0&&i>=r.maxY-.15)continue;const a=o-r.x,c=s-r.z,l=n+r.r,u=a*a+c*c;if(u<l*l){const f=Math.sqrt(u)||.001,d=l-f;o+=a/f*d,s+=c/f*d}}for(const r of e.polygons){const[a,c,l,u]=r.bbox;if(o<a-n||o>c+n||s<l-n||s>u+n)continue;const f=r.points;let d=1/0,h=o,g=s;for(let m=0;m<f.length;m++){const[p,_]=f[m],[S,y]=f[(m+1)%f.length],P=S-p,E=y-_,A=P*P+E*E,R=A>1e-8?Math.max(0,Math.min(1,((o-p)*P+(s-_)*E)/A)):0,M=p+R*P,x=_+R*E,T=o-M,N=s-x,U=T*T+N*N;U<d&&(d=U,h=M,g=x)}const v=OM(o,s,f);if(v||d<n*n){const m=Math.sqrt(d)||.001,p=o-h,_=s-g;if(v)o=h-p/m*n,s=g-_/m*n;else{const S=n-m;o+=p/m*S,s+=_/m*S}}}t.x=o,t.z=s}function FM(e,t,n=.42,i=0){const o={x:e,z:t},s=ai;for(let a=0;a<3;a++)if(Zh(s,o,n,i),s.zoneLayers&&s.zoneLayers.size>0)for(const c of s.zoneLayers.values())Zh(c,o,n,i);if(s.bounds)return o.x=Math.max(s.bounds.minX,Math.min(s.bounds.maxX,o.x)),o.z=Math.max(s.bounds.minZ,Math.min(s.bounds.maxZ,o.z)),o;const r=A1(o.x,o.z);return r.clamped&&(o.x=r.x,o.z=r.z,C.boundaryHitAt=typeof performance<"u"?performance.now():Date.now()),o}const Ke=[];let _o=null;function zM(e){_o=e}function q0(){return _o}function Jf(e){!e||!e.id||Ke.push(e)}function Z0(e,t){let n=_o&&typeof _o.heightAt=="function"?_o.heightAt(e,t)??0:0;for(const i of Ke){if(typeof i.heightAt!="function")continue;const o=i.heightAt(e,t);o!=null&&o>n&&(n=o)}return n}function BM(e,t){let n=null,i=-1/0;for(const o of Ke)if(!(o._suppressZones||!Array.isArray(o.zones)))for(const s of o.zones){const r=s.priority??0,a=s.test({x:e,z:t});a&&r>=i&&(i=r,n=a)}if(n)return n;if(_o&&typeof _o.zoneAt=="function"){const o=_o.zoneAt(e,t);if(o)return o}return"開放草地"}function kM(e){for(const t of Ke)typeof t.update=="function"&&t.update(e)}const GM=Ht("#c4c7c0");Pt({color:"#5c7686"});function HM(e,t,n,i,o,s,r,a={},c=0,l=null){const u=typeof r=="string"?Ht(r):r,f=["px","nx","py","ny","pz","nz"].map(m=>{const p=a[m];return p?typeof p=="string"?Ht(p):p:u}),d=t-e,h=i-n,g=s-o,v=new gt(h1,f);return v.position.set((e+t)/2,(n+i)/2,(o+s)/2),v.scale.set(d,h,g),v.castShadow=!0,v.receiveShadow=!0,(l||Xt).add(v),c&&Se(v,0).scale.set(1+2*c/d,1+2*c/h,1+2*c/g),v}function VM(e,t,n,i){const o=i,s=[-e/2,0,-t/2],r=[e/2,0,-t/2],a=[e/2,0,t/2],c=[-e/2,0,t/2],l=[-o,n,0],u=[o,n,0],f=[].concat(c,a,u,c,u,l,r,s,l,r,l,u,a,r,u,s,c,l),d=new pe;return d.setAttribute("position",new Zt(f,3)),d.computeVertexNormals(),d}const yu={},Su={};function jh({style:e="grid",wall:t="#ecebe6",glass:n="#9fb3bd",frame:i="#f4f4ee",sill:o="#d6d2c8"}={},s=1,r=1){const a=[e,t,n,i,o].join("|"),c=`${a}|${s}x${r}`;if(Su[c])return Su[c];yu[a]||(yu[a]=Ut(128,128,(u,f,d)=>{u.fillStyle=t,u.fillRect(0,0,f,d),u.fillStyle=o,u.fillRect(0,d-10,f,6);const h=(g,v,m,p,_)=>{u.fillStyle=i,u.fillRect(g-4,v-4,m+8,p+8),u.fillStyle=n,u.fillRect(g,v,m,p),u.fillStyle="rgba(255,255,255,0.25)",u.fillRect(g,v,m,Math.max(6,p*.22)),u.fillStyle=i;for(let S=1;S<_;S++)u.fillRect(g+m*S/_-2,v,4,p)};e==="band"?h(0,34,f,54,4):e==="strip"?(h(22,20,24,86,1),h(82,20,24,86,1)):h(20,30,88,64,2)},[1,1]));const l=yu[a].clone();return l.repeat.set(s,r),l.needsUpdate=!0,Su[c]=new ye({map:l,gradientMap:_e})}function I1(e,t,n,i,o,s,r,a=3.6,c=1,l=.05,u=null){const f=Math.max(1,Math.round((t-e)/a)),d=Math.max(1,Math.round((s-o)/a)),h=jh(r,f,c),g=jh(r,d,c);return HM(e,t,n,i,o,s,GM,{px:g,nx:g,pz:h,nz:h},l,u)}function _r(e,t,n,i,o="+z",{w:s=Math.max(1.8,e.length*.72),h:r=.78,color:a="#3b3328",font:c='"Noto Serif TC", "Songti TC", serif',plate:l="#f4f0e4",parent:u=null}={}){const f=Math.max(128,112*e.length),d=Ut(f+64,150,(v,m,p)=>{l&&(v.fillStyle=l,v.fillRect(0,0,m,p),v.strokeStyle="#2a2c4a",v.lineWidth=8,v.strokeRect(4,4,m-8,p-8)),v.font=`900 84px ${c}`,v.textBaseline="middle",v.fillStyle=a,v.shadowColor="rgba(0,0,0,0.22)",v.shadowOffsetY=2;const _=[...e],S=f/_.length;_.forEach((y,P)=>{const E=v.measureText(y).width;v.fillText(y,32+S*(P+.5)-E/2,p/2+3)})}),h={s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2,"+z":0,"-z":Math.PI,"+x":Math.PI/2,"-x":-Math.PI/2}[String(o||"s").toLowerCase()]??0,g=ht(s,r,Pt({map:d,transparent:!l}),t,n,i,0,h,u);return g.renderOrder=1,g}const WM=new he(.22,.34,2.4,8),bu=["#4c9a47","#5cb150","#6bc35b"];function Ne(e,t,n=1,i=null){const o=new at;o.position.set(e,0,t),o.scale.setScalar(n);const s=W(WM,"#7a5a43",0,1.2,0,{out:.04,parent:o});return s.name="tree-trunk",W(Hs,bu[0],0,3.2,0,{out:.08,parent:o}).scale.set(1.55,1.35,1.55),W(Hs,bu[1],.85,2.8,.45,{out:.07,parent:o}).scale.set(1.05,.95,1.05),W(Hs,bu[2],-.75,2.95,-.4,{out:.07,parent:o}).scale.set(1,.9,1),(i||Xt).add(o),pn(e,t,.36*n),o}function Qf(e,{closed:t=!0,wallH:n=1.05,railH:i=1.75,wallColor:o="#e6dcc8",capColor:s="#c77563",railColor:r="#2f6f4f",postColor:a="#232a4d",gates:c=[],thickness:l=.42,postSpacing:u=6,parent:f=null}={}){if(!Array.isArray(e)||e.length<2)return null;const d=new at,h=t?e.length:e.length-1;for(let g=0;g<h;g++){const v=e[g],m=e[(g+1)%e.length],p=m[0]-v[0],_=m[1]-v[1],S=Math.hypot(p,_);if(S<.8)continue;const y=p/S,P=_/S;let E=[[0,1]];for(const x of c){const T=x.x,N=x.z,U=x.radius??4,F=T-v[0],k=N-v[1],z=F*y+k*P,Y=F*F+k*k-z*z;if(Y>=U*U)continue;const H=Math.sqrt(Math.max(0,U*U-Math.max(0,Y))),q=Math.max(0,(z-H)/S),nt=Math.min(1,(z+H)/S);if(nt<=q)continue;const it=[];for(const[St,Lt]of E)nt<=St||q>=Lt?it.push([St,Lt]):(q>St&&it.push([St,q]),nt<Lt&&it.push([nt,Lt]));E=it}const A=Math.atan2(p,_),R=-P*(l*.5),M=y*(l*.5);for(const[x,T]of E){const N=(T-x)*S;if(N<.8)continue;const U=v[0]+p*x,F=v[1]+_*x,k=v[0]+p*T,z=v[1]+_*T,Y=(U+k)*.5,H=(F+z)*.5,q=new at;if(q.position.set(Y,0,H),q.rotation.y=A,d.add(q),b(0,n*.5,0,l,n,N,o,.015,q),b(0,n+.05,0,l+.08,.1,N+.04,s,.012,q),i>n+.12){b(0,i,0,.1,.08,N,r,.01,q),b(0,(n+i)*.52,0,.08,.06,N,r,0,q);const nt=i-n+.08,it=n+nt*.5,St=Math.max(2,Math.round(N/u)+1);for(let Lt=0;Lt<St;Lt++){const K=(Lt/(St-1)-.5)*Math.max(.2,N-.24);b(0,it,K,.12,nt,.12,a,.01,q)}}Fe([[U-R,F-M],[U+R,F+M],[k+R,z+M],[k-R,z-M]])}}return(f||Xt).add(d),d}const XM=new he(.24,.18,.36,10),$M=new ss(.36,1),YM=new os(.26,.32,10),qM=new he(.035,.05,1.35,8),$l=[{type:"sofa",label:"布藝雙人沙發",width:1.9,depth:.85,height:.85},{type:"table",label:"原木餐桌",width:1.5,depth:1,height:.78},{type:"chair",label:"木頭餐椅",width:.55,depth:.55,height:.88},{type:"desk",label:"書桌工作台",width:1.6,depth:.8,height:.82},{type:"bed",label:"單人暖床",width:1.3,depth:2.1,height:.65},{type:"bookshelf",label:"木質書櫃",width:1.4,depth:.45,height:1.9},{type:"tv-stand",label:"電視與矮櫃",width:1.6,depth:.5,height:1.15},{type:"counter",label:"店面收銀吧台",width:2.2,depth:.9,height:1.08},{type:"display-case",label:"玻璃甜點展示櫃",width:1.8,depth:.75,height:1.25},{type:"shelf",label:"商品陳列貨架",width:1.8,depth:.52,height:1.85},{type:"sign-board",label:"立式黑板招牌",width:.8,depth:.48,height:1.25},{type:"plant",label:"室內綠植盆栽",width:.6,depth:.6,height:1.05},{type:"lamp",label:"暖黃立燈",width:.5,depth:.5,height:1.65},{type:"rug",label:"編織地毯（無碰撞）",width:2.4,depth:1.6,height:.03,noCollision:!0}],ZM={沙發:"sofa",餐桌:"table",桌子:"table",木椅:"chair",椅子:"chair",書桌:"desk",床:"bed",床鋪:"bed",書櫃:"bookshelf",電視櫃:"tv-stand",櫃檯:"counter",吧台:"counter",展示櫃:"display-case",貨架:"shelf",黑板:"sign-board",招牌:"sign-board",盆栽:"plant",立燈:"lamp",地毯:"rug"};function jM(e){const t=String(e||"").trim().toLowerCase();return $l.some(n=>n.type===t)?t:ZM[String(e||"").trim()]||"chair"}function L1(e){const t=jM(e);return $l.find(n=>n.type===t)||$l[0]}function KM(e,t,n,i,o,s,r=0){const a=NM();if(!a)return null;const c=Math.abs(Math.cos(r)),l=Math.abs(Math.sin(r)),u=(i*c+o*l)/2,f=(i*l+o*c)/2,d={x0:e-u,x1:e+u,z0:n-f,z1:n+f,minY:t-.1,maxY:t+s};return a.boxes.push(d),d}function JM(e,{x:t=0,y:n=0,z:i=0,rotY:o=0,label:s="",parent:r=null,withCollision:a=!0}={}){const c=L1(e),l=new at;switch(l.position.set(t,n,i),l.rotation.y=o,r&&r.add(l),c.type){case"sofa":{b(0,.22,0,1.85,.36,.82,"#5c7686",.015,l),b(0,.56,-.3,1.85,.48,.22,"#4a6270",.015,l),b(-.82,.45,0,.2,.42,.82,"#4a6270",.012,l),b(.82,.45,0,.2,.42,.82,"#4a6270",.012,l),b(-.42,.48,-.1,.38,.26,.14,"#f0c94a",.01,l);break}case"table":{b(0,.72,0,1.5,.09,1,"#a57a4f",.015,l);for(const[f,d]of[[-.64,-.4],[.64,-.4],[-.64,.4],[.64,.4]])b(f,.35,d,.09,.7,.09,"#7a5a43",.01,l);break}case"chair":{b(0,.42,0,.48,.07,.48,"#a57a4f",.012,l),b(0,.68,-.2,.48,.46,.07,"#8a6a42",.012,l);for(const[f,d]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])b(f,.2,d,.06,.4,.06,"#3f3a36",.008,l);break}case"desk":{b(0,.74,0,1.6,.08,.78,"#c9a679",.015,l),b(-.7,.37,0,.12,.74,.72,"#3f3a36",.012,l),b(.54,.37,0,.44,.74,.72,"#8a6a42",.012,l),b(0,.98,-.2,.62,.4,.05,"#2a2c4a",.01,l),b(0,.98,-.17,.54,.32,.02,"#7dc4e4",0,l);break}case"bed":{b(0,.22,0,1.28,.36,2.06,"#8a6a42",.015,l),b(0,.45,.1,1.18,.16,1.82,"#f4f0e4",.012,l),b(0,.47,.36,1.18,.18,1.2,"#e2856e",.012,l),b(0,.56,-.72,.76,.14,.36,"#ffffff",.01,l),b(0,.55,-.98,1.28,.7,.12,"#7a5a43",.015,l);break}case"bookshelf":{b(0,.95,0,1.4,1.9,.42,"#8a6a42",.018,l);for(const f of[.45,.95,1.45])b(0,f,.05,1.26,.06,.36,"#a57a4f",.01,l),b(-.35,f+.16,.04,.32,.26,.24,"#2f6f4f",.008,l),b(.1,f+.15,.04,.26,.24,.24,"#d8433f",.008,l),b(.42,f+.17,.04,.22,.28,.24,"#f0c94a",.008,l);break}case"tv-stand":{b(0,.25,0,1.6,.5,.46,"#8a6a42",.015,l),b(0,.85,-.05,1.16,.64,.08,"#232a4d",.015,l),b(0,.85,0,1.06,.54,.02,"#4ea8de",0,l);break}case"counter":{b(0,.5,0,2.2,1,.86,"#8a6a42",.018,l),b(0,1.04,0,2.32,.08,.96,"#f4f0e4",.015,l),b(.55,1.24,0,.38,.32,.34,"#3f3a36",.01,l),b(-.55,1.2,0,.34,.24,.28,"#2f6f4f",.01,l);break}case"display-case":{b(0,.36,0,1.8,.72,.72,"#ece6d8",.015,l);const f=new gt(new te(1.74,.52,.68),Ht("#9fb3bd",{transparent:!0,opacity:.45}));f.position.set(0,.98,0),l.add(f);for(const[d,h]of[[-.5,"#e89d54"],[0,"#f0c94a"],[.5,"#d87a62"]])b(d,.84,0,.34,.16,.34,h,.01,l);break}case"shelf":{b(-.84,.92,0,.1,1.84,.48,"#3f3a36",.012,l),b(.84,.92,0,.1,1.84,.48,"#3f3a36",.012,l);for(const f of[.35,.88,1.42])b(0,f,0,1.66,.06,.46,"#c9a679",.01,l),b(-.45,f+.16,0,.36,.24,.28,"#f0c94a",.01,l),b(.05,f+.18,0,.3,.28,.28,"#2fc4ae",.01,l),b(.48,f+.15,0,.32,.22,.28,"#e2856e",.01,l);break}case"sign-board":{b(0,.56,0,.72,1.05,.12,"#8a6a42",.015,l),_r(s||"今日推薦",0,.65,.08,"+z",{w:.62,h:.68,color:"#fff8dc",plate:"#2f6f4f",parent:l});break}case"plant":{W(XM,"#c77563",0,.18,0,{out:.012,parent:l}),W($M,"#5cb150",0,.6,0,{out:.015,parent:l});break}case"lamp":{b(0,.04,0,.36,.08,.36,"#3f3a36",.01,l),W(qM,"#3f3a36",0,.72,0,{out:.01,parent:l});const f=Ht("#fff3c4",{emissive:"#ffd166",emissiveIntensity:.55});W(YM,f,0,1.48,0,{out:.012,parent:l});break}case"rug":{kt(2.4,1.6,"#e2856e",0,.025,0,l),kt(2,1.2,"#f4d58d",0,.03,0,l);break}default:b(0,.4,0,.8,.8,.8,"#ece6d8",.015,l)}let u=null;return a&&!c.noCollision&&(u=KM(t,n,i,c.width,c.depth,c.height,o)),{group:l,collisionBox:u,meta:c}}const ya=3.4;new he(.65,.65,1.5,14);new he(.06,.06,.5,8);new he(.28,.22,.42,10);new ss(.42,1);const Je=new Map;let Sa=null,ns=null,Ll=null,Nl=null;const N1=`${gc()}.interior_props.`;function QM(e){Ll=typeof e=="function"?e:null}function t4(e){Nl=typeof e=="function"?e:null}function e4(e){Sa=e}function n4(e){ns=e}function i4(){Je.clear();for(const e of Ke)!e.interior||!e.interior.id||Je.set(e.interior.id,{id:e.interior.id,object:e,def:e.interior,built:!1,scene:null,collisionWorld:null,runtime:null,activeFloorY:0,placedProps:[]})}function So(e){return Je.get(e)||null}function U1(){var e;return C.currentRoom==="world"?Xt:((e=Je.get(C.currentRoom))==null?void 0:e.scene)||Xt}function bc(e,t,n=0){var r;if(C.currentRoom==="world")return Z0(e,t);const i=Je.get(C.currentRoom);if(!i)return 0;const o=((r=i.runtime)==null?void 0:r.heightAt)||i.def.heightAt,s=i.activeFloorY??n;return typeof o=="function"?o(e,t,s)??s:s}function xc(e,t){var i;const n=(e==null?void 0:e.activeFloorY)??t;return!!((i=e==null?void 0:e.runtime)!=null&&i.hasRooftop&&n>=e.runtime.rooftopY-.6)}function Mc(e=So(C.currentRoom),t=C.player.y){var r,a;if(!e)return"1";const n=e.activeFloorY??t;if(xc(e,n))return"RF";const i=((r=e.runtime)==null?void 0:r.floors)||e.def.floors||1,o=((a=e.runtime)==null?void 0:a.floorHeight)||ya,s=Math.max(1,Math.min(i,Math.floor((n+.8)/o)+1));return String(s)}function j0(e){var a,c,l;const t=typeof e=="string"?Je.get(e):e;if(!t)return[];if(Array.isArray((a=t.runtime)==null?void 0:a.floorDirectory)&&t.runtime.floorDirectory.length>0)return t.runtime.floorDirectory;const n=t.def,i=Math.max(1,Math.min(12,Number(n.floors)||1)),o=!!n.hasRooftop,s=n.floorConfigs||{},r=[];for(let u=1;u<=i;u++){const f=String(u),d=s[f]||{};r.push({key:f,floorNumber:u,label:`${u}F`,type:d.type||"default",name:d.label||(d.type==="shop"||d.type==="cafe"?"店面空間":"標準空間"),hasPhotos:!!d.hasPhotos,isCustom:typeof d.customBuilder=="function",baseY:(u-1)*ya})}return o&&r.push({key:"RF",floorNumber:i+1,label:"RF 頂樓",type:"rooftop",name:"露天頂樓",hasPhotos:!!((c=s.RF)!=null&&c.hasPhotos),isCustom:typeof((l=s.RF)==null?void 0:l.customBuilder)=="function",baseY:i*ya}),r}function K0(e,t){var r,a;if(C.currentRoom==="world")return BM(e,t);const n=Je.get(C.currentRoom);if(!n)return"室內空間";const i=n.activeFloorY??C.player.y;if(xc(n,i))return`頂樓｜${n.def.name}・RF（頂樓）`;const o=((r=n.runtime)==null?void 0:r.floors)||n.def.floors||1,s=((a=n.runtime)==null?void 0:a.floorHeight)||ya;if(o>=2){const c=Math.max(1,Math.min(o,Math.floor((i+.8)/s)+1));return`室內｜${n.def.name}・${c}F / ${o}F`}return`室內｜${n.def.name}`}function o4(e=0){var c,l,u;if(C.currentRoom==="world")return null;const t=Je.get(C.currentRoom);if(!t)return null;const n=((c=t.runtime)==null?void 0:c.roomBounds)||{minX:-5.5,maxX:5.5,minZ:-4.5,maxZ:4.5},i=t.activeFloorY??e;if(xc(t,i))return{minX:n.minX-1.5,maxX:n.maxX+1.5,minZ:n.minZ-1.5,maxZ:n.maxZ+1.5,minY:i+1,maxY:t.runtime.rooftopY+8.5};const o=((l=t.runtime)==null?void 0:l.floorHeight)||ya,s=((u=t.runtime)==null?void 0:u.floors)||t.def.floors||1,a=(Math.max(0,Math.min(s-1,Math.floor((i+.8)/o)))+1)*o-.35;return{minX:n.minX,maxX:n.maxX,minZ:n.minZ,maxZ:n.maxZ,minY:Math.max(.75,i+.75),maxY:Math.max(i+1.5,a)}}function J0(e=0){var i,o,s;if(C.currentRoom==="world")return;const t=Je.get(C.currentRoom);if(!t)return;const n=t.activeFloorY??e;if((o=(i=t.runtime)==null?void 0:i.updateVisibility)==null||o.call(i,n),(s=t.scene)!=null&&s.background){const r=xc(t,n)?"#8ec5f0":"#2b2d42";t.scene.background.getHexString()!==r.slice(1)&&t.scene.background.set(r)}}function s4(e){if(typeof localStorage>"u")return[];try{const t=localStorage.getItem(`${N1}${e}`);if(!t)return[];const n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function D1(e){if(!(typeof localStorage>"u"||!e))try{const t=e.placedProps.map(n=>({floor:n.floor,type:n.type,x:n.x,z:n.z,rotY:n.rotY}));localStorage.setItem(`${N1}${e.id}`,JSON.stringify(t))}catch{}}function O1(e,t){var c,l;const n=j0(e),i=n.find(u=>u.key===String(t.floor).toUpperCase())||n[0],o=i?i.floorNumber-1:0,s=i?i.baseY:0,r=((l=(c=e.runtime)==null?void 0:c.floorGroups)==null?void 0:l[o])||e.scene,a=Sc(e.collisionWorld,()=>JM(t.type,{x:t.x,y:s,z:t.z,rotY:t.rotY??0,parent:r}));e.placedProps.push({floor:(i==null?void 0:i.key)||"1",type:a.meta.type,x:Math.round(t.x*100)/100,z:Math.round(t.z*100)/100,rotY:Math.round((t.rotY??0)*100)/100,group:a.group,parentGroup:r,collisionBox:a.collisionBox})}function r4(e){if(e.built)return;e.built=!0;const t=new Am;t.background=new At("#2b2d42"),t.add(new Fm("#fff8ec","#9e9282",1.08));const n=new zm("#fff2da",.85);n.position.set(8,18,10),t.add(n);const i=e.def.bounds||{minX:-6,maxX:6,minZ:-5,maxZ:5},o=R1(i);let s=null;typeof e.def.buildInterior=="function"&&(s=Sc(o,()=>e.def.buildInterior(t,e))),s!=null&&s.bounds&&(o.bounds=s.bounds),e.scene=t,e.collisionWorld=o,e.runtime=s||{};const r=s4(e.id);for(const a of r)O1(e,a);Ll==null||Ll(e)}function sr(e,{targetFloor:t=1}={}){var s,r;const n=Je.get(e);if(!n)return console.warn(`[rooms] 找不到室內房間：${e}`),!1;r4(n),C.dialog=null,C.activeInteraction=null,C.camera.override=null,C.camera.distance=5.2,C.camera.pitch=.24,C.camera.yaw=0,C.currentRoom=e,C1(n.collisionWorld),Sa&&n.scene.add(Sa);const i=typeof((s=n.runtime)==null?void 0:s.getFloorSpawn)=="function"?n.runtime.getFloorSpawn(t):((r=n.runtime)==null?void 0:r.spawn)||n.def.spawn||{x:0,y:0,z:3.5,yaw:Math.PI};n.activeFloorY=i.y??0,C.player.x=i.x,C.player.y=n.activeFloorY,C.player.z=i.z,C.player.yaw=i.yaw??Math.PI,C.player.vy=0,C.player.grounded=!0,J0(n.activeFloorY);const o=String(t).toUpperCase()==="RF"?"RF 頂樓":`${t}F`;return ns&&ns(`進入室內｜${n.def.name} ${o}`),!0}function a4(e){var o;if(C.currentRoom==="world")return!1;const t=Je.get(C.currentRoom);if(!t)return!1;const n=typeof((o=t.runtime)==null?void 0:o.getFloorSpawn)=="function"?t.runtime.getFloorSpawn(e):{x:0,y:0,z:2.5,yaw:Math.PI};C.dialog=null,C.activeInteraction=null,C.camera.override=null,t.activeFloorY=n.y??0,C.player.x=n.x,C.player.y=t.activeFloorY,C.player.z=n.z,C.player.yaw=n.yaw??Math.PI,C.player.vy=0,C.player.grounded=!0,J0(t.activeFloorY);const i=String(e).toUpperCase()==="RF"?"RF 頂樓":`${e}F`;return ns&&ns(`切換樓層｜${t.def.name} ${i}`),!0}function F1(e,{rotDeg:t=0}={}){var d;if(C.currentRoom==="world")return null;const n=Je.get(C.currentRoom);if(!n)return null;const i=C.player,o=((d=n.collisionWorld)==null?void 0:d.bounds)||{minX:-5,maxX:5,minZ:-4,maxZ:4},s=i.x+Math.sin(i.yaw)*2,r=i.z+Math.cos(i.yaw)*2,a=Math.max(o.minX+.6,Math.min(o.maxX-.6,s)),c=Math.max(o.minZ+.6,Math.min(o.maxZ-.6,r)),l=Mc(n,i.y),u=t*Math.PI/180;O1(n,{floor:l,type:e,x:a,z:c,rotY:u}),D1(n);const f=L1(e);return{floor:l,type:f.type,label:f.label,x:a,z:c}}function Q0(){var n,i;if(C.currentRoom==="world")return!1;const e=Je.get(C.currentRoom);if(!e||e.placedProps.length===0)return!1;const t=e.placedProps.pop();if((n=t.parentGroup)==null||n.remove(t.group),t.collisionBox&&((i=e.collisionWorld)!=null&&i.boxes)){const o=e.collisionWorld.boxes.indexOf(t.collisionBox);o!==-1&&e.collisionWorld.boxes.splice(o,1)}return D1(e),!0}function z1(){if(C.currentRoom==="world")return 0;const e=Je.get(C.currentRoom);if(!e)return 0;const t=e.placedProps.length;for(;e.placedProps.length>0;)Q0();return t}function l4(e=C.currentRoom){var t,n;return((n=(t=Je.get(e))==null?void 0:t.placedProps)==null?void 0:n.length)||0}function B1(e=C.currentRoom){const t=Je.get(e);if(!t||t.placedProps.length===0)return"";const n=t.placedProps.map(i=>({floor:i.floor==="RF"?"RF":`${i.floor}F`,type:i.type,x:Number(i.x.toFixed(1)),z:Number(i.z.toFixed(1)),rotDeg:Math.round((i.rotY*180/Math.PI+360)%360)}));return`"props": ${JSON.stringify(n,null,2)}`}function bo(){var i,o,s,r,a,c,l;if(C.currentRoom==="world")return!1;const e=Je.get(C.currentRoom);C.dialog=null,C.activeInteraction=null,C.camera.override=null,C.camera.distance=13.5,C.camera.pitch=.4,C.currentRoom="world",C1(yc()),Sa&&Xt.add(Sa);const t=(o=(i=e==null?void 0:e.def)==null?void 0:i.entrance)==null?void 0:o.pos,n=((s=e==null?void 0:e.def)==null?void 0:s.returnTo)||(t?{x:t[0],z:t[1],yaw:0}:{x:((a=(r=e==null?void 0:e.object)==null?void 0:r.position)==null?void 0:a[0])??0,z:(((l=(c=e==null?void 0:e.object)==null?void 0:c.position)==null?void 0:l[1])??0)+5,yaw:0});return C.player.x=n.x,C.player.y=Z0(n.x,n.z),C.player.z=n.z,C.player.yaw=n.yaw??0,C.player.vy=0,C.player.grounded=!0,ns&&ns("離開室內｜回到臺北市街道"),!0}function c4(e){var c,l,u;const t=Je.get(e);if(!t)return[];const n=t.activeFloorY??C.player.y,i=Mc(t,n),o=[],s=((c=t.runtime)==null?void 0:c.exit)||t.def.exit;s&&o.push({object:t.object,interaction:{id:"exit-room",label:((l=t.def.exit)==null?void 0:l.label)||"離開回到大樓門口",position:s.pos,radius:s.radius??2.1,onInteract:()=>bo()}});const r=f=>{f.floor&&String(f.floor).toUpperCase()!==i||f.minY!==void 0&&n<f.minY||f.maxY!==void 0&&n>f.maxY||o.push({object:t.object,interaction:f})};if(Array.isArray((u=t.runtime)==null?void 0:u.floorInteractions))for(const f of t.runtime.floorInteractions)r(f);if(Array.isArray(t.def.interactions))for(const f of t.def.interactions)r(f);const a=Nl==null?void 0:Nl(e,i);if(Array.isArray(a))for(const f of a)f!=null&&f.interaction&&o.push(f);return o}function ri(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),s={},r={},a=e[0].morphTargetsRelative,c=new pe;let l=0;for(let u=0;u<e.length;++u){const f=e[u];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.morphAttributes[h])}if(t){let h;if(n)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(n){let u=0;const f=[];for(let d=0;d<e.length;++d){const h=e[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=e[d].attributes.position.count}c.setIndex(f)}for(const u in s){const f=Kh(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let v=0;v<r[u].length;++v)h.push(r[u][v][d]);const g=Kh(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Kh(e){let t,n,i,o=-1,s=0;for(let l=0;l<e.length;++l){const u=e[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const r=new t(s),a=new hn(r,n,i);let c=0;for(let l=0;l<e.length;++l){const u=e[l];if(u.isInterleavedBufferAttribute){const f=c/n;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<n;g++){const v=u.getComponent(d,g);a.setComponent(d+f,g,v)}}else r.set(u.array,c);c+=u.count*n}return o!==void 0&&(a.gpuType=o),a}const u4=new he(.08,.11,5.4,8),f4=new te(1.5,.1,.1),d4=new te(.55,.14,.28),h4=new te(.36,.96,.28),xu=new he(.09,.09,.08,10),p4=new te(.28,.44,.22),m4=new ss(.52,1);let Ls=0,t0=-1,e0=null;function g4(e=0){if(!e0)return;const t=Math.max(0,Math.min(1,e));e0.emissiveIntensity=.28+t*1.15}const En={nsRed:new ye({color:"#e63946",gradientMap:_e,emissive:"#ff2e3b",emissiveIntensity:0}),nsYellow:new ye({color:"#f6c945",gradientMap:_e,emissive:"#ffd147",emissiveIntensity:0}),nsGreen:new ye({color:"#2ec486",gradientMap:_e,emissive:"#2ef29f",emissiveIntensity:.9}),ewRed:new ye({color:"#e63946",gradientMap:_e,emissive:"#ff2e3b",emissiveIntensity:.9}),ewYellow:new ye({color:"#f6c945",gradientMap:_e,emissive:"#ffd147",emissiveIntensity:0}),ewGreen:new ye({color:"#2ec486",gradientMap:_e,emissive:"#2ef29f",emissiveIntensity:0})};function Mu(e,t,n,{tileLength:i=12,receiveShadow:o=!0}={}){const s=[],r=[],a=[];for(const{a:u,b:f,width:d}of e){const h=f[0]-u[0],g=f[1]-u[1],v=Math.hypot(h,g);if(v<.05)continue;const m=-g/v*(d/2),p=h/v*(d/2),_=Math.max(.25,v/i),S=[u[0]+m,t,u[1]+p],y=[u[0]-m,t,u[1]-p],P=[f[0]-m,t,f[1]-p],E=[f[0]+m,t,f[1]+p];s.push(...S,...y,...P,...S,...P,...E);for(let A=0;A<6;A++)r.push(0,1,0);a.push(0,0,1,0,1,_,0,0,1,_,0,_)}if(s.length===0)return null;const c=new pe;c.setAttribute("position",new Zt(s,3)),c.setAttribute("normal",new Zt(r,3)),c.setAttribute("uv",new Zt(a,2));const l=new gt(c,n);return l.receiveShadow=o,l.castShadow=!1,l}function Ts(e,t,n,i){e.fillStyle="#f6f4ec",e.beginPath(),i<0?(e.moveTo(t,n-26),e.lineTo(t+15,n-6),e.lineTo(t+6,n-6),e.lineTo(t+6,n+26),e.lineTo(t-6,n+26),e.lineTo(t-6,n-6),e.lineTo(t-15,n-6)):(e.moveTo(t,n+26),e.lineTo(t+15,n+6),e.lineTo(t+6,n+6),e.lineTo(t+6,n-26),e.lineTo(t-6,n-26),e.lineTo(t-6,n+6),e.lineTo(t-15,n+6)),e.closePath(),e.fill()}function v4(){const e=Ut(512,512,(c,l,u)=>{c.fillStyle="#3a404d",c.fillRect(0,0,l,u),c.fillStyle="#424957";for(let f=0;f<10;f++)c.fillRect(f*71%(l-42),f*97%(u-32),36,22);c.fillStyle="#292e3a",c.fillRect(0,0,12,u),c.fillRect(l-12,0,12,u),c.fillStyle="#5f6878";for(let f=26;f<u;f+=128)c.fillRect(2,f,8,22),c.fillRect(l-10,f+48,8,22);c.fillStyle="#de433c",c.fillRect(12,0,9,u),c.fillRect(l-21,0,9,u),c.fillStyle="#f6f4ec",c.fillRect(23,0,8,u),c.fillRect(l-31,0,8,u),c.fillStyle="#f6f4ec";for(const f of[Math.round(l*.28),Math.round(l*.72)])for(let d=22;d<u;d+=128)c.fillRect(f-4,d,8,76);c.fillStyle="#2c323e",c.beginPath(),c.arc(Math.round(l*.37),Math.round(u*.16),9,0,Math.PI*2),c.fill(),c.strokeStyle="#5c6473",c.lineWidth=2,c.stroke(),Ts(c,Math.round(l*.175),Math.round(u*.26),-1),Ts(c,Math.round(l*.39),Math.round(u*.76),-1),Ts(c,Math.round(l*.61),Math.round(u*.26),1),Ts(c,Math.round(l*.825),Math.round(u*.76),1),c.fillStyle="#f6c940",c.fillRect(l/2-14,0,10,u),c.fillRect(l/2+4,0,10,u)},[1,1]),t=Ut(256,256,(c,l,u)=>{c.fillStyle="#434a58",c.fillRect(0,0,l,u),c.fillStyle="#4c5464",c.fillRect(42,48,30,22),c.fillRect(172,168,28,22),c.fillStyle="#2d3340",c.fillRect(0,0,7,u),c.fillRect(l-7,0,7,u),c.fillStyle="#de433c",c.fillRect(7,0,6,u),c.fillRect(l-13,0,6,u),c.fillStyle="#f6f4ec",c.fillRect(14,0,6,u),c.fillRect(l-20,0,6,u),Ts(c,Math.round(l*.28),Math.round(u*.5),-1),Ts(c,Math.round(l*.72),Math.round(u*.5),1),c.fillStyle="#f6c940",c.fillRect(l/2-9,0,6,u),c.fillRect(l/2+3,0,6,u)},[1,1]),n=Ut(256,256,(c,l,u)=>{c.fillStyle="#4e5665",c.fillRect(0,0,l,u),c.fillStyle="#576071",c.fillRect(88,36,36,26),c.fillRect(142,164,34,24),c.fillStyle="#3b9a62",c.fillRect(0,0,40,u),c.fillStyle="#f6f4ec",c.fillRect(40,0,6,u),c.fillRect(17,68,6,18),c.beginPath(),c.arc(20,60,4.5,0,Math.PI*2),c.fill(),c.fillStyle="#2d3340",c.fillRect(l-5,0,5,u),c.fillStyle="#de433c",c.fillRect(l-13,0,8,u),c.fillStyle="#d3d9e3",c.fillRect(l/2+8,20,4,72),c.fillRect(l/2+8,148,4,72)},[1,1]),i=Ut(128,128,(c,l,u)=>{c.fillStyle="#e2d5bf",c.fillRect(0,0,l,u),c.strokeStyle="#c0b095",c.lineWidth=4;for(let f=0;f<=128;f+=32)c.beginPath(),c.moveTo(f,0),c.lineTo(f,u),c.stroke(),c.beginPath(),c.moveTo(0,f),c.lineTo(l,f),c.stroke();c.fillStyle="#ecc448",c.fillRect(l/2-8,0,16,u),c.fillStyle="#d1a42a";for(let f=8;f<u;f+=16)c.fillRect(l/2-4,f,8,6)},[1,1]),o=Ut(256,128,(c,l,u)=>{c.fillStyle="#e4d8c3",c.fillRect(0,0,l,u),c.strokeStyle="#c2b399",c.lineWidth=3;for(let f=0;f<=u;f+=32){c.beginPath(),c.moveTo(0,f),c.lineTo(l,f),c.stroke();const d=Math.floor(f/32)%2*20;for(let h=d;h<=l;h+=40)c.beginPath(),c.moveTo(h,f),c.lineTo(h,Math.min(u,f+32)),c.stroke()}c.fillStyle="#8b93a2",c.fillRect(0,0,38,u),c.fillStyle="#a4acb9",c.fillRect(4,0,28,u),c.strokeStyle="#68707e",c.lineWidth=3;for(let f=0;f<=u;f+=64)c.beginPath(),c.moveTo(0,f),c.lineTo(38,f),c.stroke();c.fillStyle="#ecc448",c.fillRect(72,0,22,u),c.fillStyle="#cf9e24";for(let f=8;f<u;f+=16)c.fillRect(77,f,5,5),c.fillRect(85,f,5,5)},[1,1]),s=Ut(128,64,(c,l,u)=>{c.fillStyle="#9aa2af",c.fillRect(0,0,l,u),c.fillStyle="#7e8694",c.fillRect(0,u-14,l,14),c.fillStyle="#626a78";for(let f=0;f<l;f+=32)c.fillRect(f,0,3,u)},[1,1]),r=new ye({map:o,gradientMap:_e}),a=new ye({map:s,gradientMap:_e});return{major:new ye({map:e,gradientMap:_e}),tertiary:new ye({map:t,gradientMap:_e}),alley:new ye({map:n,gradientMap:_e}),sidewalk:new ye({map:i,gradientMap:_e}),sidewalkTop:r,sidewalkCurb:a,sidewalkBorder:r}}function _4(){const e=Ut(256,256,(n,i,o)=>{n.clearRect(0,0,i,o),n.strokeStyle="#f5c842",n.lineWidth=12,n.strokeRect(10,10,i-20,o-20),n.save(),n.beginPath(),n.rect(14,14,i-28,o-28),n.clip(),n.lineWidth=8;for(let s=-i;s<i*2;s+=44)n.beginPath(),n.moveTo(s,0),n.lineTo(s+o,o),n.stroke(),n.beginPath(),n.moveTo(s+o,0),n.lineTo(s,o),n.stroke();n.restore()},[1,1]);return{mat:new ye({map:e,gradientMap:_e,transparent:!0,alphaTest:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),tex:e}}function y4(e,{curbHeight:t=.08,sidewalkWidth:n=2.1,topMat:i,curbMat:o,intersections:s=[]}={}){const r=[],a=[],c=[],l=[],u=[],f=[],d=[],h=[],g=[],v=(y,P,E,A,R,M,x,T,N=1,U=1,F=0,k=0)=>{y.push(...A,...R,...M,...A,...M,...x);for(let z=0;z<6;z++)P.push(T[0],T[1],T[2]);E.push(F,k,N,k,N,U,F,k,N,U,F,U)},m=(y,P,E)=>{for(const A of s)if(Math.hypot(y-A.x,P-A.z)<A.radius+3.5)return Math.max(E,A.radius*.55);return E};for(const{a:y,b:P,width:E}of e){const A=P[0]-y[0],R=P[1]-y[1],M=Math.hypot(A,R);if(M<3.5)continue;const x=A/M,T=R/M,N=m(y[0],y[1],M>9?.6:.1),U=m(P[0],P[1],M>9?.6:.1),F=M-N-U;if(F<2.2)continue;const k=y[0]+x*N,z=y[1]+T*N,Y=P[0]-x*U,H=P[1]-T*U,q=-T,nt=x,it=E/2,St=it+n,Lt=it+.08,G=Math.max(.4,F/4.2),K=.004;for(const dt of[1,-1]){const j=q*dt,pt=nt*dt,Mt=[k+j*it,t,z+pt*it],Rt=[k+j*St,t,z+pt*St],qt=[Y+j*it,t,H+pt*it],Z=[Y+j*St,t,H+pt*St];dt===1?v(r,a,c,Mt,Rt,Z,qt,[0,1,0],1,G):v(r,a,c,Mt,qt,Z,Rt,[0,1,0],1,G);const lt=[Mt[0],K,Mt[2]],O=[qt[0],K,qt[2]],vt=[Rt[0],K,Rt[2]],ct=[Z[0],K,Z[2]];dt===1?(v(l,u,f,lt,Mt,qt,O,[-j,0,-pt],1,G),v(l,u,f,Rt,vt,ct,Z,[j,0,pt],1,G)):(v(l,u,f,lt,O,qt,Mt,[-j,0,-pt],1,G),v(l,u,f,Rt,Z,ct,vt,[j,0,pt],1,G));const Tt=[Mt[0],t+.002,Mt[2]],_t=[qt[0],t+.002,qt[2]],$t=[k+j*Lt,t+.002,z+pt*Lt],It=[Y+j*Lt,t+.002,H+pt*Lt];dt===1?v(d,h,g,Tt,$t,It,_t,[0,1,0],1,G):v(d,h,g,Tt,_t,It,$t,[0,1,0],1,G)}}const p=new at,_=[],S=[];if(r.length>0){const y=new pe;y.setAttribute("position",new Zt(r,3)),y.setAttribute("normal",new Zt(a,3)),y.setAttribute("uv",new Zt(c,2));const P=new gt(y,i);P.receiveShadow=!0,P.castShadow=!1,p.add(P),_.push(y)}if(l.length>0){const y=new pe;y.setAttribute("position",new Zt(l,3)),y.setAttribute("normal",new Zt(u,3)),y.setAttribute("uv",new Zt(f,2));const P=new gt(y,o);P.receiveShadow=!0,P.castShadow=!1,p.add(P),_.push(y)}if(d.length>0){const y=new pe;y.setAttribute("position",new Zt(d,3)),y.setAttribute("normal",new Zt(h,3)),y.setAttribute("uv",new Zt(g,2));const P=Pt({color:"#2a2c4a"}),E=new gt(y,P);E.receiveShadow=!1,p.add(E),_.push(y),S.push(P)}return{group:p,geometries:_,materials:S}}function S4(e,{spacing:t=28,curbHeight:n=.08,intersections:i=[]}={}){const o=[],s=[],r=[],a=f=>{const d=f.index?f.toNonIndexed():f;if(!d.attributes.uv){const h=d.attributes.position.count;d.setAttribute("uv",new Zt(new Float32Array(h*2),2))}return d.attributes.normal||d.computeVertexNormals(),d};for(const{a:f,b:d,width:h}of e){if(h<11)continue;const g=d[0]-f[0],v=d[1]-f[1],m=Math.hypot(g,v);if(m<t*.7)continue;const p=g/m,_=v/m,S=-_,y=p,P=h/2+.36;for(let E=14;E<=m-14;E+=t){const A=f[0]+p*E,R=f[1]+_*E;if(!i.some(M=>Math.hypot(A-M.x,R-M.z)<19))for(const M of[1,-1]){const x=A+S*M*P,T=R+y*M*P;if(r.some(F=>Math.hypot(x-F[0],T-F[1])<8))continue;r.push([x,T]);const N=a(new he(.065,.075,.66,8));N.translate(x,n+.33,T),o.push(N);const U=a(new he(.072,.072,.11,8));U.translate(x,n+.56,T),s.push(U)}}}const c=new at,l=[],u=[];if(o.length>0){const f=ri(o,!1);for(const d of o)d.dispose();if(f){const d=Ht("#3b4252"),h=new gt(f,d);h.castShadow=!0,h.receiveShadow=!0,c.add(h),l.push(f),u.push(d)}}if(s.length>0){const f=ri(s,!1);for(const d of s)d.dispose();if(f){const d=Ht("#f5c842"),h=new gt(f,d);h.castShadow=!1,c.add(h),l.push(f),u.push(d)}}return{group:c,geometries:l,materials:u}}function b4(){const e=Ut(256,96,(n,i,o)=>{n.clearRect(0,0,i,o),n.fillStyle="#f6f4ec",n.fillRect(4,o-10,i-8,6);const s=8,r=i/s;for(let a=0;a<s;a++)n.fillRect(a*r+4,6,r*.56,o-22)},[1,1]);return{mat:new ye({map:e,gradientMap:_e,transparent:!0,alphaTest:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),tex:e}}let wu=null;function $r(e,t,n,i,o,s,r=null,a=.021){wu||(wu=b4().mat);const c=kt(n,i,wu,e,a,t,s);return c.rotation.z=o,c.receiveShadow=!1,r!=null&&r.geometries&&r.geometries.push(c.geometry),c}function Dr(e,t,n,i,o,{withTrees:s=!0}={}){const r=t[0]-e[0],a=t[1]-e[1],c=Math.hypot(r,a);if(c<4)return;const l=(e[0]+t[0])/2,u=(e[1]+t[1])/2,f=Math.atan2(r,a),d=new at;d.position.set(l,0,u),d.rotation.y=f,o.add(d),b(0,.09,0,n,.18,c,i,.015,d),b(0,.21,0,Math.max(.6,n-.3),.08,Math.max(1,c-.4),"#76b852",.01,d);const h=Math.sin(f),g=Math.cos(f),v=(p,_)=>[l+p*g+_*h,u-p*h+_*g];if(s){const _=Math.max(1,Math.floor((c-8)/26)+1);for(let S=0;S<_;S++){const y=_===1?0:-c/2+6+S*(c-12)/Math.max(1,_-1),[P,E]=v(0,y);Ne(P,E,.72,o)}}const m=Math.max(1,Math.floor(c/14));for(let p=0;p<m;p++){const _=-c/2+3.5+(p+.5)*Math.max(2,c-7)/m;W(m4,"#5cb150",0,.42,_,{out:.015,parent:d}).scale.set(.68,.48,.68)}}function Io(e,t,n,i,o){const s=new at;s.position.set(e,0,t),s.rotation.y=n,i.add(s),W(u4,"#3f3a36",0,2.7,0,{out:.012,parent:s}),W(f4,"#4d4843",.68,5.25,0,{out:.01,parent:s}),W(d4,"#2a2c4a",1.32,5.15,0,{out:.01,parent:s}),b(1.32,5.06,0,.42,.06,.22,o,0,s),pn(e,t,.14)}function Jh(e,t,n,i,o){const s=new at;s.position.set(e,0,t),s.rotation.y=n,o.add(s),b(0,2.4,0,.22,4.8,.22,"#3b3d48",.015,s),b(1.8,4.68,0,3.6,.16,.16,"#3b3d48",.012,s),W(h4,"#232a4d",2.6,4.65,.16,{out:.012,parent:s});const r=i?En.nsRed:En.ewRed,a=i?En.nsYellow:En.ewYellow,c=i?En.nsGreen:En.ewGreen,l=W(xu,r,2.6,4.94,.29,{parent:s});l.rotation.x=Math.PI/2;const u=W(xu,a,2.6,4.65,.29,{parent:s});u.rotation.x=Math.PI/2;const f=W(xu,c,2.6,4.36,.29,{parent:s});f.rotation.x=Math.PI/2,W(p4,"#232a4d",.22,2.45,.14,{out:.01,parent:s});const d=i?En.nsGreen:En.ewGreen;b(.22,2.45,.26,.16,.28,.04,d,0,s),pn(e,t,.18)}const k1=[{name:"新生南路 × 忠孝東路",x:-221,z:-304,w:14,d:14},{name:"新生南路 × 濟南路",x:-224,z:-70,w:12,d:9},{name:"新生南路 × 仁愛路",x:-227,z:152,w:13,d:16},{name:"建國南路 × 忠孝東路",x:205,z:-244,w:15,d:13},{name:"建國南路 × 濟南路",x:266,z:-65,w:14,d:9},{name:"建國南路 × 仁愛路",x:286,z:164,w:14,d:15}];function x4(e=Xt){Ls=0,t0=-1;const t=new at;t.name="street-furniture",e.add(t);const n=Ut(128,64,(d,h,g)=>{d.fillStyle="#f0c94a",d.fillRect(0,0,h,g),d.fillStyle="#2a2c4a";for(let v=-32;v<h+32;v+=48)d.beginPath(),d.moveTo(v,0),d.lineTo(v+24,0),d.lineTo(v+4,g),d.lineTo(v-20,g),d.closePath(),d.fill()},[12,1]),i=new ye({map:n,gradientMap:_e}),o=Ht("#fff6dc",{emissive:"#ffe082",emissiveIntensity:.4});e0=o;const s=d=>-223.8-d/360*5.2,r=[[-350,-324],[-280,-198],[-166,-138],[-110,-88],[-50,18],[50,122],[182,232],[296,344]];for(const[d,h]of r)Dr([s(d),d],[s(h),h],1.8,i,t);const a=d=>-271.5+d/200*32,c=[[-196,-162],[-132,-52],[-22,54],[82,162]];for(const[d,h]of c)Dr([d,a(d)],[h,a(h)],2,i,t);const l=[[252,344],[376,430]];for(const[d,h]of l)Dr([d,-236.5],[h,-235.5],2,i,t);const u=[[-196,-174],[-146,-34],[-6,72],[102,244]];for(const[d,h]of u){const g=158+d/400*4;Dr([d,g],[h,g],2,i,t,{withTrees:!0})}const f=[[-345,-276],[-208,-144],[-42,30],[192,286]];for(const[d,h]of f){const g=v=>v<-100?228+(v+250)*.14:284+Math.sin(v*.01)*4;Dr([g(d),d],[g(h),h],2.2,i,t)}for(let d=-320;d<=320;d+=44){if(Math.abs(d+304)<16||Math.abs(d+70)<16||Math.abs(d-152)<20)continue;const h=s(d);Io(h-12.2,d,0,t,o),Io(h+12.2,d,Math.PI,t,o)}for(let d=-180;d<=410;d+=46){if(Math.abs(d-205)<35)continue;const h=d<190?a(d):-236;Io(d,h-14.5,-Math.PI/2,t,o),Io(d,h+14.5,Math.PI/2,t,o)}for(let d=-185;d<=250;d+=48){if(Math.abs(d-16)<14)continue;const h=-67+d/300*2.5;Io(d,h-6.2,-Math.PI/2,t,o)}for(let d=-180;d<=380;d+=50){if(Math.abs(d-285)<30)continue;const h=158+d/400*4;Io(d,h-24,-Math.PI/2,t,o),Io(d,h+24,Math.PI/2,t,o)}for(const d of k1)$r(d.x,d.z-d.d-2.5,d.w*1.4,3.2,0,t),$r(d.x,d.z+d.d+2.5,d.w*1.4,3.2,0,t),$r(d.x-d.w-2.5,d.z,d.d*1.4,3.2,Math.PI/2,t),$r(d.x+d.w+2.5,d.z,d.d*1.4,3.2,Math.PI/2,t),Jh(d.x-d.w+1.5,d.z-d.d+1.5,0,!0,t),Jh(d.x+d.w-1.5,d.z+d.d-1.5,Math.PI/2,!1,t);return G1(0),t}function G1(e=0){Ls=(Ls+e)%24;let t=0;Ls>=22?t=3:Ls>=12?t=2:Ls>=10&&(t=1),t!==t0&&(t0=t,En.nsGreen.emissiveIntensity=t===0?.95:.05,En.nsYellow.emissiveIntensity=t===1?.95:.05,En.nsRed.emissiveIntensity=t>=2?.95:.05,En.ewRed.emissiveIntensity=t<=1?.95:.05,En.ewGreen.emissiveIntensity=t===2?.95:.05,En.ewYellow.emissiveIntensity=t===3?.95:.05)}const Yl=[[-120,-470],[190,-455],[445,-405],[475,-245],[475,-55],[445,285],[390,495],[310,745],[215,1020],[75,1255],[-70,1510],[-155,1785],[-245,1755],[-305,1585],[-415,1410],[-525,1280],[-580,1040],[-610,880],[-570,680],[-560,460],[-495,260],[-475,85],[-465,-90],[-475,-230],[-480,-335],[-430,-405],[-305,-450]],H1=[{id:"taipei-minhui",name:"台北・民輝公園",x:0,z:0,kind:"spawn"},{id:"keelung",name:"基隆",x:165,z:-420,kind:"city"},{id:"yilan",name:"宜蘭",x:420,z:-120,kind:"city"},{id:"taoyuan",name:"桃園",x:-370,z:-310,kind:"city"},{id:"hsinchu",name:"新竹",x:-435,z:-195,kind:"city"},{id:"taichung",name:"台中",x:-395,z:160,kind:"city"},{id:"hualien",name:"花蓮",x:340,z:480,kind:"city"},{id:"tainan",name:"台南",x:-510,z:980,kind:"city"},{id:"kaohsiung",name:"高雄",x:-465,z:1250,kind:"city"},{id:"taitung",name:"台東",x:35,z:1220,kind:"city"},{id:"kenting",name:"墾丁",x:-185,z:1720,kind:"city"}],M4=[[-90,-445,58],[30,-455,65],[140,-430,52],[485,-180,62],[485,60,70],[460,310,65],[80,480,88],[-40,580,96],[120,690,92],[-85,790,108],[40,920,90],[-60,1080,84],[-20,1260,78],[-95,1450,68]];function wc(e,t,n){let i=!1;for(let o=0,s=n.length-1;o<n.length;s=o++){const r=n[o][0],a=n[o][1],c=n[s][0],l=n[s][1];a>t!=l>t&&e<(c-r)*(t-a)/(l-a+1e-12)+r&&(i=!i)}return i}function w4(e,t){return wc(e,t,Yl)?t<50?"台灣・北部":t<680?e>120?"台灣・東部":"台灣・中部":t<1420?e>0?"台灣・花東縱谷":"台灣・南部":"台灣・恆春半島":"台灣周邊海域"}const T4="modulepreload",E4=function(e,t){return new URL(e,t).href},Qh={},Gn=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){let r=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=r(n.map(u=>{if(u=E4(u,i),u in Qh)return;Qh[u]=!0;const f=u.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===u&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":T4,f||(g.as="script"),g.crossOrigin="",g.href=u,l&&g.setAttribute("nonce",l),document.head.appendChild(g),f)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},pi=5.6,oo=3.55,Es=2.4,ql={"7-eleven":{label:"7-ELEVEN",stripeColors:["#f47920","#008060","#ee1c25"],roofColor:"#f5f2ea",bodyColor:"#fbf8f1",trimColor:"#008060",tagLine:"CITY CAFE・ATM・微波鮮食 24H"},familymart:{label:"全家 FamilyMart",stripeColors:["#009944","#ffffff","#008cd6"],roofColor:"#f4f8f5",bodyColor:"#f8fbf9",trimColor:"#008cd6",tagLine:"Let's Café・Fami!ce 霜淇淋・網購取貨"},hilife:{label:"萊爾富 Hi-Life",stripeColors:["#d71920","#f7f5f0","#b5151b"],roofColor:"#faf5f4",bodyColor:"#fcf9f7",trimColor:"#d71920",tagLine:"Hi Café・Life-ET・24H 便利服務"},okmart:{label:"OKmart",stripeColors:["#e50012","#6f747e","#e50012"],roofColor:"#f6f6f7",bodyColor:"#fafafb",trimColor:"#e50012",tagLine:"OK Café・哈燒炸雞・24H 超商"},other:{label:"便利商店",stripeColors:["#2fc4ae","#fffaef","#1f3c8f"],roofColor:"#f5f4ee",bodyColor:"#faf8f2",trimColor:"#1f3c8f",tagLine:"24H 生活便利站・飲料零食・包裹代收"}};function A4(e,t,n,i){if(i==="7-eleven"){e.fillStyle="#ffffff",e.fillRect(0,0,t,n),e.fillStyle="#f47920",e.fillRect(0,10,t,26),e.fillStyle="#008060",e.fillRect(0,44,t,40),e.fillStyle="#ee1c25",e.fillRect(0,92,t,24),e.fillStyle="#ffffff",e.fillRect(t/2-150,14,300,98),e.strokeStyle="#2a2c4a",e.lineWidth=4,e.strokeRect(t/2-150,14,300,98),e.fillStyle="#f47920",e.font='900 66px "M PLUS Rounded 1c", sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText("7",t/2-130,66),e.fillStyle="#008060",e.font='900 38px "Noto Sans TC", sans-serif',e.fillText("ELEVEN",t/2-78,64),e.fillStyle="#ee1c25",e.fillRect(t/2-80,86,198,7),e.fillStyle="#ffffff",e.font='900 22px "Noto Sans TC", sans-serif',e.textAlign="center",e.fillText("24H",48,64),e.fillText("CITY CAFE",t-76,64);return}if(i==="familymart"){e.fillStyle="#ffffff",e.fillRect(0,0,t,n),e.fillStyle="#009944",e.fillRect(0,0,t,34),e.fillStyle="#008cd6",e.fillRect(0,n-32,t,32),e.fillStyle="#008cd6",e.font='900 44px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("FamilyMart 全家",t/2,n/2+2);return}if(i==="hilife"){e.fillStyle="#d71920",e.fillRect(0,0,t,n),e.fillStyle="#ffffff",e.fillRect(10,14,t-20,n-28),e.fillStyle="#d71920",e.fillRect(26,28,70,72),e.fillStyle="#ffffff",e.font='900 36px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("Hi",61,66),e.fillStyle="#d71920",e.font='900 42px "Noto Sans TC", sans-serif',e.textAlign="left",e.fillText("Hi-Life 萊爾富",114,n/2+2);return}if(i==="okmart"){e.fillStyle="#5c6270",e.fillRect(0,0,t,n),e.fillStyle="#ffffff",e.fillRect(0,18,t,n-36),e.fillStyle="#e50012",e.beginPath(),e.arc(82,n/2,38,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.font='900 32px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("OK",82,n/2+2),e.fillStyle="#e50012",e.font='900 44px "Noto Sans TC", sans-serif',e.textAlign="left",e.fillText("OKmart 超商",138,n/2+2);return}e.fillStyle="#1f3c8f",e.fillRect(0,0,t,n),e.fillStyle="#2fc4ae",e.fillRect(0,n-20,t,20),e.fillStyle="#ffffff",e.font='900 44px "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("24H 便利商店",t/2,n/2-4)}function R4(e,t,n,i){if(e.fillStyle="#ffffff",e.fillRect(0,0,t,n),e.strokeStyle="#2a2c4a",e.lineWidth=6,e.strokeRect(3,3,t-6,n-6),i==="7-eleven"){e.fillStyle="#f47920",e.fillRect(6,12,t-12,26),e.fillStyle="#008060",e.fillRect(6,44,t-12,68),e.fillStyle="#ee1c25",e.fillRect(6,118,t-12,24),e.fillStyle="#ffffff",e.fillRect(20,32,t-40,86),e.fillStyle="#f47920",e.font='900 54px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("7-11",t/2,76),e.fillStyle="#232a4d",e.font='900 24px "Noto Sans TC", sans-serif',e.fillText("OPEN 24H",t/2,166);return}const o=ql[i]||ql.other;e.fillStyle=o.stripeColors[0],e.fillRect(6,6,t-12,42),e.fillStyle=o.stripeColors[2],e.fillRect(6,n-42,t-12,36),e.fillStyle="#232a4d",e.font='900 28px "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(o.label.split(" ")[0],t/2,n/2-4),e.font='900 20px "Noto Sans TC", sans-serif',e.fillText("24H",t/2,n-24)}function C4(e){const t=new Map,n=Ht("#353b4a"),i=Pt({color:"#fff2cf",transparent:!0,opacity:.72}),o=Pt({color:"#ffe9b8"}),s=Ht("#7e8494"),r=Ht("#ffb627"),a=Ht("#56b89e"),c=Ht("#3f6bb8"),l=new yi({color:"#2a2c4a"});e.materials.push(n,i,o,s,r,a,c,l);function u(d,h,g,v,m,p,_,S){const y=b(m,p,_,h,g,v,S,0,d);return e.geometries.push(y.geometry),e.materials.push(y.material),y}function f(d){const h=ql[d]?d:"other";if(t.has(h))return t.get(h);const g=Ut(512,128,(A,R,M)=>A4(A,R,M,h)),v=Ut(160,192,(A,R,M)=>R4(A,R,M,h)),m=Pt({map:g}),p=Pt({map:v});p.side=Un,e.textures.push(g,v),e.materials.push(m,p);const _=ql[h],S=Ht(_.bodyColor),y=Ht(_.roofColor),P=Ht(_.trimColor);e.materials.push(S,y,P);const E={key:h,meta:_,fasciaMat:m,bladeMat:p,bodyMat:S,roofMat:y,trimMat:P};return t.set(h,E),E}return{getBrandAssets:f,addTrackedBlock:u,doorMat:n,glassMat:i,interiorBackMat:o,shelfMat:s,goodsMatA:r,goodsMatB:a,atmMat:c}}function P4(e,t,n,i){const o=t.getBrandAssets(e.brand),s=new at;s.position.set(e.x,0,e.z),s.rotation.y=e.yaw||0,n.add(s),t.addTrackedBlock(s,pi,oo,Es,0,oo/2,0,o.meta.bodyColor),t.addTrackedBlock(s,pi+.24,.24,Es+.34,0,oo+.08,.08,o.meta.roofColor);const r=Es/2+.02,a=ht(pi-.65,2.05,t.interiorBackMat,0,1.15,r-.01,0,0,s),c=ht(pi-.55,2.15,t.glassMat,0,1.18,r+.04,0,0,s);i.geometries.push(a.geometry,c.geometry);for(const T of[-1.8,-.95,1.55]){const N=new gt(new te(.68,1.25,.1),t.shelfMat);N.position.set(T,.9,r+.01),s.add(N),i.geometries.push(N.geometry)}const l=new gt(new te(1.3,.72,.14),t.goodsMatA);l.position.set(-1.35,.52,r+.02);const u=new gt(new te(.9,1.45,.12),t.goodsMatB);u.position.set(1.85,.98,r+.02),s.add(l,u),i.geometries.push(l.geometry,u.geometry);const f=new gt(new te(1.58,2.2,.12),t.doorMat);f.position.set(.15,1.12,r+.02);const d=new gt(new te(1.7,.04,.75),o.trimMat);d.position.set(.15,.02,r+.42),s.add(f,d),i.geometries.push(f.geometry,d.geometry),t.addTrackedBlock(s,pi+.18,.95,.24,0,oo-.48,r+.08,"#ffffff");const h=ht(pi+.06,.88,o.fasciaMat,0,oo-.48,r+.22,0,0,s);i.geometries.push(h.geometry);const g=new gt(new te(.08,.14,.48),t.doorMat);g.position.set(pi/2+.2,oo-.55,r-.15);const v=ht(.76,.92,o.bladeMat,pi/2+.58,oo-.58,r+.05,0,Math.PI/2,s);s.add(g),i.geometries.push(g.geometry,v.geometry);const m=new gt(new te(.62,1.55,.25),t.atmMat);m.position.set(-pi/2+.46,.85,r+.08),s.add(m),i.geometries.push(m.geometry);const p=Math.cos(e.yaw||0),_=Math.sin(e.yaw||0),S=pi/2,y=Es/2,P=(T,N)=>e.x+T*p+N*_,E=(T,N)=>e.z-T*_+N*p,A=[P(-S,-y),P(S,-y),P(-S,y),P(S,y)],R=[E(-S,-y),E(S,-y),E(-S,y),E(S,y)];Me(Math.min(...A),Math.max(...A),Math.min(...R),Math.max(...R),{maxY:oo});const M=Math.round((e.x+_*(Es/2+2.1))*100)/100,x=Math.round((e.z+p*(Es/2+2.1))*100)/100;return{id:`conv-${e.id}`,brand:o.key,brandLabel:o.meta.label,name:e.name||o.meta.label,branch:e.branch||"",tagLine:o.meta.tagLine,position:[M,x],radius:3.6}}function I4(e,t,n){if(!Array.isArray(e)||e.length===0)return[];const i=C4(n),o=[];for(const s of e)o.push(P4(s,i,t,n));return o}const V1=new Set([772602547,1509745616,1540952393]);let Tu=null;function L4(){return Tu||(Tu=v4()),Tu}let Or=null;function N4(e){if(!Or){const t=(n,i,o)=>Ut(128,128,(s,r,a)=>{s.fillStyle=n,s.fillRect(0,0,r,a),s.fillStyle="rgba(42, 44, 74, 0.14)",s.fillRect(0,a-8,r,6);for(const c of[14,72])s.fillStyle=i,s.fillRect(c,18,42,68),s.fillStyle="rgba(255, 255, 255, 0.25)",s.fillRect(c+4,22,14,58),s.fillStyle=o,s.fillRect(c-2,86,46,7)},[.32,.32]);Or={residential:t("#ffffff","#6388a6","#bfb7a6"),commercial:t("#ffffff","#4b7fa8","#68768c"),school:t("#ffffff","#5e9678","#bfa98a")}}return e==="commercial"||e==="station"||e==="shop"?Or.commercial:e==="school"||e==="public"?Or.school:Or.residential}let Eu=null,tp=null,ep=null;function U4(){if(!Eu){const e=Ut(128,128,(i,o,s)=>{i.fillStyle="#58b4e3",i.fillRect(0,0,o,s),i.fillStyle="#7fc9ee",i.fillRect(14,18,22,6),i.fillRect(68,52,26,6),i.fillRect(28,96,20,6),i.fillStyle="rgba(255,255,255,0.45)",i.fillRect(10,0,5,s),i.fillRect(o-15,0,5,s)},[1,1]),t=Ut(64,64,(i,o,s)=>{i.fillStyle="#a9a295",i.fillRect(0,0,o,s),i.fillStyle="#979082",i.fillRect(4,10,24,18),i.fillRect(36,36,22,18)},[1,1]),n=Ut(128,128,(i,o,s)=>{i.fillStyle="#c9bfae",i.fillRect(0,0,o,s),i.fillStyle="#7f654a",i.fillRect(0,0,10,s),i.fillRect(o-10,0,10,s),i.fillStyle="rgba(42, 44, 74, 0.14)";for(let r=0;r<s;r+=24)i.fillRect(10,r,o-20,3)},[1,1]);Eu=new ye({map:e,gradientMap:_e}),tp=new ye({map:t,gradientMap:_e}),ep=new ye({map:n,gradientMap:_e})}return{waterMat:Eu,bankMat:tp,bridgeDeckMat:ep}}const np={station:["#cf856b","#e2d7c5"],public:["#cf856b","#e5ded0"],school:["#e6d2b5","#d6b896"],commercial:["#bcccd6","#f2eadc"],shop:["#f2eadc","#e6d6be"],residential:["#ece6d8","#e3dcd0","#d8d1c4","#f1ede3"]};function Au(e){const t=new pr;t.moveTo(e[0][0],-e[0][1]);for(let n=1;n<e.length;n++)t.lineTo(e[n][0],-e[n][1]);return t.closePath(),t}function fo(e,{keepUv:t=!1}={}){const n=e.index?e.toNonIndexed():e;if(!t&&n.attributes.uv&&n.deleteAttribute("uv"),t&&!n.attributes.uv){const i=n.attributes.position.count;n.setAttribute("uv",new Zt(new Float32Array(i*2),2))}return n.attributes.normal||n.computeVertexNormals(),n}function D4(e,t,n,i,o,s){const r=new at;r.position.set(t,0,n),b(0,1.75,0,.14,3.5,.14,"#7d8691",.015,r);const a=Ut(360,100,(u,f,d)=>{u.fillStyle=i,u.fillRect(4,4,f-8,d-8),u.strokeStyle="#f8f6ee",u.lineWidth=5,u.strokeRect(9,9,f-18,d-18),u.font='900 36px "Noto Sans TC", sans-serif',u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.fillText(e,f/2,d/2+1)}),c=Pt({map:a});c.side=Un;const l=ht(3.1,.86,c,0,3.22,0,0,0,r);s.textures.push(a),s.materials.push(c),s.geometries.push(l.geometry),pn(t,n,.15),o.add(r)}function O4(e,t,n,i){const o=new Map,s=(l,u,f,d,h,g)=>{const v=`${Math.round(l/3)*3},${Math.round(u/3)*3}`;let m=o.get(v);m||(m={x:l,z:u,arms:[]},o.set(v,m)),m.arms.some(_=>_.ux*f+_.uz*d>.88)||m.arms.push({ux:f,uz:d,width:h,segLen:g})};for(const l of e)if(!(l.isBridge||l.width<8.5))for(let u=0;u<l.points.length-1;u++){const f=l.points[u],d=l.points[u+1],h=d[0]-f[0],g=d[1]-f[1],v=Math.hypot(h,g);if(v<10)continue;const m=h/v,p=g/v;s(f[0],f[1],m,p,l.width,v),s(d[0],d[1],-m,-p,l.width,v)}const r=_4();n.materials.push(r.mat),n.textures.push(r.tex);const a=Ht("#3a404d");n.materials.push(a);const c=[];for(const l of o.values()){if(l.arms.length<3||c.some(g=>Math.hypot(l.x-g.x,l.z-g.z)<24))continue;const u=Math.max(...l.arms.map(g=>g.width)),f=Math.min(Math.max(u*1.15,11.5),18);c.push({x:l.x,z:l.z,radius:f*.55});const d=kt(f,f,a,l.x,.0156,l.z,t);if(d.rotation.z=Math.atan2(l.arms[0].ux,l.arms[0].uz),n.geometries.push(d.geometry),l.arms.length>=4&&u>=11){const g=kt(u*.85,u*.85,r.mat,l.x,.0168,l.z,t);g.rotation.z=Math.atan2(l.arms[0].ux,l.arms[0].uz),g.receiveShadow=!1,n.geometries.push(g.geometry)}if(!(i==="daan"&&k1.some(g=>Math.hypot(l.x-g.x,l.z-g.z)<34)))for(const g of l.arms.slice(0,4)){if(g.segLen<12)continue;const v=Math.min(Math.max(g.width*.65,6.2),11.2),m=l.x+g.ux*v,p=l.z+g.uz*v,_=Math.atan2(g.ux,g.uz);$r(m,p,g.width*.94,3,_,t,n,.02)}}return c}function F4(e){kt(3,26,"#dccdb5",3.5,.028,3.5,e),kt(30,3,"#dccdb5",3.5,.029,3.5,e),b(-10.5,.9,-10.5,2.8,1.8,.55,"#a6a8ac",.03,e),_r("民輝公園",-10.5,1.05,-10.2,"+z",{w:2.3,h:.62,color:"#232a4d",plate:"#ece6d8",parent:e}),Me(-11.9,-9.1,-10.8,-10.2);const t=[[-12.5,-4.5,1],[-12.5,14.5,1.1],[-3.5,16.5,.95],[18.5,15,1.05],[19.5,-10,1],[3.5,-11.5,.9]];for(const[r,a,c]of t)Ne(r,a,c,e);for(const[r,a]of[[-4.5,-5.2],[8.2,11.5]])b(r,.42,a,2.2,.44,.65,"#a57a4f",.02,e),b(r,.78,a-.28,2.2,.36,.1,"#8a6a42",.015,e),Me(r-1.1,r+1.1,a-.35,a+.35,{maxY:.9});const n=-8.5,i=10.5;b(n,.8,i,1.6,1.6,1.6,"#f0c94a",.025,e),b(n,2.2,i,1.85,.3,1.85,"#d8433f",.025,e);const o=new te(.95,.16,2.2),s=new gt(o,Ht("#2fc4ae"));s.position.set(n+1.45,.72,i),s.rotation.y=Math.PI/2,s.rotation.x=.58,s.castShadow=!0,s.receiveShadow=!0,e.add(s),Me(n-.85,n+2.2,i-.85,i+.85)}function z4(e,t,n,i){const o=[];for(const s of e){if(!s.name||t.has(s.id)||V1.has(s.id))continue;const[r,a,c,l]=s.bbox,u=(a-r)*(l-c);o.push({b:s,area:u,cx:(r+a)/2,cz:(c+l)/2})}o.sort((s,r)=>r.area-s.area);for(const s of o.slice(0,16)){const{b:r,cx:a,cz:c}=s,l=r.name.length>10?`${r.name.slice(0,9)}…`:r.name,u=r.category==="station"?"#1f3c8f":r.category==="school"?"#2f6f4f":r.category==="commercial"||r.category==="shop"?"#c69b3c":"#3f3a36",f=Math.min(8.5,Math.max(2.8,l.length*.72)),d=_r(l,a,r.height+1.35,c,"+z",{w:f,h:.9,color:"#ffffff",plate:u,parent:n});d.material.side=Un,i.geometries.push(d.geometry),i.materials.push(d.material),d.material.map&&i.textures.push(d.material.map)}}function B4(e,t,n){const i=LM(e);if(i.length===0)return;const o=Ut(128,64,(f,d,h)=>{f.fillStyle="#f0c94a",f.fillRect(0,0,d,h),f.fillStyle="#232a4d";for(let g=-h;g<d+h;g+=32)f.beginPath(),f.moveTo(g,0),f.lineTo(g+16,0),f.lineTo(g-12,h),f.lineTo(g-28,h),f.closePath(),f.fill();f.strokeStyle="#2a2c4a",f.lineWidth=4,f.strokeRect(0,0,d,h)},[1,1]),s=new ye({map:o,gradientMap:_e}),r=Ht("#232a4d"),a=Ht("#f0c94a");n.textures.push(o),n.materials.push(s);const c=[],l=[],u=[];for(const f of i){const d=f.side==="w"?-.48:f.side==="e"?.48:0,h=f.side==="n"?-.48:f.side==="s"?.48:0,g=f.x1+d,v=f.z1+h,m=f.x2+d,p=f.z2+h,_=Math.hypot(m-g,p-v);if(_<2)continue;const S=(g+m)/2,y=(v+p)/2,P=f.side==="n"||f.side==="s",E=fo(new te(P?_:.22,.34,P?.22:_),{keepUv:!0}),A=E.attributes.uv;if(A){const M=Math.max(1,_/4);for(let x=0;x<A.count;x++)A.setX(x,A.getX(x)*M)}E.translate(S,.56,y),c.push(E);const R=Math.max(2,Math.floor(_/32)+1);for(let M=0;M<R;M++){const x=M/(R-1),T=g+(m-g)*x,N=v+(p-v)*x,U=fo(new te(.34,.96,.34));U.translate(T,.48,N),l.push(U);const F=fo(new te(.4,.16,.4));F.translate(T,1.02,N),u.push(F)}}if(c.length>0){const f=ri(c,!1);for(const d of c)d.dispose();if(f){const d=new gt(f,s);d.castShadow=!0,d.receiveShadow=!0,t.add(d),n.geometries.push(f)}}if(l.length>0){const f=ri(l,!1);for(const d of l)d.dispose();if(f){const d=new gt(f,r);d.castShadow=!0,t.add(d),n.geometries.push(f)}}if(u.length>0){const f=ri(u,!1);for(const d of u)d.dispose();if(f){const d=new gt(f,a);t.add(d),n.geometries.push(f)}}}function k4(e,{replacedOsmIds:t=new Set,targetScene:n=Xt}={}){const i=e.id||"daan",o=new at;o.name=`zone-${i}`,n.add(o);const s={geometries:[],materials:[],textures:[]},r={interactions:[]},[a,c,l,u]=e.bbox,f=(a+c)/2,d=(l+u)/2,h=c-a+24,g=u-l+24;UM(i,()=>{if(i!=="daan"){const G=kt(h+260,g+260,"#8ec865",f,-.05,d,o);s.geometries.push(G.geometry)}const m=kt(h,g,"#dcd6ca",f,-.02,d,o);s.geometries.push(m.geometry);const p=[],_=[],S=[],y=[],P=[],E=[];for(const G of e.roads||[]){let K=S;G.isBridge?K=P:G.width>=11?K=p:G.width>=9?K=_:G.width<=3&&(K=y);const dt=!G.isBridge&&G.width>=9;for(let j=0;j<G.points.length-1;j++){const pt={a:G.points[j],b:G.points[j+1],width:G.width};K.push(pt),dt&&E.push(pt)}}const A=L4(),{waterMat:R,bankMat:M,bridgeDeckMat:x}=U4(),T=[],N=[];for(const G of e.waterways||[])for(let K=0;K<G.points.length-1;K++)T.push({a:G.points[K],b:G.points[K+1],width:G.width}),N.push({a:G.points[K],b:G.points[K+1],width:G.width+2.4});const U=Mu(N,.004,M,{tileLength:6});U&&(o.add(U),s.geometries.push(U.geometry));const F=Mu(T,.009,R,{tileLength:8});F&&(o.add(F),s.geometries.push(F.geometry));for(const[G,K,dt,j]of[[p,.015,A.major,14],[_,.014,A.tertiary,12],[S,.012,A.alley,8],[y,.018,A.sidewalk,4],[P,.14,x,5]]){const pt=Mu(G,K,dt,{tileLength:j});pt&&(o.add(pt),s.geometries.push(pt.geometry))}const k=O4(e.roads||[],o,s,i),z=y4(E,{curbHeight:.08,sidewalkWidth:2.1,topMat:A.sidewalkTop,curbMat:A.sidewalkCurb,intersections:k});o.add(z.group),s.geometries.push(...z.geometries),s.materials.push(...z.materials);const Y=S4(p,{spacing:28,curbHeight:.08,intersections:k});o.add(Y.group),s.geometries.push(...Y.geometries),s.materials.push(...Y.materials);const H=[];for(const G of e.parks||[]){const K=fo(new jo(Au(G.polygon)));K.rotateX(-Math.PI/2),H.push(K)}if(H.length>0){const G=ri(H,!1);for(const K of H)K.dispose();if(G){const K=new gt(G,Ht("#86c35a"));K.position.y=.022,K.receiveShadow=!0,o.add(K),s.geometries.push(G)}}const q=[];for(const G of e.woods||[]){const K=fo(new jo(Au(G.polygon)));K.rotateX(-Math.PI/2),q.push(K)}if(q.length>0){const G=ri(q,!1);for(const dt of q)dt.dispose();if(G){const dt=new gt(G,Ht("#6aa84f"));dt.position.y=.016,dt.receiveShadow=!0,o.add(dt),s.geometries.push(G)}const K=(e.woods||[]).map(dt=>{const[j,pt,Mt,Rt]=dt.bbox;return{cx:(j+pt)/2,cz:(Mt+Rt)/2,area:(pt-j)*(Rt-Mt)}}).sort((dt,j)=>j.area-dt.area).slice(0,16);for(const dt of K){let j=!1;for(const pt of e.roads||[]){for(const[Mt,Rt]of pt.points)if(Math.hypot(dt.cx-Mt,dt.cz-Rt)<pt.width/2+2.5){j=!0;break}if(j)break}if(!j){for(const pt of e.buildings||[]){const[Mt,Rt,qt,Z]=pt.bbox;if(dt.cx>=Mt-2&&dt.cx<=Rt+2&&dt.cz>=qt-2&&dt.cz<=Z+2){j=!0;break}}j||Ne(dt.cx,dt.cz,1.1,o)}}}const nt=new Map,it=[],St=[];(e.buildings||[]).forEach((G,K)=>{if(t.has(G.id)||V1.has(G.id))return;const dt=np[G.category]||np.residential,j=dt[K%dt.length],pt=G.category==="commercial"||G.category==="station"||G.category==="shop"?"commercial":G.category==="school"||G.category==="public"?"school":"residential",Mt=`${pt}:${j}`;nt.has(Mt)||nt.set(Mt,{texGroup:pt,color:j,geos:[]});const Rt=Au(G.polygon),qt=fo(new ir(Rt,{depth:G.height,bevelEnabled:!1}),{keepUv:!0});qt.rotateX(-Math.PI/2),nt.get(Mt).geos.push(qt);const Z=fo(new jo(Rt));Z.rotateX(-Math.PI/2),Z.translate(0,G.height+.025,0),it.push(Z);const lt=fo(new ir(Rt,{depth:G.height,bevelEnabled:!1}),{keepUv:!1});lt.rotateX(-Math.PI/2),St.push(lt),Fe(G.polygon,G.bbox)});for(const{texGroup:G,color:K,geos:dt}of nt.values()){if(dt.length===0)continue;const j=ri(dt,!1);for(const Rt of dt)Rt.dispose();if(!j)continue;const pt=new ye({color:K,map:N4(G),gradientMap:_e}),Mt=new gt(j,pt);Mt.castShadow=!0,Mt.receiveShadow=!0,o.add(Mt),s.geometries.push(j),s.materials.push(pt)}if(it.length>0){const G=ri(it,!1);for(const K of it)K.dispose();if(G){const K=new gt(G,Ht("#cfc8bc"));K.castShadow=!0,K.receiveShadow=!0,o.add(K),s.geometries.push(G)}}if(St.length>0){const G=ri(St,!1);for(const K of St)K.dispose();if(G){const K=new N0(G,28);G.dispose();const dt=new Ta(K,new yi({color:"#2a2c4a"}));o.add(dt),s.geometries.push(K),s.materials.push(dt.material)}}for(const G of e.streetLabels||[]){const K=G.name.includes("巷")||G.name.includes("弄"),dt=K?2.8:7.2;D4(G.name,G.x+dt,G.z-dt*.4,K?"#2f6f4f":"#1f3c8f",o,s)}i==="daan"?(F4(o),x4(o)):z4(e.buildings||[],t,o,s);const Lt=I4(e.convenienceStores||[],o,s);B4(i,o,s),r.interactions=Lt});function v(){var m,p,_;n.remove(o);for(const S of s.geometries)(m=S==null?void 0:S.dispose)==null||m.call(S);for(const S of s.textures)(p=S==null?void 0:S.dispose)==null||p.call(S);for(const S of s.materials)(_=S==null?void 0:S.dispose)==null||_.call(S)}return{group:o,dispose:v,interactions:r.interactions}}const G4={daan:()=>Gn(()=>import("./daan-mEAidXKb.js"),[],import.meta.url),ntut:()=>Gn(()=>import("./ntut-DHrJTZr5.js"),[],import.meta.url),"taipei-station":()=>Gn(()=>import("./taipei-station-BgU-eWsg.js"),[],import.meta.url),"taipei-zoo":()=>Gn(()=>import("./taipei-zoo-BA-aBto9.js"),[],import.meta.url),"xiuming-dacheng":()=>Gn(()=>import("./xiuming-dacheng-BAcvM5Hq.js"),[],import.meta.url),nccu:()=>Gn(()=>import("./nccu-DVjj8t2E.js"),[],import.meta.url),"nccu-ahs":()=>Gn(()=>import("./nccu-ahs-DgvFiPt-.js"),[],import.meta.url),"nccu-es":()=>Gn(()=>import("./nccu-es-DBTz6aZ-.js"),[],import.meta.url),"taichung-hsr":()=>Gn(()=>import("./taichung-hsr-GC-jei2i.js"),[],import.meta.url),tunghai:()=>Gn(()=>import("./tunghai-Cxhj7_ek.js"),[],import.meta.url),"kaohsiung-hsr":()=>Gn(()=>import("./kaohsiung-hsr-C6R81rW_.js"),[],import.meta.url),npust:()=>Gn(()=>import("./npust-CZepR23d.js"),[],import.meta.url)},H4=260,V4=780,W4=2,qn=new Map,hl=new Map;let W1=new Set;function X4(e){W1=e instanceof Set?e:new Set(e||[])}function ip(e){var n,i;const t=qn.get(e);t&&((i=(n=t.built)==null?void 0:n.dispose)==null||i.call(n),DM(e),qn.delete(e))}function X1(e,t,n=new Set){for(const[i,o]of qn.entries()){if(n.has(i))continue;vr(e,t,o.meta.bbox)>V4&&ip(i)}for(;qn.size>W4;){let i=null,o=1/0;for(const[s,r]of qn.entries())n.has(s)||r.lastUsed<o&&(o=r.lastUsed,i=s);if(!i)break;ip(i)}}async function $1(e,{replacedOsmIds:t=W1,anchorPos:n=null}={}){const i=qn.get(e);if(i)return i.lastUsed=performance.now(),i;if(hl.has(e))return hl.get(e);const o=_c(e),s=G4[e];if(!o||!s)return null;const r=(async()=>{const a=await s(),c=(a==null?void 0:a.default)||a,l=k4(c,{replacedOsmIds:t}),u={id:e,meta:o,data:c,built:l,lastUsed:performance.now()};qn.set(e,u);const[f,d]=n||o.center;return X1(f,d,new Set([e])),u})();hl.set(e,r);try{return await r}finally{hl.delete(e)}}async function Y1(e,t,n={}){const i=[];for(const o of fi)if(vr(e,t,o.bbox)<=H4){i.push(o.id);const r=qn.get(o.id);r&&(r.lastUsed=performance.now())}return i.length>0&&await Promise.all(i.map(o=>$1(o,{...n,anchorPos:[e,t]}))),X1(e,t,new Set(i)),q1()}function td(){return[...qn.values()]}function q1(){return[...qn.keys()]}function $4(){var t;const e=[];for(const n of qn.values()){const i=(t=n.built)==null?void 0:t.interactions;if(Array.isArray(i)&&i.length>0)for(const o of i)e.push(o)}return e}function Z1(e,t){let n=null,i=1/0;for(const o of qn.values()){const s=vr(e,t,o.meta.bbox);s<i&&(i=s,n=o.data)}return n}const n0=new Set([772602547,1509745616,1540952393]);let si=null,As=null,i0=1/0,o0=1/0;function j1(e){si&&(si.visible=e)}function Zl(e){var i;if(As&&(Xt.remove(As),(i=As.geometry)==null||i.dispose(),As=null),!e)return;const t=e.polygon.map(([o,s])=>new B(o,e.height+.12,s)),n=new pe().setFromPoints(t);As=new Rm(n,new yi({color:"#ffb627"})),Xt.add(As)}function K1(e){const[t,n,i,o]=e.bbox;return{id:e.id,name:e.name||"未命名 OSM 建物",category:e.category||"building",address:e.address||"",shops:Array.isArray(e.shops)?e.shops:[],levels:e.levels,cx:Math.round((t+n)/2*100)/100,cz:Math.round((i+o)/2*100)/100,w:Math.round((n-t)*10)/10,d:Math.round((o-i)*10)/10,h:e.height}}function Y4(e,t,n,i,o,s,r){let a=-1/0,c=1/0;const l=[[e.origin.x,e.direction.x,t,n],[e.origin.y,e.direction.y,i,o],[e.origin.z,e.direction.z,s,r]];for(const[u,f,d,h]of l)if(Math.abs(f)<1e-8){if(u<d||u>h)return!1}else{let g=(d-u)/f,v=(h-u)/f;if(g>v&&([g,v]=[v,g]),a=Math.max(a,g),c=Math.min(c,v),a>c)return!1}return c>=0}function J1(e){if(!e)return null;let t=null,n=1/0;const i=e.origin.x,o=e.origin.y,s=e.origin.z,r=e.direction.x,a=e.direction.y,c=e.direction.z;for(const l of td())for(const u of l.data.buildings||[]){if(n0.has(u.id))continue;const[f,d,h,g]=u.bbox;if(!Y4(e,f-.15,d+.15,0,u.height+.1,h-.15,g+.15))continue;if(Math.abs(a)>1e-6){const m=(u.height-o)/a;if(m>0&&m<n){const p=i+m*r,_=s+m*c;wc(p,_,u.polygon)&&(n=m,t=u)}}const v=u.polygon;for(let m=0;m<v.length;m++){const[p,_]=v[m],[S,y]=v[(m+1)%v.length],P=S-p,E=y-_,A=P*c-r*E;if(Math.abs(A)<1e-7)continue;const R=p-i,M=_-s,x=(P*M-R*E)/A;if(x<=0||x>=n)continue;const T=(r*M-R*c)/A;if(T<-.005||T>1.005)continue;const N=o+x*a;N>=-.05&&N<=u.height+.08&&(n=x,t=u)}}return t?(Zl(t),K1(t)):null}function Q1(e,t){let n=null;const i=td();for(const o of i){for(const s of o.data.buildings||[]){if(n0.has(s.id))continue;const[r,a,c,l]=s.bbox;if(e>=r-.5&&e<=a+.5&&t>=c-.5&&t<=l+.5&&wc(e,t,s.polygon)){n=s;break}}if(n)break}if(!n){let o=18;for(const s of i)for(const r of s.data.buildings||[]){if(n0.has(r.id))continue;const[a,c,l,u]=r.bbox,f=Math.max(a-e,0,e-c),d=Math.max(l-t,0,t-u),h=Math.hypot(f,d);h<o&&(o=h,n=r)}}return n?(Zl(n),K1(n)):(Zl(null),null)}function q4(e){const t=new pr;t.moveTo(e[0][0],-e[0][1]);for(let n=1;n<e.length;n++)t.lineTo(e[n][0],-e[n][1]);return t.closePath(),t}function op(e){const t=e.index?e.toNonIndexed():e;return t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals(),t}function Z4(e,t,n,i=!1){const o=new at;o.position.set(t,0,n);const s=i?112:22;b(0,s/2,0,1.4,s,1.4,i?"#d8433f":"#1f3c8f",.08,o);const r=Ut(320,96,(c,l,u)=>{c.fillStyle="#fffaef",c.fillRect(4,4,l-8,u-8),c.strokeStyle="#2a2c4a",c.lineWidth=6,c.strokeRect(4,4,l-8,u-8),c.font='900 42px "Noto Sans TC", sans-serif',c.fillStyle="#232a4d",c.textAlign="center",c.textBaseline="middle",c.fillText(e,l/2,u/2)}),a=ht(14,4.2,Pt({map:r}),0,s+3.2,0,0,0,o);a.material.side=Un,Xt.add(o)}function j4(e=new Set){X4(e);const t=kt(42e3,72e3,"#5ea8d6",0,-.35,16e3);t.receiveShadow=!1;const n=op(new jo(q4(Yl)));n.rotateX(-Math.PI/2);const i=new gt(n,Ht("#8ec865"));i.position.y=-.06,i.receiveShadow=!0,Xt.add(i);const o=Yl.map(([a,c])=>new B(a,-.02,c)),s=new pe().setFromPoints(o);Xt.add(new Rm(s,new yi({color:"#2a2c4a"})));const r=[];for(const[a,c,l]of M4){const u=op(new uc(l,14));u.rotateX(-Math.PI/2),u.translate(a,-.04,c),r.push(u)}if(r.length>0){const a=ri(r,!1);for(const c of r)c.dispose();if(a){const c=new gt(a,Ht("#79bd55"));c.receiveShadow=!0,Xt.add(c)}}for(const a of H1)a.kind!=="spawn"&&Z4(a.name,a.x,a.z,a.kind==="mountain");si=new Sx(880,88,"#232a4d","#5c7c48"),si.position.set(0,.04,0),si.material.transparent=!0,si.material.opacity=.22,si.visible=!1,Xt.add(si)}function K4(e,t,n,i){const o=i[0]-n[0],s=i[1]-n[1],r=o*o+s*s,a=r>1e-8?Math.max(0,Math.min(1,((e-n[0])*o+(t-n[1])*s)/r)):0,c=n[0]+a*o,l=n[1]+a*s,u=e-c,f=t-l;return u*u+f*f}function J4(e,t){var o;const n=Z1(e,t);if(n){for(const l of n.parks||[]){const[u,f,d,h]=l.bbox;if(e>=u&&e<=f&&t>=d&&t<=h&&wc(e,t,l.polygon))return`${n.name||"臺北"}・${l.name}`}const[s,r,a,c]=n.bbox;if(e>=s&&e<=r&&t>=a&&t<=c){let l=null,u=1/0;for(const d of n.roads||[]){if(!d.name)continue;const h=d.width/2+5;for(let g=0;g<d.points.length-1;g++){const v=Math.sqrt(K4(e,t,d.points[g],d.points[g+1]));v<=h&&v<u&&(u=v,l=d.name)}}const f=((o=_c(n.id))==null?void 0:o.shortName)||"臺北市";return l?`${f}・${l}`:n.name||`臺北市・${f}`}}const i=Y0(e,t,200);return i?i.name:w4(e,t)}function Q4(e,t){if(si&&si.visible){const n=Math.round(e/100)*100,i=Math.round(t/100)*100;si.position.set(n,.04,i)}Math.hypot(e-i0,t-o0)<20||(i0=e,o0=t,Y1(e,t))}async function t5(e,t){return i0=e,o0=t,Y1(e,t)}async function e5(e){const t=_c(e);return t?(await $1(e,{anchorPos:t.spawn}),t):null}const n5=[{id:"minhui",name:"民輝公園",pos:[0,0]},{id:"jinan",name:"濟南路三段",pos:[-22,-66]},{id:"zhongxiao",name:"忠孝東路三段",pos:[69,-253]},{id:"ntut-gate",name:"北科大校門",pos:[34,-305]},{id:"xinsheng",name:"新生南路一段",pos:[-219,-70]},{id:"renai",name:"仁愛路三段",pos:[-56,152]}],i5=fi.map(e=>({id:e.id,name:e.shortName,fullName:e.name,pos:e.spawn})),xe={id:"main-scene",name:"台北・台中・高雄・屏東 12 大生活圈・台灣全島",cameraView:{pos:[0,38,56],target:[0,1,-18]},quickLocations:n5,zoneQuickLocations:i5,build:j4,update:G1,setNightFactor:g4,setGridVisible:j1,ensureZonesNear:t5,updateStreaming:Q4,loadZoneForTeleport:e5,getLoadedZoneIds:q1,getLoadedZones:td,getLoadedZoneInteractions:$4,getActiveZoneData:Z1,heightAt:()=>0,zoneAt:J4},o5=111320,s5=111320*Math.cos($s.lat*Math.PI/180),jl=e=>Math.round(e*10)/10;function r5(e,t){return[jl((t-$s.lon)*s5),jl(-(e-$s.lat)*o5)]}function t2(e,t,n=null){if(Array.isArray(n)&&n.length>=4){const[i,o,s,r]=n;return e>=i&&e<=o&&t>=s&&t<=r}return E1(e,t,20)}const Li={BL:{id:"BL",name:"板南線",color:"#0070bd"},O:{id:"O",name:"中和新蘆線",color:"#f8b61c"},R:{id:"R",name:"淡水信義線",color:"#e3002c"},BR:{id:"BR",name:"文湖線",color:"#c48c31"},G:{id:"G",name:"松山新店線",color:"#008659"},Y:{id:"Y",name:"環狀線",color:"#ffdb00"},A:{id:"A",name:"桃園機場捷運",color:"#8246af"},THSR:{id:"THSR",name:"台灣高鐵",color:"#e86c00"}};function cn({id:e,name:t,codes:n,lines:i,lat:o,lon:s,facing:r="+z",posOverride:a=null,spawnOffset:c=[0,6],desc:l}){const u=r5(o,s),f=a||u;return{id:e,name:t,codes:n,lines:i,lat:o,lon:s,realPos:u,pos:f,spawn:[jl(f[0]+c[0]),jl(f[1]+c[1])],facing:r,desc:l}}const ed=[cn({id:"zhongxiao-xinsheng",name:"忠孝新生站",codes:["BL14","O07"],lines:["BL","O"],lat:25.042356,lon:121.532905,posOverride:[-204,-278],spawnOffset:[0,6],facing:"+z",desc:"大安區・新生南路 × 忠孝東路｜鄰近民輝公園、麵包的家"}),cn({id:"taipei-main",name:"台北車站",codes:["BL12","R10"],lines:["BL","R"],lat:25.046255,lon:121.517532,spawnOffset:[0,6],facing:"+z",desc:"中正區・忠孝西路一段｜高鐵／台鐵／北捷三鐵共構樞紐"}),cn({id:"taipei-main-a1",name:"機場捷運台北車站",codes:["A1"],lines:["A"],lat:25.04868,lon:121.51465,spawnOffset:[0,6],facing:"+z",desc:"中正區・市民大道／重慶北路｜桃園機場捷運直達終點站"}),cn({id:"taipei-zoo",name:"動物園站",codes:["BR01","Y01"],lines:["BR","Y"],lat:24.99856,lon:121.57999,spawnOffset:[0,6],facing:"+z",desc:"文山區・新光路二段｜臺北市立動物園入口、貓空纜車轉乘站"}),cn({id:"shandao-temple",name:"善導寺站",codes:["BL13"],lines:["BL"],lat:25.044823,lon:121.523208,spawnOffset:[0,6],facing:"+z",desc:"忠孝東路一段｜華山文創、成功高中方向"}),cn({id:"beimen",name:"北門站",codes:["G13"],lines:["G"],lat:25.04991,lon:121.5104,spawnOffset:[0,6],facing:"+z",desc:"大同區・塔城街｜承恩門（北門）、大稻埕南口"}),cn({id:"ntu-hospital",name:"台大醫院站",codes:["R09"],lines:["R"],lat:25.041725,lon:121.516126,spawnOffset:[0,6],facing:"+z",desc:"中正區・公園路｜二二八和平公園、臺大醫院"}),cn({id:"zhongshan",name:"中山站",codes:["R11","G14"],lines:["R","G"],lat:25.052685,lon:121.520392,spawnOffset:[0,6],facing:"+z",desc:"中山區・南京西路｜心中山線形公園、南西商圈"}),cn({id:"ximen",name:"西門站",codes:["BL11","G12"],lines:["BL","G"],lat:25.04209,lon:121.508303,spawnOffset:[0,6],facing:"+z",desc:"萬華區・中華路一段｜西門町徒步區、中山堂"}),cn({id:"muzha",name:"木柵站",codes:["BR02"],lines:["BR"],lat:24.998248,lon:121.573177,spawnOffset:[0,6],facing:"+z",desc:"文山區・木柵路四段｜景美溪畔、文山區行政生活圈"}),cn({id:"wanfang-community",name:"萬芳社區站",codes:["BR03"],lines:["BR"],lat:24.998585,lon:121.568102,spawnOffset:[0,6],facing:"+z",desc:"文山區・萬芳路｜萬芳社區山坡住宅區"}),cn({id:"zhongxiao-fuxing",name:"忠孝復興站",codes:["BL15","BR10"],lines:["BL","BR"],lat:25.041629,lon:121.543767,spawnOffset:[-6,0],facing:"-x",desc:"忠孝東路 × 復興南路｜東區 SOGO 商圈"}),cn({id:"daan-park",name:"大安森林公園站",codes:["R06"],lines:["R"],lat:25.03335,lon:121.53495,spawnOffset:[0,-6],facing:"-z",desc:"信義路三段｜大安森林公園北側"}),cn({id:"daan",name:"大安站",codes:["R05","BR09"],lines:["R","BR"],lat:25.032943,lon:121.543551,spawnOffset:[0,-6],facing:"-z",desc:"信義路 × 復興南路｜淡水信義／文湖線轉乘站"}),cn({id:"dongmen",name:"東門站",codes:["R07","O06"],lines:["R","O"],lat:25.033847,lon:121.528739,spawnOffset:[6,0],facing:"+x",desc:"信義路二段｜永康街、東門市場"}),cn({id:"songjiang-nanjing",name:"松江南京站",codes:["G15","O08"],lines:["G","O"],lat:25.052015,lon:121.533075,spawnOffset:[0,6],facing:"+z",desc:"松江路 × 南京東路｜伊通公園商圈"})];function nd(e=null){return ed.filter(t=>t2(t.pos[0],t.pos[1],e))}function a5(e=null){return ed.filter(t=>!t2(t.pos[0],t.pos[1],e))}function e2(e){return ed.find(t=>t.id===e)||null}function Tc(e,{openDialog:t,closeDialog:n,teleport:i}){var d;const o=e2(e),s=nd(),r=a5(),a=o?`台北捷運｜${o.name}（${o.codes.join(" / ")}）`:"台北捷運路網｜圖資範圍內站點",c=s.filter(h=>h.id!==e),l=c.map(h=>{const g=Li[h.lines[0]]||Li.BL,v=h.lines.map(m=>{var p;return((p=Li[m])==null?void 0:p.name)||m}).join("・");return{label:`${h.name}（${h.codes.join(" / ")}）`,sub:`${v}｜${h.desc}`,badge:h.codes[0],badgeColor:g.color,onSelect:()=>{n==null||n();const m=o?`搭乘台北捷運｜${o.name} ➔ ${h.name}`:`搭乘台北捷運｜前往 ${h.name}`;i==null||i(h.spawn[0],h.spawn[1],{transitionLabel:m})}}});(e==="taipei-main"||!e)&&l.unshift({label:"高鐵台中站（台灣高鐵直達）",sub:"台灣高鐵 THSR｜台北車站直達臺中烏日，可轉乘排班計程車前往東海大學",badge:"高鐵",badgeColor:Li.THSR.color,onSelect:()=>{n==null||n(),i==null||i(-3007,15915,{transitionLabel:"搭乘台灣高鐵｜台北車站 ➔ 高鐵台中站"})}},{label:"高雄高鐵站／左營站（台灣高鐵南下直達）",sub:"台灣高鐵 THSR｜台北車站直達高雄左營，可轉乘站前計程車前往屏東科技大學",badge:"高鐵",badgeColor:Li.THSR.color,onSelect:()=>{n==null||n(),i==null||i(-3e3,25115,{transitionLabel:"搭乘台灣高鐵｜台北車站 ➔ 高雄高鐵站（左營）"})}});const u=r.length>0?`

尚在圖資範圍外（待擴展地圖後自動開放）：${r.map(h=>`${h.name}(${h.realPos[0]}, ${h.realPos[1]})`).join("、")}`:"",f=c.length>0?o?`${o.desc}
請選擇圖資範圍內可前往的台北捷運站：`:`目前已開放的台北街區圖資內共有 ${s.length} 座捷運站點可搭乘前往：`:`${o?`${o.desc}
`:""}目前圖資範圍內僅包含「${((d=s[0])==null?void 0:d.name)||"忠孝新生站"}」。`;t({title:a,text:`${f}${u}`,choices:l,autoOpenUrl:!1})}const l5=[4362,6088],Ru=.35,c5=[4522,6133],u5=Math.PI/2+.25;function n2(e,t,n,i,o){return Ut(512,136,(s,r,a)=>{s.fillStyle=n,s.fillRect(0,0,r,a),s.fillStyle=i,s.fillRect(0,0,r,14),s.fillRect(0,a-14,r,14),s.strokeStyle="#2a2c4a",s.lineWidth=4,s.strokeRect(4,4,r-8,a-8),s.fillStyle=o,s.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',s.textAlign="center",s.textBaseline="middle",s.fillText(e,r/2,50),s.fillStyle="#4c463d",s.font='700 20px "M PLUS Rounded 1c", sans-serif',s.fillText(t,r/2,98)})}function sp(e,t){return Ut(512,320,(n,i,o)=>{n.fillStyle=t,n.fillRect(0,0,i,o),n.fillStyle=e,n.fillRect(24,24,i-48,o-48),n.strokeStyle="#f8f8f0",n.lineWidth=4,n.strokeRect(24,24,i-48,o-48),n.beginPath(),n.moveTo(i/2,24),n.lineTo(i/2,o-24),n.stroke(),n.beginPath(),n.arc(i/2,o/2,34,0,Math.PI*2),n.stroke(),n.strokeRect(24,o/2-36,68,72),n.strokeRect(i-92,o/2-36,68,72)})}function rp(e,t,n,i,o,s,r){const a=Math.cos(n),c=Math.sin(n);return[[-s,-r],[s,-r],[s,r],[-s,r]].map(([l,u])=>{const f=i+l,d=o+u;return[e+f*a+d*c,t-f*c+d*a]})}function ap(e,t,n,i){const o=new at;o.position.set(t[0],0,t[1]),o.rotation.y=n,e.add(o),kt(16,8,"#ddd5c6",0,.02,0,o);for(const r of[-4.4,4.4])b(r,2.1,0,1.15,4.2,1.15,i.pillarColor,.02,o),b(r,4.35,0,1.35,.35,1.35,i.accentColor,.02,o),Fe(rp(t[0],t[1],n,r,0,.65,.65));b(0,3.85,0,10.2,1.05,.85,i.lintelColor,.02,o);const s=n2(i.title,i.subtitle,i.signBg,i.accentColor,i.titleColor);ht(7.6,1.4,Pt({map:s}),0,3.88,.48,0,0,o),ht(7.6,1.4,Pt({map:s}),0,3.88,-.48,0,Math.PI,o);for(const r of[-6.8,6.8])b(r,.8,0,3.4,1.6,.5,i.pillarColor,.02,o),Fe(rp(t[0],t[1],n,r,0,1.75,.35))}function f5(){const e=new at;Xt.add(e),ap(e,l5,Ru,{pillarColor:"#e7e1d4",accentColor:"#b45f4c",lintelColor:"#dcd3c3",signBg:"#f6f1e4",titleColor:"#7a2d22",title:"臺北市立北政國民中學",subtitle:"BEIZHENG JUNIOR HIGH SCHOOL"});const t=new at;t.position.set(4331,14.5,6118),t.rotation.y=Ru,e.add(t),b(0,1.1,0,12.6,2.2,.7,"#f6f1e4",.02,t);const n=n2("臺北市立北政國中","文山區・指南路三段","#f6f1e4","#b45f4c","#7a2d22");ht(12,2,Pt({map:n}),0,1.1,.4,0,0,t),ht(12,2,Pt({map:n}),0,1.1,-.4,0,Math.PI,t);const i=new at;i.position.set(4330,.03,6125),i.rotation.y=Ru,e.add(i),ht(26,15,Pt({map:sp("#c1614b","#3b735a")}),0,0,0,-Math.PI/2,0,i),ap(e,c5,u5,{pillarColor:"#f1e5c8",accentColor:"#3d7a5c",lintelColor:"#c48e4c",signBg:"#faf5e6",titleColor:"#255c40",title:"政大附設實驗小學",subtitle:"NCCU EXPERIMENTAL ELEMENTARY SCHOOL"});const o=new at;o.position.set(4491,.03,6105),o.rotation.y=.25,e.add(o),ht(24,14,Pt({map:sp("#4a83aa","#6ab05a")}),0,0,0,-Math.PI/2,0,o);for(const[s,r,a]of[[4355,6084,1],[4369,6093,1.05],[4518,6124,1.05],[4524,6142,1]])Ne(s,r,a)}const d5={id:"beizheng-nccu-es",name:"北政國中・政大附設實驗小學",category:"landmark",interactive:!0,position:[4442,6110],cameraView:{pos:[4455,22,6165],target:[4425,4,6112]},build:f5,interactions:[{id:"beizheng-jhs-info",label:"查看北政國中校園導覽",position:[4366,6090],radius:4,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"臺北市立北政國民中學",text:"位於文山區指南路三段 2 巷的山坡綠意校園，緊鄰政大操場與小坑溪水岸，校舍順應山勢而建並設有綜合運動場與開放學習空間。",choices:[{label:"前往政大實小校門（指南路三段）",sub:"沿巷口前往緊鄰的政大附設實驗小學",badge:"實小",badgeColor:"#3d7a5c",onSelect:()=>{t==null||t(),n==null||n(4526,6134,{transitionLabel:"前往｜政大附設實驗小學"})}},{label:"前往政大操場・體育館",sub:"步行前往景美溪畔田徑場與體育館",badge:"運動",badgeColor:"#c85038",onSelect:()=>{t==null||t(),n==null||n(4026,6008,{transitionLabel:"前往｜政大操場・體育館"})}},{label:"前往清溪綠地（親水文學步道）",sub:"探訪小坑溪畔百年老朴樹與石板土地公廟",badge:"綠地",badgeColor:"#365842",onSelect:()=>{t==null||t(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}}],autoOpenUrl:!1})}},{id:"nccu-es-info",label:"查看政大實小校園導覽",position:[4526,6134],radius:4,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"國立政治大學附設實驗國民小學（政大實小）",text:"創校於政大南側指南路三段的知名實驗小學，融合自然生態與開放式主題教學，校門面向指南路三段並可向東散步前往清溪綠地。",choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"沿指南路三段漫步至親水公園",badge:"綠地",badgeColor:"#365842",onSelect:()=>{t==null||t(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往北政國中校門",sub:"沿指南路三段 2 巷拜訪鄰近學區",badge:"國中",badgeColor:"#7a2d22",onSelect:()=>{t==null||t(),n==null||n(4366,6090,{transitionLabel:"前往｜北政國中"})}},{label:"返回國立政治大學正門",sub:"沿指南路二段返回四維道校門",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{t==null||t(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:e,z:t})=>Math.hypot(e-4338,t-6108)<=45?"文山區・北政國中":Math.hypot(e-4500,t-6118)<=42?"文山區・政大實小":null}]},h5=Object.freeze(Object.defineProperty({__proto__:null,default:d5},Symbol.toStringTag,{value:"Module"})),s0=[4386.38,5400.58],pl=.329,Rs=[4339.5,5420.8],ml=[4225.2,5433.6],p5=[[4359.68,5419.67],[4357.69,5413.73],[4356.71,5413.89],[4355.23,5413.48],[4354.14,5410.14],[4354.97,5408.58],[4355.85,5408.24],[4353.67,5401.74],[4365.91,5397.63],[4365.41,5396.15],[4400.52,5384.35],[4400.94,5385.61],[4413.09,5381.52],[4419.08,5399.39],[4410.98,5402.11],[4411.54,5403.77],[4368.17,5418.36],[4367.7,5416.98]],m5=[[4434.37,5364.1],[4440.79,5364.6],[4451.31,5362.64],[4459.45,5362.65],[4465.17,5366.8],[4465.24,5369.74],[4461.25,5378.37],[4461.76,5385.37],[4454.32,5396.7],[4448.3,5402.05],[4438.02,5404.35],[4429.83,5414.03],[4422.2,5430.8],[4419.8,5439.7],[4386.66,5462.81],[4370.24,5487.36],[4323.73,5464.43],[4315.06,5452.05],[4311.16,5429.2],[4334.35,5425.37],[4332.98,5417.11],[4341.2,5412.31],[4341.51,5401.14],[4348.87,5395.11],[4367.85,5388.29],[4396.76,5375.73],[4415.31,5373.32],[4428.82,5367.62]];function lp(e,t,n="#a6342c"){return Ut(512,136,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s),i.strokeStyle="#ece6d8",i.lineWidth=5,i.strokeRect(5,5,o-10,s-10),i.fillStyle="#ffffff",i.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e,o/2,50),i.fillStyle="#f0c94a",i.font='900 18px "M PLUS Rounded 1c", sans-serif',i.fillText(t,o/2,98)})}function i2(e,t="#f8f6ee",n="basketball"){return Ut(256,512,(i,o,s)=>{if(i.fillStyle=e,i.fillRect(0,0,o,s),i.strokeStyle=t,i.lineWidth=6,i.strokeRect(12,12,o-24,s-24),i.beginPath(),i.moveTo(12,s/2),i.lineTo(o-12,s/2),i.stroke(),n==="basketball"){i.beginPath(),i.arc(o/2,s/2,34,0,Math.PI*2),i.stroke();for(const r of[!0,!1]){const a=r?12:s-12,c=r?1:-1;i.strokeRect(o/2-36,r?12:s-104,72,92),i.beginPath(),i.arc(o/2,a+c*24,78,r?.15:Math.PI+.15,r?Math.PI-.15:Math.PI*2-.15),i.stroke()}}else i.beginPath(),i.moveTo(12,s/3),i.lineTo(o-12,s/3),i.moveTo(12,s*2/3),i.lineTo(o-12,s*2/3),i.stroke()})}function cp(e,t,n,i){b(t,1.55,n,.16,3.1,.16,"#232a4d",.015,e),b(t,3.05,n+i*.45,.12,.12,.9,"#232a4d",.01,e),b(t,3.25,n+i*.88,1.45,.95,.08,"#f8f6ee",.015,e),b(t,2.95,n+i*1.05,.46,.06,.46,"#e26a2c",.01,e)}function up(e,t,n,i,o,s="#3c8559"){const r=new at;r.position.set(e,0,t),r.rotation.y=o,Xt.add(r),kt(n+2.4,i+2.4,"#c77563",0,.016,0,r),kt(n,i,Pt({map:i2(s,"#f8f6ee","basketball")}),0,.024,0,r);const a=i/2-1.1;cp(r,0,-a,1),cp(r,0,a,-1);const c=Math.sin(o),l=Math.cos(o);for(const u of[-a,a])pn(e+u*c,t+u*l,.25)}function g5(e,t,n,i,o){const s=new at;s.position.set(e,0,t),s.rotation.y=o,Xt.add(s),kt(n+1.6,i+1.6,"#d8d2c4",0,.015,0,s),kt(n,i,Pt({map:i2("#397f8f","#f8f6ee","volleyball")}),0,.023,0,s);for(const r of[-i/2-.15,i/2+.15])b(0,1.25,r,.1,2.5,.1,"#232a4d",.01,s);b(0,2.1,0,.04,.65,i+.2,"#f8f6ee",.01,s)}function v5(){const e=new at;e.position.set(4376,0,5422),e.rotation.y=pl,Xt.add(e),kt(96,84,"#86c35a",0,.012,0,e);const t=new at;t.position.set(s0[0],0,s0[1]),t.rotation.y=pl,Xt.add(t);const n=62.6,i=18.8,o=21.7;I1(-n/2,n/2,0,o,-i/2,i/2,{wall:"#f1ede3",frame:"#e8e2d5",sill:"#c77563"},3.4,7,.05,t),b(0,.45,0,n+.5,.9,i+.5,"#b94c3d",.02,t),b(0,o+.3,0,n+.6,.6,i+.6,"#c77563",.035,t),b(0,o+.68,0,n-.4,.16,i-.4,"#cfc8bc",.02,t),b(0,o+1.9,0,10.5,2.6,7.2,"#e6dcc8",.025,t),b(0,o+3.3,0,11.1,.28,7.8,"#b94c3d",.02,t),b(0,3.6,i/2+1.1,10.4,.4,2.2,"#b94c3d",.02,t),b(-4.2,1.8,i/2+1.8,.5,3.6,.5,"#ece6d8",.015,t),b(4.2,1.8,i/2+1.8,.5,3.6,.5,"#ece6d8",.015,t);const s=Pt({map:lp("臺北市私立大誠高級中學","DACHENG SENIOR HIGH SCHOOL")});ht(8.2,2.15,s,0,4.9,i/2+.18,0,0,t),ht(5.8,1.52,s,-n/2-.18,12.5,0,0,-Math.PI/2,t),Fe(p5);const r=new at;r.position.set(Rs[0],0,Rs[1]),r.rotation.y=-Math.PI/2+.18,Xt.add(r),kt(12,10,"#d8d2c4",0,.02,-2.5,r);for(const h of[-3.6,3.6])b(h,2.1,0,.95,4.2,.95,"#b94c3d",.025,r),b(h,4.35,0,1.18,.3,1.18,"#ece6d8",.02,r);b(0,4.45,0,8.8,.65,1.05,"#ece6d8",.02,r),ht(5.2,1.38,s,0,4.48,.58,0,0,r),ht(5.2,1.38,s,0,4.48,-.58,0,Math.PI,r),b(-5.6,1.4,-.9,2.8,2.8,2.6,"#f1ede3",.025,r),b(-5.6,2.9,-.9,3.1,.25,2.9,"#b94c3d",.02,r);const a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);for(const h of[-3.6,3.6]){const g=Rs[0]+h*c,v=Rs[1]-h*a;pn(g,v,.6)}const l=Rs[0]+-5.6*c+-.9*a,u=Rs[1]- -5.6*a+-.9*c;Fe([[l-1.5,u-1.4],[l+1.5,u-1.4],[l+1.5,u+1.4],[l-1.5,u+1.4]]);const f=new at;f.position.set(ml[0],0,ml[1]),f.rotation.y=-Math.PI/2+.2,Xt.add(f),b(0,1.9,0,.72,3.8,.42,"#b94c3d",.02,f),b(0,3.9,0,.86,.22,.54,"#ece6d8",.015,f);const d=lp("大誠高中 163巷 →","秀明路二段 175 號","#a6342c");ht(2.6,.72,Pt({map:d}),0,2.9,.24,0,0,f),ht(2.6,.72,Pt({map:d}),0,2.9,-.24,0,Math.PI,f),pn(ml[0],ml[1],.48),up(4372.89,5432.73,15.1,25.3,pl,"#3c8559"),g5(4388.76,5418.36,13.4,6.2,pl),up(4364.22,5468.07,20.4,23.6,-.38,"#4a886b"),Qf(m5,{closed:!0,wallH:1,railH:1.75,wallColor:"#e8decb",capColor:"#b94c3d",railColor:"#2f6f4f",gates:[{x:4339,z:5420,radius:10},{x:4345.5,z:5388,radius:5}]});for(const[h,g,v]of[[4348,5434,1.05],[4344,5462,1.15],[4404,5424,1.1],[4424,5384,1.15]])Ne(h,g,v)}const _5={id:"dacheng-high-school",name:"臺北市私立大誠高級中學",category:"landmark",interactive:!0,position:s0,replacesOsmIds:[397085522],cameraView:{pos:[4326,18,5444],target:[4380,6,5408]},build:v5,interactions:[{id:"dacheng-info",label:"查看大誠高中導覽",position:[4337.5,5421],radius:4.5,onInteract:({openDialog:e})=>{e({title:"臺北市私立大誠高級中學",text:"位於文山區秀明路二段 175 號（由秀明路二段 163 巷進入），包含 7 層紅白主教學大樓、兩座戶外籃球場與排球場；往西可經秀明路前往萬興國小與木柵新光路！"})}}],zones:[{priority:74,test:({x:e,z:t})=>e>=4310&&e<=4466&&t>=5360&&t<=5488?"秀明路・大誠高中":null}]},y5=Object.freeze(Object.defineProperty({__proto__:null,default:_5},Symbol.toStringTag,{value:"Module"})),Ni=[37,-760.4],Cu=.183,Fr=21.5,Ri=20.5,zr=9.4;function S5(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#e6d8bd",e.fillRect(0,0,t,n),e.fillStyle="#b45a46",e.fillRect(0,n-64,t,64),e.fillStyle="rgba(245, 232, 210, 0.22)";for(let i=n-64;i<n;i+=12)e.fillRect(0,i,t,2);for(const i of[24,96,168])e.fillStyle="#b45a46",e.fillRect(i-4,34,62,128),e.fillStyle="#4e6d85",e.fillRect(i+2,42,50,114),e.fillStyle="#d9cfb8",e.fillRect(i+25,42,4,114),e.fillRect(i+2,80,50,4),e.fillRect(i+2,118,50,4)},[2,1])}function fp(){return Ut(480,120,(e,t,n)=>{e.fillStyle="#2f5a44",e.fillRect(0,0,t,n),e.strokeStyle="#f0c94a",e.lineWidth=6,e.strokeRect(6,6,t-12,n-12),e.fillStyle="#fffaf0",e.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("建國啤酒廠・釀造大樓",t/2,44),e.fillStyle="#f0c94a",e.font='900 20px "M PLUS Rounded 1c", sans-serif',e.fillText("TAIPEI BREWERY ・ SINCE 1919",t/2,88)})}function b5(){const e=new at;e.position.set(Ni[0],0,Ni[1]),e.rotation.y=Cu,Xt.add(e);const t=new ye({map:S5(),gradientMap:_e}),n=new gt(new te(Fr,zr,Ri),t);n.position.set(0,zr/2,0),n.castShadow=!0,n.receiveShadow=!0,Se(n,.05),e.add(n),b(0,zr+.55,0,Fr+.8,1.1,Ri+.8,"#8d5345",.04,e),b(0,zr+1.85,0,Fr-3.5,1.5,5.2,"#b9b8b2",.03,e),b(0,zr+2.75,0,Fr-3,.35,5.8,"#5c6670",.025,e);for(const f of[-5.2,-1.6]){const d=new gt(new he(1.45,1.45,6.2,14),Ht("#c77b4b"));d.position.set(f,3.6,Ri/2+1.3),d.castShadow=!0,Se(d,.03),e.add(d);const h=new gt(new os(1.5,1.1,14),Ht("#b6bcc4"));h.position.set(f,7.25,Ri/2+1.3),Se(h,.02),e.add(h)}const i=new gt(new he(.85,1.35,21,12),Ht("#a84d3b"));i.position.set(7.6,10.5,-6.5),i.castShadow=!0,Se(i,.035),e.add(i),b(7.6,20.6,-6.5,2,.55,2,"#3f3a36",.02,e),ht(6.8,1.7,Pt({map:fp()}),4.5,4.8,Ri/2+.12,0,0,e),ht(6.8,1.7,Pt({map:fp()}),0,4.8,-Ri/2-.12,0,Math.PI,e);const o=Math.cos(Cu),s=Math.sin(Cu),r=Fr/2+.4,a=Ri/2+2.4,c=[[-r,-Ri/2-.4],[r,-Ri/2-.4],[r,a],[-r,a]].map(([f,d])=>[Ni[0]+f*o+d*s,Ni[1]-f*s+d*o]),l=c.map(f=>f[0]),u=c.map(f=>f[1]);Fe(c,[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)])}const x5={id:"jianguo-brewery",name:"建國啤酒廠・釀造大樓",category:"landmark",interactive:!0,position:Ni,replacesOsmIds:[1208976186],cameraView:{pos:[12,16,-730],target:[Ni[0],6.5,Ni[1]]},build:b5,interactions:[{id:"brewery-info",label:"查看建國啤酒廠歷史導覽",position:[39,-745],radius:4.5,onInteract:({openDialog:e})=>{e({title:"建國啤酒廠（原高砂麥酒株式會社）",text:"創立於 1919 年，位於長安東路以南、建國北路以西與八德路二段之間，為臺灣歷史最悠久的啤酒釀造工場，保留紅磚釀造大樓、糖化室與銅製糖化釜等珍貴工業文化遺產！"})}}],zones:[{priority:72,test:({x:e,z:t})=>Math.hypot(e-Ni[0],t-Ni[1])<=26?"建國啤酒廠園區":null}]},M5=Object.freeze(Object.defineProperty({__proto__:null,default:x5},Symbol.toStringTag,{value:"Module"})),ke=[-3e3,25011],w5=[-3e3,25115],T5=[-3e3,25055];function E5(){return Ut(768,160,(e,t,n)=>{e.fillStyle="#1f2b3d",e.fillRect(0,0,t,n),e.fillStyle="#e86c00",e.fillRect(0,0,28,n),e.fillRect(0,n-14,t,14),e.fillStyle="#32b3c2",e.fillRect(28,0,t-28,10),e.strokeStyle="#eef2f7",e.lineWidth=4,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#ffffff",e.font='900 50px "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("台灣高鐵 左營站（高雄高鐵）",t/2+12,58),e.fillStyle="#ffd166",e.font='900 28px "M PLUS Rounded 1c", sans-serif',e.fillText("THSR ZUOYING ・ KAOHSIUNG",t/2+12,114)})}function A5(){return Ut(640,144,(e,t,n)=>{e.fillStyle="#262b38",e.fillRect(0,0,t,n),e.fillStyle="#ffd000",e.fillRect(0,0,t,44);const i=16;for(let o=0;o*i<t;o++)e.fillStyle=o%2===0?"#232a4d":"#ffffff",e.fillRect(o*i,44,i,10);e.strokeStyle="#2a2c4a",e.lineWidth=5,e.strokeRect(3,3,t-6,n-6),e.fillStyle="#232a4d",e.font='900 25px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI WAITING ZONE ・ 計程車等待區",t/2,23),e.fillStyle="#ffd000",e.font='900 40px "Noto Sans TC", sans-serif',e.fillText("計程車乘車區（往屏東科技大學）",t/2,98)})}function R5(){return Ut(256,32,(e,t,n)=>{e.fillStyle="#ffd000",e.fillRect(0,0,t,n);for(let i=0;i<t;i+=16){const o=i/16%2===0;e.fillStyle=o?"#232a4d":"#ffffff",e.fillRect(i,4,16,12),e.fillStyle=o?"#ffffff":"#232a4d",e.fillRect(i,16,16,12)}})}function C5(e,t,n,i,o,s){const r=new at;r.position.set(e,0,t),r.rotation.y=n,i.add(r),b(0,.26,0,1.88,.2,4.35,"#2f3442",.015,r),b(0,.68,0,1.84,.68,4.2,"#ffd000",.025,r),b(0,1.24,-.1,1.56,.52,2.2,"#ffd000",.02,r),b(0,1.22,-.1,1.6,.4,1.98,"#2e3f56",.01,r),ht(3.4,.22,o,.935,.72,0,0,Math.PI/2,r),ht(3.4,.22,o,-.935,.72,0,0,-Math.PI/2,r),b(0,1.58,.05,.56,.18,.26,s,.012,r);const a=new he(.32,.32,.24,12);for(const[g,v]of[[-.92,1.28],[.92,1.28],[-.92,-1.28],[.92,-1.28]]){const m=new gt(a,Ht("#262b38"));m.rotation.z=Math.PI/2,m.position.set(g,.32,v),Se(m,.015),r.add(m)}const c=Math.cos(n),l=Math.sin(n),u=(g,v)=>ke[0]+e+g*c+v*l,f=(g,v)=>ke[1]+t-g*l+v*c,d=[u(-1,-2.2),u(1,-2.2),u(-1,2.2),u(1,2.2)],h=[f(-1,-2.2),f(1,-2.2),f(-1,2.2),f(1,2.2)];Me(Math.min(...d),Math.max(...d),Math.min(...h),Math.max(...h),{maxY:1.9})}function P5(){const e=new at;e.position.set(ke[0],0,ke[1]),Xt.add(e),kt(86,68,"#d8d5cd",0,.02,8,e),b(0,.25,0,74,.5,48,"#c8c6be",.03,e),b(0,3.6,0,54,6.4,28,"#f0ece0",.03,e);const t=new gt(new te(68,9.2,42),Ht("#7fc0e3",{transparent:!0,opacity:.58}));t.position.set(0,4.9,0),e.add(t);for(const a of[-34,-20,-6,6,20,34])b(a,5.1,-21.2,.85,9.8,.85,"#e8eaee",.03,e),b(a,5.1,21.2,.85,9.8,.85,"#e8eaee",.03,e);for(const a of[{y:10.2,w:78,d:48,h:.65,col:"#e8eaee"},{y:11.4,w:62,d:44,h:.65,col:"#f2f5f8"},{y:12.6,w:42,d:38,h:.6,col:"#ffffff"}])b(0,a.y,0,a.w,a.h,a.d,a.col,.04,e),b(0,a.y-.35,0,a.w-2,.32,a.d-2,"#4c6278",.02,e);b(0,13.05,0,36,.24,38.4,"#e86c00",.02,e),b(0,9.85,21.6,78.4,.3,.5,"#32b3c2",.02,e);const n=Pt({map:E5()});ht(18,3.75,n,0,7.6,21.6,0,0,e),ht(18,3.75,n,0,7.6,-21.6,0,Math.PI,e),Me(ke[0]-34.5,ke[0]+34.5,ke[1]-21.6,ke[1]+21.6,{maxY:14}),b(0,5.8,-30,86,.9,8.2,"#9fa5ad",.04,e);for(const a of[-30,0,30])b(a,2.7,-30,2.6,5.4,2.6,"#b8bcc4",.03,e),Me(ke[0]+a-1.4,ke[0]+a+1.4,ke[1]-31.4,ke[1]-28.6);b(0,7.8,-30,48,2.8,3.2,"#f8f7f2",.03,e),b(0,6.95,-30,48.2,.35,3.28,"#e86c00",.015,e),kt(16,86,"#dcd6c8",0,.016,66,e),kt(.7,74,"#e86c00",0,.022,64,e);const i=104;kt(24,28,"#d4cfc2",-10,.02,i,e),kt(5.6,28,"#5b6270",-16.5,.025,i,e),kt(.4,26,"#ffd000",-13.5,.03,i,e);for(const a of[i-5.2,i+5.2])b(-11.5,1.65,a,.3,3.3,.3,"#363a45",.018,e);b(-11,3.4,i,4.4,.28,12.6,"#363a45",.025,e),b(-11,3.6,i,4.55,.24,12.8,"#ffd000",.02,e),b(-11.2,.45,i,.65,.22,5.2,"#e86c00",.015,e),Me(ke[0]-12.2,ke[0]-10.6,ke[1]+i-5.5,ke[1]+i+5.5,{maxY:3.7});const o=Pt({map:A5()});ht(7.6,1.65,o,-8.7,3.45,i,0,Math.PI/2,e),ht(4.4,1,o,-11,3.45,i+6.45,0,0,e),ht(4.4,1,o,-11,3.45,i-6.45,0,Math.PI,e);const s=Pt({map:R5()}),r=Pt({color:"#fff3a8"});for(const a of[i-7,i,i+7])C5(-16.5,a,Math.PI,e,s,r);for(const[a,c,l]of[[-22,32,1.15],[22,32,1.15],[10,88,1.1],[-24,88,1.1]])Ne(ke[0]+a,ke[1]+c,l)}const I5={id:"kaohsiung-hsr",name:"高雄高鐵站（左營站）與計程車等待區",category:"landmark",interactive:!0,position:ke,replacesOsmIds:[111991261],cameraView:{pos:[-3040,22,25150],target:[-3e3,6,25040]},build:P5,interactions:[{id:"kaohsiung-hsr-taxi",label:"計程車等待區（前往屏東科技大學）",position:w5,radius:8.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"高雄高鐵站（左營）｜站前計程車等待區",text:"台灣小黃排班車隊已就緒！可直接搭乘計程車經國道與屏鵝公路前往國立屏東科技大學：",choices:[{label:"國立屏東科技大學（校門口）",sub:"屏東縣內埔鄉學府路 1 號｜國家公園大學・靜思湖",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{t==null||t(),n==null||n(2982,32024,{transitionLabel:"搭乘計程車｜高雄高鐵站 ➔ 國立屏東科技大學"})}}],autoOpenUrl:!1})}},{id:"kaohsiung-hsr-rail",label:"搭乘台灣高鐵北上（台北／台中）",position:T5,radius:9,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"台灣高鐵｜左營站（高雄高鐵站）",text:"歡迎來到高雄高鐵站！請選擇搭乘 700T 高鐵列車北上直達的車站：",choices:[{label:"台北車站（台灣高鐵北上直達）",sub:"直達台北車站四鐵共構大廳（BL12 / R10）",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{t==null||t(),n==null||n(-1765.2,-739,{transitionLabel:"搭乘台灣高鐵｜高雄高鐵站 ➔ 台北車站"})}},{label:"高鐵台中站（烏日站）",sub:"中停台中烏日站，可轉乘計程車前往東海大學",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{t==null||t(),n==null||n(-3007,15915,{transitionLabel:"搭乘台灣高鐵｜高雄高鐵站 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:e,z:t})=>Math.hypot(e-ke[0],t-ke[1])<=95?"高雄・高鐵左營站":null}]},L5=Object.freeze(Object.defineProperty({__proto__:null,default:I5},Symbol.toStringTag,{value:"Module"})),He=[-4545.2,8462.8],ro=19;function N5(){return Ut(256,256,(t,n,i)=>{t.fillStyle="#d9a036",t.fillRect(0,0,n,i);const o=4,s=4,r=n/o,a=i/s,c=["#e8b84a","#d9a036","#eec359","#d2972f"];for(let l=-1;l<=s;l++)for(let u=-1;u<=o;u++){const f=(u+.5)*r,d=(l+.5)*a;t.fillStyle=c[Math.abs(l*3+u*5)%c.length],t.beginPath(),t.moveTo(f,d-a*.5),t.lineTo(f+r*.5,d),t.lineTo(f,d+a*.5),t.lineTo(f-r*.5,d),t.closePath(),t.fill(),t.strokeStyle="#b47b20",t.lineWidth=3,t.stroke()}},[5,9])}function U5(){return Ut(640,224,(e,t,n)=>{e.fillStyle="#efe9dc",e.fillRect(0,0,t,n),e.fillStyle="#d9a036",e.fillRect(0,0,t,16),e.fillRect(0,n-16,t,16),e.strokeStyle="#2a2c4a",e.lineWidth=6,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#232a4d",e.font='900 44px "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("東海大學・路思義教堂",t/2,86),e.fillStyle="#8b6331",e.font='900 28px "M PLUS Rounded 1c", sans-serif',e.fillText("LUCE MEMORIAL CHAPEL",t/2,148)})}function D5(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#ffd000",e.fillRect(0,0,t,n),e.fillStyle="#232a4d",e.fillRect(0,0,t,78),e.strokeStyle="#2a2c4a",e.lineWidth=8,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#ffd000",e.font='900 48px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI",t/2,42),e.fillStyle="#232a4d",e.font='900 32px "Noto Sans TC", sans-serif',e.fillText("計程車招呼站",t/2,134),e.font='700 22px "Noto Sans TC", sans-serif',e.fillText("東海大學・路思義教堂",t/2,194)})}function O5(){return Ut(256,128,(e,t,n)=>{e.fillStyle="#ffd000",e.fillRect(0,0,t,n);const i=16;for(let o=0;o<t;o+=i)for(let s=0;s<2;s++)e.fillStyle=(o/i+s)%2===0?"#232a4d":"#fff7d6",e.fillRect(o,76+s*i,i,i);e.fillStyle="#232a4d",e.font='900 38px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI",t/2,40)})}function F5(){return Ut(192,96,(e,t,n)=>{e.fillStyle="#fff5b8",e.fillRect(0,0,t,n),e.strokeStyle="#2a2c4a",e.lineWidth=8,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#232a4d",e.font='900 48px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI",t/2,n/2+2)})}function z5(e,t){const n=e.getAttribute("position"),i=e.getAttribute("normal"),o=new Map,s=l=>`${Math.round(n.getX(l)*1e3)},${Math.round(n.getY(l)*1e3)},${Math.round(n.getZ(l)*1e3)}`;for(let l=0;l<n.count;l++){const u=s(l);let f=o.get(u);f||(f=new B,o.set(u,f)),f.x+=i.getX(l),f.y+=i.getY(l),f.z+=i.getZ(l)}for(const l of o.values())l.lengthSq()>1e-8&&l.normalize();const r=e.clone(),a=r.getAttribute("position");for(let l=0;l<a.count;l++){const u=o.get(s(l));a.setXYZ(l,a.getX(l)+u.x*t,a.getY(l)+u.y*t,a.getZ(l)+u.z*t)}a.needsUpdate=!0;const c=new gt(r,Gl);return c.castShadow=!1,c.receiveShadow=!1,c}function B5(e,t){function o(u,f,d){const h=u*(Math.PI/2),g=Math.pow(1-f,1.38),v=.92-.64*f,m=.78-.52*f,p=.34+6.56*g,_=.42+6.78*g,S=v+(p-v)*Math.pow(Math.sin(h),.88),y=m+(_-m)*Math.pow(Math.cos(h),.88),P=f*ro;if(!d)return[e*S,P,t*y];const E=.58-.24*f,A=Math.hypot(S,y)||1,R=Math.max(v*.86,S-S/A*E),M=Math.max(m*.86,y-y/A*E);return[e*R,P,t*M]}const s=[],r=[];function a(u,f,d,h,g,v){e*t<0?(s.push(...u,...d,...f),r.push(...h,...v,...g)):(s.push(...u,...f,...d),r.push(...h,...g,...v))}function c(u,f,d,h,g,v,m,p){a(u,f,d,g,v,m),a(u,d,h,g,m,p)}for(let u=0;u<12;u++){const f=u/12,d=(u+1)/12;for(let h=0;h<10;h++){const g=h/10,v=(h+1)/10,m=o(g,f,!1),p=o(v,f,!1),_=o(v,d,!1),S=o(g,d,!1);c(m,p,_,S,[g,f],[v,f],[v,d],[g,d]);const y=o(g,f,!0),P=o(v,f,!0),E=o(v,d,!0),A=o(g,d,!0);c(y,A,E,P,[g,f],[g,d],[v,d],[v,f])}}for(let u=0;u<10;u++){const f=u/10,d=(u+1)/10;c(o(f,0,!0),o(d,0,!0),o(d,0,!1),o(f,0,!1),[f,0],[d,0],[d,.05],[f,.05]),c(o(f,1,!1),o(d,1,!1),o(d,1,!0),o(f,1,!0),[f,.95],[d,.95],[d,1],[f,1])}for(let u=0;u<12;u++){const f=u/12,d=(u+1)/12;c(o(0,f,!0),o(0,f,!1),o(0,d,!1),o(0,d,!0),[0,f],[.05,f],[.05,d],[0,d]),c(o(1,f,!1),o(1,f,!0),o(1,d,!0),o(1,d,!1),[.95,f],[1,f],[1,d],[.95,d])}const l=new pe;return l.setAttribute("position",new Zt(s,3)),l.setAttribute("uv",new Zt(r,2)),l.computeVertexNormals(),l}function k5(e){const t=Ht("#9ed9f0",{transparent:!0,opacity:.72}),n=Ht("#3f3a36");for(const o of[-1,1]){const s=new at;e.add(s);const r=7;for(let a=0;a<r;a++){const c=a/r,l=(a+1)/r,u=(c+l)*.5,f=u*ro,d=Math.pow(1-u,1.38),h=o*(.36+6.45*d),g=2*(.92-.64*u),v=ro/r+.35,m=new gt(new te(g,v,.14),t);if(m.position.set(0,f,h),m.rotation.x=o*.34,s.add(m),a>0){const p=new gt(new te(g+.08,.12,.22),n);p.position.set(0,c*ro,o*(.36+6.45*Math.pow(1-c,1.38))),s.add(p)}}for(const a of[-.46,.46])b(a,1.65,o*6.8,.14,3.3,.18,n,.01,s);b(0,3.25,o*6.65,1.8,.18,.22,n,.01,s)}for(const o of[-1,1]){const s=new at;e.add(s);const r=7;for(let a=0;a<r;a++){const c=a/r,l=(a+1)/r,u=(c+l)*.5,f=u*ro,d=Math.pow(1-u,1.38),h=o*(.32+6.25*d),g=2*(.78-.52*u),v=ro/r+.35,m=new gt(new te(.14,v,g),t);if(m.position.set(h,f,0),m.rotation.z=-o*.32,s.add(m),a>0){const p=new gt(new te(.22,.12,g+.08),n);p.position.set(o*(.32+6.25*Math.pow(1-c,1.38)),c*ro,0),s.add(p)}}}const i=new gt(new te(.95,.45,.95),t);i.position.set(0,ro-.1,0),e.add(i)}function G5(e){const t="#9c7138";b(0,19.05,0,.62,.36,.62,"#7d5a2b",.02,e),b(0,20.25,0,.18,2.3,.18,t,.02,e),b(0,20.5,0,1.55,.18,.18,t,.02,e)}function H5(e){kt(9,7.6,"#5b6270",27.2+1,.022,-10.8,e),kt(8.2,.22,"#ffd000",27.2+1,.026,-10.8-3.4,e),kt(8.2,.22,"#ffd000",27.2+1,.026,-10.8+3.4,e);const i=27.2-2,o=-10.8-2.2;b(i,.15,o,.65,.3,.65,"#b9b8b2",.015,e),b(i,1.4,o,.12,2.4,.12,"#4a5261",.012,e),b(i,2.45,o,.96,.96,.1,"#ffd000",.015,e);const s=Pt({map:D5()});ht(.92,.92,s,i,2.45,o+.06,0,0,e),ht(.92,.92,s,i,2.45,o-.06,0,Math.PI,e),pn(He[0]+i,He[1]+o,.35);const r=27.2+2.7,a=-10.8+.2,c=new at;c.position.set(r,0,a),e.add(c);const l=new he(.34,.34,.26,12);for(const[h,g]of[[-.92,-1.3],[.92,-1.3],[-.92,1.3],[.92,1.3]]){const v=new gt(l,Ht("#2e3244"));v.rotation.z=Math.PI/2,v.position.set(h,.34,g),v.castShadow=!0,Se(v,.012),c.add(v);const m=new gt(new he(.18,.18,.28,10),Ht("#d8dce2"));m.rotation.z=Math.PI/2,m.position.set(h,.34,g),c.add(m)}b(0,.62,0,1.88,.66,4.3,"#ffd000",.02,c),b(0,1.18,.15,1.58,.56,2.25,"#ffd000",.02,c);const u=Pt({map:O5()});ht(2.3,.58,u,.96,.65,.05,0,Math.PI/2,c),ht(2.3,.58,u,-.96,.65,.05,0,-Math.PI/2,c);const f=Ht("#9ed9f0");b(0,1.16,.15,1.62,.42,1.85,f,.01,c),ht(1.38,.42,f,0,1.16,-.99,0,Math.PI,c),ht(1.38,.42,f,0,1.16,1.29,0,0,c),b(0,1.58,.15,.72,.26,.32,"#fff5b8",.012,c);const d=Pt({map:F5()});ht(.68,.24,d,0,1.58,.32,0,0,c),ht(.68,.24,d,0,1.58,-.02,0,Math.PI,c),b(-.62,.64,-2.16,.32,.16,.06,"#fff7cc",0,c),b(.62,.64,-2.16,.32,.16,.06,"#fff7cc",0,c),b(-.62,.66,2.16,.34,.16,.06,"#e63946",0,c),b(.62,.66,2.16,.34,.16,.06,"#e63946",0,c),Me(He[0]+r-1.05,He[0]+r+1.05,He[1]+a-2.25,He[1]+a+2.25,{maxY:2})}function V5(){const e=new at;e.position.set(He[0],0,He[1]),Xt.add(e),kt(34,34,"#7bc058",0,.018,0,e),kt(16.2,16.4,"#dcd5c6",0,.024,0,e),kt(4.4,12.6,"#d6cebe",0,.026,-13.2,e),kt(12,2,"#c8c0b0",18,.022,-10.8,e),b(0,.14,0,14.4,.28,14.8,"#ccc4b4",.02,e);const t=new ye({map:N5(),gradientMap:_e});for(const[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const a=B5(s,r),c=new gt(a,t);c.castShadow=!0,c.receiveShadow=!0,c.add(z5(a,.03)),e.add(c)}k5(e),G5(e);const n=-4.6,i=-14.2;b(n,.2,i,3.3,.4,.85,"#b8b0a2",.02,e),b(n,1,i,3,1.2,.42,"#e6dfd0",.02,e);const o=Pt({map:U5()});ht(2.9,1.02,o,n,1,i+.23,0,0,e),ht(2.9,1.02,o,n,1,i-.23,0,Math.PI,e),Me(He[0]+n-1.65,He[0]+n+1.65,He[1]+i-.5,He[1]+i+.5,{maxY:1.8});for(const[s,r,a]of[[-13.5,-13,1.2],[13.5,-13,1.15],[-14.2,-1.5,1.3],[14.2,1.5,1.25],[-13,13,1.2],[13,13,1.3]])Ne(He[0]+s,He[1]+r,a);H5(e),Me(He[0]-7,He[0]+7,He[1]-7,He[1]+7,{maxY:20.5})}const W5={id:"luce-chapel",name:"東海大學・路思義教堂",category:"landmark",interactive:!0,position:He,replacesOsmIds:[227101621],cameraView:{pos:[-4520,15,8425],target:[-4545.2,7.5,8462.8]},build:V5,interactions:[{id:"luce-chapel-guide",label:"東海大學・路思義教堂導覽",position:[-4545.2,8445],radius:7.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"東海大學｜路思義教堂（Luce Memorial Chapel）",text:`由建築大師貝聿銘與陳其寬於 1963 年設計建造的國定古蹟，是台灣現代主義建築最具代表性的地標之一！

四片金黃琉璃菱形面磚雙曲拋物面薄殼向上收束至 19 公尺高的頂脊，彼此以四道高挑天窗玻璃採光肋隔開，頂端豎立青銅十字架，前方即是開闊的文理大道與路思義草坪。`,choices:[{label:"前往東海大學・台灣大道校門",sub:"校園巡禮｜漫步文理大道與東海校門廣場",badge:"校門",badgeColor:"#2f6f4f",onSelect:()=>{t(),n(-4336,8095,{transitionLabel:"校園巡禮｜前往東海大學校門"})}},{label:"搭計程車返回高鐵台中站",sub:"由教堂旁計程車招呼站出發，直達高鐵台中站轉乘台灣高鐵",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{t(),n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}},{id:"tunghai-taxi-return",label:"搭計程車返回高鐵台中站",position:[-4518,8452],radius:6,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"東海大學｜計程車招呼站",text:`位於路思義教堂草坪東側的校園計程車招呼站。
可由此搭乘台灣小黃計程車沿台74線／台灣大道返回臺中烏日「高鐵台中站」，再轉乘高鐵北上台北車站。`,choices:[{label:"搭計程車返回高鐵台中站",sub:"直達高鐵台中站排班乘車區（[-3007, 15915]）",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{t(),n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:e,z:t})=>Math.hypot(e-He[0],t-He[1])<=26?"東海大學・路思義教堂":null}]},X5=Object.freeze(Object.defineProperty({__proto__:null,default:W5},Symbol.toStringTag,{value:"Module"})),Bi=[4162.3,4848.4],Pu=Math.atan2(4347.7-Bi[0],4977.8-Bi[1]),r0=[],id=-4,Kl=98,$5=Kl-id;function Y5(){return Ut(512,128,(e,t,n)=>{e.fillStyle="#253142",e.fillRect(0,0,t,n),e.fillStyle="#2fc4ae",e.fillRect(0,0,18,n),e.strokeStyle="#eef4f8",e.lineWidth=4,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#ffffff",e.font='900 38px "Noto Sans TC", sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText("貓空纜車 動物園站",38,48),e.fillStyle="#7ee8f0",e.font='900 24px "M PLUS Rounded 1c", sans-serif',e.fillText("MAOKONG GONDOLA  ・  ZOO STATION",40,94)})}function q5(e){const t=Math.max(0,Math.min(1,(e-4)/(Kl-4))),n=Math.sin(t*Math.PI)*-1.4;return 11.2+t*11.8+n}function dp(e,t,n,i,o,s){const r=i-t,a=o-n,c=Math.hypot(r,a),l=new he(.06,.06,c,6),u=new gt(l,Pt({color:"#2a2c4a"}));u.position.set(e,(n+o)/2,(t+i)/2),u.rotation.x=Math.atan2(r,a),s.add(u)}function hp(e,t,n){const i=new at;i.position.set(0,0,e),n.add(i),b(0,.5,0,3.8,1,3.2,"#b9b6ae",.02,i);for(const o of[-1,1])b(o,t/2,0,.5,t,.55,"#596373",.02,i);for(let o=3.5;o<t-1.5;o+=3.6)b(0,o,0,2,.28,.34,"#6e7785",.015,i);b(0,t-.3,0,6.2,.55,.9,"#4a5261",.02,i);for(const o of[-2.4,2.4]){const s=new gt(new he(.65,.65,.25,14),Ht("#ffb627"));s.rotation.z=Math.PI/2,s.position.set(o,t+.12,0),Se(s,.015),i.add(s)}}function Z5(e){const t=new at;b(0,1.25,0,.14,2.1,.14,"#3a424e",.01,t),b(0,2.28,0,.36,.22,.36,"#ffb627",.01,t),b(0,.52,0,1.65,.18,1.55,e?"#2fc4ae":"#f7f5ee",.015,t),b(0,-1.05,0,1.72,.24,1.62,e?"#7ee8f0":"#f3efe6",.015,t),b(0,-.82,0,1.74,.2,1.64,e?"#00a3c4":"#2fc4ae",.01,t);for(const[i,o]of[[-.72,-.68],[.72,-.68],[-.72,.68],[.72,.68]])b(i,-.25,o,.12,1.38,.12,"#3a424e",0,t);const n=new gt(new te(1.56,1.15,1.46),Ht(e?"#b3f5fa":"#9ed9f0",{transparent:!0,opacity:e?.45:.62}));return n.position.set(0,-.22,0),Se(n,.015),t.add(n),t}function j5(){r0.length=0;const e=new at;e.position.set(Bi[0],0,Bi[1]),e.rotation.y=Pu,Xt.add(e),kt(22,24,"#dad5c8",0,.02,-2,e),b(0,.35,0,15.6,.7,19.6,"#c4c0b6",.02,e),b(0,2.2,-1.5,13.6,3.8,15.2,"#e8e4da",.02,e),b(0,.5,-10.5,8.2,.9,3.2,"#b9b5ab",.015,e);for(const u of[-6.9,0,6.9])for(const f of[-9,-3,3,9])b(u,7.6,f,.45,14.8,.45,"#4a5261",.02,e);for(const u of[4.2,8.2,11.8])b(0,u,0,14.4,.38,18.6,"#5c6676",.02,e);const t=new gt(new te(13.5,8.2,17.6),Ht("#88c8e8",{transparent:!0,opacity:.64}));t.position.set(0,8.2,0),t.castShadow=!0,Se(t,.03),e.add(t),b(0,10.6,.8,11.4,1.1,14.5,"#d5d9e0",.015,e);const n=new gt(new te(16.4,.46,20.8),Ht("#4a5261"));n.position.set(0,14.4,0),n.rotation.x=-.08,n.castShadow=!0,Se(n,.03),e.add(n);const i=Pt({map:Y5()});ht(10.6,2.6,i,0,5.1,-9.35,0,Math.PI,e),ht(11.4,2.8,i,7.25,12.6,0,0,Math.PI/2,e),ht(11.4,2.8,i,-7.25,12.6,0,0,-Math.PI/2,e),hp(34,15.2,e),hp(Kl,23,e);for(const u of[-2.4,2.4])dp(u,id,11.2,34,15.2,e),dp(u,34,15.2,Kl,23,e);for(let u=0;u<8;u++){const f=u<4?1:-1,d=u%2===1,h=Z5(d);h.position.x=f>0?2.4:-2.4,e.add(h),r0.push({mesh:h,dir:f,phase:u%4/4})}const o=Math.cos(Pu),s=Math.sin(Pu),r=(u,f)=>Bi[0]+u*o+f*s,a=(u,f)=>Bi[1]-u*s+f*o,c=[r(-7.8,-9.8),r(7.8,-9.8),r(-7.8,9.8),r(7.8,9.8)],l=[a(-7.8,-9.8),a(7.8,-9.8),a(-7.8,9.8),a(7.8,9.8)];Me(Math.min(...c),Math.max(...c),Math.min(...l),Math.max(...l),{maxY:14.5})}function K5(e){for(const t of r0){t.phase=(t.phase+t.dir*e*.045+1)%1;const n=id+t.phase*$5,i=n<=4?11.2:q5(n);t.mesh.position.z=n,t.mesh.position.y=i-2.3}}const J5={id:"maokong-gondola",name:"貓空纜車動物園站",category:"landmark",interactive:!0,position:Bi,replacesOsmIds:[371323778],cameraView:{pos:[4138,15.5,4820],target:[4172,8.5,4856]},build:j5,update:K5,interactions:[{id:"gondola-ride",label:"貓空纜車動物園站乘車資訊",position:[4147,4838],radius:6.2,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"貓空纜車｜動物園站（起點站）",text:`全台最具代表性的高空觀光纜車系統，全長 4.03 公里，依序連接「動物園站 → 動物園南站 → 指南宮站 → 貓空站」。
採用現代鋼構桁架與玻璃帷幕車站設計，高空鋼索上交替行駛一般車廂與透明強化玻璃地板的「貓纜之眼」水晶車廂！`,choices:[{label:"前往臺北市立動物園大門",sub:"參觀《重返伊甸園》壁畫、大貓熊與長頸鹿迎賓廣場",badge:"動物園",badgeColor:"#5a7f61",onSelect:()=>{t(),n(4636,4541,{transitionLabel:"前往｜臺北市立動物園大門"})}},{label:"前往捷運動物園站（BR01）",sub:"搭台北捷運前往台北車站、政治大學或大安區",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{t(),n(4534.1,4570.4,{transitionLabel:"前往｜捷運動物園站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:e,z:t})=>Math.hypot(e-Bi[0],t-Bi[1])<=18?"貓空纜車・動物園站":null}]},Q5=Object.freeze(Object.defineProperty({__proto__:null,default:J5},Symbol.toStringTag,{value:"Module"})),Fo=[5052,5822],mo=.45,Jl=[5033,5778],t3=[{x:4981,z:5712,w:19,d:19,rot:mo},{x:5021,z:5745,w:11,d:14,rot:mo},{x:5029,z:5731,w:11,d:15,rot:mo},{x:5037,z:5744,w:26,d:32,rot:mo}];function pp(e="THE AFFILIATED HIGH SCHOOL OF NCCU"){return Ut(512,136,(t,n,i)=>{t.fillStyle="#ece8dd",t.fillRect(0,0,n,i),t.fillStyle="#1f3c8f",t.fillRect(0,0,n,14),t.fillRect(0,i-14,n,14),t.strokeStyle="#2a2c4a",t.lineWidth=4,t.strokeRect(4,4,n-8,i-8),t.fillStyle="#1f3c8f",t.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("國立政大附中",n/2,52),t.fillStyle="#3b2c20",t.font='900 19px "M PLUS Rounded 1c", sans-serif',t.fillText(e,n/2,100)})}function e3(){return Ut(256,320,(e,t,n)=>{e.fillStyle="#346d5f",e.fillRect(0,0,t,n),e.fillStyle="#bc6146",e.fillRect(16,16,t-32,n-32),e.strokeStyle="#f8f8f0",e.lineWidth=3,e.strokeRect(16,16,t-32,n-32),e.beginPath(),e.moveTo(16,n/2),e.lineTo(t-16,n/2),e.stroke(),e.beginPath(),e.arc(t/2,n/2,26,0,Math.PI*2),e.stroke()})}function mp(e,t,n,i,o,s,r){const a=Math.cos(n),c=Math.sin(n);return[[-s,-r],[s,-r],[s,r],[-s,r]].map(([l,u])=>{const f=i+l,d=o+u;return[e+f*a+d*c,t-f*c+d*a]})}function n3(){const e=new at;Xt.add(e);const t=new at;t.position.set(Fo[0],0,Fo[1]),t.rotation.y=mo,e.add(t),kt(18,10,"#dcd4c4",0,.02,0,t);for(const r of[-5,5])b(r,2.2,0,1.2,4.4,1.2,"#9c9e99",.025,t),b(r,4.55,0,1.4,.35,1.4,"#c77563",.02,t),Fe(mp(Fo[0],Fo[1],mo,r,0,.68,.68));b(0,4.2,0,11.2,.55,.9,"#a57a4f",.02,t);const n=pp();b(-7.8,1.35,.2,4.2,2.7,.65,"#ece6d8",.025,t),ht(3.8,1,Pt({map:n}),-7.8,1.45,.58,0,0,t),ht(3.8,1,Pt({map:n}),-7.8,1.45,-.18,0,Math.PI,t),Fe(mp(Fo[0],Fo[1],mo,-7.8,.2,2.15,.42));const i=new at;i.position.set(Jl[0],20.5,Jl[1]),i.rotation.y=mo,e.add(i),b(0,1.1,0,14.2,2.2,.75,"#ece8dd",.02,i);const o=pp("文山區・政大一街 353 號");ht(13.6,2,Pt({map:o}),0,1.1,.42,0,0,i),ht(13.6,2,Pt({map:o}),0,1.1,-.42,0,Math.PI,i);const s=e3();for(const r of t3){const a=new at;a.position.set(r.x,.03,r.z),a.rotation.y=r.rot,e.add(a),ht(r.w,r.d,Pt({map:s}),0,0,0,-Math.PI/2,0,a)}Ne(5044,5816,1.1),Ne(5060,5824,1.15)}const i3={id:"nccu-ahs",name:"國立政大附中",category:"landmark",interactive:!0,position:Fo,cameraView:{pos:[5074,14,5852],target:[5046,5,5810]},build:n3,interactions:[{id:"nccu-ahs-info",label:"查看政大附中校園導覽",position:[5050,5830],radius:4.2,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"國立政治大學附屬高級中學（政大附中）",text:"位於臺北市文山區政大一街 353 號的山坡開放校園，以「沒有圍牆與制服」的生態綠建築與開放式籃球場群聞名，沿政大一街下坡即可前往清溪綠地或政大正門。",choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"沿政大一街下坡前往親水步道與百年老朴樹",badge:"綠地",badgeColor:"#365842",onSelect:()=>{t==null||t(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往國立政治大學正門",sub:"下山經指南路二段返回四維道校門",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{t==null||t(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學正門"})}}],autoOpenUrl:!1})}}],zones:[{priority:74,test:({x:e,z:t})=>Math.hypot(e-Jl[0],t-Jl[1])<=125?"文山區・政大附中":null}]},o3=Object.freeze(Object.defineProperty({__proto__:null,default:i3},Symbol.toStringTag,{value:"Module"})),ki=[4129,5806],ta=-.213;function gp(e,t,n="#b86d57"){return Ut(512,144,(i,o,s)=>{i.fillStyle="#ece6d8",i.fillRect(0,0,o,s),i.fillStyle=n,i.fillRect(0,0,o,14),i.fillRect(0,s-14,o,14),i.strokeStyle="#2a2c4a",i.lineWidth=5,i.strokeRect(4,4,o-8,s-8),i.fillStyle="#232a4d",i.font='900 46px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e,o/2,54),i.fillStyle="#5c493e",i.font='900 22px "M PLUS Rounded 1c", sans-serif',i.fillText(t,o/2,106)})}function s3(e,t,n,i){const o=Math.cos(ta),s=Math.sin(ta),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[ki[0]+(e+l)*o+(t+u)*s,ki[1]-(e+l)*s+(t+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function Iu(e,t,n,i){const{pts:o,bbox:s}=s3(e,t,n/2,i/2);Fe(o,s)}function r3(){const e=new at;e.position.set(ki[0],0,ki[1]),e.rotation.y=ta,Xt.add(e),kt(36,16,"#dcd4c4",0,.018,2,e),kt(12.2,22,"#626a78",0,.022,4,e),kt(1,18,"#c7bfb0",-5.6,.025,4,e),kt(1,18,"#c7bfb0",5.6,.025,4,e);const t=Pt({map:gp("國立政治大學","NATIONAL CHENGCHI UNIVERSITY")}),n=Pt({map:gp("親 愛 精 誠","NCCU ・ SINCE 1927","#232a4d")});for(const c of[-1,1]){const l=c*6.4;b(l,1.85,0,1.35,3.7,1.35,"#dfd6c5",.03,e),b(l,3.85,0,1.55,.35,1.55,"#b86d57",.02,e),Iu(l,0,1.45,1.45);const u=c*12.6;b(u,1.1,0,10.8,2.2,.85,"#dfd6c5",.03,e),b(u,2.28,0,11.1,.24,1.05,"#b86d57",.02,e),b(u,.45,-1.15,9.6,.9,1.2,"#4f8c54",.02,e),Iu(u,0,10.8,1.05)}ht(5.8,1.62,t,12.6,1.2,-.45,0,Math.PI,e),ht(5.8,1.62,t,12.6,1.2,.45,0,0,e),ht(5.2,1.46,n,-12.6,1.2,-.45,0,Math.PI,e),ht(5.2,1.46,n,-12.6,1.2,.45,0,0,e);const i=-11.5,o=5.2;b(i,1.55,o,5.8,3.1,4.4,"#ece6d8",.03,e),b(i,3.25,o-.3,6.8,.34,5.4,"#b86d57",.025,e);const s=new gt(new te(5.1,1.3,4.52),Ht("#8bc7e8",{transparent:!0,opacity:.72}));s.position.set(i,1.85,o),Se(s,.015),e.add(s),Iu(i,o,5.9,4.5);const r=Math.cos(ta),a=Math.sin(ta);for(const[c,l,u]of[[-16.8,-2.8,1.15],[16.8,-2.8,1.15],[-8.5,11.2,1.2],[8.5,11.2,1.2]])Ne(ki[0]+c*r+l*a,ki[1]-c*a+l*r,u)}const a3={id:"nccu-gate",name:"國立政治大學正門（四維道入口）",category:"landmark",interactive:!0,position:ki,replacesOsmIds:[1435674034],cameraView:{pos:[4124,9.5,5776],target:[4130,3.5,5808]},build:r3,interactions:[{id:"nccu-gate-guide",label:"國立政治大學正門導覽",position:[4134,5802],radius:7.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"國立政治大學｜指南路正門・四維道入口",text:`政大正門位於文山區指南路二段 64 號，採開放融入社區的設計語彙：暖石紅陶校門矮牆與「親愛精誠」銘牌後方，是筆直延伸的四維道中軸，直通歷史建築「果夫樓」、「志希樓」與校園社交核心「羅馬廣場」。

沿指南路與環山道向南可抵達政大操場與體育館，向東南走則可造訪北政國中、政大實小與清溪綠地。`,choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"賞溪聽泉、探訪百年老朴樹與百年石板土地公廟",badge:"綠地",badgeColor:"#365842",onSelect:()=>{t==null||t(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往北政國中・政大實小生活圈",sub:"探索指南路三段學區街道與兩校校門",badge:"學區",badgeColor:"#2f6f4f",onSelect:()=>{t==null||t(),n==null||n(4526,6134,{transitionLabel:"前往｜北政國中・政大實小"})}},{label:"前往政大操場・體育館",sub:"景美溪畔 400m 田徑場、體育館、網球場與河堤球場",badge:"運動",badgeColor:"#c85038",onSelect:()=>{t==null||t(),n==null||n(4026,6008,{transitionLabel:"前往｜政大操場・體育館"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:e,z:t})=>Math.hypot(e-ki[0],t-ki[1])<=24?"政治大學・四維道正門":null}]},l3=Object.freeze(Object.defineProperty({__proto__:null,default:a3},Symbol.toStringTag,{value:"Module"})),ea=[3976.5,6017.2],na=.436,c3=[[4023.1,6001.7],[4016.5,5988.2],[4027.9,5982.6],[4034.5,5996.2]],Br=[[3924.5,6041],[3910.4,6047.4],[3902.7,6030.3],[3858.8,6050],[3866.9,6068.1],[3858.2,6072],[3880.5,6121.7],[3889,6117.8],[3896.4,6134.4],[3919,6124.3],[3940.4,6114.7],[3933,6098.2],[3947.3,6091.8],[3936,6066.7]];function u3(){return Ut(512,896,(e,t,n)=>{e.fillStyle="#7cb356",e.fillRect(0,0,t,n);const i=24,o=24,s=t-i*2,r=n-o*2,a=s/2,c=h=>{const g=i+h,v=o+h,m=s-h*2,p=r-h*2,_=Math.max(8,a-h);e.beginPath(),e.arc(g+_,v+_,_,Math.PI,0),e.lineTo(g+m,v+p-_),e.arc(g+_,v+p-_,_,0,Math.PI),e.closePath()};e.fillStyle="#b55240",c(0),e.fill(),e.strokeStyle="rgba(255,255,255,0.72)",e.lineWidth=2;for(let h=1;h<=7;h++)c(h*10),e.stroke();e.save(),c(84),e.fillStyle="#5fa34b",e.fill(),e.clip(),e.fillStyle="#6ab252";for(let h=100;h<n-100;h+=44)e.fillRect(0,h,t,22);e.restore(),e.strokeStyle="#f8f8f2",e.lineWidth=3;const l=128,u=190,f=t-l*2,d=n-u*2;e.strokeRect(l,u,f,d),e.beginPath(),e.moveTo(l,n/2),e.lineTo(l+f,n/2),e.stroke(),e.beginPath(),e.arc(t/2,n/2,46,0,Math.PI*2),e.stroke(),e.strokeRect(t/2-68,u,136,56),e.strokeRect(t/2-68,u+d-56,136,56)})}function f3(){return Ut(512,512,(e,t,n)=>{e.fillStyle="#356c54",e.fillRect(0,0,t,n);const i=2,o=2,s=28,r=(t-s*3)/i,a=(n-s*3)/o;for(let c=0;c<o;c++)for(let l=0;l<i;l++){const u=s+l*(r+s),f=s+c*(a+s);e.fillStyle="#2f5a7a",e.fillRect(u,f,r,a),e.strokeStyle="#f5f6ee",e.lineWidth=3,e.strokeRect(u,f,r,a),e.beginPath(),e.moveTo(u,f+a/2),e.lineTo(u+r,f+a/2),e.moveTo(u+r*.14,f),e.lineTo(u+r*.14,f+a),e.moveTo(u+r*.86,f),e.lineTo(u+r*.86,f+a),e.stroke()}})}function d3(){return Ut(512,512,(e,t,n)=>{e.fillStyle="#62a44c",e.fillRect(0,0,t,n),e.fillStyle="#c78858",e.beginPath(),e.moveTo(96,n-96),e.lineTo(290,n-96),e.arc(96,n-96,194,0,-Math.PI/2,!0),e.closePath(),e.fill(),e.fillStyle="#5a9c46",e.save(),e.translate(185,n-185),e.rotate(-Math.PI/4),e.fillRect(-58,-58,116,116),e.restore(),e.fillStyle="#b97748",e.beginPath(),e.arc(185,n-185,16,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(96,n-96,26,0,Math.PI*2),e.fill(),e.strokeStyle="#f7f7f0",e.lineWidth=4,e.beginPath(),e.moveTo(96,n-96),e.lineTo(t-24,n-96),e.moveTo(96,n-96),e.lineTo(96,24),e.stroke()})}function h3(){return Ut(512,320,(e,t,n)=>{e.fillStyle="#2d6d68",e.fillRect(0,0,t,n),e.fillStyle="#b85c42",e.fillRect(24,24,t-48,n-48),e.strokeStyle="#f7f7f2",e.lineWidth=4,e.strokeRect(24,24,t-48,n-48),e.beginPath(),e.moveTo(t/2,24),e.lineTo(t/2,n-24),e.stroke(),e.beginPath(),e.arc(t/2,n/2,36,0,Math.PI*2),e.stroke(),e.strokeRect(24,n/2-38,72,76),e.strokeRect(t-96,n/2-38,72,76)})}function o2(e,t,n="#20427a"){return Ut(512,128,(i,o,s)=>{i.fillStyle="#f4efe2",i.fillRect(0,0,o,s),i.fillStyle=n,i.fillRect(0,0,o,14),i.fillRect(0,s-14,o,14),i.strokeStyle="#2a2c4a",i.lineWidth=4,i.strokeRect(4,4,o-8,s-8),i.fillStyle=n,i.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e,o/2,48),i.fillStyle="#4e463e",i.font='700 20px "M PLUS Rounded 1c", sans-serif',i.fillText(t,o/2,96)})}function p3(e){let t=0,n=0;for(const[f,d]of Br)t+=f,n+=d;const i=t/Br.length,o=n/Br.length,s=new pr;Br.forEach(([f,d],h)=>{const g=f-i,v=-(d-o);h===0?s.moveTo(g,v):s.lineTo(g,v)}),s.closePath();const r=14.5,a=new ir(s,{depth:r,bevelEnabled:!1});a.rotateX(-Math.PI/2);const c=new gt(a,Ht("#e5dfd2"));c.position.set(i,0,o),c.castShadow=!0,c.receiveShadow=!0,e.add(c),Se(c);const l=new at;l.position.set(i,r,o),l.rotation.y=na,e.add(l),b(0,1.1,0,44,2.2,58,"#4b6982",.02,l),b(0,2.6,0,32,1.3,48,"#5f7e98",.02,l),b(0,3.8,12,16,2.2,.9,"#f4efe2",.02,l);const u=o2("國立政治大學 體育館","NCCU GYMNASIUM","#20427a");ht(15.2,2,Pt({map:u}),0,3.8,12.52,0,0,l),ht(15.2,2,Pt({map:u}),0,3.8,11.48,0,Math.PI,l),Fe(Br)}function m3(e){const t=new at;t.position.set(4025.5,0,5992.2),t.rotation.y=na,e.add(t),b(0,.7,0,12.6,1.4,15,"#d8d2c5",.02,t),b(1.4,2,0,9.6,1.4,15,"#ccc5b7",.02,t),b(2.8,3.4,0,6.8,1.8,14.8,"#e8e2d5",.02,t),b(1.8,5.2,0,9.2,.5,15.6,"#395a7a",.02,t);const n=o2("政大綜合運動場","NCCU TRACK & FIELD","#b55240");ht(11,1.35,Pt({map:n}),-2.85,5.2,0,0,-Math.PI/2,t),Fe(c3)}function g3(){const e=new at;Xt.add(e);const t=new at;t.position.set(ea[0],.03,ea[1]),t.rotation.y=na,e.add(t),ht(74,126,Pt({map:u3()}),0,0,0,-Math.PI/2,0,t),m3(e),p3(e);const n=new at;n.position.set(4086,.03,6041),n.rotation.y=na,e.add(n),ht(48,56,Pt({map:f3()}),0,0,0,-Math.PI/2,0,n);const i=new at;i.position.set(3806,.03,6152),e.add(i),ht(86,86,Pt({map:d3()}),0,0,0,-Math.PI/2,0,i);const o=h3();for(const[s,r,a]of[[3815,5975,0],[3814,6014,0],[3949,6125,na]]){const c=new at;c.position.set(s,.03,r),c.rotation.y=a,e.add(c),ht(28,16,Pt({map:o}),0,0,0,-Math.PI/2,0,c)}for(const[s,r,a]of[[4035,5972,1.1],[4042,6015,1.05],[3965,6085,1.15]])Ne(s,r,a)}const v3={id:"nccu-track-field",name:"國立政治大學操場・體育館",category:"landmark",interactive:!0,position:ea,replacesOsmIds:[194445768,223360208],cameraView:{pos:[4055,22,6048],target:[3976,3,6017]},build:g3,interactions:[{id:"nccu-track-info",label:"查看政大操場・體育館導覽",position:[4026,6008],radius:4.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"國立政治大學｜綜合運動場・體育館園區",text:"緊鄰景美溪與環山一道的政大運動園區，涵蓋 400 公尺 8 道紅色 PU 田徑場、中央足球場、司令台、政大體育館、四維網球場及河堤棒壘／籃球場，是校隊訓練與師生傍晚慢跑的熱門地標。",choices:[{label:"前往國立政治大學正門（四維道）",sub:"返回指南路二段校門與校園中軸",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{t==null||t(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學正門"})}},{label:"前往北政國中・政大實小生活圈",sub:"沿指南路三段造訪學區街道",badge:"學區",badgeColor:"#2f6f4f",onSelect:()=>{t==null||t(),n==null||n(4526,6134,{transitionLabel:"前往｜北政國中・政大實小"})}},{label:"前往臺北市立動物園站（文湖線）",sub:"沿新光路一段／二段前往捷運站與動物園",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{t==null||t(),n==null||n(4480.76,4605.34,{transitionLabel:"前往｜動物園捷運站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:e,z:t})=>Math.hypot(e-ea[0],t-ea[1])<=95?"文山區・政大操場・體育館":null}]},_3=Object.freeze(Object.defineProperty({__proto__:null,default:v3},Symbol.toStringTag,{value:"Module"})),Ie=[2962,32036],zo=[2982,32024];function y3(){return Ut(640,148,(e,t,n)=>{e.fillStyle="#24523a",e.fillRect(0,0,t,n),e.fillStyle="#f0c94a",e.fillRect(0,0,t,12),e.fillRect(0,n-12,t,12),e.strokeStyle="#ece6d8",e.lineWidth=4,e.strokeRect(6,16,t-12,n-32),e.fillStyle="#ffffff",e.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("國立屏東科技大學",t/2,56),e.fillStyle="#a8e6a3",e.font='900 18px "M PLUS Rounded 1c", sans-serif',e.fillText("NATIONAL PINGTUNG UNIVERSITY OF SCIENCE & TECHNOLOGY",t/2,104)})}function S3(){return Ut(360,112,(e,t,n)=>{e.fillStyle="#232a4d",e.fillRect(0,0,t,n),e.fillStyle="#ffd000",e.fillRect(0,0,t,34),e.fillStyle="#232a4d",e.font='900 20px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI STAND ・ 屏科大招呼站",t/2,17),e.fillStyle="#ffd000",e.font='900 30px "Noto Sans TC", sans-serif',e.fillText("往 高雄高鐵站（左營）",t/2,74)})}function b3(){const e=new at;e.position.set(Ie[0],0,Ie[1]),Xt.add(e),kt(42,28,"#86c35a",0,.015,0,e),kt(14,24,"#dcd4c4",0,.022,0,e);for(const a of[-1,1])b(a*9.2,1.4,0,6.4,2.8,1,"#ece6d8",.03,e),b(a*9.2,2.95,0,6.8,.3,1.2,"#2f6f4f",.02,e),b(a*9.2,.45,1.1,5.8,.9,1,"#4c9a47",.02,e),Me(Ie[0]+a*9.2-3.3,Ie[0]+a*9.2+3.3,Ie[1]-.8,Ie[1]+1.6);const t=Pt({map:y3()});ht(5.8,1.35,t,-9.2,1.5,.56,0,0,e),ht(5.8,1.35,t,-9.2,1.5,-.56,0,Math.PI,e);for(const a of[-5.5,5.5])b(a,2.6,0,1.1,5.2,1.1,"#dfd6c5",.025,e),Me(Ie[0]+a-.6,Ie[0]+a+.6,Ie[1]-.6,Ie[1]+.6);const n=new gt(new te(7.6,.35,3.2),Ht("#2f6f4f"));n.position.set(-3.2,5.95,0),n.rotation.z=.22,Se(n,.025);const i=new gt(new te(7.6,.35,3.2),Ht("#2f6f4f"));i.position.set(3.2,5.95,0),i.rotation.z=-.22,Se(i,.025),e.add(n,i),b(4.8,1.45,-3.4,3.2,2.9,2.8,"#ece6d8",.025,e),b(4.8,3.05,-3.4,4.2,.3,3.8,"#c77563",.02,e),Me(Ie[0]+3.1,Ie[0]+6.5,Ie[1]-4.9,Ie[1]-1.9),kt(12,8.5,"#58b4e3",-14.5,.028,-6.5,e),b(-14.5,.18,-1.8,6.2,.3,1.8,"#a57a4f",.018,e);const o=zo[0]-Ie[0],s=zo[1]-Ie[1];kt(8,7,"#d4cfc2",o,.02,s,e),b(o+3.2,1.6,s,.24,3.2,.24,"#363a45",.015,e),b(o+3.2,3.25,s,3.2,.24,2.2,"#ffd000",.02,e);const r=Pt({map:S3()});ht(2.4,.75,r,o+3.2,2.7,s+1.15,0,0,e),ht(2.4,.75,r,o+3.2,2.7,s-1.15,0,Math.PI,e),b(o+4.8,.55,s,1.8,.65,4,"#ffd000",.02,e),b(o+4.8,1.1,s,1.5,.48,2,"#ffd000",.015,e),Me(zo[0]+2.8,zo[0]+5.8,zo[1]-2.2,zo[1]+2.2,{maxY:3.4});for(const[a,c,l]of[[-16,4.5,1.35],[-12,8.5,1.25],[14,5,1.3],[14,-7,1.2]])Ne(Ie[0]+a,Ie[1]+c,l)}const x3={id:"npust-gate",name:"國立屏東科技大學正門",category:"landmark",interactive:!0,position:Ie,cameraView:{pos:[2988,12,32068],target:[Ie[0],3.5,Ie[1]]},build:b3,interactions:[{id:"npust-taxi-back",label:"搭乘計程車返回高雄高鐵站",position:zo,radius:6.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"屏科大校門｜計程車招呼站",text:"計程車司機已準備好載您回到高鐵左營站轉乘台灣高鐵！",choices:[{label:"高雄高鐵站（左營站計程車等待區）",sub:"經國道返回高鐵左營站，可轉乘高鐵北上台中／台北",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{t==null||t(),n==null||n(-3e3,25115,{transitionLabel:"搭乘計程車｜屏東科技大學 ➔ 高雄高鐵站（左營）"})}}],autoOpenUrl:!1})}},{id:"npust-guide",label:"查看屏東科技大學導覽",position:[2962,32042],radius:4.5,onInteract:({openDialog:e})=>{e({title:"國立屏東科技大學（NPUST）",text:"位於屏東縣內埔鄉老埤村學府路 1 號，全臺單一校區面積最廣闊，擁有熱帶樹海、牧草草原、靜思湖與野生動物收容中心等豐富自然景觀，素有「國家公園大學」美譽！"})}}],zones:[{priority:80,test:({x:e,z:t})=>Math.hypot(e-Ie[0],t-Ie[1])<=36?"屏東・國立屏東科技大學":null}]},M3=Object.freeze(Object.defineProperty({__proto__:null,default:x3},Symbol.toStringTag,{value:"Module"})),oi=[-141.8,-450.1];let Ys=null,$o=null,Lu=0;function w3(){const e=new at;e.position.set(oi[0],0,oi[1]),Xt.add(e),kt(16,16,"#86c35a",0,.014,0,e);const t=new gt(new he(5.6,5.6,.06,20),Ht("#d8d0c0"));t.position.set(0,.03,0),t.receiveShadow=!0,e.add(t);const n=new gt(new he(3.25,3.45,.56,20),Ht("#ece6d8"));n.position.set(0,.3,0),n.castShadow=!0,n.receiveShadow=!0,Se(n,.03),e.add(n);const i=new gt(new he(2.92,2.92,.44,20),Ht("#58b4e3",{transparent:!0,opacity:.88}));i.position.set(0,.34,0),e.add(i);const o=new gt(new he(.42,.58,2.1,14),Ht("#dfd6c5"));o.position.set(0,1.15,0),o.castShadow=!0,Se(o,.025),e.add(o);const s=new gt(new he(1.55,.95,.28,16),Ht("#ece6d8"));s.position.set(0,1.35,0),s.castShadow=!0,Se(s,.02),e.add(s);const r=new gt(new he(.92,.52,.24,14),Ht("#ece6d8"));r.position.set(0,2.18,0),r.castShadow=!0,Se(r,.02),e.add(r),Ys=new gt(new he(.14,.34,1.25,10),Ht("#bce6fb",{transparent:!0,opacity:.78})),Ys.position.set(0,2.85,0),e.add(Ys),$o=new gt(new rs(1.4,.06,8,20),Ht("#eef8fe",{transparent:!0,opacity:.75})),$o.rotation.x=Math.PI/2,$o.position.set(0,.58,0),e.add($o);for(const[a,c,l]of[[0,4.5,0],[0,-4.5,Math.PI],[4.5,0,Math.PI/2],[-4.5,0,-Math.PI/2]]){const u=new at;u.position.set(a,0,c),u.rotation.y=l,b(0,.42,0,1.8,.14,.56,"#a57a4f",.015,u),b(-.7,.2,0,.14,.4,.44,"#3f3a36",.01,u),b(.7,.2,0,.14,.4,.44,"#3f3a36",.01,u),e.add(u)}pn(oi[0],oi[1],3.6)}function T3(e){if(Lu+=e,Ys){const t=.92+Math.sin(Lu*5.2)*.14;Ys.scale.set(1,t,1),Ys.position.y=2.3+.58*t}if($o){const t=.9+Lu*.75%.85;$o.scale.set(t,t,1),$o.material.opacity=Math.max(.15,.8-(t-.9)*.7)}}const E3={id:"ntut-fountain",name:"北科大校園噴水池",category:"landmark",interactive:!0,position:oi,cameraView:{pos:[-130,6.5,-438],target:[oi[0],1.4,oi[1]]},build:w3,update:T3,interactions:[{id:"ntut-fountain-info",label:"欣賞北科大校園噴水池",position:[oi[0],oi[1]+4.8],radius:3.4,onInteract:({openDialog:e})=>{e({title:"臺北科技大學・校園噴水池",text:"位於北科大校園教學大樓旁綠地的景觀噴水池，雙層暖石水盤伴隨清涼水花與周圍木長椅，是師生下課休憩散步的小天地！"})}}],zones:[{priority:74,test:({x:e,z:t})=>Math.hypot(e-oi[0],t-oi[1])<=10?"臺北科技大學・噴水池廣場":null}]},A3=Object.freeze(Object.defineProperty({__proto__:null,default:E3},Symbol.toStringTag,{value:"Module"})),Gi=[40.5,-293.5],ia=-.059;function R3(){return Ut(640,160,(e,t,n)=>{e.fillStyle="#1d366f",e.fillRect(0,0,t,n),e.fillStyle="#c69b3c",e.fillRect(0,0,t,12),e.fillRect(0,n-12,t,12),e.strokeStyle="#ece6d8",e.lineWidth=4,e.strokeRect(8,16,t-16,n-32),e.fillStyle="#ffffff",e.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("國立臺北科技大學",t/2,62),e.fillStyle="#f0c94a",e.font='900 18px "M PLUS Rounded 1c", sans-serif',e.fillText("NATIONAL TAIPEI UNIVERSITY OF TECHNOLOGY",t/2,114)})}function C3(e,t,n,i){const o=Math.cos(ia),s=Math.sin(ia),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[Gi[0]+(e+l)*o+(t+u)*s,Gi[1]-(e+l)*s+(t+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function gl(e,t,n,i){const{pts:o,bbox:s}=C3(e,t,n/2,i/2);Fe(o,s)}function P3(){const e=new at;e.position.set(Gi[0],0,Gi[1]),e.rotation.y=ia,Xt.add(e),kt(26,12,"#dcd4c4",0,.02,0,e),kt(10.5,14,"#cfc5b4",-2.5,.024,0,e),b(-10.5,1.4,.2,6.2,2.8,1,"#9c9e99",.03,e),b(-10.5,2.95,.2,6.5,.3,1.25,"#8a6a42",.02,e),b(-10.5,1.4,-.42,5.4,2.1,.22,"#4c9a47",.02,e),b(-10.5,1.4,.82,5.4,2.1,.22,"#4c9a47",.02,e),gl(-10.5,.2,6.4,1.5);const t=Pt({map:R3()});ht(5.8,1.45,t,-10.5,1.55,.96,0,0,e),ht(5.8,1.45,t,-10.5,1.55,-.56,0,Math.PI,e),kt(4.8,3.2,"#58b4e3",-10.5,.03,-3.2,e),b(-10.5,.2,-3.2,5.2,.38,3.6,"#b9b8b2",.02,e),gl(-10.5,-3.2,5.2,3.6);for(const a of[-6.8,2.4])b(a,2.2,.2,.9,4.4,.9,"#9c9e99",.025,e),b(a,4.55,.2,1.2,.35,1.2,"#2f6f4f",.02,e),gl(a,.2,1,1);for(let a=-5;a<=1;a++)b(-2.2+a*1.15,4.65,.2,.22,.28,2.2,"#8a6a42",.015,e);const n=6.9,i=.4;b(n,1.65,i,7.8,3.3,5.8,"#ece6d8",.03,e),b(n,3.48,i+.35,8.6,.36,6.8,"#2f6f4f",.025,e),b(n,.55,i,8,1.1,6,"#c77563",.02,e);const o=new gt(new te(6.8,1.35,5.92),Ht("#8bc7e8",{transparent:!0,opacity:.72}));o.position.set(n,2,i),Se(o,.015),e.add(o),gl(n,i,8,6);const s=Math.cos(ia),r=Math.sin(ia);for(const[a,c,l]of[[-14.6,-1.8,1.1],[12.4,-2.5,1.1]]){const u=Gi[0]+a*s+c*r,f=Gi[1]-a*r+c*s;Ne(u,f,l)}}const I3={id:"ntut-gate",name:"國立臺北科技大學正門",category:"landmark",interactive:!0,position:Gi,replacesOsmIds:[315840552],cameraView:{pos:[40.5,9.5,-268],target:[40.5,2.5,-294]},build:P3,interactions:[{id:"ntut-gate-info",label:"查看臺北科技大學正門導覽",position:[37.5,-290],radius:3.4,onInteract:({openDialog:e})=>{e({title:"國立臺北科技大學（Taipei Tech）",text:"位於臺北市大安區忠孝東路三段 1 號，前身為 1912 年創立的工業講習所。正門採開放式生態「綠大門」設計，串聯校園生態水池、百年古蹟紅樓與建國啤酒廠歷史園區！"})}}],zones:[{priority:72,test:({x:e,z:t})=>Math.hypot(e-Gi[0],t-Gi[1])<=18?"臺北科技大學・校門廣場":null}]},L3=Object.freeze(Object.defineProperty({__proto__:null,default:I3},Symbol.toStringTag,{value:"Module"})),Ge=[-52.88,-402.31],N3=.01,ti=13.6,Qe=8.6;function U3(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#b95443",e.fillRect(0,0,t,n),e.fillStyle="rgba(235, 224, 206, 0.25)";for(let i=0;i<n;i+=16)e.fillRect(0,i,t,2);e.fillStyle="#9f4234",e.fillRect(16,18,28,12),e.fillRect(150,50,32,12),e.fillRect(72,146,30,12),e.fillRect(200,194,28,12),e.fillStyle="#ece6d8",e.fillRect(0,118,t,12),e.fillRect(0,228,t,12),e.fillStyle="#d3cbb8";for(let i=8;i<t;i+=24)e.fillRect(i,240,12,8);for(const i of[34,108,182])for(const o of[26,146])e.fillStyle="#ece6d8",e.fillRect(i-4,o-6,46,8),e.fillStyle="#5c4636",e.fillRect(i,o,38,66),e.fillStyle="#6f8fa6",e.fillRect(i+4,o+4,13,56),e.fillRect(i+21,o+4,13,56),e.fillStyle="#ece6d8",e.fillRect(i-2,o+66,42,6),e.fillStyle="#3f3a36",e.fillRect(i+11,o+76,16,8)},[2,1])}function D3(){return Ut(384,104,(e,t,n)=>{e.fillStyle="#3b2c20",e.fillRect(0,0,t,n),e.strokeStyle="#c69b3c",e.lineWidth=5,e.strokeRect(5,5,t-10,n-10),e.fillStyle="#fffaef",e.font='900 34px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("紅樓・市定古蹟",t/2,40),e.fillStyle="#f0c94a",e.font='900 18px "M PLUS Rounded 1c", sans-serif',e.fillText("TAIPEI INDUSTRIAL INSTITUTE (1926)",t/2,78)})}function O3(){const e=new at;e.position.set(Ge[0],0,Ge[1]),e.rotation.y=N3,Xt.add(e),kt(ti+3.2,Qe+3.6,"#d6cfc2",0,.02,.4,e),b(0,.25,0,ti+.5,.5,Qe+.5,"#b9b8b2",.03,e),b(0,.14,Qe/2+1,4.4,.28,1.5,"#c4bfb4",.02,e);const t=6.4,n=new ye({map:U3(),gradientMap:_e}),i=new gt(new te(ti,t,Qe),n);i.position.set(0,.5+t/2,0),i.castShadow=!0,i.receiveShadow=!0,Se(i,.045),e.add(i);for(const l of[-ti/2+.25,-2.3,2.3,ti/2-.25])b(l,.5+t/2,Qe/2+.08,.52,t,.22,"#a84738",.02,e),b(l,.5+t/2,-Qe/2-.08,.52,t,.22,"#a84738",.02,e);b(0,.5+t+.14,0,ti+.65,.28,Qe+.65,"#ece6d8",.025,e);const o=new os(Math.hypot(ti,Qe)*.54,2.5,4);o.rotateY(Math.PI/4);const s=new gt(o,Ht("#4e5463"));s.position.set(0,.5+t+.28+1.25,0),s.scale.set(ti/Math.max(ti,Qe),1,Qe/Math.max(ti,Qe)),s.castShadow=!0,Se(s,.04),e.add(s),b(0,.5+t+2.65,0,5.2,.24,.34,"#3f3a36",.015,e),b(0,1.85,Qe/2+.75,3.8,2.7,1.4,"#b95443",.03,e),b(0,3.3,Qe/2+.8,4.3,.3,1.7,"#ece6d8",.025,e),b(0,1.55,Qe/2+1.46,1.9,2.1,.14,"#5c4636",.015,e),ht(3.2,.86,Pt({map:D3()}),0,2.82,Qe/2+1.54,0,0,e);const r=ti/2+.35,a=Qe/2+.9,c=[[Ge[0]-r,Ge[1]-a],[Ge[0]+r,Ge[1]-a],[Ge[0]+r,Ge[1]+a],[Ge[0]-r,Ge[1]+a]];Fe(c,[Ge[0]-r,Ge[0]+r,Ge[1]-a,Ge[1]+a])}const F3={id:"ntut-red-house",name:"北科大紅樓",category:"landmark",interactive:!0,position:Ge,replacesOsmIds:[244010238],cameraView:{pos:[-40,8.5,-384],target:[Ge[0],4,Ge[1]]},build:O3,interactions:[{id:"red-house-info",label:"查看紅樓古蹟導覽",position:[Ge[0],Ge[1]+Qe/2+2.6],radius:3,onInteract:({openDialog:e})=>{e({title:"北科大紅樓（臺北市市定古蹟）",text:"建於 1926 年（大正 15 年），原為臺北工業學校圖書室，由建築、土木、機械、電氣四科師生協力設計施工。外觀為典雅二層紅磚砌體搭配白色水平倫巴底裝飾帶與校徽鐵藝通風孔，現為校史館與思賢樓！"})}}],zones:[{priority:72,test:({x:e,z:t})=>Math.hypot(e-Ge[0],t-Ge[1])<=14?"臺北科技大學・紅樓古蹟":null}]},z3=Object.freeze(Object.defineProperty({__proto__:null,default:F3},Symbol.toStringTag,{value:"Module"})),Xe=[4836,6092];function B3(){return Ut(512,128,(e,t,n)=>{e.fillStyle="#365842",e.fillRect(0,0,t,n),e.strokeStyle="#ece6d8",e.lineWidth=5,e.strokeRect(5,5,t-10,n-10),e.fillStyle="#fffaef",e.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("清溪綠地・小坑溪",t/2,46),e.fillStyle="#a8e6a3",e.font='700 24px "Noto Sans TC", sans-serif',e.fillText("親水文學步道  QINGXI LITERARY TRAIL",t/2,94)})}function k3(e,t){return Ut(256,384,(n,i,o)=>{n.fillStyle="#f2ead8",n.fillRect(0,0,i,o),n.fillStyle="#4e6f56",n.fillRect(0,0,i,24),n.fillRect(0,o-24,i,24),n.strokeStyle="#2a2c4a",n.lineWidth=6,n.strokeRect(4,4,i-8,o-8),n.fillStyle="#232a4d",n.font='900 30px "Noto Serif TC", serif',n.textAlign="center",n.textBaseline="middle";const s=(r,a)=>{[...r].forEach((c,l)=>{n.fillText(c,a,64+l*38)})};s(e,i*.65),s(t,i*.35)})}function G3(){return Ut(256,96,(e,t,n)=>{e.fillStyle="#a62626",e.fillRect(0,0,t,n),e.strokeStyle="#ffd166",e.lineWidth=5,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#ffd166",e.font='900 44px "Noto Serif TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("福德宮",t/2,n/2+2)})}function H3(e,t,n){const i=new at;i.position.set(e,0,t),n.add(i),b(0,.16,0,3.8,.32,3.6,"#b8b2a4",.02,i);for(const[c,l]of[[-1.55,-1.45],[1.55,-1.45],[-1.55,1.45],[1.55,1.45]])b(c,1.35,l,.2,2.3,.2,"#b04038",.015,i);const o=new gt(new te(2.3,.18,4),Ht("#c84b3e"));o.position.set(-1.05,2.75,0),o.rotation.z=.28,o.castShadow=!0,Se(o,.02);const s=new gt(new te(2.3,.18,4),Ht("#c84b3e"));s.position.set(1.05,2.75,0),s.rotation.z=-.28,s.castShadow=!0,Se(s,.02),i.add(o,s),b(0,3.05,0,.28,.24,4.1,"#f0c94a",.015,i),b(0,.9,.25,1.65,1.25,1.55,"#8f8b82",.02,i),b(0,1.68,.25,1.95,.28,1.85,"#76726a",.02,i),b(0,.85,-.54,.78,.88,.1,"#2f2924",0,i);const r=Pt({map:G3()});ht(1.6,.6,r,0,2.32,-1.58,0,Math.PI,i);const a=Pt({color:"#e63946"});for(const c of[-1.25,1.25])b(c,2.15,-1.52,.28,.36,.28,a,.012,i);b(0,.56,-1.15,.42,.44,.42,"#7a756d",.015,i),Me(Xe[0]+e-1.95,Xe[0]+e+1.95,Xe[1]+t-1.85,Xe[1]+t+1.85,{maxY:3.3})}function V3(){const e=new at;e.position.set(Xe[0],0,Xe[1]),Xt.add(e),kt(26,20,"#86c35a",0,.02,0,e),kt(18,3.6,"#d9d1c0",0,.025,-4.5,e),kt(18,5.2,"#9b9589",0,.018,4.6,e),kt(17.6,3.6,"#58b4e3",0,.028,4.6,e);for(let i=0;i<4;i++){const o=-5.5+i*3.6;b(o,.14,4.6,.55,.26,3.8,"#b4ada0",.015,e),kt(.28,3.6,"#eef7fc",o+.35,.032,4.6,e)}kt(15.5,4.6,"#b98b5a",-.5,.045,.6,e);for(let i=-7.2;i<=6.2;i+=2.2)b(i,.46,2.75,.14,.88,.14,"#7d5a3a",.01,e);b(-.5,.86,2.75,14,.1,.16,"#8c6642",.012,e);for(const i of[-2.4,2.4])b(i,1.75,-5.6,.28,3.5,.28,"#6e5238",.02,e);b(0,3.55,-5.6,6,.42,.65,"#4e6f56",.02,e);const t=Pt({map:B3()});ht(5.2,1.3,t,0,2.95,-5.88,0,Math.PI,e),ht(5.2,1.3,t,0,2.95,-5.32,0,0,e);const n=Pt({map:k3("溪水潺潺過石階","林間詩韻伴清風")});b(-5.6,1.05,-2.2,1.45,2.1,.28,"#c7bfb0",.02,e),ht(1.32,1.98,n,-5.6,1.08,-2.36,0,Math.PI,e),ht(1.32,1.98,n,-5.6,1.08,-2.04,0,0,e),Me(Xe[0]-6.4,Xe[0]-4.8,Xe[1]-2.4,Xe[1]-2,{maxY:2.2}),b(6.8,.25,-1.5,3.2,.5,3.2,"#9e978b",.02,e),Ne(Xe[0]+6.8,Xe[1]-1.5,1.85),H3(-9.4,.5,e),Ne(Xe[0]-11.2,Xe[1]+7.5,1.15),Ne(Xe[0]+10.5,Xe[1]+7.5,1.2)}const W3={id:"qingxi-greenway",name:"文山區・清溪綠地（親水文學步道）",category:"landmark",interactive:!0,position:Xe,cameraView:{pos:[4836,9.5,6069],target:[4836,2.5,6093]},build:V3,interactions:[{id:"qingxi-guide",label:"清溪綠地與小坑溪導覽",position:[4836,6085],radius:6.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"文山區・清溪綠地（小坑溪親水文學步道）",text:`位於政大一街旁的小坑溪親水文學步道，採用近自然生態工法構築魚梯、砌石跌水工與親水木棧道。

沿著小坑溪散步，除了可賞溪聽泉、閱讀文學詩碑，步道旁更保有見證文山開墾史的百年老朴樹與百年石板土地公廟（廟中廟）！`,choices:[{label:"前往政大實小・北政國中生活圈",sub:"回到指南路三段校區與便利商店街廓",badge:"文山",badgeColor:"#2f6f4f",onSelect:()=>{t==null||t(),n==null||n(4439.1,6140.96,{transitionLabel:"前往｜政大實小・北政國中"})}},{label:"前往國立政治大學正門（指南路二段）",sub:"漫步四維道中軸、羅馬廣場，或沿秀明路前往動物園轉乘文湖線",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{t==null||t(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:e,z:t})=>Math.hypot(e-Xe[0],t-Xe[1])<=20?"文山區・清溪綠地":null}]},X3=Object.freeze(Object.defineProperty({__proto__:null,default:W3},Symbol.toStringTag,{value:"Module"})),Ue=13,De=-3,$3=new he(.18,.2,3,10),Y3=new he(.06,.07,1,8);let Ul=!0,ii=null,Ii=null,Nu=0;function s2(){Ii&&(Ul?(Ii.color.set("#fff3c4"),Ii.emissive.set("#ffb627"),Ii.emissiveIntensity=.85):(Ii.color.set("#d8d2c5"),Ii.emissive.set("#000000"),Ii.emissiveIntensity=0))}function q3(){b(Ue,.125,De,6.2,.25,6.2,"#9d9fa3",.02),b(Ue,.375,De,5.2,.25,5.2,"#b9b8b2",.02),b(Ue,.51,De,5,.03,5,"#dcdcd6");const e=[[-2.1,-2.1],[2.1,-2.1],[-2.1,2.1],[2.1,2.1]];for(const[n,i]of e)W($3,"#8a6a42",Ue+n,2,De+i,{out:.025}),pn(Ue+n,De+i,.24);b(Ue,3.55,De,4.9,.28,4.9,"#7a5a43",.03),W(VM(6.6,6.6,1.85,.6),"#2f6f4f",Ue,3.68,De,{out:.05}),b(Ue,5.6,De,.35,.24,.35,"#c69b3c",.02),b(Ue,.72,De-1.35,2.6,.44,.72,"#a57a4f",.02),Me(Ue-1.3,Ue+1.3,De-1.71,De-.99,{minY:.5,maxY:1}),_r("民輝公園涼亭",Ue,3.16,De+2.48,"+z",{w:2.4,h:.52}),W(Y3,"#3f3a36",Ue+2.1,.5,De+3.4,{out:.015}),b(Ue+2.1,1.05,De+3.4,.72,.46,.08,"#f4f0e4",.015),pn(Ue+2.1,De+3.4,.25),ii=new at,ii.position.set(Ue,3.5,De),ii.userData.noOcc=!0,Xt.add(ii),b(0,-.22,0,.04,.44,.04,"#3f3a36",0,ii),Ii=new ye({color:"#fff3c4",gradientMap:_e,emissive:"#ffb627",emissiveIntensity:.85}),W(Hs,Ii,0,-.58,0,{out:.02,parent:ii}).scale.set(.26,.32,.26),b(0,-.32,0,.24,.07,.24,"#d8433f",.01,ii),b(0,-.86,0,.24,.07,.24,"#d8433f",.01,ii),s2()}function Z3(e){ii&&(Nu+=e,ii.rotation.z=Math.sin(Nu*1.8)*.06,ii.rotation.x=Math.cos(Nu*1.3)*.04)}function j3(e,t){const n=Math.abs(e-Ue),i=Math.abs(t-De);return n<=2.6&&i<=2.6?.52:n<=3.1&&i<=3.1?.25:null}const K3={id:"sample-pavilion",name:"民輝公園涼亭",category:"landmark",interactive:!0,position:[Ue,De],cameraView:{pos:[5,4.5,7],target:[Ue,2.2,De]},build:q3,update:Z3,heightAt:j3,interactions:[{id:"read-plaque",label:"閱讀民輝公園涼亭說明",position:[Ue+2.1,De+3.4],radius:2.5,onInteract:({openDialog:e})=>{e({title:"民輝公園涼亭",text:"這邊蚊子很多，小朋友喜歡來這裡，不相信你看 https://youtu.be/GNFQQ43hDJw "})}},{id:"toggle-lantern",label:()=>Ul?"關閉涼亭燈籠":"點亮涼亭燈籠",position:[Ue,De],radius:3.4,onInteract:()=>{Ul=!Ul,s2()}}],zones:[{priority:60,test:({x:e,z:t})=>Math.abs(e-Ue)<=3.4&&Math.abs(t-De)<=3.4?"民輝公園・民輝公園涼亭":null}]},J3=Object.freeze(Object.defineProperty({__proto__:null,default:K3},Symbol.toStringTag,{value:"Module"})),Ui=[-394.61,-628.63],Uu=-.264,Lo=58,No=44,Du=37.2;function Q3(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#3b4a5e",e.fillRect(0,0,t,n),e.fillStyle="#bfc8d1",e.fillRect(0,0,t,40),e.fillRect(0,128,t,38);for(let i=10;i<t;i+=48)e.fillStyle="#6290b5",e.fillRect(i,42,36,82),e.fillRect(i,168,36,82),e.fillStyle="rgba(255,255,255,0.28)",e.fillRect(i+4,46,10,74),e.fillRect(i+4,172,10,74);e.fillStyle="#f27c38",e.fillRect(0,38,t,4),e.fillRect(0,164,t,4)},[4,4])}function tw(){return Ut(512,144,(e,t,n)=>{e.fillStyle="#1b2238",e.fillRect(0,0,t,n),e.fillStyle="#f27c38",e.fillRect(0,0,t,12),e.fillStyle="#32b3c2",e.fillRect(0,n-12,t,12),e.fillStyle="#ffffff",e.font='900 46px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("SYNTREND 三創生活",t/2,58),e.fillStyle="#f0c94a",e.font='900 20px "Noto Sans TC", sans-serif',e.fillText("數位科技 ・ 動漫文化 ・ 創客生活園區",t/2,106)})}function ew(){const e=new at;e.position.set(Ui[0],0,Ui[1]),e.rotation.y=Uu,Xt.add(e),kt(Lo+6,No+6,"#cbc7be",0,.02,0,e);const t=12.4;b(0,t/2,0,Lo,t,No,"#c4ccd4",.05,e),b(0,t-.4,0,Lo+.5,.7,No+.5,"#f27c38",.025,e);const n=Du-t,i=new ye({map:Q3(),gradientMap:_e}),o=new gt(new te(Lo-4,n,No-4),i);o.position.set(0,t+n/2,0),o.castShadow=!0,o.receiveShadow=!0,Se(o,.055),e.add(o),b(0,Du+.9,0,Lo-8,1.8,No-8,"#9aa4b0",.04,e),b(0,Du+2,0,26,.6,12,"#32b3c2",.02,e);const s=Pt({map:tw()});ht(14.5,4.1,s,0,9.2,No/2+.15,0,0,e),ht(14.5,4.1,s,Lo/2+.15,9.2,0,0,Math.PI/2,e);const r=Math.cos(Uu),a=Math.sin(Uu),c=Lo/2+.4,l=No/2+.4,u=[[-c,-l],[c,-l],[c,l],[-c,l]].map(([h,g])=>[Ui[0]+h*r+g*a,Ui[1]-h*a+g*r]),f=u.map(h=>h[0]),d=u.map(h=>h[1]);Fe(u,[Math.min(...f),Math.max(...f),Math.min(...d),Math.max(...d)])}const nw={id:"syntrend-creative-park",name:"三創生活園區 SYNTREND",category:"landmark",interactive:!0,position:Ui,replacesOsmIds:[139190958],cameraView:{pos:[-345,32,-552],target:[Ui[0],16,Ui[1]]},build:ew,interactions:[{id:"syntrend-info",label:"查看三創生活園區介紹",position:[-366,-610],radius:5.5,onInteract:({openDialog:e})=>{e({title:"三創生活園區 SYNTREND",text:"位於市民大道三段與新生北路交會處（緊鄰光華數位新天地與臺北科技大學），匯聚 3C 旗艦體驗、電競動漫、黑膠音樂與親子文創空間，是臺北著名的科技潮流地標！"})}}],zones:[{priority:72,test:({x:e,z:t})=>Math.hypot(e-Ui[0],t-Ui[1])<=40?"三創生活園區・光華商圈":null}]},iw=Object.freeze(Object.defineProperty({__proto__:null,default:nw},Symbol.toStringTag,{value:"Module"})),Ae=[-3e3,16e3],ow=[-3007,15915],sw=[-3e3,15975];function rw(){return Ut(768,160,(e,t,n)=>{e.fillStyle="#222a3a",e.fillRect(0,0,t,n),e.fillStyle="#e86c00",e.fillRect(0,0,28,n),e.fillRect(0,n-14,t,14),e.fillStyle="#f8f7f2",e.beginPath(),e.moveTo(48,92),e.lineTo(132,92),e.lineTo(148,66),e.lineTo(94,48),e.lineTo(54,68),e.closePath(),e.fill(),e.fillStyle="#e86c00",e.fillRect(52,74,86,9),e.strokeStyle="#eef2f7",e.lineWidth=4,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#ffffff",e.font='900 54px "Noto Sans TC", sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText("台灣高鐵 台中站",176,58),e.fillStyle="#ffb366",e.font='900 30px "M PLUS Rounded 1c", sans-serif',e.fillText("THSR TAICHUNG  ・  HIGH SPEED RAIL",178,112)})}function aw(){return Ut(640,144,(e,t,n)=>{e.fillStyle="#262b38",e.fillRect(0,0,t,n),e.fillStyle="#ffd000",e.fillRect(0,0,t,44);const i=16;for(let o=0;o*i<t;o++)e.fillStyle=o%2===0?"#232a4d":"#ffffff",e.fillRect(o*i,44,i,10);e.strokeStyle="#2a2c4a",e.lineWidth=5,e.strokeRect(3,3,t-6,n-6),e.fillStyle="#232a4d",e.font='900 26px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAXI STAND  ・  計程車乘車區",t/2,23),e.fillStyle="#ffd000",e.font='900 44px "Noto Sans TC", sans-serif',e.fillText("排班計程車乘車處",t/2,98)})}function lw(){return Ut(256,32,(e,t,n)=>{e.fillStyle="#ffd000",e.fillRect(0,0,t,n);const i=16;for(let o=0;o<t;o+=i){const s=o/i%2===0;e.fillStyle=s?"#232a4d":"#ffffff",e.fillRect(o,4,i,12),e.fillStyle=s?"#ffffff":"#232a4d",e.fillRect(o,16,i,12)}})}function cw(){return Ut(512,128,(e,t,n)=>{e.fillStyle="#f8f7f2",e.fillRect(0,0,t,n),e.fillStyle="#e86c00",e.fillRect(0,14,t,12),e.fillRect(0,n-22,t,14),e.fillStyle="#2a2c4a",e.fillRect(0,n-8,t,8);for(let i=20;i<t-32;i+=60)e.fillStyle="#263248",e.fillRect(i,38,42,46),e.fillStyle="rgba(180, 230, 255, 0.28)",e.fillRect(i+4,42,34,10)})}function uw(e,t,n,i,o,s){const r=new at;r.position.set(e,0,t),r.rotation.y=n,i.add(r),b(0,.26,0,1.88,.2,4.35,"#2f3442",.015,r),b(0,.68,0,1.84,.68,4.2,"#ffd000",.025,r),b(0,1.24,-.1,1.56,.52,2.2,"#ffd000",.02,r),b(0,1.22,-.1,1.6,.4,1.98,"#2e3f56",.01,r),b(0,1.18,1.02,1.46,.38,.24,"#2e3f56",.01,r),b(0,1.18,-1.18,1.46,.36,.2,"#2e3f56",.01,r),ht(3.4,.22,o,.935,.72,0,0,Math.PI/2,r),ht(3.4,.22,o,-.935,.72,0,0,-Math.PI/2,r),b(0,1.58,.05,.56,.18,.26,s,.012,r);const a=Pt({color:"#fff7c2"}),c=Pt({color:"#e63946"});for(const m of[-.62,.62])b(m,.62,2.12,.32,.18,.06,a,.01,r),b(m,.66,-2.12,.32,.18,.06,c,.01,r);b(0,.54,2.12,.72,.22,.05,"#363a45",.01,r);const l=new he(.32,.32,.24,14);for(const[m,p]of[[-.92,1.28],[.92,1.28],[-.92,-1.28],[.92,-1.28]]){const _=new gt(l,Ht("#262b38"));_.rotation.z=Math.PI/2,_.position.set(m,.32,p),_.castShadow=!0,Se(_,.015),r.add(_);const S=new gt(new he(.17,.17,.26,10),Ht("#cfd5de"));S.rotation.z=Math.PI/2,S.position.set(m,.32,p),r.add(S)}const u=Math.cos(n),f=Math.sin(n),d=(m,p)=>Ae[0]+e+m*u+p*f,h=(m,p)=>Ae[1]+t-m*f+p*u,g=[d(-1,-2.2),d(1,-2.2),d(-1,2.2),d(1,2.2)],v=[h(-1,-2.2),h(1,-2.2),h(-1,2.2),h(1,2.2)];Me(Math.min(...g),Math.max(...g),Math.min(...v),Math.max(...v),{maxY:1.9})}function fw(e){for(const r of[-32,-16,0,16,32])b(r,2.7,16.5,2.4,5.4,2.4,"#b8bcc4",.04,e),b(r,5.15,16.5,4.4,.65,6.2,"#a7acb5",.03,e),Me(Ae[0]+r-1.35,Ae[0]+r+1.35,Ae[1]+15.15,Ae[1]+17.85,{maxY:6.2});b(0,5.8,16.5,80,.8,8.6,"#9fa5ad",.04,e),b(0,6.55,20.6,80,.75,.45,"#c8ccd4",.02,e),b(0,6.25,12.6,44,.16,2.6,"#d9d8d0",.02,e),b(0,6.35,13.75,44,.08,.28,"#e86c00",.01,e),b(0,10.6,14.2,42,.35,5.6,"#e8eaee",.03,e);for(const r of[-18,-6,6,18])b(r,8.4,13,.35,4.4,.35,"#5c6676",.015,e);const t=new at;t.position.set(0,6.2,17),e.add(t);const n=cw(),i=Pt({map:n});for(const r of[-11.5,12.5]){for(const a of[-7.5,7.5])b(r+a,.32,0,3.2,.64,2.4,"#363a45",.02,t);b(r,1.95,0,23.2,2.7,3.1,"#f8f7f2",.04,t),b(r,.78,0,23.3,.42,3.16,"#2a2c4a",.01,t),b(r,1.15,0,23.35,.24,3.16,"#e86c00",.01,t),b(r,3.35,0,22.8,.28,2.45,"#e2e5ec",.02,t),ht(22.4,2.4,i,r,2.05,1.57,0,0,t),ht(22.4,2.4,i,r,2.05,-1.57,0,Math.PI,t)}b(.5,3.72,0,1.6,.46,1.4,"#5c6676",.015,t);const o=[{x:-24.6,w:3.1,h:2.55,y:1.92,sw:3.04},{x:-27.2,w:5.2,h:2.15,y:1.72,sw:2.68},{x:-29.8,w:4.4,h:1.62,y:1.45,sw:2.18},{x:-32,w:3.2,h:1.05,y:1.15,sw:1.54},{x:-33.4,w:1.6,h:.62,y:.92,sw:.96}];for(const r of o)b(r.x,r.y,0,r.w,r.h,r.sw,"#f8f7f2",.03,t),b(r.x,1.02,0,r.w+.06,.22,r.sw+.06,"#e86c00",.01,t);b(-27.8,2.58,0,3.4,.56,2.15,"#263248",.02,t);const s=Pt({color:"#fff8c8"});for(const r of[-.62,.62])b(-31.8,1.48,r,.45,.22,.34,s,.01,t)}function dw(e){kt(54,34,"#d6d4cc",0,.02,-2,e),b(0,.22,0,43.2,.44,23.6,"#c8c6be",.03,e),b(0,.14,-13.2,16,.28,3.6,"#dcd8ce",.02,e),b(0,3.4,0,28,6.2,12.6,"#f0ece0",.03,e),b(0,2.1,-6.5,16,1.1,1.6,"#e86c00",.02,e),b(0,7.2,0,32,.45,15.6,"#d8dde6",.02,e);const t=new gt(new te(39.6,8.6,21),Ht("#88c8e8",{transparent:!0,opacity:.58}));t.position.set(0,4.7,0),t.castShadow=!0,e.add(t);for(const o of[-20,-12,-4,4,12,20])b(o,4.9,-10.8,.65,9.4,.65,"#e8eaee",.03,e),b(o,4.9,10.8,.65,9.4,.65,"#e8eaee",.03,e);for(const o of[-6,0,6])b(-20,4.9,o,.55,9.4,.55,"#5c6676",.025,e),b(20,4.9,o,.55,9.4,.55,"#5c6676",.025,e);for(const o of[3.2,6.2,9])b(0,o,-10.7,40.6,.34,.42,"#5c6676",.02,e),b(0,o,10.7,40.6,.34,.42,"#5c6676",.02,e),b(-20,o,0,.42,.34,21.8,"#5c6676",.02,e),b(20,o,0,.42,.34,21.8,"#5c6676",.02,e);b(0,4.4,-12.4,15.6,.42,3.8,"#5c6676",.025,e),b(0,4.68,-12.4,16,.18,4,"#e86c00",.015,e);for(const o of[-5.2,5.2])b(o,2.2,-13.6,.35,4.4,.35,"#e8eaee",.02,e);const n=[{y:9.5,w:44,d:24.8,h:.55,col:"#e8eaee"},{y:10.6,w:34,d:22.8,h:.55,col:"#eef0f4"},{y:11.7,w:23,d:20.6,h:.55,col:"#f3f5f8"},{y:12.75,w:12,d:18.2,h:.52,col:"#f6f7fa"}];for(const o of n)b(0,o.y,0,o.w,o.h,o.d,o.col,.045,e),b(0,o.y-.36,0,o.w-1.4,.3,o.d-1.2,"#5c6676",.02,e);b(0,13.12,0,10.4,.2,18.4,"#e86c00",.02,e);for(const o of[-14,-7,0,7,14])b(o,9.15,0,.45,.55,24.4,"#5c6676",.02,e);const i=Pt({map:rw()});ht(14.8,3.05,i,0,7.45,-11.15,0,Math.PI,e),ht(12.4,2.55,i,-20.38,7.6,0,0,-Math.PI/2,e),ht(14,2.9,i,0,7.55,11.15,0,0,e),Me(Ae[0]-20.6,Ae[0]+20.6,Ae[1]-11.4,Ae[1]+11.4,{maxY:13.5})}function hw(e){kt(15,74,"#dcd6c8",-3.5,.014,-50,e),kt(.6,56,"#e86c00",-2.8,.02,-52,e),kt(19,26,"#d4cfc2",-11,.018,-86,e),kt(5.2,26,"#5b6270",-15.5,.024,-86,e),kt(.38,24,"#ffd000",-12.7,.028,-86,e);for(const s of[-89.2,-80.8])b(-11.8,1.65,s,.3,3.3,.3,"#363a45",.018,e);const t=new gt(new te(.12,2.3,8),Ht("#88c8e8",{transparent:!0,opacity:.55}));t.position.set(-11.8,1.45,-85),e.add(t),b(-11.05,.45,-85,.65,.22,4.4,"#e86c00",.015,e),b(-11.05,.2,-86.6,.45,.4,.25,"#363a45",.01,e),b(-11.05,.2,-83.4,.45,.4,.25,"#363a45",.01,e),b(-11,3.38,-85,4.2,.28,11.6,"#363a45",.025,e),b(-11,3.58,-85,4.35,.24,11.75,"#ffd000",.02,e);const n=Pt({map:aw()});ht(6.8,1.45,n,-8.8,3.45,-85,0,Math.PI/2,e),ht(4.1,.95,n,-11,3.45,-90.92,0,Math.PI,e),ht(4.1,.95,n,-11,3.45,-79.08,0,0,e),b(-11.8,1.8,-78.4,.72,3.6,.36,"#363a45",.02,e),b(-11.8,3.25,-78.4,.86,.86,.44,"#ffd000",.02,e);const i=Pt({map:lw()}),o=Pt({color:"#fff3a8"});for(const s of[-93.2,-87,-80.8])uw(-15.5,s,0,e,i,o);Me(Ae[0]-12.15,Ae[0]-10.65,Ae[1]-89.6,Ae[1]-80.4,{maxY:3.7}),Me(Ae[0]-12.25,Ae[0]-11.35,Ae[1]-78.8,Ae[1]-78,{maxY:3.8})}function pw(){const e=new at;e.position.set(Ae[0],0,Ae[1]),Xt.add(e),dw(e),fw(e),hw(e);for(const[t,n,i]of[[-23,-24,1.15],[23,-24,1.15],[-23,-52,1.1],[13,-52,1.1],[13,-78,1.05]])Ne(Ae[0]+t,Ae[1]+n,i)}const mw={id:"taichung-hsr",name:"高鐵台中站與計程車招呼站",category:"landmark",interactive:!0,position:Ae,replacesOsmIds:[544377825],cameraView:{pos:[-3032,18,15905],target:[-3004,5,15960]},build:pw,interactions:[{id:"taichung-hsr-taxi",label:"搭乘排班計程車前往東海大學",position:ow,radius:7.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"高鐵台中站｜排班計程車招呼站",text:`位於高鐵台中站北側出入口廣場，整齊排班的台灣小黃隨時出發！
請選擇要搭乘計程車前往的目的地：`,choices:[{label:"東海大學・台灣大道校門",sub:"經國道與台灣大道直達東海大學正門",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{t==null||t(),n==null||n(-4336,8095,{transitionLabel:"搭乘計程車｜高鐵台中站 ➔ 東海大學校門"})}},{label:"東海大學・路思義教堂",sub:"直達東海大學文理大道草坪與路思義教堂廣場",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{t==null||t(),n==null||n(-4518,8452,{transitionLabel:"搭乘計程車｜高鐵台中站 ➔ 東海大學路思義教堂"})}}],autoOpenUrl:!1})}},{id:"taichung-hsr-rail",label:"搭乘台灣高鐵返回台北車站",position:sw,radius:9,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"台灣高鐵｜台中站（烏日站）",text:`歡迎來到台灣高鐵台中站！月台上停靠著流線型 700T 高鐵列車，
您可以搭乘台灣高鐵北上直達台北車站，轉乘台北捷運路網。`,choices:[{label:"台北車站（台灣高鐵北上直達）",sub:"搭乘 700T 高鐵列車返回台北車站（BL12 / R10）",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{t==null||t(),n==null||n(-1765.2,-739,{transitionLabel:"搭乘台灣高鐵｜高鐵台中站 ➔ 台北車站"})}},{label:"高雄高鐵站／左營站（台灣高鐵南下直達）",sub:"搭乘 700T 高鐵列車南下高雄左營，可轉乘計程車往屏東科技大學",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{t==null||t(),n==null||n(-3e3,25115,{transitionLabel:"搭乘台灣高鐵｜高鐵台中站 ➔ 高雄高鐵站（左營）"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:e,z:t})=>Math.hypot(e-Ae[0],t-Ae[1])<=75?"臺中・高鐵台中站":null}]},gw=Object.freeze(Object.defineProperty({__proto__:null,default:mw},Symbol.toStringTag,{value:"Module"})),Yo=[-1807.35,-907.74],Ou=-.1979,ei=148,ni=118,Ns=14.5;function vw(){return Ut(512,256,(e,t,n)=>{e.fillStyle="#dfd7c7",e.fillRect(0,0,t,n),e.fillStyle="#c5886c",e.fillRect(0,0,t,26),e.fillRect(0,n-22,t,22);const i=6,o=t/i;for(let s=0;s<i;s++){const r=s*o;e.fillStyle="#ece5d6",e.fillRect(r,22,16,n-40),e.fillStyle="#3d5870",e.fillRect(r+20,38,o-28,78),e.fillRect(r+20,134,o-28,86),e.fillStyle="rgba(175, 224, 248, 0.35)",e.fillRect(r+24,42,(o-36)*.45,70),e.fillRect(r+24,138,(o-36)*.45,78),e.strokeStyle="#2a2c4a",e.lineWidth=3,e.strokeRect(r+20,38,o-28,78),e.strokeRect(r+20,134,o-28,86)}},[4,1])}function _w(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#4b505c",e.fillRect(0,0,t,n);for(let i=0;i<t;i+=16)e.fillStyle=i/16%2===0?"#555b68":"#404550",e.fillRect(i,0,14,n);e.strokeStyle="rgba(28, 30, 44, 0.32)",e.lineWidth=3;for(let i=0;i<n;i+=32)e.beginPath(),e.moveTo(0,i),e.lineTo(t,i),e.stroke()},[12,4])}function yw(){return Ut(640,128,(e,t,n)=>{e.fillStyle="#ece5d6",e.fillRect(0,0,t,n),e.fillStyle="#c5886c",e.fillRect(0,0,t,12),e.fillRect(0,n-12,t,12),e.strokeStyle="#2a2c4a",e.lineWidth=5,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#232a4d",e.font='900 50px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("臺 北 車 站",t/2,52),e.fillStyle="#6e4e3f",e.font='900 22px "M PLUS Rounded 1c", sans-serif',e.fillText("TAIPEI MAIN STATION",t/2,98)})}function Sw(){const e=(ei+8)/2,t=(ni+8)/2,n=50,i=35,o=Ns+.4,s=24.4,r=[-e,o,-t],a=[e,o,-t],c=[e,o,t],l=[-e,o,t],u=[-n,s,-i],f=[n,s,-i],d=[n,s,i],h=[-n,s,i],g=[],v=[];function m(_,S,y,P,E=1){g.push(..._,...S,...y,..._,...y,...P),v.push(0,0,E,0,E,1,0,0,E,1,0,1)}m(l,c,d,h,2),m(c,a,f,d,1.6),m(a,r,u,f,2),m(r,l,h,u,1.6),m(h,d,f,u,1),m(r,a,c,l,1);const p=new pe;return p.setAttribute("position",new Zt(g,3)),p.setAttribute("uv",new Zt(v,2)),p.computeVertexNormals(),p}function bw(){const e=new at;e.position.set(Yo[0],0,Yo[1]),e.rotation.y=Ou,Xt.add(e),kt(ei+10,ni+10,"#ded6c6",0,.025,0,e),b(0,.35,0,ei+4,.7,ni+4,"#c7bfb0",.04,e);const t=new ye({map:vw(),gradientMap:_e}),n=new te(ei,Ns,ni),i=new gt(n,t);i.position.set(0,Ns/2+.6,0),i.castShadow=!0,i.receiveShadow=!0,Se(i,.08),e.add(i);for(const g of[-1,1])for(const v of[-1,1])b(g*(ei/2-2.2),Ns/2+.6,v*(ni/2-2.2),5.6,Ns+.4,5.6,"#c5886c",.05,e);const o=Pt({map:yw()});for(const g of[-1,1]){const v=g*(ni/2+2.2);b(0,5.2,v,34,9.2,5.2,"#e6ded0",.05,e),b(0,9.9,v,36.4,.8,6.2,"#4b505c",.04,e),b(0,3,v+g*2.2,22,5.6,1,"#2e3e52",.02,e),ht(18.5,3.7,o,0,8.1,v+g*2.75,0,g>0?0:Math.PI,e)}for(const g of[-1,1]){const v=g*(ei/2+2);b(v,5,0,4.8,8.8,28,"#e6ded0",.04,e),b(v,9.6,0,5.8,.8,30,"#4b505c",.04,e),b(v+g*2,2.8,0,1,5.2,18,"#2e3e52",.02,e)}const s=Sw(),r=new ye({map:_w(),gradientMap:_e}),a=new gt(s,r);a.castShadow=!0,a.receiveShadow=!0,e.add(a),e.add(new Ta(new N0(s,20),new yi({color:"#2a2c4a"}))),b(0,Ns+.35,0,ei+8.6,.7,ni+8.6,"#393e48",.05,e),b(0,24.55,0,101.5,.55,71.5,"#d6a354",.04,e),b(0,25.4,0,58,1.4,34,"#e6ded0",.04,e);const c=new gt(new te(54,1.9,30),Ht("#9ed9f0",{transparent:!0,opacity:.74}));c.position.set(0,26.2,0),Se(c,.03),e.add(c);const l=Math.cos(Ou),u=Math.sin(Ou),f=[[-ei/2-.5,-ni/2-.5],[ei/2+.5,-ni/2-.5],[ei/2+.5,ni/2+.5],[-ei/2-.5,ni/2+.5]].map(([g,v])=>[Yo[0]+g*l+v*u,Yo[1]-g*u+v*l]),d=f.map(g=>g[0]),h=f.map(g=>g[1]);Fe(f,[Math.min(...d),Math.max(...d),Math.min(...h),Math.max(...h)])}const xw={id:"taipei-main-station",name:"臺北車站（四鐵共構主體建築）",category:"building",interactive:!0,position:Yo,replacesOsmIds:[23641610],cameraView:{pos:[-1835,36,-772],target:[-1807,13,-908]},build:bw,interactions:[{id:"taipei-main-concourse",label:"臺北車站大廳與高鐵／捷運轉乘",position:[-1820,-838],radius:10.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{Tc("taipei-main",{openDialog:e,closeDialog:t,teleport:n})}}],zones:[{priority:76,test:({x:e,z:t})=>Math.hypot(e-Yo[0],t-Yo[1])<=92?"中正區・臺北車站廣場":null}]},Mw=Object.freeze(Object.defineProperty({__proto__:null,default:xw},Symbol.toStringTag,{value:"Module"}));function ww(e){return Ut(384,128,(t,n,i)=>{t.fillStyle="#1e2742",t.fillRect(0,0,n,i),t.strokeStyle="#eef2f7",t.lineWidth=6,t.strokeRect(4,4,n-8,i-8),t.fillStyle="#0070bd",t.beginPath(),t.arc(46,i/2,26,0,Math.PI*2),t.fill(),t.fillStyle="#008659",t.beginPath(),t.moveTo(28,i/2-4),t.lineTo(64,i/2-4),t.lineTo(46,i/2+22),t.closePath(),t.fill(),t.fillStyle="#ffffff",t.font='900 26px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("M",46,i/2-2);let o=88;e.codes.forEach((s,r)=>{var l;const a=e.lines[r]||e.lines[0],c=((l=Li[a])==null?void 0:l.color)||"#0070bd";t.fillStyle=c,t.fillRect(o,18,72,28),t.fillStyle=a==="O"||a==="Y"?"#232a4d":"#ffffff",t.font='900 18px "Noto Sans TC", sans-serif',t.textAlign="center",t.fillText(s,o+36,33),o+=80}),t.fillStyle="#ffffff",t.font='900 34px "Noto Sans TC", sans-serif',t.textAlign="left",t.fillText(e.name,88,84)})}function Tw(e){const[t,n]=e.pos,o={"+z":0,"-z":Math.PI,"+x":Math.PI/2,"-x":-Math.PI/2}[e.facing]??0,s=new at;s.position.set(t,0,n),s.rotation.y=o,Xt.add(s);const r=Li[e.lines[0]]||Li.BL;b(0,.12,0,5.4,.24,5.2,"#b9b8b2",.02,s),b(0,.25,-.35,3.4,.06,3,"#2a2c4a",0,s);for(let m=0;m<4;m++)b(0,.28+m*.06,.7-m*.38,3,.08,.34,"#9d9fa3",.01,s);for(const[m,p]of[[-2.2,-2],[2.2,-2],[-2.2,2],[2.2,2]])b(m,1.85,p,.22,3.4,.22,"#3f3a36",.02,s);b(0,1.3,-2,4.4,2.3,.2,"#d8d2c5",.02,s),b(-2.2,.85,0,.16,1.4,4,"#8a929a",.015,s),b(2.2,.85,0,.16,1.4,4,"#8a929a",.015,s);const a=new gt(new te(5.6,.14,5.4),Ht("#7dc4e4",{transparent:!0,opacity:.72}));a.position.set(0,3.7,0),a.rotation.x=-.1,a.castShadow=!0,s.add(a),b(0,3.45,2.35,5.5,.22,.18,r.color,.02,s);const c=ww(e),l=Pt({map:c});ht(3.6,1.2,l,0,3,2.48,0,0,s),ht(3.6,1.2,l,0,3,2.32,0,Math.PI,s),kt(3,1.3,"#f0c94a",0,.03,3.25,s);const u=Math.cos(o),f=Math.sin(o),d=(m,p)=>[t+m*u+p*f,n-m*f+p*u],h=[d(-2.55,-2.35),d(2.55,-2.35),d(-2.55,2.15),d(2.55,2.15)],g=h.map(m=>m[0]),v=h.map(m=>m[1]);Me(Math.min(...g),Math.max(...g),Math.min(...v),Math.max(...v))}const Pi=nd();function Ew(){for(const e of Pi)Tw(e)}var zp,Bp,kp,Gp,Hp;const Aw={id:"taipei-mrt",name:"台北捷運五區路網",category:"landmark",interactive:Pi.length>0,ignoreMapBounds:!0,position:((zp=Pi[0])==null?void 0:zp.pos)||[-204,-278],cameraView:{pos:[(((Bp=Pi[0])==null?void 0:Bp.pos[0])??-204)+16,9,(((kp=Pi[0])==null?void 0:kp.pos[1])??-278)+16],target:[((Gp=Pi[0])==null?void 0:Gp.pos[0])??-204,2.4,((Hp=Pi[0])==null?void 0:Hp.pos[1])??-278]},build:Ew,interactions:Pi.map(e=>({id:`mrt-${e.id}`,label:`搭乘台北捷運（${e.name}）`,position:e.spawn,radius:4.2,onInteract:({openDialog:t,closeDialog:n,teleport:i})=>{Tc(e.id,{openDialog:t,closeDialog:n,teleport:i})}})),zones:Pi.map(e=>({priority:72,test:({x:t,z:n})=>Math.hypot(t-e.pos[0],n-e.pos[1])<=6.5?`台北捷運｜${e.name}`:null}))},Rw=Object.freeze(Object.defineProperty({__proto__:null,default:Aw},Symbol.toStringTag,{value:"Module"})),Nn=[4636,4552],Cw=Math.PI;function Pw(){return Ut(768,160,(e,t,n)=>{e.fillStyle="#4f6d54",e.fillRect(0,0,t,n),e.strokeStyle="#ece6d8",e.lineWidth=6,e.strokeRect(6,6,t-12,n-12),e.fillStyle="#ffffff",e.beginPath(),e.arc(82,n/2,46,0,Math.PI*2),e.fill(),e.fillStyle="#232a4d",e.beginPath(),e.arc(54,44,15,0,Math.PI*2),e.arc(110,44,15,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(66,74,11,13,.2,0,Math.PI*2),e.ellipse(98,74,11,13,-.2,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(82,95,6,0,Math.PI*2),e.fill(),e.fillStyle="#fffaef",e.font='900 54px "Noto Sans TC", sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText("臺北市立動物園",152,62),e.fillStyle="#ffd166",e.font='900 30px "M PLUS Rounded 1c", sans-serif',e.fillText("TAIPEI ZOO  ・  SINCE 1914",154,116)})}function Iw(e="《重返伊甸園》"){return Ut(512,224,(t,n,i)=>{const o=["#7eb670","#a9d08e","#76b5c5","#f3c669","#df8c6c"],s=n/8,r=i/4;for(let a=0;a<8;a++)for(let c=0;c<4;c++)t.fillStyle=o[(a*3+c*2)%o.length],t.fillRect(a*s,c*r,s,r);t.fillStyle="rgba(255, 250, 239, 0.28)",t.fillRect(0,0,n,i),t.fillStyle="#ffffff",t.beginPath(),t.arc(118,128,38,0,Math.PI*2),t.fill(),t.fillStyle="#232a4d",t.beginPath(),t.arc(92,94,14,0,Math.PI*2),t.arc(144,94,14,0,Math.PI*2),t.arc(105,124,9,0,Math.PI*2),t.arc(131,124,9,0,Math.PI*2),t.fill(),t.fillStyle="#f5c142",t.fillRect(236,62,24,118),t.fillRect(236,46,46,22),t.fillStyle="#8c5024",t.fillRect(242,78,12,12),t.fillRect(240,108,14,14),t.fillRect(244,140,12,12),t.fillStyle="#6c7a89",t.fillRect(324,102,74,58),t.fillRect(392,116,16,48),t.fillStyle="#232a4d",t.fillRect(436,108,32,62),t.fillStyle="#ffffff",t.fillRect(444,120,16,42),t.strokeStyle="#2a2c4a",t.lineWidth=6,t.strokeRect(3,3,n-6,i-6),t.fillStyle="#232a4d",t.font='900 18px "Noto Sans TC", sans-serif',t.textAlign="right",t.fillText(e,n-16,28)})}function Lw(){return Ut(512,512,(e,t,n)=>{e.fillStyle="#e6decb",e.fillRect(0,0,t,n);const i=[[230,"#d8c9ae"],[182,"#c8b28d"],[136,"#7eb670"],[96,"#f4e8cd"],[48,"#cf856b"]];for(const[o,s]of i)e.fillStyle=s,e.beginPath(),e.arc(t/2,n/2,o,0,Math.PI*2),e.fill();e.strokeStyle="#2a2c4a",e.lineWidth=4,e.beginPath(),e.arc(t/2,n/2,182,0,Math.PI*2),e.arc(t/2,n/2,96,0,Math.PI*2),e.stroke()})}function Nw(e,t,n){const i=new at;i.position.set(e,0,t),n.add(i),b(0,.22,0,1.8,.44,1.8,"#c9bea9",.02,i),b(0,.9,0,1.05,1.05,.9,"#f8f7f2",.02,i),b(0,1.62,.05,.88,.78,.82,"#f8f7f2",.02,i),b(-.34,2.04,.02,.26,.26,.22,"#232a4d",.01,i),b(.34,2.04,.02,.26,.26,.22,"#232a4d",.01,i),b(-.2,1.66,.46,.18,.22,.06,"#232a4d",0,i),b(.2,1.66,.46,.18,.22,.06,"#232a4d",0,i),b(-.46,.85,.26,.26,.56,.34,"#232a4d",.01,i),b(.46,.85,.26,.26,.56,.34,"#232a4d",.01,i),b(.34,1.08,.44,.1,.95,.1,"#4fa85a",.01,i)}function Uw(e,t,n){const i=new at;i.position.set(e,0,t),n.add(i),b(0,.22,0,1.7,.44,1.7,"#c9bea9",.02,i),b(0,1.4,0,.75,.82,1.15,"#f5c142",.02,i);for(const[o,s]of[[-.24,-.35],[.24,-.35],[-.24,.35],[.24,.35]])b(o,.78,s,.18,.76,.18,"#e3ae32",.01,i);b(0,2.7,.35,.34,1.95,.36,"#f5c142",.02,i),b(0,3.72,.54,.42,.36,.68,"#f5c142",.02,i),b(-.1,4.02,.42,.08,.24,.08,"#8c5024",0,i),b(.1,4.02,.42,.08,.24,.08,"#8c5024",0,i),b(.22,2.55,.35,.06,.28,.22,"#9c5b28",0,i),b(-.22,3.05,.35,.06,.24,.2,"#9c5b28",0,i)}function Dw(){const e=new at;e.position.set(Nn[0],0,Nn[1]),e.rotation.y=Cw,Xt.add(e),kt(26,22,"#dcd2bd",0,.015,2.5,e);const t=Pt({map:Lw()});ht(13.5,13.5,t,0,.028,7.2,-Math.PI/2,0,e);for(const o of[-8.2,-4.6,4.6,8.2])b(o,2.8,0,1.35,5.6,1.5,"#dfd5c3",.03,e),b(o,.45,0,1.55,.9,1.72,"#a99f8e",.02,e);b(0,5.85,0,19.2,1.45,2.5,"#e8dfd0",.03,e),b(0,6.72,0,20.6,.42,3.3,"#5a7f61",.03,e),b(0,7.05,0,14.5,.32,2.7,"#cf856b",.02,e);const n=Pt({map:Pw()});ht(11.4,2.38,n,0,5.85,1.3,0,0,e),ht(11.4,2.38,n,0,5.85,-1.3,0,Math.PI,e);const i=Pt({map:Iw("《重返伊甸園》")});for(const o of[-1,1]){const s=o*6.4;b(s,2.35,-.1,2.9,4.7,.85,"#cbbba0",.02,e),ht(2.6,1.35,i,s,2.75,.38,0,0,e)}for(const o of[-1,1]){const s=o*6.6;b(s,1.55,3.6,2.8,3.1,2.6,"#ece4d3",.025,e),b(s,3.25,3.6,3.3,.32,3.1,"#5a7f61",.02,e);const r=new gt(new te(2.1,1.25,.14),Ht("#8ad0eb",{transparent:!0,opacity:.72}));r.position.set(s,1.95,4.92),Se(r,.015),e.add(r)}for(const o of[-2.8,-1.4,0,1.4,2.8])b(o,.55,.5,.24,1.1,1.35,"#8a929e",.015,e);Nw(-5.2,8.2,e),Uw(5.2,8.2,e),Ne(-11.2,7,1.15,e),Ne(11.2,7,1.15,e),Me(Nn[0]-9.2,Nn[0]-4.1,Nn[1]-5.1,Nn[1]+1,{maxY:6.8}),Me(Nn[0]+4.1,Nn[0]+9.2,Nn[1]-5.1,Nn[1]+1,{maxY:6.8})}const Ow={id:"taipei-zoo-gate",name:"臺北市立動物園大門",category:"landmark",interactive:!0,position:Nn,replacesOsmIds:[877544177],cameraView:{pos:[4636,10.5,4524],target:[4636,3.4,4552]},build:Dw,interactions:[{id:"zoo-guide",label:"臺北市立動物園入口導覽",position:[4636,4541],radius:6.2,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"臺北市立動物園｜大門入口廣場",text:`創立於 1914 年、台灣面積最大的公立動物園！
大門前方為《渾然天成》同心圓廣場與可愛的大貓熊、長頸鹿迎賓雕塑；門樓兩側鑲嵌著《重返伊甸園》彩色動物磁磚壁畫。

往東進入園區可造訪大貓熊館、無尾熊館、昆蟲館與教育中心；往西南步行或搭車可轉乘「貓空纜車」！`,choices:[{label:"前往貓空纜車動物園站",sub:"步行約 550 公尺｜搭「貓纜之眼」水晶車廂眺望山景",badge:"纜車",badgeColor:"#2fc4ae",onSelect:()=>{t(),n(4146,4824,{transitionLabel:"前往｜貓空纜車動物園站"})}},{label:"前往捷運動物園站（BR01）",sub:"搭台北捷運前往台北車站、政治大學或大安區",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{t(),n(4534.1,4570.4,{transitionLabel:"前往｜捷運動物園站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:e,z:t})=>Math.hypot(e-Nn[0],t-Nn[1])<=18?"臺北市立動物園・大門廣場":null}]},Fw=Object.freeze(Object.defineProperty({__proto__:null,default:Ow},Symbol.toStringTag,{value:"Module"})),Hi=[-4340,8062],oa=.258;function zw(){return Ut(256,256,(e,t,n)=>{e.fillStyle="#b8b4ab",e.fillRect(0,0,t,n),e.strokeStyle="rgba(72, 74, 88, 0.22)",e.lineWidth=3;for(let i=0;i<n;i+=64)e.beginPath(),e.moveTo(0,i),e.lineTo(t,i),e.stroke();for(let i=0;i<t;i+=128)e.beginPath(),e.moveTo(i,0),e.lineTo(i,n),e.stroke();e.fillStyle="rgba(72, 74, 88, 0.28)";for(let i=16;i<n;i+=64)for(let o=24;o<t;o+=64)e.beginPath(),e.arc(o,i,2.5,0,Math.PI*2),e.fill()},[2,2])}function Bw(){return Ut(512,144,(e,t,n)=>{e.fillStyle="#aba69c",e.fillRect(0,0,t,n),e.strokeStyle="#3b3e4f",e.lineWidth=5,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#232a4d",e.font='900 58px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("東海大學",t/2,58),e.fillStyle="#4a4e5e",e.font='700 22px "M PLUS Rounded 1c", sans-serif',e.fillText("TUNGHAI UNIVERSITY",t/2,110)})}function kw(){return Ut(128,512,(e,t,n)=>{e.fillStyle="#bfbbaeff",e.fillStyle="#bfbbae",e.fillRect(0,0,t,n),e.strokeStyle="#2a2c4a",e.lineWidth=5,e.strokeRect(4,4,t-8,n-8),e.fillStyle="#1f2848",e.font='900 72px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",["東","海","大","學"].forEach((o,s)=>{e.fillText(o,t/2,80+s*112)})})}function Gw(e,t,n,i){const o=Math.cos(oa),s=Math.sin(oa),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[Hi[0]+(e+l)*o+(t+u)*s,Hi[1]-(e+l)*s+(t+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function Fu(e,t,n,i){const{pts:o,bbox:s}=Gw(e,t,n/2,i/2);Fe(o,s)}function Hw(){const e=new at;e.position.set(Hi[0],0,Hi[1]),e.rotation.y=oa,Xt.add(e);const t=new ye({map:zw(),gradientMap:_e});kt(38,18,"#8cc468",0,.015,2,e),kt(11.4,24,"#5f6775",0,.02,4,e),kt(38,3.2,"#d8d2c3",0,.022,-6.5,e);const n=-11.5,i=-2.8;b(n,.3,i,3.2,.6,3.2,"#99958c",.025,e),b(n,7.6,i,2.35,15,2.15,t,.04,e),b(n,15.2,i,2.6,.45,2.4,"#8d8980",.02,e);const o=Pt({map:kw()});ht(1.45,5.6,o,n+1.2,11.4,i,0,Math.PI/2,e),ht(1.45,5.6,o,n-1.2,11.4,i,0,-Math.PI/2,e),ht(1.45,5.6,o,n,11.4,i-1.1,0,Math.PI,e),Fu(n,i,2.8,2.8);for(const f of[-1,1]){const d=f*11.4;b(d,1.05,0,11.2,2.1,.9,t,.03,e),b(d,2.2,0,11.4,.24,1.08,"#969289",.02,e);for(const h of[-3.6,0,3.6])b(d+h,.9,-1.35,3.2,1.4,1.1,"#4f914f",.02,e);Fu(d,0,11.2,1.2)}const s=Pt({map:Bw()});ht(5.6,1.56,s,11.4,1.15,-.48,0,Math.PI,e),ht(5.6,1.56,s,-11.4,1.15,-.48,0,Math.PI,e);const r=-8.4,a=5.4;b(r,1.55,a,4.4,3.1,3.6,"#ece6d8",.03,e),b(r,3.25,a-.3,5.6,.32,4.8,"#9e9a91",.025,e);const c=new gt(new te(3.8,1.25,3.72),Ht("#2e3e52",{transparent:!0,opacity:.85}));c.position.set(r,1.85,a),Se(c,.015),e.add(c),Fu(r,a,4.6,3.8);const l=Math.cos(oa),u=Math.sin(oa);for(const[f,d,h]of[[-16.2,4.2,1.25],[16.2,4.2,1.25],[-15.5,-5,1.1],[15.5,-5,1.1]])Ne(Hi[0]+f*l+d*u,Hi[1]-f*u+d*l,h)}const Vw={id:"tunghai-gate",name:"東海大學正門（台灣大道校門）",category:"landmark",interactive:!0,position:Hi,cameraView:{pos:[-4346,9.5,8030],target:[-4340,5.2,8062]},build:Hw,interactions:[{id:"tunghai-gate-guide",label:"東海大學正門導覽與計程車",position:[-4336,8092],radius:7.5,onInteract:({openDialog:e,closeDialog:t,teleport:n})=>{e({title:"東海大學｜台灣大道正門（1979 詹耀文設計）",text:`東海大學正門體現「從土地上長出來的建築」減法美學：沒有華麗高聳牌樓，而是由 15 公尺高的現代主義清水混凝土高塔、退縮式警衛管理室與鑲嵌于右任書法「東海大學」的清水模矮牆組成。

沿著約農路與鳳尾竹綠意往前，即可抵達文理大道與路思義教堂。`,choices:[{label:"前往路思義教堂（Luce Memorial Chapel）",sub:"參觀貝聿銘與陳其寬設計之金黃琉璃菱形磚雙曲教堂",badge:"教堂",badgeColor:"#d9a036",onSelect:()=>{t==null||t(),n==null||n(-4545.2,8445,{transitionLabel:"校園巡禮｜前往路思義教堂"})}},{label:"前往東海大學乳品小棧",sub:"品嚐東海牧場鮮乳與實習冰淇淋",badge:"乳品",badgeColor:"#2fc4ae",onSelect:()=>{t==null||t(),n==null||n(-4069,8392,{transitionLabel:"校園巡禮｜前往東海乳品小棧"})}},{label:"搭計程車返回高鐵台中站",sub:"搭乘台灣小黃前往臺中烏日高鐵站轉乘台灣高鐵",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{t==null||t(),n==null||n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:e,z:t})=>Math.hypot(e-Hi[0],t-Hi[1])<=26?"東海大學・台灣大道正門":null}]},Ww=Object.freeze(Object.defineProperty({__proto__:null,default:Vw},Symbol.toStringTag,{value:"Module"})),Yr=[4206.04,5551.77],Cs=[4205.92,5513.59],vp=[4174.3,5571.29],Xw=.244,vl=[4160.39,5527.26],kr=.246,_p=[[4200.93,5510.12],[4196.01,5505.99],[4170.26,5485.36],[4120.77,5517.71],[4126.16,5525.6],[4113.18,5533.55],[4116.18,5538.17],[4109.53,5542.14],[4096.64,5524.21],[4102.65,5520.02],[4098.79,5513.69],[4159.87,5473.42],[4174.9,5467.83],[4204,5493.11],[4201.77,5496.02],[4204,5497.44],[4204.27,5508.47]],$w=[[4155.74,5587.97],[4157.27,5593.24],[4200.83,5582.51],[4200.06,5579.35],[4199.33,5576.41],[4202.43,5575.64],[4200.61,5568.29],[4204.62,5567.19],[4200.58,5549.76],[4196.9,5550.67],[4144.76,5563.67],[4151.04,5589.22]],Yw=[[4194.85,5518.8],[4201.24,5518.7],[4201.36,5525.62],[4201.47,5532.47],[4195.08,5532.58]],qw=[[4115.01,5548.21],[4120.09,5544.87],[4125.43,5552.99],[4120.35,5556.33],[4117.69,5552.27]],Zw=[[4206.16,5589.44],[4152.21,5601.15],[4150.64,5595.67],[4144.54,5574.34],[4141.77,5575.16],[4132.94,5577.8],[4118.77,5557.51],[4125.43,5552.99],[4120.09,5544.87],[4113.07,5549.3],[4112.51,5548.51],[4109.56,5544.36],[4090.66,5517.89],[4132.52,5488.77],[4151.46,5475.32],[4161.71,5469.3],[4185.47,5461.17],[4195.54,5467.95]],jw=[[4195.54,5467.95],[4205.8,5474.85],[4206,5486.27],[4205.92,5513.59],[4205.93,5518.47],[4194.85,5518.8],[4195.08,5532.58],[4205.98,5532.36],[4206.04,5551.77],[4206.16,5589.44]],Kw=[{x:4206.04,z:5551.77,radius:4.5},{x:4205.92,z:5513.59,radius:3.5},{x:4195.54,z:5467.95,radius:3.5},{x:4150.64,z:5595.67,radius:3.5},{x:4109.56,z:5544.36,radius:3.2},{x:4201.36,z:5525.62,radius:4.5}];function Jw(e){const t=new pr;t.moveTo(e[0][0],-e[0][1]);for(let n=1;n<e.length;n++)t.lineTo(e[n][0],-e[n][1]);return t.closePath(),t}function yp(e,t,n="#2f6f4f"){return Ut(512,136,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s),i.strokeStyle="#f0c94a",i.lineWidth=5,i.strokeRect(5,5,o-10,s-10),i.fillStyle="#ffffff",i.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e,o/2,50),i.fillStyle="#f0c94a",i.font='900 18px "M PLUS Rounded 1c", sans-serif',i.fillText(t,o/2,98)})}function Qw(){return Ut(128,128,(e,t,n)=>{e.fillStyle="#f2eadc",e.fillRect(0,0,t,n),e.fillStyle="rgba(42, 44, 74, 0.14)",e.fillRect(0,n-8,t,6);for(const i of[14,72])e.fillStyle="#5e9678",e.fillRect(i,18,42,68),e.fillStyle="rgba(255, 255, 255, 0.25)",e.fillRect(i+4,22,14,58),e.fillStyle="#bfa98a",e.fillRect(i-2,86,46,7)},[.32,.32])}function tT(){return Ut(512,512,(e,t,n)=>{e.fillStyle="#487aa1",e.fillRect(0,0,t,n),e.fillStyle="#c2694f",e.fillRect(28,28,t/2-42,n-56),e.fillRect(t/2+14,28,t/2-42,n-56),e.strokeStyle="#f8f6ee",e.lineWidth=5;for(const i of[28,t/2+14]){const o=t/2-42,s=n-56;e.strokeRect(i,28,o,s),e.beginPath(),e.moveTo(i,n/2),e.lineTo(i+o,n/2),e.stroke(),e.beginPath(),e.arc(i+o/2,n/2,26,0,Math.PI*2),e.stroke()}})}function eT(e,t,n,i){b(t,1.5,n,.15,3,.15,"#232a4d",.015,e),b(t,2.95,n+i*.42,.11,.11,.84,"#232a4d",.01,e),b(t,3.15,n+i*.84,1.35,.9,.08,"#f8f6ee",.015,e),b(t,2.86,n+i*1,.44,.06,.44,"#e26a2c",.01,e)}function nT(e,t,n,i,o=28){const s=Jw(e),r=new ir(s,{depth:t,bevelEnabled:!1});r.rotateX(-Math.PI/2);const a=new gt(r,n);a.castShadow=!0,a.receiveShadow=!0,Xt.add(a);const c=new jo(s);c.rotateX(-Math.PI/2),c.translate(0,t+.025,0);const l=new gt(c,Ht(i));l.castShadow=!0,l.receiveShadow=!0,Xt.add(l);const u=new N0(r,o),f=new Ta(u,new yi({color:"#2a2c4a"}));Xt.add(f)}function Sp(e,t,n,i,o,s){const r=new at;r.position.set(e,0,t),r.rotation.y=o,Xt.add(r),b(-n/2+.22,1.35,0,.35,2.7,i-.6,"#d8d2c4",.02,r),b(n/2-.22,1.35,0,.35,2.7,i-.6,"#d8d2c4",.02,r),b(0,2.85,0,n+.4,.32,i+.4,"#5c7686",.025,r),b(0,3.05,0,n+.5,.12,i+.5,"#f0c94a",.015,r),_r("P 地下停車場",0,2.35,i/2+.22,"s",{w:2.8,h:.58,color:"#ffffff",plate:"#1f3c8f",parent:r}),Fe(s)}function iT(){const e=new at;e.position.set(4156,0,5532),e.rotation.y=kr,Xt.add(e),kt(92,108,"#95c96b",0,.01,0,e),kt(72,68,"#dcd4c4",4,.016,0,e);const t=new at;t.position.set(4195,0,5548),t.rotation.y=kr,Xt.add(t),kt(26,12,"#e2d5bf",0,.02,0,t);const n=new ye({map:Qw(),gradientMap:_e});nT(_p,13.2,n,"#cfc8bc"),_r("萬興國小教學大樓",4172,5.2,5488,"s",{w:5.2,h:.9,color:"#ffffff",plate:"#2f6f4f"}),Fe(_p);const i=new at;i.position.set(vp[0],0,vp[1]),i.rotation.y=Xw,Xt.add(i);const o=57,s=25.8,r=14.5;I1(-o/2,o/2,0,10.6,-s/2,s/2,{wall:"#eadbc5",frame:"#f4f0e4",sill:"#c77563"},3.8,3,.05,i),b(0,12.5,0,o+.2,3.8,s+.2,"#5c7686",.03,i),b(0,r+.25,0,o+.7,.5,s+.7,"#d8d2c4",.025,i),b(0,r+1.1,0,34,1.3,12,"#85a7b8",.02,i),b(0,r+1.85,0,34.6,.24,12.6,"#2f6f4f",.02,i);const a=Pt({map:yp("萬興國小活動中心","SPORT & SWIMMING CENTER","#1f3c8f")});ht(6.4,1.65,a,o/2+.2,7.6,0,0,Math.PI/2,i),ht(6.4,1.65,a,0,7.6,-s/2-.2,0,Math.PI,i),Fe($w),Sp(4198.2,5525.6,6.4,13.8,0,Yw),Sp(4120.2,5550.6,6.2,9.8,-.99,qw);const c=new at;c.position.set(vl[0],0,vl[1]),c.rotation.y=kr,Xt.add(c);const l=30.8,u=29.2;kt(l+2.2,u+2.2,"#e2d5bf",0,.018,0,c),kt(l,u,Pt({map:tT()}),0,.026,0,c);const f=Math.sin(kr),d=Math.cos(kr);for(const m of[-7.4,7.4])for(const[p,_]of[[-13,1],[13,-1]])eT(c,m,p,_),pn(vl[0]+m*d+p*f,vl[1]-m*f+p*d,.24);const h=new at;h.position.set(Yr[0],0,Yr[1]),h.rotation.y=Math.PI/2,Xt.add(h);for(const m of[-3.6,3.6])b(m,1.95,0,.9,3.9,.9,"#f0c94a",.025,h),b(m,4.05,0,1.12,.28,1.12,"#2f6f4f",.02,h),pn(Yr[0],Yr[1]-m,.56);b(0,4.15,0,8.8,.65,1.05,"#2f6f4f",.02,h);const g=yp("臺北市萬興國民小學","WANXING ELEMENTARY SCHOOL","#2f6f4f");ht(5.4,1.4,Pt({map:g}),0,4.18,.58,0,0,h),ht(5.4,1.4,Pt({map:g}),0,4.18,-.58,0,Math.PI,h),b(5.4,1.35,-.6,2.6,2.7,2.4,"#f2eadc",.02,h),b(5.4,2.8,-.6,2.9,.24,2.7,"#2f6f4f",.015,h),Fe([[4204.2,5545.1],[4206.8,5545.1],[4206.8,5547.7],[4204.2,5547.7]]);for(const m of[-2.4,2.4])b(Cs[0],1.4,Cs[1]+m,.6,2.8,.6,"#f0c94a",.02),b(Cs[0],2.9,Cs[1]+m,.74,.2,.74,"#2f6f4f",.015),pn(Cs[0],Cs[1]+m,.36);const v={closed:!1,wallH:1.05,railH:1.78,wallColor:"#eee5d3",capColor:"#d99e4b",railColor:"#2f6f4f",gates:Kw};Qf(Zw,v),Qf(jw,v);for(const[m,p,_]of[[4201,5562,1.05],[4201,5542,1.05],[4188,5518,1.1],[4130,5542,1],[4136,5572,1.1]])Ne(m,p,_)}const oT={id:"wanxing-elementary-school",name:"臺北市文山區萬興國民小學",category:"landmark",interactive:!0,position:Yr,replacesOsmIds:[511012209,511012211,511012215,511012216],cameraView:{pos:[4240,16,5562],target:[4175,5,5535]},build:iT,interactions:[{id:"wanxing-info",label:"查看萬興國小導覽",position:[4209.5,5551.8],radius:4.5,onInteract:({openDialog:e})=>{e({title:"臺北市文山區萬興國民小學",text:"位於文山區秀明路二段 114 號，包含 L 型教學大樓、活動中心（萬興國小運動中心／游泳池）與雙全場籃球場；正門外秀明路二段即設有「萬興國小公車站」可轉乘前往動物園與政大各校區！"})}}],zones:[{priority:74,test:({x:e,z:t})=>e>=4090&&e<=4210&&t>=5461&&t<=5602?"秀明路・萬興國小":null}]},sT=Object.freeze(Object.defineProperty({__proto__:null,default:oT},Symbol.toStringTag,{value:"Module"})),Wo=[];function rT(e){if(!Array.isArray(e))return Wo;for(const t of e){if(!t||!t.id)continue;const n={id:String(t.id).trim(),name:String(t.name||t.id).trim(),district:String(t.district||"daan").trim().toLowerCase(),districtLabel:String(t.districtLabel||t.district||"同區").trim(),pos:Array.isArray(t.pos)?[...t.pos]:[0,0],standPos:Array.isArray(t.standPos)?[...t.standPos]:Array.isArray(t.pos)?[t.pos[0],t.pos[1]+3.5]:[0,3.5],yaw:Number(t.yaw)||0,sub:String(t.sub||"").trim()},i=Wo.findIndex(o=>o.id===n.id);i>=0?Wo[i]=n:Wo.push(n)}return Wo}function r2(e){return Wo.find(t=>t.id===e)||null}function aT(e){const t=r2(e);return t?Wo.filter(n=>n.district===t.district&&n.id!==t.id):[]}function lT(e,{openDialog:t,closeDialog:n,teleport:i}={}){const o=r2(e);if(!o||typeof t!="function")return!1;const s=aT(o.id),r=s.map(a=>({label:a.name,sub:a.sub||`${a.districtLabel}公車站牌`,badge:"公車",badgeColor:"#2f6f4f",onSelect:()=>{n==null||n(),i==null||i(a.standPos[0],a.standPos[1],{transitionLabel:`搭乘${o.districtLabel}公車｜${o.name} ➔ ${a.name}`})}}));return t({title:`${o.districtLabel}公車｜${o.name}`,text:s.length>0?`${o.sub}
可由此站搭乘公車前往同行政區（${o.districtLabel}）其餘 ${s.length} 座站牌：`:`${o.sub}
目前${o.districtLabel}尚無其他公車站牌。`,choices:r,autoOpenUrl:!1}),!0}const sa=[{id:"bus-zoo",name:"動物園前公車站",district:"wenshan",districtLabel:"文山區",pos:[4616,4526],standPos:[4616,4529.5],yaw:0,sub:"臺北市立動物園大門前｜棕線／綠線公車起站"},{id:"bus-nccu-gate",name:"政大門口公車站",district:"wenshan",districtLabel:"文山區",pos:[4124,5790],standPos:[4124,5793.5],yaw:0,sub:"指南路二段・國立政治大學校門前"},{id:"bus-nccu-es",name:"政大實小公車站",district:"wenshan",districtLabel:"文山區",pos:[4442,6138],standPos:[4442,6141.5],yaw:0,sub:"指南路三段・政大實小／北政國中／清溪綠地"},{id:"bus-nccu-ahs",name:"政大附中公車站",district:"wenshan",districtLabel:"文山區",pos:[4926,5782],standPos:[4926,5785.5],yaw:0,sub:"政大一街・政大附中校區"},{id:"bus-wanxing-es",name:"萬興國小公車站",district:"wenshan",districtLabel:"文山區",pos:[4209.8,5558.5],standPos:[4212,5558.5],yaw:Math.PI/2,sub:"秀明路二段114號・萬興國小正門旁"},{id:"bus-dacheng-hs",name:"大誠高中公車站",district:"wenshan",districtLabel:"文山區",pos:[4223.2,5476.7],standPos:[4221,5476.7],yaw:-Math.PI/2,sub:"秀明路二段175號前・大誠高中入口"}];rT(sa);function cT(e){return Ut(360,128,(t,n,i)=>{t.fillStyle="#24583c",t.fillRect(0,0,n,i),t.fillStyle="#f0c94a",t.fillRect(0,0,n,28),t.strokeStyle="#fffaef",t.lineWidth=4,t.strokeRect(4,4,n-8,i-8),t.fillStyle="#232a4d",t.font='900 18px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAIPEI BUS ・ 公車站",n/2,16),t.fillStyle="#ffffff",t.font='900 32px "Noto Sans TC", sans-serif',t.fillText(e,n/2,74),t.fillStyle="#a8e6a3",t.font='700 14px "Noto Sans TC", sans-serif',t.fillText("動物園 ⇄ 政大 ⇄ 實小 ⇄ 附中 ⇄ 萬興 ⇄ 大誠",n/2,108)})}function uT(e){const t=new at;t.position.set(e.pos[0],0,e.pos[1]),t.rotation.y=e.yaw,Xt.add(t),kt(5.8,3,"#d8d2c4",0,.02,0,t),kt(5.2,.24,"#f0c94a",0,.026,1.45,t);for(const r of[-1.8,1.8])b(r,1.35,-.8,.16,2.7,.16,"#2f6f4f",.015,t);b(0,2.78,-.3,4.4,.2,1.6,"#f4f0e4",.02,t),b(0,2.94,-.3,4.5,.14,1.7,"#2f6f4f",.015,t),b(0,.44,-.55,2.4,.14,.5,"#a57a4f",.012,t),b(2.45,1.55,-.4,.14,3.1,.14,"#232a4d",.012,t);const n=Pt({map:cT(e.name)});ht(1.9,.68,n,2.45,2.6,-.31,0,0,t),ht(1.9,.68,n,2.45,2.6,-.49,0,Math.PI,t);const i=Math.sin(e.yaw),o=Math.cos(e.yaw),s=(r,a)=>[e.pos[0]+r*o+a*i,e.pos[1]-r*i+a*o];Fe([s(-2.3,-1.1),s(2.6,-1.1),s(2.6,-.15),s(-2.3,-.15)])}function fT(){for(const e of sa)uT(e)}function dT(e,t){lT(e.id,t)}const hT={id:"wenshan-bus-stops",name:"文山區公車站牌接駁網",category:"landmark",district:"wenshan",interactive:!0,ignoreMapBounds:!0,position:sa[0].pos,cameraView:{pos:[4616,6.2,4506],target:[4616,1.5,4526]},build:fT,interactions:sa.map(e=>({id:e.id,label:`搭乘公車（${e.name}）`,position:[e.pos[0]+Math.sin(e.yaw)*2,e.pos[1]+Math.cos(e.yaw)*2],radius:5.2,onInteract:t=>dT(e,t)})),zones:sa.map(e=>({priority:74,test:({x:t,z:n})=>Math.hypot(t-e.pos[0],n-e.pos[1])<=9?e.name:null}))},pT=Object.freeze(Object.defineProperty({__proto__:null,default:hT},Symbol.toStringTag,{value:"Module"})),Be=[4940,7034];function mT(){return Ut(512,136,(e,t,n)=>{e.fillStyle="#4e6f56",e.fillRect(0,0,t,n),e.strokeStyle="#ece6d8",e.lineWidth=5,e.strokeRect(5,5,t-10,n-10),e.fillStyle="#fffaef",e.font='900 36px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("臺北市指南實驗國民小學",t/2,50),e.fillStyle="#a8e6a3",e.font='900 20px "M PLUS Rounded 1c", sans-serif',e.fillText("ZHINAN EXPERIMENTAL ELEMENTARY SCHOOL",t/2,98)})}function gT(){const e=new at;e.position.set(Be[0],0,Be[1]),Xt.add(e),kt(18,12,"#d8d0c0",0,.02,0,e),kt(22,10,"#86c35a",0,.015,2,e);for(const t of[-4.2,4.2])b(t,1.9,0,.9,3.8,.9,"#8a6a42",.02,e),b(t,.45,0,1.15,.9,1.15,"#c7bfb0",.02,e),Me(Be[0]+t-.6,Be[0]+t+.6,Be[1]-.6,Be[1]+.6);b(0,4.05,0,10.6,.45,1.6,"#365842",.025,e),b(-6.6,1.15,0,3.6,2.3,.6,"#ece6d8",.02,e),ht(3.4,.9,Pt({map:mT()}),-6.6,1.25,-.35,0,Math.PI,e),Me(Be[0]-8.4,Be[0]-4.8,Be[1]-.35,Be[1]+.35),b(6.6,.45,0,3.6,.9,1.2,"#4c9a47",.02,e),Me(Be[0]+4.8,Be[0]+8.4,Be[1]-.6,Be[1]+.6),Ne(Be[0]-9.2,Be[1]+2.5,1.2),Ne(Be[0]+9.2,Be[1]+2.5,1.15)}const vT={id:"zhinan-es",name:"臺北市指南實驗國民小學",category:"landmark",interactive:!0,position:Be,cameraView:{pos:[4940,7.5,7014],target:[4940,2.2,7034]},build:gT,interactions:[{id:"zhinan-es-info",label:"查看指南國小導覽",position:[4940,7030],radius:3.6,onInteract:({openDialog:e})=>{e({title:"臺北市指南實驗國民小學",text:"坐落於貓空茶鄉清幽綠地之間的森林實驗小學，結合茶文化、生態探索與在地人文課程，沿著指南路三段往下即可回到清溪綠地與政大生活圈！"})}}],zones:[{priority:74,test:({x:e,z:t})=>Math.hypot(e-Be[0],t-Be[1])<=15?"文山區・指南國小":null}]},_T=Object.freeze(Object.defineProperty({__proto__:null,default:vT},Symbol.toStringTag,{value:"Module"})),yT=[],_l=new sn(.28,14,12),Bo=new sn(.1,10,8),qo=new os(.09,.2,4),a0=new os(.055,.2,6),Hn=new sn(.036,8,8),zu=new sn(.045,8,8),bp=new he(.045,.06,.42,8),ST=new he(.04,.075,.66,8),a2=new rs(.09,.032,6,12,Math.PI*1.45);function Ec(e,t=16){const n=e.map(([i,o])=>new mt(i,o));return new cc(n,t)}const xp=new sn(.225,20,16),bT=new sn(.242,20,14,0,Math.PI*2,0,Math.PI*.56),l0=new he(.068,.082,.14,12),Bu=Ec([[.01,0],[.175,.02],[.168,.11],[.152,.22],[.188,.35],[.195,.43],[.155,.48],[.082,.5]]),xT=Ec([[.01,0],[.265,.01],[.248,.11],[.205,.22],[.165,.32]]),MT=Ec([[.01,0],[.285,.01],[.255,.14],[.195,.28],[.155,.4],[.186,.54],[.19,.62],[.15,.67],[.08,.69]]),wT=Ec([[.01,0],[.245,.01],[.228,.16],[.196,.36],[.206,.54],[.195,.63],[.088,.68]]),Mp=new Ea(.068,.34,6,10),yl=new Ea(.056,.28,6,10),Sl=new sn(.062,10,8),wp=new sn(.082,12,8),ie=new sn(1,14,12),be=new Ea(.5,1,6,10),Zo=new rs(.18,.036,8,18),TT=new rs(.32,.042,10,24),ET=new rs(.285,.016,6,22),rr=new he(1,1,1,8),c0=new sn(.026,8,6),ku=new Map,od=new Set,AT=new Map;function u0(e){return AT.get(e)||null}function Tp(e,t,n){const i=`${e}|${t}|${n?"f":"m"}`;if(ku.has(i))return ku.get(i);const o=Ut(256,128,(r,a,c)=>{r.fillStyle=e,r.fillRect(0,0,a,c);const l=n?.48:.24;for(const u of[100,156]){const f=r.createRadialGradient(u,74,2,u,74,15);f.addColorStop(0,`rgba(242, 126, 124, ${l})`),f.addColorStop(1,"rgba(242, 126, 124, 0)"),r.fillStyle=f,r.beginPath(),r.arc(u,74,15,0,Math.PI*2),r.fill()}r.strokeStyle=t,r.lineWidth=2.6,r.lineCap="round",r.beginPath(),r.moveTo(104,51),r.quadraticCurveTo(111,47.5,118,50.5),r.moveTo(138,50.5),r.quadraticCurveTo(145,47.5,152,51),r.stroke();for(const[u,f]of[[111,-1],[145,1]])r.fillStyle="#2a2220",r.beginPath(),r.ellipse(u,61,4.3,5.4,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(u-1.4,58.6,1.8,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(u+1.3,63.2,.9,0,Math.PI*2),r.fill(),n&&(r.strokeStyle="#2a2220",r.lineWidth=1.6,r.beginPath(),r.moveTo(u+f*3.5,57.5),r.lineTo(u+f*6.5,55.2),r.stroke());r.fillStyle="rgba(130, 78, 60, 0.25)",r.beginPath(),r.arc(128,67,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="#6e4338",r.lineWidth=2.2,r.beginPath(),r.arc(128,71.5,5.8,.22*Math.PI,.78*Math.PI),r.stroke()}),s=Ht("#ffffff",{map:o});return ku.set(i,s),s}function bl(e,t,n,i,o,s){const r=Math.min(s,i/2,o/2);e.beginPath(),e.moveTo(t+r,n),e.lineTo(t+i-r,n),e.quadraticCurveTo(t+i,n,t+i,n+r),e.lineTo(t+i,n+o-r),e.quadraticCurveTo(t+i,n+o,t+i-r,n+o),e.lineTo(t+r,n+o),e.quadraticCurveTo(t,n+o,t,n+o-r),e.lineTo(t,n+r),e.quadraticCurveTo(t,n,t+r,n),e.closePath()}function RT(e,t=Cn()){var r,a;const n=(t==null?void 0:t.npcTag)||{bg:"#e9dfca",stripe:"#5f966e",border:"#5c4636",text:"#2d2016",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✦"},i=e.length>8?76:92,o=Ut(1024,280,(c,l,u)=>{c.clearRect(0,0,l,u),bl(c,12,12,l-24,u-24,34),c.fillStyle=n.bg,c.fill(),c.save(),bl(c,12,12,l-24,u-24,34),c.clip(),c.fillStyle=n.stripe,c.fillRect(12,12,34,u-24),c.restore(),bl(c,24,24,l-48,u-48,24),c.strokeStyle="rgba(130, 108, 82, 0.38)",c.lineWidth=4,c.stroke(),bl(c,12,12,l-24,u-24,34),c.strokeStyle=n.border,c.lineWidth=11,c.stroke();const f=`${n.icon} ${e}`;c.font=`900 ${i}px ${n.fontFamily}`,c.textAlign="center",c.textBaseline="middle",c.lineJoin="round",c.strokeStyle=n.bg,c.lineWidth=10,c.strokeText(f,l/2+12,u/2+2),c.fillStyle=n.text,c.fillText(f,l/2+12,u/2+2)}),s=((a=(r=Ve==null?void 0:Ve.capabilities)==null?void 0:r.getMaxAnisotropy)==null?void 0:a.call(r))||8;return o.anisotropy=Math.min(16,s),o.minFilter=ho,o.magFilter=On,o.needsUpdate=!0,o}function so(e,t,n,i){const o=new Set((n||[]).map(s=>String(s).trim().toLowerCase()));if((o.has("hat")||o.has("cap")||o.has("鴨舌帽")||o.has("帽子"))&&(b(0,.25,0,.48,.14,.48,i,.012,e),b(0,.2,.28,.44,.05,.22,i,.01,e)),o.has("beret")||o.has("貝雷帽")){const s=b(.03,.27,-.02,.52,.11,.5,i,.012,e);s.rotation.z=-.14,b(.05,.34,-.02,.05,.05,.05,i,.006,e)}(o.has("beanie")||o.has("毛帽"))&&(b(0,.23,0,.5,.18,.5,i,.012,e),b(0,.16,0,.53,.08,.53,"#fffdf6",.008,e),W(Bo,"#fffdf6",0,.36,0,{out:.008,parent:e})),o.has("sunglasses")||o.has("墨鏡")?(b(-.1,.03,.27,.17,.11,.04,"#1b1d2b",.006,e),b(.1,.03,.27,.17,.11,.04,"#1b1d2b",.006,e),b(0,.04,.27,.1,.03,.03,"#2a2c4a",0,e)):(o.has("glasses")||o.has("眼鏡"))&&(b(-.1,.03,.27,.14,.1,.03,"#2a2c4a",0,e),b(.1,.03,.27,.14,.1,.03,"#2a2c4a",0,e),b(0,.04,.27,.08,.03,.02,"#2a2c4a",0,e)),(o.has("mustache")||o.has("鬍子"))&&b(0,-.09,.28,.2,.055,.04,"#3a2c26",0,e),(o.has("headphones")||o.has("耳機"))&&(b(0,.3,0,.58,.06,.1,"#2a2c4a",.008,e),b(-.29,.04,0,.1,.22,.18,i,.01,e),b(.29,.04,0,.1,.22,.18,i,.01,e)),(o.has("flower")||o.has("頭花")||o.has("花"))&&(b(.24,.19,.12,.13,.13,.07,"#f47b8c",.008,e),b(.25,.19,.16,.06,.06,.04,"#ffd147",0,e)),(o.has("scarf")||o.has("圍巾"))&&(b(0,.24,0,.42,.12,.36,i,.01,t),b(.14,.06,.18,.12,.28,.06,i,.008,t)),o.has("bowtie")||o.has("領結")?(b(-.08,.92,.16,.1,.08,.04,i,.006,t),b(.08,.92,.16,.1,.08,.04,i,.006,t),b(0,.92,.17,.06,.06,.05,i,.006,t)):(o.has("tie")||o.has("領帶"))&&(b(0,.88,.16,.07,.07,.04,i,.006,t),b(0,.72,.16,.06,.26,.03,i,.006,t)),(o.has("apron")||o.has("圍裙"))&&b(0,-.02,.18,.4,.44,.05,"#fffaf0",.01,t),(o.has("backpack")||o.has("後背包"))&&(b(0,.74,-.22,.34,.4,.18,i,.012,t),b(0,.66,-.32,.24,.2,.06,"#fff3dc",.008,t)),(o.has("bag")||o.has("斜背包"))&&b(-.24,-.06,-.02,.1,.24,.22,"#8a6a42",.01,t),(o.has("cup")||o.has("咖啡杯"))&&(b(.32,-.04,.16,.12,.18,.12,"#ffffff",.008,t),b(.32,.06,.16,.14,.04,.14,"#2f6f4f",.006,t))}function Uo(e,t,n,i,o){const s=new Set((n||[]).map(l=>String(l).trim().toLowerCase())),a=(o?.22:.25)+.01,c=o?.96:.62;if(s.has("hat")||s.has("cap")||s.has("鴨舌帽")||s.has("帽子")){W(ie,i,0,.17,0,{out:.01,parent:e}).scale.set(.24,.11,.24);const u=W(be,i,0,.14,.22,{out:.008,parent:e});u.rotation.z=Math.PI/2,u.scale.set(.11,.18,.18)}if(s.has("beret")||s.has("貝雷帽")){const l=W(ie,i,.03,.21,-.02,{out:.01,parent:e});l.scale.set(.26,.085,.25),l.rotation.z=-.16,W(ie,i,.05,.28,-.02,{out:.006,parent:e}).scale.setScalar(.03)}if(s.has("beanie")||s.has("毛帽")){W(ie,i,0,.16,-.01,{out:.01,parent:e}).scale.set(.25,.14,.25);const u=W(Zo,"#fffdf6",0,.1,-.01,{out:.006,parent:e});u.rotation.x=Math.PI/2,u.scale.set(1.26,1.26,.85),W(ie,"#fffdf6",0,.3,-.02,{out:.006,parent:e}).scale.setScalar(.06)}if(s.has("sunglasses")||s.has("墨鏡")){for(const l of[-.082,.082])W(ie,"#1b1d2b",l,.02,a,{parent:e}).scale.set(.068,.048,.022);b(0,.028,a,.07,.016,.018,"#3b332b",0,e)}else if(s.has("glasses")||s.has("眼鏡")){for(const l of[-.08,.08])W(Zo,"#3b332b",l,.02,a,{parent:e}).scale.set(.28,.28,.28);b(0,.024,a,.055,.012,.012,"#3b332b",0,e)}if(s.has("mustache")||s.has("鬍子"))for(const l of[-1,1]){const u=W(be,"#3a2c26",l*.046,-.055,a,{parent:e});u.rotation.z=Math.PI/2+l*.16,u.scale.set(.036,.055,.03)}if(s.has("headphones")||s.has("耳機")){W(Zo,"#3b332b",0,.08,0,{out:.006,parent:e}).scale.set(1.36,1.36,.7);for(const u of[-.24,.24])W(ie,i,u,.02,0,{out:.008,parent:e}).scale.set(.055,.09,.085)}if((s.has("flower")||s.has("頭花")||s.has("花"))&&(W(ie,"#f47b8c",.21,.14,.09,{out:.006,parent:e}).scale.set(.07,.07,.035),W(ie,"#ffd147",.22,.14,.12,{parent:e}).scale.setScalar(.032)),s.has("scarf")||s.has("圍巾")){const l=W(Zo,i,0,c,0,{out:.008,parent:t});l.rotation.x=Math.PI/2,l.scale.set(.86,.86,1.15);const u=W(be,i,.1,c-.15,.14,{out:.008,parent:t});u.rotation.z=-.18,u.scale.set(.09,.12,.055)}if(o&&(s.has("bowtie")||s.has("領結")))for(const l of[-1,1])W(ie,i,l*.055,.91,.16,{out:.005,parent:t}).scale.set(.055,.038,.025);else o&&(s.has("tie")||s.has("領帶"))&&W(be,i,0,.77,.165,{out:.005,parent:t}).scale.set(.055,.13,.035);o&&(s.has("apron")||s.has("圍裙"))&&W(be,"#fffaf0",0,.65,.15,{out:.008,parent:t}).scale.set(.28,.22,.08),o&&(s.has("backpack")||s.has("後背包"))&&(W(ie,i,0,.74,-.2,{out:.01,parent:t}).scale.set(.16,.2,.11),W(ie,"#fff3dc",0,.67,-.28,{out:.006,parent:t}).scale.set(.11,.09,.045)),o&&(s.has("bag")||s.has("斜背包"))&&W(ie,"#8a6a42",-.22,.56,.02,{out:.008,parent:t}).scale.set(.065,.11,.1),o&&(s.has("cup")||s.has("咖啡杯"))&&(W(l0,"#ffffff",.28,.63,.16,{out:.006,parent:t}).scale.set(.85,.95,.85),W(ie,"#2f6f4f",.28,.7,.16,{out:.005,parent:t}).scale.set(.068,.025,.068))}function qs(e,...t){const n=new Set((e||[]).map(i=>String(i).trim().toLowerCase()));return t.some(i=>n.has(i))}function l2(e,t,n,i){const o=[];if(!e)return o;const s=new at;s.position.set(t,n,i+.04),s.rotation.x=.22,s.rotation.z=-.18,e.add(s);const r=W(rr,"#d4944c",0,0,.018,{parent:s});r.rotation.x=Math.PI/2,r.scale.set(.012,.036,.012);const a=W(rr,"#faf8f2",0,0,.068,{parent:s});a.rotation.x=Math.PI/2,a.scale.set(.011,.068,.011),W(c0,Pt({color:"#ff5a1f",toneMapped:!1}),0,0,.106,{cast:!1,receive:!1,parent:s}).scale.setScalar(.5);for(let l=0;l<3;l++){const u=Pt({color:"#ecebe6",transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1}),f=new gt(c0,u);f.position.set(t,n+.05+l*.08,i+.13),e.add(f),o.push({mesh:f,mat:u,phase:l*.33,baseX:t,baseY:n+.04,baseZ:i+.13})}return o}function Do(e,t,n,i,o,s,r,a,c){const l=new B(t,n,i),u=new B(o,s,r),f=new B().subVectors(u,l),d=Math.max(.01,f.length()),h=new B().addVectors(l,u).multiplyScalar(.5),g=W(rr,c,h.x,h.y,h.z,{out:.008,parent:e});return g.scale.set(a,d,a),g.quaternion.setFromUnitVectors(new B(0,1,0),f.normalize()),g}function Ep(e,t){const n=new at;n.position.set(0,.34,e),t.add(n);const i=W(TT,"#2d3039",0,0,0,{out:.01,parent:n});i.rotation.y=Math.PI/2;const o=W(ET,"#d8dde6",0,0,0,{parent:n});o.rotation.y=Math.PI/2;for(let r=0;r<4;r++){const a=W(rr,"#b8c0cc",0,0,0,{cast:!1,parent:n});a.scale.set(.007,.56,.007),a.rotation.x=r*Math.PI/4}const s=W(rr,"#4d5461",0,0,0,{parent:n});return s.rotation.z=Math.PI/2,s.scale.set(.036,.1,.036),n}function c2(e,t="#58a88d"){const n=new at;e.add(n);const i=Ep(.56,n),o=Ep(-.56,n);Do(n,0,.38,-.04,0,.78,-.22,.024,t),Do(n,0,.76,-.21,0,.78,.38,.023,t),Do(n,0,.38,-.04,0,.72,.4,.025,t),Do(n,0,.34,-.56,0,.38,-.04,.02,t),Do(n,0,.34,-.56,0,.76,-.22,.019,t),Do(n,0,.34,.56,0,.96,.33,.025,t),Do(n,-.27,.97,.3,.27,.97,.3,.018,"#cfd6e0"),b(-.26,.97,.29,.1,.045,.045,"#593b28",.006,n),b(.26,.97,.29,.1,.045,.045,"#593b28",.006,n),b(0,.78,.54,.28,.18,.22,"#c89b62",.01,n),W(c0,"#ffe596",0,.88,.44,{out:.007,parent:n}).scale.setScalar(1.6),b(0,.84,-.24,.17,.06,.26,"#6e452b",.01,n);const s=new at;return s.position.set(0,.38,-.04),n.add(s),W(rr,"#3e4452",0,0,0,{parent:s}).scale.set(.085,.025,.085),b(.11,-.1,.02,.09,.03,.07,"#2a2c38",.005,s),b(-.11,.1,-.02,.09,.03,.07,"#2a2c38",.005,s),{bikeGroup:n,frontWheelPivot:i,rearWheelPivot:o,pedalPivot:s}}function CT(e,t){const{name:n,archetype:i,gender:o,hairStyle:s,outfitStyle:r,colors:a,accessories:c}=e,l=a.skin||"#f9dcc4",u=a.hair||"#3f3a36",f=a.top||"#2fc4ae",d=a.bottom||"#232a4d",h=a.accent||"#f0c94a",g=String(o||"neutral").toLowerCase(),v=g==="female"||g==="f"||g.includes("女"),m=String(i||"human").toLowerCase(),p=new at;let _=null,S=null,y=null,P=null,E=[],A=1.95,R=.45;if(m==="cat"||m==="dog"){const M=a.top||(m==="cat"?"#e89d54":"#c99b6b"),x=a.accent||"#fff5e1";b(0,.34,0,.42,.38,.56,M,.015,t),b(0,.32,.18,.26,.28,.24,x,.01,t);for(const[N,U]of[[-.14,.18],[.14,.18],[-.14,-.18],[.14,-.18]])b(N,.11,U,.11,.22,.11,M,.01,t);if(p.position.set(0,.72,.22),t.add(p),W(_l,M,0,0,0,{out:.015,parent:p}),W(Hn,"#232a4d",-.1,.04,.23,{parent:p}),W(Hn,"#232a4d",.1,.04,.23,{parent:p}),W(zu,"#d87a82",0,-.04,.26,{parent:p}),m==="cat"){const N=W(qo,M,-.15,.27,0,{out:.01,parent:p});N.rotation.z=.25,N.rotation.y=Math.PI/4;const U=W(qo,M,.15,.27,0,{out:.01,parent:p});U.rotation.z=-.25,U.rotation.y=Math.PI/4}else b(-.24,-.02,0,.1,.26,.16,u,.01,p),b(.24,-.02,0,.1,.26,.16,u,.01,p);y=new at,y.position.set(0,.42,-.28),t.add(y);const T=W(bp,M,0,.18,-.08,{out:.01,parent:y});T.rotation.x=-.55,so(p,t,c,h),A=1.4}else if(m==="cow"){const M=a.top||"#f7f5ef",x=a.accent||"#262938",T="#2c2d38",N="#f3b7c0";b(0,.68,0,.66,.56,1.06,M,.018,t),b(-.24,.78,.12,.22,.28,.36,x,.008,t),b(.22,.64,-.22,.26,.26,.34,x,.008,t),b(.06,.88,-.04,.32,.18,.32,x,.008,t),b(0,.36,-.24,.32,.14,.26,N,.008,t);for(const[z,Y]of[[-.2,.35],[.2,.35],[-.2,-.35],[.2,-.35]])b(z,.24,Y,.14,.36,.14,M,.01,t),b(z,.05,Y,.15,.1,.15,T,.008,t);p.position.set(0,1.02,.56),t.add(p),b(0,0,.06,.46,.42,.46,M,.016,p),b(-.14,.08,.12,.2,.2,.22,x,.008,p),b(0,-.1,.32,.36,.2,.18,N,.012,p),b(-.08,-.08,.42,.05,.06,.03,"#232a4d",0,p),b(.08,-.08,.42,.05,.06,.03,"#232a4d",0,p),W(Hn,"#232a4d",-.15,.08,.29,{parent:p}),W(Hn,"#232a4d",.15,.08,.29,{parent:p}),b(-.29,.08,.02,.18,.1,.12,x,.01,p),b(.29,.08,.02,.18,.1,.12,M,.01,p);const U=W(a0,"#ead9b7",-.16,.28,.02,{out:.01,parent:p});U.rotation.z=.38;const F=W(a0,"#ead9b7",.16,.28,.02,{out:.01,parent:p});F.rotation.z=-.38,y=new at,y.position.set(0,.84,-.54),t.add(y);const k=W(bp,M,0,-.18,-.04,{out:.008,parent:y});k.rotation.x=.25,b(0,-.38,-.08,.1,.14,.1,x,.008,y),so(p,t,c,h),A=1.78,R=.62}else if(m==="horse"){const M=a.top||"#a86b3e",x=a.hair||"#3a2920",T="#2a2625",N=a.accent||"#f4efe4";b(0,.92,0,.56,.5,1.18,M,.018,t);for(const[H,q]of[[-.18,.4],[.18,.4],[-.18,-.4],[.18,-.4]])b(H,.38,q,.13,.68,.14,M,.012,t),b(H,.05,q,.14,.1,.16,T,.008,t);const U=b(0,1.32,.46,.26,.58,.3,M,.015,t);U.rotation.x=.42;const F=b(0,1.36,.34,.1,.56,.16,x,.01,t);F.rotation.x=.42,p.position.set(0,1.62,.66),t.add(p),b(0,0,.06,.3,.32,.4,M,.015,p),b(0,-.05,.3,.22,.22,.28,M,.014,p),b(0,.04,.27,.08,.18,.03,N,0,p),b(0,.19,.02,.12,.14,.28,x,.01,p),W(Hn,"#232a4d",-.15,.06,.18,{parent:p}),W(Hn,"#232a4d",.15,.06,.18,{parent:p});const k=W(qo,M,-.11,.23,-.02,{out:.01,parent:p});k.rotation.z=.14;const z=W(qo,M,.11,.23,-.02,{out:.01,parent:p});z.rotation.z=-.14,y=new at,y.position.set(0,1.06,-.6),t.add(y);const Y=W(ST,x,0,-.26,-.1,{out:.01,parent:y});Y.rotation.x=.32,so(p,t,c,h),A=2.15,R=.65}else if(m==="pig"){const M=a.top||"#f5a9b8",x=a.accent||"#f0899f",T="#c97b84";b(0,.38,0,.52,.44,.68,M,.016,t);for(const[k,z]of[[-.16,.22],[.16,.22],[-.16,-.22],[.16,-.22]])b(k,.12,z,.12,.18,.12,M,.01,t),b(k,.03,z,.12,.06,.12,T,.008,t);p.position.set(0,.56,.36),t.add(p),b(0,0,0,.44,.4,.4,M,.016,p),b(0,-.05,.24,.24,.16,.12,x,.012,p),b(-.05,-.05,.31,.04,.055,.02,"#6a2d3a",0,p),b(.05,-.05,.31,.04,.055,.02,"#6a2d3a",0,p),W(Hn,"#232a4d",-.12,.07,.2,{parent:p}),W(Hn,"#232a4d",.12,.07,.2,{parent:p});const N=b(-.2,.18,.04,.14,.14,.12,x,.01,p);N.rotation.z=.45;const U=b(.2,.18,.04,.14,.14,.12,x,.01,p);U.rotation.z=-.45,y=new at,y.position.set(0,.44,-.36),t.add(y);const F=W(a2,x,0,.03,-.06,{out:.008,parent:y});F.rotation.y=Math.PI/2,so(p,t,c,h),A=1.32}else if(m==="robot")b(-.13,.22,0,.16,.44,.18,"#5c7686",.012,t),b(.13,.22,0,.16,.44,.18,"#5c7686",.012,t),b(0,.72,0,.56,.58,.36,f,.018,t),b(0,.74,.19,.34,.28,.04,h,.01,t),_=new at,_.position.set(-.36,.92,0),t.add(_),b(0,-.18,0,.14,.42,.14,"#9d9fa3",.01,_),S=new at,S.position.set(.36,.92,0),t.add(S),b(0,-.18,0,.14,.42,.14,"#9d9fa3",.01,S),p.position.set(0,1.24,0),t.add(p),b(0,0,0,.5,.42,.42,f,.015,p),b(0,.02,.22,.36,.16,.03,"#232a4d",0,p),b(-.09,.02,.24,.08,.06,.02,"#2fc4ae",0,p),b(.09,.02,.24,.08,.06,.02,"#2fc4ae",0,p),b(0,.3,0,.05,.2,.05,"#3f3a36",.008,p),W(zu,"#ffb627",0,.42,0,{out:.008,parent:p}),so(p,t,c,h),A=1.95;else if(m==="plush"){const M=a.top||"#e4c392";b(-.14,.18,.04,.18,.34,.22,M,.015,t),b(.14,.18,.04,.18,.34,.22,M,.015,t),b(0,.58,0,.56,.56,.44,M,.02,t),b(0,.54,.2,.34,.34,.08,"#fff3dc",.01,t),_=new at,_.position.set(-.36,.72,0),t.add(_),b(0,-.14,.04,.16,.32,.16,M,.012,_),S=new at,S.position.set(.36,.72,0),t.add(S),b(0,-.14,.04,.16,.32,.16,M,.012,S),p.position.set(0,1.1,0),t.add(p),W(_l,M,0,0,0,{out:.018,parent:p}),W(Bo,M,-.2,.22,0,{out:.012,parent:p}),W(Bo,M,.2,.22,0,{out:.012,parent:p}),W(Hn,"#232a4d",-.1,.05,.24,{parent:p}),W(Hn,"#232a4d",.1,.05,.24,{parent:p}),W(zu,"#2a2c4a",0,-.04,.27,{parent:p}),so(p,t,c,h),A=1.82}else{const M=String(r||"default").toLowerCase(),x=M==="vest"||qs(c,"vest","背心","吊嘎"),T=m==="cyclist"||qs(c,"bicycle","bike","腳踏車","單車"),N=!T&&!x&&M==="dress",U=!T&&!x&&(M==="skirt"||M==="default"&&v),F=x?l:f;if(T){P=c2(t,h);const z=.88,Y=new at;Y.position.set(0,z-.52,-.2),t.add(Y);const H=b(-.11,.34,.14,.15,.44,.16,d,.012,Y);H.rotation.x=-.62;const q=b(.11,.34,.16,.15,.44,.16,d,.012,Y);q.rotation.x=-.35,b(0,.74,0,.46,.54,.28,f,.016,Y),_=new at,_.position.set(-.28,.94,.04),Y.add(_);const nt=b(0,-.18,.14,.13,.42,.13,F,.012,_);nt.rotation.x=-.95,S=new at,S.position.set(.28,.94,.04),Y.add(S);const it=b(0,-.18,.14,.13,.42,.13,F,.012,S);it.rotation.x=-.95,p.position.set(0,1.28,.04),Y.add(p),W(_l,l,0,0,0,{out:.016,parent:p}),so(p,Y,c,h),A=2.24,R=.68}else N?(b(-.1,.16,0,.14,.32,.16,l,.01,t),b(.1,.16,0,.14,.32,.16,l,.01,t),b(0,.42,0,.52,.32,.36,f,.014,t),b(0,.56,0,.48,.06,.32,h,.008,t)):U?(b(-.1,.17,0,.14,.34,.16,l,.01,t),b(.1,.17,0,.14,.34,.16,l,.01,t),b(0,.4,0,.48,.26,.34,d,.012,t)):(b(-.11,.24,0,.16,.48,.18,d,.012,t),b(.11,.24,0,.16,.48,.18,d,.012,t)),b(0,.74,0,.46,.54,.28,f,.016,t),x?b(0,.96,.14,.16,.1,.04,l,0,t):M==="coat"&&(b(0,.48,-.02,.5,.32,.31,f,.012,t),b(-.12,.82,.15,.1,.26,.04,h,.006,t),b(.12,.82,.15,.1,.26,.04,h,.006,t)),_=new at,_.position.set(-.31,.94,0),t.add(_),b(0,-.18,0,.14,.44,.14,F,.012,_),S=new at,S.position.set(.31,.94,0),t.add(S),b(0,-.18,0,.14,.44,.14,F,.012,S),p.position.set(0,1.28,0),t.add(p),W(_l,l,0,0,0,{out:.016,parent:p}),A=1.92;const k=String(s||(v?"long":"short")).toLowerCase();k!=="bald"&&b(0,.16,-.02,.52,.22,.52,u,.012,p),k==="twintails"?(b(-.29,-.04,-.08,.12,.44,.14,u,.012,p),b(.29,-.04,-.08,.12,.44,.14,u,.012,p),b(-.26,.14,-.06,.09,.07,.09,h,.006,p),b(.26,.14,-.06,.09,.07,.09,h,.006,p)):k==="bun"?(W(Bo,u,0,.34,-.08,{out:.012,parent:p}),b(0,.26,-.08,.18,.06,.18,h,.006,p)):k==="curly"?(W(Bo,u,-.22,.2,0,{out:.01,parent:p}),W(Bo,u,.22,.2,0,{out:.01,parent:p}),W(Bo,u,0,.28,-.1,{out:.01,parent:p}),b(0,.02,-.24,.52,.32,.16,u,.012,p)):k==="ponytail"?b(0,.06,-.32,.2,.4,.18,u,.012,p):k==="bob"?(b(0,-.04,-.22,.52,.34,.14,u,.012,p),b(-.24,-.04,0,.1,.28,.3,u,.01,p),b(.24,-.04,0,.1,.28,.3,u,.01,p)):k==="long"||v&&k==="default"?(b(0,-.12,-.23,.52,.5,.14,u,.012,p),b(-.25,-.08,.02,.1,.38,.24,u,.01,p),b(.25,-.08,.02,.1,.38,.24,u,.01,p)):k==="spiky"&&(b(-.1,.29,.04,.14,.1,.14,u,.01,p),b(.1,.29,-.04,.14,.1,.14,u,.01,p)),v&&(b(-.16,-.05,.24,.08,.04,.02,"#f49797",0,p),b(.16,-.05,.24,.08,.04,.02,"#f49797",0,p)),W(Hn,"#232a4d",-.09,.02,.25,{parent:p}),W(Hn,"#232a4d",.09,.02,.25,{parent:p}),T||so(p,t,c,h),qs(c,"cigarette","煙","香菸")&&(E=l2(_,0,-.37,.04))}return{headPivot:p,leftArmPivot:_,rightArmPivot:S,tailPivot:y,bikeRig:P,smokePuffs:E,tagY:A,collisionRadius:R}}function Gr(e,t,n,i,o,s=.032){for(const r of[t,n])W(ie,"#26201e",r,i,o,{parent:e}).scale.set(s,s*1.15,s*.7),W(ie,"#ffffff",r-s*.28,i+s*.35,o+s*.55,{parent:e}).scale.setScalar(s*.36)}function PT(e,t){const{archetype:n,gender:i,hairStyle:o,outfitStyle:s,colors:r,accessories:a}=e,c=r.skin||"#f9dcc4",l=r.hair||"#3f3a36",u=r.top||"#2fc4ae",f=r.bottom||"#232a4d",d=r.accent||"#f0c94a",h=String(i||"neutral").toLowerCase(),g=h==="female"||h==="f"||h.includes("女"),v=String(n||"human").toLowerCase(),m=new at;let p=null,_=null,S=null,y=null,P=[],E=1.95,A=.45;if(v==="cat"||v==="dog"){const R=r.top||(v==="cat"?"#e89d54":"#c99b6b"),M=r.accent||"#fff5e1",x=W(be,R,0,.36,-.02,{out:.012,parent:t});x.rotation.x=Math.PI/2,x.scale.set(.46,.32,.42),W(ie,M,0,.33,.16,{parent:t}).scale.set(.15,.16,.14);for(const[z,Y]of[[-.13,.16],[.13,.16],[-.13,-.18],[.13,-.18]])W(be,R,z,.13,Y,{out:.008,parent:t}).scale.set(.11,.12,.11),W(ie,M,z,.035,Y+.02,{out:.006,parent:t}).scale.set(.06,.035,.075);if(m.position.set(0,.68,.24),t.add(m),W(ie,R,0,0,0,{out:.012,parent:m}).scale.set(.25,.23,.24),W(ie,M,0,-.06,.19,{parent:m}).scale.set(.11,.075,.08),W(ie,"#d87a82",0,-.02,.265,{parent:m}).scale.set(.038,.028,.025),Gr(m,-.095,.095,.04,.22,.033),v==="cat")for(const z of[-1,1]){const Y=W(qo,R,z*.14,.22,-.01,{out:.009,parent:m});Y.rotation.z=-z*.26,Y.rotation.y=Math.PI/4}else for(const z of[-1,1]){const Y=W(be,l,z*.22,-.03,-.01,{out:.008,parent:m});Y.rotation.z=z*.24,Y.scale.set(.085,.12,.11)}S=new at,S.position.set(0,.4,-.28),t.add(S);const k=W(be,R,0,.15,-.08,{out:.008,parent:S});k.rotation.x=-.62,k.scale.set(.085,.18,.085),Uo(m,t,a,d,!1),E=1.38}else if(v==="cow"){const R=r.top||"#f7f5ef",M=r.accent||"#262938",x="#3a3430",T="#f3b7c0",N=W(be,R,0,.68,0,{out:.014,parent:t});N.rotation.x=Math.PI/2,N.scale.set(.68,.52,.62);for(const[Y,H,q,nt,it,St]of[[-.24,.78,.14,.14,.16,.2],[.24,.64,-.2,.15,.15,.18],[.05,.9,-.04,.18,.11,.18]])W(ie,M,Y,H,q,{parent:t}).scale.set(nt,it,St);W(ie,T,0,.39,-.22,{out:.008,parent:t}).scale.set(.16,.09,.14);for(const[Y,H]of[[-.2,.34],[.2,.34],[-.2,-.34],[.2,-.34]])W(be,R,Y,.25,H,{out:.009,parent:t}).scale.set(.14,.2,.14),W(ie,x,Y,.045,H,{out:.007,parent:t}).scale.set(.08,.05,.085);m.position.set(0,.98,.56),t.add(m),W(ie,R,0,0,.05,{out:.014,parent:m}).scale.set(.24,.22,.24),W(ie,T,0,-.1,.25,{out:.01,parent:m}).scale.set(.19,.11,.12),Gr(m,-.14,.14,.07,.23,.032);for(const Y of[-1,1]){const H=W(be,Y<0?M:R,Y*.26,.05,0,{out:.008,parent:m});H.rotation.z=Y*1.15,H.scale.set(.08,.09,.06);const q=W(a0,"#ead9b7",Y*.14,.24,.02,{out:.008,parent:m});q.rotation.z=-Y*.4}S=new at,S.position.set(0,.8,-.52),t.add(S);const z=W(be,R,0,-.16,-.05,{out:.008,parent:S});z.rotation.x=.28,z.scale.set(.06,.18,.06),Uo(m,t,a,d,!1),E=1.76,A=.62}else if(v==="horse"){const R=r.top||"#a86b3e",M=r.hair||"#3a2920",x="#2e2724",T=r.accent||"#f4efe4",N=W(be,R,0,.92,0,{out:.014,parent:t});N.rotation.x=Math.PI/2,N.scale.set(.58,.6,.54);for(const[q,nt]of[[-.17,.38],[.17,.38],[-.17,-.38],[.17,-.38]])W(be,R,q,.38,nt,{out:.01,parent:t}).scale.set(.12,.34,.12),W(ie,x,q,.045,nt,{out:.007,parent:t}).scale.set(.075,.05,.085);const U=W(be,R,0,1.32,.44,{out:.012,parent:t});U.rotation.x=.45,U.scale.set(.24,.28,.24);const F=W(be,M,0,1.36,.32,{out:.008,parent:t});F.rotation.x=.45,F.scale.set(.11,.28,.14),m.position.set(0,1.6,.65),t.add(m),W(ie,R,0,0,.06,{out:.012,parent:m}).scale.set(.17,.17,.22);const z=W(be,R,0,-.05,.26,{out:.01,parent:m});z.rotation.x=Math.PI/2.2,z.scale.set(.18,.14,.16),W(ie,T,0,.06,.25,{parent:m}).scale.set(.04,.085,.02),Gr(m,-.14,.14,.06,.15,.03);for(const q of[-1,1]){const nt=W(qo,R,q*.1,.22,-.02,{out:.008,parent:m});nt.rotation.z=-q*.14}S=new at,S.position.set(0,1.04,-.58),t.add(S);const H=W(be,M,0,-.25,-.09,{out:.009,parent:S});H.rotation.x=.32,H.scale.set(.1,.3,.1),Uo(m,t,a,d,!1),E=2.14,A=.65}else if(v==="pig"){const R=r.top||"#f5a9b8",M=r.accent||"#f0899f",x="#c97b84",T=W(be,R,0,.38,0,{out:.014,parent:t});T.rotation.x=Math.PI/2,T.scale.set(.54,.36,.48);for(const[k,z]of[[-.16,.21],[.16,.21],[-.16,-.21],[.16,-.21]])W(be,R,k,.12,z,{out:.008,parent:t}).scale.set(.11,.1,.11),W(ie,x,k,.035,z,{out:.006,parent:t}).scale.set(.062,.035,.065);m.position.set(0,.54,.34),t.add(m),W(ie,R,0,0,0,{out:.012,parent:m}).scale.set(.24,.21,.22),W(ie,M,0,-.04,.21,{out:.009,parent:m}).scale.set(.11,.075,.065),Gr(m,-.11,.11,.07,.18,.03);for(const k of[-1,1]){const z=W(ie,M,k*.19,.15,.03,{out:.008,parent:m});z.scale.set(.075,.065,.055),z.rotation.z=-k*.45}S=new at,S.position.set(0,.44,-.35),t.add(S);const F=W(a2,M,0,.03,-.06,{out:.008,parent:S});F.rotation.y=Math.PI/2,Uo(m,t,a,d,!1),E=1.32}else if(v==="robot"||v==="plush"){const R=r.top||(v==="robot"?"#5aa7c8":"#e4c392"),M=v==="robot"?d:"#fff3dc";for(const k of[-.13,.13])W(be,v==="robot"?"#6c8596":R,k,.2,.02,{out:.01,parent:t}).scale.set(.15,.16,.16);W(ie,R,0,.62,0,{out:.014,parent:t}).scale.set(.28,.3,.24),W(ie,M,0,.6,.18,{out:.008,parent:t}).scale.set(.16,.17,.07),p=new at,p.position.set(-.29,.76,0),t.add(p);const N=W(be,v==="robot"?"#9d9fa3":R,-.03,-.14,0,{out:.009,parent:p});N.rotation.z=-.18,N.scale.set(.13,.14,.13),_=new at,_.position.set(.29,.76,0),t.add(_);const U=W(be,v==="robot"?"#9d9fa3":R,.03,-.14,0,{out:.009,parent:_});if(U.rotation.z=.18,U.scale.set(.13,.14,.13),m.position.set(0,1.12,0),t.add(m),W(ie,R,0,0,0,{out:.014,parent:m}).scale.set(.26,.24,.24),v==="robot")W(ie,"#232a4d",0,.02,.2,{parent:m}).scale.set(.18,.085,.06),W(be,"#3f3a36",0,.29,0,{out:.006,parent:m}).scale.set(.035,.09,.035),W(ie,"#ffb627",0,.39,0,{out:.006,parent:m}).scale.setScalar(.048);else{for(const z of[-1,1])W(ie,R,z*.2,.2,0,{out:.01,parent:m}).scale.setScalar(.085);Gr(m,-.095,.095,.04,.22,.032),W(ie,"#3a2c26",0,-.03,.245,{parent:m}).scale.set(.045,.034,.03)}Uo(m,t,a,d,!1),E=1.85}else{const R=String(s||"default").toLowerCase(),M=R==="vest"||qs(a,"vest","背心","吊嘎"),x=v==="cyclist"||qs(a,"bicycle","bike","腳踏車","單車"),T=!x&&!M&&R==="dress",N=!x&&!M&&(R==="skirt"||R==="default"&&g),U=M?c:u,F="#4b3a30";if(x){y=c2(t,d);const z=new at;z.position.set(0,.38,-.22),t.add(z);for(const it of[-1,1]){const St=W(Mp,f,it*.115,.34,.14,{out:.01,parent:z});St.rotation.x=it<0?-.58:-.35,W(wp,F,it*.115,.12,.25,{out:.008,parent:z}).scale.set(.9,.62,1.3)}W(Bu,u,0,.54,0,{out:.012,parent:z}),W(l0,c,0,1.06,0,{out:.007,parent:z}),p=new at,p.position.set(-.22,.98,.04),z.add(p);const Y=W(yl,U,-.02,-.08,.18,{out:.009,parent:p});Y.rotation.x=-.95,W(Sl,c,-.02,-.18,.36,{out:.006,parent:p}),_=new at,_.position.set(.22,.98,.04),z.add(_);const H=W(yl,U,.02,-.08,.18,{out:.009,parent:_});H.rotation.x=-.95,W(Sl,c,.02,-.18,.36,{out:.006,parent:_}),m.position.set(0,1.32,.04),z.add(m);const q=Tp(c,l,g),nt=W(xp,q,0,0,0,{out:.012,parent:m});nt.rotation.y=-Math.PI/2,Uo(m,z,a,d,!0),E=2.24,A=.68}else{for(const nt of[-1,1]){const St=W(Mp,T||N?c:f,nt*.095,.3,0,{out:.01,parent:t});St.rotation.z=-nt*.035,W(wp,F,nt*.1,.052,.032,{out:.008,parent:t}).scale.set(.95,.65,1.35)}if(T){W(MT,u,0,.34,0,{out:.012,parent:t});const nt=W(Zo,d,0,.72,0,{out:.007,parent:t});nt.rotation.x=Math.PI/2,nt.scale.set(.9,.9,1.1)}else if(N)W(xT,f,0,.33,0,{out:.011,parent:t}),W(Bu,u,0,.56,0,{out:.012,parent:t});else if(R==="coat"&&!M){W(wT,u,0,.36,0,{out:.012,parent:t});const nt=W(Zo,d,0,1,.02,{out:.007,parent:t});nt.rotation.x=Math.PI/2.2,nt.scale.set(.75,.75,1)}else W(Bu,u,0,.54,0,{out:.012,parent:t});W(l0,c,0,1.06,0,{out:.007,parent:t}),M&&W(ie,c,0,.99,.11,{parent:t}).scale.set(.085,.05,.055),p=new at,p.position.set(-.22,.98,0),t.add(p);const z=W(yl,U,-.04,-.18,0,{out:.009,parent:p});z.rotation.z=-.17,W(Sl,c,-.075,-.37,.01,{out:.006,parent:p}),_=new at,_.position.set(.22,.98,0),t.add(_);const Y=W(yl,U,.04,-.18,0,{out:.009,parent:_});Y.rotation.z=.17,W(Sl,c,.075,-.37,.01,{out:.006,parent:_}),m.position.set(0,1.32,0),t.add(m);const H=Tp(c,l,g),q=W(xp,H,0,0,0,{out:.012,parent:m});q.rotation.y=-Math.PI/2,Uo(m,t,a,d,!0),E=1.92}const k=String(o||(g?"long":"short")).toLowerCase();if(k!=="bald"){const z=W(bT,l,0,.01,-.01,{out:.01,parent:m});z.rotation.x=-.16;for(const[Y,H,q,nt,it,St]of[[-.09,.14,.17,.42,.085,.08],[0,.15,.185,.06,.095,.085],[.09,.14,.17,-.42,.085,.08]]){const Lt=W(be,l,Y,H,q,{out:.006,parent:m});Lt.rotation.z=nt,Lt.rotation.x=.25,Lt.scale.set(it,St,.06)}}if(k==="twintails")for(const z of[-1,1]){W(ie,d,z*.22,.09,-.06,{out:.006,parent:m}).scale.setScalar(.045);const H=W(be,l,z*.26,-.12,-.09,{out:.009,parent:m});H.rotation.z=z*.16,H.scale.set(.11,.24,.11)}else if(k==="bun"){W(ie,l,0,.26,-.1,{out:.01,parent:m}).scale.setScalar(.11);const Y=W(Zo,d,0,.22,-.08,{out:.005,parent:m});Y.rotation.x=Math.PI/3,Y.scale.setScalar(.42)}else if(k==="curly")for(const[z,Y,H,q]of[[-.2,.12,-.02,.1],[.2,.12,-.02,.1],[-.14,.21,-.08,.105],[.14,.21,-.08,.105],[0,.05,-.22,.15]])W(ie,l,z,Y,H,{out:.008,parent:m}).scale.setScalar(q);else if(k==="ponytail"){W(ie,d,0,.12,-.22,{out:.006,parent:m}).scale.setScalar(.048);const Y=W(be,l,0,-.06,-.27,{out:.01,parent:m});Y.rotation.x=.28,Y.scale.set(.13,.24,.13)}else if(k==="bob")W(ie,l,0,-.03,-.08,{out:.01,parent:m}).scale.set(.24,.21,.2);else if(k==="long"||g&&k==="default"){W(be,l,0,-.14,-.12,{out:.011,parent:m}).scale.set(.38,.28,.22);for(const Y of[-1,1])W(be,l,Y*.2,-.08,.02,{out:.008,parent:m}).scale.set(.09,.18,.11)}else if(k==="spiky")for(const[z,Y,H,q]of[[-.1,.25,.04,.35],[.02,.27,0,-.1],[.12,.24,-.05,-.4]]){const nt=W(qo,l,z,Y,H,{out:.008,parent:m});nt.rotation.z=q}qs(a,"cigarette","煙","香菸")&&(P=l2(p,-.075,-.37,.03))}return{headPivot:m,leftArmPivot:p,rightArmPivot:_,tailPivot:S,bikeRig:y,smokePuffs:P,tagY:E,collisionRadius:A}}function IT(e,t,n){return n.clear(),e==="storybook"?PT(t,n):CT(t,n)}function LT(e,t){if(!(!t||t==="world"))for(const n of od)n.roomId===t&&typeof n.updateFn=="function"&&n.updateFn(e)}function u2(e=Cn()){var t;for(const n of od){const i=RT(n.spec.name,e),o=n.tagMat.map;n.tagMat.map=i,n.tagMat.needsUpdate=!0,(t=o==null?void 0:o.dispose)==null||t.call(o)}}function f2(e){var n,i,o;const t=dc.includes(e)?e:"storybook";for(const s of od)if(s.currentStyle!==t){if(Array.isArray((n=s.rigParts)==null?void 0:n.smokePuffs))for(const r of s.rigParts.smokePuffs)(o=(i=r.mat)==null?void 0:i.dispose)==null||o.call(i);s.rigParts=IT(t,s.spec,s.bodyPivot),s.currentStyle=t,s.tagBaseY=s.rigParts.tagY*s.sy+.16}}function Gu(e,t){var i,o,s,r,a,c,l,u,f,d,h,g,v;const n=String(e||"").trim();if(!n)return!1;if(n.toLowerCase()==="close")return(i=t.closeDialog)==null||i.call(t),!0;if(n.startsWith("teleport:")){const m=n.slice(9).split(",").map(p=>Number(p.trim()));if(m.length>=2&&Number.isFinite(m[0])&&Number.isFinite(m[1]))return(o=t.closeDialog)==null||o.call(t),(s=t.teleport)==null||s.call(t,m[0],m[1],{transitionLabel:`NPC 帶路傳送 ➔ (${m[0]}, ${m[1]})`}),!0}if(n.startsWith("mrt:")){const m=n.slice(4).trim(),p=e2(m);if(p)return(r=t.closeDialog)==null||r.call(t),(a=t.teleport)==null||a.call(t,p.spawn[0],p.spawn[1],{transitionLabel:`NPC 帶路 ➔ 台北捷運 ${p.name}`}),!0}if(n.startsWith("enter:")){const m=n.slice(6).trim(),[p,_]=m.split("@"),S=_?_.toUpperCase()==="RF"?"RF":Number(_):1;return(c=t.closeDialog)==null||c.call(t),(l=t.enterRoom)==null||l.call(t,p.trim(),{targetFloor:S}),!0}if(n.startsWith("quest:")){const m=n.slice(6).split(":").map(S=>S.trim()),p=(m[0]||"").toLowerCase(),_=m[1];return p==="accept"&&_?(f=(u=t.quests)==null?void 0:u.acceptQuest)==null||f.call(u,_):p==="complete"&&_?(h=(d=t.quests)==null?void 0:d.completeQuest)==null||h.call(d,_):p==="progress"&&_&&m[2]&&((v=(g=t.quests)==null?void 0:g.progressQuestObjective)==null||v.call(g,_,m[2])),!1}return!1}function NT({name:e="NPC",greeting:t="你好！請問想聊些什麼？",options:n=[],steps:i=null,start:o=null,nodes:s=null}={}){const r=s&&typeof s=="object"?s:null,a=o&&(r!=null&&r[o])?o:r?Object.keys(r)[0]:null,c={title:e,text:t,steps:Array.isArray(i)?i:[],options:Array.isArray(n)?n:[]},l=(f,d,h=0,g=[],v=!1)=>{var T;const m=((T=d.object)==null?void 0:T.id)||null,p=typeof f=="string"?(r==null?void 0:r[f])||c:f||c,_=typeof f=="string"?f:null,S=p.title||e,y=Array.isArray(p.steps)?p.steps.filter(Boolean):[],P=y.length>0,E=P?Math.min(Math.max(0,h),y.length-1):0,A=P?y[E]:p.text??p.greeting??t,R=Array.isArray(p.options)?p.options.filter(N=>N&&typeof N.label=="string"&&N.label.trim().length>0):[];let M;if(P&&E<y.length-1)M=[{label:`繼續 (${E+1}/${y.length})`,badge:"下一頁",badgeColor:"#2f6f4f",onSelect:N=>l(f,N,E+1,g,!1)}];else{const N=[...g,{node:f,step:E}];M=R.map(U=>({label:U.label,sub:U.sub||"",badge:U.badge||"",badgeColor:U.badgeColor||"#1f3c8f",onSelect:F=>{var H;if(typeof U.onSelect=="function"){U.onSelect(F,()=>u(F));return}if(U.next&&typeof U.next=="string"&&(r!=null&&r[U.next])){if(U.action&&String(U.action).toLowerCase()!=="close"&&Gu(U.action,F))return;l(U.next,F,0,N,!1);return}if(U.next&&typeof U.next=="object"){if(U.action&&String(U.action).toLowerCase()!=="close"&&Gu(U.action,F))return;l(U.next,F,0,N,!1);return}if(U.action){if(Gu(U.action,F))return;if(String(U.action).startsWith("quest:")&&!U.next&&!U.reply){(H=F.closeDialog)==null||H.call(F);return}}const k=[],z=N[N.length-1];z&&k.push({label:_===a?"詢問其他事情":"返回上一段對話",badge:"返回",badgeColor:"#2f6f4f",onSelect:q=>l(z.node,q,z.step,g,!1)}),_!==a&&k.push({label:"回到對話開頭",onSelect:q=>u(q)}),k.push({label:"結束對話",onSelect:q=>q.closeDialog()}),(F.updateDialog||F.openDialog)({title:`${e}｜${U.label}`,text:U.reply||"謝謝你的詢問！",sourceObjectId:m,choices:k})}}))}(v?d.openDialog:d.updateDialog||d.openDialog)({title:S,text:A,choices:M,autoOpenUrl:!1,sourceObjectId:m})},u=f=>{l(a||c,f,0,[],!0)};return u}const UT=Object.assign({"./beizheng-nccu-es/index.js":h5,"./dacheng-high-school/index.js":y5,"./jianguo-brewery/index.js":M5,"./kaohsiung-hsr/index.js":L5,"./luce-chapel/index.js":X5,"./maokong-gondola/index.js":Q5,"./nccu-ahs/index.js":o3,"./nccu-gate/index.js":l3,"./nccu-track-field/index.js":_3,"./npust-gate/index.js":M3,"./ntut-fountain/index.js":A3,"./ntut-gate/index.js":L3,"./ntut-red-house/index.js":z3,"./qingxi-greenway/index.js":X3,"./sample-pavilion/index.js":J3,"./syntrend-creative-park/index.js":iw,"./taichung-hsr/index.js":gw,"./taipei-main-station/index.js":Mw,"./taipei-mrt/index.js":Rw,"./taipei-zoo-gate/index.js":Fw,"./tunghai-gate/index.js":Ww,"./wanxing-elementary-school/index.js":sT,"./wenshan-bus-stops/index.js":pT,"./zhinan-es/index.js":_T});function DT(e,t=10){return!Array.isArray(e)||e.length<2?!0:E1(e[0],e[1],t)}function OT(){const e=Object.entries(UT).sort(([t],[n])=>t.localeCompare(n));for(const[t,n]of e){const i=n==null?void 0:n.default;if(!i||typeof i.build!="function"){console.warn(`[objects] 略過無效物件模組：${t}`);continue}Jf(i)}for(const t of yT||[]){const n=t==null?void 0:t.def;if(!n||typeof n.build!="function"){console.warn(`[objects] 略過無效資料包物件：${t==null?void 0:t.id}`);continue}Jf(n)}return Ke}function FT(){var e;for(const t of Ke){if(!t.ignoreMapBounds&&!((e=t.initialIndoor)!=null&&e.roomId)&&Array.isArray(t.position)&&!DT(t.position)){t.inMapBounds=!1,console.info(`[objects] ${t.id} (${t.name}) 座標 (${t.position[0]}, ${t.position[1]}) 超出目前圖資範圍，暫不建置`);continue}t.inMapBounds=!0,t.category;try{t.build()}catch(n){console.error(`[objects] 載入 ${t.id} 失敗：`,n)}finally{}}}const zT=[];function BT(){const e=[];for(const t of zT||[]){const n=t==null?void 0:t.def;if(!n||typeof n.build!="function"){console.warn(`[npcs] 略過無效 NPC 模組：${t==null?void 0:t.district}/${t==null?void 0:t.id}`);continue}const i=n.district||(t==null?void 0:t.district)||"daan",o={...n,category:"npc",district:i};Jf(o),e.push(o)}return e}const kT=[],ui=[];function GT(e){if(!e||!e.id)return;const t=ui.findIndex(n=>n.id===e.id);t>=0?ui[t]=e:ui.push(e)}function d2(){for(const e of kT||[]){const t=e==null?void 0:e.module,n=Array.isArray(t)?t:t?[t]:[];for(const i of n){if(!i||!i.id){console.warn(`[quests] 略過無效任務定義：${e==null?void 0:e.file}`);continue}GT(i)}}return ui}const h2="default-hero";var Vp;const Ql=((Vp=je.player)==null?void 0:Vp.defaultModelId)||h2,li=[];function p2(e){if(!e||!e.id||typeof e.build!="function")return;const t=li.findIndex(n=>n.id===e.id);t>=0?li[t]=e:li.push(e)}function HT(e){return li.find(t=>t.id===e)||li.find(t=>t.id===Ql)||li.find(t=>t.id===h2)||li[0]||null}function VT(){const e=new at,t=new at;e.add(t);const n=d=>{const h=new at;return h.position.set(d,.48,0),b(0,-.18,0,.18,.34,.2,"#2f3446",.014,h),b(0,-.39,.04,.2,.12,.28,"#2a2a2e",.012,h),t.add(h),h},i=n(-.14),o=n(.14);b(0,.74,0,.48,.52,.32,"#4a7ab5",.018,t),b(0,.75,-.22,.36,.4,.16,"#c69b3c",.014,t);const s=d=>{const h=new at;return h.position.set(d,.94,0),b(0,-.18,0,.16,.36,.16,"#5a7fb0",.012,h),b(0,-.38,0,.14,.12,.14,"#ffe1cc",.01,h),t.add(h),h},r=s(-.34),a=s(.34),c=W(Hs,"#ffe1cc",0,1.32,0,{out:.025,parent:t});c.scale.set(.35,.34,.34),W(Hs,"#2f2933",0,1.39,-.04,{out:.025,parent:t}).scale.set(.365,.31,.35);const u=Ut(128,128,d=>{d.clearRect(0,0,128,128),d.fillStyle="#232a4d",d.beginPath(),d.arc(40,56,7,0,Math.PI*2),d.arc(88,56,7,0,Math.PI*2),d.fill(),d.fillStyle="rgba(232, 110, 100, 0.45)",d.beginPath(),d.arc(28,72,8,0,Math.PI*2),d.arc(100,72,8,0,Math.PI*2),d.fill(),d.strokeStyle="#232a4d",d.lineWidth=5,d.lineCap="round",d.beginPath(),d.arc(64,72,12,.2*Math.PI,.8*Math.PI),d.stroke()}),f=new Rn({map:u,transparent:!0});return ht(.42,.42,f,0,1.3,.345,0,0,t),{group:e,bodyPivot:t,leftLeg:i,rightLeg:o,leftArm:r,rightArm:a,head:c}}const WT={id:"default-hero",name:"預設主角",build:VT},XT=Object.freeze(Object.defineProperty({__proto__:null,default:WT},Symbol.toStringTag,{value:"Module"})),$T=[],YT=Object.assign({"./default-hero/index.js":XT});for(const[e,t]of Object.entries(YT).sort(([n],[i])=>n.localeCompare(i))){const n=t==null?void 0:t.default;if(!n||typeof n.build!="function"){console.warn(`[player-models] 略過無效引擎主角模組：${e}`);continue}p2(n)}for(const e of $T||[]){const t=e==null?void 0:e.def;if(!t||typeof t.build!="function"){console.warn(`[player-models] 略過無效資料包主角模組：${e==null?void 0:e.id}`);continue}p2(t)}li.sort((e,t)=>e.id===Ql?-1:t.id===Ql?1:e.id.localeCompare(t.id));let tn=null,qr=null,_n=null,Ps=0,ra=[];const qT=new sn(.18,8,6),ZT=new te(.035,.035,.9),aa=[],tc=[];let xl=0,Hu=0,Vu=1;function jT(e,t,n){let i=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),e+i*n}function KT(e){var n;for(const i of ra)(n=i.dispose)==null||n.call(i);if(ra=[],!e)return;const t=new Map;e.traverse(i=>{if(!i.isMesh||!i.material)return;i.receiveShadow=!1;const s=(Array.isArray(i.material)?i.material:[i.material]).map(r=>{var c,l;if(!r||!r.isMeshToonMaterial||r.side===on)return r;if(t.has(r))return t.get(r);const a=r.clone();return a.userData={...a.userData||{},baseColor:(l=(c=r.userData)==null?void 0:c.baseColor)!=null&&l.isColor?r.userData.baseColor.clone():r.color.clone(),themeHooked:!1},delete a.userData.craftzColors,mc(a.userData.baseColor,a.color),a.emissive.copy(a.color),a.map&&(a.emissiveMap=a.map),a.emissiveIntensity=.08,f1(a),t.set(r,a),ra.push(a),a});i.material=Array.isArray(i.material)?s:s[0]})}function m2(){var e;for(const t of ra)(e=t==null?void 0:t.userData)!=null&&e.baseColor&&(mc(t.userData.baseColor,t.color),t.emissive.copy(t.color),G0(t))}function Ap(e=1){const n=.08+(1-Math.max(.35,Math.min(1,e)))*.56;for(const i of ra)i.emissiveIntensity=n}function Ca(e=C.playerModelId){const t=HT(e||Ql);return t?(_n!=null&&_n.group&&tn&&tn.remove(_n.group),qr=t,_n=t.build(),C.playerModelId=t.id,KT(_n==null?void 0:_n.group),tn&&(_n!=null&&_n.group)&&tn.add(_n.group),t):(console.error(`[player] 找不到可用的主角模型：${e}`),null)}function JT(){tn=new at,tn.name="player",tn.userData.noOcc=!0;const e=new Rn({color:"#232a4d",transparent:!0,opacity:.22,depthWrite:!1}),t=new gt(new uc(.42,16),e);t.rotation.x=-Math.PI/2,t.position.y=.02,tn.add(t),Ca(C.playerModelId),aa.length=0;for(let n=0;n<10;n++){const i=new Rn({color:"#fff8ec",transparent:!0,opacity:0,depthWrite:!1}),o=new gt(qT,i);o.visible=!1,Xt.add(o),aa.push({mesh:o,mat:i,life:0,maxLife:.42,vx:0,vy:0,vz:0})}tc.length=0;for(const[n,i,o]of[[-.48,.72,-.55],[.48,.72,-.55]]){const s=new Rn({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),r=new gt(ZT,s);r.position.set(n,i,o),r.visible=!1,tn.add(r),tc.push({mesh:r,mat:s,baseX:n,baseY:i,baseZ:o})}return tn.position.set(C.player.x,C.player.y,C.player.z),tn.rotation.y=C.player.yaw,Xt.add(tn),e4(tn),tn}function QT(e){var P,E,A,R,M,x;if(!tn)return;const t=C.player,n=!!C.dialog||!C.gameStarted;let i=0,o=0;n||((Pe.has("ArrowUp")||Pe.has("KeyW"))&&(i+=1),(Pe.has("ArrowDown")||Pe.has("KeyS"))&&(i-=1),(Pe.has("ArrowRight")||Pe.has("KeyD"))&&(o+=1),(Pe.has("ArrowLeft")||Pe.has("KeyA"))&&(o-=1),i+=((P=C.input)==null?void 0:P.joyY)||0,o+=((E=C.input)==null?void 0:E.joyX)||0);const s=C.currentRoom!=="world",r=Pe.has("ShiftLeft")||Pe.has("ShiftRight")||!!((A=C.input)!=null&&A.touchSprint),a=Math.min(1,Math.hypot(((R=C.input)==null?void 0:R.joyX)||0,((M=C.input)==null?void 0:M.joyY)||0)),c=Math.hypot(i,o),l=Pe.has("ArrowUp")||Pe.has("ArrowDown")||Pe.has("ArrowLeft")||Pe.has("ArrowRight")||Pe.has("KeyW")||Pe.has("KeyS")||Pe.has("KeyA")||Pe.has("KeyD")?1:a>.08?a:0,u=s?r?11:5.8:r?38:8.5;if(t.moving=c>.08&&l>0,t.sprinting=t.moving&&r,t.sprintBlend=t.sprintBlend+((t.sprinting?1:0)-(t.sprintBlend||0))*Math.min(1,e*9),t.moving){const T=i/c,N=o/c,U=C.camera.yaw,F=-Math.sin(U)*T+Math.cos(U)*N,k=-Math.cos(U)*T-Math.sin(U)*N,z=u*l*e,Y=Math.max(1,Math.ceil(z/.75)),H=F*z/Y,q=k*z/Y;let nt=t.x,it=t.z;for(let Lt=0;Lt<Y;Lt++){const G=FM(nt+H,it+q,.42,t.y);nt=G.x,it=G.z}t.x=nt,t.z=it;const St=Math.atan2(F,k);t.yaw=jT(t.yaw,St,Math.min(1,e*14))}const f=Pe.has("Space")||!!((x=C.input)!=null&&x.touchJump);C.input&&(C.input.touchJump=!1),!n&&f&&t.grounded&&(t.vy=7.2,t.grounded=!1),t.vy-=20*e,t.y+=t.vy*e;const d=bc(t.x,t.z,t.y);t.y<=d?(t.y=d,t.vy=0,t.grounded=!0):t.grounded&&t.y-d<=.65?(t.y=d,t.vy=0):t.grounded&&d-t.y<=.45&&(t.y=d),tn.position.set(t.x,t.y,t.z),tn.rotation.y=t.yaw;const h=t.sprintBlend||0,g=C.currentRoom==="world";if(g&&t.grounded&&h>.35&&t.moving){if(xl+=e,xl>=.065){xl=0;const T=aa[Hu];if(Hu=(Hu+1)%aa.length,T){Vu*=-1;const N=Math.sin(t.yaw),U=Math.cos(t.yaw);T.mesh.position.set(t.x-N*.45+U*Vu*.22,t.y+.14,t.z-U*.45-N*Vu*.22),T.vx=-N*(1.2+Math.random()*.9),T.vy=.85+Math.random()*.55,T.vz=-U*(1.2+Math.random()*.9),T.maxLife=.38,T.life=T.maxLife,T.mesh.scale.setScalar(.65),T.mesh.visible=!0}}}else xl=0;for(const T of aa){if(!g||T.life<=0){T.mesh.visible=!1,T.life=0;continue}if(T.life-=e,T.life<=0){T.mesh.visible=!1;continue}const N=1-T.life/T.maxLife;T.mesh.position.x+=T.vx*e,T.mesh.position.y+=T.vy*e,T.mesh.position.z+=T.vz*e;const U=.65+N*1.15;T.mesh.scale.setScalar(U),T.mat.opacity=.72*(1-N)}const v=g&&h>.35?(h-.35)/.65*.48:0;for(let T=0;T<tc.length;T++){const N=tc[T];if(v<=.02){N.mesh.visible=!1;continue}N.mesh.visible=!0;const U=.8+.3*Math.sin(Ps*1.6+T*2.1);N.mesh.scale.set(1,1,.75+h*.55*U),N.mesh.position.set(N.baseX,N.baseY+Math.sin(Ps+T)*.04,N.baseZ-.12*U),N.mat.opacity=v}if(typeof(qr==null?void 0:qr.animate)=="function"){qr.animate(e,t,_n);return}if(!_n)return;const{bodyPivot:m,leftLeg:p,rightLeg:_,leftArm:S,rightArm:y}=_n;if(t.moving&&t.grounded){Ps+=e*(12+h*11);const T=Math.sin(Ps),N=T*(.65+h*.45);p&&(p.rotation.x=N),_&&(_.rotation.x=-N),S&&(S.rotation.x=-N*.85-h*.25),y&&(y.rotation.x=N*.85-h*.25),m&&(m.position.y=Math.abs(T)*(.05+h*.06),m.rotation.x=h*.28,m.rotation.y=T*h*.09)}else Ps+=e*2.5,p&&(p.rotation.x*=.8),_&&(_.rotation.x*=.8),S&&(S.rotation.x*=.8),y&&(y.rotation.x*=.8),m&&(m.position.y=Math.sin(Ps)*.015,m.rotation.x*=.8,m.rotation.y*=.8)}const sd=`${gc()}.quests.v1`,f0=new Set;let d0=null,rn={};function rd(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function g2(){ui.length===0&&d2();for(const e of ui){const t=rn[e.id];if(!(!t||t.status!=="active")){t.progress=t.progress||{};for(const n of e.objectives||[])t.progress[n.id]===void 0&&(t.progress[n.id]=0)}}}function yr(){const e=rd();if(e)try{e.setItem(sd,JSON.stringify({version:1,statuses:rn}))}catch{}}function tE(){const e=rd();if(!e)return{};try{const t=e.getItem(sd);if(!t)return{};const n=JSON.parse(t);return!n||typeof n.statuses!="object"||n.statuses===null?{}:n.statuses}catch{return{}}}function ar(e,t="info"){typeof d0=="function"&&d0(e,t)}function Sr(){const e=Qo();for(const t of f0)try{t(e)}catch(n){console.error("[quests] 訂閱更新失敗：",n)}}function ad(e){return ui.find(t=>t.id===e)||null}function Ac(e){return(Array.isArray(e.prerequisites)?e.prerequisites:[]).every(n=>{var i;return((i=rn[n])==null?void 0:i.status)==="completed"})}function Pa(e){const t=Number(e==null?void 0:e.targetCount);return Number.isFinite(t)&&t>=1?Math.round(t):1}function h0(e,t){var i;return(Number((i=e==null?void 0:e.progress)==null?void 0:i[t.id])||0)>=Pa(t)}function ld(){let e=!1;for(const t of ui)if(!rn[t.id]&&Ac(t)&&t.autoAccept){const n={};for(const i of t.objectives||[])n[i.id]=0;rn[t.id]={status:"active",acceptedAt:new Date().toISOString(),completedAt:null,progress:n},e=!0}return e}function v2(e){d0=typeof e=="function"?e:null}function cd(e){return typeof e!="function"?()=>{}:(f0.add(e),()=>f0.delete(e))}function ud({reset:e=!1}={}){return e?rn={}:rn=tE(),g2(),(ld()||e)&&yr(),Sr(),Qo()}function _2(){const e=rd();if(e)try{e.removeItem(sd)}catch{}return ud({reset:!0})}function y2(e,{silent:t=!1}={}){const n=ad(e);if(!n)return!1;const i=rn[e];if((i==null?void 0:i.status)==="active"||(i==null?void 0:i.status)==="completed"||!Ac(n))return!1;const o={};for(const s of n.objectives||[])o[s.id]=0;return rn[e]={status:"active",acceptedAt:new Date().toISOString(),completedAt:null,progress:o},yr(),t||ar(`已接取任務｜${n.title}`,"accept"),Sr(),!0}function S2(e,{silent:t=!1}={}){if(!e)return[];g2();const n=[],i=new Date().toISOString();for(const o of ui){if(rn[o.id]||o.autoAccept||o.giverNpcId!==e||!Ac(o))continue;const s={};for(const r of o.objectives||[])s[r.id]=0;rn[o.id]={status:"active",acceptedAt:i,completedAt:null,progress:s},n.push(o)}if(n.length===0)return[];if(yr(),!t){const o=n.length===1?n[0].title:`${n[0].title} 等 ${n.length} 個任務`;ar(`已接取任務｜${o}`,"accept")}return Sr(),n}function fd(e,{silent:t=!1}={}){const n=ad(e);if(!n)return!1;const i=rn[e];if((i==null?void 0:i.status)==="completed")return!1;const o={...(i==null?void 0:i.progress)||{}};for(const s of n.objectives||[])o[s.id]=Pa(s);return rn[e]={status:"completed",acceptedAt:(i==null?void 0:i.acceptedAt)||new Date().toISOString(),completedAt:new Date().toISOString(),progress:o},ld(),yr(),t||ar(`任務完成！${n.title}`,"complete"),Sr(),!0}function b2(e,t,n=1){var u;const i=ad(e);if(!i)return!1;const o=rn[e];if(!o||o.status!=="active")return!1;const s=(i.objectives||[]).find(f=>f.id===t);if(!s)return!1;const r=Pa(s),a=Number((u=o.progress)==null?void 0:u[t])||0;if(a>=r)return!1;const c=Math.min(r,a+Math.max(1,Number(n)||1));return o.progress={...o.progress||{},[t]:c},(i.objectives||[]).every(f=>h0(o,f))?(fd(e),!0):(yr(),c>=r&&ar(`目標達成｜${s.label}`,"progress"),Sr(),!0)}function eE(e,t,n){if(!e)return!1;switch(t){case"talk_npc":return e.type==="talk_npc"?e.npcId===n.npcId:e.type==="talk_npc_any"?Array.isArray(e.npcIds)&&e.npcIds.includes(n.npcId):!1;case"interact":return e.type!=="interact"||e.targetId&&e.targetId!==n.targetId||e.category&&e.category!==n.category?!1:!!(e.targetId||e.category);case"enter_room":return e.type==="enter_room"?!(e.roomId!==n.roomId||e.floor!==void 0&&e.floor!==null&&String(e.floor)!==String(n.floor)):e.type==="visit_coords"&&e.altRoomId?e.altRoomId===n.roomId:!1;case"position":{if(e.type==="visit_coords"&&Array.isArray(e.coords)){const i=Number(e.radius)||10;return Math.hypot((n.x??0)-e.coords[0],(n.z??0)-e.coords[1])<=i}return e.type==="visit_zone"?!!(n.zoneId&&n.zoneId===e.zoneId):e.type==="visit_zone_any"?!!(n.zoneId&&Array.isArray(e.zoneIds)&&e.zoneIds.includes(n.zoneId)):!1}case"custom":return e.type==="custom"&&e.eventKey===n.eventKey;default:return!1}}function qi(e,t={}){var s;if(e==="finish_talk_npc")return S2(t==null?void 0:t.npcId).length>0;let n=!1;const i=[],o=[];for(const r of ui){const a=rn[r.id];if(!a||a.status!=="active")continue;let c=!1;for(const l of r.objectives||[]){if(h0(a,l)||!eE(l,e,t))continue;const u=Pa(l),f=Number((s=a.progress)==null?void 0:s[l.id])||0,d=e==="custom"?Math.max(1,Number(t.amount)||1):1,h=Math.min(u,f+d);a.progress={...a.progress||{},[l.id]:h},c=!0,n=!0,h>=u&&o.push({quest:r,objective:l})}c&&(r.objectives||[]).length>0&&(r.objectives||[]).every(u=>h0(a,u))&&(a.status="completed",a.completedAt=new Date().toISOString(),i.push(r))}if(!n)return!1;if(i.length>0&&ld(),yr(),i.length>0)for(const r of i)ar(`任務完成！${r.title}`,"complete");else o.length>0&&ar(`目標達成｜${o[0].objective.label}`,"progress");return Sr(),!0}function Wu(e,t){const n=rn[e.id]||null,i=(e.objectives||[]).map(o=>{var a;const s=Pa(o),r=t==="completed"?s:Math.min(s,Number((a=n==null?void 0:n.progress)==null?void 0:a[o.id])||0);return{...o,current:r,target:s,done:t==="completed"||r>=s}});return{...e,status:t,acceptedAt:(n==null?void 0:n.acceptedAt)||null,completedAt:(n==null?void 0:n.completedAt)||null,objectives:i}}function Qo(){const e=[],t=[],n=[];for(const i of ui){const o=rn[i.id];(o==null?void 0:o.status)==="completed"?t.push(Wu(i,"completed")):(o==null?void 0:o.status)==="active"?e.push(Wu(i,"active")):Ac(i)&&n.push(Wu(i,"available"))}return t.sort((i,o)=>String(o.completedAt||"").localeCompare(String(i.completedAt||""))),{active:e,completed:t,available:n,counts:{active:e.length,completed:t.length,available:n.length}}}const nE=Object.freeze(Object.defineProperty({__proto__:null,acceptQuest:y2,acceptQuestsByGiverNpc:S2,completeQuest:fd,getQuestSnapshot:Qo,initQuests:ud,progressQuestObjective:b2,reportQuestEvent:qi,resetQuests:_2,setQuestToastHandler:v2,subscribeQuests:cd},Symbol.toStringTag,{value:"Module"})),iE=/https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/gi,oE=/[.,!?;:)]+$/,lo={teleport:null,showTransition:null},Zs=new Set;function sE({teleport:e,showTransition:t}={}){typeof e=="function"&&(lo.teleport=e),typeof t=="function"&&(lo.showTransition=t)}function rE(e){const t=String(e||"").match(iE);if(!t)return[];const n=[];for(const i of t){const o=i.replace(oE,"");o&&/^https?:\/\//i.test(o)&&!n.includes(o)&&n.push(o)}return n}function dd(e=null){const t=(n={})=>Rc({...n,sourceObjectId:(n==null?void 0:n.sourceObjectId)??(e==null?void 0:e.id)??null});return{object:e,state:C,openDialog:t,updateDialog:t,closeDialog:Zn,enterRoom:sr,exitRoom:bo,teleport:(n,i,o)=>{var s;return(s=lo.teleport)==null?void 0:s.call(lo,n,i,o)},showTransition:n=>{var i;return(i=lo.showTransition)==null?void 0:i.call(lo,n)},quests:{acceptQuest:y2,completeQuest:fd,progressQuestObjective:b2,reportQuestEvent:qi}}}function Rc({title:e,text:t="",choices:n=[],objectName:i="",autoOpenUrl:o=!1,sourceObjectId:s=null}){var c;const r=String(t||""),a=rE(r);if(C.dialog={title:e||i||"互動訊息",text:r,urls:a,choices:Array.isArray(n)?n:[],sourceObjectId:s??((c=C.dialog)==null?void 0:c.sourceObjectId)??null},o===!0&&a.length>0&&typeof window<"u"&&typeof window.open=="function")try{window.open(a[0],"_blank","noopener,noreferrer")}catch{}}function Zn(){var t;const e=((t=C.dialog)==null?void 0:t.sourceObjectId)||null;e&&Zs.add(e),C.dialog=null,po(),e&&qi("finish_talk_npc",{npcId:e})}function hd(e){var i,o;const t=(i=C.dialog)==null?void 0:i.choices;if(!Array.isArray(t)||e<0||e>=t.length)return!1;const n=t[e];return typeof(n==null?void 0:n.onSelect)=="function"?(n.onSelect(dd(((o=C.activeInteraction)==null?void 0:o.object)||null)),!0):!1}const Rp={shop:{text:"店面",color:"#d8433f"},cafe:{text:"店面",color:"#d8433f"},rooftop:{text:"頂樓",color:"#2f6f4f"},living:{text:"住家",color:"#1f3c8f"},office:{text:"辦公",color:"#1f3c8f"},study:{text:"書房",color:"#1f3c8f"},custom:{text:"精雕",color:"#c69b3c"},default:{text:"標準",color:"#5c7686"}};function x2(e){if(C.currentRoom!=="world")return!1;const t=So(e);if(!t)return!1;const n=j0(t);if(n.length<=1)return sr(e,{targetFloor:1});const i=n.map(o=>{const s=Rp[o.type]||Rp.default,r=o.isCustom?"已精雕客製":o.hasPhotos?"已附圖資":"";return{label:`${o.label}｜${o.name}`,...r?{sub:r}:{},badge:s.text,badgeColor:s.color,onSelect:()=>{Zn();const a=o.key==="RF"?"RF":Number(o.key);sr(e,{targetFloor:a})}}});return Rc({title:`${t.def.name}｜選擇要進入的樓層`,text:`本建築共有 ${n.length} 個樓層空間（各層獨立進出，可從每層出口直接回到大樓門口），請選擇直達樓層（可使用數字鍵 1～${Math.min(9,i.length)}）：`,choices:i,autoOpenUrl:!1}),!0}function Ml(e,t,n,i,o){const s=n.position||(t==null?void 0:t.position);if(!s)return e;const r=n.radius??3.2,a=Math.hypot(i-s[0],o-s[1]);if(a<=r&&(!e||a<e.dist)){const c=typeof n.label=="function"?n.label(t):n.label;return{object:t,interaction:n,dist:a,label:c||`與 ${(t==null?void 0:t.name)||"物件"} 互動`}}return e}function M2(e,t,n=1){var i;for(const o of Ke){if(o.category!=="npc"||o.inMapBounds===!1||o._hiddenByQuest||o.relocatedRoomId&&o.relocatedRoomId!=="world")continue;const s=(i=o.interactions)==null?void 0:i[0],r=(s==null?void 0:s.position)||o.position;if(!r)continue;const a=(s==null?void 0:s.approachRadius)??(s==null?void 0:s.radius)??3.2;Math.hypot(e-r[0],t-r[1])<=a+n&&Zs.add(o.id)}}function aE(){var i,o,s,r,a,c;if(!C.gameStarted){C.activeInteraction=null;return}const e=C.player.x,t=C.player.z;if(C.currentRoom==="world")for(const l of Ke){if(l.category!=="npc"||l.inMapBounds===!1||l._hiddenByQuest||l.relocatedRoomId&&l.relocatedRoomId!=="world")continue;const u=(i=l.interactions)==null?void 0:i[0],f=(u==null?void 0:u.position)||l.position;if(!f)continue;const d=(u==null?void 0:u.approachRadius)??(u==null?void 0:u.radius)??3.2;Math.hypot(e-f[0],t-f[1])>d+1.4&&Zs.delete(l.id)}if(C.dialog){C.activeInteraction=null;return}let n=null;if(C.currentRoom==="world"){for(const u of Ke){if(u.category!=="npc"||u.inMapBounds===!1||u._hiddenByQuest||u.interactive===!1||u.relocatedRoomId&&u.relocatedRoomId!=="world")continue;const f=(o=u.interactions)==null?void 0:o[0];if(!f||typeof f.onInteract!="function")continue;const d=f.position||u.position;if(!d)continue;const h=f.approachRadius??f.radius??3.2;if(Math.hypot(e-d[0],t-d[1])<=h&&!Zs.has(u.id)){Zs.add(u.id),C.activeInteraction=null,qi("talk_npc",{npcId:u.id}),qi("interact",{targetId:u.id,category:"npc"}),f.onInteract(dd(u));return}}for(const u of Ke)if(!(u.inMapBounds===!1||u._hiddenByQuest)&&!(u.relocatedRoomId&&u.relocatedRoomId!=="world")&&((r=(s=u.interior)==null?void 0:s.entrance)!=null&&r.pos&&(n=Ml(n,u,{id:`enter-${u.interior.id}`,label:u.interior.entrance.label||`進入 ${u.name}`,position:u.interior.entrance.pos,radius:u.interior.entrance.radius??2.4,onInteract:()=>x2(u.interior.id)},e,t)),!(u.interactive===!1||!Array.isArray(u.interactions))))for(const f of u.interactions)n=Ml(n,u,f,e,t);const l=((c=(a=q0())==null?void 0:a.getLoadedZoneInteractions)==null?void 0:c.call(a))||[];for(const u of l)n=Ml(n,{id:u.id,name:u.name},{id:u.id,label:`逛逛 ${u.name}`,position:u.position,radius:u.radius??3.6,onInteract:({openDialog:f})=>{f({title:`${u.name}（24H 營業中）`,text:`${u.brandLabel}｜${u.tagLine}

已依 OpenStreetMap 實景位置自動建置賽璐珞超商門市。
隨時都能進門買杯現煮咖啡、御飯糰與使用提款機！`,autoOpenUrl:!1})}},e,t)}else for(const{object:l,interaction:u}of c4(C.currentRoom))n=Ml(n,l,u,e,t);C.activeInteraction=n}function pd(){var t,n,i,o,s;if(!C.gameStarted)return!1;if(C.dialog)return Zn(),!0;const e=C.activeInteraction;return!e||typeof((t=e.interaction)==null?void 0:t.onInteract)!="function"?!1:(((n=e.object)==null?void 0:n.category)==="npc"&&(Zs.add(e.object.id),qi("talk_npc",{npcId:e.object.id})),qi("interact",{targetId:((i=e.object)==null?void 0:i.id)||((o=e.interaction)==null?void 0:o.id),category:((s=e.object)==null?void 0:s.category)||"world"}),e.interaction.onInteract(dd(e.object)),!0)}const ec=new Map,nc=new Map,lr=new Map,js=new Map;let Cp=!1;function w2(e){switch(String(e||"s").trim().toLowerCase()){case"n":return Math.PI;case"e":return Math.PI/2;case"w":return-Math.PI/2;case"s":default:return 0}}function lE(e,t,n=1.25){if(e<=1)return[[0,0]];const i=w2(t),o=Math.cos(i),s=-Math.sin(i),r=-Math.sin(i),a=-Math.cos(i),c=[],l=Math.min(4,e);for(let u=0;u<e;u++){const f=Math.floor(u/l),d=u%l,h=Math.min(l,e-f*l),g=(d-(h-1)/2)*n,v=f*n;c.push([Math.round((g*o+v*r)*100)/100,Math.round((g*s+v*a)*100)/100])}return c}function cE(e,t,n){var r;const i=((r=e==null?void 0:e.collisionWorld)==null?void 0:r.bounds)||{minX:-4.5,maxX:4.5,minZ:-4,maxZ:4};let o=Math.max(i.minX+.85,Math.min(i.maxX-.85,Number(t)||0)),s=Math.max(i.minZ+.85,Math.min(i.maxZ-.85,Number(n)||0));return s>i.maxZ-1.8&&Math.abs(o)<1.8&&(s=Math.max(i.minZ+.85,i.maxZ-2)),[o,s]}function uE(e){const t=String(e??"1").trim().toUpperCase();if(t==="RF"||t==="ROOF"||t==="頂樓")return"RF";const n=Number.parseInt(t.replace(/F$/i,""),10);return Number.isFinite(n)&&n>=1?String(n):"1"}function T2(e,t){var i,o;if(!e||ec.has(e.id))return;const n=((i=e.interactions)==null?void 0:i[0])||null;ec.set(e.id,{position:Array.isArray(e.position)?[...e.position]:null,interactionPos:Array.isArray(n==null?void 0:n.position)?[...n.position]:null,onInteract:(n==null?void 0:n.onInteract)||null,label:(n==null?void 0:n.label)||null,hadInitialCollider:!!((o=t==null?void 0:t._instance)!=null&&o.initialCollider)})}function Cc(e){const t=nc.get(e);t&&(P1(t.world,t.circle),nc.delete(e))}function E2(e){const t=e==null?void 0:e._instance;t!=null&&t.initialCollider&&P1(t.initialColliderWorld||yc(),t.initialCollider)}function fE(e){const t=e==null?void 0:e._instance;if(!(t!=null&&t.initialCollider))return;const n=t.initialColliderWorld||yc();n.circles.includes(t.initialCollider)||n.circles.push(t.initialCollider)}function dE(e,t,n){if(t.dialogMode==="keep"&&typeof n=="function")return n;const i=`嗨！我是${e.name}，任務完成後我現在來到這裡囉！`,o=String(t.dialogText||"").trim()||i;return NT({name:e.name,greeting:o,options:[]})}function A2(e,t){var u,f;if(!(e!=null&&e.built)||!e.scene)return;const n=j0(e),i=n.find(d=>d.key===t.floorKey)||n[0],o=i?i.floorNumber-1:0,s=i?i.baseY:0,r=((f=(u=e.runtime)==null?void 0:u.floorGroups)==null?void 0:f[o])||e.scene,[a,c]=cE(e,t.x,t.z);t.resolvedX=a,t.resolvedZ=c,t.resolvedFloorKey=(i==null?void 0:i.key)||"1",Cc(t.npcDef.id);const l=t.rig._instance;if((l==null?void 0:l.withCollision)!==!1&&e.collisionWorld){const d=Sc(e.collisionWorld,()=>pn(a,c,(l==null?void 0:l.collisionRadius)||.45,{minY:s-.1,maxY:s+2.2}));nc.set(t.npcDef.id,{world:e.collisionWorld,circle:d})}t.rig.setLocation({parent:r,roomId:e.id,floorKey:t.resolvedFloorKey,x:a,y:s,z:c,yaw:t.yaw,relocated:!0})}function hE(e){var o,s;const t=Ke.find(r=>r.id===e&&r.category==="npc"),n=u0(e),i=ec.get(e);if(Cc(e),lr.delete(e),js.delete(e),n&&((o=n.restoreInitialLocation)==null||o.call(n),n.group&&(n.group.visible=!0),fE(n)),t&&(t.relocatedRoomId="world",t._suppressZones=!1,t._hiddenByQuest=!1,i)){i.position&&Array.isArray(t.position)&&(t.position[0]=i.position[0],t.position[1]=i.position[1]);const r=(s=t.interactions)==null?void 0:s[0];r&&(i.interactionPos&&Array.isArray(r.position)&&(r.position[0]=i.interactionPos[0],r.position[1]=i.interactionPos[1]),i.onInteract&&(r.onInteract=i.onInteract),i.label&&(r.label=i.label))}}function pE(e){const t=(e==null?void 0:e.appearAfterQuests)??(e==null?void 0:e.appearAfterQuest);return Array.isArray(t)?t.map(n=>String(n||"").trim()).filter(Boolean):typeof t=="string"&&t.trim()?t.split(/[;,，|、\s]+/).map(n=>n.trim()).filter(Boolean):[]}function mE(e,t,n){T2(e,t),E2(t),Cc(e.id),lr.delete(e.id),e._hiddenByQuest=!0,e._suppressZones=!0,e.relocatedRoomId="__hidden__",t.setLocation({parent:null,roomId:"__hidden__",floorKey:null,x:0,y:0,z:0,yaw:0,relocated:!0}),t.group&&(t.group.visible=!1),js.set(e.id,{npcId:e.id,source:"quest-gate",hidden:!0,requiredQuests:n})}function R2(e){var s,r;const t=Array.isArray(e==null?void 0:e.completed)?[...e.completed]:[];t.sort((a,c)=>String(a.completedAt||"").localeCompare(String(c.completedAt||"")));const n=new Set(t.map(a=>a.id)),i=new Set;for(const a of Ke){if(a.category!=="npc"||a.inMapBounds===!1)continue;const c=pE(a);if(c.length!==0&&!c.every(l=>n.has(l))){i.add(a.id);const l=u0(a.id);l?mE(a,l,c):a._hiddenByQuest=!0}}const o=new Map;for(const a of Ke){if(a.category!=="npc"||!((s=a.initialIndoor)!=null&&s.roomId)||i.has(a.id))continue;const c=Array.isArray(a.initialIndoor.coords)?a.initialIndoor.coords:[0,0];o.set(a.id,{source:"initial",questId:null,offset:[0,0],rule:{locationType:"indoor",roomId:a.initialIndoor.roomId,floor:a.initialIndoor.floor??"1",roomCoords:[Number(c[0])||0,Number(c[1])||0],facing:a.initialIndoor.facing||"s",dialogMode:"keep"}})}for(const a of t){const c=Array.isArray(a.onCompleteNpcMoves)?a.onCompleteNpcMoves:[];for(const l of c){const u=Array.isArray(l==null?void 0:l.npcIds)?l.npcIds:[];if(u.length===0)continue;const f=l.facing||"s",d=lE(u.length,f);u.forEach((h,g)=>{const v=String(h||"").trim();!v||i.has(v)||o.set(v,{source:"quest",questId:a.id,rule:l,offset:d[g]||[0,0]})})}}for(const a of[...js.keys()])!i.has(a)&&!o.has(a)&&hE(a);for(const[a,c]of o.entries()){const l=Ke.find(m=>m.id===a&&m.category==="npc"),u=u0(a);if(!l||!u||l.inMapBounds===!1)continue;T2(l,u);const f=ec.get(a),{rule:d,offset:h}=c,g=w2(d.facing),v=dE(l,d,f==null?void 0:f.onInteract);if(E2(u),Cc(a),l._suppressZones=!0,l._hiddenByQuest=!1,u.group&&(u.group.visible=!0),d.locationType==="indoor"&&d.roomId){const m=So(d.roomId);if(!m){console.warn(`[npc-director] 找不到目標室內房間 ${d.roomId}，無法移動 NPC ${a}`);continue}const p=uE(d.floor??"1"),_=Array.isArray(d.roomCoords)?d.roomCoords:[0,0],S=(Number(_[0])||0)+h[0],y=(Number(_[1])||0)+h[1],P={npcDef:l,rig:u,roomId:m.id,floorKey:p,x:S,z:y,resolvedX:S,resolvedZ:y,resolvedFloorKey:p,yaw:g,dialogHandler:v};lr.set(a,P),l.relocatedRoomId=m.id,m.built?A2(m,P):u.setLocation({parent:null,roomId:m.id,floorKey:p,x:S,y:0,z:y,yaw:g,relocated:!0}),js.set(a,{npcId:a,source:c.source||"quest",questId:c.questId,locationType:"indoor",roomId:m.id,floorKey:P.resolvedFloorKey,coords:[P.resolvedX,P.resolvedZ]})}else{lr.delete(a);const m=Array.isArray(d.coords)?d.coords:[0,0],p=Math.round(((Number(m[0])||0)+h[0])*100)/100,_=Math.round(((Number(m[1])||0)+h[1])*100)/100,S=Z0(p,_);l.relocatedRoomId="world",Array.isArray(l.position)&&(l.position[0]=p,l.position[1]=_);const y=(r=l.interactions)==null?void 0:r[0];y&&(Array.isArray(y.position)&&(y.position[0]=p,y.position[1]=_),y.onInteract=v),u.setLocation({parent:Xt,roomId:"world",floorKey:null,x:p,y:S,z:_,yaw:g,relocated:!0});const P=u._instance;if((P==null?void 0:P.withCollision)!==!1){const E=yc(),A=Sc(E,()=>pn(p,_,(P==null?void 0:P.collisionRadius)||.45));nc.set(a,{world:E,circle:A})}js.set(a,{npcId:a,source:c.source||"quest",questId:c.questId,locationType:"outdoor",roomId:"world",coords:[p,_]})}}}function Pp(){R2(Qo())}function gE(){return[...js.values()]}function vE(){if(Cp){Pp();return}Cp=!0,QM(e=>{for(const t of lr.values())t.roomId===e.id&&A2(e,t)}),t4((e,t)=>{const n=[];for(const i of lr.values()){if(i.roomId!==e||(i.resolvedFloorKey||i.floorKey)!==t)continue;const o=i.npcDef;n.push({object:o,interaction:{id:`indoor-npc-${o.id}`,label:`和 ${o.name} 對話`,position:[i.resolvedX??i.x,i.resolvedZ??i.z],radius:3,onInteract:i.dialogHandler}})}return n}),cd(e=>{R2(e)}),Pp()}function Ip(e=typeof window<"u"?window.location:null){if(!e)return!1;const t=String(e.pathname||"").split("?")[0].replace(/\/+$/,""),n=String(e.hash||"").replace(/^#/,"").split("?")[0].replace(/\/+$/,"");return t.endsWith("/iamgod")||n.endsWith("/iamgod")}const Is=[{label:"近",span:180},{label:"中",span:560},{label:"廣",span:2e3},{label:"跨縣",span:6500}],_E={"7-eleven":"#f47920",familymart:"#009944",hilife:"#d71920",okmart:"#e50012",other:"#1f3c8f"};function yE(e){const t=document.createElement("div");t.className="hud-card hud-minimap-card";const n=document.createElement("div");n.className="minimap-header";const i=document.createElement("span");i.textContent="台北街道圖";const o=document.createElement("div");o.className="minimap-controls";const s=document.createElement("button");s.className="hud-btn",s.id="btn-minimap-center",s.textContent="回主角",s.style.display="none";const r=document.createElement("button");r.className="hud-btn",r.id="btn-minimap-zoom",r.textContent="近";const a=document.createElement("button");a.className="hud-btn",a.id="btn-minimap-mode",a.textContent="台灣",o.append(s,r,a),n.append(i,o);const c=document.createElement("canvas");c.width=200,c.height=200,c.className="minimap-canvas",c.id="minimap-canvas",c.title="拖曳可俯視其他區域；滾輪可調整比例",t.append(n,c),e.appendChild(t);const l=c.getContext("2d");let u=0,f=0,d=0,h=!1,g=0,v=0;s.addEventListener("click",()=>{u=0,f=0}),r.addEventListener("click",()=>{d=(d+1)%Is.length,r.textContent=Is[d].label}),a.addEventListener("click",()=>{C.miniMapMode=C.miniMapMode==="taipei"?"taiwan":"taipei"});function m(y,P){const E=c.getBoundingClientRect(),A=Vm(),R=Math.max(1,A?E.height:E.width),M=y*(c.width/R),x=P*(c.width/R),T=Is[d].span,N=c.width/(T*2),U=C.camera.yaw,F=Math.cos(U),k=Math.sin(U);u+=-(M*F+x*k)/N,f+=(M*k-x*F)/N;const z=-6200,Y=8200,H=-4200,q=35e3,nt=Math.max(z,Math.min(Y,C.player.x+u)),it=Math.max(H,Math.min(q,C.player.z+f));u=nt-C.player.x,f=it-C.player.z}c.addEventListener("pointerdown",y=>{var P;C.miniMapMode==="taipei"&&(y.stopPropagation(),h=!0,g=y.clientX,v=y.clientY,c.classList.add("dragging"),(P=c.setPointerCapture)==null||P.call(c,y.pointerId))}),c.addEventListener("pointermove",y=>{if(!h||C.miniMapMode!=="taipei")return;y.stopPropagation();const P=y.clientX-g,E=y.clientY-v;g=y.clientX,v=y.clientY;const{dx:A,dy:R}=D0(P,E);m(A,R)});const p=y=>{var P;if(h&&(h=!1,c.classList.remove("dragging"),y.pointerId!=null))try{(P=c.releasePointerCapture)==null||P.call(c,y.pointerId)}catch{}};c.addEventListener("pointerup",p),c.addEventListener("pointercancel",p),c.addEventListener("wheel",y=>{C.miniMapMode==="taipei"&&(y.preventDefault(),y.stopPropagation(),y.deltaY>0?d=Math.min(Is.length-1,d+1):y.deltaY<0&&(d=Math.max(0,d-1)),r.textContent=Is[d].label)},{passive:!1});function _(){var Mt,Rt,qt;const y=q0(),P=C.player.x,E=C.player.z,A=P+u,R=E+f,M=Math.hypot(u,f)>2,x=c.width,T=c.height,N=C.camera.yaw,U=Is[d].span,F=U*1.48,k=x/(U*2),z=Math.cos(N),Y=Math.sin(N),H=(Z,lt)=>{const O=(Z-A)*k,vt=(lt-R)*k;return[x/2+O*z-vt*Y,T/2+O*Y+vt*z]};l.fillStyle="#d4d0c6",l.fillRect(0,0,x,T),l.strokeStyle="rgba(92, 99, 114, 0.16)",l.lineWidth=1,l.beginPath();for(let Z=-x;Z<x+T;Z+=12)l.moveTo(Z,0),l.lineTo(Z-T,T);l.stroke();const q=((Mt=y==null?void 0:y.getLoadedZones)==null?void 0:Mt.call(y))||[],nt=new Map(q.map(Z=>[Z.id,Z]));l.save(),l.translate(x/2,T/2),l.rotate(N);const it=Z=>(Z-A)*k,St=Z=>(Z-R)*k;for(const Z of fi){const[lt,O,vt,ct]=Z.bbox;if(O<A-F||lt>A+F||ct<R-F||vt>R+F)continue;const Tt=it(lt),_t=St(vt),$t=(O-lt)*k,It=(ct-vt)*k,D=nt.get(Z.id);if(D!=null&&D.data){l.fillStyle="#e7e2d6",l.fillRect(Tt,_t,$t,It),l.strokeStyle="#2f6f4f",l.lineWidth=1.3,l.strokeRect(Tt,_t,$t,It);const w=D.data;for(const X of w.woods||[]){const[tt,rt,st,Vt]=X.bbox;rt<A-F||tt>A+F||Vt<R-F||st>R+F||(l.fillStyle="#7bb35a",l.beginPath(),X.polygon.forEach(([xt,Et],ne)=>{ne===0?l.moveTo(it(xt),St(Et)):l.lineTo(it(xt),St(Et))}),l.closePath(),l.fill())}for(const X of w.parks||[]){const[tt,rt,st,Vt]=X.bbox;rt<A-F||tt>A+F||Vt<R-F||st>R+F||(l.fillStyle=X.isSpawnPark?"#7cc458":"#9ed478",l.beginPath(),X.polygon.forEach(([xt,Et],ne)=>{ne===0?l.moveTo(it(xt),St(Et)):l.lineTo(it(xt),St(Et))}),l.closePath(),l.fill())}for(const X of w.waterways||[])l.strokeStyle="#58b4e3",l.lineWidth=Math.max(1.4,(X.width||4)*k),l.lineCap="round",l.lineJoin="round",l.beginPath(),X.points.forEach(([tt,rt],st)=>{st===0?l.moveTo(it(tt),St(rt)):l.lineTo(it(tt),St(rt))}),l.stroke();for(const X of w.roads||[])l.strokeStyle=X.width>=9?"#5b6270":"#858d99",l.lineWidth=Math.max(.8,X.width*k),l.lineCap="round",l.lineJoin="round",l.beginPath(),X.points.forEach(([tt,rt],st)=>{st===0?l.moveTo(it(tt),St(rt)):l.lineTo(it(tt),St(rt))}),l.stroke();if(U<=700){l.fillStyle="#d3c9b8",l.strokeStyle="#928b7f",l.lineWidth=.6;for(const X of w.buildings||[]){const[tt,rt,st,Vt]=X.bbox;rt<A-F||tt>A+F||Vt<R-F||st>R+F||(l.beginPath(),X.polygon.forEach(([xt,Et],ne)=>{ne===0?l.moveTo(it(xt),St(Et)):l.lineTo(it(xt),St(Et))}),l.closePath(),l.fill(),U<=240&&l.stroke())}}for(const X of w.convenienceStores||[])Math.hypot(X.x-A,X.z-R)>F||(l.fillStyle=_E[X.brand]||"#1f3c8f",l.beginPath(),l.arc(it(X.x),St(X.z),U<=240?2.4:1.8,0,Math.PI*2),l.fill())}else l.fillStyle="#ece5d6",l.fillRect(Tt,_t,$t,It),l.save(),l.setLineDash([4,3]),l.strokeStyle="#5c7686",l.lineWidth=1.4,l.strokeRect(Tt,_t,$t,It),l.restore()}if(Math.abs(A)<=F&&Math.abs(R)<=F&&(l.fillStyle="#2f6f4f",l.beginPath(),l.arc(it(0),St(0),3.2,0,Math.PI*2),l.fill()),l.restore(),U<=420){l.font='700 9px "Noto Sans TC", sans-serif',l.textAlign="center",l.fillStyle="#232a4d";for(const Z of q)for(const lt of((Rt=Z.data)==null?void 0:Rt.streetLabels)||[]){if(Math.hypot(lt.x-A,lt.z-R)>F)continue;const[O,vt]=H(lt.x,lt.z);O<8||O>x-8||vt<10||vt>T-8||l.fillText(lt.name,O,vt)}}l.font='900 10px "Noto Sans TC", sans-serif',l.textAlign="center";for(const Z of fi){const lt=nt.has(Z.id);if(lt&&U<450)continue;const[O,vt]=H(Z.center[0],Z.center[1]);if(O<14||O>x-14||vt<14||vt>T-14)continue;const ct=lt?Z.shortName:`${Z.shortName}(未載入)`,Tt=l.measureText(ct).width+10;l.fillStyle=lt?"rgba(47, 111, 79, 0.9)":"rgba(92, 118, 134, 0.88)",l.fillRect(O-Tt/2,vt-8,Tt,16),l.fillStyle="#ffffff",l.textBaseline="middle",l.fillText(ct,O,vt)}l.textBaseline="alphabetic";for(const Z of nd()){const[lt,O]=Z.pos;if(Math.hypot(lt-A,O-R)>F)continue;const[vt,ct]=H(lt,O);if(vt<6||vt>x-6||ct<6||ct>T-6)continue;const Tt=((qt=Li[Z.lines[0]])==null?void 0:qt.color)||"#0070bd";l.fillStyle=Tt,l.strokeStyle="#ffffff",l.lineWidth=1.2,l.beginPath(),l.arc(vt,ct,4.8,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle=Z.lines[0]==="O"||Z.lines[0]==="Y"?"#232a4d":"#ffffff",l.font='900 7px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("M",vt,ct+.5)}l.textBaseline="alphabetic";const[Lt,G]=H(P,E);Lt>=-14&&Lt<=x+14&&G>=-14&&G<=T+14&&(l.fillStyle="rgba(47, 196, 174, 0.18)",l.beginPath(),l.moveTo(Lt,G),l.arc(Lt,G,Math.max(14,26*(180/U)),-Math.PI/2-.42,-Math.PI/2+.42),l.closePath(),l.fill(),l.save(),l.translate(Lt,G),l.rotate(N-C.player.yaw+Math.PI),l.fillStyle="#d8433f",l.strokeStyle="#ffffff",l.lineWidth=1.5,l.beginPath(),l.moveTo(0,-6.5),l.lineTo(4.8,5),l.lineTo(0,2.5),l.lineTo(-4.8,5),l.closePath(),l.fill(),l.stroke(),l.restore()),M&&(l.strokeStyle="#232a4d",l.lineWidth=1.4,l.beginPath(),l.moveTo(x/2-6,T/2),l.lineTo(x/2+6,T/2),l.moveTo(x/2,T/2-6),l.lineTo(x/2,T/2+6),l.stroke());const K=Y0(A,R,0);if(K)i.textContent=M?`${K.shortName}俯視`:`${K.shortName}街道`;else{const O=x/2-64,vt=T-38-10;l.fillStyle="rgba(42, 44, 74, 0.86)",l.fillRect(O,vt,128,38),l.strokeStyle="#fffaef",l.lineWidth=1.2,l.strokeRect(O,vt,128,38),l.fillStyle="#ffd166",l.font='900 13px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("尚未建模",x/2,vt+13),l.fillStyle="#eef2f7",l.font='700 9px "Noto Sans TC", sans-serif',l.fillText("拖曳或縮放至標記生活圈",x/2,vt+28),l.textBaseline="alphabetic",i.textContent="尚未建模區域"}s.style.display=M?"inline-block":"none",r.style.display="inline-block";const dt=14,j=x-18+Math.sin(N)*6,pt=18-Math.cos(N)*6;l.fillStyle="rgba(255, 250, 239, 0.88)",l.strokeStyle="#2a2c4a",l.lineWidth=1.2,l.beginPath(),l.arc(x-18,18,dt-2,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle="#d8433f",l.font='900 9px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("N",j,pt),l.textBaseline="alphabetic"}function S(){s.style.display="none",r.style.display="none";const y=c.width,P=c.height;l.fillStyle="#5ea8d6",l.fillRect(0,0,y,P);const E=-680,A=560,R=-560,M=1880,x=Math.min((y-18)/(A-E),(P-18)/(M-R)),T=(E+A)/2,N=(R+M)/2,U=q=>y/2+(q-T)*x,F=q=>P/2+(q-N)*x;l.fillStyle="#8ec865",l.strokeStyle="#2a2c4a",l.lineWidth=2,l.beginPath(),Yl.forEach(([q,nt],it)=>{it===0?l.moveTo(U(q),F(nt)):l.lineTo(U(q),F(nt))}),l.closePath(),l.fill(),l.stroke(),l.fillStyle="rgba(255, 182, 39, 0.45)",l.strokeStyle="#232a4d",l.lineWidth=1;const k=U(-440),z=F(-360);l.fillRect(k,z,880*x,720*x),l.strokeRect(k,z,880*x,720*x);for(const[q,nt]of[[-415,140],[-475,1220],[-350,1265]]){const it=U(q),St=F(nt);l.fillRect(it,St,100*x,100*x),l.strokeRect(it,St,100*x,100*x)}l.font='700 9px "Noto Sans TC", sans-serif',l.fillStyle="#232a4d";for(const q of H1){const nt=U(q.x),it=F(q.z);l.fillStyle=q.kind==="spawn"?"#d8433f":"#232a4d",l.beginPath(),l.arc(nt,it,q.kind==="spawn"?3:2,0,Math.PI*2),l.fill(),["taipei-minhui","taichung","kaohsiung","hualien","kenting"].includes(q.id)&&(l.fillStyle="#16213e",l.fillText(q.id==="taipei-minhui"?"台北":q.name,nt+4,it+3))}const Y=U(C.player.x),H=F(C.player.z);l.fillStyle="#d8433f",l.strokeStyle="#ffffff",l.lineWidth=1.6,l.beginPath(),l.arc(Y,H,4.2,0,Math.PI*2),l.fill(),l.stroke()}return{update(){C.miniMapMode==="taiwan"?(i.textContent="台灣全島圖",a.textContent="台北",S()):(a.textContent="台灣",_())}}}function SE(e,{onInteract:t,onCloseDialog:n}={}){const i=document.createElement("div");i.className="touch-controls",i.id="touch-controls";const o=document.createElement("div");o.className="touch-joystick-base",o.id="touch-joystick";for(const[g,v]of[["up","▲"],["down","▼"],["left","◀"],["right","▶"]]){const m=document.createElement("span");m.className=`touch-joy-dir ${g}`,m.setAttribute("aria-hidden","true"),m.textContent=v,o.appendChild(m)}const s=document.createElement("div");s.className="touch-joystick-knob",o.appendChild(s);const r=document.createElement("div");r.className="touch-actions";const a=document.createElement("button");a.className="touch-action-btn touch-btn-sprint",a.id="touch-btn-sprint",a.type="button",a.tabIndex=-1,a.textContent="加速";const c=document.createElement("button");c.className="touch-action-btn touch-btn-jump",c.id="touch-btn-jump",c.type="button",c.tabIndex=-1,c.textContent="跳躍";const l=document.createElement("button");l.className="touch-action-btn touch-btn-interact",l.id="touch-btn-interact",l.type="button",l.tabIndex=-1,l.textContent="互動",r.append(a,c,l),i.append(o,r),e.appendChild(i);let u=null;function f(){u=null,C.input.joyX=0,C.input.joyY=0,s.style.transform="translate(-50%, -50%)",o.classList.remove("active")}function d(g,v){const m=o.getBoundingClientRect(),p=Math.max(38,Math.round(Math.min(m.width,m.height)*.36));let{dx:_,dy:S}=Xm(g,v,m);const y=Math.hypot(_,S);y>p&&(_=_/y*p,S=S/y*p),s.style.transform=`translate(calc(-50% + ${_.toFixed(1)}px), calc(-50% + ${S.toFixed(1)}px))`;const P=_/p,E=-S/p;C.input.joyX=Math.abs(P)<.08?0:P,C.input.joyY=Math.abs(E)<.08?0:E,(C.input.joyX!==0||C.input.joyY!==0)&&C.dialog&&(n==null||n()),(C.input.joyX!==0||C.input.joyY!==0)&&(C.camera.override=null)}i.addEventListener("contextmenu",g=>g.preventDefault()),o.addEventListener("pointerdown",g=>{var v;g.preventDefault(),g.stopPropagation(),po(),u=g.pointerId,o.classList.add("active"),(v=o.setPointerCapture)==null||v.call(o,g.pointerId),d(g.clientX,g.clientY)}),o.addEventListener("pointermove",g=>{g.pointerId===u&&(g.preventDefault(),g.stopPropagation(),d(g.clientX,g.clientY))});const h=g=>{g.pointerId===u&&(g.stopPropagation(),f())};return o.addEventListener("pointerup",h),o.addEventListener("pointercancel",h),a.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),po(),C.input.touchSprint=!C.input.touchSprint,a.classList.toggle("active",C.input.touchSprint)}),c.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),po(),C.input.touchJump=!0}),l.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),po(),t==null||t()}),{update(){var m,p;const g=!!((m=C.input)!=null&&m.mobileMode&&C.gameStarted);if(i.style.display=g?"flex":"none",typeof document<"u"&&document.body.classList.toggle("mobile-mode",g),!g){(C.input.joyX!==0||C.input.joyY!==0)&&f();return}a.classList.toggle("active",!!C.input.touchSprint);const v=!!(C.activeInteraction||C.dialog);if(l.classList.toggle("ready",v),C.dialog)l.textContent="關閉";else if((p=C.activeInteraction)!=null&&p.label){const _=C.activeInteraction.label.length>5?C.activeInteraction.label.slice(0,5):C.activeInteraction.label;l.textContent=_}else l.textContent="互動"}}}const C2=`${gc()}.quest_panel_collapsed`,Lp={main:{label:"主線",cls:"main"},side:{label:"支線",cls:"side"},explore:{label:"探索",cls:"explore"}};function bE(){var t,n;try{const i=(t=window.localStorage)==null?void 0:t.getItem(C2);if(i==="1")return!0;if(i==="0")return!1}catch{}const e=typeof window<"u"&&window.innerWidth<=768;return!!((n=C.input)!=null&&n.mobileMode||e)}function xE(e){var t;try{(t=window.localStorage)==null||t.setItem(C2,e?"1":"0")}catch{}}function ME(e){if(!e)return"";try{const t=new Date(e);return Number.isNaN(t.getTime())?"":`${String(t.getMonth()+1).padStart(2,"0")}/${String(t.getDate()).padStart(2,"0")} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}catch{return""}}function wE(e){const t=document.createElement("div");t.className="hud-card hud-quest-panel",t.id="hud-quest-panel",t.style.display="none";const n=document.createElement("div");n.className="hud-quest-toast",n.id="hud-quest-toast";let i=bE(),o="active",s=0;t.innerHTML=`
    <div class="quest-header" id="quest-panel-header">
      <div class="quest-header-left">
        <span class="quest-title-icon">📋</span>
        <span class="quest-title-text">任務面板</span>
        <span class="quest-summary-pill" id="quest-summary-pill">0 進行・0 完成</span>
      </div>
      <div class="quest-header-actions">
        <button type="button" class="hud-btn quest-toggle-btn" id="btn-toggle-quest-panel">收合 ▾</button>
      </div>
    </div>
    <div class="quest-body" id="quest-panel-body">
      <div class="quest-available-banner" id="quest-available-banner" style="display: none"></div>
      <div class="quest-tabs" id="quest-tabs">
        <button type="button" class="quest-tab active" data-tab="active">進行中 (0)</button>
        <button type="button" class="quest-tab" data-tab="completed">已完成 (0)</button>
      </div>
      <div class="quest-list" id="quest-list"></div>
    </div>
  `,e.append(t,n);const r=t.querySelector("#quest-panel-header"),a=t.querySelector("#btn-toggle-quest-panel"),c=t.querySelector("#quest-summary-pill"),l=t.querySelector("#quest-available-banner"),u=t.querySelector("#quest-panel-body"),f=t.querySelector("#quest-tabs"),d=t.querySelector("#quest-list");function h(){t.classList.toggle("collapsed",i),u.style.display=i?"none":"flex",a.textContent=i?"展開 ▸":"收合 ▾"}function g(S){S==null||S.stopPropagation(),i=!i,xE(i),h()}a.addEventListener("click",g),r.addEventListener("click",S=>{S.target!==a&&g()}),f.addEventListener("click",S=>{const y=S.target.closest(".quest-tab");y&&(o=y.dataset.tab||"active",m(Qo()))});function v(S,y){const P=document.createElement("div");P.className=`quest-card quest-card-${y}`;const E=Lp[S.category]||Lp.side,A=document.createElement("div");A.className="quest-card-top";const R=document.createElement("span");R.className=`quest-cat-badge ${E.cls}`,R.textContent=E.label;const M=document.createElement("span");if(M.className="quest-card-title",M.textContent=S.title,A.append(R,M),y==="completed"){const N=document.createElement("span");N.className="quest-done-tag";const U=ME(S.completedAt);N.textContent=U?`✓ ${U}`:"✓ 已完成",A.appendChild(N)}const x=document.createElement("div");x.className="quest-card-desc",x.textContent=S.description;const T=document.createElement("ul");T.className="quest-obj-list";for(const N of S.objectives||[]){const U=document.createElement("li");U.className=`quest-obj-item${N.done?" done":""}`;const F=document.createElement("span");F.className="quest-obj-mark",F.textContent=N.done?"☑":"☐";const k=document.createElement("span");if(k.className="quest-obj-text",k.textContent=N.target>1?`${N.label} (${N.current}/${N.target})`:N.label,U.append(F,k),N.hint&&!N.done){const z=document.createElement("span");z.className="quest-obj-hint",z.textContent=N.hint,U.appendChild(z)}T.appendChild(U)}if(P.append(A,x,T),S.rewardLabel){const N=document.createElement("div");N.className="quest-card-foot";const U=document.createElement("span");U.className="quest-reward-pill",U.textContent=`🎁 ${S.rewardLabel}`,N.appendChild(U),P.appendChild(N)}return P}function m(S){if(!S)return;const{counts:y}=S;c.textContent=y.available>0?`${y.active} 進行・${y.completed} 完成・${y.available} 可接`:`${y.active} 進行・${y.completed} 完成`,y.available>0?(l.style.display="block",l.textContent=`💬 可接任務：${y.available} 個（與各地 NPC 對話後接取）`):(l.style.display="none",l.textContent=""),f.querySelectorAll(".quest-tab").forEach(A=>{const R=A.dataset.tab;A.classList.toggle("active",R===o),R==="active"&&(A.textContent=`進行中 (${y.active})`),R==="completed"&&(A.textContent=`已完成 (${y.completed})`)}),d.innerHTML="";const P=o==="completed"?"completed":"active",E=S[P]||[];if(E.length===0){const A=document.createElement("div");A.className="quest-empty",A.textContent=P==="active"?y.available>0?`目前沒有進行中的任務，還有 ${y.available} 個可接任務，快去找各地 NPC 聊聊吧！`:"目前沒有進行中的任務，四處探索看看吧！":"尚未完成任何任務，快去探索民輝公園和周邊街道吧！",d.appendChild(A);return}for(const A of E)d.appendChild(v(A,P))}function p(S,y="info"){clearTimeout(s),n.textContent=S,n.className=`hud-quest-toast active toast-${y}`,s=setTimeout(()=>{n.classList.remove("active")},3200)}h(),m(Qo());const _=cd(m);return{update(){t.style.display=C.gameStarted?"flex":"none"},showToast:p,refresh(){m(Qo())},destroy(){_(),clearTimeout(s),t.remove(),n.remove()}}}const TE={building:"建築",landmark:"地標",prop:"道具",npc:"NPC"};function EE(e="bldg"){const t="abcdefghijklmnopqrstuvwxyz0123456789";let n="";for(let i=0;i<6;i++)n+=t[Math.floor(Math.random()*t.length)];return`${e}-${n}`}function AE({onTeleport:e,onTeleportZone:t,onCameraView:n,onResetCamera:i,onLookAtSky:o,onToggleGrid:s,onCapture:r,onSelectPlayerModel:a,onFocusPlayer:c,onTriggerInteraction:l,onSelectChoice:u,onCloseDialog:f,onExitRoom:d,onOpenMrtMenu:h,onPlaceProp:g,onUndoProp:v,onClearProps:m,onExportProps:p,onSetTimeMode:_,onSetWeatherMode:S,onRefreshWeather:y,onGetAtmosphereStatus:P,onGetLoadedZoneIds:E,onTogglePickBuilding:A,onOpenStartOverlay:R}){var I,$,J,Q;const M=document.getElementById("hud");M.innerHTML="";const x=document.createElement("div");x.className="hud-card hud-top-left",x.innerHTML=`
    <div class="zone-badge" id="hud-zone">大安區・民輝公園</div>
    <div class="coord-line" id="hud-coords">X: 0.0 &nbsp; Y: 0.0 &nbsp; Z: 0.0</div>
    <div class="coord-line hud-gps-line" id="hud-gps" title="真實世界經緯度（點擊可複製）" style="display:none">GPS: 25.039563, 121.535034</div>
    <div class="coord-line" id="hud-yaw">面向: 180°</div>
    <div class="hud-version-line" id="hud-version" title="${uo.version}｜${uo.summary}">${uo.shortVersion}</div>
    <div class="hud-room-actions" id="hud-room-actions" style="display:none">
      <button class="hud-btn hud-room-btn" id="btn-toggle-editor">佈置室內物件</button>
      <button class="hud-btn hud-exit-room" id="btn-exit-room">離開回到街道</button>
    </div>
    <div class="hud-interior-editor" id="hud-interior-editor" style="display:none">
      <div class="editor-title">室內擺設工具 <span id="editor-prop-count">(0)</span></div>
      <select class="hud-select" id="select-interior-prop"></select>
      <div class="editor-row">
        <button class="hud-btn" id="btn-rotate-prop">旋轉 0°</button>
        <button class="hud-btn active" id="btn-place-prop">放置於前方</button>
      </div>
      <div class="editor-row">
        <button class="hud-btn" id="btn-undo-prop">撤銷</button>
        <button class="hud-btn" id="btn-clear-prop">清空</button>
        <button class="hud-btn" id="btn-export-prop">複製設定</button>
      </div>
      <div class="editor-hint" id="editor-hint">可自由在目前樓層放置並自動保存</div>
    </div>
  `,M.appendChild(x);const T=document.getElementById("hud-room-actions"),N=document.getElementById("btn-toggle-editor"),U=document.getElementById("btn-exit-room"),F=document.getElementById("hud-interior-editor"),k=document.getElementById("select-interior-prop"),z=document.getElementById("btn-rotate-prop"),Y=document.getElementById("btn-place-prop"),H=document.getElementById("btn-undo-prop"),q=document.getElementById("btn-clear-prop"),nt=document.getElementById("btn-export-prop"),it=document.getElementById("editor-hint"),St=document.getElementById("editor-prop-count");for(const L of $l){const ot=document.createElement("option");ot.value=L.type,ot.textContent=L.label,k.appendChild(ot)}let Lt=!1,G=0;F.inert=!0,U.addEventListener("click",()=>d==null?void 0:d()),N.addEventListener("click",()=>{Lt=!Lt,N.classList.toggle("active",Lt),F.style.display=Lt?"flex":"none",F.inert=!Lt}),z.addEventListener("click",()=>{G=(G+90)%360,z.textContent=`旋轉 ${G}°`}),Y.addEventListener("click",()=>{const L=g==null?void 0:g(k.value,{rotDeg:G});L&&(it.textContent=`已放置「${L.label}」於 ${L.floor==="RF"?"RF":`${L.floor}F`}`)}),H.addEventListener("click",()=>{const L=v==null?void 0:v();it.textContent=L?"已撤銷上一個擺設":"目前沒有可撤銷的擺設"}),q.addEventListener("click",()=>{const L=(m==null?void 0:m())??0;it.textContent=L>0?`已清空 ${L} 個自訂擺設`:"本室目前無自訂擺設"}),nt.addEventListener("click",async()=>{const L=(p==null?void 0:p())||"";if(!L){it.textContent="請先放置物件再複製設定";return}try{await navigator.clipboard.writeText(L),it.textContent="已複製「室內擺設: ...」可貼回 info.txt！"}catch{it.textContent=L}});const K=yE(M),dt=M.querySelector(".hud-minimap-card"),j=document.createElement("div");j.className="hud-card hud-top-right",C.isGodMode=Ip(),j.style.display=C.isGodMode?"":"none",j.inert=!C.isGodMode;const pt=document.createElement("div");pt.className="hud-toolbar";const Mt=document.createElement("button");Mt.className="hud-btn",Mt.id="btn-grid",Mt.textContent="網格 (G)",Mt.addEventListener("click",()=>s());const Rt=document.createElement("button");Rt.className="hud-btn",Rt.id="btn-reset-cam",Rt.textContent="重設視角 (R)",Rt.addEventListener("click",()=>i());const qt=document.createElement("button");qt.className="hud-btn",qt.id="btn-capture",qt.textContent="截圖 (P)",qt.addEventListener("click",()=>r());const Z=document.createElement("button");Z.className="hud-btn",Z.id="btn-pick-building",Z.textContent="選取大樓";let lt=!1;Z.addEventListener("click",()=>{lt=!lt,Z.classList.toggle("active",lt),A==null||A(lt)});const O=document.createElement("button");O.className="hud-btn",O.id="btn-look-sky",O.textContent="仰望天空",O.addEventListener("click",()=>o==null?void 0:o());const vt=document.createElement("button");vt.className="hud-btn",vt.id="btn-touch-mode",vt.textContent="觸控",vt.title="切換行動裝置／平板虛擬搖桿操作模式",vt.classList.toggle("active",!!((I=C.input)!=null&&I.mobileMode)),vt.addEventListener("click",()=>{C.input.mobileMode=!C.input.mobileMode,vt.classList.toggle("active",!!C.input.mobileMode)});const ct=document.createElement("button");ct.className="hud-btn",ct.id="btn-open-start-menu",ct.textContent="開始選單",ct.title="開啟開始／繼續／重新開始選單",ct.addEventListener("click",()=>R==null?void 0:R()),pt.append(Mt,Rt,O,qt,Z,vt,ct);const Tt=document.createElement("div");Tt.className="hud-god-version",Tt.textContent=`${uo.version}｜${uo.summary}`,j.append(pt,Tt);const _t=document.createElement("div");_t.className="hud-section";const $t=Jx.map(L=>`<option value="${L.id}">${L.name}${L.id==="ghibli"?"（預設）":""}</option>`).join("");_t.innerHTML=`
    <div class="section-label">視覺主題與 NPC 造型</div>
    <div class="atm-controls">
      <select class="hud-select" id="select-world-theme" title="切換世界渲染風格">
        ${$t}
      </select>
      <select class="hud-select" id="select-npc-style" title="切換 NPC 體型與造型">
        <option value="auto">NPC 跟隨主題</option>
        <option value="storybook">吉卜力繪本圓潤版</option>
        <option value="blocky">原版方塊積木</option>
      </select>
    </div>
    <label class="hud-theme-check">
      <input type="checkbox" id="chk-theme-postprocess" />
      <span>視覺後處理（柔光 Bloom／光束／濾鏡）</span>
    </label>
  `,j.appendChild(_t);const It=_t.querySelector("#select-world-theme"),D=_t.querySelector("#select-npc-style"),w=_t.querySelector("#chk-theme-postprocess"),X=()=>{It.value=Qx(),D.value=tM(),w.checked=r1()};X(),It.addEventListener("change",L=>a1(L.target.value)),D.addEventListener("change",L=>l1(L.target.value)),w.addEventListener("change",L=>c1(L.target.checked)),u1(X);const tt=document.createElement("div");tt.className="hud-picker-box",tt.id="hud-picker-box",tt.style.display="none",j.appendChild(tt);const rt=document.createElement("div");rt.className="hud-section",rt.innerHTML=`
    <div class="atm-header">
      <span class="section-label">台北氣象與日夜</span>
      <button class="hud-btn" id="btn-refresh-weather">更新</button>
    </div>
    <div class="atm-status" id="hud-atm-status">載入台北即時氣象中...</div>
    <div class="atm-controls">
      <select class="hud-select" id="select-time-mode">
        <option value="live">即時時間</option>
        <option value="morning">早晨 (07:48)</option>
        <option value="noon">正午 (12:30)</option>
        <option value="sunset">黃昏 (17:30)</option>
        <option value="night">夜晚 (21:30)</option>
      </select>
      <select class="hud-select" id="select-weather-mode">
        <option value="live">即時氣象</option>
        <option value="clear">晴天</option>
        <option value="cloudy">多雲</option>
        <option value="rain">下雨</option>
      </select>
    </div>
  `,j.appendChild(rt);const st=rt.querySelector("#hud-atm-status"),Vt=rt.querySelector("#select-time-mode"),xt=rt.querySelector("#select-weather-mode"),Et=rt.querySelector("#btn-refresh-weather");Vt.addEventListener("change",L=>_==null?void 0:_(L.target.value)),xt.addEventListener("change",L=>S==null?void 0:S(L.target.value)),Et.addEventListener("click",async()=>{Et.textContent="更新中";try{await(y==null?void 0:y())}catch{}finally{Et.textContent="更新"}});const ne=document.createElement("div");ne.className="hud-section";const yt=document.createElement("div");yt.className="section-label",yt.textContent=`主角模型 (${li.length})`;const Wt=document.createElement("div");Wt.className="player-row";const Yt=document.createElement("select");Yt.className="hud-select",Yt.id="select-player-model";for(const L of li){const ot=document.createElement("option");ot.value=L.id,ot.textContent=L.name,Yt.appendChild(ot)}Yt.value=C.playerModelId,Yt.addEventListener("change",L=>a(L.target.value));const Jt=document.createElement("button");Jt.className="hud-btn",Jt.id="btn-focus-player",Jt.textContent="主角特寫",Jt.addEventListener("click",()=>c()),Wt.append(Yt,Jt),ne.append(yt,Wt),j.appendChild(ne);const Dt=q0();if(Dt){const L=document.createElement("div");L.className="hud-section";const ot=document.createElement("div");if(ot.className="object-title",ot.innerHTML=`<span>${Dt.name}</span>`,Dt.cameraView){const ft=document.createElement("button");ft.className="hud-btn",ft.id="btn-scene-view",ft.textContent="全景視角",ft.addEventListener("click",()=>{C.currentRoom!=="world"&&d(),n(Dt.cameraView.pos,Dt.cameraView.target)}),ot.appendChild(ft)}if(L.appendChild(ot),Array.isArray(Dt.zoneQuickLocations)&&Dt.zoneQuickLocations.length>0){const ft=document.createElement("div");ft.className="atm-status",ft.id="hud-zone-mem",ft.textContent="按需載入區塊（省記憶體）",L.appendChild(ft);const wt=document.createElement("div");wt.className="quick-locs";for(const bt of Dt.zoneQuickLocations){const zt=document.createElement("button");zt.className="hud-btn",zt.dataset.zoneId=bt.id,zt.textContent=bt.name,zt.title=`前往${bt.fullName}（按需載入，離開自動釋放記憶體）`,zt.addEventListener("click",()=>t==null?void 0:t(bt.id)),wt.appendChild(zt)}L.appendChild(wt)}if(Array.isArray(Dt.quickLocations)&&Dt.quickLocations.length>0){const ft=document.createElement("div");ft.className="quick-locs";for(const bt of Dt.quickLocations){const zt=document.createElement("button");zt.className="hud-btn",zt.dataset.quickLoc=bt.id,zt.textContent=bt.name,zt.addEventListener("click",()=>e(bt.pos[0],bt.pos[1])),ft.appendChild(zt)}const wt=document.createElement("button");wt.className="hud-btn hud-btn-mrt",wt.id="btn-open-mrt",wt.textContent="台北捷運傳送",wt.addEventListener("click",()=>h==null?void 0:h()),ft.appendChild(wt),L.appendChild(ft)}j.appendChild(L)}const de=Ke.filter(L=>L.inMapBounds!==!1),oe=document.createElement("div");oe.className="panel-header",oe.innerHTML=`<span>場內物件 (${de.length})</span>`;let ve=!!(($=C.input)!=null&&$.mobileMode);const V=document.createElement("button");V.className="hud-btn",V.textContent=ve?"展開":"收合",oe.appendChild(V),j.appendChild(oe);const Ct=document.createElement("div");Ct.className="object-list",Ct.style.display=ve?"none":"flex";for(const L of de){const ot=document.createElement("div");ot.className="object-item";const ft=TE[L.category]||"物件",wt=L.position?`(${L.position[0]}, ${L.position[1]})`:"",bt=L.interactive?'<span class="mini-badge interactive">可互動</span>':"",zt=L.interior?'<span class="mini-badge enterable">可進入</span>':"",jt=(((J=L.interior)==null?void 0:J.floors)||1)>=2?`<span class="mini-badge">${L.interior.floors}F室內</span>`:"",Ot=(Q=L.interior)!=null&&Q.hasRooftop?'<span class="mini-badge">含頂樓</span>':"",ee=Array.isArray(L.appearAfterQuests)&&L.appearAfterQuests.length>0?'<span class="mini-badge">任務解鎖</span>':"",Qt=document.createElement("div");Qt.className="object-title",Qt.innerHTML=`
      <span>${L.name}</span>
      <span class="object-badges">
        <span class="mini-badge">${ft}</span>
        ${bt}${zt}${jt}${Ot}${ee}
        <span class="object-pos">${wt}</span>
      </span>
    `;const fe=document.createElement("div");if(fe.className="object-actions",L.position){const me=document.createElement("button");me.className="hud-btn",me.dataset.teleportId=L.id,me.textContent="傳送前往",me.addEventListener("click",()=>{var Gt,mn;const ue=((mn=(Gt=L.interior)==null?void 0:Gt.entrance)==null?void 0:mn.pos)||[L.position[0],L.position[1]+5];e(ue[0],ue[1])}),fe.appendChild(me)}if(L.cameraView){const me=document.createElement("button");me.className="hud-btn",me.textContent="對照視角",me.dataset.objectId=L.id,me.addEventListener("click",()=>{C.currentRoom!=="world"&&d(),n(L.cameraView.pos,L.cameraView.target)}),fe.appendChild(me)}ot.append(Qt,fe),Ct.appendChild(ot)}V.addEventListener("click",()=>{ve=!ve,Ct.style.display=ve?"none":"flex",V.textContent=ve?"展開":"收合"}),j.appendChild(Ct),M.appendChild(j);const et=document.createElement("button");et.className="hud-interact-prompt",et.id="hud-interact-prompt",et.type="button",et.tabIndex=-1,et.addEventListener("click",()=>l()),M.appendChild(et);const ut=document.createElement("div");ut.className="hud-transition",ut.id="hud-transition",M.appendChild(ut);const Nt=document.createElement("div");Nt.className="hud-dialog-dock",Nt.id="hud-dialog",Nt.innerHTML=`
    <div class="hud-dialog-speech">
      <div class="hud-dialog-speaker"><span class="speaker-dot">💬</span><span id="hud-dialog-title"></span></div>
      <div class="hud-dialog-text" id="hud-dialog-text"></div>
      <div class="hud-dialog-footer">
        <button class="hud-btn active" id="hud-dialog-open-url" style="display:none">在新分頁開啟網址</button>
        <button class="hud-btn" id="hud-dialog-close">關閉 (E / Esc)</button>
      </div>
    </div>
    <div class="hud-dialog-choices-card" id="hud-dialog-choices-card" style="display:none">
      <div class="hud-choices-header">請選擇回應（按 1~9 或點擊）</div>
      <div class="hud-dialog-choices" id="hud-dialog-choices"></div>
    </div>
  `,M.appendChild(Nt),document.getElementById("hud-dialog-close").addEventListener("click",()=>f());const Bt=document.getElementById("hud-dialog-open-url");Bt.addEventListener("click",()=>{var ot,ft;const L=(ft=(ot=C.dialog)==null?void 0:ot.urls)==null?void 0:ft[0];L&&window.open(L,"_blank","noopener,noreferrer")});const se=document.createElement("div");se.className="hud-card hud-bottom-pill",se.textContent="↑↓←→ / WASD 移動 ・ Shift 加速 ・ 空白鍵跳躍 ・ E 互動/進門 ・ 1~9 選選項 ・ 拖曳轉鏡頭",M.appendChild(se);const Re=SE(M,{onInteract:l,onCloseDialog:f}),ze=wE(M);v2((L,ot)=>ze.showToast(L,ot));const ae=document.createElement("button");ae.type="button",ae.tabIndex=-1,ae.className="hud-btn hud-mobile-fs-btn",ae.id="btn-mobile-fullscreen",ae.style.display="none",ae.textContent="⛶ 全螢幕",ae.addEventListener("click",async()=>{const L=await Nx();!L.supported&&!L.active&&ze.showToast("iOS 請點底部「分享」➔「加入主畫面」即可全螢幕無工具列遊玩","info")}),M.appendChild(ae);const Pn=document.getElementById("hud-zone"),jn=document.getElementById("hud-coords"),bi=document.getElementById("hud-gps"),Ia=document.getElementById("hud-yaw");let di="25.039563, 121.535034",as="",xr=0;bi==null||bi.addEventListener("click",async()=>{var L;try{await((L=navigator.clipboard)==null?void 0:L.writeText(di)),xr=performance.now()+1400}catch{}});const La=document.getElementById("hud-dialog-title"),ls=document.getElementById("hud-dialog-text"),Mr=document.getElementById("hud-dialog-choices-card"),xi=document.getElementById("hud-dialog-choices");let wr=0,cs=null,Na=0;function Ic(L){xi.innerHTML="";const ot=Array.isArray(L)&&L.length>0;if(Mr&&(Mr.style.display=ot?"flex":"none"),!ot){xi.style.display="none";return}xi.style.display="flex",L.forEach((ft,wt)=>{const bt=document.createElement("button");bt.className="hud-choice-btn",bt.dataset.choiceIndex=String(wt);const zt=document.createElement("span");if(zt.className="choice-index",zt.textContent=wt<9?`${wt+1}`:"•",bt.appendChild(zt),ft.badge){const Qt=document.createElement("span");Qt.className="choice-badge",Qt.textContent=ft.badge,ft.badgeColor&&(Qt.style.background=ft.badgeColor),bt.appendChild(Qt)}const jt=document.createElement("span");jt.className="choice-body";const Ot=document.createElement("span");if(Ot.className="choice-label",Ot.textContent=ft.label||`選項 ${wt+1}`,jt.appendChild(Ot),ft.sub){const Qt=document.createElement("span");Qt.className="choice-sub",Qt.textContent=ft.sub,jt.appendChild(Qt)}bt.appendChild(jt);const ee=document.createElement("span");ee.className="choice-arrow",ee.textContent="▸",bt.appendChild(ee),bt.addEventListener("click",()=>u==null?void 0:u(wt)),xi.appendChild(bt)})}function Lc(L,ot){L.textContent="";const ft=String(ot||"").split(/\r?\n/),wt=/(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)/gi,bt=/[.,!?;:)]+$/;ft.forEach((zt,jt)=>{jt>0&&L.appendChild(document.createElement("br"));let Ot=0;for(const ee of zt.matchAll(wt)){const Qt=ee.index??0;Qt>Ot&&L.appendChild(document.createTextNode(zt.slice(Ot,Qt)));const fe=ee[0],me=fe.replace(bt,""),ue=fe.slice(me.length);if(/^https?:\/\//i.test(me)){const Gt=document.createElement("a");Gt.className="hud-link",Gt.href=me,Gt.target="_blank",Gt.rel="noopener noreferrer",Gt.textContent=me,L.appendChild(Gt),ue&&L.appendChild(document.createTextNode(ue))}else L.appendChild(document.createTextNode(fe));Ot=Qt+fe.length}Ot<zt.length&&L.appendChild(document.createTextNode(zt.slice(Ot)))})}return{showTransition(L){clearTimeout(wr),ut.textContent=L,ut.classList.add("active"),wr=setTimeout(()=>{ut.classList.remove("active")},650)},showPickedBuilding(L,ot=null){if(!L){tt.style.display="block";const Qt=ot?`（點擊位置: ${ot.x}, ${ot.z} 無 OSM 建物）`:"";tt.innerHTML=`<div class="picker-hint">請點擊畫面上的灰色建築物以讀取 OSM 編號${Qt}</div>`;return}const ft=EE("bldg"),wt=qh(L.cx,L.cz),bt=[Number(wt.lat.toFixed(6)),Number(wt.lon.toFixed(6))],zt=Math.max(1,Number(L.levels)||Math.round((L.h||9.3)/3.1)||3),jt=L.category==="landmark"||L.category==="prop"?L.category:"building",Ot=JSON.stringify({id:ft,name:L.name,category:jt,location:{osmId:L.id,snapOsm:!0,address:L.address||null,coords:[L.cx,L.cz],latlon:bt},appearance:{facing:"s",color:"#ece6d8"},interaction:{enabled:!0,label:`查看${L.name}`,text:`${L.name}（OSM #${L.id}）`},interior:{enterable:!0,floors:zt,hasStairs:!1,hasRooftop:!0,notes:`歡迎來到「${L.name}」室內空間，於大樓入口選單進入指定樓層！`,floorConfigs:{"1F":{type:"shop",label:"一樓空間"}},props:[]},notes:L.address?`地址：${L.address}`:""},null,2),ee=[L.category&&L.category!=="building"?L.category:"",L.address||""].filter(Boolean).join("｜");tt.style.display="block",tt.innerHTML=`
        <div class="picker-title">${L.name}（#${L.id}）</div>
        <div class="picker-meta">ID: <code>${ft}</code>｜GPS: ${bt[0]}, ${bt[1]}<br>中心: (${L.cx}, ${L.cz})｜${L.w}×${L.d}m（${zt}F）${ee?`<br>${ee}`:""}</div>
        <button class="hud-btn" id="btn-copy-osm">複製 info.json 設定</button>
      `,document.getElementById("btn-copy-osm").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Ot),document.getElementById("btn-copy-osm").textContent="已複製！"}catch{document.getElementById("btn-copy-osm").textContent=`OSM編號: ${L.id}`}})},hidePickedBuilding(){tt.style.display="none"},update(){var zt,jt,Ot,ee,Qt,fe,me,ue,Gt,mn;const L=C.player,ot=C.currentRoom!=="world",ft=Ip();if(C.isGodMode=ft,j.style.display=ft?"":"none",j.inert=!ft,typeof document<"u"&&document.body.classList.toggle("god-mode",ft),Pn.textContent=C.currentZone,jn.textContent=`X: ${L.x.toFixed(1)}   Y: ${L.y.toFixed(1)}   Z: ${L.z.toFixed(1)}`,bi&&(bi.style.display=ft?"":"none",ft)){const Kt=ot?So(C.currentRoom):null,Ce=ot?((jt=(zt=Kt==null?void 0:Kt.object)==null?void 0:zt.position)==null?void 0:jt[0])??((ee=(Ot=Kt==null?void 0:Kt.def)==null?void 0:Ot.returnTo)==null?void 0:ee.x)??L.x:L.x,hi=ot?((fe=(Qt=Kt==null?void 0:Kt.object)==null?void 0:Qt.position)==null?void 0:fe[1])??((ue=(me=Kt==null?void 0:Kt.def)==null?void 0:me.returnTo)==null?void 0:ue.z)??L.z:L.z,{lat:gn,lon:xo}=qh(Ce,hi),we=`${gn.toFixed(6)}, ${xo.toFixed(6)}`;di=we;const xn=performance.now()<xr?`已複製 GPS: ${we}`:`${ot?"GPS(建物)":"GPS"}: ${we}`;xn!==as&&(as=xn,bi.textContent=xn)}const wt=Math.round((L.yaw*180/Math.PI+360)%360);if(Ia.textContent=`面向: ${wt}°${C.camera.override?"（固定視角中）":""}`,Mt.classList.toggle("active",C.showGrid),T.style.display=ot?"flex":"none",ot?St.textContent=`(${l4(C.currentRoom)})`:(Lt=!1,N.classList.remove("active"),F.style.display="none",F.inert=!0),Z.style.display=ot?"none":"inline-block",ot&&(tt.style.display="none"),dt&&(dt.style.display=ot?"none":"flex"),Yt.value!==C.playerModelId&&(Yt.value=C.playerModelId),C.dialog){if(C.dialog!==cs){cs=C.dialog,La.textContent=C.dialog.title,Lc(ls,C.dialog.text),Ic(C.dialog.choices);const Kt=Array.isArray(C.dialog.urls)&&C.dialog.urls.length>0;Bt.style.display=Kt?"inline-block":"none"}Nt.style.display="flex",et.style.display="none"}else cs=null,Nt.style.display="none",C.activeInteraction?(et.textContent=`[E] ${C.activeInteraction.label}`,et.style.display="block"):et.style.display="none";ze.update();const bt=!!(C.gameStarted&&((Gt=C.input)!=null&&Gt.mobileMode)&&!$m()&&!Hm());if(ae.style.display=bt?"inline-flex":"none",bt){const Kt=Ko();ae.textContent=Kt?"✕ 離開全螢幕":"⛶ 全螢幕",ae.classList.toggle("active",Kt)}if(!ot){if(K.update(),C.boundaryHitAt){const Kt=performance.now();Kt-C.boundaryHitAt<450&&Kt-Na>3500&&(Na=Kt,ze.showToast("前方為尚未開放／未建模區域","info"))}if(ft){if(P){const Ce=P(),hi=Ce.source==="open-meteo"?"即時":Ce.source==="manual"?"手動":"預設";st.textContent=`臺北 ${Ce.timeText}｜${Ce.phaseLabel}・${Ce.weatherLabel} ${Ce.temperatureC}°C（${hi}）`}const Kt=j.querySelector("#hud-zone-mem");if(Kt&&E){const Ce=E();Kt.textContent=`動態記憶體載入：${Ce.length} 區（${Ce.join(", ")||"無"}）`}}}ft&&(rt.style.display=ot?"none":"flex",vt.classList.toggle("active",!!((mn=C.input)!=null&&mn.mobileMode))),Re.update()}}}const Np={phone:{pill:"📱 手機觸控模式",pillCls:"touch",tips:[["🕹️ 左下虛擬搖桿","360° 移動主角"],["🏃 右下動作按鈕","加速・跳躍・互動"],["👆 單指滑動畫面","旋轉視角與仰望天空"],["🤏 雙指捏合","縮放鏡頭距離"],["🗺️ 左下小地圖","單指拖曳俯視區域"],["📋 任務面板","點標題展開／收合任務"]]},tablet:{pill:"📱 平板觸控模式",pillCls:"touch",tips:[["🕹️ 左下虛擬搖桿","360° 平滑移動"],["🏃 右下動作按鈕","加速・跳躍・互動進門"],["👆 單指滑動畫面","旋轉視角與仰望天空"],["🤏 雙指捏合","縮放鏡頭遠近"],["🗺️ 左下小地圖","拖曳俯視其他生活圈"],["📋 右上任務面板","點標題展開或收合"]]},desktop:{pill:"🖥️ 電腦鍵盤滑鼠模式",pillCls:"desktop",tips:[["⌨️ WASD / 方向鍵","移動主角"],["⚡ Shift / 空白鍵","高速衝刺・跳躍"],["💬 E / 1~9 / Esc","互動進門・選選項・關閉"],["🖱️ 滑鼠拖曳 / 滾輪","轉視角仰望天空・縮放"],["🗺️ 左下小地圖","拖曳俯視與滾輪縮放"],["📋 右上任務面板","查看任務進度與目標"]]}};function Up(e,t=!1){const i=(t?e.tips.slice(0,4):e.tips).map(([o,s])=>`<div class="start-tip-item"><strong>${o}</strong><span>${s}</span></div>`).join("");return`<div class="start-tips-grid${t?" compact":""}">${i}</div>`}function RE(e,{existingSave:t=null,onStartNew:n,onContinue:i,onRestart:o}={}){const s=document.createElement("div");s.className="start-overlay",s.id="start-overlay",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true");let r=!1,a=!1,c=t;function l(){const g=!!c,v=g?T1(c):null,m=Nh(),p=Np[m]||Np.desktop,_=m!=="desktop",S=gr(),y=S.zoneName||"大安區・民輝公園",P=`(${Number(S.x)||0}, ${Number(S.z)||0})`,E=S.locationLabel||`${y} ${P}`,A=je.title||"實景探險世界",R=je.returningBadge||`${A}・歡迎回來`,M=je.badge||`${A}・3D 實景探索`,x=je.welcomeTitle||`歡迎來到${A}`,T=je.description||`你將從 ${E} 出發，拜訪街坊 NPC、搭大眾運輸跨生活圈探索！`;s.innerHTML=g?`
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${R}</div>
            <div class="start-device-pill ${p.pillCls}">${p.pill}</div>
          </div>
          <h1 class="start-title">要從上次的位置繼續嗎？</h1>
          <p class="start-desc">
            偵測到你上次的探索紀錄！可以直接回到上次停留的位置繼續冒險，或從 ${E} 重新出發。
          </p>
          <div class="start-save-box">
            <div class="start-save-row"><strong>上次所在位置：</strong><span>${(v==null?void 0:v.zoneLabel)||y}</span></div>
            <div class="start-save-row"><strong>空間與座標：</strong><span>${(v==null?void 0:v.floorLabel)||"室外"}・${(v==null?void 0:v.coordsText)||P}</span></div>
            ${v!=null&&v.timeText?`<div class="start-save-row"><strong>紀錄時間：</strong><span>${v.timeText}</span></div>`:""}
          </div>
          ${Up(p,!0)}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-continue-game">
              繼續遊戲（從上次位置開始）
            </button>
            <button type="button" class="start-btn start-btn-secondary" id="btn-restart-game">
              <span>重新開始</span>
              <span class="start-btn-sub">回到 ${E} 起點並重置任務進度</span>
            </button>
          </div>
          <div class="start-version-bar">版本 ${uo.version}</div>
        </div>
      `:`
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${M}</div>
            <div class="start-device-pill ${p.pillCls}">${p.pill}</div>
          </div>
          <h1 class="start-title">${x}</h1>
          <p class="start-desc">
            ${T}${_?" 已自動為你切換橫向全螢幕觸控配置（點擊開始後自動隱藏工具列）：":" 可使用以下鍵盤與滑鼠操作："}
          </p>
          ${Up(p,!1)}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-start-game">
              開始遊戲
            </button>
          </div>
          <div class="start-version-bar">版本 ${uo.version}</div>
        </div>
      `;const N=s.querySelector("#btn-start-game, #btn-continue-game"),U=s.querySelector("#btn-restart-game");async function F(k,z,Y){if(!(a||typeof z!="function")){a=!0,_&&Ym(),po(),s.querySelectorAll("button").forEach(H=>{H.disabled=!0}),k&&(k.dataset.prevText=k.textContent),k&&k.id!=="btn-restart-game"&&(k.textContent="載入場景中...");try{await z(Y),d()}catch(H){console.error("[start-overlay] 啟動遊戲失敗：",H),a=!1,s.querySelectorAll("button").forEach(q=>{q.disabled=!1}),k!=null&&k.dataset.prevText&&(k.textContent=k.dataset.prevText)}}}g?(N==null||N.addEventListener("click",()=>F(N,i,c)),U==null||U.addEventListener("click",()=>F(U,o))):N==null||N.addEventListener("click",()=>F(N,n))}function u(g){if(!(!r||a)&&Nh()==="desktop"&&g.code==="Enter"){g.preventDefault(),g.stopPropagation();const v=s.querySelector("#btn-start-game, #btn-continue-game");v==null||v.click()}}function f(g=void 0){g!==void 0&&(c=g),a=!1,l(),!s.parentElement&&e&&e.appendChild(s),s.style.display="flex",r||(r=!0,window.addEventListener("keydown",u,!0))}function d(){po(),r=!1,a=!1,s.style.display="none",window.removeEventListener("keydown",u,!0)}function h(){d(),s.remove()}return f(t),{show:f,hide:d,destroy:h,isOpen:()=>r}}const CE=document.getElementById("app");zx(CE);eM();d1(Cn());OT();BT();d2();const P2=new Set;for(const e of Ke)if(Array.isArray(e.replacesOsmIds))for(const t of e.replacesOsmIds)P2.add(t);zM(xe);xe.build(P2);g1();W0();FT();i4();JT();ud();vE();x1();Jm(r1(),Cn());m2();u2(Cn());f2(B0());u1(({theme:e,effectiveNpcStyle:t,postProcessEnabled:n})=>{d1(e),m2(),u2(e),f2(t),Jm(n,e),Km(e)});const ic=new B,la=new B,ca=new B;function I2(e,t){const n=o4(t);n&&(e.x=Math.max(n.minX,Math.min(n.maxX,e.x)),e.z=Math.max(n.minZ,Math.min(n.maxZ,e.z)),e.y=Math.max(n.minY,Math.min(n.maxY,e.y)))}function L2(e,t,n){const{yaw:i,pitch:o,distance:s}=C.camera;if(C.currentRoom==="world"&&o<0){const c=Math.max(3.2,Math.cos(o)*Math.min(s,8.2)),l=Math.max(e.y+.65,e.y+1.05+Math.sin(o)*1.35),u=Math.max(5.5,s*.95),f=Math.tan(-o)*u;n.set(e.x,e.y+1.05+f,e.z),t.set(e.x+Math.sin(i)*c,l,e.z+Math.cos(i)*c);return}const r=Math.cos(o)*s,a=Math.sin(o)*s;n.set(e.x,e.y+1.05,e.z),t.set(e.x+Math.sin(i)*r,e.y+1.05+a,e.z+Math.cos(i)*r),I2(t,e.y)}function br(){L2(C.player,la,ca),en.position.copy(la),ic.copy(ca),en.lookAt(ic)}function N2(){C.currentRoom!=="world"&&bo(),Zn(),C.camera.override=null,C.camera.pitch=-.54,C.camera.distance=8}async function cr(e,t,n={}){C.currentRoom!=="world"&&bo(),Zn(),C.camera.override=null,typeof xe.ensureZonesNear=="function"&&await xe.ensureZonesNear(e,t),C.player.x=e,C.player.z=t,C.player.y=bc(e,t,0),C.player.vy=0,C.player.grounded=!0,n.transitionLabel&&(Sn==null||Sn.showTransition(n.transitionLabel)),br(),Zi(!0)}async function U2(e){var n;const t=await((n=xe.loadZoneForTeleport)==null?void 0:n.call(xe,e));return t?(await cr(t.spawn[0],t.spawn[1],{transitionLabel:`探索區域｜${t.name}`}),!0):!1}function md(e,t){C.camera.override={pos:[...e],target:[...t]}}function D2(){const e=C.player,t=3.2;md([e.x+Math.sin(e.yaw)*t,e.y+1.15,e.z+Math.cos(e.yaw)*t],[e.x,e.y+.78,e.z])}function Pc(){const e=Ra();C.camera.override=null,C.camera.yaw=Number(e.yaw)||0,C.camera.pitch=C.currentRoom==="world"?Number.isFinite(Number(e.pitch))?Number(e.pitch):.4:.24,C.camera.distance=C.currentRoom==="world"?Number.isFinite(Number(e.distance))?Number(e.distance):13.5:5.2}function gd(e){C.showGrid=typeof e=="boolean"?e:!C.showGrid,j1(C.showGrid)}function vd(){Qm(U1());const e=Ve.domElement.toDataURL("image/png"),t=document.createElement("a");t.href=e,t.download=`${MM()}-${Date.now()}.png`,t.click()}function Zi(e=!1){if(!C.gameStarted)return!1;const t=C.currentRoom!=="world"?So(C.currentRoom):null,n=t?Mc(t,C.player.y):1;return M1({player:{x:C.player.x,y:C.player.y,z:C.player.z,yaw:C.player.yaw,modelId:C.playerModelId},currentRoom:C.currentRoom,currentFloor:n,currentZone:C.currentZone,camera:{yaw:C.camera.yaw,pitch:C.camera.pitch,distance:C.camera.distance}},{force:e})}async function _d(){var s;C.currentRoom!=="world"&&bo(),Zn(),C.camera.override=null;const e=gr(),t=Number(e.x)||0,n=Number(e.z)||0,i=Number.isFinite(Number(e.yaw))?Number(e.yaw):Math.PI,o=((s=je.player)==null?void 0:s.defaultModelId)||"default-hero";C.playerModelId!==o&&Ca(o),typeof xe.ensureZonesNear=="function"&&await xe.ensureZonesNear(t,n),e.roomId&&e.roomId!=="world"&&So(e.roomId)?sr(e.roomId,{targetFloor:e.floor||1}):(C.player.x=t,C.player.z=n,C.player.y=bc(t,n,Number(e.y)||0),C.player.yaw=i,C.player.vy=0,C.player.grounded=!0,C.currentZone=K0(t,n)||e.zoneName||C.currentZone),Pc(),M2(C.player.x,C.player.z),C.gameStarted=!0,Zi(!0),br(),Sn==null||Sn.showTransition(`歡迎來到${je.title}｜${C.currentZone||e.zoneName||""}`)}async function O2(){w1(),_2(),await _d()}async function PE(e){var c,l,u,f,d,h,g;Zn(),(c=e==null?void 0:e.player)!=null&&c.modelId&&Ca(e.player.modelId);const t=gr(),n=Number.isFinite(Number((l=e==null?void 0:e.player)==null?void 0:l.x))?Number(e.player.x):Number(t.x)||0,i=Number.isFinite(Number((u=e==null?void 0:e.player)==null?void 0:u.z))?Number(e.player.z):Number(t.z)||0,o=A1(n,i),s=o.x,r=o.z;typeof xe.ensureZonesNear=="function"&&await xe.ensureZonesNear(s,r),e!=null&&e.currentRoom&&e.currentRoom!=="world"&&So(e.currentRoom)?sr(e.currentRoom,{targetFloor:e.currentFloor||1}):(C.currentRoom!=="world"&&bo(),C.player.x=s,C.player.z=r,C.player.y=bc(s,r,0),C.player.yaw=Number.isFinite(Number((f=e==null?void 0:e.player)==null?void 0:f.yaw))?Number(e.player.yaw):Number(t.yaw??Math.PI),C.player.vy=0,C.player.grounded=!0,C.currentZone=K0(s,r));const a=Ra();C.camera.override=null,C.camera.yaw=Number.isFinite(Number((d=e==null?void 0:e.camera)==null?void 0:d.yaw))?Number(e.camera.yaw):Number(a.yaw||0),C.camera.pitch=Number.isFinite(Number((h=e==null?void 0:e.camera)==null?void 0:h.pitch))?Number(e.camera.pitch):C.currentRoom==="world"?Number(a.pitch??.4):.24,C.camera.distance=Number.isFinite(Number((g=e==null?void 0:e.camera)==null?void 0:g.distance))?Number(e.camera.distance):C.currentRoom==="world"?Number(a.distance??13.5):5.2,M2(C.player.x,C.player.z),C.gameStarted=!0,Zi(!0),br(),Sn==null||Sn.showTransition(`歡迎回來｜${(e==null?void 0:e.currentZone)||C.currentZone||"繼續探索"}`)}let F2=!1;const Xu=new yx,IE=new ao(new B(0,1,0),0),$u=new mt,Hr=new B,Sn=AE({onTeleport:cr,onTeleportZone:U2,onCameraView:md,onResetCamera:Pc,onLookAtSky:N2,onToggleGrid:()=>gd(),onCapture:vd,onSelectPlayerModel:e=>{Ca(e),Zi(!0)},onFocusPlayer:D2,onTriggerInteraction:pd,onSelectChoice:hd,onCloseDialog:Zn,onExitRoom:bo,onOpenMrtMenu:()=>Tc(null,{openDialog:Rc,closeDialog:Zn,teleport:cr}),onPlaceProp:F1,onUndoProp:Q0,onClearProps:z1,onExportProps:()=>B1(),onSetTimeMode:e=>v1(e),onSetWeatherMode:e=>_1(e),onRefreshWeather:()=>W0(),onGetAtmosphereStatus:b1,onGetLoadedZoneIds:()=>{var e;return((e=xe.getLoadedZoneIds)==null?void 0:e.call(xe))||[]},onTogglePickBuilding:e=>{F2=e,Ve.domElement.style.cursor=e?"crosshair":"default",e?Sn.showPickedBuilding(null):(Zl(null),Sn.hidePickedBuilding())},onOpenStartOverlay:()=>{Zi(!0),C.gameStarted=!1,Zn(),LE.show(vc())}}),LE=RE(document.getElementById("hud"),{existingSave:vc(),onStartNew:_d,onContinue:PE,onRestart:O2});sE({teleport:cr,showTransition:e=>Sn.showTransition(e)});n4(e=>{if(Sn.showTransition(e),br(),C.gameStarted){if(C.currentRoom!=="world"){const t=So(C.currentRoom);qi("enter_room",{roomId:C.currentRoom,floor:Mc(t,C.player.y)})}Zi(!0)}});typeof window<"u"&&(window.addEventListener("beforeunload",()=>Zi(!0)),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Zi(!0)}));let z2=0,B2=0;Ve.domElement.addEventListener("pointerdown",e=>{z2=e.clientX,B2=e.clientY});Ve.domElement.addEventListener("click",e=>{if(!F2||C.currentRoom!=="world"||Math.hypot(e.clientX-z2,e.clientY-B2)>6)return;const t=Ve.domElement.getBoundingClientRect(),n=Vm(),i=Math.max(1,n?t.height:t.width),o=Math.max(1,n?t.width:t.height),{dx:s,dy:r}=Xm(e.clientX,e.clientY,t);$u.x=s/(i/2),$u.y=-(r/(o/2)),Xu.setFromCamera($u,en);let a=J1(Xu.ray),c=null;!a&&Xu.ray.intersectPlane(IE,Hr)&&(c={x:Math.round(Hr.x*100)/100,z:Math.round(Hr.z*100)/100},a=Q1(Hr.x,Hr.z)),Sn.showPickedBuilding(a,c)});EM(Ve.domElement,{onToggleGrid:()=>gd(),onResetCamera:Pc,onCapture:vd,onInteract:pd,onSelectChoice:hd,onEscape:Zn});br();window.__world={get pos(){return{x:C.player.x,y:C.player.y,z:C.player.z}},get currentRoom(){return C.currentRoom},teleport:cr,teleportZone:U2,getLoadedZones:()=>{var e;return((e=xe.getLoadedZoneIds)==null?void 0:e.call(xe))||[]},enterRoom:sr,switchRoomFloor:a4,exitRoom:bo,openFloorSelectorDialog:x2,openMrtTransferDialog:e=>Tc(e,{openDialog:Rc,closeDialog:Zn,teleport:cr}),selectDialogChoice:hd,placeRoomProp:F1,undoRoomProp:Q0,clearRoomProps:z1,exportRoomPropsSnippet:B1,pickOsmBuilding:Q1,rayPickOsmBuilding:J1,setCameraView:md,focusPlayer:D2,lookAtSky:N2,resetCamera:Pc,setTimeMode:v1,setWeatherMode:_1,refreshLiveWeather:W0,getAtmosphereStatus:b1,setGrid:gd,capturePng:vd,triggerInteraction:pd,setPlayerModel:Ca,playerModels:li,scene:xe,objects:Ke,saveStore:RM,quests:nE,getRelocatedNpcs:gE,startNewGame:_d,restartGame:O2,setTheme:a1,getTheme:Cn,setNpcStyle:l1,setPostProcess:c1,gameConfig:je,version:uo,state:C};let p0=performance.now(),Yu=0,qu=0;function k2(e){var o,s,r,a;requestAnimationFrame(k2);const t=Math.min(.05,(e-p0)/1e3);if(p0=e,QT(t),C.currentRoom==="world"){(o=xe.update)==null||o.call(xe,t),(s=xe.updateStreaming)==null||s.call(xe,C.player.x,C.player.z),kM(t);const c=$h(t,C.player.x,C.player.z,!0);(r=xe.setNightFactor)==null||r.call(xe,(c==null?void 0:c.nightFactor)??0),Ap((c==null?void 0:c.envBrightness)??1)}else $h(t,C.player.x,C.player.z,!1),Ap(1),LT(t,C.currentRoom),J0(C.player.y);if(aE(),C.currentZone=K0(C.player.x,C.player.z),C.gameStarted&&(Yu+=t,Yu>=1.5&&(Yu=0,Zi(!1)),qu+=t,qu>=.4)){qu=0;const c=C.currentRoom==="world"&&((a=Y0(C.player.x,C.player.z,40))==null?void 0:a.id)||null;qi("position",{x:C.player.x,z:C.player.z,zoneId:c,zoneName:C.currentZone})}if(C.camera.override){const{pos:c,target:l}=C.camera.override;la.set(c[0],c[1],c[2]),ca.set(l[0],l[1],l[2])}else L2(C.player,la,ca);const n=Math.min(1,t*10);en.position.lerp(la,n),C.camera.override||I2(en.position,C.player.y),ic.lerp(ca,n),en.lookAt(ic);const i=C.currentRoom==="world"&&!C.camera.override?50+(C.player.sprintBlend||0)*7.5:50;Math.abs(en.fov-i)>.04&&(en.fov+=(i-en.fov)*Math.min(1,t*8),en.updateProjectionMatrix()),Sn.update(),Qm(U1())}var Wp;(Wp=xe.ensureZonesNear)==null||Wp.call(xe,C.player.x,C.player.z).finally(()=>{br(),p0=performance.now(),requestAnimationFrame(k2)});
