(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();(()=>{if(!("IntersectionObserver"in window))return;const o={root:null,rootMargin:"100px 0px",threshold:0},e=new IntersectionObserver(i=>{i.forEach(s=>{const l=s.target;if(l.tagName==="VIDEO"){s.isIntersecting?l.play():l.pause();return}s.isIntersecting?l.style.animationPlayState="running":l.style.animationPlayState="paused"})},o);document.querySelectorAll("video").forEach(i=>e.observe(i)),document.querySelectorAll(".pattern-rim::after, .pattern-edges::after, .pattern-corners::after, .pattern-sides::after").forEach(()=>{}),document.querySelectorAll(".bento-media svg, .bento-media video").forEach(i=>e.observe(i))})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="176",dE=0,Hv=1,hE=2,ty=1,pE=2,ga=3,or=0,jn=1,va=2,rr=0,Qs=1,Gv=2,Vv=3,kv=4,mE=5,Hr=100,gE=101,vE=102,_E=103,yE=104,xE=200,SE=201,EE=202,ME=203,Nh=204,Oh=205,TE=206,bE=207,AE=208,wE=209,RE=210,CE=211,DE=212,UE=213,LE=214,Bh=0,Ph=1,zh=2,to=3,Fh=4,Ih=5,Hh=6,Gh=7,ey=0,NE=1,OE=2,sr=0,BE=1,PE=2,zE=3,FE=4,IE=5,HE=6,GE=7,ny=300,eo=301,no=302,Vh=303,kh=304,Eu=306,Xh=1e3,Vr=1001,qh=1002,Ui=1003,VE=1004,qc=1005,_i=1006,Jd=1007,kr=1008,Sa=1009,iy=1010,ay=1011,fl=1012,Sp=1013,qr=1014,_a=1015,_l=1016,Ep=1017,Mp=1018,dl=1020,ry=35902,sy=1021,oy=1022,Ci=1023,hl=1026,pl=1027,ly=1028,Tp=1029,cy=1030,bp=1031,Ap=1033,du=33776,hu=33777,pu=33778,mu=33779,Yh=35840,Wh=35841,jh=35842,Zh=35843,Kh=36196,Qh=37492,Jh=37496,$h=37808,tp=37809,ep=37810,np=37811,ip=37812,ap=37813,rp=37814,sp=37815,op=37816,lp=37817,cp=37818,up=37819,fp=37820,dp=37821,gu=36492,hp=36494,pp=36495,uy=36283,mp=36284,gp=36285,vp=36286,kE=3200,XE=3201,qE=0,YE=1,ar="",gi="srgb",io="srgb-linear",yu="linear",ze="srgb",Bs=7680,Xv=519,WE=512,jE=513,ZE=514,fy=515,KE=516,QE=517,JE=518,$E=519,qv=35044,Yv="300 es",ya=2e3,xu=2001;class so{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wv=1234567;const cl=Math.PI/180,ml=180/Math.PI;function oo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(On[o&255]+On[o>>8&255]+On[o>>16&255]+On[o>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[i&63|128]+On[i>>8&255]+"-"+On[i>>16&255]+On[i>>24&255]+On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function wp(o,e){return(o%e+e)%e}function tM(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function eM(o,e,i){return o!==e?(i-o)/(e-o):0}function ul(o,e,i){return(1-i)*o+i*e}function nM(o,e,i,s){return ul(o,e,1-Math.exp(-i*s))}function iM(o,e=1){return e-Math.abs(wp(o,e*2)-e)}function aM(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function rM(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function sM(o,e){return o+Math.floor(Math.random()*(e-o+1))}function oM(o,e){return o+Math.random()*(e-o)}function lM(o){return o*(.5-Math.random())}function cM(o){o!==void 0&&(Wv=o);let e=Wv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uM(o){return o*cl}function fM(o){return o*ml}function dM(o){return(o&o-1)===0&&o!==0}function hM(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function pM(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function mM(o,e,i,s,l){const u=Math.cos,d=Math.sin,h=u(i/2),p=d(i/2),g=u((e+s)/2),_=d((e+s)/2),m=u((e-s)/2),x=d((e-s)/2),E=u((s-e)/2),b=d((s-e)/2);switch(l){case"XYX":o.set(h*_,p*m,p*x,h*g);break;case"YZY":o.set(p*x,h*_,p*m,h*g);break;case"ZXZ":o.set(p*m,p*x,h*_,h*g);break;case"XZX":o.set(h*_,p*b,p*E,h*g);break;case"YXY":o.set(p*E,h*_,p*b,h*g);break;case"ZYZ":o.set(p*b,p*E,h*_,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Zs(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Gn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ur={DEG2RAD:cl,RAD2DEG:ml,generateUUID:oo,clamp:Ee,euclideanModulo:wp,mapLinear:tM,inverseLerp:eM,lerp:ul,damp:nM,pingpong:iM,smoothstep:aM,smootherstep:rM,randInt:sM,randFloat:oM,randFloatSpread:lM,seededRandom:cM,degToRad:uM,radToDeg:fM,isPowerOfTwo:dM,ceilPowerOfTwo:hM,floorPowerOfTwo:pM,setQuaternionFromProperEuler:mM,normalize:Gn,denormalize:Zs};class Ie{constructor(e=0,i=0){Ie.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,s,l,u,d,h,p,g){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,g)}set(e,i,s,l,u,d,h,p,g){const _=this.elements;return _[0]=e,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=d,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],g=s[1],_=s[4],m=s[7],x=s[2],E=s[5],b=s[8],U=l[0],S=l[3],y=l[6],O=l[1],N=l[4],D=l[7],k=l[2],G=l[5],P=l[8];return u[0]=d*U+h*O+p*k,u[3]=d*S+h*N+p*G,u[6]=d*y+h*D+p*P,u[1]=g*U+_*O+m*k,u[4]=g*S+_*N+m*G,u[7]=g*y+_*D+m*P,u[2]=x*U+E*O+b*k,u[5]=x*S+E*N+b*G,u[8]=x*y+E*D+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8];return i*d*_-i*h*g-s*u*_+s*h*p+l*u*g-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],m=_*d-h*g,x=h*p-_*u,E=g*u-d*p,b=i*m+s*x+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/b;return e[0]=m*U,e[1]=(l*g-_*s)*U,e[2]=(h*s-l*d)*U,e[3]=x*U,e[4]=(_*i-l*p)*U,e[5]=(l*u-h*i)*U,e[6]=E*U,e[7]=(s*p-g*i)*U,e[8]=(d*i-s*u)*U,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(s*p,s*g,-s*(p*d+g*h)+d+e,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply($d.makeScale(e,i)),this}rotate(e){return this.premultiply($d.makeRotation(-e)),this}translate(e,i){return this.premultiply($d.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $d=new fe;function dy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function gl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gM(){const o=gl("canvas");return o.style.display="block",o}const jv={};function vu(o){o in jv||(jv[o]=!0,console.warn(o))}function vM(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function _M(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yM(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Zv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xM(){const o={enabled:!0,workingColorSpace:io,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===ze&&(l.r=xa(l.r),l.g=xa(l.g),l.b=xa(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===ze&&(l.r=Js(l.r),l.g=Js(l.g),l.b=Js(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ar?yu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[io]:{primaries:e,whitePoint:s,transfer:yu,toXYZ:Zv,fromXYZ:Kv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:s,transfer:ze,toXYZ:Zv,fromXYZ:Kv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),o}const Ce=xM();function xa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ps;class SM{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ps===void 0&&(Ps=gl("canvas")),Ps.width=e.width,Ps.height=e.height;const l=Ps.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Ps}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=gl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=xa(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(xa(i[s]/255)*255):i[s]=xa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let EM=0;class Rp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(th(l[d].image)):u.push(th(l[d]))}else u=th(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function th(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?SM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let MM=0;class Pn extends so{constructor(e=Pn.DEFAULT_IMAGE,i=Pn.DEFAULT_MAPPING,s=Vr,l=Vr,u=_i,d=kr,h=Ci,p=Sa,g=Pn.DEFAULT_ANISOTROPY,_=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=oo(),this.name="",this.source=new Rp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ny)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xh:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xh:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ny;Pn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,i=0,s=0,l=1){en.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,g=p[0],_=p[4],m=p[8],x=p[1],E=p[5],b=p[9],U=p[2],S=p[6],y=p[10];if(Math.abs(_-x)<.01&&Math.abs(m-U)<.01&&Math.abs(b-S)<.01){if(Math.abs(_+x)<.1&&Math.abs(m+U)<.1&&Math.abs(b+S)<.1&&Math.abs(g+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(g+1)/2,D=(E+1)/2,k=(y+1)/2,G=(_+x)/4,P=(m+U)/4,H=(b+S)/4;return N>D&&N>k?N<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(N),l=G/s,u=P/s):D>k?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=G/l,u=H/l):k<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(k),s=P/u,l=H/u),this.set(s,l,u,i),this}let O=Math.sqrt((S-b)*(S-b)+(m-U)*(m-U)+(x-_)*(x-_));return Math.abs(O)<.001&&(O=1),this.x=(S-b)/O,this.y=(m-U)/O,this.z=(x-_)/O,this.w=Math.acos((g+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TM extends so{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth?s.depth:1,this.scissor=new en(0,0,e,i),this.scissorTest=!1,this.viewport=new en(0,0,e,i);const l={width:e,height:i,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const u=new Pn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Rp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends TM{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class hy extends Pn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bM extends Pn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let p=s[l+0],g=s[l+1],_=s[l+2],m=s[l+3];const x=u[d+0],E=u[d+1],b=u[d+2],U=u[d+3];if(h===0){e[i+0]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m;return}if(h===1){e[i+0]=x,e[i+1]=E,e[i+2]=b,e[i+3]=U;return}if(m!==U||p!==x||g!==E||_!==b){let S=1-h;const y=p*x+g*E+_*b+m*U,O=y>=0?1:-1,N=1-y*y;if(N>Number.EPSILON){const k=Math.sqrt(N),G=Math.atan2(k,y*O);S=Math.sin(S*G)/k,h=Math.sin(h*G)/k}const D=h*O;if(p=p*S+x*D,g=g*S+E*D,_=_*S+b*D,m=m*S+U*D,S===1-h){const k=1/Math.sqrt(p*p+g*g+_*_+m*m);p*=k,g*=k,_*=k,m*=k}}e[i]=p,e[i+1]=g,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],p=s[l+1],g=s[l+2],_=s[l+3],m=u[d],x=u[d+1],E=u[d+2],b=u[d+3];return e[i]=h*b+_*m+p*E-g*x,e[i+1]=p*b+_*x+g*m-h*E,e[i+2]=g*b+_*E+h*x-p*m,e[i+3]=_*b-h*m-p*x-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,g=h(s/2),_=h(l/2),m=h(u/2),x=p(s/2),E=p(l/2),b=p(u/2);switch(d){case"XYZ":this._x=x*_*m+g*E*b,this._y=g*E*m-x*_*b,this._z=g*_*b+x*E*m,this._w=g*_*m-x*E*b;break;case"YXZ":this._x=x*_*m+g*E*b,this._y=g*E*m-x*_*b,this._z=g*_*b-x*E*m,this._w=g*_*m+x*E*b;break;case"ZXY":this._x=x*_*m-g*E*b,this._y=g*E*m+x*_*b,this._z=g*_*b+x*E*m,this._w=g*_*m-x*E*b;break;case"ZYX":this._x=x*_*m-g*E*b,this._y=g*E*m+x*_*b,this._z=g*_*b-x*E*m,this._w=g*_*m+x*E*b;break;case"YZX":this._x=x*_*m+g*E*b,this._y=g*E*m+x*_*b,this._z=g*_*b-x*E*m,this._w=g*_*m-x*E*b;break;case"XZY":this._x=x*_*m-g*E*b,this._y=g*E*m-x*_*b,this._z=g*_*b+x*E*m,this._w=g*_*m+x*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],g=i[2],_=i[6],m=i[10],x=s+h+m;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-p)*E,this._y=(u-g)*E,this._z=(d-l)*E}else if(s>h&&s>m){const E=2*Math.sqrt(1+s-h-m);this._w=(_-p)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+g)/E}else if(h>m){const E=2*Math.sqrt(1+h-s-m);this._w=(u-g)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(p+_)/E}else{const E=2*Math.sqrt(1+m-s-h);this._w=(d-l)/E,this._x=(u+g)/E,this._y=(p+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,p=i._y,g=i._z,_=i._w;return this._x=s*_+d*h+l*g-u*p,this._y=l*_+d*p+u*h-s*g,this._z=u*_+d*g+s*p-l*h,this._w=d*_-s*h-l*p-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-i;return this._w=E*d+i*this._w,this._x=E*s+i*this._x,this._y=E*l+i*this._y,this._z=E*u+i*this._z,this.normalize(),this}const g=Math.sqrt(p),_=Math.atan2(g,h),m=Math.sin((1-i)*_)/g,x=Math.sin(i*_)/g;return this._w=d*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=u*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(e=0,i=0,s=0){st.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Qv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Qv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,g=2*(d*l-h*s),_=2*(h*i-u*l),m=2*(u*s-d*i);return this.x=i+p*g+d*m-h*_,this.y=s+p*_+h*g-u*m,this.z=l+p*m+u*_-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ee(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ee(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eh=new st,Qv=new yl;class xl{constructor(e=new st(1/0,1/0,1/0),i=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(bi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(bi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=bi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,bi):bi.fromBufferAttribute(u,d),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Yc.copy(s.boundingBox)),Yc.applyMatrix4(e.matrixWorld),this.union(Yc)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(el),Wc.subVectors(this.max,el),zs.subVectors(e.a,el),Fs.subVectors(e.b,el),Is.subVectors(e.c,el),Ja.subVectors(Fs,zs),$a.subVectors(Is,Fs),Lr.subVectors(zs,Is);let i=[0,-Ja.z,Ja.y,0,-$a.z,$a.y,0,-Lr.z,Lr.y,Ja.z,0,-Ja.x,$a.z,0,-$a.x,Lr.z,0,-Lr.x,-Ja.y,Ja.x,0,-$a.y,$a.x,0,-Lr.y,Lr.x,0];return!nh(i,zs,Fs,Is,Wc)||(i=[1,0,0,0,1,0,0,0,1],!nh(i,zs,Fs,Is,Wc))?!1:(jc.crossVectors(Ja,$a),i=[jc.x,jc.y,jc.z],nh(i,zs,Fs,Is,Wc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fa=[new st,new st,new st,new st,new st,new st,new st,new st],bi=new st,Yc=new xl,zs=new st,Fs=new st,Is=new st,Ja=new st,$a=new st,Lr=new st,el=new st,Wc=new st,jc=new st,Nr=new st;function nh(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){Nr.fromArray(o,u);const h=l.x*Math.abs(Nr.x)+l.y*Math.abs(Nr.y)+l.z*Math.abs(Nr.z),p=e.dot(Nr),g=i.dot(Nr),_=s.dot(Nr);if(Math.max(-Math.max(p,g,_),Math.min(p,g,_))>h)return!1}return!0}const AM=new xl,nl=new st,ih=new st;class Cp{constructor(e=new st,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):AM.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nl.subVectors(e,this.center);const i=nl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(nl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nl.copy(e.center).add(ih)),this.expandByPoint(nl.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const da=new st,ah=new st,Zc=new st,tr=new st,rh=new st,Kc=new st,sh=new st;class py{constructor(e=new st,i=new st(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,da)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=da.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(da.copy(this.origin).addScaledVector(this.direction,i),da.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){ah.copy(e).add(i).multiplyScalar(.5),Zc.copy(i).sub(e).normalize(),tr.copy(this.origin).sub(ah);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Zc),h=tr.dot(this.direction),p=-tr.dot(Zc),g=tr.lengthSq(),_=Math.abs(1-d*d);let m,x,E,b;if(_>0)if(m=d*p-h,x=d*h-p,b=u*_,m>=0)if(x>=-b)if(x<=b){const U=1/_;m*=U,x*=U,E=m*(m+d*x+2*h)+x*(d*m+x+2*p)+g}else x=u,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+g;else x=-u,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+g;else x<=-b?(m=Math.max(0,-(-d*u+h)),x=m>0?-u:Math.min(Math.max(-u,-p),u),E=-m*m+x*(x+2*p)+g):x<=b?(m=0,x=Math.min(Math.max(-u,-p),u),E=x*(x+2*p)+g):(m=Math.max(0,-(d*u+h)),x=m>0?u:Math.min(Math.max(-u,-p),u),E=-m*m+x*(x+2*p)+g);else x=d>0?-u:u,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(ah).addScaledVector(Zc,x),E}intersectSphere(e,i){da.subVectors(e.center,this.origin);const s=da.dot(this.direction),l=da.dot(da)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,p;const g=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),_>=0?(u=(e.min.y-x.y)*_,d=(e.max.y-x.y)*_):(u=(e.max.y-x.y)*_,d=(e.min.y-x.y)*_),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),m>=0?(h=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(h=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,da)!==null}intersectTriangle(e,i,s,l,u){rh.subVectors(i,e),Kc.subVectors(s,e),sh.crossVectors(rh,Kc);let d=this.direction.dot(sh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;tr.subVectors(this.origin,e);const p=h*this.direction.dot(Kc.crossVectors(tr,Kc));if(p<0)return null;const g=h*this.direction.dot(rh.cross(tr));if(g<0||p+g>d)return null;const _=-h*tr.dot(sh);return _<0?null:this.at(_/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,s,l,u,d,h,p,g,_,m,x,E,b,U,S){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,p,g,_,m,x,E,b,U,S)}set(e,i,s,l,u,d,h,p,g,_,m,x,E,b,U,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=d,y[9]=h,y[13]=p,y[2]=g,y[6]=_,y[10]=m,y[14]=x,y[3]=E,y[7]=b,y[11]=U,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Hs.setFromMatrixColumn(e,0).length(),u=1/Hs.setFromMatrixColumn(e,1).length(),d=1/Hs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),_=Math.cos(u),m=Math.sin(u);if(e.order==="XYZ"){const x=d*_,E=d*m,b=h*_,U=h*m;i[0]=p*_,i[4]=-p*m,i[8]=g,i[1]=E+b*g,i[5]=x-U*g,i[9]=-h*p,i[2]=U-x*g,i[6]=b+E*g,i[10]=d*p}else if(e.order==="YXZ"){const x=p*_,E=p*m,b=g*_,U=g*m;i[0]=x+U*h,i[4]=b*h-E,i[8]=d*g,i[1]=d*m,i[5]=d*_,i[9]=-h,i[2]=E*h-b,i[6]=U+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*_,E=p*m,b=g*_,U=g*m;i[0]=x-U*h,i[4]=-d*m,i[8]=b+E*h,i[1]=E+b*h,i[5]=d*_,i[9]=U-x*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*_,E=d*m,b=h*_,U=h*m;i[0]=p*_,i[4]=b*g-E,i[8]=x*g+U,i[1]=p*m,i[5]=U*g+x,i[9]=E*g-b,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,E=d*g,b=h*p,U=h*g;i[0]=p*_,i[4]=U-x*m,i[8]=b*m+E,i[1]=m,i[5]=d*_,i[9]=-h*_,i[2]=-g*_,i[6]=E*m+b,i[10]=x-U*m}else if(e.order==="XZY"){const x=d*p,E=d*g,b=h*p,U=h*g;i[0]=p*_,i[4]=-m,i[8]=g*_,i[1]=x*m+U,i[5]=d*_,i[9]=E*m-b,i[2]=b*m-E,i[6]=h*_,i[10]=U*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wM,e,RM)}lookAt(e,i,s){const l=this.elements;return ii.subVectors(e,i),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),er.crossVectors(s,ii),er.lengthSq()===0&&(Math.abs(s.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),er.crossVectors(s,ii)),er.normalize(),Qc.crossVectors(ii,er),l[0]=er.x,l[4]=Qc.x,l[8]=ii.x,l[1]=er.y,l[5]=Qc.y,l[9]=ii.y,l[2]=er.z,l[6]=Qc.z,l[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],g=s[12],_=s[1],m=s[5],x=s[9],E=s[13],b=s[2],U=s[6],S=s[10],y=s[14],O=s[3],N=s[7],D=s[11],k=s[15],G=l[0],P=l[4],H=l[8],C=l[12],A=l[1],z=l[5],lt=l[9],rt=l[13],vt=l[2],dt=l[6],q=l[10],nt=l[14],Q=l[3],yt=l[7],pt=l[11],Ut=l[15];return u[0]=d*G+h*A+p*vt+g*Q,u[4]=d*P+h*z+p*dt+g*yt,u[8]=d*H+h*lt+p*q+g*pt,u[12]=d*C+h*rt+p*nt+g*Ut,u[1]=_*G+m*A+x*vt+E*Q,u[5]=_*P+m*z+x*dt+E*yt,u[9]=_*H+m*lt+x*q+E*pt,u[13]=_*C+m*rt+x*nt+E*Ut,u[2]=b*G+U*A+S*vt+y*Q,u[6]=b*P+U*z+S*dt+y*yt,u[10]=b*H+U*lt+S*q+y*pt,u[14]=b*C+U*rt+S*nt+y*Ut,u[3]=O*G+N*A+D*vt+k*Q,u[7]=O*P+N*z+D*dt+k*yt,u[11]=O*H+N*lt+D*q+k*pt,u[15]=O*C+N*rt+D*nt+k*Ut,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],g=e[13],_=e[2],m=e[6],x=e[10],E=e[14],b=e[3],U=e[7],S=e[11],y=e[15];return b*(+u*p*m-l*g*m-u*h*x+s*g*x+l*h*E-s*p*E)+U*(+i*p*E-i*g*x+u*d*x-l*d*E+l*g*_-u*p*_)+S*(+i*g*m-i*h*E-u*d*m+s*d*E+u*h*_-s*g*_)+y*(-l*h*_-i*p*m+i*h*x+l*d*m-s*d*x+s*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],_=e[8],m=e[9],x=e[10],E=e[11],b=e[12],U=e[13],S=e[14],y=e[15],O=m*S*g-U*x*g+U*p*E-h*S*E-m*p*y+h*x*y,N=b*x*g-_*S*g-b*p*E+d*S*E+_*p*y-d*x*y,D=_*U*g-b*m*g+b*h*E-d*U*E-_*h*y+d*m*y,k=b*m*p-_*U*p-b*h*x+d*U*x+_*h*S-d*m*S,G=i*O+s*N+l*D+u*k;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/G;return e[0]=O*P,e[1]=(U*x*u-m*S*u-U*l*E+s*S*E+m*l*y-s*x*y)*P,e[2]=(h*S*u-U*p*u+U*l*g-s*S*g-h*l*y+s*p*y)*P,e[3]=(m*p*u-h*x*u-m*l*g+s*x*g+h*l*E-s*p*E)*P,e[4]=N*P,e[5]=(_*S*u-b*x*u+b*l*E-i*S*E-_*l*y+i*x*y)*P,e[6]=(b*p*u-d*S*u-b*l*g+i*S*g+d*l*y-i*p*y)*P,e[7]=(d*x*u-_*p*u+_*l*g-i*x*g-d*l*E+i*p*E)*P,e[8]=D*P,e[9]=(b*m*u-_*U*u-b*s*E+i*U*E+_*s*y-i*m*y)*P,e[10]=(d*U*u-b*h*u+b*s*g-i*U*g-d*s*y+i*h*y)*P,e[11]=(_*h*u-d*m*u-_*s*g+i*m*g+d*s*E-i*h*E)*P,e[12]=k*P,e[13]=(_*U*l-b*m*l+b*s*x-i*U*x-_*s*S+i*m*S)*P,e[14]=(b*h*l-d*U*l-b*s*p+i*U*p+d*s*S-i*h*S)*P,e[15]=(d*m*l-_*h*l+_*s*p-i*m*p-d*s*x+i*h*x)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,p=e.z,g=u*d,_=u*h;return this.set(g*d+s,g*h-l*p,g*p+l*h,0,g*h+l*p,_*h+s,_*p-l*d,0,g*p-l*h,_*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,g=u+u,_=d+d,m=h+h,x=u*g,E=u*_,b=u*m,U=d*_,S=d*m,y=h*m,O=p*g,N=p*_,D=p*m,k=s.x,G=s.y,P=s.z;return l[0]=(1-(U+y))*k,l[1]=(E+D)*k,l[2]=(b-N)*k,l[3]=0,l[4]=(E-D)*G,l[5]=(1-(x+y))*G,l[6]=(S+O)*G,l[7]=0,l[8]=(b+N)*P,l[9]=(S-O)*P,l[10]=(1-(x+U))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Hs.set(l[0],l[1],l[2]).length();const d=Hs.set(l[4],l[5],l[6]).length(),h=Hs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ai.copy(this);const g=1/u,_=1/d,m=1/h;return Ai.elements[0]*=g,Ai.elements[1]*=g,Ai.elements[2]*=g,Ai.elements[4]*=_,Ai.elements[5]*=_,Ai.elements[6]*=_,Ai.elements[8]*=m,Ai.elements[9]*=m,Ai.elements[10]*=m,i.setFromRotationMatrix(Ai),s.x=u,s.y=d,s.z=h,this}makePerspective(e,i,s,l,u,d,h=ya){const p=this.elements,g=2*u/(i-e),_=2*u/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let E,b;if(h===ya)E=-(d+u)/(d-u),b=-2*d*u/(d-u);else if(h===xu)E=-d/(d-u),b=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=ya){const p=this.elements,g=1/(i-e),_=1/(s-l),m=1/(d-u),x=(i+e)*g,E=(s+l)*_;let b,U;if(h===ya)b=(d+u)*m,U=-2*m;else if(h===xu)b=u*m,U=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=U,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Hs=new st,Ai=new nn,wM=new st(0,0,0),RM=new st(1,1,1),er=new st,Qc=new st,ii=new st,Jv=new nn,$v=new yl;class Ea{constructor(e=0,i=0,s=0,l=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],_=l[9],m=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,E),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Jv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return $v.setFromEuler(this),this.setFromQuaternion($v,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class Dp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let CM=0;const t_=new st,Gs=new yl,ha=new nn,Jc=new st,il=new st,DM=new st,UM=new yl,e_=new st(1,0,0),n_=new st(0,1,0),i_=new st(0,0,1),a_={type:"added"},LM={type:"removed"},Vs={type:"childadded",child:null},oh={type:"childremoved",child:null};class ri extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ri.DEFAULT_UP.clone();const e=new st,i=new Ea,s=new yl,l=new st(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new fe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=ri.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Gs.setFromAxisAngle(e,i),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,i){return Gs.setFromAxisAngle(e,i),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(e_,e)}rotateY(e){return this.rotateOnAxis(n_,e)}rotateZ(e){return this.rotateOnAxis(i_,e)}translateOnAxis(e,i){return t_.copy(e).applyQuaternion(this.quaternion),this.position.add(t_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(e_,e)}translateY(e){return this.translateOnAxis(n_,e)}translateZ(e){return this.translateOnAxis(i_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Jc.copy(e):Jc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(il,Jc,this.up):ha.lookAt(Jc,il,this.up),this.quaternion.setFromRotationMatrix(ha),l&&(ha.extractRotation(l.matrixWorld),Gs.setFromRotationMatrix(ha),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a_),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(LM),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a_),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,DM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,UM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?{min:h.boundingBox.min.toArray(),max:h.boundingBox.max.toArray()}:void 0,boundingSphere:h.boundingSphere?{radius:h.boundingSphere.radius,center:h.boundingSphere.center.toArray()}:void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,_=p.length;g<_;g++){const m=p[g];u(e.shapes,m)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),g=d(e.textures),_=d(e.images),m=d(e.shapes),x=d(e.skeletons),E=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const g in h){const _=h[g];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}ri.DEFAULT_UP=new st(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new st,pa=new st,lh=new st,ma=new st,ks=new st,Xs=new st,r_=new st,ch=new st,uh=new st,fh=new st,dh=new en,hh=new en,ph=new en;class Ri{constructor(e=new st,i=new st,s=new st){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),wi.subVectors(e,i),l.cross(wi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){wi.subVectors(l,i),pa.subVectors(s,i),lh.subVectors(e,i);const d=wi.dot(wi),h=wi.dot(pa),p=wi.dot(lh),g=pa.dot(pa),_=pa.dot(lh),m=d*g-h*h;if(m===0)return u.set(0,0,0),null;const x=1/m,E=(g*p-h*_)*x,b=(d*_-h*p)*x;return u.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ma)===null?!1:ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(e,i,s,l,u,d,h,p){return this.getBarycoord(e,i,s,l,ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ma.x),p.addScaledVector(d,ma.y),p.addScaledVector(h,ma.z),p)}static getInterpolatedAttribute(e,i,s,l,u,d){return dh.setScalar(0),hh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,i),hh.fromBufferAttribute(e,s),ph.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(dh,u.x),d.addScaledVector(hh,u.y),d.addScaledVector(ph,u.z),d}static isFrontFacing(e,i,s,l){return wi.subVectors(s,i),pa.subVectors(e,i),wi.cross(pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),wi.cross(pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Ri.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;ks.subVectors(l,s),Xs.subVectors(u,s),ch.subVectors(e,s);const p=ks.dot(ch),g=Xs.dot(ch);if(p<=0&&g<=0)return i.copy(s);uh.subVectors(e,l);const _=ks.dot(uh),m=Xs.dot(uh);if(_>=0&&m<=_)return i.copy(l);const x=p*m-_*g;if(x<=0&&p>=0&&_<=0)return d=p/(p-_),i.copy(s).addScaledVector(ks,d);fh.subVectors(e,u);const E=ks.dot(fh),b=Xs.dot(fh);if(b>=0&&E<=b)return i.copy(u);const U=E*g-p*b;if(U<=0&&g>=0&&b<=0)return h=g/(g-b),i.copy(s).addScaledVector(Xs,h);const S=_*b-E*m;if(S<=0&&m-_>=0&&E-b>=0)return r_.subVectors(u,l),h=(m-_)/(m-_+(E-b)),i.copy(l).addScaledVector(r_,h);const y=1/(S+U+x);return d=U*y,h=x*y,i.copy(s).addScaledVector(ks,d).addScaledVector(Xs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const my={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},$c={h:0,s:0,l:0};function mh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Fe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ce.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ce.workingColorSpace){if(e=wp(e,1),i=Ee(i,0,1),s=Ee(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=mh(d,u,e+1/3),this.g=mh(d,u,e),this.b=mh(d,u,e-1/3)}return Ce.toWorkingColorSpace(this,l),this}setStyle(e,i=gi){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=gi){const s=my[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return Ce.fromWorkingColorSpace(Bn.copy(this),e),Math.round(Ee(Bn.r*255,0,255))*65536+Math.round(Ee(Bn.g*255,0,255))*256+Math.round(Ee(Bn.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Bn.copy(this),i);const s=Bn.r,l=Bn.g,u=Bn.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,g;const _=(h+d)/2;if(h===d)p=0,g=0;else{const m=d-h;switch(g=_<=.5?m/(d+h):m/(2-d-h),d){case s:p=(l-u)/m+(l<u?6:0);break;case l:p=(u-s)/m+2;break;case u:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=_,e}getRGB(e,i=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=gi){Ce.fromWorkingColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,l=Bn.b;return e!==gi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+i,nr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(nr),e.getHSL($c);const s=ul(nr.h,$c.h,i),l=ul(nr.s,$c.s,i),u=ul(nr.l,$c.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Fe;Fe.NAMES=my;let NM=0;class Mu extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=Qs,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Oh,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(s.blending=this.blending),this.side!==or&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Nh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==Hr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Up extends Mu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=ey,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cn=new st,tu=new Ie;let OM=0;class Yi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=qv,this.updateRanges=[],this.gpuType=_a,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)tu.fromBufferAttribute(this,i),tu.applyMatrix3(e),this.setXY(i,tu.x,tu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix3(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyMatrix4(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.applyNormalMatrix(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)cn.fromBufferAttribute(this,i),cn.transformDirection(e),this.setXYZ(i,cn.x,cn.y,cn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Zs(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Gn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Zs(i,this.array)),i}setX(e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Zs(i,this.array)),i}setY(e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Zs(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Zs(i,this.array)),i}setW(e,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array),u=Gn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qv&&(e.usage=this.usage),e}}class gy extends Yi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class vy extends Yi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Xr extends Yi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let BM=0;const mi=new nn,gh=new ri,qs=new st,ai=new xl,al=new xl,Sn=new st;class jr extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dy(e)?vy:gy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new fe().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,i,s){return mi.makeTranslation(e,i,s),this.applyMatrix4(mi),this}scale(e,i,s){return mi.makeScale(e,i,s),this.applyMatrix4(mi),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Xr(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];ai.setFromBufferAttribute(u),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(e){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];al.setFromBufferAttribute(h),this.morphTargetsRelative?(Sn.addVectors(ai.min,al.min),ai.expandByPoint(Sn),Sn.addVectors(ai.max,al.max),ai.expandByPoint(Sn)):(ai.expandByPoint(al.min),ai.expandByPoint(al.max))}ai.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Sn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Sn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let g=0,_=h.count;g<_;g++)Sn.fromBufferAttribute(h,g),p&&(qs.fromBufferAttribute(e,g),Sn.add(qs)),l=Math.max(l,s.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let H=0;H<s.count;H++)h[H]=new st,p[H]=new st;const g=new st,_=new st,m=new st,x=new Ie,E=new Ie,b=new Ie,U=new st,S=new st;function y(H,C,A){g.fromBufferAttribute(s,H),_.fromBufferAttribute(s,C),m.fromBufferAttribute(s,A),x.fromBufferAttribute(u,H),E.fromBufferAttribute(u,C),b.fromBufferAttribute(u,A),_.sub(g),m.sub(g),E.sub(x),b.sub(x);const z=1/(E.x*b.y-b.x*E.y);isFinite(z)&&(U.copy(_).multiplyScalar(b.y).addScaledVector(m,-E.y).multiplyScalar(z),S.copy(m).multiplyScalar(E.x).addScaledVector(_,-b.x).multiplyScalar(z),h[H].add(U),h[C].add(U),h[A].add(U),p[H].add(S),p[C].add(S),p[A].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,C=O.length;H<C;++H){const A=O[H],z=A.start,lt=A.count;for(let rt=z,vt=z+lt;rt<vt;rt+=3)y(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const N=new st,D=new st,k=new st,G=new st;function P(H){k.fromBufferAttribute(l,H),G.copy(k);const C=h[H];N.copy(C),N.sub(k.multiplyScalar(k.dot(C))).normalize(),D.crossVectors(G,C);const z=D.dot(p[H])<0?-1:1;d.setXYZW(H,N.x,N.y,N.z,z)}for(let H=0,C=O.length;H<C;++H){const A=O[H],z=A.start,lt=A.count;for(let rt=z,vt=z+lt;rt<vt;rt+=3)P(e.getX(rt+0)),P(e.getX(rt+1)),P(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const l=new st,u=new st,d=new st,h=new st,p=new st,g=new st,_=new st,m=new st;if(e)for(let x=0,E=e.count;x<E;x+=3){const b=e.getX(x+0),U=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,S),_.subVectors(d,u),m.subVectors(l,u),_.cross(m),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,U),g.fromBufferAttribute(s,S),h.add(_),p.add(_),g.add(_),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(U,p.x,p.y,p.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),_.subVectors(d,u),m.subVectors(l,u),_.cross(m),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Sn.fromBufferAttribute(e,i),Sn.normalize(),e.setXYZ(i,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(h,p){const g=h.array,_=h.itemSize,m=h.normalized,x=new g.constructor(p.length*_);let E=0,b=0;for(let U=0,S=p.length;U<S;U++){h.isInterleavedBufferAttribute?E=p[U]*h.data.stride+h.offset:E=p[U]*_;for(let y=0;y<_;y++)x[b++]=g[E++]}return new Yi(x,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jr,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,s);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let _=0,m=g.length;_<m;_++){const x=g[_],E=e(x,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],_=[];for(let m=0,x=g.length;m<x;m++){const E=g[m];_.push(E.toJSON(e.data))}_.length>0&&(l[p]=_,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const _=l[g];this.setAttribute(g,_.clone(i))}const u=e.morphAttributes;for(const g in u){const _=[],m=u[g];for(let x=0,E=m.length;x<E;x++)_.push(m[x].clone(i));this.morphAttributes[g]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,_=d.length;g<_;g++){const m=d[g];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s_=new nn,Or=new py,eu=new Cp,o_=new st,nu=new st,iu=new st,au=new st,vh=new st,ru=new st,l_=new st,su=new st;class Di extends ri{constructor(e=new jr,i=new Up){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){ru.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const _=h[p],m=u[p];_!==0&&(vh.fromBufferAttribute(m,e),d?ru.addScaledVector(vh,_):ru.addScaledVector(vh.sub(i),_))}i.add(ru)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),eu.copy(s.boundingSphere),eu.applyMatrix4(u),Or.copy(e.ray).recast(e.near),!(eu.containsPoint(Or.origin)===!1&&(Or.intersectSphere(eu,o_)===null||Or.origin.distanceToSquared(o_)>(e.far-e.near)**2))&&(s_.copy(u).invert(),Or.copy(e.ray).applyMatrix4(s_),!(s.boundingBox!==null&&Or.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Or)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,_=u.attributes.uv1,m=u.attributes.normal,x=u.groups,E=u.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,U=x.length;b<U;b++){const S=x[b],y=d[S.materialIndex],O=Math.max(S.start,E.start),N=Math.min(h.count,Math.min(S.start+S.count,E.start+E.count));for(let D=O,k=N;D<k;D+=3){const G=h.getX(D),P=h.getX(D+1),H=h.getX(D+2);l=ou(this,y,e,s,g,_,m,G,P,H),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),U=Math.min(h.count,E.start+E.count);for(let S=b,y=U;S<y;S+=3){const O=h.getX(S),N=h.getX(S+1),D=h.getX(S+2);l=ou(this,d,e,s,g,_,m,O,N,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,U=x.length;b<U;b++){const S=x[b],y=d[S.materialIndex],O=Math.max(S.start,E.start),N=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let D=O,k=N;D<k;D+=3){const G=D,P=D+1,H=D+2;l=ou(this,y,e,s,g,_,m,G,P,H),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),U=Math.min(p.count,E.start+E.count);for(let S=b,y=U;S<y;S+=3){const O=S,N=S+1,D=S+2;l=ou(this,d,e,s,g,_,m,O,N,D),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function PM(o,e,i,s,l,u,d,h){let p;if(e.side===jn?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,e.side===or,h),p===null)return null;su.copy(h),su.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(su);return g<i.near||g>i.far?null:{distance:g,point:su.clone(),object:o}}function ou(o,e,i,s,l,u,d,h,p,g){o.getVertexPosition(h,nu),o.getVertexPosition(p,iu),o.getVertexPosition(g,au);const _=PM(o,e,i,s,nu,iu,au,l_);if(_){const m=new st;Ri.getBarycoord(l_,nu,iu,au,m),l&&(_.uv=Ri.getInterpolatedAttribute(l,h,p,g,m,new Ie)),u&&(_.uv1=Ri.getInterpolatedAttribute(u,h,p,g,m,new Ie)),d&&(_.normal=Ri.getInterpolatedAttribute(d,h,p,g,m,new st),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:p,c:g,normal:new st,materialIndex:0};Ri.getNormal(nu,iu,au,x.normal),_.face=x,_.barycoord=m}return _}class Sl extends jr{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],_=[],m=[];let x=0,E=0;b("z","y","x",-1,-1,s,i,e,d,u,0),b("z","y","x",1,-1,s,i,-e,d,u,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,u,4),b("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new Xr(g,3)),this.setAttribute("normal",new Xr(_,3)),this.setAttribute("uv",new Xr(m,2));function b(U,S,y,O,N,D,k,G,P,H,C){const A=D/P,z=k/H,lt=D/2,rt=k/2,vt=G/2,dt=P+1,q=H+1;let nt=0,Q=0;const yt=new st;for(let pt=0;pt<q;pt++){const Ut=pt*z-rt;for(let kt=0;kt<dt;kt++){const ae=kt*A-lt;yt[U]=ae*O,yt[S]=Ut*N,yt[y]=vt,g.push(yt.x,yt.y,yt.z),yt[U]=0,yt[S]=0,yt[y]=G>0?1:-1,_.push(yt.x,yt.y,yt.z),m.push(kt/P),m.push(1-pt/H),nt+=1}}for(let pt=0;pt<H;pt++)for(let Ut=0;Ut<P;Ut++){const kt=x+Ut+dt*pt,ae=x+Ut+dt*(pt+1),R=x+(Ut+1)+dt*(pt+1),Y=x+(Ut+1)+dt*pt;p.push(kt,ae,Y),p.push(ae,R,Y),Q+=6}h.addGroup(E,Q,C),E+=Q,x+=nt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ao(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Vn(o){const e={};for(let i=0;i<o.length;i++){const s=ao(o[i]);for(const l in s)e[l]=s[l]}return e}function zM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function _y(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const FM={clone:ao,merge:Vn};var IM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ma extends Mu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IM,this.fragmentShader=HM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=zM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class yy extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ya}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ir=new st,c_=new Ie,u_=new Ie;class vi extends yy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=ml*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,i){return this.getViewBounds(e,c_,u_),i.subVectors(u_,c_)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(cl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Ys=-90,Ws=1;class GM extends ri{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new vi(Ys,Ws,e,i);l.layers=this.layers,this.add(l);const u=new vi(Ys,Ws,e,i);u.layers=this.layers,this.add(u);const d=new vi(Ys,Ws,e,i);d.layers=this.layers,this.add(d);const h=new vi(Ys,Ws,e,i);h.layers=this.layers,this.add(h);const p=new vi(Ys,Ws,e,i);p.layers=this.layers,this.add(p);const g=new vi(Ys,Ws,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const g of i)this.remove(g);if(e===ya)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===xu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,_]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const U=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=U,e.setRenderTarget(s,5,l),e.render(i,_),e.setRenderTarget(m,x,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class xy extends Pn{constructor(e=[],i=eo,s,l,u,d,h,p,g,_){super(e,i,s,l,u,d,h,p,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class VM extends Yr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new xy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:_i}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Sl(5,5,5),u=new Ma({name:"CubemapFromEquirect",uniforms:ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:jn,blending:rr});u.uniforms.tEquirect.value=i;const d=new Di(l,u),h=i.minFilter;return i.minFilter===kr&&(i.minFilter=_i),new GM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}class ol extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kM={type:"move"};class _h{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ol,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ol,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ol,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const U of e.hand.values()){const S=i.getJointPose(U,s),y=this._getHandJoint(g,U);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const _=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=_.position.distanceTo(m.position),E=.02,b=.005;g.inputState.pinching&&x>E+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=E-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(kM)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new ol;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class XM extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const yh=new st,qM=new st,YM=new fe;class Fr{constructor(e=new st(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=yh.subVectors(s,i).cross(qM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(yh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||YM.getNormalMatrix(e),l=this.coplanarPoint(yh).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Br=new Cp,lu=new st;class Sy{constructor(e=new Fr,i=new Fr,s=new Fr,l=new Fr,u=new Fr,d=new Fr){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ya){const s=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],p=l[3],g=l[4],_=l[5],m=l[6],x=l[7],E=l[8],b=l[9],U=l[10],S=l[11],y=l[12],O=l[13],N=l[14],D=l[15];if(s[0].setComponents(p-u,x-g,S-E,D-y).normalize(),s[1].setComponents(p+u,x+g,S+E,D+y).normalize(),s[2].setComponents(p+d,x+_,S+b,D+O).normalize(),s[3].setComponents(p-d,x-_,S-b,D-O).normalize(),s[4].setComponents(p-h,x-m,S-U,D-N).normalize(),i===ya)s[5].setComponents(p+h,x+m,S+U,D+N).normalize();else if(i===xu)s[5].setComponents(h,m,U,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(lu.x=l.normal.x>0?e.max.x:e.min.x,lu.y=l.normal.y>0?e.max.y:e.min.y,lu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class WM extends Pn{constructor(e,i,s,l,u,d,h,p,g){super(e,i,s,l,u,d,h,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ey extends Pn{constructor(e,i,s=qr,l,u,d,h=Ui,p=Ui,g,_=hl){if(_!==hl&&_!==pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,u,d,h,p,_,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ro extends jr{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,_=p+1,m=e/h,x=i/p,E=[],b=[],U=[],S=[];for(let y=0;y<_;y++){const O=y*x-d;for(let N=0;N<g;N++){const D=N*m-u;b.push(D,-O,0),U.push(0,0,1),S.push(N/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let O=0;O<h;O++){const N=O+g*y,D=O+g*(y+1),k=O+1+g*(y+1),G=O+1+g*y;E.push(N,D,G),E.push(D,k,G)}this.setIndex(E),this.setAttribute("position",new Xr(b,3)),this.setAttribute("normal",new Xr(U,3)),this.setAttribute("uv",new Xr(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.widthSegments,e.heightSegments)}}class jM extends Mu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZM extends Mu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const f_={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class KM{constructor(e,i,s){const l=this;let u=!1,d=0,h=0,p;const g=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(_){h++,u===!1&&l.onStart!==void 0&&l.onStart(_,d,h),u=!0},this.itemEnd=function(_){d++,l.onProgress!==void 0&&l.onProgress(_,d,h),d===h&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,m){return g.push(_,m),this},this.removeHandler=function(_){const m=g.indexOf(_);return m!==-1&&g.splice(m,2),this},this.getHandler=function(_){for(let m=0,x=g.length;m<x;m+=2){const E=g[m],b=g[m+1];if(E.global&&(E.lastIndex=0),E.test(_))return b}return null}}}const QM=new KM;class Lp{constructor(e){this.manager=e!==void 0?e:QM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,u){s.load(e,l,i,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lp.DEFAULT_MATERIAL_NAME="__DEFAULT";class JM extends Lp{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const u=this,d=f_.get(e);if(d!==void 0)return u.manager.itemStart(e),setTimeout(function(){i&&i(d),u.manager.itemEnd(e)},0),d;const h=gl("img");function p(){_(),f_.add(e,this),i&&i(this),u.manager.itemEnd(e)}function g(m){_(),l&&l(m),u.manager.itemError(e),u.manager.itemEnd(e)}function _(){h.removeEventListener("load",p,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",g,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),u.manager.itemStart(e),h.src=e,h}}class $M extends Lp{constructor(e){super(e)}load(e,i,s,l){const u=new Pn,d=new JM(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class t1 extends yy{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class e1 extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const d_=new nn;class n1{constructor(e,i,s=0,l=1/0){this.ray=new py(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Dp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return d_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(d_),this}intersectObject(e,i=!0,s=[]){return _p(e,this,s,i),s.sort(h_),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)_p(e[l],this,s,i);return s.sort(h_),s}}function h_(o,e){return o.distance-e.distance}function _p(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let d=0,h=u.length;d<h;d++)_p(u[d],e,i,!0)}}function p_(o,e,i,s){const l=i1(s);switch(i){case sy:return o*e;case ly:return o*e/l.components*l.byteLength;case Tp:return o*e/l.components*l.byteLength;case cy:return o*e*2/l.components*l.byteLength;case bp:return o*e*2/l.components*l.byteLength;case oy:return o*e*3/l.components*l.byteLength;case Ci:return o*e*4/l.components*l.byteLength;case Ap:return o*e*4/l.components*l.byteLength;case du:case hu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pu:case mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Wh:case Zh:return Math.max(o,16)*Math.max(e,8)/4;case Yh:case jh:return Math.max(o,8)*Math.max(e,8)/2;case Kh:case Qh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case tp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ep:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case np:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case ip:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case sp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case up:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case fp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case gu:case hp:case pp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case uy:case mp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case gp:case vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function i1(o){switch(o){case Sa:case iy:return{byteLength:1,components:1};case fl:case ay:case _l:return{byteLength:2,components:1};case Ep:case Mp:return{byteLength:2,components:4};case qr:case Sp:case _a:return{byteLength:4,components:1};case ry:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function My(){let o=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function a1(o){const e=new WeakMap;function i(h,p){const g=h.array,_=h.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,_),h.onUploadCallback();let E;if(g instanceof Float32Array)E=o.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=o.SHORT;else if(g instanceof Uint32Array)E=o.UNSIGNED_INT;else if(g instanceof Int32Array)E=o.INT;else if(g instanceof Int8Array)E=o.BYTE;else if(g instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,p,g){const _=p.array,m=p.updateRanges;if(o.bindBuffer(g,h),m.length===0)o.bufferSubData(g,0,_);else{m.sort((E,b)=>E.start-b.start);let x=0;for(let E=1;E<m.length;E++){const b=m[x],U=m[E];U.start<=b.start+b.count+1?b.count=Math.max(b.count,U.start+U.count-b.start):(++x,m[x]=U)}m.length=x+1;for(let E=0,b=m.length;E<b;E++){const U=m[E];o.bufferSubData(g,U.start*_.BYTES_PER_ELEMENT,_,U.start,U.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,o1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,p1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R1=`#define PI 3.141592653589793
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
} // validated`,C1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",P1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,J1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nT=`PhysicalMaterial material;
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
#endif`,iT=`struct PhysicalMaterial {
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
}`,aT=`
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
#endif`,rT=`#if defined( RE_IndirectDiffuse )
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
#endif`,sT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pT=`#if defined( USE_POINTS_UV )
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
#endif`,mT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_T=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xT=`#ifdef USE_MORPHTARGETS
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
#endif`,ST=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ET=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wT=`#ifdef USE_NORMALMAP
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
#endif`,RT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,CT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kT=`float getShadowMask() {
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
}`,XT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qT=`#ifdef USE_SKINNING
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
#endif`,YT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WT=`#ifdef USE_SKINNING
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
#endif`,jT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rb=`uniform sampler2D t2D;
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`#include <common>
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
}`,fb=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,hb=`#define DISTANCE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,xb=`#define LAMBERT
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
}`,Sb=`#define LAMBERT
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
}`,Eb=`#define MATCAP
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
}`,Mb=`#define MATCAP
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
}`,Tb=`#define NORMAL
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
}`,bb=`#define NORMAL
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
}`,Ab=`#define PHONG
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
}`,wb=`#define PHONG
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Ub=`#define TOON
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
}`,Lb=`uniform float size;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ob=`#include <common>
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
}`,Bb=`uniform vec3 color;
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
}`,Pb=`uniform float rotation;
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
}`,zb=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:r1,alphahash_pars_fragment:s1,alphamap_fragment:o1,alphamap_pars_fragment:l1,alphatest_fragment:c1,alphatest_pars_fragment:u1,aomap_fragment:f1,aomap_pars_fragment:d1,batching_pars_vertex:h1,batching_vertex:p1,begin_vertex:m1,beginnormal_vertex:g1,bsdfs:v1,iridescence_fragment:_1,bumpmap_pars_fragment:y1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:M1,color_fragment:T1,color_pars_fragment:b1,color_pars_vertex:A1,color_vertex:w1,common:R1,cube_uv_reflection_fragment:C1,defaultnormal_vertex:D1,displacementmap_pars_vertex:U1,displacementmap_vertex:L1,emissivemap_fragment:N1,emissivemap_pars_fragment:O1,colorspace_fragment:B1,colorspace_pars_fragment:P1,envmap_fragment:z1,envmap_common_pars_fragment:F1,envmap_pars_fragment:I1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:Q1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:k1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:W1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:Z1,lights_pars_begin:K1,lights_toon_fragment:J1,lights_toon_pars_fragment:$1,lights_phong_fragment:tT,lights_phong_pars_fragment:eT,lights_physical_fragment:nT,lights_physical_pars_fragment:iT,lights_fragment_begin:aT,lights_fragment_maps:rT,lights_fragment_end:sT,logdepthbuf_fragment:oT,logdepthbuf_pars_fragment:lT,logdepthbuf_pars_vertex:cT,logdepthbuf_vertex:uT,map_fragment:fT,map_pars_fragment:dT,map_particle_fragment:hT,map_particle_pars_fragment:pT,metalnessmap_fragment:mT,metalnessmap_pars_fragment:gT,morphinstance_vertex:vT,morphcolor_vertex:_T,morphnormal_vertex:yT,morphtarget_pars_vertex:xT,morphtarget_vertex:ST,normal_fragment_begin:ET,normal_fragment_maps:MT,normal_pars_fragment:TT,normal_pars_vertex:bT,normal_vertex:AT,normalmap_pars_fragment:wT,clearcoat_normal_fragment_begin:RT,clearcoat_normal_fragment_maps:CT,clearcoat_pars_fragment:DT,iridescence_pars_fragment:UT,opaque_fragment:LT,packing:NT,premultiplied_alpha_fragment:OT,project_vertex:BT,dithering_fragment:PT,dithering_pars_fragment:zT,roughnessmap_fragment:FT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:HT,shadowmap_pars_vertex:GT,shadowmap_vertex:VT,shadowmask_pars_fragment:kT,skinbase_vertex:XT,skinning_pars_vertex:qT,skinning_vertex:YT,skinnormal_vertex:WT,specularmap_fragment:jT,specularmap_pars_fragment:ZT,tonemapping_fragment:KT,tonemapping_pars_fragment:QT,transmission_fragment:JT,transmission_pars_fragment:$T,uv_pars_fragment:tb,uv_pars_vertex:eb,uv_vertex:nb,worldpos_vertex:ib,background_vert:ab,background_frag:rb,backgroundCube_vert:sb,backgroundCube_frag:ob,cube_vert:lb,cube_frag:cb,depth_vert:ub,depth_frag:fb,distanceRGBA_vert:db,distanceRGBA_frag:hb,equirect_vert:pb,equirect_frag:mb,linedashed_vert:gb,linedashed_frag:vb,meshbasic_vert:_b,meshbasic_frag:yb,meshlambert_vert:xb,meshlambert_frag:Sb,meshmatcap_vert:Eb,meshmatcap_frag:Mb,meshnormal_vert:Tb,meshnormal_frag:bb,meshphong_vert:Ab,meshphong_frag:wb,meshphysical_vert:Rb,meshphysical_frag:Cb,meshtoon_vert:Db,meshtoon_frag:Ub,points_vert:Lb,points_frag:Nb,shadow_vert:Ob,shadow_frag:Bb,sprite_vert:Pb,sprite_frag:zb},Lt={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},qi={basic:{uniforms:Vn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Vn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Fe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Vn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Vn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Vn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Fe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Vn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Vn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Vn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Vn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Vn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Vn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Vn([Lt.common,Lt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Vn([Lt.lights,Lt.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};qi.physical={uniforms:Vn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const cu={r:0,b:0,g:0},Pr=new Ea,Fb=new nn;function Ib(o,e,i,s,l,u,d){const h=new Fe(0);let p=u===!0?0:1,g,_,m=null,x=0,E=null;function b(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?i:e).get(D)),D}function U(N){let D=!1;const k=b(N);k===null?y(h,p):k&&k.isColor&&(y(k,1),D=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,d):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(N,D){const k=b(D);k&&(k.isCubeTexture||k.mapping===Eu)?(_===void 0&&(_=new Di(new Sl(1,1,1),new Ma({name:"BackgroundCubeMaterial",uniforms:ao(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(G,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Pr.copy(D.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),_.material.uniforms.envMap.value=k,_.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(Pr)),_.material.toneMapped=Ce.getTransfer(k.colorSpace)!==ze,(m!==k||x!==k.version||E!==o.toneMapping)&&(_.material.needsUpdate=!0,m=k,x=k.version,E=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):k&&k.isTexture&&(g===void 0&&(g=new Di(new ro(2,2),new Ma({name:"BackgroundMaterial",uniforms:ao(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=k,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Ce.getTransfer(k.colorSpace)!==ze,k.matrixAutoUpdate===!0&&k.updateMatrix(),g.material.uniforms.uvTransform.value.copy(k.matrix),(m!==k||x!==k.version||E!==o.toneMapping)&&(g.material.needsUpdate=!0,m=k,x=k.version,E=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null))}function y(N,D){N.getRGB(cu,_y(o)),s.buffers.color.setClear(cu.r,cu.g,cu.b,D,d)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,D=1){h.set(N),p=D,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,y(h,p)},render:U,addToRenderList:S,dispose:O}}function Hb(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,d=!1;function h(A,z,lt,rt,vt){let dt=!1;const q=m(rt,lt,z);u!==q&&(u=q,g(u.object)),dt=E(A,rt,lt,vt),dt&&b(A,rt,lt,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(dt||d)&&(d=!1,D(A,z,lt,rt),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return o.createVertexArray()}function g(A){return o.bindVertexArray(A)}function _(A){return o.deleteVertexArray(A)}function m(A,z,lt){const rt=lt.wireframe===!0;let vt=s[A.id];vt===void 0&&(vt={},s[A.id]=vt);let dt=vt[z.id];dt===void 0&&(dt={},vt[z.id]=dt);let q=dt[rt];return q===void 0&&(q=x(p()),dt[rt]=q),q}function x(A){const z=[],lt=[],rt=[];for(let vt=0;vt<i;vt++)z[vt]=0,lt[vt]=0,rt[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:lt,attributeDivisors:rt,object:A,attributes:{},index:null}}function E(A,z,lt,rt){const vt=u.attributes,dt=z.attributes;let q=0;const nt=lt.getAttributes();for(const Q in nt)if(nt[Q].location>=0){const pt=vt[Q];let Ut=dt[Q];if(Ut===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(Ut=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(Ut=A.instanceColor)),pt===void 0||pt.attribute!==Ut||Ut&&pt.data!==Ut.data)return!0;q++}return u.attributesNum!==q||u.index!==rt}function b(A,z,lt,rt){const vt={},dt=z.attributes;let q=0;const nt=lt.getAttributes();for(const Q in nt)if(nt[Q].location>=0){let pt=dt[Q];pt===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(pt=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(pt=A.instanceColor));const Ut={};Ut.attribute=pt,pt&&pt.data&&(Ut.data=pt.data),vt[Q]=Ut,q++}u.attributes=vt,u.attributesNum=q,u.index=rt}function U(){const A=u.newAttributes;for(let z=0,lt=A.length;z<lt;z++)A[z]=0}function S(A){y(A,0)}function y(A,z){const lt=u.newAttributes,rt=u.enabledAttributes,vt=u.attributeDivisors;lt[A]=1,rt[A]===0&&(o.enableVertexAttribArray(A),rt[A]=1),vt[A]!==z&&(o.vertexAttribDivisor(A,z),vt[A]=z)}function O(){const A=u.newAttributes,z=u.enabledAttributes;for(let lt=0,rt=z.length;lt<rt;lt++)z[lt]!==A[lt]&&(o.disableVertexAttribArray(lt),z[lt]=0)}function N(A,z,lt,rt,vt,dt,q){q===!0?o.vertexAttribIPointer(A,z,lt,vt,dt):o.vertexAttribPointer(A,z,lt,rt,vt,dt)}function D(A,z,lt,rt){U();const vt=rt.attributes,dt=lt.getAttributes(),q=z.defaultAttributeValues;for(const nt in dt){const Q=dt[nt];if(Q.location>=0){let yt=vt[nt];if(yt===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(yt=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(yt=A.instanceColor)),yt!==void 0){const pt=yt.normalized,Ut=yt.itemSize,kt=e.get(yt);if(kt===void 0)continue;const ae=kt.buffer,R=kt.type,Y=kt.bytesPerElement,mt=R===o.INT||R===o.UNSIGNED_INT||yt.gpuType===Sp;if(yt.isInterleavedBufferAttribute){const ot=yt.data,Mt=ot.stride,Ht=yt.offset;if(ot.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Q.locationSize;Ct++)y(Q.location+Ct,ot.meshPerAttribute);A.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)S(Q.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,ae);for(let Ct=0;Ct<Q.locationSize;Ct++)N(Q.location+Ct,Ut/Q.locationSize,R,pt,Mt*Y,(Ht+Ut/Q.locationSize*Ct)*Y,mt)}else{if(yt.isInstancedBufferAttribute){for(let ot=0;ot<Q.locationSize;ot++)y(Q.location+ot,yt.meshPerAttribute);A.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ot=0;ot<Q.locationSize;ot++)S(Q.location+ot);o.bindBuffer(o.ARRAY_BUFFER,ae);for(let ot=0;ot<Q.locationSize;ot++)N(Q.location+ot,Ut/Q.locationSize,R,pt,Ut*Y,Ut/Q.locationSize*ot*Y,mt)}}else if(q!==void 0){const pt=q[nt];if(pt!==void 0)switch(pt.length){case 2:o.vertexAttrib2fv(Q.location,pt);break;case 3:o.vertexAttrib3fv(Q.location,pt);break;case 4:o.vertexAttrib4fv(Q.location,pt);break;default:o.vertexAttrib1fv(Q.location,pt)}}}}O()}function k(){H();for(const A in s){const z=s[A];for(const lt in z){const rt=z[lt];for(const vt in rt)_(rt[vt].object),delete rt[vt];delete z[lt]}delete s[A]}}function G(A){if(s[A.id]===void 0)return;const z=s[A.id];for(const lt in z){const rt=z[lt];for(const vt in rt)_(rt[vt].object),delete rt[vt];delete z[lt]}delete s[A.id]}function P(A){for(const z in s){const lt=s[z];if(lt[A.id]===void 0)continue;const rt=lt[A.id];for(const vt in rt)_(rt[vt].object),delete rt[vt];delete lt[A.id]}}function H(){C(),d=!0,u!==l&&(u=l,g(u.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:C,dispose:k,releaseStatesOfGeometry:G,releaseStatesOfProgram:P,initAttributes:U,enableAttribute:S,disableUnusedAttributes:O}}function Gb(o,e,i){let s;function l(g){s=g}function u(g,_){o.drawArrays(s,g,_),i.update(_,s,1)}function d(g,_,m){m!==0&&(o.drawArraysInstanced(s,g,_,m),i.update(_,s,m))}function h(g,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,_,0,m);let E=0;for(let b=0;b<m;b++)E+=_[b];i.update(E,s,1)}function p(g,_,m,x){if(m===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<g.length;b++)d(g[b],_[b],x[b]);else{E.multiDrawArraysInstancedWEBGL(s,g,0,_,0,x,0,m);let b=0;for(let U=0;U<m;U++)b+=_[U]*x[U];i.update(b,s,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Vb(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==Ci&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const H=P===_l&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Sa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==_a&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const _=p(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),k=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:b,maxTextureSize:U,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:k,maxSamples:G}}function kb(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Fr,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const E=m.length!==0||x||s!==0||l;return l=x,s=m.length,E},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,x){i=_(m,x,0)},this.setState=function(m,x,E){const b=m.clippingPlanes,U=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!l||b===null||b.length===0||u&&!S)u?_(null):g();else{const O=u?0:s,N=O*4;let D=y.clippingState||null;p.value=D,D=_(b,x,N,E);for(let k=0;k!==N;++k)D[k]=i[k];y.clippingState=D,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(m,x,E,b){const U=m!==null?m.length:0;let S=null;if(U!==0){if(S=p.value,b!==!0||S===null){const y=E+U*4,O=x.matrixWorldInverse;h.getNormalMatrix(O),(S===null||S.length<y)&&(S=new Float32Array(y));for(let N=0,D=E;N!==U;++N,D+=4)d.copy(m[N]).applyMatrix4(O,h),d.normal.toArray(S,D),S[D+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=U,e.numIntersection=0,S}}function Xb(o){let e=new WeakMap;function i(d,h){return h===Vh?d.mapping=eo:h===kh&&(d.mapping=no),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Vh||h===kh)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new VM(p.height);return g.fromEquirectangularTexture(o,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const Ks=4,m_=[.125,.215,.35,.446,.526,.582],Gr=20,xh=new t1,g_=new Fe;let Sh=null,Eh=0,Mh=0,Th=!1;const Ir=(1+Math.sqrt(5))/2,js=1/Ir,v_=[new st(-Ir,js,0),new st(Ir,js,0),new st(-js,0,Ir),new st(js,0,Ir),new st(0,Ir,-js),new st(0,Ir,js),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],qb=new st;class __{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=qb}=u;Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Eh,Mh),this._renderer.xr.enabled=Th,e.scissorTest=!1,uu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===eo||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:_l,format:Ci,colorSpace:io,depthBuffer:!1},l=y_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y_(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yb(u)),this._blurMaterial=Wb(u,e,i)}return l}_compileMaterial(e){const i=new Di(this._lodPlanes[0],e);this._renderer.compile(i,xh)}_sceneToCubeUV(e,i,s,l,u){const p=new vi(90,1,i,s),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,E=m.toneMapping;m.getClearColor(g_),m.toneMapping=sr,m.autoClear=!1;const b=new Up({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),U=new Di(new Sl,b);let S=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,S=!0):(b.color.copy(g_),S=!0);for(let O=0;O<6;O++){const N=O%3;N===0?(p.up.set(0,g[O],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[O],u.y,u.z)):N===1?(p.up.set(0,0,g[O]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[O],u.z)):(p.up.set(0,g[O],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[O]));const D=this._cubeSize;uu(l,N*D,O>2?D:0,D,D),m.setRenderTarget(l),S&&m.render(U,p),m.render(e,p)}U.geometry.dispose(),U.material.dispose(),m.toneMapping=E,m.autoClear=x,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===eo||e.mapping===no;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=S_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new Di(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const p=this._cubeSize;uu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,xh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=v_[(l-u-1)%v_.length];this._blur(e,u-1,u,d,h)}i.autoClear=s}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,h){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new Di(this._lodPlanes[l],g),x=g.uniforms,E=this._sizeLods[s]-1,b=isFinite(u)?Math.PI/(2*E):2*Math.PI/(2*Gr-1),U=u/b,S=isFinite(u)?1+Math.floor(_*U):Gr;S>Gr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Gr}`);const y=[];let O=0;for(let P=0;P<Gr;++P){const H=P/U,C=Math.exp(-H*H/2);y.push(C),P===0?O+=C:P<S&&(O+=2*C)}for(let P=0;P<y.length;P++)y[P]=y[P]/O;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:N}=this;x.dTheta.value=b,x.mipInt.value=N-s;const D=this._sizeLods[l],k=3*D*(l>N-Ks?l-N+Ks:0),G=4*(this._cubeSize-D);uu(i,k,G,3*D,2*D),p.setRenderTarget(i),p.render(m,xh)}}function Yb(o){const e=[],i=[],s=[];let l=o;const u=o-Ks+1+m_.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-Ks?p=m_[d-o+Ks-1]:d===0&&(p=0),s.push(p);const g=1/(h-2),_=-g,m=1+g,x=[_,_,m,_,m,m,_,_,m,m,_,m],E=6,b=6,U=3,S=2,y=1,O=new Float32Array(U*b*E),N=new Float32Array(S*b*E),D=new Float32Array(y*b*E);for(let G=0;G<E;G++){const P=G%3*2/3-1,H=G>2?0:-1,C=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];O.set(C,U*b*G),N.set(x,S*b*G);const A=[G,G,G,G,G,G];D.set(A,y*b*G)}const k=new jr;k.setAttribute("position",new Yi(O,U)),k.setAttribute("uv",new Yi(N,S)),k.setAttribute("faceIndex",new Yi(D,y)),e.push(k),l>Ks&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function y_(o,e,i){const s=new Yr(o,e,i);return s.texture.mapping=Eu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function uu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function Wb(o,e,i){const s=new Float32Array(Gr),l=new st(0,1,0);return new Ma({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Np(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function x_(){return new Ma({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Np(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function S_(){return new Ma({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Np(){return`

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
	`}function jb(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,g=p===Vh||p===kh,_=p===eo||p===no;if(g||_){let m=e.get(h);const x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new __(o)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const E=h.image;return g&&E&&E.height>0||_&&E&&l(E)?(i===null&&(i=new __(o)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function l(h){let p=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Zb(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&vu("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function Kb(o,e,i,s){const l={},u=new WeakMap;function d(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete l[x.id];const E=u.get(x);E&&(e.remove(E),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(m,x){return l[x.id]===!0||(x.addEventListener("dispose",d),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const E in x)e.update(x[E],o.ARRAY_BUFFER)}function g(m){const x=[],E=m.index,b=m.attributes.position;let U=0;if(E!==null){const O=E.array;U=E.version;for(let N=0,D=O.length;N<D;N+=3){const k=O[N+0],G=O[N+1],P=O[N+2];x.push(k,G,G,P,P,k)}}else if(b!==void 0){const O=b.array;U=b.version;for(let N=0,D=O.length/3-1;N<D;N+=3){const k=N+0,G=N+1,P=N+2;x.push(k,G,G,P,P,k)}}else return;const S=new(dy(x)?vy:gy)(x,1);S.version=U;const y=u.get(m);y&&e.remove(y),u.set(m,S)}function _(m){const x=u.get(m);if(x){const E=m.index;E!==null&&x.version<E.version&&g(m)}else g(m);return u.get(m)}return{get:h,update:p,getWireframeAttribute:_}}function Qb(o,e,i){let s;function l(x){s=x}let u,d;function h(x){u=x.type,d=x.bytesPerElement}function p(x,E){o.drawElements(s,E,u,x*d),i.update(E,s,1)}function g(x,E,b){b!==0&&(o.drawElementsInstanced(s,E,u,x*d,b),i.update(E,s,b))}function _(x,E,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,u,x,0,b);let S=0;for(let y=0;y<b;y++)S+=E[y];i.update(S,s,1)}function m(x,E,b,U){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)g(x[y]/d,E[y],U[y]);else{S.multiDrawElementsInstancedWEBGL(s,E,0,u,x,0,U,0,b);let y=0;for(let O=0;O<b;O++)y+=E[O]*U[O];i.update(y,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function Jb(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function $b(o,e,i){const s=new WeakMap,l=new en;function u(d,h,p){const g=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==m){let A=function(){H.dispose(),s.delete(h),h.removeEventListener("dispose",A)};var E=A;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,U=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),U===!0&&(D=2),S===!0&&(D=3);let k=h.attributes.position.count*D,G=1;k>e.maxTextureSize&&(G=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const P=new Float32Array(k*G*4*m),H=new hy(P,k,G,m);H.type=_a,H.needsUpdate=!0;const C=D*4;for(let z=0;z<m;z++){const lt=y[z],rt=O[z],vt=N[z],dt=k*G*4*z;for(let q=0;q<lt.count;q++){const nt=q*C;b===!0&&(l.fromBufferAttribute(lt,q),P[dt+nt+0]=l.x,P[dt+nt+1]=l.y,P[dt+nt+2]=l.z,P[dt+nt+3]=0),U===!0&&(l.fromBufferAttribute(rt,q),P[dt+nt+4]=l.x,P[dt+nt+5]=l.y,P[dt+nt+6]=l.z,P[dt+nt+7]=0),S===!0&&(l.fromBufferAttribute(vt,q),P[dt+nt+8]=l.x,P[dt+nt+9]=l.y,P[dt+nt+10]=l.z,P[dt+nt+11]=vt.itemSize===4?l.w:1)}}x={count:m,texture:H,size:new Ie(k,G)},s.set(h,x),h.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const U=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",U),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function tA(o,e,i,s){let l=new WeakMap;function u(p){const g=s.render.frame,_=p.geometry,m=e.get(p,_);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return m}function d(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:d}}const Ty=new Pn,E_=new Ey(1,1),by=new hy,Ay=new bM,wy=new xy,M_=[],T_=[],b_=new Float32Array(16),A_=new Float32Array(9),w_=new Float32Array(4);function lo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=M_[l];if(u===void 0&&(u=new Float32Array(l),M_[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function hn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function pn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Tu(o,e){let i=T_[e];i===void 0&&(i=new Int32Array(e),T_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function eA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function nA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2fv(this.addr,e),pn(i,e)}}function iA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(hn(i,e))return;o.uniform3fv(this.addr,e),pn(i,e)}}function aA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4fv(this.addr,e),pn(i,e)}}function rA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(hn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),pn(i,e)}else{if(hn(i,s))return;w_.set(s),o.uniformMatrix2fv(this.addr,!1,w_),pn(i,s)}}function sA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(hn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),pn(i,e)}else{if(hn(i,s))return;A_.set(s),o.uniformMatrix3fv(this.addr,!1,A_),pn(i,s)}}function oA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(hn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),pn(i,e)}else{if(hn(i,s))return;b_.set(s),o.uniformMatrix4fv(this.addr,!1,b_),pn(i,s)}}function lA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function cA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2iv(this.addr,e),pn(i,e)}}function uA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3iv(this.addr,e),pn(i,e)}}function fA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4iv(this.addr,e),pn(i,e)}}function dA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function hA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2uiv(this.addr,e),pn(i,e)}}function pA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3uiv(this.addr,e),pn(i,e)}}function mA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4uiv(this.addr,e),pn(i,e)}}function gA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(E_.compareFunction=fy,u=E_):u=Ty,i.setTexture2D(e||u,l)}function vA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ay,l)}function _A(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||wy,l)}function yA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||by,l)}function xA(o){switch(o){case 5126:return eA;case 35664:return nA;case 35665:return iA;case 35666:return aA;case 35674:return rA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return lA;case 35667:case 35671:return cA;case 35668:case 35672:return uA;case 35669:case 35673:return fA;case 5125:return dA;case 36294:return hA;case 36295:return pA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return yA}}function SA(o,e){o.uniform1fv(this.addr,e)}function EA(o,e){const i=lo(e,this.size,2);o.uniform2fv(this.addr,i)}function MA(o,e){const i=lo(e,this.size,3);o.uniform3fv(this.addr,i)}function TA(o,e){const i=lo(e,this.size,4);o.uniform4fv(this.addr,i)}function bA(o,e){const i=lo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function AA(o,e){const i=lo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function wA(o,e){const i=lo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function RA(o,e){o.uniform1iv(this.addr,e)}function CA(o,e){o.uniform2iv(this.addr,e)}function DA(o,e){o.uniform3iv(this.addr,e)}function UA(o,e){o.uniform4iv(this.addr,e)}function LA(o,e){o.uniform1uiv(this.addr,e)}function NA(o,e){o.uniform2uiv(this.addr,e)}function OA(o,e){o.uniform3uiv(this.addr,e)}function BA(o,e){o.uniform4uiv(this.addr,e)}function PA(o,e,i){const s=this.cache,l=e.length,u=Tu(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),pn(s,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Ty,u[d])}function zA(o,e,i){const s=this.cache,l=e.length,u=Tu(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),pn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Ay,u[d])}function FA(o,e,i){const s=this.cache,l=e.length,u=Tu(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),pn(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||wy,u[d])}function IA(o,e,i){const s=this.cache,l=e.length,u=Tu(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),pn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||by,u[d])}function HA(o){switch(o){case 5126:return SA;case 35664:return EA;case 35665:return MA;case 35666:return TA;case 35674:return bA;case 35675:return AA;case 35676:return wA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return DA;case 35669:case 35673:return UA;case 5125:return LA;case 36294:return NA;case 36295:return OA;case 36296:return BA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return IA}}class GA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=xA(i.type)}}class VA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=HA(i.type)}}class kA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const bh=/(\w+)(\])?(\[|\.)?/g;function R_(o,e){o.seq.push(e),o.map[e.id]=e}function XA(o,e,i){const s=o.name,l=s.length;for(bh.lastIndex=0;;){const u=bh.exec(s),d=bh.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){R_(i,g===void 0?new GA(h,o,e):new VA(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new kA(h),R_(i,m)),i=m}}}class _u{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);XA(u,d,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function C_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const qA=37297;let YA=0;function WA(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const D_=new fe;function jA(o){Ce._getMatrix(D_,Ce.workingColorSpace,o);const e=`mat3( ${D_.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case yu:return[e,"LinearTransferOETF"];case ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function U_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+WA(o.getShaderSource(e),d)}else return l}function ZA(o,e){const i=jA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function KA(o,e){let i;switch(e){case BE:i="Linear";break;case PE:i="Reinhard";break;case zE:i="Cineon";break;case FE:i="ACESFilmic";break;case HE:i="AgX";break;case GE:i="Neutral";break;case IE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const fu=new st;function QA(){Ce.getLuminanceCoefficients(fu);const o=fu.x.toFixed(4),e=fu.y.toFixed(4),i=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function $A(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function t2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function ll(o){return o!==""}function L_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function N_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(o){return o.replace(e2,i2)}const n2=new Map;function i2(o,e){let i=de[e];if(i===void 0){const s=n2.get(e);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return yp(i)}const a2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O_(o){return o.replace(a2,r2)}function r2(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function B_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ty?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===pE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ga&&(e="SHADOWMAP_TYPE_VSM"),e}function o2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case eo:case no:e="ENVMAP_TYPE_CUBE";break;case Eu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case no:e="ENVMAP_MODE_REFRACTION";break}return e}function c2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ey:e="ENVMAP_BLENDING_MULTIPLY";break;case NE:e="ENVMAP_BLENDING_MIX";break;case OE:e="ENVMAP_BLENDING_ADD";break}return e}function u2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function f2(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=s2(i),g=o2(i),_=l2(i),m=c2(i),x=u2(i),E=JA(i),b=$A(u),U=l.createProgram();let S,y,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ll).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(ll).join(`
`),y.length>0&&(y+=`
`)):(S=[B_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),y=[B_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==sr?"#define TONE_MAPPING":"",i.toneMapping!==sr?de.tonemapping_pars_fragment:"",i.toneMapping!==sr?KA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,ZA("linearToOutputTexel",i.outputColorSpace),QA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ll).join(`
`)),d=yp(d),d=L_(d,i),d=N_(d,i),h=yp(h),h=L_(h,i),h=N_(h,i),d=O_(d),h=O_(h),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===Yv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Yv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=O+S+d,D=O+y+h,k=C_(l,l.VERTEX_SHADER,N),G=C_(l,l.FRAGMENT_SHADER,D);l.attachShader(U,k),l.attachShader(U,G),i.index0AttributeName!==void 0?l.bindAttribLocation(U,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(U,0,"position"),l.linkProgram(U);function P(z){if(o.debug.checkShaderErrors){const lt=l.getProgramInfoLog(U).trim(),rt=l.getShaderInfoLog(k).trim(),vt=l.getShaderInfoLog(G).trim();let dt=!0,q=!0;if(l.getProgramParameter(U,l.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,U,k,G);else{const nt=U_(l,k,"vertex"),Q=U_(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(U,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+lt+`
`+nt+`
`+Q)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(rt===""||vt==="")&&(q=!1);q&&(z.diagnostics={runnable:dt,programLog:lt,vertexShader:{log:rt,prefix:S},fragmentShader:{log:vt,prefix:y}})}l.deleteShader(k),l.deleteShader(G),H=new _u(l,U),C=t2(l,U)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(U,qA)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(U),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=YA++,this.cacheKey=e,this.usedTimes=1,this.program=U,this.vertexShader=k,this.fragmentShader=G,this}let d2=0;class h2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new p2(e),i.set(e,s)),s}}class p2{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}}function m2(o,e,i,s,l,u,d){const h=new Dp,p=new h2,g=new Set,_=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function U(C){return g.add(C),C===0?"uv":`uv${C}`}function S(C,A,z,lt,rt){const vt=lt.fog,dt=rt.geometry,q=C.isMeshStandardMaterial?lt.environment:null,nt=(C.isMeshStandardMaterial?i:e).get(C.envMap||q),Q=nt&&nt.mapping===Eu?nt.image.height:null,yt=b[C.type];C.precision!==null&&(E=l.getMaxPrecision(C.precision),E!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",E,"instead."));const pt=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ut=pt!==void 0?pt.length:0;let kt=0;dt.morphAttributes.position!==void 0&&(kt=1),dt.morphAttributes.normal!==void 0&&(kt=2),dt.morphAttributes.color!==void 0&&(kt=3);let ae,R,Y,mt;if(yt){const Me=qi[yt];ae=Me.vertexShader,R=Me.fragmentShader}else ae=C.vertexShader,R=C.fragmentShader,p.update(C),Y=p.getVertexShaderID(C),mt=p.getFragmentShaderID(C);const ot=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Ht=rt.isInstancedMesh===!0,Ct=rt.isBatchedMesh===!0,At=!!C.map,zt=!!C.matcap,re=!!nt,I=!!C.aoMap,un=!!C.lightMap,se=!!C.bumpMap,Kt=!!C.normalMap,wt=!!C.displacementMap,_e=!!C.emissiveMap,qt=!!C.metalnessMap,L=!!C.roughnessMap,T=C.anisotropy>0,tt=C.clearcoat>0,gt=C.dispersion>0,xt=C.iridescence>0,ht=C.sheen>0,Xt=C.transmission>0,Nt=T&&!!C.anisotropyMap,Wt=tt&&!!C.clearcoatMap,Jt=tt&&!!C.clearcoatNormalMap,St=tt&&!!C.clearcoatRoughnessMap,Gt=xt&&!!C.iridescenceMap,$t=xt&&!!C.iridescenceThicknessMap,ee=ht&&!!C.sheenColorMap,It=ht&&!!C.sheenRoughnessMap,pe=!!C.specularMap,le=!!C.specularColorMap,Be=!!C.specularIntensityMap,V=Xt&&!!C.transmissionMap,Bt=Xt&&!!C.thicknessMap,ct=!!C.gradientMap,_t=!!C.alphaMap,Ot=C.alphaTest>0,Pt=!!C.alphaHash,oe=!!C.extensions;let je=sr;C.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(je=o.toneMapping);const mn={shaderID:yt,shaderType:C.type,shaderName:C.name,vertexShader:ae,fragmentShader:R,defines:C.defines,customVertexShaderID:Y,customFragmentShaderID:mt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:E,batching:Ct,batchingColor:Ct&&rt._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&rt.instanceColor!==null,instancingMorph:Ht&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:io,alphaToCoverage:!!C.alphaToCoverage,map:At,matcap:zt,envMap:re,envMapMode:re&&nt.mapping,envMapCubeUVHeight:Q,aoMap:I,lightMap:un,bumpMap:se,normalMap:Kt,displacementMap:x&&wt,emissiveMap:_e,normalMapObjectSpace:Kt&&C.normalMapType===YE,normalMapTangentSpace:Kt&&C.normalMapType===qE,metalnessMap:qt,roughnessMap:L,anisotropy:T,anisotropyMap:Nt,clearcoat:tt,clearcoatMap:Wt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:St,dispersion:gt,iridescence:xt,iridescenceMap:Gt,iridescenceThicknessMap:$t,sheen:ht,sheenColorMap:ee,sheenRoughnessMap:It,specularMap:pe,specularColorMap:le,specularIntensityMap:Be,transmission:Xt,transmissionMap:V,thicknessMap:Bt,gradientMap:ct,opaque:C.transparent===!1&&C.blending===Qs&&C.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ot,alphaHash:Pt,combine:C.combine,mapUv:At&&U(C.map.channel),aoMapUv:I&&U(C.aoMap.channel),lightMapUv:un&&U(C.lightMap.channel),bumpMapUv:se&&U(C.bumpMap.channel),normalMapUv:Kt&&U(C.normalMap.channel),displacementMapUv:wt&&U(C.displacementMap.channel),emissiveMapUv:_e&&U(C.emissiveMap.channel),metalnessMapUv:qt&&U(C.metalnessMap.channel),roughnessMapUv:L&&U(C.roughnessMap.channel),anisotropyMapUv:Nt&&U(C.anisotropyMap.channel),clearcoatMapUv:Wt&&U(C.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&U(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&U(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&U(C.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&U(C.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&U(C.sheenColorMap.channel),sheenRoughnessMapUv:It&&U(C.sheenRoughnessMap.channel),specularMapUv:pe&&U(C.specularMap.channel),specularColorMapUv:le&&U(C.specularColorMap.channel),specularIntensityMapUv:Be&&U(C.specularIntensityMap.channel),transmissionMapUv:V&&U(C.transmissionMap.channel),thicknessMapUv:Bt&&U(C.thicknessMap.channel),alphaMapUv:_t&&U(C.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Kt||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!dt.attributes.uv&&(At||_t),fog:!!vt,useFog:C.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Mt,skinning:rt.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:kt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:At&&C.map.isVideoTexture===!0&&Ce.getTransfer(C.map.colorSpace)===ze,decodeVideoTextureEmissive:_e&&C.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(C.emissiveMap.colorSpace)===ze,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===va,flipSided:C.side===jn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:oe&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&C.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return mn.vertexUv1s=g.has(1),mn.vertexUv2s=g.has(2),mn.vertexUv3s=g.has(3),g.clear(),mn}function y(C){const A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)A.push(z),A.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(O(A,C),N(A,C),A.push(o.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function O(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function N(C,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),C.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reverseDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),C.push(h.mask)}function D(C){const A=b[C.type];let z;if(A){const lt=qi[A];z=FM.clone(lt.uniforms)}else z=C.uniforms;return z}function k(C,A){let z;for(let lt=0,rt=_.length;lt<rt;lt++){const vt=_[lt];if(vt.cacheKey===A){z=vt,++z.usedTimes;break}}return z===void 0&&(z=new f2(o,A,C,u),_.push(z)),z}function G(C){if(--C.usedTimes===0){const A=_.indexOf(C);_[A]=_[_.length-1],_.pop(),C.destroy()}}function P(C){p.remove(C)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:D,acquireProgram:k,releaseProgram:G,releaseShaderCache:P,programs:_,dispose:H}}function g2(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function v2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function P_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function z_(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(m,x,E,b,U,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:E,groupOrder:b,renderOrder:m.renderOrder,z:U,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=E,y.groupOrder=b,y.renderOrder=m.renderOrder,y.z=U,y.group=S),e++,y}function h(m,x,E,b,U,S){const y=d(m,x,E,b,U,S);E.transmission>0?s.push(y):E.transparent===!0?l.push(y):i.push(y)}function p(m,x,E,b,U,S){const y=d(m,x,E,b,U,S);E.transmission>0?s.unshift(y):E.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,x){i.length>1&&i.sort(m||v2),s.length>1&&s.sort(x||P_),l.length>1&&l.sort(x||P_)}function _(){for(let m=e,x=o.length;m<x;m++){const E=o[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:h,unshift:p,finish:_,sort:g}}function _2(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new z_,o.set(s,[d])):l>=u.length?(d=new z_,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function y2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new st,color:new Fe};break;case"SpotLight":i={position:new st,direction:new st,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new st,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new st,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":i={color:new Fe,position:new st,halfWidth:new st,halfHeight:new st};break}return o[e.id]=i,i}}}function x2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let S2=0;function E2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function M2(o){const e=new y2,i=x2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new st);const l=new st,u=new nn,d=new nn;function h(g){let _=0,m=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let E=0,b=0,U=0,S=0,y=0,O=0,N=0,D=0,k=0,G=0,P=0;g.sort(E2);for(let C=0,A=g.length;C<A;C++){const z=g[C],lt=z.color,rt=z.intensity,vt=z.distance,dt=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)_+=lt.r*rt,m+=lt.g*rt,x+=lt.b*rt;else if(z.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(z.sh.coefficients[q],rt);P++}else if(z.isDirectionalLight){const q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const nt=z.shadow,Q=i.get(z);Q.shadowIntensity=nt.intensity,Q.shadowBias=nt.bias,Q.shadowNormalBias=nt.normalBias,Q.shadowRadius=nt.radius,Q.shadowMapSize=nt.mapSize,s.directionalShadow[E]=Q,s.directionalShadowMap[E]=dt,s.directionalShadowMatrix[E]=z.shadow.matrix,O++}s.directional[E]=q,E++}else if(z.isSpotLight){const q=e.get(z);q.position.setFromMatrixPosition(z.matrixWorld),q.color.copy(lt).multiplyScalar(rt),q.distance=vt,q.coneCos=Math.cos(z.angle),q.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),q.decay=z.decay,s.spot[U]=q;const nt=z.shadow;if(z.map&&(s.spotLightMap[k]=z.map,k++,nt.updateMatrices(z),z.castShadow&&G++),s.spotLightMatrix[U]=nt.matrix,z.castShadow){const Q=i.get(z);Q.shadowIntensity=nt.intensity,Q.shadowBias=nt.bias,Q.shadowNormalBias=nt.normalBias,Q.shadowRadius=nt.radius,Q.shadowMapSize=nt.mapSize,s.spotShadow[U]=Q,s.spotShadowMap[U]=dt,D++}U++}else if(z.isRectAreaLight){const q=e.get(z);q.color.copy(lt).multiplyScalar(rt),q.halfWidth.set(z.width*.5,0,0),q.halfHeight.set(0,z.height*.5,0),s.rectArea[S]=q,S++}else if(z.isPointLight){const q=e.get(z);if(q.color.copy(z.color).multiplyScalar(z.intensity),q.distance=z.distance,q.decay=z.decay,z.castShadow){const nt=z.shadow,Q=i.get(z);Q.shadowIntensity=nt.intensity,Q.shadowBias=nt.bias,Q.shadowNormalBias=nt.normalBias,Q.shadowRadius=nt.radius,Q.shadowMapSize=nt.mapSize,Q.shadowCameraNear=nt.camera.near,Q.shadowCameraFar=nt.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=dt,s.pointShadowMatrix[b]=z.shadow.matrix,N++}s.point[b]=q,b++}else if(z.isHemisphereLight){const q=e.get(z);q.skyColor.copy(z.color).multiplyScalar(rt),q.groundColor.copy(z.groundColor).multiplyScalar(rt),s.hemi[y]=q,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==E||H.pointLength!==b||H.spotLength!==U||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==O||H.numPointShadows!==N||H.numSpotShadows!==D||H.numSpotMaps!==k||H.numLightProbes!==P)&&(s.directional.length=E,s.spot.length=U,s.rectArea.length=S,s.point.length=b,s.hemi.length=y,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+k-G,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=P,H.directionalLength=E,H.pointLength=b,H.spotLength=U,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=O,H.numPointShadows=N,H.numSpotShadows=D,H.numSpotMaps=k,H.numLightProbes=P,s.version=S2++)}function p(g,_){let m=0,x=0,E=0,b=0,U=0;const S=_.matrixWorldInverse;for(let y=0,O=g.length;y<O;y++){const N=g[y];if(N.isDirectionalLight){const D=s.directional[m];D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),m++}else if(N.isSpotLight){const D=s.spot[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(S),E++}else if(N.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),d.identity(),u.copy(N.matrixWorld),u.premultiply(S),d.extractRotation(u),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(N.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(S),x++}else if(N.isHemisphereLight){const D=s.hemi[U];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(S),U++}}}return{setup:h,setupView:p,state:s}}function F_(o){const e=new M2(o),i=[],s=[];function l(_){g.camera=_,i.length=0,s.length=0}function u(_){i.push(_)}function d(_){s.push(_)}function h(){e.setup(i)}function p(_){e.setupView(i,_)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:d}}function T2(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new F_(o),e.set(l,[h])):u>=d.length?(h=new F_(o),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`;function w2(o,e,i){let s=new Sy;const l=new Ie,u=new Ie,d=new en,h=new jM({depthPacking:XE}),p=new ZM,g={},_=i.maxTextureSize,m={[or]:jn,[jn]:or,[va]:va},x=new Ma({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:b2,fragmentShader:A2}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const b=new jr;b.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Di(b,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ty;let y=this.type;this.render=function(G,P,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||G.length===0)return;const C=o.getRenderTarget(),A=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(rr),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const rt=y!==ga&&this.type===ga,vt=y===ga&&this.type!==ga;for(let dt=0,q=G.length;dt<q;dt++){const nt=G[dt],Q=nt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const yt=Q.getFrameExtents();if(l.multiply(yt),u.copy(Q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/yt.x),l.x=u.x*yt.x,Q.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/yt.y),l.y=u.y*yt.y,Q.mapSize.y=u.y)),Q.map===null||rt===!0||vt===!0){const Ut=this.type!==ga?{minFilter:Ui,magFilter:Ui}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Yr(l.x,l.y,Ut),Q.map.texture.name=nt.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const pt=Q.getViewportCount();for(let Ut=0;Ut<pt;Ut++){const kt=Q.getViewport(Ut);d.set(u.x*kt.x,u.y*kt.y,u.x*kt.z,u.y*kt.w),lt.viewport(d),Q.updateMatrices(nt,Ut),s=Q.getFrustum(),D(P,H,Q.camera,nt,this.type)}Q.isPointLightShadow!==!0&&this.type===ga&&O(Q,H),Q.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(C,A,z)};function O(G,P){const H=e.update(U);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,E.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Yr(l.x,l.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(P,null,H,x,U,null),E.uniforms.shadow_pass.value=G.mapPass.texture,E.uniforms.resolution.value=G.mapSize,E.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(P,null,H,E,U,null)}function N(G,P,H,C){let A=null;const z=H.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(z!==void 0)A=z;else if(A=H.isPointLight===!0?p:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const lt=A.uuid,rt=P.uuid;let vt=g[lt];vt===void 0&&(vt={},g[lt]=vt);let dt=vt[rt];dt===void 0&&(dt=A.clone(),vt[rt]=dt,P.addEventListener("dispose",k)),A=dt}if(A.visible=P.visible,A.wireframe=P.wireframe,C===ga?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:m[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const lt=o.properties.get(A);lt.light=H}return A}function D(G,P,H,C,A){if(G.visible===!1)return;if(G.layers.test(P.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&A===ga)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,G.matrixWorld);const rt=e.update(G),vt=G.material;if(Array.isArray(vt)){const dt=rt.groups;for(let q=0,nt=dt.length;q<nt;q++){const Q=dt[q],yt=vt[Q.materialIndex];if(yt&&yt.visible){const pt=N(G,yt,C,A);G.onBeforeShadow(o,G,P,H,rt,pt,Q),o.renderBufferDirect(H,null,rt,pt,G,Q),G.onAfterShadow(o,G,P,H,rt,pt,Q)}}}else if(vt.visible){const dt=N(G,vt,C,A);G.onBeforeShadow(o,G,P,H,rt,dt,null),o.renderBufferDirect(H,null,rt,dt,G,null),G.onAfterShadow(o,G,P,H,rt,dt,null)}}const lt=G.children;for(let rt=0,vt=lt.length;rt<vt;rt++)D(lt[rt],P,H,C,A)}function k(G){G.target.removeEventListener("dispose",k);for(const H in g){const C=g[H],A=G.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}const R2={[Bh]:Ph,[zh]:Hh,[Fh]:Gh,[to]:Ih,[Ph]:Bh,[Hh]:zh,[Gh]:Fh,[Ih]:to};function C2(o,e){function i(){let V=!1;const Bt=new en;let ct=null;const _t=new en(0,0,0,0);return{setMask:function(Ot){ct!==Ot&&!V&&(o.colorMask(Ot,Ot,Ot,Ot),ct=Ot)},setLocked:function(Ot){V=Ot},setClear:function(Ot,Pt,oe,je,mn){mn===!0&&(Ot*=je,Pt*=je,oe*=je),Bt.set(Ot,Pt,oe,je),_t.equals(Bt)===!1&&(o.clearColor(Ot,Pt,oe,je),_t.copy(Bt))},reset:function(){V=!1,ct=null,_t.set(-1,0,0,0)}}}function s(){let V=!1,Bt=!1,ct=null,_t=null,Ot=null;return{setReversed:function(Pt){if(Bt!==Pt){const oe=e.get("EXT_clip_control");Pt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Bt=Pt;const je=Ot;Ot=null,this.setClear(je)}},getReversed:function(){return Bt},setTest:function(Pt){Pt?ot(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!V&&(o.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(Bt&&(Pt=R2[Pt]),_t!==Pt){switch(Pt){case Bh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case zh:o.depthFunc(o.LESS);break;case to:o.depthFunc(o.LEQUAL);break;case Fh:o.depthFunc(o.EQUAL);break;case Ih:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Pt}},setLocked:function(Pt){V=Pt},setClear:function(Pt){Ot!==Pt&&(Bt&&(Pt=1-Pt),o.clearDepth(Pt),Ot=Pt)},reset:function(){V=!1,ct=null,_t=null,Ot=null,Bt=!1}}}function l(){let V=!1,Bt=null,ct=null,_t=null,Ot=null,Pt=null,oe=null,je=null,mn=null;return{setTest:function(Me){V||(Me?ot(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Me){Bt!==Me&&!V&&(o.stencilMask(Me),Bt=Me)},setFunc:function(Me,Ye,gn){(ct!==Me||_t!==Ye||Ot!==gn)&&(o.stencilFunc(Me,Ye,gn),ct=Me,_t=Ye,Ot=gn)},setOp:function(Me,Ye,gn){(Pt!==Me||oe!==Ye||je!==gn)&&(o.stencilOp(Me,Ye,gn),Pt=Me,oe=Ye,je=gn)},setLocked:function(Me){V=Me},setClear:function(Me){mn!==Me&&(o.clearStencil(Me),mn=Me)},reset:function(){V=!1,Bt=null,ct=null,_t=null,Ot=null,Pt=null,oe=null,je=null,mn=null}}}const u=new i,d=new s,h=new l,p=new WeakMap,g=new WeakMap;let _={},m={},x=new WeakMap,E=[],b=null,U=!1,S=null,y=null,O=null,N=null,D=null,k=null,G=null,P=new Fe(0,0,0),H=0,C=!1,A=null,z=null,lt=null,rt=null,vt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,nt=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=nt>=1):Q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=nt>=2);let yt=null,pt={};const Ut=o.getParameter(o.SCISSOR_BOX),kt=o.getParameter(o.VIEWPORT),ae=new en().fromArray(Ut),R=new en().fromArray(kt);function Y(V,Bt,ct,_t){const Ot=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(V,Pt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ct;oe++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Bt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Pt}const mt={};mt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ot(o.DEPTH_TEST),d.setFunc(to),se(!1),Kt(Hv),ot(o.CULL_FACE),I(rr);function ot(V){_[V]!==!0&&(o.enable(V),_[V]=!0)}function Mt(V){_[V]!==!1&&(o.disable(V),_[V]=!1)}function Ht(V,Bt){return m[V]!==Bt?(o.bindFramebuffer(V,Bt),m[V]=Bt,V===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Bt),V===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Ct(V,Bt){let ct=E,_t=!1;if(V){ct=x.get(Bt),ct===void 0&&(ct=[],x.set(Bt,ct));const Ot=V.textures;if(ct.length!==Ot.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,oe=Ot.length;Pt<oe;Pt++)ct[Pt]=o.COLOR_ATTACHMENT0+Pt;ct.length=Ot.length,_t=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ct)}function At(V){return b!==V?(o.useProgram(V),b=V,!0):!1}const zt={[Hr]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[vE]:o.FUNC_REVERSE_SUBTRACT};zt[_E]=o.MIN,zt[yE]=o.MAX;const re={[xE]:o.ZERO,[SE]:o.ONE,[EE]:o.SRC_COLOR,[Nh]:o.SRC_ALPHA,[RE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[ME]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[wE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[CE]:o.CONSTANT_COLOR,[DE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[LE]:o.ONE_MINUS_CONSTANT_ALPHA};function I(V,Bt,ct,_t,Ot,Pt,oe,je,mn,Me){if(V===rr){U===!0&&(Mt(o.BLEND),U=!1);return}if(U===!1&&(ot(o.BLEND),U=!0),V!==mE){if(V!==S||Me!==C){if((y!==Hr||D!==Hr)&&(o.blendEquation(o.FUNC_ADD),y=Hr,D=Hr),Me)switch(V){case Qs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Gv:o.blendFunc(o.ONE,o.ONE);break;case Vv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case kv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Qs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Gv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Vv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case kv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}O=null,N=null,k=null,G=null,P.set(0,0,0),H=0,S=V,C=Me}return}Ot=Ot||Bt,Pt=Pt||ct,oe=oe||_t,(Bt!==y||Ot!==D)&&(o.blendEquationSeparate(zt[Bt],zt[Ot]),y=Bt,D=Ot),(ct!==O||_t!==N||Pt!==k||oe!==G)&&(o.blendFuncSeparate(re[ct],re[_t],re[Pt],re[oe]),O=ct,N=_t,k=Pt,G=oe),(je.equals(P)===!1||mn!==H)&&(o.blendColor(je.r,je.g,je.b,mn),P.copy(je),H=mn),S=V,C=!1}function un(V,Bt){V.side===va?Mt(o.CULL_FACE):ot(o.CULL_FACE);let ct=V.side===jn;Bt&&(ct=!ct),se(ct),V.blending===Qs&&V.transparent===!1?I(rr):I(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),d.setFunc(V.depthFunc),d.setTest(V.depthTest),d.setMask(V.depthWrite),u.setMask(V.colorWrite);const _t=V.stencilWrite;h.setTest(_t),_t&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){A!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),A=V)}function Kt(V){V!==dE?(ot(o.CULL_FACE),V!==z&&(V===Hv?o.cullFace(o.BACK):V===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),z=V}function wt(V){V!==lt&&(q&&o.lineWidth(V),lt=V)}function _e(V,Bt,ct){V?(ot(o.POLYGON_OFFSET_FILL),(rt!==Bt||vt!==ct)&&(o.polygonOffset(Bt,ct),rt=Bt,vt=ct)):Mt(o.POLYGON_OFFSET_FILL)}function qt(V){V?ot(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function L(V){V===void 0&&(V=o.TEXTURE0+dt-1),yt!==V&&(o.activeTexture(V),yt=V)}function T(V,Bt,ct){ct===void 0&&(yt===null?ct=o.TEXTURE0+dt-1:ct=yt);let _t=pt[ct];_t===void 0&&(_t={type:void 0,texture:void 0},pt[ct]=_t),(_t.type!==V||_t.texture!==Bt)&&(yt!==ct&&(o.activeTexture(ct),yt=ct),o.bindTexture(V,Bt||mt[V]),_t.type=V,_t.texture=Bt)}function tt(){const V=pt[yt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(V){ae.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),ae.copy(V))}function It(V){R.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),R.copy(V))}function pe(V,Bt){let ct=g.get(Bt);ct===void 0&&(ct=new WeakMap,g.set(Bt,ct));let _t=ct.get(V);_t===void 0&&(_t=o.getUniformBlockIndex(Bt,V.name),ct.set(V,_t))}function le(V,Bt){const _t=g.get(Bt).get(V);p.get(Bt)!==_t&&(o.uniformBlockBinding(Bt,_t,V.__bindingPointIndex),p.set(Bt,_t))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},yt=null,pt={},m={},x=new WeakMap,E=[],b=null,U=!1,S=null,y=null,O=null,N=null,D=null,k=null,G=null,P=new Fe(0,0,0),H=0,C=!1,A=null,z=null,lt=null,rt=null,vt=null,ae.set(0,0,o.canvas.width,o.canvas.height),R.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:ot,disable:Mt,bindFramebuffer:Ht,drawBuffers:Ct,useProgram:At,setBlending:I,setMaterial:un,setFlipSided:se,setCullFace:Kt,setLineWidth:wt,setPolygonOffset:_e,setScissorTest:qt,activeTexture:L,bindTexture:T,unbindTexture:tt,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:Gt,texImage3D:$t,updateUBOMapping:pe,uniformBlockBinding:le,texStorage2D:Jt,texStorage3D:St,texSubImage2D:ht,texSubImage3D:Xt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Wt,scissor:ee,viewport:It,reset:Be}}function D2(o,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ie,_=new WeakMap;let m;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return E?new OffscreenCanvas(L,T):gl("canvas")}function U(L,T,tt){let gt=1;const xt=qt(L);if((xt.width>tt||xt.height>tt)&&(gt=tt/Math.max(xt.width,xt.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ht=Math.floor(gt*xt.width),Xt=Math.floor(gt*xt.height);m===void 0&&(m=b(ht,Xt));const Nt=T?b(ht,Xt):m;return Nt.width=ht,Nt.height=Xt,Nt.getContext("2d").drawImage(L,0,0,ht,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ht+"x"+Xt+")."),Nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,T,tt,gt,xt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht=T;if(T===o.RED&&(tt===o.FLOAT&&(ht=o.R32F),tt===o.HALF_FLOAT&&(ht=o.R16F),tt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.R8UI),tt===o.UNSIGNED_SHORT&&(ht=o.R16UI),tt===o.UNSIGNED_INT&&(ht=o.R32UI),tt===o.BYTE&&(ht=o.R8I),tt===o.SHORT&&(ht=o.R16I),tt===o.INT&&(ht=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(ht=o.RG32F),tt===o.HALF_FLOAT&&(ht=o.RG16F),tt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),tt===o.UNSIGNED_INT&&(ht=o.RG32UI),tt===o.BYTE&&(ht=o.RG8I),tt===o.SHORT&&(ht=o.RG16I),tt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),tt===o.UNSIGNED_INT&&(ht=o.RGB32UI),tt===o.BYTE&&(ht=o.RGB8I),tt===o.SHORT&&(ht=o.RGB16I),tt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),tt===o.BYTE&&(ht=o.RGBA8I),tt===o.SHORT&&(ht=o.RGBA16I),tt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),T===o.RGBA){const Xt=xt?yu:Ce.getTransfer(gt);tt===o.FLOAT&&(ht=o.RGBA32F),tt===o.HALF_FLOAT&&(ht=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ht=Xt===ze?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function D(L,T){let tt;return L?T===null||T===qr||T===dl?tt=o.DEPTH24_STENCIL8:T===_a?tt=o.DEPTH32F_STENCIL8:T===fl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qr||T===dl?tt=o.DEPTH_COMPONENT24:T===_a?tt=o.DEPTH_COMPONENT32F:T===fl&&(tt=o.DEPTH_COMPONENT16),tt}function k(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ui&&L.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function G(L){const T=L.target;T.removeEventListener("dispose",G),H(T),T.isVideoTexture&&_.delete(T)}function P(L){const T=L.target;T.removeEventListener("dispose",P),A(T)}function H(L){const T=s.get(L);if(T.__webglInit===void 0)return;const tt=L.source,gt=x.get(tt);if(gt){const xt=gt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&C(L),Object.keys(gt).length===0&&x.delete(tt)}s.remove(L)}function C(L){const T=s.get(L);o.deleteTexture(T.__webglTexture);const tt=L.source,gt=x.get(tt);delete gt[T.__cacheKey],d.memory.textures--}function A(L){const T=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let xt=0;xt<T.__webglFramebuffer[gt].length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[gt][xt]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=L.textures;for(let gt=0,xt=tt.length;gt<xt;gt++){const ht=s.get(tt[gt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),d.memory.textures--),s.remove(tt[gt])}s.remove(L)}let z=0;function lt(){z=0}function rt(){const L=z;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),z+=1,L}function vt(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function dt(L,T){const tt=s.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){const gt=L.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(tt,L,T);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function q(L,T){const tt=s.get(L);if(L.version>0&&tt.__version!==L.version){R(tt,L,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function nt(L,T){const tt=s.get(L);if(L.version>0&&tt.__version!==L.version){R(tt,L,T);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Q(L,T){const tt=s.get(L);if(L.version>0&&tt.__version!==L.version){Y(tt,L,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const yt={[Xh]:o.REPEAT,[Vr]:o.CLAMP_TO_EDGE,[qh]:o.MIRRORED_REPEAT},pt={[Ui]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[qc]:o.NEAREST_MIPMAP_LINEAR,[_i]:o.LINEAR,[Jd]:o.LINEAR_MIPMAP_NEAREST,[kr]:o.LINEAR_MIPMAP_LINEAR},Ut={[WE]:o.NEVER,[$E]:o.ALWAYS,[jE]:o.LESS,[fy]:o.LEQUAL,[ZE]:o.EQUAL,[JE]:o.GEQUAL,[KE]:o.GREATER,[QE]:o.NOTEQUAL};function kt(L,T){if(T.type===_a&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===Jd||T.magFilter===qc||T.magFilter===kr||T.minFilter===_i||T.minFilter===Jd||T.minFilter===qc||T.minFilter===kr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,yt[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,yt[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,yt[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,pt[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,pt[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ui||T.minFilter!==qc&&T.minFilter!==kr||T.type===_a&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ae(L,T){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",G));const gt=T.source;let xt=x.get(gt);xt===void 0&&(xt={},x.set(gt,xt));const ht=vt(T);if(ht!==L.__cacheKey){xt[ht]===void 0&&(xt[ht]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),xt[ht].usedTimes++;const Xt=xt[L.__cacheKey];Xt!==void 0&&(xt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&C(T)),L.__cacheKey=ht,L.__webglTexture=xt[ht].texture}return tt}function R(L,T,tt){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const xt=ae(L,T),ht=T.source;i.bindTexture(gt,L.__webglTexture,o.TEXTURE0+tt);const Xt=s.get(ht);if(ht.version!==Xt.__version||xt===!0){i.activeTexture(o.TEXTURE0+tt);const Nt=Ce.getPrimaries(Ce.workingColorSpace),Wt=T.colorSpace===ar?null:Ce.getPrimaries(T.colorSpace),Jt=T.colorSpace===ar||Nt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let St=U(T.image,!1,l.maxTextureSize);St=_e(T,St);const Gt=u.convert(T.format,T.colorSpace),$t=u.convert(T.type);let ee=N(T.internalFormat,Gt,$t,T.colorSpace,T.isVideoTexture);kt(gt,T);let It;const pe=T.mipmaps,le=T.isVideoTexture!==!0,Be=Xt.__version===void 0||xt===!0,V=ht.dataReady,Bt=k(T,St);if(T.isDepthTexture)ee=D(T.format===pl,T.type),Be&&(le?i.texStorage2D(o.TEXTURE_2D,1,ee,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,ee,St.width,St.height,0,Gt,$t,null));else if(T.isDataTexture)if(pe.length>0){le&&Be&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,pe[0].width,pe[0].height);for(let ct=0,_t=pe.length;ct<_t;ct++)It=pe[ct],le?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,It.width,It.height,Gt,$t,It.data):i.texImage2D(o.TEXTURE_2D,ct,ee,It.width,It.height,0,Gt,$t,It.data);T.generateMipmaps=!1}else le?(Be&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,St.width,St.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,St.width,St.height,Gt,$t,St.data)):i.texImage2D(o.TEXTURE_2D,0,ee,St.width,St.height,0,Gt,$t,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){le&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,pe[0].width,pe[0].height,St.depth);for(let ct=0,_t=pe.length;ct<_t;ct++)if(It=pe[ct],T.format!==Ci)if(Gt!==null)if(le){if(V)if(T.layerUpdates.size>0){const Ot=p_(It.width,It.height,T.format,T.type);for(const Pt of T.layerUpdates){const oe=It.data.subarray(Pt*Ot/It.data.BYTES_PER_ELEMENT,(Pt+1)*Ot/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Pt,It.width,It.height,1,Gt,oe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,It.width,It.height,St.depth,Gt,It.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,ee,It.width,It.height,St.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,It.width,It.height,St.depth,Gt,$t,It.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,ee,It.width,It.height,St.depth,0,Gt,$t,It.data)}else{le&&Be&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,pe[0].width,pe[0].height);for(let ct=0,_t=pe.length;ct<_t;ct++)It=pe[ct],T.format!==Ci?Gt!==null?le?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,It.width,It.height,Gt,It.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,ee,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,It.width,It.height,Gt,$t,It.data):i.texImage2D(o.TEXTURE_2D,ct,ee,It.width,It.height,0,Gt,$t,It.data)}else if(T.isDataArrayTexture)if(le){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,St.width,St.height,St.depth),V)if(T.layerUpdates.size>0){const ct=p_(St.width,St.height,T.format,T.type);for(const _t of T.layerUpdates){const Ot=St.data.subarray(_t*ct/St.data.BYTES_PER_ELEMENT,(_t+1)*ct/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,St.width,St.height,1,Gt,$t,Ot)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Gt,$t,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,St.width,St.height,St.depth,0,Gt,$t,St.data);else if(T.isData3DTexture)le?(Be&&i.texStorage3D(o.TEXTURE_3D,Bt,ee,St.width,St.height,St.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Gt,$t,St.data)):i.texImage3D(o.TEXTURE_3D,0,ee,St.width,St.height,St.depth,0,Gt,$t,St.data);else if(T.isFramebufferTexture){if(Be)if(le)i.texStorage2D(o.TEXTURE_2D,Bt,ee,St.width,St.height);else{let ct=St.width,_t=St.height;for(let Ot=0;Ot<Bt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ee,ct,_t,0,Gt,$t,null),ct>>=1,_t>>=1}}else if(pe.length>0){if(le&&Be){const ct=qt(pe[0]);i.texStorage2D(o.TEXTURE_2D,Bt,ee,ct.width,ct.height)}for(let ct=0,_t=pe.length;ct<_t;ct++)It=pe[ct],le?V&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Gt,$t,It):i.texImage2D(o.TEXTURE_2D,ct,ee,Gt,$t,It);T.generateMipmaps=!1}else if(le){if(Be){const ct=qt(St);i.texStorage2D(o.TEXTURE_2D,Bt,ee,ct.width,ct.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,$t,St)}else i.texImage2D(o.TEXTURE_2D,0,ee,Gt,$t,St);S(T)&&y(gt),Xt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Y(L,T,tt){if(T.image.length!==6)return;const gt=ae(L,T),xt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+tt);const ht=s.get(xt);if(xt.version!==ht.__version||gt===!0){i.activeTexture(o.TEXTURE0+tt);const Xt=Ce.getPrimaries(Ce.workingColorSpace),Nt=T.colorSpace===ar?null:Ce.getPrimaries(T.colorSpace),Wt=T.colorSpace===ar||Xt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,Gt=[];for(let _t=0;_t<6;_t++)!Jt&&!St?Gt[_t]=U(T.image[_t],!0,l.maxCubemapSize):Gt[_t]=St?T.image[_t].image:T.image[_t],Gt[_t]=_e(T,Gt[_t]);const $t=Gt[0],ee=u.convert(T.format,T.colorSpace),It=u.convert(T.type),pe=N(T.internalFormat,ee,It,T.colorSpace),le=T.isVideoTexture!==!0,Be=ht.__version===void 0||gt===!0,V=xt.dataReady;let Bt=k(T,$t);kt(o.TEXTURE_CUBE_MAP,T);let ct;if(Jt){le&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,pe,$t.width,$t.height);for(let _t=0;_t<6;_t++){ct=Gt[_t].mipmaps;for(let Ot=0;Ot<ct.length;Ot++){const Pt=ct[Ot];T.format!==Ci?ee!==null?le?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Pt.width,Pt.height,ee,Pt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,pe,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Pt.width,Pt.height,ee,It,Pt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,pe,Pt.width,Pt.height,0,ee,It,Pt.data)}}}else{if(ct=T.mipmaps,le&&Be){ct.length>0&&Bt++;const _t=qt(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,pe,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(St){le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Gt[_t].width,Gt[_t].height,ee,It,Gt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pe,Gt[_t].width,Gt[_t].height,0,ee,It,Gt[_t].data);for(let Ot=0;Ot<ct.length;Ot++){const oe=ct[Ot].image[_t].image;le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,oe.width,oe.height,ee,It,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,pe,oe.width,oe.height,0,ee,It,oe.data)}}else{le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ee,It,Gt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pe,ee,It,Gt[_t]);for(let Ot=0;Ot<ct.length;Ot++){const Pt=ct[Ot];le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,ee,It,Pt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,pe,ee,It,Pt.image[_t])}}}S(T)&&y(o.TEXTURE_CUBE_MAP),ht.__version=xt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function mt(L,T,tt,gt,xt,ht){const Xt=u.convert(tt.format,tt.colorSpace),Nt=u.convert(tt.type),Wt=N(tt.internalFormat,Xt,Nt,tt.colorSpace),Jt=s.get(T),St=s.get(tt);if(St.__renderTarget=T,!Jt.__hasExternalTextures){const Gt=Math.max(1,T.width>>ht),$t=Math.max(1,T.height>>ht);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,ht,Wt,Gt,$t,T.depth,0,Xt,Nt,null):i.texImage2D(xt,ht,Wt,Gt,$t,0,Xt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,xt,St.__webglTexture,0,se(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,xt,St.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ot(L,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const gt=T.depthTexture,xt=gt&&gt.isDepthTexture?gt.type:null,ht=D(T.stencilBuffer,xt),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=se(T);Kt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ht,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,L)}else{const gt=T.textures;for(let xt=0;xt<gt.length;xt++){const ht=gt[xt],Xt=u.convert(ht.format,ht.colorSpace),Nt=u.convert(ht.type),Wt=N(ht.internalFormat,Xt,Nt,ht.colorSpace),Jt=se(T);tt&&Kt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Wt,T.width,T.height):Kt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Mt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),dt(T.depthTexture,0);const xt=gt.__webglTexture,ht=se(T);if(T.depthTexture.format===hl)Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(T.depthTexture.format===pl)Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ht(L){const T=s.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const gt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",xt)};gt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=gt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const gt=L.texture.mipmaps;gt&&gt.length>0?Mt(T.__webglFramebuffer[0],L):Mt(T.__webglFramebuffer,L)}else if(tt){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),ot(T.__webglDepthbuffer[gt],L,!1);else{const xt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ht)}}else{const gt=L.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ot(T.__webglDepthbuffer,L,!1);else{const xt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(L,T,tt){const gt=s.get(L);T!==void 0&&mt(gt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Ht(L)}function At(L){const T=L.texture,tt=s.get(L),gt=s.get(T);L.addEventListener("dispose",P);const xt=L.textures,ht=L.isWebGLCubeRenderTarget===!0,Xt=xt.length>1;if(Xt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),ht){tt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Nt]=[];for(let Wt=0;Wt<T.mipmaps.length;Wt++)tt.__webglFramebuffer[Nt][Wt]=o.createFramebuffer()}else tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Nt=0,Wt=xt.length;Nt<Wt;Nt++){const Jt=s.get(xt[Nt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Kt(L)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<xt.length;Nt++){const Wt=xt[Nt];tt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt]);const Jt=u.convert(Wt.format,Wt.colorSpace),St=u.convert(Wt.type),Gt=N(Wt.internalFormat,Jt,St,Wt.colorSpace,L.isXRRenderTarget===!0),$t=se(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Gt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),ot(tt.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),kt(o.TEXTURE_CUBE_MAP,T);for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)mt(tt.__webglFramebuffer[Nt][Wt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Wt);else mt(tt.__webglFramebuffer[Nt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);S(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Nt=0,Wt=xt.length;Nt<Wt;Nt++){const Jt=xt[Nt],St=s.get(Jt);i.bindTexture(o.TEXTURE_2D,St.__webglTexture),kt(o.TEXTURE_2D,Jt),mt(tt.__webglFramebuffer,L,Jt,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),S(Jt)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Nt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,gt.__webglTexture),kt(Nt,T),T.mipmaps&&T.mipmaps.length>0)for(let Wt=0;Wt<T.mipmaps.length;Wt++)mt(tt.__webglFramebuffer[Wt],L,T,o.COLOR_ATTACHMENT0,Nt,Wt);else mt(tt.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,Nt,0);S(T)&&y(Nt),i.unbindTexture()}L.depthBuffer&&Ht(L)}function zt(L){const T=L.textures;for(let tt=0,gt=T.length;tt<gt;tt++){const xt=T[tt];if(S(xt)){const ht=O(L),Xt=s.get(xt).__webglTexture;i.bindTexture(ht,Xt),y(ht),i.unbindTexture()}}}const re=[],I=[];function un(L){if(L.samples>0){if(Kt(L)===!1){const T=L.textures,tt=L.width,gt=L.height;let xt=o.COLOR_BUFFER_BIT;const ht=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(L),Nt=T.length>1;if(Nt)for(let Jt=0;Jt<T.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Wt=L.texture.mipmaps;Wt&&Wt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Jt=0;Jt<T.length;Jt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Jt]);const St=s.get(T[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,tt,gt,0,0,tt,gt,xt,o.NEAREST),p===!0&&(re.length=0,I.length=0,re.push(o.COLOR_ATTACHMENT0+Jt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(ht),I.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Jt=0;Jt<T.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Jt]);const St=s.get(T[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,St,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function se(L){return Math.min(l.maxSamples,L.samples)}function Kt(L){const T=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(L){const T=d.render.frame;_.get(L)!==T&&(_.set(L,T),L.update())}function _e(L,T){const tt=L.colorSpace,gt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==io&&tt!==ar&&(Ce.getTransfer(tt)===ze?(gt!==Ci||xt!==Sa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=rt,this.resetTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=Q,this.rebindTextures=Ct,this.setupRenderTarget=At,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Kt}function U2(o,e){function i(s,l=ar){let u;const d=Ce.getTransfer(l);if(s===Sa)return o.UNSIGNED_BYTE;if(s===Ep)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Mp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ry)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===iy)return o.BYTE;if(s===ay)return o.SHORT;if(s===fl)return o.UNSIGNED_SHORT;if(s===Sp)return o.INT;if(s===qr)return o.UNSIGNED_INT;if(s===_a)return o.FLOAT;if(s===_l)return o.HALF_FLOAT;if(s===sy)return o.ALPHA;if(s===oy)return o.RGB;if(s===Ci)return o.RGBA;if(s===hl)return o.DEPTH_COMPONENT;if(s===pl)return o.DEPTH_STENCIL;if(s===ly)return o.RED;if(s===Tp)return o.RED_INTEGER;if(s===cy)return o.RG;if(s===bp)return o.RG_INTEGER;if(s===Ap)return o.RGBA_INTEGER;if(s===du||s===hu||s===pu||s===mu)if(d===ze)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===du)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===hu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===du)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===hu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Yh||s===Wh||s===jh||s===Zh)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Yh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kh||s===Qh||s===Jh)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Kh||s===Qh)return d===ze?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Jh)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===cp||s===up||s===fp||s===dp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===$h)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ep)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===np)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ip)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ap)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===op)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===up)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dp)return d===ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gu||s===hp||s===pp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===gu)return d===ze?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===uy||s===mp||s===gp||s===vp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===gu)return u.COMPRESSED_RED_RGTC1_EXT;if(s===mp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===vp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===dl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N2=`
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

}`;class O2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Pn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ma({vertexShader:L2,fragmentShader:N2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Di(new ro(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B2 extends so{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,_=null,m=null,x=null,E=null,b=null;const U=new O2,S=i.getContextAttributes();let y=null,O=null;const N=[],D=[],k=new Ie;let G=null;const P=new vi;P.viewport=new en;const H=new vi;H.viewport=new en;const C=[P,H],A=new e1;let z=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let Y=N[R];return Y===void 0&&(Y=new _h,N[R]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(R){let Y=N[R];return Y===void 0&&(Y=new _h,N[R]=Y),Y.getGripSpace()},this.getHand=function(R){let Y=N[R];return Y===void 0&&(Y=new _h,N[R]=Y),Y.getHandSpace()};function rt(R){const Y=D.indexOf(R.inputSource);if(Y===-1)return;const mt=N[Y];mt!==void 0&&(mt.update(R.inputSource,R.frame,g||d),mt.dispatchEvent({type:R.type,data:R.inputSource}))}function vt(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",vt),l.removeEventListener("inputsourceschange",dt);for(let R=0;R<N.length;R++){const Y=D[R];Y!==null&&(D[R]=null,N[R].disconnect(Y))}z=null,lt=null,U.reset(),e.setRenderTarget(y),E=null,x=null,m=null,l=null,O=null,ae.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){u=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){h=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(R){g=R},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",vt),l.addEventListener("inputsourceschange",dt),S.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ot=null,Mt=null;S.depth&&(Mt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=S.stencil?pl:hl,ot=S.stencil?dl:qr);const Ht={colorFormat:i.RGBA8,depthFormat:Mt,scaleFactor:u};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),O=new Yr(x.textureWidth,x.textureHeight,{format:Ci,type:Sa,depthTexture:new Ey(x.textureWidth,x.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),O=new Yr(E.framebufferWidth,E.framebufferHeight,{format:Ci,type:Sa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),ae.setContext(l),ae.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function dt(R){for(let Y=0;Y<R.removed.length;Y++){const mt=R.removed[Y],ot=D.indexOf(mt);ot>=0&&(D[ot]=null,N[ot].disconnect(mt))}for(let Y=0;Y<R.added.length;Y++){const mt=R.added[Y];let ot=D.indexOf(mt);if(ot===-1){for(let Ht=0;Ht<N.length;Ht++)if(Ht>=D.length){D.push(mt),ot=Ht;break}else if(D[Ht]===null){D[Ht]=mt,ot=Ht;break}if(ot===-1)break}const Mt=N[ot];Mt&&Mt.connect(mt)}}const q=new st,nt=new st;function Q(R,Y,mt){q.setFromMatrixPosition(Y.matrixWorld),nt.setFromMatrixPosition(mt.matrixWorld);const ot=q.distanceTo(nt),Mt=Y.projectionMatrix.elements,Ht=mt.projectionMatrix.elements,Ct=Mt[14]/(Mt[10]-1),At=Mt[14]/(Mt[10]+1),zt=(Mt[9]+1)/Mt[5],re=(Mt[9]-1)/Mt[5],I=(Mt[8]-1)/Mt[0],un=(Ht[8]+1)/Ht[0],se=Ct*I,Kt=Ct*un,wt=ot/(-I+un),_e=wt*-I;if(Y.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(_e),R.translateZ(wt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Mt[10]===-1)R.projectionMatrix.copy(Y.projectionMatrix),R.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const qt=Ct+wt,L=At+wt,T=se-_e,tt=Kt+(ot-_e),gt=zt*At/L*qt,xt=re*At/L*qt;R.projectionMatrix.makePerspective(T,tt,gt,xt,qt,L),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function yt(R,Y){Y===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(Y.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let Y=R.near,mt=R.far;U.texture!==null&&(U.depthNear>0&&(Y=U.depthNear),U.depthFar>0&&(mt=U.depthFar)),A.near=H.near=P.near=Y,A.far=H.far=P.far=mt,(z!==A.near||lt!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,lt=A.far),P.layers.mask=R.layers.mask|2,H.layers.mask=R.layers.mask|4,A.layers.mask=P.layers.mask|H.layers.mask;const ot=R.parent,Mt=A.cameras;yt(A,ot);for(let Ht=0;Ht<Mt.length;Ht++)yt(Mt[Ht],ot);Mt.length===2?Q(A,P,H):A.projectionMatrix.copy(P.projectionMatrix),pt(R,A,ot)};function pt(R,Y,mt){mt===null?R.matrix.copy(Y.matrixWorld):(R.matrix.copy(mt.matrixWorld),R.matrix.invert(),R.matrix.multiply(Y.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(Y.projectionMatrix),R.projectionMatrixInverse.copy(Y.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=ml*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(R){p=R,x!==null&&(x.fixedFoveation=R),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=R)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(A)};let Ut=null;function kt(R,Y){if(_=Y.getViewerPose(g||d),b=Y,_!==null){const mt=_.views;E!==null&&(e.setRenderTargetFramebuffer(O,E.framebuffer),e.setRenderTarget(O));let ot=!1;mt.length!==A.cameras.length&&(A.cameras.length=0,ot=!0);for(let Ct=0;Ct<mt.length;Ct++){const At=mt[Ct];let zt=null;if(E!==null)zt=E.getViewport(At);else{const I=m.getViewSubImage(x,At);zt=I.viewport,Ct===0&&(e.setRenderTargetTextures(O,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(O))}let re=C[Ct];re===void 0&&(re=new vi,re.layers.enable(Ct),re.viewport=new en,C[Ct]=re),re.matrix.fromArray(At.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(At.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(zt.x,zt.y,zt.width,zt.height),Ct===0&&(A.matrix.copy(re.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ot===!0&&A.cameras.push(re)}const Mt=l.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ct=m.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&U.init(e,Ct,l.renderState)}}for(let mt=0;mt<N.length;mt++){const ot=D[mt],Mt=N[mt];ot!==null&&Mt!==void 0&&Mt.update(ot,Y,g||d)}Ut&&Ut(R,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),b=null}const ae=new My;ae.setAnimationLoop(kt),this.setAnimationLoop=function(R){Ut=R},this.dispose=function(){}}}const zr=new Ea,P2=new nn;function z2(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,_y(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,O,N,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(S,y):y.isMeshToonMaterial?(u(S,y),m(S,y)):y.isMeshPhongMaterial?(u(S,y),_(S,y)):y.isMeshStandardMaterial?(u(S,y),x(S,y),y.isMeshPhysicalMaterial&&E(S,y,D)):y.isMeshMatcapMaterial?(u(S,y),b(S,y)):y.isMeshDepthMaterial?u(S,y):y.isMeshDistanceMaterial?(u(S,y),U(S,y)):y.isMeshNormalMaterial?u(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,O,N):y.isSpriteMaterial?g(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===jn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===jn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const O=e.get(y),N=O.envMap,D=O.envMapRotation;N&&(S.envMap.value=N,zr.copy(D),zr.x*=-1,zr.y*=-1,zr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),S.envMapRotation.value.setFromMatrix4(P2.makeRotationFromEuler(zr)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,O,N){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*O,S.scale.value=N*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function E(S,y,O){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===jn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function U(S,y){const O=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function F2(o,e,i,s){let l={},u={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,N){const D=N.program;s.uniformBlockBinding(O,D)}function g(O,N){let D=l[O.id];D===void 0&&(b(O),D=_(O),l[O.id]=D,O.addEventListener("dispose",S));const k=N.program;s.updateUBOMapping(O,k);const G=e.render.frame;u[O.id]!==G&&(x(O),u[O.id]=G)}function _(O){const N=m();O.__bindingPointIndex=N;const D=o.createBuffer(),k=O.__size,G=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,k,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function m(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const N=l[O.id],D=O.uniforms,k=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let G=0,P=D.length;G<P;G++){const H=Array.isArray(D[G])?D[G]:[D[G]];for(let C=0,A=H.length;C<A;C++){const z=H[C];if(E(z,G,C,k)===!0){const lt=z.__offset,rt=Array.isArray(z.value)?z.value:[z.value];let vt=0;for(let dt=0;dt<rt.length;dt++){const q=rt[dt],nt=U(q);typeof q=="number"||typeof q=="boolean"?(z.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,lt+vt,z.__data)):q.isMatrix3?(z.__data[0]=q.elements[0],z.__data[1]=q.elements[1],z.__data[2]=q.elements[2],z.__data[3]=0,z.__data[4]=q.elements[3],z.__data[5]=q.elements[4],z.__data[6]=q.elements[5],z.__data[7]=0,z.__data[8]=q.elements[6],z.__data[9]=q.elements[7],z.__data[10]=q.elements[8],z.__data[11]=0):(q.toArray(z.__data,vt),vt+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(O,N,D,k){const G=O.value,P=N+"_"+D;if(k[P]===void 0)return typeof G=="number"||typeof G=="boolean"?k[P]=G:k[P]=G.clone(),!0;{const H=k[P];if(typeof G=="number"||typeof G=="boolean"){if(H!==G)return k[P]=G,!0}else if(H.equals(G)===!1)return H.copy(G),!0}return!1}function b(O){const N=O.uniforms;let D=0;const k=16;for(let P=0,H=N.length;P<H;P++){const C=Array.isArray(N[P])?N[P]:[N[P]];for(let A=0,z=C.length;A<z;A++){const lt=C[A],rt=Array.isArray(lt.value)?lt.value:[lt.value];for(let vt=0,dt=rt.length;vt<dt;vt++){const q=rt[vt],nt=U(q),Q=D%k,yt=Q%nt.boundary,pt=Q+yt;D+=yt,pt!==0&&k-pt<nt.storage&&(D+=k-pt),lt.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=D,D+=nt.storage}}}const G=D%k;return G>0&&(D+=k-G),O.__size=D,O.__cache={},this}function U(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function S(O){const N=O.target;N.removeEventListener("dispose",S);const D=d.indexOf(N.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function y(){for(const O in l)o.deleteBuffer(l[O]);d=[],l={},u={}}return{bind:p,update:g,dispose:y}}class I2{constructor(e={}){const{canvas:i=gM(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const b=new Uint32Array(4),U=new Int32Array(4);let S=null,y=null;const O=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let k=!1;this._outputColorSpace=gi;let G=0,P=0,H=null,C=-1,A=null;const z=new en,lt=new en;let rt=null;const vt=new Fe(0);let dt=0,q=i.width,nt=i.height,Q=1,yt=null,pt=null;const Ut=new en(0,0,q,nt),kt=new en(0,0,q,nt);let ae=!1;const R=new Sy;let Y=!1,mt=!1;const ot=new nn,Mt=new nn,Ht=new st,Ct=new en,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function re(){return H===null?Q:1}let I=s;function un(w,Z){return i.getContext(w,Z)}try{const w={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${xp}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",Pt,!1),I===null){const Z="webgl2";if(I=un(Z,w),I===null)throw un(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let se,Kt,wt,_e,qt,L,T,tt,gt,xt,ht,Xt,Nt,Wt,Jt,St,Gt,$t,ee,It,pe,le,Be,V;function Bt(){se=new Zb(I),se.init(),le=new U2(I,se),Kt=new Vb(I,se,e,le),wt=new C2(I,se),Kt.reverseDepthBuffer&&x&&wt.buffers.depth.setReversed(!0),_e=new Jb(I),qt=new g2,L=new D2(I,se,wt,qt,Kt,le,_e),T=new Xb(D),tt=new jb(D),gt=new a1(I),Be=new Hb(I,gt),xt=new Kb(I,gt,_e,Be),ht=new tA(I,xt,gt,_e),ee=new $b(I,Kt,L),St=new kb(qt),Xt=new m2(D,T,tt,se,Kt,Be,St),Nt=new z2(D,qt),Wt=new _2,Jt=new T2(se),$t=new Ib(D,T,tt,wt,ht,E,p),Gt=new w2(D,ht,Kt),V=new F2(I,_e,Kt,wt),It=new Gb(I,se,_e),pe=new Qb(I,se,_e),_e.programs=Xt.programs,D.capabilities=Kt,D.extensions=se,D.properties=qt,D.renderLists=Wt,D.shadowMap=Gt,D.state=wt,D.info=_e}Bt();const ct=new B2(D,I);this.xr=ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,Z,it=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=Z,i.width=Math.floor(w*Q),i.height=Math.floor(Z*Q),it===!0&&(i.style.width=w+"px",i.style.height=Z+"px"),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(q*Q,nt*Q).floor()},this.setDrawingBufferSize=function(w,Z,it){q=w,nt=Z,Q=it,i.width=Math.floor(w*it),i.height=Math.floor(Z*it),this.setViewport(0,0,w,Z)},this.getCurrentViewport=function(w){return w.copy(z)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,Z,it,at){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,Z,it,at),wt.viewport(z.copy(Ut).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,Z,it,at){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,Z,it,at),wt.scissor(lt.copy(kt).multiplyScalar(Q).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){wt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(w=!0,Z=!0,it=!0){let at=0;if(w){let K=!1;if(H!==null){const Et=H.texture.format;K=Et===Ap||Et===bp||Et===Tp}if(K){const Et=H.texture.type,bt=Et===Sa||Et===qr||Et===fl||Et===dl||Et===Ep||Et===Mp,Tt=$t.getClearColor(),Dt=$t.getClearAlpha(),Qt=Tt.r,ne=Tt.g,Zt=Tt.b;bt?(b[0]=Qt,b[1]=ne,b[2]=Zt,b[3]=Dt,I.clearBufferuiv(I.COLOR,0,b)):(U[0]=Qt,U[1]=ne,U[2]=Zt,U[3]=Dt,I.clearBufferiv(I.COLOR,0,U))}else at|=I.COLOR_BUFFER_BIT}Z&&(at|=I.DEPTH_BUFFER_BIT),it&&(at|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",Pt,!1),$t.dispose(),Wt.dispose(),Jt.dispose(),qt.dispose(),T.dispose(),tt.dispose(),ht.dispose(),Be.dispose(),V.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Un),ct.removeEventListener("sessionend",El),Wi.stop()};function _t(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const w=_e.autoReset,Z=Gt.enabled,it=Gt.autoUpdate,at=Gt.needsUpdate,K=Gt.type;Bt(),_e.autoReset=w,Gt.enabled=Z,Gt.autoUpdate=it,Gt.needsUpdate=at,Gt.type=K}function Pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){const Z=w.target;Z.removeEventListener("dispose",oe),je(Z)}function je(w){mn(w),qt.remove(w)}function mn(w){const Z=qt.get(w).programs;Z!==void 0&&(Z.forEach(function(it){Xt.releaseProgram(it)}),w.isShaderMaterial&&Xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,it,at,K,Et){Z===null&&(Z=At);const bt=K.isMesh&&K.matrixWorld.determinant()<0,Tt=bu(w,Z,it,at,K);wt.setMaterial(at,bt);let Dt=it.index,Qt=1;if(at.wireframe===!0){if(Dt=xt.getWireframeAttribute(it),Dt===void 0)return;Qt=2}const ne=it.drawRange,Zt=it.attributes.position;let Te=ne.start*Qt,Ae=(ne.start+ne.count)*Qt;Et!==null&&(Te=Math.max(Te,Et.start*Qt),Ae=Math.min(Ae,(Et.start+Et.count)*Qt)),Dt!==null?(Te=Math.max(Te,0),Ae=Math.min(Ae,Dt.count)):Zt!=null&&(Te=Math.max(Te,0),Ae=Math.min(Ae,Zt.count));const ke=Ae-Te;if(ke<0||ke===1/0)return;Be.setup(K,at,Tt,it,Dt);let He,me=It;if(Dt!==null&&(He=gt.get(Dt),me=pe,me.setIndex(He)),K.isMesh)at.wireframe===!0?(wt.setLineWidth(at.wireframeLinewidth*re()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(K.isLine){let Yt=at.linewidth;Yt===void 0&&(Yt=1),wt.setLineWidth(Yt*re()),K.isLineSegments?me.setMode(I.LINES):K.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else K.isPoints?me.setMode(I.POINTS):K.isSprite&&me.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)vu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,Ze=K._multiDrawCounts,ye=K._multiDrawCount,vn=Dt?gt.get(Dt).bytesPerElement:1,We=qt.get(at).currentProgram.getUniforms();for(let Ln=0;Ln<ye;Ln++)We.setValue(I,"_gl_DrawID",Ln),me.render(Yt[Ln]/vn,Ze[Ln])}else if(K.isInstancedMesh)me.renderInstances(Te,ke,K.count);else if(it.isInstancedBufferGeometry){const Yt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ze=Math.min(it.instanceCount,Yt);me.renderInstances(Te,ke,Ze)}else me.render(Te,ke)};function Me(w,Z,it){w.transparent===!0&&w.side===va&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,Zi(w,Z,it),w.side=or,w.needsUpdate=!0,Zi(w,Z,it),w.side=va):Zi(w,Z,it)}this.compile=function(w,Z,it=null){it===null&&(it=w),y=Jt.get(it),y.init(Z),N.push(y),it.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),w!==it&&w.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();const at=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let bt=0;bt<Et.length;bt++){const Tt=Et[bt];Me(Tt,it,K),at.add(Tt)}else Me(Et,it,K),at.add(Et)}),y=N.pop(),at},this.compileAsync=function(w,Z,it=null){const at=this.compile(w,Z,it);return new Promise(K=>{function Et(){if(at.forEach(function(bt){qt.get(bt).currentProgram.isReady()&&at.delete(bt)}),at.size===0){K(w);return}setTimeout(Et,10)}se.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ye=null;function gn(w){Ye&&Ye(w)}function Un(){Wi.stop()}function El(){Wi.start()}const Wi=new My;Wi.setAnimationLoop(gn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(w){Ye=w,ct.setAnimationLoop(w),w===null?Wi.stop():Wi.start()},ct.addEventListener("sessionstart",Un),ct.addEventListener("sessionend",El),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(Z),Z=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,Z,H),y=Jt.get(w,N.length),y.init(Z),N.push(y),Mt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),R.setFromProjectionMatrix(Mt),mt=this.localClippingEnabled,Y=St.init(this.clippingPlanes,mt),S=Wt.get(w,O.length),S.init(),O.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Et=D.xr.getDepthSensingMesh();Et!==null&&co(Et,Z,-1/0,D.sortObjects)}co(w,Z,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(yt,pt),zt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,zt&&$t.addToRenderList(S,w),this.info.render.frame++,Y===!0&&St.beginShadows();const it=y.state.shadowsArray;Gt.render(it,w,Z),Y===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=S.opaque,K=S.transmissive;if(y.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(K.length>0)for(let bt=0,Tt=Et.length;bt<Tt;bt++){const Dt=Et[bt];cr(at,K,w,Dt)}zt&&$t.render(w);for(let bt=0,Tt=Et.length;bt<Tt;bt++){const Dt=Et[bt];lr(S,w,Dt,Dt.viewport)}}else K.length>0&&cr(at,K,w,Z),zt&&$t.render(w),lr(S,w,Z);H!==null&&P===0&&(L.updateMultisampleRenderTarget(H),L.updateRenderTargetMipmap(H)),w.isScene===!0&&w.onAfterRender(D,w,Z),Be.resetDefaultState(),C=-1,A=null,N.pop(),N.length>0?(y=N[N.length-1],Y===!0&&St.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function co(w,Z,it,at){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)it=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||R.intersectsSprite(w)){at&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);const bt=ht.update(w),Tt=w.material;Tt.visible&&S.push(w,bt,Tt,it,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||R.intersectsObject(w))){const bt=ht.update(w),Tt=w.material;if(at&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ct.copy(bt.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(Tt)){const Dt=bt.groups;for(let Qt=0,ne=Dt.length;Qt<ne;Qt++){const Zt=Dt[Qt],Te=Tt[Zt.materialIndex];Te&&Te.visible&&S.push(w,bt,Te,it,Ct.z,Zt)}}else Tt.visible&&S.push(w,bt,Tt,it,Ct.z,null)}}const Et=w.children;for(let bt=0,Tt=Et.length;bt<Tt;bt++)co(Et[bt],Z,it,at)}function lr(w,Z,it,at){const K=w.opaque,Et=w.transmissive,bt=w.transparent;y.setupLightsView(it),Y===!0&&St.setGlobalState(D.clippingPlanes,it),at&&wt.viewport(z.copy(at)),K.length>0&&ji(K,Z,it),Et.length>0&&ji(Et,Z,it),bt.length>0&&ji(bt,Z,it),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function cr(w,Z,it,at){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[at.id]===void 0&&(y.state.transmissionRenderTarget[at.id]=new Yr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?_l:Sa,minFilter:kr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Et=y.state.transmissionRenderTarget[at.id],bt=at.viewport||z;Et.setSize(bt.z*D.transmissionResolutionScale,bt.w*D.transmissionResolutionScale);const Tt=D.getRenderTarget();D.setRenderTarget(Et),D.getClearColor(vt),dt=D.getClearAlpha(),dt<1&&D.setClearColor(16777215,.5),D.clear(),zt&&$t.render(it);const Dt=D.toneMapping;D.toneMapping=sr;const Qt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),y.setupLightsView(at),Y===!0&&St.setGlobalState(D.clippingPlanes,at),ji(w,it,at),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),se.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Zt=0,Te=Z.length;Zt<Te;Zt++){const Ae=Z[Zt],ke=Ae.object,He=Ae.geometry,me=Ae.material,Yt=Ae.group;if(me.side===va&&ke.layers.test(at.layers)){const Ze=me.side;me.side=jn,me.needsUpdate=!0,Li(ke,it,at,He,me,Yt),me.side=Ze,me.needsUpdate=!0,ne=!0}}ne===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}D.setRenderTarget(Tt),D.setClearColor(vt,dt),Qt!==void 0&&(at.viewport=Qt),D.toneMapping=Dt}function ji(w,Z,it){const at=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Et=w.length;K<Et;K++){const bt=w[K],Tt=bt.object,Dt=bt.geometry,Qt=bt.group;let ne=bt.material;ne.allowOverride===!0&&at!==null&&(ne=at),Tt.layers.test(it.layers)&&Li(Tt,Z,it,Dt,ne,Qt)}}function Li(w,Z,it,at,K,Et){w.onBeforeRender(D,Z,it,at,K,Et),w.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(D,Z,it,at,w,Et),K.transparent===!0&&K.side===va&&K.forceSinglePass===!1?(K.side=jn,K.needsUpdate=!0,D.renderBufferDirect(it,Z,at,K,w,Et),K.side=or,K.needsUpdate=!0,D.renderBufferDirect(it,Z,at,K,w,Et),K.side=va):D.renderBufferDirect(it,Z,at,K,w,Et),w.onAfterRender(D,Z,it,at,K,Et)}function Zi(w,Z,it){Z.isScene!==!0&&(Z=At);const at=qt.get(w),K=y.state.lights,Et=y.state.shadowsArray,bt=K.state.version,Tt=Xt.getParameters(w,K.state,Et,Z,it),Dt=Xt.getProgramCacheKey(Tt);let Qt=at.programs;at.environment=w.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(w.isMeshStandardMaterial?tt:T).get(w.envMap||at.environment),at.envMapRotation=at.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",oe),Qt=new Map,at.programs=Qt);let ne=Qt.get(Dt);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===bt)return uo(w,Tt),ne}else Tt.uniforms=Xt.getUniforms(w),w.onBeforeCompile(Tt,D),ne=Xt.acquireProgram(Tt,Dt),Qt.set(Dt,ne),at.uniforms=Tt.uniforms;const Zt=at.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=St.uniform),uo(w,Tt),at.needsLights=fo(w),at.lightsStateVersion=bt,at.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),at.currentProgram=ne,at.uniformsList=null,ne}function Ta(w){if(w.uniformsList===null){const Z=w.currentProgram.getUniforms();w.uniformsList=_u.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function uo(w,Z){const it=qt.get(w);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.batchingColor=Z.batchingColor,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.instancingMorph=Z.instancingMorph,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function bu(w,Z,it,at,K){Z.isScene!==!0&&(Z=At),L.resetTextureUnits();const Et=Z.fog,bt=at.isMeshStandardMaterial?Z.environment:null,Tt=H===null?D.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:io,Dt=(at.isMeshStandardMaterial?tt:T).get(at.envMap||bt),Qt=at.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ne=!!it.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!it.morphAttributes.position,Te=!!it.morphAttributes.normal,Ae=!!it.morphAttributes.color;let ke=sr;at.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ke=D.toneMapping);const He=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,me=He!==void 0?He.length:0,Yt=qt.get(at),Ze=y.state.lights;if(Y===!0&&(mt===!0||w!==A)){const En=w===A&&at.id===C;St.setState(at,w,En)}let ye=!1;at.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ze.state.version||Yt.outputColorSpace!==Tt||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Dt||at.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==St.numPlanes||Yt.numIntersection!==St.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==ne||Yt.morphTargets!==Zt||Yt.morphNormals!==Te||Yt.morphColors!==Ae||Yt.toneMapping!==ke||Yt.morphTargetsCount!==me)&&(ye=!0):(ye=!0,Yt.__version=at.version);let vn=Yt.currentProgram;ye===!0&&(vn=Zi(at,Z,K));let We=!1,Ln=!1,ba=!1;const Ge=vn.getUniforms(),an=Yt.uniforms;if(wt.useProgram(vn.program)&&(We=!0,Ln=!0,ba=!0),at.id!==C&&(C=at.id,Ln=!0),We||A!==w){wt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),_M(ot),yM(ot),Ge.setValue(I,"projectionMatrix",ot)):Ge.setValue(I,"projectionMatrix",w.projectionMatrix),Ge.setValue(I,"viewMatrix",w.matrixWorldInverse);const Mn=Ge.map.cameraPosition;Mn!==void 0&&Mn.setValue(I,Ht.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&Ge.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ge.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),A!==w&&(A=w,Ln=!0,ba=!0)}if(K.isSkinnedMesh){Ge.setOptional(I,K,"bindMatrix"),Ge.setOptional(I,K,"bindMatrixInverse");const En=K.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ge.setValue(I,"boneTexture",En.boneTexture,L))}K.isBatchedMesh&&(Ge.setOptional(I,K,"batchingTexture"),Ge.setValue(I,"batchingTexture",K._matricesTexture,L),Ge.setOptional(I,K,"batchingIdTexture"),Ge.setValue(I,"batchingIdTexture",K._indirectTexture,L),Ge.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Ge.setValue(I,"batchingColorTexture",K._colorsTexture,L));const fn=it.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ee.update(K,it,vn),(Ln||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,Ge.setValue(I,"receiveShadow",K.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(an.envMap.value=Dt,an.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(an.envMapIntensity.value=Z.environmentIntensity),Ln&&(Ge.setValue(I,"toneMappingExposure",D.toneMappingExposure),Yt.needsLights&&Ml(an,ba),Et&&at.fog===!0&&Nt.refreshFogUniforms(an,Et),Nt.refreshMaterialUniforms(an,at,Q,nt,y.state.transmissionRenderTarget[w.id]),_u.upload(I,Ta(Yt),an,L)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(_u.upload(I,Ta(Yt),an,L),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ge.setValue(I,"center",K.center),Ge.setValue(I,"modelViewMatrix",K.modelViewMatrix),Ge.setValue(I,"normalMatrix",K.normalMatrix),Ge.setValue(I,"modelMatrix",K.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const En=at.uniformsGroups;for(let Mn=0,Zr=En.length;Mn<Zr;Mn++){const Ki=En[Mn];V.update(Ki,vn),V.bind(Ki,vn)}}return vn}function Ml(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function fo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,Z,it){const at=qt.get(w);at.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=Z,qt.get(w.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:it,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Z){const it=qt.get(w);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0};const ur=I.createFramebuffer();this.setRenderTarget=function(w,Z=0,it=0){H=w,G=Z,P=it;let at=!0,K=null,Et=!1,bt=!1;if(w){const Dt=qt.get(w);if(Dt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),at=!1;else if(Dt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Dt.__hasExternalTextures)L.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Zt=w.depthTexture;if(Dt.__boundDepthTexture!==Zt){if(Zt!==null&&qt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const Qt=w.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(bt=!0);const ne=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?K=ne[Z][it]:K=ne[Z],Et=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?K=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[it]:K=ne,z.copy(w.viewport),lt.copy(w.scissor),rt=w.scissorTest}else z.copy(Ut).multiplyScalar(Q).floor(),lt.copy(kt).multiplyScalar(Q).floor(),rt=ae;if(it!==0&&(K=ur),wt.bindFramebuffer(I.FRAMEBUFFER,K)&&at&&wt.drawBuffers(w,K),wt.viewport(z),wt.scissor(lt),wt.setScissorTest(rt),Et){const Dt=qt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,it)}else if(bt){const Dt=qt.get(w.texture),Qt=Z;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,it,Qt)}else if(w!==null&&it!==0){const Dt=qt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,it)}C=-1},this.readRenderTargetPixels=function(w,Z,it,at,K,Et,bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){wt.bindFramebuffer(I.FRAMEBUFFER,Tt);try{const Dt=w.texture,Qt=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-at&&it>=0&&it<=w.height-K&&I.readPixels(Z,it,at,K,le.convert(Qt),le.convert(ne),Et)}finally{const Dt=H!==null?qt.get(H).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,Z,it,at,K,Et,bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(Z>=0&&Z<=w.width-at&&it>=0&&it<=w.height-K){wt.bindFramebuffer(I.FRAMEBUFFER,Tt);const Dt=w.texture,Qt=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,Et.byteLength,I.STREAM_READ),I.readPixels(Z,it,at,K,le.convert(Qt),le.convert(ne),0);const Te=H!==null?qt.get(H).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Te);const Ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await vM(I,Ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Et),I.deleteBuffer(Zt),I.deleteSync(Ae),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Z=null,it=0){const at=Math.pow(2,-it),K=Math.floor(w.image.width*at),Et=Math.floor(w.image.height*at),bt=Z!==null?Z.x:0,Tt=Z!==null?Z.y:0;L.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,it,0,0,bt,Tt,K,Et),wt.unbindTexture()};const Au=I.createFramebuffer(),Tl=I.createFramebuffer();this.copyTextureToTexture=function(w,Z,it=null,at=null,K=0,Et=null){Et===null&&(K!==0?(vu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let bt,Tt,Dt,Qt,ne,Zt,Te,Ae,ke;const He=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(it!==null)bt=it.max.x-it.min.x,Tt=it.max.y-it.min.y,Dt=it.isBox3?it.max.z-it.min.z:1,Qt=it.min.x,ne=it.min.y,Zt=it.isBox3?it.min.z:0;else{const fn=Math.pow(2,-K);bt=Math.floor(He.width*fn),Tt=Math.floor(He.height*fn),w.isDataArrayTexture?Dt=He.depth:w.isData3DTexture?Dt=Math.floor(He.depth*fn):Dt=1,Qt=0,ne=0,Zt=0}at!==null?(Te=at.x,Ae=at.y,ke=at.z):(Te=0,Ae=0,ke=0);const me=le.convert(Z.format),Yt=le.convert(Z.type);let Ze;Z.isData3DTexture?(L.setTexture3D(Z,0),Ze=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(L.setTexture2DArray(Z,0),Ze=I.TEXTURE_2D_ARRAY):(L.setTexture2D(Z,0),Ze=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);const ye=I.getParameter(I.UNPACK_ROW_LENGTH),vn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),We=I.getParameter(I.UNPACK_SKIP_PIXELS),Ln=I.getParameter(I.UNPACK_SKIP_ROWS),ba=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,He.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,He.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);const Ge=w.isDataArrayTexture||w.isData3DTexture,an=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){const fn=qt.get(w),En=qt.get(Z),Mn=qt.get(fn.__renderTarget),Zr=qt.get(En.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Mn.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let Ki=0;Ki<Dt;Ki++)Ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,K,Zt+Ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qt.get(Z).__webglTexture,Et,ke+Ki)),I.blitFramebuffer(Qt,ne,bt,Tt,Te,Ae,bt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||qt.has(w)){const fn=qt.get(w),En=qt.get(Z);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Au),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tl);for(let Mn=0;Mn<Dt;Mn++)Ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,K,Zt+Mn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,K),an?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,Et,ke+Mn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,Et),K!==0?I.blitFramebuffer(Qt,ne,bt,Tt,Te,Ae,bt,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):an?I.copyTexSubImage3D(Ze,Et,Te,Ae,ke+Mn,Qt,ne,bt,Tt):I.copyTexSubImage2D(Ze,Et,Te,Ae,Qt,ne,bt,Tt);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else an?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Ze,Et,Te,Ae,ke,bt,Tt,Dt,me,Yt,He.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(Ze,Et,Te,Ae,ke,bt,Tt,Dt,me,He.data):I.texSubImage3D(Ze,Et,Te,Ae,ke,bt,Tt,Dt,me,Yt,He):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Et,Te,Ae,bt,Tt,me,Yt,He.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Et,Te,Ae,He.width,He.height,me,He.data):I.texSubImage2D(I.TEXTURE_2D,Et,Te,Ae,bt,Tt,me,Yt,He);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ln),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ba),Et===0&&Z.generateMipmaps&&I.generateMipmap(Ze),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,Z,it=null,at=null,K=0){return vu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Z,it,at,K)},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){G=0,P=0,H=null,wt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}const $s=[{id:"01",index:"01 / 12",title:"The island",tagline:"Your music at the top of the screen.",media:null,accent:"#FFB067",bullets:["Floating oval or Attached","Liquid Glass or Obsidian","6-hr Open-Meteo weather + timer + scratchpad"]},{id:"02",index:"02 / 12",title:"Lyrics, word by word",tagline:"Every word, right on time.",media:null,accent:"#FF5F8F",bullets:["Synced via LRCLIB","Enhanced LRC word timing","5 visual styles"]},{id:"03",index:"03 / 12",title:"Clock Player",tagline:"Play, pause and skip on a full-screen stage.",media:null,accent:"#9A6BFF",bullets:["Modern / Serif / Mono glass clocks","Tap cover for full-screen lyrics","Uses your Windows wallpaper"]},{id:"04",index:"04 / 12",title:"Turntable",tagline:"A record player beneath your desktop icons.",media:null,accent:"#38BDF8",bullets:["True Explorer wallpaper layer","Spinning vinyl + tonearm","Interactive dock grip"]},{id:"05",index:"05 / 12",title:"Aura",tagline:"Cover, player and lyrics, side by side.",media:null,accent:"#9A6BFF",bullets:["Album-extracted ambient palette","Synced lyrics column","Desktop or stage ready"]},{id:"06",index:"06 / 12",title:"Stars",tagline:"Lyrics drawn as constellations.",media:null,accent:"#60A5FA",bullets:["Connected starfield words","Travelling spark + newest-word ring","Capped crisp DPR"]},{id:"07",index:"07 / 12",title:"Sleeve",tagline:"The record slides out of its cover.",media:null,accent:"#FFB067",bullets:["Progress-driven vinyl slide","Minimalist album jacket","Sits quietly behind windows"]},{id:"08",index:"08 / 12",title:"Big Words",tagline:"Kinetic typography scaled to your screen.",media:null,accent:"#FF5F8F",bullets:["Viewport-fit active words","3 fading motion trails","Adjustable word scatter"]},{id:"09",index:"09 / 12",title:"Lens",tagline:"Each word comes into focus.",media:null,accent:"#A78BFA",bullets:["Optical motion trail stack","Subtle angular drift","Dark caption for upcoming word"]},{id:"10",index:"10 / 12",title:"Terminal",tagline:"Lyrics typed out, line by line.",media:null,accent:"#EF4444",bullets:["Fixed-edge monospace stream","Progressive character reveal","Signature red block cursor"]},{id:"11",index:"11 / 12",title:"Beat Glow",tagline:"Light round your screen, in time with the music.",media:null,accent:"#F43F5E",bullets:["4 native DWM patterns: Rim / Edges / Corners / Sides","WASAPI loopback audio-reactive","Peach-pink-violet Colour trail or album tint"]},{id:"12",index:"12 / 12",title:"Glass Lab & more",tagline:"And every update is free.",media:null,accent:"#8B5CF6",bullets:["Dark Aurora / Light Studio / Neon themes","6 optical refraction sliders","Michael keycap + edge sliders + diary"]}];class H2{constructor(){this.backdrop=null,this.modal=null,this.stage=null,this.badge=null,this.title=null,this.desc=null,this.bullets=null,this.prevBtn=null,this.nextBtn=null,this.closeBtn=null,this.videoEl=null,this.imgEl=null,this.canvasEl=null,this.currentIndex=0,this.windows=[],this.onClose=()=>{},this._onKeyDown=this._onKeyDown.bind(this),this._onBackdropClick=this._onBackdropClick.bind(this),this._onCloseClick=this._onCloseClick.bind(this),this._onPrevClick=this._onPrevClick.bind(this),this._onNextClick=this._onNextClick.bind(this),this._createElements()}_createElements(){this.backdrop=document.createElement("div"),this.backdrop.className="lightbox-backdrop",this.backdrop.setAttribute("aria-modal","true"),this.backdrop.setAttribute("role","dialog"),this.backdrop.setAttribute("aria-labelledby","lightbox-title"),this.modal=document.createElement("div"),this.modal.className="lightbox",this.modal.setAttribute("tabindex","-1"),this.badge=document.createElement("div"),this.badge.className="lightbox-badge",this.modal.appendChild(this.badge),this.stage=document.createElement("div"),this.stage.className="lightbox-stage",this.videoEl=document.createElement("video"),this.videoEl.playsInline=!0,this.videoEl.muted=!0,this.videoEl.style.display="none",this.imgEl=document.createElement("img"),this.imgEl.style.display="none",this.canvasEl=document.createElement("div"),this.canvasEl.className="lightbox-canvas-card",this.canvasEl.style.display="none",this.stage.appendChild(this.videoEl),this.stage.appendChild(this.imgEl),this.stage.appendChild(this.canvasEl),this.modal.appendChild(this.stage),this.caption=document.createElement("div"),this.caption.className="lightbox-caption",this.title=document.createElement("h2"),this.title.id="lightbox-title",this.desc=document.createElement("p"),this.bullets=document.createElement("ul"),this.bullets.className="lightbox-bullets",this.caption.appendChild(this.title),this.caption.appendChild(this.desc),this.caption.appendChild(this.bullets),this.modal.appendChild(this.caption),this.nav=document.createElement("div"),this.nav.className="lightbox-nav",this.prevBtn=document.createElement("button"),this.prevBtn.type="button",this.prevBtn.setAttribute("aria-label","Previous window"),this.prevBtn.textContent="‹",this.nextBtn=document.createElement("button"),this.nextBtn.type="button",this.nextBtn.setAttribute("aria-label","Next window"),this.nextBtn.textContent="›",this.nav.appendChild(this.prevBtn),this.nav.appendChild(this.nextBtn),this.modal.appendChild(this.nav),this.closeBtn=document.createElement("button"),this.closeBtn.type="button",this.closeBtn.setAttribute("aria-label","Close"),this.closeBtn.textContent="✕",this.closeBtn.className="lightbox-close",this.modal.appendChild(this.closeBtn),this.backdrop.appendChild(this.modal),document.body.appendChild(this.backdrop),this.closeBtn.addEventListener("click",this._onCloseClick),this.prevBtn.addEventListener("click",this._onPrevClick),this.nextBtn.addEventListener("click",this._onNextClick),this.backdrop.addEventListener("click",this._onBackdropClick)}open(e,i){this.windows=i,this.currentIndex=e,this._render(e),this.backdrop.classList.add("open"),document.addEventListener("keydown",this._onKeyDown),this.modal.focus(),this._playMedia()}close(){this.backdrop.classList.remove("open"),document.removeEventListener("keydown",this._onKeyDown),this._pauseMedia(),this.onClose()}_render(e){const i=this.windows[e];this.badge.textContent=i.index,this.title.textContent=i.title,this.desc.textContent=i.tagline,this.bullets.innerHTML="",i.bullets.forEach(l=>{const u=document.createElement("li");u.textContent=l,this.bullets.appendChild(u)}),this.videoEl.style.display="none",this.imgEl.style.display="none",this.canvasEl.style.display="none";const s=i.media;s?s.toLowerCase().endsWith(".mp4")?(this.videoEl.src=s,this.videoEl.style.display="block"):(this.imgEl.src=s,this.imgEl.alt=i.title,this.imgEl.style.display="block"):(this._renderCanvasCard(i),this.canvasEl.style.display="flex"),this.prevBtn.disabled=e===0,this.nextBtn.disabled=e===this.windows.length-1}_renderCanvasCard(e){this.canvasEl.innerHTML="",this.canvasEl.style.cssText="display:flex;flex-direction:column;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#0d0d12;border:1px solid rgba(255,255,255,0.12);";const i=document.createElement("div");i.style.cssText="height:32px;background:rgba(255,255,255,0.05);border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;padding:0 12px;font-size:11px;color:rgba(255,255,255,0.7);font-family:'SF Mono',ui-monospace,monospace;letter-spacing:0.06em;";const s=document.createElement("div");s.style.cssText=`width:7px;height:7px;border-radius:50%;background:${e.accent||"#9A6BFF"};margin-right:8px;box-shadow:0 0 8px ${e.accent||"#9A6BFF"};`,i.appendChild(s);const l=document.createElement("span");l.textContent=`${e.index}  ·  ${e.title.toUpperCase()}`,i.appendChild(l),this.canvasEl.appendChild(i);const u=document.createElement("div");u.style.cssText="flex:1;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;padding:16px;",u.innerHTML=this._getWindowVisualHTML(e),this.canvasEl.appendChild(u)}_getWindowVisualHTML(e){const i=(e.title||"").toLowerCase();return i.includes("island")&&!i.includes("util")?`
        <svg width="100%" height="100%" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="islGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFB067"/>
              <stop offset="50%" stop-color="#FF5F8F"/>
              <stop offset="100%" stop-color="#9A6BFF"/>
            </linearGradient>
            <filter id="islGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
          </defs>
          <rect x="20" y="45" width="320" height="90" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <circle cx="65" cy="90" r="26" fill="url(#islGrad)"/>
          <circle cx="65" cy="90" r="18" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.6"/>
          <text x="105" y="82" fill="#F5F5F7" font-family="system-ui, sans-serif" font-size="14" font-weight="600">Low Sun</text>
          <text x="105" y="100" fill="#A1A1A6" font-family="system-ui, sans-serif" font-size="11">Aftertone Ensemble</text>
          <g transform="translate(235, 78)">
            <rect x="0" y="4" width="3" height="16" fill="#9A6BFF" rx="1.5"/>
            <rect x="6" y="0" width="3" height="24" fill="#FF5F8F" rx="1.5"/>
            <rect x="12" y="8" width="3" height="12" fill="#FFB067" rx="1.5"/>
            <rect x="18" y="2" width="3" height="20" fill="#9A6BFF" rx="1.5"/>
          </g>
          <circle cx="285" cy="90" r="14" fill="rgba(255,255,255,0.12)"/>
          <polygon points="282,85 291,90 282,95" fill="#fff"/>
        </svg>`:i.includes("lyric")||i.includes("word")?`
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;">
          <div style="font-size:12px;color:#5a5a60;letter-spacing:0.04em;">Time moves slow</div>
          <div style="font-size:22px;font-weight:700;background:linear-gradient(90deg,#FFB067,#FF5F8F,#9A6BFF);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 20px rgba(255,95,143,0.3);">Under the low sun</div>
          <div style="font-size:12px;color:#5a5a60;letter-spacing:0.04em;">Fields of gold stretch far</div>
        </div>`:i.includes("clock")?`
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <div style="font-size:36px;font-weight:700;letter-spacing:-0.03em;color:#F5F5F7;font-family:ui-monospace,monospace;">10:42</div>
          <div style="font-size:12px;color:#A1A1A6;">Saturday, November 22</div>
          <div style="margin-top:12px;padding:6px 14px;border-radius:9999px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);font-size:11px;color:#F5F5F7;display:flex;align-items:center;gap:6px;">
            <span style="width:6px;height:6px;border-radius:50%;background:#22c55e;"></span>
            <span>Low Sun · Aftertone</span>
          </div>
        </div>`:i.includes("turntable")?`
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="80" fill="#141418" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
          <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
          <circle cx="90" cy="90" r="58" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <circle cx="90" cy="90" r="46" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <circle cx="90" cy="90" r="30" fill="url(#islGrad)"/>
          <circle cx="90" cy="90" r="6" fill="#0d0d12"/>
          <line x1="30" y1="30" x2="80" y2="82" stroke="rgba(255,255,255,0.7)" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="30" cy="30" r="8" fill="rgba(255,255,255,0.3)"/>
        </svg>`:i.includes("beat glow")?`
        <div style="position:relative;width:240px;height:140px;border-radius:14px;background:#0d0a14;border:2px solid transparent;background-clip:padding-box;box-shadow:0 0 24px rgba(255,95,143,0.4),inset 0 0 20px rgba(154,107,255,0.2);display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;inset:-3px;border-radius:16px;background:linear-gradient(90deg,#FFB067,#FF5F8F,#9A6BFF);z-index:-1;filter:blur(4px);opacity:0.85;"></div>
          <span style="font-size:12px;color:rgba(255,255,255,0.8);font-family:ui-monospace,monospace;">DWM PERIMETER · BEAT GLOW</span>
        </div>`:i.includes("terminal")?`
        <div style="background:#08080c;padding:16px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);font-family:ui-monospace,monospace;font-size:12px;color:#a0a0a8;width:280px;">
          <div style="color:#5a5a60;margin-bottom:6px;">// synched lyrics stream</div>
          <div style="color:#F5F5F7;">$ aftertone --lyrics-stream</div>
          <div style="color:#22c55e;margin-top:6px;">[01:24.35] under the low sun <span style="display:inline-block;width:7px;height:13px;background:#EF4444;vertical-align:middle;animation:pulse 1s infinite;"></span></div>
        </div>`:`
      <div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;">
        <div style="width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);display:flex;align-items:center;justify-content:center;color:${e.accent||"#9A6BFF"};">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="9"/>
            <polygon points="10,8 16,12 10,16" fill="currentColor"/>
          </svg>
        </div>
        <div style="font-size:16px;font-weight:600;color:#F5F5F7;">${e.title}</div>
        <div style="font-size:12px;color:#A1A1A6;max-width:260px;">${e.tagline}</div>
      </div>`}_playMedia(){this.videoEl&&this.videoEl.style.display!=="none"&&this.videoEl.play().catch(()=>{})}_pauseMedia(){this.videoEl&&this.videoEl.pause()}_onKeyDown(e){if(e.key==="Escape"){this.close();return}e.key==="ArrowLeft"&&this._prev(),e.key==="ArrowRight"&&this._next()}_prev(){this.currentIndex>0&&this.open(this.currentIndex-1,this.windows)}_next(){this.currentIndex<this.windows.length-1&&this.open(this.currentIndex+1,this.windows)}_onCloseClick(){this.close()}_onPrevClick(){this._prev()}_onNextClick(){this._next()}_onBackdropClick(e){e.target===this.backdrop&&this.close()}}class G2{constructor(){this.container=null,this.camera=null,this.renderer=null,this.scene=null,this.shaderMaterial=null,this.skyMesh=null,this.windows=[],this.windowMeshes=[],this.raycaster=new n1,this.mouse=new Ie(-1,-1),this.hoverIndex=null,this.lightbox=new H2,this.lightbox.onClose=()=>{this._resetHover()},this.scrollY=0,this.targetScrollY=0,this.trackHeight=0,this.cameraTargetY=0,this.lerp=.08,this.time=0,this.frameId=null,this.paused=!1,this._init()}_init(){this._buildDOM(),this._createRenderer(),this._createScene(),this._createWindows(),this._bindEvents(),this._observeTrack(),this._animate()}_buildDOM(){this.container=document.querySelector(".sky-viewport"),this.container||(this.container=document.createElement("div"),this.container.className="sky-viewport",document.body.appendChild(this.container));let e=document.getElementById("sky-canvas");if(e||(e=document.createElement("canvas"),e.id="sky-canvas",this.container.appendChild(e)),!document.getElementById("sky-track")){const i=document.createElement("div");i.className="sky-track",i.id="sky-track",document.body.appendChild(i)}}_createRenderer(){const e=document.getElementById("sky-canvas");this.renderer=new I2({canvas:e,antialias:!0,alpha:!0});const i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0)}_createScene(){this.scene=new XM,this.camera=new vi(45,window.innerWidth/window.innerHeight,.1,2e3),this.camera.position.set(0,0,600),this.camera.lookAt(0,0,0)}_createSky(){const e=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,i=`
      varying vec2 vUv;
      uniform float uTime;

      // Simple fBm noise
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fBm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.0;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        // Daylight gradient: #7baad8 -> #b9d5ee -> #eef2f6 (top to bottom)
        vec3 top = vec3(0.482, 0.667, 0.847);
        vec3 mid = vec3(0.725, 0.835, 0.933);
        vec3 bottom = vec3(0.937, 0.949, 0.969);
        vec3 color = mix(mix(top, mid, uv.y * 1.4), mid, smoothstep(0.5, 0.9, uv.y));
        color = mix(color, bottom, smoothstep(0.75, 1.0, uv.y));

        // Slow drifting fBm clouds
        vec2 q = uv * 1.6;
        q.x += uTime * 0.05;
        float clouds = fBm(q * 3.0);
        clouds = pow(clouds, 3.0);
        vec3 cloudColor = vec3(1.0, 1.0, 1.0);
        color = mix(color, cloudColor, clouds * 0.5);

        gl_FragColor = vec4(color, 1.0);
      }
    `;this.shaderMaterial=new Ma({vertexShader:e,fragmentShader:i,uniforms:{uTime:{value:0}}});const s=new ro(2e3,2e3);this.skyMesh=new Di(s,this.shaderMaterial),this.skyMesh.position.z=-400,this.scene.add(this.skyMesh)}_createWindows(){const e=new ol,i=$s.length;$s.forEach((s,l)=>{const u=l/Math.max(i-1,1),h=(l%2===0?-1:1)*(260+Math.sin(u*Math.PI)*70),p=-360-u*2e3,g=70+Math.sin(u*Math.PI)*50,_=this._makeWindowMesh(s,h,p,g);_.userData={index:l,w:s,yBase:p},_.visible=!1,_.material&&(_.material.opacity=0),e.add(_),this.windowMeshes.push(_)}),this.scene.add(e)}_makeWindowMesh(e,i,s,l){const h=new ro(260,160),p=this._loadWindowTexture(e),g=new Up({map:p,transparent:!0}),_=new Di(h,g);return _.position.set(i,s,l),_.lookAt(0,s,600),_.rotation.z=(e.id%2===0?1:-1)*.035,_}_loadWindowTexture(e){const i=e.media;if(i&&i.trim().length>0){const l=new $M;let u=null;try{u=l.load(i,void 0,void 0,d=>{console.warn(`Aftertone: media failed for ${e.title}`,i,d),u=this._canvasTexture(e)})}catch{u=this._canvasTexture(e)}return u||this._canvasTexture(e)}return this._canvasTexture(e)}_canvasTexture(e){const l=document.createElement("canvas");l.width=780,l.height=480;const u=l.getContext("2d"),d=28;u.beginPath(),u.moveTo(d,0),u.lineTo(780-d,0),u.quadraticCurveTo(780,0,780,d),u.lineTo(780,480-d),u.quadraticCurveTo(780,480,780-d,480),u.lineTo(d,480),u.quadraticCurveTo(0,480,0,480-d),u.lineTo(0,d),u.quadraticCurveTo(0,0,d,0),u.closePath(),u.clip();const h=u.createLinearGradient(0,0,780,480);h.addColorStop(0,"#12121b"),h.addColorStop(.6,"#09090e"),h.addColorStop(1,"#050508"),u.fillStyle=h,u.fillRect(0,0,780,480);const p=u.createRadialGradient(780*.8,480*.2,10,780*.8,480*.2,780*.6);p.addColorStop(0,(e.accent||"#9A6BFF")+"33"),p.addColorStop(1,"transparent"),u.fillStyle=p,u.fillRect(0,0,780,480),u.fillStyle="rgba(255, 255, 255, 0.06)",u.fillRect(0,0,780,64),u.fillStyle="rgba(255, 255, 255, 0.12)",u.fillRect(0,64,780,1.5),u.fillStyle=e.accent||"#9A6BFF",u.shadowColor=e.accent||"#9A6BFF",u.shadowBlur=14,u.beginPath(),u.arc(36,32,8,0,Math.PI*2),u.fill(),u.shadowBlur=0,u.fillStyle="rgba(255, 255, 255, 0.85)",u.font='600 20px "SF Mono", ui-monospace, monospace',u.fillText(e.index,62,39),u.fillStyle="rgba(255, 255, 255, 0.4)",u.font="500 17px system-ui, sans-serif",u.textAlign="right",u.fillText("Aftertone v2.7.0",744,38),u.textAlign="left",u.fillStyle="#FFFFFF",u.font="700 38px system-ui, sans-serif",u.fillText(e.title,40,140),u.fillStyle="#A1A1A6",u.font="500 22px system-ui, sans-serif",u.fillText(e.tagline,40,185);let g=245;u.font="500 19px system-ui, sans-serif",e.bullets.forEach(E=>{u.fillStyle=e.accent||"#9A6BFF",u.beginPath(),u.arc(46,g-6,4.5,0,Math.PI*2),u.fill(),u.fillStyle="#E5E5EA",u.fillText(E,66,g),g+=38});const _=660,m=370;u.save(),u.beginPath(),u.arc(_,m,42,0,Math.PI*2),u.fillStyle="rgba(255, 255, 255, 0.05)",u.fill(),u.strokeStyle="rgba(255, 255, 255, 0.15)",u.lineWidth=2,u.stroke(),u.beginPath(),u.arc(_,m,16,0,Math.PI*2),u.fillStyle=e.accent||"#9A6BFF",u.fill(),u.restore(),u.strokeStyle="rgba(255, 255, 255, 0.22)",u.lineWidth=3,u.beginPath(),u.moveTo(d,1.5),u.lineTo(780-d,1.5),u.stroke();const x=new WM(l);return x.minFilter=_i,x.magFilter=_i,x.needsUpdate=!0,x}_bindEvents(){window.addEventListener("resize",this._onResize.bind(this),{passive:!0}),window.addEventListener("scroll",this._onScroll.bind(this),{passive:!0}),window.addEventListener("pointermove",this._onPointerMove.bind(this),{passive:!0});const e=document.getElementById("sky-canvas");e&&e.addEventListener("click",()=>{this.raycaster.setFromCamera(this.mouse,this.camera);const i=this.raycaster.intersectObjects(this.windowMeshes);if(i.length>0){const s=i[0].object.userData.index;typeof s=="number"&&this.lightbox.open(s,$s)}}),document.addEventListener("click",i=>{const s=i.target.closest("[data-jump]");if(!s)return;i.preventDefault();const l=Number(s.dataset.jump);Number.isNaN(l)||this._jumpToWindow(l)})}_onResize(){const e=window.innerWidth,i=window.innerHeight;this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2))}_onScroll(){var i;this.targetScrollY=window.scrollY,this.trackHeight=((i=document.getElementById("sky-track"))==null?void 0:i.clientHeight)||window.innerHeight*7;const e=document.querySelector(".end-card");if(e){const s=this.targetScrollY>this.trackHeight-window.innerHeight*1.5;e.classList.toggle("visible",s)}}_onPointerMove(e){this.mouse.x=e.clientX/window.innerWidth*2-1,this.mouse.y=-(e.clientY/window.innerHeight)*2+1}_observeTrack(){const e=document.getElementById("sky-track");if(!e)return;new IntersectionObserver(s=>{for(const l of s)this.paused=!l.isIntersecting},{threshold:0}).observe(e)}_jumpToWindow(e){if(e<0||e>=this.windowMeshes.length)return;const i=document.getElementById("sky-track");if(i){const s=i.offsetHeight-window.innerHeight,l=e/(this.windowMeshes.length-1)*s*.94+.03*s;window.scrollTo({top:l,behavior:"smooth"})}}_resetHover(){this.hoverIndex!==null&&(this.windowMeshes[this.hoverIndex].scale.set(1,1,1),document.body.style.cursor="default",this.hoverIndex=null)}_animate(){if(this.frameId=requestAnimationFrame(()=>this._animate()),this.paused)return;this.time+=.016,this.shaderMaterial&&(this.shaderMaterial.uniforms.uTime.value=this.time),this.scrollY+=(this.targetScrollY-this.scrollY)*this.lerp;const e=this.scrollY/Math.max(this.trackHeight-window.innerHeight,1),i=Math.max(0,Math.min(1,e)),s=-i*2360;this.camera.position.y=Ur.lerp(this.camera.position.y,s+this.cameraTargetY*.1,this.lerp),this.cameraTargetY=Ur.lerp(this.cameraTargetY,0,this.lerp);const l=i>.03&&i<.98,u=l?Ur.clamp((i-.03)*15,0,1):0;this.windowMeshes.forEach((h,p)=>{if(h.visible=l,h.material&&(h.material.opacity=u),!l)return;h.userData.w;const g=Math.sin(this.time*1.2+p)*6;h.position.y=h.userData.yBase!==void 0?h.userData.yBase+g:h.position.y+0,h.userData.yBase===void 0&&(h.userData.yBase=h.position.y-g);const _=(this.mouse.x-0)*.02,m=(this.mouse.y-0)*.02;h.rotation.x=m*.15,h.rotation.y=_*.15;const E=this.hoverIndex===p?1.06:1;h.scale.x=Ur.lerp(h.scale.x,E,.1),h.scale.y=Ur.lerp(h.scale.y,E,.1)}),this.raycaster.setFromCamera(this.mouse,this.camera);const d=this.raycaster.intersectObjects(this.windowMeshes);if(d.length>0){const h=d[0].object,p=h.userData.index;this.hoverIndex!==p&&(this.hoverIndex!==null&&this.windowMeshes[this.hoverIndex].scale.set(1,1,1),this.hoverIndex=p,document.body.style.cursor="pointer"),h.scale.x=Ur.lerp(h.scale.x,1.06,.15),h.scale.y=Ur.lerp(h.scale.y,1.06,.15)}else this.hoverIndex!==null&&(document.body.style.cursor="default");this.renderer.render(this.scene,this.camera)}dispose(){var e,i,s;this.frameId&&cancelAnimationFrame(this.frameId),this.renderer.dispose(),(e=this.lightbox.backdrop)==null||e.remove(),(i=this.container)==null||i.remove(),(s=document.getElementById("sky-track"))==null||s.remove()}}const Xi=358,V2="/assets/frames",k2=4,I_=10,X2=4,q2=.12,Y2=5e-4,H_=1.5;class W2{constructor({canvasId:e="laptop-scrub-canvas",trackId:i="sky-track",onFrameChange:s}={}){this.canvas=null,this.ctx=null,this.dpr=Math.min(window.devicePixelRatio||1,H_),this.trackElement=null,this.targetProgress=0,this.currentProgress=0,this.targetFrame=0,this.currentFrame=0,this.lastDrawnFrame=-1,this.dirty=!1,this.rafId=null,this.frameBitmaps=new Map,this.activeBitmap=null,this.decoded=new Set,this.decoding=new Set,this.idle=!0,this.onFrameChange=s||(()=>{}),this._init(e,i)}_init(e,i){if(this.canvas=document.getElementById(e),!this.canvas){console.error(`[hero-scrub] #${e} not found in DOM`);return}this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.trackElement=document.getElementById(i),this._resize(),window.addEventListener("resize",()=>this._resize()),this.trackElement&&window.addEventListener("scroll",this._onScroll.bind(this),{passive:!0}),this.currentProgress=0,this.targetProgress=0,this.currentFrame=0,this.targetFrame=0,this.lastDrawnFrame=-1,this._decodeBitmap(0).then(u=>{if(u){this.frameBitmaps.set(0,u),this.decoded.add(0),this.activeBitmap=u,this.dirty=!0;const d=this.canvas.width,h=this.canvas.height;console.log(`[hero-scrub] frame 1 ready (${d} x ${h})`),this.drawFrame(0),this.lastDrawnFrame=0}}).catch(u=>{console.warn("[hero-scrub] frame 0 decode error:",u)}).finally(()=>{if(typeof window.__dismissPreloader=="function")window.__dismissPreloader();else{const u=document.getElementById("preloader");u&&(u.classList.add("dismissed"),u.style.display="none",u.style.pointerEvents="none",u.parentNode&&u.remove())}this._startLoop()});const s=[],l=[];for(let u=1;u<Xi;u++)u%X2===0?s.push(u):l.push(u);this._decodeBatch(s).then(()=>this._decodeBatch(l))}_resize(){if(!this.canvas)return;const e=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,H_),this.canvas.width=Math.round(e.width*this.dpr),this.canvas.height=Math.round(e.height*this.dpr),this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0),this.dirty=!0}_framePath(e){const i=String(e+1).padStart(k2,"0");return`${V2}/frame_${i}.webp`}async _decodeBitmap(e){if(this.decoded.has(e)||this.decoding.has(e))return null;this.decoding.add(e);try{const i=await fetch(this._framePath(e));if(!i.ok)throw new Error(`HTTP ${i.status} for ${this._framePath(e)}`);const s=await i.blob(),l=await createImageBitmap(s);return this.decoding.delete(e),l}catch(i){return this.decoding.delete(e),e===0&&console.warn(`[hero-scrub] decode error: ${this._framePath(e)}`,i.message),null}}async _decodeBatch(e){for(let i=0;i<e.length;i+=I_){const s=e.slice(i,i+I_);(await Promise.all(s.map(u=>this._decodeBitmap(u)))).forEach((u,d)=>{if(u){const h=s[d];this.frameBitmaps.set(h,u),this.decoded.add(h)}})}}_onScroll(){if(!this.trackElement)return;const e=Math.max(1,this.trackElement.offsetHeight-window.innerHeight),i=this.trackElement.getBoundingClientRect(),s=Math.min(1,Math.max(0,-i.top/e));this.setProgress(s);const l=document.querySelector(".sky-hero-overlay");if(l)if(s<=.002)l.style.opacity="1",l.style.transform="translateY(0)",l.style.pointerEvents="auto",l.style.visibility="visible";else if(s<.07){const d=Math.max(0,1-s*15);l.style.opacity=String(d.toFixed(2)),l.style.transform=`translateY(${-s*80}px)`,l.style.pointerEvents=d<.2?"none":"auto",l.style.visibility="visible"}else l.style.opacity="0",l.style.pointerEvents="none",l.style.visibility="hidden";const u=document.getElementById("sky-hud");if(u)if(s>.02&&s<.98){u.classList.add("visible");const d=Math.min(11,Math.max(0,Math.floor((s-.02)/.94*12)));typeof window.updateSkyHUD=="function"&&window.updateSkyHUD(d)}else u.classList.remove("visible")}setProgress(e){this.targetProgress=Math.max(0,Math.min(1,e)),this.targetFrame=Math.round(this.targetProgress*(Xi-1)),this.dirty=!0,this.idle&&this._startLoop()}jumpToFrame(e){this.targetFrame=Math.max(0,Math.min(Xi-1,e)),this.targetProgress=this.targetFrame/(Xi-1),this.dirty=!0,this.idle&&this._startLoop()}_maybeDraw(){if(!this.dirty||!this.activeBitmap)return;const e=Math.round(this.currentProgress*(Xi-1));if(e!==this.lastDrawnFrame){const i=this.frameBitmaps.get(e);i&&(this.activeBitmap=i,this.drawFrame(e),this.lastDrawnFrame=e)}this.dirty=!1}drawFrame(e){if(!this.canvas||!this.ctx||!this.activeBitmap)return;e<0&&(e=0),e>=Xi&&(e=Xi-1);const i=this.canvas.width/this.dpr,s=this.canvas.height/this.dpr;this.activeBitmap.width/this.activeBitmap.height;const l=Math.max(i/this.activeBitmap.width,s/this.activeBitmap.height)*1.06,u=this.activeBitmap.width*l,d=this.activeBitmap.height*l,h=(i-u)/2,p=(s-d)/2;this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.ctx.drawImage(this.activeBitmap,h,p,u,d),this.currentFrame=e,this.onFrameChange(e,Xi)}_startLoop(){this.rafId||(this.idle=!1,this._tick())}_tick(){const e=this.targetProgress-this.currentProgress;if(Math.abs(e)>Y2){this.currentProgress+=e*q2;const i=Math.round(this.currentProgress*(Xi-1));i!==this.currentFrame&&(this.currentFrame=i,this.dirty=!0),this._maybeDraw(),this.rafId=requestAnimationFrame(()=>this._tick())}else{this.currentProgress=this.targetProgress;const i=Math.round(this.currentProgress*(Xi-1));i!==this.currentFrame&&(this.currentFrame=i,this.dirty=!0),this._maybeDraw(),this.idle=!0,this.rafId=null}}start(){this.rafId||this._startLoop()}stop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.idle=!0}destroy(){this.stop(),this.canvas&&this.ctx&&this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),window.removeEventListener("scroll",this._onScroll.bind(this)),window.removeEventListener("resize",this._resize.bind(this)),this.frameBitmaps.forEach(e=>e.close()),this.frameBitmaps.clear()}}class j2{constructor(){this.edgeVolume=null,this.edgeBrightness=null,this._init()}_init(){this._wireIsland(),this._wireBeatGlow(),this._wireClock(),this._wireLyrics(),this._wireDesktop(),this._wireGlassLab(),this._wireEdge(),this._wireDiary(),this._wireVideoObserver()}_wireIsland(){const e=document.getElementById("card-island");if(!e)return;const i=e.querySelector('[data-island-action="expand"]'),s=e.querySelector("[data-island-tray]");if(!i||!s)return;let l=!1;i.addEventListener("click",()=>{l=!l,s.setAttribute("data-open",l),i.textContent=l?"Collapse":"Peek"})}_wireBeatGlow(){const e=document.getElementById("card-beatglow");if(!e)return;const i=e.querySelector(".beatglow-stage"),s=e.querySelectorAll("[data-beatglow-mode]"),l=u=>{if(s.forEach(h=>{h.setAttribute("aria-pressed",h.dataset.beatglowMode===u)}),!i)return;let d="";u==="Edges"?d=`
          <line x1="28" y1="24" x2="172" y2="24" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <line x1="28" y1="196" x2="172" y2="196" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`:u==="Corners"?d=`
          <path d="M 24 48 L 24 24 L 48 24" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 152 24 L 176 24 L 176 48" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 24 172 L 24 196 L 48 196" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <path d="M 152 196 L 176 196 L 176 172" fill="none" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`:u==="Sides"?d=`
          <line x1="24" y1="28" x2="24" y2="192" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />
          <line x1="176" y1="28" x2="176" y2="192" stroke="url(#glowGrad)" stroke-width="4" stroke-linecap="round" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />`:d='<rect id="beatRim" x="24" y="24" width="152" height="172" rx="6" fill="none" stroke="url(#glowGrad)" stroke-width="3" filter="url(#rimGlow)" style="animation: beatPulse 2.5s ease-in-out infinite;" />',i.innerHTML=`
        <svg width="100%" height="100%" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFB067" />
              <stop offset="50%" stop-color="#FF5F8F" />
              <stop offset="100%" stop-color="#9A6BFF" />
            </linearGradient>
            <filter id="rimGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <rect x="8" y="8" width="184" height="204" rx="14" fill="#111113" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
          <rect x="16" y="16" width="168" height="188" rx="10" fill="#0b0b10" />
          ${d}
        </svg>
        <style>
          @keyframes beatPulse { 0%,100%{opacity:0.85;stroke-width:3;} 50%{opacity:1;stroke-width:5;} }
        </style>`};s.forEach(u=>{u.addEventListener("click",()=>{const d=u.dataset.beatglowMode;d&&l(d)})}),l("Rim")}_wireClock(){const e=document.getElementById("card-clock");if(!e)return;const i=e.querySelectorAll("[data-clock-font]"),s=l=>{i.forEach(h=>h.setAttribute("aria-pressed",h.dataset.clockFont===l));const u=document.getElementById("clockTime"),d=document.getElementById("clockDate");u&&(l==="Serif"?(u.style.fontFamily="'Instrument Serif', Georgia, 'Times New Roman', serif",u.style.fontStyle="italic",u.style.letterSpacing="0.04em",u.setAttribute("font-size","38"),d&&(d.style.fontFamily="Georgia, serif")):l==="Mono"?(u.style.fontFamily="'SF Mono', Consolas, 'Cascadia Code', monospace",u.style.fontStyle="normal",u.style.letterSpacing="0.08em",u.setAttribute("font-size","32"),d&&(d.style.fontFamily="monospace")):(u.style.fontFamily="system-ui, -apple-system, sans-serif",u.style.fontStyle="normal",u.style.letterSpacing="0.02em",u.setAttribute("font-size","34"),d&&(d.style.fontFamily="var(--font-sans)")))};i.forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.clockFont;u&&s(u)})}),s("Modern")}_wireDesktop(){const e=document.getElementById("card-desktop");if(!e)return;const i=e.querySelector(".desktop-stage, [data-desktop-stage]"),s=e.querySelectorAll("[data-desktop-tab]"),l=u=>{s.forEach(d=>d.setAttribute("aria-pressed",d.dataset.desktopTab===u)),i&&(u==="sleeve"?i.innerHTML=`
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <rect width="300" height="220" fill="#ffffff" />
            <!-- Sliding vinyl disc (drawn behind jacket right-edge) -->
            <g transform="translate(195, 105)">
              <circle cx="0" cy="0" r="54" fill="#111113" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
              <circle cx="0" cy="0" r="44" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
              <circle cx="0" cy="0" r="34" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
              <circle cx="0" cy="0" r="18" fill="#FF5F8F"/>
              <circle cx="0" cy="0" r="4" fill="#111113"/>
            </g>
            <!-- Album jacket (drawn on top of the sliding disc, so 'Low Sun' is never clipped) -->
            <rect x="24" y="40" width="130" height="130" rx="8" fill="#141418" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
            <rect x="36" y="52" width="106" height="106" rx="4" fill="linear-gradient(135deg, #FFB067, #9A6BFF)" opacity="0.3"/>
            <circle cx="89" cy="105" r="28" fill="#FFB067" opacity="0.4"/>
            <text x="89" y="110" fill="#F5F5F7" font-family="var(--font-sans)" font-size="14" font-weight="700" text-anchor="middle">Low Sun</text>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Sleeve: vinyl slides smoothly from cover</text>
          </svg>`:u==="aura"?i.innerHTML=`
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="auraGlowGrad" cx="35%" cy="50%" r="60%">
                <stop offset="0%" stop-color="#9A6BFF" stop-opacity="0.6"/>
                <stop offset="60%" stop-color="#FF5F8F" stop-opacity="0.25"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="300" height="220" fill="#ffffff" />
            <!-- Ambient aura glow -->
            <circle cx="95" cy="110" r="85" fill="url(#auraGlowGrad)"/>
            <!-- Cover -->
            <rect x="50" y="65" width="90" height="90" rx="8" fill="#111113" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
            <circle cx="95" cy="110" r="22" fill="#FFB067"/>
            <!-- Synced lyric column -->
            <text x="160" y="90" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Time moves slow</text>
            <text x="160" y="112" fill="#111113" font-family="var(--font-sans)" font-size="13" font-weight="700">Under the low sun</text>
            <text x="160" y="132" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Fields of gold stretch</text>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Aura: cover, player and lyrics side by side</text>
          </svg>`:i.innerHTML=`
          <svg width="100%" height="100%" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#efefec" />
              </linearGradient>
              <radialGradient id="vinylGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#111113" />
                <stop offset="100%" stop-color="#0b0b10" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="300" height="220" fill="url(#deskGrad)" />
            <rect x="20" y="20" width="24" height="24" rx="4" fill="#111113" />
            <rect x="20" y="52" width="24" height="24" rx="4" fill="#111113" opacity="0.6" />
            <rect x="52" y="20" width="24" height="24" rx="4" fill="#111113" />
            <g transform="translate(180, 110)">
              <circle cx="0" cy="0" r="52" fill="url(#vinylGrad)" />
              <circle cx="0" cy="0" r="42" fill="none" stroke="#111113" stroke-width="2" opacity="0.3" />
              <circle cx="0" cy="0" r="18" fill="#FF5F8F" />
              <circle cx="0" cy="0" r="4" fill="#ffffff" />
              <line x1="-50" y1="-50" x2="-10" y2="2" stroke="#111113" stroke-width="2.5" stroke-linecap="round" />
              <circle cx="-50" cy="-50" r="4" fill="#111113" />
            </g>
            <text x="20" y="198" fill="#5a5a60" font-family="var(--font-sans)" font-size="12">Turntable: record player beneath desktop icons</text>
          </svg>`)};s.forEach(u=>{u.addEventListener("click",()=>{l(u.dataset.desktopTab)})}),l("turntable")}_wireLyrics(){const e=document.getElementById("card-lyrics");if(!e)return;const i=e.querySelector(".lyrics-stage"),s=e.querySelectorAll(".bento-controls .bento-pill"),l=u=>{s.forEach(d=>d.setAttribute("aria-pressed",d.textContent.trim()===u)),i&&(u==="Terminal"?i.innerHTML=`
          <div style="background:#08080c;width:100%;height:100%;padding:24px 20px;font-family:var(--font-mono);font-size:12px;color:#a0a0a8;display:flex;flex-direction:column;justify-content:center;">
            <div style="color:#5a5a60;margin-bottom:6px;">// synched lyrics stream</div>
            <div style="color:#F5F5F7;">$ aftertone --lyrics-stream</div>
            <div style="color:#22c55e;margin-top:8px;">[01:24.35] under the low sun <span style="display:inline-block;width:7px;height:14px;background:#EF4444;vertical-align:middle;animation:pulse 1s infinite;"></span></div>
          </div>`:u==="Big Words"?i.innerHTML=`
          <div style="background:linear-gradient(180deg,#0b0b10,#111113);width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;">
            <div style="font-size:11px;color:#5a5a60;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;">Kinetic LRC</div>
            <div style="font-size:32px;font-weight:800;letter-spacing:-0.03em;color:#F5F5F7;line-height:1.1;text-shadow:0 0 30px rgba(255,176,103,0.3);">LOW SUN</div>
            <div style="font-size:13px;color:#A1A1A6;margin-top:8px;">Trailing motion trail sync</div>
          </div>`:u==="Stars"?i.innerHTML=`
          <svg width="100%" height="100%" viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice">
            <rect width="260" height="220" fill="#08080f"/>
            <circle cx="50" cy="110" r="3" fill="#60A5FA"/>
            <circle cx="130" cy="80" r="5" fill="#fff" filter="drop-shadow(0 0 6px #60A5FA)"/>
            <circle cx="210" cy="120" r="3" fill="#60A5FA"/>
            <line x1="50" y1="110" x2="130" y2="80" stroke="rgba(96,165,250,0.4)" stroke-width="1.5" stroke-dasharray="3 3"/>
            <line x1="130" y1="80" x2="210" y2="120" stroke="rgba(96,165,250,0.4)" stroke-width="1.5" stroke-dasharray="3 3"/>
            <text x="130" y="60" fill="#fff" font-family="var(--font-sans)" font-size="12" font-weight="600" text-anchor="middle">Under the low sun</text>
            <text x="50" y="130" fill="rgba(255,255,255,0.4)" font-family="var(--font-sans)" font-size="10" text-anchor="middle">Time</text>
            <text x="210" y="140" fill="rgba(255,255,255,0.4)" font-family="var(--font-sans)" font-size="10" text-anchor="middle">Golden</text>
          </svg>`:u==="Lens"?i.innerHTML=`
          <div style="background:#0c0c12;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
            <div style="font-size:12px;color:rgba(255,255,255,0.3);filter:blur(2px);">Time moves slow in the valley</div>
            <div style="font-size:18px;font-weight:700;color:#F5F5F7;filter:none;padding:6px 14px;background:rgba(255,255,255,0.06);border-radius:8px;">Under the low sun</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.3);filter:blur(2px);">Fields of gold stretch far</div>
          </div>`:i.innerHTML=`
          <svg width="100%" height="100%" viewBox="0 0 260 220" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="lyricsGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#0b0b10" />
                <stop offset="100%" stop-color="#111113" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="260" height="220" fill="url(#lyricsGrad2)" />
            <text x="20" y="56" fill="#ffffff" font-family="var(--font-sans)" font-size="13" font-weight="600">Synced via LRCLIB</text>
            <text x="20" y="96" fill="#ffffff" font-family="var(--font-mono)" font-size="15" style="filter:drop-shadow(0 0 6px #FF5F8F);">Low Sun</text>
            <text x="100" y="96" fill="rgba(255,255,255,0.3)" font-family="var(--font-mono)" font-size="15">— Fields of gold</text>
            <text x="20" y="128" fill="#5a5a60" font-family="var(--font-sans)" font-size="11">Lines · Big Words · Lens · Stars · Terminal</text>
          </svg>`)};s.forEach(u=>{u.addEventListener("click",()=>l(u.textContent.trim()))}),l("Lines")}_wireGlassLab(){const e=document.getElementById("card-glasslab");if(!e)return;const i=e.querySelector(".glasslab-stage"),s=e.querySelectorAll(".bento-controls .bento-pill"),l={"dark aurora":{bg:"#0b0b10",orb1:"#FFB067",orb2:"#9A6BFF",glassBg:"rgba(255,255,255,0.18)",textColor:"#ffffff",subColor:"rgba(255,255,255,0.7)",label:"Dark Aurora"},"light studio":{bg:"#f5f5f7",orb1:"#38BDF8",orb2:"#818CF8",glassBg:"rgba(255,255,255,0.65)",textColor:"#111113",subColor:"#5a5a60",label:"Light Studio"},neon:{bg:"#040714",orb1:"#06B6D4",orb2:"#EC4899",glassBg:"rgba(6,182,212,0.15)",textColor:"#ffffff",subColor:"rgba(255,255,255,0.7)",label:"Neon"}},u=d=>{const h=l[d]||l["dark aurora"];s.forEach(p=>p.setAttribute("aria-pressed",p.textContent.trim().toLowerCase()===d)),i&&(i.innerHTML=`
        <svg width="100%" height="100%" viewBox="0 0 220 220" preserveAspectRatio="xMidYMid slice">
          <rect width="220" height="220" fill="${h.bg}"/>
          <circle cx="60" cy="60" r="45" fill="${h.orb1}" opacity="0.45" filter="drop-shadow(0 0 20px ${h.orb1})"/>
          <circle cx="160" cy="160" r="45" fill="${h.orb2}" opacity="0.45" filter="drop-shadow(0 0 20px ${h.orb2})"/>
          <rect x="45" y="75" width="130" height="80" rx="14" fill="${h.glassBg}" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" style="backdrop-filter:blur(12px);"/>
          <text x="110" y="112" fill="${h.textColor}" font-family="var(--font-sans)" font-size="13" font-weight="600" text-anchor="middle">Glass Lab</text>
          <text x="110" y="130" fill="${h.subColor}" font-family="var(--font-sans)" font-size="10" text-anchor="middle">${h.label}</text>
        </svg>`)};s.forEach(d=>{d.addEventListener("click",()=>u(d.textContent.trim().toLowerCase()))}),u("dark aurora")}_wireEdge(){const e=document.getElementById("card-edge");if(!e)return;const i=e.querySelector('[data-edge="volume"]'),s=e.querySelector('[data-edge="brightness"]'),l=e.querySelector('[data-edge-val="volume"]'),u=e.querySelector('[data-edge-val="brightness"]'),d=e.querySelector("[data-edge-hello]"),h=(p,g)=>{const _=Math.round((p.value-p.min)/(p.max-p.min)*100);g.textContent=`${_}%`,p.style.background=`linear-gradient(to right, var(--accent-blue) ${_}%, var(--border-subtle) ${_}%)`};if(i&&l&&(i.addEventListener("input",()=>h(i,l)),h(i,l)),s&&u&&(s.addEventListener("input",()=>h(s,u)),h(s,u)),d){let p=!0;d.addEventListener("click",()=>{p=!p,d.setAttribute("data-active",p),d.textContent=p?"Hello, Neev":"Hello — off"})}}_wireDiary(){const e=document.getElementById("card-diary");if(!e)return;e.querySelectorAll("[data-diary-heart]").forEach(s=>{let l=!1;s.addEventListener("click",()=>{l=!l,s.setAttribute("data-favourite",l),s.textContent=l?"♥":"☆"})})}_wireVideoObserver(){const e=document.querySelectorAll("[data-bento-video]");if(!e.length||!("IntersectionObserver"in window))return;const i=new IntersectionObserver(s=>{s.forEach(l=>{const u=l.target;l.isIntersecting?u.play().catch(()=>{}):u.pause()})},{threshold:.1});e.forEach(s=>i.observe(s))}destroy(){}}function Z2(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Ah={exports:{}},rl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function K2(){if(G_)return rl;G_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return rl.Fragment=e,rl.jsx=i,rl.jsxs=i,rl}var V_;function Q2(){return V_||(V_=1,Ah.exports=K2()),Ah.exports}var Re=Q2(),wh={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function J2(){if(k_)return ie;k_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function b(R){return R===null||typeof R!="object"?null:(R=E&&R[E]||R["@@iterator"],typeof R=="function"?R:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function O(R,Y,mt){this.props=R,this.context=Y,this.refs=y,this.updater=mt||U}O.prototype.isReactComponent={},O.prototype.setState=function(R,Y){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,Y,"setState")},O.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function N(){}N.prototype=O.prototype;function D(R,Y,mt){this.props=R,this.context=Y,this.refs=y,this.updater=mt||U}var k=D.prototype=new N;k.constructor=D,S(k,O.prototype),k.isPureReactComponent=!0;var G=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function A(R,Y,mt){var ot=mt.ref;return{$$typeof:o,type:R,key:Y,ref:ot!==void 0?ot:null,props:mt}}function z(R,Y){return A(R.type,Y,R.props)}function lt(R){return typeof R=="object"&&R!==null&&R.$$typeof===o}function rt(R){var Y={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(mt){return Y[mt]})}var vt=/\/+/g;function dt(R,Y){return typeof R=="object"&&R!==null&&R.key!=null?rt(""+R.key):Y.toString(36)}function q(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(P,P):(R.status="pending",R.then(function(Y){R.status==="pending"&&(R.status="fulfilled",R.value=Y)},function(Y){R.status==="pending"&&(R.status="rejected",R.reason=Y)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function nt(R,Y,mt,ot,Mt){var Ht=typeof R;(Ht==="undefined"||Ht==="boolean")&&(R=null);var Ct=!1;if(R===null)Ct=!0;else switch(Ht){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(R.$$typeof){case o:case e:Ct=!0;break;case _:return Ct=R._init,nt(Ct(R._payload),Y,mt,ot,Mt)}}if(Ct)return Mt=Mt(R),Ct=ot===""?"."+dt(R,0):ot,G(Mt)?(mt="",Ct!=null&&(mt=Ct.replace(vt,"$&/")+"/"),nt(Mt,Y,mt,"",function(re){return re})):Mt!=null&&(lt(Mt)&&(Mt=z(Mt,mt+(Mt.key==null||R&&R.key===Mt.key?"":(""+Mt.key).replace(vt,"$&/")+"/")+Ct)),Y.push(Mt)),1;Ct=0;var At=ot===""?".":ot+":";if(G(R))for(var zt=0;zt<R.length;zt++)ot=R[zt],Ht=At+dt(ot,zt),Ct+=nt(ot,Y,mt,Ht,Mt);else if(zt=b(R),typeof zt=="function")for(R=zt.call(R),zt=0;!(ot=R.next()).done;)ot=ot.value,Ht=At+dt(ot,zt++),Ct+=nt(ot,Y,mt,Ht,Mt);else if(Ht==="object"){if(typeof R.then=="function")return nt(q(R),Y,mt,ot,Mt);throw Y=String(R),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Q(R,Y,mt){if(R==null)return R;var ot=[],Mt=0;return nt(R,ot,"","",function(Ht){return Y.call(mt,Ht,Mt++)}),ot}function yt(R){if(R._status===-1){var Y=R._result,mt=Y();mt.then(function(ot){(R._status===0||R._status===-1)&&(R._status=1,R._result=ot,mt.status===void 0&&(mt.status="fulfilled",mt.value=ot))},function(ot){(R._status===0||R._status===-1)&&(R._status=2,R._result=ot,mt.status===void 0&&(mt.status="rejected",mt.reason=ot))}),R._status===-1&&(R._status=0,R._result=mt)}if(R._status===1)return R._result.default;throw R._result}var pt=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function Ut(R){var Y=H.T,mt={};mt.types=Y!==null?Y.types:null,H.T=mt;try{var ot=R(),Mt=H.S;Mt!==null&&Mt(mt,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(P,pt)}catch(Ht){pt(Ht)}finally{Y!==null&&mt.types!==null&&(Y.types=mt.types),H.T=Y}}function kt(R){var Y=H.T;if(Y!==null){var mt=Y.types;mt===null?Y.types=[R]:mt.indexOf(R)===-1&&mt.push(R)}else Ut(kt.bind(null,R))}var ae={map:Q,forEach:function(R,Y,mt){Q(R,function(){Y.apply(this,arguments)},mt)},count:function(R){var Y=0;return Q(R,function(){Y++}),Y},toArray:function(R){return Q(R,function(Y){return Y})||[]},only:function(R){if(!lt(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return ie.Activity=m,ie.Children=ae,ie.Component=O,ie.Fragment=i,ie.Profiler=l,ie.PureComponent=D,ie.StrictMode=s,ie.Suspense=p,ie.ViewTransition=x,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,ie.__COMPILER_RUNTIME={__proto__:null,c:function(R){return H.H.useMemoCache(R)}},ie.addTransitionType=kt,ie.cache=function(R){return function(){return R.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(R,Y,mt){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var ot=S({},R.props),Mt=R.key;if(Y!=null)for(Ht in Y.key!==void 0&&(Mt=""+Y.key),Y)!C.call(Y,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&Y.ref===void 0||(ot[Ht]=Y[Ht]);var Ht=arguments.length-2;if(Ht===1)ot.children=mt;else if(1<Ht){for(var Ct=Array(Ht),At=0;At<Ht;At++)Ct[At]=arguments[At+2];ot.children=Ct}return A(R.type,Mt,ot)},ie.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:u,_context:R},R},ie.createElement=function(R,Y,mt){var ot,Mt={},Ht=null;if(Y!=null)for(ot in Y.key!==void 0&&(Ht=""+Y.key),Y)C.call(Y,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(Mt[ot]=Y[ot]);var Ct=arguments.length-2;if(Ct===1)Mt.children=mt;else if(1<Ct){for(var At=Array(Ct),zt=0;zt<Ct;zt++)At[zt]=arguments[zt+2];Mt.children=At}if(R&&R.defaultProps)for(ot in Ct=R.defaultProps,Ct)Mt[ot]===void 0&&(Mt[ot]=Ct[ot]);return A(R,Ht,Mt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(R){return{$$typeof:h,render:R}},ie.isValidElement=lt,ie.lazy=function(R){return{$$typeof:_,_payload:{_status:-1,_result:R},_init:yt}},ie.memo=function(R,Y){return{$$typeof:g,type:R,compare:Y===void 0?null:Y}},ie.startTransition=Ut,ie.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},ie.use=function(R){return H.H.use(R)},ie.useActionState=function(R,Y,mt){return H.H.useActionState(R,Y,mt)},ie.useCallback=function(R,Y){return H.H.useCallback(R,Y)},ie.useContext=function(R){return H.H.useContext(R)},ie.useDebugValue=function(){},ie.useDeferredValue=function(R,Y){return H.H.useDeferredValue(R,Y)},ie.useEffect=function(R,Y){return H.H.useEffect(R,Y)},ie.useEffectEvent=function(R){return H.H.useEffectEvent(R)},ie.useId=function(){return H.H.useId()},ie.useImperativeHandle=function(R,Y,mt){return H.H.useImperativeHandle(R,Y,mt)},ie.useInsertionEffect=function(R,Y){return H.H.useInsertionEffect(R,Y)},ie.useLayoutEffect=function(R,Y){return H.H.useLayoutEffect(R,Y)},ie.useMemo=function(R,Y){return H.H.useMemo(R,Y)},ie.useOptimistic=function(R,Y){return H.H.useOptimistic(R,Y)},ie.useReducer=function(R,Y,mt){return H.H.useReducer(R,Y,mt)},ie.useRef=function(R){return H.H.useRef(R)},ie.useState=function(R){return H.H.useState(R)},ie.useSyncExternalStore=function(R,Y,mt){return H.H.useSyncExternalStore(R,Y,mt)},ie.useTransition=function(){return H.H.useTransition()},ie.version="19.3.1",ie}var X_;function Op(){return X_||(X_=1,wh.exports=J2()),wh.exports}var Dn=Op(),Rh={exports:{}},sl={},Ch={exports:{}},Dh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q_;function $2(){return q_||(q_=1,(function(o){function e(q,nt){var Q=q.length;q.push(nt);t:for(;0<Q;){var yt=Q-1>>>1,pt=q[yt];if(0<l(pt,nt))q[yt]=nt,q[Q]=pt,Q=yt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var nt=q[0],Q=q.pop();if(Q!==nt){q[0]=Q;t:for(var yt=0,pt=q.length,Ut=pt>>>1;yt<Ut;){var kt=2*(yt+1)-1,ae=q[kt],R=kt+1,Y=q[R];if(0>l(ae,Q))R<pt&&0>l(Y,ae)?(q[yt]=Y,q[R]=Q,yt=R):(q[yt]=ae,q[kt]=Q,yt=kt);else if(R<pt&&0>l(Y,Q))q[yt]=Y,q[R]=Q,yt=R;else break t}}return nt}function l(q,nt){var Q=q.sortIndex-nt.sortIndex;return Q!==0?Q:q.id-nt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],_=1,m=null,x=3,E=!1,b=!1,U=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var nt=i(g);nt!==null;){if(nt.callback===null)s(g);else if(nt.startTime<=q)s(g),nt.sortIndex=nt.expirationTime,e(p,nt);else break;nt=i(g)}}function k(q){if(U=!1,D(q),!b)if(i(p)!==null)b=!0,G||(G=!0,lt());else{var nt=i(g);nt!==null&&dt(k,nt.startTime-q)}}var G=!1,P=-1,H=5,C=-1;function A(){return S?!0:!(o.unstable_now()-C<H)}function z(){if(S=!1,G){var q=o.unstable_now();C=q;var nt=!0;try{t:{b=!1,U&&(U=!1,O(P),P=-1),E=!0;var Q=x;try{e:{for(D(q),m=i(p);m!==null&&!(m.expirationTime>q&&A());){var yt=m.callback;if(typeof yt=="function"){m.callback=null,x=m.priorityLevel;var pt=yt(m.expirationTime<=q);if(q=o.unstable_now(),typeof pt=="function"){m.callback=pt,D(q),nt=!0;break e}m===i(p)&&s(p),D(q)}else s(p);m=i(p)}if(m!==null)nt=!0;else{var Ut=i(g);Ut!==null&&dt(k,Ut.startTime-q),nt=!1}}break t}finally{m=null,x=Q,E=!1}nt=void 0}}finally{nt?lt():G=!1}}}var lt;if(typeof N=="function")lt=function(){N(z)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,vt=rt.port2;rt.port1.onmessage=z,lt=function(){vt.postMessage(null)}}else lt=function(){y(z,0)};function dt(q,nt){P=y(function(){q(o.unstable_now())},nt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var nt=3;break;default:nt=x}var Q=x;x=nt;try{return q()}finally{x=Q}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(q,nt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=x;x=q;try{return nt()}finally{x=Q}},o.unstable_scheduleCallback=function(q,nt,Q){var yt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?yt+Q:yt):Q=yt,q){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=Q+pt,q={id:_++,callback:nt,priorityLevel:q,startTime:Q,expirationTime:pt,sortIndex:-1},Q>yt?(q.sortIndex=Q,e(g,q),i(p)===null&&q===i(g)&&(U?(O(P),P=-1):U=!0,dt(k,Q-yt))):(q.sortIndex=pt,e(p,q),b||E||(b=!0,G||(G=!0,lt()))),q},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(q){var nt=x;return function(){var Q=x;x=nt;try{return q.apply(this,arguments)}finally{x=Q}}}})(Dh)),Dh}var Y_;function tw(){return Y_||(Y_=1,Ch.exports=$2()),Ch.exports}var Uh={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W_;function ew(){if(W_)return Cn;W_=1;var o=Op();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,m,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:E==null?null:E===d?d:""+E,children:_,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(_){return{$$typeof:u,_reason:_}},Cn.createPortal=function(_,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(_,m,null,x)},Cn.flushSync=function(_){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=m,s.p=x,s.d.f()}},Cn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Cn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Cn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var x=m.as,E=g(x,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,U=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:E,integrity:b,fetchPriority:U}):x==="script"&&s.d.X(_,{crossOrigin:E,integrity:b,fetchPriority:U,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Cn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,E=g(x,m.crossOrigin);s.d.L(_,x,{crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(_,m){if(typeof _=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Cn.requestFormReset=function(_){s.d.r(_)},Cn.unstable_batchedUpdates=function(_,m){return _(m)},Cn.useFormState=function(_,m,x){return p.H.useFormState(_,m,x)},Cn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var j_;function nw(){if(j_)return Uh.exports;j_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Uh.exports=ew(),Uh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function iw(){if(Z_)return sl;Z_=1;var o=tw(),e=Op(),i=nw();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var v=!1,M=c.child;M;){if(M===a){v=!0,a=c,r=f;break}if(M===r){v=!0,r=c,a=f;break}M=M.sibling}if(!v){for(M=f.child;M;){if(M===a){v=!0,a=f,r=c;break}if(M===r){v=!0,r=f,a=c;break}M=M.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||U(n,t,a.child,{foundSelf:!1}),n}function U(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,O=null;function N(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(y=t),!0):!1}function k(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),nt=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Ut=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),ae=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case rt:return"Profiler";case lt:return"StrictMode";case nt:return"Suspense";case Q:return"SuspenseList";case Ut:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case dt:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case pt:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var Ct=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},I=[],un=-1;function se(t){return{current:t}}function Kt(t){0>un||(t.current=I[un],I[un]=null,un--)}function wt(t,n){un++,I[un]=t.current,t.current=n}var _e=se(null),qt=se(null),L=se(null),T=se(null);function tt(t,n){switch(wt(L,n),wt(qt,t),wt(_e,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Z0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Z0(n),t=K0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(_e),wt(_e,t)}function gt(){Kt(_e),Kt(qt),Kt(L)}function xt(t){var n=t.memoizedState;n!==null&&(Ls._currentValue=n.memoizedState,wt(T,t)),n=_e.current;var a=K0(n,t.type);n!==a&&(wt(qt,t),wt(_e,a))}function ht(t){qt.current===t&&(Kt(_e),Kt(qt)),T.current===t&&(Kt(T),Ls._currentValue=re)}var Xt,Nt;function Wt(t){if(Xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xt=n&&n[1]||"",Nt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xt+t+Nt}var Jt=!1;function St(t,n){if(!t||Jt)return"";Jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(Rt){var X=Rt}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(Rt){X=Rt}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Rt){X=Rt}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(Rt){if(Rt&&X&&typeof Rt.stack=="string")return[Rt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],M=f[1];if(v&&M){var B=v.split(`
`),j=M.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===j.length)for(r=B.length-1,c=j.length-1;1<=r&&0<=c&&B[r]!==j[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==j[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==j[c]){var et=`
`+B[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=c);break}}}finally{Jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wt(a):""}function Gt(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return St(t.type,!1);case 11:return St(t.type.render,!1);case 1:return St(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=Gt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ee=Object.prototype.hasOwnProperty,It=o.unstable_scheduleCallback,pe=o.unstable_cancelCallback,le=o.unstable_shouldYield,Be=o.unstable_requestPaint,V=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,ct=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Pt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,je=o.log,mn=o.unstable_setDisableYieldValue,Me=null,Ye=null;function gn(t){if(typeof je=="function"&&mn(t),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(Me,t)}catch{}}var Un=Math.clz32?Math.clz32:co,El=Math.log,Wi=Math.LN2;function co(t){return t>>>=0,t===0?32:31-(El(t)/Wi|0)|0}var lr=256,cr=262144,ji=4194304;function Li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Zi(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var M=r&134217727;return M!==0?(r=M&~f,r!==0?c=Li(r):(v&=M,v!==0?c=Li(v):a||(a=M&~t,a!==0&&(c=Li(a))))):(M=r&~f,M!==0?c=Li(M):v!==0?c=Li(v):a||(a=r&~t,a!==0&&(c=Li(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ta(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function uo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Un(a),c=1<<r;n|=t[r],a&=~c}return n}function bu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ml(){var t=ji;return ji<<=1,(ji&62914560)===0&&(ji=4194304),t}function fo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ur(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Au(t,n,a,r,c,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var M=t.entanglements,B=t.expirationTimes,j=t.hiddenUpdates;for(a=v&~a;0<a;){var et=31-Un(a),ft=1<<et;M[et]=0,B[et]=-1;var X=j[et];if(X!==null)for(j[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}a&=~ft}r!==0&&Tl(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function Tl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Un(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Un(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:it(a),(a&(t.suspendedLanes|n))!==0?0:a}function it(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function at(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=zt.p;return t!==0?t:(t=window.event,t===void 0?32:Nv(t.type))}function Et(t,n){var a=zt.p;try{return zt.p=t,n()}finally{zt.p=a}}var bt=Math.random().toString(36).slice(2),Tt="__reactFiber$"+bt,Dt="__reactProps$"+bt,Qt="__reactContainer$"+bt,ne="__reactEvents$"+bt,Zt="__reactListeners$"+bt,Te="__reactHandles$"+bt,Ae="__reactResources$"+bt,ke="__reactMarker$"+bt,He="__reactLoad$"+bt;function me(t){delete t[Tt],delete t[Dt],delete t[Zt],delete t[Te]}function Yt(t){var n;if(n=t[Tt])return n;for(var a=t.parentNode;a;){if(n=a[Qt]||a[Tt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=hv(t);t!==null;){if(a=t[Tt])return a;t=hv(t)}return n}t=a,a=t.parentNode}return null}function Ze(t){if(t=t[Tt]||t[Qt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ye(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function vn(t){var n=t[Ae];return n||(n=t[Ae]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function We(t){t[ke]=!0}function Ln(t){t[He]=void 0}var ba=new Set,Ge={};function an(t,n){fn(t,n),fn(t+"Capture",n)}function fn(t,n){for(Ge[t]=n,t=0;t<n.length;t++)ba.add(n[t])}var En=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Zr={};function Ki(t){return ee.call(Zr,t)?!0:ee.call(Mn,t)?!1:En.test(t)?Zr[t]=!0:(Mn[t]=!0,!1)}var we=!1;function Bp(){var t=we;return we=!1,t}function bl(t,n,a){if(Ki(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Al(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Qi(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Zn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ly(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function wu(t){if(!t._valueTracker){var n=Pp(t)?"checked":"value";t._valueTracker=Ly(t,n,""+t[n])}}function zp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Pp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Ny=/[\n"\\]/g;function si(t){return t.replace(Ny,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ru(t,n,a,r,c,f,v,M){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Zn(n)):t.value!==""+Zn(n)&&(t.value=""+Zn(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?Cu(t,Zn(t.value)):Cu(t,Zn(n)):a!=null?Cu(t,Zn(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.name=""+Zn(M):t.removeAttribute("name")}function Fp(t,n,a,r,c,f,v,M){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){wu(t);return}a=a!=null?""+Zn(a):"",n=n!=null?""+Zn(n):a,M||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=M?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),wu(t)}function Cu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Kr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Zn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Ip(t,n,a){if(n!=null&&(n=""+Zn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Zn(a):""}function Hp(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Zn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),wu(t)}function Qr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Oy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gp(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Oy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Vp(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",we=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Gp(t,c,r),we=!0)}else for(var f in n)n.hasOwnProperty(f)&&Gp(t,f,n[f])}function Du(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var By=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Py=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wl(t){return Py.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ni(){}var Uu=null;function Lu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Jr=null,$r=null;function kp(t){var n=Ze(t);if(n&&(t=n.stateNode)){var a=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ru(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+si(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Dt]||null;if(!c)throw Error(s(90));Ru(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&zp(r)}break t;case"textarea":Ip(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Kr(t,!!a.multiple,n,!1)}}}var Nu=!1;function Xp(t,n,a){if(Nu)return t(n,a);Nu=!0;try{var r=t(n);return r}finally{if(Nu=!1,(Jr!==null||$r!==null)&&(wc(),Jr&&(n=Jr,t=$r,$r=Jr=null,kp(n),t)))for(n=0;n<t.length;n++)kp(t[n])}}function ho(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Dt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ou=!1;if(Ji)try{var po={};Object.defineProperty(po,"passive",{get:function(){Ou=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Ou=!1}var Aa=null,Bu=null,Rl=null;function qp(){if(Rl)return Rl;var t,n=Bu,a=n.length,r,c="value"in Aa?Aa.value:Aa.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var v=a-t;for(r=1;r<=v&&n[a-r]===c[f-r];r++);return Rl=c.slice(t,1<r?1-r:void 0)}function Cl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Dl(){return!0}function Yp(){return!1}function zn(t){function n(a,r,c,f,v){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var M in t)t.hasOwnProperty(M)&&(a=t[M],this[M]=a?a(f):f[M]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Dl:Yp,this.isPropagationStopped=Yp,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),n}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ul=zn(wa),mo=P({},wa,{view:0,detail:0}),zy=zn(mo),Pu,zu,go,Ll=P({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Iu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(Pu=t.screenX-go.screenX,zu=t.screenY-go.screenY):zu=Pu=0,go=t),Pu)},movementY:function(t){return"movementY"in t?t.movementY:zu}}),Wp=zn(Ll),Fy=P({},Ll,{dataTransfer:0}),Iy=zn(Fy),Hy=P({},mo,{relatedTarget:0}),Fu=zn(Hy),Gy=P({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),Vy=zn(Gy),ky=P({},wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Xy=zn(ky),qy=P({},wa,{data:0}),jp=zn(qy),Yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=jy[t])?!!n[t]:!1}function Iu(){return Zy}var Ky=P({},mo,{key:function(t){if(t.key){var n=Yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Iu,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qy=zn(Ky),Jy=P({},Ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zp=zn(Jy),$y=P({},wa,{submitter:0}),tx=zn($y),ex=P({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Iu}),nx=zn(ex),ix=P({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ax=zn(ix),rx=P({},Ll,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sx=zn(rx),ox=P({},wa,{newState:0,oldState:0,source:0}),lx=zn(ox),cx=[9,13,27,32],Hu=Ji&&"CompositionEvent"in window,vo=null;Ji&&"documentMode"in document&&(vo=document.documentMode);var ux=Ji&&"TextEvent"in window&&!vo,Kp=Ji&&(!Hu||vo&&8<vo&&11>=vo),Qp=" ",Jp=!1;function $p(t,n){switch(t){case"keyup":return cx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function fx(t,n){switch(t){case"compositionend":return tm(n);case"keypress":return n.which!==32?null:(Jp=!0,Qp);case"textInput":return t=n.data,t===Qp&&Jp?null:t;default:return null}}function dx(t,n){if(ts)return t==="compositionend"||!Hu&&$p(t,n)?(t=qp(),Rl=Bu=Aa=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Kp&&n.locale!=="ko"?null:n.data;default:return null}}var hx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!hx[t.type]:n==="textarea"}function nm(t,n,a,r){Jr?$r?$r.push(r):$r=[r]:Jr=r,n=Nc(n,"onChange"),0<n.length&&(a=new Ul("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var _o=null,yo=null;function px(t){k0(t,0)}function Nl(t){var n=ye(t);if(zp(n))return t}function im(t,n){if(t==="change")return n}var am=!1;if(Ji){var Gu;if(Ji){var Vu="oninput"in document;if(!Vu){var rm=document.createElement("div");rm.setAttribute("oninput","return;"),Vu=typeof rm.oninput=="function"}Gu=Vu}else Gu=!1;am=Gu&&(!document.documentMode||9<document.documentMode)}function sm(){_o&&(_o.detachEvent("onpropertychange",om),yo=_o=null)}function om(t){if(t.propertyName==="value"&&Nl(yo)){var n=[];nm(n,yo,t,Lu(t)),Xp(px,n)}}function mx(t,n,a){t==="focusin"?(sm(),_o=n,yo=a,_o.attachEvent("onpropertychange",om)):t==="focusout"&&sm()}function gx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(yo)}function vx(t,n){if(t==="click")return Nl(n)}function _x(t,n){if(t==="input"||t==="change")return Nl(n)}function yx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Kn=typeof Object.is=="function"?Object.is:yx;function xo(t,n){if(Kn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ee.call(n,c)||!Kn(t[c],n[c]))return!1}return!0}function ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cm(t,n){var a=lm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=lm(a)}}function um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function fm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ku(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ku(t.document)}return n}function Xu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var xx=Ji&&"documentMode"in document&&11>=document.documentMode,es=null,qu=null,So=null,Yu=!1;function dm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yu||es==null||es!==ku(r)||(r=es,"selectionStart"in r&&Xu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),So&&xo(So,r)||(So=r,r=Nc(qu,"onSelect"),0<r.length&&(n=new Ul("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=es)))}function fr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ns={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionrun:fr("Transition","TransitionRun"),transitionstart:fr("Transition","TransitionStart"),transitioncancel:fr("Transition","TransitionCancel"),transitionend:fr("Transition","TransitionEnd")},Wu={},hm={};Ji&&(hm=document.createElement("div").style,"AnimationEvent"in window||(delete ns.animationend.animation,delete ns.animationiteration.animation,delete ns.animationstart.animation),"TransitionEvent"in window||delete ns.transitionend.transition);function dr(t){if(Wu[t])return Wu[t];if(!ns[t])return t;var n=ns[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in hm)return Wu[t]=n[a];return t}var pm=dr("animationend"),mm=dr("animationiteration"),gm=dr("animationstart"),Sx=dr("transitionrun"),Ex=dr("transitionstart"),Mx=dr("transitioncancel"),vm=dr("transitionend"),_m=new Map,ju="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ju.push("scrollEnd");function yi(t,n){_m.set(t,n),an(n,[t])}var Tx=0;function $i(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Mi.identifierPrefix;var a=Tx++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Es;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ta(t,n){return t=ym(t),n=ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ol=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},oi=[],is=0,Zu=0;function Bl(){for(var t=is,n=Zu=is=0;n<t;){var a=oi[n];oi[n++]=null;var r=oi[n];oi[n++]=null;var c=oi[n];oi[n++]=null;var f=oi[n];if(oi[n++]=null,r!==null&&c!==null){var v=r.pending;v===null?c.next=c:(c.next=v.next,v.next=c),r.pending=c}f!==0&&xm(a,c,f)}}function Pl(t,n,a,r){oi[is++]=t,oi[is++]=n,oi[is++]=a,oi[is++]=r,Zu|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Ku(t,n,a,r){return Pl(t,n,a,r),zl(t)}function hr(t,n){return Pl(t,null,null,n),zl(t)}function xm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Un(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function zl(t){if(50<ko)throw ko=0,Ac=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var as={};function bx(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(t,n,a,r){return new bx(t,n,a,r)}function Qu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ea(t,n){var a=t.alternate;return a===null?(a=kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Sm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Fl(t,n,a,r,c,f){var v=0;if(r=t,typeof r=="function")Qu(r)&&(v=1);else if(typeof r=="string")v=$S(t,a,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ut:return t=kn(31,a,n,c),t.elementType=Ut,t.lanes=f,t;case z:return pr(a.children,c,f,n);case lt:v=8,c|=24;break;case rt:return t=kn(12,a,n,c|2),t.elementType=rt,t.lanes=f,t;case nt:return t=kn(13,a,n,c),t.elementType=nt,t.lanes=f,t;case Q:return t=kn(19,a,n,c),t.elementType=Q,t.lanes=f,t;case kt:case R:return t=c|32,t=kn(30,a,n,t),t.elementType=R,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case dt:v=10;break t;case vt:v=9;break t;case q:v=11;break t;case yt:v=14;break t;case pt:v=16,r=null;break t}v=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=kn(v,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function pr(t,n,a,r){return t=kn(7,t,r,n),t.lanes=a,t}function Ju(t,n,a){return t=kn(6,t,null,n),t.lanes=a,t}function Em(t){var n=kn(18,null,null,0);return n.stateNode=t,n}function $u(t,n,a){return n=kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Mm=new WeakMap;function li(t,n){if(typeof t=="object"&&t!==null){var a=Mm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},Mm.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var rs=[],ss=0,Il=null,Eo=0,ci=[],ui=0,Ra=null,Oi=1,Bi="";function na(t,n){rs[ss++]=Eo,rs[ss++]=Il,Il=t,Eo=n}function Tm(t,n,a){ci[ui++]=Oi,ci[ui++]=Bi,ci[ui++]=Ra,Ra=t;var r=Oi;t=Bi;var c=32-Un(r)-1;r&=~(1<<c),a+=1;var f=32-Un(n)+c;if(30<f){var v=c-c%5;f=(r&(1<<v)-1).toString(32),r>>=v,c-=v,Oi=1<<32-Un(n)+c|a<<c|r,Bi=f+t}else Oi=1<<f|a<<c|r,Bi=t}function Hl(t){t.return!==null&&(na(t,1),Tm(t,1,0))}function tf(t){for(;t===Il;)Il=rs[--ss],rs[ss]=null,Eo=rs[--ss],rs[ss]=null;for(;t===Ra;)Ra=ci[--ui],ci[ui]=null,Bi=ci[--ui],ci[ui]=null,Oi=ci[--ui],ci[ui]=null}function bm(t,n){ci[ui++]=Oi,ci[ui++]=Bi,ci[ui++]=Ra,Oi=n.id,Bi=n.overflow,Ra=t}var _n=null,Xe=null,he=!1,Ca=null,fi=!1,ef=Error(s(519));function Da(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(li(n,t)),ef}function Am(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Tt]=t,n[Dt]=r,a){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(a=0;a<qo.length;a++)ve(qo[a],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),Fp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),Hp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||W0(n.textContent,a)?(r.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),r.onScroll!=null&&ve("scroll",n),r.onScrollEnd!=null&&ve("scrollend",n),r.onClick!=null&&(n.onclick=Ni),n=!0):n=!1,n||Da(t,!0)}function Gl(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:_n=_n.return}}function os(t){if(t!==_n)return!1;if(!he)return Gl(t),he=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Ld(t.type,t.memoizedProps)),a=!a),a&&Xe&&Da(t),Gl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Xe=dv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Xe=dv(t)}else n===27?(n=Xe,Ya(t.type)?(t=Gd,Gd=null,Xe=t):Xe=n):Xe=_n?hi(t.stateNode.nextSibling):null;return!0}function mr(){Xe=_n=null,he=!1}function nf(){var t=Ca;return t!==null&&(Yn===null?Yn=t:Yn.push.apply(Yn,t),Ca=null),t}function Mo(t){Ca===null?Ca=[t]:Ca.push(t)}var af=se(null),gr=null,ia=null;function Ua(t,n,a){wt(af,n._currentValue),n._currentValue=a}function aa(t){t._currentValue=af.current,Kt(af)}function Vl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function rf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var v=c.child;f=f.firstContext;t:for(;f!==null;){var M=f;f=c;for(var B=0;B<n.length;B++)if(M.context===n[B]){f.lanes|=a,M=f.alternate,M!==null&&(M.lanes|=a),Vl(f.return,a,t),r||(v=null);break t}f=M.next}}else if(c.tag===18){if(v=c.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),Vl(v,a,t),v=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),Vl(c.return,a,t),v=c.child,v=v!==null?v.sibling:null):v=c.child;if(v!==null)v.return=c;else for(v=c;v!==null;){if(v===t){v=null;break}if(c=v.sibling,c!==null){c.return=v.return,v=c;break}v=v.return}c=v}}function vr(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var v=c.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var M=c.type;Kn(c.pendingProps.value,v.value)||(t!==null?t.push(M):t=[M])}}else if(c===T.current){if(v=c.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Ls):t=[Ls])}c=c.return}return t!==null&&rf(n,t,a,r),n.flags|=262144,t!==null}function kl(t){for(t=t.firstContext;t!==null;){if(!Kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function _r(t){gr=t,ia=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return wm(gr,t)}function Xl(t,n){return gr===null&&_r(t),wm(t,n)}function wm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ia===null){if(t===null)throw Error(s(308));ia=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ia=ia.next=n;return a}var Ax=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},wx=o.unstable_scheduleCallback,Rx=o.unstable_NormalPriority,rn={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sf(){return{controller:new Ax,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&wx(Rx,function(){t.controller.abort()})}function Rm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var bo=null;function Cx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ao=null,of=0,yr=0,ls=null;function Dx(t,n){if(Ao===null){var a=Ao=[];of=0,yr=Md(),ls={status:"pending",value:void 0,then:function(r){a.push(r)}}}return of++,n.then(Cm,Cm),n}function Cm(){if(--of===0&&(bo=null,Ao!==null)){ls!==null&&(ls.status="fulfilled");var t=Ao;Ao=null,yr=0,ls=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ux(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Dm=At.S;At.S=function(t,n){if(E0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Dx(t,n),bo!==null)for(var a=As;a!==null;)Rm(a,bo),a=a.next;if(a=t.types,a!==null){for(var r=As;r!==null;)Rm(r,a),r=r.next;if(yr!==0){r=bo,r===null&&(r=bo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}Dm!==null&&Dm(t,n)};var xr=se(null);function lf(){var t=xr.current;return t!==null?t:Ve.pooledCache}function ql(t,n){n===null?wt(xr,xr.current):wt(xr,n.pool)}function Um(){var t=lf();return t===null?null:{parent:rn._currentValue,pool:t}}var cs=Error(s(460)),cf=Error(s(474)),Yl=Error(s(542)),Wl={then:function(){}};function Lm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Nm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ni,Ni),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ni,Ni);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bm(t),t}throw Er=n,cs}}function Sr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Er=a,cs):a}}var Er=null;function Om(){if(Er===null)throw Error(s(459));var t=Er;return Er=null,t}function Bm(t){if(t===cs||t===Yl)throw Error(s(483))}var us=null,wo=0;function jl(t){var n=wo;return wo+=1,us===null&&(us=[]),Nm(us,t,n)}function La(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Zl(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Pm(t){function n(W,F){if(t){var J=W.deletions;J===null?(W.deletions=[F],W.flags|=16):J.push(F)}}function a(W,F){if(!t)return null;for(;F!==null;)n(W,F),F=F.sibling;return null}function r(W){for(var F=new Map;W!==null;)W.key===null?F.set(W.index,W):F.set(W.key,W),W=W.sibling;return F}function c(W,F){return W=ea(W,F),W.index=0,W.sibling=null,W}function f(W,F,J){return W.index=J,t?(J=W.alternate,J!==null?(J=J.index,J<F?(W.flags|=2,F):J):(W.flags|=134217730,F)):(W.flags|=1048576,F)}function v(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function M(W,F,J,ut){return F===null||F.tag!==6?(F=Ju(J,W.mode,ut),F.return=W,F):(F=c(F,J),F.return=W,F)}function B(W,F,J,ut){var Ft=J.type;return Ft===z?(W=et(W,F,J.props.children,ut,J.key),La(W,J),W):F!==null&&(F.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===pt&&Sr(Ft)===F.type)?(F=c(F,J.props),La(F,J),F.return=W,F):(F=Fl(J.type,J.key,J.props,null,W.mode,ut),La(F,J),F.return=W,F)}function j(W,F,J,ut){return F===null||F.tag!==4||F.stateNode.containerInfo!==J.containerInfo||F.stateNode.implementation!==J.implementation?(F=$u(J,W.mode,ut),F.return=W,F):(F=c(F,J.children||[]),F.return=W,F)}function et(W,F,J,ut,Ft){return F===null||F.tag!==7?(F=pr(J,W.mode,ut,Ft),F.return=W,F):(F=c(F,J),F.return=W,F)}function ft(W,F,J){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=Ju(""+F,W.mode,J),F.return=W,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case C:return J=Fl(F.type,F.key,F.props,null,W.mode,J),La(J,F),J.return=W,J;case A:return F=$u(F,W.mode,J),F.return=W,F;case pt:return F=Sr(F),ft(W,F,J)}if(Ct(F)||ot(F))return F=pr(F,W.mode,J,null),F.return=W,F;if(typeof F.then=="function")return ft(W,jl(F),J);if(F.$$typeof===dt)return ft(W,Xl(W,F),J);Zl(W,F)}return null}function X(W,F,J,ut){var Ft=F!==null?F.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ft!==null?null:M(W,F,""+J,ut);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case C:return J.key===Ft?B(W,F,J,ut):null;case A:return J.key===Ft?j(W,F,J,ut):null;case pt:return J=Sr(J),X(W,F,J,ut)}if(Ct(J)||ot(J))return Ft!==null?null:et(W,F,J,ut,null);if(typeof J.then=="function")return X(W,F,jl(J),ut);if(J.$$typeof===dt)return X(W,F,Xl(W,J),ut);Zl(W,J)}return null}function $(W,F,J,ut,Ft){if(typeof ut=="string"&&ut!==""||typeof ut=="number"||typeof ut=="bigint")return W=W.get(J)||null,M(F,W,""+ut,Ft);if(typeof ut=="object"&&ut!==null){switch(ut.$$typeof){case C:return W=W.get(ut.key===null?J:ut.key)||null,B(F,W,ut,Ft);case A:return W=W.get(ut.key===null?J:ut.key)||null,j(F,W,ut,Ft);case pt:return ut=Sr(ut),$(W,F,J,ut,Ft)}if(Ct(ut)||ot(ut))return W=W.get(J)||null,et(F,W,ut,Ft,null);if(typeof ut.then=="function")return $(W,F,J,jl(ut),Ft);if(ut.$$typeof===dt)return $(W,F,J,Xl(F,ut),Ft);Zl(F,ut)}return null}function Rt(W,F,J,ut){for(var Ft=null,Se=null,jt=F,te=F=0,ln=null;jt!==null&&te<J.length;te++){jt.index>te?(ln=jt,jt=null):ln=jt.sibling;var be=X(W,jt,J[te],ut);if(be===null){jt===null&&(jt=ln);break}t&&jt&&be.alternate===null&&n(W,jt),F=f(be,F,te),Se===null?Ft=be:Se.sibling=be,Se=be,jt=ln}if(te===J.length)return a(W,jt),he&&na(W,te),Ft;if(jt===null){for(;te<J.length;te++)jt=ft(W,J[te],ut),jt!==null&&(F=f(jt,F,te),Se===null?Ft=jt:Se.sibling=jt,Se=jt);return he&&na(W,te),Ft}for(jt=r(jt);te<J.length;te++)ln=$(jt,W,te,J[te],ut),ln!==null&&(t&&(be=ln.alternate,be!==null&&jt.delete(be.key===null?te:be.key)),F=f(ln,F,te),Se===null?Ft=ln:Se.sibling=ln,Se=ln);return t&&jt.forEach(function(Qa){return n(W,Qa)}),he&&na(W,te),Ft}function Vt(W,F,J,ut){if(J==null)throw Error(s(151));for(var Ft=null,Se=null,jt=F,te=F=0,ln=null,be=J.next();jt!==null&&!be.done;te++,be=J.next()){jt.index>te?(ln=jt,jt=null):ln=jt.sibling;var Qa=X(W,jt,be.value,ut);if(Qa===null){jt===null&&(jt=ln);break}t&&jt&&Qa.alternate===null&&n(W,jt),F=f(Qa,F,te),Se===null?Ft=Qa:Se.sibling=Qa,Se=Qa,jt=ln}if(be.done)return a(W,jt),he&&na(W,te),Ft;if(jt===null){for(;!be.done;te++,be=J.next())be=ft(W,be.value,ut),be!==null&&(F=f(be,F,te),Se===null?Ft=be:Se.sibling=be,Se=be);return he&&na(W,te),Ft}for(jt=r(jt);!be.done;te++,be=J.next())be=$(jt,W,te,be.value,ut),be!==null&&(t&&(ln=be.alternate,ln!==null&&jt.delete(ln.key===null?te:ln.key)),F=f(be,F,te),Se===null?Ft=be:Se.sibling=be,Se=be);return t&&jt.forEach(function(fE){return n(W,fE)}),he&&na(W,te),Ft}function ue(W,F,J,ut){if(typeof J=="object"&&J!==null&&J.type===z&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case C:t:{for(var Ft=J.key;F!==null;){if(F.key===Ft){if(Ft=J.type,Ft===z){if(F.tag===7){a(W,F.sibling),ut=c(F,J.props.children),La(ut,J),ut.return=W,W=ut;break t}}else if(F.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===pt&&Sr(Ft)===F.type){a(W,F.sibling),ut=c(F,J.props),La(ut,J),ut.return=W,W=ut;break t}a(W,F);break}else n(W,F);F=F.sibling}J.type===z?(ut=pr(J.props.children,W.mode,ut,J.key),La(ut,J),ut.return=W,W=ut):(ut=Fl(J.type,J.key,J.props,null,W.mode,ut),La(ut,J),ut.return=W,W=ut)}return v(W);case A:t:{for(Ft=J.key;F!==null;){if(F.key===Ft)if(F.tag===4&&F.stateNode.containerInfo===J.containerInfo&&F.stateNode.implementation===J.implementation){a(W,F.sibling),ut=c(F,J.children||[]),ut.return=W,W=ut;break t}else{a(W,F);break}else n(W,F);F=F.sibling}ut=$u(J,W.mode,ut),ut.return=W,W=ut}return v(W);case pt:return J=Sr(J),ue(W,F,J,ut)}if(Ct(J))return Rt(W,F,J,ut);if(ot(J)){if(Ft=ot(J),typeof Ft!="function")throw Error(s(150));return J=Ft.call(J),Vt(W,F,J,ut)}if(typeof J.then=="function")return ue(W,F,jl(J),ut);if(J.$$typeof===dt)return ue(W,F,Xl(W,J),ut);Zl(W,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,F!==null&&F.tag===6?(a(W,F.sibling),ut=c(F,J),ut.return=W,W=ut):(a(W,F),ut=Ju(J,W.mode,ut),ut.return=W,W=ut),v(W)):a(W,F)}return function(W,F,J,ut){try{wo=0;var Ft=ue(W,F,J,ut);return us=null,Ft}catch(jt){if(jt===cs||jt===Yl)throw jt;var Se=kn(29,jt,null,W.mode);return Se.lanes=ut,Se.return=W,Se}finally{}}}var Mr=Pm(!0),zm=Pm(!1),Na=!1;function uf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Oa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=zl(t),xm(t,null,a),n}return Pl(t,r,n,a),zl(t)}function Ro(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}function df(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var hf=!1;function Co(){if(hf){var t=ls;if(t!==null)throw t}}function Do(t,n,a,r){hf=!1;var c=t.updateQueue;Na=!1;var f=c.firstBaseUpdate,v=c.lastBaseUpdate,M=c.shared.pending;if(M!==null){c.shared.pending=null;var B=M,j=B.next;B.next=null,v===null?f=j:v.next=j,v=B;var et=t.alternate;et!==null&&(et=et.updateQueue,M=et.lastBaseUpdate,M!==v&&(M===null?et.firstBaseUpdate=j:M.next=j,et.lastBaseUpdate=B))}if(f!==null){var ft=c.baseState;v=0,et=j=B=null,M=f;do{var X=M.lane&-536870913,$=X!==M.lane;if($?(xe&X)===X:(r&X)===X){X!==0&&X===yr&&(hf=!0),et!==null&&(et=et.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});t:{var Rt=t,Vt=M;X=n;var ue=a;switch(Vt.tag){case 1:if(Rt=Vt.payload,typeof Rt=="function"){ft=Rt.call(ue,ft,X);break t}ft=Rt;break t;case 3:Rt.flags=Rt.flags&-65537|128;case 0:if(Rt=Vt.payload,X=typeof Rt=="function"?Rt.call(ue,ft,X):Rt,X==null)break t;ft=P({},ft,X);break t;case 2:Na=!0}}X=M.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=c.callbacks,$===null?c.callbacks=[X]:$.push(X))}else $={lane:X,tag:M.tag,payload:M.payload,callback:M.callback,next:null},et===null?(j=et=$,B=ft):et=et.next=$,v|=X;if(M=M.next,M===null){if(M=c.shared.pending,M===null)break;$=M,M=$.next,$.next=null,c.lastBaseUpdate=$,c.shared.pending=null}}while(!0);et===null&&(B=ft),c.baseState=B,c.firstBaseUpdate=j,c.lastBaseUpdate=et,f===null&&(c.shared.lanes=0),Va|=v,t.lanes=v,t.memoizedState=ft}}function Fm(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Im(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Fm(a[t],n)}var Pa=se(null),Kl=se(0);function Hm(t,n){t=ca,wt(Kl,t),wt(Pa,n),ca=t|n.baseLanes}function pf(){wt(Kl,ca),wt(Pa,Pa.current)}function mf(){ca=Kl.current,Kt(Pa),Kt(Kl)}var bn=se(null),Nn=null;function za(t){var n=t.alternate;wt(An,An.current&1),wt(bn,t),Nn===null&&(n===null||Pa.current!==null||n.memoizedState!==null)&&(Nn=t)}function gf(t){wt(An,An.current),wt(bn,t),Nn===null&&(Nn=t)}function Gm(t){t.tag===22?(wt(An,An.current),wt(bn,t),Nn===null&&(Nn=t)):Fa()}function Fa(){wt(An,An.current),wt(bn,bn.current)}function Qn(t){Kt(bn),Nn===t&&(Nn=null),Kt(An)}var An=se(0);function Uo(t,n){wt(bn,bn.current),wt(An,n)}function vf(t){Kt(An),Kt(bn),Nn===t&&(Nn=null)}function Ql(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Id(a)||Hd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ra=0,ce=null,Pe=null,sn=null,Jl=!1,fs=!1,Tr=!1,$l=0,Lo=0,ds=null,Lx=0;function Je(){throw Error(s(321))}function _f(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Kn(t[a],n[a]))return!1;return!0}function yf(t,n,a,r,c,f){return ra=f,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?Tg:bg,Tr=!1,f=a(r,c),Tr=!1,fs&&(f=km(n,a,r,c)),Vm(t),f}function Vm(t){At.H=sc;var n=Pe!==null&&Pe.next!==null;if(ra=0,sn=Pe=ce=null,Jl=!1,Lo=0,ds=null,n)throw Error(s(300));t===null||on||(t=t.dependencies,t!==null&&kl(t)&&(on=!0))}function km(t,n,a,r){ce=t;var c=0;do{if(fs&&(ds=null),Lo=0,fs=!1,25<=c)throw Error(s(301));if(c+=1,sn=Pe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=Hx,f=n(a,r)}while(fs);return f}function Nx(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?No(n):n,t=t.useState()[0],(Pe!==null?Pe.memoizedState:null)!==t&&(ce.flags|=1024),n}function xf(){var t=$l!==0;return $l=0,t}function Sf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ef(t){if(Jl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Jl=!1}ra=0,sn=Pe=ce=null,fs=!1,Lo=$l=0,ds=null}function Fn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?ce.memoizedState=sn=t:sn=sn.next=t,sn}function tn(){if(Pe===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Pe.next;var n=sn===null?ce.memoizedState:sn.next;if(n!==null)sn=n,Pe=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Pe=t,t={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},sn===null?ce.memoizedState=sn=t:sn=sn.next=t}return sn}function tc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(t){var n=Lo;return Lo+=1,ds===null&&(ds=[]),t=Nm(ds,t,n),n=ce,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?Tg:bg),t}function ec(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return No(t);if(t.$$typeof===Y)return;if(t.$$typeof===dt)return Tn(t)}throw Error(s(438,String(t)))}function Mf(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=tc(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ae;return n.index++,a}function sa(t,n){return typeof n=="function"?n(t):n}function nc(t){var n=tn();return Tf(n,Pe,t)}function Tf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var v=c.next;c.next=f.next,f.next=v}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var M=v=null,B=null,j=n,et=!1;do{var ft=j.lane&-536870913;if(ft!==j.lane?(xe&ft)===ft:(ra&ft)===ft){var X=j.revertLane;if(X===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),ft===yr&&(et=!0);else if((ra&X)===X){j=j.next,X===yr&&(et=!0);continue}else ft={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(M=B=ft,v=f):B=B.next=ft,ce.lanes|=X,Va|=X;ft=j.action,Tr&&a(f,ft),f=j.hasEagerState?j.eagerState:a(f,ft)}else X={lane:ft,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(M=B=X,v=f):B=B.next=X,ce.lanes|=ft,Va|=ft;j=j.next}while(j!==null&&j!==n);if(B===null?v=f:B.next=M,!Kn(f,t.memoizedState)&&(on=!0,et&&(a=ls,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function bf(t){var n=tn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var v=c=c.next;do f=t(f,v.action),v=v.next;while(v!==c);Kn(f,n.memoizedState)||(on=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Xm(t,n,a){var r=ce,c=tn(),f=he;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!Kn((Pe||c).memoizedState,a);if(v&&(c.memoizedState=a,on=!0),c=c.queue,Rf(Wm.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||v||sn!==null&&(sn.memoizedState.tag&1)!==0,hs(t?9:8,{destroy:void 0},Ym.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ve===null)throw Error(s(349));f||(ra&127)!==0||qm(r,n,a)}return a}function qm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=tc(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ym(t,n,a,r){n.value=a,n.getSnapshot=r,jm(n)&&Zm(t)}function Wm(t,n,a){return a(function(){jm(n)&&Zm(t)})}function jm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Kn(t,a)}catch{return!0}}function Zm(t){var n=hr(t,2);n!==null&&Wn(n,t,2)}function Af(t){var n=Fn();if(typeof t=="function"){var a=t;if(t=a(),Tr){gn(!0);try{a()}finally{gn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},n}function Km(t,n,a,r){return t.baseState=a,Tf(t,Pe,typeof r=="function"?r:sa)}function Ox(t,n,a,r,c){if(rc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};At.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Qm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Qm(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=At.T,v={};v.types=f!==null?f.types:null,At.T=v;try{var M=a(c,r),B=At.S;B!==null&&B(v,M),Jm(t,n,M)}catch(j){wf(t,n,j)}finally{f!==null&&v.types!==null&&(f.types=v.types),At.T=f}}else try{f=a(c,r),Jm(t,n,f)}catch(j){wf(t,n,j)}}function Jm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){$m(t,n,r)},function(r){return wf(t,n,r)}):$m(t,n,a)}function $m(t,n,a){n.status="fulfilled",n.value=a,tg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Qm(t,a)))}function wf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,tg(n),n=n.next;while(n!==r)}t.action=null}function tg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function eg(t,n){return n}function ng(t,n){if(he){var a=Ve.formState;if(a!==null){t:{var r=ce;if(he){if(Xe){e:{for(var c=Xe,f=fi;c.nodeType!==8;){if(!f){c=null;break e}if(c=hi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Xe=hi(c.nextSibling),r=c.data==="F!";break t}}Da(r)}r=!1}r&&(n=a[0])}}return a=Fn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:eg,lastRenderedState:n},a.queue=r,a=Sg.bind(null,ce,r),r.dispatch=a,r=Af(!1),f=Nf.bind(null,ce,!1,r.queue),r=Fn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Ox.bind(null,ce,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function ig(t){var n=tn();return ag(n,Pe,t)}function ag(t,n,a){if(n=Tf(t,n,eg)[0],t=nc(sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=No(n)}catch(v){throw v===cs?Yl:v}else r=n;n=tn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,hs(9,{destroy:void 0},Bx.bind(null,c,a),null)),[r,f,t]}function Bx(t,n){t.action=n}function rg(t){var n=tn(),a=Pe;if(a!==null)return ag(n,a,t);tn(),n=n.memoizedState,a=tn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function hs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ce.updateQueue,n===null&&(n=tc(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function sg(){return tn().memoizedState}function ic(t,n,a,r){var c=Fn();ce.flags|=t,c.memoizedState=hs(1|n,{destroy:void 0},a,r===void 0?null:r)}function ac(t,n,a,r){var c=tn();r=r===void 0?null:r;var f=c.memoizedState.inst;Pe!==null&&r!==null&&_f(r,Pe.memoizedState.deps)?c.memoizedState=hs(n,f,a,r):(ce.flags|=t,c.memoizedState=hs(1|n,f,a,r))}function og(t,n){ic(8390656,8,t,n)}function Rf(t,n){ac(2048,8,t,n)}function Px(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=tc(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function lg(t){var n=tn().memoizedState;return Px({ref:n,nextImpl:t}),function(){if((De&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function cg(t,n){return ac(4,2,t,n)}function ug(t,n){return ac(4,4,t,n)}function fg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function dg(t,n,a){a=a!=null?a.concat([t]):null,ac(4,4,fg.bind(null,n,t),a)}function Cf(){}function hg(t,n){var a=tn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&_f(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function pg(t,n){var a=tn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&_f(n,r[1]))return r[0];if(r=t(),Tr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r}function Df(t,n,a){return a===void 0||(ra&1073741824)!==0&&(xe&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=T0(),ce.lanes|=t,Va|=t,a)}function mg(t,n,a,r){return Kn(a,n)?a:Pa.current!==null?(t=Df(t,a,r),Kn(t,n)||(on=!0),t):(ra&106)===0||(ra&1073741824)!==0&&(xe&261930)===0?(on=!0,t.memoizedState=a):(t=T0(),ce.lanes|=t,Va|=t,n)}function gg(t,n,a,r,c){var f=zt.p;zt.p=f!==0&&8>f?f:8;var v=At.T,M={};M.types=v!==null?v.types:null,At.T=M,Nf(t,!1,n,a);try{var B=c(),j=At.S;if(j!==null&&j(M,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var et=Ux(B,r);Oo(t,n,et,ei(t))}else Oo(t,n,r,ei(t))}catch(ft){Oo(t,n,{then:function(){},status:"rejected",reason:ft},ei())}finally{zt.p=f,v!==null&&M.types!==null&&(v.types=M.types),At.T=v}}function zx(){}function Uf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=vg(t).queue;gg(t,c,n,re,a===null?zx:function(){return _g(t),a(r)})}function vg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function _g(t){var n=vg(t);n.next===null&&(n=t.alternate.memoizedState),Oo(t,n.next.queue,{},ei())}function Lf(){return Tn(Ls)}function yg(){return tn().memoizedState}function xg(){return tn().memoizedState}function Fx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ei();t=Oa(a);var r=Ba(n,t,a);r!==null&&(Wn(r,n,a),Ro(r,n,a)),n={cache:sf()},t.payload=n;return}n=n.return}}function Ix(t,n,a){var r=ei();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rc(t)?Eg(n,a):(a=Ku(t,n,a,r),a!==null&&(Wn(a,t,r),Mg(a,n,r)))}function Sg(t,n,a){var r=ei();Oo(t,n,a,r)}function Oo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(rc(t))Eg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,M=f(v,a);if(c.hasEagerState=!0,c.eagerState=M,Kn(M,v))return Pl(t,n,c,0),Ve===null&&Bl(),!1}catch{}finally{}if(a=Ku(t,n,c,r),a!==null)return Wn(a,t,r),Mg(a,n,r),!0}return!1}function Nf(t,n,a,r){if(r={lane:2,revertLane:Md(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},rc(t)){if(n)throw Error(s(479))}else n=Ku(t,a,r,2),n!==null&&Wn(n,t,2)}function rc(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function Eg(t,n){fs=Jl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Mg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,w(t,a)}}var sc={readContext:Tn,use:ec,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},Tg={readContext:Tn,use:ec,useCallback:function(t,n){return Fn().memoizedState=[t,n===void 0?null:n],t},useContext:Tn,useEffect:og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ic(4194308,4,fg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ic(4194308,4,t,n)},useInsertionEffect:function(t,n){ic(4,2,t,n)},useMemo:function(t,n){var a=Fn();n=n===void 0?null:n;var r=t();if(Tr){gn(!0);try{t()}finally{gn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Fn();if(a!==void 0){var c=a(n);if(Tr){gn(!0);try{a(n)}finally{gn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Ix.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var n=Fn();return t={current:t},n.memoizedState=t},useState:function(t){t=Af(t);var n=t.queue,a=Sg.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Cf,useDeferredValue:function(t,n){var a=Fn();return Df(a,t,n)},useTransition:function(){var t=Af(!1);return t=gg.bind(null,ce,t.queue,!0,!1),Fn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ce,c=Fn();if(he){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ve===null)throw Error(s(349));(xe&127)!==0||qm(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,og(Wm.bind(null,r,f,t),[t]),r.flags|=2048,hs(9,{destroy:void 0},Ym.bind(null,r,f,a,n),null),a},useId:function(){var t=Fn(),n=Ve.identifierPrefix;if(he){var a=Bi,r=Oi;a=(r&~(1<<32-Un(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=$l++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Lx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Lf,useFormState:ng,useActionState:ng,useOptimistic:function(t){var n=Fn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Nf.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:Mf,useCacheRefresh:function(){return Fn().memoizedState=Fx.bind(null,ce)},useEffectEvent:function(t){var n=Fn(),a={impl:t};return n.memoizedState=a,function(){if((De&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},bg={readContext:Tn,use:ec,useCallback:hg,useContext:Tn,useEffect:Rf,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:ug,useMemo:pg,useReducer:nc,useRef:sg,useState:function(){return nc(sa)},useDebugValue:Cf,useDeferredValue:function(t,n){var a=tn();return mg(a,Pe.memoizedState,t,n)},useTransition:function(){var t=nc(sa)[0],n=tn().memoizedState;return[typeof t=="boolean"?t:No(t),n]},useSyncExternalStore:Xm,useId:yg,useHostTransitionStatus:Lf,useFormState:ig,useActionState:ig,useOptimistic:function(t,n){var a=tn();return Km(a,Pe,t,n)},useMemoCache:Mf,useCacheRefresh:xg,useEffectEvent:lg},Hx={readContext:Tn,use:ec,useCallback:hg,useContext:Tn,useEffect:Rf,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:ug,useMemo:pg,useReducer:bf,useRef:sg,useState:function(){return bf(sa)},useDebugValue:Cf,useDeferredValue:function(t,n){var a=tn();return Pe===null?Df(a,t,n):mg(a,Pe.memoizedState,t,n)},useTransition:function(){var t=bf(sa)[0],n=tn().memoizedState;return[typeof t=="boolean"?t:No(t),n]},useSyncExternalStore:Xm,useId:yg,useHostTransitionStatus:Lf,useFormState:rg,useActionState:rg,useOptimistic:function(t,n){var a=tn();return Pe!==null?Km(a,Pe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Mf,useCacheRefresh:xg,useEffectEvent:lg};function Of(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Bf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=ei(),c=Oa(r);c.payload=n,a!=null&&(c.callback=a),n=Ba(t,c,r),n!==null&&(Wn(n,t,r),Ro(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=ei(),c=Oa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ba(t,c,r),n!==null&&(Wn(n,t,r),Ro(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ei(),r=Oa(a);r.tag=2,n!=null&&(r.callback=n),n=Ba(t,r,a),n!==null&&(Wn(n,t,a),Ro(n,t,a))}};function Ag(t,n,a,r,c,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!xo(a,r)||!xo(c,f):!0}function wg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Bf.enqueueReplaceState(n,n.state,null)}function br(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Rg(t){Ol(t)}function Cg(t){console.error(t)}function Dg(t){Ol(t)}function oc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Ug(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Pf(t,n,a){return a=Oa(a),a.tag=3,a.payload={element:null},a.callback=function(){oc(t,n)},a}function Lg(t){return t=Oa(t),t.tag=3,t}function Ng(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Ug(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){Ug(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var M=r.stack;this.componentDidCatch(r.value,{componentStack:M!==null?M:""})})}function Gx(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&vr(n,a,c,!0),a=bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?Rc():a.alternate===null&&$e===0&&($e=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Wl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),xd(t,r,c)),!1;case 22:return a.flags|=65536,r===Wl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),xd(t,r,c)),!1}throw Error(s(435,a.tag))}return xd(t,r,c),Rc(),!1}if(he)return n=bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==ef&&(t=Error(s(422),{cause:r}),Mo(li(t,a)))):(r!==ef&&(n=Error(s(423),{cause:r}),Mo(li(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=li(r,a),c=Pf(t.stateNode,r,c),df(t,c),$e!==4&&($e=2)),!1;var f=Error(s(520),{cause:r});if(f=li(f,a),Vo===null?Vo=[f]:Vo.push(f),$e!==4&&($e=2),n===null)return!0;r=li(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Pf(a.stateNode,r,t),df(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ka===null||!ka.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Lg(c),Ng(c,t,a,r),df(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var zf=Error(s(461)),on=!1;function dn(t,n,a,r){n.child=t===null?zm(n,null,a,r):Mr(n,t.child,a,r)}function Og(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var M in r)M!=="ref"&&(v[M]=r[M])}else v=r;return _r(n),r=yf(t,n,a,v,f,c),M=xf(),t!==null&&!on?(Sf(t,n,c),oa(t,n,c)):(he&&M&&Hl(n),n.flags|=1,dn(t,n,r,c),n.child)}function Bg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Qu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Pg(t,n,f,r,c)):(t=Fl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!qf(t,c)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:xo,a(v,r)&&t.ref===n.ref)return oa(t,n,c)}return n.flags|=1,t=ea(f,r),t.ref=n.ref,t.return=n,n.child=t}function Pg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(xo(f,r)&&t.ref===n.ref)if(on=!1,n.pendingProps=r=f,qf(t,c))(t.flags&131072)!==0&&(on=!0);else return n.lanes=t.lanes,oa(t,n,c)}return Ff(t,n,a,r,c)}function zg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Fg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ql(n,f!==null?f.cachePool:null),f!==null?Hm(n,f):pf(),Gm(n);else return r=n.lanes=536870912,Fg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ql(n,f.cachePool),Hm(n,f),Fa(),n.memoizedState=null):(t!==null&&ql(n,null),pf(),Fa());return dn(t,n,c,a),n.child}function Bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Fg(t,n,a,r,c){var f=lf();return f=f===null?null:{parent:rn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ql(n,null),pf(),Gm(n),t!==null&&vr(t,n,r,!0),n.childLanes=c,null}function lc(t,n){return n=cc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Ig(t,n,a){return Mr(n,t.child,null,a),t=lc(n,n.pendingProps),t.flags|=2,Qn(n),n.memoizedState=null,t}function Vx(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(he){if(r.mode==="hidden")return t=lc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Bo(null,t);if(gf(n),(t=Xe)?(t=fv(t,fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Oi,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Em(t),a.return=n,n.child=a,_n=n,Xe=null)):t=null,t===null)throw Da(n);return n.lanes=536870912,null}return lc(n,r)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(gf(n),c)if(n.flags&256)n.flags&=-257,n=Ig(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(on||vr(t,n,a,!1),c=(a&t.childLanes)!==0,on||c){if(Pa.current===null){if(r=Ve,r!==null&&(v=Z(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,hr(t,v),Wn(r,t,v),zf;Rc()}n=Ig(t,n,a)}else t=f.treeContext,Xe=hi(v.nextSibling),_n=n,he=!0,Ca=null,fi=!1,t!==null&&bm(n,t),n=lc(n,r),n.flags|=134221824;return n}return t=ea(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ps(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Ff(t,n,a,r,c){return _r(n),a=yf(t,n,a,r,void 0,c),r=xf(),t!==null&&!on?(Sf(t,n,c),oa(t,n,c)):(he&&r&&Hl(n),n.flags|=1,dn(t,n,a,c),n.child)}function Hg(t,n,a,r,c,f){return _r(n),n.updateQueue=null,a=km(n,r,a,c),Vm(t),r=xf(),t!==null&&!on?(Sf(t,n,f),oa(t,n,f)):(he&&r&&Hl(n),n.flags|=1,dn(t,n,a,f),n.child)}function Gg(t,n,a,r,c){if(_r(n),n.stateNode===null){var f=as,v=a.contextType;typeof v=="object"&&v!==null&&(f=Tn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Bf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},uf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Tn(v):as,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Of(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Bf.enqueueReplaceState(f,f.state,null),Do(n,r,f,c),Co(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var M=n.memoizedProps,B=br(a,M);f.props=B;var j=f.context,et=a.contextType;v=as,typeof et=="object"&&et!==null&&(v=Tn(et));var ft=a.getDerivedStateFromProps;et=typeof ft=="function"||typeof f.getSnapshotBeforeUpdate=="function",M=n.pendingProps!==M,et||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(M||j!==v)&&wg(n,f,r,v),Na=!1;var X=n.memoizedState;f.state=X,Do(n,r,f,c),Co(),j=n.memoizedState,M||X!==j||Na?(typeof ft=="function"&&(Of(n,a,ft,r),j=n.memoizedState),(B=Na||Ag(n,a,B,r,X,j,v))?(et||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),f.props=r,f.state=j,f.context=v,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,ff(t,n),v=n.memoizedProps,et=br(a,v),f.props=et,ft=n.pendingProps,X=f.context,j=a.contextType,B=as,typeof j=="object"&&j!==null&&(B=Tn(j)),M=a.getDerivedStateFromProps,(j=typeof M=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==ft||X!==B)&&wg(n,f,r,B),Na=!1,X=n.memoizedState,f.state=X,Do(n,r,f,c),Co();var $=n.memoizedState;v!==ft||X!==$||Na||t!==null&&t.dependencies!==null&&kl(t.dependencies)?(typeof M=="function"&&(Of(n,a,M,r),$=n.memoizedState),(et=Na||Ag(n,a,et,r,X,$,B)||t!==null&&t.dependencies!==null&&kl(t.dependencies))?(j||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,$,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,$,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=B,r=et):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&X===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,ps(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Mr(n,t.child,null,c),n.child=Mr(n,null,a,c)):dn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=oa(t,n,c),t}function Vg(t,n,a,r){return mr(),n.flags|=256,dn(t,n,a,r),n.child}var If={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hf(t){return{baseLanes:t,cachePool:Um()}}function Gf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ti),t}function kg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),v&&(c=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(he){if(c?za(n):Fa(),(t=Xe)?(t=fv(t,fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Oi,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Em(t),a.return=n,n.child=a,_n=n,Xe=null)):t=null,t===null)throw Da(n);return Hd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(Fa(),c=n.mode,f=cc({mode:"hidden",children:f},c),r=pr(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Hf(a),r.childLanes=Gf(t,v,a),n.memoizedState=If,Bo(null,r)):(za(n),Vf(n,f))}var M=t.memoizedState;if(M!==null){var B=M.dehydrated;if(B!==null)return kx(t,n,f,v,r,B,M,a)}return c?(Fa(),c=r.fallback,f=n.mode,M=t.child,B=M.sibling,r=ea(M,{mode:"hidden",children:r.children}),r.subtreeFlags=M.subtreeFlags&1206910976,B!==null?c=ea(B,c):(c=pr(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Bo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Hf(a):(f=c.cachePool,f!==null?(M=rn._currentValue,f=f.parent!==M?{parent:M,pool:M}:f):f=Um(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Gf(t,v,a),n.memoizedState=If,Bo(t.child,r)):(za(n),a=t.child,t=a.sibling,a=ea(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function Vf(t,n){return n=cc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function cc(t,n){return t=kn(22,t,null,n),t.lanes=0,t}function uc(t,n,a){return Mr(n,t.child,null,a),t=Vf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function kx(t,n,a,r,c,f,v,M){if(a)return n.flags&256?(za(n),n.flags&=-257,uc(t,n,M)):n.memoizedState!==null?(Fa(),n.child=t.child,n.flags|=128,null):(Fa(),f=c.fallback,v=n.mode,c=cc({mode:"visible",children:c.children},v),f=pr(f,v,M,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Mr(n,t.child,null,M),c=n.child,c.memoizedState=Hf(M),c.childLanes=Gf(t,r,M),n.memoizedState=If,Bo(null,c));if(za(n),Hd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Mo({value:c,source:null,stack:null})),uc(t,n,M)}if(on||vr(t,n,M,!1),r=(M&t.childLanes)!==0,on||r){if(Pa.current!==null)return uc(t,n,M);if(r=Ve,r!==null&&(c=Z(r,M),c!==0&&c!==v.retryLane))throw v.retryLane=c,hr(t,c),Wn(r,t,c),zf;return Id(f)||Rc(),uc(t,n,M)}return Id(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Xe=hi(f.nextSibling),_n=n,he=!0,Ca=null,fi=!1,t!==null&&bm(n,t),n=Vf(n,c.children),n.flags|=134221824,n)}function Xg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Vl(t.return,n,a)}function qg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Ql(a)===null&&(n=t),t=t.sibling}return n}function fc(t,n,a,r,c,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=c,v.treeForkCount=f)}function kf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Xf(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var v=An.current;if(n.flags&128)return Uo(n,v),null;var M=(v&2)!==0;if(M?(v=v&1|2,n.flags|=128):v&=1,Uo(n,v),c==="backwards"&&t!==null?(kf(t),dn(t,n,r,a),kf(t)):dn(t,n,r,a),r=he?Eo:0,!M&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xg(t,a,n);else if(t.tag===19)Xg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=qg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,kf(n)),fc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ql(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}fc(n,!0,a,null,f,r);break;case"together":fc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=qg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),fc(n,!1,c,a,f,r)}return n.child}function Yg(t,n,a){var r=n.pendingProps;return Ua(n,n.type,r.value),dn(t,n,r.children,a),n.child}function oa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(vr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ea(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ea(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function qf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&kl(t)))}function Xx(t,n,a){switch(n.tag){case 3:tt(n,n.stateNode.containerInfo),Ua(n,rn,t.memoizedState.cache),mr();break;case 27:case 5:xt(n);break;case 4:tt(n,n.stateNode.containerInfo);break;case 10:Ua(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,gf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return za(n),n.flags|=128,null;r=vr(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?kg(t,n,a):(za(n),t=oa(t,n,a),t!==null?t.sibling:null)}za(n);break;case 19:if(n.flags&128)return Xf(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(vr(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Xf(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Uo(n,An.current),r)break;return null;case 22:return n.lanes=0,zg(t,n,a,n.pendingProps);case 24:Ua(n,rn,t.memoizedState.cache)}return oa(t,n,a)}function Wg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)on=!0;else{if(!qf(t,a)&&(n.flags&128)===0)return on=!1,Xx(t,n,a);on=(t.flags&131072)!==0}else on=!1,he&&(n.flags&1048576)!==0&&Tm(n,Eo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Sr(n.elementType),n.type=t,typeof t=="function")Qu(t)?(r=br(t,r),n.tag=1,n=Gg(null,n,t,r,a)):(n.tag=0,n=Ff(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===q){n.tag=11,n=Og(null,n,t,r,a);break t}else if(c===yt){n.tag=14,n=Bg(null,n,t,r,a);break t}else if(c===dt){n.tag=10,n.type=t,n=Yg(null,n,a);break t}}throw n=Ht(t)||t,Error(s(306,n,""))}}return n;case 0:return Ff(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=br(r,n.pendingProps),Gg(t,n,r,c,a);case 3:t:{if(tt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,ff(t,n),Do(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ua(n,rn,r),r!==f.cache&&rf(n,[rn],a,!0),Co(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Vg(t,n,r,a);break t}else if(r!==c){c=li(Error(s(424)),n),Mo(c),n=Vg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Xe=hi(t.firstChild),_n=n,he=!0,Ca=null,fi=!0,a=zm(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(mr(),r===c){n=oa(t,n,a);break t}dn(t,n,r,a)}n=n.child}return n;case 26:return ps(t,n),t===null?(a=_v(n.type,null,n.pendingProps,null))?n.memoizedState=a:he||(n.stateNode=Q0(n.type,n.pendingProps,L.current,n)):n.memoizedState=_v(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&he&&(r=n.stateNode=pv(n.type,n.pendingProps,L.current),_n=n,fi=!0,c=Xe,Ya(n.type)?(Gd=c,Xe=hi(r.firstChild)):Xe=c),dn(t,n,n.pendingProps.children,a),ps(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&he&&((c=r=Xe)&&(r=FS(r,n.type,n.pendingProps,fi),r!==null?(n.stateNode=r,_n=n,Xe=hi(r.firstChild),fi=!1,c=!0):c=!1),c||Da(n)),xt(n),c=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,r=f.children,Ld(c,f)?r=null:v!==null&&Ld(c,v)&&(n.flags|=32),n.memoizedState!==null&&(c=yf(t,n,Nx,null,null,a),Ls._currentValue=c),ps(t,n),dn(t,n,r,a),n.child;case 6:return t===null&&he&&((t=a=Xe)&&(a=IS(a,n.pendingProps,fi),a!==null?(n.stateNode=a,_n=n,Xe=null,t=!0):t=!1),t||Da(n)),null;case 13:return kg(t,n,a);case 4:return tt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Mr(n,null,r,a):dn(t,n,r,a),n.child;case 11:return Og(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,ps(t,n),dn(t,n,r,a),n.child;case 8:return dn(t,n,n.pendingProps.children,a),n.child;case 12:return dn(t,n,n.pendingProps.children,a),n.child;case 10:return Yg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,_r(n),c=Tn(c),r=r(c),n.flags|=1,dn(t,n,r,a),n.child;case 14:return Bg(t,n,n.type,n.pendingProps,a);case 15:return Pg(t,n,n.type,n.pendingProps,a);case 19:return Xf(t,n,a);case 31:return Vx(t,n,a);case 22:return zg(t,n,a,n.pendingProps);case 24:return _r(n),r=Tn(rn),t===null?(c=lf(),c===null&&(c=Ve,f=sf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},uf(n),Ua(n,rn,c)):((t.lanes&a)!==0&&(ff(t,n),Do(n,null,null,a),Co()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ua(n,rn,r)):(r=f.cache,Ua(n,rn,r),r!==c.cache&&rf(n,[rn],a,!0))),dn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:he&&Hl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:ps(t,n),dn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function la(t){t.flags|=4}function Yf(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Ev(n,r):Ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(R0())t.flags|=8192;else throw Er=Wl,cf}else t.flags&=-16777217}function jg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Mv(n))if(R0())t.flags|=8192;else throw Er=Wl,cf}function dc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ml():536870912,t.lanes|=n,ys|=n)}function Po(t,n){if(!he)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function qx(t,n,a){var r=n.pendingProps;switch(tf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),aa(rn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(os(n)?la(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,nf())),qe(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(la(n),f!==null?(qe(n),jg(n,f)):(qe(n),Yf(n,c,null,r,a))):f?f!==t.memoizedState?(la(n),qe(n),jg(n,f)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&la(n),qe(n),Yf(n,c,t,r,a)),null;case 27:if(ht(n),a=L.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&la(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=_e.current,os(n)?Am(n):(t=pv(c,r,a),n.stateNode=t,la(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&la(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(f=_e.current,os(n))Am(n);else{var v=Wo(L.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(c,{is:r.is}):v.createElement(c)}}f[Tt]=n,f[Dt]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Rn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&la(n)}}return qe(n),n.subtreeFlags&=-33554433,Yf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&la(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=L.current,os(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=_n,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||W0(t.nodeValue,a)),t||Da(n,!0)}else t=Wo(t).createTextNode(r),t[Tt]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=os(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Qn(n),n):(Qn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=os(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Tt]=n}else mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),c=!1}else c=nf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Qn(n),n):(Qn(n),null)}return Qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),dc(n,n.updateQueue),qe(n),null);case 4:return gt(),t===null&&wd(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return aa(n.type),qe(n),null;case 19:if(vf(n),r=n.memoizedState,r===null)return qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Po(r,!1);else{if($e!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Ql(t),f!==null){for(n.flags|=128,Po(r,!1),t=f.updateQueue,n.updateQueue=t,dc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Sm(a,t),a=a.sibling;return Uo(n,An.current&1|2),he&&na(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&V()>Tc&&(n.flags|=128,c=!0,Po(r,!1),n.lanes=4194304)}else{if(!c)if(t=Ql(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,dc(n,t),Po(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!he)return qe(n),null}else 2*V()-r.renderingStartTime>Tc&&a!==536870912&&(n.flags|=128,c=!0,Po(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,f=An.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||he?Uo(n,f):(a=f,wt(bn,n),wt(An,a),Nn===null&&(Nn=n)),he&&na(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return Qn(n),mf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&dc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Kt(xr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),aa(rn),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function Yx(t,n){switch(tf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return aa(rn),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(Qn(n),n.alternate===null)throw Error(s(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Qn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return vf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return aa(n.type),null;case 22:case 23:return Qn(n),mf(),t!==null&&Kt(xr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return aa(rn),null;case 25:return null;default:return null}}function Zg(t,n){switch(tf(n),n.tag){case 3:aa(rn),gt();break;case 26:case 27:case 5:ht(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&Qn(n);break;case 13:Qn(n);break;case 19:vf(n);break;case 10:aa(n.type);break;case 22:case 23:Qn(n),mf(),t!==null&&Kt(xr);break;case 24:aa(rn)}}function zo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==c)}}catch(M){Ne(n,n.return,M)}}function Ia(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var v=r.inst,M=v.destroy;if(M!==void 0){v.destroy=void 0,c=n;var B=a,j=M;try{j()}catch(et){Ne(c,B,et)}}}r=r.next}while(r!==f)}}catch(et){Ne(n,n.return,et)}}function Kg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Im(n,a)}catch(r){Ne(t,t.return,r)}}}function Qg(t,n,a){a.props=br(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ne(t,n,r)}}function Pi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=$i(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=av(f)),r=c.ref;break;case 7:if(t.stateNode===null){var v=new ni(t);m(t.child,!1,PS,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(M){Ne(t,n,M)}}function wn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ne(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ne(t,n,c)}else a.current=null}function hc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)uv(t.stateNode,n[a])}function Jg(t){for(var n=t.return;n!==null&&(jf(n)&&uv(t.stateNode,n.stateNode),!Wf(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(jf(n)&&zS(t.stateNode,n.stateNode),!Wf(n));)n=n.return}function Wf(t){return t.tag===5||t.tag===3||t.tag===27}function jf(t){return t&&t.tag===7&&t.stateNode!==null}function Zf(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ne(t,t.return,c)}}function Kf(t,n,a){try{var r=t.stateNode;_S(r,t.type,a,n),r[Dt]=n}catch(c){Ne(t,t.return,c)}}function $g(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ya(t.type)||t.tag===4}function Qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||$g(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ya(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Jf(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ni)),hc(t,r),we=!0;else if(c!==4&&(c===27&&(hc(t,r),r=null,Ya(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Jf(t,n,a,r),t=t.sibling;t!==null;)Jf(t,n,a,r),t=t.sibling}function pc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),hc(t,r),we=!0;else if(c!==4&&(c===27&&(hc(t,r),r=null,Ya(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(pc(t,n,a,r),t=t.sibling;t!==null;)pc(t,n,a,r),t=t.sibling}function t0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Rn(n,r,a),n[Tt]=t,n[Dt]=a}catch(f){Ne(t,t.return,f)}}var mc=!1,Jn=null;function e0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(mc=!0)}var zi=null;function n0(){var t=zi;return zi=null,t}var Xn=0;function ms(t,n,a,r,c){return Xn=0,i0(t.child,n,a,r,c)}function i0(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var M=Bd(v);r.push(M),M.view&&(f=!0)}else f||Bd(v).view&&(f=!0);mc=!0,nv(v,Xn===0?n:n+"_"+Xn,a),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||i0(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Fi(t,n){for(;t!==null;)t.tag===5?iv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Fi(t.child,n)),t=t.sibling}function gc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(gc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ta(n.default,n.share),n!=="none"&&(ms(t,a,n,null,!1)||Fi(t.child,!1))}t=t.sibling}}function $f(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=$i(r,a),f=ta(r.default,a.paired?r.share:r.enter);f!=="none"?ms(t,c,f,null,!1)?(gc(t),a.paired||n||Ms(t,r.onEnter)):Fi(t.child,!1):gc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)$f(t,n),t=t.sibling;else gc(t)}function td(t){if(Jn!==null&&Jn.size!==0){var n=Jn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ta(a.default,a.share);if(f!=="none"&&(ms(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Ms(t,a.onShare)):Fi(t.child,!1)),n.delete(r),n.size===0)break}}}td(t)}t=t.sibling}}}function ed(t){if(t.tag===30){var n=t.memoizedProps,a=$i(n,t.stateNode),r=Jn!==null?Jn.get(a):void 0,c=ta(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(ms(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,Jn.delete(a),Ms(t,n.onShare)):Ms(t,n.onExit):Fi(t.child,!1)),Jn!==null&&td(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ed(t),t=t.sibling;else Jn!==null&&td(t)}function a0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=$i(n,t.stateNode);n=ta(n.default,n.update),t.flags&=-5,n!=="none"&&ms(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&a0(t);t=t.sibling}}function nd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Fi(t.child,!1))}nd(t)}t=t.sibling}}function vc(t){if(t.tag===30)t.stateNode.paired=null,Fi(t.child,!1),nd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vc(t),t=t.sibling;else nd(t)}function r0(t){for(t=t.child;t!==null;)t.tag===30?Fi(t.child,!1):(t.subtreeFlags&33554432)!==0&&r0(t),t=t.sibling}function id(t,n,a,r,c,f,v){for(var M=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Xn<f.length){var j=f[Xn],et=Bd(B);(j.view||et.view)&&(M=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=j.rect;var X=et.rect;ft=ft.y!==X.y||ft.x!==X.x||ft.height!==X.height||ft.width!==X.width}ft&&(t.flags|=4),et.abs?et=!j.abs:(j=j.rect,et=et.rect,et=j.height!==et.height||j.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&nv(B,Xn===0?a:a+"_"+Xn,c),M&&(t.flags&4)!==0||(zi===null&&(zi=[]),zi.push(B,Xn===0?r:r+"_"+Xn,n.memoizedProps)),Xn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:id(t,n.child,a,r,c,f,v)&&(M=!0));n=n.sibling}return M}function s0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=$i(a,r),f=ta(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var M=t.child;Xn=0,c=id(r,M,c,c,f,v,!1),(t.flags&4)!==0&&c&&Ms(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&s0(t);t=t.sibling}}var yn=!1,Ue=!1,Ii=!1,ad=!1,o0=typeof WeakSet=="function"?WeakSet:Set,xn=null,Hi=!1,Io=!1,_c=!1,rd=!1;function Wx(t,n,a){if(t=t.containerInfo,Dd=Ns,t=fm(t),Xu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var M=0,B=-1,j=-1,et=0,ft=0,X=t,$=null;e:for(;;){for(var Rt;X!==r||f!==0&&X.nodeType!==3||(B=M+f),X!==v||c!==0&&X.nodeType!==3||(j=M+c),X.nodeType===3&&(M+=X.nodeValue.length),(Rt=X.firstChild)!==null;)$=X,X=Rt;for(;;){if(X===t)break e;if($===r&&++et===f&&(B=M),$===v&&++ft===c&&(j=M),(Rt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Rt}r=B===-1||j===-1?null:{start:B,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ud={focusedElem:t,selectionRange:r},Ns=!1,a=(a&335544064)===a,xn=n,n=a?9270:1024;xn!==null;){if(t=xn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&ed(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&e0(t),yc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&ed(r),yc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&e0(t),yc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,xn=r):(a&&a0(t),yc(a))}}Jn=null}function yc(t){for(;xn!==null;){var n=xn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=br(n.type,c);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(M){Ne(n,n.return,M)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Fd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Fd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=$i(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ta(c.default,c.update),c!=="none"&&ms(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,xn=r;break}xn=n.return}}function l0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Gi(t,a),r&4&&zo(5,a);break;case 1:if(Gi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ne(a,a.return,v)}else{var c=br(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ne(a,a.return,v)}}r&64&&Kg(a),r&512&&Pi(a,a.return);break;case 3:if(Gi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Im(t,n)}catch(v){Ne(a,a.return,v)}}break;case 27:n===null&&r&4&&t0(a);case 26:case 5:Gi(t,a),n===null&&r&4&&Zf(a),r&512&&Pi(a,a.return);break;case 12:Gi(t,a);break;case 31:Gi(t,a),r&4&&d0(t,a);break;case 13:Gi(t,a),r&4&&h0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=rS.bind(null,a),HS(t,a))));break;case 22:if(r=a.memoizedState!==null||yn,!r){var f=n!==null&&n.memoizedState!==null||Ue;n=yn,c=Ue,yn=r,(Ue=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ei(t,a,r)):Gi(t,a),yn=n,Ue=c}break;case 30:Gi(t,a),r&512&&Pi(a,a.return);break;case 7:r&512&&Pi(a,a.return);default:Gi(t,a)}}function sd(t,n){for(t=t.child;t!==null;)c0(t,n),t=t.sibling}function c0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){Ne(t,t.return,B)}od(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,we=!0}catch(B){Ne(t,t.return,B)}break;case 18:try{var M=t.stateNode;n?ev(M,!0):ev(t.stateNode,!1)}catch(B){Ne(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&sd(t,n);break;default:sd(t,n)}}function od(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:c0(a,r);break t;case 22:a.memoizedState===null&&od(a,r);break t;default:od(a,r)}}t=t.sibling}}function u0(t){var n=t.alternate;n!==null&&(t.alternate=null,u0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&me(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,qn=!1;function xi(t,n,a){for(a=a.child;a!==null;)f0(t,n,a),a=a.sibling}function f0(t,n,a){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(Me,a)}catch{}switch(a.tag){case 26:Ue||wn(a,n),xi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ue&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ue||wn(a,n),Fo(a);var r=Ke,c=qn;Ya(a.type)&&(Ke=a.stateNode,qn=!1),xi(t,n,a),mv(a.stateNode,a.type,a.memoizedProps),Ke=r,qn=c;break;case 5:Ue||wn(a,n),Fo(a);case 6:if(a.tag===6&&Fo(a),r=Ke,c=qn,Ke=null,xi(t,n,a),Ke=r,qn=c,Ke!==null)if(qn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode),we=!0}catch(f){Ne(a,n,f)}else try{Ke.removeChild(a.stateNode),we=!0}catch(f){Ne(a,n,f)}break;case 18:Ke!==null&&(qn?(t=Ke,tv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Os(t)):tv(Ke,a.stateNode));break;case 4:r=Ke,c=qn,Ke=a.stateNode.containerInfo,qn=!0,xi(t,n,a),Ke=r,qn=c;break;case 0:case 11:case 14:case 15:Ia(2,a,n),Ue||Ia(4,a,n),xi(t,n,a);break;case 1:Ue||(wn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Qg(a,n,r)),xi(t,n,a);break;case 21:xi(t,n,a);break;case 22:Ue=(r=Ue)||a.memoizedState!==null,xi(t,n,a),Ue=r;break;case 30:wn(a,n),xi(t,n,a);break;case 7:Ue||wn(a,n),xi(t,n,a);break;default:xi(t,n,a)}}function d0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Os(t)}catch(a){Ne(n,n.return,a)}}}function h0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Os(t)}catch(a){Ne(n,n.return,a)}}function jx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new o0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new o0),n;default:throw Error(s(435,t.tag))}}function xc(t,n){var a=jx(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=sS.bind(null,t,r);r.then(c,c)}})}function In(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],v=t,M=n,B=M;t:for(;B!==null;){switch(B.tag){case 27:if(Ya(B.type)){Ke=B.stateNode,qn=!1;break t}break;case 5:Ke=B.stateNode,qn=!1;break t;case 3:case 4:Ke=B.stateNode.containerInfo,qn=!0;break t}B=B.return}if(Ke===null)throw Error(s(160));f0(v,M,f),Ke=null,qn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)p0(n,t,a),n=n.sibling}var Si=null;function p0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}In(n,t,a),Hn(t),c&4&&(Ia(3,t,t.return),zo(3,t),Ia(5,t,t.return));break;case 1:In(n,t,a),Hn(t),c&512&&(Ue||r===null||wn(r,r.return)),c&64&&yn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Si,In(n,t,a),Hn(t),c&512&&(Ue||r===null||wn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(yn)t.stateNode=Q0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ke]||r[Tt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Rn(r,n,a),r[Tt]=t,We(r),n=r;break t;case"link":if(f=Sv("link","href",c).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=c.createElement(n),Rn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=Sv("meta","content",c).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=c.createElement(n),Rn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tt]=t,We(r),n=r}t.stateNode=n}else yn||qd(f,t.type,t.stateNode);else t.stateNode=xv(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ue||n.parentNode.removeChild(n)):c.count--,a===null?yn||qd(f,t.type,t.stateNode):xv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Kf(t,t.memoizedProps,r.memoizedProps);break;case 27:In(n,t,a),Hn(t),c&512&&(Ue||r===null||wn(r,r.return)),r!==null&&c&4&&Kf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Ii,Ii=!1,In(n,t,a),Ii=f,Hn(t),c&512&&(Ue||r===null||wn(r,r.return)),t.flags&32){n=t.stateNode;try{Qr(n,""),we=!0}catch(et){Ne(t,t.return,et)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Kf(t,n,r!==null?r.memoizedProps:n)),c&1024&&(ad=!0);break;case 6:if(In(n,t,a),Hn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,we=!0}catch(et){Ne(t,t.return,et)}}break;case 3:if(we=!1,Bc=null,f=Si,Si=jo(n.containerInfo),In(n,t,a),Si=f,Hn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Os(n.containerInfo)}catch(et){Ne(t,t.return,et)}ad&&(ad=!1,m0(t)),we=!1;break;case 4:c=Ii,Ii=yn,r=Bp(),f=Si,Si=jo(t.stateNode.containerInfo),In(n,t,a),Hn(t),Si=f,we&&Io&&(_c=!0),we=r,Ii=c;break;case 12:In(n,t,a),Hn(t);break;case 31:In(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 13:In(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mc=V()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 22:f=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var M=yn,B=Ue,j=Ii;yn=M||f,Ii=j||f,Ue=B||v,In(n,t,a),Ue=B,Ii=j,yn=M,Hn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||yn||Ue||(n=v||Ue,a=yn,r=Ue,yn=f||yn,Ue=n,Ha(t,2),yn=a,Ue=r),!f&&Ii||sd(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,xc(t,a))));break;case 19:In(n,t,a),Hn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 30:c&512&&(Ue||r===null||wn(r,r.return)),c=Bp(),f=Io,v=(a&335544064)===a,M=t.memoizedProps,Io=v&&ta(M.default,M.update)!=="none",In(n,t,a),Hn(t),v&&r!==null&&we&&(t.flags|=4),Io=f,we=c;break;case 21:break;case 7:c&512&&(Ue||r===null||wn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:In(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if($g(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(jf(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Wf(c))break;c=c.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var M=a.stateNode,B=Qf(t);pc(t,B,M,v);break;case 5:var j=a.stateNode;a.flags&32&&(Qr(j,""),a.flags&=-33);var et=Qf(t);pc(t,et,j,v);break;case 3:case 4:var ft=a.stateNode.containerInfo,X=Qf(t);Jf(t,X,ft,v);break;default:throw Error(s(161))}}catch($){Ne(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function m0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;m0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ns=!0,n.reset(),Ns=!1),t=t.sibling}}function gs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)g0(n,t),n=n.sibling;else s0(n)}function g0(t,n){var a=t.alternate;if(a===null)$f(t,!1);else switch(t.tag){case 3:if(rd=Hi=!1,n0(),gs(n,t),!Hi&&!_c){if(t=zi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];iv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),rd=!0}zi=null;break;case 5:gs(n,t);break;case 4:r=Hi,Hi=!1,gs(n,t),Hi&&(_c=!0),Hi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?$f(t,!1):gs(n,t));break;case 30:r=Hi,c=n0(),Hi=!1,gs(n,t),Hi&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=$i(f,v),v=$i(a.memoizedProps,v);var M=ta(f.default,f.update);M==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Xn=0,n=id(t,a,n,v,M,f,!0),Xn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ms(t,t.memoizedProps.onUpdate),zi=c):c!==null&&(c.push.apply(c,zi),zi=c),Hi=(t.flags&32)!==0?!0:r;break;default:gs(n,t)}}function Gi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)l0(t,n.alternate,n),n=n.sibling}function Ha(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ia(4,a,a.return),Ha(a,r);break;case 1:wn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Qg(a,a.return,c),Ha(a,r);break;case 27:(r&2)!==0&&mv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||Fo(a),Ha(a,r);break;case 6:Fo(a);break;case 26:wn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ue||c.parentNode.removeChild(c),Ha(a,r);break;case 22:a.memoizedState===null&&Ha(a,r);break;case 30:wn(a,a.return),Ha(a,r);break;case 7:wn(a,a.return);default:Ha(a,r)}t=t.sibling}}function Ei(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,v=f.flags,M=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ei(c,f,a),zo(4,f);break;case 1:if(Ei(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(et){Ne(r,r.return,et)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)Fm(j[c],B)}catch(et){Ne(r,r.return,et)}}M&&v&64&&Kg(f),Pi(f,f.return);break;case 27:(a&2)!==0&&t0(f);case 5:f.tag!==5&&f.tag!==27||Jg(f),Ei(c,f,a),M&&r===null&&v&4&&Zf(f),Pi(f,f.return);break;case 6:Jg(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||yn||qd(jo(B.ownerDocument),f.type,B),Ei(c,f,a),M&&r===null&&v&4&&Zf(f),Pi(f,f.return);break;case 12:Ei(c,f,a);break;case 31:Ei(c,f,a),M&&v&4&&d0(c,f);break;case 13:Ei(c,f,a),M&&v&4&&h0(c,f);break;case 22:f.memoizedState===null&&Ei(c,f,a),Pi(f,f.return);break;case 30:Ei(c,f,a),Pi(f,f.return);break;case 7:Pi(f,f.return);default:Ei(c,f,a)}n=n.sibling}}function ld(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&To(a))}function cd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&To(t))}function di(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)v0(t,n,a,r),n=n.sibling;else c&&r0(n)}function v0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&vc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:di(t,n,a,r),f&2048&&zo(9,n);break;case 1:di(t,n,a,r);break;case 3:di(t,n,a,r),c&&rd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&To(f)));break;case 12:if(f&2048){di(t,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,M=v.id,B=v.onPostCommit;typeof B=="function"&&B(M,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(j){Ne(n,n.return,j)}}else di(t,n,a,r);break;case 31:di(t,n,a,r);break;case 13:di(t,n,a,r);break;case 23:break;case 22:v=n.stateNode,M=n.alternate,n.memoizedState!==null?(c&&M!==null&&M.memoizedState===null&&vc(M),v._visibility&2?di(t,n,a,r):Ho(t,n)):(c&&M!==null&&M.memoizedState!==null&&vc(n),v._visibility&2?di(t,n,a,r):(v._visibility|=2,vs(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&ld(M,n);break;case 24:di(t,n,a,r),f&2048&&cd(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Fi(f.child,!0),Fi(n.child,!0))),di(t,n,a,r);break;default:di(t,n,a,r)}}function vs(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,M=a,B=r,j=v.flags;switch(v.tag){case 0:case 11:case 15:vs(f,v,M,B,c),zo(8,v);break;case 23:break;case 22:var et=v.stateNode;v.memoizedState!==null?et._visibility&2?vs(f,v,M,B,c):Ho(f,v):(et._visibility|=2,vs(f,v,M,B,c)),c&&j&2048&&ld(v.alternate,v);break;case 24:vs(f,v,M,B,c),c&&j&2048&&cd(v.alternate,v);break;default:vs(f,v,M,B,c)}n=n.sibling}}function Ho(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Ho(a,r),c&2048&&ld(r.alternate,r);break;case 24:Ho(a,r),c&2048&&cd(r.alternate,r);break;default:Ho(a,r)}n=n.sibling}}var Ar=8192;function wr(t,n,a){if(t.subtreeFlags&Ar)for(t=t.child;t!==null;)_0(t,n,a),t=t.sibling}function _0(t,n,a){switch(t.tag){case 26:wr(t,n,a),t.flags&Ar&&(t.memoizedState!==null?tE(a,Si,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&bv(a,t)));break;case 5:wr(t,n,a),t.flags&Ar&&(t=t.stateNode,(n&335544128)===n&&bv(a,t));break;case 3:case 4:var r=Si;Si=jo(t.stateNode.containerInfo),wr(t,n,a),Si=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ar,Ar=16777216,wr(t,n,a),Ar=r):wr(t,n,a));break;case 30:if((t.flags&Ar)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,Jn===null&&(Jn=new Map),Jn.set(r,c)}wr(t,n,a);break;default:wr(t,n,a)}}function y0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Go(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,S0(r,t)}y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)x0(t),t=t.sibling}function x0(t){switch(t.tag){case 0:case 11:case 15:Go(t),t.flags&2048&&Ia(9,t,t.return);break;case 3:Go(t);break;case 12:Go(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Sc(t)):Go(t);break;default:Go(t)}}function Sc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,S0(r,t)}y0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ia(8,n,n.return),Sc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Sc(n));break;default:Sc(n)}t=t.sibling}}function S0(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Ia(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,xn=r;else t:for(a=t;xn!==null;){r=xn;var c=r.sibling,f=r.return;if(u0(r),r===a){xn=null;break t}if(c!==null){c.return=f,xn=c;break t}xn=f}}}var Zx={getCacheForType:function(t){var n=Tn(rn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Tn(rn).controller.signal}},Kx=typeof WeakMap=="function"?WeakMap:Map,De=0,Ve=null,ge=null,xe=0,Le=0,$n=null,Ga=!1,_s=!1,ud=!1,ca=0,$e=0,Va=0,Rr=0,Ec=0,ti=0,ys=0,Vo=null,Yn=null,fd=!1,Mc=0,E0=0,Tc=1/0,bc=null,ka=null,Qe=0,Mi=null,Cr=null,Vi=0,dd=0,hd=null,M0=null,xs=null,Ss=null,Es=null,ko=0,Ac=null;function ei(){return(De&2)!==0&&xe!==0?xe&-xe:At.T!==null?Md():K()}function T0(){if(ti===0)if((xe&536870912)===0||he){var t=cr;cr<<=1,(cr&3932160)===0&&(cr=262144),ti=t}else ti=536870912;return t=bn.current,t!==null&&(t.flags|=32),ti}function Ms(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=av($i(t.memoizedProps,a))),Ss===null&&(Ss=[]),Ss.push(n.bind(null,r))}}function Wn(t,n,a){(t===Ve&&(Le===2||Le===9)||t.cancelPendingCommit!==null)&&(Ts(t,0),Xa(t,xe,ti,!1)),ur(t,a),((De&2)===0||t!==Ve)&&(t===Ve&&((De&2)===0&&(Rr|=a),$e===4&&Xa(t,xe,ti,!1)),ki(t))}function b0(t,n,a){if((De&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ta(t,n),c=r?$x(t,n):md(t,n,!0),f=r;do{if(c===0){_s&&!r&&Xa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Qx(a)){c=md(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var M=t;c=Vo;var B=M.current.memoizedState.isDehydrated;if(B&&(Ts(M,v).flags|=256),v=md(M,v,!1),v!==2&&v!==6){if(ud&&!B){M.errorRecoveryDisabledLanes|=f,Rr|=f,c=4;break t}f=Yn,Yn=c,f!==null&&(Yn===null?Yn=f:Yn.push.apply(Yn,f))}c=v}if(f=!1,c!==2)continue}}if(c===1){Ts(t,0),Xa(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Xa(r,n,ti,!Ga);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Mc+300-V(),10<c)){if(Xa(r,n,ti,!Ga),Zi(r,0,!0)!==0)break t;Vi=n,r.timeoutHandle=Od(A0.bind(null,r,a,Yn,bc,fd,n,ti,Rr,ys,Ga,f,"Throttled",-0,0),c);break t}A0(r,a,Yn,bc,fd,n,ti,Rr,ys,Ga,f,null,-0,0)}}break}while(!0);ki(t)}function A0(t,n,a,r,c,f,v,M,B,j,et,ft,X,$){t.timeoutHandle=-1;var Rt=n.subtreeFlags,Vt=(f&335544064)===f;if(ft=null,(Vt||Rt&8192||(Rt&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ni},Jn=null,_0(n,f,ft),Vt&&(Rt=ft,Vt=t.containerInfo,Vt=(Vt.nodeType===9?Vt:Vt.ownerDocument).__reactViewTransition,Vt!=null&&(Rt.count++,Rt.waitingForViewTransition=!0,Rt=Qo.bind(Rt),Vt.finished.then(Rt,Rt))),Rt=(f&62914560)===f?Mc-V():(f&4194048)===f?E0-V():0,Rt=eE(ft,Rt),Rt!==null)){Vi=f,t.cancelPendingCommit=Rt(O0.bind(null,t,n,f,a,r,c,v,M,B,j,et,ft,null,X,$)),Xa(t,f,v,!j);return}O0(t,n,f,a,r,c,v,M,B,j,et,ft)}function Qx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!Kn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Xa(t,n,a,r){n=uo(t,n),n&=~Ec,n&=~Rr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Un(c),v=1<<f;r[f]=-1,c&=~v}a!==0&&Tl(t,a,n)}function wc(){return(De&6)===0?(Xo(0),!1):!0}function pd(){if(ge!==null){if(Le===0)var t=ge.return;else t=ge,ia=gr=null,Ef(t),us=null,wo=0,t=ge;for(;t!==null;)Zg(t.alternate,t),t=t.return;ge=null}}function Ts(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,SS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Vi=0,pd(),Ve=t,ge=a=ea(t.current,null),xe=n,Le=0,$n=null,Ga=!1,_s=Ta(t,n),ud=!1,ys=ti=Ec=Rr=Va=$e=0,Yn=Vo=null,fd=!1,ca=uo(t,n),Bl(),a}function w0(t,n){ce=null,At.H=sc,n===cs||n===Yl?(n=Om(),Le=3):n===cf?(n=Om(),Le=4):Le=n===zf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,ge===null&&($e=1,oc(t,li(n,t.current)))}function R0(){var t=bn.current;return t===null?!0:(xe&4194048)===xe?Nn===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Nn:!1}function C0(){var t=At.H;return At.H=sc,t===null?sc:t}function D0(){var t=At.A;return At.A=Zx,t}function Rc(){$e=4,Ga||(xe&4194048)!==xe&&bn.current!==null||(_s=!0),(Va&134217727)===0&&(Rr&134217727)===0||Ve===null||Xa(Ve,xe,ti,!1)}function md(t,n,a){var r=De;De|=2;var c=C0(),f=D0();(Ve!==t||xe!==n)&&(bc=null,Ts(t,n)),n=!1;var v=$e;t:do try{if(Le!==0&&ge!==null){var M=ge,B=$n;switch(Le){case 8:pd(),v=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var j=Le;if(Le=0,$n=null,bs(t,M,B,j),a&&_s){v=0;break t}break;default:j=Le,Le=0,$n=null,bs(t,M,B,j)}}Jx(),v=$e;break}catch(et){w0(t,et)}while(!0);return n&&t.shellSuspendCounter++,ia=gr=null,De=r,At.H=c,At.A=f,ge===null&&(Ve=null,xe=0,Bl()),v}function Jx(){for(;ge!==null;)U0(ge)}function $x(t,n){var a=De;De|=2;var r=C0(),c=D0();Ve!==t||xe!==n?(bc=null,Tc=V()+500,Ts(t,n)):_s=Ta(t,n);t:do try{if(Le!==0&&ge!==null){n=ge;var f=$n;e:switch(Le){case 1:Le=0,$n=null,bs(t,n,f,1);break;case 2:case 9:if(Lm(f)){Le=0,$n=null,L0(n);break}n=function(){Le!==2&&Le!==9||Ve!==t||(Le=7),ki(t)},f.then(n,n);break t;case 3:Le=7;break t;case 4:Le=5;break t;case 7:Lm(f)?(Le=0,$n=null,L0(n)):(Le=0,$n=null,bs(t,n,f,7));break;case 5:var v=null;switch(ge.tag){case 26:v=ge.memoizedState;case 5:case 27:var M=ge;if(v?Mv(v):M.stateNode.complete){Le=0,$n=null;var B=M.sibling;if(B!==null)ge=B;else{var j=M.return;j!==null?(ge=j,Cc(j)):ge=null}break e}}Le=0,$n=null,bs(t,n,f,5);break;case 6:Le=0,$n=null,bs(t,n,f,6);break;case 8:pd(),$e=6;break t;default:throw Error(s(462))}}tS();break}catch(et){w0(t,et)}while(!0);return ia=gr=null,At.H=r,At.A=c,De=a,ge!==null?0:(Ve=null,xe=0,Bl(),$e)}function tS(){for(;ge!==null&&!le();)U0(ge)}function U0(t){var n=Wg(t.alternate,t,ca);t.memoizedProps=t.pendingProps,n===null?Cc(t):ge=n}function L0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Hg(a,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=Hg(a,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:Ef(n);var r=n;r===_n&&(he?(Gl(r),r.tag===5&&r.stateNode!=null&&(Xe=r.stateNode)):(Gl(r),he=!0));default:Zg(a,n),n=ge=Sm(n,ca),n=Wg(a,n,ca)}t.memoizedProps=t.pendingProps,n===null?Cc(t):ge=n}function bs(t,n,a,r){ia=gr=null,Ef(n),us=null,wo=0;var c=n.return;try{if(Gx(t,c,n,a,xe)){$e=1,oc(t,li(a,t.current)),ge=null;return}}catch(f){if(c!==null)throw ge=c,f;$e=1,oc(t,li(a,t.current)),ge=null;return}n.flags&32768?(he||r===1?t=!0:_s||(xe&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),N0(n,t)):Cc(n)}function Cc(t){var n=t;do{if((n.flags&32768)!==0){N0(n,Ga);return}t=n.return;var a=qx(n.alternate,n,ca);if(a!==null){ge=a;return}if(n=n.sibling,n!==null){ge=n;return}ge=n=t}while(n!==null);$e===0&&($e=5)}function N0(t,n){do{var a=Yx(t.alternate,t);if(a!==null){a.flags&=32767,ge=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ge=t;return}ge=t=a}while(t!==null);$e=6,ge=null}function O0(t,n,a,r,c,f,v,M,B,j,et,ft){t.cancelPendingCommit=null;do Dc();while(Qe!==0);if((De&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ve&&(ge=Ve=null,xe=0),Cr=n,Mi=t,Vi=a,hd=c,M0=r,eS(t,n,a,v,M,B,ft)}}function eS(t,n,a,r,c,f,v){var M=n.lanes|n.childLanes;if(dd=M,M|=Zu,Au(t,a,M,r,c,f),Ss=null,(a&335544064)===a?(Es=Cx(t),r=10262):(Es=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,oS(Ot,function(){return yd(),null})):(t.callbackNode=null,t.callbackPriority=0),mc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,c=zt.p,zt.p=2,f=De,De|=4;try{Wx(t,n,a)}finally{De=f,zt.p=c,At.T=r}}Qe=1,mc?xs=wS(v,t.containerInfo,Es,gd,vd,iS,_d,yd,nS):(gd(),vd(),_d())}function nS(t){if(Qe!==0){var n=Mi.onRecoverableError;n(t,{componentStack:null})}}function iS(){Qe===3&&(Qe=0,g0(Cr,Mi),Qe=4)}function gd(){if(Qe===1){Qe=0;var t=Mi,n=Cr,a=Vi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var c=zt.p;zt.p=2;var f=De;De|=4;try{Io=_c=!1,p0(n,t,a),a=Ud;var v=fm(t.containerInfo),M=a.focusedElem,B=a.selectionRange;if(v!==M&&M&&M.ownerDocument&&um(M.ownerDocument.documentElement,M)){if(B!==null&&Xu(M)){var j=B.start,et=B.end;if(et===void 0&&(et=j),"selectionStart"in M)M.selectionStart=j,M.selectionEnd=Math.min(et,M.value.length);else{var ft=M.ownerDocument||document,X=ft&&ft.defaultView||window;if(X.getSelection){var $=X.getSelection(),Rt=M.textContent.length,Vt=Math.min(B.start,Rt),ue=B.end===void 0?Vt:Math.min(B.end,Rt);!$.extend&&Vt>ue&&(v=ue,ue=Vt,Vt=v);var W=cm(M,Vt),F=cm(M,ue);if(W&&F&&($.rangeCount!==1||$.anchorNode!==W.node||$.anchorOffset!==W.offset||$.focusNode!==F.node||$.focusOffset!==F.offset)){var J=ft.createRange();J.setStart(W.node,W.offset),$.removeAllRanges(),Vt>ue?($.addRange(J),$.extend(F.node,F.offset)):(J.setEnd(F.node,F.offset),$.addRange(J))}}}}for(ft=[],$=M;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<ft.length;M++){var ut=ft[M];ut.element.scrollLeft=ut.left,ut.element.scrollTop=ut.top}}Ns=!!Dd,Ud=Dd=null}finally{De=f,zt.p=c,At.T=r}}t.current=n,Qe=2}}function vd(){if(Qe===2){Qe=0;var t=Mi,n=Cr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var r=zt.p;zt.p=2;var c=De;De|=4;try{l0(t,n.alternate,n)}finally{De=c,zt.p=r,At.T=a}}Qe=3}}function _d(){if(Qe===4||Qe===3){Qe=0;var t=xs;xs=null,Be();var n=Mi,a=Cr,r=Vi,c=M0,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?Qe=5:(Qe=0,Cr=Mi=null,B0(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ka=null),at(r),a=a.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(Me,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=At.T,f=zt.p,zt.p=2,At.T=null;try{for(var v=n.onRecoverableError,M=0;M<c.length;M++){var B=c[M];v(B.value,{componentStack:B.stack})}}finally{At.T=a,zt.p=f}}if(c=Ss,v=Es,Es=null,c!==null&&(Ss=null,v===null&&(v=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(v),a!==void 0&&t.finished.finally(a);(Vi&3)!==0&&Dc(),ki(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Ac?ko++:(ko=0,Ac=n):(ko=0,Ac=null),Xo(0)}}function B0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,To(n)))}function Dc(){return xs!==null&&(xs.skipTransition(),xs=null),gd(),vd(),_d(),yd()}function yd(){if(Qe!==5)return!1;var t=Mi,n=dd;dd=0;var a=at(Vi),r=At.T,c=zt.p;try{zt.p=32>a?32:a,At.T=null,a=hd,hd=null;var f=Mi,v=Vi;if(Qe=0,Cr=Mi=null,Vi=0,(De&6)!==0)throw Error(s(331));var M=De;if(De|=4,x0(f.current),v0(f,f.current,v,a),De=M,Xo(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(Me,f)}catch{}return!0}finally{zt.p=c,At.T=r,B0(t,n)}}function P0(t,n,a){n=li(a,n),n=Pf(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(ur(t,2),ki(t))}function Ne(t,n,a){if(t.tag===3)P0(t,t,a);else for(;n!==null;){if(n.tag===3){P0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=li(a,t),a=Lg(2),r=Ba(n,a,2),r!==null&&(Ng(a,r,n,t),ur(r,2),ki(r));break}}n=n.return}}function xd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new Kx;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(ud=!0,c.add(a),t=aS.bind(null,t,n,a),n.then(t,t))}function aS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ve===t&&(xe&a)===a&&(($e===4||$e===3&&(xe&62914560)===xe&&300>V()-Mc)&&(De&2)===0?Ts(t,0):Ec|=a,ys===xe&&(ys=0)),ki(t)}function z0(t,n){n===0&&(n=Ml()),t=hr(t,n),t!==null&&(ur(t,n),ki(t))}function rS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),z0(t,a)}function sS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),z0(t,a)}function oS(t,n){return It(t,n)}var As=null,ws=null,Sd=!1,Uc=!1,Ed=!1,qa=0;function ki(t){t!==ws&&t.next===null&&(ws===null?As=ws=t:ws=ws.next=t),Uc=!0,Sd||(Sd=!0,cS())}function Xo(t,n){if(!Ed&&Uc){Ed=!0;do for(var a=!1,r=As;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var v=r.suspendedLanes,M=r.pingedLanes;f=(1<<31-Un(42|t)+1)-1,f&=c&~(v&~M),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,G0(r,f))}else f=xe,f=Zi(r,r===Ve?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ta(r,f)||(a=!0,G0(r,f));r=r.next}while(a);Ed=!1}}function lS(){F0()}function F0(){Uc=Sd=!1;var t=0;qa!==0&&xS()&&(t=qa);for(var n=V(),a=null,r=As;r!==null;){var c=r.next,f=I0(r,n);f===0?(r.next=null,a===null?As=c:a.next=c,c===null&&(ws=a)):(a=r,(t!==0||(f&3)!==0)&&(Uc=!0)),r=c}Qe!==0&&Qe!==5||Xo(t),qa!==0&&(qa=0)}function I0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-Un(f),M=1<<v,B=c[v];B===-1?((M&a)===0||(M&r)!==0)&&(c[v]=bu(M,n)):B<=n&&(t.expiredLanes|=M),f&=~M}if(n=Ve,a=xe,a=Zi(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Le===2||Le===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&pe(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ta(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&pe(r),at(a)){case 2:case 8:a=_t;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return r=H0.bind(null,t),a=It(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&pe(r),t.callbackPriority=2,t.callbackNode=null,2}function H0(t,n){if(Qe!==0&&Qe!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Dc()&&t.callbackNode!==a)return null;var r=xe;return r=Zi(t,t===Ve?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(b0(t,r,n),I0(t,V()),t.callbackNode!=null&&t.callbackNode===a?H0.bind(null,t):null)}function G0(t,n){if(Dc())return null;b0(t,n,!0)}function cS(){ES(function(){(De&6)!==0?It(ct,lS):F0()})}function Md(){if(qa===0){var t=yr;t===0&&(t=lr,lr<<=1,(lr&261888)===0&&(lr=256)),qa=t}return qa}function V0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:wl(t)}function uS(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=V0((c[Dt]||null).action),v=r.submitter;v&&(n=(n=v[Dt]||null)?V0(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var M=new Ul("action","action",null,r,c);t.push({event:M,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(qa!==0){var B=new FormData(c,v);Uf(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(M.preventDefault(),B=new FormData(c,v),Uf(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var Td=0;Td<ju.length;Td++){var bd=ju[Td],fS=bd.toLowerCase(),dS=bd[0].toUpperCase()+bd.slice(1);yi(fS,"on"+dS)}yi(pm,"onAnimationEnd"),yi(mm,"onAnimationIteration"),yi(gm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(Sx,"onTransitionRun"),yi(Ex,"onTransitionStart"),yi(Mx,"onTransitionCancel"),yi(vm,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),an("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),an("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),an("onBeforeInput",["compositionend","keypress","textInput","paste"]),an("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function k0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var M=r[v],B=M.instance,j=M.currentTarget;if(M=M.listener,B!==f&&c.isPropagationStopped())break t;f=M,c.currentTarget=j;try{f(c)}catch(et){Ol(et)}c.currentTarget=null,f=B}else for(v=0;v<r.length;v++){if(M=r[v],B=M.instance,j=M.currentTarget,M=M.listener,B!==f&&c.isPropagationStopped())break t;f=M,c.currentTarget=j;try{f(c)}catch(et){Ol(et)}c.currentTarget=null,f=B}}}}function ve(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var r=t+"__bubble";a.has(r)||(X0(n,t,2,!1),a.add(r))}function Ad(t,n,a){var r=0;n&&(r|=4),X0(a,t,r,n)}var Lc="_reactListening"+Math.random().toString(36).slice(2);function wd(t){if(!t[Lc]){t[Lc]=!0,ba.forEach(function(a){a!=="selectionchange"&&(hS.has(a)||Ad(a,!1,t),Ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Lc]||(n[Lc]=!0,Ad("selectionchange",!1,n))}}function X0(t,n,a,r){switch(Nv(n)){case 2:var c=rE;break;case 8:c=sE;break;default:c=Wd}a=c.bind(null,n,a,t),c=void 0,!Ou||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Rd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var M=r.stateNode.containerInfo;if(M===c)break;if(v===4)for(v=r.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===c)return;v=v.return}for(;M!==null;){if(v=Yt(M),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){r=f=v;continue t}M=M.parentNode}}r=r.return}Xp(function(){var j=f,et=Lu(a),ft=[];t:{var X=_m.get(t);if(X!==void 0){var $=Ul,Rt=t;switch(t){case"keypress":if(Cl(a)===0)break t;case"keydown":case"keyup":$=Qy;break;case"focusin":Rt="focus",$=Fu;break;case"focusout":Rt="blur",$=Fu;break;case"beforeblur":case"afterblur":$=Fu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=nx;break;case pm:case mm:case gm:$=Vy;break;case vm:$=ax;break;case"scroll":case"scrollend":$=zy;break;case"wheel":$=sx;break;case"copy":case"cut":case"paste":$=Xy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Zp;break;case"submit":$=tx;break;case"toggle":case"beforetoggle":$=lx}var Vt=(n&4)!==0,ue=!Vt&&(t==="scroll"||t==="scrollend"),W=Vt?X!==null?X+"Capture":null:X;Vt=[];for(var F=j,J;F!==null;){var ut=F;if(J=ut.stateNode,ut=ut.tag,ut!==5&&ut!==26&&ut!==27||J===null||W===null||(ut=ho(F,W),ut!=null&&Vt.push(Yo(F,ut,J))),ue)break;F=F.return}0<Vt.length&&(X=new $(X,Rt,null,a,et),ft.push({event:X,listeners:Vt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&a!==Uu&&(Rt=a.relatedTarget||a.fromElement)&&(Yt(Rt)||Rt[Qt]))break t;(X||$)&&(Rt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=a.relatedTarget||a.toElement,X=j,$=$?Yt($):null,$!==null&&(ue=u($),Vt=$.tag,$!==ue||Vt!==5&&Vt!==27&&Vt!==6)&&($=null)):(X=null,$=j),X!==$&&(Vt=Wp,ut="onMouseLeave",W="onMouseEnter",F="mouse",(t==="pointerout"||t==="pointerover")&&(Vt=Zp,ut="onPointerLeave",W="onPointerEnter",F="pointer"),ue=X==null?Rt:ye(X),J=$==null?Rt:ye($),Rt=new Vt(ut,F+"leave",X,a,et),Rt.target=ue,Rt.relatedTarget=J,ut=null,Yt(et)===j&&(Vt=new Vt(W,F+"enter",$,a,et),Vt.target=J,Vt.relatedTarget=ue,ut=Vt),ue=ut,Vt=X&&$?G(X,$,pS):null,X!==null&&q0(ft,Rt,X,Vt,!1),$!==null&&ue!==null&&q0(ft,ue,$,Vt,!0)))}t:{if(X=j?ye(j):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=im;else if(em(X))if(am)Ft=_x;else{Ft=gx;var Se=mx}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?j&&Du(j.elementType)&&(Ft=im):Ft=vx;if(Ft&&(Ft=Ft(t,j))){nm(ft,Ft,a,et);break t}Se&&Se(t,X,j)}switch(Se=j?ye(j):window,t){case"focusin":(em(Se)||Se.contentEditable==="true")&&(es=Se,qu=j,So=null);break;case"focusout":So=qu=es=null;break;case"mousedown":Yu=!0;break;case"contextmenu":case"mouseup":case"dragend":Yu=!1,dm(ft,a,et);break;case"selectionchange":if(xx)break;case"keydown":case"keyup":dm(ft,a,et)}var jt;if(Hu)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else ts?$p(t,a)&&(te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(te="onCompositionStart");te&&(Kp&&a.locale!=="ko"&&(ts||te!=="onCompositionStart"?te==="onCompositionEnd"&&ts&&(jt=qp()):(Aa=et,Bu="value"in Aa?Aa.value:Aa.textContent,ts=!0)),Se=Nc(j,te),0<Se.length&&(te=new jp(te,t,null,a,et),ft.push({event:te,listeners:Se}),jt?te.data=jt:(jt=tm(a),jt!==null&&(te.data=jt)))),(jt=ux?fx(t,a):dx(t,a))&&(te=Nc(j,"onBeforeInput"),0<te.length&&(Se=new jp("onBeforeInput","beforeinput",null,a,et),ft.push({event:Se,listeners:te}),Se.data=jt)),uS(ft,t,j,a,et)}k0(ft,n)})}function Yo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Nc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=ho(t,a),c!=null&&r.unshift(Yo(t,c,f)),c=ho(t,n),c!=null&&r.push(Yo(t,c,f))),t.tag===3)return r;t=t.return}return[]}function pS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function q0(t,n,a,r,c){for(var f=n._reactName,v=[];a!==null&&a!==r;){var M=a,B=M.alternate,j=M.stateNode;if(M=M.tag,B!==null&&B===r)break;M!==5&&M!==26&&M!==27||j===null||(B=j,c?(j=ho(a,f),j!=null&&v.unshift(Yo(a,j,B))):c||(j=ho(a,f),j!=null&&v.push(Yo(a,j,B)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var mS=/\r\n?/g,gS=/\u0000|\uFFFD/g;function Y0(t){return(typeof t=="string"?t:""+t).replace(mS,`
`).replace(gS,"")}function W0(t,n){return n=Y0(n),Y0(t)===n}function Oe(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Qr(t,""+r);else return;break;case"className":Al(t,"class",r);break;case"tabIndex":Al(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Al(t,a,r);break;case"style":Vp(t,r,f);return;case"data":if(n!=="object"){Al(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=wl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Oe(t,n,"name",c.name,c,null),Oe(t,n,"formEncType",c.formEncType,c,null),Oe(t,n,"formMethod",c.formMethod,c,null),Oe(t,n,"formTarget",c.formTarget,c,null)):(Oe(t,n,"encType",c.encType,c,null),Oe(t,n,"method",c.method,c,null),Oe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=wl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ni);return;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=wl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),bl(t,"popover",r);break;case"xlinkActuate":Qi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Qi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Qi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Qi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Qi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Qi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":bl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=By.get(a)||a,bl(t,a,r);else return}we=!0}function Cd(t,n,a,r,c,f){switch(a){case"style":Vp(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")Qr(t,""+r);else return;break;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ni);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ge.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Dt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}we=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):bl(t,a,r)}return}we=!0}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Oe(t,n,f,v,a,null)}}c&&Oe(t,n,"srcSet",a.srcSet,a,null),r&&Oe(t,n,"src",a.src,a,null);return;case"input":ve("invalid",t);var M=f=v=c=null,B=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var et=a[r];if(et!=null)switch(r){case"name":c=et;break;case"type":v=et;break;case"checked":B=et;break;case"defaultChecked":j=et;break;case"value":f=et;break;case"defaultValue":M=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:Oe(t,n,r,et,a,null)}}Fp(t,f,M,B,j,v,c,!1);return;case"select":ve("invalid",t),r=v=f=null;for(c in a)if(a.hasOwnProperty(c)&&(M=a[c],M!=null))switch(c){case"value":f=M;break;case"defaultValue":v=M;break;case"multiple":r=M;default:Oe(t,n,c,M,a,null)}n=f,a=v,t.multiple=!!r,n!=null?Kr(t,!!r,n,!1):a!=null&&Kr(t,!!r,a,!0);return;case"textarea":ve("invalid",t),f=c=r=null;for(v in a)if(a.hasOwnProperty(v)&&(M=a[v],M!=null))switch(v){case"value":r=M;break;case"defaultValue":c=M;break;case"children":f=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(s(91));break;default:Oe(t,n,v,M,a,null)}Hp(t,r,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Oe(t,n,B,r,a,null)}return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)ve(qo[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Oe(t,n,j,r,a,null)}return;default:if(Du(n)){for(et in a)a.hasOwnProperty(et)&&(r=a[et],r!==void 0&&Cd(t,n,et,r,a,void 0));return}}for(M in a)a.hasOwnProperty(M)&&(r=a[M],r!=null&&Oe(t,n,M,r,a,null))}var vS={};function _S(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,v=null,M=null,B=null,j=null,et=null;for($ in a){var ft=a[$];if(a.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":B=ft;default:r.hasOwnProperty($)||Oe(t,n,$,null,r,ft)}}for(var X in r){var $=r[X];if(ft=a[X],r.hasOwnProperty(X)&&($!=null||ft!=null))switch(X){case"type":$!==ft&&(we=!0),f=$;break;case"name":$!==ft&&(we=!0),c=$;break;case"checked":$!==ft&&(we=!0),j=$;break;case"defaultChecked":$!==ft&&(we=!0),et=$;break;case"value":$!==ft&&(we=!0),v=$;break;case"defaultValue":$!==ft&&(we=!0),M=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:$!==ft&&Oe(t,n,X,$,r,ft)}}Ru(t,v,M,B,j,et,f,c);return;case"select":$=v=M=X=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":$=B;default:r.hasOwnProperty(f)||Oe(t,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(we=!0),X=f;break;case"defaultValue":f!==B&&(we=!0),M=f;break;case"multiple":f!==B&&(we=!0),v=f;default:f!==B&&Oe(t,n,c,f,r,B)}n=M,a=v,r=$,X!=null?Kr(t,!!a,X,!1):!!r!=!!a&&(n!=null?Kr(t,!!a,n,!0):Kr(t,!!a,a?[]:"",!1));return;case"textarea":$=X=null;for(M in a)if(c=a[M],a.hasOwnProperty(M)&&c!=null&&!r.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Oe(t,n,M,null,r,c)}for(v in r)if(c=r[v],f=a[v],r.hasOwnProperty(v)&&(c!=null||f!=null))switch(v){case"value":c!==f&&(we=!0),X=c;break;case"defaultValue":c!==f&&(we=!0),$=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Oe(t,n,v,c,r,f)}Ip(t,X,$);return;case"option":for(var Rt in a)if(X=a[Rt],a.hasOwnProperty(Rt)&&X!=null&&!r.hasOwnProperty(Rt))switch(Rt){case"selected":t.selected=!1;break;default:Oe(t,n,Rt,null,r,X)}for(B in r)if(X=r[B],$=a[B],r.hasOwnProperty(B)&&X!==$&&(X!=null||$!=null))switch(B){case"selected":X!==$&&(we=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Oe(t,n,B,X,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Vt in a)X=a[Vt],a.hasOwnProperty(Vt)&&X!=null&&!r.hasOwnProperty(Vt)&&Oe(t,n,Vt,null,r,X);for(j in r)if(X=r[j],$=a[j],r.hasOwnProperty(j)&&X!==$&&(X!=null||$!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,n));break;default:Oe(t,n,j,X,r,$)}return;default:if(Du(n)){for(var ue in a)X=a[ue],a.hasOwnProperty(ue)&&X!==void 0&&!r.hasOwnProperty(ue)&&Cd(t,n,ue,void 0,r,X);for(et in r)X=r[et],$=a[et],!r.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||Cd(t,n,et,X,r,$);return}}for(var W in a)X=a[W],a.hasOwnProperty(W)&&X!=null&&!r.hasOwnProperty(W)&&Oe(t,n,W,null,r,X);for(ft in r)X=r[ft],$=a[ft],!r.hasOwnProperty(ft)||X===$||X==null&&$==null||Oe(t,n,ft,X,r,$)}function j0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,v=c.initiatorType,M=c.duration;if(f&&M&&j0(v)){for(v=0,M=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],j=B.startTime;if(j>M)break;var et=B.transferSize,ft=B.initiatorType;et&&j0(ft)&&(B=B.responseEnd,v+=et*(B<M?1:(M-j)/(B-j)))}if(--r,n+=8*(f+v)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Dd=null,Ud=null;function Wo(t){return t.nodeType===9?t:t.ownerDocument}function Z0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function K0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Q0(t,n,a,r){return a=Wo(a).createElement(t),a[Tt]=r,a[Dt]=n,Rn(a,t,n),We(a),a}function Ld(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Nd=null;function xS(){var t=window.event;return t&&t.type==="popstate"?t===Nd?!1:(Nd=t,!0):(Nd=null,!1)}var Od=typeof setTimeout=="function"?setTimeout:void 0,SS=typeof clearTimeout=="function"?clearTimeout:void 0,J0=typeof Promise=="function"?Promise:void 0,$0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Od,ES=typeof queueMicrotask=="function"?queueMicrotask:typeof J0<"u"?function(t){return J0.resolve(null).then(t).catch(MS)}:Od;function MS(t){setTimeout(function(){throw t})}function Ya(t){return t==="head"}function tv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Os(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Vd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Vd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,M=f.nodeName;f[ke]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Vd(t.ownerDocument.body);a=c}while(a);Os(n)}function ev(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function nv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function iv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function TS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Bd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return TS(n,a,t)}function bS(t){return t.documentElement.clientHeight}function AS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wS(t,n,a,r,c,f,v,M,B){var j=n.nodeType===9?n:n.ownerDocument;try{var et=j.startViewTransition({update:function(){var X=j.defaultView,$=X.navigation&&X.navigation.transition,Rt=j.fonts.status;r();var Vt=[];if(Rt==="loaded"&&(bS(j),j.fonts.status==="loading"&&Vt.push(j.fonts.ready)),Rt=Vt.length,t!==null)for(var ue=t.suspenseyImages,W=0,F=0;F<ue.length;F++){var J=ue[F];if(!J.complete){var ut=J.getBoundingClientRect();if(0<ut.bottom&&0<ut.right&&ut.top<X.innerHeight&&ut.left<X.innerWidth){if(W+=Tv(J),W>Pc){Vt.length=Rt;break}J=new Promise(AS.bind(J)),Vt.push(J)}}}if(0<Vt.length)return X=Promise.race([Promise.all(Vt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(c,c),($?Promise.allSettled([$.finished,X]):X).then(f,f);if(c(),$)return $.finished.then(f,f);f()},types:a});j.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var X=j.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Rt=X[$],Vt=Rt.effect,ue=Vt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){ft.push(Rt),Rt=Vt.getKeyframes();for(var W=ue=void 0,F=!0,J=0;J<Rt.length;J++){var ut=Rt[J],Ft=ut.width;if(ue===void 0)ue=Ft;else if(ue!==Ft){F=!1;break}if(Ft=ut.height,W===void 0)W=Ft;else if(W!==Ft){F=!1;break}delete ut.width,delete ut.height,ut.transform==="none"&&delete ut.transform}F&&ue!==void 0&&W!==void 0&&(Vt.setKeyframes(Rt),F=getComputedStyle(Vt.target,Vt.pseudoElement),F.width!==ue||F.height!==W)&&(F=Rt[0],F.width=ue,F.height=W,F=Rt[Rt.length-1],F.width=ue,F.height=W,Vt.setKeyframes(Rt))}}v()},function(X){j.__reactViewTransition===et&&(j.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&B(X)}finally{r(),c(),v()}}),et.finished.finally(function(){for(var X=0;X<ft.length;X++)ft[X].cancel();j.__reactViewTransition===et&&(j.__reactViewTransition=null),M()}),et}catch{return r(),c(),v(),null}}function Dr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Dr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Dr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Dr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function av(t){return{name:t,group:new Dr("group",t),imagePair:new Dr("image-pair",t),old:new Dr("old",t),new:new Dr("new",t)}}function ni(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(sv(f,t,n,a)===-1){var v=this,M=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(M=function(B){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=v.removeEventListener.bind(v,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Rs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:M,cleanup:c}),m(this._fragmentFiber.child,!1,RS,t,M,r)}this._eventListeners=f}};function RS(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ni.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=sv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Rs(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,CS,t,a,c),r.splice(n,1),f!==null&&f()}};function CS(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Rs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function rv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function sv(t,n,a,r){if(t.length===0)return-1;r=rv(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&rv(f.optionsOrUseCapture)===r)return c}return-1}ni.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Rs(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Rs(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ni.prototype.focus=function(t){m(this._fragmentFiber.child,!0,ov,t,void 0,void 0)};function ov(t,n){return t.tag===6?!1:(t=S(t),GS(t,n))}ni.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!ov(n[a],t);a--);};function Pd(t,n){return n.push(t),!1}ni.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Wo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,DS,t,void 0,void 0))};function DS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ni.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,US,t,void 0,void 0)};function US(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ni.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,LS,t,void 0,void 0);for(var a=n=0;a<Ti.length;a++){var r=Ti[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ti[n++]=r}Ti.length=n}};function LS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ti=[],zd=!1;function NS(t,n,a){Ti.push({fragmentInstance:t,observer:n,instance:a}),zd||(zd=!0,VS(function(){zd=!1;var r=Ti;Ti=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}ni.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,OS,t,void 0,void 0),t};function OS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ni.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ni.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Pd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=E(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),M=c.compareDocumentPosition(t),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||M&Node.DOCUMENT_POSITION_CONTAINED_BY;return M=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&M&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||B||M?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||BS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function BS(t,n,a,r,c){var f=Yt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=G(a,f,k),n===null?n=!1:(m(n,!0,N,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=G(r,f,k),n===null?n=!1:(m(n,!0,D,f,r),f=y,O=y=null,n=f!==null)),n):!1}function lv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),lv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),lv(c,a)):S(c).scrollIntoView(t),r+=a?-1:1}};function PS(t,n){return t=S(t),cv(t,n),!1}function cv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function uv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Rs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,M=0;M<Ti.length;M++){var B=Ti[M];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Ti[v++]=B)}Ti.length=v,f.observe(t)}),cv(t,n))}function zS(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Rs(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?NS(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Fd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Fd(a),me(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function FS(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ke])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=hi(t.nextSibling),t===null)break}return null}function IS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=hi(t.nextSibling),t===null))return null;return t}function fv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=hi(t.nextSibling),t===null))return null;return t}function Id(t){return t.data==="$?"||t.data==="$~"}function Hd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function HS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function hi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Gd=null;function dv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return hi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function GS(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function VS(t){$0(function(){$0(function(n){return t(n)})})}function pv(t,n,a){switch(n=Wo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function mv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Oe(t,n,r,null,vS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ni&&(t.onclick=null),me(t)}function Vd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);me(t)}var pi=new Map,gv=new Set;function jo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ua=zt.d;zt.d={f:kS,r:XS,D:qS,C:YS,L:WS,m:jS,X:KS,S:ZS,M:QS};function kS(){var t=ua.f(),n=wc();return t||n}function XS(t){var n=Ze(t);n!==null&&n.tag===5&&n.type==="form"?_g(n):ua.r(t)}var Cs=typeof document>"u"?null:document;function vv(t,n,a){var r=Cs;if(r&&typeof n=="string"&&n){var c=si(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),gv.has(c)||(gv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Rn(n,"link",t),We(n),r.head.appendChild(n)))}}function qS(t){ua.D(t),vv("dns-prefetch",t,null)}function YS(t,n){ua.C(t,n),vv("preconnect",t,n)}function WS(t,n,a){ua.L(t,n,a);var r=Cs;if(r&&t&&n){var c='link[rel="preload"][as="'+si(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+si(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+si(a.imageSizes)+'"]')):c+='[href="'+si(t)+'"]';var f=c;switch(n){case"style":f=Ds(t);break;case"script":f=Us(t)}if(!(pi.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),pi.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Zo(f))||n==="script"&&r.querySelector(Ko(f))))){var v=r.createElement("link");Rn(v,"link",t),n==="style"&&(v[He]=!0,v.onload=v.onerror=function(){Ln(v)}),We(v),r.head.appendChild(v)}}}function jS(t,n){ua.m(t,n);var a=Cs;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+si(r)+'"][href="'+si(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Us(t)}if(!pi.has(f)&&(t=P({rel:"modulepreload",href:t},n),pi.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ko(f)))return}r=a.createElement("link"),Rn(r,"link",t),We(r),a.head.appendChild(r)}}}function ZS(t,n,a){ua.S(t,n,a);var r=Cs;if(r&&t){var c=vn(r).hoistableStyles,f=Ds(t);n=n||"default";var v=c.get(f);if(!v){var M={loading:0,preload:null};if(v=r.querySelector(Zo(f)))M.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=pi.get(f))&&kd(t,a);var B=v=r.createElement("link");We(B),Rn(B,"link",t),B._p=new Promise(function(j,et){B.onload=j,B.onerror=et}),B.addEventListener("load",function(){M.loading|=1}),B.addEventListener("error",function(){M.loading|=2}),M.loading|=4,Oc(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:M},c.set(f,v)}}}function KS(t,n){ua.X(t,n);var a=Cs;if(a&&t){var r=vn(a).hoistableScripts,c=Us(t),f=r.get(c);f||(f=a.querySelector(Ko(c)),f||(t=P({src:t,async:!0},n),(n=pi.get(c))&&Xd(t,n),f=a.createElement("script"),We(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function QS(t,n){ua.M(t,n);var a=Cs;if(a&&t){var r=vn(a).hoistableScripts,c=Us(t),f=r.get(c);f||(f=a.querySelector(Ko(c)),f||(t=P({src:t,async:!0,type:"module"},n),(n=pi.get(c))&&Xd(t,n),f=a.createElement("script"),We(f),Rn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function _v(t,n,a,r){var c=(c=L.current)?jo(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ds(a.href),n=vn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ds(a.href);var f=vn(c).hoistableStyles,v=f.get(t);if(v||(c=c.ownerDocument||c,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=c.querySelector(Zo(t)))?f._p||(v.instance=f,v.state.loading=5):(f=pi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},pi.set(t,f)),JS(c,t,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Us(a),n=vn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ds(t){return'href="'+si(t)+'"'}function Zo(t){return'link[rel="stylesheet"]['+t+"]"}function yv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function JS(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[He]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[He]=!0,n.onload=n.onerror=Ln.bind(null,n),Rn(n,"link",a),We(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Us(t){return'[src="'+si(t)+'"]'}function Ko(t){return"script[async]"+t}function xv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+si(a.href)+'"]');if(r)return n.instance=r,We(r),r;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),We(r),Rn(r,"style",c),Oc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Ds(a.href);var f=t.querySelector(Zo(c));if(f)return n.state.loading|=4,n.instance=f,We(f),f;r=yv(a),(c=pi.get(c))&&kd(r,c),f=(t.ownerDocument||t).createElement("link"),We(f);var v=f;return v._p=new Promise(function(M,B){v.onload=M,v.onerror=B}),Rn(f,"link",r),n.state.loading|=4,Oc(f,a.precedence,t),n.instance=f;case"script":return f=Us(a.src),(c=t.querySelector(Ko(f)))?(n.instance=c,We(c),c):(r=a,(c=pi.get(f))&&(r=P({},a),Xd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),We(c),Rn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Oc(r,a.precedence,t));return n.instance}function Oc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,v=0;v<r.length;v++){var M=r[v];if(M.dataset.precedence===n)f=M;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Xd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bc=null;function Sv(t,n,a){if(Bc===null){var r=new Map,c=Bc=new Map;c.set(a,r)}else c=Bc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[ke]||f[Tt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var M=r.get(v);M?M.push(f):r.set(v,[f])}}return r}function qd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function $S(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ev(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Mv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Tv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function bv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Tv(n),t.suspenseyImages.push(n)),t=nE.bind(t),n.decode().then(t,t))}function tE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Ds(r.href),f=n.querySelector(Zo(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Qo.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,We(f);return}f=n.ownerDocument||n,r=yv(r),(c=pi.get(c))&&kd(r,c),f=f.createElement("link"),We(f);var v=f;v._p=new Promise(function(M,B){v.onload=M,v.onerror=B}),Rn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Qo.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Pc=0;function eE(t,n){return t.stylesheets&&t.count===0&&Fc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Pc===0&&(Pc=62500*yS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Pc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function Av(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Fc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Qo(){this.count--,Av(this)}function nE(){this.imgCount--,Av(this)}var zc=null;function Fc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zc=new Map,n.forEach(iE,t),zc=null,Qo.call(t))}function iE(t,n){if(!(n.state.loading&4)){var a=zc.get(t);if(a)var r=a.get(null);else{a=new Map,zc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var v=c[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}c=n.instance,v=c.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,c),a.set(v,c),this.count++,r=Qo.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Ls={$$typeof:dt,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function aE(t,n,a,r,c,f,v,M,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function wv(t,n,a,r,c,f,v,M,B,j,et,ft){return t=new aE(t,n,a,v,B,j,et,ft,M),n=1,f===!0&&(n|=24),f=kn(3,null,null,n),t.current=f,f.stateNode=t,n=sf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},uf(f),t}function Rv(t){return t?(t=as,t):as}function Cv(t,n,a,r,c,f){c=Rv(c),r.context===null?r.context=c:r.pendingContext=c,r=Oa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ba(t,r,n),a!==null&&(Wn(a,t,n),Ro(a,t,n))}function Dv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Yd(t,n){Dv(t,n),(t=t.alternate)&&Dv(t,n)}function Uv(t){if(t.tag===13||t.tag===31){var n=hr(t,67108864);n!==null&&Wn(n,t,67108864),Yd(t,67108864)}}function Lv(t){if(t.tag===13||t.tag===31){var n=ei();n=it(n);var a=hr(t,n);a!==null&&Wn(a,t,n),Yd(t,n)}}var Ns=!0;function rE(t,n,a,r){var c=At.T;At.T=null;var f=zt.p;try{zt.p=2,Wd(t,n,a,r)}finally{zt.p=f,At.T=c}}function sE(t,n,a,r){var c=At.T;At.T=null;var f=zt.p;try{zt.p=8,Wd(t,n,a,r)}finally{zt.p=f,At.T=c}}function Wd(t,n,a,r){if(Ns){var c=jd(r);if(c===null)Rd(t,n,r,Ic,a),Ov(t,r);else if(lE(c,t,n,a,r))r.stopPropagation();else if(Ov(t,r),n&4&&-1<oE.indexOf(t)){for(;c!==null;){var f=Ze(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Li(f.pendingLanes);if(v!==0){var M=f;for(M.pendingLanes|=2,M.entangledLanes|=2;v;){var B=1<<31-Un(v);M.entanglements[1]|=B,v&=~B}ki(f),(De&6)===0&&(Tc=V()+500,Xo(0))}}break;case 31:case 13:M=hr(f,2),M!==null&&Wn(M,f,2),wc(),Yd(f,2)}if(f=jd(r),f===null&&Rd(t,n,r,Ic,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Rd(t,n,r,null,a)}}function jd(t){return t=Lu(t),Zd(t)}var Ic=null;function Zd(t){if(Ic=null,t=Yt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ic=t,null}function Nv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case ct:return 2;case _t:return 8;case Ot:case Pt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var Kd=!1,Wa=null,ja=null,Za=null,Jo=new Map,$o=new Map,Ka=[],oE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ov(t,n){switch(t){case"focusin":case"focusout":Wa=null;break;case"dragenter":case"dragleave":ja=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":Jo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(n.pointerId)}}function tl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Ze(n),n!==null&&Uv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function lE(t,n,a,r,c){switch(n){case"focusin":return Wa=tl(Wa,t,n,a,r,c),!0;case"dragenter":return ja=tl(ja,t,n,a,r,c),!0;case"mouseover":return Za=tl(Za,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Jo.set(f,tl(Jo.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,$o.set(f,tl($o.get(f)||null,t,n,a,r,c)),!0}return!1}function Bv(t){var n=Yt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Lv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Lv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=jd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Uu=r,a.target.dispatchEvent(r),Uu=null}else return n=Ze(a),n!==null&&Uv(n),t.blockedOn=a,!1;n.shift()}return!0}function Pv(t,n,a){Hc(t)&&a.delete(n)}function cE(){Kd=!1,Wa!==null&&Hc(Wa)&&(Wa=null),ja!==null&&Hc(ja)&&(ja=null),Za!==null&&Hc(Za)&&(Za=null),Jo.forEach(Pv),$o.forEach(Pv)}function Gc(t,n){t.blockedOn===n&&(t.blockedOn=null,Kd||(Kd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cE)))}var Vc=null;function zv(t){Vc!==t&&(Vc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Vc===t&&(Vc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Zd(r||a)===null)continue;break}var f=Ze(a);f!==null&&(t.splice(n,3),n-=3,Uf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Os(t){function n(B){return Gc(B,t)}Wa!==null&&Gc(Wa,t),ja!==null&&Gc(ja,t),Za!==null&&Gc(Za,t),Jo.forEach(n),$o.forEach(n);for(var a=0;a<Ka.length;a++){var r=Ka[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ka.length&&(a=Ka[0],a.blockedOn===null);)Bv(a),a.blockedOn===null&&Ka.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],v=c[Dt]||null;if(typeof f=="function")v||zv(a);else if(v){var M=null;if(f&&f.hasAttribute("formAction")){if(c=f,v=f[Dt]||null)M=v.formAction;else if(Zd(c)!==null)continue}else M=v.action;typeof M=="function"?a[r+1]=M:(a.splice(r,3),r-=3),zv(a)}}}function Fv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return c=v})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Qd(t){this._internalRoot=t}kc.prototype.render=Qd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ei();Cv(a,r,t,n,null,null)},kc.prototype.unmount=Qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Cv(t.current,2,null,t,null,null),wc(),n[Qt]=null}};function kc(t){this._internalRoot=t}kc.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ka.length&&n!==0&&n<Ka[a].priority;a++);Ka.splice(a,0,t),a===0&&Bv(t)}};var Iv=e.version;if(Iv!=="19.3.1")throw Error(s(527,Iv,"19.3.1"));zt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var uE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{Me=Xc.inject(uE),Ye=Xc}catch{}}return sl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Rg,f=Cg,v=Dg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=wv(t,1,!1,null,null,a,r,null,c,f,v,Fv),t[Qt]=n.current,wd(t),new Qd(n)},sl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Rg,v=Cg,M=Dg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(M=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=wv(t,1,!0,n,a??null,r,c,B,f,v,M,Fv),n.context=Rv(null),a=n.current,r=ei(),r=it(r),c=Oa(r),c.callback=null,Ba(a,c,r),a=r,n.current.lanes=a,ur(n,a),ki(n),t[Qt]=n.current,wd(t),new kc(n)},sl.version="19.3.1",sl}var K_;function aw(){if(K_)return Rh.exports;K_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Rh.exports=iw(),Rh.exports}var rw=aw();const sw=Z2(rw);function ow(o,e,i){const s=Math.max(20,Math.round(o)),l=Math.max(20,Math.round(e)),u=document.createElement("canvas");u.width=s,u.height=l;const d=u.getContext("2d");if(!d)return"";const h=d.createImageData(s,l),p=h.data,g=Math.min(i,l/2),_=Math.PI/2;let m=0;for(let x=0;x<l;x++)for(let E=0;E<s;E++){const b=Math.max(g,Math.min(s-g,E)),U=l/2,S=E-b,y=x-U,O=Math.sqrt(S*S+y*y),N=g-O,k=E<g||E>s-g?Math.min(18,Math.max(10,g*.75)):Math.min(6,Math.max(3,l*.14));if(N>k)p[m]=128,p[m+1]=128,p[m+2]=128,p[m+3]=0;else{const G=O>1e-4?S/O:0,P=O>1e-4?y/O:0,H=Math.max(0,Math.min(1,N/k)),C=Math.cos(H*_),A=-G*C,z=-P*C;p[m]=Math.max(0,Math.min(255,Math.round(128+127*A))),p[m+1]=Math.max(0,Math.min(255,Math.round(128+127*z))),p[m+2]=Math.max(0,Math.min(255,Math.round(128+127*z)));const lt=Math.min(1,Math.max(0,(1-H)*1.6));p[m+3]=Math.round(255*lt)}m+=4}return d.putImageData(h,0,0),u.toDataURL("image/png")}function lw({id:o,displacementMapUrl:e,displacementScale:i=140,aberrationIntensity:s=7}){if(typeof navigator<"u"&&navigator.userAgent.toLowerCase().includes("firefox")||!e)return null;const u=Number(i)||140,d=Number(s)||7,h=u*(1-d*.025),p=u,g=u*(1+d*.035),_=Math.max(1,d*.28),m=-Math.max(1,d*.28);return Re.jsx("svg",{style:{position:"absolute",width:0,height:0,overflow:"hidden",pointerEvents:"none"},"aria-hidden":"true",children:Re.jsx("defs",{children:Re.jsxs("filter",{id:o,x:"-25%",y:"-25%",width:"150%",height:"150%",colorInterpolationFilters:"sRGB",children:[Re.jsx("feImage",{id:"feimage",x:"0",y:"0",width:"100%",height:"100%",result:"DISPLACEMENT_MAP",href:e,preserveAspectRatio:"none"}),Re.jsx("feColorMatrix",{in:"DISPLACEMENT_MAP",type:"matrix",values:`0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0`,result:"EDGE_MASK"}),Re.jsx("feOffset",{in:"SourceGraphic",dx:"0",dy:"0",result:"CENTER_ORIGINAL"}),Re.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"DISPLACEMENT_MAP",scale:h,xChannelSelector:"R",yChannelSelector:"B",result:"RED_DISPLACED"}),Re.jsx("feOffset",{in:"RED_DISPLACED",dx:_,dy:"0",result:"RED_OFFSET"}),Re.jsx("feColorMatrix",{in:"RED_OFFSET",type:"matrix",values:`1 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0`,result:"RED_CHANNEL"}),Re.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"DISPLACEMENT_MAP",scale:p,xChannelSelector:"R",yChannelSelector:"B",result:"GREEN_DISPLACED"}),Re.jsx("feColorMatrix",{in:"GREEN_DISPLACED",type:"matrix",values:`0 0 0 0 0
                    0 1 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0`,result:"GREEN_CHANNEL"}),Re.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"DISPLACEMENT_MAP",scale:g,xChannelSelector:"R",yChannelSelector:"B",result:"BLUE_DISPLACED"}),Re.jsx("feOffset",{in:"BLUE_DISPLACED",dx:m,dy:"0",result:"BLUE_OFFSET"}),Re.jsx("feColorMatrix",{in:"BLUE_OFFSET",type:"matrix",values:`0 0 0 0 0
                    0 0 0 0 0
                    0 0 1 0 0
                    0 0 0 1 0`,result:"BLUE_CHANNEL"}),Re.jsx("feBlend",{in:"GREEN_CHANNEL",in2:"BLUE_CHANNEL",mode:"screen",result:"GB_COMBINED"}),Re.jsx("feBlend",{in:"RED_CHANNEL",in2:"GB_COMBINED",mode:"screen",result:"RGB_COMBINED"}),Re.jsx("feColorMatrix",{in:"RGB_COMBINED",type:"saturate",values:"2.0",result:"VIBRANT_EDGE"}),Re.jsx("feComposite",{in:"VIBRANT_EDGE",in2:"EDGE_MASK",operator:"in",result:"EDGE_REFRACTED"}),Re.jsx("feComponentTransfer",{in:"EDGE_MASK",result:"INVERTED_MASK",children:Re.jsx("feFuncA",{type:"table",tableValues:"1 0"})}),Re.jsx("feComposite",{in:"CENTER_ORIGINAL",in2:"INVERTED_MASK",operator:"in",result:"CENTER_CLEAN"}),Re.jsx("feComposite",{in:"EDGE_REFRACTED",in2:"CENTER_CLEAN",operator:"over"})]})})})}const cw=Dn.forwardRef(function({children:e,displacementScale:i=140,blurAmount:s=0,saturation:l=200,aberrationIntensity:u=7,elasticity:d=.22,cornerRadius:h=999,mouseContainer:p=null,className:g="",padding:_="0.625rem 1.5rem",overLight:m=!1,style:x={},onClick:E},b){const U=Dn.useRef(null),S="lg-"+Dn.useId().replace(/:/g,""),[y,O]=Dn.useState({width:220,height:48}),[N,D]=Dn.useState(""),[k,G]=Dn.useState(!1),[P,H]=Dn.useState(!1),[C,A]=Dn.useState({x:0,y:0}),[z,lt]=Dn.useState({x:0,y:0}),rt=typeof navigator<"u"&&navigator.userAgent.toLowerCase().includes("firefox");Dn.useEffect(()=>{const pt=U.current;if(!pt)return;const Ut=()=>{const kt=pt.getBoundingClientRect(),ae=Math.round(kt.width)||220,R=Math.round(kt.height)||48;(ae!==y.width||R!==y.height)&&O({width:ae,height:R})};if(Ut(),typeof ResizeObserver<"u"){const kt=new ResizeObserver(()=>Ut());return kt.observe(pt),()=>kt.disconnect()}else return window.addEventListener("resize",Ut),()=>window.removeEventListener("resize",Ut)},[]),Dn.useEffect(()=>{if(y.width>0&&y.height>0){const pt=ow(y.width,y.height,h);D(pt)}},[y.width,y.height,h]);const vt=Dn.useCallback(pt=>{const Ut=(p==null?void 0:p.current)||U.current;if(!Ut)return;const kt=Ut.getBoundingClientRect(),ae=kt.left+kt.width/2,R=kt.top+kt.height/2;A({x:(pt.clientX-ae)/(kt.width/2)*50,y:(pt.clientY-R)/(kt.height/2)*50}),lt({x:pt.clientX,y:pt.clientY})},[p]);Dn.useEffect(()=>{const pt=(p==null?void 0:p.current)||U.current;if(pt)return pt.addEventListener("mousemove",vt),()=>pt.removeEventListener("mousemove",vt)},[vt,p]);const dt=Dn.useCallback(()=>{if(!d||!z.x||!U.current)return"";const pt=U.current.getBoundingClientRect(),Ut=pt.left+pt.width/2,kt=pt.top+pt.height/2,ae=z.x-Ut,R=z.y-kt,Y=Math.sqrt(ae*ae+R*R),mt=180;if(Y>mt||Y===0)return"";const ot=(1-Y/mt)*d*6,Mt=ae/Y*ot,Ht=R/Y*ot;return`translate(${Mt.toFixed(1)}px, ${Ht.toFixed(1)}px)`},[d,z]),q=s>0?`blur(${Math.max(1,s*16)}px) saturate(${l}%)`:`blur(0px) saturate(${l}%)`,yt=[dt(),P&&E?"scale(0.97)":""].filter(Boolean).join(" ");return Re.jsxs("div",{ref:pt=>{U.current=pt,typeof b=="function"?b(pt):b&&"current"in b&&(b.current=pt)},className:`liquid-glass-host relative inline-flex items-center justify-center ${g} ${E?"cursor-pointer":""}`,style:{position:"relative",display:"inline-flex",alignItems:"center",justifyContent:"center",borderRadius:`${h}px`,transform:yt||"none",transition:"transform 0.15s ease-out",...x},onMouseEnter:()=>G(!0),onMouseLeave:()=>{G(!1),A({x:0,y:0})},onMouseDown:()=>H(!0),onMouseUp:()=>H(!1),onClick:E,children:[Re.jsx(lw,{id:S,displacementMapUrl:N,displacementScale:i,aberrationIntensity:u}),Re.jsx("span",{className:"glass__warp",style:{position:"absolute",inset:0,borderRadius:`${h}px`,pointerEvents:"none",backgroundColor:m?"rgba(17, 17, 19, 0.52)":"rgba(255, 255, 255, 0.72)",backdropFilter:q,WebkitBackdropFilter:q,filter:rt?"none":`url(#${S})`,zIndex:0}}),Re.jsx("span",{className:"glass__specular-rim",style:{position:"absolute",inset:0,borderRadius:`${h}px`,pointerEvents:"none",boxShadow:`
            inset 0 1.5px 0.5px rgba(255, 255, 255, 0.92),
            inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.28),
            inset 1.5px 0 2px rgba(255, 255, 255, 0.35),
            inset -1.5px 0 2px rgba(255, 255, 255, 0.35),
            0 4px 16px rgba(17, 17, 19, 0.08)
          `,border:m?"1px solid rgba(255, 255, 255, 0.35)":"1px solid rgba(255, 255, 255, 0.85)",zIndex:1}}),Re.jsx("span",{className:"glass__caustic-sheen",style:{position:"absolute",inset:0,borderRadius:`${h}px`,pointerEvents:"none",background:`radial-gradient(
            circle 100px at calc(50% + ${C.x*.8}%) calc(50% + ${C.y*.8}%),
            rgba(255, 255, 255, ${k?"0.45":"0.22"}) 0%,
            rgba(255, 255, 255, ${k?"0.12":"0.04"}) 45%,
            transparent 75%
          )`,mixBlendMode:"overlay",opacity:.9,transition:"background 0.08s ease-out",zIndex:2}}),Re.jsx("span",{className:"glass__prismatic-rim",style:{position:"absolute",inset:0,borderRadius:`${h}px`,pointerEvents:"none",boxShadow:`
            inset 2px 0 3px rgba(255, 80, 120, 0.22),
            inset -2px 0 3px rgba(80, 160, 255, 0.22),
            inset 0 2px 3px rgba(255, 220, 100, 0.15)
          `,mixBlendMode:"screen",opacity:.85,zIndex:3}}),Re.jsx("div",{className:"glass__content",style:{position:"relative",zIndex:4,padding:_,display:"inline-flex",alignItems:"center",justifyContent:"center"},children:e})]})}),uw={blurAmount:0,displacementScale:140,aberrationIntensity:7,saturation:200,elasticity:.22,cornerRadius:999},Ry=Dn.forwardRef(({overLight:o=!1,elasticity:e,href:i,onClick:s,children:l,className:u="",style:d={},padding:h="0.625rem 1.5rem",innerHTML:p,asTag:g,..._},m)=>{const x=Dn.useRef(null);Dn.useEffect(()=>{m&&(typeof m=="function"?m(x.current):"current"in m&&(m.current=x.current))},[m]);const E={...uw,overLight:o};e!==void 0&&(E.elasticity=e);const b=g||(i?"a":"button"),U=o?"#ffffff":"#111113",S=y=>{s&&s(y),_["data-open-purchase"]!==void 0&&(y.preventDefault(),typeof window.openPurchaseModal=="function"&&window.openPurchaseModal())};return Re.jsx(cw,{ref:x,...E,mouseContainer:x,className:u,padding:"0",style:d,onClick:S,children:Re.jsx(b,{href:i,className:u,style:{position:"relative",zIndex:2,background:"transparent",border:"none",outline:"none",boxShadow:"none",color:U,fontWeight:500,fontSize:"var(--text-sm, 0.875rem)",letterSpacing:"var(--tracking-tight, -0.035em)",whiteSpace:"nowrap",padding:h,textShadow:U==="#111113"?"0 1px 0 rgba(255,255,255,0.45)":"0 1px 2px rgba(0,0,0,0.5)",textDecoration:"none",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},..._,dangerouslySetInnerHTML:p?{__html:p}:void 0,children:p?null:l})})});Ry.displayName="GlassButton";function fw(){document.querySelectorAll("[data-liquid-glass]").forEach(e=>{const i=e.getAttribute("href")||void 0,s=e.getAttribute("data-variant")||"clear",l=e.getAttribute("data-over-light")==="true",u=e.getAttribute("data-elasticity")?parseFloat(e.getAttribute("data-elasticity")):void 0,d=e.innerHTML,h=e.tagName.toLowerCase()==="div"?"div":i?"a":"button";e.innerHTML="",sw.createRoot(e).render(Re.jsx(Ry,{asTag:h,href:i,variant:s,overLight:l,elasticity:u,"data-open-purchase":e.hasAttribute("data-open-purchase")?"":void 0,"data-jump":e.getAttribute("data-jump")||void 0,innerHTML:d}))})}(()=>{const o="michael-slot";let l;const u=()=>(l||(l=new(window.AudioContext||window.webkitAudioContext)),l),d=(()=>{const y=new(window.AudioContext||window.webkitAudioContext),O=y.sampleRate*.05,N=y.createBuffer(1,O,y.sampleRate),D=N.getChannelData(0);for(let k=0;k<O;k++)D[k]=Math.random()*2-1;return N})(),h=({mode:y,key:O})=>{if(y==="Off")return;const N=u(),D=N.currentTime,k=1+(Math.random()*.12-.06),G=O===" ";if(y==="Office"){const P=N.createBufferSource();P.buffer=d;const H=N.createBiquadFilter();H.type="highpass",H.frequency.setValueAtTime(900*k,D),P.connect(H);const C=N.createGain();C.gain.setValueAtTime(.12,D),C.gain.exponentialRampToValueAtTime(.001,D+.04),H.connect(C),C.connect(N.destination),P.start(D),P.stop(D+.05);const A=N.createOscillator(),z=N.createGain();A.type="sine",A.frequency.setValueAtTime((G?70:110)*k,D),z.gain.setValueAtTime(.05,D),z.gain.exponentialRampToValueAtTime(.001,D+.12),A.connect(z),z.connect(N.destination),A.start(D),A.stop(D+.12)}else if(y==="Retro"){const P=N.createBufferSource();P.buffer=d;const H=N.createBiquadFilter();H.type="bandpass",H.frequency.setValueAtTime(1800*k,D),H.Q.setValueAtTime(2,D),P.connect(H);const C=N.createGain();C.gain.setValueAtTime(G?.25:.18,D),C.gain.exponentialRampToValueAtTime(.001,D+.08),H.connect(C),C.connect(N.destination),P.start(D),P.stop(D+.08);const A=N.createOscillator(),z=N.createGain();A.type="sine",A.frequency.setValueAtTime((G?400:800)*k,D),z.gain.setValueAtTime(.06,D),z.gain.exponentialRampToValueAtTime(.001,D+.3),A.connect(z),z.connect(N.destination),A.start(D),A.stop(D+.3)}};let p=0,g=performance.now();performance.now();let _=null,m=0;const x=()=>{p=0,g=performance.now()},E=()=>{_&&clearTimeout(_),_=setTimeout(()=>{p=0,g=performance.now(),U()},3e3)},b=()=>{performance.now()-g>=5e3&&x(),p++,U(),E()},U=()=>{const y=performance.now(),O=Math.max((y-g)/1e3/60,.001),N=p/5/O;m=m===0?N:m*.7+N*.3;const D=document.getElementById("michael-wpm");D&&(D.textContent=Math.round(m));const k=document.getElementById("michael-face");k&&(m>60?k.classList.add("excited"):k.classList.remove("excited"))},S=()=>{const y=document.getElementById(o);if(!y)return;y.innerHTML="";const O=document.createElement("div");O.className="michael-card",O.setAttribute("role","region"),O.setAttribute("aria-label","Hear every key — Michael keycap typing widget"),O.innerHTML=`
      <div class="michael-inner">
        <div class="michael-copy">
          <h2 class="michael-hed">Hear every key.</h2>
          <p class="michael-sub">Click the box and type: each key sounds like a real keyboard, and Michael, a little keycap, counts how fast you type. Change the sound any time.</p>
        </div>
        <div class="michael-stage">
          <div class="michael-keycap" role="button" aria-label="Michael the keycap mascot" tabindex="0">
            <div class="michael-top"></div>
            <div class="michael-front"></div>
            <div class="michael-face" id="michael-face">
              <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
                <defs>
                  <radialGradient id="michaelCheek" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#ff5f8f" stop-opacity="0.55" />
                    <stop offset="100%" stop-color="#ff5f8f" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <!-- eyes -->
                <circle cx="34" cy="46" r="5" fill="#111113" id="michael-eye-l" />
                <circle cx="62" cy="46" r="5" fill="#111113" id="michael-eye-r" />
                <rect x="30" y="58" width="36" height="6" rx="3" fill="#111113" id="michael-mouth" />
                <!-- rosy cheeks (excited) -->
                <circle cx="22" cy="56" r="10" fill="url(#michaelCheek)" opacity="0" id="michael-cheek-l" />
                <circle cx="74" cy="56" r="10" fill="url(#michaelCheek)" opacity="0" id="michael-cheek-r" />
              </svg>
            </div>
          </div>
          <div class="michael-controls">
            <div class="michael-wpm">
              <div class="michael-wpm-value" id="michael-wpm">0</div>
              <div class="michael-wpm-label">words a minute</div>
            </div>
            <div class="michael-sound">
              <span class="michael-sound-label">Sound:</span>
              <div class="michael-segmented">
                <button type="button" class="michael-seg seg-active" data-sound="Office">Office</button>
                <button type="button" class="michael-seg" data-sound="Retro">Retro</button>
                <button type="button" class="michael-seg" data-sound="Off">Off</button>
              </div>
            </div>
          </div>
          <div class="michael-input-wrap">
            <input type="text" class="michael-input" id="michael-input" placeholder="Type here to hear the keys" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" />
          </div>
        </div>
      </div>
    `;const N=O.querySelector("#michael-mouth");N&&N.setAttribute("height","6");const D=O.querySelector("#michael-input");let k=O.querySelector(".seg-active");const G=C=>{k.classList.remove("seg-active"),k=O.querySelector(`[data-sound="${C}"]`),k&&k.classList.add("seg-active")};O.querySelectorAll(".michael-seg").forEach(C=>{C.addEventListener("click",()=>G(C.dataset.sound))});const P=()=>{const C=O.querySelector(".michael-keycap");if(!C)return;C.classList.add("depressed"),setTimeout(()=>C.classList.remove("depressed"),120);const A=O.querySelectorAll("#michael-eye-l, #michael-eye-r");A.forEach(z=>z.setAttribute("ry","1")),setTimeout(()=>A.forEach(z=>z.setAttribute("ry","5")),120)},H=()=>{setInterval(()=>{const C=O.querySelectorAll("#michael-eye-l, #michael-eye-r");C.forEach(A=>A.setAttribute("ry","0.5")),setTimeout(()=>C.forEach(A=>A.setAttribute("ry","5")),120)},4e3+Math.random()*2e3)};D.addEventListener("focus",()=>{D.select&&D.select()}),D.addEventListener("input",C=>{D.value}),D.addEventListener("keydown",C=>{P();const A=C.key;A.length===1?(b(),h({mode:k.dataset.sound,key:A})):(A==="Backspace"||A==="Enter"||A===" ")&&(b(),h({mode:k.dataset.sound,key:A}),A===" "?D.value+=" ":A==="Backspace"?D.value=D.value.slice(0,-1):A==="Enter"&&(D.value+=`
`),C.preventDefault())}),H(),y.appendChild(O),O.addEventListener("click",C=>{C.target.closest(".michael-seg")||D.focus({preventScroll:!0})})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",S):S(),window.michaelMount=S})();(()=>{const o=[{q:"Which music apps does it work with?",a:"Spotify and Apple Music for Windows. Aftertone reads local Windows media sessions directly via GSMTC — no login, no OAuth, no API keys."},{q:"Which PCs does it run on?",a:"Any 64-bit PC running Windows 10 or 11. Aftertone is a single portable executable — zero installer bloat."},{q:"How does the free trial work?",a:"Aftertone is free for 2 days, then yours to keep with a one-time purchase. Every update is free."},{q:"Is it a subscription?",a:"No. Pay once and keep it. There are no recurring licences or hidden fees."},{q:"Do I need to sign in to Spotify?",a:"No. Aftertone reads local media sessions without a Spotify login, Apple ID, or any account."},{q:"How do I install it?",a:"Download the portable .exe for Windows 10/11 (x64), run it, and Aftertone floats at the top of your screen. No installer required."},{q:"Where do the lyrics come from?",a:"Lyrics are synced via LRCLIB with enhanced LRC word timing, shown in five styles: Lines, Big Words, Lens, Stars, Terminal."},{q:"Does Aftertone collect my data?",a:"No account, no analytics, no tracking. Your music and listening diary stay on your PC."},{q:"How do updates work?",a:"Every update is free. Replace the portable .exe with the newer version; your settings and diary are preserved."},{q:"How do I uninstall it?",a:"Aftertone is portable with no installer — simply delete the .exe and your listening diary folder if you no longer need it."}],e=()=>{const s=document.getElementById("accordion-faq");s&&(s.innerHTML="",o.forEach((l,u)=>{const d=document.createElement("div");d.className="faq-row",d.setAttribute("role","button"),d.setAttribute("aria-expanded","false"),d.setAttribute("aria-controls",`faq-answer-${u}`),d.tabIndex=0,d.innerHTML=`
        <div class="faq-q">${i(l.q)}</div>
        <div class="faq-toggle" aria-hidden="true">+</div>
        <div class="faq-a" id="faq-answer-${u}" hidden>${i(l.a)}</div>
      `;const h=d.querySelector(".faq-toggle"),p=d.querySelector(".faq-a"),g=()=>{d.setAttribute("aria-expanded","true"),h.textContent="×",p.hidden=!1,requestAnimationFrame(()=>{const x=p.scrollHeight;p.style.gridTemplateRows="1fr",p.style.maxHeight=x+"px"})},_=()=>{d.setAttribute("aria-expanded","false"),h.textContent="+",p.style.gridTemplateRows="0fr",p.style.maxHeight="0",p.addEventListener("transitionend",()=>{d.getAttribute("aria-expanded")==="false"&&(p.hidden=!0)},{once:!0})},m=()=>{d.getAttribute("aria-expanded")==="true"?_():g()};d.addEventListener("click",m),d.addEventListener("keydown",x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),m())}),s.appendChild(d)}))},i=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e(),window.mountFaq=e})();(()=>{const o='button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function e(p){const g=p.querySelectorAll(o),_=g[0],m=g[g.length-1],x=E=>{E.key==="Tab"&&(E.shiftKey?(document.activeElement===_||document.activeElement===p)&&(E.preventDefault(),m.focus()):document.activeElement===m&&(E.preventDefault(),_.focus()))};return p.addEventListener("keydown",x),()=>p.removeEventListener("keydown",x)}function i(p){p.classList.remove("open"),setTimeout(()=>p.remove(),300)}function s(){document.querySelectorAll(".modal-backdrop").forEach(N=>N.remove());const p=document.createElement("div");p.className="modal-backdrop open",p.innerHTML=`
      <div class="modal" role="dialog" aria-modal="true" aria-label="Buy Aftertone">
        <div class="modal-header">
          <div class="ringed-disc"></div>
          <h2>Aftertone — A record player, for your PC</h2>
        </div>
        <div class="modal-body">
          <div class="price-line">$11.99</div>
          <p class="price-note">One-time purchase. No subscription.</p>
          <ul class="checklist">
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>The island</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Clock Player</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Desktop record</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Live lyrics</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Beat Glow &amp; more</li>
            <li><span class="check-badge"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg></span>Free updates</li>
          </ul>
          <div class="email-row">
            <input type="email" placeholder="Email (optional)" />
          </div>
          <div class="codetoggle">
            <button type="button" class="toggle-btn">Have a creator&rsquo;s code?</button>
            <div class="refcode-row">
              <input type="text" placeholder="Enter code" maxlength="12" />
            </div>
          </div>
          <p class="refund-note">On up to two of your PCs. Try it free for 2 days first.</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="modal-btn secondary">Close</button>
          <button type="button" class="modal-btn primary">Buy Aftertone</button>
        </div>
      </div>
    `,document.body.appendChild(p);const g=p.querySelector(".toggle-btn"),_=p.querySelector(".refcode-row");let m=!1;g.addEventListener("click",()=>{m=!m,_.classList.toggle("open",m),g.textContent=m?"Hide creator&rsquo;s code":"Have a creator&rsquo;s code?"});const x=new URLSearchParams(window.location.search).get("ref");if(x)try{sessionStorage.setItem("aftertone_ref",x)}catch{}const E=_.querySelector("input"),b=(()=>{try{return sessionStorage.getItem("aftertone_ref")}catch{return null}})();b&&E&&(E.value=b);const U=p.querySelector(".modal-btn.secondary"),S=p.querySelector(".modal-btn.primary"),y=e(p),O=()=>{y(),i(p)};p.addEventListener("click",N=>{N.target===p&&O()}),U.addEventListener("click",O),S.addEventListener("click",N=>{N.preventDefault(),console.log("Aftertone: purchase",{price:"$11.99",ref:E?E.value:null}),O()}),p.addEventListener("keydown",N=>{N.key==="Escape"&&O()}),requestAnimationFrame(()=>{const N=p.querySelector(o);N&&N.focus()})}function l(){return/iPhone|iPad|Android/i.test(navigator.userAgent)}function u(p){document.querySelectorAll(".modal-backdrop").forEach(b=>b.remove());const g=document.createElement("div");g.className="modal-backdrop open",g.innerHTML=`
      <div class="modal handoff-modal" role="dialog" aria-modal="true" aria-label="Aftertone is a Windows app">
        <div class="handoff-header">
          <h2 class="handoff-hed">Aftertone is a Windows app.</h2>
          <p class="handoff-sub">It&rsquo;s a portable .exe for Windows 10 or 11 (64-bit). Choose how to continue:</p>
          <div class="handoff-actions">
            <button type="button" class="handoff-btn copy" id="handoff-copy">Copy link</button>
            <button type="button" class="handoff-btn mail" id="handoff-mail">Email it to me</button>
            <button type="button" class="handoff-btn open-purchase" id="handoff-purchase">Open purchase</button>
          </div>
        </div>
        <div class="handoff-divider"></div>
        <p class="handoff-note">Nothing is installed until you run the .exe.</p>
      </div>
    `,document.body.appendChild(g);const _=g.querySelector("#handoff-copy"),m=g.querySelector("#handoff-mail"),x=g.querySelector("#handoff-purchase");_.addEventListener("click",()=>{navigator.clipboard.writeText("https://github.com/pj7coder/aftertone/releases/tag/v2.7.0"),_.textContent="Copied &check;",_.classList.add("copied"),setTimeout(()=>{_.textContent="Copy link",_.classList.remove("copied")},2e3)}),m.addEventListener("click",()=>{window.location.href="mailto:?subject=Aftertone%20for%20Windows&body=Check%20out%20Aftertone%20v2.7.0%20%E2%80%A6%0A%0Ahttps%3A%2F%2Fgithub.com%2Fpj7coder%2Faftertone%2Freleases%2Ftag%2Fv2.7.0"}),x.addEventListener("click",b=>{b.preventDefault(),i(g),s()});const E=e(g);g.addEventListener("click",b=>{b.target===g&&(E(),i(g))}),g.addEventListener("keydown",b=>{b.key==="Escape"&&(E(),i(g))}),requestAnimationFrame(()=>{const b=g.querySelector(o);b&&b.focus()})}function d(){document.querySelectorAll("[data-open-purchase]").forEach(p=>{p.addEventListener("click",g=>{g.preventDefault(),s()})})}function h(){l()&&document.querySelectorAll(".btn-download").forEach(p=>{p.addEventListener("click",g=>{g.preventDefault(),u()})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{d(),h()}):(d(),h()),window.openPurchaseModal=s,window.openHandoffModal=u})();typeof window.__dismissPreloader=="function"||(window.__dismissPreloader=function(){const o=document.getElementById("preloader");o&&!o.__dismissed&&(o.__dismissed=!0,o.classList.add("dismissed"),o.style.display="none",o.style.pointerEvents="none",o.parentNode&&o.remove())}),setTimeout(window.__dismissPreloader,1200);"scrollRestoration"in history&&(history.scrollRestoration="manual");window.location.hash||window.scrollTo({top:0,left:0,behavior:"instant"});let Su,vl,Cy;try{Su=new G2}catch(o){console.warn("[main] SkyScene init:",o)}try{vl=document.getElementById("laptop-scrub-canvas")?new W2:null}catch(o){console.warn("[main] HeroScrub init:",o)}try{Cy=new j2}catch(o){console.warn("[main] BentoDemos init:",o)}try{fw()}catch(o){console.warn("[main] mountGlass init:",o)}try{typeof window.michaelMount=="function"&&window.michaelMount()}catch(o){console.warn("[main] michaelMount init:",o)}let Wr=0;window.updateSkyHUD=o=>{if(o===Wr)return;Wr=o;const e=$s[o];if(!e)return;const i=document.getElementById("hud-current"),s=i==null?void 0:i.querySelector(".hud-index"),l=i==null?void 0:i.querySelector(".hud-title");s&&(s.textContent=e.index),l&&(l.textContent=e.title)};function Dy(o){const e=document.getElementById("sky-track");if(!e)return;const i=e.offsetHeight-window.innerHeight,s=.03+o/11*.93;window.scrollTo({top:s*i,behavior:"smooth"})}const Q_=document.getElementById("hud-current");Q_&&Su&&Q_.addEventListener("click",o=>{o.preventDefault(),Su.lightbox.open(Wr,$s)});var J_;(J_=document.getElementById("hud-prev"))==null||J_.addEventListener("click",o=>{o.preventDefault(),Wr>0&&Dy(Wr-1)});var $_;($_=document.getElementById("hud-next"))==null||$_.addEventListener("click",o=>{o.preventDefault(),Wr<$s.length-1&&Dy(Wr+1)});const Lh=()=>{typeof window.__dismissPreloader=="function"&&window.__dismissPreloader(),vl&&vl.start()};document.readyState==="complete"||document.readyState==="interactive"?setTimeout(Lh,300):(document.addEventListener("DOMContentLoaded",()=>setTimeout(Lh,300)),window.addEventListener("load",Lh));document.addEventListener("click",o=>{o.target.closest(".btn-buy, [data-open-purchase], button[data-open-purchase]")&&(o.preventDefault(),typeof window.openPurchaseModal=="function"&&window.openPurchaseModal())});document.querySelectorAll("[data-section]").forEach(o=>{o.addEventListener("click",e=>{e.preventDefault();const i=o.getAttribute("data-section"),s=document.getElementById(`card-${i}`);s&&s.scrollIntoView({behavior:"smooth",block:"center"})})});window.addEventListener("beforeunload",()=>{Su.dispose(),vl&&vl.destroy(),Cy.destroy()});function Uy(){const o=new Date,e=document.getElementById("clockTime"),i=document.getElementById("clockDate");e&&(e.textContent=o.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1})),i&&(i.textContent=o.toLocaleDateString("en-GB",{day:"2-digit",month:"2-digit",year:"2-digit"}).replace(/\//g,"·"))}setInterval(Uy,1e3);Uy();
