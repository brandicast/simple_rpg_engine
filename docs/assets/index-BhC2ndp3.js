(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const G0="170",Dg=0,Xd=1,Ug=2,Am=1,Cm=2,Oi=3,Po=0,Wt=1,zn=2,Zi=0,Js=1,Yl=2,$d=3,Yd=4,Og=5,es=100,Fg=101,zg=102,Bg=103,kg=104,Gg=200,Hg=201,Vg=202,Wg=203,vf=204,yf=205,Xg=206,$g=207,Yg=208,qg=209,Zg=210,jg=211,Kg=212,Jg=213,Qg=214,_f=0,Sf=1,bf=2,ar=3,xf=4,Mf=5,wf=6,Tf=7,Rm=0,ev=1,tv=2,Eo=0,Pm=1,Lm=2,Im=3,H0=4,nv=5,Nm=6,Dm=7,Um=300,lr=301,cr=302,Ef=303,Af=304,Sc=306,Ta=1e3,ss=1001,Cf=1002,Xn=1003,iv=1004,$a=1005,Vn=1006,Qc=1007,So=1008,Ji=1009,Om=1010,Fm=1011,Ea=1012,V0=1013,ms=1014,Hi=1015,ji=1016,W0=1017,X0=1018,ur=1020,zm=35902,Bm=1021,km=1022,ei=1023,Gm=1024,Hm=1025,Qs=1026,fr=1027,Vm=1028,$0=1029,Wm=1030,Y0=1031,q0=1033,Ol=33776,Fl=33777,zl=33778,Bl=33779,Rf=35840,Pf=35841,Lf=35842,If=35843,Nf=36196,Df=37492,Uf=37496,Of=37808,Ff=37809,zf=37810,Bf=37811,kf=37812,Gf=37813,Hf=37814,Vf=37815,Wf=37816,Xf=37817,$f=37818,Yf=37819,qf=37820,Zf=37821,kl=36492,jf=36494,Kf=36495,Xm=36283,Jf=36284,Qf=36285,e0=36286,ov=3200,sv=3201,$m=0,rv=1,vo="",qt="srgb",xr="srgb-linear",bc="linear",Mt="srgb",Ms=7680,qd=519,av=512,lv=513,cv=514,Ym=515,uv=516,fv=517,dv=518,hv=519,Zd=35044,jd="300 es",Vi=2e3,ql=2001;class Mr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const s=o.indexOf(n);s!==-1&&o.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gl=Math.PI/180,t0=180/Math.PI;function wr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function fn(t,e,n){return Math.max(e,Math.min(n,t))}function pv(t,e){return(t%e+e)%e}function eu(t,e,n){return(1-n)*t+n*e}function Br(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class ge{constructor(e=0,n=0){ge.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6],this.y=o[1]*n+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),o=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*o+e.x,this.y=s*o+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,n,i,o,s,r,a,c,l){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,o,s,r,a,c,l)}set(e,n,i,o,s,r,a,c,l){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=n,u[4]=s,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,o=n.elements,s=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=o[0],m=o[3],p=o[6],y=o[1],S=o[4],_=o[7],R=o[2],w=o[5],T=o[8];return s[0]=r*v+a*y+c*R,s[3]=r*m+a*S+c*w,s[6]=r*p+a*_+c*T,s[1]=l*v+u*y+f*R,s[4]=l*m+u*S+f*w,s[7]=l*p+u*_+f*T,s[2]=d*v+h*y+g*R,s[5]=d*m+h*S+g*w,s[8]=d*p+h*_+g*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return n*r*u-n*a*l-i*s*u+i*a*c+o*s*l-o*r*c}invert(){const e=this.elements,n=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*r-a*l,d=a*c-u*s,h=l*s-r*c,g=n*f+i*d+o*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(o*l-u*i)*v,e[2]=(a*i-o*r)*v,e[3]=d*v,e[4]=(u*n-o*c)*v,e[5]=(o*s-a*n)*v,e[6]=h*v,e[7]=(i*c-l*n)*v,e[8]=(r*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,o,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*r+l*a)+r+e,-o*l,o*c,-o*(-l*r+c*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(tu.makeScale(e,n)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,n){return this.premultiply(tu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let o=0;o<9;o++)if(n[o]!==i[o])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const tu=new lt;function qm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function mv(){const t=Zl("canvas");return t.style.display="block",t}const Kd={};function na(t){t in Kd||(Kd[t]=!0,console.warn(t))}function gv(t,e,n){return new Promise(function(i,o){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function vv(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yv(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gt={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Mt&&(t.r=Ki(t.r),t.g=Ki(t.g),t.b=Ki(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Mt&&(t.r=er(t.r),t.g=er(t.g),t.b=er(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===vo?bc:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ki(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function er(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const Jd=[.64,.33,.3,.6,.15,.06],Qd=[.2126,.7152,.0722],eh=[.3127,.329],th=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[xr]:{primaries:Jd,whitePoint:eh,transfer:bc,toXYZ:th,fromXYZ:nh,luminanceCoefficients:Qd,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:Jd,whitePoint:eh,transfer:Mt,toXYZ:th,fromXYZ:nh,luminanceCoefficients:Qd,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});let ws;class _v{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ws===void 0&&(ws=Zl("canvas")),ws.width=e.width,ws.height=e.height;const i=ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ws}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Ki(s[r]/255)*255;return i.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ki(n[i]/255)*255):n[i]=Ki(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sv=0;class Zm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(nu(o[r].image)):s.push(nu(o[r]))}else s=nu(o);i.url=s}return n||(e.images[this.uuid]=i),i}}function nu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?_v.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bv=0;class Sn extends Mr{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=ss,o=ss,s=Vn,r=So,a=ei,c=Ji,l=Sn.DEFAULT_ANISOTROPY,u=vo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=wr(),this.name="",this.source=new Zm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ta:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Cf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ta:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Cf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Um;Sn.DEFAULT_ANISOTROPY=1;class Bt{constructor(e=0,n=0,i=0,o=1){Bt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,o){return this.x=e,this.y=n,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,o,s;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(l+1)/2,_=(h+1)/2,R=(p+1)/2,w=(u+d)/4,T=(f+v)/4,C=(g+m)/4;return S>_&&S>R?S<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(S),o=w/i,s=T/i):_>R?_<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),i=w/o,s=C/o):R<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(R),i=T/s,o=C/s),this.set(i,o,s,n),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xv extends Mr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Bt(0,0,e,n),this.scissorTest=!1,this.viewport=new Bt(0,0,e,n);const o={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Sn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Zm(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends xv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class jm extends Sn{constructor(e=null,n=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:o},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mv extends Sn{constructor(e=null,n=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:o},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oa{constructor(e=0,n=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=o}static slerpFlat(e,n,i,o,s,r,a){let c=i[o+0],l=i[o+1],u=i[o+2],f=i[o+3];const d=s[r+0],h=s[r+1],g=s[r+2],v=s[r+3];if(a===0){e[n+0]=c,e[n+1]=l,e[n+2]=u,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=h,e[n+2]=g,e[n+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a;const p=c*d+l*h+u*g+f*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const _=a*y;if(c=c*m+d*_,l=l*m+h*_,u=u*m+g*_,f=f*m+v*_,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[n]=c,e[n+1]=l,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,o,s,r){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],f=s[r],d=s[r+1],h=s[r+2],g=s[r+3];return e[n]=a*g+u*f+c*h-l*d,e[n+1]=c*g+u*d+l*f-a*h,e[n+2]=l*g+u*h+a*d-c*f,e[n+3]=u*g-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,o){return this._x=e,this._y=n,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),f=a(s/2),d=c(i/2),h=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],o=n[4],s=n[8],r=n[1],a=n[5],c=n[9],l=n[2],u=n[6],f=n[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(r-o)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(o+r)/h,this._z=(s+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-l)/h,this._x=(o+r)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(r-o)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,n/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,o=e._y,s=e._z,r=e._w,a=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+r*a+o*l-s*c,this._y=o*u+r*c+s*a-i*l,this._z=s*u+r*l+i*c-o*a,this._w=r*u-i*a-o*c-s*l,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*e._w+i*e._x+o*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-n;return this._w=h*r+n*this._w,this._x=h*i+n*this._x,this._y=h*o+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-n)*u)/l,d=Math.sin(n*u)/l;return this._w=r*f+this._w*d,this._x=i*f+this._x*d,this._y=o*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,n=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ih.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*o,this.y=s[1]*n+s[4]*i+s[7]*o,this.z=s[2]*n+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,o=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,o=this.z,s=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*o-a*i),u=2*(a*n-s*o),f=2*(s*i-r*n);return this.x=n+c*l+r*f-a*u,this.y=i+c*u+a*l-s*f,this.z=o+c*f+s*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*o,this.y=s[1]*n+s[5]*i+s[9]*o,this.z=s[2]*n+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,o=e.y,s=e.z,r=n.x,a=n.y,c=n.z;return this.x=o*c-s*a,this.y=s*r-i*c,this.z=i*a-o*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return n*n+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const o=Math.sin(n)*e;return this.x=o*Math.sin(i),this.y=Math.cos(n)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const iu=new F,ih=new Oa;class Tr{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ri):ri.fromBufferAttribute(s,r),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),qa.subVectors(this.max,kr),Ts.subVectors(e.a,kr),Es.subVectors(e.b,kr),As.subVectors(e.c,kr),so.subVectors(Es,Ts),ro.subVectors(As,Es),Oo.subVectors(Ts,As);let n=[0,-so.z,so.y,0,-ro.z,ro.y,0,-Oo.z,Oo.y,so.z,0,-so.x,ro.z,0,-ro.x,Oo.z,0,-Oo.x,-so.y,so.x,0,-ro.y,ro.x,0,-Oo.y,Oo.x,0];return!ou(n,Ts,Es,As,qa)||(n=[1,0,0,0,1,0,0,0,1],!ou(n,Ts,Es,As,qa))?!1:(Za.crossVectors(so,ro),n=[Za.x,Za.y,Za.z],ou(n,Ts,Es,As,qa))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ri=[new F,new F,new F,new F,new F,new F,new F,new F],ri=new F,Ya=new Tr,Ts=new F,Es=new F,As=new F,so=new F,ro=new F,Oo=new F,kr=new F,qa=new F,Za=new F,Fo=new F;function ou(t,e,n,i,o){for(let s=0,r=t.length-3;s<=r;s+=3){Fo.fromArray(t,s);const a=o.x*Math.abs(Fo.x)+o.y*Math.abs(Fo.y)+o.z*Math.abs(Fo.z),c=e.dot(Fo),l=n.dot(Fo),u=i.dot(Fo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const wv=new Tr,Gr=new F,su=new F;class Fa{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):wv.setFromPoints(e).getCenter(i);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const n=Gr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),o=(i-this.radius)*.5;this.center.addScaledVector(Gr,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(su)),this.expandByPoint(Gr.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new F,ru=new F,ja=new F,ao=new F,au=new F,Ka=new F,lu=new F;class xc{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Pi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,n),Pi.distanceToSquared(e))}distanceSqToSegment(e,n,i,o){ru.copy(e).add(n).multiplyScalar(.5),ja.copy(n).sub(e).normalize(),ao.copy(this.origin).sub(ru);const s=e.distanceTo(n)*.5,r=-this.direction.dot(ja),a=ao.dot(this.direction),c=-ao.dot(ja),l=ao.lengthSq(),u=Math.abs(1-r*r);let f,d,h,g;if(u>0)if(f=r*c-a,d=r*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){const v=1/u;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-r*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(r*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=r>0?-s:s,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(ru).addScaledVector(ja,d),h}intersectSphere(e,n){Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),o=Pi.dot(Pi)-i*i,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,o,s,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,o=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,o=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,n)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,n,i,o,s){au.subVectors(n,e),Ka.subVectors(i,e),lu.crossVectors(au,Ka);let r=this.direction.dot(lu),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ao.subVectors(this.origin,e);const c=a*this.direction.dot(Ka.crossVectors(ao,Ka));if(c<0)return null;const l=a*this.direction.dot(au.cross(ao));if(l<0||c+l>r)return null;const u=-a*ao.dot(lu);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m)}set(e,n,i,o,s,r,a,c,l,u,f,d,h,g,v,m){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,o=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),r=1/Cs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*o,n[1]=i[1]*o,n[2]=i[2]*o,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,o=e.y,s=e.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=r*u,h=r*f,g=a*u,v=a*f;n[0]=c*u,n[4]=-c*f,n[8]=l,n[1]=h+g*l,n[5]=d-v*l,n[9]=-a*c,n[2]=v-d*l,n[6]=g+h*l,n[10]=r*c}else if(e.order==="YXZ"){const d=c*u,h=c*f,g=l*u,v=l*f;n[0]=d+v*a,n[4]=g*a-h,n[8]=r*l,n[1]=r*f,n[5]=r*u,n[9]=-a,n[2]=h*a-g,n[6]=v+d*a,n[10]=r*c}else if(e.order==="ZXY"){const d=c*u,h=c*f,g=l*u,v=l*f;n[0]=d-v*a,n[4]=-r*f,n[8]=g+h*a,n[1]=h+g*a,n[5]=r*u,n[9]=v-d*a,n[2]=-r*l,n[6]=a,n[10]=r*c}else if(e.order==="ZYX"){const d=r*u,h=r*f,g=a*u,v=a*f;n[0]=c*u,n[4]=g*l-h,n[8]=d*l+v,n[1]=c*f,n[5]=v*l+d,n[9]=h*l-g,n[2]=-l,n[6]=a*c,n[10]=r*c}else if(e.order==="YZX"){const d=r*c,h=r*l,g=a*c,v=a*l;n[0]=c*u,n[4]=v-d*f,n[8]=g*f+h,n[1]=f,n[5]=r*u,n[9]=-a*u,n[2]=-l*u,n[6]=h*f+g,n[10]=d-v*f}else if(e.order==="XZY"){const d=r*c,h=r*l,g=a*c,v=a*l;n[0]=c*u,n[4]=-f,n[8]=l*u,n[1]=d*f+v,n[5]=r*u,n[9]=h*f-g,n[2]=g*f-h,n[6]=a*u,n[10]=v*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tv,e,Ev)}lookAt(e,n,i){const o=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),lo.crossVectors(i,Bn),lo.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),lo.crossVectors(i,Bn)),lo.normalize(),Ja.crossVectors(Bn,lo),o[0]=lo.x,o[4]=Ja.x,o[8]=Bn.x,o[1]=lo.y,o[5]=Ja.y,o[9]=Bn.y,o[2]=lo.z,o[6]=Ja.z,o[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,o=n.elements,s=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],S=i[7],_=i[11],R=i[15],w=o[0],T=o[4],C=o[8],M=o[12],x=o[1],E=o[5],N=o[9],U=o[13],z=o[2],B=o[6],I=o[10],V=o[14],H=o[3],j=o[7],$=o[11],Q=o[15];return s[0]=r*w+a*x+c*z+l*H,s[4]=r*T+a*E+c*B+l*j,s[8]=r*C+a*N+c*I+l*$,s[12]=r*M+a*U+c*V+l*Q,s[1]=u*w+f*x+d*z+h*H,s[5]=u*T+f*E+d*B+h*j,s[9]=u*C+f*N+d*I+h*$,s[13]=u*M+f*U+d*V+h*Q,s[2]=g*w+v*x+m*z+p*H,s[6]=g*T+v*E+m*B+p*j,s[10]=g*C+v*N+m*I+p*$,s[14]=g*M+v*U+m*V+p*Q,s[3]=y*w+S*x+_*z+R*H,s[7]=y*T+S*E+_*B+R*j,s[11]=y*C+S*N+_*I+R*$,s[15]=y*M+S*U+_*V+R*Q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],o=e[8],s=e[12],r=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*f-o*l*f-s*a*d+i*l*d+o*a*h-i*c*h)+v*(+n*c*h-n*l*d+s*r*d-o*r*h+o*l*u-s*c*u)+m*(+n*l*f-n*a*h-s*r*f+i*r*h+s*a*u-i*l*u)+p*(-o*a*u-n*c*f+n*a*d+o*r*f-i*r*d+i*c*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,S=g*d*l-u*m*l-g*c*h+r*m*h+u*c*p-r*d*p,_=u*v*l-g*f*l+g*a*h-r*v*h-u*a*p+r*f*p,R=g*f*c-u*v*c-g*a*d+r*v*d+u*a*m-r*f*m,w=n*y+i*S+o*_+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=y*T,e[1]=(v*d*s-f*m*s-v*o*h+i*m*h+f*o*p-i*d*p)*T,e[2]=(a*m*s-v*c*s+v*o*l-i*m*l-a*o*p+i*c*p)*T,e[3]=(f*c*s-a*d*s-f*o*l+i*d*l+a*o*h-i*c*h)*T,e[4]=S*T,e[5]=(u*m*s-g*d*s+g*o*h-n*m*h-u*o*p+n*d*p)*T,e[6]=(g*c*s-r*m*s-g*o*l+n*m*l+r*o*p-n*c*p)*T,e[7]=(r*d*s-u*c*s+u*o*l-n*d*l-r*o*h+n*c*h)*T,e[8]=_*T,e[9]=(g*f*s-u*v*s-g*i*h+n*v*h+u*i*p-n*f*p)*T,e[10]=(r*v*s-g*a*s+g*i*l-n*v*l-r*i*p+n*a*p)*T,e[11]=(u*a*s-r*f*s-u*i*l+n*f*l+r*i*h-n*a*h)*T,e[12]=R*T,e[13]=(u*v*o-g*f*o+g*i*d-n*v*d-u*i*m+n*f*m)*T,e[14]=(g*a*o-r*v*o-g*i*c+n*v*c+r*i*m-n*a*m)*T,e[15]=(r*f*o-u*a*o+u*i*c-n*f*c-r*i*d+n*a*d)*T,this}scale(e){const n=this.elements,i=e.x,o=e.y,s=e.z;return n[0]*=i,n[4]*=o,n[8]*=s,n[1]*=i,n[5]*=o,n[9]*=s,n[2]*=i,n[6]*=o,n[10]*=s,n[3]*=i,n[7]*=o,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,o))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),o=Math.sin(n),s=1-i,r=e.x,a=e.y,c=e.z,l=s*r,u=s*a;return this.set(l*r+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*r,0,l*c-o*a,u*c+o*r,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,o,s,r){return this.set(1,i,s,0,e,1,r,0,n,o,1,0,0,0,0,1),this}compose(e,n,i){const o=this.elements,s=n._x,r=n._y,a=n._z,c=n._w,l=s+s,u=r+r,f=a+a,d=s*l,h=s*u,g=s*f,v=r*u,m=r*f,p=a*f,y=c*l,S=c*u,_=c*f,R=i.x,w=i.y,T=i.z;return o[0]=(1-(v+p))*R,o[1]=(h+_)*R,o[2]=(g-S)*R,o[3]=0,o[4]=(h-_)*w,o[5]=(1-(d+p))*w,o[6]=(m+y)*w,o[7]=0,o[8]=(g+S)*T,o[9]=(m-y)*T,o[10]=(1-(d+v))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,i){const o=this.elements;let s=Cs.set(o[0],o[1],o[2]).length();const r=Cs.set(o[4],o[5],o[6]).length(),a=Cs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],ai.copy(this);const l=1/s,u=1/r,f=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,n.setFromRotationMatrix(ai),i.x=s,i.y=r,i.z=a,this}makePerspective(e,n,i,o,s,r,a=Vi){const c=this.elements,l=2*s/(n-e),u=2*s/(i-o),f=(n+e)/(n-e),d=(i+o)/(i-o);let h,g;if(a===Vi)h=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===ql)h=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,o,s,r,a=Vi){const c=this.elements,l=1/(n-e),u=1/(i-o),f=1/(r-s),d=(n+e)*l,h=(i+o)*u;let g,v;if(a===Vi)g=(r+s)*f,v=-2*f;else if(a===ql)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let o=0;o<16;o++)if(n[o]!==i[o])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Cs=new F,ai=new xt,Tv=new F(0,0,0),Ev=new F(1,1,1),lo=new F,Ja=new F,Bn=new F,oh=new xt,sh=new Oa;class Qi{constructor(e=0,n=0,i=0,o=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,o=this._order){return this._x=e,this._y=n,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],c=o[1],l=o[5],u=o[9],f=o[2],d=o[6],h=o[10];switch(n){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Z0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Av=0;const rh=new F,Rs=new Oa,Li=new xt,Qa=new F,Hr=new F,Cv=new F,Rv=new Oa,ah=new F(1,0,0),lh=new F(0,1,0),ch=new F(0,0,1),uh={type:"added"},Pv={type:"removed"},Ps={type:"childadded",child:null},cu={type:"childremoved",child:null};class Zt extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new F,n=new Qi,i=new Oa,o=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new xt},normalMatrix:{value:new lt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Z0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,n){return rh.copy(e).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Qa.copy(e):Qa.set(e,n,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Hr,Qa,this.up):Li.lookAt(Qa,Hr,this.up),this.quaternion.setFromRotationMatrix(Li),o&&(Li.extractRotation(o.matrixWorld),Rs.setFromRotationMatrix(Li),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Pv),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Rv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,o=n.length;i<o;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(e.animations,c))}}if(n){const a=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),f=r(e.shapes),d=r(e.skeletons),h=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=o,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new F,Ii=new F,uu=new F,Ni=new F,Ls=new F,Is=new F,fh=new F,fu=new F,du=new F,hu=new F,pu=new Bt,mu=new Bt,gu=new Bt;class Jn{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,o){o.subVectors(i,n),li.subVectors(e,n),o.cross(li);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,n,i,o,s){li.subVectors(o,n),Ii.subVectors(i,n),uu.subVectors(e,n);const r=li.dot(li),a=li.dot(Ii),c=li.dot(uu),l=Ii.dot(Ii),u=Ii.dot(uu),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(l*c-a*u)*d,g=(r*u-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(e,n,i,o){return this.getBarycoord(e,n,i,o,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,n,i,o,s,r,a,c){return this.getBarycoord(e,n,i,o,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ni.x),c.addScaledVector(r,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,n,i,o,s,r){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(pu,s.x),r.addScaledVector(mu,s.y),r.addScaledVector(gu,s.z),r}static isFrontFacing(e,n,i,o){return li.subVectors(i,n),Ii.subVectors(e,n),li.cross(Ii).dot(o)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,o){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,i,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),li.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Jn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,o,s){return Jn.getInterpolation(e,this.a,this.b,this.c,n,i,o,s)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,o=this.b,s=this.c;let r,a;Ls.subVectors(o,i),Is.subVectors(s,i),fu.subVectors(e,i);const c=Ls.dot(fu),l=Is.dot(fu);if(c<=0&&l<=0)return n.copy(i);du.subVectors(e,o);const u=Ls.dot(du),f=Is.dot(du);if(u>=0&&f<=u)return n.copy(o);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),n.copy(i).addScaledVector(Ls,r);hu.subVectors(e,s);const h=Ls.dot(hu),g=Is.dot(hu);if(g>=0&&h<=g)return n.copy(s);const v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(Is,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return fh.subVectors(s,o),a=(f-u)/(f-u+(h-g)),n.copy(o).addScaledVector(fh,a);const p=1/(m+v+d);return r=v*p,a=d*p,n.copy(i).addScaledVector(Ls,r).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},co={h:0,s:0,l:0},el={h:0,s:0,l:0};function vu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class be{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,o=gt.workingColorSpace){return this.r=e,this.g=n,this.b=i,gt.toWorkingColorSpace(this,o),this}setHSL(e,n,i,o=gt.workingColorSpace){if(e=pv(e,1),n=fn(n,0,1),i=fn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=vu(r,s,e+1/3),this.g=vu(r,s,e),this.b=vu(r,s,e-1/3)}return gt.toWorkingColorSpace(this,o),this}setStyle(e,n=qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qt){const i=Km[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return gt.fromWorkingColorSpace(mn.copy(this),e),Math.round(fn(mn.r*255,0,255))*65536+Math.round(fn(mn.g*255,0,255))*256+Math.round(fn(mn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=gt.workingColorSpace){gt.fromWorkingColorSpace(mn.copy(this),n);const i=mn.r,o=mn.g,s=mn.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case i:c=(o-s)/f+(o<s?6:0);break;case o:c=(s-i)/f+2;break;case s:c=(i-o)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,n=gt.workingColorSpace){return gt.fromWorkingColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=qt){gt.fromWorkingColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,o=mn.b;return e!==qt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,n,i){return this.getHSL(co),this.setHSL(co.h+e,co.s+n,co.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(co),e.getHSL(el);const i=eu(co.h,el.h,n),o=eu(co.s,el.s,n),s=eu(co.l,el.l,n);return this.setHSL(i,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,o=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*o,this.g=s[1]*n+s[4]*i+s[7]*o,this.b=s[2]*n+s[5]*i+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new be;be.NAMES=Km;let Lv=0;class eo extends Mr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=wr(),this.name="",this.blending=Js,this.side=Po,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=yf,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(i.blending=this.blending),this.side!==Po&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vf&&(i.blendSrc=this.blendSrc),this.blendDst!==yf&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(n){const s=o(e.textures),r=o(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const o=n.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends eo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new F,tl=new ge;class bn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=n.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)tl.fromBufferAttribute(this,n),tl.applyMatrix3(e),this.setXY(n,tl.x,tl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix3(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyMatrix4(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.applyNormalMatrix(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)$t.fromBufferAttribute(this,n),$t.transformDirection(e),this.setXYZ(n,$t.x,$t.y,$t.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Br(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Br(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Br(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Br(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Br(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,o){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array),o=Ln(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,n,i,o,s){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),i=Ln(i,this.array),o=Ln(o,this.array),s=Ln(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zd&&(e.usage=this.usage),e}}class Jm extends bn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Qm extends bn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class je extends bn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let Iv=0;const qn=new xt,yu=new Zt,Ns=new F,kn=new Tr,Vr=new Tr,tn=new F;class pt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qm(e)?Qm:Jm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,i){return qn.makeTranslation(e,n,i),this.applyMatrix4(qn),this}scale(e,n,i){return qn.makeScale(e,n,i),this.applyMatrix4(qn),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(i,3))}else{for(let i=0,o=n.count;i<o;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,o=n.length;i<o;i++){const s=n[i];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const a=n[s];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(kn.min,Vr.min),kn.expandByPoint(tn),tn.addVectors(kn.max,Vr.max),kn.expandByPoint(tn)):(kn.expandByPoint(Vr.min),kn.expandByPoint(Vr.max))}kn.getCenter(i);let o=0;for(let s=0,r=e.count;s<r;s++)tn.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(tn));if(n)for(let s=0,r=n.length;s<r;s++){const a=n[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(e,l),tn.add(Ns)),o=Math.max(o,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,o=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new F,c[C]=new F;const l=new F,u=new F,f=new F,d=new ge,h=new ge,g=new ge,v=new F,m=new F;function p(C,M,x){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,M),f.fromBufferAttribute(i,x),d.fromBufferAttribute(s,C),h.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),u.sub(l),f.sub(l),h.sub(d),g.sub(d);const E=1/(h.x*g.y-g.x*h.y);isFinite(E)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(E),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(E),a[C].add(v),a[M].add(v),a[x].add(v),c[C].add(m),c[M].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){const x=y[C],E=x.start,N=x.count;for(let U=E,z=E+N;U<z;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new F,_=new F,R=new F,w=new F;function T(C){R.fromBufferAttribute(o,C),w.copy(R);const M=a[C];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(w,M);const E=_.dot(c[C])<0?-1:1;r.setXYZW(C,S.x,S.y,S.z,E)}for(let C=0,M=y.length;C<M;++C){const x=y[C],E=x.start,N=x.count;for(let U=E,z=E+N;U<z;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const o=new F,s=new F,r=new F,a=new F,c=new F,l=new F,u=new F,f=new F;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);o.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,m),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=n.count;d<h;d+=3)o.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),r.fromBufferAttribute(n,d+2),u.subVectors(r,s),f.subVectors(o,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new bn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new pt,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=e(c,i);n.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=e(d,i);c.push(h)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const o={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(o[c]=u,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const o=e.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(n))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(n));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,u=r.length;l<u;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dh=new xt,zo=new xc,nl=new Fa,hh=new F,il=new F,ol=new F,sl=new F,_u=new F,rl=new F,ph=new F,al=new F;class ve extends Zt{constructor(e=new pt,n=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){rl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(_u.fromBufferAttribute(f,e),r?rl.addScaledVector(_u,u):rl.addScaledVector(_u.sub(n),u))}n.add(rl)}return n}raycast(e,n){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),zo.copy(e.ray).recast(e.near),!(nl.containsPoint(zo.origin)===!1&&(zo.intersectSphere(nl,hh)===null||zo.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(dh.copy(s).invert(),zo.copy(e.ray).applyMatrix4(dh),!(i.boundingBox!==null&&zo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,zo)))}_computeIntersections(e,n,i){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let _=y,R=S;_<R;_+=3){const w=a.getX(_),T=a.getX(_+1),C=a.getX(_+2);o=ll(this,p,e,i,l,u,f,w,T,C),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=m.materialIndex,n.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);o=ll(this,r,e,i,l,u,f,y,S,_),o&&(o.faceIndex=Math.floor(m/3),n.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let _=y,R=S;_<R;_+=3){const w=_,T=_+1,C=_+2;o=ll(this,p,e,i,l,u,f,w,T,C),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=m.materialIndex,n.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const y=m,S=m+1,_=m+2;o=ll(this,r,e,i,l,u,f,y,S,_),o&&(o.faceIndex=Math.floor(m/3),n.push(o))}}}}function Nv(t,e,n,i,o,s,r,a){let c;if(e.side===Wt?c=i.intersectTriangle(r,s,o,!0,a):c=i.intersectTriangle(o,s,r,e.side===Po,a),c===null)return null;al.copy(a),al.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(al);return l<n.near||l>n.far?null:{distance:l,point:al.clone(),object:t}}function ll(t,e,n,i,o,s,r,a,c,l){t.getVertexPosition(a,il),t.getVertexPosition(c,ol),t.getVertexPosition(l,sl);const u=Nv(t,e,n,i,il,ol,sl,ph);if(u){const f=new F;Jn.getBarycoord(ph,il,ol,sl,f),o&&(u.uv=Jn.getInterpolatedAttribute(o,a,c,l,f,new ge)),s&&(u.uv1=Jn.getInterpolatedAttribute(s,a,c,l,f,new ge)),r&&(u.normal=Jn.getInterpolatedAttribute(r,a,c,l,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new F,materialIndex:0};Jn.getNormal(il,ol,sl,d.normal),u.face=d,u.barycoord=f}return u}class nt extends pt{constructor(e=1,n=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,n,e,r,s,0),g("z","y","x",1,-1,i,n,-e,r,s,1),g("x","z","y",1,1,e,i,n,o,r,2),g("x","z","y",1,-1,e,i,-n,o,r,3),g("x","y","z",1,-1,e,n,i,o,s,4),g("x","y","z",-1,-1,e,n,-i,o,s,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function g(v,m,p,y,S,_,R,w,T,C,M){const x=_/T,E=R/C,N=_/2,U=R/2,z=w/2,B=T+1,I=C+1;let V=0,H=0;const j=new F;for(let $=0;$<I;$++){const Q=$*E-U;for(let ue=0;ue<B;ue++){const ye=ue*x-N;j[v]=ye*y,j[m]=Q*S,j[p]=z,l.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=w>0?1:-1,u.push(j.x,j.y,j.z),f.push(ue/T),f.push(1-$/C),V+=1}}for(let $=0;$<C;$++)for(let Q=0;Q<T;Q++){const ue=d+Q+B*$,ye=d+Q+B*($+1),G=d+(Q+1)+B*($+1),J=d+(Q+1)+B*$;c.push(ue,ye,J),c.push(ye,G,J),H+=6}a.addGroup(h,H,M),h+=H,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function dr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const o=t[n][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=o.clone():Array.isArray(o)?e[n][i]=o.slice():e[n][i]=o}}return e}function wn(t){const e={};for(let n=0;n<t.length;n++){const i=dr(t[n]);for(const o in i)e[o]=i[o]}return e}function Dv(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function e1(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Aa={clone:dr,merge:wn};var Uv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends eo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uv,this.fragmentShader=Ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Dv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?n.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[o]={type:"m4",value:r.toArray()}:n.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class t1 extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const uo=new F,mh=new ge,gh=new ge;class Kn extends t1{constructor(e=50,n=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=t0*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return t0*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){uo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uo.x,uo.y).multiplyScalar(-e/uo.z),uo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(uo.x,uo.y).multiplyScalar(-e/uo.z)}getViewSize(e,n){return this.getViewBounds(e,mh,gh),n.subVectors(gh,mh)}setViewOffset(e,n,i,o,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*n,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*o/c,n-=r.offsetY*i/l,o*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ds=-90,Us=1;class Fv extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Kn(Ds,Us,e,n);o.layers=this.layers,this.add(o);const s=new Kn(Ds,Us,e,n);s.layers=this.layers,this.add(s);const r=new Kn(Ds,Us,e,n);r.layers=this.layers,this.add(r);const a=new Kn(Ds,Us,e,n);a.layers=this.layers,this.add(a);const c=new Kn(Ds,Us,e,n);c.layers=this.layers,this.add(c);const l=new Kn(Ds,Us,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,o,s,r,a,c]=n;for(const l of n)this.remove(l);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(n,s),e.setRenderTarget(i,1,o),e.render(n,r),e.setRenderTarget(i,2,o),e.render(n,a),e.setRenderTarget(i,3,o),e.render(n,c),e.setRenderTarget(i,4,o),e.render(n,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,o),e.render(n,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class n1 extends Sn{constructor(e,n,i,o,s,r,a,c,l,u){e=e!==void 0?e:[],n=n!==void 0?n:lr,super(e,n,i,o,s,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zv extends gi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new n1(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Vn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new nt(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Zi});s.uniforms.tEquirect.value=n;const r=new ve(o,s),a=n.minFilter;return n.minFilter===So&&(n.minFilter=Vn),new Fv(1,10,this).update(e,r),n.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,n,i,o){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,o);e.setRenderTarget(s)}}const Su=new F,Bv=new F,kv=new lt;class mo{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,o){return this.normal.set(e,n,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const o=Su.subVectors(i,n).cross(Bv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Su),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||kv.getNormalMatrix(e),o=this.coplanarPoint(Su).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bo=new Fa,cl=new F;class j0{constructor(e=new mo,n=new mo,i=new mo,o=new mo,s=new mo,r=new mo){this.planes=[e,n,i,o,s,r]}set(e,n,i,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Vi){const i=this.planes,o=e.elements,s=o[0],r=o[1],a=o[2],c=o[3],l=o[4],u=o[5],f=o[6],d=o[7],h=o[8],g=o[9],v=o[10],m=o[11],p=o[12],y=o[13],S=o[14],_=o[15];if(i[0].setComponents(c-s,d-l,m-h,_-p).normalize(),i[1].setComponents(c+s,d+l,m+h,_+p).normalize(),i[2].setComponents(c+r,d+u,m+g,_+y).normalize(),i[3].setComponents(c-r,d-u,m-g,_-y).normalize(),i[4].setComponents(c-a,d-f,m-v,_-S).normalize(),n===Vi)i[5].setComponents(c+a,d+f,m+v,_+S).normalize();else if(n===ql)i[5].setComponents(a,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bo)}intersectsSprite(e){return Bo.center.set(0,0,0),Bo.radius=.7071067811865476,Bo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bo)}intersectsSphere(e){const n=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const o=n[i];if(cl.x=o.normal.x>0?e.max.x:e.min.x,cl.y=o.normal.y>0?e.max.y:e.min.y,cl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function i1(){let t=null,e=!1,n=null,i=null;function o(s,r){n(s,r),i=t.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(o),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Gv(t){const e=new WeakMap;function n(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=t.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=t.SHORT;else if(l instanceof Uint32Array)h=t.UNSIGNED_INT;else if(l instanceof Int32Array)h=t.INT;else if(l instanceof Int8Array)h=t.BYTE;else if(l instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(t.bindBuffer(l,a),f.length===0)t.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const v=f[h];t.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(t.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:s,update:r}}class za extends pt{constructor(e=1,n=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:o};const s=e/2,r=n/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,f=e/a,d=n/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*d-r;for(let S=0;S<l;S++){const _=S*f-s;g.push(_,-y,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const S=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;h.push(S,_,w),h.push(_,R,w)}this.setIndex(h),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.width,e.height,e.widthSegments,e.heightSegments)}}var Hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vv=`#ifdef USE_ALPHAHASH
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
#endif`,Wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ey=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ny=`#ifdef USE_BUMPMAP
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fy=`#define PI 3.141592653589793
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
} // validated`,dy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ry=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ny=`uniform bool receiveShadow;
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
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,By=`PhysicalMaterial material;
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
#endif`,ky=`struct PhysicalMaterial {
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
}`,Gy=`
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,Jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#include <common>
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#define LAMBERT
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
}`,oS=`#define LAMBERT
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
}`,sS=`#define MATCAP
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
}`,rS=`#define MATCAP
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
}`,aS=`#define NORMAL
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
}`,lS=`#define NORMAL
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
}`,cS=`#define PHONG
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
}`,uS=`#define PHONG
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
}`,fS=`#define STANDARD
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
}`,dS=`#define STANDARD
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
}`,hS=`#define TOON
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
}`,pS=`#define TOON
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
}`,mS=`uniform float size;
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
}`,gS=`uniform vec3 diffuse;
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
}`,vS=`#include <common>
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
}`,yS=`uniform vec3 color;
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
}`,_S=`uniform float rotation;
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
}`,SS=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Hv,alphahash_pars_fragment:Vv,alphamap_fragment:Wv,alphamap_pars_fragment:Xv,alphatest_fragment:$v,alphatest_pars_fragment:Yv,aomap_fragment:qv,aomap_pars_fragment:Zv,batching_pars_vertex:jv,batching_vertex:Kv,begin_vertex:Jv,beginnormal_vertex:Qv,bsdfs:ey,iridescence_fragment:ty,bumpmap_pars_fragment:ny,clipping_planes_fragment:iy,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:ay,color_pars_fragment:ly,color_pars_vertex:cy,color_vertex:uy,common:fy,cube_uv_reflection_fragment:dy,defaultnormal_vertex:hy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:vy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:Sy,envmap_common_pars_fragment:by,envmap_pars_fragment:xy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Dy,envmap_vertex:wy,fog_vertex:Ty,fog_pars_vertex:Ey,fog_fragment:Ay,fog_pars_fragment:Cy,gradientmap_pars_fragment:Ry,lightmap_pars_fragment:Py,lights_lambert_fragment:Ly,lights_lambert_pars_fragment:Iy,lights_pars_begin:Ny,lights_toon_fragment:Uy,lights_toon_pars_fragment:Oy,lights_phong_fragment:Fy,lights_phong_pars_fragment:zy,lights_physical_fragment:By,lights_physical_pars_fragment:ky,lights_fragment_begin:Gy,lights_fragment_maps:Hy,lights_fragment_end:Vy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Yy,map_fragment:qy,map_pars_fragment:Zy,map_particle_fragment:jy,map_particle_pars_fragment:Ky,metalnessmap_fragment:Jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:e_,morphcolor_vertex:t_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:o_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:a_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:v_,project_vertex:y_,dithering_fragment:__,dithering_pars_fragment:S_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:w_,shadowmap_vertex:T_,shadowmask_pars_fragment:E_,skinbase_vertex:A_,skinning_pars_vertex:C_,skinning_vertex:R_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:I_,tonemapping_fragment:N_,tonemapping_pars_fragment:D_,transmission_fragment:U_,transmission_pars_fragment:O_,uv_pars_fragment:F_,uv_pars_vertex:z_,uv_vertex:B_,worldpos_vertex:k_,background_vert:G_,background_frag:H_,backgroundCube_vert:V_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:$_,depth_vert:Y_,depth_frag:q_,distanceRGBA_vert:Z_,distanceRGBA_frag:j_,equirect_vert:K_,equirect_frag:J_,linedashed_vert:Q_,linedashed_frag:eS,meshbasic_vert:tS,meshbasic_frag:nS,meshlambert_vert:iS,meshlambert_frag:oS,meshmatcap_vert:sS,meshmatcap_frag:rS,meshnormal_vert:aS,meshnormal_frag:lS,meshphong_vert:cS,meshphong_frag:uS,meshphysical_vert:fS,meshphysical_frag:dS,meshtoon_vert:hS,meshtoon_frag:pS,points_vert:mS,points_frag:gS,shadow_vert:vS,shadow_frag:yS,sprite_vert:_S,sprite_frag:SS},Fe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},bi={basic:{uniforms:wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:wn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:wn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:wn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new be(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:wn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:wn([Fe.points,Fe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:wn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:wn([Fe.common,Fe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:wn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:wn([Fe.sprite,Fe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:wn([Fe.common,Fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:wn([Fe.lights,Fe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};bi.physical={uniforms:wn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const ul={r:0,b:0,g:0},ko=new Qi,bS=new xt;function xS(t,e,n,i,o,s,r){const a=new be(0);let c=s===!0?0:1,l,u,f=null,d=0,h=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?n:e).get(S)),S}function v(y){let S=!1;const _=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),S=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(y,S){const _=g(S);_&&(_.isCubeTexture||_.mapping===Sc)?(u===void 0&&(u=new ve(new nt(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:dr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),ko.copy(S.backgroundRotation),ko.x*=-1,ko.y*=-1,ko.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ko.y*=-1,ko.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bS.makeRotationFromEuler(ko)),u.material.toneMapped=gt.getTransfer(_.colorSpace)!==Mt,(f!==_||d!==_.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,h=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ve(new za(2,2),new yn({name:"BackgroundMaterial",uniforms:dr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Po,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(ul,e1(t)),i.buffers.color.setClear(ul.r,ul.g,ul.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function MS(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},o=d(null);let s=o,r=!1;function a(x,E,N,U,z){let B=!1;const I=f(U,N,E);s!==I&&(s=I,l(s.object)),B=h(x,U,N,z),B&&g(x,U,N,z),z!==null&&e.update(z,t.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(x,E,N,U),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return t.createVertexArray()}function l(x){return t.bindVertexArray(x)}function u(x){return t.deleteVertexArray(x)}function f(x,E,N){const U=N.wireframe===!0;let z=i[x.id];z===void 0&&(z={},i[x.id]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let I=B[U];return I===void 0&&(I=d(c()),B[U]=I),I}function d(x){const E=[],N=[],U=[];for(let z=0;z<n;z++)E[z]=0,N[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:U,object:x,attributes:{},index:null}}function h(x,E,N,U){const z=s.attributes,B=E.attributes;let I=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){const $=z[H];let Q=B[H];if(Q===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;I++}return s.attributesNum!==I||s.index!==U}function g(x,E,N,U){const z={},B=E.attributes;let I=0;const V=N.getAttributes();for(const H in V)if(V[H].location>=0){let $=B[H];$===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&($=x.instanceColor));const Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),z[H]=Q,I++}s.attributes=z,s.attributesNum=I,s.index=U}function v(){const x=s.newAttributes;for(let E=0,N=x.length;E<N;E++)x[E]=0}function m(x){p(x,0)}function p(x,E){const N=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;N[x]=1,U[x]===0&&(t.enableVertexAttribArray(x),U[x]=1),z[x]!==E&&(t.vertexAttribDivisor(x,E),z[x]=E)}function y(){const x=s.newAttributes,E=s.enabledAttributes;for(let N=0,U=E.length;N<U;N++)E[N]!==x[N]&&(t.disableVertexAttribArray(N),E[N]=0)}function S(x,E,N,U,z,B,I){I===!0?t.vertexAttribIPointer(x,E,N,z,B):t.vertexAttribPointer(x,E,N,U,z,B)}function _(x,E,N,U){v();const z=U.attributes,B=N.getAttributes(),I=E.defaultAttributeValues;for(const V in B){const H=B[V];if(H.location>=0){let j=z[V];if(j===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const $=j.normalized,Q=j.itemSize,ue=e.get(j);if(ue===void 0)continue;const ye=ue.buffer,G=ue.type,J=ue.bytesPerElement,fe=G===t.INT||G===t.UNSIGNED_INT||j.gpuType===V0;if(j.isInterleavedBufferAttribute){const ee=j.data,_e=ee.stride,we=j.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<H.locationSize;Ae++)p(H.location+Ae,ee.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)m(H.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,ye);for(let Ae=0;Ae<H.locationSize;Ae++)S(H.location+Ae,Q/H.locationSize,G,$,_e*J,(we+Q/H.locationSize*Ae)*J,fe)}else{if(j.isInstancedBufferAttribute){for(let ee=0;ee<H.locationSize;ee++)p(H.location+ee,j.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ee=0;ee<H.locationSize;ee++)m(H.location+ee);t.bindBuffer(t.ARRAY_BUFFER,ye);for(let ee=0;ee<H.locationSize;ee++)S(H.location+ee,Q/H.locationSize,G,$,Q*J,Q/H.locationSize*ee*J,fe)}}else if(I!==void 0){const $=I[V];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(H.location,$);break;case 3:t.vertexAttrib3fv(H.location,$);break;case 4:t.vertexAttrib4fv(H.location,$);break;default:t.vertexAttrib1fv(H.location,$)}}}}y()}function R(){C();for(const x in i){const E=i[x];for(const N in E){const U=E[N];for(const z in U)u(U[z].object),delete U[z];delete E[N]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const E=i[x.id];for(const N in E){const U=E[N];for(const z in U)u(U[z].object),delete U[z];delete E[N]}delete i[x.id]}function T(x){for(const E in i){const N=i[E];if(N[x.id]===void 0)continue;const U=N[x.id];for(const z in U)u(U[z].object),delete U[z];delete N[x.id]}}function C(){M(),r=!0,s!==o&&(s=o,l(s.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function wS(t,e,n){let i;function o(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function r(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];n.update(h,i,1)}function c(l,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];n.update(g,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function TS(t,e,n,i){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(T){return!(T!==ei&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ji&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!C)}function c(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function ES(t){const e=this;let n=null,i=0,o=!1,s=!1;const r=new mo,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||o;return o=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=t.get(f);if(!o||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:i,S=y*4;let _=p.clippingState||null;c.value=_,_=u(g,d,S,h);for(let R=0;R!==S;++R)_[R]=n[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=h;S!==v;++S,_+=4)r.copy(f[S]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function AS(t){let e=new WeakMap;function n(r,a){return a===Ef?r.mapping=lr:a===Af&&(r.mapping=cr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ef||a===Af)if(e.has(r)){const c=e.get(r).texture;return n(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new zv(c.height);return l.fromEquirectangularTexture(t,r),e.set(r,l),r.addEventListener("dispose",o),n(l.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class K0 extends t1{constructor(e=-1,n=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=o+n,c=o-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const qs=4,vh=[.125,.215,.35,.446,.526,.582],ts=20,bu=new K0,yh=new be;let xu=null,Mu=0,wu=0,Tu=!1;const jo=(1+Math.sqrt(5))/2,Os=1/jo,_h=[new F(-jo,Os,0),new F(jo,Os,0),new F(-Os,0,jo),new F(Os,0,jo),new F(0,jo,-Os),new F(0,jo,Os),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Sh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,o=100){xu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,o,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,Mu,wu),this._renderer.xr.enabled=Tu,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ji,format:ei,colorSpace:xr,depthBuffer:!1},o=bh(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CS(s)),this._blurMaterial=RS(s,e,n)}return o}_compileMaterial(e){const n=new ve(this._lodPlanes[0],e);this._renderer.compile(n,bu)}_sceneToCubeUV(e,n,i,o){const a=new Kn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(yh),u.toneMapping=Eo,u.autoClear=!1;const h=new dn({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new ve(new nt,h);let v=!1;const m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,v=!0):(h.color.copy(yh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;fl(o,y*S,p>2?S:0,S,S),u.setRenderTarget(o),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,o=e.mapping===lr||e.mapping===cr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;fl(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(r,bu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_h[(o-s-1)%_h.length];this._blur(e,s-1,s,r,a)}n.autoClear=i}_blur(e,n,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,n,i,o,"latitudinal",s),this._halfBlur(r,e,i,i,o,"longitudinal",s)}_halfBlur(e,n,i,o,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ve(this._lodPlanes[o],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*ts-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):ts;m>ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);const p=[];let y=0;for(let T=0;T<ts;++T){const C=T/v,M=Math.exp(-C*C/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const _=this._sizeLods[o],R=3*_*(o>S-qs?o-S+qs:0),w=4*(this._cubeSize-_);fl(n,R,w,3*_,2*_),c.setRenderTarget(n),c.render(f,bu)}}function CS(t){const e=[],n=[],i=[];let o=t;const s=t-qs+1+vh.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);n.push(a);let c=1/a;r>t-qs?c=vh[r-t+qs-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*h),S=new Float32Array(m*g*h),_=new Float32Array(p*g*h);for(let w=0;w<h;w++){const T=w%3*2/3-1,C=w>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(M,v*g*w),S.set(d,m*g*w);const x=[w,w,w,w,w,w];_.set(x,p*g*w)}const R=new pt;R.setAttribute("position",new bn(y,v)),R.setAttribute("uv",new bn(S,m)),R.setAttribute("faceIndex",new bn(_,p)),e.push(R),o>qs&&o--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function bh(t,e,n){const i=new gi(t,e,n);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fl(t,e,n,i,o){t.viewport.set(e,n,i,o),t.scissor.set(e,n,i,o)}function RS(t,e,n){const i=new Float32Array(ts),o=new F(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:J0(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function xh(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:J0(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Mh(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:J0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function J0(){return`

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
	`}function PS(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ef||c===Af,u=c===lr||c===cr;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Sh(t)),f=l?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&o(h)?(n===null&&(n=new Sh(t)),f=l?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function LS(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(i)}return e[i]=o,o}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const o=n(i);return o===null&&na("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function IS(t,e,n,i){const o={},s=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",r),delete o[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return o[d.id]===!0||(d.addEventListener("dispose",r),o[d.id]=!0,n.memory.geometries++),d}function c(f){const d=f.attributes;for(const g in d)e.update(d[g],t.ARRAY_BUFFER);const h=f.morphAttributes;for(const g in h){const v=h[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],t.ARRAY_BUFFER)}}function l(f){const d=[],h=f.index,g=f.attributes.position;let v=0;if(h!==null){const y=h.array;v=h.version;for(let S=0,_=y.length;S<_;S+=3){const R=y[S+0],w=y[S+1],T=y[S+2];d.push(R,w,w,T,T,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const R=S+0,w=S+1,T=S+2;d.push(R,w,w,T,T,R)}}else return;const m=new(qm(d)?Qm:Jm)(d,1);m.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function NS(t,e,n){let i;function o(d){i=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function c(d,h){t.drawElements(i,h,s,d*r),n.update(h,i,1)}function l(d,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,d*r,g),n.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];n.update(m,i,1)}function f(d,h,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*v[y];n.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function DS(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:i}}function US(t,e,n){const i=new WeakMap,o=new Bt;function s(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*R*4*f),T=new jm(w,_,R,f);T.type=Hi,T.needsUpdate=!0;const C=S*4;for(let x=0;x<f;x++){const E=m[x],N=p[x],U=y[x],z=_*R*4*x;for(let B=0;B<E.count;B++){const I=B*C;h===!0&&(o.fromBufferAttribute(E,B),w[z+I+0]=o.x,w[z+I+1]=o.y,w[z+I+2]=o.z,w[z+I+3]=0),g===!0&&(o.fromBufferAttribute(N,B),w[z+I+4]=o.x,w[z+I+5]=o.y,w[z+I+6]=o.z,w[z+I+7]=0),v===!0&&(o.fromBufferAttribute(U,B),w[z+I+8]=o.x,w[z+I+9]=o.y,w[z+I+10]=o.z,w[z+I+11]=U.itemSize===4?o.w:1)}}d={count:f,texture:T,size:new ge(_,R)},i.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function OS(t,e,n,i){let o=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,f=e.get(c,u);if(o.get(f)!==l&&(e.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==l&&(d.update(),o.set(d,l))}return f}function r(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:r}}class o1 extends Sn{constructor(e,n,i,o,s,r,a,c,l,u=Qs){if(u!==Qs&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Qs&&(i=ms),i===void 0&&u===fr&&(i=ur),super(null,o,s,r,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Xn,this.minFilter=c!==void 0?c:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const s1=new Sn,wh=new o1(1,1),r1=new jm,a1=new Mv,l1=new n1,Th=[],Eh=[],Ah=new Float32Array(16),Ch=new Float32Array(9),Rh=new Float32Array(4);function Er(t,e,n){const i=t[0];if(i<=0||i>0)return t;const o=e*n;let s=Th[o];if(s===void 0&&(s=new Float32Array(o),Th[o]=s),e!==0){i.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=n,t[r].toArray(s,a)}return s}function Kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Mc(t,e){let n=Eh[e];n===void 0&&(n=new Int32Array(e),Eh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function zS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function BS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function kS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function GS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;Rh.set(i),t.uniformMatrix2fv(this.addr,!1,Rh),Jt(n,i)}}function HS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;Ch.set(i),t.uniformMatrix3fv(this.addr,!1,Ch),Jt(n,i)}}function VS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Kt(n,i))return;Ah.set(i),t.uniformMatrix4fv(this.addr,!1,Ah),Jt(n,i)}}function WS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function XS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function $S(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function YS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function qS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function jS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function KS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function JS(t,e,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o);let s;this.type===t.SAMPLER_2D_SHADOW?(wh.compareFunction=Ym,s=wh):s=s1,n.setTexture2D(e||s,o)}function QS(t,e,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),n.setTexture3D(e||a1,o)}function eb(t,e,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),n.setTextureCube(e||l1,o)}function tb(t,e,n){const i=this.cache,o=n.allocateTextureUnit();i[0]!==o&&(t.uniform1i(this.addr,o),i[0]=o),n.setTexture2DArray(e||r1,o)}function nb(t){switch(t){case 5126:return FS;case 35664:return zS;case 35665:return BS;case 35666:return kS;case 35674:return GS;case 35675:return HS;case 35676:return VS;case 5124:case 35670:return WS;case 35667:case 35671:return XS;case 35668:case 35672:return $S;case 35669:case 35673:return YS;case 5125:return qS;case 36294:return ZS;case 36295:return jS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return QS;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}function ib(t,e){t.uniform1fv(this.addr,e)}function ob(t,e){const n=Er(e,this.size,2);t.uniform2fv(this.addr,n)}function sb(t,e){const n=Er(e,this.size,3);t.uniform3fv(this.addr,n)}function rb(t,e){const n=Er(e,this.size,4);t.uniform4fv(this.addr,n)}function ab(t,e){const n=Er(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function lb(t,e){const n=Er(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function cb(t,e){const n=Er(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ub(t,e){t.uniform1iv(this.addr,e)}function fb(t,e){t.uniform2iv(this.addr,e)}function db(t,e){t.uniform3iv(this.addr,e)}function hb(t,e){t.uniform4iv(this.addr,e)}function pb(t,e){t.uniform1uiv(this.addr,e)}function mb(t,e){t.uniform2uiv(this.addr,e)}function gb(t,e){t.uniform3uiv(this.addr,e)}function vb(t,e){t.uniform4uiv(this.addr,e)}function yb(t,e,n){const i=this.cache,o=e.length,s=Mc(n,o);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let r=0;r!==o;++r)n.setTexture2D(e[r]||s1,s[r])}function _b(t,e,n){const i=this.cache,o=e.length,s=Mc(n,o);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let r=0;r!==o;++r)n.setTexture3D(e[r]||a1,s[r])}function Sb(t,e,n){const i=this.cache,o=e.length,s=Mc(n,o);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let r=0;r!==o;++r)n.setTextureCube(e[r]||l1,s[r])}function bb(t,e,n){const i=this.cache,o=e.length,s=Mc(n,o);Kt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let r=0;r!==o;++r)n.setTexture2DArray(e[r]||r1,s[r])}function xb(t){switch(t){case 5126:return ib;case 35664:return ob;case 35665:return sb;case 35666:return rb;case 35674:return ab;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return ub;case 35667:case 35671:return fb;case 35668:case 35672:return db;case 35669:case 35673:return hb;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return bb}}class Mb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=nb(n.type)}}class wb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xb(n.type)}}class Tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,n[a.id],i)}}}const Eu=/(\w+)(\])?(\[|\.)?/g;function Ph(t,e){t.seq.push(e),t.map[e.id]=e}function Eb(t,e,n){const i=t.name,o=i.length;for(Eu.lastIndex=0;;){const s=Eu.exec(i),r=Eu.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===o){Ph(n,l===void 0?new Mb(a,t,e):new wb(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new Tb(a),Ph(n,f)),n=f}}}class Hl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(n,o),r=e.getUniformLocation(n,s.name);Eb(s,r,this)}}setValue(e,n,i,o){const s=this.map[n];s!==void 0&&s.setValue(e,i,o)}setOptional(e,n,i){const o=n[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,n,i,o){for(let s=0,r=n.length;s!==r;++s){const a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,o)}}static seqWithValue(e,n){const i=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in n&&i.push(r)}return i}}function Lh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Ab=37297;let Cb=0;function Rb(t,e){const n=t.split(`
`),i=[],o=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${n[r]}`)}return i.join(`
`)}const Ih=new lt;function Pb(t){gt._getMatrix(Ih,gt.workingColorSpace,t);const e=`mat3( ${Ih.elements.map(n=>n.toFixed(4))} )`;switch(gt.getTransfer(t)){case bc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Nh(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=t.getShaderInfoLog(e).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+Rb(t.getShaderSource(e),r)}else return o}function Lb(t,e){const n=Pb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Ib(t,e){let n;switch(e){case Pm:n="Linear";break;case Lm:n="Reinhard";break;case Im:n="Cineon";break;case H0:n="ACESFilmic";break;case Nm:n="AgX";break;case Dm:n="Neutral";break;case nv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const dl=new F;function Nb(){gt.getLuminanceCoefficients(dl);const t=dl.x.toFixed(4),e=dl.y.toFixed(4),n=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Db(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Ub(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ob(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=t.getActiveAttrib(e,o),r=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:a}}return n}function ia(t){return t!==""}function Dh(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function n0(t){return t.replace(Fb,Bb)}const zb=new Map;function Bb(t,e){let n=ut[e];if(n===void 0){const i=zb.get(e);if(i!==void 0)n=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return n0(n)}const kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(t){return t.replace(kb,Gb)}function Gb(t,e,n,i){let o="";for(let s=parseInt(e);s<parseInt(n);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Fh(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hb(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Am?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Cm?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Vb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wb(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function Xb(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Rm:e="ENVMAP_BLENDING_MULTIPLY";break;case ev:e="ENVMAP_BLENDING_MIX";break;case tv:e="ENVMAP_BLENDING_ADD";break}return e}function $b(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Yb(t,e,n,i){const o=t.getContext(),s=n.defines;let r=n.vertexShader,a=n.fragmentShader;const c=Hb(n),l=Vb(n),u=Wb(n),f=Xb(n),d=$b(n),h=Db(n),g=Ub(s),v=o.createProgram();let m,p,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Fh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[Fh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Eo?"#define TONE_MAPPING":"",n.toneMapping!==Eo?ut.tonemapping_pars_fragment:"",n.toneMapping!==Eo?Ib("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Lb("linearToOutputTexel",n.outputColorSpace),Nb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ia).join(`
`)),r=n0(r),r=Dh(r,n),r=Uh(r,n),a=n0(a),a=Dh(a,n),a=Uh(a,n),r=Oh(r),a=Oh(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+r,_=y+p+a,R=Lh(o,o.VERTEX_SHADER,S),w=Lh(o,o.FRAGMENT_SHADER,_);o.attachShader(v,R),o.attachShader(v,w),n.index0AttributeName!==void 0?o.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function T(E){if(t.debug.checkShaderErrors){const N=o.getProgramInfoLog(v).trim(),U=o.getShaderInfoLog(R).trim(),z=o.getShaderInfoLog(w).trim();let B=!0,I=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,v,R,w);else{const V=Nh(o,R,"vertex"),H=Nh(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+V+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||z==="")&&(I=!1);I&&(E.diagnostics={runnable:B,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:p}})}o.deleteShader(R),o.deleteShader(w),C=new Hl(o,v),M=Ob(o,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=o.getProgramParameter(v,Ab)),x},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let qb=0;class Zb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(n),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new jb(e),n.set(e,i)),i}}class jb{constructor(e){this.id=qb++,this.code=e,this.usedTimes=0}}function Kb(t,e,n,i,o,s,r){const a=new Z0,c=new Zb,l=new Set,u=[],f=o.logarithmicDepthBuffer,d=o.vertexTextures;let h=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,E,N,U){const z=N.fog,B=U.geometry,I=M.isMeshStandardMaterial?N.environment:null,V=(M.isMeshStandardMaterial?n:e).get(M.envMap||I),H=V&&V.mapping===Sc?V.image.height:null,j=g[M.type];M.precision!==null&&(h=o.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=$!==void 0?$.length:0;let ue=0;B.morphAttributes.position!==void 0&&(ue=1),B.morphAttributes.normal!==void 0&&(ue=2),B.morphAttributes.color!==void 0&&(ue=3);let ye,G,J,fe;if(j){const mt=bi[j];ye=mt.vertexShader,G=mt.fragmentShader}else ye=M.vertexShader,G=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),fe=c.getFragmentShaderID(M);const ee=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,Ae=U.isBatchedMesh===!0,Ye=!!M.map,K=!!M.matcap,se=!!V,O=!!M.aoMap,Se=!!M.lightMap,de=!!M.bumpMap,Ce=!!M.normalMap,xe=!!M.displacementMap,Ze=!!M.emissiveMap,Ne=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,Y=M.clearcoat>0,ie=M.dispersion>0,ae=M.iridescence>0,re=M.sheen>0,He=M.transmission>0,Te=A&&!!M.anisotropyMap,Pe=Y&&!!M.clearcoatMap,ot=Y&&!!M.clearcoatNormalMap,Me=Y&&!!M.clearcoatRoughnessMap,Ve=ae&&!!M.iridescenceMap,qe=ae&&!!M.iridescenceThicknessMap,Je=re&&!!M.sheenColorMap,We=re&&!!M.sheenRoughnessMap,st=!!M.specularMap,at=!!M.specularColorMap,_t=!!M.specularIntensityMap,X=He&&!!M.transmissionMap,Ie=He&&!!M.thicknessMap,oe=!!M.gradientMap,ce=!!M.alphaMap,Ue=M.alphaTest>0,De=!!M.alphaHash,rt=!!M.extensions;let Et=Eo;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Et=t.toneMapping);const Qt={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:ye,fragmentShader:G,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Ae,batchingColor:Ae&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?t.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xr,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:K,envMap:se,envMapMode:se&&V.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:Se,bumpMap:de,normalMap:Ce,displacementMap:d&&xe,emissiveMap:Ze,normalMapObjectSpace:Ce&&M.normalMapType===rv,normalMapTangentSpace:Ce&&M.normalMapType===$m,metalnessMap:Ne,roughnessMap:D,anisotropy:A,anisotropyMap:Te,clearcoat:Y,clearcoatMap:Pe,clearcoatNormalMap:ot,clearcoatRoughnessMap:Me,dispersion:ie,iridescence:ae,iridescenceMap:Ve,iridescenceThicknessMap:qe,sheen:re,sheenColorMap:Je,sheenRoughnessMap:We,specularMap:st,specularColorMap:at,specularIntensityMap:_t,transmission:He,transmissionMap:X,thicknessMap:Ie,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Js&&M.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ue,alphaHash:De,combine:M.combine,mapUv:Ye&&v(M.map.channel),aoMapUv:O&&v(M.aoMap.channel),lightMapUv:Se&&v(M.lightMap.channel),bumpMapUv:de&&v(M.bumpMap.channel),normalMapUv:Ce&&v(M.normalMap.channel),displacementMapUv:xe&&v(M.displacementMap.channel),emissiveMapUv:Ze&&v(M.emissiveMap.channel),metalnessMapUv:Ne&&v(M.metalnessMap.channel),roughnessMapUv:D&&v(M.roughnessMap.channel),anisotropyMapUv:Te&&v(M.anisotropyMap.channel),clearcoatMapUv:Pe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(M.sheenRoughnessMap.channel),specularMapUv:st&&v(M.specularMap.channel),specularColorMapUv:at&&v(M.specularColorMap.channel),specularIntensityMapUv:_t&&v(M.specularIntensityMap.channel),transmissionMapUv:X&&v(M.transmissionMap.channel),thicknessMapUv:Ie&&v(M.thicknessMap.channel),alphaMapUv:ce&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ce||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ye||ce),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:Et,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ze&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===Mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zn,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:rt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)x.push(E),x.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(y(x,M),S(x,M),x.push(t.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const x=g[M.type];let E;if(x){const N=bi[x];E=Aa.clone(N.uniforms)}else E=M.uniforms;return E}function R(M,x){let E;for(let N=0,U=u.length;N<U;N++){const z=u[N];if(z.cacheKey===x){E=z,++E.usedTimes;break}}return E===void 0&&(E=new Yb(t,x,M,s),u.push(E)),E}function w(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function T(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:C}}function Jb(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function i(r){t.delete(r)}function o(r,a,c){t.get(r)[a]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:o,dispose:s}}function Qb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function zh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Bh(){const t=[];let e=0;const n=[],i=[],o=[];function s(){e=0,n.length=0,i.length=0,o.length=0}function r(f,d,h,g,v,m){let p=t[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},t[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function a(f,d,h,g,v,m){const p=r(f,d,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?o.push(p):n.push(p)}function c(f,d,h,g,v,m){const p=r(f,d,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?o.unshift(p):n.unshift(p)}function l(f,d){n.length>1&&n.sort(f||Qb),i.length>1&&i.sort(d||zh),o.length>1&&o.sort(d||zh)}function u(){for(let f=e,d=t.length;f<d;f++){const h=t[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:o,init:s,push:a,unshift:c,finish:u,sort:l}}function ex(){let t=new WeakMap;function e(i,o){const s=t.get(i);let r;return s===void 0?(r=new Bh,t.set(i,[r])):o>=s.length?(r=new Bh,s.push(r)):r=s[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function tx(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new be};break;case"SpotLight":n={position:new F,direction:new F,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new be,groundColor:new be};break;case"RectAreaLight":n={color:new be,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function nx(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let ix=0;function ox(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sx(t){const e=new tx,n=nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const o=new F,s=new xt,r=new xt;function a(l){let u=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,y=0,S=0,_=0,R=0,w=0,T=0;l.sort(ox);for(let M=0,x=l.length;M<x;M++){const E=l[M],N=E.color,U=E.intensity,z=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=N.r*U,f+=N.g*U,d+=N.b*U;else if(E.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(E.sh.coefficients[I],U);T++}else if(E.isDirectionalLight){const I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const V=E.shadow,H=n.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.directionalShadow[h]=H,i.directionalShadowMap[h]=B,i.directionalShadowMatrix[h]=E.shadow.matrix,y++}i.directional[h]=I,h++}else if(E.isSpotLight){const I=e.get(E);I.position.setFromMatrixPosition(E.matrixWorld),I.color.copy(N).multiplyScalar(U),I.distance=z,I.coneCos=Math.cos(E.angle),I.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),I.decay=E.decay,i.spot[v]=I;const V=E.shadow;if(E.map&&(i.spotLightMap[R]=E.map,R++,V.updateMatrices(E),E.castShadow&&w++),i.spotLightMatrix[v]=V.matrix,E.castShadow){const H=n.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=B,_++}v++}else if(E.isRectAreaLight){const I=e.get(E);I.color.copy(N).multiplyScalar(U),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=I,m++}else if(E.isPointLight){const I=e.get(E);if(I.color.copy(E.color).multiplyScalar(E.intensity),I.distance=E.distance,I.decay=E.decay,E.castShadow){const V=E.shadow,H=n.get(E);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=E.shadow.matrix,S++}i.point[g]=I,g++}else if(E.isHemisphereLight){const I=e.get(E);I.skyColor.copy(E.color).multiplyScalar(U),I.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[p]=I,p++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,C.directionalLength=h,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=T,i.version=ix++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const S=l[p];if(S.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(m),f++}else if(S.isSpotLight){const _=i.spot[h];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),o.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(m),h++}else if(S.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function kh(t){const e=new sx(t),n=[],i=[];function o(u){l.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function r(u){i.push(u)}function a(){e.setup(n)}function c(u){e.setupView(n,u)}const l={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function rx(t){let e=new WeakMap;function n(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new kh(t),e.set(o,[a])):s>=r.length?(a=new kh(t),r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class ax extends eo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lx extends eo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function fx(t,e,n){let i=new j0;const o=new ge,s=new ge,r=new Bt,a=new ax({depthPacking:sv}),c=new lx,l={},u=n.maxTextureSize,f={[Po]:Wt,[Wt]:Po,[zn]:zn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:cx,fragmentShader:ux}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Am;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=t.getRenderTarget(),x=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Zi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==Oi&&this.type===Oi,z=p===Oi&&this.type!==Oi;for(let B=0,I=w.length;B<I;B++){const V=w[B],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const j=H.getFrameExtents();if(o.multiply(j),s.copy(H.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/j.x),o.x=s.x*j.x,H.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/j.y),o.y=s.y*j.y,H.mapSize.y=s.y)),H.map===null||U===!0||z===!0){const Q=this.type!==Oi?{minFilter:Xn,magFilter:Xn}:{};H.map!==null&&H.map.dispose(),H.map=new gi(o.x,o.y,Q),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();const $=H.getViewportCount();for(let Q=0;Q<$;Q++){const ue=H.getViewport(Q);r.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),N.viewport(r),H.updateMatrices(V,Q),i=H.getFrustum(),_(T,C,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===Oi&&y(H,C),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(M,x,E)};function y(w,T){const C=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gi(o.x,o.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,C,d,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,C,h,v,null)}function S(w,T,C,M){let x=null;const E=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)x=E;else if(x=C.isPointLight===!0?c:a,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=x.uuid,U=T.uuid;let z=l[N];z===void 0&&(z={},l[N]=z);let B=z[U];B===void 0&&(B=x.clone(),z[U]=B,T.addEventListener("dispose",R)),x=B}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Oi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:f[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=t.properties.get(x);N.light=C}return x}function _(w,T,C,M,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Oi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const U=e.update(w),z=w.material;if(Array.isArray(z)){const B=U.groups;for(let I=0,V=B.length;I<V;I++){const H=B[I],j=z[H.materialIndex];if(j&&j.visible){const $=S(w,j,M,x);w.onBeforeShadow(t,w,T,C,U,$,H),t.renderBufferDirect(C,null,U,$,w,H),w.onAfterShadow(t,w,T,C,U,$,H)}}}else if(z.visible){const B=S(w,z,M,x);w.onBeforeShadow(t,w,T,C,U,B,null),t.renderBufferDirect(C,null,U,B,w,null),w.onAfterShadow(t,w,T,C,U,B,null)}}const N=w.children;for(let U=0,z=N.length;U<z;U++)_(N[U],T,C,M,x)}function R(w){w.target.removeEventListener("dispose",R);for(const C in l){const M=l[C],x=w.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const dx={[_f]:Sf,[bf]:wf,[xf]:Tf,[ar]:Mf,[Sf]:_f,[wf]:bf,[Tf]:xf,[Mf]:ar};function hx(t,e){function n(){let X=!1;const Ie=new Bt;let oe=null;const ce=new Bt(0,0,0,0);return{setMask:function(Ue){oe!==Ue&&!X&&(t.colorMask(Ue,Ue,Ue,Ue),oe=Ue)},setLocked:function(Ue){X=Ue},setClear:function(Ue,De,rt,Et,Qt){Qt===!0&&(Ue*=Et,De*=Et,rt*=Et),Ie.set(Ue,De,rt,Et),ce.equals(Ie)===!1&&(t.clearColor(Ue,De,rt,Et),ce.copy(Ie))},reset:function(){X=!1,oe=null,ce.set(-1,0,0,0)}}}function i(){let X=!1,Ie=!1,oe=null,ce=null,Ue=null;return{setReversed:function(De){if(Ie!==De){const rt=e.get("EXT_clip_control");Ie?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT);const Et=Ue;Ue=null,this.setClear(Et)}Ie=De},getReversed:function(){return Ie},setTest:function(De){De?ee(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(De){oe!==De&&!X&&(t.depthMask(De),oe=De)},setFunc:function(De){if(Ie&&(De=dx[De]),ce!==De){switch(De){case _f:t.depthFunc(t.NEVER);break;case Sf:t.depthFunc(t.ALWAYS);break;case bf:t.depthFunc(t.LESS);break;case ar:t.depthFunc(t.LEQUAL);break;case xf:t.depthFunc(t.EQUAL);break;case Mf:t.depthFunc(t.GEQUAL);break;case wf:t.depthFunc(t.GREATER);break;case Tf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=De}},setLocked:function(De){X=De},setClear:function(De){Ue!==De&&(Ie&&(De=1-De),t.clearDepth(De),Ue=De)},reset:function(){X=!1,oe=null,ce=null,Ue=null,Ie=!1}}}function o(){let X=!1,Ie=null,oe=null,ce=null,Ue=null,De=null,rt=null,Et=null,Qt=null;return{setTest:function(mt){X||(mt?ee(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(mt){Ie!==mt&&!X&&(t.stencilMask(mt),Ie=mt)},setFunc:function(mt,Rt,si){(oe!==mt||ce!==Rt||Ue!==si)&&(t.stencilFunc(mt,Rt,si),oe=mt,ce=Rt,Ue=si)},setOp:function(mt,Rt,si){(De!==mt||rt!==Rt||Et!==si)&&(t.stencilOp(mt,Rt,si),De=mt,rt=Rt,Et=si)},setLocked:function(mt){X=mt},setClear:function(mt){Qt!==mt&&(t.clearStencil(mt),Qt=mt)},reset:function(){X=!1,Ie=null,oe=null,ce=null,Ue=null,De=null,rt=null,Et=null,Qt=null}}}const s=new n,r=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,R=null,w=null,T=new be(0,0,0),C=0,M=!1,x=null,E=null,N=null,U=null,z=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,V=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=V>=2);let j=null,$={};const Q=t.getParameter(t.SCISSOR_BOX),ue=t.getParameter(t.VIEWPORT),ye=new Bt().fromArray(Q),G=new Bt().fromArray(ue);function J(X,Ie,oe,ce){const Ue=new Uint8Array(4),De=t.createTexture();t.bindTexture(X,De),t.texParameteri(X,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(X,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let rt=0;rt<oe;rt++)X===t.TEXTURE_3D||X===t.TEXTURE_2D_ARRAY?t.texImage3D(Ie,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,Ue):t.texImage2D(Ie+rt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ue);return De}const fe={};fe[t.TEXTURE_2D]=J(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=J(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=J(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=J(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ee(t.DEPTH_TEST),r.setFunc(ar),de(!1),Ce(Xd),ee(t.CULL_FACE),O(Zi);function ee(X){u[X]!==!0&&(t.enable(X),u[X]=!0)}function _e(X){u[X]!==!1&&(t.disable(X),u[X]=!1)}function we(X,Ie){return f[X]!==Ie?(t.bindFramebuffer(X,Ie),f[X]=Ie,X===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=Ie),X===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ae(X,Ie){let oe=h,ce=!1;if(X){oe=d.get(Ie),oe===void 0&&(oe=[],d.set(Ie,oe));const Ue=X.textures;if(oe.length!==Ue.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let De=0,rt=Ue.length;De<rt;De++)oe[De]=t.COLOR_ATTACHMENT0+De;oe.length=Ue.length,ce=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,ce=!0);ce&&t.drawBuffers(oe)}function Ye(X){return g!==X?(t.useProgram(X),g=X,!0):!1}const K={[es]:t.FUNC_ADD,[Fg]:t.FUNC_SUBTRACT,[zg]:t.FUNC_REVERSE_SUBTRACT};K[Bg]=t.MIN,K[kg]=t.MAX;const se={[Gg]:t.ZERO,[Hg]:t.ONE,[Vg]:t.SRC_COLOR,[vf]:t.SRC_ALPHA,[Zg]:t.SRC_ALPHA_SATURATE,[Yg]:t.DST_COLOR,[Xg]:t.DST_ALPHA,[Wg]:t.ONE_MINUS_SRC_COLOR,[yf]:t.ONE_MINUS_SRC_ALPHA,[qg]:t.ONE_MINUS_DST_COLOR,[$g]:t.ONE_MINUS_DST_ALPHA,[jg]:t.CONSTANT_COLOR,[Kg]:t.ONE_MINUS_CONSTANT_COLOR,[Jg]:t.CONSTANT_ALPHA,[Qg]:t.ONE_MINUS_CONSTANT_ALPHA};function O(X,Ie,oe,ce,Ue,De,rt,Et,Qt,mt){if(X===Zi){v===!0&&(_e(t.BLEND),v=!1);return}if(v===!1&&(ee(t.BLEND),v=!0),X!==Og){if(X!==m||mt!==M){if((p!==es||_!==es)&&(t.blendEquation(t.FUNC_ADD),p=es,_=es),mt)switch(X){case Js:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yl:t.blendFunc(t.ONE,t.ONE);break;case $d:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Yd:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Js:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yl:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case $d:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Yd:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,S=null,R=null,w=null,T.set(0,0,0),C=0,m=X,M=mt}return}Ue=Ue||Ie,De=De||oe,rt=rt||ce,(Ie!==p||Ue!==_)&&(t.blendEquationSeparate(K[Ie],K[Ue]),p=Ie,_=Ue),(oe!==y||ce!==S||De!==R||rt!==w)&&(t.blendFuncSeparate(se[oe],se[ce],se[De],se[rt]),y=oe,S=ce,R=De,w=rt),(Et.equals(T)===!1||Qt!==C)&&(t.blendColor(Et.r,Et.g,Et.b,Qt),T.copy(Et),C=Qt),m=X,M=!1}function Se(X,Ie){X.side===zn?_e(t.CULL_FACE):ee(t.CULL_FACE);let oe=X.side===Wt;Ie&&(oe=!oe),de(oe),X.blending===Js&&X.transparent===!1?O(Zi):O(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);const ce=X.stencilWrite;a.setTest(ce),ce&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ze(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ee(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function de(X){x!==X&&(X?t.frontFace(t.CW):t.frontFace(t.CCW),x=X)}function Ce(X){X!==Dg?(ee(t.CULL_FACE),X!==E&&(X===Xd?t.cullFace(t.BACK):X===Ug?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),E=X}function xe(X){X!==N&&(I&&t.lineWidth(X),N=X)}function Ze(X,Ie,oe){X?(ee(t.POLYGON_OFFSET_FILL),(U!==Ie||z!==oe)&&(t.polygonOffset(Ie,oe),U=Ie,z=oe)):_e(t.POLYGON_OFFSET_FILL)}function Ne(X){X?ee(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function D(X){X===void 0&&(X=t.TEXTURE0+B-1),j!==X&&(t.activeTexture(X),j=X)}function A(X,Ie,oe){oe===void 0&&(j===null?oe=t.TEXTURE0+B-1:oe=j);let ce=$[oe];ce===void 0&&(ce={type:void 0,texture:void 0},$[oe]=ce),(ce.type!==X||ce.texture!==Ie)&&(j!==oe&&(t.activeTexture(oe),j=oe),t.bindTexture(X,Ie||fe[X]),ce.type=X,ce.texture=Ie)}function Y(){const X=$[j];X!==void 0&&X.type!==void 0&&(t.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ie(){try{t.compressedTexImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{t.texSubImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(){try{t.texSubImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{t.texStorage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{t.texStorage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{t.texImage2D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qe(){try{t.texImage3D.apply(t,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(X){ye.equals(X)===!1&&(t.scissor(X.x,X.y,X.z,X.w),ye.copy(X))}function We(X){G.equals(X)===!1&&(t.viewport(X.x,X.y,X.z,X.w),G.copy(X))}function st(X,Ie){let oe=l.get(Ie);oe===void 0&&(oe=new WeakMap,l.set(Ie,oe));let ce=oe.get(X);ce===void 0&&(ce=t.getUniformBlockIndex(Ie,X.name),oe.set(X,ce))}function at(X,Ie){const ce=l.get(Ie).get(X);c.get(Ie)!==ce&&(t.uniformBlockBinding(Ie,ce,X.__bindingPointIndex),c.set(Ie,ce))}function _t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},j=null,$={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,R=null,w=null,T=new be(0,0,0),C=0,M=!1,x=null,E=null,N=null,U=null,z=null,ye.set(0,0,t.canvas.width,t.canvas.height),G.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ee,disable:_e,bindFramebuffer:we,drawBuffers:Ae,useProgram:Ye,setBlending:O,setMaterial:Se,setFlipSided:de,setCullFace:Ce,setLineWidth:xe,setPolygonOffset:Ze,setScissorTest:Ne,activeTexture:D,bindTexture:A,unbindTexture:Y,compressedTexImage2D:ie,compressedTexImage3D:ae,texImage2D:Ve,texImage3D:qe,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:ot,texStorage3D:Me,texSubImage2D:re,texSubImage3D:He,compressedTexSubImage2D:Te,compressedTexSubImage3D:Pe,scissor:Je,viewport:We,reset:_t}}function Gh(t,e,n,i){const o=px(i);switch(n){case Bm:return t*e;case Gm:return t*e;case Hm:return t*e*2;case Vm:return t*e/o.components*o.byteLength;case $0:return t*e/o.components*o.byteLength;case Wm:return t*e*2/o.components*o.byteLength;case Y0:return t*e*2/o.components*o.byteLength;case km:return t*e*3/o.components*o.byteLength;case ei:return t*e*4/o.components*o.byteLength;case q0:return t*e*4/o.components*o.byteLength;case Ol:case Fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zl:case Bl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pf:case If:return Math.max(t,16)*Math.max(e,8)/4;case Rf:case Lf:return Math.max(t,8)*Math.max(e,8)/2;case Nf:case Df:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Of:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ff:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case zf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case kf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Vf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Wf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case $f:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Yf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case qf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case kl:case jf:case Kf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xm:case Jf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Qf:case e0:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function px(t){switch(t){case Ji:case Om:return{byteLength:1,components:1};case Ea:case Fm:case ji:return{byteLength:2,components:1};case W0:case X0:return{byteLength:2,components:4};case ms:case V0:case Hi:return{byteLength:4,components:1};case zm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function mx(t,e,n,i,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return h?new OffscreenCanvas(D,A):Zl("canvas")}function v(D,A,Y){let ie=1;const ae=Ne(D);if((ae.width>Y||ae.height>Y)&&(ie=Y/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const re=Math.floor(ie*ae.width),He=Math.floor(ie*ae.height);f===void 0&&(f=g(re,He));const Te=A?g(re,He):f;return Te.width=re,Te.height=He,Te.getContext("2d").drawImage(D,0,0,re,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+re+"x"+He+")."),Te}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){t.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(D,A,Y,ie,ae=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re=A;if(A===t.RED&&(Y===t.FLOAT&&(re=t.R32F),Y===t.HALF_FLOAT&&(re=t.R16F),Y===t.UNSIGNED_BYTE&&(re=t.R8)),A===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.R8UI),Y===t.UNSIGNED_SHORT&&(re=t.R16UI),Y===t.UNSIGNED_INT&&(re=t.R32UI),Y===t.BYTE&&(re=t.R8I),Y===t.SHORT&&(re=t.R16I),Y===t.INT&&(re=t.R32I)),A===t.RG&&(Y===t.FLOAT&&(re=t.RG32F),Y===t.HALF_FLOAT&&(re=t.RG16F),Y===t.UNSIGNED_BYTE&&(re=t.RG8)),A===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RG8UI),Y===t.UNSIGNED_SHORT&&(re=t.RG16UI),Y===t.UNSIGNED_INT&&(re=t.RG32UI),Y===t.BYTE&&(re=t.RG8I),Y===t.SHORT&&(re=t.RG16I),Y===t.INT&&(re=t.RG32I)),A===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(re=t.RGB16UI),Y===t.UNSIGNED_INT&&(re=t.RGB32UI),Y===t.BYTE&&(re=t.RGB8I),Y===t.SHORT&&(re=t.RGB16I),Y===t.INT&&(re=t.RGB32I)),A===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),Y===t.UNSIGNED_INT&&(re=t.RGBA32UI),Y===t.BYTE&&(re=t.RGBA8I),Y===t.SHORT&&(re=t.RGBA16I),Y===t.INT&&(re=t.RGBA32I)),A===t.RGB&&Y===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),A===t.RGBA){const He=ae?bc:gt.getTransfer(ie);Y===t.FLOAT&&(re=t.RGBA32F),Y===t.HALF_FLOAT&&(re=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(re=He===Mt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(D,A){let Y;return D?A===null||A===ms||A===ur?Y=t.DEPTH24_STENCIL8:A===Hi?Y=t.DEPTH32F_STENCIL8:A===Ea&&(Y=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ms||A===ur?Y=t.DEPTH_COMPONENT24:A===Hi?Y=t.DEPTH_COMPONENT32F:A===Ea&&(Y=t.DEPTH_COMPONENT16),Y}function R(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xn&&D.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){const A=D.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&u.delete(A)}function T(D){const A=D.target;A.removeEventListener("dispose",T),x(A)}function C(D){const A=i.get(D);if(A.__webglInit===void 0)return;const Y=D.source,ie=d.get(Y);if(ie){const ae=ie[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(D),Object.keys(ie).length===0&&d.delete(Y)}i.remove(D)}function M(D){const A=i.get(D);t.deleteTexture(A.__webglTexture);const Y=D.source,ie=d.get(Y);delete ie[A.__cacheKey],r.memory.textures--}function x(D){const A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let ae=0;ae<A.__webglFramebuffer[ie].length;ae++)t.deleteFramebuffer(A.__webglFramebuffer[ie][ae]);else t.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)t.deleteFramebuffer(A.__webglFramebuffer[ie]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Y=D.textures;for(let ie=0,ae=Y.length;ie<ae;ie++){const re=i.get(Y[ie]);re.__webglTexture&&(t.deleteTexture(re.__webglTexture),r.memory.textures--),i.remove(Y[ie])}i.remove(D)}let E=0;function N(){E=0}function U(){const D=E;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),E+=1,D}function z(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function B(D,A){const Y=i.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){const ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,D,A);return}}n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+A)}function I(D,A){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){G(Y,D,A);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+A)}function V(D,A){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){G(Y,D,A);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+A)}function H(D,A){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){J(Y,D,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+A)}const j={[Ta]:t.REPEAT,[ss]:t.CLAMP_TO_EDGE,[Cf]:t.MIRRORED_REPEAT},$={[Xn]:t.NEAREST,[iv]:t.NEAREST_MIPMAP_NEAREST,[$a]:t.NEAREST_MIPMAP_LINEAR,[Vn]:t.LINEAR,[Qc]:t.LINEAR_MIPMAP_NEAREST,[So]:t.LINEAR_MIPMAP_LINEAR},Q={[av]:t.NEVER,[hv]:t.ALWAYS,[lv]:t.LESS,[Ym]:t.LEQUAL,[cv]:t.EQUAL,[dv]:t.GEQUAL,[uv]:t.GREATER,[fv]:t.NOTEQUAL};function ue(D,A){if(A.type===Hi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===Qc||A.magFilter===$a||A.magFilter===So||A.minFilter===Vn||A.minFilter===Qc||A.minFilter===$a||A.minFilter===So)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,j[A.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,j[A.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,j[A.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,$[A.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xn||A.minFilter!==$a&&A.minFilter!==So||A.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ye(D,A){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",w));const ie=A.source;let ae=d.get(ie);ae===void 0&&(ae={},d.set(ie,ae));const re=z(A);if(re!==D.__cacheKey){ae[re]===void 0&&(ae[re]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),ae[re].usedTimes++;const He=ae[D.__cacheKey];He!==void 0&&(ae[D.__cacheKey].usedTimes--,He.usedTimes===0&&M(A)),D.__cacheKey=re,D.__webglTexture=ae[re].texture}return Y}function G(D,A,Y){let ie=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=t.TEXTURE_3D);const ae=ye(D,A),re=A.source;n.bindTexture(ie,D.__webglTexture,t.TEXTURE0+Y);const He=i.get(re);if(re.version!==He.__version||ae===!0){n.activeTexture(t.TEXTURE0+Y);const Te=gt.getPrimaries(gt.workingColorSpace),Pe=A.colorSpace===vo?null:gt.getPrimaries(A.colorSpace),ot=A.colorSpace===vo||Te===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Me=v(A.image,!1,o.maxTextureSize);Me=Ze(A,Me);const Ve=s.convert(A.format,A.colorSpace),qe=s.convert(A.type);let Je=S(A.internalFormat,Ve,qe,A.colorSpace,A.isVideoTexture);ue(ie,A);let We;const st=A.mipmaps,at=A.isVideoTexture!==!0,_t=He.__version===void 0||ae===!0,X=re.dataReady,Ie=R(A,Me);if(A.isDepthTexture)Je=_(A.format===fr,A.type),_t&&(at?n.texStorage2D(t.TEXTURE_2D,1,Je,Me.width,Me.height):n.texImage2D(t.TEXTURE_2D,0,Je,Me.width,Me.height,0,Ve,qe,null));else if(A.isDataTexture)if(st.length>0){at&&_t&&n.texStorage2D(t.TEXTURE_2D,Ie,Je,st[0].width,st[0].height);for(let oe=0,ce=st.length;oe<ce;oe++)We=st[oe],at?X&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,We.width,We.height,Ve,qe,We.data):n.texImage2D(t.TEXTURE_2D,oe,Je,We.width,We.height,0,Ve,qe,We.data);A.generateMipmaps=!1}else at?(_t&&n.texStorage2D(t.TEXTURE_2D,Ie,Je,Me.width,Me.height),X&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Me.width,Me.height,Ve,qe,Me.data)):n.texImage2D(t.TEXTURE_2D,0,Je,Me.width,Me.height,0,Ve,qe,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){at&&_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,Je,st[0].width,st[0].height,Me.depth);for(let oe=0,ce=st.length;oe<ce;oe++)if(We=st[oe],A.format!==ei)if(Ve!==null)if(at){if(X)if(A.layerUpdates.size>0){const Ue=Gh(We.width,We.height,A.format,A.type);for(const De of A.layerUpdates){const rt=We.data.subarray(De*Ue/We.data.BYTES_PER_ELEMENT,(De+1)*Ue/We.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,De,We.width,We.height,1,Ve,rt)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,We.width,We.height,Me.depth,Ve,We.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Je,We.width,We.height,Me.depth,0,We.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?X&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,We.width,We.height,Me.depth,Ve,qe,We.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,Je,We.width,We.height,Me.depth,0,Ve,qe,We.data)}else{at&&_t&&n.texStorage2D(t.TEXTURE_2D,Ie,Je,st[0].width,st[0].height);for(let oe=0,ce=st.length;oe<ce;oe++)We=st[oe],A.format!==ei?Ve!==null?at?X&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,We.width,We.height,Ve,We.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,Je,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?X&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,We.width,We.height,Ve,qe,We.data):n.texImage2D(t.TEXTURE_2D,oe,Je,We.width,We.height,0,Ve,qe,We.data)}else if(A.isDataArrayTexture)if(at){if(_t&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,Je,Me.width,Me.height,Me.depth),X)if(A.layerUpdates.size>0){const oe=Gh(Me.width,Me.height,A.format,A.type);for(const ce of A.layerUpdates){const Ue=Me.data.subarray(ce*oe/Me.data.BYTES_PER_ELEMENT,(ce+1)*oe/Me.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ce,Me.width,Me.height,1,Ve,qe,Ue)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ve,qe,Me.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Je,Me.width,Me.height,Me.depth,0,Ve,qe,Me.data);else if(A.isData3DTexture)at?(_t&&n.texStorage3D(t.TEXTURE_3D,Ie,Je,Me.width,Me.height,Me.depth),X&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ve,qe,Me.data)):n.texImage3D(t.TEXTURE_3D,0,Je,Me.width,Me.height,Me.depth,0,Ve,qe,Me.data);else if(A.isFramebufferTexture){if(_t)if(at)n.texStorage2D(t.TEXTURE_2D,Ie,Je,Me.width,Me.height);else{let oe=Me.width,ce=Me.height;for(let Ue=0;Ue<Ie;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,Je,oe,ce,0,Ve,qe,null),oe>>=1,ce>>=1}}else if(st.length>0){if(at&&_t){const oe=Ne(st[0]);n.texStorage2D(t.TEXTURE_2D,Ie,Je,oe.width,oe.height)}for(let oe=0,ce=st.length;oe<ce;oe++)We=st[oe],at?X&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Ve,qe,We):n.texImage2D(t.TEXTURE_2D,oe,Je,Ve,qe,We);A.generateMipmaps=!1}else if(at){if(_t){const oe=Ne(Me);n.texStorage2D(t.TEXTURE_2D,Ie,Je,oe.width,oe.height)}X&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ve,qe,Me)}else n.texImage2D(t.TEXTURE_2D,0,Je,Ve,qe,Me);m(A)&&p(ie),He.__version=re.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function J(D,A,Y){if(A.image.length!==6)return;const ie=ye(D,A),ae=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+Y);const re=i.get(ae);if(ae.version!==re.__version||ie===!0){n.activeTexture(t.TEXTURE0+Y);const He=gt.getPrimaries(gt.workingColorSpace),Te=A.colorSpace===vo?null:gt.getPrimaries(A.colorSpace),Pe=A.colorSpace===vo||He===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Me=A.image[0]&&A.image[0].isDataTexture,Ve=[];for(let ce=0;ce<6;ce++)!ot&&!Me?Ve[ce]=v(A.image[ce],!0,o.maxCubemapSize):Ve[ce]=Me?A.image[ce].image:A.image[ce],Ve[ce]=Ze(A,Ve[ce]);const qe=Ve[0],Je=s.convert(A.format,A.colorSpace),We=s.convert(A.type),st=S(A.internalFormat,Je,We,A.colorSpace),at=A.isVideoTexture!==!0,_t=re.__version===void 0||ie===!0,X=ae.dataReady;let Ie=R(A,qe);ue(t.TEXTURE_CUBE_MAP,A);let oe;if(ot){at&&_t&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,st,qe.width,qe.height);for(let ce=0;ce<6;ce++){oe=Ve[ce].mipmaps;for(let Ue=0;Ue<oe.length;Ue++){const De=oe[Ue];A.format!==ei?Je!==null?at?X&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,0,0,De.width,De.height,Je,De.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,st,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,0,0,De.width,De.height,Je,We,De.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue,st,De.width,De.height,0,Je,We,De.data)}}}else{if(oe=A.mipmaps,at&&_t){oe.length>0&&Ie++;const ce=Ne(Ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,st,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Me){at?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ve[ce].width,Ve[ce].height,Je,We,Ve[ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,st,Ve[ce].width,Ve[ce].height,0,Je,We,Ve[ce].data);for(let Ue=0;Ue<oe.length;Ue++){const rt=oe[Ue].image[ce].image;at?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,0,0,rt.width,rt.height,Je,We,rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,st,rt.width,rt.height,0,Je,We,rt.data)}}else{at?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Je,We,Ve[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,st,Je,We,Ve[ce]);for(let Ue=0;Ue<oe.length;Ue++){const De=oe[Ue];at?X&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,0,0,Je,We,De.image[ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue+1,st,Je,We,De.image[ce])}}}m(A)&&p(t.TEXTURE_CUBE_MAP),re.__version=ae.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function fe(D,A,Y,ie,ae,re){const He=s.convert(Y.format,Y.colorSpace),Te=s.convert(Y.type),Pe=S(Y.internalFormat,He,Te,Y.colorSpace),ot=i.get(A),Me=i.get(Y);if(Me.__renderTarget=A,!ot.__hasExternalTextures){const Ve=Math.max(1,A.width>>re),qe=Math.max(1,A.height>>re);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,re,Pe,Ve,qe,A.depth,0,He,Te,null):n.texImage2D(ae,re,Pe,Ve,qe,0,He,Te,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Ce(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,ae,Me.__webglTexture,0,de(A)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,ae,Me.__webglTexture,re),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ee(D,A,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,D),A.depthBuffer){const ie=A.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,re=_(A.stencilBuffer,ae),He=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=de(A);Ce(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Te,re,A.width,A.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,re,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,re,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,He,t.RENDERBUFFER,D)}else{const ie=A.textures;for(let ae=0;ae<ie.length;ae++){const re=ie[ae],He=s.convert(re.format,re.colorSpace),Te=s.convert(re.type),Pe=S(re.internalFormat,He,Te,re.colorSpace),ot=de(A);Y&&Ce(A)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,Pe,A.width,A.height):Ce(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot,Pe,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function _e(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=i.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);const ae=ie.__webglTexture,re=de(A);if(A.depthTexture.format===Qs)Ce(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(A.depthTexture.format===fr)Ce(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function we(D){const A=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const ie=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){const ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=ie}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");_e(A.__webglFramebuffer,D)}else if(Y){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=t.createRenderbuffer(),ee(A.__webglDepthbuffer[ie],D,!1);else{const ae=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,re)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),ee(A.__webglDepthbuffer,D,!1);else{const ie=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ae(D,A,Y){const ie=i.get(D);A!==void 0&&fe(ie.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&we(D)}function Ye(D){const A=D.texture,Y=i.get(D),ie=i.get(A);D.addEventListener("dispose",T);const ae=D.textures,re=D.isWebGLCubeRenderTarget===!0,He=ae.length>1;if(He||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=A.version,r.memory.textures++),re){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)Y.__webglFramebuffer[Te][Pe]=t.createFramebuffer()}else Y.__webglFramebuffer[Te]=t.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(He)for(let Te=0,Pe=ae.length;Te<Pe;Te++){const ot=i.get(ae[Te]);ot.__webglTexture===void 0&&(ot.__webglTexture=t.createTexture(),r.memory.textures++)}if(D.samples>0&&Ce(D)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<ae.length;Te++){const Pe=ae[Te];Y.__webglColorRenderbuffer[Te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);const ot=s.convert(Pe.format,Pe.colorSpace),Me=s.convert(Pe.type),Ve=S(Pe.internalFormat,ot,Me,Pe.colorSpace,D.isXRRenderTarget===!0),qe=de(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,Ve,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Te,t.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),ee(Y.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(re){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),ue(t.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)fe(Y.__webglFramebuffer[Te][Pe],D,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Pe);else fe(Y.__webglFramebuffer[Te],D,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(A)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(He){for(let Te=0,Pe=ae.length;Te<Pe;Te++){const ot=ae[Te],Me=i.get(ot);n.bindTexture(t.TEXTURE_2D,Me.__webglTexture),ue(t.TEXTURE_2D,ot),fe(Y.__webglFramebuffer,D,ot,t.COLOR_ATTACHMENT0+Te,t.TEXTURE_2D,0),m(ot)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let Te=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Te,ie.__webglTexture),ue(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)fe(Y.__webglFramebuffer[Pe],D,A,t.COLOR_ATTACHMENT0,Te,Pe);else fe(Y.__webglFramebuffer,D,A,t.COLOR_ATTACHMENT0,Te,0);m(A)&&p(Te),n.unbindTexture()}D.depthBuffer&&we(D)}function K(D){const A=D.textures;for(let Y=0,ie=A.length;Y<ie;Y++){const ae=A[Y];if(m(ae)){const re=y(D),He=i.get(ae).__webglTexture;n.bindTexture(re,He),p(re),n.unbindTexture()}}}const se=[],O=[];function Se(D){if(D.samples>0){if(Ce(D)===!1){const A=D.textures,Y=D.width,ie=D.height;let ae=t.COLOR_BUFFER_BIT;const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,He=i.get(D),Te=A.length>1;if(Te)for(let Pe=0;Pe<A.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,He.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),Te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);const ot=i.get(A[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ot,0)}t.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,ae,t.NEAREST),c===!0&&(se.length=0,O.length=0,se.push(t.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(se.push(re),O.push(re),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,O)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Te)for(let Pe=0;Pe<A.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);const ot=i.get(A[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,He.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,ot,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const A=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function de(D){return Math.min(o.maxSamples,D.samples)}function Ce(D){const A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xe(D){const A=r.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Ze(D,A){const Y=D.colorSpace,ie=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==xr&&Y!==vo&&(gt.getTransfer(Y)===Mt?(ie!==ei||ae!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=I,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Ae,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Ce}function gx(t,e){function n(i,o=vo){let s;const r=gt.getTransfer(o);if(i===Ji)return t.UNSIGNED_BYTE;if(i===W0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===X0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===zm)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Om)return t.BYTE;if(i===Fm)return t.SHORT;if(i===Ea)return t.UNSIGNED_SHORT;if(i===V0)return t.INT;if(i===ms)return t.UNSIGNED_INT;if(i===Hi)return t.FLOAT;if(i===ji)return t.HALF_FLOAT;if(i===Bm)return t.ALPHA;if(i===km)return t.RGB;if(i===ei)return t.RGBA;if(i===Gm)return t.LUMINANCE;if(i===Hm)return t.LUMINANCE_ALPHA;if(i===Qs)return t.DEPTH_COMPONENT;if(i===fr)return t.DEPTH_STENCIL;if(i===Vm)return t.RED;if(i===$0)return t.RED_INTEGER;if(i===Wm)return t.RG;if(i===Y0)return t.RG_INTEGER;if(i===q0)return t.RGBA_INTEGER;if(i===Ol||i===Fl||i===zl||i===Bl)if(r===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ol)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ol)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rf||i===Pf||i===Lf||i===If)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===If)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nf||i===Df||i===Uf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nf||i===Df)return r===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Of||i===Ff||i===zf||i===Bf||i===kf||i===Gf||i===Hf||i===Vf||i===Wf||i===Xf||i===$f||i===Yf||i===qf||i===Zf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Of)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ff)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$f)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zf)return r===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===jf||i===Kf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kl)return r===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xm||i===Jf||i===Qf||i===e0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===e0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class vx extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class le extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yx={type:"move"};class Au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=n.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=n.getPose(e.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new le;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`;class bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const o=new Sn,s=e.properties.get(o);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new yn({vertexShader:_x,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ve(new za(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xx extends Mr{constructor(e,n){super();const i=this;let o=null,s=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null;const v=new bx,m=n.getContextAttributes();let p=null,y=null;const S=[],_=[],R=new ge;let w=null;const T=new Kn;T.viewport=new Bt;const C=new Kn;C.viewport=new Bt;const M=[T,C],x=new vx;let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=S[G];return J===void 0&&(J=new Au,S[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=S[G];return J===void 0&&(J=new Au,S[G]=J),J.getGripSpace()},this.getHand=function(G){let J=S[G];return J===void 0&&(J=new Au,S[G]=J),J.getHandSpace()};function U(G){const J=_.indexOf(G.inputSource);if(J===-1)return;const fe=S[J];fe!==void 0&&(fe.update(G.inputSource,G.frame,l||r),fe.dispatchEvent({type:G.type,data:G.inputSource}))}function z(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",z),o.removeEventListener("inputsourceschange",B);for(let G=0;G<S.length;G++){const J=_[G];J!==null&&(_[G]=null,S[G].disconnect(J))}E=null,N=null,v.reset(),e.setRenderTarget(p),h=null,d=null,f=null,o=null,y=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(G){if(o=G,o!==null){if(p=e.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",z),o.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),o.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(o,n,J),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new gi(h.framebufferWidth,h.framebufferHeight,{format:ei,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,fe=null,ee=null;m.depth&&(ee=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=m.stencil?fr:Qs,fe=m.stencil?ur:ms);const _e={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:s};f=new XRWebGLBinding(o,n),d=f.createProjectionLayer(_e),o.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:ei,type:Ji,depthTexture:new o1(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await o.requestReferenceSpace(a),ye.setContext(o),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(G){for(let J=0;J<G.removed.length;J++){const fe=G.removed[J],ee=_.indexOf(fe);ee>=0&&(_[ee]=null,S[ee].disconnect(fe))}for(let J=0;J<G.added.length;J++){const fe=G.added[J];let ee=_.indexOf(fe);if(ee===-1){for(let we=0;we<S.length;we++)if(we>=_.length){_.push(fe),ee=we;break}else if(_[we]===null){_[we]=fe,ee=we;break}if(ee===-1)break}const _e=S[ee];_e&&_e.connect(fe)}}const I=new F,V=new F;function H(G,J,fe){I.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(fe.matrixWorld);const ee=I.distanceTo(V),_e=J.projectionMatrix.elements,we=fe.projectionMatrix.elements,Ae=_e[14]/(_e[10]-1),Ye=_e[14]/(_e[10]+1),K=(_e[9]+1)/_e[5],se=(_e[9]-1)/_e[5],O=(_e[8]-1)/_e[0],Se=(we[8]+1)/we[0],de=Ae*O,Ce=Ae*Se,xe=ee/(-O+Se),Ze=xe*-O;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ze),G.translateZ(xe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),_e[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ne=Ae+xe,D=Ye+xe,A=de-Ze,Y=Ce+(ee-Ze),ie=K*Ye/D*Ne,ae=se*Ye/D*Ne;G.projectionMatrix.makePerspective(A,Y,ie,ae,Ne,D),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function j(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(o===null)return;let J=G.near,fe=G.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),x.near=C.near=T.near=J,x.far=C.far=T.far=fe,(E!==x.near||N!==x.far)&&(o.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,N=x.far),T.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,x.layers.mask=T.layers.mask|C.layers.mask;const ee=G.parent,_e=x.cameras;j(x,ee);for(let we=0;we<_e.length;we++)j(_e[we],ee);_e.length===2?H(x,T,C):x.projectionMatrix.copy(T.projectionMatrix),$(G,x,ee)};function $(G,J,fe){fe===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(fe.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=t0*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Q=null;function ue(G,J){if(u=J.getViewerPose(l||r),g=J,u!==null){const fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ee=!1;fe.length!==x.cameras.length&&(x.cameras.length=0,ee=!0);for(let we=0;we<fe.length;we++){const Ae=fe[we];let Ye=null;if(h!==null)Ye=h.getViewport(Ae);else{const se=f.getViewSubImage(d,Ae);Ye=se.viewport,we===0&&(e.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(y))}let K=M[we];K===void 0&&(K=new Kn,K.layers.enable(we),K.viewport=new Bt,M[we]=K),K.matrix.fromArray(Ae.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ae.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),we===0&&(x.matrix.copy(K.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ee===!0&&x.cameras.push(K)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const we=f.getDepthInformation(fe[0]);we&&we.isValid&&we.texture&&v.init(e,we,o.renderState)}}for(let fe=0;fe<S.length;fe++){const ee=_[fe],_e=S[fe];ee!==null&&_e!==void 0&&_e.update(ee,J,l||r)}Q&&Q(G,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const ye=new i1;ye.setAnimationLoop(ue),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}}const Go=new Qi,Mx=new xt;function wx(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,e1(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,y,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,Go.copy(_),Go.x*=-1,Go.y*=-1,Go.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Go.y*=-1,Go.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Go)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Tx(t,e,n,i){let o={},s={},r=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const _=S.program;i.uniformBlockBinding(y,_)}function l(y,S){let _=o[y.id];_===void 0&&(g(y),_=u(y),o[y.id]=_,y.addEventListener("dispose",m));const R=S.program;i.updateUBOMapping(y,R);const w=e.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function u(y){const S=f();y.__bindingPointIndex=S;const _=t.createBuffer(),R=y.__size,w=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,R,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,_),_}function f(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const S=o[y.id],_=y.uniforms,R=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,T=_.length;w<T;w++){const C=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,x=C.length;M<x;M++){const E=C[M];if(h(E,w,M,R)===!0){const N=E.__offset,U=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let B=0;B<U.length;B++){const I=U[B],V=v(I);typeof I=="number"||typeof I=="boolean"?(E.__data[0]=I,t.bufferSubData(t.UNIFORM_BUFFER,N+z,E.__data)):I.isMatrix3?(E.__data[0]=I.elements[0],E.__data[1]=I.elements[1],E.__data[2]=I.elements[2],E.__data[3]=0,E.__data[4]=I.elements[3],E.__data[5]=I.elements[4],E.__data[6]=I.elements[5],E.__data[7]=0,E.__data[8]=I.elements[6],E.__data[9]=I.elements[7],E.__data[10]=I.elements[8],E.__data[11]=0):(I.toArray(E.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,N,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(y,S,_,R){const w=y.value,T=S+"_"+_;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const C=R[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return R[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const S=y.uniforms;let _=0;const R=16;for(let T=0,C=S.length;T<C;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,E=M.length;x<E;x++){const N=M[x],U=Array.isArray(N.value)?N.value:[N.value];for(let z=0,B=U.length;z<B;z++){const I=U[z],V=v(I),H=_%R,j=H%V.boundary,$=H+j;_+=j,$!==0&&R-$<V.storage&&(_+=R-$),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=V.storage}}}const w=_%R;return w>0&&(_+=R-w),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const _=r.indexOf(S.__bindingPointIndex);r.splice(_,1),t.deleteBuffer(o[S.id]),delete o[S.id],delete s[S.id]}function p(){for(const y in o)t.deleteBuffer(o[y]);r=[],o={},s={}}return{bind:c,update:l,dispose:p}}class Ex{constructor(e={}){const{canvas:n=mv(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=Eo,this.toneMappingExposure=1;const _=this;let R=!1,w=0,T=0,C=null,M=-1,x=null;const E=new Bt,N=new Bt;let U=null;const z=new be(0);let B=0,I=n.width,V=n.height,H=1,j=null,$=null;const Q=new Bt(0,0,I,V),ue=new Bt(0,0,I,V);let ye=!1;const G=new j0;let J=!1,fe=!1;const ee=new xt,_e=new xt,we=new F,Ae=new Bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function se(){return C===null?H:1}let O=i;function Se(L,q){return n.getContext(L,q)}try{const L={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${G0}`),n.addEventListener("webglcontextlost",ce,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",De,!1),O===null){const q="webgl2";if(O=Se(q,L),O===null)throw Se(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let de,Ce,xe,Ze,Ne,D,A,Y,ie,ae,re,He,Te,Pe,ot,Me,Ve,qe,Je,We,st,at,_t,X;function Ie(){de=new LS(O),de.init(),at=new gx(O,de),Ce=new TS(O,de,e,at),xe=new hx(O,de),Ce.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Ze=new DS(O),Ne=new Jb,D=new mx(O,de,xe,Ne,Ce,at,Ze),A=new AS(_),Y=new PS(_),ie=new Gv(O),_t=new MS(O,ie),ae=new IS(O,ie,Ze,_t),re=new OS(O,ae,ie,Ze),Je=new US(O,Ce,D),Me=new ES(Ne),He=new Kb(_,A,Y,de,Ce,_t,Me),Te=new wx(_,Ne),Pe=new ex,ot=new rx(de),qe=new xS(_,A,Y,xe,re,h,c),Ve=new fx(_,re,Ce),X=new Tx(O,Ze,Ce,xe),We=new wS(O,de,Ze),st=new NS(O,de,Ze),Ze.programs=He.programs,_.capabilities=Ce,_.extensions=de,_.properties=Ne,_.renderLists=Pe,_.shadowMap=Ve,_.state=xe,_.info=Ze}Ie();const oe=new xx(_,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const L=de.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=de.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(I,V,!1))},this.getSize=function(L){return L.set(I,V)},this.setSize=function(L,q,te=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,V=q,n.width=Math.floor(L*H),n.height=Math.floor(q*H),te===!0&&(n.style.width=L+"px",n.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(I*H,V*H).floor()},this.setDrawingBufferSize=function(L,q,te){I=L,V=q,H=te,n.width=Math.floor(L*te),n.height=Math.floor(q*te),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(Q)},this.setViewport=function(L,q,te,ne){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,q,te,ne),xe.viewport(E.copy(Q).multiplyScalar(H).round())},this.getScissor=function(L){return L.copy(ue)},this.setScissor=function(L,q,te,ne){L.isVector4?ue.set(L.x,L.y,L.z,L.w):ue.set(L,q,te,ne),xe.scissor(N.copy(ue).multiplyScalar(H).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(L){xe.setScissorTest(ye=L)},this.setOpaqueSort=function(L){j=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(L=!0,q=!0,te=!0){let ne=0;if(L){let Z=!1;if(C!==null){const k=C.texture.format;Z=k===q0||k===Y0||k===$0}if(Z){const k=C.texture.type,he=k===Ji||k===ms||k===Ea||k===ur||k===W0||k===X0,me=qe.getClearColor(),Ee=qe.getClearAlpha(),ze=me.r,ke=me.g,Be=me.b;he?(g[0]=ze,g[1]=ke,g[2]=Be,g[3]=Ee,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=ze,v[1]=ke,v[2]=Be,v[3]=Ee,O.clearBufferiv(O.COLOR,0,v))}else ne|=O.COLOR_BUFFER_BIT}q&&(ne|=O.DEPTH_BUFFER_BIT),te&&(ne|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ce,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",De,!1),Pe.dispose(),ot.dispose(),Ne.dispose(),A.dispose(),Y.dispose(),re.dispose(),_t.dispose(),X.dispose(),He.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Va),oe.removeEventListener("sessionend",Ei),Ai.stop()};function ce(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const L=Ze.autoReset,q=Ve.enabled,te=Ve.autoUpdate,ne=Ve.needsUpdate,Z=Ve.type;Ie(),Ze.autoReset=L,Ve.enabled=q,Ve.autoUpdate=te,Ve.needsUpdate=ne,Ve.type=Z}function De(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function rt(L){const q=L.target;q.removeEventListener("dispose",rt),Et(q)}function Et(L){Qt(L),Ne.remove(L)}function Qt(L){const q=Ne.get(L).programs;q!==void 0&&(q.forEach(function(te){He.releaseProgram(te)}),L.isShaderMaterial&&He.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,te,ne,Z,k){q===null&&(q=Ye);const he=Z.isMesh&&Z.matrixWorld.determinant()<0,me=zr(L,q,te,ne,Z);xe.setMaterial(ne,he);let Ee=te.index,ze=1;if(ne.wireframe===!0){if(Ee=ae.getWireframeAttribute(te),Ee===void 0)return;ze=2}const ke=te.drawRange,Be=te.attributes.position;let tt=ke.start*ze,ct=(ke.start+ke.count)*ze;k!==null&&(tt=Math.max(tt,k.start*ze),ct=Math.min(ct,(k.start+k.count)*ze)),Ee!==null?(tt=Math.max(tt,0),ct=Math.min(ct,Ee.count)):Be!=null&&(tt=Math.max(tt,0),ct=Math.min(ct,Be.count));const it=ct-tt;if(it<0||it===1/0)return;_t.setup(Z,ne,me,te,Ee);let wt,et=We;if(Ee!==null&&(wt=ie.get(Ee),et=st,et.setIndex(wt)),Z.isMesh)ne.wireframe===!0?(xe.setLineWidth(ne.wireframeLinewidth*se()),et.setMode(O.LINES)):et.setMode(O.TRIANGLES);else if(Z.isLine){let Xe=ne.linewidth;Xe===void 0&&(Xe=1),xe.setLineWidth(Xe*se()),Z.isLineSegments?et.setMode(O.LINES):Z.isLineLoop?et.setMode(O.LINE_LOOP):et.setMode(O.LINE_STRIP)}else Z.isPoints?et.setMode(O.POINTS):Z.isSprite&&et.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)et.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))et.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Xe=Z._multiDrawStarts,Ut=Z._multiDrawCounts,ft=Z._multiDrawCount,dt=Ee?ie.get(Ee).bytesPerElement:1,en=Ne.get(ne).currentProgram.getUniforms();for(let rn=0;rn<ft;rn++)en.setValue(O,"_gl_DrawID",rn),et.render(Xe[rn]/dt,Ut[rn])}else if(Z.isInstancedMesh)et.renderInstances(tt,it,Z.count);else if(te.isInstancedBufferGeometry){const Xe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ut=Math.min(te.instanceCount,Xe);et.renderInstances(tt,it,Ut)}else et.render(tt,it)};function mt(L,q,te){L.transparent===!0&&L.side===zn&&L.forceSinglePass===!1?(L.side=Wt,L.needsUpdate=!0,No(L,q,te),L.side=Po,L.needsUpdate=!0,No(L,q,te),L.side=zn):No(L,q,te)}this.compile=function(L,q,te=null){te===null&&(te=L),p=ot.get(te),p.init(q),S.push(p),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),L!==te&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const ne=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const k=Z.material;if(k)if(Array.isArray(k))for(let he=0;he<k.length;he++){const me=k[he];mt(me,te,Z),ne.add(me)}else mt(k,te,Z),ne.add(k)}),S.pop(),p=null,ne},this.compileAsync=function(L,q,te=null){const ne=this.compile(L,q,te);return new Promise(Z=>{function k(){if(ne.forEach(function(he){Ne.get(he).currentProgram.isReady()&&ne.delete(he)}),ne.size===0){Z(L);return}setTimeout(k,10)}de.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let Rt=null;function si(L){Rt&&Rt(L)}function Va(){Ai.stop()}function Ei(){Ai.start()}const Ai=new i1;Ai.setAnimationLoop(si),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(L){Rt=L,oe.setAnimationLoop(L),L===null?Ai.stop():Ai.start()},oe.addEventListener("sessionstart",Va),oe.addEventListener("sessionend",Ei),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,q,C),p=ot.get(L,S.length),p.init(q),S.push(p),_e.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),G.setFromProjectionMatrix(_e),fe=this.localClippingEnabled,J=Me.init(this.clippingPlanes,fe),m=Pe.get(L,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){const k=_.xr.getDepthSensingMesh();k!==null&&bs(k,q,-1/0,_.sortObjects)}bs(L,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,$),K=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,K&&qe.addToRenderList(m,L),this.info.render.frame++,J===!0&&Me.beginShadows();const te=p.state.shadowsArray;Ve.render(te,L,q),J===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=m.opaque,Z=m.transmissive;if(p.setupLights(),q.isArrayCamera){const k=q.cameras;if(Z.length>0)for(let he=0,me=k.length;he<me;he++){const Ee=k[he];Or(ne,Z,L,Ee)}K&&qe.render(L);for(let he=0,me=k.length;he<me;he++){const Ee=k[he];Ur(m,L,Ee,Ee.viewport)}}else Z.length>0&&Or(ne,Z,L,q),K&&qe.render(L),Ur(m,L,q);C!==null&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(_,L,q),_t.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],J===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function bs(L,q,te,ne){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||G.intersectsSprite(L)){ne&&Ae.setFromMatrixPosition(L.matrixWorld).applyMatrix4(_e);const he=re.update(L),me=L.material;me.visible&&m.push(L,he,me,te,Ae.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||G.intersectsObject(L))){const he=re.update(L),me=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ae.copy(L.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ae.copy(he.boundingSphere.center)),Ae.applyMatrix4(L.matrixWorld).applyMatrix4(_e)),Array.isArray(me)){const Ee=he.groups;for(let ze=0,ke=Ee.length;ze<ke;ze++){const Be=Ee[ze],tt=me[Be.materialIndex];tt&&tt.visible&&m.push(L,he,tt,te,Ae.z,Be)}}else me.visible&&m.push(L,he,me,te,Ae.z,null)}}const k=L.children;for(let he=0,me=k.length;he<me;he++)bs(k[he],q,te,ne)}function Ur(L,q,te,ne){const Z=L.opaque,k=L.transmissive,he=L.transparent;p.setupLightsView(te),J===!0&&Me.setGlobalState(_.clippingPlanes,te),ne&&xe.viewport(E.copy(ne)),Z.length>0&&xs(Z,q,te),k.length>0&&xs(k,q,te),he.length>0&&xs(he,q,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Or(L,q,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new gi(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?ji:Ji,minFilter:So,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const k=p.state.transmissionRenderTarget[ne.id],he=ne.viewport||E;k.setSize(he.z,he.w);const me=_.getRenderTarget();_.setRenderTarget(k),_.getClearColor(z),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),K&&qe.render(te);const Ee=_.toneMapping;_.toneMapping=Eo;const ze=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),J===!0&&Me.setGlobalState(_.clippingPlanes,ne),xs(L,te,ne),D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k),de.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Be=0,tt=q.length;Be<tt;Be++){const ct=q[Be],it=ct.object,wt=ct.geometry,et=ct.material,Xe=ct.group;if(et.side===zn&&it.layers.test(ne.layers)){const Ut=et.side;et.side=Wt,et.needsUpdate=!0,Wa(it,te,ne,wt,et,Xe),et.side=Ut,et.needsUpdate=!0,ke=!0}}ke===!0&&(D.updateMultisampleRenderTarget(k),D.updateRenderTargetMipmap(k))}_.setRenderTarget(me),_.setClearColor(z,B),ze!==void 0&&(ne.viewport=ze),_.toneMapping=Ee}function xs(L,q,te){const ne=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,k=L.length;Z<k;Z++){const he=L[Z],me=he.object,Ee=he.geometry,ze=ne===null?he.material:ne,ke=he.group;me.layers.test(te.layers)&&Wa(me,q,te,Ee,ze,ke)}}function Wa(L,q,te,ne,Z,k){L.onBeforeRender(_,q,te,ne,Z,k),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(_,q,te,ne,L,k),Z.transparent===!0&&Z.side===zn&&Z.forceSinglePass===!1?(Z.side=Wt,Z.needsUpdate=!0,_.renderBufferDirect(te,q,ne,Z,L,k),Z.side=Po,Z.needsUpdate=!0,_.renderBufferDirect(te,q,ne,Z,L,k),Z.side=zn):_.renderBufferDirect(te,q,ne,Z,L,k),L.onAfterRender(_,q,te,ne,Z,k)}function No(L,q,te){q.isScene!==!0&&(q=Ye);const ne=Ne.get(L),Z=p.state.lights,k=p.state.shadowsArray,he=Z.state.version,me=He.getParameters(L,Z.state,k,q,te),Ee=He.getProgramCacheKey(me);let ze=ne.programs;ne.environment=L.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(L.isMeshStandardMaterial?Y:A).get(L.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,ze===void 0&&(L.addEventListener("dispose",rt),ze=new Map,ne.programs=ze);let ke=ze.get(Ee);if(ke!==void 0){if(ne.currentProgram===ke&&ne.lightsStateVersion===he)return Fr(L,me),ke}else me.uniforms=He.getUniforms(L),L.onBeforeCompile(me,_),ke=He.acquireProgram(me,Ee),ze.set(Ee,ke),ne.uniforms=me.uniforms;const Be=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Be.clippingPlanes=Me.uniform),Fr(L,me),ne.needsLights=Jc(L),ne.lightsStateVersion=he,ne.needsLights&&(Be.ambientLightColor.value=Z.state.ambient,Be.lightProbe.value=Z.state.probe,Be.directionalLights.value=Z.state.directional,Be.directionalLightShadows.value=Z.state.directionalShadow,Be.spotLights.value=Z.state.spot,Be.spotLightShadows.value=Z.state.spotShadow,Be.rectAreaLights.value=Z.state.rectArea,Be.ltc_1.value=Z.state.rectAreaLTC1,Be.ltc_2.value=Z.state.rectAreaLTC2,Be.pointLights.value=Z.state.point,Be.pointLightShadows.value=Z.state.pointShadow,Be.hemisphereLights.value=Z.state.hemi,Be.directionalShadowMap.value=Z.state.directionalShadowMap,Be.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Be.spotShadowMap.value=Z.state.spotShadowMap,Be.spotLightMatrix.value=Z.state.spotLightMatrix,Be.spotLightMap.value=Z.state.spotLightMap,Be.pointShadowMap.value=Z.state.pointShadowMap,Be.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=ke,ne.uniformsList=null,ke}function Do(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=Hl.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Fr(L,q){const te=Ne.get(L);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function zr(L,q,te,ne,Z){q.isScene!==!0&&(q=Ye),D.resetTextureUnits();const k=q.fog,he=ne.isMeshStandardMaterial?q.environment:null,me=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xr,Ee=(ne.isMeshStandardMaterial?Y:A).get(ne.envMap||he),ze=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ke=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Be=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,ct=!!te.morphAttributes.color;let it=Eo;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(it=_.toneMapping);const wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,et=wt!==void 0?wt.length:0,Xe=Ne.get(ne),Ut=p.state.lights;if(J===!0&&(fe===!0||L!==x)){const Yn=L===x&&ne.id===M;Me.setState(ne,L,Yn)}let ft=!1;ne.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ut.state.version||Xe.outputColorSpace!==me||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==Ee||ne.fog===!0&&Xe.fog!==k||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Me.numPlanes||Xe.numIntersection!==Me.numIntersection)||Xe.vertexAlphas!==ze||Xe.vertexTangents!==ke||Xe.morphTargets!==Be||Xe.morphNormals!==tt||Xe.morphColors!==ct||Xe.toneMapping!==it||Xe.morphTargetsCount!==et)&&(ft=!0):(ft=!0,Xe.__version=ne.version);let dt=Xe.currentProgram;ft===!0&&(dt=No(ne,q,Z));let en=!1,rn=!1,Uo=!1;const Tt=dt.getUniforms(),Pn=Xe.uniforms;if(xe.useProgram(dt.program)&&(en=!0,rn=!0,Uo=!0),ne.id!==M&&(M=ne.id,rn=!0),en||x!==L){xe.buffers.depth.getReversed()?(ee.copy(L.projectionMatrix),vv(ee),yv(ee),Tt.setValue(O,"projectionMatrix",ee)):Tt.setValue(O,"projectionMatrix",L.projectionMatrix),Tt.setValue(O,"viewMatrix",L.matrixWorldInverse);const io=Tt.map.cameraPosition;io!==void 0&&io.setValue(O,we.setFromMatrixPosition(L.matrixWorld)),Ce.logarithmicDepthBuffer&&Tt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Tt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),x!==L&&(x=L,rn=!0,Uo=!0)}if(Z.isSkinnedMesh){Tt.setOptional(O,Z,"bindMatrix"),Tt.setOptional(O,Z,"bindMatrixInverse");const Yn=Z.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),Tt.setValue(O,"boneTexture",Yn.boneTexture,D))}Z.isBatchedMesh&&(Tt.setOptional(O,Z,"batchingTexture"),Tt.setValue(O,"batchingTexture",Z._matricesTexture,D),Tt.setOptional(O,Z,"batchingIdTexture"),Tt.setValue(O,"batchingIdTexture",Z._indirectTexture,D),Tt.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Tt.setValue(O,"batchingColorTexture",Z._colorsTexture,D));const Ci=te.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&Je.update(Z,te,dt),(rn||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,Tt.setValue(O,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Pn.envMap.value=Ee,Pn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(Pn.envMapIntensity.value=q.environmentIntensity),rn&&(Tt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&Xa(Pn,Uo),k&&ne.fog===!0&&Te.refreshFogUniforms(Pn,k),Te.refreshMaterialUniforms(Pn,ne,H,V,p.state.transmissionRenderTarget[L.id]),Hl.upload(O,Do(Xe),Pn,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Hl.upload(O,Do(Xe),Pn,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Tt.setValue(O,"center",Z.center),Tt.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Tt.setValue(O,"normalMatrix",Z.normalMatrix),Tt.setValue(O,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Yn=ne.uniformsGroups;for(let io=0,oo=Yn.length;io<oo;io++){const Wd=Yn[io];X.update(Wd,dt),X.bind(Wd,dt)}}return dt}function Xa(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Jc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,q,te){Ne.get(L.texture).__webglTexture=q,Ne.get(L.depthTexture).__webglTexture=te;const ne=Ne.get(L);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){const te=Ne.get(L);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,te=0){C=L,w=q,T=te;let ne=!0,Z=null,k=!1,he=!1;if(L){const Ee=Ne.get(L);if(Ee.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(O.FRAMEBUFFER,null),ne=!1;else if(Ee.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(Ee.__hasExternalTextures)D.rebindTextures(L,Ne.get(L.texture).__webglTexture,Ne.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Be=L.depthTexture;if(Ee.__boundDepthTexture!==Be){if(Be!==null&&Ne.has(Be)&&(L.width!==Be.image.width||L.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}const ze=L.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(he=!0);const ke=Ne.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ke[q])?Z=ke[q][te]:Z=ke[q],k=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?Z=Ne.get(L).__webglMultisampledFramebuffer:Array.isArray(ke)?Z=ke[te]:Z=ke,E.copy(L.viewport),N.copy(L.scissor),U=L.scissorTest}else E.copy(Q).multiplyScalar(H).floor(),N.copy(ue).multiplyScalar(H).floor(),U=ye;if(xe.bindFramebuffer(O.FRAMEBUFFER,Z)&&ne&&xe.drawBuffers(L,Z),xe.viewport(E),xe.scissor(N),xe.setScissorTest(U),k){const Ee=Ne.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ee.__webglTexture,te)}else if(he){const Ee=Ne.get(L.texture),ze=q||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.__webglTexture,te||0,ze)}M=-1},this.readRenderTargetPixels=function(L,q,te,ne,Z,k,he){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&he!==void 0&&(me=me[he]),me){xe.bindFramebuffer(O.FRAMEBUFFER,me);try{const Ee=L.texture,ze=Ee.format,ke=Ee.type;if(!Ce.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-ne&&te>=0&&te<=L.height-Z&&O.readPixels(q,te,ne,Z,at.convert(ze),at.convert(ke),k)}finally{const Ee=C!==null?Ne.get(C).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(L,q,te,ne,Z,k,he){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&he!==void 0&&(me=me[he]),me){const Ee=L.texture,ze=Ee.format,ke=Ee.type;if(!Ce.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-ne&&te>=0&&te<=L.height-Z){xe.bindFramebuffer(O.FRAMEBUFFER,me);const Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,k.byteLength,O.STREAM_READ),O.readPixels(q,te,ne,Z,at.convert(ze),at.convert(ke),0);const tt=C!==null?Ne.get(C).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,tt);const ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gv(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,k),O.deleteBuffer(Be),O.deleteSync(ct),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,te=0){L.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);const ne=Math.pow(2,-te),Z=Math.floor(L.image.width*ne),k=Math.floor(L.image.height*ne),he=q!==null?q.x:0,me=q!==null?q.y:0;D.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,he,me,Z,k),xe.unbindTexture()},this.copyTextureToTexture=function(L,q,te=null,ne=null,Z=0){L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,L=arguments[1],q=arguments[2],Z=arguments[3]||0,te=null);let k,he,me,Ee,ze,ke,Be,tt,ct;const it=L.isCompressedTexture?L.mipmaps[Z]:L.image;te!==null?(k=te.max.x-te.min.x,he=te.max.y-te.min.y,me=te.isBox3?te.max.z-te.min.z:1,Ee=te.min.x,ze=te.min.y,ke=te.isBox3?te.min.z:0):(k=it.width,he=it.height,me=it.depth||1,Ee=0,ze=0,ke=0),ne!==null?(Be=ne.x,tt=ne.y,ct=ne.z):(Be=0,tt=0,ct=0);const wt=at.convert(q.format),et=at.convert(q.type);let Xe;q.isData3DTexture?(D.setTexture3D(q,0),Xe=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),Xe=O.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),Xe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);const Ut=O.getParameter(O.UNPACK_ROW_LENGTH),ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),dt=O.getParameter(O.UNPACK_SKIP_PIXELS),en=O.getParameter(O.UNPACK_SKIP_ROWS),rn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,it.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,it.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ee),O.pixelStorei(O.UNPACK_SKIP_ROWS,ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ke);const Uo=L.isDataArrayTexture||L.isData3DTexture,Tt=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Pn=Ne.get(L),Ci=Ne.get(q),Yn=Ne.get(Pn.__renderTarget),io=Ne.get(Ci.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Yn.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let oo=0;oo<me;oo++)Uo&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,Z,ke+oo),L.isDepthTexture?(Tt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(q).__webglTexture,Z,ct+oo),O.blitFramebuffer(Ee,ze,k,he,Be,tt,k,he,O.DEPTH_BUFFER_BIT,O.NEAREST)):Tt?O.copyTexSubImage3D(Xe,Z,Be,tt,ct+oo,Ee,ze,k,he):O.copyTexSubImage2D(Xe,Z,Be,tt,ct+oo,Ee,ze,k,he);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Tt?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Xe,Z,Be,tt,ct,k,he,me,wt,et,it.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Xe,Z,Be,tt,ct,k,he,me,wt,it.data):O.texSubImage3D(Xe,Z,Be,tt,ct,k,he,me,wt,et,it):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Z,Be,tt,k,he,wt,et,it.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Z,Be,tt,it.width,it.height,wt,it.data):O.texSubImage2D(O.TEXTURE_2D,Z,Be,tt,k,he,wt,et,it);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ut),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,en),O.pixelStorei(O.UNPACK_SKIP_IMAGES,rn),Z===0&&q.generateMipmaps&&O.generateMipmap(Xe),xe.unbindTexture()},this.copyTextureToTexture3D=function(L,q,te=null,ne=null,Z=0){return L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,L=arguments[2],q=arguments[3],Z=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,te,ne,Z)},this.initRenderTarget=function(L){Ne.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,xe.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),n.unpackColorSpace=gt._getUnpackColorSpace()}}class Q0{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=n,this.far=i}clone(){return new Q0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class c1 extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Ax extends Sn{constructor(e=null,n=1,i=1,o,s,r,a,c,l=Xn,u=Xn,f,d){super(null,r,a,c,l,u,o,s,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class no extends eo{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jl=new F,Kl=new F,Hh=new xt,Wr=new xc,hl=new Fa,Cu=new F,Vh=new F;class ed extends Zt{constructor(e=new pt,n=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let o=1,s=n.count;o<s;o++)jl.fromBufferAttribute(n,o-1),Kl.fromBufferAttribute(n,o),i[o]=i[o-1],i[o]+=jl.distanceTo(Kl);e.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(o),hl.radius+=s,e.ray.intersectsSphere(hl)===!1)return;Hh.copy(o).invert(),Wr.copy(e.ray).applyMatrix4(Hh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=l){const p=u.getX(v),y=u.getX(v+1),S=pl(this,e,Wr,c,p,y);S&&n.push(S)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(h),p=pl(this,e,Wr,c,v,m);p&&n.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=l){const p=pl(this,e,Wr,c,v,v+1);p&&n.push(p)}if(this.isLineLoop){const v=pl(this,e,Wr,c,g-1,h);v&&n.push(v)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pl(t,e,n,i,o,s){const r=t.geometry.attributes.position;if(jl.fromBufferAttribute(r,o),Kl.fromBufferAttribute(r,s),n.distanceSqToSegment(jl,Kl,Cu,Vh)>i)return;Cu.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Cu);if(!(c<e.near||c>e.far))return{distance:c,point:Vh.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Wh=new F,Xh=new F;class Ar extends ed{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let o=0,s=n.count;o<s;o+=2)Wh.fromBufferAttribute(n,o),Xh.fromBufferAttribute(n,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Wh.distanceTo(Xh);e.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class u1 extends ed{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class wc extends eo{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $h=new xt,i0=new xc,ml=new Fa,gl=new F;class td extends Zt{constructor(e=new pt,n=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(o),ml.radius+=s,e.ray.intersectsSphere(ml)===!1)return;$h.copy(o).invert(),i0.copy(e.ray).applyMatrix4($h);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let g=d,v=h;g<v;g++){const m=l.getX(g);gl.fromBufferAttribute(f,m),Yh(gl,m,c,o,e,n,this)}}else{const d=Math.max(0,r.start),h=Math.min(f.count,r.start+r.count);for(let g=d,v=h;g<v;g++)gl.fromBufferAttribute(f,g),Yh(gl,g,c,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const o=n[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yh(t,e,n,i,o,s,r){const a=i0.distanceSqToPoint(t);if(a<n){const c=new F;i0.closestPointToPoint(t,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Cx extends Sn{constructor(e,n,i,o,s,r,a,c,l){super(e,n,i,o,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,o=this.getPoint(0),s=0;n.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),s+=i.distanceTo(o),n.push(s),o=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let o=0;const s=i.length;let r;n?r=n:r=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-r,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===r)return o/(s-1);const u=i[o],d=i[o+1]-u,h=(r-u)/d;return(o+h)/(s-1)}getTangent(e,n){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=n||(r.isVector2?new ge:new F);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new F,o=[],s=[],r=[],a=new F,c=new xt;for(let h=0;h<=e;h++){const g=h/e;o[h]=this.getTangentAt(g,new F)}s[0]=new F,r[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(o[h-1],o[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(fn(o[h-1].dot(o[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(o[h],s[h])}if(n===!0){let h=Math.acos(fn(s[0].dot(s[e]),-1,1));h/=e,o[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],h*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nd extends Ti{constructor(e=0,n=0,i=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,n=new ge){const i=n,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Rx extends nd{constructor(e,n,i,o,s,r){super(e,n,i,i,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function id(){let t=0,e=0,n=0,i=0;function o(s,r,a,c){t=s,e=a,n=-3*s+3*r-2*a-c,i=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){o(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,f){let d=(r-s)/l-(a-s)/(l+u)+(a-r)/u,h=(a-r)/u-(c-r)/(u+f)+(c-a)/f;d*=u,h*=u,o(r,a,d,h)},calc:function(s){const r=s*s,a=r*s;return t+e*s+n*r+i*a}}}const vl=new F,Ru=new id,Pu=new id,Lu=new id;class Px extends Ti{constructor(e=[],n=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=o}getPoint(e,n=new F){const i=n,o=this.points,s=o.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%s]:(vl.subVectors(o[0],o[1]).add(o[0]),l=vl);const f=o[a%s],d=o[(a+1)%s];if(this.closed||a+2<s?u=o[(a+2)%s]:(vl.subVectors(o[s-1],o[s-2]).add(o[s-1]),u=vl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ru.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,v,m),Pu.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,v,m),Lu.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Ru.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Pu.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Lu.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(Ru.calc(c),Pu.calc(c),Lu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const o=e.points[n];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const o=this.points[n];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const o=e.points[n];this.points.push(new F().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qh(t,e,n,i,o){const s=(i-e)*.5,r=(o-n)*.5,a=t*t,c=t*a;return(2*n-2*i+s+r)*c+(-3*n+3*i-2*s-r)*a+s*t+n}function Lx(t,e){const n=1-t;return n*n*e}function Ix(t,e){return 2*(1-t)*t*e}function Nx(t,e){return t*t*e}function ca(t,e,n,i){return Lx(t,e)+Ix(t,n)+Nx(t,i)}function Dx(t,e){const n=1-t;return n*n*n*e}function Ux(t,e){const n=1-t;return 3*n*n*t*e}function Ox(t,e){return 3*(1-t)*t*t*e}function Fx(t,e){return t*t*t*e}function ua(t,e,n,i,o){return Dx(t,e)+Ux(t,n)+Ox(t,i)+Fx(t,o)}class f1 extends Ti{constructor(e=new ge,n=new ge,i=new ge,o=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=o}getPoint(e,n=new ge){const i=n,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(ua(e,o.x,s.x,r.x,a.x),ua(e,o.y,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zx extends Ti{constructor(e=new F,n=new F,i=new F,o=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=o}getPoint(e,n=new F){const i=n,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(ua(e,o.x,s.x,r.x,a.x),ua(e,o.y,s.y,r.y,a.y),ua(e,o.z,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class d1 extends Ti{constructor(e=new ge,n=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ge){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ge){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bx extends Ti{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h1 extends Ti{constructor(e=new ge,n=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ge){const i=n,o=this.v0,s=this.v1,r=this.v2;return i.set(ca(e,o.x,s.x,r.x),ca(e,o.y,s.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kx extends Ti{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){const i=n,o=this.v0,s=this.v1,r=this.v2;return i.set(ca(e,o.x,s.x,r.x),ca(e,o.y,s.y,r.y),ca(e,o.z,s.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p1 extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ge){const i=n,o=this.points,s=(o.length-1)*e,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],l=o[r],u=o[r>o.length-2?o.length-1:r+1],f=o[r>o.length-3?o.length-1:r+2];return i.set(qh(a,c.x,l.x,u.x,f.x),qh(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const o=e.points[n];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const o=this.points[n];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const o=e.points[n];this.points.push(new ge().fromArray(o))}return this}}var o0=Object.freeze({__proto__:null,ArcCurve:Rx,CatmullRomCurve3:Px,CubicBezierCurve:f1,CubicBezierCurve3:zx,EllipseCurve:nd,LineCurve:d1,LineCurve3:Bx,QuadraticBezierCurve:h1,QuadraticBezierCurve3:kx,SplineCurve:p1});class Gx extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new o0[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const r=o[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,o=this.curves.length;i<o;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const o=e.curves[n];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const o=this.curves[n];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const o=e.curves[n];this.curves.push(new o0[o.type]().fromJSON(o))}return this}}class s0 extends Gx{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new d1(this.currentPoint.clone(),new ge(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,o){const s=new h1(this.currentPoint.clone(),new ge(e,n),new ge(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(e,n,i,o,s,r){const a=new f1(this.currentPoint.clone(),new ge(e,n),new ge(i,o),new ge(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new p1(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,o,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,n+c,i,o,s,r),this}absarc(e,n,i,o,s,r){return this.absellipse(e,n,i,i,o,s,r),this}ellipse(e,n,i,o,s,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,n+u,i,o,s,r,a,c),this}absellipse(e,n,i,o,s,r,a,c){const l=new nd(e,n,i,o,s,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tc extends pt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],n=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:o},n=Math.floor(n),o=fn(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],l=[],u=1/n,f=new F,d=new ge,h=new F,g=new F,v=new F;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let y=0;y<=n;y++){const S=i+y*u*o,_=Math.sin(S),R=Math.cos(S);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*_,f.y=e[w].y,f.z=e[w].x*R,r.push(f.x,f.y,f.z),d.x=y/n,d.y=w/(e.length-1),a.push(d.x,d.y);const T=c[3*w+0]*_,C=c[3*w+1],M=c[3*w+0]*R;l.push(T,C,M)}}for(let y=0;y<n;y++)for(let S=0;S<e.length-1;S++){const _=S+y*e.length,R=_,w=_+e.length,T=_+e.length+1,C=_+1;s.push(R,w,C),s.push(T,C,w)}this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.points,e.segments,e.phiStart,e.phiLength)}}class Ba extends Tc{constructor(e=1,n=1,i=4,o=8){const s=new s0;s.absarc(0,-n/2,e,Math.PI*1.5,0),s.absarc(0,n/2,e,0,Math.PI*.5),super(s.getPoints(i),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:n,capSegments:i,radialSegments:o}}static fromJSON(e){return new Ba(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ec extends pt{constructor(e=1,n=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:o},n=Math.max(3,n);const s=[],r=[],a=[],c=[],l=new F,u=new ge;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){const h=i+f/n*o;l.x=e*Math.cos(h),l.y=e*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends pt{constructor(e=1,n=1,i=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),s=Math.floor(s);const u=[],f=[],d=[],h=[];let g=0;const v=[],m=i/2;let p=0;y(),r===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(h,2));function y(){const _=new F,R=new F;let w=0;const T=(n-e)/i;for(let C=0;C<=s;C++){const M=[],x=C/s,E=x*(n-e)+e;for(let N=0;N<=o;N++){const U=N/o,z=U*c+a,B=Math.sin(z),I=Math.cos(z);R.x=E*B,R.y=-x*i+m,R.z=E*I,f.push(R.x,R.y,R.z),_.set(B,T,I).normalize(),d.push(_.x,_.y,_.z),h.push(U,1-x),M.push(g++)}v.push(M)}for(let C=0;C<o;C++)for(let M=0;M<s;M++){const x=v[M][C],E=v[M+1][C],N=v[M+1][C+1],U=v[M][C+1];(e>0||M!==0)&&(u.push(x,E,U),w+=3),(n>0||M!==s-1)&&(u.push(E,N,U),w+=3)}l.addGroup(p,w,0),p+=w}function S(_){const R=g,w=new ge,T=new F;let C=0;const M=_===!0?e:n,x=_===!0?1:-1;for(let N=1;N<=o;N++)f.push(0,m*x,0),d.push(0,x,0),h.push(.5,.5),g++;const E=g;for(let N=0;N<=o;N++){const z=N/o*c+a,B=Math.cos(z),I=Math.sin(z);T.x=M*I,T.y=m*x,T.z=M*B,f.push(T.x,T.y,T.z),d.push(0,x,0),w.x=B*.5+.5,w.y=I*.5*x+.5,h.push(w.x,w.y),g++}for(let N=0;N<o;N++){const U=R+N,z=E+N;_===!0?u.push(z,z+1,U):u.push(z+1,z,U),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ys extends ht{constructor(e=1,n=1,i=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,e,n,i,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ys(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class od extends pt{constructor(e=[],n=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:o};const s=[],r=[];a(o),l(i),u(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new F,_=new F,R=new F;for(let w=0;w<n.length;w+=3)h(n[w+0],S),h(n[w+1],_),h(n[w+2],R),c(S,_,R,y)}function c(y,S,_,R){const w=R+1,T=[];for(let C=0;C<=w;C++){T[C]=[];const M=y.clone().lerp(_,C/w),x=S.clone().lerp(_,C/w),E=w-C;for(let N=0;N<=E;N++)N===0&&C===w?T[C][N]=M:T[C][N]=M.clone().lerp(x,N/E)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const x=Math.floor(M/2);M%2===0?(d(T[C][x+1]),d(T[C+1][x]),d(T[C][x])):(d(T[C][x+1]),d(T[C+1][x+1]),d(T[C+1][x]))}}function l(y){const S=new F;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(y),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function u(){const y=new F;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const _=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;r.push(_,1-R)}g(),f()}function f(){for(let y=0;y<r.length;y+=6){const S=r[y+0],_=r[y+2],R=r[y+4],w=Math.max(S,_,R),T=Math.min(S,_,R);w>.9&&T<.1&&(S<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function h(y,S){const _=y*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function g(){const y=new F,S=new F,_=new F,R=new F,w=new ge,T=new ge,C=new ge;for(let M=0,x=0;M<s.length;M+=9,x+=6){y.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),C.set(r[x+4],r[x+5]),R.copy(y).add(S).add(_).divideScalar(3);const E=m(R);v(w,x+0,y,E),v(T,x+2,S,E),v(C,x+4,_,E)}}function v(y,S,_,R){R<0&&y.x===1&&(r[S]=y.x-1),_.x===0&&_.z===0&&(r[S]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new od(e.vertices,e.indices,e.radius,e.details)}}const yl=new F,_l=new F,Iu=new F,Sl=new Jn;class sd extends pt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const o=Math.pow(10,4),s=Math.cos(Gl*n),r=e.getIndex(),a=e.getAttribute("position"),c=r?r.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),d={},h=[];for(let g=0;g<c;g+=3){r?(l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:m,c:p}=Sl;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Sl.getNormal(Iu),f[0]=`${Math.round(v.x*o)},${Math.round(v.y*o)},${Math.round(v.z*o)}`,f[1]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,f[2]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const S=(y+1)%3,_=f[y],R=f[S],w=Sl[u[y]],T=Sl[u[S]],C=`${_}_${R}`,M=`${R}_${_}`;M in d&&d[M]?(Iu.dot(d[M].normal)<=s&&(h.push(w.x,w.y,w.z),h.push(T.x,T.y,T.z)),d[M]=null):C in d||(d[C]={index0:l[y],index1:l[S],normal:Iu.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];yl.fromBufferAttribute(a,v),_l.fromBufferAttribute(a,m),h.push(yl.x,yl.y,yl.z),h.push(_l.x,_l.y,_l.z)}this.setAttribute("position",new je(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Cr extends s0{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,o=this.holes.length;i<o;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const o=e.holes[n];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const o=this.holes[n];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const o=e.holes[n];this.holes.push(new s0().fromJSON(o))}return this}}const Hx={triangulate:function(t,e,n=2){const i=e&&e.length,o=i?e[0]*n:t.length;let s=m1(t,0,o,n,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l,u,f,d,h;if(i&&(s=Yx(t,e,s,n)),t.length>80*n){a=l=t[0],c=u=t[1];for(let g=n;g<o;g+=n)f=t[g],d=t[g+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return Ca(s,r,n,a,c,h,0),r}};function m1(t,e,n,i,o){let s,r;if(o===oM(t,e,n,i)>0)for(s=e;s<n;s+=i)r=Zh(s,t[s],t[s+1],r);else for(s=n-i;s>=e;s-=i)r=Zh(s,t[s],t[s+1],r);return r&&Ac(r,r.next)&&(Pa(r),r=r.next),r}function gs(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ac(n,n.next)||Nt(n.prev,n,n.next)===0)){if(Pa(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ca(t,e,n,i,o,s,r){if(!t)return;!r&&s&&Jx(t,i,o,s);let a=t,c,l;for(;t.prev!==t.next;){if(c=t.prev,l=t.next,s?Wx(t,i,o,s):Vx(t)){e.push(c.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),Pa(t),t=l.next,a=l.next;continue}if(t=l,t===a){r?r===1?(t=Xx(gs(t),e,n),Ca(t,e,n,i,o,s,2)):r===2&&$x(t,e,n,i,o,s):Ca(gs(t),e,n,i,o,s,1);break}}}function Vx(t){const e=t.prev,n=t,i=t.next;if(Nt(e,n,i)>=0)return!1;const o=e.x,s=n.x,r=i.x,a=e.y,c=n.y,l=i.y,u=o<s?o<r?o:r:s<r?s:r,f=a<c?a<l?a:l:c<l?c:l,d=o>s?o>r?o:r:s>r?s:r,h=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Zs(o,a,s,c,r,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wx(t,e,n,i){const o=t.prev,s=t,r=t.next;if(Nt(o,s,r)>=0)return!1;const a=o.x,c=s.x,l=r.x,u=o.y,f=s.y,d=r.y,h=a<c?a<l?a:l:c<l?c:l,g=u<f?u<d?u:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,m=u>f?u>d?u:d:f>d?f:d,p=r0(h,g,e,n,i),y=r0(v,m,e,n,i);let S=t.prevZ,_=t.nextZ;for(;S&&S.z>=p&&_&&_.z<=y;){if(S.x>=h&&S.x<=v&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&Zs(a,u,c,f,l,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=h&&_.x<=v&&_.y>=g&&_.y<=m&&_!==o&&_!==r&&Zs(a,u,c,f,l,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=v&&S.y>=g&&S.y<=m&&S!==o&&S!==r&&Zs(a,u,c,f,l,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=h&&_.x<=v&&_.y>=g&&_.y<=m&&_!==o&&_!==r&&Zs(a,u,c,f,l,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xx(t,e,n){let i=t;do{const o=i.prev,s=i.next.next;!Ac(o,s)&&g1(o,i,i.next,s)&&Ra(o,s)&&Ra(s,o)&&(e.push(o.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Pa(i),Pa(i.next),i=t=s),i=i.next}while(i!==t);return gs(i)}function $x(t,e,n,i,o,s){let r=t;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&tM(r,a)){let c=v1(r,a);r=gs(r,r.next),c=gs(c,c.next),Ca(r,e,n,i,o,s,0),Ca(c,e,n,i,o,s,0);return}a=a.next}r=r.next}while(r!==t)}function Yx(t,e,n,i){const o=[];let s,r,a,c,l;for(s=0,r=e.length;s<r;s++)a=e[s]*i,c=s<r-1?e[s+1]*i:t.length,l=m1(t,a,c,i,!1),l===l.next&&(l.steiner=!0),o.push(eM(l));for(o.sort(qx),s=0;s<o.length;s++)n=Zx(o[s],n);return n}function qx(t,e){return t.x-e.x}function Zx(t,e){const n=jx(t,e);if(!n)return e;const i=v1(n,t);return gs(i,i.next),gs(n,n.next)}function jx(t,e){let n=e,i=-1/0,o;const s=t.x,r=t.y;do{if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>i&&(i=d,o=n.x<n.next.x?n:n.next,d===s))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0,f;n=o;do s>=n.x&&n.x>=c&&s!==n.x&&Zs(r<l?s:i,r,c,l,r<l?i:s,r,n.x,n.y)&&(f=Math.abs(r-n.y)/(s-n.x),Ra(n,t)&&(f<u||f===u&&(n.x>o.x||n.x===o.x&&Kx(o,n)))&&(o=n,u=f)),n=n.next;while(n!==a);return o}function Kx(t,e){return Nt(t.prev,t,e.prev)<0&&Nt(e.next,t,t.next)<0}function Jx(t,e,n,i){let o=t;do o.z===0&&(o.z=r0(o.x,o.y,e,n,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==t);o.prevZ.nextZ=null,o.prevZ=null,Qx(o)}function Qx(t){let e,n,i,o,s,r,a,c,l=1;do{for(n=t,t=null,s=null,r=0;n;){for(r++,i=n,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||n.z<=i.z)?(o=n,n=n.nextZ,a--):(o=i,i=i.nextZ,c--),s?s.nextZ=o:t=o,o.prevZ=s,s=o;n=i}s.nextZ=null,l*=2}while(r>1);return t}function r0(t,e,n,i,o){return t=(t-n)*o|0,e=(e-i)*o|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function eM(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Zs(t,e,n,i,o,s,r,a){return(o-r)*(e-a)>=(t-r)*(s-a)&&(t-r)*(i-a)>=(n-r)*(e-a)&&(n-r)*(s-a)>=(o-r)*(i-a)}function tM(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!nM(t,e)&&(Ra(t,e)&&Ra(e,t)&&iM(t,e)&&(Nt(t.prev,t,e.prev)||Nt(t,e.prev,e))||Ac(t,e)&&Nt(t.prev,t,t.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ac(t,e){return t.x===e.x&&t.y===e.y}function g1(t,e,n,i){const o=xl(Nt(t,e,n)),s=xl(Nt(t,e,i)),r=xl(Nt(n,i,t)),a=xl(Nt(n,i,e));return!!(o!==s&&r!==a||o===0&&bl(t,n,e)||s===0&&bl(t,i,e)||r===0&&bl(n,t,i)||a===0&&bl(n,e,i))}function bl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function xl(t){return t>0?1:t<0?-1:0}function nM(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&g1(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ra(t,e){return Nt(t.prev,t,t.next)<0?Nt(t,e,t.next)>=0&&Nt(t,t.prev,e)>=0:Nt(t,e,t.prev)<0||Nt(t,t.next,e)<0}function iM(t,e){let n=t,i=!1;const o=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&o<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function v1(t,e){const n=new a0(t.i,t.x,t.y),i=new a0(e.i,e.x,e.y),o=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=o,o.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Zh(t,e,n,i){const o=new a0(t,e,n);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Pa(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function a0(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function oM(t,e,n,i){let o=0;for(let s=e,r=n-i;s<n;s+=i)o+=(t[r]-t[s])*(t[s+1]+t[r+1]),r=s;return o}class Ao{static area(e){const n=e.length;let i=0;for(let o=n-1,s=0;s<n;o=s++)i+=e[o].x*e[s].y-e[s].x*e[o].y;return i*.5}static isClockWise(e){return Ao.area(e)<0}static triangulateShape(e,n){const i=[],o=[],s=[];jh(e),Kh(i,e);let r=e.length;n.forEach(jh);for(let c=0;c<n.length;c++)o.push(r),r+=n[c].length,Kh(i,n[c]);const a=Hx.triangulate(i,o);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function jh(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Kh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class hr extends pt{constructor(e=new Cr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,o=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];r(l)}this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(s,2)),this.computeVertexNormals();function r(a){const c=[],l=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,h=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:h-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const p=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:sM;let S,_=!1,R,w,T,C;p&&(S=p.getSpacedPoints(u),_=!0,d=!1,R=p.computeFrenetFrames(u,!1),w=new F,T=new F,C=new F),d||(m=0,h=0,g=0,v=0);const M=a.extractPoints(l);let x=M.shape;const E=M.holes;if(!Ao.isClockWise(x)){x=x.reverse();for(let K=0,se=E.length;K<se;K++){const O=E[K];Ao.isClockWise(O)&&(E[K]=O.reverse())}}const U=Ao.triangulateShape(x,E),z=x;for(let K=0,se=E.length;K<se;K++){const O=E[K];x=x.concat(O)}function B(K,se,O){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(se,O)}const I=x.length,V=U.length;function H(K,se,O){let Se,de,Ce;const xe=K.x-se.x,Ze=K.y-se.y,Ne=O.x-K.x,D=O.y-K.y,A=xe*xe+Ze*Ze,Y=xe*D-Ze*Ne;if(Math.abs(Y)>Number.EPSILON){const ie=Math.sqrt(A),ae=Math.sqrt(Ne*Ne+D*D),re=se.x-Ze/ie,He=se.y+xe/ie,Te=O.x-D/ae,Pe=O.y+Ne/ae,ot=((Te-re)*D-(Pe-He)*Ne)/(xe*D-Ze*Ne);Se=re+xe*ot-K.x,de=He+Ze*ot-K.y;const Me=Se*Se+de*de;if(Me<=2)return new ge(Se,de);Ce=Math.sqrt(Me/2)}else{let ie=!1;xe>Number.EPSILON?Ne>Number.EPSILON&&(ie=!0):xe<-Number.EPSILON?Ne<-Number.EPSILON&&(ie=!0):Math.sign(Ze)===Math.sign(D)&&(ie=!0),ie?(Se=-Ze,de=xe,Ce=Math.sqrt(A)):(Se=xe,de=Ze,Ce=Math.sqrt(A/2))}return new ge(Se/Ce,de/Ce)}const j=[];for(let K=0,se=z.length,O=se-1,Se=K+1;K<se;K++,O++,Se++)O===se&&(O=0),Se===se&&(Se=0),j[K]=H(z[K],z[O],z[Se]);const $=[];let Q,ue=j.concat();for(let K=0,se=E.length;K<se;K++){const O=E[K];Q=[];for(let Se=0,de=O.length,Ce=de-1,xe=Se+1;Se<de;Se++,Ce++,xe++)Ce===de&&(Ce=0),xe===de&&(xe=0),Q[Se]=H(O[Se],O[Ce],O[xe]);$.push(Q),ue=ue.concat(Q)}for(let K=0;K<m;K++){const se=K/m,O=h*Math.cos(se*Math.PI/2),Se=g*Math.sin(se*Math.PI/2)+v;for(let de=0,Ce=z.length;de<Ce;de++){const xe=B(z[de],j[de],Se);ee(xe.x,xe.y,-O)}for(let de=0,Ce=E.length;de<Ce;de++){const xe=E[de];Q=$[de];for(let Ze=0,Ne=xe.length;Ze<Ne;Ze++){const D=B(xe[Ze],Q[Ze],Se);ee(D.x,D.y,-O)}}}const ye=g+v;for(let K=0;K<I;K++){const se=d?B(x[K],ue[K],ye):x[K];_?(T.copy(R.normals[0]).multiplyScalar(se.x),w.copy(R.binormals[0]).multiplyScalar(se.y),C.copy(S[0]).add(T).add(w),ee(C.x,C.y,C.z)):ee(se.x,se.y,0)}for(let K=1;K<=u;K++)for(let se=0;se<I;se++){const O=d?B(x[se],ue[se],ye):x[se];_?(T.copy(R.normals[K]).multiplyScalar(O.x),w.copy(R.binormals[K]).multiplyScalar(O.y),C.copy(S[K]).add(T).add(w),ee(C.x,C.y,C.z)):ee(O.x,O.y,f/u*K)}for(let K=m-1;K>=0;K--){const se=K/m,O=h*Math.cos(se*Math.PI/2),Se=g*Math.sin(se*Math.PI/2)+v;for(let de=0,Ce=z.length;de<Ce;de++){const xe=B(z[de],j[de],Se);ee(xe.x,xe.y,f+O)}for(let de=0,Ce=E.length;de<Ce;de++){const xe=E[de];Q=$[de];for(let Ze=0,Ne=xe.length;Ze<Ne;Ze++){const D=B(xe[Ze],Q[Ze],Se);_?ee(D.x,D.y+S[u-1].y,S[u-1].x+O):ee(D.x,D.y,f+O)}}}G(),J();function G(){const K=o.length/3;if(d){let se=0,O=I*se;for(let Se=0;Se<V;Se++){const de=U[Se];_e(de[2]+O,de[1]+O,de[0]+O)}se=u+m*2,O=I*se;for(let Se=0;Se<V;Se++){const de=U[Se];_e(de[0]+O,de[1]+O,de[2]+O)}}else{for(let se=0;se<V;se++){const O=U[se];_e(O[2],O[1],O[0])}for(let se=0;se<V;se++){const O=U[se];_e(O[0]+I*u,O[1]+I*u,O[2]+I*u)}}i.addGroup(K,o.length/3-K,0)}function J(){const K=o.length/3;let se=0;fe(z,se),se+=z.length;for(let O=0,Se=E.length;O<Se;O++){const de=E[O];fe(de,se),se+=de.length}i.addGroup(K,o.length/3-K,1)}function fe(K,se){let O=K.length;for(;--O>=0;){const Se=O;let de=O-1;de<0&&(de=K.length-1);for(let Ce=0,xe=u+m*2;Ce<xe;Ce++){const Ze=I*Ce,Ne=I*(Ce+1),D=se+Se+Ze,A=se+de+Ze,Y=se+de+Ne,ie=se+Se+Ne;we(D,A,Y,ie)}}}function ee(K,se,O){c.push(K),c.push(se),c.push(O)}function _e(K,se,O){Ae(K),Ae(se),Ae(O);const Se=o.length/3,de=y.generateTopUV(i,o,Se-3,Se-2,Se-1);Ye(de[0]),Ye(de[1]),Ye(de[2])}function we(K,se,O,Se){Ae(K),Ae(se),Ae(Se),Ae(se),Ae(O),Ae(Se);const de=o.length/3,Ce=y.generateSideWallUV(i,o,de-6,de-3,de-2,de-1);Ye(Ce[0]),Ye(Ce[1]),Ye(Ce[3]),Ye(Ce[1]),Ye(Ce[2]),Ye(Ce[3])}function Ae(K){o.push(c[K*3+0]),o.push(c[K*3+1]),o.push(c[K*3+2])}function Ye(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return rM(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=n[e.shapes[s]];i.push(a)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new o0[o.type]().fromJSON(o)),new hr(i,e.options)}}const sM={generateTopUV:function(t,e,n,i,o){const s=e[n*3],r=e[n*3+1],a=e[i*3],c=e[i*3+1],l=e[o*3],u=e[o*3+1];return[new ge(s,r),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(t,e,n,i,o,s){const r=e[n*3],a=e[n*3+1],c=e[n*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[o*3],h=e[o*3+1],g=e[o*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new ge(r,1-c),new ge(l,1-f),new ge(d,1-g),new ge(v,1-p)]:[new ge(a,1-c),new ge(u,1-f),new ge(h,1-g),new ge(m,1-p)]}};function rM(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,o=t.length;i<o;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class _s extends od{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new _s(e.radius,e.detail)}}class us extends pt{constructor(e=new Cr([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],o=[],s=[],r=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(s,3)),this.setAttribute("uv",new je(r,2));function l(u){const f=o.length/3,d=u.extractPoints(n);let h=d.shape;const g=d.holes;Ao.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Ao.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=Ao.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];h=h.concat(y)}for(let m=0,p=h.length;m<p;m++){const y=h[m];o.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],S=y[0]+f,_=y[1]+f,R=y[2]+f;i.push(S,_,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return aM(n,e)}static fromJSON(e,n){const i=[];for(let o=0,s=e.shapes.length;o<s;o++){const r=n[e.shapes[o]];i.push(r)}return new us(i,e.curveSegments)}}function aM(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const o=t[n];e.shapes.push(o.uuid)}else e.shapes.push(t.uuid);return e}class jt extends pt{constructor(e=1,n=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],f=new F,d=new F,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],S=p/i;let _=0;p===0&&r===0?_=.5/n:p===i&&c===Math.PI&&(_=-.5/n);for(let R=0;R<=n;R++){const w=R/n;f.x=-e*Math.cos(o+w*s)*Math.sin(r+S*a),f.y=e*Math.cos(r+S*a),f.z=e*Math.sin(o+w*s)*Math.sin(r+S*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(w+_,1-S),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<n;y++){const S=u[p][y+1],_=u[p][y],R=u[p+1][y],w=u[p+1][y+1];(p!==0||r>0)&&h.push(S,_,w),(p!==i-1||c<Math.PI)&&h.push(_,R,w)}this.setIndex(h),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ss extends pt{constructor(e=1,n=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const r=[],a=[],c=[],l=[],u=new F,f=new F,d=new F;for(let h=0;h<=i;h++)for(let g=0;g<=o;g++){const v=g/o*s,m=h/i*Math.PI*2;f.x=(e+n*Math.cos(m))*Math.cos(v),f.y=(e+n*Math.cos(m))*Math.sin(v),f.z=n*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/o),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=o;g++){const v=(o+1)*h+g-1,m=(o+1)*(h-1)+g-1,p=(o+1)*(h-1)+g,y=(o+1)*h+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lM extends yn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class It extends eo{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$m,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class y1 extends Zt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class _1 extends y1{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Nu=new xt,Jh=new F,Qh=new F;class cM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new j0,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jh),Qh.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Qh),n.updateMatrixWorld(),Nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class uM extends cM{constructor(){super(new K0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class S1 extends y1{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new uM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ep(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=ep();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function ep(){return performance.now()}const tp=new xt;class dM{constructor(e,n,i=0,o=1/0){this.ray=new xc(e,n),this.near=i,this.far=o,this.camera=null,this.layers=new Z0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,n=!0,i=[]){return l0(e,this,i,n),i.sort(np),i}intersectObjects(e,n=!0,i=[]){for(let o=0,s=e.length;o<s;o++)l0(e[o],this,i,n);return i.sort(np),i}}function np(t,e){return t.distance-e.distance}function l0(t,e,n,i){let o=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(o=!1),o===!0&&i===!0){const s=t.children;for(let r=0,a=s.length;r<a;r++)l0(s[r],e,n,!0)}}class hM extends Ar{constructor(e=10,n=10,i=4473924,o=8947848){i=new be(i),o=new be(o);const s=n/2,r=e/n,a=e/2,c=[],l=[];for(let d=0,h=0,g=-a;d<=n;d++,g+=r){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const v=d===s?i:o;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}const u=new pt;u.setAttribute("position",new je(c,3)),u.setAttribute("color",new je(l,3));const f=new no({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:G0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=G0);const b1={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Rr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pM=new K0(-1,1,1,-1,0,1);class mM extends pt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const gM=new mM;class rd{constructor(e){this._mesh=new ve(gM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class x1 extends Rr{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Aa.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new rd(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ip extends Rr{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class vM extends Rr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yM{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ge);this._width=i.width,this._height=i.height,n=new gi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ji}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new x1(b1),this.copyPass.material.blending=Zi,this.clock=new fM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ip!==void 0&&(r instanceof ip?i=!0:r instanceof vM&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const _M={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class SM extends Rr{constructor(){super();const e=_M;this.uniforms=Aa.clone(e.uniforms),this.material=new lM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new rd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Im?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===H0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bM extends Rr{constructor(e,n,i=null,o=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(e,n,i){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const xM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class pr extends Rr{constructor(e,n,i,o){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=o,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new gi(s,r,{type:ji}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new gi(s,r,{type:ji});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new gi(s,r,{type:ji});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),r=Math.round(r/2)}const a=xM;this.highPassUniforms=Aa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ge(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=b1;this.copyUniforms=Aa.clone(u.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Yl,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new dn,this.fsQuad=new rd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),o=Math.round(n/2);this.renderTargetBright.setSize(i,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,o),this.renderTargetsVertical[s].setSize(i,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ge(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(e,n,i,o,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=pr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=pr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new yn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}pr.BlurDirectionX=new ge(1,0);pr.BlurDirectionY=new ge(0,1);const MM={uniforms:{tDiffuse:{value:null},uResolution:{value:new ge(1280,720)},uStrength:{value:1},uKuwaharaStrength:{value:0},uPaperStrength:{value:.015},uWarmTint:{value:new F(1.03,1.01,.95)},uShadowLiftTint:{value:new F(.95,.99,1.06)},uShadowLiftAdd:{value:new F(.014,.016,.024)},uContrastMix:{value:.1},uSaturation:{value:1},uVignetteStrength:{value:.12},uGodRaysStrength:{value:0},uGodRaysColor:{value:new be("#ffe8c4")},uLensFlareStrength:{value:0},uChromaticStrength:{value:0},uSunScreenPos:{value:new ge(.5,.75)},uSunVisibility:{value:0}},vertexShader:`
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
      vec2 delta = (uv - sunPos) * (0.78 / 8.0);
      vec2 coord = uv;
      float illuDecay = 1.0;
      float accum = 0.0;
      for (int i = 0; i < 8; i++) {
        coord -= delta;
        vec2 cUv = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, cUv).rgb;
        float sLuma = dot(s, vec3(0.299, 0.587, 0.114));
        float bright = smoothstep(0.66, 0.98, sLuma);
        accum += bright * illuDecay * 0.145;
        illuDecay *= 0.87;
      }
      return uGodRaysColor * accum;
    }

    vec3 computeLensFlare(vec2 uv, vec2 sunPos, float aspect) {
      vec2 diff = uv - sunPos;
      vec2 adiff = vec2(diff.x * aspect, diff.y);
      float dist = length(adiff);
      float coreGlow = exp(-dist * 7.5) * 0.42;
      float anamorphicStreak = exp(-abs(diff.y) * 34.0) * exp(-abs(diff.x) * 2.2) * 0.46;
      float crossMain = (exp(-abs(adiff.x) * 52.0) * exp(-abs(adiff.y) * 5.2) + exp(-abs(adiff.y) * 52.0) * exp(-abs(adiff.x) * 5.2)) * 0.34;
      vec2 diag = vec2(adiff.x + adiff.y, adiff.x - adiff.y) * 0.7071;
      float crossDiag = (exp(-abs(diag.x) * 68.0) * exp(-abs(diag.y) * 7.5) + exp(-abs(diag.y) * 68.0) * exp(-abs(diag.x) * 7.5)) * 0.20;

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

      vec3 flare = uGodRaysColor * (coreGlow + anamorphicStreak + crossMain + crossDiag);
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
  `};function wM(t,e,n,{compact:i=!1}={}){const o=new ge;t.getSize(o);const s=Math.max(1,o.x),r=Math.max(1,o.y),a=i?1.2:1.5,c=new yM(t);c.setPixelRatio(Math.min(window.devicePixelRatio||1,a)),c.setSize(s,r);const l=new bM(n,e),u=new pr(new ge(s,r),.2,.65,.87),f=new x1(MM);f.uniforms.uResolution.value.set(s,r);const d=new SM;return c.addPass(l),c.addPass(u),c.addPass(f),c.addPass(d),{applyTheme(h){const g=(h==null?void 0:h.postprocess)||{},v=f.uniforms;u.strength=g.bloomStrength??.2,u.radius=g.bloomRadius??.65,u.threshold=g.bloomThreshold??.87,v.uKuwaharaStrength.value=g.kuwaharaStrength??0,v.uPaperStrength.value=g.paperStrength??.015;const m=Array.isArray(g.warmTint)?g.warmTint:[1.03,1.01,.95];v.uWarmTint.value.set(m[0],m[1],m[2]);const p=Array.isArray(g.shadowLiftTint)?g.shadowLiftTint:[.95,.99,1.06];v.uShadowLiftTint.value.set(p[0],p[1],p[2]);const y=Array.isArray(g.shadowLiftAdd)?g.shadowLiftAdd:[.014,.016,.024];v.uShadowLiftAdd.value.set(y[0],y[1],y[2]),v.uContrastMix.value=g.contrastMix??.1,v.uSaturation.value=g.saturation??1,v.uVignetteStrength.value=g.vignetteStrength??.12,v.uGodRaysStrength.value=(g.godRaysStrength??0)*(i?.5:1),v.uLensFlareStrength.value=g.lensFlareStrength??0,v.uChromaticStrength.value=g.chromaticStrength??0},updateAtmosphere({sunScreenPos:h,sunVisibility:g,sunColor:v}={}){const m=f.uniforms;h&&typeof h.x=="number"?m.uSunScreenPos.value.set(h.x,h.y):Array.isArray(h)&&h.length>=2&&m.uSunScreenPos.value.set(h[0],h[1]),Number.isFinite(Number(g))&&(m.uSunVisibility.value=Math.max(0,Math.min(1,Number(g)))),v&&m.uGodRaysColor.value.set(v)},render(h){l.scene=h;try{c.render()}catch{t.render(h,e)}},resize(h,g){const v=Math.max(1,h),m=Math.max(1,g);c.setPixelRatio(Math.min(window.devicePixelRatio||1,a)),c.setSize(v,m),u.resolution.set(v,m),f.uniforms.uResolution.value.set(v,m)},dispose(){var h,g;(h=u.dispose)==null||h.call(u),(g=c.dispose)==null||g.call(c)}}}let ka=!1,La=!1;function M1(){if(typeof navigator>"u")return!1;const t=navigator.userAgent||"",e=navigator.maxTouchPoints||0;return/iPad|iPhone|iPod/i.test(t)||navigator.platform==="MacIntel"&&e>1}function w1(){return M1()}function Ia(){var s,r;if(typeof window>"u"||typeof navigator>"u")return!1;const t=navigator.userAgent||"",e=navigator.maxTouchPoints||0,n=!!((r=(s=window.matchMedia)==null?void 0:s.call(window,"(pointer: coarse)"))!=null&&r.matches),i=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Tablet|Mobile/i.test(t),o=navigator.platform==="MacIntel"&&e>1;return i||o||n&&e>0}function op(){if(!Ia())return"desktop";const t=typeof navigator<"u"&&navigator.userAgent||"",e=typeof navigator<"u"&&navigator.maxTouchPoints||0,n=typeof navigator<"u"&&navigator.platform==="MacIntel"&&e>1,i=typeof window<"u"?Math.min(window.innerWidth||0,window.innerHeight||0):0;return/iPad|Tablet/i.test(t)||n||i>=600?"tablet":"phone"}function T1(){return ka}function E1(){if(typeof window>"u")return{width:1280,height:720,rotated:!1};const t=window.visualViewport,e=Math.max(1,Math.round((t==null?void 0:t.width)||window.innerWidth||1280)),n=Math.max(1,Math.round((t==null?void 0:t.height)||window.innerHeight||720));return ka?{width:n,height:e,rotated:!0}:{width:e,height:n,rotated:!1}}function ad(t,e,n=ka){return n?{dx:e,dy:-t}:{dx:t,dy:e}}function A1(t,e,n,i=ka){const o=n.left+n.width/2,s=n.top+n.height/2;return ad(t-o,e-s,i)}async function oa(){if(typeof screen>"u"||!screen.orientation||typeof screen.orientation.lock!="function")return!1;for(const t of["landscape","landscape-primary"])try{return await screen.orientation.lock(t),!0}catch{}return!1}function C1(){var t,e,n,i,o;if(typeof window>"u")return!1;try{if((e=(t=window.matchMedia)==null?void 0:t.call(window,"(display-mode: fullscreen)"))!=null&&e.matches||(i=(n=window.matchMedia)==null?void 0:n.call(window,"(display-mode: standalone)"))!=null&&i.matches||((o=window.navigator)==null?void 0:o.standalone)===!0)return!0}catch{}return!1}function sp(){if(typeof document>"u")return!1;const t=document.documentElement;return!t||document.fullscreenEnabled===!1?!1:!!(t.requestFullscreen||t.webkitRequestFullscreen)}function fs(){return typeof document>"u"?!1:!!(document.fullscreenElement||document.webkitFullscreenElement)}function R1(){var n;const t=Ia();if(w1()){if(La=!0,typeof document<"u"&&((n=document.body)==null||n.classList.add("pseudo-fullscreen")),typeof window<"u"){try{window.scrollTo(0,1)}catch{}window.dispatchEvent(new Event("resize"))}return t&&oa(),Promise.resolve(!0)}if(typeof document>"u"||C1()||fs())return t&&oa(),Promise.resolve(!0);const e=document.documentElement;if(!e)return Promise.resolve(!1);try{if(typeof e.requestFullscreen=="function"){let i;try{i=e.requestFullscreen({navigationUI:"hide"})}catch{i=e.requestFullscreen()}return Promise.resolve(i).then(()=>(t&&oa(),!0)).catch(()=>!1)}if(typeof e.webkitRequestFullscreen=="function")return e.webkitRequestFullscreen(),t&&oa(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}function TM(){var t;if(La)return La=!1,typeof document<"u"&&((t=document.body)==null||t.classList.remove("pseudo-fullscreen")),Promise.resolve(!0);if(typeof document>"u"||!fs())return Promise.resolve(!1);try{if(typeof document.exitFullscreen=="function")return Promise.resolve(document.exitFullscreen()).then(()=>!0).catch(()=>!1);if(typeof document.webkitExitFullscreen=="function")return document.webkitExitFullscreen(),Promise.resolve(!0)}catch{}return Promise.resolve(!1)}async function EM(){if(fs())return await TM(),{supported:sp(),active:fs()};const t=sp(),e=await R1();return{supported:t&&e,active:fs()}}function AM(t){var r,a;if(typeof window>"u"||typeof document>"u")return()=>{};Ia()&&oa();let e=0,n=0;const i=()=>{const c=window.visualViewport,l=Math.round((c==null?void 0:c.width)||window.innerWidth||0),u=Math.round((c==null?void 0:c.height)||window.innerHeight||0),f=Math.round((c==null?void 0:c.offsetLeft)||0),d=Math.round((c==null?void 0:c.offsetTop)||0),h=Ia(),g=M1();g&&(La=!0);const v=h&&u>l&&l>0;ka=v,document.body&&(document.body.classList.toggle("mobile-auto-landscape",v),document.body.classList.toggle("mobile-landscape",h),document.body.classList.toggle("apple-touch",g),document.body.classList.toggle("pseudo-fullscreen",La),document.body.classList.toggle("app-fullscreen",fs()));const m=v?u:l,p=v?l:u,y=document.documentElement.style;y.setProperty("--app-offset-x",`${f}px`),y.setProperty("--app-offset-y",`${d}px`),l>0&&y.setProperty("--app-width",`${l}px`),u>0&&y.setProperty("--app-height",`${u}px`),m>0&&y.setProperty("--stage-width",`${m}px`),p>0&&y.setProperty("--stage-height",`${p}px`),t==null||t()},o=()=>{e&&(window.clearTimeout(e),e=0),n&&(window.clearTimeout(n),n=0)},s=()=>{i(),o(),e=window.setTimeout(i,120),n=window.setTimeout(i,350)};return i(),window.addEventListener("resize",i),window.addEventListener("orientationchange",s),document.addEventListener("fullscreenchange",s),document.addEventListener("webkitfullscreenchange",s),(r=window.visualViewport)==null||r.addEventListener("resize",i),(a=window.visualViewport)==null||a.addEventListener("scroll",i),()=>{var c,l;o(),window.removeEventListener("resize",i),window.removeEventListener("orientationchange",s),document.removeEventListener("fullscreenchange",s),document.removeEventListener("webkitfullscreenchange",s),(c=window.visualViewport)==null||c.removeEventListener("resize",i),(l=window.visualViewport)==null||l.removeEventListener("scroll",i)}}const $e=new c1;$e.fog=new Q0("#cfe8f7",180,1250);const un=new Kn(50,window.innerWidth/window.innerHeight,.2,2600);function P1(){var o,s;if(typeof window>"u")return!1;const t=!!((s=(o=window.matchMedia)==null?void 0:o.call(window,"(pointer: coarse)"))!=null&&s.matches),e=Number((navigator==null?void 0:navigator.maxTouchPoints)||0)>0,n=Math.min(window.innerWidth||1280,window.innerHeight||720)<=1080,i=Number((navigator==null?void 0:navigator.hardwareConcurrency)||8)<=4;return(t||e)&&(n||i)}const Cc=P1(),Xt=new Ex({antialias:!0,preserveDrawingBuffer:!0});Xt.setPixelRatio(Math.min(window.devicePixelRatio||1,Cc?1.35:1.85));Xt.setSize(window.innerWidth,window.innerHeight,!1);Xt.outputColorSpace=qt;Xt.toneMapping=H0;Xt.toneMappingExposure=1.08;Xt.shadowMap.enabled=!0;Xt.shadowMap.type=Cm;const CM=new jt(1800,28,18),L1=new yn({side:Wt,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new be("#3d8ae6")},midColor:{value:new be("#7eb9ee")},horizonColor:{value:new be("#d4ebf7")},uSunDir:{value:new F(.45,.72,-.3).normalize()},uSunGlowColor:{value:new be("#fff2c4")},uSunGlowStrength:{value:0},uHorizonGlowColor:{value:new be("#ffd0a6")},uHorizonGlowStrength:{value:0},uShinkaiSky:{value:0},uCloudCover:{value:.25},uTime:{value:0},uCloudSunColor:{value:new be("#fffdf6")},uCloudShadowColor:{value:new be("#6f8fd1")},uContrailStrength:{value:.75}},vertexShader:`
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
    uniform float uShinkaiSky;
    uniform float uCloudCover;
    uniform float uTime;
    uniform vec3 uCloudSunColor;
    uniform vec3 uCloudShadowColor;
    uniform float uContrailStrength;
    varying vec3 vLocalDir;

    float skyHash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float skyNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(skyHash(i + vec2(0.0, 0.0)), skyHash(i + vec2(1.0, 0.0)), u.x),
        mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }
    float skyFbm(vec2 p) {
      float v = 0.0;
      v += skyNoise(p) * 0.58;
      v += skyNoise(p * 2.15 + vec2(4.7, 1.9)) * 0.28;
      v += skyNoise(p * 4.45 + vec2(9.2, 5.4)) * 0.14;
      return v;
    }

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

      if (uShinkaiSky > 0.001 && dir.y > 0.005) {
        float horizonFade = smoothstep(0.015, 0.14, dir.y);
        vec2 cuv = dir.xz / max(dir.y + 0.16, 0.08);

        float cirrus = skyNoise(cuv * vec2(1.4, 0.32) + vec2(3.1, uTime * 0.002));
        float cirrusAlpha = smoothstep(0.64, 0.88, cirrus) * smoothstep(0.16, 0.45, dir.y) * 0.22;
        fullMix = mix(fullMix, uCloudSunColor, cirrusAlpha * uShinkaiSky);

        if (uContrailStrength > 0.005) {
          float lineDist = abs(dir.x * 0.62 + dir.z * 0.45 - 0.12 - dir.y * 0.35);
          float contrail = exp(-lineDist * 260.0) * smoothstep(0.18, 0.38, dir.y) * smoothstep(0.95, 0.55, dir.y);
          contrail *= 0.65 + 0.35 * skyNoise(dir.xz * 28.0);
          fullMix = mix(fullMix, vec3(0.98, 0.99, 1.0), clamp(contrail * 0.65 * uContrailStrength * uShinkaiSky, 0.0, 0.7));
        }

        float f = skyFbm(cuv * 0.42 + vec2(uTime * 0.004, uTime * 0.0015));
        float threshold = mix(0.62, 0.34, clamp(uCloudCover, 0.0, 1.0));
        float cloudAlpha = smoothstep(threshold, threshold + 0.16, f) * horizonFade;
        float sunSide = clamp(dot(dir, normalize(uSunDir)) * 0.5 + 0.5, 0.0, 1.0);
        float cloudTop = smoothstep(threshold, threshold + 0.28, f) * 0.55 + dir.y * 0.45;
        float rimLight = pow(sunSide, 3.0) * smoothstep(threshold + 0.18, threshold, f);
        vec3 cloudCol = mix(uCloudShadowColor, uCloudSunColor, clamp(cloudTop * 0.75 + sunSide * 0.38, 0.0, 1.0));
        cloudCol += uSunGlowColor * rimLight * 0.38;
        fullMix = mix(fullMix, cloudCol, cloudAlpha * 0.92 * uShinkaiSky);
      }

      gl_FragColor = vec4(fullMix, 1.0);
    }
  `}),ld=new ve(CM,L1);ld.name="sky-dome";$e.add(ld);const I1=new _1("#bfe0ff","#a89a7a",.88);$e.add(I1);const Cn=new S1("#fff2d6",1.65);Cn.position.set(45,72,30);Cn.castShadow=!0;const rp=Cc?1024:2048;Cn.shadow.mapSize.set(rp,rp);Cn.shadow.camera.near=5;Cn.shadow.camera.far=220;Cn.shadow.camera.left=-80;Cn.shadow.camera.right=80;Cn.shadow.camera.top=80;Cn.shadow.camera.bottom=-80;Cn.shadow.bias=-5e-4;$e.add(Cn);$e.add(Cn.target);const N1={scene:$e,skyMat:L1,hemiLight:I1,sunLight:Cn};function RM(t,e,n=[45,72,30]){Cn.position.set(t+n[0],n[1],e+n[2]),Cn.target.position.set(t,0,e),ld.position.set(t,0,e)}let _n=null,Jl=!1;function D1(t){var e;_n&&t&&((e=_n.applyTheme)==null||e.call(_n,t))}function Du(t){var e;_n&&Jl&&((e=_n.updateAtmosphere)==null||e.call(_n,t))}function U1(t,e=null){if(Jl=!!t,Jl&&!_n){_n=wM(Xt,un,$e,{compact:Cc});const{width:n,height:i}=E1();_n.resize(n,i)}e&&D1(e)}function O1(t=$e){if(Jl&&_n){_n.render(t);return}Xt.render(t,un)}function PM(){const{width:t,height:e}=E1();un.aspect=t/e,un.updateProjectionMatrix(),Xt.setPixelRatio(Math.min(window.devicePixelRatio||1,Cc?1.35:1.85)),Xt.setSize(t,e,!1),_n==null||_n.resize(t,e)}function LM(t){return t.appendChild(Xt.domElement),AM(PM)}const Uu={uniforms:{colorMap:{value:[new be("#427062"),new be("#33594E"),new be("#234549"),new be("#1E363F")]},brightnessThresholds:{value:[.9,.45,.001]},lightPosition:{value:new F(15,15,15)}}},ap={h:0,s:0,l:0},IM=new be("#fff4d4"),NM=new be("#234549"),DM=new be("#1e363f"),UM=[.6,.35,.001],OM=["#427062","#33594e","#234549","#1e363f"].map(t=>new be(t)),FM=["#4a8d7e","#377f6a","#184f52","#143b36"].map(t=>new be(t)),Ml=new be;function F1(t,e=null){const i=Array.isArray(e)&&e.length===4&&e.every(c=>c&&c.isColor&&typeof c.copy=="function")?e:[new be,new be,new be,new be];t!=null&&t.isColor?Ml.copy(t):Ml.set(t??"#ffffff"),i[0].copy(Ml),i[0].getHSL(ap);const{h:o,s,l:r}=ap;if(s>=.14&&o>=.2&&o<=.46){const c=r>=.42?FM:OM,l=r>=.48?.26:r<=.28?-.14:.06;for(let u=0;u<4;u++)i[u].copy(c[u]),l>0?i[u].lerp(Ml,l):l<0&&i[u].multiplyScalar(1+l);return i}const a=(o+(o>.15&&o<.62?-.02:.015)+1)%1;return i[0].setHSL(a,Math.min(.88,s*1.06),Math.min(.92,r*1.12+.06)),i[0].lerp(IM,.12),i[1].setHSL(o,Math.min(.85,s*1.02),Math.min(.86,r*1.02+.01)),i[2].setHSL(o,Math.min(.8,s*.92),Math.max(.12,r*.78)),i[2].lerp(NM,.26),i[3].setHSL(o,Math.min(.75,s*.85),Math.max(.08,r*.62)),i[3].lerp(DM,.38),i}const z1={id:"ghibli-4tone",name:"吉卜力四階色塊（CraftzDog）",outlineVisible:!1,outlineColor:"#234549",npcStyleDefault:"vrm",postprocessDefault:!1,rampMode:"ghibli",postprocess:{mode:"watercolor",bloomStrength:.12,bloomThreshold:.92,kuwaharaStrength:0,paperStrength:0},toonShader:{ghibliBlend:0,oilBandBlend:0,craftzMode:1,craftzThresholds:[...UM],shadowTint:"#234549",highlightTint:"#fff4d4",brushStrength:0},colorTransform(t,e){const n=F1(t);e.copy(n[1])},atmosphere:{keyframeSet:"ghibli",clearFogNear:150,clearFogFar:1120,cumulusEnabled:!0,cloudFloor:36},npcTag:{style:"ghibli",bg:"#e5efe9",stripe:"#377f6a",border:"#1e363f",text:"#16292e",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"🍃"}},lp={h:0,s:0,l:0},zM=new be("#f4e2bc"),BM=new be("#35261a"),kM=new be("#ffecc2");var vm,ym;const GM=((ym=(vm=Uu==null?void 0:Uu.uniforms)==null?void 0:vm.brightnessThresholds)==null?void 0:ym.value)||[.9,.45,.001],B1={id:"ghibli-oil",name:"吉卜力油畫厚塗（開源著色器）",outlineColor:"#3a2b1e",npcStyleDefault:"vrm",postprocessDefault:!0,rampMode:"ghibli-oil",postprocess:{mode:"kuwahara-oil",bloomStrength:.16,bloomThreshold:.88,kuwaharaStrength:.72,paperStrength:.022},toonShader:{ghibliBlend:1,oilBandBlend:1,thresholds:[...GM],shadowTint:"#486796",highlightTint:"#ffe8b8",brushStrength:.085},colorTransform(t,e){e.copy(t),e.getHSL(lp);let{h:n,s:i,l:o}=lp;i>=.14&&n>=.2&&n<=.45?(n=Math.max(.14,n-.02),i=Math.min(.84,i*1.15),o=Math.max(.24,Math.min(.8,o*.98+.01)),e.setHSL(n,i,o)):i>=.14&&n>=.48&&n<=.7?(n=Math.max(.46,n-.01),i=Math.min(.82,i*.94),o=Math.min(.84,o+.02),e.setHSL(n,i,o)):i<.14&&o>.45?e.lerp(zM,.16):o<.28?e.lerp(BM,.2):(i=Math.min(.85,i*1.04),e.setHSL(n,i,o),e.lerp(kM,.07))},atmosphere:{keyframeSet:"ghibli-oil",clearFogNear:120,clearFogFar:940,cumulusEnabled:!0,cloudFloor:48},npcTag:{style:"ghibli",bg:"#e7d9bc",stripe:"#b8763c",border:"#4a3525",text:"#2b1d12",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✿"}},cp={h:0,s:0,l:0},HM=new be("#f7edd8"),VM=new be("#3d3530"),WM=new be("#fff5df"),cd={id:"ghibli",name:"吉卜力手繪水彩",outlineColor:"#4a382b",npcStyleDefault:"vrm",postprocessDefault:!0,rampMode:"ghibli",postprocess:{mode:"watercolor",bloomStrength:.2,bloomThreshold:.87,kuwaharaStrength:0,paperStrength:.015},toonShader:{ghibliBlend:1,oilBandBlend:0,shadowTint:"#627aa8",highlightTint:"#fff2cf",brushStrength:.045},colorTransform(t,e){e.copy(t),e.getHSL(cp);let{h:n,s:i,l:o}=cp;i>=.14&&n>=.2&&n<=.44?(n=Math.max(.14,n-.025),i=Math.min(.76,i*1.08),o=Math.min(.86,o+.03),e.setHSL(n,i,o)):i>=.14&&n>=.48&&n<=.69?(n=Math.max(.45,n-.015),i=i*.86,o=Math.min(.88,o+.04),e.setHSL(n,i,o)):i<.14&&o>.45?e.lerp(HM,.12):o<.28?e.lerp(VM,.14):(i=Math.min(.78,i*.96),e.setHSL(n,i,o),e.lerp(WM,.05))},atmosphere:{keyframeSet:"ghibli",clearFogNear:135,clearFogFar:1020,cumulusEnabled:!0,cloudFloor:42},npcTag:{style:"ghibli",bg:"#e9dfca",stripe:"#5f966e",border:"#5c4636",text:"#2d2016",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✦"}},up={h:0,s:0,l:0},XM=new be("#f8f6f0"),$M=new be("#384866"),YM=new be("#fff4d8"),k1={id:"shinkai",name:"新海誠晴空動畫",outlineVisible:!1,envOutlineVisible:!1,charOutlineVisible:!0,charOutlineColor:"#1d2438",outlineColor:"#2a3a5c",npcStyleDefault:"vrm",postprocessDefault:!0,rampMode:"shinkai",postprocess:{mode:"shinkai",bloomStrength:.24,bloomRadius:.72,bloomThreshold:.84,kuwaharaStrength:0,paperStrength:0,warmTint:[1.05,1.01,.94],shadowLiftTint:[.9,.97,1.12],shadowLiftAdd:[.012,.022,.045],contrastMix:.14,saturation:1.14,vignetteStrength:.09,godRaysStrength:.22,lensFlareStrength:.34,chromaticStrength:.0018},toonShader:{ghibliBlend:1,oilBandBlend:0,craftzMode:0,shinkaiFactor:1,shadowTint:"#5078cc",shadowTintStrength:.58,highlightTint:"#fff5d8",highlightBoost:.34,shadowLift:.045,animeRimStrength:.34,animeRimColor:"#fff6de",specularStrength:.24,specularCutoff:.88,cloudShadowStrength:.14,cloudShadowScale:.008,grassShimmerStrength:.28,brushStrength:0,aerialStrength:.32},colorTransform(t,e){e.copy(t),e.getHSL(up);let{h:n,s:i,l:o}=up;i<.05&&o>.96||(i>=.14&&n>=.2&&n<=.46?(n=Math.max(.22,Math.min(.39,n+.01)),i=Math.min(.84,i*1.14),o=Math.min(.82,o+.03),e.setHSL(n,i,o)):i>=.14&&n>=.48&&n<=.7?(i=Math.min(.9,i*1.1),o=Math.min(.86,o+.04),e.setHSL(n,i,o)):i<.14&&o>.45?e.lerp(XM,.26):o<.34?e.lerp($M,.22):(i=Math.min(.88,i*1.06),o=Math.min(.88,o+.02),e.setHSL(n,i,o),e.lerp(YM,.05)))},atmosphere:{keyframeSet:"shinkai",skyStyle:"shinkai",clearFogNear:110,clearFogFar:740,sunGlowStrength:.85,horizonGlowStrength:.65,cumulusEnabled:!0,cloudStyle:"dramatic",cloudFloor:48,windMotesEnabled:!0},npcTag:{style:"shinkai",bg:"#f2f7ff",stripe:"#2d82e6",border:"#24416b",text:"#162742",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✦"}},G1=[k1,cd,z1,B1],Na={shinkai:k1,ghibli:cd,"ghibli-4tone":z1,"ghibli-oil":B1},Rc=["vrm","storybook","blocky"],H1="simple_rpg_engine.theme.v1",V1="simple_rpg_engine.npc_style.v1",ud="simple_rpg_engine.postprocess.v1";let On="shinkai",Wi="auto",Qn=!0;const c0=new Set;function Pc(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function Ou(t){if(typeof window>"u")return null;try{const e=new URLSearchParams(window.location.search).get(t);if(e!==null)return e;const n=String(window.location.hash||""),i=n.indexOf("?");if(i>=0)return new URLSearchParams(n.slice(i)).get(t)}catch{}return null}function W1(){typeof document>"u"||!document.body||(document.body.classList.toggle("theme-shinkai",On==="shinkai"),document.body.classList.toggle("theme-ghibli",On==="ghibli"||On==="ghibli-oil"||On==="ghibli-4tone"),document.body.classList.toggle("theme-ghibli-oil",On==="ghibli-oil"),document.body.classList.toggle("theme-ghibli-4tone",On==="ghibli-4tone"))}function Lc(){const t={theme:Rn(),themeId:On,npcStylePreference:Wi,effectiveNpcStyle:fd(),postProcessEnabled:Qn};for(const e of c0)try{e(t)}catch(n){console.error("[themes] 主題訂閱回呼錯誤：",n)}}function Rn(){return Na[On]||cd}function X1(){return On}function qM(){return Wi}function fd(){return Rc.includes(Wi)?Wi:Rn().npcStyleDefault||"blocky"}function $1(){return Qn}function ZM(){const t=Pc(),e=String(Ou("theme")||"").trim().toLowerCase(),n=String((t==null?void 0:t.getItem(H1))||"").trim().toLowerCase();Na[e]?On=e:Na[n]?On=n:On="shinkai";const i=String(Ou("npcStyle")||"").trim().toLowerCase(),o=String((t==null?void 0:t.getItem(V1))||"").trim().toLowerCase(),s=["auto",...Rc];s.includes(i)?Wi=i:s.includes(o)?Wi=o:Wi="auto";const r=Ou("post"),a=t==null?void 0:t.getItem(ud);return r==="1"||r==="true"?Qn=!0:r==="0"||r==="false"?Qn=!1:a==="1"||a==="0"?Qn=a==="1":Qn=!!Rn().postprocessDefault,W1(),Lc(),{theme:Rn(),themeId:On,npcStylePreference:Wi,effectiveNpcStyle:fd(),postProcessEnabled:Qn}}function Ic(t,{persist:e=!0,syncPost:n=!0}={}){const i=Na[t]?t:"shinkai";On=i,n&&(Qn=!!Na[i].postprocessDefault);const o=Pc();if(e&&o)try{o.setItem(H1,i),n&&o.setItem(ud,Qn?"1":"0")}catch{}return W1(),Lc(),Rn()}function Y1(t,{persist:e=!0}={}){const n=t==="auto"||Rc.includes(t)?t:"auto";Wi=n;const i=Pc();if(e&&i)try{i.setItem(V1,n)}catch{}return Lc(),n}function q1(t,{persist:e=!0}={}){Qn=!!t;const n=Pc();if(e&&n)try{n.setItem(ud,Qn?"1":"0")}catch{}return Lc(),Qn}function Z1(t){return typeof t!="function"?()=>{}:(c0.add(t),()=>c0.delete(t))}const xn=256;function ni(t,e,n){const i=Math.max(0,Math.min(1,(n-t)/Math.max(1e-5,e-t)));return i*i*(3-2*i)}function jM(){const t=new Uint8Array(xn*4);for(let e=0;e<xn;e++){const n=e/(xn-1),i=ni(.14,.36,n),o=ni(.38,.64,n),s=ni(.76,.96,n),r=.57+.17*i+.2*o+.06*s,a=Math.min(255,Math.round(r*255));t[e*4]=t[e*4+1]=t[e*4+2]=a,t[e*4+3]=255}return t}function KM(){const t=new Uint8Array(xn*4);for(let e=0;e<xn;e++){const n=e/(xn-1),i=ni(.08,.16,n),o=ni(.36,.45,n),s=ni(.74,.84,n),r=.48+.18*i+.22*o+.12*s,a=Math.min(255,Math.round(r*255));t[e*4]=t[e*4+1]=t[e*4+2]=a,t[e*4+3]=255}return t}function JM(){const t=new Uint8Array(xn*4);for(let e=0;e<xn;e++){const n=e/(xn-1),i=ni(.34,.43,n),o=ni(.78,.94,n),s=.56+.37*i+.07*o,r=Math.min(255,Math.round(s*255));t[e*4]=t[e*4+1]=t[e*4+2]=r,t[e*4+3]=255}return t}function QM(){const t=new Uint8Array(xn*4);for(let e=0;e<xn;e++){const n=e/(xn-1),i=ni(.28,.42,n),o=ni(.76,.92,n),s=.62+.24*i+.14*o,r=Math.min(255,Math.round(s*255));t[e*4]=t[e*4+1]=t[e*4+2]=r,t[e*4+3]=255}return t}function e4(){const t=new Uint8Array(xn*4);for(let e=0;e<xn;e++){const n=e/(xn-1),i=ni(.22,.44,n),o=ni(.76,.94,n),s=.74+.2*i+.06*o,r=Math.min(255,Math.round(s*255));t[e*4]=t[e*4+1]=t[e*4+2]=r,t[e*4+3]=255}return t}const Nc=jM(),t4=KM(),n4=JM(),i4=QM(),o4=e4(),s4={ghibli:Nc,"ghibli-oil":t4,shinkai:n4};function dd(t=Nc){const e=new Uint8Array(t),n=new Ax(e,xn,1,ei);return n.minFilter=Vn,n.magFilter=Vn,n.generateMipmaps=!1,n.needsUpdate=!0,n}const zt=dd(Nc),r4=dd(i4),j1=dd(o4),Ke={uTime:{value:0},uGhibliBlend:{value:0},uOilBandBlend:{value:0},uOilThresholds:{value:new F(.9,.45,.001)},uGhibliShadowTint:{value:new be("#627aa8")},uShadowTintStrength:{value:.4},uGhibliHighlightTint:{value:new be("#fff2cf")},uHighlightBoost:{value:.24},uShadowLift:{value:0},uAnimeRimStrength:{value:0},uAnimeRimColor:{value:new be("#eef7ff")},uSpecularStrength:{value:0},uSpecularCutoff:{value:.9},uCloudShadowStrength:{value:0},uCloudShadowScale:{value:.014},uGrassShimmerStrength:{value:0},uGhibliBrushStrength:{value:0},uShinkaiFactor:{value:0},uWetness:{value:.06},uAerialColor:{value:new be("#bce4ff")},uAerialStrength:{value:0},uCraftzMode:{value:0},uCraftzThresholds:{value:new F(.6,.35,.001)},uSunDir:{value:new F(.48,.78,.38).normalize()},uCraftzEnvTint:{value:new be("#ffffff")},uCraftzEnvBrightness:{value:1}};function a4(t){const e=Number(t);Number.isFinite(e)&&(Ke.uTime.value=e)}function fp(t,e="#ffffff",n=1){Array.isArray(t)&&t.length>=3?Ke.uSunDir.value.set(t[0],t[1],t[2]).normalize():t&&typeof t.x=="number"&&Ke.uSunDir.value.copy(t).normalize(),e&&Ke.uCraftzEnvTint.value.set(e),Number.isFinite(Number(n))&&(Ke.uCraftzEnvBrightness.value=Math.max(.35,Math.min(1.2,Number(n))))}function dp({wetness:t,aerialColor:e,aerialStrength:n}={}){Number.isFinite(Number(t))&&(Ke.uWetness.value=Math.max(0,Math.min(1,Number(t)))),e&&Ke.uAerialColor.value.set(e),Number.isFinite(Number(n))&&(Ke.uAerialStrength.value=Math.max(0,Math.min(1,Number(n))))}const hp=new WeakMap;function u0(t){var i;if(!t)return null;let e=hp.get(t);(!Array.isArray(e)||e.length!==4||!e.every(o=>o&&o.isColor))&&(e=[new be,new be,new be,new be],hp.set(t,e)),t.userData&&"craftzColors"in t.userData&&delete t.userData.craftzColors;const n=((i=t.userData)==null?void 0:i.baseColor)||t.color;return n&&F1(n,e),e}function Dc(t){var o;if(!t||(o=t.userData)!=null&&o.themeHooked)return t;t.userData=t.userData||{},t.userData.themeHooked=!0;const e=u0(t),n=t.userData.roadSheen?1:0,i=t.userData.npcWarm?1:0;return t.customProgramCacheKey=()=>"simple-rpg-engine-toon-theme-v6",t.onBeforeCompile=s=>{s.uniforms.uTime=Ke.uTime,s.uniforms.uGhibliBlend=Ke.uGhibliBlend,s.uniforms.uOilBandBlend=Ke.uOilBandBlend,s.uniforms.uOilThresholds=Ke.uOilThresholds,s.uniforms.uGhibliShadowTint=Ke.uGhibliShadowTint,s.uniforms.uShadowTintStrength=Ke.uShadowTintStrength,s.uniforms.uGhibliHighlightTint=Ke.uGhibliHighlightTint,s.uniforms.uHighlightBoost=Ke.uHighlightBoost,s.uniforms.uShadowLift=Ke.uShadowLift,s.uniforms.uAnimeRimStrength=Ke.uAnimeRimStrength,s.uniforms.uAnimeRimColor=Ke.uAnimeRimColor,s.uniforms.uSpecularStrength=Ke.uSpecularStrength,s.uniforms.uSpecularCutoff=Ke.uSpecularCutoff,s.uniforms.uCloudShadowStrength=Ke.uCloudShadowStrength,s.uniforms.uCloudShadowScale=Ke.uCloudShadowScale,s.uniforms.uGrassShimmerStrength=Ke.uGrassShimmerStrength,s.uniforms.uGhibliBrushStrength=Ke.uGhibliBrushStrength,s.uniforms.uShinkaiFactor=Ke.uShinkaiFactor,s.uniforms.uWetness=Ke.uWetness,s.uniforms.uAerialColor=Ke.uAerialColor,s.uniforms.uAerialStrength=Ke.uAerialStrength,s.uniforms.uRoadSheen={value:n},s.uniforms.uNpcWarm={value:i},s.uniforms.uCraftzMode=Ke.uCraftzMode,s.uniforms.uCraftzThresholds=Ke.uCraftzThresholds,s.uniforms.uSunDir=Ke.uSunDir,s.uniforms.uCraftzEnvTint=Ke.uCraftzEnvTint,s.uniforms.uCraftzEnvBrightness=Ke.uCraftzEnvBrightness,s.uniforms.uCraftzColors={value:e},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        vBwWorldPos = bwWorldPos.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        uniform float uShinkaiFactor;
        uniform float uWetness;
        uniform vec3 uAerialColor;
        uniform float uAerialStrength;
        uniform float uRoadSheen;
        uniform float uNpcWarm;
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
          if (uNpcWarm > 0.5) {
            float rimD = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
            vec3 lumaW = vec3(0.299, 0.587, 0.114);
            float baseLuma = max(0.08, dot(diffuseColor.rgb, lumaW));
            float outLuma = dot(outgoingLight, lumaW);
            float litRatio = clamp(outLuma / baseLuma, 0.0, 1.5);
            float shadowAmt = 1.0 - smoothstep(0.60, 0.90, litRatio);
            float litAmt = smoothstep(0.84, 1.05, litRatio);

            vec3 warmShaded = outgoingLight * mix(vec3(1.0), vec3(1.02, 0.89, 0.80), 0.24);
            outgoingLight = mix(outgoingLight, warmShaded, shadowAmt);
            outgoingLight += diffuseColor.rgb * vec3(0.11, 0.08, 0.03) * litAmt;

            float warmRim = smoothstep(0.54, 0.78, rimD) * clamp(normal.y * 0.5 + 0.65, 0.0, 1.0);
            outgoingLight += diffuseColor.rgb * vec3(1.0, 0.94, 0.82) * warmRim * 0.24;
            outgoingLight += diffuseColor.rgb * vec3(0.10, 0.085, 0.07);

            if (uAerialStrength > 0.001) {
              float bwCamDist = length(cameraPosition - vBwWorldPos);
              float aerialFactor = smoothstep(65.0, 580.0, bwCamDist) * uAerialStrength * 0.4;
              outgoingLight = mix(outgoingLight, uAerialColor * 1.04, clamp(aerialFactor, 0.0, 0.35));
            }
          } else if (uCraftzMode > 0.5) {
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
            vec3 bwToCam = cameraPosition - vBwWorldPos;
            float bwCamDist = length(bwToCam);
            vec3 bwViewDir = bwToCam / max(bwCamDist, 0.001);

            if (uSpecularStrength > 0.001) {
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
            if (uShinkaiFactor > 0.001) {
              float surfTone = bwValueNoise(vBwWorldPos.xz * 0.07 + vec2(vBwWorldPos.y * 0.09, 0.0));
              outgoingLight *= mix(0.955, 1.045, surfTone);

              if (uRoadSheen > 0.5) {
                float fresnel = pow(1.0 - clamp(dot(bwWorldN, bwViewDir), 0.0, 1.0), 3.2);
                float puddleNoise = bwCloudNoise(vBwWorldPos.xz * 0.14);
                float drySheen = fresnel * mix(0.04, 0.12, puddleNoise) * smoothstep(0.05, 0.4, bwSun.y);
                float puddleMask = smoothstep(0.42, 0.72, puddleNoise);
                float wetSheen = fresnel * puddleMask * uWetness * 0.78;
                vec3 reflectCol = mix(uAerialColor * 1.15, uGhibliHighlightTint, 0.35 + 0.4 * (1.0 - uWetness));
                outgoingLight = mix(outgoingLight, reflectCol, clamp(drySheen + wetSheen, 0.0, 0.72) * uShinkaiFactor);

                vec3 bwReflH = normalize(bwSun + bwViewDir);
                float roadSpec = pow(max(dot(bwWorldN, bwReflH), 0.0), mix(18.0, 48.0, uWetness)) * smoothstep(0.1, 0.5, bwSun.y);
                outgoingLight += uGhibliHighlightTint * roadSpec * mix(0.07, 0.42, puddleMask * uWetness) * uShinkaiFactor;
              }

              if (uAerialStrength > 0.001) {
                float heightAtten = 1.0 - smoothstep(10.0, 95.0, vBwWorldPos.y) * 0.35;
                float aerialFactor = smoothstep(55.0, 560.0, bwCamDist) * uAerialStrength * heightAtten;
                outgoingLight = mix(outgoingLight, uAerialColor * 1.04, clamp(aerialFactor, 0.0, 0.72));
              }
            }
            if (uShadowLift > 0.001) {
              outgoingLight += diffuseColor.rgb * uShadowLift;
            }
          }
        }
        #include <opaque_fragment>`)},t}function Ql(t,e){const n=Rn();typeof(n==null?void 0:n.colorTransform)=="function"?n.colorTransform(t,e):e.copy(t)}const Vl={},Fu={},f0=new Set,l4=new be("#fff1e0"),c4=new be("#fff6eb");function Ge(t,e){const n=t+JSON.stringify(e||{});if(!Vl[n]){const i=new It(Object.assign({color:t,gradientMap:zt},e||{}));i.userData.baseColor=i.color.clone(),Ql(i.userData.baseColor,i.color),Dc(i),Vl[n]=i}return Vl[n]}function Fn(t,e={}){const n={map:t,gradientMap:zt,color:e.color??"#ffffff"};e.transparent&&(n.transparent=!0),e.opacity!==void 0&&(n.opacity=e.opacity),e.polygonOffset&&(n.polygonOffset=!0),e.polygonOffsetFactor!==void 0&&(n.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(n.polygonOffsetUnits=e.polygonOffsetUnits),e.side!==void 0&&(n.side=e.side);const i=new It(n);return i.userData.baseColor=i.color.clone(),i.userData.roadSheen=!!e.roadSheen,Ql(i.userData.baseColor,i.color),Dc(i),f0.add(i),i.addEventListener("dispose",()=>f0.delete(i)),i}function u4(t,e){const n=t+JSON.stringify({});if(!Fu[n]){const i=new It(Object.assign({color:t,gradientMap:j1},{}));i.userData.baseColor=i.color.clone(),i.userData.npcWarm=!0,i.emissive.copy(i.color).lerp(l4,.2),i.emissiveIntensity=.14,Dc(i),Fu[n]=i}return Fu[n]}function K1(t,e={}){const n={map:t,gradientMap:j1,color:e.color??"#ffffff"};e.transparent&&(n.transparent=!0),e.opacity!==void 0&&(n.opacity=e.opacity),e.polygonOffset&&(n.polygonOffset=!0),e.polygonOffsetFactor!==void 0&&(n.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(n.polygonOffsetUnits=e.polygonOffsetUnits),e.side!==void 0&&(n.side=e.side);const i=new It(n);return i.userData.baseColor=i.color.clone(),i.userData.npcWarm=!0,i.emissive.copy(i.color).lerp(c4,.15),t&&(i.emissiveMap=t),i.emissiveIntensity=.14,Dc(i),i}function Le(t){return new dn(t)}const mr=new dn({color:"#2a2c4a",side:Wt}),ec=new dn({color:"#1d2438",side:Wt}),f4=new dn({color:"#2a2c4a",side:Wt}),d4=new dn({color:"#3b2d26",side:Wt}),tc=new no({color:"#2a2c4a"});function J1(t=Rn()){var s,r;if(!t)return;const e=s4[t.rampMode]||Nc;zt.image.data.set(e),zt.needsUpdate=!0;const n=t.envOutlineVisible??t.outlineVisible!==!1,i=t.charOutlineVisible??t.outlineVisible!==!1;mr.visible=n,mr.color.set(t.outlineColor||"#2a2c4a"),tc.visible=n,tc.color.set(t.outlineColor||"#2a2c4a"),ec.visible=i,ec.color.set(t.charOutlineColor||t.outlineColor||"#1d2438");const o=t.toonShader||{};Ke.uGhibliBlend.value=o.ghibliBlend??0,Ke.uOilBandBlend.value=o.oilBandBlend??0,Ke.uCraftzMode.value=o.craftzMode??0,Array.isArray(o.thresholds)&&o.thresholds.length>=3&&Ke.uOilThresholds.value.set(Number(o.thresholds[0])||.9,Number(o.thresholds[1])||.45,Number(o.thresholds[2])||.001),Array.isArray(o.craftzThresholds)&&o.craftzThresholds.length>=3&&Ke.uCraftzThresholds.value.set(Number(o.craftzThresholds[0])||.6,Number(o.craftzThresholds[1])||.35,Number(o.craftzThresholds[2])||.001),Ke.uGhibliShadowTint.value.set(o.shadowTint||"#627aa8"),Ke.uShadowTintStrength.value=o.shadowTintStrength??.4,Ke.uGhibliHighlightTint.value.set(o.highlightTint||"#fff2cf"),Ke.uHighlightBoost.value=o.highlightBoost??.24,Ke.uShadowLift.value=o.shadowLift??0,Ke.uAnimeRimStrength.value=o.animeRimStrength??0,Ke.uAnimeRimColor.value.set(o.animeRimColor||"#eef7ff"),Ke.uSpecularStrength.value=o.specularStrength??0,Ke.uSpecularCutoff.value=o.specularCutoff??.9,Ke.uCloudShadowStrength.value=o.cloudShadowStrength??0,Ke.uCloudShadowScale.value=o.cloudShadowScale??.014,Ke.uGrassShimmerStrength.value=o.grassShimmerStrength??0,Ke.uGhibliBrushStrength.value=o.brushStrength??0,Ke.uShinkaiFactor.value=o.shinkaiFactor??0,Ke.uAerialStrength.value=o.aerialStrength??0;for(const a of Object.values(Vl))(s=a==null?void 0:a.userData)!=null&&s.baseColor&&(Ql(a.userData.baseColor,a.color),u0(a));for(const a of f0)(r=a==null?void 0:a.userData)!=null&&r.baseColor&&(Ql(a.userData.baseColor,a.color),u0(a))}function yt(t,e){const n=t.geometry;n.boundingBox||n.computeBoundingBox();const i=new F;n.boundingBox.getSize(i);const o=new ve(n,mr);return e>0&&o.scale.set(1+2*e/Math.max(i.x,.01),1+2*e/Math.max(i.y,.01),1+2*e/Math.max(i.z,.01)),o.castShadow=!1,o.receiveShadow=!1,t.add(o),o}const Q1=new nt(1,1,1),d0=new _s(1,1);function W(t,e,n,i,o,s={}){const r=new ve(t,typeof e=="string"?Ge(e):e);return r.position.set(n,i,o),r.castShadow=s.cast!==!1,r.receiveShadow=s.receive!==!1,s.out&&yt(r,s.out),(s.parent||$e).add(r),r}function b(t,e,n,i,o,s,r,a=0,c=null){const l=W(Q1,r,t,e,n,{parent:c});return l.scale.set(i,o,s),a&&yt(l,0).scale.set(1+2*a/i,1+2*a/o,1+2*a/s),l}function pe(t,e,n,i,o,s,r=0,a=0,c=null){const l=new ve(new za(t,e),typeof n=="string"?Ge(n):n);return l.position.set(i,o,s),l.rotation.x=r,l.rotation.y=a,l.receiveShadow=!0,(c||$e).add(l),l}function Oe(t,e,n,i,o,s,r=null){const a=typeof n=="string"?Ge(n):n;return pe(t,e,a,i,o,s,-Math.PI/2,0,r)}function Re(t,e,n,i=null){const o=document.createElement("canvas");o.width=t,o.height=e;const s=o.getContext("2d");n(s,t,e);const r=new Cx(o);return r.colorSpace=qt,r.anisotropy=4,i&&(r.wrapS=Ta,r.wrapT=Ta,r.repeat.set(i[0],i[1])),r}const h4="https://api.open-meteo.com/v1/forecast?latitude=25.0396&longitude=121.535&current=temperature_2m,weather_code,cloud_cover,is_day,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FTaipei&forecast_days=1";let nc=null;try{nc=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",hour12:!1})}catch{nc=null}function hd(t=new Date){var i,o;try{if(nc){const s=nc.formatToParts(t),r=Number(((i=s.find(c=>c.type==="hour"))==null?void 0:i.value)??12),a=Number(((o=s.find(c=>c.type==="minute"))==null?void 0:o.value)??0);if(Number.isFinite(r)&&Number.isFinite(a)){const c=r%24,l=a%60;return{hour:c,minute:l,hourFloat:c+l/60,timeText:`${String(c).padStart(2,"0")}:${String(l).padStart(2,"0")}`}}}}catch{}const e=t.getHours(),n=t.getMinutes();return{hour:e,minute:n,hourFloat:e+n/60,timeText:`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}}function e2(t=0,e=0,n=20){const i=Number(t)||0;return i>=95?{condition:"storm",label:"雷陣雨"}:i>=51&&i<=67||i>=80&&i<=82||Number(e)>.15?{condition:"rain",label:"下雨"}:i===45||i===48?{condition:"fog",label:"薄霧"}:i===3||Number(n)>=75?{condition:"cloudy",label:"陰天"}:i===1||i===2||Number(n)>=30?{condition:"partly-cloudy",label:"多雲時晴"}:{condition:"clear",label:"晴朗"}}function pp(t,e){if(!t||typeof t!="string")return e;const n=t.match(/T(\d{2}):(\d{2})/);if(!n)return e;const i=Number(n[1])+Number(n[2])/60;return Number.isFinite(i)?i:e}function Xr(t,e){const n=Number(t);return Number.isFinite(n)?n:e}function ns(){const t=hd();return{source:"default",temperatureC:23,weatherCode:2,cloudCover:38,precipitation:0,windKmh:11,sunriseHour:6.25,sunsetHour:17.15,isDay:t.hourFloat>=6&&t.hourFloat<17.5,...e2(2,0,38),fetchedAt:Date.now()}}async function p4(){var n,i;if(typeof fetch!="function"||typeof navigator<"u"&&navigator.onLine===!1)return ns();const t=typeof AbortController<"u"?new AbortController:null,e=t?setTimeout(()=>t.abort(),4500):null;try{const o=await fetch(h4,t?{signal:t.signal}:void 0);if(!o||!o.ok)return ns();const s=await o.json(),r=s==null?void 0:s.current;if(!r||typeof r!="object")return ns();const a=(s==null?void 0:s.daily)||{},c=Xr(r.weather_code,2),l=Math.max(0,Math.min(100,Xr(r.cloud_cover,38))),u=Math.max(0,Xr(r.precipitation,0)),f=Math.round(Xr(r.temperature_2m,23)),d=Math.max(0,Xr(r.wind_speed_10m,10)),h=e2(c,u,l);return{source:"open-meteo",temperatureC:f,weatherCode:c,cloudCover:l,precipitation:u,windKmh:d,sunriseHour:pp((n=a.sunrise)==null?void 0:n[0],6.25),sunsetHour:pp((i=a.sunset)==null?void 0:i[0],17.15),isDay:r.is_day!==void 0?!!r.is_day:!0,...h,fetchedAt:Date.now()}}catch{return ns()}finally{e&&clearTimeout(e)}}const ic={morning:7.8,noon:12.5,sunset:17.5,night:21.5},oc={clear:{condition:"clear",label:"晴朗",cloudCover:12,windKmh:8},cloudy:{condition:"cloudy",label:"多雲",cloudCover:82,windKmh:14},rain:{condition:"rain",label:"下雨",cloudCover:95,windKmh:18}},pd=[{h:0,top:"#142b4f",mid:"#264b78",hor:"#4d7399",fog:"#385678",sunCol:"#cde0ff",sunInt:1,hemiSky:"#8cb3de",hemiGnd:"#526168",hemiInt:.92,night:1},{h:5.2,top:"#24477a",mid:"#567ea8",hor:"#c9a6a1",fog:"#8c8396",sunCol:"#ffd3a8",sunInt:1.12,hemiSky:"#9ec0e6",hemiGnd:"#6b6d68",hemiInt:.9,night:.62},{h:6.8,top:"#2877cc",mid:"#80c4eb",hor:"#ffe2b8",fog:"#eae5cf",sunCol:"#ffe1a8",sunInt:1.42,hemiSky:"#c4e6ff",hemiGnd:"#95ad72",hemiInt:.94,night:.12},{h:12,top:"#1c6ed6",mid:"#6cc4f2",hor:"#e6f5ea",fog:"#d5edf2",sunCol:"#ffe8b2",sunInt:1.72,hemiSky:"#a8dcff",hemiGnd:"#8eb868",hemiInt:.98,night:0},{h:16.5,top:"#2576d1",mid:"#7ac5eb",hor:"#f2ead2",fog:"#e3ebd8",sunCol:"#ffe0a3",sunInt:1.56,hemiSky:"#b8e0f7",hemiGnd:"#96b36c",hemiInt:.95,night:.04},{h:17.8,top:"#315499",mid:"#d18a92",hor:"#ffba85",fog:"#e6c0a8",sunCol:"#ffb87d",sunInt:1.32,hemiSky:"#e8b6a8",hemiGnd:"#807864",hemiInt:.9,night:.38},{h:19.2,top:"#19325c",mid:"#2f5282",hor:"#5b7ca1",fog:"#446082",sunCol:"#cde0ff",sunInt:1.02,hemiSky:"#8cb3de",hemiGnd:"#56646c",hemiInt:.92,night:.9},{h:24,top:"#142b4f",mid:"#264b78",hor:"#4d7399",fog:"#385678",sunCol:"#cde0ff",sunInt:1,hemiSky:"#8cb3de",hemiGnd:"#526168",hemiInt:.92,night:1}],m4=[{h:0,top:"#020238",mid:"#093286",hor:"#264f94",fog:"#16356b",sunCol:"#bcd5ff",sunInt:1.05,hemiSky:"#4370c4",hemiGnd:"#47575e",hemiInt:.94,night:1},{h:5.2,top:"#244b8f",mid:"#5680b8",hor:"#d9b2a3",fog:"#8c8396",sunCol:"#ffd8a8",sunInt:1.18,hemiSky:"#a8c8ed",hemiGnd:"#6b6d68",hemiInt:.94,night:.58},{h:6.8,top:"#1c77d6",mid:"#6bc4f0",hor:"#ffe6bd",fog:"#eadfc4",sunCol:"#ffe29e",sunInt:1.5,hemiSky:"#c7e8ff",hemiGnd:"#87ab5e",hemiInt:.98,night:.1},{h:12,top:"#1462cc",mid:"#51b4eb",hor:"#dcf4eb",fog:"#cdecf2",sunCol:"#ffebb8",sunInt:1.78,hemiSky:"#a8dfff",hemiGnd:"#7fb354",hemiInt:1.02,night:0},{h:16.5,top:"#1d6ec9",mid:"#66bde8",hor:"#f5e6c4",fog:"#e3e4ce",sunCol:"#ffe09c",sunInt:1.62,hemiSky:"#b8e0f7",hemiGnd:"#88aa58",hemiInt:.98,night:.04},{h:17.8,top:"#be779d",mid:"#e08982",hor:"#ffd6a6",fog:"#ebb79e",sunCol:"#ff9568",sunInt:1.42,hemiSky:"#ffdbbe",hemiGnd:"#7a6658",hemiInt:.94,night:.36},{h:19.2,top:"#093286",mid:"#234a94",hor:"#466899",fog:"#284578",sunCol:"#bcd5ff",sunInt:1.08,hemiSky:"#587fc7",hemiGnd:"#4d5d66",hemiInt:.94,night:.9},{h:24,top:"#020238",mid:"#093286",hor:"#264f94",fog:"#16356b",sunCol:"#bcd5ff",sunInt:1.05,hemiSky:"#4370c4",hemiGnd:"#47575e",hemiInt:.94,night:1}],g4=[{h:0,top:"#050c2b",mid:"#0f2561",hor:"#274c8f",fog:"#19356b",sunCol:"#c6dcff",sunInt:1.05,hemiSky:"#5882d1",hemiGnd:"#485970",hemiInt:.95,night:1},{h:5.2,top:"#13317a",mid:"#4e79c7",hor:"#ffb8aa",fog:"#b59ec4",sunCol:"#ffd0ad",sunInt:1.24,hemiSky:"#9ec2f5",hemiGnd:"#6b6f80",hemiInt:.95,night:.56},{h:6.8,top:"#0f5ad1",mid:"#56b4fa",hor:"#ffe3c9",fog:"#d7ebff",sunCol:"#ffe6b5",sunInt:1.62,hemiSky:"#bae3ff",hemiGnd:"#8ba87a",hemiInt:.98,night:.1},{h:12,top:"#0a4ec4",mid:"#2ea2f5",hor:"#d4f3ff",fog:"#bce4ff",sunCol:"#fff4d6",sunInt:1.92,hemiSky:"#9ed8ff",hemiGnd:"#80a672",hemiInt:1.04,night:0},{h:16,top:"#0e58c9",mid:"#43a9f5",hor:"#e3f1ff",fog:"#cbe6ff",sunCol:"#ffebc2",sunInt:1.76,hemiSky:"#a8d9ff",hemiGnd:"#86a674",hemiInt:1,night:.04},{h:17.6,top:"#24347a",mid:"#c46c99",hor:"#ffb178",fog:"#e6a89a",sunCol:"#ffa36e",sunInt:1.48,hemiSky:"#f2b8ba",hemiGnd:"#78687a",hemiInt:.96,night:.36},{h:19.2,top:"#091645",mid:"#1d3678",hor:"#4862a1",fog:"#2a4278",sunCol:"#c6dcff",sunInt:1.08,hemiSky:"#6890d8",hemiGnd:"#4f5e75",hemiInt:.95,night:.88},{h:24,top:"#050c2b",mid:"#0f2561",hor:"#274c8f",fog:"#19356b",sunCol:"#c6dcff",sunInt:1.05,hemiSky:"#5882d1",hemiGnd:"#485970",hemiInt:.95,night:1}],v4={shinkai:g4,ghibli:pd,"ghibli-oil":m4},mp=new be,gp=new be,Ho=new be,$r=new F,vp=new F,yp=new F,zu=new _s(1,1);let h0=!1,xi=0,jn=null,Si=null,sc=null,js=null,is=null,rc=null,Nn=null;const p0=[];let Ks=null,ac=null,fa=null,Dn=null,m0=null,da=null;const g0=[],v0=[],y0=[],_0=[];let tr=null,_p=null,En=null,ds="live",hs="live",ha=ns(),t2=0,Bu=0;function y4(t,e,n){const i=Math.max(0,Math.min(1,(n-t)/Math.max(1e-5,e-t)));return i*i*(3-2*i)}function Vo(t,e,n,i){return mp.set(t),gp.set(e),i.copy(mp).lerp(gp,n),i}function _4(t){return t>=5.2&&t<7.2?"清晨":t>=7.2&&t<11?"早晨":t>=11&&t<15.8?"正午":t>=15.8&&t<18.6?"黃昏":"夜晚"}function S4(t){g0.length=0,v0.length=0,y0.length=0,_0.length=0;for(let e=0;e<24;e++){const n=new It({color:"#ffffff"});v0.push(n);const i=new dn({color:"#fffdf2",fog:!1}),o=new dn({color:"#b8cde6",fog:!1});y0.push(i),_0.push(o);const s=new le,r=e/24*Math.PI*2+e%3*.21,a=160+e%5*95,c=128+e%4*24;s.position.set(Math.cos(r)*a,c,Math.sin(r)*a);const l=7+e%4*3.5,u=new le,f=[[0,0,0,1.35,.72,.95],[-1.05,-.15,.2,.95,.58,.8],[1.1,-.12,-.15,1,.6,.85],[.25,.35,.15,.82,.55,.75]];for(const[v,m,p,y,S,_]of f){const R=new ve(zu,n);R.position.set(v*l,m*l,p*l),R.scale.set(y*l,S*l,_*l),u.add(R)}const d=new le;d.visible=!1;const h=[[0,-.22,0,1.85,.56,1.25],[-1.4,-.28,.2,1.25,.48,1.05],[1.45,-.25,-.15,1.3,.5,1.05]];for(const[v,m,p,y,S,_]of h){const R=new ve(zu,o);R.position.set(v*l,m*l,p*l),R.scale.set(y*l,S*l,_*l),d.add(R)}const g=[[0,.22,0,1.45,.95,1.15],[-.95,.1,.25,1.05,.74,.92],[1.05,.14,-.18,1.12,.78,.95],[.2,.78,.08,.92,.76,.85],[-.45,.56,-.12,.78,.65,.75]];for(const[v,m,p,y,S,_]of g){const R=new ve(zu,i);R.position.set(v*l,m*l,p*l),R.scale.set(y*l,S*l,_*l),d.add(R)}s.add(u,d),t.add(s),g0.push({group:s,celGroup:u,cumulusGroup:d,speed:2.2+e%5*.65,baseY:c,threshold:e/24*96})}}function b4(t){const n=new Float32Array(720);for(let o=0;o<240;o++){const s=o*2.399963%(Math.PI*2),r=.16+o*73%100/118,a=Math.sqrt(Math.max(.01,1-r*r)),c=1560;n[o*3]=Math.cos(s)*a*c,n[o*3+1]=r*c,n[o*3+2]=Math.sin(s)*a*c}const i=new pt;i.setAttribute("position",new bn(n,3)),da=new wc({color:"#fff8de",size:7.5,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m0=new td(i,da),t.add(m0)}function x4(t){En=new Float32Array(320*6);for(let i=0;i<320;i++){const o=(Math.random()-.5)*84,s=Math.random()*44,r=(Math.random()-.5)*84;En[i*6]=o,En[i*6+1]=s,En[i*6+2]=r,En[i*6+3]=o-.25,En[i*6+4]=s-1.65,En[i*6+5]=r-.15}const n=new pt;n.setAttribute("position",new bn(En,3)),_p=new no({color:"#cce6ff",transparent:!0,opacity:.58}),tr=new Ar(n,_p),tr.visible=!1,t.add(tr)}function M4(t){is=new le,is.visible=!1;const e=60;Nn=new Float32Array(e*3);for(let s=0;s<e;s++)Nn[s*3]=(Math.random()-.5)*76,Nn[s*3+1]=.8+Math.random()*11,Nn[s*3+2]=(Math.random()-.5)*76;const n=new pt;n.setAttribute("position",new bn(Nn,3));const i=new wc({color:"#fff8d4",size:.36,sizeAttenuation:!0,transparent:!0,opacity:.72,depthWrite:!1});rc=new td(n,i),is.add(rc),p0.length=0;const o=10;for(let s=0;s<8;s++){const r=new Float32Array((o+1)*3);for(let u=0;u<=o;u++){const f=u/o;r[u*3]=f*11,r[u*3+1]=Math.sin(f*Math.PI*2)*.35,r[u*3+2]=Math.cos(f*Math.PI)*.45}const a=new pt;a.setAttribute("position",new bn(r,3));const c=new no({color:"#ffffff",transparent:!0,opacity:.25,depthWrite:!1}),l=new ed(a,c);l.position.set((Math.random()-.5)*70,1.8+Math.random()*9,(Math.random()-.5)*70),is.add(l),p0.push({line:l,mat:c,speed:7+s%4*2.2,phase:s*.9,baseY:l.position.y})}t.add(is)}function w4(t){Ks=new le,Ks.visible=!1;const e=Re(64,64,(o,s,r)=>{const a=o.createRadialGradient(s/2,r/2,2,s/2,r/2,s/2);a.addColorStop(0,"rgba(255, 255, 255, 1.0)"),a.addColorStop(.4,"rgba(255, 248, 210, 0.72)"),a.addColorStop(1,"rgba(255, 240, 180, 0.0)"),o.fillStyle=a,o.fillRect(0,0,s,r)}),n=48;Dn=new Float32Array(n*3);for(let o=0;o<n;o++)Dn[o*3]=(Math.random()-.5)*68,Dn[o*3+1]=.8+Math.random()*8.5,Dn[o*3+2]=(Math.random()-.5)*68;const i=new pt;i.setAttribute("position",new bn(Dn,3)),fa=new wc({map:e,color:"#ffe59c",size:.82,sizeAttenuation:!0,transparent:!0,opacity:.78,blending:Yl,depthWrite:!1,fog:!1}),ac=new td(i,fa),Ks.add(ac),t.add(Ks)}function Sp(t){if(typeof window>"u")return null;try{const e=new URLSearchParams(window.location.search).get(t);if(e!==null)return e;const n=String(window.location.hash||""),i=n.indexOf("?");if(i>=0)return new URLSearchParams(n.slice(i)).get(t)}catch{}return null}function n2(){if(h0)return;h0=!0;const t=String(Sp("time")||"").trim().toLowerCase();(t==="live"||ic[t]!==void 0)&&(ds=t);const e=String(Sp("weather")||"").trim().toLowerCase();(e==="live"||oc[e])&&(hs=e),jn=new le,jn.name="taipei-atmosphere",N1.scene.add(jn),Si=new ve(new jt(48,16,12),new dn({color:"#fff3b8",fog:!1})),sc=new ve(new jt(76,16,12),new dn({color:"#ffd984",transparent:!0,opacity:.26,depthWrite:!1,fog:!1})),js=new ve(new jt(36,14,12),new dn({color:"#f5efd4",fog:!1})),jn.add(Si,sc,js),M4(jn),w4(jn),b4(jn),S4(jn),x4(jn)}async function md(){try{ha=await p4()}catch{ha=ns()}return ha}function i2(t){ds=t==="live"||ic[t]!==void 0?t:"live"}function o2(t){hs=t==="live"||oc[t]?t:"live"}function s2(){return ds!=="live"&&ic[ds]!==void 0?ic[ds]:hd().hourFloat}function r2(){return hs!=="live"&&oc[hs]?{...ha,...oc[hs]}:ha}function T4(t,e=pd){const n=(t%24+24)%24;for(let i=0;i<e.length-1;i++){const o=e[i],s=e[i+1];if(n>=o.h&&n<=s.h){const r=(n-o.h)/Math.max(.001,s.h-o.h);return{a:o,b:s,t:r}}}return{a:e[3],b:e[3],t:0}}function E4(t,e,n){if(is&&(is.visible=e,!!e)){if(Nn&&rc){for(let i=0;i<Nn.length;i+=3)Nn[i]+=4.8*n*t,Nn[i+1]+=Math.sin(xi*1.6+i)*.45*t,Nn[i+2]+=1.8*n*t,Nn[i]>38&&(Nn[i]=-38),Nn[i+2]>38&&(Nn[i+2]=-38);rc.geometry.attributes.position.needsUpdate=!0}for(const i of p0)i.line.position.x+=i.speed*n*t,i.line.position.y=i.baseY+Math.sin(xi*1.3+i.phase)*.55,i.line.position.x>42&&(i.line.position.x=-46),i.mat.opacity=.14+.16*(.5+.5*Math.sin(xi*2+i.phase))}}function A4(t,e,n){if(Ks&&(Ks.visible=e,!(!e||!Dn||!ac||!fa))){for(let i=0;i<Dn.length;i+=3)Dn[i]+=Math.cos(xi*.6+i)*.8*t,Dn[i+1]+=Math.sin(xi*1.2+i*.7)*.55*t,Dn[i+2]+=Math.sin(xi*.55+i)*.8*t,Dn[i+1]<.7&&(Dn[i+1]=1.1),Dn[i+1]>9.5&&(Dn[i+1]=8.5);ac.geometry.attributes.position.needsUpdate=!0,fa.color.set(n>.35?"#b8ffd8":"#ffe59c"),fa.opacity=(n>.35?.88:.46)*(.72+.28*Math.sin(xi*2.4))}}function bp(t=0,e=0,n=0,i=!0){var Ye;if(h0||n2(),xi+=t,a4(xi),jn.position.set(e,0,n),jn.visible=!!i,!i)return fp([.35,.85,.4],"#ffffff",1),dp({wetness:0,aerialStrength:0}),Du({sunVisibility:0}),{nightFactor:0,envBrightness:1};const o=Rn(),s=o.atmosphere||{},r=s.keyframeSet||"ghibli",a=!!s.cumulusEnabled,c=v4[r]||pd,l=s2(),u=r2(),{a:f,b:d,t:h}=T4(l,c),g=f.night+(d.night-f.night)*h;t2=g;const v=u.condition==="rain"||u.condition==="storm",m=v||u.condition==="cloudy"||u.condition==="fog",p=v?.55:m?.35:0,{skyMat:y,hemiLight:S,sunLight:_,scene:R}=N1;Vo(f.top,d.top,h,y.uniforms.topColor.value),Vo(f.mid,d.mid,h,y.uniforms.midColor.value),Vo(f.hor,d.hor,h,y.uniforms.horizonColor.value),Vo(f.fog,d.fog,h,R.fog.color),p>0&&(Ho.set(g>.5?"#263047":"#8e9eb0"),y.uniforms.topColor.value.lerp(Ho,p),y.uniforms.midColor.value.lerp(Ho,p*.9),y.uniforms.horizonColor.value.lerp(Ho,p*.75),R.fog.color.lerp(Ho,p*.75));const w=s.clearFogNear??180,T=s.clearFogFar??1250;R.fog.near=v?95:u.condition==="fog"?70:w,R.fog.far=v?720:u.condition==="fog"?560:T;const C=(l-6)/12*Math.PI,M=1480,x=Math.cos(C)*M*-.95,E=Math.sin(C)*M,N=-380;Si.position.set(x,E,N),sc.position.copy(Si.position),Si.visible=E>-90&&!v,sc.visible=Si.visible,js.position.set(-x,-E,-N*.6),js.visible=-E>-60&&!v,Vo(f.hemiSky,d.hemiSky,h,S.color),Vo(f.hemiGnd,d.hemiGnd,h,S.groundColor),S.intensity=(f.hemiInt+(d.hemiInt-f.hemiInt)*h)*(v?.9:1),Vo(f.sunCol,d.sunCol,h,_.color);let U=(f.sunInt+(d.sunInt-f.sunInt)*h)*(v?.84:m?.92:1);u.condition==="storm"&&(Bu-=t,Bu<=0&&(Bu=4+Math.random()*8,U+=1.4)),_.intensity=U;const z=Math.max(.45,Math.min(1,(U+S.intensity)/(1.65+.88))),B=E>-90?Si.position:js.position;y.uniforms.uSunDir.value.copy(B).normalize(),y.uniforms.uSunGlowColor.value.copy(_.color),y.uniforms.uSunGlowStrength.value=(s.sunGlowStrength??0)*(v?.15:m?.45:1),y.uniforms.uHorizonGlowColor.value.copy(y.uniforms.horizonColor.value),y.uniforms.uHorizonGlowStrength.value=(s.horizonGlowStrength??0)*(v?.2:1);const I=s.skyStyle==="shinkai";y.uniforms.uShinkaiSky.value=I?1:0,y.uniforms.uTime.value=xi;const V=Math.max(.18,Math.min(.96,(u.cloudCover??24)/100));y.uniforms.uCloudCover.value=v?.92:m?.72:Math.max(.24,Math.min(.48,V)),y.uniforms.uContrailStrength.value=I&&!v&&!m&&g<.45?.85:0;const H=l>16.4&&l<18.8;y.uniforms.uCloudSunColor.value.set(v?"#95a3b5":g>.6?"#6b84bd":H?"#ffdbc2":"#fffdf7"),y.uniforms.uCloudShadowColor.value.set(v?"#536278":g>.6?"#2d3b66":H?"#8e5992":"#6c8fd4"),dp({wetness:v?.85:m?.16:.06,aerialColor:R.fog.color,aerialStrength:((Ye=o.toonShader)==null?void 0:Ye.aerialStrength)??0});const $=E>=80?Si.position:js.position,Q=Math.max(1,Math.hypot($.x,$.z)),ue=$.x/Q*58,ye=$.z/Q*58,G=Math.max(38,Math.min(82,Math.abs($.y)*.06+34));if(RM(e,n,[ue,G,ye]),Ho.set(g>.55?"#9dbce8":l>16.5&&l<18.8?"#ffdcb8":"#ffffff"),fp([ue,G,ye],Ho,z),Si.visible){$r.copy(Si.position).add(jn.position),un.getWorldDirection(vp),yp.copy($r).sub(un.position).normalize();const K=yp.dot(vp);$r.project(un);const se=Math.max(-.35,Math.min(1.35,$r.x*.5+.5)),O=Math.max(-.35,Math.min(1.35,$r.y*.5+.5)),Se=K>.15?y4(.15,.55,K)*(m?.35:1):0;Du({sunScreenPos:[se,O],sunVisibility:Se,sunColor:_.color})}else Du({sunVisibility:0});da&&(da.opacity=Math.max(0,(g-.35)*(m?.25:1.15)),m0.visible=da.opacity>.02);const J=Math.max(.4,(u.windKmh||10)/10);E4(t,!!s.windMotesEnabled&&!v,J),A4(t,!!s.firefliesEnabled&&!v,g);const fe=v?g>.5?"#48546b":"#9aa7b8":g>.6?"#4f5e82":l>16.5&&l<18.8?"#ffd3b5":"#ffffff";for(const K of v0)K.color.set(fe);const ee=s.cloudStyle==="dramatic",_e=v?"#9aa6b5":g>.6?ee?"#6e85bd":"#6a82ad":l>16.5&&l<18.8?ee?"#ffd5b5":"#ffe2c2":ee?"#fffdf7":"#fffdf2",we=v?"#6c7a8d":g>.6?ee?"#3a4875":"#435578":l>16.5&&l<18.8?ee?"#8e558a":"#cfa2ae":ee?"#7f96cc":"#b8cde6";for(const K of y0)K.color.set(_e);for(const K of _0)K.color.set(we);const Ae=Math.max(u.cloudCover??40,s.cloudFloor??0);for(const K of g0)K.celGroup.visible=!a,K.cumulusGroup.visible=a,K.group.visible=K.threshold<=Ae,K.group.visible&&(K.group.position.x+=K.speed*J*t,K.group.position.x>460&&(K.group.position.x=-460));if(tr&&En&&(tr.visible=v,v)){for(let se=0;se<En.length;se+=6)if(En[se+1]-=28*t,En[se+4]-=28*t,En[se+1]<0){const O=36+Math.random()*10;En[se+1]=O,En[se+4]=O-1.65}tr.geometry.attributes.position.needsUpdate=!0}return{nightFactor:g,envBrightness:z}}function a2(){const t=s2(),e=r2();return{timeText:ds==="live"?hd().timeText:`${String(Math.floor(t)).padStart(2,"0")}:${String(Math.round(t%1*60)).padStart(2,"0")}`,phaseLabel:_4(t),weatherLabel:e.label,temperatureC:e.temperatureC,cloudCover:Math.round(e.cloudCover??0),source:hs==="live"?e.source:"manual",timeMode:ds,weatherMode:hs,nightFactor:t2}}const C4={schemaVersion:1,id:"standalone",title:"simple_rpg_engine",subtitle:"3D 實景探索引擎・預設參考模型",badge:"simple_rpg_engine・參考模式",returningBadge:"simple_rpg_engine・歡迎回來",welcomeTitle:"歡迎來到 simple_rpg_engine",description:"目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。",saveNamespace:"simple_rpg_engine_ref",screenshotPrefix:"simple-rpg-engine",player:{defaultModelId:"default-hero",startPosition:{x:0,y:0,z:0,yaw:3.141592653589793,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}},home:{objectId:"",roomId:"",name:"",floor:1,coords:null},camera:{yaw:0,pitch:.4,distance:13.5}},nn=C4||{id:"standalone",title:"simple_rpg_engine",subtitle:"3D 實景探索引擎・預設參考模型",badge:"simple_rpg_engine・參考模式",returningBadge:"simple_rpg_engine・歡迎回來",welcomeTitle:"歡迎來到 simple_rpg_engine",description:"目前以 simple_rpg_engine 純主程式引擎獨立運行（內建預設參考主角 default-hero、參考涼亭 sample-pavilion 與共享台灣實景底圖）。",saveNamespace:"simple_rpg_engine_ref",screenshotPrefix:"simple-rpg-engine",player:{defaultModelId:"default-hero",startPosition:{x:0,y:0,z:0,yaw:Math.PI,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}},home:{objectId:"",roomId:"",name:"",floor:1,coords:null},camera:{yaw:0,pitch:.4,distance:13.5}};function Uc(){return nn.saveNamespace||nn.id||"game_world"}function Pr(){var t;return((t=nn.player)==null?void 0:t.startPosition)||{x:0,y:0,z:0,yaw:Math.PI,zoneName:"大安區・民輝公園",locationLabel:"臺北市大安區・民輝公園 (0, 0)",roomId:"world",floor:1}}function Ga(){return nn.camera||{yaw:0,pitch:.4,distance:13.5}}function R4(){return nn.screenshotPrefix||nn.id||"game-world"}const Fs=Pr(),Yr=Ga();var _m;const P={player:{x:Number(Fs.x)||0,y:Number(Fs.y)||0,z:Number(Fs.z)||0,yaw:Number.isFinite(Number(Fs.yaw))?Number(Fs.yaw):Math.PI,vy:0,grounded:!0,moving:!1,sprinting:!1,sprintBlend:0},playerModelId:((_m=nn.player)==null?void 0:_m.defaultModelId)||"default-hero",camera:{yaw:Number(Yr.yaw)||0,pitch:Number.isFinite(Number(Yr.pitch))?Number(Yr.pitch):.4,distance:Number.isFinite(Number(Yr.distance))?Number(Yr.distance):13.5,override:null},showGrid:!1,isGodMode:!1,miniMapMode:"taipei",currentRoom:"world",currentZone:Fs.zoneName||"大安區・民輝公園",worldRadius:460,worldBounds:{minX:-5600,maxX:6200,minZ:-1600,maxZ:36e3},activeInteraction:null,dialog:null,boundaryHitAt:0,gameStarted:!1,input:{isTouchDevice:!1,mobileMode:!1,joyX:0,joyY:0,touchSprint:!1,touchJump:!1}},Pt=new Set,P4=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","Space"]),L4=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD"]);function bo(){if(typeof document>"u")return;const t=document.activeElement;t&&t!==document.body&&typeof t.blur=="function"&&t.blur()}function l2(){const t=Ia();return P.input.isTouchDevice=t,P.input.mobileMode=t,t}function I4(t,{onToggleGrid:e,onResetCamera:n,onCapture:i,onInteract:o,onEscape:s,onSelectChoice:r}={}){l2();const a=y=>{var _,R,w;if(!P.gameStarted)return;const S=(_=document.activeElement)==null?void 0:_.tagName;if(!(S==="INPUT"||S==="TEXTAREA"||S==="SELECT")&&!document.querySelector(".qe-overlay, .csv-importer-overlay")&&((y.code==="ShiftLeft"||y.code==="ShiftRight")&&Pt.add(y.code),P4.has(y.code)&&(y.preventDefault(),L4.has(y.code)&&P.dialog&&s&&s(),Pt.add(y.code),y.code!=="Space"&&!P.dialog&&(P.camera.override=null)),!y.repeat)){if(((w=(R=P.dialog)==null?void 0:R.choices)==null?void 0:w.length)>0&&r){const T=y.code.match(/^Digit([1-9])$/);if(T){const C=Number(T[1])-1;if(C<P.dialog.choices.length){y.preventDefault(),r(C);return}}}y.code==="KeyE"&&o&&o(),y.code==="Escape"&&s&&s(),y.code==="KeyG"&&e&&e(),y.code==="KeyR"&&n&&n(),y.code==="KeyP"&&i&&i()}},c=y=>{Pt.delete(y.code)},l=()=>{Pt.clear(),P.input.joyX=0,P.input.joyY=0,P.input.touchSprint=!1,P.input.touchJump=!1},u=new Map;let f=null;function d(){const y=[...u.values()];return y.length<2?null:Math.hypot(y[0].x-y[1].x,y[0].y-y[1].y)}const h=y=>{P.gameStarted&&y.target===t&&(y.pointerType==="mouse"&&y.button!==0||(y.pointerType==="touch"&&bo(),u.set(y.pointerId,{x:y.clientX,y:y.clientY}),f=d()))},g=y=>{if(!P.gameStarted||!u.has(y.pointerId))return;const S=u.get(y.pointerId),_=y.clientX-S.x,R=y.clientY-S.y;if(u.set(y.pointerId,{x:y.clientX,y:y.clientY}),u.size>=2){const x=d();if(x!=null&&f!=null){const E=f-x;P.camera.override=null;const N=P.currentRoom==="world"?6:2.6,U=P.currentRoom==="world"?36:7.2;P.camera.distance=Math.max(N,Math.min(U,P.camera.distance+E*.05))}f=x;return}f=null;const{dx:w,dy:T}=ad(_,R);P.camera.override=null,P.camera.yaw-=w*.0065;const C=P.currentRoom==="world"?-.82:-.22,M=P.currentRoom==="world"?1.38:.65;P.camera.pitch=Math.max(C,Math.min(M,P.camera.pitch+T*.0055))},v=y=>{u.delete(y.pointerId),f=d()},m=y=>{if(!P.gameStarted)return;y.preventDefault(),P.camera.override=null;const S=P.currentRoom==="world"?6:2.6,_=P.currentRoom==="world"?36:7.2;P.camera.distance=Math.max(S,Math.min(_,P.camera.distance+y.deltaY*.01))},p=y=>y.preventDefault();return window.addEventListener("keydown",a),window.addEventListener("keyup",c),window.addEventListener("blur",l),t.addEventListener("pointerdown",h),t.addEventListener("contextmenu",p),t.addEventListener("selectstart",p),window.addEventListener("pointermove",g),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v),t.addEventListener("wheel",m,{passive:!1}),()=>{window.removeEventListener("keydown",a),window.removeEventListener("keyup",c),window.removeEventListener("blur",l),t.removeEventListener("pointerdown",h),t.removeEventListener("contextmenu",p),t.removeEventListener("selectstart",p),window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),t.removeEventListener("wheel",m)}}const yo={version:"v2026.12.06-r05+add-panda-archetype",shortVersion:"v2026.12.06-r05",date:"2026-12-06",revision:5,tag:"add-panda-archetype",summary:"新增熊貓（panda）動物種類並整合 giant-panda.glb 模型與工坊選項",history:[{version:"v2026.12.06-r05+add-panda-archetype",date:"2026-12-06",revision:5,tag:"add-panda-archetype",summary:"新增熊貓（panda）動物種類並整合 giant-panda.glb 模型與工坊選項"},{version:"v2026.12.06-r04+vite-watch-filter",date:"2026-12-06",revision:4,tag:"vite-watch-filter",summary:"Vite 熱重載排除 data/ 與 photos-inbox/ 草稿並修正工坊 data/ 路徑文案"},{version:"v2026.12.06-r03+npc-appear-on-active",date:"2026-12-06",revision:3,tag:"npc-appear-on-active",summary:"新增 NPC 接取任務即出現條件 appearOnQuestActive（含工坊與批次匯入支援）"},{version:"v2026.12.06-r02+fix-vrm-skirt-and-hair",date:"2026-12-06",revision:2,tag:"fix-vrm-skirt-and-hair",summary:"修復洋裝 VRM 裙襬 SpringBone 反覆掀開震盪，並修正長髮與馬尾解析分派與 3D 流線髮型呈現"},{version:"v2026.12.06-r01+quest-dialog-node",date:"2026-12-06",revision:1,tag:"quest-dialog-node",summary:"任務支援指定 NPC 對話節點作為接取與目標完成條件，並於結束對話時結算"},{version:"v2026.12.05-r11+studio-story-npc-dialog-editor",date:"2026-12-05",revision:11,tag:"studio-story-npc-dialog-editor",summary:"整合工坊 NPC 管理新增劇情／多輪對話 NPC（info.json）與視覺化對話節點編輯器"},{version:"v2026.12.05-r10+npc-desc-runtime",date:"2026-12-05",revision:10,tag:"npc-desc-runtime",summary:"統一 NPC index.js 改為 description 執行期自動生成模型並補強外觀解析器"},{version:"v2026.12.05-r09+fix-npc-csv-delete-sync",date:"2026-12-05",revision:9,tag:"fix-npc-csv-delete-sync",summary:"修正整合工坊刪除 CSV NPC 與重新匯入時未同步清理 game-packs 過時 NPC 目錄的問題"},{version:"v2026.12.05-r08+fix-main-player-model-ref",date:"2026-12-05",revision:8,tag:"fix-main-player-model-ref",summary:"修正 main.js 移除 swapPlayerModel 匯入遺漏更新 window.__world 導致藍屏"},{version:"v2026.12.05-r07+warm-unified-npcs-decoupled-player",date:"2026-12-05",revision:7,tag:"warm-unified-npcs-decoupled-player",summary:"統一全 NPC 溫暖明亮風格並去除深色膚色，主角模型與世界主題完全脫鉤可自由混搭"},{version:"v2026.12.05-r06+glb-animals-elders-bikes",date:"2026-12-05",revision:6,tag:"glb-animals-elders-bikes",summary:"整合貓狗動物、長輩動畫角色與 3D 腳踏車＋VRM 動漫騎士模型"},{version:"v2026.12.05-r05+fix-vrm-wave-pose",date:"2026-12-05",revision:5,tag:"fix-vrm-wave-pose",summary:"修正 VRM 揮手與歡呼手臂方向、掌心朝向、自然手肘擺動與長輩手杖位置"},{version:"v2026.12.05-r04+vrm-multi-archetype-recolor",date:"2026-12-05",revision:4,tag:"vrm-multi-archetype-recolor",summary:"支援 8 款未合併 VRM 原型智慧分派、髮衣褲鞋獨立換色、骨骼配件與長輩體態"},{version:"v2026.12.05-r03+vrm-anime-npcs",date:"2026-12-05",revision:3,tag:"vrm-anime-npcs",summary:"接入 VRM 1.0 動漫人物 NPC 系統（含貼圖去重、85m 懶載入與行動裝置效能最佳化）"},{version:"v2026.12.05-r02+wenshan-road-streaming-fix",date:"2026-12-05",revision:2,tag:"wenshan-road-streaming-fix",summary:"修復文山四區交界串流卸載錯亂、萬壽路北界截斷、主要幹道路口斑馬線與公車站／指南實小道路銜接"},{version:"v2026.12.05-r01+shinkai-taiwan-street",date:"2026-12-05",revision:1,tag:"shinkai-taiwan-street",summary:"新增新海誠晴空動畫主題、濟南路台灣街景細節與行動裝置效能最佳化"},{version:"v2026.11.30-r01+subpath-docker",date:"2026-11-30",revision:1,tag:"subpath-docker",summary:"支援 VITE_BASE 子路徑建置（/rpg/）與正式版 Nginx Docker 多階段部署"},{version:"v2026.11.29-r18+rename-simple-rpg-engine-gh-pages",date:"2026-11-29",revision:18,tag:"rename-simple-rpg-engine-gh-pages",summary:"將專案更名為 simple_rpg_engine 並新增 docs/index.html 供 GitHub Pages 展示預設參考模型"},{version:"v2026.11.29-r17+fix-bluescreen-standalone-docs",date:"2026-11-29",revision:17,tag:"fix-bluescreen-standalone-docs",summary:"修復資料包循環依賴開機藍屏、支援純引擎獨立參考模式、重整全專案文件並新增技術與PM復盤指南"},{version:"v2026.11.29-r16+ghibli-only-game-pack-split",date:"2026-11-29",revision:16,tag:"ghibli-only-game-pack-split",summary:"僅保留三種吉卜力風格並將任務、NPC、照片建模資料與起點分離為獨立遊戲資料包與工具鏈"},{version:"v2026.11.29-r15+wenshan-nccu-osm-no-ymrt",date:"2026-11-29",revision:15,tag:"wenshan-nccu-osm-no-ymrt",summary:"取消政大環狀線站並依OSM擴充動物園至政大操場北政國中政大實小清溪綠地政大附中街區與地標"},{version:"v2026.11.29-r14+ipad-pseudofs-responsive-mobile-ui",date:"2026-11-29",revision:14,tag:"ipad-pseudofs-responsive-mobile-ui",summary:"改採 iPad 偽全螢幕滿版配置、左側緊貼自適應搖桿與小地圖、放大右側按鈕並最佳化行動對話視窗尺寸與防干涉排版"},{version:"v2026.11.29-r13+mobile-controls-gps-godmode",date:"2026-11-29",revision:13,tag:"mobile-controls-gps-godmode",summary:"放大行動裝置方向搖桿、全螢幕左下角避讓、將小地圖移至搖桿上方，並限定 /iamgod 才顯示真實世界 GPS 座標"},{version:"v2026.11.29-r12+fix-mobile-viewport-layout",date:"2026-11-29",revision:12,tag:"fix-mobile-viewport-layout",summary:"修正行動裝置自動橫向旋轉時 inset 覆寫位移與 visualViewport 安全區對齊問題"},{version:"v2026.11.29-r11+xiuming-dacheng-wanxing-boundary",date:"2026-11-29",revision:11,tag:"xiuming-dacheng-wanxing-boundary",summary:"校正秀明路・大誠高中・萬興國小實景模型與公車站座標，重劃分區與校園合理邊界"},{version:"v2026.11.29-r10+npc-appear-after-quests",date:"2026-11-29",revision:10,tag:"npc-appear-after-quests",summary:"支援 NPC 綁定前置任務出現條件（appearAfterQuests），並同步更新整合工坊、批次 CSV 與建模工具"},{version:"v2026.11.29-r09+hide-default-space-label",date:"2026-11-29",revision:9,tag:"hide-default-space-label",summary:"隱藏所有大樓進入樓層選單中的 Default 空間字樣"},{version:"v2026.11.29-r08+auto-building-size-by-floors",date:"2026-11-29",revision:8,tag:"auto-building-size-by-floors",summary:"建築外觀尺寸全面改由 OSM 與 interior.floors 自動調整，並將秀明托兒所更新為 4 樓層住家大樓"},{version:"v2026.11.29-r07+bus-network-same-district-review",date:"2026-11-29",revision:7,tag:"bus-network-same-district-review",summary:"建立同行政區公車站共用接駁網路，並修正萬興國小與政大附中公車站座標碰撞與互動範圍"},{version:"v2026.11.29-r06+quest-npc-giver-unlock",date:"2026-11-29",revision:6,tag:"quest-npc-giver-unlock",summary:"非自動接取任務改為與發佈 NPC 說完話後才出現於任務面板，畫面僅顯示可接數量而不直接列出未接任務"}]},gd=`${Uc()}.save.v1`;let _i=null;function vd(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function Oc(){var e,n,i,o;const t=vd();if(!t)return null;try{const s=t.getItem(gd);if(!s)return null;const r=JSON.parse(s);if(!r||r.version!==1||!r.player)return null;const a=Number(r.player.x),c=Number(r.player.z);if(!Number.isFinite(a)||!Number.isFinite(c))return null;const l=Number(r.player.y),u=Number(r.player.yaw),f=Number((e=r.camera)==null?void 0:e.yaw),d=Number((n=r.camera)==null?void 0:n.pitch),h=Number((i=r.camera)==null?void 0:i.distance),g=Pr(),v=Ga(),m=((o=nn.player)==null?void 0:o.defaultModelId)||"default-hero";return{version:1,savedAt:typeof r.savedAt=="string"?r.savedAt:new Date().toISOString(),player:{x:a,y:Number.isFinite(l)?l:0,z:c,yaw:Number.isFinite(u)?u:Number(g.yaw??Math.PI),modelId:typeof r.player.modelId=="string"?r.player.modelId:m},currentRoom:typeof r.currentRoom=="string"&&r.currentRoom?r.currentRoom:"world",currentFloor:r.currentFloor==="RF"||Number.isFinite(Number(r.currentFloor))?r.currentFloor==="RF"?"RF":Number(r.currentFloor):1,currentZone:typeof r.currentZone=="string"?r.currentZone:g.zoneName||"大安區・民輝公園",camera:{yaw:Number.isFinite(f)?f:Number(v.yaw||0),pitch:Number.isFinite(d)?d:Number(v.pitch??.4),distance:Number.isFinite(h)?h:Number(v.distance??13.5)}}}catch{return null}}function N4(){return!!Oc()}function c2(t,{force:e=!1}={}){var f,d,h,g;const n=vd();if(!n||!(t!=null&&t.player))return!1;const i=Number(t.player.x),o=Number(t.player.y)||0,s=Number(t.player.z),r=Number(t.player.yaw);if(!Number.isFinite(i)||!Number.isFinite(s))return!1;const a=Pr(),c=Ga(),l=((f=nn.player)==null?void 0:f.defaultModelId)||"default-hero",u={version:1,savedAt:new Date().toISOString(),player:{x:Math.round(i*100)/100,y:Math.round(o*100)/100,z:Math.round(s*100)/100,yaw:Math.round((Number.isFinite(r)?r:Number(a.yaw??Math.PI))*1e3)/1e3,modelId:t.player.modelId||l},currentRoom:t.currentRoom||"world",currentFloor:t.currentFloor??1,currentZone:t.currentZone||a.zoneName||"大安區・民輝公園",camera:{yaw:Math.round((Number((d=t.camera)==null?void 0:d.yaw)||Number(c.yaw||0))*1e3)/1e3,pitch:Math.round((Number((h=t.camera)==null?void 0:h.pitch)||Number(c.pitch??.4))*1e3)/1e3,distance:Math.round((Number((g=t.camera)==null?void 0:g.distance)||Number(c.distance??13.5))*100)/100}};if(!e&&_i){const v=Math.hypot(u.player.x-_i.player.x,u.player.z-_i.player.z),m=Math.abs(u.player.yaw-_i.player.yaw);if(u.currentRoom===_i.currentRoom&&u.currentFloor===_i.currentFloor&&u.currentZone===_i.currentZone&&u.player.modelId===_i.player.modelId&&v<.35&&m<.25)return!1}try{return n.setItem(gd,JSON.stringify(u)),_i=u,!0}catch{return!1}}function u2(){_i=null;const t=vd();if(t)try{t.removeItem(gd)}catch{}}function f2(t){if(!t)return null;const e=t.currentZone||"大安區・民輝公園",i=t.currentRoom&&t.currentRoom!=="world"?`室內 ${t.currentFloor==="RF"?"RF 頂樓":`${t.currentFloor}F`}`:"室外街道",o=`(${Number(t.player.x).toFixed(1)}, ${Number(t.player.z).toFixed(1)})`;let s="";try{const r=new Date(t.savedAt);if(!Number.isNaN(r.getTime())){const a=r.getFullYear(),c=String(r.getMonth()+1).padStart(2,"0"),l=String(r.getDate()).padStart(2,"0"),u=String(r.getHours()).padStart(2,"0"),f=String(r.getMinutes()).padStart(2,"0");s=`${a}/${c}/${l} ${u}:${f}`}}catch{s=""}return{zoneLabel:e,floorLabel:i,coordsText:o,timeText:s,line:`${e}（${i}）・座標 ${o}`}}const D4=Object.freeze(Object.defineProperty({__proto__:null,clearSave:u2,formatSaveSummary:f2,hasExistingSave:N4,loadSave:Oc,writeSave:c2},Symbol.toStringTag,{value:"Module"})),xp=111320,nr={lat:25.039563,lon:121.535034},U4={name:"高鐵左營站",district:"高雄市左營區",lat:22.687141,lon:120.30769,offsetX:-3e3,offsetZ:25e3},O4={name:"國立屏東科技大學",district:"屏東縣內埔鄉",lat:22.643024,lon:120.610006,offsetX:3e3,offsetZ:32e3},oi=[{id:"daan",name:"大安區・民輝公園",shortName:"大安區",lat:25.039563,lon:121.535034,center:[0,0],bbox:[-440,440,-360,360],spawn:[0,0],osmBbox:"121.5305,25.0362,121.5395,25.0428"},{id:"ntut",name:"臺北科技大學週邊（長安東路以南・建國南路以西）",shortName:"臺北科技大學",lat:25.0434,lon:121.5346,center:[-120,-675],bbox:[-440,185,-990,-360],spawn:[22,-395],osmBbox:"121.5305,25.0428,121.5369,25.0486"},{id:"taipei-station",name:"台北車站週邊",shortName:"台北車站",lat:25.0478,lon:121.517,center:[-1819,-917],bbox:[-2139,-1499,-1197,-637],spawn:[-1905,-876],osmBbox:"121.5138,25.0453,121.5202,25.0503"},{id:"taipei-zoo",name:"臺北市立動物園・新光路二段週邊",shortName:"動物園",lat:24.9979,lon:121.5798,center:[4384,4621],bbox:[3792,4976,4282,4960],spawn:[4480.76,4605.34],osmBbox:"121.5724,24.9950,121.5844,25.0011"},{id:"xiuming-dacheng",name:"秀明路・萬興國小・大誠高中週邊",shortName:"秀明路・大誠・萬興",lat:24.9914,lon:121.576,center:[4132,5282.5],bbox:[3792,4472,4960,5605],spawn:[4216,5480],osmBbox:"121.5724,24.9890,121.5796,24.9952"},{id:"nccu",name:"政治大學・政大操場・北政國中週邊",shortName:"政治大學",lat:24.9874,lon:121.576,center:[4096,5922.5],bbox:[3720,4472,5605,6240],spawn:[4134,5805],osmBbox:"121.5718,24.9834,121.5796,24.9894"},{id:"nccu-ahs",name:"政大附中・政大一街週邊",shortName:"政大附中",lat:24.9877,lon:121.5852,center:[4916,5735],bbox:[4472,5360,5460,6010],spawn:[5050,5832],osmBbox:"121.5792,24.9855,121.5883,24.9906"},{id:"nccu-es",name:"政大實小・清溪綠地・指南國小",shortName:"政大實小・清溪・指南",lat:24.9825,lon:121.5825,center:[4916,6605],bbox:[4472,5360,6010,7200],spawn:[4526,6134],osmBbox:"121.5793,24.9748,121.5882,24.9856"},{id:"taichung-hsr",name:"高鐵台中站週邊",shortName:"高鐵台中站",lat:24.111186,lon:120.615736,center:[-3e3,16e3],bbox:[-3460,-2540,15540,16460],spawn:[-3007,15915],osmBbox:"120.6112,24.1072,120.6202,24.1152",projection:{lat:24.111186,lon:120.615736,offsetX:-3e3,offsetZ:16e3}},{id:"tunghai",name:"東海大學週邊",shortName:"東海大學",lat:24.178898,lon:120.600529,center:[-4355,8362],bbox:[-4920,-3780,7860,8900],spawn:[-4336,8095],osmBbox:"120.5968,24.1750,120.6082,24.1844",projection:{lat:24.111186,lon:120.615736,offsetX:-3e3,offsetZ:16e3}},{id:"kaohsiung-hsr",name:"高雄高鐵站（左營站）週邊",shortName:"高雄高鐵站",lat:22.687141,lon:120.30769,center:[-3e3,25e3],bbox:[-3480,-2520,24520,25480],spawn:[-3e3,25115],osmBbox:"120.3030,22.6828,120.3124,22.6915",projection:U4},{id:"npust",name:"國立屏東科技大學週邊",shortName:"屏東科技大學",lat:22.643024,lon:120.610006,center:[3e3,32e3],bbox:[2480,3560,31440,32560],spawn:[2982,32024],osmBbox:"120.6048,22.6380,120.6152,22.6480",projection:O4}];function Fc(t){return oi.find(e=>e.id===t)||null}function Co(t,e,n){if(!Array.isArray(n)||n.length<4)return 1/0;const[i,o,s,r]=n,a=Math.max(i-t,0,t-o),c=Math.max(s-e,0,e-r);return Math.hypot(a,c)}function d2(t,e,n=0){return oi.some(i=>Co(t,e,i.bbox)<=n)}function zc(t,e,n=40){let i=null,o=1/0;for(const s of oi){const r=Co(t,e,s.bbox);r<=n&&r<o&&(o=r,i=s)}return i}function F4(t,e){let n=null,i=1/0;for(const o of oi){const s=Co(t,e,o.bbox);s<i&&(i=s,n=o)}return n}function Mp(t,e){const n=Number(t),i=Number(e);if(!Number.isFinite(n)||!Number.isFinite(i))return{lat:nr.lat,lon:nr.lon};const o=F4(n,i),s=(o==null?void 0:o.projection)||nr,r=s.offsetX||0,a=s.offsetZ||0,c=xp*Math.cos(s.lat*Math.PI/180);return{lat:s.lat-(i-a)/xp,lon:s.lon+(n-r)/c}}function h2(t,e){const n=Number(t),i=Number(e);if(!Number.isFinite(n)||!Number.isFinite(i))return{x:0,z:0,clamped:!0,zoneId:"daan"};for(const c of oi){const[l,u,f,d]=c.bbox;if(n>=l&&n<=u&&i>=f&&i<=d)return{x:n,z:i,clamped:!1,zoneId:c.id}}let o=n,s=i,r=1/0,a="daan";for(const c of oi){const[l,u,f,d]=c.bbox,h=Math.max(l,Math.min(u,n)),g=Math.max(f,Math.min(d,i)),v=(n-h)*(n-h)+(i-g)*(i-g);v<r&&(r=v,o=h,s=g,a=c.id)}return{x:o,z:s,clamped:!0,zoneId:a}}function wl(t,e,n){let i=[[t,e]];for(const[o,s]of n){if(s<=o)continue;const r=[];for(const[a,c]of i)s<=a||o>=c?r.push([a,c]):(o>a&&r.push([a,o]),s<c&&r.push([s,c]));i=r}return i.filter(([o,s])=>s-o>=2)}function z4(t,e=1){const n=Fc(t);if(!n||!Array.isArray(n.bbox))return[];const[i,o,s,r]=n.bbox,a=oi.filter(h=>h.id!==t&&Array.isArray(h.bbox)),c=[],l=[],u=[],f=[];for(const h of a){const[g,v,m,p]=h.bbox;m<=s+e&&p>=s-e&&c.push([g,v]),m<=r+e&&p>=r-e&&l.push([g,v]),g<=i+e&&v>=i-e&&u.push([m,p]),g<=o+e&&v>=o-e&&f.push([m,p])}const d=[];for(const[h,g]of wl(i,o,c))d.push({side:"n",x1:h,z1:s,x2:g,z2:s});for(const[h,g]of wl(i,o,l))d.push({side:"s",x1:h,z1:r,x2:g,z2:r});for(const[h,g]of wl(s,r,u))d.push({side:"w",x1:i,z1:h,x2:i,z2:g});for(const[h,g]of wl(s,r,f))d.push({side:"e",x1:o,z1:h,x2:o,z2:g});return d}function p2(t=null){return{boxes:[],circles:[],polygons:[],zoneLayers:new Map,bounds:t}}const $n=p2();let mi=$n,Mi=$n;$n.boxes;$n.circles;$n.polygons;function Bc(){return $n}function B4(){return mi}function m2(t){mi=t||$n,Mi=mi}function kc(t,e){const n=mi,i=Mi;mi=t||$n,Mi=mi;try{return e()}finally{mi=n,Mi=i}}function k4(t,e){let n=$n.zoneLayers.get(t);n||(n={boxes:[],circles:[],polygons:[]},$n.zoneLayers.set(t,n));const i=mi,o=Mi;mi=$n,Mi=n;try{return e()}finally{mi=i,Mi=o}}function G4(t){$n.zoneLayers.delete(t)}function St(t,e,n,i,o={}){Mi.boxes.push({x0:Math.min(t,e),x1:Math.max(t,e),z0:Math.min(n,i),z1:Math.max(n,i),minY:o.minY??0,maxY:o.maxY??100})}function Mn(t,e,n,i={}){const o={x:t,z:e,r:n,...i.minY!==void 0?{minY:i.minY}:{},...i.maxY!==void 0?{maxY:i.maxY}:{}};return Mi.circles.push(o),o}function g2(t,e){if(!e)return!1;const n=t||$n,i=n.circles.indexOf(e);return i!==-1?(n.circles.splice(i,1),!0):!1}function kt(t,e=null){if(!Array.isArray(t)||t.length<3)return;let n=e;if(!n){let i=1/0,o=-1/0,s=1/0,r=-1/0;for(const[a,c]of t)a<i&&(i=a),a>o&&(o=a),c<s&&(s=c),c>r&&(r=c);n=[i,o,s,r]}Mi.polygons.push({points:t,bbox:n})}function H4(t,e,n){let i=!1;for(let o=0,s=n.length-1;o<n.length;s=o++){const r=n[o][0],a=n[o][1],c=n[s][0],l=n[s][1];a>e!=l>e&&t<(c-r)*(e-a)/(l-a+1e-12)+r&&(i=!i)}return i}function wp(t,e,n,i){let{x:o,z:s}=e;for(const r of t.boxes){if(i>=r.maxY-.15||i+1.4<=r.minY)continue;const a=Math.max(r.x0,Math.min(o,r.x1)),c=Math.max(r.z0,Math.min(s,r.z1)),l=o-a,u=s-c,f=l*l+u*u;if(f<n*n)if(f>1e-6){const d=Math.sqrt(f),h=n-d;o+=l/d*h,s+=u/d*h}else{const d=Math.abs(o-r.x0),h=Math.abs(r.x1-o),g=Math.abs(s-r.z0),v=Math.abs(r.z1-s),m=Math.min(d,h,g,v);m===d?o=r.x0-n:m===h?o=r.x1+n:m===g?s=r.z0-n:s=r.z1+n}}for(const r of t.circles){if(r.minY!==void 0&&i+1.4<=r.minY||r.maxY!==void 0&&i>=r.maxY-.15)continue;const a=o-r.x,c=s-r.z,l=n+r.r,u=a*a+c*c;if(u<l*l){const f=Math.sqrt(u)||.001,d=l-f;o+=a/f*d,s+=c/f*d}}for(const r of t.polygons){const[a,c,l,u]=r.bbox;if(o<a-n||o>c+n||s<l-n||s>u+n)continue;const f=r.points;let d=1/0,h=o,g=s;for(let m=0;m<f.length;m++){const[p,y]=f[m],[S,_]=f[(m+1)%f.length],R=S-p,w=_-y,T=R*R+w*w,C=T>1e-8?Math.max(0,Math.min(1,((o-p)*R+(s-y)*w)/T)):0,M=p+C*R,x=y+C*w,E=o-M,N=s-x,U=E*E+N*N;U<d&&(d=U,h=M,g=x)}const v=H4(o,s,f);if(v||d<n*n){const m=Math.sqrt(d)||.001,p=o-h,y=s-g;if(v)o=h-p/m*n,s=g-y/m*n;else{const S=n-m;o+=p/m*S,s+=y/m*S}}}e.x=o,e.z=s}function V4(t,e,n=.42,i=0){const o={x:t,z:e},s=mi;for(let a=0;a<3;a++)if(wp(s,o,n,i),s.zoneLayers&&s.zoneLayers.size>0)for(const c of s.zoneLayers.values())wp(c,o,n,i);if(s.bounds)return o.x=Math.max(s.bounds.minX,Math.min(s.bounds.maxX,o.x)),o.z=Math.max(s.bounds.minZ,Math.min(s.bounds.maxZ,o.z)),o;const r=h2(o.x,o.z);return r.clamped&&(o.x=r.x,o.z=r.z,P.boundaryHitAt=typeof performance<"u"?performance.now():Date.now()),o}const on=[];let Ro=null;function W4(t){Ro=t}function yd(){return Ro}function S0(t){!t||!t.id||on.push(t)}function _d(t,e){let n=Ro&&typeof Ro.heightAt=="function"?Ro.heightAt(t,e)??0:0;for(const i of on){if(typeof i.heightAt!="function")continue;const o=i.heightAt(t,e);o!=null&&o>n&&(n=o)}return n}function X4(t,e){let n=null,i=-1/0;for(const o of on)if(!(o._suppressZones||!Array.isArray(o.zones)))for(const s of o.zones){const r=s.priority??0,a=s.test({x:t,z:e});a&&r>=i&&(i=r,n=a)}if(n)return n;if(Ro&&typeof Ro.zoneAt=="function"){const o=Ro.zoneAt(t,e);if(o)return o}return"開放草地"}function $4(t){for(const e of on)typeof e.update=="function"&&e.update(t)}function Hn(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),s={},r={},a=t[0].morphTargetsRelative,c=new pt;let l=0;for(let u=0;u<t.length;++u){const f=t[u];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.morphAttributes[h])}if(e){let h;if(n)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(n){let u=0;const f=[];for(let d=0;d<t.length;++d){const h=t[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=t[d].attributes.position.count}c.setIndex(f)}for(const u in s){const f=Tp(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in r){const f=r[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let v=0;v<r[u].length;++v)h.push(r[u][v][d]);const g=Tp(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Tp(t){let e,n,i,o=-1,s=0;for(let l=0;l<t.length;++l){const u=t[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const r=new e(s),a=new bn(r,n,i);let c=0;for(let l=0;l<t.length;++l){const u=t[l];if(u.isInterleavedBufferAttribute){const f=c/n;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<n;g++){const v=u.getComponent(d,g);a.setComponent(d+f,g,v)}}else r.set(u.array,c);c+=u.count*n}return o!==void 0&&(a.gpuType=o),a}const Y4=Ge("#c4c7c0");Le({color:"#5c7686"});function q4(t,e,n,i,o,s,r,a={},c=0,l=null){const u=typeof r=="string"?Ge(r):r,f=["px","nx","py","ny","pz","nz"].map(m=>{const p=a[m];return p?typeof p=="string"?Ge(p):p:u}),d=e-t,h=i-n,g=s-o,v=new ve(Q1,f);return v.position.set((t+e)/2,(n+i)/2,(o+s)/2),v.scale.set(d,h,g),v.castShadow=!0,v.receiveShadow=!0,(l||$e).add(v),c&&yt(v,0).scale.set(1+2*c/d,1+2*c/h,1+2*c/g),v}function Z4(t,e,n,i){const o=i,s=[-t/2,0,-e/2],r=[t/2,0,-e/2],a=[t/2,0,e/2],c=[-t/2,0,e/2],l=[-o,n,0],u=[o,n,0],f=[].concat(c,a,u,c,u,l,r,s,l,r,l,u,a,r,u,s,c,l),d=new pt;return d.setAttribute("position",new je(f,3)),d.computeVertexNormals(),d}const ku={},Gu={};function Ep({style:t="grid",wall:e="#ecebe6",glass:n="#9fb3bd",frame:i="#f4f4ee",sill:o="#d6d2c8"}={},s=1,r=1){const a=[t,e,n,i,o].join("|"),c=`${a}|${s}x${r}`;if(Gu[c])return Gu[c];ku[a]||(ku[a]=Re(128,128,(u,f,d)=>{u.fillStyle=e,u.fillRect(0,0,f,d),u.fillStyle=o,u.fillRect(0,d-10,f,6);const h=(g,v,m,p,y)=>{u.fillStyle=i,u.fillRect(g-4,v-4,m+8,p+8),u.fillStyle=n,u.fillRect(g,v,m,p),u.fillStyle="rgba(255,255,255,0.25)",u.fillRect(g,v,m,Math.max(6,p*.22)),u.fillStyle=i;for(let S=1;S<y;S++)u.fillRect(g+m*S/y-2,v,4,p)};t==="band"?h(0,34,f,54,4):t==="strip"?(h(22,20,24,86,1),h(82,20,24,86,1)):h(20,30,88,64,2)},[1,1]));const l=ku[a].clone();return l.repeat.set(s,r),l.needsUpdate=!0,Gu[c]=Fn(l)}function v2(t,e,n,i,o,s,r,a=3.6,c=1,l=.05,u=null){const f=Math.max(1,Math.round((e-t)/a)),d=Math.max(1,Math.round((s-o)/a)),h=Ep(r,f,c),g=Ep(r,d,c);return q4(t,e,n,i,o,s,Y4,{px:g,nx:g,pz:h,nz:h},l,u)}function Lr(t,e,n,i,o="+z",{w:s=Math.max(1.8,t.length*.72),h:r=.78,color:a="#3b3328",font:c='"Noto Serif TC", "Songti TC", serif',plate:l="#f4f0e4",parent:u=null}={}){const f=Math.max(128,112*t.length),d=Re(f+64,150,(v,m,p)=>{l&&(v.fillStyle=l,v.fillRect(0,0,m,p),v.strokeStyle="#2a2c4a",v.lineWidth=8,v.strokeRect(4,4,m-8,p-8)),v.font=`900 84px ${c}`,v.textBaseline="middle",v.fillStyle=a,v.shadowColor="rgba(0,0,0,0.22)",v.shadowOffsetY=2;const y=[...t],S=f/y.length;y.forEach((_,R)=>{const w=v.measureText(_).width;v.fillText(_,32+S*(R+.5)-w/2,p/2+3)})}),h={s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2,"+z":0,"-z":Math.PI,"+x":Math.PI/2,"-x":-Math.PI/2}[String(o||"s").toLowerCase()]??0,g=pe(s,r,Le({map:d,transparent:!l}),e,n,i,0,h,u);return g.renderOrder=1,g}const j4=new ht(.2,.34,2.5,10);function y2(t,e=2.9){const n=t.map(([a,c,l,u,f,d])=>{const h=new jt(1,10,8);return h.scale(u,f,d),h.translate(a,c,l),h}),i=Hn(n,!1);for(const a of n)a.dispose();const o=i.attributes.position,s=i.attributes.normal,r=new F;for(let a=0;a<o.count;a++)r.set(o.getX(a),o.getY(a)-e,o.getZ(a)).normalize(),s.setXYZ(a,r.x,r.y,r.z);return s.needsUpdate=!0,i}const K4=y2([[0,3.05,0,1.52,1.24,1.52],[.95,2.78,.48,1.05,.9,1.02],[-.86,2.86,-.45,1.02,.88,1.02]]),J4=y2([[.12,3.68,.14,1.18,.96,1.14],[-.48,3.45,.56,.92,.8,.9]]);let Hu=null;function Q4(){if(!Hu){const t=Re(128,128,(e,n,i)=>{e.fillStyle="#ffffff",e.fillRect(0,0,n,i);let o=7319;const s=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let r=0;r<64;r++){const a=s()*n,c=s()*i,l=7+s()*11;e.fillStyle=r%3===0?"rgba(255, 255, 210, 0.18)":"rgba(28, 74, 42, 0.16)",e.beginPath(),e.arc(a,c,l,0,Math.PI*2),e.fill()}},[2,2]);Hu={lower:Fn(t,{color:"#47964a"}),upper:Fn(t,{color:"#68c256"})}}return Hu}function Dt(t,e,n=1,i=null){const o=new le;o.position.set(t,0,e),o.scale.setScalar(n);const s=W(j4,"#7a5a43",0,1.25,0,{out:.04,parent:o});s.name="tree-trunk";const r=Q4();return W(K4,r.lower,0,0,0,{out:.06,parent:o}),W(J4,r.upper,0,0,0,{out:.05,parent:o}),(i||$e).add(o),Mn(t,e,.36*n),o}function b0(t,{closed:e=!0,wallH:n=1.05,railH:i=1.75,wallColor:o="#e6dcc8",capColor:s="#c77563",railColor:r="#2f6f4f",postColor:a="#232a4d",gates:c=[],thickness:l=.42,postSpacing:u=6,parent:f=null}={}){if(!Array.isArray(t)||t.length<2)return null;const d=new le,h=e?t.length:t.length-1;for(let g=0;g<h;g++){const v=t[g],m=t[(g+1)%t.length],p=m[0]-v[0],y=m[1]-v[1],S=Math.hypot(p,y);if(S<.8)continue;const _=p/S,R=y/S;let w=[[0,1]];for(const x of c){const E=x.x,N=x.z,U=x.radius??4,z=E-v[0],B=N-v[1],I=z*_+B*R,V=z*z+B*B-I*I;if(V>=U*U)continue;const H=Math.sqrt(Math.max(0,U*U-Math.max(0,V))),j=Math.max(0,(I-H)/S),$=Math.min(1,(I+H)/S);if($<=j)continue;const Q=[];for(const[ue,ye]of w)$<=ue||j>=ye?Q.push([ue,ye]):(j>ue&&Q.push([ue,j]),$<ye&&Q.push([$,ye]));w=Q}const T=Math.atan2(p,y),C=-R*(l*.5),M=_*(l*.5);for(const[x,E]of w){const N=(E-x)*S;if(N<.8)continue;const U=v[0]+p*x,z=v[1]+y*x,B=v[0]+p*E,I=v[1]+y*E,V=(U+B)*.5,H=(z+I)*.5,j=new le;if(j.position.set(V,0,H),j.rotation.y=T,d.add(j),b(0,n*.5,0,l,n,N,o,.015,j),b(0,n+.05,0,l+.08,.1,N+.04,s,.012,j),i>n+.12){b(0,i,0,.1,.08,N,r,.01,j),b(0,(n+i)*.52,0,.08,.06,N,r,0,j);const $=i-n+.08,Q=n+$*.5,ue=Math.max(2,Math.round(N/u)+1);for(let ye=0;ye<ue;ye++){const J=(ye/(ue-1)-.5)*Math.max(.2,N-.24);b(0,Q,J,.12,$,.12,a,.01,j)}}kt([[U-C,z-M],[U+C,z+M],[B+C,I+M],[B-C,I-M]])}}return(f||$e).add(d),d}const e5=new ht(.24,.18,.36,10),t5=new _s(.36,1),n5=new ys(.26,.32,10),i5=new ht(.035,.05,1.35,8),lc=[{type:"sofa",label:"布藝雙人沙發",width:1.9,depth:.85,height:.85},{type:"table",label:"原木餐桌",width:1.5,depth:1,height:.78},{type:"chair",label:"木頭餐椅",width:.55,depth:.55,height:.88},{type:"desk",label:"書桌工作台",width:1.6,depth:.8,height:.82},{type:"bed",label:"單人暖床",width:1.3,depth:2.1,height:.65},{type:"bookshelf",label:"木質書櫃",width:1.4,depth:.45,height:1.9},{type:"tv-stand",label:"電視與矮櫃",width:1.6,depth:.5,height:1.15},{type:"counter",label:"店面收銀吧台",width:2.2,depth:.9,height:1.08},{type:"display-case",label:"玻璃甜點展示櫃",width:1.8,depth:.75,height:1.25},{type:"shelf",label:"商品陳列貨架",width:1.8,depth:.52,height:1.85},{type:"sign-board",label:"立式黑板招牌",width:.8,depth:.48,height:1.25},{type:"plant",label:"室內綠植盆栽",width:.6,depth:.6,height:1.05},{type:"lamp",label:"暖黃立燈",width:.5,depth:.5,height:1.65},{type:"rug",label:"編織地毯（無碰撞）",width:2.4,depth:1.6,height:.03,noCollision:!0}],o5={沙發:"sofa",餐桌:"table",桌子:"table",木椅:"chair",椅子:"chair",書桌:"desk",床:"bed",床鋪:"bed",書櫃:"bookshelf",電視櫃:"tv-stand",櫃檯:"counter",吧台:"counter",展示櫃:"display-case",貨架:"shelf",黑板:"sign-board",招牌:"sign-board",盆栽:"plant",立燈:"lamp",地毯:"rug"};function s5(t){const e=String(t||"").trim().toLowerCase();return lc.some(n=>n.type===e)?e:o5[String(t||"").trim()]||"chair"}function _2(t){const e=s5(t);return lc.find(n=>n.type===e)||lc[0]}function r5(t,e,n,i,o,s,r=0){const a=B4();if(!a)return null;const c=Math.abs(Math.cos(r)),l=Math.abs(Math.sin(r)),u=(i*c+o*l)/2,f=(i*l+o*c)/2,d={x0:t-u,x1:t+u,z0:n-f,z1:n+f,minY:e-.1,maxY:e+s};return a.boxes.push(d),d}function a5(t,{x:e=0,y:n=0,z:i=0,rotY:o=0,label:s="",parent:r=null,withCollision:a=!0}={}){const c=_2(t),l=new le;switch(l.position.set(e,n,i),l.rotation.y=o,r&&r.add(l),c.type){case"sofa":{b(0,.22,0,1.85,.36,.82,"#5c7686",.015,l),b(0,.56,-.3,1.85,.48,.22,"#4a6270",.015,l),b(-.82,.45,0,.2,.42,.82,"#4a6270",.012,l),b(.82,.45,0,.2,.42,.82,"#4a6270",.012,l),b(-.42,.48,-.1,.38,.26,.14,"#f0c94a",.01,l);break}case"table":{b(0,.72,0,1.5,.09,1,"#a57a4f",.015,l);for(const[f,d]of[[-.64,-.4],[.64,-.4],[-.64,.4],[.64,.4]])b(f,.35,d,.09,.7,.09,"#7a5a43",.01,l);break}case"chair":{b(0,.42,0,.48,.07,.48,"#a57a4f",.012,l),b(0,.68,-.2,.48,.46,.07,"#8a6a42",.012,l);for(const[f,d]of[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]])b(f,.2,d,.06,.4,.06,"#3f3a36",.008,l);break}case"desk":{b(0,.74,0,1.6,.08,.78,"#c9a679",.015,l),b(-.7,.37,0,.12,.74,.72,"#3f3a36",.012,l),b(.54,.37,0,.44,.74,.72,"#8a6a42",.012,l),b(0,.98,-.2,.62,.4,.05,"#2a2c4a",.01,l),b(0,.98,-.17,.54,.32,.02,"#7dc4e4",0,l);break}case"bed":{b(0,.22,0,1.28,.36,2.06,"#8a6a42",.015,l),b(0,.45,.1,1.18,.16,1.82,"#f4f0e4",.012,l),b(0,.47,.36,1.18,.18,1.2,"#e2856e",.012,l),b(0,.56,-.72,.76,.14,.36,"#ffffff",.01,l),b(0,.55,-.98,1.28,.7,.12,"#7a5a43",.015,l);break}case"bookshelf":{b(0,.95,0,1.4,1.9,.42,"#8a6a42",.018,l);for(const f of[.45,.95,1.45])b(0,f,.05,1.26,.06,.36,"#a57a4f",.01,l),b(-.35,f+.16,.04,.32,.26,.24,"#2f6f4f",.008,l),b(.1,f+.15,.04,.26,.24,.24,"#d8433f",.008,l),b(.42,f+.17,.04,.22,.28,.24,"#f0c94a",.008,l);break}case"tv-stand":{b(0,.25,0,1.6,.5,.46,"#8a6a42",.015,l),b(0,.85,-.05,1.16,.64,.08,"#232a4d",.015,l),b(0,.85,0,1.06,.54,.02,"#4ea8de",0,l);break}case"counter":{b(0,.5,0,2.2,1,.86,"#8a6a42",.018,l),b(0,1.04,0,2.32,.08,.96,"#f4f0e4",.015,l),b(.55,1.24,0,.38,.32,.34,"#3f3a36",.01,l),b(-.55,1.2,0,.34,.24,.28,"#2f6f4f",.01,l);break}case"display-case":{b(0,.36,0,1.8,.72,.72,"#ece6d8",.015,l);const f=new ve(new nt(1.74,.52,.68),Ge("#9fb3bd",{transparent:!0,opacity:.45}));f.position.set(0,.98,0),l.add(f);for(const[d,h]of[[-.5,"#e89d54"],[0,"#f0c94a"],[.5,"#d87a62"]])b(d,.84,0,.34,.16,.34,h,.01,l);break}case"shelf":{b(-.84,.92,0,.1,1.84,.48,"#3f3a36",.012,l),b(.84,.92,0,.1,1.84,.48,"#3f3a36",.012,l);for(const f of[.35,.88,1.42])b(0,f,0,1.66,.06,.46,"#c9a679",.01,l),b(-.45,f+.16,0,.36,.24,.28,"#f0c94a",.01,l),b(.05,f+.18,0,.3,.28,.28,"#2fc4ae",.01,l),b(.48,f+.15,0,.32,.22,.28,"#e2856e",.01,l);break}case"sign-board":{b(0,.56,0,.72,1.05,.12,"#8a6a42",.015,l),Lr(s||"今日推薦",0,.65,.08,"+z",{w:.62,h:.68,color:"#fff8dc",plate:"#2f6f4f",parent:l});break}case"plant":{W(e5,"#c77563",0,.18,0,{out:.012,parent:l}),W(t5,"#5cb150",0,.6,0,{out:.015,parent:l});break}case"lamp":{b(0,.04,0,.36,.08,.36,"#3f3a36",.01,l),W(i5,"#3f3a36",0,.72,0,{out:.01,parent:l});const f=Ge("#fff3c4",{emissive:"#ffd166",emissiveIntensity:.55});W(n5,f,0,1.48,0,{out:.012,parent:l});break}case"rug":{Oe(2.4,1.6,"#e2856e",0,.025,0,l),Oe(2,1.2,"#f4d58d",0,.03,0,l);break}default:b(0,.4,0,.8,.8,.8,"#ece6d8",.015,l)}let u=null;return a&&!c.noCollision&&(u=r5(e,n,i,c.width,c.depth,c.height,o)),{group:l,collisionBox:u,meta:c}}const Da=3.4;new ht(.65,.65,1.5,14);new ht(.06,.06,.5,8);new ht(.28,.22,.42,10);new _s(.42,1);const sn=new Map;let Ua=null,vs=null,Wl=null,Xl=null;const S2=`${Uc()}.interior_props.`;function l5(t){Wl=typeof t=="function"?t:null}function c5(t){Xl=typeof t=="function"?t:null}function u5(t){Ua=t}function f5(t){vs=t}function d5(){sn.clear();for(const t of on)!t.interior||!t.interior.id||sn.set(t.interior.id,{id:t.interior.id,object:t,def:t.interior,built:!1,scene:null,collisionWorld:null,runtime:null,activeFloorY:0,placedProps:[]})}function Lo(t){return sn.get(t)||null}function b2(){var t;return P.currentRoom==="world"?$e:((t=sn.get(P.currentRoom))==null?void 0:t.scene)||$e}function Gc(t,e,n=0){var r;if(P.currentRoom==="world")return _d(t,e);const i=sn.get(P.currentRoom);if(!i)return 0;const o=((r=i.runtime)==null?void 0:r.heightAt)||i.def.heightAt,s=i.activeFloorY??n;return typeof o=="function"?o(t,e,s)??s:s}function Hc(t,e){var i;const n=(t==null?void 0:t.activeFloorY)??e;return!!((i=t==null?void 0:t.runtime)!=null&&i.hasRooftop&&n>=t.runtime.rooftopY-.6)}function Vc(t=Lo(P.currentRoom),e=P.player.y){var r,a;if(!t)return"1";const n=t.activeFloorY??e;if(Hc(t,n))return"RF";const i=((r=t.runtime)==null?void 0:r.floors)||t.def.floors||1,o=((a=t.runtime)==null?void 0:a.floorHeight)||Da,s=Math.max(1,Math.min(i,Math.floor((n+.8)/o)+1));return String(s)}function Sd(t){var a,c,l;const e=typeof t=="string"?sn.get(t):t;if(!e)return[];if(Array.isArray((a=e.runtime)==null?void 0:a.floorDirectory)&&e.runtime.floorDirectory.length>0)return e.runtime.floorDirectory;const n=e.def,i=Math.max(1,Math.min(12,Number(n.floors)||1)),o=!!n.hasRooftop,s=n.floorConfigs||{},r=[];for(let u=1;u<=i;u++){const f=String(u),d=s[f]||{};r.push({key:f,floorNumber:u,label:`${u}F`,type:d.type||"default",name:d.label||(d.type==="shop"||d.type==="cafe"?"店面空間":"標準空間"),hasPhotos:!!d.hasPhotos,isCustom:typeof d.customBuilder=="function",baseY:(u-1)*Da})}return o&&r.push({key:"RF",floorNumber:i+1,label:"RF 頂樓",type:"rooftop",name:"露天頂樓",hasPhotos:!!((c=s.RF)!=null&&c.hasPhotos),isCustom:typeof((l=s.RF)==null?void 0:l.customBuilder)=="function",baseY:i*Da}),r}function bd(t,e){var r,a;if(P.currentRoom==="world")return X4(t,e);const n=sn.get(P.currentRoom);if(!n)return"室內空間";const i=n.activeFloorY??P.player.y;if(Hc(n,i))return`頂樓｜${n.def.name}・RF（頂樓）`;const o=((r=n.runtime)==null?void 0:r.floors)||n.def.floors||1,s=((a=n.runtime)==null?void 0:a.floorHeight)||Da;if(o>=2){const c=Math.max(1,Math.min(o,Math.floor((i+.8)/s)+1));return`室內｜${n.def.name}・${c}F / ${o}F`}return`室內｜${n.def.name}`}function h5(t=0){var c,l,u;if(P.currentRoom==="world")return null;const e=sn.get(P.currentRoom);if(!e)return null;const n=((c=e.runtime)==null?void 0:c.roomBounds)||{minX:-5.5,maxX:5.5,minZ:-4.5,maxZ:4.5},i=e.activeFloorY??t;if(Hc(e,i))return{minX:n.minX-1.5,maxX:n.maxX+1.5,minZ:n.minZ-1.5,maxZ:n.maxZ+1.5,minY:i+1,maxY:e.runtime.rooftopY+8.5};const o=((l=e.runtime)==null?void 0:l.floorHeight)||Da,s=((u=e.runtime)==null?void 0:u.floors)||e.def.floors||1,a=(Math.max(0,Math.min(s-1,Math.floor((i+.8)/o)))+1)*o-.35;return{minX:n.minX,maxX:n.maxX,minZ:n.minZ,maxZ:n.maxZ,minY:Math.max(.75,i+.75),maxY:Math.max(i+1.5,a)}}function xd(t=0){var i,o,s;if(P.currentRoom==="world")return;const e=sn.get(P.currentRoom);if(!e)return;const n=e.activeFloorY??t;if((o=(i=e.runtime)==null?void 0:i.updateVisibility)==null||o.call(i,n),(s=e.scene)!=null&&s.background){const r=Hc(e,n)?"#8ec5f0":"#2b2d42";e.scene.background.getHexString()!==r.slice(1)&&e.scene.background.set(r)}}function p5(t){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(`${S2}${t}`);if(!e)return[];const n=JSON.parse(e);return Array.isArray(n)?n:[]}catch{return[]}}function x2(t){if(!(typeof localStorage>"u"||!t))try{const e=t.placedProps.map(n=>({floor:n.floor,type:n.type,x:n.x,z:n.z,rotY:n.rotY}));localStorage.setItem(`${S2}${t.id}`,JSON.stringify(e))}catch{}}function M2(t,e){var c,l;const n=Sd(t),i=n.find(u=>u.key===String(e.floor).toUpperCase())||n[0],o=i?i.floorNumber-1:0,s=i?i.baseY:0,r=((l=(c=t.runtime)==null?void 0:c.floorGroups)==null?void 0:l[o])||t.scene,a=kc(t.collisionWorld,()=>a5(e.type,{x:e.x,y:s,z:e.z,rotY:e.rotY??0,parent:r}));t.placedProps.push({floor:(i==null?void 0:i.key)||"1",type:a.meta.type,x:Math.round(e.x*100)/100,z:Math.round(e.z*100)/100,rotY:Math.round((e.rotY??0)*100)/100,group:a.group,parentGroup:r,collisionBox:a.collisionBox})}function m5(t){if(t.built)return;t.built=!0;const e=new c1;e.background=new be("#2b2d42"),e.add(new _1("#fff8ec","#9e9282",1.08));const n=new S1("#fff2da",.85);n.position.set(8,18,10),e.add(n);const i=t.def.bounds||{minX:-6,maxX:6,minZ:-5,maxZ:5},o=p2(i);let s=null;typeof t.def.buildInterior=="function"&&(s=kc(o,()=>t.def.buildInterior(e,t))),s!=null&&s.bounds&&(o.bounds=s.bounds),t.scene=e,t.collisionWorld=o,t.runtime=s||{};const r=p5(t.id);for(const a of r)M2(t,a);Wl==null||Wl(t)}function gr(t,{targetFloor:e=1}={}){var s,r;const n=sn.get(t);if(!n)return console.warn(`[rooms] 找不到室內房間：${t}`),!1;m5(n),P.dialog=null,P.activeInteraction=null,P.camera.override=null,P.camera.distance=5.2,P.camera.pitch=.24,P.camera.yaw=0,P.currentRoom=t,m2(n.collisionWorld),Ua&&n.scene.add(Ua);const i=typeof((s=n.runtime)==null?void 0:s.getFloorSpawn)=="function"?n.runtime.getFloorSpawn(e):((r=n.runtime)==null?void 0:r.spawn)||n.def.spawn||{x:0,y:0,z:3.5,yaw:Math.PI};n.activeFloorY=i.y??0,P.player.x=i.x,P.player.y=n.activeFloorY,P.player.z=i.z,P.player.yaw=i.yaw??Math.PI,P.player.vy=0,P.player.grounded=!0,xd(n.activeFloorY);const o=String(e).toUpperCase()==="RF"?"RF 頂樓":`${e}F`;return vs&&vs(`進入室內｜${n.def.name} ${o}`),!0}function g5(t){var o;if(P.currentRoom==="world")return!1;const e=sn.get(P.currentRoom);if(!e)return!1;const n=typeof((o=e.runtime)==null?void 0:o.getFloorSpawn)=="function"?e.runtime.getFloorSpawn(t):{x:0,y:0,z:2.5,yaw:Math.PI};P.dialog=null,P.activeInteraction=null,P.camera.override=null,e.activeFloorY=n.y??0,P.player.x=n.x,P.player.y=e.activeFloorY,P.player.z=n.z,P.player.yaw=n.yaw??Math.PI,P.player.vy=0,P.player.grounded=!0,xd(e.activeFloorY);const i=String(t).toUpperCase()==="RF"?"RF 頂樓":`${t}F`;return vs&&vs(`切換樓層｜${e.def.name} ${i}`),!0}function w2(t,{rotDeg:e=0}={}){var d;if(P.currentRoom==="world")return null;const n=sn.get(P.currentRoom);if(!n)return null;const i=P.player,o=((d=n.collisionWorld)==null?void 0:d.bounds)||{minX:-5,maxX:5,minZ:-4,maxZ:4},s=i.x+Math.sin(i.yaw)*2,r=i.z+Math.cos(i.yaw)*2,a=Math.max(o.minX+.6,Math.min(o.maxX-.6,s)),c=Math.max(o.minZ+.6,Math.min(o.maxZ-.6,r)),l=Vc(n,i.y),u=e*Math.PI/180;M2(n,{floor:l,type:t,x:a,z:c,rotY:u}),x2(n);const f=_2(t);return{floor:l,type:f.type,label:f.label,x:a,z:c}}function Md(){var n,i;if(P.currentRoom==="world")return!1;const t=sn.get(P.currentRoom);if(!t||t.placedProps.length===0)return!1;const e=t.placedProps.pop();if((n=e.parentGroup)==null||n.remove(e.group),e.collisionBox&&((i=t.collisionWorld)!=null&&i.boxes)){const o=t.collisionWorld.boxes.indexOf(e.collisionBox);o!==-1&&t.collisionWorld.boxes.splice(o,1)}return x2(t),!0}function T2(){if(P.currentRoom==="world")return 0;const t=sn.get(P.currentRoom);if(!t)return 0;const e=t.placedProps.length;for(;t.placedProps.length>0;)Md();return e}function v5(t=P.currentRoom){var e,n;return((n=(e=sn.get(t))==null?void 0:e.placedProps)==null?void 0:n.length)||0}function E2(t=P.currentRoom){const e=sn.get(t);if(!e||e.placedProps.length===0)return"";const n=e.placedProps.map(i=>({floor:i.floor==="RF"?"RF":`${i.floor}F`,type:i.type,x:Number(i.x.toFixed(1)),z:Number(i.z.toFixed(1)),rotDeg:Math.round((i.rotY*180/Math.PI+360)%360)}));return`"props": ${JSON.stringify(n,null,2)}`}function Io(){var i,o,s,r,a,c,l;if(P.currentRoom==="world")return!1;const t=sn.get(P.currentRoom);P.dialog=null,P.activeInteraction=null,P.camera.override=null,P.camera.distance=13.5,P.camera.pitch=.4,P.currentRoom="world",m2(Bc()),Ua&&$e.add(Ua);const e=(o=(i=t==null?void 0:t.def)==null?void 0:i.entrance)==null?void 0:o.pos,n=((s=t==null?void 0:t.def)==null?void 0:s.returnTo)||(e?{x:e[0],z:e[1],yaw:0}:{x:((a=(r=t==null?void 0:t.object)==null?void 0:r.position)==null?void 0:a[0])??0,z:(((l=(c=t==null?void 0:t.object)==null?void 0:c.position)==null?void 0:l[1])??0)+5,yaw:0});return P.player.x=n.x,P.player.y=_d(n.x,n.z),P.player.z=n.z,P.player.yaw=n.yaw??0,P.player.vy=0,P.player.grounded=!0,vs&&vs("離開室內｜回到臺北市街道"),!0}function y5(t){var c,l,u;const e=sn.get(t);if(!e)return[];const n=e.activeFloorY??P.player.y,i=Vc(e,n),o=[],s=((c=e.runtime)==null?void 0:c.exit)||e.def.exit;s&&o.push({object:e.object,interaction:{id:"exit-room",label:((l=e.def.exit)==null?void 0:l.label)||"離開回到大樓門口",position:s.pos,radius:s.radius??2.1,onInteract:()=>Io()}});const r=f=>{f.floor&&String(f.floor).toUpperCase()!==i||f.minY!==void 0&&n<f.minY||f.maxY!==void 0&&n>f.maxY||o.push({object:e.object,interaction:f})};if(Array.isArray((u=e.runtime)==null?void 0:u.floorInteractions))for(const f of e.runtime.floorInteractions)r(f);if(Array.isArray(e.def.interactions))for(const f of e.def.interactions)r(f);const a=Xl==null?void 0:Xl(t,i);if(Array.isArray(a))for(const f of a)f!=null&&f.interaction&&o.push(f);return o}const _5=new ht(.08,.11,5.4,8),S5=new nt(1.5,.1,.1),b5=new nt(.55,.14,.28),x5=new nt(.36,.96,.28),Vu=new ht(.09,.09,.08,10),M5=new nt(.28,.44,.22),w5=new _s(.52,1);let $s=0,x0=-1,M0=null;function T5(t=0){if(!M0)return;const e=Math.max(0,Math.min(1,t));M0.emissiveIntensity=.28+e*1.15}const Un={nsRed:new It({color:"#e63946",gradientMap:zt,emissive:"#ff2e3b",emissiveIntensity:0}),nsYellow:new It({color:"#f6c945",gradientMap:zt,emissive:"#ffd147",emissiveIntensity:0}),nsGreen:new It({color:"#2ec486",gradientMap:zt,emissive:"#2ef29f",emissiveIntensity:.9}),ewRed:new It({color:"#e63946",gradientMap:zt,emissive:"#ff2e3b",emissiveIntensity:.9}),ewYellow:new It({color:"#f6c945",gradientMap:zt,emissive:"#ffd147",emissiveIntensity:0}),ewGreen:new It({color:"#2ec486",gradientMap:zt,emissive:"#2ef29f",emissiveIntensity:0})};function Wu(t,e,n,{tileLength:i=12,receiveShadow:o=!0}={}){const s=[],r=[],a=[];for(const{a:u,b:f,width:d}of t){const h=f[0]-u[0],g=f[1]-u[1],v=Math.hypot(h,g);if(v<.05)continue;const m=-g/v*(d/2),p=h/v*(d/2),y=Math.max(.25,v/i),S=[u[0]+m,e,u[1]+p],_=[u[0]-m,e,u[1]-p],R=[f[0]-m,e,f[1]-p],w=[f[0]+m,e,f[1]+p];s.push(...S,..._,...R,...S,...R,...w);for(let T=0;T<6;T++)r.push(0,1,0);a.push(0,0,1,0,1,y,0,0,1,y,0,y)}if(s.length===0)return null;const c=new pt;c.setAttribute("position",new je(s,3)),c.setAttribute("normal",new je(r,3)),c.setAttribute("uv",new je(a,2));const l=new ve(c,n);return l.receiveShadow=o,l.castShadow=!1,l}function zs(t,e,n,i){t.fillStyle="#f6f4ec",t.beginPath(),i<0?(t.moveTo(e,n-26),t.lineTo(e+15,n-6),t.lineTo(e+6,n-6),t.lineTo(e+6,n+26),t.lineTo(e-6,n+26),t.lineTo(e-6,n-6),t.lineTo(e-15,n-6)):(t.moveTo(e,n+26),t.lineTo(e+15,n+6),t.lineTo(e+6,n+6),t.lineTo(e+6,n-26),t.lineTo(e-6,n-26),t.lineTo(e-6,n+6),t.lineTo(e-15,n+6)),t.closePath(),t.fill()}function Xu(t,e,n,i,o,s,r){t.fillStyle=o,t.fillRect(0,0,e,n);let a=i>>>0;const c=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let l=0;l<6;l++){const u=24+Math.floor(c()*(e*.16)),f=32+Math.floor(c()*(n*.24)),d=28+Math.floor(c()*Math.max(12,e-u-56)),h=Math.floor(c()*Math.max(12,n-f));t.fillStyle=l%2===0?s:r,t.fillRect(d,h,u,f),t.strokeStyle="rgba(24, 30, 44, 0.32)",t.lineWidth=1.5,t.strokeRect(d,h,u,f)}t.fillStyle="rgba(220, 232, 248, 0.045)",t.fillRect(Math.round(e*.14),0,Math.round(e*.12),n),t.fillRect(Math.round(e*.68),0,Math.round(e*.12),n);for(let l=0;l<160;l++)t.fillStyle=l%2===0?"rgba(255,255,255,0.04)":"rgba(18,22,34,0.08)",t.fillRect(Math.floor(c()*e),Math.floor(c()*n),2,2);t.strokeStyle="rgba(20, 25, 38, 0.42)",t.lineWidth=1.4;for(let l=0;l<3;l++){let u=36+c()*(e-72),f=c()*(n*.4);t.beginPath(),t.moveTo(u,f);for(let d=0;d<5;d++)u+=(c()-.5)*14,f+=18+c()*26,t.lineTo(u,f);t.stroke()}}function E5(){const t=Re(512,512,(c,l,u)=>{Xu(c,l,u,3101,"#3a404d","#444b5a","#323845"),c.fillStyle="#292e3a",c.fillRect(0,0,12,u),c.fillRect(l-12,0,12,u),c.fillStyle="#5f6878";for(let f=26;f<u;f+=128)c.fillRect(2,f,8,22),c.fillRect(l-10,f+48,8,22);c.fillStyle="#de433c",c.fillRect(12,0,9,u),c.fillRect(l-21,0,9,u),c.fillStyle="#f6f4ec",c.fillRect(23,0,8,u),c.fillRect(l-31,0,8,u),c.fillStyle="#f6f4ec";for(const f of[Math.round(l*.28),Math.round(l*.72)])for(let d=22;d<u;d+=128)c.fillRect(f-4,d,8,76);c.fillStyle="#2c323e",c.beginPath(),c.arc(Math.round(l*.37),Math.round(u*.16),9,0,Math.PI*2),c.fill(),c.strokeStyle="#5c6473",c.lineWidth=2,c.stroke(),zs(c,Math.round(l*.175),Math.round(u*.26),-1),zs(c,Math.round(l*.39),Math.round(u*.76),-1),zs(c,Math.round(l*.61),Math.round(u*.26),1),zs(c,Math.round(l*.825),Math.round(u*.76),1),c.fillStyle="#f6c940",c.fillRect(l/2-14,0,10,u),c.fillRect(l/2+4,0,10,u)},[1,1]),e=Re(256,256,(c,l,u)=>{Xu(c,l,u,4219,"#434a58","#4d5565","#39404e"),c.fillStyle="#2d3340",c.fillRect(0,0,7,u),c.fillRect(l-7,0,7,u),c.fillStyle="#de433c",c.fillRect(7,0,6,u),c.fillRect(l-13,0,6,u),c.fillStyle="#f6f4ec",c.fillRect(14,0,6,u),c.fillRect(l-20,0,6,u),zs(c,Math.round(l*.28),Math.round(u*.5),-1),zs(c,Math.round(l*.72),Math.round(u*.5),1),c.fillStyle="#f6c940",c.fillRect(l/2-9,0,6,u),c.fillRect(l/2+3,0,6,u)},[1,1]),n=Re(256,256,(c,l,u)=>{Xu(c,l,u,5307,"#4e5665","#586173","#444b59"),c.fillStyle="#3b9a62",c.fillRect(0,0,40,u),c.fillStyle="#f6f4ec",c.fillRect(40,0,6,u),c.fillRect(17,68,6,18),c.beginPath(),c.arc(20,60,4.5,0,Math.PI*2),c.fill(),c.fillStyle="#2d3340",c.fillRect(l-5,0,5,u),c.fillStyle="#de433c",c.fillRect(l-13,0,8,u),c.fillStyle="#373e4c",c.beginPath(),c.arc(Math.round(l*.62),Math.round(u*.34),7,0,Math.PI*2),c.fill(),c.strokeStyle="#687182",c.lineWidth=1.5,c.stroke(),c.fillStyle="#d3d9e3",c.fillRect(l/2+8,20,4,72),c.fillRect(l/2+8,148,4,72)},[1,1]),i=Re(128,128,(c,l,u)=>{c.fillStyle="#e2d5bf",c.fillRect(0,0,l,u),c.strokeStyle="#c0b095",c.lineWidth=4;for(let f=0;f<=128;f+=32)c.beginPath(),c.moveTo(f,0),c.lineTo(f,u),c.stroke(),c.beginPath(),c.moveTo(0,f),c.lineTo(l,f),c.stroke();c.fillStyle="#ecc448",c.fillRect(l/2-8,0,16,u),c.fillStyle="#d1a42a";for(let f=8;f<u;f+=16)c.fillRect(l/2-4,f,8,6)},[1,1]),o=Re(256,128,(c,l,u)=>{c.fillStyle="#e4d8c3",c.fillRect(0,0,l,u),c.strokeStyle="#c2b399",c.lineWidth=3;for(let f=0;f<=u;f+=32){c.beginPath(),c.moveTo(0,f),c.lineTo(l,f),c.stroke();const d=Math.floor(f/32)%2*20;for(let h=d;h<=l;h+=40)c.beginPath(),c.moveTo(h,f),c.lineTo(h,Math.min(u,f+32)),c.stroke()}c.fillStyle="#8b93a2",c.fillRect(0,0,38,u),c.fillStyle="#a4acb9",c.fillRect(4,0,28,u),c.strokeStyle="#68707e",c.lineWidth=3;for(let f=0;f<=u;f+=64)c.beginPath(),c.moveTo(0,f),c.lineTo(38,f),c.stroke();c.fillStyle="#ecc448",c.fillRect(72,0,22,u),c.fillStyle="#cf9e24";for(let f=8;f<u;f+=16)c.fillRect(77,f,5,5),c.fillRect(85,f,5,5)},[1,1]),s=Re(128,64,(c,l,u)=>{c.fillStyle="#9aa2af",c.fillRect(0,0,l,u),c.fillStyle="#7e8694",c.fillRect(0,u-14,l,14),c.fillStyle="#626a78";for(let f=0;f<l;f+=32)c.fillRect(f,0,3,u)},[1,1]),r=Fn(o),a=Fn(s);return{major:Fn(t,{roadSheen:!0}),tertiary:Fn(e,{roadSheen:!0}),alley:Fn(n,{roadSheen:!0}),sidewalk:Fn(i),sidewalkTop:r,sidewalkCurb:a,sidewalkBorder:r}}function A5(){const t=Re(256,256,(n,i,o)=>{n.clearRect(0,0,i,o),n.strokeStyle="#f5c842",n.lineWidth=12,n.strokeRect(10,10,i-20,o-20),n.save(),n.beginPath(),n.rect(14,14,i-28,o-28),n.clip(),n.lineWidth=8;for(let s=-i;s<i*2;s+=44)n.beginPath(),n.moveTo(s,0),n.lineTo(s+o,o),n.stroke(),n.beginPath(),n.moveTo(s+o,0),n.lineTo(s,o),n.stroke();n.restore()},[1,1]);return{mat:new It({map:t,gradientMap:zt,transparent:!0,alphaTest:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),tex:t}}function C5(t,{curbHeight:e=.08,sidewalkWidth:n=2.1,topMat:i,curbMat:o,intersections:s=[]}={}){const r=[],a=[],c=[],l=[],u=[],f=[],d=[],h=[],g=[],v=(_,R,w,T,C,M,x,E,N=1,U=1,z=0,B=0)=>{_.push(...T,...C,...M,...T,...M,...x);for(let I=0;I<6;I++)R.push(E[0],E[1],E[2]);w.push(z,B,N,B,N,U,z,B,N,U,z,U)},m=(_,R,w)=>{for(const T of s)if(Math.hypot(_-T.x,R-T.z)<T.radius+3.5)return Math.max(w,T.radius*.55);return w};for(const{a:_,b:R,width:w}of t){const T=R[0]-_[0],C=R[1]-_[1],M=Math.hypot(T,C);if(M<1.8)continue;const x=T/M,E=C/M,N=m(_[0],_[1],M>9?.45:.05),U=m(R[0],R[1],M>9?.45:.05),z=M-N-U;if(z<1.2)continue;const B=_[0]+x*N,I=_[1]+E*N,V=R[0]-x*U,H=R[1]-E*U,j=-E,$=x,Q=w/2,ue=Q+n,ye=Q+.08,G=Math.max(.4,z/4.2),J=.004;for(const fe of[1,-1]){const ee=j*fe,_e=$*fe,we=[B+ee*Q,e,I+_e*Q],Ae=[B+ee*ue,e,I+_e*ue],Ye=[V+ee*Q,e,H+_e*Q],K=[V+ee*ue,e,H+_e*ue];fe===1?v(r,a,c,we,Ae,K,Ye,[0,1,0],1,G):v(r,a,c,we,Ye,K,Ae,[0,1,0],1,G);const se=[we[0],J,we[2]],O=[Ye[0],J,Ye[2]],Se=[Ae[0],J,Ae[2]],de=[K[0],J,K[2]];fe===1?(v(l,u,f,se,we,Ye,O,[-ee,0,-_e],1,G),v(l,u,f,Ae,Se,de,K,[ee,0,_e],1,G)):(v(l,u,f,se,O,Ye,we,[-ee,0,-_e],1,G),v(l,u,f,Ae,K,de,Se,[ee,0,_e],1,G));const Ce=[we[0],e+.002,we[2]],xe=[Ye[0],e+.002,Ye[2]],Ze=[B+ee*ye,e+.002,I+_e*ye],Ne=[V+ee*ye,e+.002,H+_e*ye];fe===1?v(d,h,g,Ce,Ze,Ne,xe,[0,1,0],1,G):v(d,h,g,Ce,xe,Ne,Ze,[0,1,0],1,G)}}const p=new le,y=[],S=[];if(r.length>0){const _=new pt;_.setAttribute("position",new je(r,3)),_.setAttribute("normal",new je(a,3)),_.setAttribute("uv",new je(c,2));const R=new ve(_,i);R.receiveShadow=!0,R.castShadow=!1,p.add(R),y.push(_)}if(l.length>0){const _=new pt;_.setAttribute("position",new je(l,3)),_.setAttribute("normal",new je(u,3)),_.setAttribute("uv",new je(f,2));const R=new ve(_,o);R.receiveShadow=!0,R.castShadow=!1,p.add(R),y.push(_)}if(d.length>0){const _=new pt;_.setAttribute("position",new je(d,3)),_.setAttribute("normal",new je(h,3)),_.setAttribute("uv",new je(g,2));const R=Le({color:"#2a2c4a"}),w=new ve(_,R);w.receiveShadow=!1,p.add(w),y.push(_),S.push(R)}return{group:p,geometries:y,materials:S}}function R5(t,{spacing:e=28,curbHeight:n=.08,intersections:i=[]}={}){const o=[],s=[],r=[],a=f=>{const d=f.index?f.toNonIndexed():f;if(!d.attributes.uv){const h=d.attributes.position.count;d.setAttribute("uv",new je(new Float32Array(h*2),2))}return d.attributes.normal||d.computeVertexNormals(),d};for(const{a:f,b:d,width:h}of t){if(h<11)continue;const g=d[0]-f[0],v=d[1]-f[1],m=Math.hypot(g,v);if(m<e*.7)continue;const p=g/m,y=v/m,S=-y,_=p,R=h/2+.36;for(let w=14;w<=m-14;w+=e){const T=f[0]+p*w,C=f[1]+y*w;if(!i.some(M=>Math.hypot(T-M.x,C-M.z)<19))for(const M of[1,-1]){const x=T+S*M*R,E=C+_*M*R;if(r.some(z=>Math.hypot(x-z[0],E-z[1])<8))continue;r.push([x,E]);const N=a(new ht(.065,.075,.66,8));N.translate(x,n+.33,E),o.push(N);const U=a(new ht(.072,.072,.11,8));U.translate(x,n+.56,E),s.push(U)}}}const c=new le,l=[],u=[];if(o.length>0){const f=Hn(o,!1);for(const d of o)d.dispose();if(f){const d=Ge("#3b4252"),h=new ve(f,d);h.castShadow=!0,h.receiveShadow=!0,c.add(h),l.push(f),u.push(d)}}if(s.length>0){const f=Hn(s,!1);for(const d of s)d.dispose();if(f){const d=Ge("#f5c842"),h=new ve(f,d);h.castShadow=!1,c.add(h),l.push(f),u.push(d)}}return{group:c,geometries:l,materials:u}}function P5(){const t=Re(256,96,(n,i,o)=>{n.clearRect(0,0,i,o),n.fillStyle="#f6f4ec",n.fillRect(4,o-10,i-8,6);const s=8,r=i/s;for(let a=0;a<s;a++)n.fillRect(a*r+4,6,r*.56,o-22)},[1,1]);return{mat:new It({map:t,gradientMap:zt,transparent:!0,alphaTest:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),tex:t}}let $u=null;function sa(t,e,n,i,o,s,r=null,a=.021){$u||($u=P5().mat);const c=Oe(n,i,$u,t,a,e,s);return c.rotation.z=o,c.receiveShadow=!1,r!=null&&r.geometries&&r.geometries.push(c.geometry),c}function qr(t,e,n,i,o,{withTrees:s=!0}={}){const r=e[0]-t[0],a=e[1]-t[1],c=Math.hypot(r,a);if(c<4)return;const l=(t[0]+e[0])/2,u=(t[1]+e[1])/2,f=Math.atan2(r,a),d=new le;d.position.set(l,0,u),d.rotation.y=f,o.add(d),b(0,.09,0,n,.18,c,i,.015,d),b(0,.21,0,Math.max(.6,n-.3),.08,Math.max(1,c-.4),"#76b852",.01,d);const h=Math.sin(f),g=Math.cos(f),v=(p,y)=>[l+p*g+y*h,u-p*h+y*g];if(s){const y=Math.max(1,Math.floor((c-8)/26)+1);for(let S=0;S<y;S++){const _=y===1?0:-c/2+6+S*(c-12)/Math.max(1,y-1),[R,w]=v(0,_);Dt(R,w,.72,o)}}const m=Math.max(1,Math.floor(c/14));for(let p=0;p<m;p++){const y=-c/2+3.5+(p+.5)*Math.max(2,c-7)/m;W(w5,"#5cb150",0,.42,y,{out:.015,parent:d}).scale.set(.68,.48,.68)}}function Wo(t,e,n,i,o){const s=new le;s.position.set(t,0,e),s.rotation.y=n,i.add(s),W(_5,"#3f3a36",0,2.7,0,{out:.012,parent:s}),W(S5,"#4d4843",.68,5.25,0,{out:.01,parent:s}),W(b5,"#2a2c4a",1.32,5.15,0,{out:.01,parent:s}),b(1.32,5.06,0,.42,.06,.22,o,0,s),Mn(t,e,.14)}function Ap(t,e,n,i,o){const s=new le;s.position.set(t,0,e),s.rotation.y=n,o.add(s),b(0,2.4,0,.22,4.8,.22,"#3b3d48",.015,s),b(1.8,4.68,0,3.6,.16,.16,"#3b3d48",.012,s),W(x5,"#232a4d",2.6,4.65,.16,{out:.012,parent:s});const r=i?Un.nsRed:Un.ewRed,a=i?Un.nsYellow:Un.ewYellow,c=i?Un.nsGreen:Un.ewGreen,l=W(Vu,r,2.6,4.94,.29,{parent:s});l.rotation.x=Math.PI/2;const u=W(Vu,a,2.6,4.65,.29,{parent:s});u.rotation.x=Math.PI/2;const f=W(Vu,c,2.6,4.36,.29,{parent:s});f.rotation.x=Math.PI/2,W(M5,"#232a4d",.22,2.45,.14,{out:.01,parent:s});const d=i?Un.nsGreen:Un.ewGreen;b(.22,2.45,.26,.16,.28,.04,d,0,s),Mn(t,e,.18)}const A2=[{name:"新生南路 × 忠孝東路",x:-221,z:-304,w:14,d:14},{name:"新生南路 × 濟南路",x:-224,z:-70,w:12,d:9},{name:"新生南路 × 仁愛路",x:-227,z:152,w:13,d:16},{name:"建國南路 × 忠孝東路",x:205,z:-244,w:15,d:13},{name:"建國南路 × 濟南路",x:266,z:-65,w:14,d:9},{name:"建國南路 × 仁愛路",x:286,z:164,w:14,d:15}];function L5(t=$e){$s=0,x0=-1;const e=new le;e.name="street-furniture",t.add(e);const n=Re(128,64,(d,h,g)=>{d.fillStyle="#f0c94a",d.fillRect(0,0,h,g),d.fillStyle="#2a2c4a";for(let v=-32;v<h+32;v+=48)d.beginPath(),d.moveTo(v,0),d.lineTo(v+24,0),d.lineTo(v+4,g),d.lineTo(v-20,g),d.closePath(),d.fill()},[12,1]),i=Fn(n),o=Ge("#fff6dc",{emissive:"#ffe082",emissiveIntensity:.4});M0=o;const s=d=>-223.8-d/360*5.2,r=[[-350,-324],[-280,-198],[-166,-138],[-110,-88],[-50,18],[50,122],[182,232],[296,344]];for(const[d,h]of r)qr([s(d),d],[s(h),h],1.8,i,e);const a=d=>-271.5+d/200*32,c=[[-196,-162],[-132,-52],[-22,54],[82,162]];for(const[d,h]of c)qr([d,a(d)],[h,a(h)],2,i,e);const l=[[252,344],[376,430]];for(const[d,h]of l)qr([d,-236.5],[h,-235.5],2,i,e);const u=[[-196,-174],[-146,-34],[-6,72],[102,244]];for(const[d,h]of u){const g=158+d/400*4;qr([d,g],[h,g],2,i,e,{withTrees:!0})}const f=[[-345,-276],[-208,-144],[-42,30],[192,286]];for(const[d,h]of f){const g=v=>v<-100?228+(v+250)*.14:284+Math.sin(v*.01)*4;qr([g(d),d],[g(h),h],2.2,i,e)}for(let d=-320;d<=320;d+=44){if(Math.abs(d+304)<16||Math.abs(d+70)<16||Math.abs(d-152)<20)continue;const h=s(d);Wo(h-12.2,d,0,e,o),Wo(h+12.2,d,Math.PI,e,o)}for(let d=-180;d<=410;d+=46){if(Math.abs(d-205)<35)continue;const h=d<190?a(d):-236;Wo(d,h-14.5,-Math.PI/2,e,o),Wo(d,h+14.5,Math.PI/2,e,o)}for(let d=-185;d<=250;d+=48){if(Math.abs(d-16)<14)continue;const h=-67+d/300*2.5;Wo(d,h-6.2,-Math.PI/2,e,o)}for(let d=-180;d<=380;d+=50){if(Math.abs(d-285)<30)continue;const h=158+d/400*4;Wo(d,h-24,-Math.PI/2,e,o),Wo(d,h+24,Math.PI/2,e,o)}for(const d of A2)sa(d.x,d.z-d.d-2.5,d.w*1.4,3.2,0,e),sa(d.x,d.z+d.d+2.5,d.w*1.4,3.2,0,e),sa(d.x-d.w-2.5,d.z,d.d*1.4,3.2,Math.PI/2,e),sa(d.x+d.w+2.5,d.z,d.d*1.4,3.2,Math.PI/2,e),Ap(d.x-d.w+1.5,d.z-d.d+1.5,0,!0,e),Ap(d.x+d.w-1.5,d.z+d.d-1.5,Math.PI/2,!1,e);return C2(0),e}function C2(t=0){$s=($s+t)%24;let e=0;$s>=22?e=3:$s>=12?e=2:$s>=10&&(e=1),e!==x0&&(x0=e,Un.nsGreen.emissiveIntensity=e===0?.95:.05,Un.nsYellow.emissiveIntensity=e===1?.95:.05,Un.nsRed.emissiveIntensity=e>=2?.95:.05,Un.ewRed.emissiveIntensity=e<=1?.95:.05,Un.ewGreen.emissiveIntensity=e===2?.95:.05,Un.ewYellow.emissiveIntensity=e===3?.95:.05)}const cc=[[-120,-470],[190,-455],[445,-405],[475,-245],[475,-55],[445,285],[390,495],[310,745],[215,1020],[75,1255],[-70,1510],[-155,1785],[-245,1755],[-305,1585],[-415,1410],[-525,1280],[-580,1040],[-610,880],[-570,680],[-560,460],[-495,260],[-475,85],[-465,-90],[-475,-230],[-480,-335],[-430,-405],[-305,-450]],R2=[{id:"taipei-minhui",name:"台北・民輝公園",x:0,z:0,kind:"spawn"},{id:"keelung",name:"基隆",x:165,z:-420,kind:"city"},{id:"yilan",name:"宜蘭",x:420,z:-120,kind:"city"},{id:"taoyuan",name:"桃園",x:-370,z:-310,kind:"city"},{id:"hsinchu",name:"新竹",x:-435,z:-195,kind:"city"},{id:"taichung",name:"台中",x:-395,z:160,kind:"city"},{id:"hualien",name:"花蓮",x:340,z:480,kind:"city"},{id:"tainan",name:"台南",x:-510,z:980,kind:"city"},{id:"kaohsiung",name:"高雄",x:-465,z:1250,kind:"city"},{id:"taitung",name:"台東",x:35,z:1220,kind:"city"},{id:"kenting",name:"墾丁",x:-185,z:1720,kind:"city"}],I5=[[-90,-445,58],[30,-455,65],[140,-430,52],[485,-180,62],[485,60,70],[460,310,65],[80,480,88],[-40,580,96],[120,690,92],[-85,790,108],[40,920,90],[-60,1080,84],[-20,1260,78],[-95,1450,68]];function Wc(t,e,n){let i=!1;for(let o=0,s=n.length-1;o<n.length;s=o++){const r=n[o][0],a=n[o][1],c=n[s][0],l=n[s][1];a>e!=l>e&&t<(c-r)*(e-a)/(l-a+1e-12)+r&&(i=!i)}return i}function N5(t,e){return Wc(t,e,cc)?e<50?"台灣・北部":e<680?t>120?"台灣・東部":"台灣・中部":e<1420?t>0?"台灣・花東縱谷":"台灣・南部":"台灣・恆春半島":"台灣周邊海域"}const D5="modulepreload",U5=function(t,e){return new URL(t,e).href},Cp={},Zn=function(e,n,i){let o=Promise.resolve();if(n&&n.length>0){let r=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=r(n.map(u=>{if(u=U5(u,i),u in Cp)return;Cp[u]=!0;const f=u.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===u&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const g=document.createElement("link");if(g.rel=f?"stylesheet":D5,f||(g.as="script"),g.crossOrigin="",g.href=u,l&&g.setAttribute("nonce",l),document.head.appendChild(g),f)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return o.then(r=>{for(const a of r||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})},yi=5.6,fo=3.55,Bs=2.4,uc={"7-eleven":{label:"7-ELEVEN",stripeColors:["#f47920","#008060","#ee1c25"],roofColor:"#f5f2ea",bodyColor:"#fbf8f1",trimColor:"#008060",tagLine:"CITY CAFE・ATM・微波鮮食 24H"},familymart:{label:"全家 FamilyMart",stripeColors:["#009944","#ffffff","#008cd6"],roofColor:"#f4f8f5",bodyColor:"#f8fbf9",trimColor:"#008cd6",tagLine:"Let's Café・Fami!ce 霜淇淋・網購取貨"},hilife:{label:"萊爾富 Hi-Life",stripeColors:["#d71920","#f7f5f0","#b5151b"],roofColor:"#faf5f4",bodyColor:"#fcf9f7",trimColor:"#d71920",tagLine:"Hi Café・Life-ET・24H 便利服務"},okmart:{label:"OKmart",stripeColors:["#e50012","#6f747e","#e50012"],roofColor:"#f6f6f7",bodyColor:"#fafafb",trimColor:"#e50012",tagLine:"OK Café・哈燒炸雞・24H 超商"},other:{label:"便利商店",stripeColors:["#2fc4ae","#fffaef","#1f3c8f"],roofColor:"#f5f4ee",bodyColor:"#faf8f2",trimColor:"#1f3c8f",tagLine:"24H 生活便利站・飲料零食・包裹代收"}};function O5(t,e,n,i){if(i==="7-eleven"){t.fillStyle="#ffffff",t.fillRect(0,0,e,n),t.fillStyle="#f47920",t.fillRect(0,10,e,26),t.fillStyle="#008060",t.fillRect(0,44,e,40),t.fillStyle="#ee1c25",t.fillRect(0,92,e,24),t.fillStyle="#ffffff",t.fillRect(e/2-150,14,300,98),t.strokeStyle="#2a2c4a",t.lineWidth=4,t.strokeRect(e/2-150,14,300,98),t.fillStyle="#f47920",t.font='900 66px "M PLUS Rounded 1c", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("7",e/2-130,66),t.fillStyle="#008060",t.font='900 38px "Noto Sans TC", sans-serif',t.fillText("ELEVEN",e/2-78,64),t.fillStyle="#ee1c25",t.fillRect(e/2-80,86,198,7),t.fillStyle="#ffffff",t.font='900 22px "Noto Sans TC", sans-serif',t.textAlign="center",t.fillText("24H",48,64),t.fillText("CITY CAFE",e-76,64);return}if(i==="familymart"){t.fillStyle="#ffffff",t.fillRect(0,0,e,n),t.fillStyle="#009944",t.fillRect(0,0,e,34),t.fillStyle="#008cd6",t.fillRect(0,n-32,e,32),t.fillStyle="#008cd6",t.font='900 44px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("FamilyMart 全家",e/2,n/2+2);return}if(i==="hilife"){t.fillStyle="#d71920",t.fillRect(0,0,e,n),t.fillStyle="#ffffff",t.fillRect(10,14,e-20,n-28),t.fillStyle="#d71920",t.fillRect(26,28,70,72),t.fillStyle="#ffffff",t.font='900 36px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("Hi",61,66),t.fillStyle="#d71920",t.font='900 42px "Noto Sans TC", sans-serif',t.textAlign="left",t.fillText("Hi-Life 萊爾富",114,n/2+2);return}if(i==="okmart"){t.fillStyle="#5c6270",t.fillRect(0,0,e,n),t.fillStyle="#ffffff",t.fillRect(0,18,e,n-36),t.fillStyle="#e50012",t.beginPath(),t.arc(82,n/2,38,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.font='900 32px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("OK",82,n/2+2),t.fillStyle="#e50012",t.font='900 44px "Noto Sans TC", sans-serif',t.textAlign="left",t.fillText("OKmart 超商",138,n/2+2);return}t.fillStyle="#1f3c8f",t.fillRect(0,0,e,n),t.fillStyle="#2fc4ae",t.fillRect(0,n-20,e,20),t.fillStyle="#ffffff",t.font='900 44px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("24H 便利商店",e/2,n/2-4)}function F5(t,e,n,i){if(t.fillStyle="#ffffff",t.fillRect(0,0,e,n),t.strokeStyle="#2a2c4a",t.lineWidth=6,t.strokeRect(3,3,e-6,n-6),i==="7-eleven"){t.fillStyle="#f47920",t.fillRect(6,12,e-12,26),t.fillStyle="#008060",t.fillRect(6,44,e-12,68),t.fillStyle="#ee1c25",t.fillRect(6,118,e-12,24),t.fillStyle="#ffffff",t.fillRect(20,32,e-40,86),t.fillStyle="#f47920",t.font='900 54px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("7-11",e/2,76),t.fillStyle="#232a4d",t.font='900 24px "Noto Sans TC", sans-serif',t.fillText("OPEN 24H",e/2,166);return}const o=uc[i]||uc.other;t.fillStyle=o.stripeColors[0],t.fillRect(6,6,e-12,42),t.fillStyle=o.stripeColors[2],t.fillRect(6,n-42,e-12,36),t.fillStyle="#232a4d",t.font='900 28px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(o.label.split(" ")[0],e/2,n/2-4),t.font='900 20px "Noto Sans TC", sans-serif',t.fillText("24H",e/2,n-24)}function z5(t){const e=new Map,n=Ge("#353b4a"),i=Le({color:"#fff2cf",transparent:!0,opacity:.72}),o=Le({color:"#ffe9b8"}),s=Ge("#7e8494"),r=Ge("#ffb627"),a=Ge("#56b89e"),c=Ge("#3f6bb8");t.materials.push(i,o);function l(f,d,h,g,v,m,p,y){const S=b(v,m,p,d,h,g,y,0,f);return t.geometries.push(S.geometry),S}function u(f){const d=uc[f]?f:"other";if(e.has(d))return e.get(d);const h=Re(512,128,(w,T,C)=>O5(w,T,C,d)),g=Re(160,192,(w,T,C)=>F5(w,T,C,d)),v=Le({map:h}),m=Le({map:g});m.side=zn,t.textures.push(h,g),t.materials.push(v,m);const p=uc[d],y=Ge(p.bodyColor),S=Ge(p.roofColor),_=Ge(p.trimColor),R={key:d,meta:p,fasciaMat:v,bladeMat:m,bodyMat:y,roofMat:S,trimMat:_};return e.set(d,R),R}return{getBrandAssets:u,addTrackedBlock:l,doorMat:n,glassMat:i,interiorBackMat:o,shelfMat:s,goodsMatA:r,goodsMatB:a,atmMat:c}}function B5(t,e,n,i){const o=e.getBrandAssets(t.brand),s=new le;s.position.set(t.x,0,t.z),s.rotation.y=t.yaw||0,n.add(s),e.addTrackedBlock(s,yi,fo,Bs,0,fo/2,0,o.meta.bodyColor),e.addTrackedBlock(s,yi+.24,.24,Bs+.34,0,fo+.08,.08,o.meta.roofColor);const r=Bs/2+.02,a=pe(yi-.65,2.05,e.interiorBackMat,0,1.15,r-.01,0,0,s),c=pe(yi-.55,2.15,e.glassMat,0,1.18,r+.04,0,0,s);i.geometries.push(a.geometry,c.geometry);for(const E of[-1.8,-.95,1.55]){const N=new ve(new nt(.68,1.25,.1),e.shelfMat);N.position.set(E,.9,r+.01),s.add(N),i.geometries.push(N.geometry)}const l=new ve(new nt(1.3,.72,.14),e.goodsMatA);l.position.set(-1.35,.52,r+.02);const u=new ve(new nt(.9,1.45,.12),e.goodsMatB);u.position.set(1.85,.98,r+.02),s.add(l,u),i.geometries.push(l.geometry,u.geometry);const f=new ve(new nt(1.58,2.2,.12),e.doorMat);f.position.set(.15,1.12,r+.02);const d=new ve(new nt(1.7,.04,.75),o.trimMat);d.position.set(.15,.02,r+.42),s.add(f,d),i.geometries.push(f.geometry,d.geometry),e.addTrackedBlock(s,yi+.18,.95,.24,0,fo-.48,r+.08,"#ffffff");const h=pe(yi+.06,.88,o.fasciaMat,0,fo-.48,r+.22,0,0,s);i.geometries.push(h.geometry);const g=new ve(new nt(.08,.14,.48),e.doorMat);g.position.set(yi/2+.2,fo-.55,r-.15);const v=pe(.76,.92,o.bladeMat,yi/2+.58,fo-.58,r+.05,0,Math.PI/2,s);s.add(g),i.geometries.push(g.geometry,v.geometry);const m=new ve(new nt(.62,1.55,.25),e.atmMat);m.position.set(-yi/2+.46,.85,r+.08),s.add(m),i.geometries.push(m.geometry);const p=Math.cos(t.yaw||0),y=Math.sin(t.yaw||0),S=yi/2,_=Bs/2,R=(E,N)=>t.x+E*p+N*y,w=(E,N)=>t.z-E*y+N*p,T=[R(-S,-_),R(S,-_),R(-S,_),R(S,_)],C=[w(-S,-_),w(S,-_),w(-S,_),w(S,_)];St(Math.min(...T),Math.max(...T),Math.min(...C),Math.max(...C),{maxY:fo});const M=Math.round((t.x+y*(Bs/2+2.1))*100)/100,x=Math.round((t.z+p*(Bs/2+2.1))*100)/100;return{id:`conv-${t.id}`,brand:o.key,brandLabel:o.meta.label,name:t.name||o.meta.label,branch:t.branch||"",tagLine:o.meta.tagLine,position:[M,x],radius:3.6}}function k5(t,e,n){if(!Array.isArray(t)||t.length===0)return[];const i=z5(n),o=[];for(const s of t)o.push(B5(s,i,e,n));return o}const G5=new no({color:"#1e273d",transparent:!0,opacity:.78});function H5(t){let e=Math.abs(Math.trunc(Number(t)||1337))^2654435769;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function wd(t){const e=t.index?t.toNonIndexed():t;return e!==t&&t.dispose(),e.attributes.uv&&e.deleteAttribute("uv"),e}function an(t,e,n,i,o,s,r,a,c=0,l=0){const u=wd(new nt(n,i,o));l&&u.rotateX(l),c&&u.rotateY(c),u.translate(s,r,a),t[e].push(u)}function Xo(t,e,n,i,o,s,r,a,c){const l=wd(new ht(n,i,o,s));l.translate(r,a,c),t[e].push(l)}function V5(t,e,n,i,o,s,r,a,c){const l=wd(new jt(n,7,6));l.scale(i,o,s),l.translate(r,a,c),t[e].push(l)}function W5(t){let e=0;for(let n=0;n<t.length;n++){const[i,o]=t[n],[s,r]=t[(n+1)%t.length];e+=i*r-s*o}return e*.5}function Rp(t,e,n){return t==="daan"&&e>=-275&&e<=60&&n>=-185&&n<=12}function Pp(t,e,n,i=1.35){for(const o of n){const[s,r,a,c]=o.bbox;if(t>=s-i&&t<=r+i&&e>=a-i&&e<=c+i)return!0}return!1}function Lp(t,e,n,i=11.5){for(const o of n)if(Math.hypot(t-o.x,e-o.z)<i)return!0;return!1}function Ip(t,e,n,i=.42,o=5){for(let s=0;s<o;s++){const r=s/o,a=(s+1)/o,c=e.x+(n.x-e.x)*r,l=e.z+(n.z-e.z)*r,u=e.y+(n.y-e.y)*r-4*i*r*(1-r),f=e.x+(n.x-e.x)*a,d=e.z+(n.z-e.z)*a,h=e.y+(n.y-e.y)*a-4*i*a*(1-a);t.push(c,u,l,f,h,d)}}function X5(t,e,n,i,{castShadow:o=!0}={}){for(const[s,r]of Object.entries(t)){if(!r||r.length===0)continue;const a=Hn(r,!1);for(const l of r)l.dispose();if(!a)continue;const c=new ve(a,Ge(e[s]));c.castShadow=o,c.receiveShadow=!0,n.add(c),i.geometries.push(a)}}function $5({zoneId:t,roads:e=[],buildings:n=[],replacedOsmIds:i=new Set,intersections:o=[],parent:s,disposables:r}){const a=new le;a.name=`taiwan-details-${t}`,s.add(a);const c={awningGreen:[],awningCream:[],grilleWhite:[],acUnit:[],darkTrim:[],steelTank:[],penthouse:[],signWarm:[],signBlue:[],poleConcrete:[],poleYellow:[],insulator:[],potClay:[],foliage:[],scooterBody:[]},l={awningGreen:"#2d6150",awningCream:"#e4ddd0",grilleWhite:"#edf1f6",acUnit:"#eff2f6",darkTrim:"#344057",steelTank:"#c2cddb",penthouse:"#627d79",signWarm:"#e6674c",signBlue:"#3b82d6",poleConcrete:"#9aa3b2",poleYellow:"#f0c43c",insulator:"#eef4fc",potClay:"#b86c52",foliage:"#55ab4f",scooterBody:"#486082"};for(const h of n){if(i.has(h.id))continue;const[g,v,m,p]=h.bbox||[0,0,0,0],y=v-g,S=p-m;if(y<3.6||S<3.6||h.height<3.6)continue;const _=(g+v)*.5,R=(m+p)*.5,w=Rp(t,_,R),T=H5(h.id),C=h.polygon||[];if(C.length<3)continue;const M=W5(C)>=0,x=[];for(let B=0;B<C.length;B++){const[I,V]=C[B],[H,j]=C[(B+1)%C.length],$=H-I,Q=j-V,ue=Math.hypot($,Q);if(ue<4.5)continue;const ye=M?Q/ue:-Q/ue,G=M?-$/ue:$/ue,J=Math.atan2(ye,G);x.push({ax:I,az:V,bx:H,bz:j,dx:$,dz:Q,len:ue,nx:ye,nz:G,yaw:J})}x.sort((B,I)=>I.len-B.len);const E=w?3:2,N=x.slice(0,E),U=Math.max(1,Math.round(h.levels||h.height/3.1)),z=Math.min(U,w?5:4);for(let B=0;B<N.length;B++){const I=N[B],V=Math.min(w?3:2,Math.max(1,Math.floor((I.len-1.4)/3.8)));if(B===0&&(w||T()<.62)){const H=Math.min(I.len*.68,7.6),j=(I.ax+I.bx)*.5+I.nx*.58,$=(I.az+I.bz)*.5+I.nz*.58,Q=T()<.55?"awningGreen":"awningCream";an(c,Q,H,.1,1.18,j,2.75,$,I.yaw,.22)}if(B===0&&h.height>=6&&(w?T()<.75:T()<.34)){const H=.22+T()*.55,j=I.ax+I.dx*H+I.nx*.72,$=I.az+I.dz*H+I.nz*.72,Q=Math.min(h.height-1.4,3.8+T()*2.4),ue=1.6+T()*1.4;an(c,"darkTrim",.08,.08,.72,j-I.nx*.36,Q,$-I.nz*.36,I.yaw),an(c,T()<.5?"signWarm":"signBlue",.16,ue,.56,j,Q,$,I.yaw)}for(let H=0;H<V;H++){const j=(H+.5)/V,$=I.ax+I.dx*j,Q=I.az+I.dz*j;for(let ue=1;ue<z;ue++){const ye=ue*3.1+1.05;if(ye+1.1>=h.height)break;if(h.category!=="commercial"&&(w||T()<.52)){const G=$+I.nx*.24,J=Q+I.nz*.24;an(c,"grilleWhite",1.85,.07,.44,G,ye-.55,J,I.yaw),an(c,"grilleWhite",1.85,.06,.44,G,ye+.58,J,I.yaw),an(c,"grilleWhite",.06,1.12,.42,G-I.dx/I.len*.88,ye,J-I.dz/I.len*.88,I.yaw),an(c,"grilleWhite",.06,1.12,.42,G+I.dx/I.len*.88,ye,J+I.dz/I.len*.88,I.yaw)}if(w?T()<.65:T()<.32){const J=$+I.dx/I.len*.88+I.nx*.28,fe=Q+I.dz/I.len*.88+I.nz*.28;an(c,"acUnit",.72,.5,.32,J,ye-.32,fe,I.yaw),an(c,"darkTrim",.32,.32,.04,J+I.nx*.16,ye-.32,fe+I.nz*.16,I.yaw)}}if(w&&B===0&&T()<.6){const ue=$+I.nx*.42,ye=Q+I.nz*.42;Xo(c,"potClay",.22,.16,.36,7,ue,.18,ye),V5(c,"foliage",.34,1,.85,1,ue,.52,ye)}}}if(U>=2&&(w||T()<.68)){const B=_+(T()-.5)*Math.min(4.2,y*.38),I=R+(T()-.5)*Math.min(4.2,S*.38),V=h.height+.03;an(c,"darkTrim",.95,.55,.95,B,V+.275,I),Xo(c,"steelTank",.55,.55,1.35,10,B,V+1.22,I),Xo(c,"steelTank",.25,.56,.22,10,B,V+2,I)}if(U>=3&&h.category==="residential"&&(w||T()<.42)){const B=Math.min(y*.52,5.2),I=Math.min(S*.48,4.6),V=_+(T()-.5)*(y*.18),H=R+(T()-.5)*(S*.18);an(c,"penthouse",B,2.2,I,V,h.height+1.12,H),an(c,"awningCream",B+.45,.14,I+.45,V,h.height+2.26,H)}}const u=[],f=[],d=[];for(const h of e){const g=/濟南/.test(h.name||"")||/新生南路一段103巷|仁愛路三段5巷/.test(h.name||"");if(h.isBridge||h.width>9.5||h.width<3.6)continue;const v=h.points||[];if(v.length<2)continue;let m=[],p=0;for(let y=0;y<v.length-1;y++){const[S,_]=v[y],[R,w]=v[y+1],T=R-S,C=w-_,M=Math.hypot(T,C);if(M<2)continue;const x=T/M,E=C/M,N=-E,U=x,z=(S+R)*.5,B=(_+w)*.5,I=g||Rp(t,z,B),V=I?26:46,H=h.width*.5+.58;let j=6;for(;j<M-4;){const $=S+x*j+N*H,Q=_+E*j+U*H;if(j+=V,p++,Lp($,Q,o,12.5)||Pp($,Q,n,1.35)||f.some(ee=>Math.hypot(ee.x-$,ee.z-Q)<16))continue;const ue=Math.atan2(N,U),ye=7.4;Xo(c,"poleConcrete",.12,.17,ye,7,$,ye*.5,Q),Xo(c,"poleYellow",.168,.176,.75,7,$,1.15,Q),an(c,"darkTrim",1.65,.11,.11,$,ye-.55,Q,ue),an(c,"darkTrim",1.25,.09,.09,$,ye-1.15,Q,ue);const G=Math.cos(ue),J=-Math.sin(ue);for(const ee of[-.66,0,.66])Xo(c,"insulator",.045,.055,.16,6,$+G*ee,ye-.42,Q+J*ee);p%3===0&&Xo(c,"darkTrim",.24,.24,.72,8,$+N*.26,ye-1.9,Q+U*.26);const fe={x:$,z:Q,armDirX:G,armDirZ:J,yTop:ye-.36,yLow:ye-1.1};if(f.push(fe),m.push(fe),I&&h.width<=5.5&&p%2===1){const ee=S+x*Math.max(3,j-V*.55)-N*(h.width*.5-.45),_e=_+E*Math.max(3,j-V*.55)-U*(h.width*.5-.45);if(!Lp(ee,_e,o,10)&&!Pp(ee,_e,n,.6)&&Math.hypot(ee+169.5,_e+106.1)>6.5&&!d.some(we=>Math.hypot(we.x-ee,we.z-_e)<4.5)){d.push({x:ee,z:_e,yaw:Math.atan2(x,E)});for(const we of[-.95,.1,1.15]){const Ae=ee+x*we,Ye=_e+E*we;an(c,"scooterBody",.44,.46,1.38,Ae,.56,Ye,Math.atan2(x,E)+.35),an(c,"darkTrim",.18,.36,.36,Ae,.18,Ye,Math.atan2(x,E)+.35),an(c,"darkTrim",.68,.08,.12,Ae,.96,Ye,Math.atan2(x,E)+.35)}}}}}for(let y=0;y<m.length-1;y++){const S=m[y],_=m[y+1],R=Math.hypot(_.x-S.x,_.z-S.z);if(!(R>52||R<6)){for(const w of[-.62,0,.62])Ip(u,{x:S.x+S.armDirX*w,y:S.yTop,z:S.z+S.armDirZ*w},{x:_.x+_.armDirX*w,y:_.yTop,z:_.z+_.armDirZ*w},Math.min(.65,R*.016),5);Ip(u,{x:S.x,y:S.yLow,z:S.z},{x:_.x,y:_.yLow,z:_.z},Math.min(.48,R*.012),4)}}}if(X5(c,l,a,r),u.length>0){const h=new pt;h.setAttribute("position",new je(u,3));const g=new Ar(h,G5);a.add(g),r.geometries.push(h)}return a}const P2=new Set([772602547,1509745616,1540952393,1435816507,1435816519,890753107,1381294164]);let Yu=null;function Y5(){return Yu||(Yu=E5()),Yu}let Zr=null;function q5(t){if(!Zr){const e=()=>Re(512,512,(o,s,r)=>{o.fillStyle="#ffffff",o.fillRect(0,0,s,r),o.fillStyle="rgba(54, 66, 92, 0.065)";for(let a=0;a<r;a+=16)o.fillRect(0,a,s,2);for(let a=0;a<r/16;a++){const c=a%2*24;for(let l=c;l<s;l+=48)o.fillRect(l,a*16,2,16)}o.fillStyle="rgba(42, 62, 102, 0.14)",o.fillRect(0,r-18,s,12),o.fillStyle="rgba(255, 255, 255, 0.30)",o.fillRect(0,0,s,6);for(const a of[44,288])o.fillStyle="rgba(38, 56, 88, 0.14)",o.fillRect(a-8,58,196,294),o.fillStyle="#d9dee6",o.fillRect(a-4,54,188,282),o.fillStyle="#2d4466",o.fillRect(a,60,180,270),o.fillStyle="#538ec4",o.fillRect(a+8,68,76,254),o.fillRect(a+96,68,76,254),o.fillStyle="rgba(205, 238, 255, 0.42)",o.beginPath(),o.moveTo(a+12,72),o.lineTo(a+66,72),o.lineTo(a+24,260),o.lineTo(a+12,260),o.closePath(),o.fill(),o.beginPath(),o.moveTo(a+100,72),o.lineTo(a+150,72),o.lineTo(a+114,240),o.lineTo(a+100,240),o.closePath(),o.fill(),o.fillStyle="#e8edf5",o.fillRect(a,126,180,7),o.fillRect(a+87,60,6,270),o.fillStyle="#cfd5df",o.fillRect(a-10,332,200,18),o.fillStyle="rgba(42, 66, 112, 0.22)",o.fillRect(a-6,350,192,14),o.fillStyle="rgba(54, 72, 108, 0.08)",o.fillRect(a-4,364,12,76),o.fillRect(a+172,364,12,76)},[.32,.32]),n=()=>Re(512,512,(o,s,r)=>{o.fillStyle="#e8eff7",o.fillRect(0,0,s,r),o.fillStyle="#536885",o.fillRect(0,0,s,46),o.fillRect(0,r-54,s,54);for(let a=0;a<4;a++){const c=16+a*124;o.fillStyle="#335c85",o.fillRect(c,52,108,r-114),o.fillStyle=a%2===0?"#5ea2d6":"#4a89bd",o.fillRect(c+4,58,100,r-126),o.fillStyle="rgba(220, 244, 255, 0.36)",o.fillRect(c+10,64,34,r-144)}o.fillStyle="rgba(255, 236, 178, 0.22)",o.fillRect(144,240,100,96)},[.32,.32]),i=()=>Re(512,512,(o,s,r)=>{o.fillStyle="#ffffff",o.fillRect(0,0,s,r),o.fillStyle="rgba(92, 74, 54, 0.08)";for(let a=0;a<r;a+=24)o.fillRect(0,a,s,3);o.fillStyle="rgba(46, 66, 98, 0.14)",o.fillRect(0,r-22,s,16);for(const a of[34,268])o.fillStyle="#e3e8ee",o.fillRect(a-4,72,214,248),o.fillStyle="#407068",o.fillRect(a,78,206,234),o.fillStyle="#6da69e",o.fillRect(a+6,84,92,222),o.fillRect(a+108,84,92,222),o.fillStyle="rgba(225, 248, 255, 0.32)",o.fillRect(a+12,90,28,180),o.fillStyle="#c4baa8",o.fillRect(a-8,314,222,16)},[.32,.32]);Zr={residential:e(),commercial:n(),school:i()}}return t==="commercial"||t==="station"||t==="shop"?Zr.commercial:t==="school"||t==="public"?Zr.school:Zr.residential}let qu=null,Np=null,Dp=null;function Z5(){if(!qu){const t=Re(128,128,(i,o,s)=>{i.fillStyle="#58b4e3",i.fillRect(0,0,o,s),i.fillStyle="#7fc9ee",i.fillRect(14,18,22,6),i.fillRect(68,52,26,6),i.fillRect(28,96,20,6),i.fillStyle="rgba(255,255,255,0.45)",i.fillRect(10,0,5,s),i.fillRect(o-15,0,5,s)},[1,1]),e=Re(64,64,(i,o,s)=>{i.fillStyle="#a9a295",i.fillRect(0,0,o,s),i.fillStyle="#979082",i.fillRect(4,10,24,18),i.fillRect(36,36,22,18)},[1,1]),n=Re(128,128,(i,o,s)=>{i.fillStyle="#c9bfae",i.fillRect(0,0,o,s),i.fillStyle="#7f654a",i.fillRect(0,0,10,s),i.fillRect(o-10,0,10,s),i.fillStyle="rgba(42, 44, 74, 0.14)";for(let r=0;r<s;r+=24)i.fillRect(10,r,o-20,3)},[1,1]);qu=Fn(t,{roadSheen:!0}),Np=Fn(e),Dp=Fn(n)}return{waterMat:qu,bankMat:Np,bridgeDeckMat:Dp}}const Up={station:["#cf856b","#e2d7c5"],public:["#cf856b","#e5ded0"],school:["#e6d2b5","#d6b896"],commercial:["#bcccd6","#f2eadc"],shop:["#f2eadc","#e6d6be"],residential:["#ece6d8","#e3dcd0","#d8d1c4","#f1ede3"]};function Zu(t){const e=new Cr;e.moveTo(t[0][0],-t[0][1]);for(let n=1;n<t.length;n++)e.lineTo(t[n][0],-t[n][1]);return e.closePath(),e}function _o(t,{keepUv:e=!1}={}){const n=t.index?t.toNonIndexed():t;if(!e&&n.attributes.uv&&n.deleteAttribute("uv"),e&&!n.attributes.uv){const i=n.attributes.position.count;n.setAttribute("uv",new je(new Float32Array(i*2),2))}return n.attributes.normal||n.computeVertexNormals(),n}function j5(t,e,n,i,o,s){const r=new le;r.position.set(e,0,n),b(0,1.75,0,.14,3.5,.14,"#7d8691",.015,r);const a=Re(360,100,(u,f,d)=>{u.fillStyle=i,u.fillRect(4,4,f-8,d-8),u.strokeStyle="#f8f6ee",u.lineWidth=5,u.strokeRect(9,9,f-18,d-18),u.font='900 36px "Noto Sans TC", sans-serif',u.fillStyle="#ffffff",u.textAlign="center",u.textBaseline="middle",u.fillText(t,f/2,d/2+1)}),c=Le({map:a});c.side=zn;const l=pe(3.1,.86,c,0,3.22,0,0,0,r);s.textures.push(a),s.materials.push(c),s.geometries.push(l.geometry),Mn(e,n,.15),o.add(r)}function K5(t,e,n,i){const o=new Map,s=(u,f,d,h,g,v)=>{const m=`${Math.round(u/3)*3},${Math.round(f/3)*3}`;let p=o.get(m);p||(p={x:u,z:f,arms:[]},o.set(m,p));const y=p.arms.find(S=>S.ux*d+S.uz*h>.94);y?(y.width=Math.max(y.width,g),y.segLen=Math.max(y.segLen,v)):p.arms.push({ux:d,uz:h,width:g,segLen:v})},r=(u,f,d)=>{const h=u[f];let g=0,v=h;for(let S=f;d>0?S<u.length-1:S>0;S+=d){const _=u[S],R=u[S+d];if(g+=Math.hypot(R[0]-_[0],R[1]-_[1]),v=R,g>=14)break}const m=v[0]-h[0],p=v[1]-h[1],y=Math.hypot(m,p);return y<3||g<6?null:{ux:m/y,uz:p/y,len:g}};for(const u of t){if(u.isBridge||u.width<5.5)continue;const f=u.points||[];if(!(f.length<2))for(let d=0;d<f.length;d++){const h=f[d];if(d<f.length-1){const g=r(f,d,1);g&&s(h[0],h[1],g.ux,g.uz,u.width,g.len)}if(d>0){const g=r(f,d,-1);g&&s(h[0],h[1],g.ux,g.uz,u.width,g.len)}}}const a=A5();n.materials.push(a.mat),n.textures.push(a.tex);const c=Ge("#3a404d");n.materials.push(c);const l=[];for(const u of o.values()){if(u.arms.length<3)continue;const f=Math.max(...u.arms.map(v=>v.width));if(f<8.5||l.some(v=>Math.hypot(u.x-v.x,u.z-v.z)<22))continue;const d=Math.min(Math.max(f*1.15,11.5),18);l.push({x:u.x,z:u.z,radius:d*.55});const h=Oe(d,d,c,u.x,.0156,u.z,e);if(h.rotation.z=Math.atan2(u.arms[0].ux,u.arms[0].uz),n.geometries.push(h.geometry),u.arms.length>=4&&f>=11){const v=Oe(f*.85,f*.85,a.mat,u.x,.0168,u.z,e);v.rotation.z=Math.atan2(u.arms[0].ux,u.arms[0].uz),v.receiveShadow=!1,n.geometries.push(v.geometry)}if(!(i==="daan"&&A2.some(v=>Math.hypot(u.x-v.x,u.z-v.z)<34)))for(const v of u.arms.slice(0,4)){if(v.width<5.5||v.segLen<8)continue;const m=Math.min(Math.max(v.width*.65,6.2),11.2),p=u.x+v.ux*m,y=u.z+v.uz*m,S=Math.atan2(v.ux,v.uz);sa(p,y,v.width*.94,3,S,e,n,.02)}}return l}function J5(t){Oe(3,26,"#dccdb5",3.5,.028,3.5,t),Oe(30,3,"#dccdb5",3.5,.029,3.5,t),b(-10.5,.9,-10.5,2.8,1.8,.55,"#a6a8ac",.03,t),Lr("民輝公園",-10.5,1.05,-10.2,"+z",{w:2.3,h:.62,color:"#232a4d",plate:"#ece6d8",parent:t}),St(-11.9,-9.1,-10.8,-10.2);const e=[[-12.5,-4.5,1],[-12.5,14.5,1.1],[-3.5,16.5,.95],[18.5,15,1.05],[19.5,-10,1],[3.5,-11.5,.9]];for(const[r,a,c]of e)Dt(r,a,c,t);for(const[r,a]of[[-4.5,-5.2],[8.2,11.5]])b(r,.42,a,2.2,.44,.65,"#a57a4f",.02,t),b(r,.78,a-.28,2.2,.36,.1,"#8a6a42",.015,t),St(r-1.1,r+1.1,a-.35,a+.35,{maxY:.9});const n=-8.5,i=10.5;b(n,.8,i,1.6,1.6,1.6,"#f0c94a",.025,t),b(n,2.2,i,1.85,.3,1.85,"#d8433f",.025,t);const o=new nt(.95,.16,2.2),s=new ve(o,Ge("#2fc4ae"));s.position.set(n+1.45,.72,i),s.rotation.y=Math.PI/2,s.rotation.x=.58,s.castShadow=!0,s.receiveShadow=!0,t.add(s),St(n-.85,n+2.2,i-.85,i+.85)}function Q5(t,e,n,i){const o=[];for(const s of t){if(!s.name||e.has(s.id)||P2.has(s.id))continue;const[r,a,c,l]=s.bbox,u=(a-r)*(l-c);o.push({b:s,area:u,cx:(r+a)/2,cz:(c+l)/2})}o.sort((s,r)=>r.area-s.area);for(const s of o.slice(0,16)){const{b:r,cx:a,cz:c}=s,l=r.name.length>10?`${r.name.slice(0,9)}…`:r.name,u=r.category==="station"?"#1f3c8f":r.category==="school"?"#2f6f4f":r.category==="commercial"||r.category==="shop"?"#c69b3c":"#3f3a36",f=Math.min(8.5,Math.max(2.8,l.length*.72)),d=Lr(l,a,r.height+1.35,c,"+z",{w:f,h:.9,color:"#ffffff",plate:u,parent:n});d.material.side=zn,i.geometries.push(d.geometry),i.materials.push(d.material),d.material.map&&i.textures.push(d.material.map)}}function e3(t,e,n){const i=z4(t);if(i.length===0)return;const o=Re(128,64,(f,d,h)=>{f.fillStyle="#f0c94a",f.fillRect(0,0,d,h),f.fillStyle="#232a4d";for(let g=-h;g<d+h;g+=32)f.beginPath(),f.moveTo(g,0),f.lineTo(g+16,0),f.lineTo(g-12,h),f.lineTo(g-28,h),f.closePath(),f.fill();f.strokeStyle="#2a2c4a",f.lineWidth=4,f.strokeRect(0,0,d,h)},[1,1]),s=new It({map:o,gradientMap:zt}),r=Ge("#232a4d"),a=Ge("#f0c94a");n.textures.push(o),n.materials.push(s);const c=[],l=[],u=[];for(const f of i){const d=f.side==="w"?-.48:f.side==="e"?.48:0,h=f.side==="n"?-.48:f.side==="s"?.48:0,g=f.x1+d,v=f.z1+h,m=f.x2+d,p=f.z2+h,y=Math.hypot(m-g,p-v);if(y<2)continue;const S=(g+m)/2,_=(v+p)/2,R=f.side==="n"||f.side==="s",w=_o(new nt(R?y:.22,.34,R?.22:y),{keepUv:!0}),T=w.attributes.uv;if(T){const M=Math.max(1,y/4);for(let x=0;x<T.count;x++)T.setX(x,T.getX(x)*M)}w.translate(S,.56,_),c.push(w);const C=Math.max(2,Math.floor(y/32)+1);for(let M=0;M<C;M++){const x=M/(C-1),E=g+(m-g)*x,N=v+(p-v)*x,U=_o(new nt(.34,.96,.34));U.translate(E,.48,N),l.push(U);const z=_o(new nt(.4,.16,.4));z.translate(E,1.02,N),u.push(z)}}if(c.length>0){const f=Hn(c,!1);for(const d of c)d.dispose();if(f){const d=new ve(f,s);d.castShadow=!0,d.receiveShadow=!0,e.add(d),n.geometries.push(f)}}if(l.length>0){const f=Hn(l,!1);for(const d of l)d.dispose();if(f){const d=new ve(f,r);d.castShadow=!0,e.add(d),n.geometries.push(f)}}if(u.length>0){const f=Hn(u,!1);for(const d of u)d.dispose();if(f){const d=new ve(f,a);e.add(d),n.geometries.push(f)}}}function t3(t,{replacedOsmIds:e=new Set,targetScene:n=$e}={}){const i=t.id||"daan",o=new le;o.name=`zone-${i}`,n.add(o);const s={geometries:[],materials:[],textures:[]},r={interactions:[]},[a,c,l,u]=t.bbox,f=(a+c)/2,d=(l+u)/2,h=c-a,g=u-l;k4(i,()=>{if(i!=="daan"){const J=-.055-Math.max(0,oi.findIndex(ee=>ee.id===i))*.002,fe=Oe(h+284,g+284,"#8ec865",f,J,d,o);s.geometries.push(fe.geometry)}const m=Oe(h,g,"#dcd6ca",f,-.02,d,o);s.geometries.push(m.geometry);const p=[],y=[],S=[],_=[],R=[],w=[];for(const G of t.roads||[]){let J=S;G.isBridge?J=R:G.width>=11?J=p:G.width>=9?J=y:G.width<=3&&(J=_);const fe=!G.isBridge&&G.width>=9;for(let ee=0;ee<G.points.length-1;ee++){const _e={a:G.points[ee],b:G.points[ee+1],width:G.width};J.push(_e),fe&&w.push(_e)}}const T=Y5(),{waterMat:C,bankMat:M,bridgeDeckMat:x}=Z5(),E=[],N=[];for(const G of t.waterways||[])for(let J=0;J<G.points.length-1;J++)E.push({a:G.points[J],b:G.points[J+1],width:G.width}),N.push({a:G.points[J],b:G.points[J+1],width:G.width+2.4});const U=Wu(N,.004,M,{tileLength:6});U&&(o.add(U),s.geometries.push(U.geometry));const z=Wu(E,.009,C,{tileLength:8});z&&(o.add(z),s.geometries.push(z.geometry));for(const[G,J,fe,ee]of[[p,.015,T.major,14],[y,.014,T.tertiary,12],[S,.012,T.alley,8],[_,.018,T.sidewalk,4],[R,.024,x,5]]){const _e=Wu(G,J,fe,{tileLength:ee});_e&&(o.add(_e),s.geometries.push(_e.geometry))}const B=K5(t.roads||[],o,s,i),I=C5(w,{curbHeight:.08,sidewalkWidth:2.1,topMat:T.sidewalkTop,curbMat:T.sidewalkCurb,intersections:B});o.add(I.group),s.geometries.push(...I.geometries),s.materials.push(...I.materials);const V=R5(p,{spacing:28,curbHeight:.08,intersections:B});o.add(V.group),s.geometries.push(...V.geometries),s.materials.push(...V.materials);const H=[];for(const G of t.parks||[]){const J=_o(new us(Zu(G.polygon)));J.rotateX(-Math.PI/2),H.push(J)}if(H.length>0){const G=Hn(H,!1);for(const J of H)J.dispose();if(G){const J=new ve(G,Ge("#86c35a"));J.position.y=.022,J.receiveShadow=!0,o.add(J),s.geometries.push(G)}}const j=[];for(const G of t.woods||[]){const J=_o(new us(Zu(G.polygon)));J.rotateX(-Math.PI/2),j.push(J)}if(j.length>0){const G=Hn(j,!1);for(const fe of j)fe.dispose();if(G){const fe=new ve(G,Ge("#6aa84f"));fe.position.y=.016,fe.receiveShadow=!0,o.add(fe),s.geometries.push(G)}const J=(t.woods||[]).map(fe=>{const[ee,_e,we,Ae]=fe.bbox;return{cx:(ee+_e)/2,cz:(we+Ae)/2,area:(_e-ee)*(Ae-we)}}).sort((fe,ee)=>ee.area-fe.area).slice(0,16);for(const fe of J){let ee=!1;for(const _e of t.roads||[]){for(const[we,Ae]of _e.points)if(Math.hypot(fe.cx-we,fe.cz-Ae)<_e.width/2+2.5){ee=!0;break}if(ee)break}if(!ee){for(const _e of t.buildings||[]){const[we,Ae,Ye,K]=_e.bbox;if(fe.cx>=we-2&&fe.cx<=Ae+2&&fe.cz>=Ye-2&&fe.cz<=K+2){ee=!0;break}}ee||Dt(fe.cx,fe.cz,1.1,o)}}}const $=new Map,Q=[],ue=[];(t.buildings||[]).forEach((G,J)=>{if(e.has(G.id)||P2.has(G.id))return;const fe=Up[G.category]||Up.residential,ee=fe[J%fe.length],_e=G.category==="commercial"||G.category==="station"||G.category==="shop"?"commercial":G.category==="school"||G.category==="public"?"school":"residential",we=`${_e}:${ee}`;$.has(we)||$.set(we,{texGroup:_e,color:ee,geos:[]});const Ae=Zu(G.polygon),Ye=_o(new hr(Ae,{depth:G.height,bevelEnabled:!1}),{keepUv:!0});Ye.rotateX(-Math.PI/2),$.get(we).geos.push(Ye);const K=_o(new us(Ae));K.rotateX(-Math.PI/2),K.translate(0,G.height+.025,0),Q.push(K);const se=_o(new hr(Ae,{depth:G.height,bevelEnabled:!1}),{keepUv:!1});se.rotateX(-Math.PI/2),ue.push(se),kt(G.polygon,G.bbox)});for(const{texGroup:G,color:J,geos:fe}of $.values()){if(fe.length===0)continue;const ee=Hn(fe,!1);for(const Ae of fe)Ae.dispose();if(!ee)continue;const _e=Fn(q5(G),{color:J}),we=new ve(ee,_e);we.castShadow=!0,we.receiveShadow=!0,o.add(we),s.geometries.push(ee),s.materials.push(_e)}if(Q.length>0){const G=Hn(Q,!1);for(const J of Q)J.dispose();if(G){const J=new ve(G,Ge("#cfc8bc"));J.castShadow=!0,J.receiveShadow=!0,o.add(J),s.geometries.push(G)}}if(ue.length>0){const G=Hn(ue,!1);for(const J of ue)J.dispose();if(G){const J=new sd(G,28);G.dispose();const fe=new Ar(J,tc);o.add(fe),s.geometries.push(J)}}for(const G of t.streetLabels||[]){const J=G.name.includes("巷")||G.name.includes("弄"),fe=J?2.8:7.2;j5(G.name,G.x+fe,G.z-fe*.4,J?"#2f6f4f":"#1f3c8f",o,s)}i==="daan"?(J5(o),L5(o)):Q5(t.buildings||[],e,o,s);const ye=k5(t.convenienceStores||[],o,s);$5({zoneId:i,roads:t.roads||[],buildings:t.buildings||[],replacedOsmIds:e,intersections:B,parent:o,disposables:s}),e3(i,o,s),r.interactions=ye});function v(){var m,p,y;n.remove(o);for(const S of s.geometries)(m=S==null?void 0:S.dispose)==null||m.call(S);for(const S of s.textures)(p=S==null?void 0:S.dispose)==null||p.call(S);for(const S of s.materials)(y=S==null?void 0:S.dispose)==null||y.call(S)}return{group:o,dispose:v,interactions:r.interactions}}const n3={daan:()=>Zn(()=>import("./daan-mEAidXKb.js"),[],import.meta.url),ntut:()=>Zn(()=>import("./ntut-DHrJTZr5.js"),[],import.meta.url),"taipei-station":()=>Zn(()=>import("./taipei-station-BgU-eWsg.js"),[],import.meta.url),"taipei-zoo":()=>Zn(()=>import("./taipei-zoo-BA-aBto9.js"),[],import.meta.url),"xiuming-dacheng":()=>Zn(()=>import("./xiuming-dacheng-BAcvM5Hq.js"),[],import.meta.url),nccu:()=>Zn(()=>import("./nccu-DVjj8t2E.js"),[],import.meta.url),"nccu-ahs":()=>Zn(()=>import("./nccu-ahs-BtF8e9bw.js"),[],import.meta.url),"nccu-es":()=>Zn(()=>import("./nccu-es-DBTz6aZ-.js"),[],import.meta.url),"taichung-hsr":()=>Zn(()=>import("./taichung-hsr-GC-jei2i.js"),[],import.meta.url),tunghai:()=>Zn(()=>import("./tunghai-Cxhj7_ek.js"),[],import.meta.url),"kaohsiung-hsr":()=>Zn(()=>import("./kaohsiung-hsr-C6R81rW_.js"),[],import.meta.url),npust:()=>Zn(()=>import("./npust-CZepR23d.js"),[],import.meta.url)},i3=260,o3=780,L2=4,Wn=new Map,Tl=new Map;let I2=new Set,Op=0;function s3(t){I2=t instanceof Set?t:new Set(t||[])}function Fp(t){var n,i;const e=Wn.get(t);e&&((i=(n=e.built)==null?void 0:n.dispose)==null||i.call(n),G4(t),Wn.delete(t))}function N2(t,e,n=new Set){const i=new Set(n);for(const[o,s]of Wn.entries())Co(t,e,s.meta.bbox)<=.5&&i.add(o);for(const[o,s]of Wn.entries()){if(i.has(o))continue;Co(t,e,s.meta.bbox)>o3&&Fp(o)}for(;Wn.size>L2;){let o=null,s=-1/0,r=1/0;for(const[a,c]of Wn.entries()){if(i.has(a))continue;const l=Co(t,e,c.meta.bbox);(l>s+.5||Math.abs(l-s)<=.5&&c.lastUsed<r)&&(s=l,r=c.lastUsed,o=a)}if(!o)break;Fp(o)}}async function D2(t,{replacedOsmIds:e=I2,anchorPos:n=null,skipEvict:i=!1}={}){const o=Wn.get(t);if(o)return o.lastUsed=performance.now(),o;if(Tl.has(t))return Tl.get(t);const s=Fc(t),r=n3[t];if(!s||!r)return null;const a=(async()=>{const c=await r(),l=(c==null?void 0:c.default)||c,u=t3(l,{replacedOsmIds:e}),f={id:t,meta:s,data:l,built:u,lastUsed:performance.now()};if(Wn.set(t,f),!i){const[d,h]=n||s.center;N2(d,h,new Set([t]))}return f})();Tl.set(t,a);try{return await a}finally{Tl.delete(t)}}async function U2(t,e,n={}){const i=++Op,o=[];for(const r of oi){const a=Co(t,e,r.bbox);a<=i3&&o.push({meta:r,d:a})}o.sort((r,a)=>r.d-a.d);const s=o.slice(0,L2);for(const{meta:r}of s){const a=Wn.get(r.id);a&&(a.lastUsed=performance.now())}return s.length>0&&await Promise.all(s.map(({meta:r})=>D2(r.id,{...n,anchorPos:[t,e],skipEvict:!0}))),i!==Op||N2(t,e,new Set(s.map(({meta:r})=>r.id))),fc()}function Td(){return[...Wn.values()]}function fc(){return[...Wn.keys()]}function r3(){var e;const t=[];for(const n of Wn.values()){const i=(e=n.built)==null?void 0:e.interactions;if(Array.isArray(i)&&i.length>0)for(const o of i)t.push(o)}return t}function O2(t,e){let n=null,i=1/0;for(const o of Wn.values()){const s=Co(t,e,o.meta.bbox);s<i&&(i=s,n=o.data)}return n}const w0=new Set([772602547,1509745616,1540952393,1435816507,1435816519,890753107,1381294164]);let pi=null,ks=null,T0=1/0,E0=1/0;function F2(t){pi&&(pi.visible=t)}function dc(t){var i;if(ks&&($e.remove(ks),(i=ks.geometry)==null||i.dispose(),ks=null),!t)return;const e=t.polygon.map(([o,s])=>new F(o,t.height+.12,s)),n=new pt().setFromPoints(e);ks=new u1(n,new no({color:"#ffb627"})),$e.add(ks)}function z2(t){const[e,n,i,o]=t.bbox;return{id:t.id,name:t.name||"未命名 OSM 建物",category:t.category||"building",address:t.address||"",shops:Array.isArray(t.shops)?t.shops:[],levels:t.levels,cx:Math.round((e+n)/2*100)/100,cz:Math.round((i+o)/2*100)/100,w:Math.round((n-e)*10)/10,d:Math.round((o-i)*10)/10,h:t.height}}function a3(t,e,n,i,o,s,r){let a=-1/0,c=1/0;const l=[[t.origin.x,t.direction.x,e,n],[t.origin.y,t.direction.y,i,o],[t.origin.z,t.direction.z,s,r]];for(const[u,f,d,h]of l)if(Math.abs(f)<1e-8){if(u<d||u>h)return!1}else{let g=(d-u)/f,v=(h-u)/f;if(g>v&&([g,v]=[v,g]),a=Math.max(a,g),c=Math.min(c,v),a>c)return!1}return c>=0}function B2(t){if(!t)return null;let e=null,n=1/0;const i=t.origin.x,o=t.origin.y,s=t.origin.z,r=t.direction.x,a=t.direction.y,c=t.direction.z;for(const l of Td())for(const u of l.data.buildings||[]){if(w0.has(u.id))continue;const[f,d,h,g]=u.bbox;if(!a3(t,f-.15,d+.15,0,u.height+.1,h-.15,g+.15))continue;if(Math.abs(a)>1e-6){const m=(u.height-o)/a;if(m>0&&m<n){const p=i+m*r,y=s+m*c;Wc(p,y,u.polygon)&&(n=m,e=u)}}const v=u.polygon;for(let m=0;m<v.length;m++){const[p,y]=v[m],[S,_]=v[(m+1)%v.length],R=S-p,w=_-y,T=R*c-r*w;if(Math.abs(T)<1e-7)continue;const C=p-i,M=y-s,x=(R*M-C*w)/T;if(x<=0||x>=n)continue;const E=(r*M-C*c)/T;if(E<-.005||E>1.005)continue;const N=o+x*a;N>=-.05&&N<=u.height+.08&&(n=x,e=u)}}return e?(dc(e),z2(e)):null}function k2(t,e){let n=null;const i=Td();for(const o of i){for(const s of o.data.buildings||[]){if(w0.has(s.id))continue;const[r,a,c,l]=s.bbox;if(t>=r-.5&&t<=a+.5&&e>=c-.5&&e<=l+.5&&Wc(t,e,s.polygon)){n=s;break}}if(n)break}if(!n){let o=18;for(const s of i)for(const r of s.data.buildings||[]){if(w0.has(r.id))continue;const[a,c,l,u]=r.bbox,f=Math.max(a-t,0,t-c),d=Math.max(l-e,0,e-u),h=Math.hypot(f,d);h<o&&(o=h,n=r)}}return n?(dc(n),z2(n)):(dc(null),null)}function l3(t){const e=new Cr;e.moveTo(t[0][0],-t[0][1]);for(let n=1;n<t.length;n++)e.lineTo(t[n][0],-t[n][1]);return e.closePath(),e}function zp(t){const e=t.index?t.toNonIndexed():t;return e.attributes.uv&&e.deleteAttribute("uv"),e.attributes.normal||e.computeVertexNormals(),e}function c3(t,e,n,i=!1){const o=new le;o.position.set(e,0,n);const s=i?112:22;b(0,s/2,0,1.4,s,1.4,i?"#d8433f":"#1f3c8f",.08,o);const r=Re(320,96,(c,l,u)=>{c.fillStyle="#fffaef",c.fillRect(4,4,l-8,u-8),c.strokeStyle="#2a2c4a",c.lineWidth=6,c.strokeRect(4,4,l-8,u-8),c.font='900 42px "Noto Sans TC", sans-serif',c.fillStyle="#232a4d",c.textAlign="center",c.textBaseline="middle",c.fillText(t,l/2,u/2)}),a=pe(14,4.2,Le({map:r}),0,s+3.2,0,0,0,o);a.material.side=zn,$e.add(o)}function u3(t=new Set){s3(t);const e=Oe(42e3,72e3,"#5ea8d6",0,-.35,16e3);e.receiveShadow=!1;const n=zp(new us(l3(cc)));n.rotateX(-Math.PI/2);const i=new ve(n,Ge("#8ec865"));i.position.y=-.06,i.receiveShadow=!0,$e.add(i);const o=cc.map(([a,c])=>new F(a,-.02,c)),s=new pt().setFromPoints(o);$e.add(new u1(s,tc));const r=[];for(const[a,c,l]of I5){const u=zp(new Ec(l,14));u.rotateX(-Math.PI/2),u.translate(a,-.04,c),r.push(u)}if(r.length>0){const a=Hn(r,!1);for(const c of r)c.dispose();if(a){const c=new ve(a,Ge("#79bd55"));c.receiveShadow=!0,$e.add(c)}}for(const a of R2)a.kind!=="spawn"&&c3(a.name,a.x,a.z,a.kind==="mountain");pi=new hM(880,88,"#232a4d","#5c7c48"),pi.position.set(0,.04,0),pi.material.transparent=!0,pi.material.opacity=.22,pi.visible=!1,$e.add(pi)}function f3(t,e,n,i){const o=i[0]-n[0],s=i[1]-n[1],r=o*o+s*s,a=r>1e-8?Math.max(0,Math.min(1,((t-n[0])*o+(e-n[1])*s)/r)):0,c=n[0]+a*o,l=n[1]+a*s,u=t-c,f=e-l;return u*u+f*f}function d3(t,e){var o;const n=O2(t,e);if(n){for(const l of n.parks||[]){const[u,f,d,h]=l.bbox;if(t>=u&&t<=f&&e>=d&&e<=h&&Wc(t,e,l.polygon))return`${n.name||"臺北"}・${l.name}`}const[s,r,a,c]=n.bbox;if(t>=s&&t<=r&&e>=a&&e<=c){let l=null,u=1/0;for(const d of n.roads||[]){if(!d.name)continue;const h=d.width/2+5;for(let g=0;g<d.points.length-1;g++){const v=Math.sqrt(f3(t,e,d.points[g],d.points[g+1]));v<=h&&v<u&&(u=v,l=d.name)}}const f=((o=Fc(n.id))==null?void 0:o.shortName)||"臺北市";return l?`${f}・${l}`:n.name||`臺北市・${f}`}}const i=zc(t,e,200);return i?i.name:N5(t,e)}function h3(t,e){if(pi&&pi.visible){const o=Math.round(t/100)*100,s=Math.round(e/100)*100;pi.position.set(o,.04,s)}const n=zc(t,e,0);!(n&&!fc().includes(n.id))&&Math.hypot(t-T0,e-E0)<20||(T0=t,E0=e,U2(t,e))}async function p3(t,e){return T0=t,E0=e,U2(t,e)}async function m3(t){const e=Fc(t);return e?(await D2(t,{anchorPos:e.spawn}),e):null}const g3=[{id:"minhui",name:"民輝公園",pos:[0,0]},{id:"jinan",name:"濟南路三段",pos:[-22,-66]},{id:"zhongxiao",name:"忠孝東路三段",pos:[69,-253]},{id:"ntut-gate",name:"北科大校門",pos:[34,-305]},{id:"xinsheng",name:"新生南路一段",pos:[-219,-70]},{id:"renai",name:"仁愛路三段",pos:[-56,152]}],v3=oi.map(t=>({id:t.id,name:t.shortName,fullName:t.name,pos:t.spawn})),bt={id:"main-scene",name:"台北・台中・高雄・屏東 12 大生活圈・台灣全島",cameraView:{pos:[0,38,56],target:[0,1,-18]},quickLocations:g3,zoneQuickLocations:v3,build:u3,update:C2,setNightFactor:T5,setGridVisible:F2,ensureZonesNear:p3,updateStreaming:h3,loadZoneForTeleport:m3,getLoadedZoneIds:fc,getLoadedZones:Td,getLoadedZoneInteractions:r3,getActiveZoneData:O2,heightAt:()=>0,zoneAt:d3},y3=111320,_3=111320*Math.cos(nr.lat*Math.PI/180),hc=t=>Math.round(t*10)/10;function S3(t,e){return[hc((e-nr.lon)*_3),hc(-(t-nr.lat)*y3)]}function G2(t,e,n=null){if(Array.isArray(n)&&n.length>=4){const[i,o,s,r]=n;return t>=i&&t<=o&&e>=s&&e<=r}return d2(t,e,20)}const Bi={BL:{id:"BL",name:"板南線",color:"#0070bd"},O:{id:"O",name:"中和新蘆線",color:"#f8b61c"},R:{id:"R",name:"淡水信義線",color:"#e3002c"},BR:{id:"BR",name:"文湖線",color:"#c48c31"},G:{id:"G",name:"松山新店線",color:"#008659"},Y:{id:"Y",name:"環狀線",color:"#ffdb00"},A:{id:"A",name:"桃園機場捷運",color:"#8246af"},THSR:{id:"THSR",name:"台灣高鐵",color:"#e86c00"}};function gn({id:t,name:e,codes:n,lines:i,lat:o,lon:s,facing:r="+z",posOverride:a=null,spawnOffset:c=[0,6],desc:l}){const u=S3(o,s),f=a||u;return{id:t,name:e,codes:n,lines:i,lat:o,lon:s,realPos:u,pos:f,spawn:[hc(f[0]+c[0]),hc(f[1]+c[1])],facing:r,desc:l}}const Ed=[gn({id:"zhongxiao-xinsheng",name:"忠孝新生站",codes:["BL14","O07"],lines:["BL","O"],lat:25.042356,lon:121.532905,posOverride:[-204,-278],spawnOffset:[0,6],facing:"+z",desc:"大安區・新生南路 × 忠孝東路｜鄰近民輝公園、麵包的家"}),gn({id:"taipei-main",name:"台北車站",codes:["BL12","R10"],lines:["BL","R"],lat:25.046255,lon:121.517532,spawnOffset:[0,6],facing:"+z",desc:"中正區・忠孝西路一段｜高鐵／台鐵／北捷三鐵共構樞紐"}),gn({id:"taipei-main-a1",name:"機場捷運台北車站",codes:["A1"],lines:["A"],lat:25.04868,lon:121.51465,spawnOffset:[0,6],facing:"+z",desc:"中正區・市民大道／重慶北路｜桃園機場捷運直達終點站"}),gn({id:"taipei-zoo",name:"動物園站",codes:["BR01","Y01"],lines:["BR","Y"],lat:24.99856,lon:121.57999,spawnOffset:[0,6],facing:"+z",desc:"文山區・新光路二段｜臺北市立動物園入口、貓空纜車轉乘站"}),gn({id:"shandao-temple",name:"善導寺站",codes:["BL13"],lines:["BL"],lat:25.044823,lon:121.523208,spawnOffset:[0,6],facing:"+z",desc:"忠孝東路一段｜華山文創、成功高中方向"}),gn({id:"beimen",name:"北門站",codes:["G13"],lines:["G"],lat:25.04991,lon:121.5104,spawnOffset:[0,6],facing:"+z",desc:"大同區・塔城街｜承恩門（北門）、大稻埕南口"}),gn({id:"ntu-hospital",name:"台大醫院站",codes:["R09"],lines:["R"],lat:25.041725,lon:121.516126,spawnOffset:[0,6],facing:"+z",desc:"中正區・公園路｜二二八和平公園、臺大醫院"}),gn({id:"zhongshan",name:"中山站",codes:["R11","G14"],lines:["R","G"],lat:25.052685,lon:121.520392,spawnOffset:[0,6],facing:"+z",desc:"中山區・南京西路｜心中山線形公園、南西商圈"}),gn({id:"ximen",name:"西門站",codes:["BL11","G12"],lines:["BL","G"],lat:25.04209,lon:121.508303,spawnOffset:[0,6],facing:"+z",desc:"萬華區・中華路一段｜西門町徒步區、中山堂"}),gn({id:"muzha",name:"木柵站",codes:["BR02"],lines:["BR"],lat:24.998248,lon:121.573177,spawnOffset:[0,6],facing:"+z",desc:"文山區・木柵路四段｜景美溪畔、文山區行政生活圈"}),gn({id:"wanfang-community",name:"萬芳社區站",codes:["BR03"],lines:["BR"],lat:24.998585,lon:121.568102,spawnOffset:[0,6],facing:"+z",desc:"文山區・萬芳路｜萬芳社區山坡住宅區"}),gn({id:"zhongxiao-fuxing",name:"忠孝復興站",codes:["BL15","BR10"],lines:["BL","BR"],lat:25.041629,lon:121.543767,spawnOffset:[-6,0],facing:"-x",desc:"忠孝東路 × 復興南路｜東區 SOGO 商圈"}),gn({id:"daan-park",name:"大安森林公園站",codes:["R06"],lines:["R"],lat:25.03335,lon:121.53495,spawnOffset:[0,-6],facing:"-z",desc:"信義路三段｜大安森林公園北側"}),gn({id:"daan",name:"大安站",codes:["R05","BR09"],lines:["R","BR"],lat:25.032943,lon:121.543551,spawnOffset:[0,-6],facing:"-z",desc:"信義路 × 復興南路｜淡水信義／文湖線轉乘站"}),gn({id:"dongmen",name:"東門站",codes:["R07","O06"],lines:["R","O"],lat:25.033847,lon:121.528739,spawnOffset:[6,0],facing:"+x",desc:"信義路二段｜永康街、東門市場"}),gn({id:"songjiang-nanjing",name:"松江南京站",codes:["G15","O08"],lines:["G","O"],lat:25.052015,lon:121.533075,spawnOffset:[0,6],facing:"+z",desc:"松江路 × 南京東路｜伊通公園商圈"})];function Ad(t=null){return Ed.filter(e=>G2(e.pos[0],e.pos[1],t))}function b3(t=null){return Ed.filter(e=>!G2(e.pos[0],e.pos[1],t))}function H2(t){return Ed.find(e=>e.id===t)||null}function Xc(t,{openDialog:e,closeDialog:n,teleport:i}){var d;const o=H2(t),s=Ad(),r=b3(),a=o?`台北捷運｜${o.name}（${o.codes.join(" / ")}）`:"台北捷運路網｜圖資範圍內站點",c=s.filter(h=>h.id!==t),l=c.map(h=>{const g=Bi[h.lines[0]]||Bi.BL,v=h.lines.map(m=>{var p;return((p=Bi[m])==null?void 0:p.name)||m}).join("・");return{label:`${h.name}（${h.codes.join(" / ")}）`,sub:`${v}｜${h.desc}`,badge:h.codes[0],badgeColor:g.color,onSelect:()=>{n==null||n();const m=o?`搭乘台北捷運｜${o.name} ➔ ${h.name}`:`搭乘台北捷運｜前往 ${h.name}`;i==null||i(h.spawn[0],h.spawn[1],{transitionLabel:m})}}});(t==="taipei-main"||!t)&&l.unshift({label:"高鐵台中站（台灣高鐵直達）",sub:"台灣高鐵 THSR｜台北車站直達臺中烏日，可轉乘排班計程車前往東海大學",badge:"高鐵",badgeColor:Bi.THSR.color,onSelect:()=>{n==null||n(),i==null||i(-3007,15915,{transitionLabel:"搭乘台灣高鐵｜台北車站 ➔ 高鐵台中站"})}},{label:"高雄高鐵站／左營站（台灣高鐵南下直達）",sub:"台灣高鐵 THSR｜台北車站直達高雄左營，可轉乘站前計程車前往屏東科技大學",badge:"高鐵",badgeColor:Bi.THSR.color,onSelect:()=>{n==null||n(),i==null||i(-3e3,25115,{transitionLabel:"搭乘台灣高鐵｜台北車站 ➔ 高雄高鐵站（左營）"})}});const u=r.length>0?`

尚在圖資範圍外（待擴展地圖後自動開放）：${r.map(h=>`${h.name}(${h.realPos[0]}, ${h.realPos[1]})`).join("、")}`:"",f=c.length>0?o?`${o.desc}
請選擇圖資範圍內可前往的台北捷運站：`:`目前已開放的台北街區圖資內共有 ${s.length} 座捷運站點可搭乘前往：`:`${o?`${o.desc}
`:""}目前圖資範圍內僅包含「${((d=s[0])==null?void 0:d.name)||"忠孝新生站"}」。`;e({title:a,text:`${f}${u}`,choices:l,autoOpenUrl:!1})}const x3=[4362,6088],ju=.35,M3=[4522,6133],w3=Math.PI/2+.25;function V2(t,e,n,i,o){return Re(512,136,(s,r,a)=>{s.fillStyle=n,s.fillRect(0,0,r,a),s.fillStyle=i,s.fillRect(0,0,r,14),s.fillRect(0,a-14,r,14),s.strokeStyle="#2a2c4a",s.lineWidth=4,s.strokeRect(4,4,r-8,a-8),s.fillStyle=o,s.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',s.textAlign="center",s.textBaseline="middle",s.fillText(t,r/2,50),s.fillStyle="#4c463d",s.font='700 20px "M PLUS Rounded 1c", sans-serif',s.fillText(e,r/2,98)})}function Bp(t,e){return Re(512,320,(n,i,o)=>{n.fillStyle=e,n.fillRect(0,0,i,o),n.fillStyle=t,n.fillRect(24,24,i-48,o-48),n.strokeStyle="#f8f8f0",n.lineWidth=4,n.strokeRect(24,24,i-48,o-48),n.beginPath(),n.moveTo(i/2,24),n.lineTo(i/2,o-24),n.stroke(),n.beginPath(),n.arc(i/2,o/2,34,0,Math.PI*2),n.stroke(),n.strokeRect(24,o/2-36,68,72),n.strokeRect(i-92,o/2-36,68,72)})}function kp(t,e,n,i,o,s,r){const a=Math.cos(n),c=Math.sin(n);return[[-s,-r],[s,-r],[s,r],[-s,r]].map(([l,u])=>{const f=i+l,d=o+u;return[t+f*a+d*c,e-f*c+d*a]})}function Gp(t,e,n,i){const o=new le;o.position.set(e[0],0,e[1]),o.rotation.y=n,t.add(o),Oe(16,8,"#ddd5c6",0,.02,0,o);for(const r of[-4.4,4.4])b(r,2.1,0,1.15,4.2,1.15,i.pillarColor,.02,o),b(r,4.35,0,1.35,.35,1.35,i.accentColor,.02,o),kt(kp(e[0],e[1],n,r,0,.65,.65));b(0,3.85,0,10.2,1.05,.85,i.lintelColor,.02,o);const s=V2(i.title,i.subtitle,i.signBg,i.accentColor,i.titleColor);pe(7.6,1.4,Le({map:s}),0,3.88,.48,0,0,o),pe(7.6,1.4,Le({map:s}),0,3.88,-.48,0,Math.PI,o);for(const r of[-6.8,6.8])b(r,.8,0,3.4,1.6,.5,i.pillarColor,.02,o),kt(kp(e[0],e[1],n,r,0,1.75,.35))}function T3(){const t=new le;$e.add(t),Gp(t,x3,ju,{pillarColor:"#e7e1d4",accentColor:"#b45f4c",lintelColor:"#dcd3c3",signBg:"#f6f1e4",titleColor:"#7a2d22",title:"臺北市立北政國民中學",subtitle:"BEIZHENG JUNIOR HIGH SCHOOL"});const e=new le;e.position.set(4331,14.5,6118),e.rotation.y=ju,t.add(e),b(0,1.1,0,12.6,2.2,.7,"#f6f1e4",.02,e);const n=V2("臺北市立北政國中","文山區・指南路三段","#f6f1e4","#b45f4c","#7a2d22");pe(12,2,Le({map:n}),0,1.1,.4,0,0,e),pe(12,2,Le({map:n}),0,1.1,-.4,0,Math.PI,e);const i=new le;i.position.set(4330,.03,6125),i.rotation.y=ju,t.add(i),pe(26,15,Le({map:Bp("#c1614b","#3b735a")}),0,0,0,-Math.PI/2,0,i),Gp(t,M3,w3,{pillarColor:"#f1e5c8",accentColor:"#3d7a5c",lintelColor:"#c48e4c",signBg:"#faf5e6",titleColor:"#255c40",title:"政大附設實驗小學",subtitle:"NCCU EXPERIMENTAL ELEMENTARY SCHOOL"});const o=new le;o.position.set(4491,.03,6105),o.rotation.y=.25,t.add(o),pe(24,14,Le({map:Bp("#4a83aa","#6ab05a")}),0,0,0,-Math.PI/2,0,o);for(const[s,r,a]of[[4355,6084,1],[4369,6093,1.05],[4518,6124,1.05],[4524,6142,1]])Dt(s,r,a)}const E3={id:"beizheng-nccu-es",name:"北政國中・政大附設實驗小學",category:"landmark",interactive:!0,position:[4442,6110],cameraView:{pos:[4455,22,6165],target:[4425,4,6112]},build:T3,interactions:[{id:"beizheng-jhs-info",label:"查看北政國中校園導覽",position:[4366,6090],radius:4,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"臺北市立北政國民中學",text:"位於文山區指南路三段 2 巷的山坡綠意校園，緊鄰政大操場與小坑溪水岸，校舍順應山勢而建並設有綜合運動場與開放學習空間。",choices:[{label:"前往政大實小校門（指南路三段）",sub:"沿巷口前往緊鄰的政大附設實驗小學",badge:"實小",badgeColor:"#3d7a5c",onSelect:()=>{e==null||e(),n==null||n(4526,6134,{transitionLabel:"前往｜政大附設實驗小學"})}},{label:"前往政大操場・體育館",sub:"步行前往景美溪畔田徑場與體育館",badge:"運動",badgeColor:"#c85038",onSelect:()=>{e==null||e(),n==null||n(4026,6008,{transitionLabel:"前往｜政大操場・體育館"})}},{label:"前往清溪綠地（親水文學步道）",sub:"探訪小坑溪畔百年老朴樹與石板土地公廟",badge:"綠地",badgeColor:"#365842",onSelect:()=>{e==null||e(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}}],autoOpenUrl:!1})}},{id:"nccu-es-info",label:"查看政大實小校園導覽",position:[4526,6134],radius:4,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"國立政治大學附設實驗國民小學（政大實小）",text:"創校於政大南側指南路三段的知名實驗小學，融合自然生態與開放式主題教學，校門面向指南路三段並可向東散步前往清溪綠地。",choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"沿指南路三段漫步至親水公園",badge:"綠地",badgeColor:"#365842",onSelect:()=>{e==null||e(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往北政國中校門",sub:"沿指南路三段 2 巷拜訪鄰近學區",badge:"國中",badgeColor:"#7a2d22",onSelect:()=>{e==null||e(),n==null||n(4366,6090,{transitionLabel:"前往｜北政國中"})}},{label:"返回國立政治大學正門",sub:"沿指南路二段返回四維道校門",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{e==null||e(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:t,z:e})=>Math.hypot(t-4338,e-6108)<=45?"文山區・北政國中":Math.hypot(t-4500,e-6118)<=42?"文山區・政大實小":null}]},A3=Object.freeze(Object.defineProperty({__proto__:null,default:E3},Symbol.toStringTag,{value:"Module"})),A0=[4386.38,5400.58],El=.329,Gs=[4339.5,5420.8],Al=[4225.2,5433.6],C3=[[4359.68,5419.67],[4357.69,5413.73],[4356.71,5413.89],[4355.23,5413.48],[4354.14,5410.14],[4354.97,5408.58],[4355.85,5408.24],[4353.67,5401.74],[4365.91,5397.63],[4365.41,5396.15],[4400.52,5384.35],[4400.94,5385.61],[4413.09,5381.52],[4419.08,5399.39],[4410.98,5402.11],[4411.54,5403.77],[4368.17,5418.36],[4367.7,5416.98]],R3=[[4434.37,5364.1],[4440.79,5364.6],[4451.31,5362.64],[4459.45,5362.65],[4465.17,5366.8],[4465.24,5369.74],[4461.25,5378.37],[4461.76,5385.37],[4454.32,5396.7],[4448.3,5402.05],[4438.02,5404.35],[4429.83,5414.03],[4422.2,5430.8],[4419.8,5439.7],[4386.66,5462.81],[4370.24,5487.36],[4323.73,5464.43],[4315.06,5452.05],[4311.16,5429.2],[4334.35,5425.37],[4332.98,5417.11],[4341.2,5412.31],[4341.51,5401.14],[4348.87,5395.11],[4367.85,5388.29],[4396.76,5375.73],[4415.31,5373.32],[4428.82,5367.62]];function Hp(t,e,n="#a6342c"){return Re(512,136,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s),i.strokeStyle="#ece6d8",i.lineWidth=5,i.strokeRect(5,5,o-10,s-10),i.fillStyle="#ffffff",i.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(t,o/2,50),i.fillStyle="#f0c94a",i.font='900 18px "M PLUS Rounded 1c", sans-serif',i.fillText(e,o/2,98)})}function W2(t,e="#f8f6ee",n="basketball"){return Re(256,512,(i,o,s)=>{if(i.fillStyle=t,i.fillRect(0,0,o,s),i.strokeStyle=e,i.lineWidth=6,i.strokeRect(12,12,o-24,s-24),i.beginPath(),i.moveTo(12,s/2),i.lineTo(o-12,s/2),i.stroke(),n==="basketball"){i.beginPath(),i.arc(o/2,s/2,34,0,Math.PI*2),i.stroke();for(const r of[!0,!1]){const a=r?12:s-12,c=r?1:-1;i.strokeRect(o/2-36,r?12:s-104,72,92),i.beginPath(),i.arc(o/2,a+c*24,78,r?.15:Math.PI+.15,r?Math.PI-.15:Math.PI*2-.15),i.stroke()}}else i.beginPath(),i.moveTo(12,s/3),i.lineTo(o-12,s/3),i.moveTo(12,s*2/3),i.lineTo(o-12,s*2/3),i.stroke()})}function Vp(t,e,n,i){b(e,1.55,n,.16,3.1,.16,"#232a4d",.015,t),b(e,3.05,n+i*.45,.12,.12,.9,"#232a4d",.01,t),b(e,3.25,n+i*.88,1.45,.95,.08,"#f8f6ee",.015,t),b(e,2.95,n+i*1.05,.46,.06,.46,"#e26a2c",.01,t)}function Wp(t,e,n,i,o,s="#3c8559"){const r=new le;r.position.set(t,0,e),r.rotation.y=o,$e.add(r),Oe(n+2.4,i+2.4,"#c77563",0,.016,0,r),Oe(n,i,Le({map:W2(s,"#f8f6ee","basketball")}),0,.024,0,r);const a=i/2-1.1;Vp(r,0,-a,1),Vp(r,0,a,-1);const c=Math.sin(o),l=Math.cos(o);for(const u of[-a,a])Mn(t+u*c,e+u*l,.25)}function P3(t,e,n,i,o){const s=new le;s.position.set(t,0,e),s.rotation.y=o,$e.add(s),Oe(n+1.6,i+1.6,"#d8d2c4",0,.015,0,s),Oe(n,i,Le({map:W2("#397f8f","#f8f6ee","volleyball")}),0,.023,0,s);for(const r of[-i/2-.15,i/2+.15])b(0,1.25,r,.1,2.5,.1,"#232a4d",.01,s);b(0,2.1,0,.04,.65,i+.2,"#f8f6ee",.01,s)}function L3(){const t=new le;t.position.set(4376,0,5422),t.rotation.y=El,$e.add(t),Oe(96,84,"#86c35a",0,.012,0,t);const e=new le;e.position.set(A0[0],0,A0[1]),e.rotation.y=El,$e.add(e);const n=62.6,i=18.8,o=21.7;v2(-n/2,n/2,0,o,-i/2,i/2,{wall:"#f1ede3",frame:"#e8e2d5",sill:"#c77563"},3.4,7,.05,e),b(0,.45,0,n+.5,.9,i+.5,"#b94c3d",.02,e),b(0,o+.3,0,n+.6,.6,i+.6,"#c77563",.035,e),b(0,o+.68,0,n-.4,.16,i-.4,"#cfc8bc",.02,e),b(0,o+1.9,0,10.5,2.6,7.2,"#e6dcc8",.025,e),b(0,o+3.3,0,11.1,.28,7.8,"#b94c3d",.02,e),b(0,3.6,i/2+1.1,10.4,.4,2.2,"#b94c3d",.02,e),b(-4.2,1.8,i/2+1.8,.5,3.6,.5,"#ece6d8",.015,e),b(4.2,1.8,i/2+1.8,.5,3.6,.5,"#ece6d8",.015,e);const s=Le({map:Hp("臺北市私立大誠高級中學","DACHENG SENIOR HIGH SCHOOL")});pe(8.2,2.15,s,0,4.9,i/2+.18,0,0,e),pe(5.8,1.52,s,-n/2-.18,12.5,0,0,-Math.PI/2,e),kt(C3);const r=new le;r.position.set(Gs[0],0,Gs[1]),r.rotation.y=-Math.PI/2+.18,$e.add(r),Oe(12,10,"#d8d2c4",0,.02,-2.5,r);for(const h of[-3.6,3.6])b(h,2.1,0,.95,4.2,.95,"#b94c3d",.025,r),b(h,4.35,0,1.18,.3,1.18,"#ece6d8",.02,r);b(0,4.45,0,8.8,.65,1.05,"#ece6d8",.02,r),pe(5.2,1.38,s,0,4.48,.58,0,0,r),pe(5.2,1.38,s,0,4.48,-.58,0,Math.PI,r),b(-5.6,1.4,-.9,2.8,2.8,2.6,"#f1ede3",.025,r),b(-5.6,2.9,-.9,3.1,.25,2.9,"#b94c3d",.02,r);const a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);for(const h of[-3.6,3.6]){const g=Gs[0]+h*c,v=Gs[1]-h*a;Mn(g,v,.6)}const l=Gs[0]+-5.6*c+-.9*a,u=Gs[1]- -5.6*a+-.9*c;kt([[l-1.5,u-1.4],[l+1.5,u-1.4],[l+1.5,u+1.4],[l-1.5,u+1.4]]);const f=new le;f.position.set(Al[0],0,Al[1]),f.rotation.y=-Math.PI/2+.2,$e.add(f),b(0,1.9,0,.72,3.8,.42,"#b94c3d",.02,f),b(0,3.9,0,.86,.22,.54,"#ece6d8",.015,f);const d=Hp("大誠高中 163巷 →","秀明路二段 175 號","#a6342c");pe(2.6,.72,Le({map:d}),0,2.9,.24,0,0,f),pe(2.6,.72,Le({map:d}),0,2.9,-.24,0,Math.PI,f),Mn(Al[0],Al[1],.48),Wp(4372.89,5432.73,15.1,25.3,El,"#3c8559"),P3(4388.76,5418.36,13.4,6.2,El),Wp(4364.22,5468.07,20.4,23.6,-.38,"#4a886b"),b0(R3,{closed:!0,wallH:1,railH:1.75,wallColor:"#e8decb",capColor:"#b94c3d",railColor:"#2f6f4f",gates:[{x:4339,z:5420,radius:10},{x:4345.5,z:5388,radius:5}]});for(const[h,g,v]of[[4348,5434,1.05],[4344,5462,1.15],[4404,5424,1.1],[4424,5384,1.15]])Dt(h,g,v)}const I3={id:"dacheng-high-school",name:"臺北市私立大誠高級中學",category:"landmark",interactive:!0,position:A0,replacesOsmIds:[397085522],cameraView:{pos:[4326,18,5444],target:[4380,6,5408]},build:L3,interactions:[{id:"dacheng-info",label:"查看大誠高中導覽",position:[4337.5,5421],radius:4.5,onInteract:({openDialog:t})=>{t({title:"臺北市私立大誠高級中學",text:"位於文山區秀明路二段 175 號（由秀明路二段 163 巷進入），包含 7 層紅白主教學大樓、兩座戶外籃球場與排球場；往西可經秀明路前往萬興國小與木柵新光路！"})}}],zones:[{priority:74,test:({x:t,z:e})=>t>=4310&&t<=4466&&e>=5360&&e<=5488?"秀明路・大誠高中":null}]},N3=Object.freeze(Object.defineProperty({__proto__:null,default:I3},Symbol.toStringTag,{value:"Module"})),ki=[37,-760.4],Ku=.183,jr=21.5,Di=20.5,Kr=9.4;function D3(){return Re(256,256,(t,e,n)=>{t.fillStyle="#e6d8bd",t.fillRect(0,0,e,n),t.fillStyle="#b45a46",t.fillRect(0,n-64,e,64),t.fillStyle="rgba(245, 232, 210, 0.22)";for(let i=n-64;i<n;i+=12)t.fillRect(0,i,e,2);for(const i of[24,96,168])t.fillStyle="#b45a46",t.fillRect(i-4,34,62,128),t.fillStyle="#4e6d85",t.fillRect(i+2,42,50,114),t.fillStyle="#d9cfb8",t.fillRect(i+25,42,4,114),t.fillRect(i+2,80,50,4),t.fillRect(i+2,118,50,4)},[2,1])}function Xp(){return Re(480,120,(t,e,n)=>{t.fillStyle="#2f5a44",t.fillRect(0,0,e,n),t.strokeStyle="#f0c94a",t.lineWidth=6,t.strokeRect(6,6,e-12,n-12),t.fillStyle="#fffaf0",t.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("建國啤酒廠・釀造大樓",e/2,44),t.fillStyle="#f0c94a",t.font='900 20px "M PLUS Rounded 1c", sans-serif',t.fillText("TAIPEI BREWERY ・ SINCE 1919",e/2,88)})}function U3(){const t=new le;t.position.set(ki[0],0,ki[1]),t.rotation.y=Ku,$e.add(t);const e=new It({map:D3(),gradientMap:zt}),n=new ve(new nt(jr,Kr,Di),e);n.position.set(0,Kr/2,0),n.castShadow=!0,n.receiveShadow=!0,yt(n,.05),t.add(n),b(0,Kr+.55,0,jr+.8,1.1,Di+.8,"#8d5345",.04,t),b(0,Kr+1.85,0,jr-3.5,1.5,5.2,"#b9b8b2",.03,t),b(0,Kr+2.75,0,jr-3,.35,5.8,"#5c6670",.025,t);for(const f of[-5.2,-1.6]){const d=new ve(new ht(1.45,1.45,6.2,14),Ge("#c77b4b"));d.position.set(f,3.6,Di/2+1.3),d.castShadow=!0,yt(d,.03),t.add(d);const h=new ve(new ys(1.5,1.1,14),Ge("#b6bcc4"));h.position.set(f,7.25,Di/2+1.3),yt(h,.02),t.add(h)}const i=new ve(new ht(.85,1.35,21,12),Ge("#a84d3b"));i.position.set(7.6,10.5,-6.5),i.castShadow=!0,yt(i,.035),t.add(i),b(7.6,20.6,-6.5,2,.55,2,"#3f3a36",.02,t),pe(6.8,1.7,Le({map:Xp()}),4.5,4.8,Di/2+.12,0,0,t),pe(6.8,1.7,Le({map:Xp()}),0,4.8,-Di/2-.12,0,Math.PI,t);const o=Math.cos(Ku),s=Math.sin(Ku),r=jr/2+.4,a=Di/2+2.4,c=[[-r,-Di/2-.4],[r,-Di/2-.4],[r,a],[-r,a]].map(([f,d])=>[ki[0]+f*o+d*s,ki[1]-f*s+d*o]),l=c.map(f=>f[0]),u=c.map(f=>f[1]);kt(c,[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)])}const O3={id:"jianguo-brewery",name:"建國啤酒廠・釀造大樓",category:"landmark",interactive:!0,position:ki,replacesOsmIds:[1208976186],cameraView:{pos:[12,16,-730],target:[ki[0],6.5,ki[1]]},build:U3,interactions:[{id:"brewery-info",label:"查看建國啤酒廠歷史導覽",position:[39,-745],radius:4.5,onInteract:({openDialog:t})=>{t({title:"建國啤酒廠（原高砂麥酒株式會社）",text:"創立於 1919 年，位於長安東路以南、建國北路以西與八德路二段之間，為臺灣歷史最悠久的啤酒釀造工場，保留紅磚釀造大樓、糖化室與銅製糖化釜等珍貴工業文化遺產！"})}}],zones:[{priority:72,test:({x:t,z:e})=>Math.hypot(t-ki[0],e-ki[1])<=26?"建國啤酒廠園區":null}]},F3=Object.freeze(Object.defineProperty({__proto__:null,default:O3},Symbol.toStringTag,{value:"Module"})),Gt=[-3e3,25011],z3=[-3e3,25115],B3=[-3e3,25055];function k3(){return Re(768,160,(t,e,n)=>{t.fillStyle="#1f2b3d",t.fillRect(0,0,e,n),t.fillStyle="#e86c00",t.fillRect(0,0,28,n),t.fillRect(0,n-14,e,14),t.fillStyle="#32b3c2",t.fillRect(28,0,e-28,10),t.strokeStyle="#eef2f7",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#ffffff",t.font='900 50px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("台灣高鐵 左營站（高雄高鐵）",e/2+12,58),t.fillStyle="#ffd166",t.font='900 28px "M PLUS Rounded 1c", sans-serif',t.fillText("THSR ZUOYING ・ KAOHSIUNG",e/2+12,114)})}function G3(){return Re(640,144,(t,e,n)=>{t.fillStyle="#262b38",t.fillRect(0,0,e,n),t.fillStyle="#ffd000",t.fillRect(0,0,e,44);const i=16;for(let o=0;o*i<e;o++)t.fillStyle=o%2===0?"#232a4d":"#ffffff",t.fillRect(o*i,44,i,10);t.strokeStyle="#2a2c4a",t.lineWidth=5,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#232a4d",t.font='900 25px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI WAITING ZONE ・ 計程車等待區",e/2,23),t.fillStyle="#ffd000",t.font='900 40px "Noto Sans TC", sans-serif',t.fillText("計程車乘車區（往屏東科技大學）",e/2,98)})}function H3(){return Re(256,32,(t,e,n)=>{t.fillStyle="#ffd000",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=16){const o=i/16%2===0;t.fillStyle=o?"#232a4d":"#ffffff",t.fillRect(i,4,16,12),t.fillStyle=o?"#ffffff":"#232a4d",t.fillRect(i,16,16,12)}})}function V3(t,e,n,i,o,s){const r=new le;r.position.set(t,0,e),r.rotation.y=n,i.add(r),b(0,.26,0,1.88,.2,4.35,"#2f3442",.015,r),b(0,.68,0,1.84,.68,4.2,"#ffd000",.025,r),b(0,1.24,-.1,1.56,.52,2.2,"#ffd000",.02,r),b(0,1.22,-.1,1.6,.4,1.98,"#2e3f56",.01,r),pe(3.4,.22,o,.935,.72,0,0,Math.PI/2,r),pe(3.4,.22,o,-.935,.72,0,0,-Math.PI/2,r),b(0,1.58,.05,.56,.18,.26,s,.012,r);const a=new ht(.32,.32,.24,12);for(const[g,v]of[[-.92,1.28],[.92,1.28],[-.92,-1.28],[.92,-1.28]]){const m=new ve(a,Ge("#262b38"));m.rotation.z=Math.PI/2,m.position.set(g,.32,v),yt(m,.015),r.add(m)}const c=Math.cos(n),l=Math.sin(n),u=(g,v)=>Gt[0]+t+g*c+v*l,f=(g,v)=>Gt[1]+e-g*l+v*c,d=[u(-1,-2.2),u(1,-2.2),u(-1,2.2),u(1,2.2)],h=[f(-1,-2.2),f(1,-2.2),f(-1,2.2),f(1,2.2)];St(Math.min(...d),Math.max(...d),Math.min(...h),Math.max(...h),{maxY:1.9})}function W3(){const t=new le;t.position.set(Gt[0],0,Gt[1]),$e.add(t),Oe(86,68,"#d8d5cd",0,.02,8,t),b(0,.25,0,74,.5,48,"#c8c6be",.03,t),b(0,3.6,0,54,6.4,28,"#f0ece0",.03,t);const e=new ve(new nt(68,9.2,42),Ge("#7fc0e3",{transparent:!0,opacity:.58}));e.position.set(0,4.9,0),t.add(e);for(const a of[-34,-20,-6,6,20,34])b(a,5.1,-21.2,.85,9.8,.85,"#e8eaee",.03,t),b(a,5.1,21.2,.85,9.8,.85,"#e8eaee",.03,t);for(const a of[{y:10.2,w:78,d:48,h:.65,col:"#e8eaee"},{y:11.4,w:62,d:44,h:.65,col:"#f2f5f8"},{y:12.6,w:42,d:38,h:.6,col:"#ffffff"}])b(0,a.y,0,a.w,a.h,a.d,a.col,.04,t),b(0,a.y-.35,0,a.w-2,.32,a.d-2,"#4c6278",.02,t);b(0,13.05,0,36,.24,38.4,"#e86c00",.02,t),b(0,9.85,21.6,78.4,.3,.5,"#32b3c2",.02,t);const n=Le({map:k3()});pe(18,3.75,n,0,7.6,21.6,0,0,t),pe(18,3.75,n,0,7.6,-21.6,0,Math.PI,t),St(Gt[0]-34.5,Gt[0]+34.5,Gt[1]-21.6,Gt[1]+21.6,{maxY:14}),b(0,5.8,-30,86,.9,8.2,"#9fa5ad",.04,t);for(const a of[-30,0,30])b(a,2.7,-30,2.6,5.4,2.6,"#b8bcc4",.03,t),St(Gt[0]+a-1.4,Gt[0]+a+1.4,Gt[1]-31.4,Gt[1]-28.6);b(0,7.8,-30,48,2.8,3.2,"#f8f7f2",.03,t),b(0,6.95,-30,48.2,.35,3.28,"#e86c00",.015,t),Oe(16,86,"#dcd6c8",0,.016,66,t),Oe(.7,74,"#e86c00",0,.022,64,t);const i=104;Oe(24,28,"#d4cfc2",-10,.02,i,t),Oe(5.6,28,"#5b6270",-16.5,.025,i,t),Oe(.4,26,"#ffd000",-13.5,.03,i,t);for(const a of[i-5.2,i+5.2])b(-11.5,1.65,a,.3,3.3,.3,"#363a45",.018,t);b(-11,3.4,i,4.4,.28,12.6,"#363a45",.025,t),b(-11,3.6,i,4.55,.24,12.8,"#ffd000",.02,t),b(-11.2,.45,i,.65,.22,5.2,"#e86c00",.015,t),St(Gt[0]-12.2,Gt[0]-10.6,Gt[1]+i-5.5,Gt[1]+i+5.5,{maxY:3.7});const o=Le({map:G3()});pe(7.6,1.65,o,-8.7,3.45,i,0,Math.PI/2,t),pe(4.4,1,o,-11,3.45,i+6.45,0,0,t),pe(4.4,1,o,-11,3.45,i-6.45,0,Math.PI,t);const s=Le({map:H3()}),r=Le({color:"#fff3a8"});for(const a of[i-7,i,i+7])V3(-16.5,a,Math.PI,t,s,r);for(const[a,c,l]of[[-22,32,1.15],[22,32,1.15],[10,88,1.1],[-24,88,1.1]])Dt(Gt[0]+a,Gt[1]+c,l)}const X3={id:"kaohsiung-hsr",name:"高雄高鐵站（左營站）與計程車等待區",category:"landmark",interactive:!0,position:Gt,replacesOsmIds:[111991261],cameraView:{pos:[-3040,22,25150],target:[-3e3,6,25040]},build:W3,interactions:[{id:"kaohsiung-hsr-taxi",label:"計程車等待區（前往屏東科技大學）",position:z3,radius:8.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"高雄高鐵站（左營）｜站前計程車等待區",text:"台灣小黃排班車隊已就緒！可直接搭乘計程車經國道與屏鵝公路前往國立屏東科技大學：",choices:[{label:"國立屏東科技大學（校門口）",sub:"屏東縣內埔鄉學府路 1 號｜國家公園大學・靜思湖",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{e==null||e(),n==null||n(2982,32024,{transitionLabel:"搭乘計程車｜高雄高鐵站 ➔ 國立屏東科技大學"})}}],autoOpenUrl:!1})}},{id:"kaohsiung-hsr-rail",label:"搭乘台灣高鐵北上（台北／台中）",position:B3,radius:9,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"台灣高鐵｜左營站（高雄高鐵站）",text:"歡迎來到高雄高鐵站！請選擇搭乘 700T 高鐵列車北上直達的車站：",choices:[{label:"台北車站（台灣高鐵北上直達）",sub:"直達台北車站四鐵共構大廳（BL12 / R10）",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{e==null||e(),n==null||n(-1765.2,-739,{transitionLabel:"搭乘台灣高鐵｜高雄高鐵站 ➔ 台北車站"})}},{label:"高鐵台中站（烏日站）",sub:"中停台中烏日站，可轉乘計程車前往東海大學",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{e==null||e(),n==null||n(-3007,15915,{transitionLabel:"搭乘台灣高鐵｜高雄高鐵站 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:t,z:e})=>Math.hypot(t-Gt[0],e-Gt[1])<=95?"高雄・高鐵左營站":null}]},$3=Object.freeze(Object.defineProperty({__proto__:null,default:X3},Symbol.toStringTag,{value:"Module"})),Vt=[-4545.2,8462.8],po=19;function Y3(){return Re(256,256,(e,n,i)=>{e.fillStyle="#d9a036",e.fillRect(0,0,n,i);const o=4,s=4,r=n/o,a=i/s,c=["#e8b84a","#d9a036","#eec359","#d2972f"];for(let l=-1;l<=s;l++)for(let u=-1;u<=o;u++){const f=(u+.5)*r,d=(l+.5)*a;e.fillStyle=c[Math.abs(l*3+u*5)%c.length],e.beginPath(),e.moveTo(f,d-a*.5),e.lineTo(f+r*.5,d),e.lineTo(f,d+a*.5),e.lineTo(f-r*.5,d),e.closePath(),e.fill(),e.strokeStyle="#b47b20",e.lineWidth=3,e.stroke()}},[5,9])}function q3(){return Re(640,224,(t,e,n)=>{t.fillStyle="#efe9dc",t.fillRect(0,0,e,n),t.fillStyle="#d9a036",t.fillRect(0,0,e,16),t.fillRect(0,n-16,e,16),t.strokeStyle="#2a2c4a",t.lineWidth=6,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#232a4d",t.font='900 44px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("東海大學・路思義教堂",e/2,86),t.fillStyle="#8b6331",t.font='900 28px "M PLUS Rounded 1c", sans-serif',t.fillText("LUCE MEMORIAL CHAPEL",e/2,148)})}function Z3(){return Re(256,256,(t,e,n)=>{t.fillStyle="#ffd000",t.fillRect(0,0,e,n),t.fillStyle="#232a4d",t.fillRect(0,0,e,78),t.strokeStyle="#2a2c4a",t.lineWidth=8,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#ffd000",t.font='900 48px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",e/2,42),t.fillStyle="#232a4d",t.font='900 32px "Noto Sans TC", sans-serif',t.fillText("計程車招呼站",e/2,134),t.font='700 22px "Noto Sans TC", sans-serif',t.fillText("東海大學・路思義教堂",e/2,194)})}function j3(){return Re(256,128,(t,e,n)=>{t.fillStyle="#ffd000",t.fillRect(0,0,e,n);const i=16;for(let o=0;o<e;o+=i)for(let s=0;s<2;s++)t.fillStyle=(o/i+s)%2===0?"#232a4d":"#fff7d6",t.fillRect(o,76+s*i,i,i);t.fillStyle="#232a4d",t.font='900 38px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",e/2,40)})}function K3(){return Re(192,96,(t,e,n)=>{t.fillStyle="#fff5b8",t.fillRect(0,0,e,n),t.strokeStyle="#2a2c4a",t.lineWidth=8,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#232a4d",t.font='900 48px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",e/2,n/2+2)})}function J3(t,e){const n=t.getAttribute("position"),i=t.getAttribute("normal"),o=new Map,s=l=>`${Math.round(n.getX(l)*1e3)},${Math.round(n.getY(l)*1e3)},${Math.round(n.getZ(l)*1e3)}`;for(let l=0;l<n.count;l++){const u=s(l);let f=o.get(u);f||(f=new F,o.set(u,f)),f.x+=i.getX(l),f.y+=i.getY(l),f.z+=i.getZ(l)}for(const l of o.values())l.lengthSq()>1e-8&&l.normalize();const r=t.clone(),a=r.getAttribute("position");for(let l=0;l<a.count;l++){const u=o.get(s(l));a.setXYZ(l,a.getX(l)+u.x*e,a.getY(l)+u.y*e,a.getZ(l)+u.z*e)}a.needsUpdate=!0;const c=new ve(r,mr);return c.castShadow=!1,c.receiveShadow=!1,c}function Q3(t,e){function o(u,f,d){const h=u*(Math.PI/2),g=Math.pow(1-f,1.38),v=.92-.64*f,m=.78-.52*f,p=.34+6.56*g,y=.42+6.78*g,S=v+(p-v)*Math.pow(Math.sin(h),.88),_=m+(y-m)*Math.pow(Math.cos(h),.88),R=f*po;if(!d)return[t*S,R,e*_];const w=.58-.24*f,T=Math.hypot(S,_)||1,C=Math.max(v*.86,S-S/T*w),M=Math.max(m*.86,_-_/T*w);return[t*C,R,e*M]}const s=[],r=[];function a(u,f,d,h,g,v){t*e<0?(s.push(...u,...d,...f),r.push(...h,...v,...g)):(s.push(...u,...f,...d),r.push(...h,...g,...v))}function c(u,f,d,h,g,v,m,p){a(u,f,d,g,v,m),a(u,d,h,g,m,p)}for(let u=0;u<12;u++){const f=u/12,d=(u+1)/12;for(let h=0;h<10;h++){const g=h/10,v=(h+1)/10,m=o(g,f,!1),p=o(v,f,!1),y=o(v,d,!1),S=o(g,d,!1);c(m,p,y,S,[g,f],[v,f],[v,d],[g,d]);const _=o(g,f,!0),R=o(v,f,!0),w=o(v,d,!0),T=o(g,d,!0);c(_,T,w,R,[g,f],[g,d],[v,d],[v,f])}}for(let u=0;u<10;u++){const f=u/10,d=(u+1)/10;c(o(f,0,!0),o(d,0,!0),o(d,0,!1),o(f,0,!1),[f,0],[d,0],[d,.05],[f,.05]),c(o(f,1,!1),o(d,1,!1),o(d,1,!0),o(f,1,!0),[f,.95],[d,.95],[d,1],[f,1])}for(let u=0;u<12;u++){const f=u/12,d=(u+1)/12;c(o(0,f,!0),o(0,f,!1),o(0,d,!1),o(0,d,!0),[0,f],[.05,f],[.05,d],[0,d]),c(o(1,f,!1),o(1,f,!0),o(1,d,!0),o(1,d,!1),[.95,f],[1,f],[1,d],[.95,d])}const l=new pt;return l.setAttribute("position",new je(s,3)),l.setAttribute("uv",new je(r,2)),l.computeVertexNormals(),l}function ew(t){const e=Ge("#9ed9f0",{transparent:!0,opacity:.72}),n=Ge("#3f3a36");for(const o of[-1,1]){const s=new le;t.add(s);const r=7;for(let a=0;a<r;a++){const c=a/r,l=(a+1)/r,u=(c+l)*.5,f=u*po,d=Math.pow(1-u,1.38),h=o*(.36+6.45*d),g=2*(.92-.64*u),v=po/r+.35,m=new ve(new nt(g,v,.14),e);if(m.position.set(0,f,h),m.rotation.x=o*.34,s.add(m),a>0){const p=new ve(new nt(g+.08,.12,.22),n);p.position.set(0,c*po,o*(.36+6.45*Math.pow(1-c,1.38))),s.add(p)}}for(const a of[-.46,.46])b(a,1.65,o*6.8,.14,3.3,.18,n,.01,s);b(0,3.25,o*6.65,1.8,.18,.22,n,.01,s)}for(const o of[-1,1]){const s=new le;t.add(s);const r=7;for(let a=0;a<r;a++){const c=a/r,l=(a+1)/r,u=(c+l)*.5,f=u*po,d=Math.pow(1-u,1.38),h=o*(.32+6.25*d),g=2*(.78-.52*u),v=po/r+.35,m=new ve(new nt(.14,v,g),e);if(m.position.set(h,f,0),m.rotation.z=-o*.32,s.add(m),a>0){const p=new ve(new nt(.22,.12,g+.08),n);p.position.set(o*(.32+6.25*Math.pow(1-c,1.38)),c*po,0),s.add(p)}}}const i=new ve(new nt(.95,.45,.95),e);i.position.set(0,po-.1,0),t.add(i)}function tw(t){const e="#9c7138";b(0,19.05,0,.62,.36,.62,"#7d5a2b",.02,t),b(0,20.25,0,.18,2.3,.18,e,.02,t),b(0,20.5,0,1.55,.18,.18,e,.02,t)}function nw(t){Oe(9,7.6,"#5b6270",27.2+1,.022,-10.8,t),Oe(8.2,.22,"#ffd000",27.2+1,.026,-10.8-3.4,t),Oe(8.2,.22,"#ffd000",27.2+1,.026,-10.8+3.4,t);const i=27.2-2,o=-10.8-2.2;b(i,.15,o,.65,.3,.65,"#b9b8b2",.015,t),b(i,1.4,o,.12,2.4,.12,"#4a5261",.012,t),b(i,2.45,o,.96,.96,.1,"#ffd000",.015,t);const s=Le({map:Z3()});pe(.92,.92,s,i,2.45,o+.06,0,0,t),pe(.92,.92,s,i,2.45,o-.06,0,Math.PI,t),Mn(Vt[0]+i,Vt[1]+o,.35);const r=27.2+2.7,a=-10.8+.2,c=new le;c.position.set(r,0,a),t.add(c);const l=new ht(.34,.34,.26,12);for(const[h,g]of[[-.92,-1.3],[.92,-1.3],[-.92,1.3],[.92,1.3]]){const v=new ve(l,Ge("#2e3244"));v.rotation.z=Math.PI/2,v.position.set(h,.34,g),v.castShadow=!0,yt(v,.012),c.add(v);const m=new ve(new ht(.18,.18,.28,10),Ge("#d8dce2"));m.rotation.z=Math.PI/2,m.position.set(h,.34,g),c.add(m)}b(0,.62,0,1.88,.66,4.3,"#ffd000",.02,c),b(0,1.18,.15,1.58,.56,2.25,"#ffd000",.02,c);const u=Le({map:j3()});pe(2.3,.58,u,.96,.65,.05,0,Math.PI/2,c),pe(2.3,.58,u,-.96,.65,.05,0,-Math.PI/2,c);const f=Ge("#9ed9f0");b(0,1.16,.15,1.62,.42,1.85,f,.01,c),pe(1.38,.42,f,0,1.16,-.99,0,Math.PI,c),pe(1.38,.42,f,0,1.16,1.29,0,0,c),b(0,1.58,.15,.72,.26,.32,"#fff5b8",.012,c);const d=Le({map:K3()});pe(.68,.24,d,0,1.58,.32,0,0,c),pe(.68,.24,d,0,1.58,-.02,0,Math.PI,c),b(-.62,.64,-2.16,.32,.16,.06,"#fff7cc",0,c),b(.62,.64,-2.16,.32,.16,.06,"#fff7cc",0,c),b(-.62,.66,2.16,.34,.16,.06,"#e63946",0,c),b(.62,.66,2.16,.34,.16,.06,"#e63946",0,c),St(Vt[0]+r-1.05,Vt[0]+r+1.05,Vt[1]+a-2.25,Vt[1]+a+2.25,{maxY:2})}function iw(){const t=new le;t.position.set(Vt[0],0,Vt[1]),$e.add(t),Oe(34,34,"#7bc058",0,.018,0,t),Oe(16.2,16.4,"#dcd5c6",0,.024,0,t),Oe(4.4,12.6,"#d6cebe",0,.026,-13.2,t),Oe(12,2,"#c8c0b0",18,.022,-10.8,t),b(0,.14,0,14.4,.28,14.8,"#ccc4b4",.02,t);const e=new It({map:Y3(),gradientMap:zt});for(const[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const a=Q3(s,r),c=new ve(a,e);c.castShadow=!0,c.receiveShadow=!0,c.add(J3(a,.03)),t.add(c)}ew(t),tw(t);const n=-4.6,i=-14.2;b(n,.2,i,3.3,.4,.85,"#b8b0a2",.02,t),b(n,1,i,3,1.2,.42,"#e6dfd0",.02,t);const o=Le({map:q3()});pe(2.9,1.02,o,n,1,i+.23,0,0,t),pe(2.9,1.02,o,n,1,i-.23,0,Math.PI,t),St(Vt[0]+n-1.65,Vt[0]+n+1.65,Vt[1]+i-.5,Vt[1]+i+.5,{maxY:1.8});for(const[s,r,a]of[[-13.5,-13,1.2],[13.5,-13,1.15],[-14.2,-1.5,1.3],[14.2,1.5,1.25],[-13,13,1.2],[13,13,1.3]])Dt(Vt[0]+s,Vt[1]+r,a);nw(t),St(Vt[0]-7,Vt[0]+7,Vt[1]-7,Vt[1]+7,{maxY:20.5})}const ow={id:"luce-chapel",name:"東海大學・路思義教堂",category:"landmark",interactive:!0,position:Vt,replacesOsmIds:[227101621],cameraView:{pos:[-4520,15,8425],target:[-4545.2,7.5,8462.8]},build:iw,interactions:[{id:"luce-chapel-guide",label:"東海大學・路思義教堂導覽",position:[-4545.2,8445],radius:7.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"東海大學｜路思義教堂（Luce Memorial Chapel）",text:`由建築大師貝聿銘與陳其寬於 1963 年設計建造的國定古蹟，是台灣現代主義建築最具代表性的地標之一！

四片金黃琉璃菱形面磚雙曲拋物面薄殼向上收束至 19 公尺高的頂脊，彼此以四道高挑天窗玻璃採光肋隔開，頂端豎立青銅十字架，前方即是開闊的文理大道與路思義草坪。`,choices:[{label:"前往東海大學・台灣大道校門",sub:"校園巡禮｜漫步文理大道與東海校門廣場",badge:"校門",badgeColor:"#2f6f4f",onSelect:()=>{e(),n(-4336,8095,{transitionLabel:"校園巡禮｜前往東海大學校門"})}},{label:"搭計程車返回高鐵台中站",sub:"由教堂旁計程車招呼站出發，直達高鐵台中站轉乘台灣高鐵",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{e(),n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}},{id:"tunghai-taxi-return",label:"搭計程車返回高鐵台中站",position:[-4518,8452],radius:6,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"東海大學｜計程車招呼站",text:`位於路思義教堂草坪東側的校園計程車招呼站。
可由此搭乘台灣小黃計程車沿台74線／台灣大道返回臺中烏日「高鐵台中站」，再轉乘高鐵北上台北車站。`,choices:[{label:"搭計程車返回高鐵台中站",sub:"直達高鐵台中站排班乘車區（[-3007, 15915]）",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{e(),n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:t,z:e})=>Math.hypot(t-Vt[0],e-Vt[1])<=26?"東海大學・路思義教堂":null}]},sw=Object.freeze(Object.defineProperty({__proto__:null,default:ow},Symbol.toStringTag,{value:"Module"})),Xi=[4162.3,4848.4],Ju=Math.atan2(4347.7-Xi[0],4977.8-Xi[1]),C0=[],Cd=-4,pc=98,rw=pc-Cd;function aw(){return Re(512,128,(t,e,n)=>{t.fillStyle="#253142",t.fillRect(0,0,e,n),t.fillStyle="#2fc4ae",t.fillRect(0,0,18,n),t.strokeStyle="#eef4f8",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#ffffff",t.font='900 38px "Noto Sans TC", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("貓空纜車 動物園站",38,48),t.fillStyle="#7ee8f0",t.font='900 24px "M PLUS Rounded 1c", sans-serif',t.fillText("MAOKONG GONDOLA  ・  ZOO STATION",40,94)})}function lw(t){const e=Math.max(0,Math.min(1,(t-4)/(pc-4))),n=Math.sin(e*Math.PI)*-1.4;return 11.2+e*11.8+n}function $p(t,e,n,i,o,s){const r=i-e,a=o-n,c=Math.hypot(r,a),l=new ht(.06,.06,c,6),u=new ve(l,Le({color:"#2a2c4a"}));u.position.set(t,(n+o)/2,(e+i)/2),u.rotation.x=Math.atan2(r,a),s.add(u)}function Yp(t,e,n){const i=new le;i.position.set(0,0,t),n.add(i),b(0,.5,0,3.8,1,3.2,"#b9b6ae",.02,i);for(const o of[-1,1])b(o,e/2,0,.5,e,.55,"#596373",.02,i);for(let o=3.5;o<e-1.5;o+=3.6)b(0,o,0,2,.28,.34,"#6e7785",.015,i);b(0,e-.3,0,6.2,.55,.9,"#4a5261",.02,i);for(const o of[-2.4,2.4]){const s=new ve(new ht(.65,.65,.25,14),Ge("#ffb627"));s.rotation.z=Math.PI/2,s.position.set(o,e+.12,0),yt(s,.015),i.add(s)}}function cw(t){const e=new le;b(0,1.25,0,.14,2.1,.14,"#3a424e",.01,e),b(0,2.28,0,.36,.22,.36,"#ffb627",.01,e),b(0,.52,0,1.65,.18,1.55,t?"#2fc4ae":"#f7f5ee",.015,e),b(0,-1.05,0,1.72,.24,1.62,t?"#7ee8f0":"#f3efe6",.015,e),b(0,-.82,0,1.74,.2,1.64,t?"#00a3c4":"#2fc4ae",.01,e);for(const[i,o]of[[-.72,-.68],[.72,-.68],[-.72,.68],[.72,.68]])b(i,-.25,o,.12,1.38,.12,"#3a424e",0,e);const n=new ve(new nt(1.56,1.15,1.46),Ge(t?"#b3f5fa":"#9ed9f0",{transparent:!0,opacity:t?.45:.62}));return n.position.set(0,-.22,0),yt(n,.015),e.add(n),e}function uw(){C0.length=0;const t=new le;t.position.set(Xi[0],0,Xi[1]),t.rotation.y=Ju,$e.add(t),Oe(22,24,"#dad5c8",0,.02,-2,t),b(0,.35,0,15.6,.7,19.6,"#c4c0b6",.02,t),b(0,2.2,-1.5,13.6,3.8,15.2,"#e8e4da",.02,t),b(0,.5,-10.5,8.2,.9,3.2,"#b9b5ab",.015,t);for(const u of[-6.9,0,6.9])for(const f of[-9,-3,3,9])b(u,7.6,f,.45,14.8,.45,"#4a5261",.02,t);for(const u of[4.2,8.2,11.8])b(0,u,0,14.4,.38,18.6,"#5c6676",.02,t);const e=new ve(new nt(13.5,8.2,17.6),Ge("#88c8e8",{transparent:!0,opacity:.64}));e.position.set(0,8.2,0),e.castShadow=!0,yt(e,.03),t.add(e),b(0,10.6,.8,11.4,1.1,14.5,"#d5d9e0",.015,t);const n=new ve(new nt(16.4,.46,20.8),Ge("#4a5261"));n.position.set(0,14.4,0),n.rotation.x=-.08,n.castShadow=!0,yt(n,.03),t.add(n);const i=Le({map:aw()});pe(10.6,2.6,i,0,5.1,-9.35,0,Math.PI,t),pe(11.4,2.8,i,7.25,12.6,0,0,Math.PI/2,t),pe(11.4,2.8,i,-7.25,12.6,0,0,-Math.PI/2,t),Yp(34,15.2,t),Yp(pc,23,t);for(const u of[-2.4,2.4])$p(u,Cd,11.2,34,15.2,t),$p(u,34,15.2,pc,23,t);for(let u=0;u<8;u++){const f=u<4?1:-1,d=u%2===1,h=cw(d);h.position.x=f>0?2.4:-2.4,t.add(h),C0.push({mesh:h,dir:f,phase:u%4/4})}const o=Math.cos(Ju),s=Math.sin(Ju),r=(u,f)=>Xi[0]+u*o+f*s,a=(u,f)=>Xi[1]-u*s+f*o,c=[r(-7.8,-9.8),r(7.8,-9.8),r(-7.8,9.8),r(7.8,9.8)],l=[a(-7.8,-9.8),a(7.8,-9.8),a(-7.8,9.8),a(7.8,9.8)];St(Math.min(...c),Math.max(...c),Math.min(...l),Math.max(...l),{maxY:14.5})}function fw(t){for(const e of C0){e.phase=(e.phase+e.dir*t*.045+1)%1;const n=Cd+e.phase*rw,i=n<=4?11.2:lw(n);e.mesh.position.z=n,e.mesh.position.y=i-2.3}}const dw={id:"maokong-gondola",name:"貓空纜車動物園站",category:"landmark",interactive:!0,position:Xi,replacesOsmIds:[371323778],cameraView:{pos:[4138,15.5,4820],target:[4172,8.5,4856]},build:uw,update:fw,interactions:[{id:"gondola-ride",label:"貓空纜車動物園站乘車資訊",position:[4147,4838],radius:6.2,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"貓空纜車｜動物園站（起點站）",text:`全台最具代表性的高空觀光纜車系統，全長 4.03 公里，依序連接「動物園站 → 動物園南站 → 指南宮站 → 貓空站」。
採用現代鋼構桁架與玻璃帷幕車站設計，高空鋼索上交替行駛一般車廂與透明強化玻璃地板的「貓纜之眼」水晶車廂！`,choices:[{label:"前往臺北市立動物園大門",sub:"參觀《重返伊甸園》壁畫、大貓熊與長頸鹿迎賓廣場",badge:"動物園",badgeColor:"#5a7f61",onSelect:()=>{e(),n(4636,4541,{transitionLabel:"前往｜臺北市立動物園大門"})}},{label:"前往捷運動物園站（BR01）",sub:"搭台北捷運前往台北車站、政治大學或大安區",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{e(),n(4534.1,4570.4,{transitionLabel:"前往｜捷運動物園站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:t,z:e})=>Math.hypot(t-Xi[0],e-Xi[1])<=18?"貓空纜車・動物園站":null}]},hw=Object.freeze(Object.defineProperty({__proto__:null,default:dw},Symbol.toStringTag,{value:"Module"})),Ko=[5052,5822],xo=.45,mc=[5033,5778],pw=[{x:4981,z:5712,w:19,d:19,rot:xo},{x:5021,z:5745,w:11,d:14,rot:xo},{x:5029,z:5731,w:11,d:15,rot:xo},{x:5037,z:5744,w:26,d:32,rot:xo}];function qp(t="THE AFFILIATED HIGH SCHOOL OF NCCU"){return Re(512,136,(e,n,i)=>{e.fillStyle="#ece8dd",e.fillRect(0,0,n,i),e.fillStyle="#1f3c8f",e.fillRect(0,0,n,14),e.fillRect(0,i-14,n,14),e.strokeStyle="#2a2c4a",e.lineWidth=4,e.strokeRect(4,4,n-8,i-8),e.fillStyle="#1f3c8f",e.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',e.textAlign="center",e.textBaseline="middle",e.fillText("國立政大附中",n/2,52),e.fillStyle="#3b2c20",e.font='900 19px "M PLUS Rounded 1c", sans-serif',e.fillText(t,n/2,100)})}function mw(){return Re(256,320,(t,e,n)=>{t.fillStyle="#346d5f",t.fillRect(0,0,e,n),t.fillStyle="#bc6146",t.fillRect(16,16,e-32,n-32),t.strokeStyle="#f8f8f0",t.lineWidth=3,t.strokeRect(16,16,e-32,n-32),t.beginPath(),t.moveTo(16,n/2),t.lineTo(e-16,n/2),t.stroke(),t.beginPath(),t.arc(e/2,n/2,26,0,Math.PI*2),t.stroke()})}function Zp(t,e,n,i,o,s,r){const a=Math.cos(n),c=Math.sin(n);return[[-s,-r],[s,-r],[s,r],[-s,r]].map(([l,u])=>{const f=i+l,d=o+u;return[t+f*a+d*c,e-f*c+d*a]})}function gw(){const t=new le;$e.add(t);const e=new le;e.position.set(Ko[0],0,Ko[1]),e.rotation.y=xo,t.add(e),Oe(18,10,"#dcd4c4",0,.02,0,e);for(const r of[-5,5])b(r,2.2,0,1.2,4.4,1.2,"#9c9e99",.025,e),b(r,4.55,0,1.4,.35,1.4,"#c77563",.02,e),kt(Zp(Ko[0],Ko[1],xo,r,0,.68,.68));b(0,4.2,0,11.2,.55,.9,"#a57a4f",.02,e);const n=qp();b(-7.8,1.35,.2,4.2,2.7,.65,"#ece6d8",.025,e),pe(3.8,1,Le({map:n}),-7.8,1.45,.58,0,0,e),pe(3.8,1,Le({map:n}),-7.8,1.45,-.18,0,Math.PI,e),kt(Zp(Ko[0],Ko[1],xo,-7.8,.2,2.15,.42));const i=new le;i.position.set(mc[0],20.5,mc[1]),i.rotation.y=xo,t.add(i),b(0,1.1,0,14.2,2.2,.75,"#ece8dd",.02,i);const o=qp("文山區・政大一街 353 號");pe(13.6,2,Le({map:o}),0,1.1,.42,0,0,i),pe(13.6,2,Le({map:o}),0,1.1,-.42,0,Math.PI,i);const s=mw();for(const r of pw){const a=new le;a.position.set(r.x,.03,r.z),a.rotation.y=r.rot,t.add(a),pe(r.w,r.d,Le({map:s}),0,0,0,-Math.PI/2,0,a)}Dt(5044,5816,1.1),Dt(5060,5824,1.15)}const vw={id:"nccu-ahs",name:"國立政大附中",category:"landmark",interactive:!0,position:Ko,cameraView:{pos:[5074,14,5852],target:[5046,5,5810]},build:gw,interactions:[{id:"nccu-ahs-info",label:"查看政大附中校園導覽",position:[5050,5830],radius:4.2,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"國立政治大學附屬高級中學（政大附中）",text:"位於臺北市文山區政大一街 353 號的山坡開放校園，以「沒有圍牆與制服」的生態綠建築與開放式籃球場群聞名，沿政大一街下坡即可前往清溪綠地或政大正門。",choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"沿政大一街下坡前往親水步道與百年老朴樹",badge:"綠地",badgeColor:"#365842",onSelect:()=>{e==null||e(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往國立政治大學正門",sub:"下山經指南路二段返回四維道校門",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{e==null||e(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學正門"})}}],autoOpenUrl:!1})}}],zones:[{priority:74,test:({x:t,z:e})=>Math.hypot(t-mc[0],e-mc[1])<=125?"文山區・政大附中":null}]},yw=Object.freeze(Object.defineProperty({__proto__:null,default:vw},Symbol.toStringTag,{value:"Module"})),$i=[4129,5806],pa=-.213;function jp(t,e,n="#b86d57"){return Re(512,144,(i,o,s)=>{i.fillStyle="#ece6d8",i.fillRect(0,0,o,s),i.fillStyle=n,i.fillRect(0,0,o,14),i.fillRect(0,s-14,o,14),i.strokeStyle="#2a2c4a",i.lineWidth=5,i.strokeRect(4,4,o-8,s-8),i.fillStyle="#232a4d",i.font='900 46px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(t,o/2,54),i.fillStyle="#5c493e",i.font='900 22px "M PLUS Rounded 1c", sans-serif',i.fillText(e,o/2,106)})}function _w(t,e,n,i){const o=Math.cos(pa),s=Math.sin(pa),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[$i[0]+(t+l)*o+(e+u)*s,$i[1]-(t+l)*s+(e+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function Qu(t,e,n,i){const{pts:o,bbox:s}=_w(t,e,n/2,i/2);kt(o,s)}function Sw(){const t=new le;t.position.set($i[0],0,$i[1]),t.rotation.y=pa,$e.add(t),Oe(36,16,"#dcd4c4",0,.018,2,t),Oe(12.2,22,"#626a78",0,.022,4,t),Oe(1,18,"#c7bfb0",-5.6,.025,4,t),Oe(1,18,"#c7bfb0",5.6,.025,4,t);const e=Le({map:jp("國立政治大學","NATIONAL CHENGCHI UNIVERSITY")}),n=Le({map:jp("親 愛 精 誠","NCCU ・ SINCE 1927","#232a4d")});for(const c of[-1,1]){const l=c*6.4;b(l,1.85,0,1.35,3.7,1.35,"#dfd6c5",.03,t),b(l,3.85,0,1.55,.35,1.55,"#b86d57",.02,t),Qu(l,0,1.45,1.45);const u=c*12.6;b(u,1.1,0,10.8,2.2,.85,"#dfd6c5",.03,t),b(u,2.28,0,11.1,.24,1.05,"#b86d57",.02,t),b(u,.45,-1.15,9.6,.9,1.2,"#4f8c54",.02,t),Qu(u,0,10.8,1.05)}pe(5.8,1.62,e,12.6,1.2,-.45,0,Math.PI,t),pe(5.8,1.62,e,12.6,1.2,.45,0,0,t),pe(5.2,1.46,n,-12.6,1.2,-.45,0,Math.PI,t),pe(5.2,1.46,n,-12.6,1.2,.45,0,0,t);const i=-11.5,o=5.2;b(i,1.55,o,5.8,3.1,4.4,"#ece6d8",.03,t),b(i,3.25,o-.3,6.8,.34,5.4,"#b86d57",.025,t);const s=new ve(new nt(5.1,1.3,4.52),Ge("#8bc7e8",{transparent:!0,opacity:.72}));s.position.set(i,1.85,o),yt(s,.015),t.add(s),Qu(i,o,5.9,4.5);const r=Math.cos(pa),a=Math.sin(pa);for(const[c,l,u]of[[-16.8,-2.8,1.15],[16.8,-2.8,1.15],[-8.5,11.2,1.2],[8.5,11.2,1.2]])Dt($i[0]+c*r+l*a,$i[1]-c*a+l*r,u)}const bw={id:"nccu-gate",name:"國立政治大學正門（四維道入口）",category:"landmark",interactive:!0,position:$i,replacesOsmIds:[1435674034],cameraView:{pos:[4124,9.5,5776],target:[4130,3.5,5808]},build:Sw,interactions:[{id:"nccu-gate-guide",label:"國立政治大學正門導覽",position:[4134,5802],radius:7.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"國立政治大學｜指南路正門・四維道入口",text:`政大正門位於文山區指南路二段 64 號，採開放融入社區的設計語彙：暖石紅陶校門矮牆與「親愛精誠」銘牌後方，是筆直延伸的四維道中軸，直通歷史建築「果夫樓」、「志希樓」與校園社交核心「羅馬廣場」。

沿指南路與環山道向南可抵達政大操場與體育館，向東南走則可造訪北政國中、政大實小與清溪綠地。`,choices:[{label:"前往清溪綠地（小坑溪親水文學步道）",sub:"賞溪聽泉、探訪百年老朴樹與百年石板土地公廟",badge:"綠地",badgeColor:"#365842",onSelect:()=>{e==null||e(),n==null||n(4836,6085,{transitionLabel:"前往｜文山區・清溪綠地"})}},{label:"前往北政國中・政大實小生活圈",sub:"探索指南路三段學區街道與兩校校門",badge:"學區",badgeColor:"#2f6f4f",onSelect:()=>{e==null||e(),n==null||n(4526,6134,{transitionLabel:"前往｜北政國中・政大實小"})}},{label:"前往政大操場・體育館",sub:"景美溪畔 400m 田徑場、體育館、網球場與河堤球場",badge:"運動",badgeColor:"#c85038",onSelect:()=>{e==null||e(),n==null||n(4026,6008,{transitionLabel:"前往｜政大操場・體育館"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:t,z:e})=>Math.hypot(t-$i[0],e-$i[1])<=24?"政治大學・四維道正門":null}]},xw=Object.freeze(Object.defineProperty({__proto__:null,default:bw},Symbol.toStringTag,{value:"Module"})),ma=[3976.5,6017.2],ga=.436,Mw=[[4023.1,6001.7],[4016.5,5988.2],[4027.9,5982.6],[4034.5,5996.2]],Jr=[[3924.5,6041],[3910.4,6047.4],[3902.7,6030.3],[3858.8,6050],[3866.9,6068.1],[3858.2,6072],[3880.5,6121.7],[3889,6117.8],[3896.4,6134.4],[3919,6124.3],[3940.4,6114.7],[3933,6098.2],[3947.3,6091.8],[3936,6066.7]];function ww(){return Re(512,896,(t,e,n)=>{t.fillStyle="#7cb356",t.fillRect(0,0,e,n);const i=24,o=24,s=e-i*2,r=n-o*2,a=s/2,c=h=>{const g=i+h,v=o+h,m=s-h*2,p=r-h*2,y=Math.max(8,a-h);t.beginPath(),t.arc(g+y,v+y,y,Math.PI,0),t.lineTo(g+m,v+p-y),t.arc(g+y,v+p-y,y,0,Math.PI),t.closePath()};t.fillStyle="#b55240",c(0),t.fill(),t.strokeStyle="rgba(255,255,255,0.72)",t.lineWidth=2;for(let h=1;h<=7;h++)c(h*10),t.stroke();t.save(),c(84),t.fillStyle="#5fa34b",t.fill(),t.clip(),t.fillStyle="#6ab252";for(let h=100;h<n-100;h+=44)t.fillRect(0,h,e,22);t.restore(),t.strokeStyle="#f8f8f2",t.lineWidth=3;const l=128,u=190,f=e-l*2,d=n-u*2;t.strokeRect(l,u,f,d),t.beginPath(),t.moveTo(l,n/2),t.lineTo(l+f,n/2),t.stroke(),t.beginPath(),t.arc(e/2,n/2,46,0,Math.PI*2),t.stroke(),t.strokeRect(e/2-68,u,136,56),t.strokeRect(e/2-68,u+d-56,136,56)})}function Tw(){return Re(512,512,(t,e,n)=>{t.fillStyle="#356c54",t.fillRect(0,0,e,n);const i=2,o=2,s=28,r=(e-s*3)/i,a=(n-s*3)/o;for(let c=0;c<o;c++)for(let l=0;l<i;l++){const u=s+l*(r+s),f=s+c*(a+s);t.fillStyle="#2f5a7a",t.fillRect(u,f,r,a),t.strokeStyle="#f5f6ee",t.lineWidth=3,t.strokeRect(u,f,r,a),t.beginPath(),t.moveTo(u,f+a/2),t.lineTo(u+r,f+a/2),t.moveTo(u+r*.14,f),t.lineTo(u+r*.14,f+a),t.moveTo(u+r*.86,f),t.lineTo(u+r*.86,f+a),t.stroke()}})}function Ew(){return Re(512,512,(t,e,n)=>{t.fillStyle="#62a44c",t.fillRect(0,0,e,n),t.fillStyle="#c78858",t.beginPath(),t.moveTo(96,n-96),t.lineTo(290,n-96),t.arc(96,n-96,194,0,-Math.PI/2,!0),t.closePath(),t.fill(),t.fillStyle="#5a9c46",t.save(),t.translate(185,n-185),t.rotate(-Math.PI/4),t.fillRect(-58,-58,116,116),t.restore(),t.fillStyle="#b97748",t.beginPath(),t.arc(185,n-185,16,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(96,n-96,26,0,Math.PI*2),t.fill(),t.strokeStyle="#f7f7f0",t.lineWidth=4,t.beginPath(),t.moveTo(96,n-96),t.lineTo(e-24,n-96),t.moveTo(96,n-96),t.lineTo(96,24),t.stroke()})}function Aw(){return Re(512,320,(t,e,n)=>{t.fillStyle="#2d6d68",t.fillRect(0,0,e,n),t.fillStyle="#b85c42",t.fillRect(24,24,e-48,n-48),t.strokeStyle="#f7f7f2",t.lineWidth=4,t.strokeRect(24,24,e-48,n-48),t.beginPath(),t.moveTo(e/2,24),t.lineTo(e/2,n-24),t.stroke(),t.beginPath(),t.arc(e/2,n/2,36,0,Math.PI*2),t.stroke(),t.strokeRect(24,n/2-38,72,76),t.strokeRect(e-96,n/2-38,72,76)})}function X2(t,e,n="#20427a"){return Re(512,128,(i,o,s)=>{i.fillStyle="#f4efe2",i.fillRect(0,0,o,s),i.fillStyle=n,i.fillRect(0,0,o,14),i.fillRect(0,s-14,o,14),i.strokeStyle="#2a2c4a",i.lineWidth=4,i.strokeRect(4,4,o-8,s-8),i.fillStyle=n,i.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(t,o/2,48),i.fillStyle="#4e463e",i.font='700 20px "M PLUS Rounded 1c", sans-serif',i.fillText(e,o/2,96)})}function Cw(t){let e=0,n=0;for(const[f,d]of Jr)e+=f,n+=d;const i=e/Jr.length,o=n/Jr.length,s=new Cr;Jr.forEach(([f,d],h)=>{const g=f-i,v=-(d-o);h===0?s.moveTo(g,v):s.lineTo(g,v)}),s.closePath();const r=14.5,a=new hr(s,{depth:r,bevelEnabled:!1});a.rotateX(-Math.PI/2);const c=new ve(a,Ge("#e5dfd2"));c.position.set(i,0,o),c.castShadow=!0,c.receiveShadow=!0,t.add(c),yt(c);const l=new le;l.position.set(i,r,o),l.rotation.y=ga,t.add(l),b(0,1.1,0,44,2.2,58,"#4b6982",.02,l),b(0,2.6,0,32,1.3,48,"#5f7e98",.02,l),b(0,3.8,12,16,2.2,.9,"#f4efe2",.02,l);const u=X2("國立政治大學 體育館","NCCU GYMNASIUM","#20427a");pe(15.2,2,Le({map:u}),0,3.8,12.52,0,0,l),pe(15.2,2,Le({map:u}),0,3.8,11.48,0,Math.PI,l),kt(Jr)}function Rw(t){const e=new le;e.position.set(4025.5,0,5992.2),e.rotation.y=ga,t.add(e),b(0,.7,0,12.6,1.4,15,"#d8d2c5",.02,e),b(1.4,2,0,9.6,1.4,15,"#ccc5b7",.02,e),b(2.8,3.4,0,6.8,1.8,14.8,"#e8e2d5",.02,e),b(1.8,5.2,0,9.2,.5,15.6,"#395a7a",.02,e);const n=X2("政大綜合運動場","NCCU TRACK & FIELD","#b55240");pe(11,1.35,Le({map:n}),-2.85,5.2,0,0,-Math.PI/2,e),kt(Mw)}function Pw(){const t=new le;$e.add(t);const e=new le;e.position.set(ma[0],.03,ma[1]),e.rotation.y=ga,t.add(e),pe(74,126,Le({map:ww()}),0,0,0,-Math.PI/2,0,e),Rw(t),Cw(t);const n=new le;n.position.set(4086,.03,6041),n.rotation.y=ga,t.add(n),pe(48,56,Le({map:Tw()}),0,0,0,-Math.PI/2,0,n);const i=new le;i.position.set(3806,.03,6152),t.add(i),pe(86,86,Le({map:Ew()}),0,0,0,-Math.PI/2,0,i);const o=Aw();for(const[s,r,a]of[[3815,5975,0],[3814,6014,0],[3949,6125,ga]]){const c=new le;c.position.set(s,.03,r),c.rotation.y=a,t.add(c),pe(28,16,Le({map:o}),0,0,0,-Math.PI/2,0,c)}for(const[s,r,a]of[[4035,5972,1.1],[4042,6015,1.05],[3965,6085,1.15]])Dt(s,r,a)}const Lw={id:"nccu-track-field",name:"國立政治大學操場・體育館",category:"landmark",interactive:!0,position:ma,replacesOsmIds:[194445768,223360208],cameraView:{pos:[4055,22,6048],target:[3976,3,6017]},build:Pw,interactions:[{id:"nccu-track-info",label:"查看政大操場・體育館導覽",position:[4026,6008],radius:4.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"國立政治大學｜綜合運動場・體育館園區",text:"緊鄰景美溪與環山一道的政大運動園區，涵蓋 400 公尺 8 道紅色 PU 田徑場、中央足球場、司令台、政大體育館、四維網球場及河堤棒壘／籃球場，是校隊訓練與師生傍晚慢跑的熱門地標。",choices:[{label:"前往國立政治大學正門（四維道）",sub:"返回指南路二段校門與校園中軸",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{e==null||e(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學正門"})}},{label:"前往北政國中・政大實小生活圈",sub:"沿指南路三段造訪學區街道",badge:"學區",badgeColor:"#2f6f4f",onSelect:()=>{e==null||e(),n==null||n(4526,6134,{transitionLabel:"前往｜北政國中・政大實小"})}},{label:"前往臺北市立動物園站（文湖線）",sub:"沿新光路一段／二段前往捷運站與動物園",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{e==null||e(),n==null||n(4480.76,4605.34,{transitionLabel:"前往｜動物園捷運站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:t,z:e})=>Math.hypot(t-ma[0],e-ma[1])<=95?"文山區・政大操場・體育館":null}]},Iw=Object.freeze(Object.defineProperty({__proto__:null,default:Lw},Symbol.toStringTag,{value:"Module"})),Lt=[2962,32036],Jo=[2982,32024];function Nw(){return Re(640,148,(t,e,n)=>{t.fillStyle="#24523a",t.fillRect(0,0,e,n),t.fillStyle="#f0c94a",t.fillRect(0,0,e,12),t.fillRect(0,n-12,e,12),t.strokeStyle="#ece6d8",t.lineWidth=4,t.strokeRect(6,16,e-12,n-32),t.fillStyle="#ffffff",t.font='900 42px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("國立屏東科技大學",e/2,56),t.fillStyle="#a8e6a3",t.font='900 18px "M PLUS Rounded 1c", sans-serif',t.fillText("NATIONAL PINGTUNG UNIVERSITY OF SCIENCE & TECHNOLOGY",e/2,104)})}function Dw(){return Re(360,112,(t,e,n)=>{t.fillStyle="#232a4d",t.fillRect(0,0,e,n),t.fillStyle="#ffd000",t.fillRect(0,0,e,34),t.fillStyle="#232a4d",t.font='900 20px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI STAND ・ 屏科大招呼站",e/2,17),t.fillStyle="#ffd000",t.font='900 30px "Noto Sans TC", sans-serif',t.fillText("往 高雄高鐵站（左營）",e/2,74)})}function Uw(){const t=new le;t.position.set(Lt[0],0,Lt[1]),$e.add(t),Oe(42,28,"#86c35a",0,.015,0,t),Oe(14,24,"#dcd4c4",0,.022,0,t);for(const a of[-1,1])b(a*9.2,1.4,0,6.4,2.8,1,"#ece6d8",.03,t),b(a*9.2,2.95,0,6.8,.3,1.2,"#2f6f4f",.02,t),b(a*9.2,.45,1.1,5.8,.9,1,"#4c9a47",.02,t),St(Lt[0]+a*9.2-3.3,Lt[0]+a*9.2+3.3,Lt[1]-.8,Lt[1]+1.6);const e=Le({map:Nw()});pe(5.8,1.35,e,-9.2,1.5,.56,0,0,t),pe(5.8,1.35,e,-9.2,1.5,-.56,0,Math.PI,t);for(const a of[-5.5,5.5])b(a,2.6,0,1.1,5.2,1.1,"#dfd6c5",.025,t),St(Lt[0]+a-.6,Lt[0]+a+.6,Lt[1]-.6,Lt[1]+.6);const n=new ve(new nt(7.6,.35,3.2),Ge("#2f6f4f"));n.position.set(-3.2,5.95,0),n.rotation.z=.22,yt(n,.025);const i=new ve(new nt(7.6,.35,3.2),Ge("#2f6f4f"));i.position.set(3.2,5.95,0),i.rotation.z=-.22,yt(i,.025),t.add(n,i),b(4.8,1.45,-3.4,3.2,2.9,2.8,"#ece6d8",.025,t),b(4.8,3.05,-3.4,4.2,.3,3.8,"#c77563",.02,t),St(Lt[0]+3.1,Lt[0]+6.5,Lt[1]-4.9,Lt[1]-1.9),Oe(12,8.5,"#58b4e3",-14.5,.028,-6.5,t),b(-14.5,.18,-1.8,6.2,.3,1.8,"#a57a4f",.018,t);const o=Jo[0]-Lt[0],s=Jo[1]-Lt[1];Oe(8,7,"#d4cfc2",o,.02,s,t),b(o+3.2,1.6,s,.24,3.2,.24,"#363a45",.015,t),b(o+3.2,3.25,s,3.2,.24,2.2,"#ffd000",.02,t);const r=Le({map:Dw()});pe(2.4,.75,r,o+3.2,2.7,s+1.15,0,0,t),pe(2.4,.75,r,o+3.2,2.7,s-1.15,0,Math.PI,t),b(o+4.8,.55,s,1.8,.65,4,"#ffd000",.02,t),b(o+4.8,1.1,s,1.5,.48,2,"#ffd000",.015,t),St(Jo[0]+2.8,Jo[0]+5.8,Jo[1]-2.2,Jo[1]+2.2,{maxY:3.4});for(const[a,c,l]of[[-16,4.5,1.35],[-12,8.5,1.25],[14,5,1.3],[14,-7,1.2]])Dt(Lt[0]+a,Lt[1]+c,l)}const Ow={id:"npust-gate",name:"國立屏東科技大學正門",category:"landmark",interactive:!0,position:Lt,cameraView:{pos:[2988,12,32068],target:[Lt[0],3.5,Lt[1]]},build:Uw,interactions:[{id:"npust-taxi-back",label:"搭乘計程車返回高雄高鐵站",position:Jo,radius:6.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"屏科大校門｜計程車招呼站",text:"計程車司機已準備好載您回到高鐵左營站轉乘台灣高鐵！",choices:[{label:"高雄高鐵站（左營站計程車等待區）",sub:"經國道返回高鐵左營站，可轉乘高鐵北上台中／台北",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{e==null||e(),n==null||n(-3e3,25115,{transitionLabel:"搭乘計程車｜屏東科技大學 ➔ 高雄高鐵站（左營）"})}}],autoOpenUrl:!1})}},{id:"npust-guide",label:"查看屏東科技大學導覽",position:[2962,32042],radius:4.5,onInteract:({openDialog:t})=>{t({title:"國立屏東科技大學（NPUST）",text:"位於屏東縣內埔鄉老埤村學府路 1 號，全臺單一校區面積最廣闊，擁有熱帶樹海、牧草草原、靜思湖與野生動物收容中心等豐富自然景觀，素有「國家公園大學」美譽！"})}}],zones:[{priority:80,test:({x:t,z:e})=>Math.hypot(t-Lt[0],e-Lt[1])<=36?"屏東・國立屏東科技大學":null}]},Fw=Object.freeze(Object.defineProperty({__proto__:null,default:Ow},Symbol.toStringTag,{value:"Module"})),hi=[-141.8,-450.1];let ir=null,rs=null,ef=0;function zw(){const t=new le;t.position.set(hi[0],0,hi[1]),$e.add(t),Oe(16,16,"#86c35a",0,.014,0,t);const e=new ve(new ht(5.6,5.6,.06,20),Ge("#d8d0c0"));e.position.set(0,.03,0),e.receiveShadow=!0,t.add(e);const n=new ve(new ht(3.25,3.45,.56,20),Ge("#ece6d8"));n.position.set(0,.3,0),n.castShadow=!0,n.receiveShadow=!0,yt(n,.03),t.add(n);const i=new ve(new ht(2.92,2.92,.44,20),Ge("#58b4e3",{transparent:!0,opacity:.88}));i.position.set(0,.34,0),t.add(i);const o=new ve(new ht(.42,.58,2.1,14),Ge("#dfd6c5"));o.position.set(0,1.15,0),o.castShadow=!0,yt(o,.025),t.add(o);const s=new ve(new ht(1.55,.95,.28,16),Ge("#ece6d8"));s.position.set(0,1.35,0),s.castShadow=!0,yt(s,.02),t.add(s);const r=new ve(new ht(.92,.52,.24,14),Ge("#ece6d8"));r.position.set(0,2.18,0),r.castShadow=!0,yt(r,.02),t.add(r),ir=new ve(new ht(.14,.34,1.25,10),Ge("#bce6fb",{transparent:!0,opacity:.78})),ir.position.set(0,2.85,0),t.add(ir),rs=new ve(new Ss(1.4,.06,8,20),Ge("#eef8fe",{transparent:!0,opacity:.75})),rs.rotation.x=Math.PI/2,rs.position.set(0,.58,0),t.add(rs);for(const[a,c,l]of[[0,4.5,0],[0,-4.5,Math.PI],[4.5,0,Math.PI/2],[-4.5,0,-Math.PI/2]]){const u=new le;u.position.set(a,0,c),u.rotation.y=l,b(0,.42,0,1.8,.14,.56,"#a57a4f",.015,u),b(-.7,.2,0,.14,.4,.44,"#3f3a36",.01,u),b(.7,.2,0,.14,.4,.44,"#3f3a36",.01,u),t.add(u)}Mn(hi[0],hi[1],3.6)}function Bw(t){if(ef+=t,ir){const e=.92+Math.sin(ef*5.2)*.14;ir.scale.set(1,e,1),ir.position.y=2.3+.58*e}if(rs){const e=.9+ef*.75%.85;rs.scale.set(e,e,1),rs.material.opacity=Math.max(.15,.8-(e-.9)*.7)}}const kw={id:"ntut-fountain",name:"北科大校園噴水池",category:"landmark",interactive:!0,position:hi,cameraView:{pos:[-130,6.5,-438],target:[hi[0],1.4,hi[1]]},build:zw,update:Bw,interactions:[{id:"ntut-fountain-info",label:"欣賞北科大校園噴水池",position:[hi[0],hi[1]+4.8],radius:3.4,onInteract:({openDialog:t})=>{t({title:"臺北科技大學・校園噴水池",text:"位於北科大校園教學大樓旁綠地的景觀噴水池，雙層暖石水盤伴隨清涼水花與周圍木長椅，是師生下課休憩散步的小天地！"})}}],zones:[{priority:74,test:({x:t,z:e})=>Math.hypot(t-hi[0],e-hi[1])<=10?"臺北科技大學・噴水池廣場":null}]},Gw=Object.freeze(Object.defineProperty({__proto__:null,default:kw},Symbol.toStringTag,{value:"Module"})),Yi=[40.5,-293.5],va=-.059;function Hw(){return Re(640,160,(t,e,n)=>{t.fillStyle="#1d366f",t.fillRect(0,0,e,n),t.fillStyle="#c69b3c",t.fillRect(0,0,e,12),t.fillRect(0,n-12,e,12),t.strokeStyle="#ece6d8",t.lineWidth=4,t.strokeRect(8,16,e-16,n-32),t.fillStyle="#ffffff",t.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("國立臺北科技大學",e/2,62),t.fillStyle="#f0c94a",t.font='900 18px "M PLUS Rounded 1c", sans-serif',t.fillText("NATIONAL TAIPEI UNIVERSITY OF TECHNOLOGY",e/2,114)})}function Vw(t,e,n,i){const o=Math.cos(va),s=Math.sin(va),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[Yi[0]+(t+l)*o+(e+u)*s,Yi[1]-(t+l)*s+(e+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function Cl(t,e,n,i){const{pts:o,bbox:s}=Vw(t,e,n/2,i/2);kt(o,s)}function Ww(){const t=new le;t.position.set(Yi[0],0,Yi[1]),t.rotation.y=va,$e.add(t),Oe(26,12,"#dcd4c4",0,.02,0,t),Oe(10.5,14,"#cfc5b4",-2.5,.024,0,t),b(-10.5,1.4,.2,6.2,2.8,1,"#9c9e99",.03,t),b(-10.5,2.95,.2,6.5,.3,1.25,"#8a6a42",.02,t),b(-10.5,1.4,-.42,5.4,2.1,.22,"#4c9a47",.02,t),b(-10.5,1.4,.82,5.4,2.1,.22,"#4c9a47",.02,t),Cl(-10.5,.2,6.4,1.5);const e=Le({map:Hw()});pe(5.8,1.45,e,-10.5,1.55,.96,0,0,t),pe(5.8,1.45,e,-10.5,1.55,-.56,0,Math.PI,t),Oe(4.8,3.2,"#58b4e3",-10.5,.03,-3.2,t),b(-10.5,.2,-3.2,5.2,.38,3.6,"#b9b8b2",.02,t),Cl(-10.5,-3.2,5.2,3.6);for(const a of[-6.8,2.4])b(a,2.2,.2,.9,4.4,.9,"#9c9e99",.025,t),b(a,4.55,.2,1.2,.35,1.2,"#2f6f4f",.02,t),Cl(a,.2,1,1);for(let a=-5;a<=1;a++)b(-2.2+a*1.15,4.65,.2,.22,.28,2.2,"#8a6a42",.015,t);const n=6.9,i=.4;b(n,1.65,i,7.8,3.3,5.8,"#ece6d8",.03,t),b(n,3.48,i+.35,8.6,.36,6.8,"#2f6f4f",.025,t),b(n,.55,i,8,1.1,6,"#c77563",.02,t);const o=new ve(new nt(6.8,1.35,5.92),Ge("#8bc7e8",{transparent:!0,opacity:.72}));o.position.set(n,2,i),yt(o,.015),t.add(o),Cl(n,i,8,6);const s=Math.cos(va),r=Math.sin(va);for(const[a,c,l]of[[-14.6,-1.8,1.1],[12.4,-2.5,1.1]]){const u=Yi[0]+a*s+c*r,f=Yi[1]-a*r+c*s;Dt(u,f,l)}}const Xw={id:"ntut-gate",name:"國立臺北科技大學正門",category:"landmark",interactive:!0,position:Yi,replacesOsmIds:[315840552],cameraView:{pos:[40.5,9.5,-268],target:[40.5,2.5,-294]},build:Ww,interactions:[{id:"ntut-gate-info",label:"查看臺北科技大學正門導覽",position:[37.5,-290],radius:3.4,onInteract:({openDialog:t})=>{t({title:"國立臺北科技大學（Taipei Tech）",text:"位於臺北市大安區忠孝東路三段 1 號，前身為 1912 年創立的工業講習所。正門採開放式生態「綠大門」設計，串聯校園生態水池、百年古蹟紅樓與建國啤酒廠歷史園區！"})}}],zones:[{priority:72,test:({x:t,z:e})=>Math.hypot(t-Yi[0],e-Yi[1])<=18?"臺北科技大學・校門廣場":null}]},$w=Object.freeze(Object.defineProperty({__proto__:null,default:Xw},Symbol.toStringTag,{value:"Module"})),Ht=[-52.88,-402.31],Yw=.01,ci=13.6,ln=8.6;function qw(){return Re(256,256,(t,e,n)=>{t.fillStyle="#b95443",t.fillRect(0,0,e,n),t.fillStyle="rgba(235, 224, 206, 0.25)";for(let i=0;i<n;i+=16)t.fillRect(0,i,e,2);t.fillStyle="#9f4234",t.fillRect(16,18,28,12),t.fillRect(150,50,32,12),t.fillRect(72,146,30,12),t.fillRect(200,194,28,12),t.fillStyle="#ece6d8",t.fillRect(0,118,e,12),t.fillRect(0,228,e,12),t.fillStyle="#d3cbb8";for(let i=8;i<e;i+=24)t.fillRect(i,240,12,8);for(const i of[34,108,182])for(const o of[26,146])t.fillStyle="#ece6d8",t.fillRect(i-4,o-6,46,8),t.fillStyle="#5c4636",t.fillRect(i,o,38,66),t.fillStyle="#6f8fa6",t.fillRect(i+4,o+4,13,56),t.fillRect(i+21,o+4,13,56),t.fillStyle="#ece6d8",t.fillRect(i-2,o+66,42,6),t.fillStyle="#3f3a36",t.fillRect(i+11,o+76,16,8)},[2,1])}function Zw(){return Re(384,104,(t,e,n)=>{t.fillStyle="#3b2c20",t.fillRect(0,0,e,n),t.strokeStyle="#c69b3c",t.lineWidth=5,t.strokeRect(5,5,e-10,n-10),t.fillStyle="#fffaef",t.font='900 34px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("紅樓・市定古蹟",e/2,40),t.fillStyle="#f0c94a",t.font='900 18px "M PLUS Rounded 1c", sans-serif',t.fillText("TAIPEI INDUSTRIAL INSTITUTE (1926)",e/2,78)})}function jw(){const t=new le;t.position.set(Ht[0],0,Ht[1]),t.rotation.y=Yw,$e.add(t),Oe(ci+3.2,ln+3.6,"#d6cfc2",0,.02,.4,t),b(0,.25,0,ci+.5,.5,ln+.5,"#b9b8b2",.03,t),b(0,.14,ln/2+1,4.4,.28,1.5,"#c4bfb4",.02,t);const e=6.4,n=new It({map:qw(),gradientMap:zt}),i=new ve(new nt(ci,e,ln),n);i.position.set(0,.5+e/2,0),i.castShadow=!0,i.receiveShadow=!0,yt(i,.045),t.add(i);for(const l of[-ci/2+.25,-2.3,2.3,ci/2-.25])b(l,.5+e/2,ln/2+.08,.52,e,.22,"#a84738",.02,t),b(l,.5+e/2,-ln/2-.08,.52,e,.22,"#a84738",.02,t);b(0,.5+e+.14,0,ci+.65,.28,ln+.65,"#ece6d8",.025,t);const o=new ys(Math.hypot(ci,ln)*.54,2.5,4);o.rotateY(Math.PI/4);const s=new ve(o,Ge("#4e5463"));s.position.set(0,.5+e+.28+1.25,0),s.scale.set(ci/Math.max(ci,ln),1,ln/Math.max(ci,ln)),s.castShadow=!0,yt(s,.04),t.add(s),b(0,.5+e+2.65,0,5.2,.24,.34,"#3f3a36",.015,t),b(0,1.85,ln/2+.75,3.8,2.7,1.4,"#b95443",.03,t),b(0,3.3,ln/2+.8,4.3,.3,1.7,"#ece6d8",.025,t),b(0,1.55,ln/2+1.46,1.9,2.1,.14,"#5c4636",.015,t),pe(3.2,.86,Le({map:Zw()}),0,2.82,ln/2+1.54,0,0,t);const r=ci/2+.35,a=ln/2+.9,c=[[Ht[0]-r,Ht[1]-a],[Ht[0]+r,Ht[1]-a],[Ht[0]+r,Ht[1]+a],[Ht[0]-r,Ht[1]+a]];kt(c,[Ht[0]-r,Ht[0]+r,Ht[1]-a,Ht[1]+a])}const Kw={id:"ntut-red-house",name:"北科大紅樓",category:"landmark",interactive:!0,position:Ht,replacesOsmIds:[244010238],cameraView:{pos:[-40,8.5,-384],target:[Ht[0],4,Ht[1]]},build:jw,interactions:[{id:"red-house-info",label:"查看紅樓古蹟導覽",position:[Ht[0],Ht[1]+ln/2+2.6],radius:3,onInteract:({openDialog:t})=>{t({title:"北科大紅樓（臺北市市定古蹟）",text:"建於 1926 年（大正 15 年），原為臺北工業學校圖書室，由建築、土木、機械、電氣四科師生協力設計施工。外觀為典雅二層紅磚砌體搭配白色水平倫巴底裝飾帶與校徽鐵藝通風孔，現為校史館與思賢樓！"})}}],zones:[{priority:72,test:({x:t,z:e})=>Math.hypot(t-Ht[0],e-Ht[1])<=14?"臺北科技大學・紅樓古蹟":null}]},Jw=Object.freeze(Object.defineProperty({__proto__:null,default:Kw},Symbol.toStringTag,{value:"Module"})),Yt=[4836,6092];function Qw(){return Re(512,128,(t,e,n)=>{t.fillStyle="#365842",t.fillRect(0,0,e,n),t.strokeStyle="#ece6d8",t.lineWidth=5,t.strokeRect(5,5,e-10,n-10),t.fillStyle="#fffaef",t.font='900 44px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("清溪綠地・小坑溪",e/2,46),t.fillStyle="#a8e6a3",t.font='700 24px "Noto Sans TC", sans-serif',t.fillText("親水文學步道  QINGXI LITERARY TRAIL",e/2,94)})}function eT(t,e){return Re(256,384,(n,i,o)=>{n.fillStyle="#f2ead8",n.fillRect(0,0,i,o),n.fillStyle="#4e6f56",n.fillRect(0,0,i,24),n.fillRect(0,o-24,i,24),n.strokeStyle="#2a2c4a",n.lineWidth=6,n.strokeRect(4,4,i-8,o-8),n.fillStyle="#232a4d",n.font='900 30px "Noto Serif TC", serif',n.textAlign="center",n.textBaseline="middle";const s=(r,a)=>{[...r].forEach((c,l)=>{n.fillText(c,a,64+l*38)})};s(t,i*.65),s(e,i*.35)})}function tT(){return Re(256,96,(t,e,n)=>{t.fillStyle="#a62626",t.fillRect(0,0,e,n),t.strokeStyle="#ffd166",t.lineWidth=5,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#ffd166",t.font='900 44px "Noto Serif TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("福德宮",e/2,n/2+2)})}function nT(t,e,n){const i=new le;i.position.set(t,0,e),n.add(i),b(0,.16,0,3.8,.32,3.6,"#b8b2a4",.02,i);for(const[c,l]of[[-1.55,-1.45],[1.55,-1.45],[-1.55,1.45],[1.55,1.45]])b(c,1.35,l,.2,2.3,.2,"#b04038",.015,i);const o=new ve(new nt(2.3,.18,4),Ge("#c84b3e"));o.position.set(-1.05,2.75,0),o.rotation.z=.28,o.castShadow=!0,yt(o,.02);const s=new ve(new nt(2.3,.18,4),Ge("#c84b3e"));s.position.set(1.05,2.75,0),s.rotation.z=-.28,s.castShadow=!0,yt(s,.02),i.add(o,s),b(0,3.05,0,.28,.24,4.1,"#f0c94a",.015,i),b(0,.9,.25,1.65,1.25,1.55,"#8f8b82",.02,i),b(0,1.68,.25,1.95,.28,1.85,"#76726a",.02,i),b(0,.85,-.54,.78,.88,.1,"#2f2924",0,i);const r=Le({map:tT()});pe(1.6,.6,r,0,2.32,-1.58,0,Math.PI,i);const a=Le({color:"#e63946"});for(const c of[-1.25,1.25])b(c,2.15,-1.52,.28,.36,.28,a,.012,i);b(0,.56,-1.15,.42,.44,.42,"#7a756d",.015,i),St(Yt[0]+t-1.95,Yt[0]+t+1.95,Yt[1]+e-1.85,Yt[1]+e+1.85,{maxY:3.3})}function iT(){const t=new le;t.position.set(Yt[0],0,Yt[1]),$e.add(t),Oe(26,20,"#86c35a",0,.02,0,t),Oe(18,3.6,"#d9d1c0",0,.025,-4.5,t),Oe(18,5.2,"#9b9589",0,.018,4.6,t),Oe(17.6,3.6,"#58b4e3",0,.028,4.6,t);for(let i=0;i<4;i++){const o=-5.5+i*3.6;b(o,.14,4.6,.55,.26,3.8,"#b4ada0",.015,t),Oe(.28,3.6,"#eef7fc",o+.35,.032,4.6,t)}Oe(15.5,4.6,"#b98b5a",-.5,.045,.6,t);for(let i=-7.2;i<=6.2;i+=2.2)b(i,.46,2.75,.14,.88,.14,"#7d5a3a",.01,t);b(-.5,.86,2.75,14,.1,.16,"#8c6642",.012,t);for(const i of[-2.4,2.4])b(i,1.75,-5.6,.28,3.5,.28,"#6e5238",.02,t);b(0,3.55,-5.6,6,.42,.65,"#4e6f56",.02,t);const e=Le({map:Qw()});pe(5.2,1.3,e,0,2.95,-5.88,0,Math.PI,t),pe(5.2,1.3,e,0,2.95,-5.32,0,0,t);const n=Le({map:eT("溪水潺潺過石階","林間詩韻伴清風")});b(-5.6,1.05,-2.2,1.45,2.1,.28,"#c7bfb0",.02,t),pe(1.32,1.98,n,-5.6,1.08,-2.36,0,Math.PI,t),pe(1.32,1.98,n,-5.6,1.08,-2.04,0,0,t),St(Yt[0]-6.4,Yt[0]-4.8,Yt[1]-2.4,Yt[1]-2,{maxY:2.2}),b(6.8,.25,-1.5,3.2,.5,3.2,"#9e978b",.02,t),Dt(Yt[0]+6.8,Yt[1]-1.5,1.85),nT(-9.4,.5,t),Dt(Yt[0]-11.2,Yt[1]+7.5,1.15),Dt(Yt[0]+10.5,Yt[1]+7.5,1.2)}const oT={id:"qingxi-greenway",name:"文山區・清溪綠地（親水文學步道）",category:"landmark",interactive:!0,position:Yt,cameraView:{pos:[4836,9.5,6069],target:[4836,2.5,6093]},build:iT,interactions:[{id:"qingxi-guide",label:"清溪綠地與小坑溪導覽",position:[4836,6085],radius:6.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"文山區・清溪綠地（小坑溪親水文學步道）",text:`位於政大一街旁的小坑溪親水文學步道，採用近自然生態工法構築魚梯、砌石跌水工與親水木棧道。

沿著小坑溪散步，除了可賞溪聽泉、閱讀文學詩碑，步道旁更保有見證文山開墾史的百年老朴樹與百年石板土地公廟（廟中廟）！`,choices:[{label:"前往政大實小・北政國中生活圈",sub:"回到指南路三段校區與便利商店街廓",badge:"文山",badgeColor:"#2f6f4f",onSelect:()=>{e==null||e(),n==null||n(4439.1,6140.96,{transitionLabel:"前往｜政大實小・北政國中"})}},{label:"前往國立政治大學正門（指南路二段）",sub:"漫步四維道中軸、羅馬廣場，或沿秀明路前往動物園轉乘文湖線",badge:"政大",badgeColor:"#8d2f2b",onSelect:()=>{e==null||e(),n==null||n(4134,5805,{transitionLabel:"前往｜政治大學"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:t,z:e})=>Math.hypot(t-Yt[0],e-Yt[1])<=20?"文山區・清溪綠地":null}]},sT=Object.freeze(Object.defineProperty({__proto__:null,default:oT},Symbol.toStringTag,{value:"Module"})),Ot=13,Ft=-3,rT=new ht(.18,.2,3,10),aT=new ht(.06,.07,1,8);let $l=!0,di=null,zi=null,tf=0;function $2(){zi&&($l?(zi.color.set("#fff3c4"),zi.emissive.set("#ffb627"),zi.emissiveIntensity=.85):(zi.color.set("#d8d2c5"),zi.emissive.set("#000000"),zi.emissiveIntensity=0))}function lT(){b(Ot,.125,Ft,6.2,.25,6.2,"#9d9fa3",.02),b(Ot,.375,Ft,5.2,.25,5.2,"#b9b8b2",.02),b(Ot,.51,Ft,5,.03,5,"#dcdcd6");const t=[[-2.1,-2.1],[2.1,-2.1],[-2.1,2.1],[2.1,2.1]];for(const[n,i]of t)W(rT,"#8a6a42",Ot+n,2,Ft+i,{out:.025}),Mn(Ot+n,Ft+i,.24);b(Ot,3.55,Ft,4.9,.28,4.9,"#7a5a43",.03),W(Z4(6.6,6.6,1.85,.6),"#2f6f4f",Ot,3.68,Ft,{out:.05}),b(Ot,5.6,Ft,.35,.24,.35,"#c69b3c",.02),b(Ot,.72,Ft-1.35,2.6,.44,.72,"#a57a4f",.02),St(Ot-1.3,Ot+1.3,Ft-1.71,Ft-.99,{minY:.5,maxY:1}),Lr("民輝公園涼亭",Ot,3.16,Ft+2.48,"+z",{w:2.4,h:.52}),W(aT,"#3f3a36",Ot+2.1,.5,Ft+3.4,{out:.015}),b(Ot+2.1,1.05,Ft+3.4,.72,.46,.08,"#f4f0e4",.015),Mn(Ot+2.1,Ft+3.4,.25),di=new le,di.position.set(Ot,3.5,Ft),di.userData.noOcc=!0,$e.add(di),b(0,-.22,0,.04,.44,.04,"#3f3a36",0,di),zi=new It({color:"#fff3c4",gradientMap:zt,emissive:"#ffb627",emissiveIntensity:.85}),W(d0,zi,0,-.58,0,{out:.02,parent:di}).scale.set(.26,.32,.26),b(0,-.32,0,.24,.07,.24,"#d8433f",.01,di),b(0,-.86,0,.24,.07,.24,"#d8433f",.01,di),$2()}function cT(t){di&&(tf+=t,di.rotation.z=Math.sin(tf*1.8)*.06,di.rotation.x=Math.cos(tf*1.3)*.04)}function uT(t,e){const n=Math.abs(t-Ot),i=Math.abs(e-Ft);return n<=2.6&&i<=2.6?.52:n<=3.1&&i<=3.1?.25:null}const fT={id:"sample-pavilion",name:"民輝公園涼亭",category:"landmark",interactive:!0,position:[Ot,Ft],cameraView:{pos:[5,4.5,7],target:[Ot,2.2,Ft]},build:lT,update:cT,heightAt:uT,interactions:[{id:"read-plaque",label:"閱讀民輝公園涼亭說明",position:[Ot+2.1,Ft+3.4],radius:2.5,onInteract:({openDialog:t})=>{t({title:"民輝公園涼亭",text:"這邊蚊子很多，小朋友喜歡來這裡，不相信你看 https://youtu.be/GNFQQ43hDJw "})}},{id:"toggle-lantern",label:()=>$l?"關閉涼亭燈籠":"點亮涼亭燈籠",position:[Ot,Ft],radius:3.4,onInteract:()=>{$l=!$l,$2()}}],zones:[{priority:60,test:({x:t,z:e})=>Math.abs(t-Ot)<=3.4&&Math.abs(e-Ft)<=3.4?"民輝公園・民輝公園涼亭":null}]},dT=Object.freeze(Object.defineProperty({__proto__:null,default:fT},Symbol.toStringTag,{value:"Module"})),Gi=[-394.61,-628.63],nf=-.264,$o=58,Yo=44,of=37.2;function hT(){return Re(256,256,(t,e,n)=>{t.fillStyle="#3b4a5e",t.fillRect(0,0,e,n),t.fillStyle="#bfc8d1",t.fillRect(0,0,e,40),t.fillRect(0,128,e,38);for(let i=10;i<e;i+=48)t.fillStyle="#6290b5",t.fillRect(i,42,36,82),t.fillRect(i,168,36,82),t.fillStyle="rgba(255,255,255,0.28)",t.fillRect(i+4,46,10,74),t.fillRect(i+4,172,10,74);t.fillStyle="#f27c38",t.fillRect(0,38,e,4),t.fillRect(0,164,e,4)},[4,4])}function pT(){return Re(512,144,(t,e,n)=>{t.fillStyle="#1b2238",t.fillRect(0,0,e,n),t.fillStyle="#f27c38",t.fillRect(0,0,e,12),t.fillStyle="#32b3c2",t.fillRect(0,n-12,e,12),t.fillStyle="#ffffff",t.font='900 46px "M PLUS Rounded 1c", "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("SYNTREND 三創生活",e/2,58),t.fillStyle="#f0c94a",t.font='900 20px "Noto Sans TC", sans-serif',t.fillText("數位科技 ・ 動漫文化 ・ 創客生活園區",e/2,106)})}function mT(){const t=new le;t.position.set(Gi[0],0,Gi[1]),t.rotation.y=nf,$e.add(t),Oe($o+6,Yo+6,"#cbc7be",0,.02,0,t);const e=12.4;b(0,e/2,0,$o,e,Yo,"#c4ccd4",.05,t),b(0,e-.4,0,$o+.5,.7,Yo+.5,"#f27c38",.025,t);const n=of-e,i=new It({map:hT(),gradientMap:zt}),o=new ve(new nt($o-4,n,Yo-4),i);o.position.set(0,e+n/2,0),o.castShadow=!0,o.receiveShadow=!0,yt(o,.055),t.add(o),b(0,of+.9,0,$o-8,1.8,Yo-8,"#9aa4b0",.04,t),b(0,of+2,0,26,.6,12,"#32b3c2",.02,t);const s=Le({map:pT()});pe(14.5,4.1,s,0,9.2,Yo/2+.15,0,0,t),pe(14.5,4.1,s,$o/2+.15,9.2,0,0,Math.PI/2,t);const r=Math.cos(nf),a=Math.sin(nf),c=$o/2+.4,l=Yo/2+.4,u=[[-c,-l],[c,-l],[c,l],[-c,l]].map(([h,g])=>[Gi[0]+h*r+g*a,Gi[1]-h*a+g*r]),f=u.map(h=>h[0]),d=u.map(h=>h[1]);kt(u,[Math.min(...f),Math.max(...f),Math.min(...d),Math.max(...d)])}const gT={id:"syntrend-creative-park",name:"三創生活園區 SYNTREND",category:"landmark",interactive:!0,position:Gi,replacesOsmIds:[139190958],cameraView:{pos:[-345,32,-552],target:[Gi[0],16,Gi[1]]},build:mT,interactions:[{id:"syntrend-info",label:"查看三創生活園區介紹",position:[-366,-610],radius:5.5,onInteract:({openDialog:t})=>{t({title:"三創生活園區 SYNTREND",text:"位於市民大道三段與新生北路交會處（緊鄰光華數位新天地與臺北科技大學），匯聚 3C 旗艦體驗、電競動漫、黑膠音樂與親子文創空間，是臺北著名的科技潮流地標！"})}}],zones:[{priority:72,test:({x:t,z:e})=>Math.hypot(t-Gi[0],e-Gi[1])<=40?"三創生活園區・光華商圈":null}]},vT=Object.freeze(Object.defineProperty({__proto__:null,default:gT},Symbol.toStringTag,{value:"Module"})),Ct=[-3e3,16e3],yT=[-3007,15915],_T=[-3e3,15975];function ST(){return Re(768,160,(t,e,n)=>{t.fillStyle="#222a3a",t.fillRect(0,0,e,n),t.fillStyle="#e86c00",t.fillRect(0,0,28,n),t.fillRect(0,n-14,e,14),t.fillStyle="#f8f7f2",t.beginPath(),t.moveTo(48,92),t.lineTo(132,92),t.lineTo(148,66),t.lineTo(94,48),t.lineTo(54,68),t.closePath(),t.fill(),t.fillStyle="#e86c00",t.fillRect(52,74,86,9),t.strokeStyle="#eef2f7",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#ffffff",t.font='900 54px "Noto Sans TC", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("台灣高鐵 台中站",176,58),t.fillStyle="#ffb366",t.font='900 30px "M PLUS Rounded 1c", sans-serif',t.fillText("THSR TAICHUNG  ・  HIGH SPEED RAIL",178,112)})}function bT(){return Re(640,144,(t,e,n)=>{t.fillStyle="#262b38",t.fillRect(0,0,e,n),t.fillStyle="#ffd000",t.fillRect(0,0,e,44);const i=16;for(let o=0;o*i<e;o++)t.fillStyle=o%2===0?"#232a4d":"#ffffff",t.fillRect(o*i,44,i,10);t.strokeStyle="#2a2c4a",t.lineWidth=5,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#232a4d",t.font='900 26px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI STAND  ・  計程車乘車區",e/2,23),t.fillStyle="#ffd000",t.font='900 44px "Noto Sans TC", sans-serif',t.fillText("排班計程車乘車處",e/2,98)})}function xT(){return Re(256,32,(t,e,n)=>{t.fillStyle="#ffd000",t.fillRect(0,0,e,n);const i=16;for(let o=0;o<e;o+=i){const s=o/i%2===0;t.fillStyle=s?"#232a4d":"#ffffff",t.fillRect(o,4,i,12),t.fillStyle=s?"#ffffff":"#232a4d",t.fillRect(o,16,i,12)}})}function MT(){return Re(512,128,(t,e,n)=>{t.fillStyle="#f8f7f2",t.fillRect(0,0,e,n),t.fillStyle="#e86c00",t.fillRect(0,14,e,12),t.fillRect(0,n-22,e,14),t.fillStyle="#2a2c4a",t.fillRect(0,n-8,e,8);for(let i=20;i<e-32;i+=60)t.fillStyle="#263248",t.fillRect(i,38,42,46),t.fillStyle="rgba(180, 230, 255, 0.28)",t.fillRect(i+4,42,34,10)})}function wT(t,e,n,i,o,s){const r=new le;r.position.set(t,0,e),r.rotation.y=n,i.add(r),b(0,.26,0,1.88,.2,4.35,"#2f3442",.015,r),b(0,.68,0,1.84,.68,4.2,"#ffd000",.025,r),b(0,1.24,-.1,1.56,.52,2.2,"#ffd000",.02,r),b(0,1.22,-.1,1.6,.4,1.98,"#2e3f56",.01,r),b(0,1.18,1.02,1.46,.38,.24,"#2e3f56",.01,r),b(0,1.18,-1.18,1.46,.36,.2,"#2e3f56",.01,r),pe(3.4,.22,o,.935,.72,0,0,Math.PI/2,r),pe(3.4,.22,o,-.935,.72,0,0,-Math.PI/2,r),b(0,1.58,.05,.56,.18,.26,s,.012,r);const a=Le({color:"#fff7c2"}),c=Le({color:"#e63946"});for(const m of[-.62,.62])b(m,.62,2.12,.32,.18,.06,a,.01,r),b(m,.66,-2.12,.32,.18,.06,c,.01,r);b(0,.54,2.12,.72,.22,.05,"#363a45",.01,r);const l=new ht(.32,.32,.24,14);for(const[m,p]of[[-.92,1.28],[.92,1.28],[-.92,-1.28],[.92,-1.28]]){const y=new ve(l,Ge("#262b38"));y.rotation.z=Math.PI/2,y.position.set(m,.32,p),y.castShadow=!0,yt(y,.015),r.add(y);const S=new ve(new ht(.17,.17,.26,10),Ge("#cfd5de"));S.rotation.z=Math.PI/2,S.position.set(m,.32,p),r.add(S)}const u=Math.cos(n),f=Math.sin(n),d=(m,p)=>Ct[0]+t+m*u+p*f,h=(m,p)=>Ct[1]+e-m*f+p*u,g=[d(-1,-2.2),d(1,-2.2),d(-1,2.2),d(1,2.2)],v=[h(-1,-2.2),h(1,-2.2),h(-1,2.2),h(1,2.2)];St(Math.min(...g),Math.max(...g),Math.min(...v),Math.max(...v),{maxY:1.9})}function TT(t){for(const r of[-32,-16,0,16,32])b(r,2.7,16.5,2.4,5.4,2.4,"#b8bcc4",.04,t),b(r,5.15,16.5,4.4,.65,6.2,"#a7acb5",.03,t),St(Ct[0]+r-1.35,Ct[0]+r+1.35,Ct[1]+15.15,Ct[1]+17.85,{maxY:6.2});b(0,5.8,16.5,80,.8,8.6,"#9fa5ad",.04,t),b(0,6.55,20.6,80,.75,.45,"#c8ccd4",.02,t),b(0,6.25,12.6,44,.16,2.6,"#d9d8d0",.02,t),b(0,6.35,13.75,44,.08,.28,"#e86c00",.01,t),b(0,10.6,14.2,42,.35,5.6,"#e8eaee",.03,t);for(const r of[-18,-6,6,18])b(r,8.4,13,.35,4.4,.35,"#5c6676",.015,t);const e=new le;e.position.set(0,6.2,17),t.add(e);const n=MT(),i=Le({map:n});for(const r of[-11.5,12.5]){for(const a of[-7.5,7.5])b(r+a,.32,0,3.2,.64,2.4,"#363a45",.02,e);b(r,1.95,0,23.2,2.7,3.1,"#f8f7f2",.04,e),b(r,.78,0,23.3,.42,3.16,"#2a2c4a",.01,e),b(r,1.15,0,23.35,.24,3.16,"#e86c00",.01,e),b(r,3.35,0,22.8,.28,2.45,"#e2e5ec",.02,e),pe(22.4,2.4,i,r,2.05,1.57,0,0,e),pe(22.4,2.4,i,r,2.05,-1.57,0,Math.PI,e)}b(.5,3.72,0,1.6,.46,1.4,"#5c6676",.015,e);const o=[{x:-24.6,w:3.1,h:2.55,y:1.92,sw:3.04},{x:-27.2,w:5.2,h:2.15,y:1.72,sw:2.68},{x:-29.8,w:4.4,h:1.62,y:1.45,sw:2.18},{x:-32,w:3.2,h:1.05,y:1.15,sw:1.54},{x:-33.4,w:1.6,h:.62,y:.92,sw:.96}];for(const r of o)b(r.x,r.y,0,r.w,r.h,r.sw,"#f8f7f2",.03,e),b(r.x,1.02,0,r.w+.06,.22,r.sw+.06,"#e86c00",.01,e);b(-27.8,2.58,0,3.4,.56,2.15,"#263248",.02,e);const s=Le({color:"#fff8c8"});for(const r of[-.62,.62])b(-31.8,1.48,r,.45,.22,.34,s,.01,e)}function ET(t){Oe(54,34,"#d6d4cc",0,.02,-2,t),b(0,.22,0,43.2,.44,23.6,"#c8c6be",.03,t),b(0,.14,-13.2,16,.28,3.6,"#dcd8ce",.02,t),b(0,3.4,0,28,6.2,12.6,"#f0ece0",.03,t),b(0,2.1,-6.5,16,1.1,1.6,"#e86c00",.02,t),b(0,7.2,0,32,.45,15.6,"#d8dde6",.02,t);const e=new ve(new nt(39.6,8.6,21),Ge("#88c8e8",{transparent:!0,opacity:.58}));e.position.set(0,4.7,0),e.castShadow=!0,t.add(e);for(const o of[-20,-12,-4,4,12,20])b(o,4.9,-10.8,.65,9.4,.65,"#e8eaee",.03,t),b(o,4.9,10.8,.65,9.4,.65,"#e8eaee",.03,t);for(const o of[-6,0,6])b(-20,4.9,o,.55,9.4,.55,"#5c6676",.025,t),b(20,4.9,o,.55,9.4,.55,"#5c6676",.025,t);for(const o of[3.2,6.2,9])b(0,o,-10.7,40.6,.34,.42,"#5c6676",.02,t),b(0,o,10.7,40.6,.34,.42,"#5c6676",.02,t),b(-20,o,0,.42,.34,21.8,"#5c6676",.02,t),b(20,o,0,.42,.34,21.8,"#5c6676",.02,t);b(0,4.4,-12.4,15.6,.42,3.8,"#5c6676",.025,t),b(0,4.68,-12.4,16,.18,4,"#e86c00",.015,t);for(const o of[-5.2,5.2])b(o,2.2,-13.6,.35,4.4,.35,"#e8eaee",.02,t);const n=[{y:9.5,w:44,d:24.8,h:.55,col:"#e8eaee"},{y:10.6,w:34,d:22.8,h:.55,col:"#eef0f4"},{y:11.7,w:23,d:20.6,h:.55,col:"#f3f5f8"},{y:12.75,w:12,d:18.2,h:.52,col:"#f6f7fa"}];for(const o of n)b(0,o.y,0,o.w,o.h,o.d,o.col,.045,t),b(0,o.y-.36,0,o.w-1.4,.3,o.d-1.2,"#5c6676",.02,t);b(0,13.12,0,10.4,.2,18.4,"#e86c00",.02,t);for(const o of[-14,-7,0,7,14])b(o,9.15,0,.45,.55,24.4,"#5c6676",.02,t);const i=Le({map:ST()});pe(14.8,3.05,i,0,7.45,-11.15,0,Math.PI,t),pe(12.4,2.55,i,-20.38,7.6,0,0,-Math.PI/2,t),pe(14,2.9,i,0,7.55,11.15,0,0,t),St(Ct[0]-20.6,Ct[0]+20.6,Ct[1]-11.4,Ct[1]+11.4,{maxY:13.5})}function AT(t){Oe(15,74,"#dcd6c8",-3.5,.014,-50,t),Oe(.6,56,"#e86c00",-2.8,.02,-52,t),Oe(19,26,"#d4cfc2",-11,.018,-86,t),Oe(5.2,26,"#5b6270",-15.5,.024,-86,t),Oe(.38,24,"#ffd000",-12.7,.028,-86,t);for(const s of[-89.2,-80.8])b(-11.8,1.65,s,.3,3.3,.3,"#363a45",.018,t);const e=new ve(new nt(.12,2.3,8),Ge("#88c8e8",{transparent:!0,opacity:.55}));e.position.set(-11.8,1.45,-85),t.add(e),b(-11.05,.45,-85,.65,.22,4.4,"#e86c00",.015,t),b(-11.05,.2,-86.6,.45,.4,.25,"#363a45",.01,t),b(-11.05,.2,-83.4,.45,.4,.25,"#363a45",.01,t),b(-11,3.38,-85,4.2,.28,11.6,"#363a45",.025,t),b(-11,3.58,-85,4.35,.24,11.75,"#ffd000",.02,t);const n=Le({map:bT()});pe(6.8,1.45,n,-8.8,3.45,-85,0,Math.PI/2,t),pe(4.1,.95,n,-11,3.45,-90.92,0,Math.PI,t),pe(4.1,.95,n,-11,3.45,-79.08,0,0,t),b(-11.8,1.8,-78.4,.72,3.6,.36,"#363a45",.02,t),b(-11.8,3.25,-78.4,.86,.86,.44,"#ffd000",.02,t);const i=Le({map:xT()}),o=Le({color:"#fff3a8"});for(const s of[-93.2,-87,-80.8])wT(-15.5,s,0,t,i,o);St(Ct[0]-12.15,Ct[0]-10.65,Ct[1]-89.6,Ct[1]-80.4,{maxY:3.7}),St(Ct[0]-12.25,Ct[0]-11.35,Ct[1]-78.8,Ct[1]-78,{maxY:3.8})}function CT(){const t=new le;t.position.set(Ct[0],0,Ct[1]),$e.add(t),ET(t),TT(t),AT(t);for(const[e,n,i]of[[-23,-24,1.15],[23,-24,1.15],[-23,-52,1.1],[13,-52,1.1],[13,-78,1.05]])Dt(Ct[0]+e,Ct[1]+n,i)}const RT={id:"taichung-hsr",name:"高鐵台中站與計程車招呼站",category:"landmark",interactive:!0,position:Ct,replacesOsmIds:[544377825],cameraView:{pos:[-3032,18,15905],target:[-3004,5,15960]},build:CT,interactions:[{id:"taichung-hsr-taxi",label:"搭乘排班計程車前往東海大學",position:yT,radius:7.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"高鐵台中站｜排班計程車招呼站",text:`位於高鐵台中站北側出入口廣場，整齊排班的台灣小黃隨時出發！
請選擇要搭乘計程車前往的目的地：`,choices:[{label:"東海大學・台灣大道校門",sub:"經國道與台灣大道直達東海大學正門",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{e==null||e(),n==null||n(-4336,8095,{transitionLabel:"搭乘計程車｜高鐵台中站 ➔ 東海大學校門"})}},{label:"東海大學・路思義教堂",sub:"直達東海大學文理大道草坪與路思義教堂廣場",badge:"TAXI",badgeColor:"#ffd000",onSelect:()=>{e==null||e(),n==null||n(-4518,8452,{transitionLabel:"搭乘計程車｜高鐵台中站 ➔ 東海大學路思義教堂"})}}],autoOpenUrl:!1})}},{id:"taichung-hsr-rail",label:"搭乘台灣高鐵返回台北車站",position:_T,radius:9,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"台灣高鐵｜台中站（烏日站）",text:`歡迎來到台灣高鐵台中站！月台上停靠著流線型 700T 高鐵列車，
您可以搭乘台灣高鐵北上直達台北車站，轉乘台北捷運路網。`,choices:[{label:"台北車站（台灣高鐵北上直達）",sub:"搭乘 700T 高鐵列車返回台北車站（BL12 / R10）",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{e==null||e(),n==null||n(-1765.2,-739,{transitionLabel:"搭乘台灣高鐵｜高鐵台中站 ➔ 台北車站"})}},{label:"高雄高鐵站／左營站（台灣高鐵南下直達）",sub:"搭乘 700T 高鐵列車南下高雄左營，可轉乘計程車往屏東科技大學",badge:"高鐵",badgeColor:"#e86c00",onSelect:()=>{e==null||e(),n==null||n(-3e3,25115,{transitionLabel:"搭乘台灣高鐵｜高鐵台中站 ➔ 高雄高鐵站（左營）"})}}],autoOpenUrl:!1})}}],zones:[{priority:80,test:({x:t,z:e})=>Math.hypot(t-Ct[0],e-Ct[1])<=75?"臺中・高鐵台中站":null}]},PT=Object.freeze(Object.defineProperty({__proto__:null,default:RT},Symbol.toStringTag,{value:"Module"})),as=[-1807.35,-907.74],sf=-.1979,ui=148,fi=118,Ys=14.5;function LT(){return Re(512,256,(t,e,n)=>{t.fillStyle="#dfd7c7",t.fillRect(0,0,e,n),t.fillStyle="#c5886c",t.fillRect(0,0,e,26),t.fillRect(0,n-22,e,22);const i=6,o=e/i;for(let s=0;s<i;s++){const r=s*o;t.fillStyle="#ece5d6",t.fillRect(r,22,16,n-40),t.fillStyle="#3d5870",t.fillRect(r+20,38,o-28,78),t.fillRect(r+20,134,o-28,86),t.fillStyle="rgba(175, 224, 248, 0.35)",t.fillRect(r+24,42,(o-36)*.45,70),t.fillRect(r+24,138,(o-36)*.45,78),t.strokeStyle="#2a2c4a",t.lineWidth=3,t.strokeRect(r+20,38,o-28,78),t.strokeRect(r+20,134,o-28,86)}},[4,1])}function IT(){return Re(256,256,(t,e,n)=>{t.fillStyle="#4b505c",t.fillRect(0,0,e,n);for(let i=0;i<e;i+=16)t.fillStyle=i/16%2===0?"#555b68":"#404550",t.fillRect(i,0,14,n);t.strokeStyle="rgba(28, 30, 44, 0.32)",t.lineWidth=3;for(let i=0;i<n;i+=32)t.beginPath(),t.moveTo(0,i),t.lineTo(e,i),t.stroke()},[12,4])}function NT(){return Re(640,128,(t,e,n)=>{t.fillStyle="#ece5d6",t.fillRect(0,0,e,n),t.fillStyle="#c5886c",t.fillRect(0,0,e,12),t.fillRect(0,n-12,e,12),t.strokeStyle="#2a2c4a",t.lineWidth=5,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#232a4d",t.font='900 50px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("臺 北 車 站",e/2,52),t.fillStyle="#6e4e3f",t.font='900 22px "M PLUS Rounded 1c", sans-serif',t.fillText("TAIPEI MAIN STATION",e/2,98)})}function DT(){const t=(ui+8)/2,e=(fi+8)/2,n=50,i=35,o=Ys+.4,s=24.4,r=[-t,o,-e],a=[t,o,-e],c=[t,o,e],l=[-t,o,e],u=[-n,s,-i],f=[n,s,-i],d=[n,s,i],h=[-n,s,i],g=[],v=[];function m(y,S,_,R,w=1){g.push(...y,...S,..._,...y,..._,...R),v.push(0,0,w,0,w,1,0,0,w,1,0,1)}m(l,c,d,h,2),m(c,a,f,d,1.6),m(a,r,u,f,2),m(r,l,h,u,1.6),m(h,d,f,u,1),m(r,a,c,l,1);const p=new pt;return p.setAttribute("position",new je(g,3)),p.setAttribute("uv",new je(v,2)),p.computeVertexNormals(),p}function UT(){const t=new le;t.position.set(as[0],0,as[1]),t.rotation.y=sf,$e.add(t),Oe(ui+10,fi+10,"#ded6c6",0,.025,0,t),b(0,.35,0,ui+4,.7,fi+4,"#c7bfb0",.04,t);const e=new It({map:LT(),gradientMap:zt}),n=new nt(ui,Ys,fi),i=new ve(n,e);i.position.set(0,Ys/2+.6,0),i.castShadow=!0,i.receiveShadow=!0,yt(i,.08),t.add(i);for(const g of[-1,1])for(const v of[-1,1])b(g*(ui/2-2.2),Ys/2+.6,v*(fi/2-2.2),5.6,Ys+.4,5.6,"#c5886c",.05,t);const o=Le({map:NT()});for(const g of[-1,1]){const v=g*(fi/2+2.2);b(0,5.2,v,34,9.2,5.2,"#e6ded0",.05,t),b(0,9.9,v,36.4,.8,6.2,"#4b505c",.04,t),b(0,3,v+g*2.2,22,5.6,1,"#2e3e52",.02,t),pe(18.5,3.7,o,0,8.1,v+g*2.75,0,g>0?0:Math.PI,t)}for(const g of[-1,1]){const v=g*(ui/2+2);b(v,5,0,4.8,8.8,28,"#e6ded0",.04,t),b(v,9.6,0,5.8,.8,30,"#4b505c",.04,t),b(v+g*2,2.8,0,1,5.2,18,"#2e3e52",.02,t)}const s=DT(),r=new It({map:IT(),gradientMap:zt}),a=new ve(s,r);a.castShadow=!0,a.receiveShadow=!0,t.add(a),t.add(new Ar(new sd(s,20),new no({color:"#2a2c4a"}))),b(0,Ys+.35,0,ui+8.6,.7,fi+8.6,"#393e48",.05,t),b(0,24.55,0,101.5,.55,71.5,"#d6a354",.04,t),b(0,25.4,0,58,1.4,34,"#e6ded0",.04,t);const c=new ve(new nt(54,1.9,30),Ge("#9ed9f0",{transparent:!0,opacity:.74}));c.position.set(0,26.2,0),yt(c,.03),t.add(c);const l=Math.cos(sf),u=Math.sin(sf),f=[[-ui/2-.5,-fi/2-.5],[ui/2+.5,-fi/2-.5],[ui/2+.5,fi/2+.5],[-ui/2-.5,fi/2+.5]].map(([g,v])=>[as[0]+g*l+v*u,as[1]-g*u+v*l]),d=f.map(g=>g[0]),h=f.map(g=>g[1]);kt(f,[Math.min(...d),Math.max(...d),Math.min(...h),Math.max(...h)])}const OT={id:"taipei-main-station",name:"臺北車站（四鐵共構主體建築）",category:"building",interactive:!0,position:as,replacesOsmIds:[23641610],cameraView:{pos:[-1835,36,-772],target:[-1807,13,-908]},build:UT,interactions:[{id:"taipei-main-concourse",label:"臺北車站大廳與高鐵／捷運轉乘",position:[-1820,-838],radius:10.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{Xc("taipei-main",{openDialog:t,closeDialog:e,teleport:n})}}],zones:[{priority:76,test:({x:t,z:e})=>Math.hypot(t-as[0],e-as[1])<=92?"中正區・臺北車站廣場":null}]},FT=Object.freeze(Object.defineProperty({__proto__:null,default:OT},Symbol.toStringTag,{value:"Module"}));function zT(t){return Re(384,128,(e,n,i)=>{e.fillStyle="#1e2742",e.fillRect(0,0,n,i),e.strokeStyle="#eef2f7",e.lineWidth=6,e.strokeRect(4,4,n-8,i-8),e.fillStyle="#0070bd",e.beginPath(),e.arc(46,i/2,26,0,Math.PI*2),e.fill(),e.fillStyle="#008659",e.beginPath(),e.moveTo(28,i/2-4),e.lineTo(64,i/2-4),e.lineTo(46,i/2+22),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.font='900 26px "Noto Sans TC", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("M",46,i/2-2);let o=88;t.codes.forEach((s,r)=>{var l;const a=t.lines[r]||t.lines[0],c=((l=Bi[a])==null?void 0:l.color)||"#0070bd";e.fillStyle=c,e.fillRect(o,18,72,28),e.fillStyle=a==="O"||a==="Y"?"#232a4d":"#ffffff",e.font='900 18px "Noto Sans TC", sans-serif',e.textAlign="center",e.fillText(s,o+36,33),o+=80}),e.fillStyle="#ffffff",e.font='900 34px "Noto Sans TC", sans-serif',e.textAlign="left",e.fillText(t.name,88,84)})}function BT(t){const[e,n]=t.pos,o={"+z":0,"-z":Math.PI,"+x":Math.PI/2,"-x":-Math.PI/2}[t.facing]??0,s=new le;s.position.set(e,0,n),s.rotation.y=o,$e.add(s);const r=Bi[t.lines[0]]||Bi.BL;b(0,.12,0,5.4,.24,5.2,"#b9b8b2",.02,s),b(0,.25,-.35,3.4,.06,3,"#2a2c4a",0,s);for(let m=0;m<4;m++)b(0,.28+m*.06,.7-m*.38,3,.08,.34,"#9d9fa3",.01,s);for(const[m,p]of[[-2.2,-2],[2.2,-2],[-2.2,2],[2.2,2]])b(m,1.85,p,.22,3.4,.22,"#3f3a36",.02,s);b(0,1.3,-2,4.4,2.3,.2,"#d8d2c5",.02,s),b(-2.2,.85,0,.16,1.4,4,"#8a929a",.015,s),b(2.2,.85,0,.16,1.4,4,"#8a929a",.015,s);const a=new ve(new nt(5.6,.14,5.4),Ge("#7dc4e4",{transparent:!0,opacity:.72}));a.position.set(0,3.7,0),a.rotation.x=-.1,a.castShadow=!0,s.add(a),b(0,3.45,2.35,5.5,.22,.18,r.color,.02,s);const c=zT(t),l=Le({map:c});pe(3.6,1.2,l,0,3,2.48,0,0,s),pe(3.6,1.2,l,0,3,2.32,0,Math.PI,s),Oe(3,1.3,"#f0c94a",0,.03,3.25,s);const u=Math.cos(o),f=Math.sin(o),d=(m,p)=>[e+m*u+p*f,n-m*f+p*u],h=[d(-2.55,-2.35),d(2.55,-2.35),d(-2.55,2.15),d(2.55,2.15)],g=h.map(m=>m[0]),v=h.map(m=>m[1]);St(Math.min(...g),Math.max(...g),Math.min(...v),Math.max(...v))}const Fi=Ad();function kT(){for(const t of Fi)BT(t)}var Sm,bm,xm,Mm,wm;const GT={id:"taipei-mrt",name:"台北捷運五區路網",category:"landmark",interactive:Fi.length>0,ignoreMapBounds:!0,position:((Sm=Fi[0])==null?void 0:Sm.pos)||[-204,-278],cameraView:{pos:[(((bm=Fi[0])==null?void 0:bm.pos[0])??-204)+16,9,(((xm=Fi[0])==null?void 0:xm.pos[1])??-278)+16],target:[((Mm=Fi[0])==null?void 0:Mm.pos[0])??-204,2.4,((wm=Fi[0])==null?void 0:wm.pos[1])??-278]},build:kT,interactions:Fi.map(t=>({id:`mrt-${t.id}`,label:`搭乘台北捷運（${t.name}）`,position:t.spawn,radius:4.2,onInteract:({openDialog:e,closeDialog:n,teleport:i})=>{Xc(t.id,{openDialog:e,closeDialog:n,teleport:i})}})),zones:Fi.map(t=>({priority:72,test:({x:e,z:n})=>Math.hypot(e-t.pos[0],n-t.pos[1])<=6.5?`台北捷運｜${t.name}`:null}))},HT=Object.freeze(Object.defineProperty({__proto__:null,default:GT},Symbol.toStringTag,{value:"Module"})),Gn=[4636,4552],VT=Math.PI;function WT(){return Re(768,160,(t,e,n)=>{t.fillStyle="#4f6d54",t.fillRect(0,0,e,n),t.strokeStyle="#ece6d8",t.lineWidth=6,t.strokeRect(6,6,e-12,n-12),t.fillStyle="#ffffff",t.beginPath(),t.arc(82,n/2,46,0,Math.PI*2),t.fill(),t.fillStyle="#232a4d",t.beginPath(),t.arc(54,44,15,0,Math.PI*2),t.arc(110,44,15,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(66,74,11,13,.2,0,Math.PI*2),t.ellipse(98,74,11,13,-.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(82,95,6,0,Math.PI*2),t.fill(),t.fillStyle="#fffaef",t.font='900 54px "Noto Sans TC", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("臺北市立動物園",152,62),t.fillStyle="#ffd166",t.font='900 30px "M PLUS Rounded 1c", sans-serif',t.fillText("TAIPEI ZOO  ・  SINCE 1914",154,116)})}function XT(t="《重返伊甸園》"){return Re(512,224,(e,n,i)=>{const o=["#7eb670","#a9d08e","#76b5c5","#f3c669","#df8c6c"],s=n/8,r=i/4;for(let a=0;a<8;a++)for(let c=0;c<4;c++)e.fillStyle=o[(a*3+c*2)%o.length],e.fillRect(a*s,c*r,s,r);e.fillStyle="rgba(255, 250, 239, 0.28)",e.fillRect(0,0,n,i),e.fillStyle="#ffffff",e.beginPath(),e.arc(118,128,38,0,Math.PI*2),e.fill(),e.fillStyle="#232a4d",e.beginPath(),e.arc(92,94,14,0,Math.PI*2),e.arc(144,94,14,0,Math.PI*2),e.arc(105,124,9,0,Math.PI*2),e.arc(131,124,9,0,Math.PI*2),e.fill(),e.fillStyle="#f5c142",e.fillRect(236,62,24,118),e.fillRect(236,46,46,22),e.fillStyle="#8c5024",e.fillRect(242,78,12,12),e.fillRect(240,108,14,14),e.fillRect(244,140,12,12),e.fillStyle="#6c7a89",e.fillRect(324,102,74,58),e.fillRect(392,116,16,48),e.fillStyle="#232a4d",e.fillRect(436,108,32,62),e.fillStyle="#ffffff",e.fillRect(444,120,16,42),e.strokeStyle="#2a2c4a",e.lineWidth=6,e.strokeRect(3,3,n-6,i-6),e.fillStyle="#232a4d",e.font='900 18px "Noto Sans TC", sans-serif',e.textAlign="right",e.fillText(t,n-16,28)})}function $T(){return Re(512,512,(t,e,n)=>{t.fillStyle="#e6decb",t.fillRect(0,0,e,n);const i=[[230,"#d8c9ae"],[182,"#c8b28d"],[136,"#7eb670"],[96,"#f4e8cd"],[48,"#cf856b"]];for(const[o,s]of i)t.fillStyle=s,t.beginPath(),t.arc(e/2,n/2,o,0,Math.PI*2),t.fill();t.strokeStyle="#2a2c4a",t.lineWidth=4,t.beginPath(),t.arc(e/2,n/2,182,0,Math.PI*2),t.arc(e/2,n/2,96,0,Math.PI*2),t.stroke()})}function YT(t,e,n){const i=new le;i.position.set(t,0,e),n.add(i),b(0,.22,0,1.8,.44,1.8,"#c9bea9",.02,i),b(0,.9,0,1.05,1.05,.9,"#f8f7f2",.02,i),b(0,1.62,.05,.88,.78,.82,"#f8f7f2",.02,i),b(-.34,2.04,.02,.26,.26,.22,"#232a4d",.01,i),b(.34,2.04,.02,.26,.26,.22,"#232a4d",.01,i),b(-.2,1.66,.46,.18,.22,.06,"#232a4d",0,i),b(.2,1.66,.46,.18,.22,.06,"#232a4d",0,i),b(-.46,.85,.26,.26,.56,.34,"#232a4d",.01,i),b(.46,.85,.26,.26,.56,.34,"#232a4d",.01,i),b(.34,1.08,.44,.1,.95,.1,"#4fa85a",.01,i)}function qT(t,e,n){const i=new le;i.position.set(t,0,e),n.add(i),b(0,.22,0,1.7,.44,1.7,"#c9bea9",.02,i),b(0,1.4,0,.75,.82,1.15,"#f5c142",.02,i);for(const[o,s]of[[-.24,-.35],[.24,-.35],[-.24,.35],[.24,.35]])b(o,.78,s,.18,.76,.18,"#e3ae32",.01,i);b(0,2.7,.35,.34,1.95,.36,"#f5c142",.02,i),b(0,3.72,.54,.42,.36,.68,"#f5c142",.02,i),b(-.1,4.02,.42,.08,.24,.08,"#8c5024",0,i),b(.1,4.02,.42,.08,.24,.08,"#8c5024",0,i),b(.22,2.55,.35,.06,.28,.22,"#9c5b28",0,i),b(-.22,3.05,.35,.06,.24,.2,"#9c5b28",0,i)}function ZT(){const t=new le;t.position.set(Gn[0],0,Gn[1]),t.rotation.y=VT,$e.add(t),Oe(26,22,"#dcd2bd",0,.015,2.5,t);const e=Le({map:$T()});pe(13.5,13.5,e,0,.028,7.2,-Math.PI/2,0,t);for(const o of[-8.2,-4.6,4.6,8.2])b(o,2.8,0,1.35,5.6,1.5,"#dfd5c3",.03,t),b(o,.45,0,1.55,.9,1.72,"#a99f8e",.02,t);b(0,5.85,0,19.2,1.45,2.5,"#e8dfd0",.03,t),b(0,6.72,0,20.6,.42,3.3,"#5a7f61",.03,t),b(0,7.05,0,14.5,.32,2.7,"#cf856b",.02,t);const n=Le({map:WT()});pe(11.4,2.38,n,0,5.85,1.3,0,0,t),pe(11.4,2.38,n,0,5.85,-1.3,0,Math.PI,t);const i=Le({map:XT("《重返伊甸園》")});for(const o of[-1,1]){const s=o*6.4;b(s,2.35,-.1,2.9,4.7,.85,"#cbbba0",.02,t),pe(2.6,1.35,i,s,2.75,.38,0,0,t)}for(const o of[-1,1]){const s=o*6.6;b(s,1.55,3.6,2.8,3.1,2.6,"#ece4d3",.025,t),b(s,3.25,3.6,3.3,.32,3.1,"#5a7f61",.02,t);const r=new ve(new nt(2.1,1.25,.14),Ge("#8ad0eb",{transparent:!0,opacity:.72}));r.position.set(s,1.95,4.92),yt(r,.015),t.add(r)}for(const o of[-2.8,-1.4,0,1.4,2.8])b(o,.55,.5,.24,1.1,1.35,"#8a929e",.015,t);YT(-5.2,8.2,t),qT(5.2,8.2,t),Dt(-11.2,7,1.15,t),Dt(11.2,7,1.15,t),St(Gn[0]-9.2,Gn[0]-4.1,Gn[1]-5.1,Gn[1]+1,{maxY:6.8}),St(Gn[0]+4.1,Gn[0]+9.2,Gn[1]-5.1,Gn[1]+1,{maxY:6.8})}const jT={id:"taipei-zoo-gate",name:"臺北市立動物園大門",category:"landmark",interactive:!0,position:Gn,replacesOsmIds:[877544177],cameraView:{pos:[4636,10.5,4524],target:[4636,3.4,4552]},build:ZT,interactions:[{id:"zoo-guide",label:"臺北市立動物園入口導覽",position:[4636,4541],radius:6.2,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"臺北市立動物園｜大門入口廣場",text:`創立於 1914 年、台灣面積最大的公立動物園！
大門前方為《渾然天成》同心圓廣場與可愛的大貓熊、長頸鹿迎賓雕塑；門樓兩側鑲嵌著《重返伊甸園》彩色動物磁磚壁畫。

往東進入園區可造訪大貓熊館、無尾熊館、昆蟲館與教育中心；往西南步行或搭車可轉乘「貓空纜車」！`,choices:[{label:"前往貓空纜車動物園站",sub:"步行約 550 公尺｜搭「貓纜之眼」水晶車廂眺望山景",badge:"纜車",badgeColor:"#2fc4ae",onSelect:()=>{e(),n(4146,4824,{transitionLabel:"前往｜貓空纜車動物園站"})}},{label:"前往捷運動物園站（BR01）",sub:"搭台北捷運前往台北車站、政治大學或大安區",badge:"BR01",badgeColor:"#c48c31",onSelect:()=>{e(),n(4534.1,4570.4,{transitionLabel:"前往｜捷運動物園站"})}}],autoOpenUrl:!1})}}],zones:[{priority:75,test:({x:t,z:e})=>Math.hypot(t-Gn[0],e-Gn[1])<=18?"臺北市立動物園・大門廣場":null}]},KT=Object.freeze(Object.defineProperty({__proto__:null,default:jT},Symbol.toStringTag,{value:"Module"})),qi=[-4340,8062],ya=.258;function JT(){return Re(256,256,(t,e,n)=>{t.fillStyle="#b8b4ab",t.fillRect(0,0,e,n),t.strokeStyle="rgba(72, 74, 88, 0.22)",t.lineWidth=3;for(let i=0;i<n;i+=64)t.beginPath(),t.moveTo(0,i),t.lineTo(e,i),t.stroke();for(let i=0;i<e;i+=128)t.beginPath(),t.moveTo(i,0),t.lineTo(i,n),t.stroke();t.fillStyle="rgba(72, 74, 88, 0.28)";for(let i=16;i<n;i+=64)for(let o=24;o<e;o+=64)t.beginPath(),t.arc(o,i,2.5,0,Math.PI*2),t.fill()},[2,2])}function QT(){return Re(512,144,(t,e,n)=>{t.fillStyle="#aba69c",t.fillRect(0,0,e,n),t.strokeStyle="#3b3e4f",t.lineWidth=5,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#232a4d",t.font='900 58px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("東海大學",e/2,58),t.fillStyle="#4a4e5e",t.font='700 22px "M PLUS Rounded 1c", sans-serif',t.fillText("TUNGHAI UNIVERSITY",e/2,110)})}function eE(){return Re(128,512,(t,e,n)=>{t.fillStyle="#bfbbaeff",t.fillStyle="#bfbbae",t.fillRect(0,0,e,n),t.strokeStyle="#2a2c4a",t.lineWidth=5,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#1f2848",t.font='900 72px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",["東","海","大","學"].forEach((o,s)=>{t.fillText(o,e/2,80+s*112)})})}function tE(t,e,n,i){const o=Math.cos(ya),s=Math.sin(ya),r=[[-n,-i],[n,-i],[n,i],[-n,i]].map(([l,u])=>[qi[0]+(t+l)*o+(e+u)*s,qi[1]-(t+l)*s+(e+u)*o]),a=r.map(l=>l[0]),c=r.map(l=>l[1]);return{pts:r,bbox:[Math.min(...a),Math.max(...a),Math.min(...c),Math.max(...c)]}}function rf(t,e,n,i){const{pts:o,bbox:s}=tE(t,e,n/2,i/2);kt(o,s)}function nE(){const t=new le;t.position.set(qi[0],0,qi[1]),t.rotation.y=ya,$e.add(t);const e=new It({map:JT(),gradientMap:zt});Oe(38,18,"#8cc468",0,.015,2,t),Oe(11.4,24,"#5f6775",0,.02,4,t),Oe(38,3.2,"#d8d2c3",0,.022,-6.5,t);const n=-11.5,i=-2.8;b(n,.3,i,3.2,.6,3.2,"#99958c",.025,t),b(n,7.6,i,2.35,15,2.15,e,.04,t),b(n,15.2,i,2.6,.45,2.4,"#8d8980",.02,t);const o=Le({map:eE()});pe(1.45,5.6,o,n+1.2,11.4,i,0,Math.PI/2,t),pe(1.45,5.6,o,n-1.2,11.4,i,0,-Math.PI/2,t),pe(1.45,5.6,o,n,11.4,i-1.1,0,Math.PI,t),rf(n,i,2.8,2.8);for(const f of[-1,1]){const d=f*11.4;b(d,1.05,0,11.2,2.1,.9,e,.03,t),b(d,2.2,0,11.4,.24,1.08,"#969289",.02,t);for(const h of[-3.6,0,3.6])b(d+h,.9,-1.35,3.2,1.4,1.1,"#4f914f",.02,t);rf(d,0,11.2,1.2)}const s=Le({map:QT()});pe(5.6,1.56,s,11.4,1.15,-.48,0,Math.PI,t),pe(5.6,1.56,s,-11.4,1.15,-.48,0,Math.PI,t);const r=-8.4,a=5.4;b(r,1.55,a,4.4,3.1,3.6,"#ece6d8",.03,t),b(r,3.25,a-.3,5.6,.32,4.8,"#9e9a91",.025,t);const c=new ve(new nt(3.8,1.25,3.72),Ge("#2e3e52",{transparent:!0,opacity:.85}));c.position.set(r,1.85,a),yt(c,.015),t.add(c),rf(r,a,4.6,3.8);const l=Math.cos(ya),u=Math.sin(ya);for(const[f,d,h]of[[-16.2,4.2,1.25],[16.2,4.2,1.25],[-15.5,-5,1.1],[15.5,-5,1.1]])Dt(qi[0]+f*l+d*u,qi[1]-f*u+d*l,h)}const iE={id:"tunghai-gate",name:"東海大學正門（台灣大道校門）",category:"landmark",interactive:!0,position:qi,cameraView:{pos:[-4346,9.5,8030],target:[-4340,5.2,8062]},build:nE,interactions:[{id:"tunghai-gate-guide",label:"東海大學正門導覽與計程車",position:[-4336,8092],radius:7.5,onInteract:({openDialog:t,closeDialog:e,teleport:n})=>{t({title:"東海大學｜台灣大道正門（1979 詹耀文設計）",text:`東海大學正門體現「從土地上長出來的建築」減法美學：沒有華麗高聳牌樓，而是由 15 公尺高的現代主義清水混凝土高塔、退縮式警衛管理室與鑲嵌于右任書法「東海大學」的清水模矮牆組成。

沿著約農路與鳳尾竹綠意往前，即可抵達文理大道與路思義教堂。`,choices:[{label:"前往路思義教堂（Luce Memorial Chapel）",sub:"參觀貝聿銘與陳其寬設計之金黃琉璃菱形磚雙曲教堂",badge:"教堂",badgeColor:"#d9a036",onSelect:()=>{e==null||e(),n==null||n(-4545.2,8445,{transitionLabel:"校園巡禮｜前往路思義教堂"})}},{label:"前往東海大學乳品小棧",sub:"品嚐東海牧場鮮乳與實習冰淇淋",badge:"乳品",badgeColor:"#2fc4ae",onSelect:()=>{e==null||e(),n==null||n(-4069,8392,{transitionLabel:"校園巡禮｜前往東海乳品小棧"})}},{label:"搭計程車返回高鐵台中站",sub:"搭乘台灣小黃前往臺中烏日高鐵站轉乘台灣高鐵",badge:"TAXI",badgeColor:"#e8a800",onSelect:()=>{e==null||e(),n==null||n(-3007,15915,{transitionLabel:"搭乘計程車｜東海大學 ➔ 高鐵台中站"})}}],autoOpenUrl:!1})}}],zones:[{priority:82,test:({x:t,z:e})=>Math.hypot(t-qi[0],e-qi[1])<=26?"東海大學・台灣大道正門":null}]},oE=Object.freeze(Object.defineProperty({__proto__:null,default:iE},Symbol.toStringTag,{value:"Module"})),ra=[4206.04,5551.77],Hs=[4205.92,5513.59],Kp=[4174.3,5571.29],sE=.244,Rl=[4160.39,5527.26],Qr=.246,Jp=[[4200.93,5510.12],[4196.01,5505.99],[4170.26,5485.36],[4120.77,5517.71],[4126.16,5525.6],[4113.18,5533.55],[4116.18,5538.17],[4109.53,5542.14],[4096.64,5524.21],[4102.65,5520.02],[4098.79,5513.69],[4159.87,5473.42],[4174.9,5467.83],[4204,5493.11],[4201.77,5496.02],[4204,5497.44],[4204.27,5508.47]],rE=[[4155.74,5587.97],[4157.27,5593.24],[4200.83,5582.51],[4200.06,5579.35],[4199.33,5576.41],[4202.43,5575.64],[4200.61,5568.29],[4204.62,5567.19],[4200.58,5549.76],[4196.9,5550.67],[4144.76,5563.67],[4151.04,5589.22]],aE=[[4194.85,5518.8],[4201.24,5518.7],[4201.36,5525.62],[4201.47,5532.47],[4195.08,5532.58]],lE=[[4115.01,5548.21],[4120.09,5544.87],[4125.43,5552.99],[4120.35,5556.33],[4117.69,5552.27]],cE=[[4206.16,5589.44],[4152.21,5601.15],[4150.64,5595.67],[4144.54,5574.34],[4141.77,5575.16],[4132.94,5577.8],[4118.77,5557.51],[4125.43,5552.99],[4120.09,5544.87],[4113.07,5549.3],[4112.51,5548.51],[4109.56,5544.36],[4090.66,5517.89],[4132.52,5488.77],[4151.46,5475.32],[4161.71,5469.3],[4185.47,5461.17],[4195.54,5467.95]],uE=[[4195.54,5467.95],[4205.8,5474.85],[4206,5486.27],[4205.92,5513.59],[4205.93,5518.47],[4194.85,5518.8],[4195.08,5532.58],[4205.98,5532.36],[4206.04,5551.77],[4206.16,5589.44]],fE=[{x:4206.04,z:5551.77,radius:4.5},{x:4205.92,z:5513.59,radius:3.5},{x:4195.54,z:5467.95,radius:3.5},{x:4150.64,z:5595.67,radius:3.5},{x:4109.56,z:5544.36,radius:3.2},{x:4201.36,z:5525.62,radius:4.5}];function dE(t){const e=new Cr;e.moveTo(t[0][0],-t[0][1]);for(let n=1;n<t.length;n++)e.lineTo(t[n][0],-t[n][1]);return e.closePath(),e}function Qp(t,e,n="#2f6f4f"){return Re(512,136,(i,o,s)=>{i.fillStyle=n,i.fillRect(0,0,o,s),i.strokeStyle="#f0c94a",i.lineWidth=5,i.strokeRect(5,5,o-10,s-10),i.fillStyle="#ffffff",i.font='900 38px "Noto Serif TC", "Noto Sans TC", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(t,o/2,50),i.fillStyle="#f0c94a",i.font='900 18px "M PLUS Rounded 1c", sans-serif',i.fillText(e,o/2,98)})}function hE(){return Re(128,128,(t,e,n)=>{t.fillStyle="#f2eadc",t.fillRect(0,0,e,n),t.fillStyle="rgba(42, 44, 74, 0.14)",t.fillRect(0,n-8,e,6);for(const i of[14,72])t.fillStyle="#5e9678",t.fillRect(i,18,42,68),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fillRect(i+4,22,14,58),t.fillStyle="#bfa98a",t.fillRect(i-2,86,46,7)},[.32,.32])}function pE(){return Re(512,512,(t,e,n)=>{t.fillStyle="#487aa1",t.fillRect(0,0,e,n),t.fillStyle="#c2694f",t.fillRect(28,28,e/2-42,n-56),t.fillRect(e/2+14,28,e/2-42,n-56),t.strokeStyle="#f8f6ee",t.lineWidth=5;for(const i of[28,e/2+14]){const o=e/2-42,s=n-56;t.strokeRect(i,28,o,s),t.beginPath(),t.moveTo(i,n/2),t.lineTo(i+o,n/2),t.stroke(),t.beginPath(),t.arc(i+o/2,n/2,26,0,Math.PI*2),t.stroke()}})}function mE(t,e,n,i){b(e,1.5,n,.15,3,.15,"#232a4d",.015,t),b(e,2.95,n+i*.42,.11,.11,.84,"#232a4d",.01,t),b(e,3.15,n+i*.84,1.35,.9,.08,"#f8f6ee",.015,t),b(e,2.86,n+i*1,.44,.06,.44,"#e26a2c",.01,t)}function gE(t,e,n,i,o=28){const s=dE(t),r=new hr(s,{depth:e,bevelEnabled:!1});r.rotateX(-Math.PI/2);const a=new ve(r,n);a.castShadow=!0,a.receiveShadow=!0,$e.add(a);const c=new us(s);c.rotateX(-Math.PI/2),c.translate(0,e+.025,0);const l=new ve(c,Ge(i));l.castShadow=!0,l.receiveShadow=!0,$e.add(l);const u=new sd(r,o),f=new Ar(u,new no({color:"#2a2c4a"}));$e.add(f)}function em(t,e,n,i,o,s){const r=new le;r.position.set(t,0,e),r.rotation.y=o,$e.add(r),b(-n/2+.22,1.35,0,.35,2.7,i-.6,"#d8d2c4",.02,r),b(n/2-.22,1.35,0,.35,2.7,i-.6,"#d8d2c4",.02,r),b(0,2.85,0,n+.4,.32,i+.4,"#5c7686",.025,r),b(0,3.05,0,n+.5,.12,i+.5,"#f0c94a",.015,r),Lr("P 地下停車場",0,2.35,i/2+.22,"s",{w:2.8,h:.58,color:"#ffffff",plate:"#1f3c8f",parent:r}),kt(s)}function vE(){const t=new le;t.position.set(4156,0,5532),t.rotation.y=Qr,$e.add(t),Oe(92,108,"#95c96b",0,.01,0,t),Oe(72,68,"#dcd4c4",4,.016,0,t);const e=new le;e.position.set(4195,0,5548),e.rotation.y=Qr,$e.add(e),Oe(26,12,"#e2d5bf",0,.02,0,e);const n=new It({map:hE(),gradientMap:zt});gE(Jp,13.2,n,"#cfc8bc"),Lr("萬興國小教學大樓",4172,5.2,5488,"s",{w:5.2,h:.9,color:"#ffffff",plate:"#2f6f4f"}),kt(Jp);const i=new le;i.position.set(Kp[0],0,Kp[1]),i.rotation.y=sE,$e.add(i);const o=57,s=25.8,r=14.5;v2(-o/2,o/2,0,10.6,-s/2,s/2,{wall:"#eadbc5",frame:"#f4f0e4",sill:"#c77563"},3.8,3,.05,i),b(0,12.5,0,o+.2,3.8,s+.2,"#5c7686",.03,i),b(0,r+.25,0,o+.7,.5,s+.7,"#d8d2c4",.025,i),b(0,r+1.1,0,34,1.3,12,"#85a7b8",.02,i),b(0,r+1.85,0,34.6,.24,12.6,"#2f6f4f",.02,i);const a=Le({map:Qp("萬興國小活動中心","SPORT & SWIMMING CENTER","#1f3c8f")});pe(6.4,1.65,a,o/2+.2,7.6,0,0,Math.PI/2,i),pe(6.4,1.65,a,0,7.6,-s/2-.2,0,Math.PI,i),kt(rE),em(4198.2,5525.6,6.4,13.8,0,aE),em(4120.2,5550.6,6.2,9.8,-.99,lE);const c=new le;c.position.set(Rl[0],0,Rl[1]),c.rotation.y=Qr,$e.add(c);const l=30.8,u=29.2;Oe(l+2.2,u+2.2,"#e2d5bf",0,.018,0,c),Oe(l,u,Le({map:pE()}),0,.026,0,c);const f=Math.sin(Qr),d=Math.cos(Qr);for(const m of[-7.4,7.4])for(const[p,y]of[[-13,1],[13,-1]])mE(c,m,p,y),Mn(Rl[0]+m*d+p*f,Rl[1]-m*f+p*d,.24);const h=new le;h.position.set(ra[0],0,ra[1]),h.rotation.y=Math.PI/2,$e.add(h);for(const m of[-3.6,3.6])b(m,1.95,0,.9,3.9,.9,"#f0c94a",.025,h),b(m,4.05,0,1.12,.28,1.12,"#2f6f4f",.02,h),Mn(ra[0],ra[1]-m,.56);b(0,4.15,0,8.8,.65,1.05,"#2f6f4f",.02,h);const g=Qp("臺北市萬興國民小學","WANXING ELEMENTARY SCHOOL","#2f6f4f");pe(5.4,1.4,Le({map:g}),0,4.18,.58,0,0,h),pe(5.4,1.4,Le({map:g}),0,4.18,-.58,0,Math.PI,h),b(5.4,1.35,-.6,2.6,2.7,2.4,"#f2eadc",.02,h),b(5.4,2.8,-.6,2.9,.24,2.7,"#2f6f4f",.015,h),kt([[4204.2,5545.1],[4206.8,5545.1],[4206.8,5547.7],[4204.2,5547.7]]);for(const m of[-2.4,2.4])b(Hs[0],1.4,Hs[1]+m,.6,2.8,.6,"#f0c94a",.02),b(Hs[0],2.9,Hs[1]+m,.74,.2,.74,"#2f6f4f",.015),Mn(Hs[0],Hs[1]+m,.36);const v={closed:!1,wallH:1.05,railH:1.78,wallColor:"#eee5d3",capColor:"#d99e4b",railColor:"#2f6f4f",gates:fE};b0(cE,v),b0(uE,v);for(const[m,p,y]of[[4201,5562,1.05],[4201,5542,1.05],[4188,5518,1.1],[4130,5542,1],[4136,5572,1.1]])Dt(m,p,y)}const yE={id:"wanxing-elementary-school",name:"臺北市文山區萬興國民小學",category:"landmark",interactive:!0,position:ra,replacesOsmIds:[511012209,511012211,511012215,511012216],cameraView:{pos:[4240,16,5562],target:[4175,5,5535]},build:vE,interactions:[{id:"wanxing-info",label:"查看萬興國小導覽",position:[4209.5,5551.8],radius:4.5,onInteract:({openDialog:t})=>{t({title:"臺北市文山區萬興國民小學",text:"位於文山區秀明路二段 114 號，包含 L 型教學大樓、活動中心（萬興國小運動中心／游泳池）與雙全場籃球場；正門外秀明路二段即設有「萬興國小公車站」可轉乘前往動物園與政大各校區！"})}}],zones:[{priority:74,test:({x:t,z:e})=>t>=4090&&t<=4210&&e>=5461&&e<=5602?"秀明路・萬興國小":null}]},_E=Object.freeze(Object.defineProperty({__proto__:null,default:yE},Symbol.toStringTag,{value:"Module"})),os=[];function SE(t){if(!Array.isArray(t))return os;for(const e of t){if(!e||!e.id)continue;const n={id:String(e.id).trim(),name:String(e.name||e.id).trim(),district:String(e.district||"daan").trim().toLowerCase(),districtLabel:String(e.districtLabel||e.district||"同區").trim(),pos:Array.isArray(e.pos)?[...e.pos]:[0,0],standPos:Array.isArray(e.standPos)?[...e.standPos]:Array.isArray(e.pos)?[e.pos[0],e.pos[1]+3.5]:[0,3.5],yaw:Number(e.yaw)||0,sub:String(e.sub||"").trim()},i=os.findIndex(o=>o.id===n.id);i>=0?os[i]=n:os.push(n)}return os}function Y2(t){return os.find(e=>e.id===t)||null}function bE(t){const e=Y2(t);return e?os.filter(n=>n.district===e.district&&n.id!==e.id):[]}function xE(t,{openDialog:e,closeDialog:n,teleport:i}={}){const o=Y2(t);if(!o||typeof e!="function")return!1;const s=bE(o.id),r=s.map(a=>({label:a.name,sub:a.sub||`${a.districtLabel}公車站牌`,badge:"公車",badgeColor:"#2f6f4f",onSelect:()=>{n==null||n(),i==null||i(a.standPos[0],a.standPos[1],{transitionLabel:`搭乘${o.districtLabel}公車｜${o.name} ➔ ${a.name}`})}}));return e({title:`${o.districtLabel}公車｜${o.name}`,text:s.length>0?`${o.sub}
可由此站搭乘公車前往同行政區（${o.districtLabel}）其餘 ${s.length} 座站牌：`:`${o.sub}
目前${o.districtLabel}尚無其他公車站牌。`,choices:r,autoOpenUrl:!1}),!0}const _a=[{id:"bus-zoo",name:"動物園前公車站",district:"wenshan",districtLabel:"文山區",pos:[4616,4526],standPos:[4616,4529.5],yaw:0,sub:"臺北市立動物園大門前｜棕線／綠線公車起站"},{id:"bus-nccu-gate",name:"政大門口公車站",district:"wenshan",districtLabel:"文山區",pos:[4124,5790],standPos:[4124,5793.5],yaw:0,sub:"指南路二段・國立政治大學校門前"},{id:"bus-nccu-es",name:"政大實小公車站",district:"wenshan",districtLabel:"文山區",pos:[4534.5,6088],standPos:[4536.8,6088],yaw:Math.PI/2,sub:"指南路三段・政大實小／北政國中／清溪綠地"},{id:"bus-nccu-ahs",name:"政大附中公車站",district:"wenshan",districtLabel:"文山區",pos:[5035,5833],standPos:[5036.8,5835.6],yaw:.6,sub:"政大三街・政大附中校門前"},{id:"bus-wanxing-es",name:"萬興國小公車站",district:"wenshan",districtLabel:"文山區",pos:[4209.8,5558.5],standPos:[4212,5558.5],yaw:Math.PI/2,sub:"秀明路二段114號・萬興國小正門旁"},{id:"bus-dacheng-hs",name:"大誠高中公車站",district:"wenshan",districtLabel:"文山區",pos:[4223.2,5476.7],standPos:[4221,5476.7],yaw:-Math.PI/2,sub:"秀明路二段175號前・大誠高中入口"}];SE(_a);function ME(t){return Re(360,128,(e,n,i)=>{e.fillStyle="#24583c",e.fillRect(0,0,n,i),e.fillStyle="#f0c94a",e.fillRect(0,0,n,28),e.strokeStyle="#fffaef",e.lineWidth=4,e.strokeRect(4,4,n-8,i-8),e.fillStyle="#232a4d",e.font='900 18px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("TAIPEI BUS ・ 公車站",n/2,16),e.fillStyle="#ffffff",e.font='900 32px "Noto Sans TC", sans-serif',e.fillText(t,n/2,74),e.fillStyle="#a8e6a3",e.font='700 14px "Noto Sans TC", sans-serif',e.fillText("動物園 ⇄ 政大 ⇄ 實小 ⇄ 附中 ⇄ 萬興 ⇄ 大誠",n/2,108)})}function wE(t){const e=new le;e.position.set(t.pos[0],0,t.pos[1]),e.rotation.y=t.yaw,$e.add(e),Oe(5.8,3,"#d8d2c4",0,.02,0,e),Oe(5.2,.24,"#f0c94a",0,.026,1.45,e);for(const r of[-1.8,1.8])b(r,1.35,-.8,.16,2.7,.16,"#2f6f4f",.015,e);b(0,2.78,-.3,4.4,.2,1.6,"#f4f0e4",.02,e),b(0,2.94,-.3,4.5,.14,1.7,"#2f6f4f",.015,e),b(0,.44,-.55,2.4,.14,.5,"#a57a4f",.012,e),b(2.45,1.55,-.4,.14,3.1,.14,"#232a4d",.012,e);const n=Le({map:ME(t.name)});pe(1.9,.68,n,2.45,2.6,-.31,0,0,e),pe(1.9,.68,n,2.45,2.6,-.49,0,Math.PI,e);const i=Math.sin(t.yaw),o=Math.cos(t.yaw),s=(r,a)=>[t.pos[0]+r*o+a*i,t.pos[1]-r*i+a*o];kt([s(-2.3,-1.1),s(2.6,-1.1),s(2.6,-.15),s(-2.3,-.15)])}function TE(){for(const t of _a)wE(t)}function EE(t,e){xE(t.id,e)}const AE={id:"wenshan-bus-stops",name:"文山區公車站牌接駁網",category:"landmark",district:"wenshan",interactive:!0,ignoreMapBounds:!0,position:_a[0].pos,cameraView:{pos:[4616,6.2,4506],target:[4616,1.5,4526]},build:TE,interactions:_a.map(t=>({id:t.id,label:`搭乘公車（${t.name}）`,position:[t.pos[0]+Math.sin(t.yaw)*2,t.pos[1]+Math.cos(t.yaw)*2],radius:5.2,onInteract:e=>EE(t,e)})),zones:_a.map(t=>({priority:74,test:({x:e,z:n})=>Math.hypot(e-t.pos[0],n-t.pos[1])<=9?t.name:null}))},CE=Object.freeze(Object.defineProperty({__proto__:null,default:AE},Symbol.toStringTag,{value:"Module"})),At=[4940,7034];function RE(){return Re(512,136,(t,e,n)=>{t.fillStyle="#4e6f56",t.fillRect(0,0,e,n),t.strokeStyle="#ece6d8",t.lineWidth=5,t.strokeRect(5,5,e-10,n-10),t.fillStyle="#fffaef",t.font='900 36px "Noto Serif TC", "Noto Sans TC", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("臺北市指南實驗國民小學",e/2,50),t.fillStyle="#a8e6a3",t.font='900 20px "M PLUS Rounded 1c", sans-serif',t.fillText("ZHINAN EXPERIMENTAL ELEMENTARY SCHOOL",e/2,98)})}function PE(){return Re(320,96,(t,e,n)=>{t.fillStyle="#4e6f56",t.fillRect(0,0,e,n),t.strokeStyle="#fffaef",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#fffaef",t.font='900 32px "Noto Sans TC", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("指南實驗國小 ➔",e/2,n/2+1)})}function LE(){const t=new le;t.position.set(At[0],0,At[1]),$e.add(t),Oe(18,12,"#d8d0c0",0,.02,0,t),Oe(22,10,"#86c35a",0,.015,2,t),Oe(39,4.2,"#dcd4c4",-19.5,.021,0,t),Oe(39,.22,"#9e978b",-19.5,.023,-2.05,t),Oe(39,.22,"#9e978b",-19.5,.023,2.05,t),b(-36,1.3,-2.6,.16,2.6,.16,"#8a6a42",.012,t);const e=Le({map:PE()});e.side=zn,pe(2.4,.72,e,-36,2.28,-2.6,0,0,t),St(At[0]-36.15,At[0]-35.85,At[1]-2.75,At[1]-2.45,{maxY:2.7});for(const n of[-4.2,4.2])b(n,1.9,0,.9,3.8,.9,"#8a6a42",.02,t),b(n,.45,0,1.15,.9,1.15,"#c7bfb0",.02,t),St(At[0]+n-.6,At[0]+n+.6,At[1]-.6,At[1]+.6);b(0,4.05,0,10.6,.45,1.6,"#365842",.025,t),b(-6.6,1.15,0,3.6,2.3,.6,"#ece6d8",.02,t),pe(3.4,.9,Le({map:RE()}),-6.6,1.25,-.35,0,Math.PI,t),St(At[0]-8.4,At[0]-4.8,At[1]-.35,At[1]+.35),b(6.6,.45,0,3.6,.9,1.2,"#4c9a47",.02,t),St(At[0]+4.8,At[0]+8.4,At[1]-.6,At[1]+.6),Dt(At[0]-9.2,At[1]+2.5,1.2),Dt(At[0]+9.2,At[1]+2.5,1.15)}const IE={id:"zhinan-es",name:"臺北市指南實驗國民小學",category:"landmark",interactive:!0,position:At,cameraView:{pos:[4940,7.5,7014],target:[4940,2.2,7034]},build:LE,interactions:[{id:"zhinan-es-info",label:"查看指南國小導覽",position:[4940,7030],radius:3.6,onInteract:({openDialog:t})=>{t({title:"臺北市指南實驗國民小學",text:"坐落於貓空茶鄉清幽綠地之間的森林實驗小學，結合茶文化、生態探索與在地人文課程，沿著指南路三段往下即可回到清溪綠地與政大生活圈！"})}}],zones:[{priority:74,test:({x:t,z:e})=>Math.hypot(t-At[0],e-At[1])<=15?"文山區・指南國小":null}]},NE=Object.freeze(Object.defineProperty({__proto__:null,default:IE},Symbol.toStringTag,{value:"Module"})),DE=[],Mo=new be,tm=new be,wo={r:0,g:0,b:0},qo={r:0,g:0,b:0};function vn(t){return Math.max(0,Math.min(1,t))}function R0(t,e,n){try{t.set(e||n)}catch{t.set(n)}}function q2(t,e="#fae0c8"){R0(Mo,t,e),Mo.getRGB(wo,qt);const n=wo.r,i=wo.g,o=wo.b,s=.299*n+.587*i+.114*o;R0(tm,e,"#fae0c8"),tm.getRGB(qo,qt);const r=s<.78||n<i||n-o>.34;let a=n,c=i,l=o;if(r){const f=vn((.82-s)/.55),d=n<i||n-o>.34?.65:0,h=Math.max(.45,f,d);a=n+(qo.r-n)*h,c=i+(qo.g-i)*h,l=o+(qo.b-o)*h}let u=.299*a+.587*c+.114*l;if(u<.8){const f=vn((.82-u)/Math.max(.05,.89-u));if(a=a+(qo.r-a)*f,c=c+(qo.g-c)*f,l=l+(qo.b-l)*f,u=.299*a+.587*c+.114*l,u<.8&&u>1e-4){const d=.81/u;a=vn(a*d),c=vn(c*d),l=vn(l*d)}}return a<c&&(a=c),c<l&&(c=l),Mo.setRGB(vn(a),vn(c),vn(l),qt),`#${Mo.getHexString()}`}function To(t,{minLuma:e=.26,warmMix:n=.12}={}){R0(Mo,t,"#808080"),Mo.getRGB(wo,qt);let i=wo.r,o=wo.g,s=wo.b;const r=.299*i+.587*o+.114*s;if(r<e)if(r<.03){const a=e;i=vn(a*1.04),o=vn(a*.99),s=vn(a*.94)}else{const a=e/r;if(Math.max(i,o,s)*a<=1)i*=a,o*=a,s*=a;else{const l=vn((e-r)/Math.max(.05,.92-r));i+=(.94-i)*l,o+=(.92-o)*l,s+=(.89-s)*l}}if(n>0){const c=.9411764705882353,l=220/255,u=vn(n);i=i+(1-i)*u,o=o+(c-o)*u,s=s+(l-s)*u}return Mo.setRGB(vn(i),vn(o),vn(s),qt),`#${Mo.getHexString()}`}/*!
 * @pixiv/three-vrm v3.6.1
 * VRM file loader for three.js.
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 */new be;new ge;new F;new F;new F;new F;new F;new F;new F;new F(0,1,0);new F;new F;new F(0,0,1);new F;new F;new F;new F(0,0,1);new F;new F;new F;new F;new F;new F;new F;new F;new F;new F;new lt;new F;new F;new F;new F;new xt;new F;new F;new xt;new F;new F;new xt;new xt;new F;new F;/*!
 * @pixiv/three-vrm-core v3.6.1
 * The implementation of core features of VRM, for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-core is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-mtoon v3.6.1
 * MToon (toon material) module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.6.1
 * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-materials-v0compat v3.6.1
 * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-node-constraint v3.6.1
 * Node constraint module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-node-constraint is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 *//*!
 * @pixiv/three-vrm-springbone v3.6.1
 * Spring bone module for @pixiv/three-vrm
 *
 * Copyright (c) 2019-2026 pixiv Inc.
 * @pixiv/three-vrm-springbone is distributed under MIT License
 * https://github.com/pixiv/three-vrm/blob/release/LICENSE
 */const UE=new Set;new be("#fff1e0");new be;new be;new Tr;const OE=/(?:爺爺|奶奶|阿公|阿嬤|阿伯|伯伯|阿婆|長輩|老太太|老奶奶|老先生|老爺爺|老[鄭王張李陳林黃周吳])|伯$/,FE=/(?:爺爺|奶奶|阿公|阿嬤|阿伯|伯伯|阿婆|長輩|老太太|老奶奶|老先生|老爺爺|老婦人|老人|老伯|年長|銀髮老人|拐杖|駝背)/;function zE(t){if(!t)return!1;const e=String(t.archetype||"").toLowerCase();return e==="cat"||e==="dog"||e==="panda"}function Z2(t){if(!t)return!1;const e=String(t.archetype||"human").toLowerCase();if(e&&e!=="human"||String(t.animation||"").toLowerCase()==="ride")return!1;if(Array.isArray(t.accessories)){for(const s of t.accessories)if(/bike|bicycle|單車|腳踏車/i.test(String(s)))return!1}const i=String(t.name||""),o=String(t.description||"");return OE.test(i)||FE.test(o)}function j2(t){var e,n,i,o,s,r,a;if(t&&((n=(e=t.mixer)==null?void 0:e.stopAllAction)==null||n.call(e),(i=t.scene)!=null&&i.parent&&t.scene.parent.remove(t.scene),Array.isArray(t.instanceMaterials))){for(const c of t.instanceMaterials)if(c){for(const l of["map","emissiveMap","alphaMap"])(o=c[l])!=null&&o.isTexture&&!UE.has(c[l])&&((r=(s=c[l]).dispose)==null||r.call(s));(a=c.dispose)==null||a.call(c)}}}P1();const BE=["map","normalMap","emissiveMap","shadeMultiplyTexture","shadingShiftTexture","matcapTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"],kE=new Set,P0=new WeakMap;new be;new F(1,0,0);new F(0,1,0);new F(0,0,1);function GE(t){if(!t)return!1;const e=String(t.archetype||"human").toLowerCase();if(e==="cyclist")return!0;if(e&&e!=="human")return!1;if(String(t.animation||"").toLowerCase()==="ride")return!0;if(Array.isArray(t.accessories)){for(const n of t.accessories)if(/bike|bicycle|單車|腳踏車/i.test(String(n)))return!0}return!1}function HE(t){if(!t||Z2(t))return!1;if(GE(t))return!0;const e=String(t.archetype||"human").toLowerCase();return!e||e==="human"}const VE=new be("#fff0df"),WE=new be("#3b2d26");function XE(t){var n,i;const e=new Set;if(Array.isArray(t==null?void 0:t.materials))for(const o of t.materials)o&&e.add(o);return(i=(n=t==null?void 0:t.scene)==null?void 0:n.traverse)==null||i.call(n,o=>{if(!(!o.isMesh||!o.material))if(Array.isArray(o.material))for(const s of o.material)s&&e.add(s);else e.add(o.material)}),[...e]}function $E(t){var e,n,i;for(const o of t)P0.has(o)||P0.set(o,{isOutline:!!o.isOutline,isMToon:!!o.isMToonMaterial,shadeColor:(e=o.shadeColorFactor)!=null&&e.isColor?o.shadeColorFactor.clone():null,shadingShift:o.shadingShiftFactor??0,giEqualization:o.giEqualizationFactor??.9,rimColor:(n=o.parametricRimColorFactor)!=null&&n.isColor?o.parametricRimColorFactor.clone():null,rimPower:o.parametricRimFresnelPowerFactor??100,rimLift:o.parametricRimLiftFactor??.1,outlineWidth:o.outlineWidthFactor??6e-4,outlineColor:(i=o.outlineColorFactor)!=null&&i.isColor?o.outlineColorFactor.clone():null})}function YE(t,e=Rn()){var o,s,r,a,c;const n=(t==null?void 0:t.vrm)||t;if(!n)return;const i=XE(n);$E(i);for(const l of i){const u=P0.get(l);if(!u||!u.isMToon)continue;const f=String(l.name||"");/(?:_SKIN\b|Face_00)/i.test(f)?((o=l.shadeColorFactor)!=null&&o.isColor&&l.shadeColorFactor.set("#ffe2ca"),typeof l.shadingShiftFactor=="number"&&(l.shadingShiftFactor=/Face_00_SKIN/i.test(f)?Math.max(u.shadingShift,.48):Math.max(u.shadingShift,.18)),typeof l.giEqualizationFactor=="number"&&(l.giEqualizationFactor=.95),(s=l.parametricRimColorFactor)!=null&&s.isColor&&(l.parametricRimColorFactor.set("#5a432b"),l.parametricRimFresnelPowerFactor=6.5,l.parametricRimLiftFactor=.08)):(u.shadeColor&&((r=l.shadeColorFactor)!=null&&r.isColor)&&(l.shadeColorFactor.copy(u.shadeColor).multiply(VE),l.shadeColorFactor.r=Math.max(l.shadeColorFactor.r,.55),l.shadeColorFactor.g=Math.max(l.shadeColorFactor.g,.55),l.shadeColorFactor.b=Math.max(l.shadeColorFactor.b,.55)),typeof l.giEqualizationFactor=="number"&&(l.giEqualizationFactor=.92),(a=l.parametricRimColorFactor)!=null&&a.isColor&&(l.parametricRimColorFactor.set("#4f3c28"),l.parametricRimFresnelPowerFactor=7.2,l.parametricRimLiftFactor=.06)),typeof l.outlineWidthFactor=="number"&&(l.outlineWidthFactor=u.outlineWidth>0?Math.max(u.outlineWidth,.0012):.0011),(c=l.outlineColorFactor)!=null&&c.isColor&&l.outlineColorFactor.copy(WE)}}function qE(t){var n,i,o,s,r,a;if(!(t!=null&&t.vrm))return;if(Array.isArray(t.attachedObjects))for(const c of t.attachedObjects)(i=(n=c==null?void 0:c.parent)==null?void 0:n.remove)==null||i.call(n,c),(s=(o=c==null?void 0:c.geometry)==null?void 0:o.dispose)==null||s.call(o);t.bikeRig&&j2(t.bikeRig),(r=t.scene)!=null&&r.parent&&t.scene.parent.remove(t.scene);const e=t.vrm.scene;e!=null&&e.parent&&e.parent.remove(e),(a=e==null?void 0:e.traverse)==null||a.call(e,c=>{var l,u,f,d;if(c.geometry&&((u=(l=c.geometry).dispose)==null||u.call(l)),c.material){const h=Array.isArray(c.material)?c.material:[c.material];for(const g of h)if(g){for(const v of BE){const m=g[v];m&&m.isTexture&&!kE.has(m)&&((f=m.dispose)==null||f.call(m))}(d=g.dispose)==null||d.call(g)}}})}const Pl=new jt(.28,14,12),Qo=new jt(.1,10,8),ls=new ys(.09,.2,4),L0=new ys(.055,.2,6),In=new jt(.036,8,8),ea=new jt(.045,8,8),nm=new ht(.045,.06,.42,8),ZE=new ht(.04,.075,.66,8),K2=new Ss(.09,.032,6,12,Math.PI*1.45);function $c(t,e=16){const n=t.map(([i,o])=>new ge(i,o));return new Tc(n,e)}const im=new jt(.225,20,16),jE=new jt(.242,20,14,0,Math.PI*2,0,Math.PI*.56),I0=new ht(.068,.082,.14,12),af=$c([[.01,0],[.175,.02],[.168,.11],[.152,.22],[.188,.35],[.195,.43],[.155,.48],[.082,.5]]),KE=$c([[.01,0],[.265,.01],[.248,.11],[.205,.22],[.165,.32]]),JE=$c([[.01,0],[.285,.01],[.255,.14],[.195,.28],[.155,.4],[.186,.54],[.19,.62],[.15,.67],[.08,.69]]),QE=$c([[.01,0],[.245,.01],[.228,.16],[.196,.36],[.206,.54],[.195,.63],[.088,.68]]),om=new Ba(.068,.34,6,10),Ll=new Ba(.056,.28,6,10),Il=new jt(.062,10,8),sm=new jt(.082,12,8),Qe=new jt(1,14,12),vt=new Ba(.5,1,6,10),cs=new Ss(.18,.036,8,18),eA=new Ss(.32,.042,10,24),tA=new Ss(.285,.016,6,22),vr=new ht(1,1,1,8),N0=new jt(.026,8,6),lf=new Map,Rd=new Set,nA=new Map;function D0(t){return nA.get(t)||null}function rm(t,e,n){const i=`${t}|${e}|${n?"f":"m"}`;if(lf.has(i))return lf.get(i);const o=Re(256,128,(r,a,c)=>{r.fillStyle=t,r.fillRect(0,0,a,c);const l=n?.48:.24;for(const u of[100,156]){const f=r.createRadialGradient(u,74,2,u,74,15);f.addColorStop(0,`rgba(242, 126, 124, ${l})`),f.addColorStop(1,"rgba(242, 126, 124, 0)"),r.fillStyle=f,r.beginPath(),r.arc(u,74,15,0,Math.PI*2),r.fill()}r.strokeStyle=e,r.lineWidth=2.6,r.lineCap="round",r.beginPath(),r.moveTo(104,51),r.quadraticCurveTo(111,47.5,118,50.5),r.moveTo(138,50.5),r.quadraticCurveTo(145,47.5,152,51),r.stroke();for(const[u,f]of[[111,-1],[145,1]])r.fillStyle="#2a2220",r.beginPath(),r.ellipse(u,61,4.3,5.4,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(u-1.4,58.6,1.8,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(u+1.3,63.2,.9,0,Math.PI*2),r.fill(),n&&(r.strokeStyle="#2a2220",r.lineWidth=1.6,r.beginPath(),r.moveTo(u+f*3.5,57.5),r.lineTo(u+f*6.5,55.2),r.stroke());r.fillStyle="rgba(130, 78, 60, 0.25)",r.beginPath(),r.arc(128,67,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="#6e4338",r.lineWidth=2.2,r.beginPath(),r.arc(128,71.5,5.8,.22*Math.PI,.78*Math.PI),r.stroke()}),s=K1(o,{color:"#ffffff"});return lf.set(i,s),s}function Nl(t,e,n,i,o,s){const r=Math.min(s,i/2,o/2);t.beginPath(),t.moveTo(e+r,n),t.lineTo(e+i-r,n),t.quadraticCurveTo(e+i,n,e+i,n+r),t.lineTo(e+i,n+o-r),t.quadraticCurveTo(e+i,n+o,e+i-r,n+o),t.lineTo(e+r,n+o),t.quadraticCurveTo(e,n+o,e,n+o-r),t.lineTo(e,n+r),t.quadraticCurveTo(e,n,e+r,n),t.closePath()}function iA(t,e=Rn()){var r,a;const n=(e==null?void 0:e.npcTag)||{bg:"#e9dfca",stripe:"#5f966e",border:"#5c4636",text:"#2d2016",fontFamily:'"M PLUS Rounded 1c", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',icon:"✦"},i=t.length>8?76:92,o=Re(1024,280,(c,l,u)=>{c.clearRect(0,0,l,u),Nl(c,12,12,l-24,u-24,34),c.fillStyle=n.bg,c.fill(),c.save(),Nl(c,12,12,l-24,u-24,34),c.clip(),c.fillStyle=n.stripe,c.fillRect(12,12,34,u-24),c.restore(),Nl(c,24,24,l-48,u-48,24),c.strokeStyle="rgba(130, 108, 82, 0.38)",c.lineWidth=4,c.stroke(),Nl(c,12,12,l-24,u-24,34),c.strokeStyle=n.border,c.lineWidth=11,c.stroke();const f=`${n.icon} ${t}`;c.font=`900 ${i}px ${n.fontFamily}`,c.textAlign="center",c.textBaseline="middle",c.lineJoin="round",c.strokeStyle=n.bg,c.lineWidth=10,c.strokeText(f,l/2+12,u/2+2),c.fillStyle=n.text,c.fillText(f,l/2+12,u/2+2)}),s=((a=(r=Xt==null?void 0:Xt.capabilities)==null?void 0:r.getMaxAnisotropy)==null?void 0:a.call(r))||8;return o.anisotropy=Math.min(16,s),o.minFilter=So,o.magFilter=Vn,o.needsUpdate=!0,o}function Ui(t,e,n,i){const o=new Set((n||[]).map(s=>String(s).trim().toLowerCase()));if((o.has("hat")||o.has("cap")||o.has("鴨舌帽")||o.has("帽子"))&&(b(0,.25,0,.48,.14,.48,i,.012,t),b(0,.2,.28,.44,.05,.22,i,.01,t)),o.has("beret")||o.has("貝雷帽")){const s=b(.03,.27,-.02,.52,.11,.5,i,.012,t);s.rotation.z=-.14,b(.05,.34,-.02,.05,.05,.05,i,.006,t)}(o.has("beanie")||o.has("毛帽"))&&(b(0,.23,0,.5,.18,.5,i,.012,t),b(0,.16,0,.53,.08,.53,"#fffdf6",.008,t),W(Qo,"#fffdf6",0,.36,0,{out:.008,parent:t})),o.has("sunglasses")||o.has("墨鏡")?(b(-.1,.03,.27,.17,.11,.04,"#1b1d2b",.006,t),b(.1,.03,.27,.17,.11,.04,"#1b1d2b",.006,t),b(0,.04,.27,.1,.03,.03,"#2a2c4a",0,t)):(o.has("glasses")||o.has("眼鏡"))&&(b(-.1,.03,.27,.14,.1,.03,"#2a2c4a",0,t),b(.1,.03,.27,.14,.1,.03,"#2a2c4a",0,t),b(0,.04,.27,.08,.03,.02,"#2a2c4a",0,t)),(o.has("mustache")||o.has("鬍子"))&&b(0,-.09,.28,.2,.055,.04,"#3a2c26",0,t),(o.has("headphones")||o.has("耳機"))&&(b(0,.3,0,.58,.06,.1,"#2a2c4a",.008,t),b(-.29,.04,0,.1,.22,.18,i,.01,t),b(.29,.04,0,.1,.22,.18,i,.01,t)),(o.has("flower")||o.has("頭花")||o.has("花"))&&(b(.24,.19,.12,.13,.13,.07,"#f47b8c",.008,t),b(.25,.19,.16,.06,.06,.04,"#ffd147",0,t)),(o.has("scarf")||o.has("圍巾"))&&(b(0,.24,0,.42,.12,.36,i,.01,e),b(.14,.06,.18,.12,.28,.06,i,.008,e)),o.has("bowtie")||o.has("領結")?(b(-.08,.92,.16,.1,.08,.04,i,.006,e),b(.08,.92,.16,.1,.08,.04,i,.006,e),b(0,.92,.17,.06,.06,.05,i,.006,e)):(o.has("tie")||o.has("領帶"))&&(b(0,.88,.16,.07,.07,.04,i,.006,e),b(0,.72,.16,.06,.26,.03,i,.006,e)),(o.has("apron")||o.has("圍裙"))&&b(0,-.02,.18,.4,.44,.05,"#fffaf0",.01,e),(o.has("backpack")||o.has("後背包"))&&(b(0,.74,-.22,.34,.4,.18,i,.012,e),b(0,.66,-.32,.24,.2,.06,"#fff3dc",.008,e)),(o.has("bag")||o.has("斜背包"))&&b(-.24,-.06,-.02,.1,.24,.22,"#8a6a42",.01,e),(o.has("cup")||o.has("咖啡杯"))&&(b(.32,-.04,.16,.12,.18,.12,"#ffffff",.008,e),b(.32,.06,.16,.14,.04,.14,"#2f6f4f",.006,e))}function ho(t,e,n,i,o){const s=new Set((n||[]).map(l=>String(l).trim().toLowerCase())),a=(o?.22:.25)+.01,c=o?.96:.62;if(s.has("hat")||s.has("cap")||s.has("鴨舌帽")||s.has("帽子")){W(Qe,i,0,.17,0,{out:.01,parent:t}).scale.set(.24,.11,.24);const u=W(vt,i,0,.14,.22,{out:.008,parent:t});u.rotation.z=Math.PI/2,u.scale.set(.11,.18,.18)}if(s.has("beret")||s.has("貝雷帽")){const l=W(Qe,i,.03,.21,-.02,{out:.01,parent:t});l.scale.set(.26,.085,.25),l.rotation.z=-.16,W(Qe,i,.05,.28,-.02,{out:.006,parent:t}).scale.setScalar(.03)}if(s.has("beanie")||s.has("毛帽")){W(Qe,i,0,.16,-.01,{out:.01,parent:t}).scale.set(.25,.14,.25);const u=W(cs,"#fffdf6",0,.1,-.01,{out:.006,parent:t});u.rotation.x=Math.PI/2,u.scale.set(1.26,1.26,.85),W(Qe,"#fffdf6",0,.3,-.02,{out:.006,parent:t}).scale.setScalar(.06)}if(s.has("sunglasses")||s.has("墨鏡")){for(const l of[-.082,.082])W(Qe,"#1b1d2b",l,.02,a,{parent:t}).scale.set(.068,.048,.022);b(0,.028,a,.07,.016,.018,"#3b332b",0,t)}else if(s.has("glasses")||s.has("眼鏡")){for(const l of[-.08,.08])W(cs,"#3b332b",l,.02,a,{parent:t}).scale.set(.28,.28,.28);b(0,.024,a,.055,.012,.012,"#3b332b",0,t)}if(s.has("mustache")||s.has("鬍子"))for(const l of[-1,1]){const u=W(vt,"#3a2c26",l*.046,-.055,a,{parent:t});u.rotation.z=Math.PI/2+l*.16,u.scale.set(.036,.055,.03)}if(s.has("headphones")||s.has("耳機")){W(cs,"#3b332b",0,.08,0,{out:.006,parent:t}).scale.set(1.36,1.36,.7);for(const u of[-.24,.24])W(Qe,i,u,.02,0,{out:.008,parent:t}).scale.set(.055,.09,.085)}if((s.has("flower")||s.has("頭花")||s.has("花"))&&(W(Qe,"#f47b8c",.21,.14,.09,{out:.006,parent:t}).scale.set(.07,.07,.035),W(Qe,"#ffd147",.22,.14,.12,{parent:t}).scale.setScalar(.032)),s.has("scarf")||s.has("圍巾")){const l=W(cs,i,0,c,0,{out:.008,parent:e});l.rotation.x=Math.PI/2,l.scale.set(.86,.86,1.15);const u=W(vt,i,.1,c-.15,.14,{out:.008,parent:e});u.rotation.z=-.18,u.scale.set(.09,.12,.055)}if(o&&(s.has("bowtie")||s.has("領結")))for(const l of[-1,1])W(Qe,i,l*.055,.91,.16,{out:.005,parent:e}).scale.set(.055,.038,.025);else o&&(s.has("tie")||s.has("領帶"))&&W(vt,i,0,.77,.165,{out:.005,parent:e}).scale.set(.055,.13,.035);o&&(s.has("apron")||s.has("圍裙"))&&W(vt,"#fffaf0",0,.65,.15,{out:.008,parent:e}).scale.set(.28,.22,.08),o&&(s.has("backpack")||s.has("後背包"))&&(W(Qe,i,0,.74,-.2,{out:.01,parent:e}).scale.set(.16,.2,.11),W(Qe,"#fff3dc",0,.67,-.28,{out:.006,parent:e}).scale.set(.11,.09,.045)),o&&(s.has("bag")||s.has("斜背包"))&&W(Qe,"#8a6a42",-.22,.56,.02,{out:.008,parent:e}).scale.set(.065,.11,.1),o&&(s.has("cup")||s.has("咖啡杯"))&&(W(I0,"#ffffff",.28,.63,.16,{out:.006,parent:e}).scale.set(.85,.95,.85),W(Qe,"#2f6f4f",.28,.7,.16,{out:.005,parent:e}).scale.set(.068,.025,.068))}function or(t,...e){const n=new Set((t||[]).map(i=>String(i).trim().toLowerCase()));return e.some(i=>n.has(i))}function J2(t,e,n,i){const o=[];if(!t)return o;const s=new le;s.position.set(e,n,i+.04),s.rotation.x=.22,s.rotation.z=-.18,t.add(s);const r=W(vr,"#d4944c",0,0,.018,{parent:s});r.rotation.x=Math.PI/2,r.scale.set(.012,.036,.012);const a=W(vr,"#faf8f2",0,0,.068,{parent:s});a.rotation.x=Math.PI/2,a.scale.set(.011,.068,.011),W(N0,Le({color:"#ff5a1f",toneMapped:!1}),0,0,.106,{cast:!1,receive:!1,parent:s}).scale.setScalar(.5);for(let l=0;l<3;l++){const u=Le({color:"#ecebe6",transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1}),f=new ve(N0,u);f.position.set(e,n+.05+l*.08,i+.13),t.add(f),o.push({mesh:f,mat:u,phase:l*.33,baseX:e,baseY:n+.04,baseZ:i+.13})}return o}function Zo(t,e,n,i,o,s,r,a,c){const l=new F(e,n,i),u=new F(o,s,r),f=new F().subVectors(u,l),d=Math.max(.01,f.length()),h=new F().addVectors(l,u).multiplyScalar(.5),g=W(vr,c,h.x,h.y,h.z,{out:.008,parent:t});return g.scale.set(a,d,a),g.quaternion.setFromUnitVectors(new F(0,1,0),f.normalize()),g}function am(t,e){const n=new le;n.position.set(0,.34,t),e.add(n);const i=W(eA,"#2d3039",0,0,0,{out:.01,parent:n});i.rotation.y=Math.PI/2;const o=W(tA,"#d8dde6",0,0,0,{parent:n});o.rotation.y=Math.PI/2;for(let r=0;r<4;r++){const a=W(vr,"#b8c0cc",0,0,0,{cast:!1,parent:n});a.scale.set(.007,.56,.007),a.rotation.x=r*Math.PI/4}const s=W(vr,"#4d5461",0,0,0,{parent:n});return s.rotation.z=Math.PI/2,s.scale.set(.036,.1,.036),n}function Q2(t,e="#58a88d"){const n=new le;t.add(n);const i=am(.56,n),o=am(-.56,n);Zo(n,0,.38,-.04,0,.78,-.22,.024,e),Zo(n,0,.76,-.21,0,.78,.38,.023,e),Zo(n,0,.38,-.04,0,.72,.4,.025,e),Zo(n,0,.34,-.56,0,.38,-.04,.02,e),Zo(n,0,.34,-.56,0,.76,-.22,.019,e),Zo(n,0,.34,.56,0,.96,.33,.025,e),Zo(n,-.27,.97,.3,.27,.97,.3,.018,"#cfd6e0"),b(-.26,.97,.29,.1,.045,.045,"#593b28",.006,n),b(.26,.97,.29,.1,.045,.045,"#593b28",.006,n),b(0,.78,.54,.28,.18,.22,"#c89b62",.01,n),W(N0,"#ffe596",0,.88,.44,{out:.007,parent:n}).scale.setScalar(1.6),b(0,.84,-.24,.17,.06,.26,"#6e452b",.01,n);const s=new le;return s.position.set(0,.38,-.04),n.add(s),W(vr,"#3e4452",0,0,0,{parent:s}).scale.set(.085,.025,.085),b(.11,-.1,.02,.09,.03,.07,"#2a2c38",.005,s),b(-.11,.1,-.02,.09,.03,.07,"#2a2c38",.005,s),{bikeGroup:n,frontWheelPivot:i,rearWheelPivot:o,pedalPivot:s}}function oA(t,e){const{name:n,archetype:i,gender:o,hairStyle:s,outfitStyle:r,colors:a,accessories:c}=t,l=q2(a.skin,"#fae0c8"),u=To(a.hair||"#3f3a36",{minLuma:.24,warmMix:.1}),f=To(a.top||"#2fc4ae",{minLuma:.28,warmMix:.1}),d=To(a.bottom||"#232a4d",{minLuma:.26,warmMix:.1}),h=To(a.accent||"#f0c94a",{minLuma:.28,warmMix:.1}),g=String(o||"neutral").toLowerCase(),v=g==="female"||g==="f"||g.includes("女"),m=String(i||"human").toLowerCase(),p=new le;let y=null,S=null,_=null,R=null,w=[],T=1.95,C=.45;if(m==="cat"||m==="dog"){const M=a.top||(m==="cat"?"#e89d54":"#c99b6b"),x=a.accent||"#fff5e1";b(0,.34,0,.42,.38,.56,M,.015,e),b(0,.32,.18,.26,.28,.24,x,.01,e);for(const[N,U]of[[-.14,.18],[.14,.18],[-.14,-.18],[.14,-.18]])b(N,.11,U,.11,.22,.11,M,.01,e);if(p.position.set(0,.72,.22),e.add(p),W(Pl,M,0,0,0,{out:.015,parent:p}),W(In,"#232a4d",-.1,.04,.23,{parent:p}),W(In,"#232a4d",.1,.04,.23,{parent:p}),W(ea,"#d87a82",0,-.04,.26,{parent:p}),m==="cat"){const N=W(ls,M,-.15,.27,0,{out:.01,parent:p});N.rotation.z=.25,N.rotation.y=Math.PI/4;const U=W(ls,M,.15,.27,0,{out:.01,parent:p});U.rotation.z=-.25,U.rotation.y=Math.PI/4}else b(-.24,-.02,0,.1,.26,.16,u,.01,p),b(.24,-.02,0,.1,.26,.16,u,.01,p);_=new le,_.position.set(0,.42,-.28),e.add(_);const E=W(nm,M,0,.18,-.08,{out:.01,parent:_});E.rotation.x=-.55,Ui(p,e,c,h),T=1.4}else if(m==="cow"){const M=a.top||"#f7f5ef",x=a.accent||"#262938",E="#2c2d38",N="#f3b7c0";b(0,.68,0,.66,.56,1.06,M,.018,e),b(-.24,.78,.12,.22,.28,.36,x,.008,e),b(.22,.64,-.22,.26,.26,.34,x,.008,e),b(.06,.88,-.04,.32,.18,.32,x,.008,e),b(0,.36,-.24,.32,.14,.26,N,.008,e);for(const[I,V]of[[-.2,.35],[.2,.35],[-.2,-.35],[.2,-.35]])b(I,.24,V,.14,.36,.14,M,.01,e),b(I,.05,V,.15,.1,.15,E,.008,e);p.position.set(0,1.02,.56),e.add(p),b(0,0,.06,.46,.42,.46,M,.016,p),b(-.14,.08,.12,.2,.2,.22,x,.008,p),b(0,-.1,.32,.36,.2,.18,N,.012,p),b(-.08,-.08,.42,.05,.06,.03,"#232a4d",0,p),b(.08,-.08,.42,.05,.06,.03,"#232a4d",0,p),W(In,"#232a4d",-.15,.08,.29,{parent:p}),W(In,"#232a4d",.15,.08,.29,{parent:p}),b(-.29,.08,.02,.18,.1,.12,x,.01,p),b(.29,.08,.02,.18,.1,.12,M,.01,p);const U=W(L0,"#ead9b7",-.16,.28,.02,{out:.01,parent:p});U.rotation.z=.38;const z=W(L0,"#ead9b7",.16,.28,.02,{out:.01,parent:p});z.rotation.z=-.38,_=new le,_.position.set(0,.84,-.54),e.add(_);const B=W(nm,M,0,-.18,-.04,{out:.008,parent:_});B.rotation.x=.25,b(0,-.38,-.08,.1,.14,.1,x,.008,_),Ui(p,e,c,h),T=1.78,C=.62}else if(m==="horse"){const M=a.top||"#a86b3e",x=a.hair||"#3a2920",E="#2a2625",N=a.accent||"#f4efe4";b(0,.92,0,.56,.5,1.18,M,.018,e);for(const[H,j]of[[-.18,.4],[.18,.4],[-.18,-.4],[.18,-.4]])b(H,.38,j,.13,.68,.14,M,.012,e),b(H,.05,j,.14,.1,.16,E,.008,e);const U=b(0,1.32,.46,.26,.58,.3,M,.015,e);U.rotation.x=.42;const z=b(0,1.36,.34,.1,.56,.16,x,.01,e);z.rotation.x=.42,p.position.set(0,1.62,.66),e.add(p),b(0,0,.06,.3,.32,.4,M,.015,p),b(0,-.05,.3,.22,.22,.28,M,.014,p),b(0,.04,.27,.08,.18,.03,N,0,p),b(0,.19,.02,.12,.14,.28,x,.01,p),W(In,"#232a4d",-.15,.06,.18,{parent:p}),W(In,"#232a4d",.15,.06,.18,{parent:p});const B=W(ls,M,-.11,.23,-.02,{out:.01,parent:p});B.rotation.z=.14;const I=W(ls,M,.11,.23,-.02,{out:.01,parent:p});I.rotation.z=-.14,_=new le,_.position.set(0,1.06,-.6),e.add(_);const V=W(ZE,x,0,-.26,-.1,{out:.01,parent:_});V.rotation.x=.32,Ui(p,e,c,h),T=2.15,C=.65}else if(m==="pig"){const M=a.top||"#f5a9b8",x=a.accent||"#f0899f",E="#c97b84";b(0,.38,0,.52,.44,.68,M,.016,e);for(const[B,I]of[[-.16,.22],[.16,.22],[-.16,-.22],[.16,-.22]])b(B,.12,I,.12,.18,.12,M,.01,e),b(B,.03,I,.12,.06,.12,E,.008,e);p.position.set(0,.56,.36),e.add(p),b(0,0,0,.44,.4,.4,M,.016,p),b(0,-.05,.24,.24,.16,.12,x,.012,p),b(-.05,-.05,.31,.04,.055,.02,"#6a2d3a",0,p),b(.05,-.05,.31,.04,.055,.02,"#6a2d3a",0,p),W(In,"#232a4d",-.12,.07,.2,{parent:p}),W(In,"#232a4d",.12,.07,.2,{parent:p});const N=b(-.2,.18,.04,.14,.14,.12,x,.01,p);N.rotation.z=.45;const U=b(.2,.18,.04,.14,.14,.12,x,.01,p);U.rotation.z=-.45,_=new le,_.position.set(0,.44,-.36),e.add(_);const z=W(K2,x,0,.03,-.06,{out:.008,parent:_});z.rotation.y=Math.PI/2,Ui(p,e,c,h),T=1.32}else if(m==="panda"){const M="#f7f5ef",x="#2b2d38";b(0,.56,0,.62,.5,.94,M,.016,e),b(0,.64,.24,.64,.3,.28,x,.01,e);for(const[E,N]of[[-.2,.3],[.2,.3],[-.2,-.3],[.2,-.3]])b(E,.19,N,.17,.38,.17,x,.012,e);p.position.set(0,.88,.5),e.add(p),b(0,0,.04,.48,.42,.44,M,.016,p),b(-.11,.04,.25,.13,.14,.04,x,0,p),b(.11,.04,.25,.13,.14,.04,x,0,p),W(In,"#ffffff",-.1,.05,.275,{parent:p}),W(In,"#ffffff",.1,.05,.275,{parent:p}),W(ea,x,0,-.05,.28,{parent:p}),b(-.22,.24,0,.14,.14,.08,x,.01,p),b(.22,.24,0,.14,.14,.08,x,.01,p),_=new le,_.position.set(0,.58,-.5),e.add(_),W(ea,M,0,0,-.04,{out:.008,parent:_}).scale.setScalar(1.6),Ui(p,e,c,h),T=1.45,C=.68}else if(m==="robot")b(-.13,.22,0,.16,.44,.18,"#5c7686",.012,e),b(.13,.22,0,.16,.44,.18,"#5c7686",.012,e),b(0,.72,0,.56,.58,.36,f,.018,e),b(0,.74,.19,.34,.28,.04,h,.01,e),y=new le,y.position.set(-.36,.92,0),e.add(y),b(0,-.18,0,.14,.42,.14,"#9d9fa3",.01,y),S=new le,S.position.set(.36,.92,0),e.add(S),b(0,-.18,0,.14,.42,.14,"#9d9fa3",.01,S),p.position.set(0,1.24,0),e.add(p),b(0,0,0,.5,.42,.42,f,.015,p),b(0,.02,.22,.36,.16,.03,"#232a4d",0,p),b(-.09,.02,.24,.08,.06,.02,"#2fc4ae",0,p),b(.09,.02,.24,.08,.06,.02,"#2fc4ae",0,p),b(0,.3,0,.05,.2,.05,"#3f3a36",.008,p),W(ea,"#ffb627",0,.42,0,{out:.008,parent:p}),Ui(p,e,c,h),T=1.95;else if(m==="plush"){const M=a.top||"#e4c392";b(-.14,.18,.04,.18,.34,.22,M,.015,e),b(.14,.18,.04,.18,.34,.22,M,.015,e),b(0,.58,0,.56,.56,.44,M,.02,e),b(0,.54,.2,.34,.34,.08,"#fff3dc",.01,e),y=new le,y.position.set(-.36,.72,0),e.add(y),b(0,-.14,.04,.16,.32,.16,M,.012,y),S=new le,S.position.set(.36,.72,0),e.add(S),b(0,-.14,.04,.16,.32,.16,M,.012,S),p.position.set(0,1.1,0),e.add(p),W(Pl,M,0,0,0,{out:.018,parent:p}),W(Qo,M,-.2,.22,0,{out:.012,parent:p}),W(Qo,M,.2,.22,0,{out:.012,parent:p}),W(In,"#232a4d",-.1,.05,.24,{parent:p}),W(In,"#232a4d",.1,.05,.24,{parent:p}),W(ea,"#2a2c4a",0,-.04,.27,{parent:p}),Ui(p,e,c,h),T=1.82}else{const M=String(r||"default").toLowerCase(),x=M==="vest"||or(c,"vest","背心","吊嘎"),E=m==="cyclist"||or(c,"bicycle","bike","腳踏車","單車"),N=!E&&!x&&M==="dress",U=!E&&!x&&(M==="skirt"||M==="default"&&v),z=x?l:f;if(E){R=Q2(e,h||"#58a88d");const I=.88,V=new le;V.position.set(0,I-.52,-.2),e.add(V);const H=b(-.11,.34,.14,.15,.44,.16,d,.012,V);H.rotation.x=-.62;const j=b(.11,.34,.16,.15,.44,.16,d,.012,V);j.rotation.x=-.35,b(0,.74,0,.46,.54,.28,f,.016,V),y=new le,y.position.set(-.28,.94,.04),V.add(y);const $=b(0,-.18,.14,.13,.42,.13,z,.012,y);$.rotation.x=-.95,S=new le,S.position.set(.28,.94,.04),V.add(S);const Q=b(0,-.18,.14,.13,.42,.13,z,.012,S);Q.rotation.x=-.95,p.position.set(0,1.28,.04),V.add(p),W(Pl,l,0,0,0,{out:.016,parent:p}),Ui(p,V,c,h),T=2.24,C=.68}else N?(b(-.1,.16,0,.14,.32,.16,l,.01,e),b(.1,.16,0,.14,.32,.16,l,.01,e),b(0,.42,0,.52,.32,.36,f,.014,e),b(0,.56,0,.48,.06,.32,h,.008,e)):U?(b(-.1,.17,0,.14,.34,.16,l,.01,e),b(.1,.17,0,.14,.34,.16,l,.01,e),b(0,.4,0,.48,.26,.34,d,.012,e)):(b(-.11,.24,0,.16,.48,.18,d,.012,e),b(.11,.24,0,.16,.48,.18,d,.012,e)),b(0,.74,0,.46,.54,.28,f,.016,e),x?b(0,.96,.14,.16,.1,.04,l,0,e):M==="coat"&&(b(0,.48,-.02,.5,.32,.31,f,.012,e),b(-.12,.82,.15,.1,.26,.04,h,.006,e),b(.12,.82,.15,.1,.26,.04,h,.006,e)),y=new le,y.position.set(-.31,.94,0),e.add(y),b(0,-.18,0,.14,.44,.14,z,.012,y),S=new le,S.position.set(.31,.94,0),e.add(S),b(0,-.18,0,.14,.44,.14,z,.012,S),p.position.set(0,1.28,0),e.add(p),W(Pl,l,0,0,0,{out:.016,parent:p}),T=1.92;const B=String(s||(v?"long":"short")).toLowerCase();B!=="bald"&&b(0,.16,-.02,.52,.22,.52,u,.012,p),B==="twintails"?(b(-.29,-.04,-.08,.12,.44,.14,u,.012,p),b(.29,-.04,-.08,.12,.44,.14,u,.012,p),b(-.26,.14,-.06,.09,.07,.09,h,.006,p),b(.26,.14,-.06,.09,.07,.09,h,.006,p)):B==="bun"?(W(Qo,u,0,.34,-.08,{out:.012,parent:p}),b(0,.26,-.08,.18,.06,.18,h,.006,p)):B==="curly"?(W(Qo,u,-.22,.2,0,{out:.01,parent:p}),W(Qo,u,.22,.2,0,{out:.01,parent:p}),W(Qo,u,0,.28,-.1,{out:.01,parent:p}),b(0,.02,-.24,.52,.32,.16,u,.012,p)):B==="ponytail"?b(0,.06,-.32,.2,.4,.18,u,.012,p):B==="bob"?(b(0,-.04,-.22,.52,.34,.14,u,.012,p),b(-.24,-.04,0,.1,.28,.3,u,.01,p),b(.24,-.04,0,.1,.28,.3,u,.01,p)):B==="long"||v&&B==="default"?(b(0,-.12,-.23,.52,.5,.14,u,.012,p),b(-.25,-.08,.02,.1,.38,.24,u,.01,p),b(.25,-.08,.02,.1,.38,.24,u,.01,p)):B==="spiky"&&(b(-.1,.29,.04,.14,.1,.14,u,.01,p),b(.1,.29,-.04,.14,.1,.14,u,.01,p)),v&&(b(-.16,-.05,.24,.08,.04,.02,"#f49797",0,p),b(.16,-.05,.24,.08,.04,.02,"#f49797",0,p)),W(In,"#232a4d",-.09,.02,.25,{parent:p}),W(In,"#232a4d",.09,.02,.25,{parent:p}),E||Ui(p,e,c,h),or(c,"cigarette","煙","香菸")&&(w=J2(y,0,-.37,.04))}return{headPivot:p,leftArmPivot:y,rightArmPivot:S,tailPivot:_,bikeRig:R,smokePuffs:w,tagY:T,collisionRadius:C}}function Vs(t,e,n,i,o,s=.032){for(const r of[e,n])W(Qe,"#26201e",r,i,o,{parent:t}).scale.set(s,s*1.15,s*.7),W(Qe,"#ffffff",r-s*.28,i+s*.35,o+s*.55,{parent:t}).scale.setScalar(s*.36)}function sA(t,e){const{archetype:n,gender:i,hairStyle:o,outfitStyle:s,colors:r,accessories:a}=t,c=q2(r.skin,"#fae0c8"),l=To(r.hair||"#3f3a36",{minLuma:.24,warmMix:.1}),u=To(r.top||"#2fc4ae",{minLuma:.28,warmMix:.1}),f=To(r.bottom||"#232a4d",{minLuma:.26,warmMix:.1}),d=To(r.accent||"#f0c94a",{minLuma:.28,warmMix:.1}),h=String(i||"neutral").toLowerCase(),g=h==="female"||h==="f"||h.includes("女"),v=String(n||"human").toLowerCase(),m=new le;let p=null,y=null,S=null,_=null,R=[],w=1.95,T=.45;if(v==="cat"||v==="dog"){const C=r.top||(v==="cat"?"#e89d54":"#c99b6b"),M=r.accent||"#fff5e1",x=W(vt,C,0,.36,-.02,{out:.012,parent:e});x.rotation.x=Math.PI/2,x.scale.set(.46,.32,.42),W(Qe,M,0,.33,.16,{parent:e}).scale.set(.15,.16,.14);for(const[I,V]of[[-.13,.16],[.13,.16],[-.13,-.18],[.13,-.18]])W(vt,C,I,.13,V,{out:.008,parent:e}).scale.set(.11,.12,.11),W(Qe,M,I,.035,V+.02,{out:.006,parent:e}).scale.set(.06,.035,.075);if(m.position.set(0,.68,.24),e.add(m),W(Qe,C,0,0,0,{out:.012,parent:m}).scale.set(.25,.23,.24),W(Qe,M,0,-.06,.19,{parent:m}).scale.set(.11,.075,.08),W(Qe,"#d87a82",0,-.02,.265,{parent:m}).scale.set(.038,.028,.025),Vs(m,-.095,.095,.04,.22,.033),v==="cat")for(const I of[-1,1]){const V=W(ls,C,I*.14,.22,-.01,{out:.009,parent:m});V.rotation.z=-I*.26,V.rotation.y=Math.PI/4}else for(const I of[-1,1]){const V=W(vt,l,I*.22,-.03,-.01,{out:.008,parent:m});V.rotation.z=I*.24,V.scale.set(.085,.12,.11)}S=new le,S.position.set(0,.4,-.28),e.add(S);const B=W(vt,C,0,.15,-.08,{out:.008,parent:S});B.rotation.x=-.62,B.scale.set(.085,.18,.085),ho(m,e,a,d,!1),w=1.38}else if(v==="cow"){const C=r.top||"#f7f5ef",M=r.accent||"#262938",x="#3a3430",E="#f3b7c0",N=W(vt,C,0,.68,0,{out:.014,parent:e});N.rotation.x=Math.PI/2,N.scale.set(.68,.52,.62);for(const[V,H,j,$,Q,ue]of[[-.24,.78,.14,.14,.16,.2],[.24,.64,-.2,.15,.15,.18],[.05,.9,-.04,.18,.11,.18]])W(Qe,M,V,H,j,{parent:e}).scale.set($,Q,ue);W(Qe,E,0,.39,-.22,{out:.008,parent:e}).scale.set(.16,.09,.14);for(const[V,H]of[[-.2,.34],[.2,.34],[-.2,-.34],[.2,-.34]])W(vt,C,V,.25,H,{out:.009,parent:e}).scale.set(.14,.2,.14),W(Qe,x,V,.045,H,{out:.007,parent:e}).scale.set(.08,.05,.085);m.position.set(0,.98,.56),e.add(m),W(Qe,C,0,0,.05,{out:.014,parent:m}).scale.set(.24,.22,.24),W(Qe,E,0,-.1,.25,{out:.01,parent:m}).scale.set(.19,.11,.12),Vs(m,-.14,.14,.07,.23,.032);for(const V of[-1,1]){const H=W(vt,V<0?M:C,V*.26,.05,0,{out:.008,parent:m});H.rotation.z=V*1.15,H.scale.set(.08,.09,.06);const j=W(L0,"#ead9b7",V*.14,.24,.02,{out:.008,parent:m});j.rotation.z=-V*.4}S=new le,S.position.set(0,.8,-.52),e.add(S);const I=W(vt,C,0,-.16,-.05,{out:.008,parent:S});I.rotation.x=.28,I.scale.set(.06,.18,.06),ho(m,e,a,d,!1),w=1.76,T=.62}else if(v==="horse"){const C=r.top||"#a86b3e",M=r.hair||"#3a2920",x="#2e2724",E=r.accent||"#f4efe4",N=W(vt,C,0,.92,0,{out:.014,parent:e});N.rotation.x=Math.PI/2,N.scale.set(.58,.6,.54);for(const[j,$]of[[-.17,.38],[.17,.38],[-.17,-.38],[.17,-.38]])W(vt,C,j,.38,$,{out:.01,parent:e}).scale.set(.12,.34,.12),W(Qe,x,j,.045,$,{out:.007,parent:e}).scale.set(.075,.05,.085);const U=W(vt,C,0,1.32,.44,{out:.012,parent:e});U.rotation.x=.45,U.scale.set(.24,.28,.24);const z=W(vt,M,0,1.36,.32,{out:.008,parent:e});z.rotation.x=.45,z.scale.set(.11,.28,.14),m.position.set(0,1.6,.65),e.add(m),W(Qe,C,0,0,.06,{out:.012,parent:m}).scale.set(.17,.17,.22);const I=W(vt,C,0,-.05,.26,{out:.01,parent:m});I.rotation.x=Math.PI/2.2,I.scale.set(.18,.14,.16),W(Qe,E,0,.06,.25,{parent:m}).scale.set(.04,.085,.02),Vs(m,-.14,.14,.06,.15,.03);for(const j of[-1,1]){const $=W(ls,C,j*.1,.22,-.02,{out:.008,parent:m});$.rotation.z=-j*.14}S=new le,S.position.set(0,1.04,-.58),e.add(S);const H=W(vt,M,0,-.25,-.09,{out:.009,parent:S});H.rotation.x=.32,H.scale.set(.1,.3,.1),ho(m,e,a,d,!1),w=2.14,T=.65}else if(v==="pig"){const C=r.top||"#f5a9b8",M=r.accent||"#f0899f",x="#c97b84",E=W(vt,C,0,.38,0,{out:.014,parent:e});E.rotation.x=Math.PI/2,E.scale.set(.54,.36,.48);for(const[B,I]of[[-.16,.21],[.16,.21],[-.16,-.21],[.16,-.21]])W(vt,C,B,.12,I,{out:.008,parent:e}).scale.set(.11,.1,.11),W(Qe,x,B,.035,I,{out:.006,parent:e}).scale.set(.062,.035,.065);m.position.set(0,.54,.34),e.add(m),W(Qe,C,0,0,0,{out:.012,parent:m}).scale.set(.24,.21,.22),W(Qe,M,0,-.04,.21,{out:.009,parent:m}).scale.set(.11,.075,.065),Vs(m,-.11,.11,.07,.18,.03);for(const B of[-1,1]){const I=W(Qe,M,B*.19,.15,.03,{out:.008,parent:m});I.scale.set(.075,.065,.055),I.rotation.z=-B*.45}S=new le,S.position.set(0,.44,-.35),e.add(S);const z=W(K2,M,0,.03,-.06,{out:.008,parent:S});z.rotation.y=Math.PI/2,ho(m,e,a,d,!1),w=1.32}else if(v==="panda"){const C="#f7f5ef",M="#2b2d38",x=W(vt,C,0,.54,0,{out:.014,parent:e});x.rotation.x=Math.PI/2,x.scale.set(.64,.48,.56);const E=W(vt,M,0,.62,.22,{out:.008,parent:e});E.rotation.z=Math.PI/2,E.scale.set(.32,.24,.28);for(const[B,I]of[[-.2,.28],[.2,.28],[-.2,-.28],[.2,-.28]])W(vt,M,B,.18,I,{out:.01,parent:e}).scale.set(.16,.17,.16);m.position.set(0,.88,.46),e.add(m),W(Qe,C,0,0,.02,{out:.014,parent:m}).scale.set(.27,.24,.24);for(const B of[-1,1]){const I=W(Qe,M,B*.1,.03,.22,{parent:m});I.scale.set(.068,.075,.028),I.rotation.z=-B*.25,W(Qe,M,B*.2,.21,0,{out:.01,parent:m}).scale.set(.078,.075,.055)}Vs(m,-.1,.1,.04,.245,.028),W(Qe,M,0,-.05,.255,{parent:m}).scale.set(.045,.032,.03),S=new le,S.position.set(0,.56,-.46),e.add(S),W(Qe,C,0,0,-.03,{out:.008,parent:S}).scale.setScalar(.085),ho(m,e,a,d,!1),w=1.45,T=.68}else if(v==="robot"||v==="plush"){const C=r.top||(v==="robot"?"#5aa7c8":"#e4c392"),M=v==="robot"?d:"#fff3dc";for(const B of[-.13,.13])W(vt,v==="robot"?"#6c8596":C,B,.2,.02,{out:.01,parent:e}).scale.set(.15,.16,.16);W(Qe,C,0,.62,0,{out:.014,parent:e}).scale.set(.28,.3,.24),W(Qe,M,0,.6,.18,{out:.008,parent:e}).scale.set(.16,.17,.07),p=new le,p.position.set(-.29,.76,0),e.add(p);const N=W(vt,v==="robot"?"#9d9fa3":C,-.03,-.14,0,{out:.009,parent:p});N.rotation.z=-.18,N.scale.set(.13,.14,.13),y=new le,y.position.set(.29,.76,0),e.add(y);const U=W(vt,v==="robot"?"#9d9fa3":C,.03,-.14,0,{out:.009,parent:y});if(U.rotation.z=.18,U.scale.set(.13,.14,.13),m.position.set(0,1.12,0),e.add(m),W(Qe,C,0,0,0,{out:.014,parent:m}).scale.set(.26,.24,.24),v==="robot")W(Qe,"#232a4d",0,.02,.2,{parent:m}).scale.set(.18,.085,.06),W(vt,"#3f3a36",0,.29,0,{out:.006,parent:m}).scale.set(.035,.09,.035),W(Qe,"#ffb627",0,.39,0,{out:.006,parent:m}).scale.setScalar(.048);else{for(const I of[-1,1])W(Qe,C,I*.2,.2,0,{out:.01,parent:m}).scale.setScalar(.085);Vs(m,-.095,.095,.04,.22,.032),W(Qe,"#3a2c26",0,-.03,.245,{parent:m}).scale.set(.045,.034,.03)}ho(m,e,a,d,!1),w=1.85}else{const C=String(s||"default").toLowerCase(),M=C==="vest"||or(a,"vest","背心","吊嘎"),x=v==="cyclist"||or(a,"bicycle","bike","腳踏車","單車"),E=!x&&!M&&C==="dress",N=!x&&!M&&(C==="skirt"||C==="default"&&g),U=M?c:u,z="#4b3a30";if(x){_=Q2(e,d||"#58a88d");const I=new le;I.position.set(0,.38,-.22),e.add(I);for(const Q of[-1,1]){const ue=W(om,f,Q*.115,.34,.14,{out:.01,parent:I});ue.rotation.x=Q<0?-.58:-.35,W(sm,z,Q*.115,.12,.25,{out:.008,parent:I}).scale.set(.9,.62,1.3)}W(af,u,0,.54,0,{out:.012,parent:I}),W(I0,c,0,1.06,0,{out:.007,parent:I}),p=new le,p.position.set(-.22,.98,.04),I.add(p);const V=W(Ll,U,-.02,-.08,.18,{out:.009,parent:p});V.rotation.x=-.95,W(Il,c,-.02,-.18,.36,{out:.006,parent:p}),y=new le,y.position.set(.22,.98,.04),I.add(y);const H=W(Ll,U,.02,-.08,.18,{out:.009,parent:y});H.rotation.x=-.95,W(Il,c,.02,-.18,.36,{out:.006,parent:y}),m.position.set(0,1.32,.04),I.add(m);const j=rm(c,l,g),$=W(im,j,0,0,0,{out:.012,parent:m});$.rotation.y=-Math.PI/2,ho(m,I,a,d,!0),w=2.24,T=.68}else{for(const $ of[-1,1]){const ue=W(om,E||N?c:f,$*.095,.3,0,{out:.01,parent:e});ue.rotation.z=-$*.035,W(sm,z,$*.1,.052,.032,{out:.008,parent:e}).scale.set(.95,.65,1.35)}if(E){W(JE,u,0,.34,0,{out:.012,parent:e});const $=W(cs,d,0,.72,0,{out:.007,parent:e});$.rotation.x=Math.PI/2,$.scale.set(.9,.9,1.1)}else if(N)W(KE,f,0,.33,0,{out:.011,parent:e}),W(af,u,0,.56,0,{out:.012,parent:e});else if(C==="coat"&&!M){W(QE,u,0,.36,0,{out:.012,parent:e});const $=W(cs,d,0,1,.02,{out:.007,parent:e});$.rotation.x=Math.PI/2.2,$.scale.set(.75,.75,1)}else W(af,u,0,.54,0,{out:.012,parent:e});W(I0,c,0,1.06,0,{out:.007,parent:e}),M&&W(Qe,c,0,.99,.11,{parent:e}).scale.set(.085,.05,.055),p=new le,p.position.set(-.22,.98,0),e.add(p);const I=W(Ll,U,-.04,-.18,0,{out:.009,parent:p});I.rotation.z=-.17,W(Il,c,-.075,-.37,.01,{out:.006,parent:p}),y=new le,y.position.set(.22,.98,0),e.add(y);const V=W(Ll,U,.04,-.18,0,{out:.009,parent:y});V.rotation.z=.17,W(Il,c,.075,-.37,.01,{out:.006,parent:y}),m.position.set(0,1.32,0),e.add(m);const H=rm(c,l,g),j=W(im,H,0,0,0,{out:.012,parent:m});j.rotation.y=-Math.PI/2,ho(m,e,a,d,!0),w=1.92}const B=String(o||(g?"long":"short")).toLowerCase();if(B!=="bald"){const I=W(jE,l,0,.01,-.01,{out:.01,parent:m});I.rotation.x=-.16;for(const[V,H,j,$,Q,ue]of[[-.09,.14,.17,.42,.085,.08],[0,.15,.185,.06,.095,.085],[.09,.14,.17,-.42,.085,.08]]){const ye=W(vt,l,V,H,j,{out:.006,parent:m});ye.rotation.z=$,ye.rotation.x=.25,ye.scale.set(Q,ue,.06)}}if(B==="twintails")for(const I of[-1,1]){W(Qe,d,I*.22,.09,-.06,{out:.006,parent:m}).scale.setScalar(.045);const H=W(vt,l,I*.26,-.12,-.09,{out:.009,parent:m});H.rotation.z=I*.16,H.scale.set(.11,.24,.11)}else if(B==="bun"){W(Qe,l,0,.26,-.1,{out:.01,parent:m}).scale.setScalar(.11);const V=W(cs,d,0,.22,-.08,{out:.005,parent:m});V.rotation.x=Math.PI/3,V.scale.setScalar(.42)}else if(B==="curly")for(const[I,V,H,j]of[[-.2,.12,-.02,.1],[.2,.12,-.02,.1],[-.14,.21,-.08,.105],[.14,.21,-.08,.105],[0,.05,-.22,.15]])W(Qe,l,I,V,H,{out:.008,parent:m}).scale.setScalar(j);else if(B==="ponytail"){W(Qe,d,0,.12,-.22,{out:.006,parent:m}).scale.setScalar(.048);const V=W(vt,l,0,-.06,-.27,{out:.01,parent:m});V.rotation.x=.28,V.scale.set(.13,.24,.13)}else if(B==="bob")W(Qe,l,0,-.03,-.08,{out:.01,parent:m}).scale.set(.24,.21,.2);else if(B==="long"||g&&B==="default"){W(vt,l,0,-.14,-.12,{out:.011,parent:m}).scale.set(.38,.28,.22);for(const V of[-1,1])W(vt,l,V*.2,-.08,.02,{out:.008,parent:m}).scale.set(.09,.18,.11)}else if(B==="spiky")for(const[I,V,H,j]of[[-.1,.25,.04,.35],[.02,.27,0,-.1],[.12,.24,-.05,-.4]]){const $=W(ls,l,I,V,H,{out:.008,parent:m});$.rotation.z=j}or(a,"cigarette","煙","香菸")&&(R=J2(p,-.075,-.37,.03))}return{headPivot:m,leftArmPivot:p,rightArmPivot:y,tailPivot:S,bikeRig:_,smokePuffs:R,tagY:w,collisionRadius:T}}function lm(t){var e,n,i;if(!t)return t;if(t===mr||t===ec)return d4;if((e=t.userData)!=null&&e.npcWarm||t.side===Wt)return t;if(t.isMeshToonMaterial){const o=`#${(((n=t.userData)==null?void 0:n.baseColor)||t.color).getHexString()}`;return(i=t.map)!=null&&i.isTexture?K1(t.map,{color:o,transparent:!!t.transparent,opacity:t.opacity,side:t.side}):u4(o)}return t}function rA(t,e,n){n.clear();const i=t==="blocky"?oA(e,n):sA(e,n);return n.traverse(o=>{!o.isMesh||!o.material||(o.receiveShadow=!1,Array.isArray(o.material)?o.material=o.material.map(lm):o.material=lm(o.material))}),i}function aA(t){return zE(t)||Z2(t)||HE(t)}function lA(t,e){if(!(!e||e==="world"))for(const n of Rd)n.roomId===e&&typeof n.updateFn=="function"&&n.updateFn(t)}function eg(t=Rn()){var e;for(const n of Rd){const i=iA(n.spec.name,t),o=n.tagMat.map;n.tagMat.map=i,n.tagMat.needsUpdate=!0,(e=o==null?void 0:o.dispose)==null||e.call(o),n.vrmRig&&YE(n.vrmRig,t)}}function tg(t){var n,i,o;const e=Rc.includes(t)?t:"storybook";for(const s of Rd)if(s.currentStyle!==e){if(s.vrmLoadToken++,s.vrmLoading=!1,s.vrmRig&&(qE(s.vrmRig),s.vrmRig=null),s.glbRig&&(j2(s.glbRig),s.glbRig=null),Array.isArray((n=s.rigParts)==null?void 0:n.smokePuffs))for(const r of s.rigParts.smokePuffs)(o=(i=r.mat)==null?void 0:i.dispose)==null||o.call(i);s.rigParts=rA(e,s.spec,s.bodyPivot),s.currentStyle=e,s.vrmPending=e==="vrm"&&aA(s.spec),s.tagBaseY=s.rigParts.tagY*s.sy+.16}}function cf(t,e){var i,o,s,r,a,c,l,u,f,d,h,g,v;const n=String(t||"").trim();if(!n)return!1;if(n.toLowerCase()==="close")return(i=e.closeDialog)==null||i.call(e),!0;if(n.startsWith("teleport:")){const m=n.slice(9).split(",").map(p=>Number(p.trim()));if(m.length>=2&&Number.isFinite(m[0])&&Number.isFinite(m[1]))return(o=e.closeDialog)==null||o.call(e),(s=e.teleport)==null||s.call(e,m[0],m[1],{transitionLabel:`NPC 帶路傳送 ➔ (${m[0]}, ${m[1]})`}),!0}if(n.startsWith("mrt:")){const m=n.slice(4).trim(),p=H2(m);if(p)return(r=e.closeDialog)==null||r.call(e),(a=e.teleport)==null||a.call(e,p.spawn[0],p.spawn[1],{transitionLabel:`NPC 帶路 ➔ 台北捷運 ${p.name}`}),!0}if(n.startsWith("enter:")){const m=n.slice(6).trim(),[p,y]=m.split("@"),S=y?y.toUpperCase()==="RF"?"RF":Number(y):1;return(c=e.closeDialog)==null||c.call(e),(l=e.enterRoom)==null||l.call(e,p.trim(),{targetFloor:S}),!0}if(n.startsWith("quest:")){const m=n.slice(6).split(":").map(S=>S.trim()),p=(m[0]||"").toLowerCase(),y=m[1];return p==="accept"&&y?(f=(u=e.quests)==null?void 0:u.acceptQuest)==null||f.call(u,y):p==="complete"&&y?(h=(d=e.quests)==null?void 0:d.completeQuest)==null||h.call(d,y):p==="progress"&&y&&m[2]&&((v=(g=e.quests)==null?void 0:g.progressQuestObjective)==null||v.call(g,y,m[2])),!1}return!1}function cA({name:t="NPC",greeting:e="你好！請問想聊些什麼？",options:n=[],steps:i=null,start:o=null,nodes:s=null}={}){const r=s&&typeof s=="object"?s:null,a=o&&(r!=null&&r[o])?o:r?Object.keys(r)[0]:null,c={title:t,text:e,steps:Array.isArray(i)?i:[],options:Array.isArray(n)?n:[]},l=(f,d,h=0,g=[],v=!1)=>{var N;const m=((N=d.object)==null?void 0:N.id)||null,p=typeof f=="string"?(r==null?void 0:r[f])||c:f||c,y=typeof f=="string"?f:null,S=p.title||t,_=Array.isArray(p.steps)?p.steps.filter(Boolean):[],R=_.length>0,w=R?Math.min(Math.max(0,h),_.length-1):0,T=!R||w>=_.length-1,C=R?_[w]:p.text??p.greeting??e,M=Array.isArray(p.options)?p.options.filter(U=>U&&typeof U.label=="string"&&U.label.trim().length>0):[];let x;if(R&&w<_.length-1)x=[{label:`繼續 (${w+1}/${_.length})`,badge:"下一頁",badgeColor:"#2f6f4f",onSelect:U=>l(f,U,w+1,g,!1)}];else{const U=[...g,{node:f,step:w}];x=M.map(z=>({label:z.label,sub:z.sub||"",badge:z.badge||"",badgeColor:z.badgeColor||"#1f3c8f",onSelect:B=>{var j;if(typeof z.onSelect=="function"){z.onSelect(B,()=>u(B,{isInitialOpen:!1}));return}if(z.next&&typeof z.next=="string"&&(r!=null&&r[z.next])){if(z.action&&String(z.action).toLowerCase()!=="close"&&cf(z.action,B))return;l(z.next,B,0,U,!1);return}if(z.next&&typeof z.next=="object"){if(z.action&&String(z.action).toLowerCase()!=="close"&&cf(z.action,B))return;l(z.next,B,0,U,!1);return}if(z.action){if(cf(z.action,B))return;if(String(z.action).startsWith("quest:")&&!z.next&&!z.reply){(j=B.closeDialog)==null||j.call(B);return}}const I=[],V=U[U.length-1];V&&I.push({label:y===a?"詢問其他事情":"返回上一段對話",badge:"返回",badgeColor:"#2f6f4f",onSelect:$=>l(V.node,$,V.step,g,!1)}),y!==a&&I.push({label:"回到對話開頭",onSelect:$=>u($,{isInitialOpen:!1})}),I.push({label:"結束對話",onSelect:$=>$.closeDialog()}),(B.updateDialog||B.openDialog)({title:`${t}｜${z.label}`,text:z.reply||"謝謝你的詢問！",sourceObjectId:m,choices:I})}}))}(v?d.openDialog:d.updateDialog||d.openDialog)({title:S,text:C,choices:x,autoOpenUrl:!1,sourceObjectId:m,dialogNodeId:y&&T?y:null})},u=(f,{isInitialOpen:d=!0}={})=>{l(a||c,f,0,[],d)};return u}const uA=Object.assign({"./beizheng-nccu-es/index.js":A3,"./dacheng-high-school/index.js":N3,"./jianguo-brewery/index.js":F3,"./kaohsiung-hsr/index.js":$3,"./luce-chapel/index.js":sw,"./maokong-gondola/index.js":hw,"./nccu-ahs/index.js":yw,"./nccu-gate/index.js":xw,"./nccu-track-field/index.js":Iw,"./npust-gate/index.js":Fw,"./ntut-fountain/index.js":Gw,"./ntut-gate/index.js":$w,"./ntut-red-house/index.js":Jw,"./qingxi-greenway/index.js":sT,"./sample-pavilion/index.js":dT,"./syntrend-creative-park/index.js":vT,"./taichung-hsr/index.js":PT,"./taipei-main-station/index.js":FT,"./taipei-mrt/index.js":HT,"./taipei-zoo-gate/index.js":KT,"./tunghai-gate/index.js":oE,"./wanxing-elementary-school/index.js":_E,"./wenshan-bus-stops/index.js":CE,"./zhinan-es/index.js":NE});function fA(t,e=10){return!Array.isArray(t)||t.length<2?!0:d2(t[0],t[1],e)}function dA(){const t=Object.entries(uA).sort(([e],[n])=>e.localeCompare(n));for(const[e,n]of t){const i=n==null?void 0:n.default;if(!i||typeof i.build!="function"){console.warn(`[objects] 略過無效物件模組：${e}`);continue}S0(i)}for(const e of DE||[]){const n=e==null?void 0:e.def;if(!n||typeof n.build!="function"){console.warn(`[objects] 略過無效資料包物件：${e==null?void 0:e.id}`);continue}S0(n)}return on}function hA(){var t;for(const e of on){if(!e.ignoreMapBounds&&!((t=e.initialIndoor)!=null&&t.roomId)&&Array.isArray(e.position)&&!fA(e.position)){e.inMapBounds=!1,console.info(`[objects] ${e.id} (${e.name}) 座標 (${e.position[0]}, ${e.position[1]}) 超出目前圖資範圍，暫不建置`);continue}e.inMapBounds=!0,e.category;try{e.build()}catch(n){console.error(`[objects] 載入 ${e.id} 失敗：`,n)}finally{}}}const pA=[];function mA(){const t=[];for(const e of pA||[]){const n=e==null?void 0:e.def;if(!n||typeof n.build!="function"){console.warn(`[npcs] 略過無效 NPC 模組：${e==null?void 0:e.district}/${e==null?void 0:e.id}`);continue}const i=n.district||(e==null?void 0:e.district)||"daan",o={...n,category:"npc",district:i};S0(o),t.push(o)}return t}const gA=[],vi=[];function vA(t){if(!t||!t.id)return;const e=vi.findIndex(n=>n.id===t.id);e>=0?vi[e]=t:vi.push(t)}function ng(){for(const t of gA||[]){const e=t==null?void 0:t.module,n=Array.isArray(e)?e:e?[e]:[];for(const i of n){if(!i||!i.id){console.warn(`[quests] 略過無效任務定義：${t==null?void 0:t.file}`);continue}vA(i)}}return vi}const ig="default-hero";var Tm;const yr=((Tm=nn.player)==null?void 0:Tm.defaultModelId)||ig,ti=[];function og(t){if(!t||!t.id||typeof t.build!="function")return;const e=ti.findIndex(n=>n.id===t.id);e>=0?ti[e]=t:ti.push(t)}function aa(t){return ti.find(e=>e.id===t)||ti.find(e=>e.id===yr)||ti.find(e=>e.id===ig)||ti[0]||null}function yA(){const t=new le,e=new le;t.add(e);const n=d=>{const h=new le;return h.position.set(d,.48,0),b(0,-.18,0,.18,.34,.2,"#2f3446",.014,h),b(0,-.39,.04,.2,.12,.28,"#2a2a2e",.012,h),e.add(h),h},i=n(-.14),o=n(.14);b(0,.74,0,.48,.52,.32,"#4a7ab5",.018,e),b(0,.75,-.22,.36,.4,.16,"#c69b3c",.014,e);const s=d=>{const h=new le;return h.position.set(d,.94,0),b(0,-.18,0,.16,.36,.16,"#5a7fb0",.012,h),b(0,-.38,0,.14,.12,.14,"#ffe1cc",.01,h),e.add(h),h},r=s(-.34),a=s(.34),c=W(d0,"#ffe1cc",0,1.32,0,{out:.025,parent:e});c.scale.set(.35,.34,.34),W(d0,"#2f2933",0,1.39,-.04,{out:.025,parent:e}).scale.set(.365,.31,.35);const u=Re(128,128,d=>{d.clearRect(0,0,128,128),d.fillStyle="#232a4d",d.beginPath(),d.arc(40,56,7,0,Math.PI*2),d.arc(88,56,7,0,Math.PI*2),d.fill(),d.fillStyle="rgba(232, 110, 100, 0.45)",d.beginPath(),d.arc(28,72,8,0,Math.PI*2),d.arc(100,72,8,0,Math.PI*2),d.fill(),d.strokeStyle="#232a4d",d.lineWidth=5,d.lineCap="round",d.beginPath(),d.arc(64,72,12,.2*Math.PI,.8*Math.PI),d.stroke()}),f=new dn({map:u,transparent:!0});return pe(.42,.42,f,0,1.3,.345,0,0,e),{group:t,bodyPivot:e,leftLeg:i,rightLeg:o,leftArm:r,rightArm:a,head:c}}const _A={id:"default-hero",name:"預設主角",build:yA},SA=Object.freeze(Object.defineProperty({__proto__:null,default:_A},Symbol.toStringTag,{value:"Module"})),bA=[],xA=Object.assign({"./default-hero/index.js":SA});for(const[t,e]of Object.entries(xA).sort(([n],[i])=>n.localeCompare(i))){const n=e==null?void 0:e.default;if(!n||typeof n.build!="function"){console.warn(`[player-models] 略過無效引擎主角模組：${t}`);continue}og(n)}for(const t of bA||[]){const e=t==null?void 0:t.def;if(!e||typeof e.build!="function"){console.warn(`[player-models] 略過無效資料包主角模組：${t==null?void 0:t.id}`);continue}og(e)}ti.sort((t,e)=>t.id===yr?-1:e.id===yr?1:t.id.localeCompare(e.id));const sg="simple_rpg_engine.player_model.v1";let cn=null,la=null,Tn=null,Ws=0,Sa=[],U0=1,ba=!1;const O0=new Set;function rg(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function MA(){if(typeof window>"u")return null;try{const t=new URLSearchParams(window.location.search).get("player");if(t!==null)return t;const e=String(window.location.hash||""),n=e.indexOf("?");if(n>=0)return new URLSearchParams(e.slice(n)).get("player")}catch{}return null}function wA(t){for(const e of O0)try{e(t)}catch(n){console.error("[player] 主角模型訂閱回呼錯誤：",n)}}function TA(t){return typeof t!="function"?()=>{}:(O0.add(t),()=>O0.delete(t))}function EA(){return ba}function AA(){var s,r;const t=String(MA()||"").trim(),e=String(((s=rg())==null?void 0:s.getItem(sg))||"").trim();let i=((r=nn.player)==null?void 0:r.defaultModelId)||yr;t&&aa(t)?(i=t,ba=!0):e&&aa(e)?(i=e,ba=!0):ba=!1;const o=aa(i)||aa(yr);return o&&(P.playerModelId=o.id),P.playerModelId}function Yc(t,{persist:e=!0}={}){var i;const n=lg(t);if(!n)return null;if(ba=!0,e)try{(i=rg())==null||i.setItem(sg,n.id)}catch{}return n}const CA=new jt(.18,8,6),RA=new nt(.035,.035,.9),xa=[],gc=[];let Dl=0,uf=0,ff=1;function PA(t,e,n){let i=(e-t+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),t+i*n}function LA(t){var i;for(const o of Sa)(i=o.dispose)==null||i.call(o);if(Sa=[],!t)return;const e=.08+(1-U0)*.56,n=new Map;t.traverse(o=>{if(!o.isMesh||!o.material)return;o.receiveShadow=!1;const r=(Array.isArray(o.material)?o.material:[o.material]).map(a=>{var u,f;if(a===mr||a===ec)return f4;if(!a||!a.isMeshToonMaterial||a.side===Wt)return a;if(n.has(a))return n.get(a);const c=a.clone();c.onBeforeCompile=eo.prototype.onBeforeCompile,c.customProgramCacheKey=eo.prototype.customProgramCacheKey;const l=(f=(u=a.userData)==null?void 0:u.baseColor)!=null&&f.isColor?a.userData.baseColor.clone():a.color.clone();return c.userData={...c.userData||{},baseColor:l,themeHooked:!1,playerDecoupled:!0},delete c.userData.craftzColors,c.gradientMap=r4,c.color.copy(l),c.emissive.copy(l),c.map&&(c.emissiveMap=c.map),c.emissiveIntensity=e,c.needsUpdate=!0,n.set(a,c),Sa.push(c),c});o.material=Array.isArray(o.material)?r:r[0]})}function ag(){var t;for(const e of Sa)(t=e==null?void 0:e.userData)!=null&&t.baseColor&&(e.color.copy(e.userData.baseColor),e.emissive.copy(e.userData.baseColor))}function cm(t=1){U0=Math.max(.35,Math.min(1,t));const e=.08+(1-U0)*.56;for(const n of Sa)n.emissiveIntensity=e}function lg(t=P.playerModelId){const e=aa(t||yr);return e?(Tn!=null&&Tn.group&&cn&&cn.remove(Tn.group),la=e,Tn=e.build(),P.playerModelId=e.id,LA(Tn==null?void 0:Tn.group),cn&&(Tn!=null&&Tn.group)&&cn.add(Tn.group),wA(e.id),e):(console.error(`[player] 找不到可用的主角模型：${t}`),null)}function IA(){cn=new le,cn.name="player",cn.userData.noOcc=!0;const t=new dn({color:"#232a4d",transparent:!0,opacity:.22,depthWrite:!1}),e=new ve(new Ec(.42,16),t);e.rotation.x=-Math.PI/2,e.position.y=.02,cn.add(e),lg(P.playerModelId),xa.length=0;for(let n=0;n<10;n++){const i=new dn({color:"#fff8ec",transparent:!0,opacity:0,depthWrite:!1}),o=new ve(CA,i);o.visible=!1,$e.add(o),xa.push({mesh:o,mat:i,life:0,maxLife:.42,vx:0,vy:0,vz:0})}gc.length=0;for(const[n,i,o]of[[-.48,.72,-.55],[.48,.72,-.55]]){const s=new dn({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),r=new ve(RA,s);r.position.set(n,i,o),r.visible=!1,cn.add(r),gc.push({mesh:r,mat:s,baseX:n,baseY:i,baseZ:o})}return cn.position.set(P.player.x,P.player.y,P.player.z),cn.rotation.y=P.player.yaw,$e.add(cn),u5(cn),cn}function NA(t){var R,w,T,C,M,x;if(!cn)return;const e=P.player,n=!!P.dialog||!P.gameStarted;let i=0,o=0;n||((Pt.has("ArrowUp")||Pt.has("KeyW"))&&(i+=1),(Pt.has("ArrowDown")||Pt.has("KeyS"))&&(i-=1),(Pt.has("ArrowRight")||Pt.has("KeyD"))&&(o+=1),(Pt.has("ArrowLeft")||Pt.has("KeyA"))&&(o-=1),i+=((R=P.input)==null?void 0:R.joyY)||0,o+=((w=P.input)==null?void 0:w.joyX)||0);const s=P.currentRoom!=="world",r=Pt.has("ShiftLeft")||Pt.has("ShiftRight")||!!((T=P.input)!=null&&T.touchSprint),a=Math.min(1,Math.hypot(((C=P.input)==null?void 0:C.joyX)||0,((M=P.input)==null?void 0:M.joyY)||0)),c=Math.hypot(i,o),l=Pt.has("ArrowUp")||Pt.has("ArrowDown")||Pt.has("ArrowLeft")||Pt.has("ArrowRight")||Pt.has("KeyW")||Pt.has("KeyS")||Pt.has("KeyA")||Pt.has("KeyD")?1:a>.08?a:0,u=s?r?11:5.8:r?38:8.5;if(e.moving=c>.08&&l>0,e.sprinting=e.moving&&r,e.sprintBlend=e.sprintBlend+((e.sprinting?1:0)-(e.sprintBlend||0))*Math.min(1,t*9),e.moving){const E=i/c,N=o/c,U=P.camera.yaw,z=-Math.sin(U)*E+Math.cos(U)*N,B=-Math.cos(U)*E-Math.sin(U)*N,I=u*l*t,V=Math.max(1,Math.ceil(I/.75)),H=z*I/V,j=B*I/V;let $=e.x,Q=e.z;for(let ye=0;ye<V;ye++){const G=V4($+H,Q+j,.42,e.y);$=G.x,Q=G.z}e.x=$,e.z=Q;const ue=Math.atan2(z,B);e.yaw=PA(e.yaw,ue,Math.min(1,t*14))}const f=Pt.has("Space")||!!((x=P.input)!=null&&x.touchJump);P.input&&(P.input.touchJump=!1),!n&&f&&e.grounded&&(e.vy=7.2,e.grounded=!1),e.vy-=20*t,e.y+=e.vy*t;const d=Gc(e.x,e.z,e.y);e.y<=d?(e.y=d,e.vy=0,e.grounded=!0):e.grounded&&e.y-d<=.65?(e.y=d,e.vy=0):e.grounded&&d-e.y<=.45&&(e.y=d),cn.position.set(e.x,e.y,e.z),cn.rotation.y=e.yaw;const h=e.sprintBlend||0,g=P.currentRoom==="world";if(g&&e.grounded&&h>.35&&e.moving){if(Dl+=t,Dl>=.065){Dl=0;const E=xa[uf];if(uf=(uf+1)%xa.length,E){ff*=-1;const N=Math.sin(e.yaw),U=Math.cos(e.yaw);E.mesh.position.set(e.x-N*.45+U*ff*.22,e.y+.14,e.z-U*.45-N*ff*.22),E.vx=-N*(1.2+Math.random()*.9),E.vy=.85+Math.random()*.55,E.vz=-U*(1.2+Math.random()*.9),E.maxLife=.38,E.life=E.maxLife,E.mesh.scale.setScalar(.65),E.mesh.visible=!0}}}else Dl=0;for(const E of xa){if(!g||E.life<=0){E.mesh.visible=!1,E.life=0;continue}if(E.life-=t,E.life<=0){E.mesh.visible=!1;continue}const N=1-E.life/E.maxLife;E.mesh.position.x+=E.vx*t,E.mesh.position.y+=E.vy*t,E.mesh.position.z+=E.vz*t;const U=.65+N*1.15;E.mesh.scale.setScalar(U),E.mat.opacity=.72*(1-N)}const v=g&&h>.35?(h-.35)/.65*.48:0;for(let E=0;E<gc.length;E++){const N=gc[E];if(v<=.02){N.mesh.visible=!1;continue}N.mesh.visible=!0;const U=.8+.3*Math.sin(Ws*1.6+E*2.1);N.mesh.scale.set(1,1,.75+h*.55*U),N.mesh.position.set(N.baseX,N.baseY+Math.sin(Ws+E)*.04,N.baseZ-.12*U),N.mat.opacity=v}if(typeof(la==null?void 0:la.animate)=="function"){la.animate(t,e,Tn);return}if(!Tn)return;const{bodyPivot:m,leftLeg:p,rightLeg:y,leftArm:S,rightArm:_}=Tn;if(e.moving&&e.grounded){Ws+=t*(12+h*11);const E=Math.sin(Ws),N=E*(.65+h*.45);p&&(p.rotation.x=N),y&&(y.rotation.x=-N),S&&(S.rotation.x=-N*.85-h*.25),_&&(_.rotation.x=N*.85-h*.25),m&&(m.position.y=Math.abs(E)*(.05+h*.06),m.rotation.x=h*.28,m.rotation.y=E*h*.09)}else Ws+=t*2.5,p&&(p.rotation.x*=.8),y&&(y.rotation.x*=.8),S&&(S.rotation.x*=.8),_&&(_.rotation.x*=.8),m&&(m.position.y=Math.sin(Ws)*.015,m.rotation.x*=.8,m.rotation.y*=.8)}const Pd=`${Uc()}.quests.v1`,F0=new Set;let z0=null,hn={};function Ld(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{}return null}function cg(){vi.length===0&&ng();for(const t of vi){const e=hn[t.id];if(!(!e||e.status!=="active")){e.progress=e.progress||{};for(const n of t.objectives||[])e.progress[n.id]===void 0&&(e.progress[n.id]=0)}}}function Ir(){const t=Ld();if(t)try{t.setItem(Pd,JSON.stringify({version:1,statuses:hn}))}catch{}}function DA(){const t=Ld();if(!t)return{};try{const e=t.getItem(Pd);if(!e)return{};const n=JSON.parse(e);return!n||typeof n.statuses!="object"||n.statuses===null?{}:n.statuses}catch{return{}}}function _r(t,e="info"){typeof z0=="function"&&z0(t,e)}function Nr(){const t=ps();for(const e of F0)try{e(t)}catch(n){console.error("[quests] 訂閱更新失敗：",n)}}function Id(t){return vi.find(e=>e.id===t)||null}function qc(t){return(Array.isArray(t.prerequisites)?t.prerequisites:[]).every(n=>{var i;return((i=hn[n])==null?void 0:i.status)==="completed"})}function Ha(t){const e=Number(t==null?void 0:t.targetCount);return Number.isFinite(e)&&e>=1?Math.round(e):1}function B0(t,e){var i;return(Number((i=t==null?void 0:t.progress)==null?void 0:i[e.id])||0)>=Ha(e)}function Nd(){let t=!1;for(const e of vi)if(!hn[e.id]&&qc(e)&&e.autoAccept){const n={};for(const i of e.objectives||[])n[i.id]=0;hn[e.id]={status:"active",acceptedAt:new Date().toISOString(),completedAt:null,progress:n},t=!0}return t}function ug(t){z0=typeof t=="function"?t:null}function Dd(t){return typeof t!="function"?()=>{}:(F0.add(t),()=>F0.delete(t))}function Ud({reset:t=!1}={}){return t?hn={}:hn=DA(),cg(),(Nd()||t)&&Ir(),Nr(),ps()}function fg(){const t=Ld();if(t)try{t.removeItem(Pd)}catch{}return Ud({reset:!0})}function dg(t,{silent:e=!1}={}){const n=Id(t);if(!n)return!1;const i=hn[t];if((i==null?void 0:i.status)==="active"||(i==null?void 0:i.status)==="completed"||!qc(n))return!1;const o={};for(const s of n.objectives||[])o[s.id]=0;return hn[t]={status:"active",acceptedAt:new Date().toISOString(),completedAt:null,progress:o},Ir(),e||_r(`已接取任務｜${n.title}`,"accept"),Nr(),!0}function hg(t,{silent:e=!1,visitedNodes:n=[]}={}){if(!t)return[];cg();const i=[],o=new Date().toISOString(),s=Array.isArray(n)?n:[];for(const r of vi){if(hn[r.id]||r.autoAccept||r.giverNpcId!==t)continue;const a=String(r.giverDialogNode||"").trim();if(a&&!s.includes(a)||!qc(r))continue;const c={};for(const l of r.objectives||[])c[l.id]=0;hn[r.id]={status:"active",acceptedAt:o,completedAt:null,progress:c},i.push(r)}if(i.length===0)return[];if(Ir(),!e){const r=i.length===1?i[0].title:`${i[0].title} 等 ${i.length} 個任務`;_r(`已接取任務｜${r}`,"accept")}return Nr(),i}function Od(t,{silent:e=!1}={}){const n=Id(t);if(!n)return!1;const i=hn[t];if((i==null?void 0:i.status)==="completed")return!1;const o={...(i==null?void 0:i.progress)||{}};for(const s of n.objectives||[])o[s.id]=Ha(s);return hn[t]={status:"completed",acceptedAt:(i==null?void 0:i.acceptedAt)||new Date().toISOString(),completedAt:new Date().toISOString(),progress:o},Nd(),Ir(),e||_r(`任務完成！${n.title}`,"complete"),Nr(),!0}function pg(t,e,n=1){var u;const i=Id(t);if(!i)return!1;const o=hn[t];if(!o||o.status!=="active")return!1;const s=(i.objectives||[]).find(f=>f.id===e);if(!s)return!1;const r=Ha(s),a=Number((u=o.progress)==null?void 0:u[e])||0;if(a>=r)return!1;const c=Math.min(r,a+Math.max(1,Number(n)||1));return o.progress={...o.progress||{},[e]:c},(i.objectives||[]).every(f=>B0(o,f))?(Od(t),!0):(Ir(),c>=r&&_r(`目標達成｜${s.label}`,"progress"),Nr(),!0)}function UA(t,e,n){if(!t)return!1;switch(e){case"talk_npc":return t.type==="talk_npc"?String(t.dialogNode||"").trim()?!1:t.npcId===n.npcId:t.type==="talk_npc_any"?Array.isArray(t.npcIds)&&t.npcIds.includes(n.npcId):!1;case"finish_talk_npc":{if(t.type!=="talk_npc")return!1;const i=String(t.dialogNode||"").trim();return i?t.npcId===n.npcId&&Array.isArray(n.visitedNodes)&&n.visitedNodes.includes(i):!1}case"interact":return t.type!=="interact"||t.targetId&&t.targetId!==n.targetId||t.category&&t.category!==n.category?!1:!!(t.targetId||t.category);case"enter_room":return t.type==="enter_room"?!(t.roomId!==n.roomId||t.floor!==void 0&&t.floor!==null&&String(t.floor)!==String(n.floor)):t.type==="visit_coords"&&t.altRoomId?t.altRoomId===n.roomId:!1;case"position":{if(t.type==="visit_coords"&&Array.isArray(t.coords)){const i=Number(t.radius)||10;return Math.hypot((n.x??0)-t.coords[0],(n.z??0)-t.coords[1])<=i}return t.type==="visit_zone"?!!(n.zoneId&&n.zoneId===t.zoneId):t.type==="visit_zone_any"?!!(n.zoneId&&Array.isArray(t.zoneIds)&&t.zoneIds.includes(n.zoneId)):!1}case"custom":return t.type==="custom"&&t.eventKey===n.eventKey;default:return!1}}function to(t,e={}){var s;let n=!1;const i=[],o=[];for(const r of vi){const a=hn[r.id];if(!a||a.status!=="active")continue;let c=!1;for(const l of r.objectives||[]){if(B0(a,l)||!UA(l,t,e))continue;const u=Ha(l),f=Number((s=a.progress)==null?void 0:s[l.id])||0,d=t==="custom"?Math.max(1,Number(e.amount)||1):1,h=Math.min(u,f+d);a.progress={...a.progress||{},[l.id]:h},c=!0,n=!0,h>=u&&o.push({quest:r,objective:l})}c&&(r.objectives||[]).length>0&&(r.objectives||[]).every(u=>B0(a,u))&&(a.status="completed",a.completedAt=new Date().toISOString(),i.push(r))}if(n){if(i.length>0&&Nd(),Ir(),i.length>0)for(const r of i)_r(`任務完成！${r.title}`,"complete");else o.length>0&&_r(`目標達成｜${o[0].objective.label}`,"progress");Nr()}if(t==="finish_talk_npc"){const r=hg(e==null?void 0:e.npcId,{visitedNodes:e==null?void 0:e.visitedNodes});return n||r.length>0}return n}function df(t,e){const n=hn[t.id]||null,i=(t.objectives||[]).map(o=>{var a;const s=Ha(o),r=e==="completed"?s:Math.min(s,Number((a=n==null?void 0:n.progress)==null?void 0:a[o.id])||0);return{...o,current:r,target:s,done:e==="completed"||r>=s}});return{...t,status:e,acceptedAt:(n==null?void 0:n.acceptedAt)||null,completedAt:(n==null?void 0:n.completedAt)||null,objectives:i}}function ps(){const t=[],e=[],n=[];for(const i of vi){const o=hn[i.id];(o==null?void 0:o.status)==="completed"?e.push(df(i,"completed")):(o==null?void 0:o.status)==="active"?t.push(df(i,"active")):qc(i)&&n.push(df(i,"available"))}return e.sort((i,o)=>String(o.completedAt||"").localeCompare(String(i.completedAt||""))),{active:t,completed:e,available:n,counts:{active:t.length,completed:e.length,available:n.length}}}const OA=Object.freeze(Object.defineProperty({__proto__:null,acceptQuest:dg,acceptQuestsByGiverNpc:hg,completeQuest:Od,getQuestSnapshot:ps,initQuests:Ud,progressQuestObjective:pg,reportQuestEvent:to,resetQuests:fg,setQuestToastHandler:ug,subscribeQuests:Dd},Symbol.toStringTag,{value:"Module"})),FA=/https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/gi,zA=/[.,!?;:)]+$/,go={teleport:null,showTransition:null},sr=new Set;function BA({teleport:t,showTransition:e}={}){typeof t=="function"&&(go.teleport=t),typeof e=="function"&&(go.showTransition=e)}function kA(t){const e=String(t||"").match(FA);if(!e)return[];const n=[];for(const i of e){const o=i.replace(zA,"");o&&/^https?:\/\//i.test(o)&&!n.includes(o)&&n.push(o)}return n}function Fd(t=null){const e=(n={})=>Zc({...n,sourceObjectId:(n==null?void 0:n.sourceObjectId)??(t==null?void 0:t.id)??null});return{object:t,state:P,openDialog:e,updateDialog:e,closeDialog:ii,enterRoom:gr,exitRoom:Io,teleport:(n,i,o)=>{var s;return(s=go.teleport)==null?void 0:s.call(go,n,i,o)},showTransition:n=>{var i;return(i=go.showTransition)==null?void 0:i.call(go,n)},quests:{acceptQuest:dg,completeQuest:Od,progressQuestObjective:pg,reportQuestEvent:to}}}function Zc({title:t,text:e="",choices:n=[],objectName:i="",autoOpenUrl:o=!1,sourceObjectId:s=null,dialogNodeId:r=null}){const a=String(e||""),c=kA(a),l=P.dialog,u=s??(l==null?void 0:l.sourceObjectId)??null,f=!!(l&&u&&l.sourceObjectId===u),d=f&&Array.isArray(l.visitedNodes)?[...l.visitedNodes]:[];typeof r=="string"&&r.trim()&&!d.includes(r)&&d.push(r);const h=typeof r=="string"&&r.trim()||f&&l.currentNodeId||null;if(P.dialog={title:t||i||"互動訊息",text:a,urls:c,choices:Array.isArray(n)?n:[],sourceObjectId:u,visitedNodes:d,currentNodeId:h},o===!0&&c.length>0&&typeof window<"u"&&typeof window.open=="function")try{window.open(c[0],"_blank","noopener,noreferrer")}catch{}}function ii(){var n,i,o;const t=((n=P.dialog)==null?void 0:n.sourceObjectId)||null,e=Array.isArray((i=P.dialog)==null?void 0:i.visitedNodes)?[...P.dialog.visitedNodes]:[];(o=P.dialog)!=null&&o.currentNodeId||e[e.length-1],t&&sr.add(t),P.dialog=null,bo(),t&&to("finish_talk_npc",{npcId:t,visitedNodes:e})}function zd(t){var i,o;const e=(i=P.dialog)==null?void 0:i.choices;if(!Array.isArray(e)||t<0||t>=e.length)return!1;const n=e[t];return typeof(n==null?void 0:n.onSelect)=="function"?(n.onSelect(Fd(((o=P.activeInteraction)==null?void 0:o.object)||null)),!0):!1}const um={shop:{text:"店面",color:"#d8433f"},cafe:{text:"店面",color:"#d8433f"},rooftop:{text:"頂樓",color:"#2f6f4f"},living:{text:"住家",color:"#1f3c8f"},office:{text:"辦公",color:"#1f3c8f"},study:{text:"書房",color:"#1f3c8f"},custom:{text:"精雕",color:"#c69b3c"},default:{text:"標準",color:"#5c7686"}};function mg(t){if(P.currentRoom!=="world")return!1;const e=Lo(t);if(!e)return!1;const n=Sd(e);if(n.length<=1)return gr(t,{targetFloor:1});const i=n.map(o=>{const s=um[o.type]||um.default,r=o.isCustom?"已精雕客製":o.hasPhotos?"已附圖資":"";return{label:`${o.label}｜${o.name}`,...r?{sub:r}:{},badge:s.text,badgeColor:s.color,onSelect:()=>{ii();const a=o.key==="RF"?"RF":Number(o.key);gr(t,{targetFloor:a})}}});return Zc({title:`${e.def.name}｜選擇要進入的樓層`,text:`本建築共有 ${n.length} 個樓層空間（各層獨立進出，可從每層出口直接回到大樓門口），請選擇直達樓層（可使用數字鍵 1～${Math.min(9,i.length)}）：`,choices:i,autoOpenUrl:!1}),!0}function Ul(t,e,n,i,o){const s=n.position||(e==null?void 0:e.position);if(!s)return t;const r=n.radius??3.2,a=Math.hypot(i-s[0],o-s[1]);if(a<=r&&(!t||a<t.dist)){const c=typeof n.label=="function"?n.label(e):n.label;return{object:e,interaction:n,dist:a,label:c||`與 ${(e==null?void 0:e.name)||"物件"} 互動`}}return t}function gg(t,e,n=1){var i;for(const o of on){if(o.category!=="npc"||o.inMapBounds===!1||o._hiddenByQuest||o.relocatedRoomId&&o.relocatedRoomId!=="world")continue;const s=(i=o.interactions)==null?void 0:i[0],r=(s==null?void 0:s.position)||o.position;if(!r)continue;const a=(s==null?void 0:s.approachRadius)??(s==null?void 0:s.radius)??3.2;Math.hypot(t-r[0],e-r[1])<=a+n&&sr.add(o.id)}}function GA(){var i,o,s,r,a,c;if(!P.gameStarted){P.activeInteraction=null;return}const t=P.player.x,e=P.player.z;if(P.currentRoom==="world")for(const l of on){if(l.category!=="npc"||l.inMapBounds===!1||l._hiddenByQuest||l.relocatedRoomId&&l.relocatedRoomId!=="world")continue;const u=(i=l.interactions)==null?void 0:i[0],f=(u==null?void 0:u.position)||l.position;if(!f)continue;const d=(u==null?void 0:u.approachRadius)??(u==null?void 0:u.radius)??3.2;Math.hypot(t-f[0],e-f[1])>d+1.4&&sr.delete(l.id)}if(P.dialog){P.activeInteraction=null;return}let n=null;if(P.currentRoom==="world"){for(const u of on){if(u.category!=="npc"||u.inMapBounds===!1||u._hiddenByQuest||u.interactive===!1||u.relocatedRoomId&&u.relocatedRoomId!=="world")continue;const f=(o=u.interactions)==null?void 0:o[0];if(!f||typeof f.onInteract!="function")continue;const d=f.position||u.position;if(!d)continue;const h=f.approachRadius??f.radius??3.2;if(Math.hypot(t-d[0],e-d[1])<=h&&!sr.has(u.id)){sr.add(u.id),P.activeInteraction=null,to("talk_npc",{npcId:u.id}),to("interact",{targetId:u.id,category:"npc"}),f.onInteract(Fd(u));return}}for(const u of on)if(!(u.inMapBounds===!1||u._hiddenByQuest)&&!(u.relocatedRoomId&&u.relocatedRoomId!=="world")&&((r=(s=u.interior)==null?void 0:s.entrance)!=null&&r.pos&&(n=Ul(n,u,{id:`enter-${u.interior.id}`,label:u.interior.entrance.label||`進入 ${u.name}`,position:u.interior.entrance.pos,radius:u.interior.entrance.radius??2.4,onInteract:()=>mg(u.interior.id)},t,e)),!(u.interactive===!1||!Array.isArray(u.interactions))))for(const f of u.interactions)n=Ul(n,u,f,t,e);const l=((c=(a=yd())==null?void 0:a.getLoadedZoneInteractions)==null?void 0:c.call(a))||[];for(const u of l)n=Ul(n,{id:u.id,name:u.name},{id:u.id,label:`逛逛 ${u.name}`,position:u.position,radius:u.radius??3.6,onInteract:({openDialog:f})=>{f({title:`${u.name}（24H 營業中）`,text:`${u.brandLabel}｜${u.tagLine}

已依 OpenStreetMap 實景位置自動建置賽璐珞超商門市。
隨時都能進門買杯現煮咖啡、御飯糰與使用提款機！`,autoOpenUrl:!1})}},t,e)}else for(const{object:l,interaction:u}of y5(P.currentRoom))n=Ul(n,l,u,t,e);P.activeInteraction=n}function Bd(){var e,n,i,o,s;if(!P.gameStarted)return!1;if(P.dialog)return ii(),!0;const t=P.activeInteraction;return!t||typeof((e=t.interaction)==null?void 0:e.onInteract)!="function"?!1:(((n=t.object)==null?void 0:n.category)==="npc"&&(sr.add(t.object.id),to("talk_npc",{npcId:t.object.id})),to("interact",{targetId:((i=t.object)==null?void 0:i.id)||((o=t.interaction)==null?void 0:o.id),category:((s=t.object)==null?void 0:s.category)||"world"}),t.interaction.onInteract(Fd(t.object)),!0)}const vc=new Map,yc=new Map,Sr=new Map,rr=new Map;let fm=!1;function vg(t){switch(String(t||"s").trim().toLowerCase()){case"n":return Math.PI;case"e":return Math.PI/2;case"w":return-Math.PI/2;case"s":default:return 0}}function HA(t,e,n=1.25){if(t<=1)return[[0,0]];const i=vg(e),o=Math.cos(i),s=-Math.sin(i),r=-Math.sin(i),a=-Math.cos(i),c=[],l=Math.min(4,t);for(let u=0;u<t;u++){const f=Math.floor(u/l),d=u%l,h=Math.min(l,t-f*l),g=(d-(h-1)/2)*n,v=f*n;c.push([Math.round((g*o+v*r)*100)/100,Math.round((g*s+v*a)*100)/100])}return c}function VA(t,e,n){var r;const i=((r=t==null?void 0:t.collisionWorld)==null?void 0:r.bounds)||{minX:-4.5,maxX:4.5,minZ:-4,maxZ:4};let o=Math.max(i.minX+.85,Math.min(i.maxX-.85,Number(e)||0)),s=Math.max(i.minZ+.85,Math.min(i.maxZ-.85,Number(n)||0));return s>i.maxZ-1.8&&Math.abs(o)<1.8&&(s=Math.max(i.minZ+.85,i.maxZ-2)),[o,s]}function WA(t){const e=String(t??"1").trim().toUpperCase();if(e==="RF"||e==="ROOF"||e==="頂樓")return"RF";const n=Number.parseInt(e.replace(/F$/i,""),10);return Number.isFinite(n)&&n>=1?String(n):"1"}function yg(t,e){var i,o;if(!t||vc.has(t.id))return;const n=((i=t.interactions)==null?void 0:i[0])||null;vc.set(t.id,{position:Array.isArray(t.position)?[...t.position]:null,interactionPos:Array.isArray(n==null?void 0:n.position)?[...n.position]:null,onInteract:(n==null?void 0:n.onInteract)||null,label:(n==null?void 0:n.label)||null,hadInitialCollider:!!((o=e==null?void 0:e._instance)!=null&&o.initialCollider)})}function jc(t){const e=yc.get(t);e&&(g2(e.world,e.circle),yc.delete(t))}function _g(t){const e=t==null?void 0:t._instance;e!=null&&e.initialCollider&&g2(e.initialColliderWorld||Bc(),e.initialCollider)}function XA(t){const e=t==null?void 0:t._instance;if(!(e!=null&&e.initialCollider))return;const n=e.initialColliderWorld||Bc();n.circles.includes(e.initialCollider)||n.circles.push(e.initialCollider)}function $A(t,e,n){if(e.dialogMode==="keep"&&typeof n=="function")return n;const i=`嗨！我是${t.name}，任務完成後我現在來到這裡囉！`,o=String(e.dialogText||"").trim()||i;return cA({name:t.name,greeting:o,options:[]})}function Sg(t,e){var u,f;if(!(t!=null&&t.built)||!t.scene)return;const n=Sd(t),i=n.find(d=>d.key===e.floorKey)||n[0],o=i?i.floorNumber-1:0,s=i?i.baseY:0,r=((f=(u=t.runtime)==null?void 0:u.floorGroups)==null?void 0:f[o])||t.scene,[a,c]=VA(t,e.x,e.z);e.resolvedX=a,e.resolvedZ=c,e.resolvedFloorKey=(i==null?void 0:i.key)||"1",jc(e.npcDef.id);const l=e.rig._instance;if((l==null?void 0:l.withCollision)!==!1&&t.collisionWorld){const d=kc(t.collisionWorld,()=>Mn(a,c,(l==null?void 0:l.collisionRadius)||.45,{minY:s-.1,maxY:s+2.2}));yc.set(e.npcDef.id,{world:t.collisionWorld,circle:d})}e.rig.setLocation({parent:r,roomId:t.id,floorKey:e.resolvedFloorKey,x:a,y:s,z:c,yaw:e.yaw,relocated:!0})}function YA(t){var o,s;const e=on.find(r=>r.id===t&&r.category==="npc"),n=D0(t),i=vc.get(t);if(jc(t),Sr.delete(t),rr.delete(t),n&&((o=n.restoreInitialLocation)==null||o.call(n),n.group&&(n.group.visible=!0),XA(n)),e&&(e.relocatedRoomId="world",e._suppressZones=!1,e._hiddenByQuest=!1,i)){i.position&&Array.isArray(e.position)&&(e.position[0]=i.position[0],e.position[1]=i.position[1]);const r=(s=e.interactions)==null?void 0:s[0];r&&(i.interactionPos&&Array.isArray(r.position)&&(r.position[0]=i.interactionPos[0],r.position[1]=i.interactionPos[1]),i.onInteract&&(r.onInteract=i.onInteract),i.label&&(r.label=i.label))}}function qA(t){const e=(t==null?void 0:t.appearAfterQuests)??(t==null?void 0:t.appearAfterQuest);return Array.isArray(e)?e.map(n=>String(n||"").trim()).filter(Boolean):typeof e=="string"&&e.trim()?e.split(/[;,，|、\s]+/).map(n=>n.trim()).filter(Boolean):[]}function ZA(t){const e=(t==null?void 0:t.appearOnQuestActive)??(t==null?void 0:t.appearAfterAcceptQuests)??(t==null?void 0:t.appearAfterAcceptQuest);return Array.isArray(e)?e.map(n=>String(n||"").trim()).filter(Boolean):typeof e=="string"&&e.trim()?e.split(/[;,，|、\s]+/).map(n=>n.trim()).filter(Boolean):[]}function jA(t,e,n){yg(t,e),_g(e),jc(t.id),Sr.delete(t.id),t._hiddenByQuest=!0,t._suppressZones=!0,t.relocatedRoomId="__hidden__",e.setLocation({parent:null,roomId:"__hidden__",floorKey:null,x:0,y:0,z:0,yaw:0,relocated:!0}),e.group&&(e.group.visible=!1),rr.set(t.id,{npcId:t.id,source:"quest-gate",hidden:!0,requiredQuests:n})}function bg(t){var a,c;const e=Array.isArray(t==null?void 0:t.active)?t.active:[],n=Array.isArray(t==null?void 0:t.completed)?[...t.completed]:[];n.sort((l,u)=>String(l.completedAt||"").localeCompare(String(u.completedAt||"")));const i=new Set(n.map(l=>l.id)),o=new Set([...i,...e.map(l=>l.id)]),s=new Set;for(const l of on){if(l.category!=="npc"||l.inMapBounds===!1)continue;const u=qA(l),f=ZA(l);if(u.length===0&&f.length===0)continue;const d=u.every(g=>i.has(g)),h=f.every(g=>o.has(g));if(!d||!h){s.add(l.id);const g=D0(l.id);g?jA(l,g,[...u,...f]):l._hiddenByQuest=!0}}const r=new Map;for(const l of on){if(l.category!=="npc"||!((a=l.initialIndoor)!=null&&a.roomId)||s.has(l.id))continue;const u=Array.isArray(l.initialIndoor.coords)?l.initialIndoor.coords:[0,0];r.set(l.id,{source:"initial",questId:null,offset:[0,0],rule:{locationType:"indoor",roomId:l.initialIndoor.roomId,floor:l.initialIndoor.floor??"1",roomCoords:[Number(u[0])||0,Number(u[1])||0],facing:l.initialIndoor.facing||"s",dialogMode:"keep"}})}for(const l of n){const u=Array.isArray(l.onCompleteNpcMoves)?l.onCompleteNpcMoves:[];for(const f of u){const d=Array.isArray(f==null?void 0:f.npcIds)?f.npcIds:[];if(d.length===0)continue;const h=f.facing||"s",g=HA(d.length,h);d.forEach((v,m)=>{const p=String(v||"").trim();!p||s.has(p)||r.set(p,{source:"quest",questId:l.id,rule:f,offset:g[m]||[0,0]})})}}for(const l of[...rr.keys()])!s.has(l)&&!r.has(l)&&YA(l);for(const[l,u]of r.entries()){const f=on.find(y=>y.id===l&&y.category==="npc"),d=D0(l);if(!f||!d||f.inMapBounds===!1)continue;yg(f,d);const h=vc.get(l),{rule:g,offset:v}=u,m=vg(g.facing),p=$A(f,g,h==null?void 0:h.onInteract);if(_g(d),jc(l),f._suppressZones=!0,f._hiddenByQuest=!1,d.group&&(d.group.visible=!0),g.locationType==="indoor"&&g.roomId){const y=Lo(g.roomId);if(!y){console.warn(`[npc-director] 找不到目標室內房間 ${g.roomId}，無法移動 NPC ${l}`);continue}const S=WA(g.floor??"1"),_=Array.isArray(g.roomCoords)?g.roomCoords:[0,0],R=(Number(_[0])||0)+v[0],w=(Number(_[1])||0)+v[1],T={npcDef:f,rig:d,roomId:y.id,floorKey:S,x:R,z:w,resolvedX:R,resolvedZ:w,resolvedFloorKey:S,yaw:m,dialogHandler:p};Sr.set(l,T),f.relocatedRoomId=y.id,y.built?Sg(y,T):d.setLocation({parent:null,roomId:y.id,floorKey:S,x:R,y:0,z:w,yaw:m,relocated:!0}),rr.set(l,{npcId:l,source:u.source||"quest",questId:u.questId,locationType:"indoor",roomId:y.id,floorKey:T.resolvedFloorKey,coords:[T.resolvedX,T.resolvedZ]})}else{Sr.delete(l);const y=Array.isArray(g.coords)?g.coords:[0,0],S=Math.round(((Number(y[0])||0)+v[0])*100)/100,_=Math.round(((Number(y[1])||0)+v[1])*100)/100,R=_d(S,_);f.relocatedRoomId="world",Array.isArray(f.position)&&(f.position[0]=S,f.position[1]=_);const w=(c=f.interactions)==null?void 0:c[0];w&&(Array.isArray(w.position)&&(w.position[0]=S,w.position[1]=_),w.onInteract=p),d.setLocation({parent:$e,roomId:"world",floorKey:null,x:S,y:R,z:_,yaw:m,relocated:!0});const T=d._instance;if((T==null?void 0:T.withCollision)!==!1){const C=Bc(),M=kc(C,()=>Mn(S,_,(T==null?void 0:T.collisionRadius)||.45));yc.set(l,{world:C,circle:M})}rr.set(l,{npcId:l,source:u.source||"quest",questId:u.questId,locationType:"outdoor",roomId:"world",coords:[S,_]})}}}function dm(){bg(ps())}function KA(){return[...rr.values()]}function JA(){if(fm){dm();return}fm=!0,l5(t=>{for(const e of Sr.values())e.roomId===t.id&&Sg(t,e)}),c5((t,e)=>{const n=[];for(const i of Sr.values()){if(i.roomId!==t||(i.resolvedFloorKey||i.floorKey)!==e)continue;const o=i.npcDef;n.push({object:o,interaction:{id:`indoor-npc-${o.id}`,label:`和 ${o.name} 對話`,position:[i.resolvedX??i.x,i.resolvedZ??i.z],radius:3,onInteract:i.dialogHandler}})}return n}),Dd(t=>{bg(t)}),dm()}function hm(t=typeof window<"u"?window.location:null){if(!t)return!1;const e=String(t.pathname||"").split("?")[0].replace(/\/+$/,""),n=String(t.hash||"").replace(/^#/,"").split("?")[0].replace(/\/+$/,"");return e.endsWith("/iamgod")||n.endsWith("/iamgod")}const Xs=[{label:"近",span:180},{label:"中",span:560},{label:"廣",span:2e3},{label:"跨縣",span:6500}],QA={"7-eleven":"#f47920",familymart:"#009944",hilife:"#d71920",okmart:"#e50012",other:"#1f3c8f"};function e6(t){const e=document.createElement("div");e.className="hud-card hud-minimap-card";const n=document.createElement("div");n.className="minimap-header";const i=document.createElement("span");i.textContent="台北街道圖";const o=document.createElement("div");o.className="minimap-controls";const s=document.createElement("button");s.className="hud-btn",s.id="btn-minimap-center",s.textContent="回主角",s.style.display="none";const r=document.createElement("button");r.className="hud-btn",r.id="btn-minimap-zoom",r.textContent="近";const a=document.createElement("button");a.className="hud-btn",a.id="btn-minimap-mode",a.textContent="台灣",o.append(s,r,a),n.append(i,o);const c=document.createElement("canvas");c.width=200,c.height=200,c.className="minimap-canvas",c.id="minimap-canvas",c.title="拖曳可俯視其他區域；滾輪可調整比例",e.append(n,c),t.appendChild(e);const l=c.getContext("2d");let u=0,f=0,d=0,h=!1,g=0,v=0;s.addEventListener("click",()=>{u=0,f=0}),r.addEventListener("click",()=>{d=(d+1)%Xs.length,r.textContent=Xs[d].label}),a.addEventListener("click",()=>{P.miniMapMode=P.miniMapMode==="taipei"?"taiwan":"taipei"});function m(_,R){const w=c.getBoundingClientRect(),T=T1(),C=Math.max(1,T?w.height:w.width),M=_*(c.width/C),x=R*(c.width/C),E=Xs[d].span,N=c.width/(E*2),U=P.camera.yaw,z=Math.cos(U),B=Math.sin(U);u+=-(M*z+x*B)/N,f+=(M*B-x*z)/N;const I=-6200,V=8200,H=-4200,j=35e3,$=Math.max(I,Math.min(V,P.player.x+u)),Q=Math.max(H,Math.min(j,P.player.z+f));u=$-P.player.x,f=Q-P.player.z}c.addEventListener("pointerdown",_=>{var R;P.miniMapMode==="taipei"&&(_.stopPropagation(),h=!0,g=_.clientX,v=_.clientY,c.classList.add("dragging"),(R=c.setPointerCapture)==null||R.call(c,_.pointerId))}),c.addEventListener("pointermove",_=>{if(!h||P.miniMapMode!=="taipei")return;_.stopPropagation();const R=_.clientX-g,w=_.clientY-v;g=_.clientX,v=_.clientY;const{dx:T,dy:C}=ad(R,w);m(T,C)});const p=_=>{var R;if(h&&(h=!1,c.classList.remove("dragging"),_.pointerId!=null))try{(R=c.releasePointerCapture)==null||R.call(c,_.pointerId)}catch{}};c.addEventListener("pointerup",p),c.addEventListener("pointercancel",p),c.addEventListener("wheel",_=>{P.miniMapMode==="taipei"&&(_.preventDefault(),_.stopPropagation(),_.deltaY>0?d=Math.min(Xs.length-1,d+1):_.deltaY<0&&(d=Math.max(0,d-1)),r.textContent=Xs[d].label)},{passive:!1});function y(){var we,Ae,Ye;const _=yd(),R=P.player.x,w=P.player.z,T=R+u,C=w+f,M=Math.hypot(u,f)>2,x=c.width,E=c.height,N=P.camera.yaw,U=Xs[d].span,z=U*1.48,B=x/(U*2),I=Math.cos(N),V=Math.sin(N),H=(K,se)=>{const O=(K-T)*B,Se=(se-C)*B;return[x/2+O*I-Se*V,E/2+O*V+Se*I]};l.fillStyle="#d4d0c6",l.fillRect(0,0,x,E),l.strokeStyle="rgba(92, 99, 114, 0.16)",l.lineWidth=1,l.beginPath();for(let K=-x;K<x+E;K+=12)l.moveTo(K,0),l.lineTo(K-E,E);l.stroke();const j=((we=_==null?void 0:_.getLoadedZones)==null?void 0:we.call(_))||[],$=new Map(j.map(K=>[K.id,K]));l.save(),l.translate(x/2,E/2),l.rotate(N);const Q=K=>(K-T)*B,ue=K=>(K-C)*B;for(const K of oi){const[se,O,Se,de]=K.bbox;if(O<T-z||se>T+z||de<C-z||Se>C+z)continue;const Ce=Q(se),xe=ue(Se),Ze=(O-se)*B,Ne=(de-Se)*B,D=$.get(K.id);if(D!=null&&D.data){l.fillStyle="#e7e2d6",l.fillRect(Ce,xe,Ze,Ne),l.strokeStyle="#2f6f4f",l.lineWidth=1.3,l.strokeRect(Ce,xe,Ze,Ne);const A=D.data;for(const Y of A.woods||[]){const[ie,ae,re,He]=Y.bbox;ae<T-z||ie>T+z||He<C-z||re>C+z||(l.fillStyle="#7bb35a",l.beginPath(),Y.polygon.forEach(([Te,Pe],ot)=>{ot===0?l.moveTo(Q(Te),ue(Pe)):l.lineTo(Q(Te),ue(Pe))}),l.closePath(),l.fill())}for(const Y of A.parks||[]){const[ie,ae,re,He]=Y.bbox;ae<T-z||ie>T+z||He<C-z||re>C+z||(l.fillStyle=Y.isSpawnPark?"#7cc458":"#9ed478",l.beginPath(),Y.polygon.forEach(([Te,Pe],ot)=>{ot===0?l.moveTo(Q(Te),ue(Pe)):l.lineTo(Q(Te),ue(Pe))}),l.closePath(),l.fill())}for(const Y of A.waterways||[])l.strokeStyle="#58b4e3",l.lineWidth=Math.max(1.4,(Y.width||4)*B),l.lineCap="round",l.lineJoin="round",l.beginPath(),Y.points.forEach(([ie,ae],re)=>{re===0?l.moveTo(Q(ie),ue(ae)):l.lineTo(Q(ie),ue(ae))}),l.stroke();for(const Y of A.roads||[])l.strokeStyle=Y.width>=9?"#5b6270":"#858d99",l.lineWidth=Math.max(.8,Y.width*B),l.lineCap="round",l.lineJoin="round",l.beginPath(),Y.points.forEach(([ie,ae],re)=>{re===0?l.moveTo(Q(ie),ue(ae)):l.lineTo(Q(ie),ue(ae))}),l.stroke();if(U<=700){l.fillStyle="#d3c9b8",l.strokeStyle="#928b7f",l.lineWidth=.6;for(const Y of A.buildings||[]){const[ie,ae,re,He]=Y.bbox;ae<T-z||ie>T+z||He<C-z||re>C+z||(l.beginPath(),Y.polygon.forEach(([Te,Pe],ot)=>{ot===0?l.moveTo(Q(Te),ue(Pe)):l.lineTo(Q(Te),ue(Pe))}),l.closePath(),l.fill(),U<=240&&l.stroke())}}for(const Y of A.convenienceStores||[])Math.hypot(Y.x-T,Y.z-C)>z||(l.fillStyle=QA[Y.brand]||"#1f3c8f",l.beginPath(),l.arc(Q(Y.x),ue(Y.z),U<=240?2.4:1.8,0,Math.PI*2),l.fill())}else l.fillStyle="#ece5d6",l.fillRect(Ce,xe,Ze,Ne),l.save(),l.setLineDash([4,3]),l.strokeStyle="#5c7686",l.lineWidth=1.4,l.strokeRect(Ce,xe,Ze,Ne),l.restore()}if(Math.abs(T)<=z&&Math.abs(C)<=z&&(l.fillStyle="#2f6f4f",l.beginPath(),l.arc(Q(0),ue(0),3.2,0,Math.PI*2),l.fill()),l.restore(),U<=420){l.font='700 9px "Noto Sans TC", sans-serif',l.textAlign="center",l.fillStyle="#232a4d";for(const K of j)for(const se of((Ae=K.data)==null?void 0:Ae.streetLabels)||[]){if(Math.hypot(se.x-T,se.z-C)>z)continue;const[O,Se]=H(se.x,se.z);O<8||O>x-8||Se<10||Se>E-8||l.fillText(se.name,O,Se)}}l.font='900 10px "Noto Sans TC", sans-serif',l.textAlign="center";for(const K of oi){const se=$.has(K.id);if(se&&U<450)continue;const[O,Se]=H(K.center[0],K.center[1]);if(O<14||O>x-14||Se<14||Se>E-14)continue;const de=se?K.shortName:`${K.shortName}(未載入)`,Ce=l.measureText(de).width+10;l.fillStyle=se?"rgba(47, 111, 79, 0.9)":"rgba(92, 118, 134, 0.88)",l.fillRect(O-Ce/2,Se-8,Ce,16),l.fillStyle="#ffffff",l.textBaseline="middle",l.fillText(de,O,Se)}l.textBaseline="alphabetic";for(const K of Ad()){const[se,O]=K.pos;if(Math.hypot(se-T,O-C)>z)continue;const[Se,de]=H(se,O);if(Se<6||Se>x-6||de<6||de>E-6)continue;const Ce=((Ye=Bi[K.lines[0]])==null?void 0:Ye.color)||"#0070bd";l.fillStyle=Ce,l.strokeStyle="#ffffff",l.lineWidth=1.2,l.beginPath(),l.arc(Se,de,4.8,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle=K.lines[0]==="O"||K.lines[0]==="Y"?"#232a4d":"#ffffff",l.font='900 7px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("M",Se,de+.5)}l.textBaseline="alphabetic";const[ye,G]=H(R,w);ye>=-14&&ye<=x+14&&G>=-14&&G<=E+14&&(l.fillStyle="rgba(47, 196, 174, 0.18)",l.beginPath(),l.moveTo(ye,G),l.arc(ye,G,Math.max(14,26*(180/U)),-Math.PI/2-.42,-Math.PI/2+.42),l.closePath(),l.fill(),l.save(),l.translate(ye,G),l.rotate(N-P.player.yaw+Math.PI),l.fillStyle="#d8433f",l.strokeStyle="#ffffff",l.lineWidth=1.5,l.beginPath(),l.moveTo(0,-6.5),l.lineTo(4.8,5),l.lineTo(0,2.5),l.lineTo(-4.8,5),l.closePath(),l.fill(),l.stroke(),l.restore()),M&&(l.strokeStyle="#232a4d",l.lineWidth=1.4,l.beginPath(),l.moveTo(x/2-6,E/2),l.lineTo(x/2+6,E/2),l.moveTo(x/2,E/2-6),l.lineTo(x/2,E/2+6),l.stroke());const J=zc(T,C,0);if(J)i.textContent=M?`${J.shortName}俯視`:`${J.shortName}街道`;else{const O=x/2-64,Se=E-38-10;l.fillStyle="rgba(42, 44, 74, 0.86)",l.fillRect(O,Se,128,38),l.strokeStyle="#fffaef",l.lineWidth=1.2,l.strokeRect(O,Se,128,38),l.fillStyle="#ffd166",l.font='900 13px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("尚未建模",x/2,Se+13),l.fillStyle="#eef2f7",l.font='700 9px "Noto Sans TC", sans-serif',l.fillText("拖曳或縮放至標記生活圈",x/2,Se+28),l.textBaseline="alphabetic",i.textContent="尚未建模區域"}s.style.display=M?"inline-block":"none",r.style.display="inline-block";const fe=14,ee=x-18+Math.sin(N)*6,_e=18-Math.cos(N)*6;l.fillStyle="rgba(255, 250, 239, 0.88)",l.strokeStyle="#2a2c4a",l.lineWidth=1.2,l.beginPath(),l.arc(x-18,18,fe-2,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle="#d8433f",l.font='900 9px "Noto Sans TC", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("N",ee,_e),l.textBaseline="alphabetic"}function S(){s.style.display="none",r.style.display="none";const _=c.width,R=c.height;l.fillStyle="#5ea8d6",l.fillRect(0,0,_,R);const w=-680,T=560,C=-560,M=1880,x=Math.min((_-18)/(T-w),(R-18)/(M-C)),E=(w+T)/2,N=(C+M)/2,U=j=>_/2+(j-E)*x,z=j=>R/2+(j-N)*x;l.fillStyle="#8ec865",l.strokeStyle="#2a2c4a",l.lineWidth=2,l.beginPath(),cc.forEach(([j,$],Q)=>{Q===0?l.moveTo(U(j),z($)):l.lineTo(U(j),z($))}),l.closePath(),l.fill(),l.stroke(),l.fillStyle="rgba(255, 182, 39, 0.45)",l.strokeStyle="#232a4d",l.lineWidth=1;const B=U(-440),I=z(-360);l.fillRect(B,I,880*x,720*x),l.strokeRect(B,I,880*x,720*x);for(const[j,$]of[[-415,140],[-475,1220],[-350,1265]]){const Q=U(j),ue=z($);l.fillRect(Q,ue,100*x,100*x),l.strokeRect(Q,ue,100*x,100*x)}l.font='700 9px "Noto Sans TC", sans-serif',l.fillStyle="#232a4d";for(const j of R2){const $=U(j.x),Q=z(j.z);l.fillStyle=j.kind==="spawn"?"#d8433f":"#232a4d",l.beginPath(),l.arc($,Q,j.kind==="spawn"?3:2,0,Math.PI*2),l.fill(),["taipei-minhui","taichung","kaohsiung","hualien","kenting"].includes(j.id)&&(l.fillStyle="#16213e",l.fillText(j.id==="taipei-minhui"?"台北":j.name,$+4,Q+3))}const V=U(P.player.x),H=z(P.player.z);l.fillStyle="#d8433f",l.strokeStyle="#ffffff",l.lineWidth=1.6,l.beginPath(),l.arc(V,H,4.2,0,Math.PI*2),l.fill(),l.stroke()}return{update(){P.miniMapMode==="taiwan"?(i.textContent="台灣全島圖",a.textContent="台北",S()):(a.textContent="台灣",y())}}}function t6(t,{onInteract:e,onCloseDialog:n}={}){const i=document.createElement("div");i.className="touch-controls",i.id="touch-controls";const o=document.createElement("div");o.className="touch-joystick-base",o.id="touch-joystick";for(const[g,v]of[["up","▲"],["down","▼"],["left","◀"],["right","▶"]]){const m=document.createElement("span");m.className=`touch-joy-dir ${g}`,m.setAttribute("aria-hidden","true"),m.textContent=v,o.appendChild(m)}const s=document.createElement("div");s.className="touch-joystick-knob",o.appendChild(s);const r=document.createElement("div");r.className="touch-actions";const a=document.createElement("button");a.className="touch-action-btn touch-btn-sprint",a.id="touch-btn-sprint",a.type="button",a.tabIndex=-1,a.textContent="加速";const c=document.createElement("button");c.className="touch-action-btn touch-btn-jump",c.id="touch-btn-jump",c.type="button",c.tabIndex=-1,c.textContent="跳躍";const l=document.createElement("button");l.className="touch-action-btn touch-btn-interact",l.id="touch-btn-interact",l.type="button",l.tabIndex=-1,l.textContent="互動",r.append(a,c,l),i.append(o,r),t.appendChild(i);let u=null;function f(){u=null,P.input.joyX=0,P.input.joyY=0,s.style.transform="translate(-50%, -50%)",o.classList.remove("active")}function d(g,v){const m=o.getBoundingClientRect(),p=Math.max(38,Math.round(Math.min(m.width,m.height)*.36));let{dx:y,dy:S}=A1(g,v,m);const _=Math.hypot(y,S);_>p&&(y=y/_*p,S=S/_*p),s.style.transform=`translate(calc(-50% + ${y.toFixed(1)}px), calc(-50% + ${S.toFixed(1)}px))`;const R=y/p,w=-S/p;P.input.joyX=Math.abs(R)<.08?0:R,P.input.joyY=Math.abs(w)<.08?0:w,(P.input.joyX!==0||P.input.joyY!==0)&&P.dialog&&(n==null||n()),(P.input.joyX!==0||P.input.joyY!==0)&&(P.camera.override=null)}i.addEventListener("contextmenu",g=>g.preventDefault()),o.addEventListener("pointerdown",g=>{var v;g.preventDefault(),g.stopPropagation(),bo(),u=g.pointerId,o.classList.add("active"),(v=o.setPointerCapture)==null||v.call(o,g.pointerId),d(g.clientX,g.clientY)}),o.addEventListener("pointermove",g=>{g.pointerId===u&&(g.preventDefault(),g.stopPropagation(),d(g.clientX,g.clientY))});const h=g=>{g.pointerId===u&&(g.stopPropagation(),f())};return o.addEventListener("pointerup",h),o.addEventListener("pointercancel",h),a.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),bo(),P.input.touchSprint=!P.input.touchSprint,a.classList.toggle("active",P.input.touchSprint)}),c.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),bo(),P.input.touchJump=!0}),l.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),bo(),e==null||e()}),{update(){var m,p;const g=!!((m=P.input)!=null&&m.mobileMode&&P.gameStarted);if(i.style.display=g?"flex":"none",typeof document<"u"&&document.body.classList.toggle("mobile-mode",g),!g){(P.input.joyX!==0||P.input.joyY!==0)&&f();return}a.classList.toggle("active",!!P.input.touchSprint);const v=!!(P.activeInteraction||P.dialog);if(l.classList.toggle("ready",v),P.dialog)l.textContent="關閉";else if((p=P.activeInteraction)!=null&&p.label){const y=P.activeInteraction.label.length>5?P.activeInteraction.label.slice(0,5):P.activeInteraction.label;l.textContent=y}else l.textContent="互動"}}}const xg=`${Uc()}.quest_panel_collapsed`,pm={main:{label:"主線",cls:"main"},side:{label:"支線",cls:"side"},explore:{label:"探索",cls:"explore"}};function n6(){var e,n;try{const i=(e=window.localStorage)==null?void 0:e.getItem(xg);if(i==="1")return!0;if(i==="0")return!1}catch{}const t=typeof window<"u"&&window.innerWidth<=768;return!!((n=P.input)!=null&&n.mobileMode||t)}function i6(t){var e;try{(e=window.localStorage)==null||e.setItem(xg,t?"1":"0")}catch{}}function o6(t){if(!t)return"";try{const e=new Date(t);return Number.isNaN(e.getTime())?"":`${String(e.getMonth()+1).padStart(2,"0")}/${String(e.getDate()).padStart(2,"0")} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}catch{return""}}function s6(t){const e=document.createElement("div");e.className="hud-card hud-quest-panel",e.id="hud-quest-panel",e.style.display="none";const n=document.createElement("div");n.className="hud-quest-toast",n.id="hud-quest-toast";let i=n6(),o="active",s=0;e.innerHTML=`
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
  `,t.append(e,n);const r=e.querySelector("#quest-panel-header"),a=e.querySelector("#btn-toggle-quest-panel"),c=e.querySelector("#quest-summary-pill"),l=e.querySelector("#quest-available-banner"),u=e.querySelector("#quest-panel-body"),f=e.querySelector("#quest-tabs"),d=e.querySelector("#quest-list");function h(){e.classList.toggle("collapsed",i),u.style.display=i?"none":"flex",a.textContent=i?"展開 ▸":"收合 ▾"}function g(S){S==null||S.stopPropagation(),i=!i,i6(i),h()}a.addEventListener("click",g),r.addEventListener("click",S=>{S.target!==a&&g()}),f.addEventListener("click",S=>{const _=S.target.closest(".quest-tab");_&&(o=_.dataset.tab||"active",m(ps()))});function v(S,_){const R=document.createElement("div");R.className=`quest-card quest-card-${_}`;const w=pm[S.category]||pm.side,T=document.createElement("div");T.className="quest-card-top";const C=document.createElement("span");C.className=`quest-cat-badge ${w.cls}`,C.textContent=w.label;const M=document.createElement("span");if(M.className="quest-card-title",M.textContent=S.title,T.append(C,M),_==="completed"){const N=document.createElement("span");N.className="quest-done-tag";const U=o6(S.completedAt);N.textContent=U?`✓ ${U}`:"✓ 已完成",T.appendChild(N)}const x=document.createElement("div");x.className="quest-card-desc",x.textContent=S.description;const E=document.createElement("ul");E.className="quest-obj-list";for(const N of S.objectives||[]){const U=document.createElement("li");U.className=`quest-obj-item${N.done?" done":""}`;const z=document.createElement("span");z.className="quest-obj-mark",z.textContent=N.done?"☑":"☐";const B=document.createElement("span");if(B.className="quest-obj-text",B.textContent=N.target>1?`${N.label} (${N.current}/${N.target})`:N.label,U.append(z,B),N.hint&&!N.done){const I=document.createElement("span");I.className="quest-obj-hint",I.textContent=N.hint,U.appendChild(I)}E.appendChild(U)}if(R.append(T,x,E),S.rewardLabel){const N=document.createElement("div");N.className="quest-card-foot";const U=document.createElement("span");U.className="quest-reward-pill",U.textContent=`🎁 ${S.rewardLabel}`,N.appendChild(U),R.appendChild(N)}return R}function m(S){if(!S)return;const{counts:_}=S;c.textContent=_.available>0?`${_.active} 進行・${_.completed} 完成・${_.available} 可接`:`${_.active} 進行・${_.completed} 完成`,_.available>0?(l.style.display="block",l.textContent=`💬 可接任務：${_.available} 個（與各地 NPC 對話後接取）`):(l.style.display="none",l.textContent=""),f.querySelectorAll(".quest-tab").forEach(T=>{const C=T.dataset.tab;T.classList.toggle("active",C===o),C==="active"&&(T.textContent=`進行中 (${_.active})`),C==="completed"&&(T.textContent=`已完成 (${_.completed})`)}),d.innerHTML="";const R=o==="completed"?"completed":"active",w=S[R]||[];if(w.length===0){const T=document.createElement("div");T.className="quest-empty",T.textContent=R==="active"?_.available>0?`目前沒有進行中的任務，還有 ${_.available} 個可接任務，快去找各地 NPC 聊聊吧！`:"目前沒有進行中的任務，四處探索看看吧！":"尚未完成任何任務，快去探索民輝公園和周邊街道吧！",d.appendChild(T);return}for(const T of w)d.appendChild(v(T,R))}function p(S,_="info"){clearTimeout(s),n.textContent=S,n.className=`hud-quest-toast active toast-${_}`,s=setTimeout(()=>{n.classList.remove("active")},3200)}h(),m(ps());const y=Dd(m);return{update(){e.style.display=P.gameStarted?"flex":"none"},showToast:p,refresh(){m(ps())},destroy(){y(),clearTimeout(s),e.remove(),n.remove()}}}const r6={building:"建築",landmark:"地標",prop:"道具",npc:"NPC"};function a6(t="bldg"){const e="abcdefghijklmnopqrstuvwxyz0123456789";let n="";for(let i=0;i<6;i++)n+=e[Math.floor(Math.random()*e.length)];return`${t}-${n}`}function l6({onTeleport:t,onTeleportZone:e,onCameraView:n,onResetCamera:i,onLookAtSky:o,onToggleGrid:s,onCapture:r,onSelectPlayerModel:a,onFocusPlayer:c,onTriggerInteraction:l,onSelectChoice:u,onCloseDialog:f,onExitRoom:d,onOpenMrtMenu:h,onPlaceProp:g,onUndoProp:v,onClearProps:m,onExportProps:p,onSetTimeMode:y,onSetWeatherMode:S,onRefreshWeather:_,onGetAtmosphereStatus:R,onGetLoadedZoneIds:w,onTogglePickBuilding:T,onOpenStartOverlay:C}){var q,te,ne,Z;const M=document.getElementById("hud");M.innerHTML="";const x=document.createElement("div");x.className="hud-card hud-top-left",x.innerHTML=`
    <div class="zone-badge" id="hud-zone">大安區・民輝公園</div>
    <div class="coord-line" id="hud-coords">X: 0.0 &nbsp; Y: 0.0 &nbsp; Z: 0.0</div>
    <div class="coord-line hud-gps-line" id="hud-gps" title="真實世界經緯度（點擊可複製）" style="display:none">GPS: 25.039563, 121.535034</div>
    <div class="coord-line" id="hud-yaw">面向: 180°</div>
    <div class="hud-version-line" id="hud-version" title="${yo.version}｜${yo.summary}">${yo.shortVersion}</div>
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
  `,M.appendChild(x);const E=document.getElementById("hud-room-actions"),N=document.getElementById("btn-toggle-editor"),U=document.getElementById("btn-exit-room"),z=document.getElementById("hud-interior-editor"),B=document.getElementById("select-interior-prop"),I=document.getElementById("btn-rotate-prop"),V=document.getElementById("btn-place-prop"),H=document.getElementById("btn-undo-prop"),j=document.getElementById("btn-clear-prop"),$=document.getElementById("btn-export-prop"),Q=document.getElementById("editor-hint"),ue=document.getElementById("editor-prop-count");for(const k of lc){const he=document.createElement("option");he.value=k.type,he.textContent=k.label,B.appendChild(he)}let ye=!1,G=0;z.inert=!0,U.addEventListener("click",()=>d==null?void 0:d()),N.addEventListener("click",()=>{ye=!ye,N.classList.toggle("active",ye),z.style.display=ye?"flex":"none",z.inert=!ye}),I.addEventListener("click",()=>{G=(G+90)%360,I.textContent=`旋轉 ${G}°`}),V.addEventListener("click",()=>{const k=g==null?void 0:g(B.value,{rotDeg:G});k&&(Q.textContent=`已放置「${k.label}」於 ${k.floor==="RF"?"RF":`${k.floor}F`}`)}),H.addEventListener("click",()=>{const k=v==null?void 0:v();Q.textContent=k?"已撤銷上一個擺設":"目前沒有可撤銷的擺設"}),j.addEventListener("click",()=>{const k=(m==null?void 0:m())??0;Q.textContent=k>0?`已清空 ${k} 個自訂擺設`:"本室目前無自訂擺設"}),$.addEventListener("click",async()=>{const k=(p==null?void 0:p())||"";if(!k){Q.textContent="請先放置物件再複製設定";return}try{await navigator.clipboard.writeText(k),Q.textContent="已複製「室內擺設: ...」可貼回 info.txt！"}catch{Q.textContent=k}});const J=e6(M),fe=M.querySelector(".hud-minimap-card"),ee=document.createElement("div");ee.className="hud-card hud-top-right",P.isGodMode=hm(),ee.style.display=P.isGodMode?"":"none",ee.inert=!P.isGodMode;const _e=document.createElement("div");_e.className="hud-toolbar";const we=document.createElement("button");we.className="hud-btn",we.id="btn-grid",we.textContent="網格 (G)",we.addEventListener("click",()=>s());const Ae=document.createElement("button");Ae.className="hud-btn",Ae.id="btn-reset-cam",Ae.textContent="重設視角 (R)",Ae.addEventListener("click",()=>i());const Ye=document.createElement("button");Ye.className="hud-btn",Ye.id="btn-capture",Ye.textContent="截圖 (P)",Ye.addEventListener("click",()=>r());const K=document.createElement("button");K.className="hud-btn",K.id="btn-pick-building",K.textContent="選取大樓";let se=!1;K.addEventListener("click",()=>{se=!se,K.classList.toggle("active",se),T==null||T(se)});const O=document.createElement("button");O.className="hud-btn",O.id="btn-look-sky",O.textContent="仰望天空",O.addEventListener("click",()=>o==null?void 0:o());const Se=document.createElement("button");Se.className="hud-btn",Se.id="btn-touch-mode",Se.textContent="觸控",Se.title="切換行動裝置／平板虛擬搖桿操作模式",Se.classList.toggle("active",!!((q=P.input)!=null&&q.mobileMode)),Se.addEventListener("click",()=>{P.input.mobileMode=!P.input.mobileMode,Se.classList.toggle("active",!!P.input.mobileMode)});const de=document.createElement("button");de.className="hud-btn",de.id="btn-open-start-menu",de.textContent="開始選單",de.title="開啟開始／繼續／重新開始選單",de.addEventListener("click",()=>C==null?void 0:C()),_e.append(we,Ae,O,Ye,K,Se,de);const Ce=document.createElement("div");Ce.className="hud-god-version",Ce.textContent=`${yo.version}｜${yo.summary}`,ee.append(_e,Ce);const xe=document.createElement("div");xe.className="hud-section";const Ze=G1.map(k=>`<option value="${k.id}">${k.name}${k.id==="shinkai"?"（預設）":""}</option>`).join("");xe.innerHTML=`
    <div class="section-label">視覺主題與 NPC 造型</div>
    <div class="atm-controls">
      <select class="hud-select" id="select-world-theme" title="切換世界渲染風格">
        ${Ze}
      </select>
      <select class="hud-select" id="select-npc-style" title="切換 NPC 體型與造型">
        <option value="auto">NPC 跟隨主題</option>
        <option value="vrm">統一暖亮動漫（VRM＋長輩＋動物）</option>
        <option value="storybook">吉卜力繪本圓潤版</option>
        <option value="blocky">原版方塊積木</option>
      </select>
    </div>
    <label class="hud-theme-check">
      <input type="checkbox" id="chk-theme-postprocess" />
      <span>視覺後處理（柔光 Bloom／光束／濾鏡）</span>
    </label>
  `,ee.appendChild(xe);const Ne=xe.querySelector("#select-world-theme"),D=xe.querySelector("#select-npc-style"),A=xe.querySelector("#chk-theme-postprocess"),Y=()=>{Ne.value=X1(),D.value=qM(),A.checked=$1()};Y(),Ne.addEventListener("change",k=>Ic(k.target.value)),D.addEventListener("change",k=>Y1(k.target.value)),A.addEventListener("change",k=>q1(k.target.checked)),Z1(Y);const ie=document.createElement("div");ie.className="hud-picker-box",ie.id="hud-picker-box",ie.style.display="none",ee.appendChild(ie);const ae=document.createElement("div");ae.className="hud-section",ae.innerHTML=`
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
  `,ee.appendChild(ae);const re=ae.querySelector("#hud-atm-status"),He=ae.querySelector("#select-time-mode"),Te=ae.querySelector("#select-weather-mode"),Pe=ae.querySelector("#btn-refresh-weather");He.addEventListener("change",k=>y==null?void 0:y(k.target.value)),Te.addEventListener("change",k=>S==null?void 0:S(k.target.value)),Pe.addEventListener("click",async()=>{Pe.textContent="更新中";try{await(_==null?void 0:_())}catch{}finally{Pe.textContent="更新"}});const ot=document.createElement("div");ot.className="hud-section";const Me=document.createElement("div");Me.className="section-label",Me.textContent=`主角模型 (${ti.length})`;const Ve=document.createElement("div");Ve.className="player-row";const qe=document.createElement("select");qe.className="hud-select",qe.id="select-player-model";for(const k of ti){const he=document.createElement("option");he.value=k.id,he.textContent=k.name,qe.appendChild(he)}qe.value=P.playerModelId,qe.addEventListener("change",k=>a(k.target.value)),TA(k=>{k&&qe.value!==k&&(qe.value=k)});const Je=document.createElement("button");Je.className="hud-btn",Je.id="btn-focus-player",Je.textContent="主角特寫",Je.addEventListener("click",()=>c());const We=document.createElement("div");We.className="atm-status",We.textContent="主角模型與世界主題完全獨立，可於任一風格自由混搭",Ve.append(qe,Je),ot.append(Me,Ve,We),ee.appendChild(ot);const st=yd();if(st){const k=document.createElement("div");k.className="hud-section";const he=document.createElement("div");if(he.className="object-title",he.innerHTML=`<span>${st.name}</span>`,st.cameraView){const me=document.createElement("button");me.className="hud-btn",me.id="btn-scene-view",me.textContent="全景視角",me.addEventListener("click",()=>{P.currentRoom!=="world"&&d(),n(st.cameraView.pos,st.cameraView.target)}),he.appendChild(me)}if(k.appendChild(he),Array.isArray(st.zoneQuickLocations)&&st.zoneQuickLocations.length>0){const me=document.createElement("div");me.className="atm-status",me.id="hud-zone-mem",me.textContent="按需載入區塊（省記憶體）",k.appendChild(me);const Ee=document.createElement("div");Ee.className="quick-locs";for(const ze of st.zoneQuickLocations){const ke=document.createElement("button");ke.className="hud-btn",ke.dataset.zoneId=ze.id,ke.textContent=ze.name,ke.title=`前往${ze.fullName}（按需載入，離開自動釋放記憶體）`,ke.addEventListener("click",()=>e==null?void 0:e(ze.id)),Ee.appendChild(ke)}k.appendChild(Ee)}if(Array.isArray(st.quickLocations)&&st.quickLocations.length>0){const me=document.createElement("div");me.className="quick-locs";for(const ze of st.quickLocations){const ke=document.createElement("button");ke.className="hud-btn",ke.dataset.quickLoc=ze.id,ke.textContent=ze.name,ke.addEventListener("click",()=>t(ze.pos[0],ze.pos[1])),me.appendChild(ke)}const Ee=document.createElement("button");Ee.className="hud-btn hud-btn-mrt",Ee.id="btn-open-mrt",Ee.textContent="台北捷運傳送",Ee.addEventListener("click",()=>h==null?void 0:h()),me.appendChild(Ee),k.appendChild(me)}ee.appendChild(k)}const at=on.filter(k=>k.inMapBounds!==!1),_t=document.createElement("div");_t.className="panel-header",_t.innerHTML=`<span>場內物件 (${at.length})</span>`;let X=!!((te=P.input)!=null&&te.mobileMode);const Ie=document.createElement("button");Ie.className="hud-btn",Ie.textContent=X?"展開":"收合",_t.appendChild(Ie),ee.appendChild(_t);const oe=document.createElement("div");oe.className="object-list",oe.style.display=X?"none":"flex";for(const k of at){const he=document.createElement("div");he.className="object-item";const me=r6[k.category]||"物件",Ee=k.position?`(${k.position[0]}, ${k.position[1]})`:"",ze=k.interactive?'<span class="mini-badge interactive">可互動</span>':"",ke=k.interior?'<span class="mini-badge enterable">可進入</span>':"",Be=(((ne=k.interior)==null?void 0:ne.floors)||1)>=2?`<span class="mini-badge">${k.interior.floors}F室內</span>`:"",tt=(Z=k.interior)!=null&&Z.hasRooftop?'<span class="mini-badge">含頂樓</span>':"",ct=Array.isArray(k.appearAfterQuests)&&k.appearAfterQuests.length>0||Array.isArray(k.appearOnQuestActive)&&k.appearOnQuestActive.length>0?'<span class="mini-badge">任務解鎖</span>':"",it=document.createElement("div");it.className="object-title",it.innerHTML=`
      <span>${k.name}</span>
      <span class="object-badges">
        <span class="mini-badge">${me}</span>
        ${ze}${ke}${Be}${tt}${ct}
        <span class="object-pos">${Ee}</span>
      </span>
    `;const wt=document.createElement("div");if(wt.className="object-actions",k.position){const et=document.createElement("button");et.className="hud-btn",et.dataset.teleportId=k.id,et.textContent="傳送前往",et.addEventListener("click",()=>{var Ut,ft;const Xe=((ft=(Ut=k.interior)==null?void 0:Ut.entrance)==null?void 0:ft.pos)||[k.position[0],k.position[1]+5];t(Xe[0],Xe[1])}),wt.appendChild(et)}if(k.cameraView){const et=document.createElement("button");et.className="hud-btn",et.textContent="對照視角",et.dataset.objectId=k.id,et.addEventListener("click",()=>{P.currentRoom!=="world"&&d(),n(k.cameraView.pos,k.cameraView.target)}),wt.appendChild(et)}he.append(it,wt),oe.appendChild(he)}Ie.addEventListener("click",()=>{X=!X,oe.style.display=X?"none":"flex",Ie.textContent=X?"展開":"收合"}),ee.appendChild(oe),M.appendChild(ee);const ce=document.createElement("button");ce.className="hud-interact-prompt",ce.id="hud-interact-prompt",ce.type="button",ce.tabIndex=-1,ce.addEventListener("click",()=>l()),M.appendChild(ce);const Ue=document.createElement("div");Ue.className="hud-transition",Ue.id="hud-transition",M.appendChild(Ue);const De=document.createElement("div");De.className="hud-dialog-dock",De.id="hud-dialog",De.innerHTML=`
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
  `,M.appendChild(De),document.getElementById("hud-dialog-close").addEventListener("click",()=>f());const rt=document.getElementById("hud-dialog-open-url");rt.addEventListener("click",()=>{var he,me;const k=(me=(he=P.dialog)==null?void 0:he.urls)==null?void 0:me[0];k&&window.open(k,"_blank","noopener,noreferrer")});const Et=document.createElement("div");Et.className="hud-card hud-bottom-pill",Et.textContent="↑↓←→ / WASD 移動 ・ Shift 加速 ・ 空白鍵跳躍 ・ E 互動/進門 ・ 1~9 選選項 ・ 拖曳轉鏡頭",M.appendChild(Et);const Qt=t6(M,{onInteract:l,onCloseDialog:f}),mt=s6(M);ug((k,he)=>mt.showToast(k,he));const Rt=document.createElement("button");Rt.type="button",Rt.tabIndex=-1,Rt.className="hud-btn hud-mobile-fs-btn",Rt.id="btn-mobile-fullscreen",Rt.style.display="none",Rt.textContent="⛶ 全螢幕",Rt.addEventListener("click",async()=>{const k=await EM();!k.supported&&!k.active&&mt.showToast("iOS 請點底部「分享」➔「加入主畫面」即可全螢幕無工具列遊玩","info")}),M.appendChild(Rt);const si=document.getElementById("hud-zone"),Va=document.getElementById("hud-coords"),Ei=document.getElementById("hud-gps"),Ai=document.getElementById("hud-yaw");let bs="25.039563, 121.535034",Ur="",Or=0;Ei==null||Ei.addEventListener("click",async()=>{var k;try{await((k=navigator.clipboard)==null?void 0:k.writeText(bs)),Or=performance.now()+1400}catch{}});const xs=document.getElementById("hud-dialog-title"),Wa=document.getElementById("hud-dialog-text"),No=document.getElementById("hud-dialog-choices-card"),Do=document.getElementById("hud-dialog-choices");let Fr=0,zr=null,Xa=0;function Jc(k){Do.innerHTML="";const he=Array.isArray(k)&&k.length>0;if(No&&(No.style.display=he?"flex":"none"),!he){Do.style.display="none";return}Do.style.display="flex",k.forEach((me,Ee)=>{const ze=document.createElement("button");ze.className="hud-choice-btn",ze.dataset.choiceIndex=String(Ee);const ke=document.createElement("span");if(ke.className="choice-index",ke.textContent=Ee<9?`${Ee+1}`:"•",ze.appendChild(ke),me.badge){const it=document.createElement("span");it.className="choice-badge",it.textContent=me.badge,me.badgeColor&&(it.style.background=me.badgeColor),ze.appendChild(it)}const Be=document.createElement("span");Be.className="choice-body";const tt=document.createElement("span");if(tt.className="choice-label",tt.textContent=me.label||`選項 ${Ee+1}`,Be.appendChild(tt),me.sub){const it=document.createElement("span");it.className="choice-sub",it.textContent=me.sub,Be.appendChild(it)}ze.appendChild(Be);const ct=document.createElement("span");ct.className="choice-arrow",ct.textContent="▸",ze.appendChild(ct),ze.addEventListener("click",()=>u==null?void 0:u(Ee)),Do.appendChild(ze)})}function L(k,he){k.textContent="";const me=String(he||"").split(/\r?\n/),Ee=/(https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+)/gi,ze=/[.,!?;:)]+$/;me.forEach((ke,Be)=>{Be>0&&k.appendChild(document.createElement("br"));let tt=0;for(const ct of ke.matchAll(Ee)){const it=ct.index??0;it>tt&&k.appendChild(document.createTextNode(ke.slice(tt,it)));const wt=ct[0],et=wt.replace(ze,""),Xe=wt.slice(et.length);if(/^https?:\/\//i.test(et)){const Ut=document.createElement("a");Ut.className="hud-link",Ut.href=et,Ut.target="_blank",Ut.rel="noopener noreferrer",Ut.textContent=et,k.appendChild(Ut),Xe&&k.appendChild(document.createTextNode(Xe))}else k.appendChild(document.createTextNode(wt));tt=it+wt.length}tt<ke.length&&k.appendChild(document.createTextNode(ke.slice(tt)))})}return{showTransition(k){clearTimeout(Fr),Ue.textContent=k,Ue.classList.add("active"),Fr=setTimeout(()=>{Ue.classList.remove("active")},650)},showPickedBuilding(k,he=null){if(!k){ie.style.display="block";const it=he?`（點擊位置: ${he.x}, ${he.z} 無 OSM 建物）`:"";ie.innerHTML=`<div class="picker-hint">請點擊畫面上的灰色建築物以讀取 OSM 編號${it}</div>`;return}const me=a6("bldg"),Ee=Mp(k.cx,k.cz),ze=[Number(Ee.lat.toFixed(6)),Number(Ee.lon.toFixed(6))],ke=Math.max(1,Number(k.levels)||Math.round((k.h||9.3)/3.1)||3),Be=k.category==="landmark"||k.category==="prop"?k.category:"building",tt=JSON.stringify({id:me,name:k.name,category:Be,location:{osmId:k.id,snapOsm:!0,address:k.address||null,coords:[k.cx,k.cz],latlon:ze},appearance:{facing:"s",color:"#ece6d8"},interaction:{enabled:!0,label:`查看${k.name}`,text:`${k.name}（OSM #${k.id}）`},interior:{enterable:!0,floors:ke,hasStairs:!1,hasRooftop:!0,notes:`歡迎來到「${k.name}」室內空間，於大樓入口選單進入指定樓層！`,floorConfigs:{"1F":{type:"shop",label:"一樓空間"}},props:[]},notes:k.address?`地址：${k.address}`:""},null,2),ct=[k.category&&k.category!=="building"?k.category:"",k.address||""].filter(Boolean).join("｜");ie.style.display="block",ie.innerHTML=`
        <div class="picker-title">${k.name}（#${k.id}）</div>
        <div class="picker-meta">ID: <code>${me}</code>｜GPS: ${ze[0]}, ${ze[1]}<br>中心: (${k.cx}, ${k.cz})｜${k.w}×${k.d}m（${ke}F）${ct?`<br>${ct}`:""}</div>
        <button class="hud-btn" id="btn-copy-osm">複製 info.json 設定</button>
      `,document.getElementById("btn-copy-osm").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(tt),document.getElementById("btn-copy-osm").textContent="已複製！"}catch{document.getElementById("btn-copy-osm").textContent=`OSM編號: ${k.id}`}})},hidePickedBuilding(){ie.style.display="none"},update(){var ke,Be,tt,ct,it,wt,et,Xe,Ut,ft;const k=P.player,he=P.currentRoom!=="world",me=hm();if(P.isGodMode=me,ee.style.display=me?"":"none",ee.inert=!me,typeof document<"u"&&document.body.classList.toggle("god-mode",me),si.textContent=P.currentZone,Va.textContent=`X: ${k.x.toFixed(1)}   Y: ${k.y.toFixed(1)}   Z: ${k.z.toFixed(1)}`,Ei&&(Ei.style.display=me?"":"none",me)){const dt=he?Lo(P.currentRoom):null,en=he?((Be=(ke=dt==null?void 0:dt.object)==null?void 0:ke.position)==null?void 0:Be[0])??((ct=(tt=dt==null?void 0:dt.def)==null?void 0:tt.returnTo)==null?void 0:ct.x)??k.x:k.x,rn=he?((wt=(it=dt==null?void 0:dt.object)==null?void 0:it.position)==null?void 0:wt[1])??((Xe=(et=dt==null?void 0:dt.def)==null?void 0:et.returnTo)==null?void 0:Xe.z)??k.z:k.z,{lat:Uo,lon:Tt}=Mp(en,rn),Pn=`${Uo.toFixed(6)}, ${Tt.toFixed(6)}`;bs=Pn;const Ci=performance.now()<Or?`已複製 GPS: ${Pn}`:`${he?"GPS(建物)":"GPS"}: ${Pn}`;Ci!==Ur&&(Ur=Ci,Ei.textContent=Ci)}const Ee=Math.round((k.yaw*180/Math.PI+360)%360);if(Ai.textContent=`面向: ${Ee}°${P.camera.override?"（固定視角中）":""}`,we.classList.toggle("active",P.showGrid),E.style.display=he?"flex":"none",he?ue.textContent=`(${v5(P.currentRoom)})`:(ye=!1,N.classList.remove("active"),z.style.display="none",z.inert=!0),K.style.display=he?"none":"inline-block",he&&(ie.style.display="none"),fe&&(fe.style.display=he?"none":"flex"),qe.value!==P.playerModelId&&(qe.value=P.playerModelId),P.dialog){if(P.dialog!==zr){zr=P.dialog,xs.textContent=P.dialog.title,L(Wa,P.dialog.text),Jc(P.dialog.choices);const dt=Array.isArray(P.dialog.urls)&&P.dialog.urls.length>0;rt.style.display=dt?"inline-block":"none"}De.style.display="flex",ce.style.display="none"}else zr=null,De.style.display="none",P.activeInteraction?(ce.textContent=`[E] ${P.activeInteraction.label}`,ce.style.display="block"):ce.style.display="none";mt.update();const ze=!!(P.gameStarted&&((Ut=P.input)!=null&&Ut.mobileMode)&&!C1()&&!w1());if(Rt.style.display=ze?"inline-flex":"none",ze){const dt=fs();Rt.textContent=dt?"✕ 離開全螢幕":"⛶ 全螢幕",Rt.classList.toggle("active",dt)}if(!he){if(J.update(),P.boundaryHitAt){const dt=performance.now();dt-P.boundaryHitAt<450&&dt-Xa>3500&&(Xa=dt,mt.showToast("前方為尚未開放／未建模區域","info"))}if(me){if(R){const en=R(),rn=en.source==="open-meteo"?"即時":en.source==="manual"?"手動":"預設";re.textContent=`臺北 ${en.timeText}｜${en.phaseLabel}・${en.weatherLabel} ${en.temperatureC}°C（${rn}）`}const dt=ee.querySelector("#hud-zone-mem");if(dt&&w){const en=w();dt.textContent=`動態記憶體載入：${en.length} 區（${en.join(", ")||"無"}）`}}}me&&(ae.style.display=he?"none":"flex",Se.classList.toggle("active",!!((ft=P.input)!=null&&ft.mobileMode))),Qt.update()}}}const mm={phone:{pill:"📱 手機觸控模式",pillCls:"touch",tips:[["🕹️ 左下虛擬搖桿","360° 移動主角"],["🏃 右下動作按鈕","加速・跳躍・互動"],["👆 單指滑動畫面","旋轉視角與仰望天空"],["🤏 雙指捏合","縮放鏡頭距離"],["🗺️ 左下小地圖","單指拖曳俯視區域"],["📋 任務面板","點標題展開／收合任務"]]},tablet:{pill:"📱 平板觸控模式",pillCls:"touch",tips:[["🕹️ 左下虛擬搖桿","360° 平滑移動"],["🏃 右下動作按鈕","加速・跳躍・互動進門"],["👆 單指滑動畫面","旋轉視角與仰望天空"],["🤏 雙指捏合","縮放鏡頭遠近"],["🗺️ 左下小地圖","拖曳俯視其他生活圈"],["📋 右上任務面板","點標題展開或收合"]]},desktop:{pill:"🖥️ 電腦鍵盤滑鼠模式",pillCls:"desktop",tips:[["⌨️ WASD / 方向鍵","移動主角"],["⚡ Shift / 空白鍵","高速衝刺・跳躍"],["💬 E / 1~9 / Esc","互動進門・選選項・關閉"],["🖱️ 滑鼠拖曳 / 滾輪","轉視角仰望天空・縮放"],["🗺️ 左下小地圖","拖曳俯視與滾輪縮放"],["📋 右上任務面板","查看任務進度與目標"]]}};function gm(t,e=!1){const i=(e?t.tips.slice(0,4):t.tips).map(([o,s])=>`<div class="start-tip-item"><strong>${o}</strong><span>${s}</span></div>`).join("");return`<div class="start-tips-grid${e?" compact":""}">${i}</div>`}function c6(t,e){const n=G1.map(o=>`<option value="${o.id}"${o.id===t?" selected":""}>${o.name}</option>`).join(""),i=ti.map(o=>`<option value="${o.id}"${o.id===e?" selected":""}>${o.name}</option>`).join("");return`
    <div class="start-customize-box">
      <div class="start-customize-title">自由搭配：世界風格 × 主角模型（主角外觀獨立於主題）</div>
      <div class="start-customize-grid">
        <label class="start-customize-field">
          <span>世界視覺風格</span>
          <select class="hud-select" id="start-select-theme">${n}</select>
        </label>
        <label class="start-customize-field">
          <span>主角模型</span>
          <select class="hud-select" id="start-select-player">${i}</select>
        </label>
      </div>
    </div>
  `}function u6(t,{existingSave:e=null,onStartNew:n,onContinue:i,onRestart:o,onSelectPlayerModel:s,onSelectTheme:r}={}){const a=document.createElement("div");a.className="start-overlay",a.id="start-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true");let c=!1,l=!1,u=e;function f(){const m=!!u,p=m?f2(u):null,y=op(),S=mm[y]||mm.desktop,_=y!=="desktop",R=Pr(),w=R.zoneName||"大安區・民輝公園",T=`(${Number(R.x)||0}, ${Number(R.z)||0})`,C=R.locationLabel||`${w} ${T}`,M=nn.title||"實景探險世界",x=nn.returningBadge||`${M}・歡迎回來`,E=nn.badge||`${M}・3D 實景探索`,N=nn.welcomeTitle||`歡迎來到${M}`,U=nn.description||`你將從 ${C} 出發，拜訪街坊 NPC、搭大眾運輸跨生活圈探索！`,z=c6(X1(),P.playerModelId);a.innerHTML=m?`
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${x}</div>
            <div class="start-device-pill ${S.pillCls}">${S.pill}</div>
          </div>
          <h1 class="start-title">要從上次的位置繼續嗎？</h1>
          <p class="start-desc">
            偵測到你上次的探索紀錄！可以直接回到上次停留的位置繼續冒險，或從 ${C} 重新出發。
          </p>
          <div class="start-save-box">
            <div class="start-save-row"><strong>上次所在位置：</strong><span>${(p==null?void 0:p.zoneLabel)||w}</span></div>
            <div class="start-save-row"><strong>空間與座標：</strong><span>${(p==null?void 0:p.floorLabel)||"室外"}・${(p==null?void 0:p.coordsText)||T}</span></div>
            ${p!=null&&p.timeText?`<div class="start-save-row"><strong>紀錄時間：</strong><span>${p.timeText}</span></div>`:""}
          </div>
          ${gm(S,!0)}
          ${z}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-continue-game">
              繼續遊戲（從上次位置開始）
            </button>
            <button type="button" class="start-btn start-btn-secondary" id="btn-restart-game">
              <span>重新開始</span>
              <span class="start-btn-sub">回到 ${C} 起點並重置任務進度</span>
            </button>
          </div>
          <div class="start-version-bar">版本 ${yo.version}</div>
        </div>
      `:`
        <div class="start-dialog-card">
          <div class="start-header-row">
            <div class="start-badge">${E}</div>
            <div class="start-device-pill ${S.pillCls}">${S.pill}</div>
          </div>
          <h1 class="start-title">${N}</h1>
          <p class="start-desc">
            ${U}${_?" 已自動為你切換橫向全螢幕觸控配置（點擊開始後自動隱藏工具列）：":" 可使用以下鍵盤與滑鼠操作："}
          </p>
          ${gm(S,!1)}
          ${z}
          <div class="start-actions">
            <button type="button" class="start-btn start-btn-primary" id="btn-start-game">
              開始遊戲
            </button>
          </div>
          <div class="start-version-bar">版本 ${yo.version}</div>
        </div>
      `;const B=a.querySelector("#start-select-theme"),I=a.querySelector("#start-select-player");B==null||B.addEventListener("change",$=>{typeof r=="function"?r($.target.value):Ic($.target.value)}),I==null||I.addEventListener("change",$=>{s==null||s($.target.value)});const V=a.querySelector("#btn-start-game, #btn-continue-game"),H=a.querySelector("#btn-restart-game");async function j($,Q,ue){if(!(l||typeof Q!="function")){l=!0,_&&R1(),bo(),a.querySelectorAll("button").forEach(ye=>{ye.disabled=!0}),$&&($.dataset.prevText=$.textContent),$&&$.id!=="btn-restart-game"&&($.textContent="載入場景中...");try{await Q(ue),g()}catch(ye){console.error("[start-overlay] 啟動遊戲失敗：",ye),l=!1,a.querySelectorAll("button").forEach(G=>{G.disabled=!1}),$!=null&&$.dataset.prevText&&($.textContent=$.dataset.prevText)}}}m?(V==null||V.addEventListener("click",()=>j(V,i,u)),H==null||H.addEventListener("click",()=>j(H,o))):V==null||V.addEventListener("click",()=>j(V,n))}function d(m){if(!(!c||l)&&op()==="desktop"&&m.code==="Enter"){m.preventDefault(),m.stopPropagation();const p=a.querySelector("#btn-start-game, #btn-continue-game");p==null||p.click()}}function h(m=void 0){m!==void 0&&(u=m),l=!1,f(),!a.parentElement&&t&&t.appendChild(a),a.style.display="flex",c||(c=!0,window.addEventListener("keydown",d,!0))}function g(){bo(),c=!1,l=!1,a.style.display="none",window.removeEventListener("keydown",d,!0)}function v(){g(),a.remove()}return h(e),{show:h,hide:g,destroy:v,isOpen:()=>c}}const f6=document.getElementById("app");LM(f6);ZM();J1(Rn());dA();mA();ng();const Mg=new Set;for(const t of on)if(Array.isArray(t.replacesOsmIds))for(const e of t.replacesOsmIds)Mg.add(e);W4(bt);bt.build(Mg);n2();md();hA();d5();AA();IA();Ud();JA();l2();U1($1(),Rn());ag();eg(Rn());tg(fd());Z1(({theme:t,effectiveNpcStyle:e,postProcessEnabled:n})=>{J1(t),ag(),eg(t),tg(e),U1(n,t),D1(t)});const _c=new F,Ma=new F,wa=new F;function wg(t,e){const n=h5(e);n&&(t.x=Math.max(n.minX,Math.min(n.maxX,t.x)),t.z=Math.max(n.minZ,Math.min(n.maxZ,t.z)),t.y=Math.max(n.minY,Math.min(n.maxY,t.y)))}function Tg(t,e,n){const{yaw:i,pitch:o,distance:s}=P.camera;if(P.currentRoom==="world"&&o<0){const c=Math.max(3.2,Math.cos(o)*Math.min(s,8.2)),l=Math.max(t.y+.65,t.y+1.05+Math.sin(o)*1.35),u=Math.max(5.5,s*.95),f=Math.tan(-o)*u;n.set(t.x,t.y+1.05+f,t.z),e.set(t.x+Math.sin(i)*c,l,t.z+Math.cos(i)*c);return}const r=Math.cos(o)*s,a=Math.sin(o)*s;n.set(t.x,t.y+1.05,t.z),e.set(t.x+Math.sin(i)*r,t.y+1.05+a,t.z+Math.cos(i)*r),wg(e,t.y)}function Dr(){Tg(P.player,Ma,wa),un.position.copy(Ma),_c.copy(wa),un.lookAt(_c)}function Eg(){P.currentRoom!=="world"&&Io(),ii(),P.camera.override=null,P.camera.pitch=-.54,P.camera.distance=8}async function br(t,e,n={}){P.currentRoom!=="world"&&Io(),ii(),P.camera.override=null,typeof bt.ensureZonesNear=="function"&&await bt.ensureZonesNear(t,e),P.player.x=t,P.player.z=e,P.player.y=Gc(t,e,0),P.player.vy=0,P.player.grounded=!0,n.transitionLabel&&(An==null||An.showTransition(n.transitionLabel)),Dr(),wi(!0)}async function Ag(t){var n;const e=await((n=bt.loadZoneForTeleport)==null?void 0:n.call(bt,t));return e?(await br(e.spawn[0],e.spawn[1],{transitionLabel:`探索區域｜${e.name}`}),!0):!1}function kd(t,e){P.camera.override={pos:[...t],target:[...e]}}function Cg(){const t=P.player,e=3.2;kd([t.x+Math.sin(t.yaw)*e,t.y+1.15,t.z+Math.cos(t.yaw)*e],[t.x,t.y+.78,t.z])}function Kc(){const t=Ga();P.camera.override=null,P.camera.yaw=Number(t.yaw)||0,P.camera.pitch=P.currentRoom==="world"?Number.isFinite(Number(t.pitch))?Number(t.pitch):.4:.24,P.camera.distance=P.currentRoom==="world"?Number.isFinite(Number(t.distance))?Number(t.distance):13.5:5.2}function Gd(t){P.showGrid=typeof t=="boolean"?t:!P.showGrid,F2(P.showGrid)}function Hd(){O1(b2());const t=Xt.domElement.toDataURL("image/png"),e=document.createElement("a");e.href=t,e.download=`${R4()}-${Date.now()}.png`,e.click()}function wi(t=!1){if(!P.gameStarted)return!1;const e=P.currentRoom!=="world"?Lo(P.currentRoom):null,n=e?Vc(e,P.player.y):1;return c2({player:{x:P.player.x,y:P.player.y,z:P.player.z,yaw:P.player.yaw,modelId:P.playerModelId},currentRoom:P.currentRoom,currentFloor:n,currentZone:P.currentZone,camera:{yaw:P.camera.yaw,pitch:P.camera.pitch,distance:P.camera.distance}},{force:t})}async function Vd(){P.currentRoom!=="world"&&Io(),ii(),P.camera.override=null;const t=Pr(),e=Number(t.x)||0,n=Number(t.z)||0,i=Number.isFinite(Number(t.yaw))?Number(t.yaw):Math.PI;typeof bt.ensureZonesNear=="function"&&await bt.ensureZonesNear(e,n),t.roomId&&t.roomId!=="world"&&Lo(t.roomId)?gr(t.roomId,{targetFloor:t.floor||1}):(P.player.x=e,P.player.z=n,P.player.y=Gc(e,n,Number(t.y)||0),P.player.yaw=i,P.player.vy=0,P.player.grounded=!0,P.currentZone=bd(e,n)||t.zoneName||P.currentZone),Kc(),gg(P.player.x,P.player.z),P.gameStarted=!0,wi(!0),Dr(),An==null||An.showTransition(`歡迎來到${nn.title}｜${P.currentZone||t.zoneName||""}`)}async function Rg(){u2(),fg(),await Vd()}async function d6(t){var c,l,u,f,d,h,g;ii(),!EA()&&((c=t==null?void 0:t.player)!=null&&c.modelId)&&Yc(t.player.modelId,{persist:!1});const e=Pr(),n=Number.isFinite(Number((l=t==null?void 0:t.player)==null?void 0:l.x))?Number(t.player.x):Number(e.x)||0,i=Number.isFinite(Number((u=t==null?void 0:t.player)==null?void 0:u.z))?Number(t.player.z):Number(e.z)||0,o=h2(n,i),s=o.x,r=o.z;typeof bt.ensureZonesNear=="function"&&await bt.ensureZonesNear(s,r),t!=null&&t.currentRoom&&t.currentRoom!=="world"&&Lo(t.currentRoom)?gr(t.currentRoom,{targetFloor:t.currentFloor||1}):(P.currentRoom!=="world"&&Io(),P.player.x=s,P.player.z=r,P.player.y=Gc(s,r,0),P.player.yaw=Number.isFinite(Number((f=t==null?void 0:t.player)==null?void 0:f.yaw))?Number(t.player.yaw):Number(e.yaw??Math.PI),P.player.vy=0,P.player.grounded=!0,P.currentZone=bd(s,r));const a=Ga();P.camera.override=null,P.camera.yaw=Number.isFinite(Number((d=t==null?void 0:t.camera)==null?void 0:d.yaw))?Number(t.camera.yaw):Number(a.yaw||0),P.camera.pitch=Number.isFinite(Number((h=t==null?void 0:t.camera)==null?void 0:h.pitch))?Number(t.camera.pitch):P.currentRoom==="world"?Number(a.pitch??.4):.24,P.camera.distance=Number.isFinite(Number((g=t==null?void 0:t.camera)==null?void 0:g.distance))?Number(t.camera.distance):P.currentRoom==="world"?Number(a.distance??13.5):5.2,gg(P.player.x,P.player.z),P.gameStarted=!0,wi(!0),Dr(),An==null||An.showTransition(`歡迎回來｜${(t==null?void 0:t.currentZone)||P.currentZone||"繼續探索"}`)}let Pg=!1;const hf=new dM,h6=new mo(new F(0,1,0),0),pf=new ge,ta=new F,An=l6({onTeleport:br,onTeleportZone:Ag,onCameraView:kd,onResetCamera:Kc,onLookAtSky:Eg,onToggleGrid:()=>Gd(),onCapture:Hd,onSelectPlayerModel:t=>{Yc(t),wi(!0)},onFocusPlayer:Cg,onTriggerInteraction:Bd,onSelectChoice:zd,onCloseDialog:ii,onExitRoom:Io,onOpenMrtMenu:()=>Xc(null,{openDialog:Zc,closeDialog:ii,teleport:br}),onPlaceProp:w2,onUndoProp:Md,onClearProps:T2,onExportProps:()=>E2(),onSetTimeMode:t=>i2(t),onSetWeatherMode:t=>o2(t),onRefreshWeather:()=>md(),onGetAtmosphereStatus:a2,onGetLoadedZoneIds:()=>{var t;return((t=bt.getLoadedZoneIds)==null?void 0:t.call(bt))||[]},onTogglePickBuilding:t=>{Pg=t,Xt.domElement.style.cursor=t?"crosshair":"default",t?An.showPickedBuilding(null):(dc(null),An.hidePickedBuilding())},onOpenStartOverlay:()=>{wi(!0),P.gameStarted=!1,ii(),p6.show(Oc())}}),p6=u6(document.getElementById("hud"),{existingSave:Oc(),onStartNew:Vd,onContinue:d6,onRestart:Rg,onSelectPlayerModel:t=>{Yc(t),wi(!0)},onSelectTheme:t=>{Ic(t)}});BA({teleport:br,showTransition:t=>An.showTransition(t)});f5(t=>{if(An.showTransition(t),Dr(),P.gameStarted){if(P.currentRoom!=="world"){const e=Lo(P.currentRoom);to("enter_room",{roomId:P.currentRoom,floor:Vc(e,P.player.y)})}wi(!0)}});typeof window<"u"&&(window.addEventListener("beforeunload",()=>wi(!0)),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&wi(!0)}));let Lg=0,Ig=0;Xt.domElement.addEventListener("pointerdown",t=>{Lg=t.clientX,Ig=t.clientY});Xt.domElement.addEventListener("click",t=>{if(!Pg||P.currentRoom!=="world"||Math.hypot(t.clientX-Lg,t.clientY-Ig)>6)return;const e=Xt.domElement.getBoundingClientRect(),n=T1(),i=Math.max(1,n?e.height:e.width),o=Math.max(1,n?e.width:e.height),{dx:s,dy:r}=A1(t.clientX,t.clientY,e);pf.x=s/(i/2),pf.y=-(r/(o/2)),hf.setFromCamera(pf,un);let a=B2(hf.ray),c=null;!a&&hf.ray.intersectPlane(h6,ta)&&(c={x:Math.round(ta.x*100)/100,z:Math.round(ta.z*100)/100},a=k2(ta.x,ta.z)),An.showPickedBuilding(a,c)});I4(Xt.domElement,{onToggleGrid:()=>Gd(),onResetCamera:Kc,onCapture:Hd,onInteract:Bd,onSelectChoice:zd,onEscape:ii});Dr();window.__world={get pos(){return{x:P.player.x,y:P.player.y,z:P.player.z}},get currentRoom(){return P.currentRoom},teleport:br,teleportZone:Ag,getLoadedZones:()=>{var t;return((t=bt.getLoadedZoneIds)==null?void 0:t.call(bt))||[]},enterRoom:gr,switchRoomFloor:g5,exitRoom:Io,openFloorSelectorDialog:mg,openMrtTransferDialog:t=>Xc(t,{openDialog:Zc,closeDialog:ii,teleport:br}),selectDialogChoice:zd,placeRoomProp:w2,undoRoomProp:Md,clearRoomProps:T2,exportRoomPropsSnippet:E2,pickOsmBuilding:k2,rayPickOsmBuilding:B2,setCameraView:kd,focusPlayer:Cg,lookAtSky:Eg,resetCamera:Kc,setTimeMode:i2,setWeatherMode:o2,refreshLiveWeather:md,getAtmosphereStatus:a2,setGrid:Gd,capturePng:Hd,triggerInteraction:Bd,setPlayerModel:Yc,playerModels:ti,scene:bt,objects:on,saveStore:D4,quests:OA,getRelocatedNpcs:KA,startNewGame:Vd,restartGame:Rg,setTheme:Ic,getTheme:Rn,setNpcStyle:Y1,setPostProcess:q1,gameConfig:nn,version:yo,state:P};let k0=performance.now(),mf=0,gf=0;function Ng(t){var o,s,r,a;requestAnimationFrame(Ng);const e=Math.min(.05,(t-k0)/1e3);if(k0=t,NA(e),P.currentRoom==="world"){(o=bt.update)==null||o.call(bt,e),(s=bt.updateStreaming)==null||s.call(bt,P.player.x,P.player.z),$4(e);const c=bp(e,P.player.x,P.player.z,!0);(r=bt.setNightFactor)==null||r.call(bt,(c==null?void 0:c.nightFactor)??0),cm((c==null?void 0:c.envBrightness)??1)}else bp(e,P.player.x,P.player.z,!1),cm(1),lA(e,P.currentRoom),xd(P.player.y);if(GA(),P.currentZone=bd(P.player.x,P.player.z),P.gameStarted&&(mf+=e,mf>=1.5&&(mf=0,wi(!1)),gf+=e,gf>=.4)){gf=0;const c=P.currentRoom==="world"&&((a=zc(P.player.x,P.player.z,40))==null?void 0:a.id)||null;to("position",{x:P.player.x,z:P.player.z,zoneId:c,zoneName:P.currentZone})}if(P.camera.override){const{pos:c,target:l}=P.camera.override;Ma.set(c[0],c[1],c[2]),wa.set(l[0],l[1],l[2])}else Tg(P.player,Ma,wa);const n=Math.min(1,e*10);un.position.lerp(Ma,n),P.camera.override||wg(un.position,P.player.y),_c.lerp(wa,n),un.lookAt(_c);const i=P.currentRoom==="world"&&!P.camera.override?50+(P.player.sprintBlend||0)*7.5:50;Math.abs(un.fov-i)>.04&&(un.fov+=(i-un.fov)*Math.min(1,e*8),un.updateProjectionMatrix()),An.update(),O1(b2())}var Em;(Em=bt.ensureZonesNear)==null||Em.call(bt,P.player.x,P.player.z).finally(()=>{Dr(),k0=performance.now(),requestAnimationFrame(Ng)});
