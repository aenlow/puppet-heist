(()=>{var w0=0,yd=1,S0=2;var Pp=1,yf=2,os=3,Ds=0,Bn=1,Si=2,Wi=0,Kr=1,fs=2,vd=3,_d=4,E0=5,hr=100,T0=101,A0=102,C0=103,R0=104,P0=200,I0=201,L0=202,k0=203,Wh=204,Xh=205,z0=206,D0=207,U0=208,N0=209,F0=210,O0=211,B0=212,H0=213,V0=214,qh=0,$h=1,Yh=2,no=3,Zh=4,jh=5,Jh=6,Kh=7,Ip=0,G0=1,W0=2,zs=0,vf=1,_f=2,bf=3,xa=4,X0=5,Mf=6,wf=7;var Lp=300,io=301,so=302,Qh=303,tu=304,sc=306,sa=1e3,fr=1001,eu=1002,jn=1003,q0=1004;var Xa=1005;var Yn=1006,lh=1007;var ls=1008;var ds=1009,kp=1010,zp=1011,ra=1012,Sf=1013,dr=1014,Gi=1015,Qn=1016,Ef=1017,Tf=1018,ro=1020,Dp=35902,Up=1021,Np=1022,Zn=1023,Fp=1024,Op=1025,Qr=1026,oo=1027,Af=1028,Cf=1029,Bp=1030,Rf=1031;var Pf=1033,Ml=33776,wl=33777,Sl=33778,El=33779,nu=35840,iu=35841,su=35842,ru=35843,ou=36196,au=37492,lu=37496,cu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,yu=37817,vu=37818,_u=37819,bu=37820,Mu=37821,Tl=36492,wu=36494,Su=36495,Hp=36283,Eu=36284,Tu=36285,Au=36286;var Al=2300,Cu=2301,ch=2302,bd=2400,Md=2401,wd=2402;var $0=3200,Y0=3201;var Vp=0,Z0=1,Ls="",fn="srgb",yo="srgb-linear",rc="linear",ze="srgb";var Ir=7680;var Sd=519,j0=512,J0=513,K0=514,Gp=515,Q0=516,tg=517,eg=518,ng=519,Ru=35044;var Ed="300 es",cs=2e3,Cl=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,Rl=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Rn(i,t,e){return Math.max(t,Math.min(e,i))}function ig(i,t){return(i%t+t)%t}function uh(i,t,e){return(1-e)*i+e*t}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],P=s[2],E=s[5],A=s[8];return r[0]=o*y+a*b+l*P,r[3]=o*g+a*_+l*E,r[6]=o*p+a*v+l*A,r[1]=c*y+h*b+u*P,r[4]=c*g+h*_+u*E,r[7]=c*p+h*v+u*A,r[2]=f*y+d*b+m*P,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fh.makeScale(t,e)),this}rotate(t){return this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new de;function Wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sg(){let i=Pl("canvas");return i.style.display="block",i}var Td={};function Ko(i){i in Td||(Td[i]=!0,console.warn(i))}function rg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function og(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ag(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ze&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ze&&(i.r=to(i.r),i.g=to(i.g),i.b=to(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ls?rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ad=[.64,.33,.3,.6,.15,.06],Cd=[.2126,.7152,.0722],Rd=[.3127,.329],Pd=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[yo]:{primaries:Ad,whitePoint:Rd,transfer:rc,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Cd,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Ad,whitePoint:Rd,transfer:ze,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Cd,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var Lr,Pu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Lr===void 0&&(Lr=Pl("canvas")),Lr.width=t.width,Lr.height=t.height;let n=Lr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Lr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,Il=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cg=0,Hn=class i extends Us{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fr,s=fr,r=Yn,o=ls,a=Zn,l=ds,c=i.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=hs(),this.name="",this.source=new Il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case eu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case eu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Lp;Hn.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,P=(p+1)/2,E=(h+f)/4,A=(u+y)/4,I=(m+g)/4;return _>v&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=A/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Iu=class extends Us{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Il(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lu=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=y;return}if(u!==y||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*y,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,p*b);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let v=a*b;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+y*v,g===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new F,Ld=new Xi,ps=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),$a.subVectors(this.max,Vo),kr.subVectors(t.a,Vo),zr.subVectors(t.b,Vo),Dr.subVectors(t.c,Vo),Ts.subVectors(zr,kr),As.subVectors(Dr,zr),ir.subVectors(kr,Dr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-ir.z,ir.y,Ts.z,0,-Ts.x,As.z,0,-As.x,ir.z,0,-ir.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-ir.y,ir.x,0];return!mh(e,kr,zr,Dr,$a)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,kr,zr,Dr,$a))?!1:(Ya.crossVectors(Ts,As),e=[Ya.x,Ya.y,Ya.z],mh(e,kr,zr,Dr,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},es=[new F,new F,new F,new F,new F,new F,new F,new F],bi=new F,qa=new ps,kr=new F,zr=new F,Dr=new F,Ts=new F,As=new F,ir=new F,Vo=new F,$a=new F,Ya=new F,sr=new F;function mh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hg=new ps,Go=new F,gh=new F,Ns=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(gh)),this.expandByPoint(Go.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ns=new F,xh=new F,Za=new F,Cs=new F,yh=new F,ja=new F,vh=new F,Ll=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Cs.dot(this.direction),l=-Cs.dot(Za),c=Cs.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(Za,f),d}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){yh.subVectors(e,t),ja.subVectors(n,t),vh.crossVectors(yh,ja);let o=this.direction.dot(vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let l=a*this.direction.dot(ja.crossVectors(Cs,ja));if(l<0)return null;let c=a*this.direction.dot(yh.cross(Cs));if(c<0||l+c>o)return null;let h=-a*Cs.dot(vh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f+y*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ug,t,fg)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Rs.crossVectors(n,qn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Rs.crossVectors(n,qn)),Rs.normalize(),Ja.crossVectors(qn,Rs),s[0]=Rs.x,s[4]=Ja.x,s[8]=qn.x,s[1]=Rs.y,s[5]=Ja.y,s[9]=qn.y,s[2]=Rs.z,s[6]=Ja.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],b=n[3],_=n[7],v=n[11],P=n[15],E=s[0],A=s[4],I=s[8],w=s[12],x=s[1],M=s[5],z=s[9],U=s[13],W=s[2],V=s[6],J=s[10],tt=s[14],Z=s[3],C=s[7],Y=s[11],O=s[15];return r[0]=o*E+a*x+l*W+c*Z,r[4]=o*A+a*M+l*V+c*C,r[8]=o*I+a*z+l*J+c*Y,r[12]=o*w+a*U+l*tt+c*O,r[1]=h*E+u*x+f*W+d*Z,r[5]=h*A+u*M+f*V+d*C,r[9]=h*I+u*z+f*J+d*Y,r[13]=h*w+u*U+f*tt+d*O,r[2]=m*E+y*x+g*W+p*Z,r[6]=m*A+y*M+g*V+p*C,r[10]=m*I+y*z+g*J+p*Y,r[14]=m*w+y*U+g*tt+p*O,r[3]=b*E+_*x+v*W+P*Z,r[7]=b*A+_*M+v*V+P*C,r[11]=b*I+_*z+v*J+P*Y,r[15]=b*w+_*U+v*tt+P*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],b=u*g*c-y*f*c+y*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*y*c-m*u*c+m*a*d-o*y*d-h*a*p+o*u*p,P=m*u*l-h*y*l-m*a*f+o*y*f+h*a*g-o*u*g,E=e*b+n*_+s*v+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=b*A,t[1]=(y*f*r-u*g*r-y*s*d+n*g*d+u*s*p-n*f*p)*A,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(m*u*r-h*y*r-m*n*d+e*y*d+h*n*p-e*u*p)*A,t[10]=(o*y*r-m*a*r+m*n*c-e*y*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=P*A,t[13]=(h*y*s-m*u*s+m*n*f-e*y*f-h*n*g+e*u*g)*A,t[14]=(m*a*s-o*y*s-m*n*l+e*y*l+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,y=o*h,g=o*u,p=a*u,b=l*c,_=l*h,v=l*u,P=n.x,E=n.y,A=n.z;return s[0]=(1-(y+p))*P,s[1]=(d+v)*P,s[2]=(m-_)*P,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+_)*A,s[9]=(g-b)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),a=Ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mi.copy(this);let c=1/r,h=1/o,u=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=cs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===cs)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Cl)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cs){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,m,y;if(a===cs)m=(o+r)*u,y=-2*u;else if(a===Cl)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new F,Mi=new Se,ug=new F(0,0,0),fg=new F(1,1,1),Rs=new F,Ja=new F,qn=new F,kd=new Se,zd=new Xi,Jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zd.setFromEuler(this),this.setFromQuaternion(zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var kl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,Dd=new F,Nr=new Xi,is=new Se,Ka=new F,Wo=new F,pg=new F,mg=new Xi,Ud=new F(1,0,0),Nd=new F(0,1,0),Fd=new F(0,0,1),Od={type:"added"},gg={type:"removed"},Fr={type:"childadded",child:null},_h={type:"childremoved",child:null},gn=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Jn,n=new Xi,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new de}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Wo,Ka,this.up):is.lookAt(Ka,Wo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(is),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gg),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new F(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new F,ss=new F,bh=new F,rs=new F,Or=new F,Br=new F,Bd=new F,Mh=new F,wh=new F,Sh=new F,Eh=new Be,Th=new Be,Ah=new Be,ks=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ss.subVectors(n,e),bh.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(ss),l=wi.dot(bh),c=ss.dot(ss),h=ss.dot(bh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Eh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,n),Ah.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ss.subVectors(t,e),wi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),wi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Br.subVectors(r,n),Mh.subVectors(t,n);let l=Or.dot(Mh),c=Br.dot(Mh);if(l<=0&&c<=0)return e.copy(n);wh.subVectors(t,s);let h=Or.dot(wh),u=Br.dot(wh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Or,o);Sh.subVectors(t,r);let d=Or.dot(Sh),m=Br.dot(Sh);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Br,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Bd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Bd,a);let p=1/(g+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(Or,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=ig(t,1),e=Rn(e,0,1),n=Rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return we.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Rn(Cn.r*255,0,255))*65536+Math.round(Rn(Cn.g*255,0,255))*256+Math.round(Rn(Cn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=fn){we.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Qa);let n=uh(Ps.h,Qa.h,e),s=uh(Ps.s,Qa.s,e),r=uh(Ps.l,Qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ie;ie.NAMES=Xp;var xg=0,ms=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=hs(),this.name="",this.blending=Kr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wh&&(n.blendSrc=this.blendSrc),this.blendDst!==Xh&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Kn=class extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new F,tl=new vt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}};var zl=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dl=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},yg=0,ci=new Se,Rh=new gn,Hr=new F,$n=new ps,Xo=new ps,bn=new F,tn=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wp(t)?Dl:zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors($n.min,Xo.min),$n.expandByPoint(bn),bn.addVectors($n.max,Xo.max),$n.expandByPoint(bn)):($n.expandByPoint(Xo.min),$n.expandByPoint(Xo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),bn.add(Hr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let c=new F,h=new F,u=new F,f=new vt,d=new vt,m=new vt,y=new F,g=new F;function p(I,w,x){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let M=1/(d.x*m.y-m.x*d.y);isFinite(M)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(M),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(M),a[I].add(y),a[w].add(y),a[x].add(y),l[I].add(g),l[w].add(g),l[x].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){let x=b[I],M=x.start,z=x.count;for(let U=M,W=M+z;U<W;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new F,v=new F,P=new F,E=new F;function A(I){P.fromBufferAttribute(s,I),E.copy(P);let w=a[I];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),v.crossVectors(E,w);let M=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,M)}for(let I=0,w=b.length;I<w;++I){let x=b[I],M=x.start,z=x.count;for(let U=M,W=M+z;U<W;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new Se,rr=new Ll,el=new Ns,Vd=new F,nl=new F,il=new F,sl=new F,Ph=new F,rl=new F,Gd=new F,ol=new F,ge=class extends gn{constructor(t=new tn,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ph.fromBufferAttribute(u,t),o?rl.addScaledVector(Ph,h):rl.addScaledVector(Ph.sub(e),h))}e.add(rl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(el.containsPoint(rr.origin)===!1&&(rr.intersectSphere(el,Vd)===null||rr.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,P=_;v<P;v+=3){let E=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=al(this,p,t,n,c,h,u,E,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=al(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,P=_;v<P;v+=3){let E=v,A=v+1,I=v+2;s=al(this,p,t,n,c,h,u,E,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let b=g,_=g+1,v=g+2;s=al(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vg(i,t,e,n,s,r,o,a){let l;if(t.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ds,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=vg(i,t,e,n,nl,il,sl,Gd);if(h){let u=new F;ks.getBarycoord(Gd,nl,il,sl,u),s&&(h.uv=ks.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};ks.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}var oa=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function m(y,g,p,b,_,v,P,E,A,I,w){let x=v/A,M=P/I,z=v/2,U=P/2,W=E/2,V=A+1,J=I+1,tt=0,Z=0,C=new F;for(let Y=0;Y<J;Y++){let O=Y*M-U;for(let G=0;G<V;G++){let lt=G*x-z;C[y]=lt*b,C[g]=O*_,C[p]=W,c.push(C.x,C.y,C.z),C[y]=0,C[g]=0,C[p]=E>0?1:-1,h.push(C.x,C.y,C.z),u.push(G/A),u.push(1-Y/I),tt+=1}}for(let Y=0;Y<I;Y++)for(let O=0;O<A;O++){let G=f+O+V*Y,lt=f+O+V*(Y+1),B=f+(O+1)+V*(Y+1),N=f+(O+1)+V*Y;l.push(G,lt,N),l.push(lt,B,N),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=lo(i[e]);for(let s in n)t[s]=n[s]}return t}function _g(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Bs={clone:lo,merge:Un},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lo(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ul=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new F,Wd=new vt,Xd=new vt,mn=class extends Ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Gr=1,ku=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Vr,Gr,t,e);s.layers=this.layers,this.add(s);let r=new mn(Vr,Gr,t,e);r.layers=this.layers,this.add(r);let o=new mn(Vr,Gr,t,e);o.layers=this.layers,this.add(o);let a=new mn(Vr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new mn(Vr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new mn(Vr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nl=class extends Hn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:io,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zu=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oa(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=Yn),new ku(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ih=new F,wg=new F,Sg=new de,as=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ih.subVectors(n,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new Ns,ll=new F,aa=class{constructor(t=new as,e=new as,n=new as,s=new as,r=new as,o=new as){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,g-d,v-p).normalize(),n[1].setComponents(l+r,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+b).normalize(),n[3].setComponents(l-o,f-h,g-m,v-b).normalize(),n[4].setComponents(l-a,f-u,g-y,v-_).normalize(),e===cs)n[5].setComponents(l+a,f+u,g+y,v+_).normalize();else if(e===Cl)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $p(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Eg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qi=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;m.push(v,-b,0),y.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,v=b+c*(p+1),P=b+1+c*(p+1),E=b+1+c*p;d.push(_,v,E),d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Og=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Sx=`struct PhysicalMaterial {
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,ky=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,By=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Vy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,$y=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,jy=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,Ky=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:kg,batching_pars_vertex:zg,batching_vertex:Dg,begin_vertex:Ug,beginnormal_vertex:Ng,bsdfs:Fg,iridescence_fragment:Og,bumpmap_pars_fragment:Bg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:$g,color_vertex:Yg,common:Zg,cube_uv_reflection_fragment:jg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:yx,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:bx,lights_phong_pars_fragment:Mx,lights_physical_fragment:wx,lights_physical_pars_fragment:Sx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:kx,map_particle_fragment:zx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Fx,morphcolor_vertex:Ox,morphnormal_vertex:Bx,morphtarget_pars_vertex:Hx,morphtarget_vertex:Vx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:$x,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:Kx,opaque_fragment:Qx,packing:ty,premultiplied_alpha_fragment:ey,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:fy,skinning_vertex:dy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:vy,transmission_pars_fragment:_y,uv_pars_fragment:by,uv_pars_vertex:My,uv_vertex:wy,worldpos_vertex:Sy,background_vert:Ey,background_frag:Ty,backgroundCube_vert:Ay,backgroundCube_frag:Cy,cube_vert:Ry,cube_frag:Py,depth_vert:Iy,depth_frag:Ly,distanceRGBA_vert:ky,distanceRGBA_frag:zy,equirect_vert:Dy,equirect_frag:Uy,linedashed_vert:Ny,linedashed_frag:Fy,meshbasic_vert:Oy,meshbasic_frag:By,meshlambert_vert:Hy,meshlambert_frag:Vy,meshmatcap_vert:Gy,meshmatcap_frag:Wy,meshnormal_vert:Xy,meshnormal_frag:qy,meshphong_vert:$y,meshphong_frag:Yy,meshphysical_vert:Zy,meshphysical_frag:jy,meshtoon_vert:Jy,meshtoon_frag:Ky,points_vert:Qy,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},Lt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Un([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Un([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Un([Lt.points,Lt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Un([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Un([Lt.common,Lt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Un([Lt.sprite,Lt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Un([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Un([Lt.lights,Lt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var cl={r:0,b:0,g:0},ar=new Jn,r1=new Se;function o1(i,t,e,n,s,r,o){let a=new ie(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function y(b){let _=!1,v=m(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===sc)?(h===void 0&&(h=new ge(new oa(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:lo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(ar)),h.material.toneMapped=we.getTransfer(v.colorSpace)!==ze,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new qi(2,2),new Je({name:"BackgroundMaterial",uniforms:lo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=we.getTransfer(v.colorSpace)!==ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(cl,qp(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:y,addToRenderList:g}}function a1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,M,z,U,W){let V=!1,J=u(U,z,M);r!==J&&(r=J,c(r.object)),V=d(x,U,z,W),V&&m(x,U,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(x,M,z,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,M,z){let U=z.wireframe===!0,W=n[x.id];W===void 0&&(W={},n[x.id]=W);let V=W[M.id];V===void 0&&(V={},W[M.id]=V);let J=V[U];return J===void 0&&(J=f(l()),V[U]=J),J}function f(x){let M=[],z=[],U=[];for(let W=0;W<e;W++)M[W]=0,z[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:z,attributeDivisors:U,object:x,attributes:{},index:null}}function d(x,M,z,U){let W=r.attributes,V=M.attributes,J=0,tt=z.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let Y=W[Z],O=V[Z];if(O===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(O=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(O=x.instanceColor)),Y===void 0||Y.attribute!==O||O&&Y.data!==O.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function m(x,M,z,U){let W={},V=M.attributes,J=0,tt=z.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let Y=V[Z];Y===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor));let O={};O.attribute=Y,Y&&Y.data&&(O.data=Y.data),W[Z]=O,J++}r.attributes=W,r.attributesNum=J,r.index=U}function y(){let x=r.newAttributes;for(let M=0,z=x.length;M<z;M++)x[M]=0}function g(x){p(x,0)}function p(x,M){let z=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;z[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),W[x]!==M&&(i.vertexAttribDivisor(x,M),W[x]=M)}function b(){let x=r.newAttributes,M=r.enabledAttributes;for(let z=0,U=M.length;z<U;z++)M[z]!==x[z]&&(i.disableVertexAttribArray(z),M[z]=0)}function _(x,M,z,U,W,V,J){J===!0?i.vertexAttribIPointer(x,M,z,W,V):i.vertexAttribPointer(x,M,z,U,W,V)}function v(x,M,z,U){y();let W=U.attributes,V=z.getAttributes(),J=M.defaultAttributeValues;for(let tt in V){let Z=V[tt];if(Z.location>=0){let C=W[tt];if(C===void 0&&(tt==="instanceMatrix"&&x.instanceMatrix&&(C=x.instanceMatrix),tt==="instanceColor"&&x.instanceColor&&(C=x.instanceColor)),C!==void 0){let Y=C.normalized,O=C.itemSize,G=t.get(C);if(G===void 0)continue;let lt=G.buffer,B=G.type,N=G.bytesPerElement,q=B===i.INT||B===i.UNSIGNED_INT||C.gpuType===Sf;if(C.isInterleavedBufferAttribute){let H=C.data,K=H.stride,pt=C.offset;if(H.isInstancedInterleavedBuffer){for(let gt=0;gt<Z.locationSize;gt++)p(Z.location+gt,H.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let gt=0;gt<Z.locationSize;gt++)g(Z.location+gt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let gt=0;gt<Z.locationSize;gt++)_(Z.location+gt,O/Z.locationSize,B,Y,K*N,(pt+O/Z.locationSize*gt)*N,q)}else{if(C.isInstancedBufferAttribute){for(let H=0;H<Z.locationSize;H++)p(Z.location+H,C.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let H=0;H<Z.locationSize;H++)g(Z.location+H);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let H=0;H<Z.locationSize;H++)_(Z.location+H,O/Z.locationSize,B,Y,O*N,O/Z.locationSize*H*N,q)}}else if(J!==void 0){let Y=J[tt];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(Z.location,Y);break;case 3:i.vertexAttrib3fv(Z.location,Y);break;case 4:i.vertexAttrib4fv(Z.location,Y);break;default:i.vertexAttrib1fv(Z.location,Y)}}}}b()}function P(){I();for(let x in n){let M=n[x];for(let z in M){let U=M[z];for(let W in U)h(U[W].object),delete U[W];delete M[z]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let M=n[x.id];for(let z in M){let U=M[z];for(let W in U)h(U[W].object),delete U[W];delete M[z]}delete n[x.id]}function A(x){for(let M in n){let z=n[M];if(z[x.id]===void 0)continue;let U=z[x.id];for(let W in U)h(U[W].object),delete U[W];delete z[x.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function l1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*f[y];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ds&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gi&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:P,maxSamples:E}}function h1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new as,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,_=b*4,v=p.clippingState||null;l.value=v,v=h(m,f,_,d);for(let P=0;P!==_;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==y;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function u1(i){let t=new WeakMap;function e(o,a){return a===Qh?o.mapping=io:a===tu&&(o.mapping=so),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qh||a===tu)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var co=class extends Ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jr=4,qd=[.125,.215,.35,.446,.526,.582],ur=20,Lh=new co,$d=new ie,kh=null,zh=0,Dh=0,Uh=!1,cr=(1+Math.sqrt(5))/2,Wr=1/cr,Yd=[new F(-cr,Wr,0),new F(cr,Wr,0),new F(-Wr,0,cr),new F(Wr,0,cr),new F(0,cr,-Wr),new F(0,cr,Wr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kh,zh,Dh),this._renderer.xr.enabled=Uh,t.scissorTest=!1,hl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===io||t.mapping===so?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Qn,format:Zn,colorSpace:yo,depthBuffer:!1},s=Zd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f1(r)),this._blurMaterial=d1(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Lh)}_sceneToCubeUV(t,e,n,s){let a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($d),h.toneMapping=zs,h.autoClear=!1;let d=new Kn({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),m=new ge(new oa,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy($d),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;hl(s,b*_,p>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===io||t.mapping===so;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;hl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Lh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yd[(s-r-1)%Yd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let p=[],b=0;for(let A=0;A<ur;++A){let I=A/y,w=Math.exp(-I*I/2);p.push(w),A===0?b+=w:A<g&&(b+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],P=3*v*(s>_-jr?s-_+jr:0),E=4*(this._cubeSize-v);hl(e,P,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Lh)}};function f1(i){let t=[],e=[],n=[],s=i,r=i-jr+1+qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-jr?l=qd[o-i+jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,p=1,b=new Float32Array(y*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,I=E>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];b.set(w,y*m*E),_.set(f,g*m*E);let x=[E,E,E,E,E,E];v.set(x,p*m*E)}let P=new tn;P.setAttribute("position",new Ye(b,y)),P.setAttribute("uv",new Ye(_,g)),P.setAttribute("faceIndex",new Ye(v,p)),t.push(P),s>jr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zd(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=sc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d1(i,t,e){let n=new Float32Array(ur),s=new F(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:If(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function jd(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Jd(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function p1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qh||l===tu,h=l===io||l===so;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Fl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function m1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let y=f.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let y=d[m];for(let g=0,p=y.length;g<p;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let _=0,v=b.length;_<v;_+=3){let P=b[_+0],E=b[_+1],A=b[_+2];f.push(P,E,E,A,A,P)}}else if(m!==void 0){let b=m.array;y=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let P=_+0,E=_+1,A=_+2;f.push(P,E,E,A,A,P)}}else return;let g=new(Wp(f)?Dl:zl)(f,1);g.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function x1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*y[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*P*4*u),A=new ao(E,v,P,u);A.type=Gi,A.needsUpdate=!0;let I=_*4;for(let x=0;x<u;x++){let M=g[x],z=p[x],U=b[x],W=v*P*4*x;for(let V=0;V<M.count;V++){let J=V*I;d===!0&&(s.fromBufferAttribute(M,V),E[W+J+0]=s.x,E[W+J+1]=s.y,E[W+J+2]=s.z,E[W+J+3]=0),m===!0&&(s.fromBufferAttribute(z,V),E[W+J+4]=s.x,E[W+J+5]=s.y,E[W+J+6]=s.z,E[W+J+7]=0),y===!0&&(s.fromBufferAttribute(U,V),E[W+J+8]=s.x,E[W+J+9]=s.y,E[W+J+10]=s.z,E[W+J+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new vt(v,P)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ol=class extends Hn{constructor(t,e,n,s,r,o,a,l,c,h=Qr){if(h!==Qr&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qr&&(n=dr),n===void 0&&h===oo&&(n=ro),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yp=new Hn,Kd=new Ol(1,1),Zp=new ao,jp=new Lu,Jp=new Nl,Qd=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function vo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),yn(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),yn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),yn(e,n)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kd.compareFunction=Gp,r=Kd):r=Yp,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jp,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jp,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zp,s)}function B1(i){switch(i){case 5126:return b1;case 35664:return M1;case 35665:return w1;case 35666:return S1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return k1;case 36295:return z1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function H1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=vo(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=vo(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=vo(t,this.size,4);i.uniform4fv(this.addr,e)}function X1(i,t){let e=vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){let e=vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $1(i,t){let e=vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function Z1(i,t){i.uniform2iv(this.addr,t)}function j1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yp,r[o])}function iv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||jp,r[o])}function sv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function rv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zp,r[o])}function ov(i){switch(i){case 5126:return H1;case 35664:return V1;case 35665:return G1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return $1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return j1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var Du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function sp(i,t){i.seq.push(t),i.map[t.id]=t}function av(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sp(e,c===void 0?new Du(a,i,t):new Uu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Nu(a),sp(e,u)),e=u}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);av(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lv=37297,cv=0;function hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var op=new de;function uv(i){we._getMatrix(op,we.workingColorSpace,i);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case rc:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hv(i.getShaderSource(t),o)}else return s}function fv(i,t){let e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dv(i,t){let e;switch(t){case vf:e="Linear";break;case _f:e="Reinhard";break;case bf:e="Cineon";break;case xa:e="ACESFilmic";break;case Mf:e="AgX";break;case wf:e="Neutral";break;case X0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new F;function pv(){we.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qo(i){return i!==""}function lp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(yv,_v)}var vv=new Map;function _v(i,t){let e=_e[t];if(e===void 0){let n=vv.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fu(e)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(bv,Mv)}function Mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function Sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case io:case so:t="ENVMAP_TYPE_CUBE";break;case sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ev(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===so&&(t="ENVMAP_MODE_REFRACTION"),t}function Tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ip:t="ENVMAP_BLENDING_MULTIPLY";break;case G0:t="ENVMAP_BLENDING_MIX";break;case W0:t="ENVMAP_BLENDING_ADD";break}return t}function Av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wv(e),c=Sv(e),h=Ev(e),u=Tv(e),f=Av(e),d=mv(e),m=gv(r),y=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(g=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zs?"#define TONE_MAPPING":"",e.toneMapping!==zs?_e.tonemapping_pars_fragment:"",e.toneMapping!==zs?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=Fu(o),o=lp(o,e),o=cp(o,e),a=Fu(a),a=lp(a,e),a=cp(a,e),o=hp(o),a=hp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,v=b+p+a,P=rp(s,s.VERTEX_SHADER,_),E=rp(s,s.FRAGMENT_SHADER,v);s.attachShader(y,P),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(M){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(E).trim(),V=!0,J=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,E);else{let tt=ap(s,P,"vertex"),Z=ap(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+z+`
`+tt+`
`+Z)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||W==="")&&(J=!1);J&&(M.diagnostics={runnable:V,programLog:z,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(P),s.deleteShader(E),I=new eo(s,y),w=xv(s,y)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,lv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=E,this}var Rv=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bu(t),e.set(t,n)),n}},Bu=class{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}};function Pv(i,t,e,n,s,r,o){let a=new kl,l=new Ou,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,x,M,z,U){let W=z.fog,V=U.geometry,J=w.isMeshStandardMaterial?z.environment:null,tt=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),Z=tt&&tt.mapping===sc?tt.image.height:null,C=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,O=Y!==void 0?Y.length:0,G=0;V.morphAttributes.position!==void 0&&(G=1),V.morphAttributes.normal!==void 0&&(G=2),V.morphAttributes.color!==void 0&&(G=3);let lt,B,N,q;if(C){let Te=Hi[C];lt=Te.vertexShader,B=Te.fragmentShader}else lt=w.vertexShader,B=w.fragmentShader,l.update(w),N=l.getVertexShaderID(w),q=l.getFragmentShaderID(w);let H=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),pt=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,Pt=!!w.map,ot=!!w.matcap,dt=!!tt,L=!!w.aoMap,Mt=!!w.lightMap,ht=!!w.bumpMap,Tt=!!w.normalMap,ft=!!w.displacementMap,Ut=!!w.emissiveMap,Ct=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,ct=w.dispersion>0,mt=w.iridescence>0,ut=w.sheen>0,Vt=w.transmission>0,St=S&&!!w.anisotropyMap,Ot=Q&&!!w.clearcoatMap,ve=Q&&!!w.clearcoatNormalMap,bt=Q&&!!w.clearcoatRoughnessMap,Gt=mt&&!!w.iridescenceMap,ee=mt&&!!w.iridescenceThicknessMap,le=ut&&!!w.sheenColorMap,Bt=ut&&!!w.sheenRoughnessMap,be=!!w.specularMap,ue=!!w.specularColorMap,Re=!!w.specularIntensityMap,X=Vt&&!!w.transmissionMap,It=Vt&&!!w.thicknessMap,at=!!w.gradientMap,xt=!!w.alphaMap,Dt=w.alphaTest>0,kt=!!w.alphaHash,fe=!!w.extensions,Ze=zs;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let _n={shaderID:C,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:B,defines:w.defines,customVertexShaderID:N,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:pt,instancingColor:pt&&U.instanceColor!==null,instancingMorph:pt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yo,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:ot,envMap:dt,envMapMode:dt&&tt.mapping,envMapCubeUVHeight:Z,aoMap:L,lightMap:Mt,bumpMap:ht,normalMap:Tt,displacementMap:f&&ft,emissiveMap:Ut,normalMapObjectSpace:Tt&&w.normalMapType===Z0,normalMapTangentSpace:Tt&&w.normalMapType===Vp,metalnessMap:Ct,roughnessMap:R,anisotropy:S,anisotropyMap:St,clearcoat:Q,clearcoatMap:Ot,clearcoatNormalMap:ve,clearcoatRoughnessMap:bt,dispersion:ct,iridescence:mt,iridescenceMap:Gt,iridescenceThicknessMap:ee,sheen:ut,sheenColorMap:le,sheenRoughnessMap:Bt,specularMap:be,specularColorMap:ue,specularIntensityMap:Re,transmission:Vt,transmissionMap:X,thicknessMap:It,gradientMap:at,opaque:w.transparent===!1&&w.blending===Kr&&w.alphaToCoverage===!1,alphaMap:xt,alphaTest:Dt,alphaHash:kt,combine:w.combine,mapUv:Pt&&y(w.map.channel),aoMapUv:L&&y(w.aoMap.channel),lightMapUv:Mt&&y(w.lightMap.channel),bumpMapUv:ht&&y(w.bumpMap.channel),normalMapUv:Tt&&y(w.normalMap.channel),displacementMapUv:ft&&y(w.displacementMap.channel),emissiveMapUv:Ut&&y(w.emissiveMap.channel),metalnessMapUv:Ct&&y(w.metalnessMap.channel),roughnessMapUv:R&&y(w.roughnessMap.channel),anisotropyMapUv:St&&y(w.anisotropyMap.channel),clearcoatMapUv:Ot&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&y(w.sheenRoughnessMap.channel),specularMapUv:be&&y(w.specularMap.channel),specularColorMapUv:ue&&y(w.specularColorMap.channel),specularIntensityMapUv:Re&&y(w.specularIntensityMap.channel),transmissionMapUv:X&&y(w.transmissionMap.channel),thicknessMapUv:It&&y(w.thicknessMap.channel),alphaMapUv:xt&&y(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Pt||xt),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:G,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&we.getTransfer(w.map.colorSpace)===ze,decodeVideoTextureEmissive:Ut&&w.emissiveMap.isVideoTexture===!0&&we.getTransfer(w.emissiveMap.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Si,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:fe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&w.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function p(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let M in w.defines)x.push(M),x.push(w.defines[M]);return w.isRawShaderMaterial===!1&&(b(x,w),_(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function b(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function _(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let x=m[w.type],M;if(x){let z=Hi[x];M=Bs.clone(z.uniforms)}else M=w.uniforms;return M}function P(w,x){let M;for(let z=0,U=h.length;z<U;z++){let W=h[z];if(W.cacheKey===x){M=W,++M.usedTimes;break}}return M===void 0&&(M=new Cv(i,x,w,r),h.push(M)),M}function E(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function Iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,y,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),t++,p}function a(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Lv),n.length>1&&n.sort(f||fp),s.length>1&&s.sort(f||fp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function kv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dp,i.set(n,[o])):s>=r.length?(o=new dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ie};break;case"SpotLight":e={position:new F,direction:new F,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uv=0;function Nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fv(i){let t=new zv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Se,o=new Se;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,b=0,_=0,v=0,P=0,E=0,A=0;c.sort(Nv);for(let w=0,x=c.length;w<x;w++){let M=c[w],z=M.color,U=M.intensity,W=M.distance,V=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=z.r*U,u+=z.g*U,f+=z.b*U;else if(M.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(M.sh.coefficients[J],U);A++}else if(M.isDirectionalLight){let J=t.get(M);if(J.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let tt=M.shadow,Z=e.get(M);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=M.shadow.matrix,b++}n.directional[d]=J,d++}else if(M.isSpotLight){let J=t.get(M);J.position.setFromMatrixPosition(M.matrixWorld),J.color.copy(z).multiplyScalar(U),J.distance=W,J.coneCos=Math.cos(M.angle),J.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),J.decay=M.decay,n.spot[y]=J;let tt=M.shadow;if(M.map&&(n.spotLightMap[P]=M.map,P++,tt.updateMatrices(M),M.castShadow&&E++),n.spotLightMatrix[y]=tt.matrix,M.castShadow){let Z=e.get(M);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=V,v++}y++}else if(M.isRectAreaLight){let J=t.get(M);J.color.copy(z).multiplyScalar(U),J.halfWidth.set(M.width*.5,0,0),J.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=J,g++}else if(M.isPointLight){let J=t.get(M);if(J.color.copy(M.color).multiplyScalar(M.intensity),J.distance=M.distance,J.decay=M.decay,M.castShadow){let tt=M.shadow,Z=e.get(M);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,Z.shadowCameraNear=tt.camera.near,Z.shadowCameraFar=tt.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=M.shadow.matrix,_++}n.point[m]=J,m++}else if(M.isHemisphereLight){let J=t.get(M);J.skyColor.copy(M.color).multiplyScalar(U),J.groundColor.copy(M.groundColor).multiplyScalar(U),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=d,I.pointLength=m,I.spotLength=y,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=A,n.version=Uv++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function pp(i){let t=new Fv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ov(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pp(i),t.set(s,[a])):r>=o.length?(a=new pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hu=class extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vu=class extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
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
}`;function Vv(i,t,e){let n=new aa,s=new vt,r=new vt,o=new Be,a=new Hu({depthPacking:Y0}),l=new Vu,c={},h=e.maxTextureSize,u={[Ds]:Bn,[Bn]:Ds,[Si]:Si},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Bv,fragmentShader:Hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let p=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Wi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=p!==os&&this.type===os,W=p===os&&this.type!==os;for(let V=0,J=E.length;V<J;V++){let tt=E[V],Z=tt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let C=Z.getFrameExtents();if(s.multiply(C),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,Z.mapSize.y=r.y)),Z.map===null||U===!0||W===!0){let O=this.type!==os?{minFilter:jn,magFilter:jn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Mn(s.x,s.y,O),Z.map.texture.name=tt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let Y=Z.getViewportCount();for(let O=0;O<Y;O++){let G=Z.getViewport(O);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),z.viewport(o),Z.updateMatrices(tt,O),n=Z.getFrustum(),v(A,I,Z.camera,tt,this.type)}Z.isPointLightShadow!==!0&&this.type===os&&b(Z,I),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,x,M)};function b(E,A){let I=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,d,y,null)}function _(E,A,I,w){let x=null,M=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)x=M;else if(x=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=x.uuid,U=A.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let V=W[U];V===void 0&&(V=x.clone(),W[U]=V,A.addEventListener("dispose",P)),x=V}if(x.visible=A.visible,x.wireframe=A.wireframe,w===os?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=i.properties.get(x);z.light=I}return x}function v(E,A,I,w,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===os)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let U=t.update(E),W=E.material;if(Array.isArray(W)){let V=U.groups;for(let J=0,tt=V.length;J<tt;J++){let Z=V[J],C=W[Z.materialIndex];if(C&&C.visible){let Y=_(E,C,w,x);E.onBeforeShadow(i,E,A,I,U,Y,Z),i.renderBufferDirect(I,null,U,Y,E,Z),E.onAfterShadow(i,E,A,I,U,Y,Z)}}}else if(W.visible){let V=_(E,W,w,x);E.onBeforeShadow(i,E,A,I,U,V,null),i.renderBufferDirect(I,null,U,V,E,null),E.onAfterShadow(i,E,A,I,U,V,null)}}let z=E.children;for(let U=0,W=z.length;U<W;U++)v(z[U],A,I,w,x)}function P(E){E.target.removeEventListener("dispose",P);for(let I in c){let w=c[I],x=E.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var Gv={[qh]:$h,[Yh]:Jh,[Zh]:Kh,[no]:jh,[$h]:qh,[Jh]:Yh,[Kh]:Zh,[jh]:no};function Wv(i,t){function e(){let X=!1,It=new Be,at=null,xt=new Be(0,0,0,0);return{setMask:function(Dt){at!==Dt&&!X&&(i.colorMask(Dt,Dt,Dt,Dt),at=Dt)},setLocked:function(Dt){X=Dt},setClear:function(Dt,kt,fe,Ze,_n){_n===!0&&(Dt*=Ze,kt*=Ze,fe*=Ze),It.set(Dt,kt,fe,Ze),xt.equals(It)===!1&&(i.clearColor(Dt,kt,fe,Ze),xt.copy(It))},reset:function(){X=!1,at=null,xt.set(-1,0,0,0)}}}function n(){let X=!1,It=!1,at=null,xt=null,Dt=null;return{setReversed:function(kt){if(It!==kt){let fe=t.get("EXT_clip_control");It?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT);let Ze=Dt;Dt=null,this.setClear(Ze)}It=kt},getReversed:function(){return It},setTest:function(kt){kt?H(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(kt){at!==kt&&!X&&(i.depthMask(kt),at=kt)},setFunc:function(kt){if(It&&(kt=Gv[kt]),xt!==kt){switch(kt){case qh:i.depthFunc(i.NEVER);break;case $h:i.depthFunc(i.ALWAYS);break;case Yh:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case Zh:i.depthFunc(i.EQUAL);break;case jh:i.depthFunc(i.GEQUAL);break;case Jh:i.depthFunc(i.GREATER);break;case Kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=kt}},setLocked:function(kt){X=kt},setClear:function(kt){Dt!==kt&&(It&&(kt=1-kt),i.clearDepth(kt),Dt=kt)},reset:function(){X=!1,at=null,xt=null,Dt=null,It=!1}}}function s(){let X=!1,It=null,at=null,xt=null,Dt=null,kt=null,fe=null,Ze=null,_n=null;return{setTest:function(Te){X||(Te?H(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Te){It!==Te&&!X&&(i.stencilMask(Te),It=Te)},setFunc:function(Te,zn,k){(at!==Te||xt!==zn||Dt!==k)&&(i.stencilFunc(Te,zn,k),at=Te,xt=zn,Dt=k)},setOp:function(Te,zn,k){(kt!==Te||fe!==zn||Ze!==k)&&(i.stencilOp(Te,zn,k),kt=Te,fe=zn,Ze=k)},setLocked:function(Te){X=Te},setClear:function(Te){_n!==Te&&(i.clearStencil(Te),_n=Te)},reset:function(){X=!1,It=null,at=null,xt=null,Dt=null,kt=null,fe=null,Ze=null,_n=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,b=null,_=null,v=null,P=null,E=null,A=new ie(0,0,0),I=0,w=!1,x=null,M=null,z=null,U=null,W=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,tt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=tt>=1):Z.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=tt>=2);let C=null,Y={},O=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),lt=new Be().fromArray(O),B=new Be().fromArray(G);function N(X,It,at,xt){let Dt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(X,kt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<at;fe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(It+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return kt}let q={};q[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(no),ht(!1),Tt(yd),H(i.CULL_FACE),L(Wi);function H(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function K(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function pt(X,It){return u[X]!==It?(i.bindFramebuffer(X,It),u[X]=It,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function gt(X,It){let at=d,xt=!1;if(X){at=f.get(It),at===void 0&&(at=[],f.set(It,at));let Dt=X.textures;if(at.length!==Dt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,fe=Dt.length;kt<fe;kt++)at[kt]=i.COLOR_ATTACHMENT0+kt;at.length=Dt.length,xt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,xt=!0);xt&&i.drawBuffers(at)}function Pt(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let ot={[hr]:i.FUNC_ADD,[T0]:i.FUNC_SUBTRACT,[A0]:i.FUNC_REVERSE_SUBTRACT};ot[C0]=i.MIN,ot[R0]=i.MAX;let dt={[P0]:i.ZERO,[I0]:i.ONE,[L0]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[U0]:i.DST_COLOR,[z0]:i.DST_ALPHA,[k0]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[N0]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[O0]:i.CONSTANT_COLOR,[B0]:i.ONE_MINUS_CONSTANT_COLOR,[H0]:i.CONSTANT_ALPHA,[V0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(X,It,at,xt,Dt,kt,fe,Ze,_n,Te){if(X===Wi){y===!0&&(K(i.BLEND),y=!1);return}if(y===!1&&(H(i.BLEND),y=!0),X!==E0){if(X!==g||Te!==w){if((p!==hr||v!==hr)&&(i.blendEquation(i.FUNC_ADD),p=hr,v=hr),Te)switch(X){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _d:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,_=null,P=null,E=null,A.set(0,0,0),I=0,g=X,w=Te}return}Dt=Dt||It,kt=kt||at,fe=fe||xt,(It!==p||Dt!==v)&&(i.blendEquationSeparate(ot[It],ot[Dt]),p=It,v=Dt),(at!==b||xt!==_||kt!==P||fe!==E)&&(i.blendFuncSeparate(dt[at],dt[xt],dt[kt],dt[fe]),b=at,_=xt,P=kt,E=fe),(Ze.equals(A)===!1||_n!==I)&&(i.blendColor(Ze.r,Ze.g,Ze.b,_n),A.copy(Ze),I=_n),g=X,w=!1}function Mt(X,It){X.side===Si?K(i.CULL_FACE):H(i.CULL_FACE);let at=X.side===Bn;It&&(at=!at),ht(at),X.blending===Kr&&X.transparent===!1?L(Wi):L(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let xt=X.stencilWrite;a.setTest(xt),xt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ut(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(X){x!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),x=X)}function Tt(X){X!==w0?(H(i.CULL_FACE),X!==M&&(X===yd?i.cullFace(i.BACK):X===S0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),M=X}function ft(X){X!==z&&(J&&i.lineWidth(X),z=X)}function Ut(X,It,at){X?(H(i.POLYGON_OFFSET_FILL),(U!==It||W!==at)&&(i.polygonOffset(It,at),U=It,W=at)):K(i.POLYGON_OFFSET_FILL)}function Ct(X){X?H(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function R(X){X===void 0&&(X=i.TEXTURE0+V-1),C!==X&&(i.activeTexture(X),C=X)}function S(X,It,at){at===void 0&&(C===null?at=i.TEXTURE0+V-1:at=C);let xt=Y[at];xt===void 0&&(xt={type:void 0,texture:void 0},Y[at]=xt),(xt.type!==X||xt.texture!==It)&&(C!==at&&(i.activeTexture(at),C=at),i.bindTexture(X,It||q[X]),xt.type=X,xt.texture=It)}function Q(){let X=Y[C];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(X){lt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),lt.copy(X))}function Bt(X){B.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function be(X,It){let at=c.get(It);at===void 0&&(at=new WeakMap,c.set(It,at));let xt=at.get(X);xt===void 0&&(xt=i.getUniformBlockIndex(It,X.name),at.set(X,xt))}function ue(X,It){let xt=c.get(It).get(X);l.get(It)!==xt&&(i.uniformBlockBinding(It,xt,X.__bindingPointIndex),l.set(It,xt))}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},C=null,Y={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,b=null,_=null,v=null,P=null,E=null,A=new ie(0,0,0),I=0,w=!1,x=null,M=null,z=null,U=null,W=null,lt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:K,bindFramebuffer:pt,drawBuffers:gt,useProgram:Pt,setBlending:L,setMaterial:Mt,setFlipSided:ht,setCullFace:Tt,setLineWidth:ft,setPolygonOffset:Ut,setScissorTest:Ct,activeTexture:R,bindTexture:S,unbindTexture:Q,compressedTexImage2D:ct,compressedTexImage3D:mt,texImage2D:Gt,texImage3D:ee,updateUBOMapping:be,uniformBlockBinding:ue,texStorage2D:ve,texStorage3D:bt,texSubImage2D:ut,texSubImage3D:Vt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ot,scissor:le,viewport:Bt,reset:Re}}function mp(i,t,e,n){let s=Xv(n);switch(e){case Up:return i*t;case Fp:return i*t;case Op:return i*t*2;case Af:return i*t/s.components*s.byteLength;case Cf:return i*t/s.components*s.byteLength;case Bp:return i*t*2/s.components*s.byteLength;case Rf:return i*t*2/s.components*s.byteLength;case Np:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Pf:return i*t*4/s.components*s.byteLength;case Ml:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case iu:case ru:return Math.max(i,16)*Math.max(t,8)/4;case nu:case su:return Math.max(i,8)*Math.max(t,8)/2;case ou:case au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case wu:case Su:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hp:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Tu:case Au:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xv(i){switch(i){case ds:case kp:return{byteLength:1,components:1};case ra:case zp:case Qn:return{byteLength:2,components:1};case Ef:case Tf:return{byteLength:2,components:4};case dr:case Sf:case Gi:return{byteLength:4,components:1};case Dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return d?new OffscreenCanvas(R,S):Pl("canvas")}function y(R,S,Q){let ct=1,mt=Ct(R);if((mt.width>Q||mt.height>Q)&&(ct=Q/Math.max(mt.width,mt.height)),ct<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(ct*mt.width),Vt=Math.floor(ct*mt.height);u===void 0&&(u=m(ut,Vt));let St=S?m(ut,Vt):u;return St.width=ut,St.height=Vt,St.getContext("2d").drawImage(R,0,0,ut,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ut+"x"+Vt+")."),St}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,Q,ct,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut=S;if(S===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Q===i.UNSIGNED_INT&&(ut=i.RGB32UI),Q===i.BYTE&&(ut=i.RGB8I),Q===i.SHORT&&(ut=i.RGB16I),Q===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Q===i.BYTE&&(ut=i.RGBA8I),Q===i.SHORT&&(ut=i.RGBA16I),Q===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),S===i.RGBA){let Vt=mt?rc:we.getTransfer(ct);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=Vt===ze?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(R,S){let Q;return R?S===null||S===dr||S===ro?Q=i.DEPTH24_STENCIL8:S===Gi?Q=i.DEPTH32F_STENCIL8:S===ra&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===dr||S===ro?Q=i.DEPTH_COMPONENT24:S===Gi?Q=i.DEPTH_COMPONENT32F:S===ra&&(Q=i.DEPTH_COMPONENT16),Q}function P(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==jn&&R.minFilter!==Yn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&h.delete(S)}function A(R){let S=R.target;S.removeEventListener("dispose",A),x(S)}function I(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Q=R.source,ct=f.get(Q);if(ct){let mt=ct[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&w(R),Object.keys(ct).length===0&&f.delete(Q)}n.remove(R)}function w(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let Q=R.source,ct=f.get(Q);delete ct[S.__cacheKey],o.memory.textures--}function x(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let mt=0;mt<S.__webglFramebuffer[ct].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[ct][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=R.textures;for(let ct=0,mt=Q.length;ct<mt;ct++){let ut=n.get(Q[ct]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(Q[ct])}n.remove(R)}let M=0;function z(){M=0}function U(){let R=M;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),M+=1,R}function W(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function V(R,S){let Q=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){let ct=R.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Q,R,S);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function J(R,S){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){B(Q,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function tt(R,S){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){B(Q,R,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function Z(R,S){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){N(Q,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}let C={[sa]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[eu]:i.MIRRORED_REPEAT},Y={[jn]:i.NEAREST,[q0]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},O={[j0]:i.NEVER,[ng]:i.ALWAYS,[J0]:i.LESS,[Gp]:i.LEQUAL,[K0]:i.EQUAL,[eg]:i.GEQUAL,[Q0]:i.GREATER,[tg]:i.NOTEQUAL};function G(R,S){if(S.type===Gi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Yn||S.magFilter===lh||S.magFilter===Xa||S.magFilter===ls||S.minFilter===Yn||S.minFilter===lh||S.minFilter===Xa||S.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,C[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,C[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,C[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Y[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,O[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jn||S.minFilter!==Xa&&S.minFilter!==ls||S.type===Gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function lt(R,S){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let ct=S.source,mt=f.get(ct);mt===void 0&&(mt={},f.set(ct,mt));let ut=W(S);if(ut!==R.__cacheKey){mt[ut]===void 0&&(mt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),mt[ut].usedTimes++;let Vt=mt[R.__cacheKey];Vt!==void 0&&(mt[R.__cacheKey].usedTimes--,Vt.usedTimes===0&&w(S)),R.__cacheKey=ut,R.__webglTexture=mt[ut].texture}return Q}function B(R,S,Q){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);let mt=lt(R,S),ut=S.source;e.bindTexture(ct,R.__webglTexture,i.TEXTURE0+Q);let Vt=n.get(ut);if(ut.version!==Vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Q);let St=we.getPrimaries(we.workingColorSpace),Ot=S.colorSpace===Ls?null:we.getPrimaries(S.colorSpace),ve=S.colorSpace===Ls||St===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let bt=y(S.image,!1,s.maxTextureSize);bt=Ut(S,bt);let Gt=r.convert(S.format,S.colorSpace),ee=r.convert(S.type),le=_(S.internalFormat,Gt,ee,S.colorSpace,S.isVideoTexture);G(ct,S);let Bt,be=S.mipmaps,ue=S.isVideoTexture!==!0,Re=Vt.__version===void 0||mt===!0,X=ut.dataReady,It=P(S,bt);if(S.isDepthTexture)le=v(S.format===oo,S.type),Re&&(ue?e.texStorage2D(i.TEXTURE_2D,1,le,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,le,bt.width,bt.height,0,Gt,ee,null));else if(S.isDataTexture)if(be.length>0){ue&&Re&&e.texStorage2D(i.TEXTURE_2D,It,le,be[0].width,be[0].height);for(let at=0,xt=be.length;at<xt;at++)Bt=be[at],ue?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Bt.width,Bt.height,Gt,ee,Bt.data):e.texImage2D(i.TEXTURE_2D,at,le,Bt.width,Bt.height,0,Gt,ee,Bt.data);S.generateMipmaps=!1}else ue?(Re&&e.texStorage2D(i.TEXTURE_2D,It,le,bt.width,bt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Gt,ee,bt.data)):e.texImage2D(i.TEXTURE_2D,0,le,bt.width,bt.height,0,Gt,ee,bt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&Re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,le,be[0].width,be[0].height,bt.depth);for(let at=0,xt=be.length;at<xt;at++)if(Bt=be[at],S.format!==Zn)if(Gt!==null)if(ue){if(X)if(S.layerUpdates.size>0){let Dt=mp(Bt.width,Bt.height,S.format,S.type);for(let kt of S.layerUpdates){let fe=Bt.data.subarray(kt*Dt/Bt.data.BYTES_PER_ELEMENT,(kt+1)*Dt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,kt,Bt.width,Bt.height,1,Gt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Bt.width,Bt.height,bt.depth,Gt,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,le,Bt.width,Bt.height,bt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Bt.width,Bt.height,bt.depth,Gt,ee,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,le,Bt.width,Bt.height,bt.depth,0,Gt,ee,Bt.data)}else{ue&&Re&&e.texStorage2D(i.TEXTURE_2D,It,le,be[0].width,be[0].height);for(let at=0,xt=be.length;at<xt;at++)Bt=be[at],S.format!==Zn?Gt!==null?ue?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Bt.width,Bt.height,Gt,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,le,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Bt.width,Bt.height,Gt,ee,Bt.data):e.texImage2D(i.TEXTURE_2D,at,le,Bt.width,Bt.height,0,Gt,ee,Bt.data)}else if(S.isDataArrayTexture)if(ue){if(Re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,le,bt.width,bt.height,bt.depth),X)if(S.layerUpdates.size>0){let at=mp(bt.width,bt.height,S.format,S.type);for(let xt of S.layerUpdates){let Dt=bt.data.subarray(xt*at/bt.data.BYTES_PER_ELEMENT,(xt+1)*at/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Gt,ee,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Gt,ee,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,le,bt.width,bt.height,bt.depth,0,Gt,ee,bt.data);else if(S.isData3DTexture)ue?(Re&&e.texStorage3D(i.TEXTURE_3D,It,le,bt.width,bt.height,bt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Gt,ee,bt.data)):e.texImage3D(i.TEXTURE_3D,0,le,bt.width,bt.height,bt.depth,0,Gt,ee,bt.data);else if(S.isFramebufferTexture){if(Re)if(ue)e.texStorage2D(i.TEXTURE_2D,It,le,bt.width,bt.height);else{let at=bt.width,xt=bt.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,le,at,xt,0,Gt,ee,null),at>>=1,xt>>=1}}else if(be.length>0){if(ue&&Re){let at=Ct(be[0]);e.texStorage2D(i.TEXTURE_2D,It,le,at.width,at.height)}for(let at=0,xt=be.length;at<xt;at++)Bt=be[at],ue?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Gt,ee,Bt):e.texImage2D(i.TEXTURE_2D,at,le,Gt,ee,Bt);S.generateMipmaps=!1}else if(ue){if(Re){let at=Ct(bt);e.texStorage2D(i.TEXTURE_2D,It,le,at.width,at.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Gt,ee,bt)}else e.texImage2D(i.TEXTURE_2D,0,le,Gt,ee,bt);g(S)&&p(ct),Vt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function N(R,S,Q){if(S.image.length!==6)return;let ct=lt(R,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Q);let ut=n.get(mt);if(mt.version!==ut.__version||ct===!0){e.activeTexture(i.TEXTURE0+Q);let Vt=we.getPrimaries(we.workingColorSpace),St=S.colorSpace===Ls?null:we.getPrimaries(S.colorSpace),Ot=S.colorSpace===Ls||Vt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,Gt=[];for(let xt=0;xt<6;xt++)!ve&&!bt?Gt[xt]=y(S.image[xt],!0,s.maxCubemapSize):Gt[xt]=bt?S.image[xt].image:S.image[xt],Gt[xt]=Ut(S,Gt[xt]);let ee=Gt[0],le=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),be=_(S.internalFormat,le,Bt,S.colorSpace),ue=S.isVideoTexture!==!0,Re=ut.__version===void 0||ct===!0,X=mt.dataReady,It=P(S,ee);G(i.TEXTURE_CUBE_MAP,S);let at;if(ve){ue&&Re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,be,ee.width,ee.height);for(let xt=0;xt<6;xt++){at=Gt[xt].mipmaps;for(let Dt=0;Dt<at.length;Dt++){let kt=at[Dt];S.format!==Zn?le!==null?ue?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,kt.width,kt.height,le,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,be,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,kt.width,kt.height,le,Bt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,be,kt.width,kt.height,0,le,Bt,kt.data)}}}else{if(at=S.mipmaps,ue&&Re){at.length>0&&It++;let xt=Ct(Gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,be,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){ue?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Gt[xt].width,Gt[xt].height,le,Bt,Gt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,be,Gt[xt].width,Gt[xt].height,0,le,Bt,Gt[xt].data);for(let Dt=0;Dt<at.length;Dt++){let fe=at[Dt].image[xt].image;ue?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,fe.width,fe.height,le,Bt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,be,fe.width,fe.height,0,le,Bt,fe.data)}}else{ue?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,le,Bt,Gt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,be,le,Bt,Gt[xt]);for(let Dt=0;Dt<at.length;Dt++){let kt=at[Dt];ue?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,le,Bt,kt.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,be,le,Bt,kt.image[xt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),ut.__version=mt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function q(R,S,Q,ct,mt,ut){let Vt=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),Ot=_(Q.internalFormat,Vt,St,Q.colorSpace),ve=n.get(S),bt=n.get(Q);if(bt.__renderTarget=S,!ve.__hasExternalTextures){let Gt=Math.max(1,S.width>>ut),ee=Math.max(1,S.height>>ut);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ut,Ot,Gt,ee,S.depth,0,Vt,St,null):e.texImage2D(mt,ut,Ot,Gt,ee,0,Vt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,mt,bt.__webglTexture,0,ht(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,mt,bt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(R,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ct=S.depthTexture,mt=ct&&ct.isDepthTexture?ct.type:null,ut=v(S.stencilBuffer,mt),Vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ht(S);Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ut,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,R)}else{let ct=S.textures;for(let mt=0;mt<ct.length;mt++){let ut=ct[mt],Vt=r.convert(ut.format,ut.colorSpace),St=r.convert(ut.type),Ot=_(ut.internalFormat,Vt,St,ut.colorSpace),ve=ht(S);Q&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Ot,S.width,S.height):Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(S.depthTexture);ct.__renderTarget=S,(!ct.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let mt=ct.__webglTexture,ut=ht(S);if(S.depthTexture.format===Qr)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(S.depthTexture.format===oo)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function pt(R){let S=n.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ct=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",mt)};ct.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=ct}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,R)}else if(Q){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),H(S.__webglDepthbuffer[ct],R,!1);else{let mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),H(S.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,S,Q){let ct=n.get(R);S!==void 0&&q(ct.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&pt(R)}function Pt(R){let S=R.texture,Q=n.get(R),ct=n.get(S);R.addEventListener("dispose",A);let mt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,Vt=mt.length>1;if(Vt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,o.memory.textures++),ut){Q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[St]=[];for(let Ot=0;Ot<S.mipmaps.length;Ot++)Q.__webglFramebuffer[St][Ot]=i.createFramebuffer()}else Q.__webglFramebuffer[St]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)Q.__webglFramebuffer[St]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let St=0,Ot=mt.length;St<Ot;St++){let ve=n.get(mt[St]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Tt(R)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let St=0;St<mt.length;St++){let Ot=mt[St];Q.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[St]);let ve=r.convert(Ot.format,Ot.colorSpace),bt=r.convert(Ot.type),Gt=_(Ot.internalFormat,ve,bt,Ot.colorSpace,R.isXRRenderTarget===!0),ee=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Gt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Q.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),H(Q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),G(i.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)q(Q.__webglFramebuffer[St][Ot],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot);else q(Q.__webglFramebuffer[St],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let St=0,Ot=mt.length;St<Ot;St++){let ve=mt[St],bt=n.get(ve);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),G(i.TEXTURE_2D,ve),q(Q.__webglFramebuffer,R,ve,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(ve)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),G(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Ot=0;Ot<S.mipmaps.length;Ot++)q(Q.__webglFramebuffer[Ot],R,S,i.COLOR_ATTACHMENT0,St,Ot);else q(Q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,St,0);g(S)&&p(St),e.unbindTexture()}R.depthBuffer&&pt(R)}function ot(R){let S=R.textures;for(let Q=0,ct=S.length;Q<ct;Q++){let mt=S[Q];if(g(mt)){let ut=b(R),Vt=n.get(mt).__webglTexture;e.bindTexture(ut,Vt),p(ut),e.unbindTexture()}}}let dt=[],L=[];function Mt(R){if(R.samples>0){if(Tt(R)===!1){let S=R.textures,Q=R.width,ct=R.height,mt=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(R),St=S.length>1;if(St)for(let Ot=0;Ot<S.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ot=0;Ot<S.length;Ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let ve=n.get(S[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,Q,ct,0,0,Q,ct,mt,i.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(i.COLOR_ATTACHMENT0+Ot),R.depthBuffer&&R.resolveDepthBuffer===!1&&(dt.push(ut),L.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ot=0;Ot<S.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let ve=n.get(S[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,ve,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ht(R){return Math.min(s.maxSamples,R.samples)}function Tt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ut(R,S){let Q=R.colorSpace,ct=R.format,mt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==yo&&Q!==Ls&&(we.getTransfer(Q)===ze?(ct!==Zn||mt!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=tt,this.setTextureCube=Z,this.rebindTextures=gt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Tt}function $v(i,t){function e(n,s=Ls){let r,o=we.getTransfer(s);if(n===ds)return i.UNSIGNED_BYTE;if(n===Ef)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kp)return i.BYTE;if(n===zp)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Sf)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Up)return i.ALPHA;if(n===Np)return i.RGB;if(n===Zn)return i.RGBA;if(n===Fp)return i.LUMINANCE;if(n===Op)return i.LUMINANCE_ALPHA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===Af)return i.RED;if(n===Cf)return i.RED_INTEGER;if(n===Bp)return i.RG;if(n===Rf)return i.RG_INTEGER;if(n===Pf)return i.RGBA_INTEGER;if(n===Ml||n===wl||n===Sl||n===El)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nu||n===iu||n===su||n===ru)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ou||n===au||n===lu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ou||n===au)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===yu||n===vu||n===_u||n===bu||n===Mu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===du)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_u)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mu)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===wu||n===Su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hp||n===Eu||n===Tu||n===Au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gu=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},De=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yv={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:Zv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Us{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=new Wu,g=e.getContextAttributes(),p=null,b=null,_=[],v=[],P=new vt,E=null,A=new mn;A.viewport=new Be;let I=new mn;I.viewport=new Be;let w=[A,I],x=new Gu,M=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getGripSpace()},this.getHand=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getHandSpace()};function U(B){let N=v.indexOf(B.inputSource);if(N===-1)return;let q=_[N];q!==void 0&&(q.update(B.inputSource,B.frame,c||o),q.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",V);for(let B=0;B<_.length;B++){let N=v[B];N!==null&&(v[B]=null,_[B].disconnect(N))}M=null,z=null,y.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",W),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let N={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,N),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:ds,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let N=null,q=null,H=null;g.depth&&(H=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,N=g.stencil?oo:Qr,q=g.stencil?ro:dr);let K={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Mn(f.textureWidth,f.textureHeight,{format:Zn,type:ds,depthTexture:new Ol(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(B){for(let N=0;N<B.removed.length;N++){let q=B.removed[N],H=v.indexOf(q);H>=0&&(v[H]=null,_[H].disconnect(q))}for(let N=0;N<B.added.length;N++){let q=B.added[N],H=v.indexOf(q);if(H===-1){for(let pt=0;pt<_.length;pt++)if(pt>=v.length){v.push(q),H=pt;break}else if(v[pt]===null){v[pt]=q,H=pt;break}if(H===-1)break}let K=_[H];K&&K.connect(q)}}let J=new F,tt=new F;function Z(B,N,q){J.setFromMatrixPosition(N.matrixWorld),tt.setFromMatrixPosition(q.matrixWorld);let H=J.distanceTo(tt),K=N.projectionMatrix.elements,pt=q.projectionMatrix.elements,gt=K[14]/(K[10]-1),Pt=K[14]/(K[10]+1),ot=(K[9]+1)/K[5],dt=(K[9]-1)/K[5],L=(K[8]-1)/K[0],Mt=(pt[8]+1)/pt[0],ht=gt*L,Tt=gt*Mt,ft=H/(-L+Mt),Ut=ft*-L;if(N.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ut),B.translateZ(ft),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),K[10]===-1)B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Ct=gt+ft,R=Pt+ft,S=ht-Ut,Q=Tt+(H-Ut),ct=ot*Pt/R*Ct,mt=dt*Pt/R*Ct;B.projectionMatrix.makePerspective(S,Q,ct,mt,Ct,R),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function C(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,q=B.far;y.texture!==null&&(y.depthNear>0&&(N=y.depthNear),y.depthFar>0&&(q=y.depthFar)),x.near=I.near=A.near=N,x.far=I.far=A.far=q,(M!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),M=x.near,z=x.far),A.layers.mask=B.layers.mask|2,I.layers.mask=B.layers.mask|4,x.layers.mask=A.layers.mask|I.layers.mask;let H=B.parent,K=x.cameras;C(x,H);for(let pt=0;pt<K.length;pt++)C(K[pt],H);K.length===2?Z(x,A,I):x.projectionMatrix.copy(A.projectionMatrix),Y(B,x,H)};function Y(B,N,q){q===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(q.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Rl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let O=null;function G(B,N){if(h=N.getViewerPose(c||o),m=N,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let H=!1;q.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let pt=0;pt<q.length;pt++){let gt=q[pt],Pt=null;if(d!==null)Pt=d.getViewport(gt);else{let dt=u.getViewSubImage(f,gt);Pt=dt.viewport,pt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,f.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(b))}let ot=w[pt];ot===void 0&&(ot=new mn,ot.layers.enable(pt),ot.viewport=new Be,w[pt]=ot),ot.matrix.fromArray(gt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(gt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),pt===0&&(x.matrix.copy(ot.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(ot)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let pt=u.getDepthInformation(q[0]);pt&&pt.isValid&&pt.texture&&y.init(t,pt,s.renderState)}}for(let q=0;q<_.length;q++){let H=v[q],K=_[q];H!==null&&K!==void 0&&K.update(H,N,c||o)}O&&O(B,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),m=null}let lt=new $p;lt.setAnimationLoop(G),this.setAnimationLoop=function(B){O=B},this.dispose=function(){}}},lr=new Jn,Jv=new Se;function Kv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,qp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,lr.copy(v),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(lr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(b,P);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),P=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,A=v.length;E<A;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,x=I.length;w<x;w++){let M=I[w];if(d(M,E,w,P)===!0){let z=M.__offset,U=Array.isArray(M.value)?M.value:[M.value],W=0;for(let V=0;V<U.length;V++){let J=U[V],tt=y(J);typeof J=="number"||typeof J=="boolean"?(M.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,z+W,M.__data)):J.isMatrix3?(M.__data[0]=J.elements[0],M.__data[1]=J.elements[1],M.__data[2]=J.elements[2],M.__data[3]=0,M.__data[4]=J.elements[3],M.__data[5]=J.elements[4],M.__data[6]=J.elements[5],M.__data[7]=0,M.__data[8]=J.elements[6],M.__data[9]=J.elements[7],M.__data[10]=J.elements[8],M.__data[11]=0):(J.toArray(M.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,v,P){let E=b.value,A=_+"_"+v;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{let I=P[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return P[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(b){let _=b.uniforms,v=0,P=16;for(let A=0,I=_.length;A<I;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let x=0,M=w.length;x<M;x++){let z=w[x],U=Array.isArray(z.value)?z.value:[z.value];for(let W=0,V=U.length;W<V;W++){let J=U[W],tt=y(J),Z=v%P,C=Z%tt.boundary,Y=Z+C;v+=C,Y!==0&&P-Y<tt.storage&&(v+=P-Y),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=tt.storage}}}let E=v%P;return E>0&&(v+=P-E),b.__size=v,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bl=class{constructor(t={}){let{canvas:e=sg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=zs,this.toneMappingExposure=1;let v=this,P=!1,E=0,A=0,I=null,w=-1,x=null,M=new Be,z=new Be,U=null,W=new ie(0),V=0,J=e.width,tt=e.height,Z=1,C=null,Y=null,O=new Be(0,0,J,tt),G=new Be(0,0,J,tt),lt=!1,B=new aa,N=!1,q=!1,H=new Se,K=new Se,pt=new F,gt=new Be,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function dt(){return I===null?Z:1}let L=n;function Mt(T,$){return e.getContext(T,$)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),L===null){let $="webgl2";if(L=Mt($,T),L===null)throw Mt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ht,Tt,ft,Ut,Ct,R,S,Q,ct,mt,ut,Vt,St,Ot,ve,bt,Gt,ee,le,Bt,be,ue,Re,X;function It(){ht=new m1(L),ht.init(),ue=new $v(L,ht),Tt=new c1(L,ht,t,ue),ft=new Wv(L,ht),Tt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Ut=new y1(L),Ct=new Iv,R=new qv(L,ht,ft,Ct,Tt,ue,Ut),S=new u1(v),Q=new p1(v),ct=new Eg(L),Re=new a1(L,ct),mt=new g1(L,ct,Ut,Re),ut=new _1(L,mt,ct,Ut),le=new v1(L,Tt,R),bt=new h1(Ct),Vt=new Pv(v,S,Q,ht,Tt,Re,bt),St=new Kv(v,Ct),Ot=new kv,ve=new Ov(ht),ee=new o1(v,S,Q,ft,ut,d,l),Gt=new Vv(v,ut,Tt),X=new Qv(L,Ut,Tt,ft),Bt=new l1(L,ht,Ut),be=new x1(L,ht,Ut),Ut.programs=Vt.programs,v.capabilities=Tt,v.extensions=ht,v.properties=Ct,v.renderLists=Ot,v.shadowMap=Gt,v.state=ft,v.info=Ut}It();let at=new Xu(v,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(J,tt,!1))},this.getSize=function(T){return T.set(J,tt)},this.setSize=function(T,$,it=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,tt=$,e.width=Math.floor(T*Z),e.height=Math.floor($*Z),it===!0&&(e.style.width=T+"px",e.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(J*Z,tt*Z).floor()},this.setDrawingBufferSize=function(T,$,it){J=T,tt=$,Z=it,e.width=Math.floor(T*it),e.height=Math.floor($*it),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(O)},this.setViewport=function(T,$,it,st){T.isVector4?O.set(T.x,T.y,T.z,T.w):O.set(T,$,it,st),ft.viewport(M.copy(O).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(G)},this.setScissor=function(T,$,it,st){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,$,it,st),ft.scissor(z.copy(G).multiplyScalar(Z).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){ft.setScissorTest(lt=T)},this.setOpaqueSort=function(T){C=T},this.setTransparentSort=function(T){Y=T},this.getClearColor=function(T){return T.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(T=!0,$=!0,it=!0){let st=0;if(T){let j=!1;if(I!==null){let At=I.texture.format;j=At===Pf||At===Rf||At===Cf}if(j){let At=I.texture.type,Ft=At===ds||At===dr||At===ra||At===ro||At===Ef||At===Tf,Zt=ee.getClearColor(),jt=ee.getClearAlpha(),he=Zt.r,ye=Zt.g,Jt=Zt.b;Ft?(m[0]=he,m[1]=ye,m[2]=Jt,m[3]=jt,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=he,y[1]=ye,y[2]=Jt,y[3]=jt,L.clearBufferiv(L.COLOR,0,y))}else st|=L.COLOR_BUFFER_BIT}$&&(st|=L.DEPTH_BUFFER_BIT),it&&(st|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Ot.dispose(),ve.dispose(),Ct.dispose(),S.dispose(),Q.dispose(),ut.dispose(),Re.dispose(),X.dispose(),Vt.dispose(),at.dispose(),at.removeEventListener("sessionstart",nt),at.removeEventListener("sessionend",yt),wt.stop()};function xt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ut.autoReset,$=Gt.enabled,it=Gt.autoUpdate,st=Gt.needsUpdate,j=Gt.type;It(),Ut.autoReset=T,Gt.enabled=$,Gt.autoUpdate=it,Gt.needsUpdate=st,Gt.type=j}function kt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let $=T.target;$.removeEventListener("dispose",fe),Ze($)}function Ze(T){_n(T),Ct.remove(T)}function _n(T){let $=Ct.get(T).programs;$!==void 0&&($.forEach(function(it){Vt.releaseProgram(it)}),T.isShaderMaterial&&Vt.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,it,st,j,At){$===null&&($=Pt);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,Zt=Oi(T,$,it,st,j);ft.setMaterial(st,Ft);let jt=it.index,he=1;if(st.wireframe===!0){if(jt=mt.getWireframeAttribute(it),jt===void 0)return;he=2}let ye=it.drawRange,Jt=it.attributes.position,Ae=ye.start*he,Xe=(ye.start+ye.count)*he;At!==null&&(Ae=Math.max(Ae,At.start*he),Xe=Math.min(Xe,(At.start+At.count)*he)),jt!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,jt.count)):Jt!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Jt.count));let qe=Xe-Ae;if(qe<0||qe===1/0)return;Re.setup(j,st,Zt,it,jt);let On,Le=Bt;if(jt!==null&&(On=ct.get(jt),Le=be,Le.setIndex(On)),j.isMesh)st.wireframe===!0?(ft.setLineWidth(st.wireframeLinewidth*dt()),Le.setMode(L.LINES)):Le.setMode(L.TRIANGLES);else if(j.isLine){let Qt=st.linewidth;Qt===void 0&&(Qt=1),ft.setLineWidth(Qt*dt()),j.isLineSegments?Le.setMode(L.LINES):j.isLineLoop?Le.setMode(L.LINE_LOOP):Le.setMode(L.LINE_STRIP)}else j.isPoints?Le.setMode(L.POINTS):j.isSprite&&Le.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Le.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Le.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Qt=j._multiDrawStarts,ts=j._multiDrawCounts,ke=j._multiDrawCount,_i=jt?ct.get(jt).bytesPerElement:1,Pr=Ct.get(st).currentProgram.getUniforms();for(let Xn=0;Xn<ke;Xn++)Pr.setValue(L,"_gl_DrawID",Xn),Le.render(Qt[Xn]/_i,ts[Xn])}else if(j.isInstancedMesh)Le.renderInstances(Ae,qe,j.count);else if(it.isInstancedBufferGeometry){let Qt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,ts=Math.min(it.instanceCount,Qt);Le.renderInstances(Ae,qe,ts)}else Le.render(Ae,qe)};function Te(T,$,it){T.transparent===!0&&T.side===Si&&T.forceSinglePass===!1?(T.side=Bn,T.needsUpdate=!0,We(T,$,it),T.side=Ds,T.needsUpdate=!0,We(T,$,it),T.side=Si):We(T,$,it)}this.compile=function(T,$,it=null){it===null&&(it=T),p=ve.get(it),p.init($),_.push(p),it.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),T!==it&&T.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let st=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let At=j.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){let Zt=At[Ft];Te(Zt,it,j),st.add(Zt)}else Te(At,it,j),st.add(At)}),_.pop(),p=null,st},this.compileAsync=function(T,$,it=null){let st=this.compile(T,$,it);return new Promise(j=>{function At(){if(st.forEach(function(Ft){Ct.get(Ft).currentProgram.isReady()&&st.delete(Ft)}),st.size===0){j(T);return}setTimeout(At,10)}ht.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let zn=null;function k(T){zn&&zn(T)}function nt(){wt.stop()}function yt(){wt.start()}let wt=new $p;wt.setAnimationLoop(k),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(T){zn=T,at.setAnimationLoop(T),T===null?wt.stop():wt.start()},at.addEventListener("sessionstart",nt),at.addEventListener("sessionend",yt),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,$,I),p=ve.get(T,_.length),p.init($),_.push(p),K.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(K),q=this.localClippingEnabled,N=bt.init(this.clippingPlanes,q),g=Ot.get(T,b.length),g.init(),b.push(g),at.enabled===!0&&at.isPresenting===!0){let At=v.xr.getDepthSensingMesh();At!==null&&_t(At,$,-1/0,v.sortObjects)}_t(T,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(C,Y),ot=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ot&&ee.addToRenderList(g,T),this.info.render.frame++,N===!0&&bt.beginShadows();let it=p.state.shadowsArray;Gt.render(it,T,$),N===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,j=g.transmissive;if(p.setupLights(),$.isArrayCamera){let At=$.cameras;if(j.length>0)for(let Ft=0,Zt=At.length;Ft<Zt;Ft++){let jt=At[Ft];Wt(st,j,T,jt)}ot&&ee.render(T);for(let Ft=0,Zt=At.length;Ft<Zt;Ft++){let jt=At[Ft];Nt(g,T,jt,jt.viewport)}}else j.length>0&&Wt(st,j,T,$),ot&&ee.render(T),Nt(g,T,$);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(v,T,$),Re.resetDefaultState(),w=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],N===!0&&bt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function _t(T,$,it,st){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||B.intersectsSprite(T)){st&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let Ft=ut.update(T),Zt=T.material;Zt.visible&&g.push(T,Ft,Zt,it,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||B.intersectsObject(T))){let Ft=ut.update(T),Zt=T.material;if(st&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),gt.copy(Ft.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(Zt)){let jt=Ft.groups;for(let he=0,ye=jt.length;he<ye;he++){let Jt=jt[he],Ae=Zt[Jt.materialIndex];Ae&&Ae.visible&&g.push(T,Ft,Ae,it,gt.z,Jt)}}else Zt.visible&&g.push(T,Ft,Zt,it,gt.z,null)}}let At=T.children;for(let Ft=0,Zt=At.length;Ft<Zt;Ft++)_t(At[Ft],$,it,st)}function Nt(T,$,it,st){let j=T.opaque,At=T.transmissive,Ft=T.transparent;p.setupLightsView(it),N===!0&&bt.setGlobalState(v.clippingPlanes,it),st&&ft.viewport(M.copy(st)),j.length>0&&Kt(j,$,it),At.length>0&&Kt(At,$,it),Ft.length>0&&Kt(Ft,$,it),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Wt(T,$,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Mn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Qn:ds,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let At=p.state.transmissionRenderTarget[st.id],Ft=st.viewport||M;At.setSize(Ft.z,Ft.w);let Zt=v.getRenderTarget();v.setRenderTarget(At),v.getClearColor(W),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ot&&ee.render(it);let jt=v.toneMapping;v.toneMapping=zs;let he=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),N===!0&&bt.setGlobalState(v.clippingPlanes,st),Kt(T,it,st),R.updateMultisampleRenderTarget(At),R.updateRenderTargetMipmap(At),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Jt=0,Ae=$.length;Jt<Ae;Jt++){let Xe=$[Jt],qe=Xe.object,On=Xe.geometry,Le=Xe.material,Qt=Xe.group;if(Le.side===Si&&qe.layers.test(st.layers)){let ts=Le.side;Le.side=Bn,Le.needsUpdate=!0,Pe(qe,it,st,On,Le,Qt),Le.side=ts,Le.needsUpdate=!0,ye=!0}}ye===!0&&(R.updateMultisampleRenderTarget(At),R.updateRenderTargetMipmap(At))}v.setRenderTarget(Zt),v.setClearColor(W,V),he!==void 0&&(st.viewport=he),v.toneMapping=jt}function Kt(T,$,it){let st=$.isScene===!0?$.overrideMaterial:null;for(let j=0,At=T.length;j<At;j++){let Ft=T[j],Zt=Ft.object,jt=Ft.geometry,he=st===null?Ft.material:st,ye=Ft.group;Zt.layers.test(it.layers)&&Pe(Zt,$,it,jt,he,ye)}}function Pe(T,$,it,st,j,At){T.onBeforeRender(v,$,it,st,j,At),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(v,$,it,st,T,At),j.transparent===!0&&j.side===Si&&j.forceSinglePass===!1?(j.side=Bn,j.needsUpdate=!0,v.renderBufferDirect(it,$,st,j,T,At),j.side=Ds,j.needsUpdate=!0,v.renderBufferDirect(it,$,st,j,T,At),j.side=Si):v.renderBufferDirect(it,$,st,j,T,At),T.onAfterRender(v,$,it,st,j,At)}function We(T,$,it){$.isScene!==!0&&($=Pt);let st=Ct.get(T),j=p.state.lights,At=p.state.shadowsArray,Ft=j.state.version,Zt=Vt.getParameters(T,j.state,At,$,it),jt=Vt.getProgramCacheKey(Zt),he=st.programs;st.environment=T.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(T.isMeshStandardMaterial?Q:S).get(T.envMap||st.environment),st.envMapRotation=st.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,he===void 0&&(T.addEventListener("dispose",fe),he=new Map,st.programs=he);let ye=he.get(jt);if(ye!==void 0){if(st.currentProgram===ye&&st.lightsStateVersion===Ft)return hn(T,Zt),ye}else Zt.uniforms=Vt.getUniforms(T),T.onBeforeCompile(Zt,v),ye=Vt.acquireProgram(Zt,jt),he.set(jt,ye),st.uniforms=Zt.uniforms;let Jt=st.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),hn(T,Zt),st.needsLights=vi(T),st.lightsStateVersion=Ft,st.needsLights&&(Jt.ambientLightColor.value=j.state.ambient,Jt.lightProbe.value=j.state.probe,Jt.directionalLights.value=j.state.directional,Jt.directionalLightShadows.value=j.state.directionalShadow,Jt.spotLights.value=j.state.spot,Jt.spotLightShadows.value=j.state.spotShadow,Jt.rectAreaLights.value=j.state.rectArea,Jt.ltc_1.value=j.state.rectAreaLTC1,Jt.ltc_2.value=j.state.rectAreaLTC2,Jt.pointLights.value=j.state.point,Jt.pointLightShadows.value=j.state.pointShadow,Jt.hemisphereLights.value=j.state.hemi,Jt.directionalShadowMap.value=j.state.directionalShadowMap,Jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Jt.spotShadowMap.value=j.state.spotShadowMap,Jt.spotLightMatrix.value=j.state.spotLightMatrix,Jt.spotLightMap.value=j.state.spotLightMap,Jt.pointShadowMap.value=j.state.pointShadowMap,Jt.pointShadowMatrix.value=j.state.pointShadowMatrix),st.currentProgram=ye,st.uniformsList=null,ye}function cn(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=eo.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function hn(T,$){let it=Ct.get(T);it.outputColorSpace=$.outputColorSpace,it.batching=$.batching,it.batchingColor=$.batchingColor,it.instancing=$.instancing,it.instancingColor=$.instancingColor,it.instancingMorph=$.instancingMorph,it.skinning=$.skinning,it.morphTargets=$.morphTargets,it.morphNormals=$.morphNormals,it.morphColors=$.morphColors,it.morphTargetsCount=$.morphTargetsCount,it.numClippingPlanes=$.numClippingPlanes,it.numIntersection=$.numClipIntersection,it.vertexAlphas=$.vertexAlphas,it.vertexTangents=$.vertexTangents,it.toneMapping=$.toneMapping}function Oi(T,$,it,st,j){$.isScene!==!0&&($=Pt),R.resetTextureUnits();let At=$.fog,Ft=st.isMeshStandardMaterial?$.environment:null,Zt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:yo,jt=(st.isMeshStandardMaterial?Q:S).get(st.envMap||Ft),he=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ye=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Jt=!!it.morphAttributes.position,Ae=!!it.morphAttributes.normal,Xe=!!it.morphAttributes.color,qe=zs;st.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qe=v.toneMapping);let On=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Le=On!==void 0?On.length:0,Qt=Ct.get(st),ts=p.state.lights;if(N===!0&&(q===!0||T!==x)){let li=T===x&&st.id===w;bt.setState(st,T,li)}let ke=!1;st.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ts.state.version||Qt.outputColorSpace!==Zt||j.isBatchedMesh&&Qt.batching===!1||!j.isBatchedMesh&&Qt.batching===!0||j.isBatchedMesh&&Qt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Qt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Qt.instancing===!1||!j.isInstancedMesh&&Qt.instancing===!0||j.isSkinnedMesh&&Qt.skinning===!1||!j.isSkinnedMesh&&Qt.skinning===!0||j.isInstancedMesh&&Qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Qt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Qt.instancingMorph===!1&&j.morphTexture!==null||Qt.envMap!==jt||st.fog===!0&&Qt.fog!==At||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==bt.numPlanes||Qt.numIntersection!==bt.numIntersection)||Qt.vertexAlphas!==he||Qt.vertexTangents!==ye||Qt.morphTargets!==Jt||Qt.morphNormals!==Ae||Qt.morphColors!==Xe||Qt.toneMapping!==qe||Qt.morphTargetsCount!==Le)&&(ke=!0):(ke=!0,Qt.__version=st.version);let _i=Qt.currentProgram;ke===!0&&(_i=We(st,$,j));let Pr=!1,Xn=!1,Bo=!1,$e=_i.getUniforms(),Bi=Qt.uniforms;if(ft.useProgram(_i.program)&&(Pr=!0,Xn=!0,Bo=!0),st.id!==w&&(w=st.id,Xn=!0),Pr||x!==T){ft.buffers.depth.getReversed()?(H.copy(T.projectionMatrix),og(H),ag(H),$e.setValue(L,"projectionMatrix",H)):$e.setValue(L,"projectionMatrix",T.projectionMatrix),$e.setValue(L,"viewMatrix",T.matrixWorldInverse);let Ss=$e.map.cameraPosition;Ss!==void 0&&Ss.setValue(L,pt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&$e.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&$e.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Xn=!0,Bo=!0)}if(j.isSkinnedMesh){$e.setOptional(L,j,"bindMatrix"),$e.setOptional(L,j,"bindMatrixInverse");let li=j.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),$e.setValue(L,"boneTexture",li.boneTexture,R))}j.isBatchedMesh&&($e.setOptional(L,j,"batchingTexture"),$e.setValue(L,"batchingTexture",j._matricesTexture,R),$e.setOptional(L,j,"batchingIdTexture"),$e.setValue(L,"batchingIdTexture",j._indirectTexture,R),$e.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&$e.setValue(L,"batchingColorTexture",j._colorsTexture,R));let Ho=it.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0)&&le.update(j,it,_i),(Xn||Qt.receiveShadow!==j.receiveShadow)&&(Qt.receiveShadow=j.receiveShadow,$e.setValue(L,"receiveShadow",j.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Bi.envMap.value=jt,Bi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Bi.envMapIntensity.value=$.environmentIntensity),Xn&&($e.setValue(L,"toneMappingExposure",v.toneMappingExposure),Qt.needsLights&&ai(Bi,Bo),At&&st.fog===!0&&St.refreshFogUniforms(Bi,At),St.refreshMaterialUniforms(Bi,st,Z,tt,p.state.transmissionRenderTarget[T.id]),eo.upload(L,cn(Qt),Bi,R)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(eo.upload(L,cn(Qt),Bi,R),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&$e.setValue(L,"center",j.center),$e.setValue(L,"modelViewMatrix",j.modelViewMatrix),$e.setValue(L,"normalMatrix",j.normalMatrix),$e.setValue(L,"modelMatrix",j.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let li=st.uniformsGroups;for(let Ss=0,Es=li.length;Ss<Es;Ss++){let xd=li[Ss];X.update(xd,_i),X.bind(xd,_i)}}return _i}function ai(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function vi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,$,it){Ct.get(T.texture).__webglTexture=$,Ct.get(T.depthTexture).__webglTexture=it;let st=Ct.get(T);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,$){let it=Ct.get(T);it.__webglFramebuffer=$,it.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,it=0){I=T,E=$,A=it;let st=!0,j=null,At=!1,Ft=!1;if(T){let jt=Ct.get(T);if(jt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(L.FRAMEBUFFER,null),st=!1;else if(jt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(jt.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Jt=T.depthTexture;if(jt.__boundDepthTexture!==Jt){if(Jt!==null&&Ct.has(Jt)&&(T.width!==Jt.image.width||T.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let he=T.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(Ft=!0);let ye=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ye[$])?j=ye[$][it]:j=ye[$],At=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?j=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(ye)?j=ye[it]:j=ye,M.copy(T.viewport),z.copy(T.scissor),U=T.scissorTest}else M.copy(O).multiplyScalar(Z).floor(),z.copy(G).multiplyScalar(Z).floor(),U=lt;if(ft.bindFramebuffer(L.FRAMEBUFFER,j)&&st&&ft.drawBuffers(T,j),ft.viewport(M),ft.scissor(z),ft.setScissorTest(U),At){let jt=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,jt.__webglTexture,it)}else if(Ft){let jt=Ct.get(T.texture),he=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,it||0,he)}w=-1},this.readRenderTargetPixels=function(T,$,it,st,j,At,Ft){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Zt=Zt[Ft]),Zt){ft.bindFramebuffer(L.FRAMEBUFFER,Zt);try{let jt=T.texture,he=jt.format,ye=jt.type;if(!Tt.textureFormatReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-st&&it>=0&&it<=T.height-j&&L.readPixels($,it,st,j,ue.convert(he),ue.convert(ye),At)}finally{let jt=I!==null?Ct.get(I).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(T,$,it,st,j,At,Ft){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Zt=Zt[Ft]),Zt){let jt=T.texture,he=jt.format,ye=jt.type;if(!Tt.textureFormatReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=T.width-st&&it>=0&&it<=T.height-j){ft.bindFramebuffer(L.FRAMEBUFFER,Zt);let Jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),L.readPixels($,it,st,j,ue.convert(he),ue.convert(ye),0);let Ae=I!==null?Ct.get(I).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Ae);let Xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rg(L,Xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.deleteBuffer(Jt),L.deleteSync(Xe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,$=null,it=0){T.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1]);let st=Math.pow(2,-it),j=Math.floor(T.image.width*st),At=Math.floor(T.image.height*st),Ft=$!==null?$.x:0,Zt=$!==null?$.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,it,0,0,Ft,Zt,j,At),ft.unbindTexture()},this.copyTextureToTexture=function(T,$,it=null,st=null,j=0){T.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,T=arguments[1],$=arguments[2],j=arguments[3]||0,it=null);let At,Ft,Zt,jt,he,ye,Jt,Ae,Xe,qe=T.isCompressedTexture?T.mipmaps[j]:T.image;it!==null?(At=it.max.x-it.min.x,Ft=it.max.y-it.min.y,Zt=it.isBox3?it.max.z-it.min.z:1,jt=it.min.x,he=it.min.y,ye=it.isBox3?it.min.z:0):(At=qe.width,Ft=qe.height,Zt=qe.depth||1,jt=0,he=0,ye=0),st!==null?(Jt=st.x,Ae=st.y,Xe=st.z):(Jt=0,Ae=0,Xe=0);let On=ue.convert($.format),Le=ue.convert($.type),Qt;$.isData3DTexture?(R.setTexture3D($,0),Qt=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(R.setTexture2DArray($,0),Qt=L.TEXTURE_2D_ARRAY):(R.setTexture2D($,0),Qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let ts=L.getParameter(L.UNPACK_ROW_LENGTH),ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_i=L.getParameter(L.UNPACK_SKIP_PIXELS),Pr=L.getParameter(L.UNPACK_SKIP_ROWS),Xn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,qe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,he),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ye);let Bo=T.isDataArrayTexture||T.isData3DTexture,$e=$.isDataArrayTexture||$.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Bi=Ct.get(T),Ho=Ct.get($),li=Ct.get(Bi.__renderTarget),Ss=Ct.get(Ho.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,li.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ss.__webglFramebuffer);for(let Es=0;Es<Zt;Es++)Bo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,j,ye+Es),T.isDepthTexture?($e&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get($).__webglTexture,j,Xe+Es),L.blitFramebuffer(jt,he,At,Ft,Jt,Ae,At,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST)):$e?L.copyTexSubImage3D(Qt,j,Jt,Ae,Xe+Es,jt,he,At,Ft):L.copyTexSubImage2D(Qt,j,Jt,Ae,Xe+Es,jt,he,At,Ft);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $e?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Qt,j,Jt,Ae,Xe,At,Ft,Zt,On,Le,qe.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(Qt,j,Jt,Ae,Xe,At,Ft,Zt,On,qe.data):L.texSubImage3D(Qt,j,Jt,Ae,Xe,At,Ft,Zt,On,Le,qe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,j,Jt,Ae,At,Ft,On,Le,qe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,j,Jt,Ae,qe.width,qe.height,On,qe.data):L.texSubImage2D(L.TEXTURE_2D,j,Jt,Ae,At,Ft,On,Le,qe);L.pixelStorei(L.UNPACK_ROW_LENGTH,ts),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_i),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xn),j===0&&$.generateMipmaps&&L.generateMipmap(Qt),ft.unbindTexture()},this.copyTextureToTexture3D=function(T,$,it=null,st=null,j=0){return T.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,T=arguments[2],$=arguments[3],j=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,$,it,st,j)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,ft.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},Hl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ho=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new F,Vl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fs=class extends ms{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,qo=new F,qr=new F,$r=new F,Yr=new vt,$o=new vt,Kp=new Se,fl=new F,Yo=new F,dl=new F,gp=new vt,Fh=new vt,xp=new vt,pr=class extends gn{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new tn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qu(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Vl(n,3,0,!1)),Xr.setAttribute("uv",new Vl(n,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pl(fl.set(-.5,-.5,0),$r,o,qr,s,r),pl(Yo.set(.5,-.5,0),$r,o,qr,s,r),pl(dl.set(.5,.5,0),$r,o,qr,s,r),gp.set(0,0),Fh.set(1,0),xp.set(1,1);let a=t.ray.intersectTriangle(fl,Yo,dl,!1,qo);if(a===null&&(pl(Yo.set(-.5,.5,0),$r,o,qr,s,r),Fh.set(0,1),a=t.ray.intersectTriangle(fl,dl,Yo,!1,qo),a===null))return;let l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:ks.getInterpolation(qo,fl,Yo,dl,gp,Fh,xp,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pl(i,t,e,n,s,r){Yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($o.x=r*Yr.x-s*Yr.y,$o.y=s*Yr.x+r*Yr.y):$o.copy(Yr),i.copy(t),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(Kp)}var la=class extends Hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=jn,h=jn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gl=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new Se,yp=new Se,ml=[],vp=new ps,t_=new Se,Zo=new ge,jo=new Ns,Wl=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),vp.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(vp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),jo.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),t.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),yp.multiplyMatrices(n,Zr),Zo.matrixWorld=yp,Zo.raycast(t,ml);for(let o=0,a=ml.length;o<a;o++){let l=ml[o];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,Af,Gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_p=new Se,$u=new Ll,gl=new Ns,xl=new F,Xl=class extends gn{constructor(t=new tn,e=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;_p.copy(s).invert(),$u.copy(t.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);xl.fromBufferAttribute(u,g),bp(xl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,y=d;m<y;m++)xl.fromBufferAttribute(u,m),bp(xl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bp(i,t,e,n,s,r,o){let a=$u.distanceSqToPoint(i);if(a<e){let l=new F;$u.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $i=class extends Hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new Se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Rn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Rn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ha=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yu=class extends ha{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var yl=new F,Oh=new Lf,Bh=new Lf,Hh=new Lf,Zu=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yl.subVectors(s[0],s[1]).add(s[0]),c=yl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Oh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),Bh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),Hh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Bh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oh.calc(l),Bh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function e_(i,t){let e=1-i;return e*e*t}function n_(i,t){return 2*(1-i)*i*t}function i_(i,t){return i*i*t}function ea(i,t,e,n){return e_(i,t)+n_(i,e)+i_(i,n)}function s_(i,t){let e=1-i;return e*e*e*t}function r_(i,t){let e=1-i;return 3*e*e*i*t}function o_(i,t){return 3*(1-i)*i*i*t}function a_(i,t){return i*i*i*t}function na(i,t,e,n,s){return s_(i,t)+r_(i,e)+o_(i,n)+a_(i,s)}var ql=class extends hi{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ju=class extends hi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y),na(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends hi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ju=class extends hi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends hi{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ku=class extends hi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y),ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Mp(a,l.x,c.x,h.x,u.x),Mp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Qu=Object.freeze({__proto__:null,ArcCurve:Yu,CatmullRomCurve3:Zu,CubicBezierCurve:ql,CubicBezierCurve3:ju,EllipseCurve:ha,LineCurve:$l,LineCurve3:Ju,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Ku,SplineCurve:Zl}),tf=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qu[s.type]().fromJSON(s))}return this}},jl=class extends tf{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $l(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yl(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ql(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ha(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var uo=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ei=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],g=n/2,p=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function b(){let v=new F,P=new F,E=0,A=(e-t)/n;for(let I=0;I<=r;I++){let w=[],x=I/r,M=x*(e-t)+t;for(let z=0;z<=s;z++){let U=z/s,W=U*l+a,V=Math.sin(W),J=Math.cos(W);P.x=M*V,P.y=-x*n+g,P.z=M*J,u.push(P.x,P.y,P.z),v.set(V,A,J).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-x),w.push(m++)}y.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let x=y[w][I],M=y[w+1][I],z=y[w+1][I+1],U=y[w][I+1];(t>0||w!==0)&&(h.push(x,M,U),E+=3),(e>0||w!==r-1)&&(h.push(M,z,U),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let P=m,E=new vt,A=new F,I=0,w=v===!0?t:e,x=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),m++;let M=m;for(let z=0;z<=s;z++){let W=z/s*l+a,V=Math.cos(W),J=Math.sin(W);A.x=w*J,A.y=g*x,A.z=w*V,u.push(A.x,A.y,A.z),f.push(0,x,0),E.x=V*.5+.5,E.y=J*.5*x+.5,d.push(E.x,E.y),m++}for(let z=0;z<s;z++){let U=P+z,W=M+z;v===!0?h.push(W,W+1,U):h.push(W+1,W,U),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jl=class i extends Ei{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ef=class i extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new F,v=new F,P=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],P),l(_,v,P,b)}function l(b,_,v,P){let E=P+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let w=b.clone().lerp(v,I/E),x=_.clone().lerp(v,I/E),M=E-I;for(let z=0;z<=M;z++)z===0&&I===E?A[I][z]=w:A[I][z]=w.clone().lerp(x,z/M)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){let x=Math.floor(w/2);w%2===0?(f(A[I][x+1]),f(A[I+1][x]),f(A[I][x])):(f(A[I][x+1]),f(A[I+1][x+1]),f(A[I+1][x]))}}function c(b){let _=new F;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new F;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=g(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(v,1-P)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],P=o[b+4],E=Math.max(_,v,P),A=Math.min(_,v,P);E>.9&&A<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let b=new F,_=new F,v=new F,P=new F,E=new vt,A=new vt,I=new vt;for(let w=0,x=0;w<r.length;w+=9,x+=6){b.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),I.set(o[x+4],o[x+5]),P.copy(b).add(_).add(v).divideScalar(3);let M=g(P);y(E,x+0,b,M),y(A,x+2,_,M),y(I,x+4,v,M)}}function y(b,_,v,P){P<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=P/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ua=class extends jl{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jl().fromJSON(s))}return this}},l_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=d_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return fa(r,o,e,a,l,d,0),o}};function Qp(i,t,e,n,s){let r,o;if(s===S_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=wp(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=wp(r,i[r],i[r+1],o);return o&&ac(o,o.next)&&(pa(o),o=o.next),o}function mr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ac(e,e.next)||Qe(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?h_(i,n,s,r):c_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),pa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=u_(mr(i),t,e),fa(i,t,e,n,s,r,2)):o===2&&f_(i,t,e,n,s,r):fa(mr(i),t,e,n,s,r,1);break}}}function c_(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Jr(s,a,r,l,o,c,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,y=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=nf(d,m,t,e,n),b=nf(y,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Jr(a,h,l,u,c,f,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Jr(a,h,l,u,c,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Jr(a,h,l,u,c,f,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Jr(a,h,l,u,c,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function u_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ac(s,r)&&tm(s,n,n.next,r)&&da(s,r)&&da(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),pa(n),pa(n.next),n=i=r),n=n.next}while(n!==i);return mr(n)}function f_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b_(o,a)){let l=em(o,a);o=mr(o,o.next),l=mr(l,l.next),fa(o,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function d_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Qp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(__(c));for(s.sort(p_),r=0;r<s.length;r++)e=m_(s[r],e);return e}function p_(i,t){return i.x-t.x}function m_(i,t){let e=g_(i,t);if(!e)return t;let n=em(e,i);return mr(n,n.next),mr(e,e.next)}function g_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Jr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),da(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&x_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function x_(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function y_(i,t,e,n){let s=i;do s.z===0&&(s.z=nf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,v_(s)}function v_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function nf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function __(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function b_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!M_(i,t)&&(da(i,t)&&da(t,i)&&w_(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ac(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ac(i,t){return i.x===t.x&&i.y===t.y}function tm(i,t,e,n){let s=_l(Qe(i,t,e)),r=_l(Qe(i,t,n)),o=_l(Qe(e,n,i)),a=_l(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&vl(i,e,t)||r===0&&vl(i,n,t)||o===0&&vl(e,i,n)||a===0&&vl(e,t,n))}function vl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _l(i){return i>0?1:i<0?-1:0}function M_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function da(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function w_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function em(i,t){let e=new sf(i.i,i.x,i.y),n=new sf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wp(i,t,e,n){let s=new sf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sf(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function S_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ia=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sp(t),Ep(n,t);let o=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ep(n,e[l]);let a=l_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ep(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kl=class i extends tn{constructor(t=new ua([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:E_,_,v=!1,P,E,A,I;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new F,A=new F,I=new F),f||(g=0,d=0,m=0,y=0);let w=a.extractPoints(c),x=w.shape,M=w.holes;if(!ia.isClockWise(x)){x=x.reverse();for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];ia.isClockWise(L)&&(M[ot]=L.reverse())}}let U=ia.triangulateShape(x,M),W=x;for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];x=x.concat(L)}function V(ot,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(dt,L)}let J=x.length,tt=U.length;function Z(ot,dt,L){let Mt,ht,Tt,ft=ot.x-dt.x,Ut=ot.y-dt.y,Ct=L.x-ot.x,R=L.y-ot.y,S=ft*ft+Ut*Ut,Q=ft*R-Ut*Ct;if(Math.abs(Q)>Number.EPSILON){let ct=Math.sqrt(S),mt=Math.sqrt(Ct*Ct+R*R),ut=dt.x-Ut/ct,Vt=dt.y+ft/ct,St=L.x-R/mt,Ot=L.y+Ct/mt,ve=((St-ut)*R-(Ot-Vt)*Ct)/(ft*R-Ut*Ct);Mt=ut+ft*ve-ot.x,ht=Vt+Ut*ve-ot.y;let bt=Mt*Mt+ht*ht;if(bt<=2)return new vt(Mt,ht);Tt=Math.sqrt(bt/2)}else{let ct=!1;ft>Number.EPSILON?Ct>Number.EPSILON&&(ct=!0):ft<-Number.EPSILON?Ct<-Number.EPSILON&&(ct=!0):Math.sign(Ut)===Math.sign(R)&&(ct=!0),ct?(Mt=-Ut,ht=ft,Tt=Math.sqrt(S)):(Mt=ft,ht=Ut,Tt=Math.sqrt(S/2))}return new vt(Mt/Tt,ht/Tt)}let C=[];for(let ot=0,dt=W.length,L=dt-1,Mt=ot+1;ot<dt;ot++,L++,Mt++)L===dt&&(L=0),Mt===dt&&(Mt=0),C[ot]=Z(W[ot],W[L],W[Mt]);let Y=[],O,G=C.concat();for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];O=[];for(let Mt=0,ht=L.length,Tt=ht-1,ft=Mt+1;Mt<ht;Mt++,Tt++,ft++)Tt===ht&&(Tt=0),ft===ht&&(ft=0),O[Mt]=Z(L[Mt],L[Tt],L[ft]);Y.push(O),G=G.concat(O)}for(let ot=0;ot<g;ot++){let dt=ot/g,L=d*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+y;for(let ht=0,Tt=W.length;ht<Tt;ht++){let ft=V(W[ht],C[ht],Mt);H(ft.x,ft.y,-L)}for(let ht=0,Tt=M.length;ht<Tt;ht++){let ft=M[ht];O=Y[ht];for(let Ut=0,Ct=ft.length;Ut<Ct;Ut++){let R=V(ft[Ut],O[Ut],Mt);H(R.x,R.y,-L)}}}let lt=m+y;for(let ot=0;ot<J;ot++){let dt=f?V(x[ot],G[ot],lt):x[ot];v?(A.copy(P.normals[0]).multiplyScalar(dt.x),E.copy(P.binormals[0]).multiplyScalar(dt.y),I.copy(_[0]).add(A).add(E),H(I.x,I.y,I.z)):H(dt.x,dt.y,0)}for(let ot=1;ot<=h;ot++)for(let dt=0;dt<J;dt++){let L=f?V(x[dt],G[dt],lt):x[dt];v?(A.copy(P.normals[ot]).multiplyScalar(L.x),E.copy(P.binormals[ot]).multiplyScalar(L.y),I.copy(_[ot]).add(A).add(E),H(I.x,I.y,I.z)):H(L.x,L.y,u/h*ot)}for(let ot=g-1;ot>=0;ot--){let dt=ot/g,L=d*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+y;for(let ht=0,Tt=W.length;ht<Tt;ht++){let ft=V(W[ht],C[ht],Mt);H(ft.x,ft.y,u+L)}for(let ht=0,Tt=M.length;ht<Tt;ht++){let ft=M[ht];O=Y[ht];for(let Ut=0,Ct=ft.length;Ut<Ct;Ut++){let R=V(ft[Ut],O[Ut],Mt);v?H(R.x,R.y+_[h-1].y,_[h-1].x+L):H(R.x,R.y,u+L)}}}B(),N();function B(){let ot=s.length/3;if(f){let dt=0,L=J*dt;for(let Mt=0;Mt<tt;Mt++){let ht=U[Mt];K(ht[2]+L,ht[1]+L,ht[0]+L)}dt=h+g*2,L=J*dt;for(let Mt=0;Mt<tt;Mt++){let ht=U[Mt];K(ht[0]+L,ht[1]+L,ht[2]+L)}}else{for(let dt=0;dt<tt;dt++){let L=U[dt];K(L[2],L[1],L[0])}for(let dt=0;dt<tt;dt++){let L=U[dt];K(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(ot,s.length/3-ot,0)}function N(){let ot=s.length/3,dt=0;q(W,dt),dt+=W.length;for(let L=0,Mt=M.length;L<Mt;L++){let ht=M[L];q(ht,dt),dt+=ht.length}n.addGroup(ot,s.length/3-ot,1)}function q(ot,dt){let L=ot.length;for(;--L>=0;){let Mt=L,ht=L-1;ht<0&&(ht=ot.length-1);for(let Tt=0,ft=h+g*2;Tt<ft;Tt++){let Ut=J*Tt,Ct=J*(Tt+1),R=dt+Mt+Ut,S=dt+ht+Ut,Q=dt+ht+Ct,ct=dt+Mt+Ct;pt(R,S,Q,ct)}}}function H(ot,dt,L){l.push(ot),l.push(dt),l.push(L)}function K(ot,dt,L){gt(ot),gt(dt),gt(L);let Mt=s.length/3,ht=b.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);Pt(ht[0]),Pt(ht[1]),Pt(ht[2])}function pt(ot,dt,L,Mt){gt(ot),gt(dt),gt(Mt),gt(dt),gt(L),gt(Mt);let ht=s.length/3,Tt=b.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);Pt(Tt[0]),Pt(Tt[1]),Pt(Tt[3]),Pt(Tt[1]),Pt(Tt[2]),Pt(Tt[3])}function gt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Pt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qu[s.type]().fromJSON(s)),new i(n,t.options)}},E_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-m),new vt(y,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-m),new vt(g,1-p)]}};function T_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ql=class i extends ef{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Os=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(E+v,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let _=h[p][b+1],v=h[p][b],P=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||l<Math.PI)&&d.push(v,P,E)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fo=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(y,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var tc=class extends Je{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ui=class extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vp,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bl(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function A_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var po=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rf=class extends po{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Md:r=t,a=2*e-n;break;case wd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Md:o=t,l=2*n-e;break;case wd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,b=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+_*o[l+P]+v*o[u+P];return r}},of=class extends po{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},af=class extends po{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bl(e,this.TimeBufferType),this.values=bl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bl(t.times,Array),values:bl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new af(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Al:e=this.InterpolantFactoryMethodDiscrete;break;case Cu:e=this.InterpolantFactoryMethodLinear;break;case ch:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return Cu;case this.InterpolantFactoryMethodSmooth:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&A_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ch,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Cu;var gr=class extends Ti{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Al;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Ti{};lf.prototype.ValueTypeName="color";var cf=class extends Ti{};cf.prototype.ValueTypeName="number";var hf=class extends po{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ec=class extends Ti{InterpolantFactoryMethodLinear(t){return new hf(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Ti{constructor(t,e,n){super(t,e,n)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Al;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends Ti{};uf.prototype.ValueTypeName="vector";var ff=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},C_=new ff,df=class{constructor(t){this.manager=t!==void 0?t:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};df.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},go=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vh=new Se,Tp=new F,Ap=new F,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pf=class extends ma{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Rl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},nc=class extends mo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Cp=new Se,Jo=new F,Gh=new F,mf=class extends ma{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jo),Gh.copy(n.position),Gh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gh),n.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp)}},ga=class extends mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gf=class extends ma{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new gf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Rp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Rp(){return performance.now()}var kf="\\[\\]\\.:\\/",R_=new RegExp("["+kf+"]","g"),zf="[^"+kf+"]",P_="[^"+kf.replace("\\.","")+"]",I_=/((?:WC+[\/:])*)/.source.replace("WC",zf),L_=/(WCOD+)?/.source.replace("WCOD",P_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),D_=new RegExp("^"+I_+L_+k_+z_+"$"),U_=["material","materials","bones","map"],xf=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R_,"")}static parseTrackName(t){let e=D_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=xf;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N_=new co(-1,1,1,-1,0,1),Df=class extends tn{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}},F_=new Df,Hs=class{constructor(t){this._mesh=new ge(F_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _o=class extends ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bs.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Hs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ya=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _o(lc),this.copyPass.material.blending=Wi,this.clock=new ic}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ya!==void 0&&(o instanceof ya?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var im={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var bo=class i extends ti{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,o,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Mn(r,o,{type:Qn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Mn(r,o,{type:Qn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=im;this.highPassUniforms=Bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new vt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=lc;this.copyUniforms=Bs.clone(h.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new Kn,this.fsQuad=new Hs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Je({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};bo.BlurDirectionX=new vt(1,0);bo.BlurDirectionY=new vt(0,1);var sm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends ti{constructor(){super();let t=sm;this.uniforms=Bs.clone(t.uniforms),this.material=new tc({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ve=(i,t,e,n,s,r,o={})=>({n:i,$:t,w:e,l:n,r:s,f:r,...o}),xe={duck:Ve("Rubber duck",8,.3,.6,.17,0),chicken:Ve("Rubber chicken",10,.3,1.2,.2,0),celery:Ve("Prize celery",6,.3,.7,.2,0,{s:"throwp"}),glove:Ve("Lucky glove",9,.2,.4,.17,0,{s:"throwp"}),whistle:Ve("Slide whistle",15,.3,1.2,.2,.2,{s:"bell"}),plunger:Ve("Plunger",7,.4,.8,.2,0,{s:"boing"}),bucket:Ve("Bucket",8,.7,1.3,.2,0),pan:Ve("Frying pan",12,.8,1.7,.22,0),coconut:Ve("Coconut halves",12,.4,.9,.17,.2,{s:"clack"}),shoes:Ve("Stage shoes",18,.6,.8,.2,0,{s:"thud"}),bell:Ve("Desk bell",24,.5,1.5,.15,.2),horn:Ve("Clown horn",20,.5,1.2,.18,.3),teapot:Ve("Teapot",36,.4,1.1,.2,1.2,{s:"glass"}),candle:Ve("Candlestick",38,.5,1.2,.17,.1,{s:"bell"}),globe:Ve("Snow globe",52,.5,1,.15,1.6,{s:"glass"}),melon:Ve("Prize melon",26,1.1,.8,.24,1.2),trombone:Ve("Trombone",60,.9,1.4,.3,.5),trophy:Ve("Puppetry trophy",85,.9,1.4,.22,.3,{s:"pan"}),clock:Ve("Mantel clock",95,1,1.2,.24,.9,{s:"bell"}),mic:Ve("Stage microphone",90,.8,1,.2,.6,{s:"clack"}),vase:Ve("Fancy vase",125,.7,1.2,.21,2,{s:"glass"}),drum:Ve("Big drum",70,1.3,1.7,.28,.4,{big:1}),radio:Ve("Old radio",100,1.4,1.1,.26,.9,{big:1}),recorder:Ve("Tape recorder",150,1.9,1.2,.32,.9,{big:1,s:"projector"}),bust:Ve("Marble bust",135,1.8,1.2,.24,1.3,{big:1,s:"thud"}),projector:Ve("Film projector",185,2.2,1.4,.36,.9,{big:1}),crown:Ve("Golden crown",280,.8,1.3,.18,.1,{s:"bell"})},en={popgun:{n:"Cork gun",d:"Knocks him silly for a few seconds",$:35,per:2},music:{n:"Music box",d:"Sends him to sleep if he hears it",$:40,per:1},marbles:{n:"Bag of marbles",d:"Whoever steps on them falls over",$:25,per:1},monkey:{n:"Wind-up monkey",d:"Makes a racket somewhere you aren\u2019t",$:20,per:1},glue:{n:"Glue pot",d:"Sticks a missing part back on",$:30,per:1}},Ai={string:{n:"Stronger string",d:"Hang on longer and swing further",$:50},trolley:{n:"Oiled trolley",d:"Ride faster, squeak less",$:45},felt:{n:"Felt shoes",d:"He hears you from less far",$:55},sack:{n:"Bigger sack",d:"Two more things per trip",$:50},lamp:{n:"Brighter lamp",d:"See further in the dark",$:35}},fi={shelf:[1.78,.56,2.35,[[-.4,2.36,0],[.45,2.36,0]]],cab:[1.3,.68,1.95,[[0,1.98,0]]],chest:[1.2,.75,.7],ward:[1.45,.95,2.45],locker:[1.35,.88,2.42],bed:[2.12,1.38,.72,[[.1,.75,0]],.36],sofa:[1.95,.92,.72,[[.1,.58,.08]]],armchair:[1,.92,.72,[[0,.58,.08]]],desk:[1.7,.75,.8,[[.15,.81,.1]]],dresser:[1.38,.6,1,[[-.3,1,0],[.35,1,0]]],clock:[.72,.52,2.3],stove:[1.16,.78,.97],sink:[1.64,.7,.93,[[-.1,.95,.12]]],fridge:[.88,.8,1.8,[[0,1.8,0]]],tub:[2,.9,.65],toilet:[.52,.72,.8],basin:[.7,.58,.85],piano:[1.6,.75,1.27,[[-.3,1.28,-.14]]],fire:[1.82,.72,1.46,[[0,1.47,.05]]],crates:[.95,.9,1.27,[[0,1.28,0]]],barrel:[.72,.72,.93,[[0,.93,0]]],boxes:[1.2,.62,.85],bench:[1.95,.92,.92,[[-.35,.92,.16],[.72,.92,.12]],.68],radiator:[1.25,.22,.72],plant:[.6,.6,.9],conveyor:[3.25,.95,.88,[[.4,.87,0],[-.92,.87,0]]],machine:[1.45,.95,1.95],boiler:[1.35,1,2.1],drums:[1.15,.62,1.75,[[0,1.78,0]]],spools:[1.55,.5,1.7],vanity:[1.55,.62,.82,[[.05,.82,.12]]],rail:[1.95,.62,1.75,[],.95],spotlight:[.75,.75,1.9],mannequin:[.6,.6,1.7],flats:[2.05,.65,1.9],ladder:[.55,.55,2],rack:[2.5,.3,0],table:[1.75,1.2,.9,[[.55,.9,0],[-.55,.9,.25]],.74],dining:[3.25,1.25,.88,[[1.2,.89,0],[-1.2,.89,.2],[.2,.89,-.2]],.72],toypile:[1.5,1.5,.5],horse:[.5,1.5,1.05],pillar:[.42,.42,5.4],crate:[.66,.66,.62,[[0,.63,0]]],chair:[.5,.52,.5,[[0,.54,0]]],seats:[1.95,.7,.9,[[-.6,.5,.1]]],stage:[6,2.6,.28],pedestal:[.68,.68,.91,[[0,.91,0]]],vitrine:[1.58,.78,1.18,[[-.35,1.19,0],[.4,1.19,0]]],armor:[.8,.74,2.2],column:[.64,.64,5.4],reception:[2.76,.92,1.1,[[.95,1.11,.05],[-.98,1.11,.05]]]};for(let i of["shelf2","shelf3","shelf4"])fi[i]=fi.shelf;var rm=i=>i.startsWith("shelf"),Ht=(i,t,e,n,s,r="")=>({w:i,f:t,c:e,fc:n,a:s.split(" "),m:r.split(" ").filter(Boolean)}),di=[{key:"house",layout:"dine",home:"hall",name:"The house",door:"door_house",trim:"pine",lamp:"lamp",big:"ballroom",rooms:{parlour:Ht(14,2,10238516,11041880,"shelf shelf2 sofa armchair piano fire clock plant","table armchair"),bedroom:Ht(13,19,4679326,5992340,"bed bed ward dresser chest armchair radiator"),kitchen:Ht(16,18,10467492,14209732,"stove sink fridge cab cab barrel","table table"),bathroom:Ht(16,18,8827832,13949142,"tub toilet basin ward radiator cab"),study:Ht(14,19,6637168,7166538,"desk shelf shelf2 clock armchair chest","desk"),nursery:Ht(15,2,12153468,11569762,"bed dresser shelf4 chest ward rack","horse toypile"),pantry:Ht(17,2,10127957,9400400,"barrel crates shelf2 cab boxes","crates"),hall:Ht(13,19,9067062,8010292,"ward clock rack chest radiator plant"),attic:Ht(17,2,9140838,8413768,"crates boxes chest rack barrel ward","crates pillar horse"),laundry:Ht(16,20,12169356,10130826,"sink cab rail barrel boxes radiator","table"),"sewing room":Ht(15,2,8359762,10517077,"bench spools rail dresser mannequin shelf3","mannequin table"),ballroom:Ht(14,2,3104600,12093276,"fire sofa sofa clock piano shelf plant"),gallery:Ht(14,19,3099243,8007477,"shelf2 chest clock dresser")}},{key:"factory",layout:"belts",home:"packing room",name:"The toy factory",door:"door_factory",trim:"iron",lamp:"lamp",big:"assembly hall",rooms:{"machine room":Ht(3,20,10123880,9276034,"machine bench machine drums crates","conveyor pillar"),"paint shop":Ht(16,20,12035434,9473156,"drums bench shelf2 drums locker","table drums"),"doll room":Ht(15,2,11034478,10517077,"shelf3 rack bench shelf3 chest","toypile horse"),"thread store":Ht(17,20,8227434,9276034,"spools spools cab crates spools","crates"),"locker room":Ht(16,18,8364954,13224384,"locker locker basin toilet radiator locker"),"boiler room":Ht(3,21,8018512,6975092,"boiler drums barrel crates boiler","pillar"),"packing room":Ht(17,20,11045466,9539206,"boxes crates boxes chest cab","crates conveyor"),office:Ht(13,19,5664847,5595210,"desk cab clock shelf plant","desk"),"tool room":Ht(3,21,9073768,7369850,"bench bench cab locker chest","bench"),"toy store":Ht(15,2,5208480,11044448,"shelf4 shelf4 chest boxes shelf4","toypile"),canteen:Ht(16,18,12753498,13617334,"stove sink fridge cab radiator","dining"),"assembly hall":Ht(3,20,9071196,9276034,"machine shelf4 crates bench drums locker"),gallery:Ht(13,19,7024442,4864560,"cab chest clock shelf4")}},{key:"theater",layout:"stage",home:"foyer",name:"The old theater",door:"door_theatre",trim:"dark",lamp:"lamp",big:"auditorium",rooms:{foyer:Ht(14,19,9054764,8007475,"sofa plant clock chest rack","plant"),"dressing room":Ht(13,2,10510444,10122320,"vanity vanity rail ward dresser","mannequin armchair"),"costume store":Ht(17,2,8022666,9400400,"rail rail ward chest mannequin rail","rail"),"props store":Ht(3,2,8808538,9071180,"shelf4 crates flats chest barrel horse","crates toypile"),"scene shop":Ht(3,20,8156264,9078396,"flats bench drums ladder crates","bench"),"green room":Ht(15,19,4157528,4874060,"sofa armchair cab fridge piano","table"),"ticket office":Ht(13,2,11045439,10122320,"desk cab shelf clock",""),"lighting store":Ht(17,20,6056572,8684154,"spotlight locker crates cab spotlight","crates"),"puppet store":Ht(15,2,5917304,9400400,"rack rack shelf3 chest rack","mannequin"),washroom:Ht(16,18,11055264,13290174,"basin toilet locker toilet radiator"),auditorium:Ht(14,19,7216938,6234664,"plant sofa clock chest"),gallery:Ht(14,19,3813456,6234664,"chest vanity clock dresser")}},{key:"hotel",layout:"lobby",home:"front hall",name:"The grand hotel",door:"door_house",trim:"dark",lamp:"lamp",big:"grand lobby",rooms:{"guest room":Ht(13,19,4155996,8018495,"bed bed ward dresser vanity armchair radiator","armchair"),"blue room":Ht(14,19,4019848,4872312,"bed ward dresser armchair chest radiator","table"),"pink suite":Ht(15,19,11888508,9063004,"bed sofa vanity dresser plant ward","armchair table"),"hotel kitchen":Ht(16,18,12043440,13683904,"stove stove sink fridge cab shelf2","table table crates"),laundry:Ht(16,20,10465464,9867914,"rail rail sink barrel boxes cab","rail"),"smoking lounge":Ht(14,2,5909028,8147510,"sofa armchair fire clock shelf piano","table armchair"),"breakfast room":Ht(13,2,12622418,10911576,"cab dresser plant fridge radiator","dining table"),"linen closet":Ht(17,2,9214612,9400400,"shelf2 cab rail boxes ward","boxes"),spa:Ht(16,18,7645101,13030096,"tub tub basin locker plant toilet","table"),"manager\u2019s office":Ht(14,19,4873274,4866096,"desk shelf cab clock chest","desk"),"luggage room":Ht(17,20,10126440,9209982,"chest chest boxes crates chest","crates chest"),"boiler room":Ht(3,21,7229512,6711404,"boiler boiler drums barrel","pillar"),"front hall":Ht(13,19,8007468,6040106,"clock sofa plant chest rack"),"grand lobby":Ht(14,18,8206892,13221806,"sofa plant armchair clock piano fire"),gallery:Ht(14,19,2771524,4991530,"cab dresser clock shelf2")}},{key:"museum",layout:"museum",home:"cloakroom",name:"The puppet museum",door:"door_theatre",trim:"marble",lamp:"lamp",big:"great hall",rooms:{armory:Ht(4,18,9076592,12103840,"armor armor chest vitrine crates armor","pedestal vitrine"),"painting hall":Ht(14,2,8004656,9397312,"sofa plant pedestal clock pedestal","pedestal sofa"),antiques:Ht(13,19,4872776,5915700,"dresser clock vitrine cab shelf2 vitrine","vitrine table"),workroom:Ht(3,20,8812138,9407362,"bench crates shelf3 boxes bench","crates table"),"puppet wing":Ht(15,2,5521518,8806463,"rack rack vitrine shelf3 rack","mannequin pedestal"),"toy wing":Ht(15,2,4161420,10517077,"shelf4 vitrine chest shelf4","horse toypile pedestal"),library:Ht(14,19,3820088,6044208,"shelf shelf shelf desk shelf2","desk table"),"gift shop":Ht(13,2,11569724,11042904,"shelf4 shelf4 cab desk shelf4","table"),"storage vault":Ht(3,21,8025194,7106678,"crates crates barrel boxes locker","crates"),washroom:Ht(16,18,10923170,13289660,"basin toilet locker toilet radiator"),cloakroom:Ht(13,19,5914456,5910584,"ward rack ward chest sofa rail"),"great hall":Ht(4,18,11050120,13617338,"armor pedestal vitrine sofa plant"),gallery:Ht(14,19,2042950,3810352,"vitrine clock chest pedestal")}}],gs={none:{n:"Quiet night",d:"Nothing unusual. Probably",pay:1,q:1},blackout:{n:"Power cut",d:"Every lamp in the place is dead",pay:1.35,q:1},storm:{n:"Thunderstorm",d:"Thunder hides your noise. Lightning shows you off",pay:1.1,q:1.05},ducks:{n:"Duck collector",d:"Everything is a rubber duck. They all squeak",pay:1.15,q:1},marbles:{n:"Marble spill",d:"Somebody dropped a truckload",pay:1.3,q:1},moon:{n:"Loose strings",d:"Things fall very, very slowly",pay:1.1,q:1.1},rush:{n:"Early bird",d:"He\u2019s up at dawn. You get half the night",pay:1.6,q:.75},heads:{n:"Big head night",d:"Enormous heads. Tiny voices",pay:1.1,q:1},glass:{n:"Fine china",d:"Worth more. Breaks if you look at it",pay:1.2,q:1.25},awake:{n:"Too much coffee",d:"He\u2019s fast, twitchy and wide awake",pay:1.5,q:.95},party:{n:"Puppet party",d:"More of them are alive than usual",pay:1.4,q:.95}},yr=i=>i.val>=160?3:i.val>=70?2:i.val>=24?1:0,dc=i=>{let t=Math.abs(Math.floor(i))%2147483646+1,e=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<7;n++)e();return e};function Uf(i,t){let e=dc(t),n=o=>{for(let a=o.length;a-- >1;){let l=Math.floor(e()*(a+1));[o[a],o[l]]=[o[l],o[a]]}return o},s=n(di.map((o,a)=>a)).slice(0,3),r=n(Object.keys(gs).filter(o=>o!=="none"));return s.map((o,a)=>({pi:o,mod:a===0?i<3||e()<.5?"none":r[2]:r[a-1],seed:Math.floor(e()*1e6)+1}))}var se=i=>(i%7-6/2)*7.5,re=i=>(Math.floor(i/7)-5/2)*7.5,ln=.22,om=i=>(t,e,n,s,r,o,a={})=>{let l={x:t,z:e,w:n,d:s,h:r,x0:t-n/2,x1:t+n/2,z0:e-s/2,z1:e+s/2,kind:o,...a};return i.push(l),l};function am(i,t,e){let n=i%2147483646+1,s=()=>(n=n*16807%2147483647)/2147483647,r=k=>k[Math.floor(s()*k.length)],o=k=>{for(let nt=k.length;nt-- >1;){let yt=Math.floor(s()*(nt+1));[k[nt],k[yt]]=[k[yt],k[nt]]}return k};for(let k=0;k<9;k++)s();let a=e?.pi??(t-1)%di.length,l=di[a],c=l.layout,h=e?.mod||"none",u=[...Array(42).keys()],f=[];for(let k=0;k<42;k++)k%7<6&&f.push([k,k+1]),k+7<42&&f.push([k,k+7]);let d=35+Math.floor(s()*7),m=s()<.6,y=m?3:2,g=m?2:3,p=Math.floor(s()*(7-y+1)),b=Math.floor(s()*(5-g+1)),_=b*7+p,v=[];for(let k=0;k<g;k++)for(let nt=0;nt<y;nt++){let yt=(b+k)*7+p+nt;u[yt]=_,v.push(yt)}let P=new Set,E=Math.floor(s()*9),A=()=>{let k=new Set([d]),nt=[d];for(;nt.length;){let yt=nt.pop();for(let[wt,_t]of f){let Nt=wt===yt?_t:_t===yt?wt:-1;Nt>=0&&!P.has(Nt)&&!k.has(Nt)&&(k.add(Nt),nt.push(Nt))}}return k.size===42-P.size};for(let k=0;k<70&&P.size<E;k++){let nt=Math.floor(s()*42),yt=nt%7,wt=Math.floor(nt/7),_t=yt===0||yt===6||wt===0||wt===5,Nt=[nt-1,nt+1,nt-7,nt+7].some(Wt=>P.has(Wt));P.has(nt)||v.includes(nt)||Math.abs(yt-d%7)+Math.abs(wt-5)<2||!(_t||Nt)||!Nt&&s()<.5||(P.add(nt),A()||P.delete(nt))}for(let k of P)u[k]=-1;let I=f.filter(([k,nt])=>!P.has(k)&&!P.has(nt)),w=()=>new Set(u.filter(k=>k>=0)),x=k=>u.filter(nt=>nt===k).length,M=37-P.size,z=Math.round((42-P.size)*(.44+s()*.14));for(let[k,nt]of o([...I])){if(M<=z)break;let yt=u[k],wt=u[nt];if(yt!==wt&&yt!==_&&wt!==_&&x(yt)+x(wt)<=3){for(let _t=0;_t<42;_t++)u[_t]===wt&&(u[_t]=yt);M--}}let U=u.map((k,nt)=>nt),W=k=>U[k]===k?k:U[k]=W(U[k]);I.forEach(([k,nt])=>{u[k]===u[nt]&&(U[W(k)]=W(nt))});let V=[],J=[];for(let k of o(I.filter(([nt,yt])=>u[nt]!==u[yt])))W(k[0])!==W(k[1])?(U[W(k[0])]=W(k[1]),V.push(k)):J.push(k);for(let k=0;k<9&&J.length;k++)V.push(J.shift());let tt=-1;for(let k of o([...w()])){if(k===u[d]||k===_)continue;let nt=V.filter(([_t,Nt])=>u[_t]===k||u[Nt]===k),yt=new Set([u[d]]),wt=1;for(;wt;){wt=0;for(let[_t,Nt]of V){if(u[_t]===k||u[Nt]===k)continue;let Wt=u[_t],Kt=u[Nt];yt.has(Wt)!==yt.has(Kt)&&(yt.add(Wt).add(Kt),wt=1)}}if(yt.size===w().size-1&&x(k)<3){tt=k;for(let _t of nt)V.splice(V.indexOf(_t),1),J.push(_t);break}}let Z={},C=l.home,Y=o(Object.keys(l.rooms).filter(k=>k!=="gallery"&&k!==l.big&&k!==C)),O=0;for(let k of w())Z[k]=k===u[d]?C:k===tt?"gallery":k===_?l.big:Y[O++%Y.length];let G=(k,nt,yt)=>k.some(wt=>wt[0]===nt&&wt[1]===yt||wt[0]===yt&&wt[1]===nt),lt=J.filter(([k,nt])=>u[k]===tt||u[nt]===tt||s()<.3),B=I.filter(([k,nt])=>u[k]===u[nt]||G(V,k,nt)||G(lt,k,nt)),N=Array.from({length:42},()=>[]);for(let[k,nt]of I)(u[k]===u[nt]||G(V,k,nt))&&(N[k].push(nt),N[nt].push(k));let q=[],H=om(q),K=7*7.5/2,pt=6*7.5/2;H(0,-pt,K*2+ln,ln,5.4,"outer"),H(0,pt,K*2+ln,ln,5.4,"outer"),H(-K,0,ln,pt*2,5.4,"outer"),H(K,0,ln,pt*2,5.4,"outer");let gt=[],Pt={};for(let[k,nt]of f)if(P.has(k)!==P.has(nt)){Pt[k+","+nt]="wall";let yt=nt===k+1,wt=(se(k)+se(nt))/2,_t=(re(k)+re(nt))/2;yt?H(wt,_t,ln,7.5+ln,5.4,"wall"):H(wt,_t,7.5+ln,ln,5.4,"wall")}for(let[k,nt]of I){if(u[k]===u[nt]){Pt[k+","+nt]="open";continue}let yt=nt===k+1,wt=(se(k)+se(nt))/2,_t=(re(k)+re(nt))/2,Nt=(7.5-1.7)/2,Wt=G(V,k,nt),Kt=G(lt,k,nt);if(Pt[k+","+nt]=Wt?"door":Kt?"vent":"wall",Wt||Kt){for(let Pe of[-1,1])yt?H(wt,_t+Pe*(.85+Nt/2),ln,Nt,5.4,"wall"):H(wt+Pe*(.85+Nt/2),_t,Nt,ln,5.4,"wall");Wt?gt.push({x:wt,z:_t,vert:yt,a:k,b:nt,open:0,t:0,leaf:s()<.78}):yt?H(wt,_t,ln,1.7,2.9,"sill"):H(wt,_t,1.7,ln,2.9,"sill")}else yt?H(wt,_t,ln,7.5,5.4,"wall"):H(wt,_t,7.5,ln,5.4,"wall")}let ot={[d]:0},dt=[d];for(;dt.length;){let k=dt.shift();for(let nt of N[k])nt in ot||(ot[nt]=ot[k]+1,dt.push(nt))}let L=Object.keys(ot).map(Number).filter(k=>(k%7===0||k%7===6||k<7||k>=35)&&u[k]!==_).sort((k,nt)=>ot[nt]-ot[k]||k-nt),Mt=L[Math.floor(s()*Math.min(4,L.length))],ht=Mt%7===0?[-1,0]:Mt%7===6?[1,0]:Mt<7?[0,-1]:[0,1],Tt={i:Mt,dx:ht[0],dz:ht[1],x:se(Mt)+ht[0]*(7.5/2-.9),z:re(Mt)+ht[1]*(7.5/2-.9),r:1.4},ft=[],Ut=[],Ct=[],R=[],S=[],Q=[],ct=[],mt=(k,nt,yt)=>{let wt=k%7,_t=Math.floor(k/7),Nt=wt+nt,Wt=_t+yt;if(Nt<0||Nt>=7||Wt<0||Wt>=6)return 2;let Kt=Wt*7+Nt;return P.has(Kt)?2:u[k]===u[Kt]?0:G(V,k,Kt)?1:2},ut=(k,nt,yt,wt,_t,Nt)=>Q.push({id:Q.length,type:k,x:nt,z:yt,ry:wt,fx:nt+Math.sin(wt)*_t,fz:yt+Math.cos(wt)*_t,b:Nt,by:-1,open:0}),Vt=(k,nt,yt,wt,_t,Nt,Wt)=>{let Kt=fi[k],Pe=Math.abs(Math.sin(wt))>.5,We=H(nt,yt,Pe?Kt[1]:Kt[0],Pe?Kt[0]:Kt[1],Kt[2],rm(k)?"shelf":k,{m:k,ry:wt,i:_t,crawl:Kt[4]||0}),cn=Math.sin(wt),hn=Math.cos(wt);for(let[Oi,ai,vi]of Kt[3]||[])ft.push({x:nt+Oi*hn+vi*cn,z:yt-Oi*cn+vi*hn,y:ai,v:Nt,hi:ai>1.7,back:Wt?9:Kt[1]/2+.02+vi,fx:cn,fz:hn,i:_t});return(k==="ward"||k==="locker")&&ut("ward",nt,yt,wt,1.15,We),(k==="chest"||k==="cab")&&Ut.push({id:Ut.length,b:We,x:nt,z:yt,y:k==="chest"?.43:1,fx:nt+cn*.8,fz:yt+hn*.8,open:0,t:0,v:Nt}),We},St=(k,nt,yt,wt,_t,Nt)=>{let Wt=fi[k],Kt=Math.abs(Math.sin(wt))>.5,Pe=(Kt?Wt[1]:Wt[0])/2-.04,We=(Kt?Wt[0]:Wt[1])/2-.04;return q.some(cn=>cn.kind!=="stage"&&nt+Pe>cn.x0&&nt-Pe<cn.x1&&yt+We>cn.z0&&yt-We<cn.z1)?null:Vt(k,nt,yt,wt,_t,Nt,1)};for(let k=0;k<42;k++){if(P.has(k))continue;let nt=se(k),yt=re(k),wt=u[k]===tt,_t={},Nt=l.rooms[Z[u[k]]];for(let[Wt,Kt]of o([[0,-1],[0,1],[-1,0],[1,0]])){let Pe=mt(k,Wt,Kt);if(Pe)for(let We of Pe===2?o([-1,0,1]):[-1,1]){let cn=Wt?`${Wt},${We}`:`${We},${Kt}`;if(We&&_t[cn]||k===d&&(Kt===1||We===0))continue;if(k===Mt&&Wt===Tt.dx&&Kt===Tt.dz){We&&(_t[cn]=1);continue}if(s()<.07)continue;We&&(_t[cn]=1);let hn=s()<.84?r(Nt.a):r(["ward","cab","chest","crates"]);if(wt&&(hn==="rack"||hn==="ward")&&(hn="cab"),u[k]===_&&(hn==="ward"||s()<.25))continue;let Oi=fi[hn],ai=Wt?Wt>0?-Math.PI/2:Math.PI/2:Kt>0?Math.PI:0,vi=7.5/2-ln/2-Oi[1]/2-.07,T=We*(7.5/2-ln-Oi[0]/2-.12),$=nt+(Wt?Wt*vi:T),it=yt+(Wt?T:Kt*vi);if(hn!=="horse"){if(hn==="rack"){Ct.push({x:$,z:it,ry:ai,i:k,look:!0}),ut("peg",$+Math.sin(ai)*.3,it+Math.cos(ai)*.3,ai,.9);continue}Vt(hn,$,it,ai,k,wt)}}}if(k!==d&&u[k]!==_){for(let Wt=0,Kt=Nt.m.length?Nt.m:["crate"];Wt<2;Wt++)if(s()<(Wt?.4:.85))t:{let Pe=r(Kt),We=fi[Pe],cn=r([-1,1])*(We[0]>2?0:1.6),hn=r([-1,1])*1.65;if(Pe==="pillar"||Pe==="column")H(nt+cn,yt+hn,fi[Pe][0],fi[Pe][1],5.4,Pe,{m:Pe,i:k,ry:0});else if(!St(Pe,nt+cn,yt+hn,We[1]>1.4?0:r([0,Math.PI]),k,wt))break t;if(Pe==="table"||Pe==="dining"){for(let Oi of[-1,1])if(s()<.75){let ai=nt+cn+(s()-.5)*.6,vi=yt+hn+Oi*(We[1]/2+.32);Math.abs(vi-yt)<3&&St("chair",ai,vi,Oi>0?Math.PI:0,k,wt)}}}}(s()<.6||k===d||wt)&&R.push({x:nt+(s()<.5?-1.1:1.1),z:yt+(s()<.5?-1.1:1.1),i:k,k:"lamp"}),s()<.16&&ft.push({x:nt+(s()-.5)*2,y:0,z:yt-1.2,v:wt,back:9,fx:0,fz:0,i:k})}{let k=se(_),nt=re(_),yt=k+(y-1)*7.5/2,wt=nt+(g-1)*7.5/2;for(let _t=R.length;_t--;)u[R[_t].i]===_&&R.splice(_t,1);if(c==="dine"){for(let _t of[-1,1])R.push({x:yt+_t*(m?5:1.6),z:wt+_t*(m?0:5),i:_,k:"chandelier"});St("dining",yt+(m?2.2:0),wt+1.75,0,_,0);for(let _t of[-1,1])for(let Nt of[-1,0,1])s()<.8&&St("chair",yt+(m?2.2:0)+Nt*1,wt+1.75+_t*.95,_t>0?Math.PI:0,_,0);St("sofa",yt-(m?5.4:1.9),wt-1.7,0,_,0),St("armchair",yt-(m?5.6:1.9),wt+1.9,Math.PI,_,0)}else if(c==="belts"){for(let _t of[-1,1])for(let Nt of m?[-1,0,1]:[0])s()<.9&&St("conveyor",yt+Nt*6+1.9*(m?0:1)*0,wt+_t*(m?1.8:5.2),0,_,0),R.push({x:yt+Nt*6+1,z:wt+_t*(m?3.2:5),i:_,k:"lamp"});St("toypile",yt+(m?3.4:1.8),wt+(m?5.2:1.6),0,_,0),St("machine",yt-(m?3.2:1.8),wt-(m?5.1:1.7),0,_,0)}else if(c==="lobby"){for(let _t of[-1,1])R.push({x:yt+_t*(m?5.4:1.8),z:wt+_t*(m?0:5.4),i:_,k:"chandelier"});St("reception",yt,nt-7.5/2+2.3,0,_,0);for(let _t of[-1,1])for(let Nt of[-1,1]){let Wt=yt+_t*(m?6.2:3.4),Kt=wt+Nt*(m?2.4:5.2);St("sofa",Wt,Kt-1,0,_,0),St(Nt>0?"armchair":"table",Wt,Kt+1.1,Math.PI,_,0)}for(let[_t,Nt]of[[-1,-1],[1,-1],[-1,1],[1,1]])H(yt+_t*(m?3:2.4),wt+Nt*(m?3.4:2.6),.64,.64,5.4,"column",{m:"column",i:_,ry:0})}else if(c==="museum"){ct.push({k:"skeleton",x:yt,z:wt,y:0,ry:m?0:Math.PI/2});for(let _t of[-1.3,1.2])H(yt+(m?_t:0),wt-(m?0:_t),.1,.1,2.3,"post",{});for(let[_t,Nt]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]]){let Wt=yt+_t*(m?7:4.4),Kt=wt+Nt*(m?4.3:6.8);St(s()<.55?"pedestal":"vitrine",Wt,Kt,0,_,0)}for(let[_t,Nt]of[[-1,-1],[1,-1],[-1,1],[1,1]])ct.push({k:"stanchion",x:yt+_t*(m?3.6:1.7),z:wt+Nt*(m?1.7:3.6),y:0,ry:0}),H(yt+_t*(m?4.4:3.1),wt+Nt*(m?2.9:4.6),.64,.64,5.4,"column",{m:"column",i:_,ry:0});for(let _t of[-1,1])R.push({x:yt+_t*(m?5.6:1.9),z:wt+_t*(m?.6:5.6),i:_,k:"chandelier"})}else{let _t=H(yt,nt-3.75+1.5,y*7.5-.5,2.7,.28,"stage",{m:"stage",i:_,ry:0});for(let Nt=q.length;Nt--;){let Wt=q[Nt];if(Wt!==_t&&Wt.i!==void 0&&Wt.h<5.4&&Wt.x1>_t.x0&&Wt.x0<_t.x1&&Wt.z1>_t.z0&&Wt.z0<_t.z1){q.splice(Nt,1);for(let Kt of[Ut,Q])for(let Pe=Kt.length;Pe--;)Kt[Pe].b===Wt&&Kt.splice(Pe,1);for(let Kt=ft.length;Kt--;)ft[Kt].x>Wt.x0-.1&&ft[Kt].x<Wt.x1+.1&&ft[Kt].z>Wt.z0-.1&&ft[Kt].z<Wt.z1+.1&&ft.splice(Kt,1)}}for(let Nt=Ct.length;Nt--;)if(u[Ct[Nt].i]===_){let Wt=Q.findIndex(Kt=>Kt.type==="peg"&&Math.hypot(Kt.x-Ct[Nt].x,Kt.z-Ct[Nt].z)<.5);Wt>=0&&Q.splice(Wt,1),Ct.splice(Nt,1)}Q.forEach((Nt,Wt)=>Nt.id=Wt),Ut.forEach((Nt,Wt)=>Nt.id=Wt);for(let Nt of[-1,1])for(let Wt=0;Wt<(m?4:6);Wt++)for(let Kt of m?[0,1]:[0]){let Pe=yt+Nt*(1.9+Kt*2.1),We=nt+1.2+Wt*1.75;s()<.88&&Math.abs((We-nt)/7.5%1)>=0&&St("seats",Pe,We,Math.PI,_,0)}ft.push({x:yt-1.5,y:.29,z:_t.z,v:0,back:9,fx:0,fz:1,i:_},{x:yt+1.8,y:.29,z:_t.z,v:0,back:9,fx:0,fz:1,i:_}),R.push({x:yt-2.2,z:_t.z+.3,i:_,k:"lamp"},{x:yt+2.2,z:_t.z+.3,i:_,k:"lamp"},{x:yt,z:wt+3,i:_,k:"chandelier"})}}let Ot=(k,nt)=>Math.max(0,Math.min(5,Math.floor(nt/7.5+6/2)))*7+Math.max(0,Math.min(6,Math.floor(k/7.5+7/2))),ve=["duck","chicken","bell","horn","pan","bucket","celery","glove","whistle","plunger","coconut","shoes","teapot","candle","globe","melon"],bt=["trombone","melon","drum","radio","vase","trophy","clock","mic","recorder",...c==="museum"?["bust","bust","vase","trophy"]:[]],Gt=27+t*3,ee=(k,nt,yt)=>{let wt=xe[k]?.r||.2,_t=nt.x,Nt=nt.z;yt===void 0&&nt.back<wt+.05&&(_t+=nt.fx*(wt+.05-nt.back),Nt+=nt.fz*(wt+.05-nt.back)),S.push({id:S.length,k,toy:k in en?1:0,val:xe[k]?.$||0,p:[_t,nt.y,Nt],v:[0,0,0],rest:!0,box:yt??-1,ry:s()*6,gone:!1,held:-1})},le=(k,nt)=>k.filter(yt=>xe[yt].r<=nt.back+.12),Bt=ft.filter(k=>!q.some(nt=>nt.h>k.y+.05&&nt.h-(nt.crawl||0)>=0&&k.x>nt.x0-.02&&k.x<nt.x1+.02&&k.z>nt.z0-.02&&k.z<nt.z1+.02)),be=o(Bt.filter(k=>k.v)),ue=o(Bt.filter(k=>!k.v&&k.hi)),Re=o(Bt.filter(k=>!k.v&&!k.hi)),X=k=>k.i!==void 0?k.i:Ot(k.x,k.z),It=[...Re].filter(k=>(ot[X(k)]??0)>=4&&u[X(k)]!==_&&k.y>.2),at=s()<.5&&It[0]||be[0]||It[0]||Re[0],xt=r(["crown","crown","projector","recorder","bust"].filter(k=>!at||xe[k].r<=at.back+.12))||"crown",Dt=null;if(at){ee(xt,at);let k=S.at(-1);k.prize=1,k.val=Math.round((170+Math.min(5,t)*45+s()*60)/5)*5,s()<.5&&be[0]&&(k.val+=40);for(let nt of[be,Re,ue]){let yt=nt.indexOf(at);yt>=0&&nt.splice(yt,1)}Dt={id:k.id,k:xt,room:u[X(at)],name:Z[u[X(at)]],val:k.val}}for(let k of be.slice(0,3))ee(r(le(bt,k)),k);for(let k of ue.slice(0,7))ee(r(le(s()<.55?bt:ve,k)),k);let kt=Math.min(6,1+t);o([...Ut]).forEach((k,nt)=>{k.has=nt<kt?"jack":nt<kt+5?"toy":nt<kt+23?"loot":"",k.has==="toy"&&ee(r(Object.keys(en)),k,k.id),k.has==="loot"&&ee(r(s()<.13?["mic","vase","candle","globe","trophy"]:ve.filter(yt=>xe[yt].r<.21)),k,k.id)});let fe=Gt+14-S.length;for(let k of Re){if(fe--<=0)break;ee(r(le(s()<.15?bt:ve,k)),k)}for(let k of S)xe[k.k]&&!k.prize&&(k.val=Math.max(4,Math.round(k.val*(.8+s()*.5))));{let k=o(S.filter(nt=>xe[nt.k]&&nt.val<40&&!nt.prize)).slice(0,2+Math.floor(s()*3));for(let nt of k)nt.au=1,nt.val=Math.round(85+s()*75)}let Ze=S.filter(k=>xe[k.k]&&!k.prize&&!k.au),_n=o([...new Set(Ze.map(k=>k.k))]),Te=h==="ducks"?[]:_n.slice(0,3);for(let k of S)Te.includes(k.k)&&!k.prize&&!k.au&&(k.hot=1,k.val*=2);if(h==="ducks")for(let k of S)xe[k.k]&&!k.prize&&(k.val=k.val>=100?k.val:Math.round(8+s()*s()*90),k.k="duck",k.sz=Math.min(2.6,.7+k.val/48));if(h==="glass")for(let k of S)xe[k.k]&&(k.val=Math.round(k.val*1.5),k.fr=3);if(h==="blackout")for(let k=R.length;k--;)R[k].i!==d&&R.splice(k,1);let zn=[];if(h==="marbles")for(let k=0;k<90&&zn.length<26;k++){let nt=Math.floor(s()*42),yt=se(nt)+(s()-.5)*5,wt=re(nt)+(s()-.5)*5;u[nt]>=0&&nt!==d&&u[nt]!==tt&&!q.some(_t=>yt>_t.x0-.5&&yt<_t.x1+.5&&wt>_t.z0-.5&&wt<_t.z1+.5)&&zn.push({x:yt,z:wt})}return{prize:Dt,mod:h,gap:P,decor:ct,wanted:Te,spill:zn,place:l,pi:a,seed:i,room:u,kinds:Z,start:d,vault:tt,big:_,bigCells:v,wide:m,rails:B,links:Pt,gates:gt,boxes:q,racks:Ct,lamps:R,loot:S,boxesIn:Ut,hides:Q,near:N,exit:Tt,stations:[],R:s,dist:ot,hatch:{x:se(d),z:re(d)+2.5,r:1.05}}}function lm(){let i=[],t=om(i),e=-7.3,n=-.2,s=(e+n)/2;t(0,e,17,ln,5.4,"outer"),t(0,n,17,ln,5.4,"outer"),t(-8.4,s,ln,7.3,5.4,"outer"),t(8.4,s,ln,7.3,5.4,"outer"),t(-3.4,e+.75,7.6,.8,1,"counter",{ry:0}),t(4,e+.75,5.4,.8,1,"counter",{ry:0});let r=(h,u,f,d)=>{let m=fi[h],y=Math.abs(Math.sin(d))>.5;t(u,f,y?m[1]:m[0],y?m[0]:m[1],m[2],rm(h)?"shelf":h,{m:h,ry:d,crawl:m[4]||0})};r("sofa",-6.9,n-.62,Math.PI),r("armchair",-5.2,n-.62,Math.PI),r("barrel",-4.2,n-.55,0),r("ward",1.2,n-.65,Math.PI),r("bench",-2.05,n-.62,Math.PI),r("crate",-.45,n-.5,.3);let o=[],a=Object.keys(Ai),l=Object.keys(en);a.forEach((h,u)=>o.push({id:h,type:"up",x:-6.5+u*1.55,y:1.02,z:e+.8})),l.forEach((h,u)=>o.push({id:h,type:"toy",x:1.9+u*1.05,y:1.02,z:e+.8})),o.push({id:"go",type:"go",x:8,y:1.3,z:s},{id:"voice",type:"voice",x:-4.2,y:.95,z:n-.55},{id:"dress",type:"dress",x:1.2,y:1.2,z:n-.75},{id:"fix",type:"fix",x:-2.2,y:1,z:n-.75},{id:"scrap",type:"scrap",x:-.45,y:.7,z:n-.6});for(let h=0;h<3;h++)o.push({id:"job"+h,type:"job",n:h,x:5.55+h*1.05,y:1.75,z:n-.16});let c=17;return{lobby:!0,mod:"none",gap:new Set,decor:[],wanted:[],spill:[],place:di[0],pi:0,seed:1,room:Array(42).fill(0),kinds:{0:"hall"},start:c,vault:-1,rails:[[c-1,c],[c,c+1]],links:{},gates:[],boxes:i,racks:[{x:3.55,z:n-.3,ry:Math.PI,i:c+1,look:!0}],lamps:[-6,-2,2,6].map(h=>({x:h,z:s,i:c,k:"lamp"})),loot:[],boxesIn:[],hides:[],near:Array.from({length:42},()=>[]),exit:null,stations:o,R:Math.random,dist:{},hatch:{x:99,z:99,r:1},spawn:{x:0,z:s}}}var O_=5.05,B_=1.55,Nf=1.54,H_=560,V_={arm:30,leg:35},Of=(i,t,e)=>Math.round(([0,150,220,300][i]||300*1.23**(i-3))*(1+.3*(Math.max(1,t)-1))*gs[e].q/10)*10,Rt=Math.hypot,Pn=(i,t,e)=>i<t?t:i>e?e:i,Vs=i=>Math.atan2(Math.sin(i),Math.cos(i)),G_={f:0,s:0},pc=class{constructor(t={}){this.night=t.night||1,this.seed0=t.seed,this.guest=!!t.guest,this.lobby=!!t.lobby,this.up={string:0,trolley:0,felt:0,sack:0,lamp:0,...t.up},this.bank=t.bank||0,this.L=this.lobby?lm():am(t.seed||1,this.night,t.job),this.R=this.L.R,this.loot=this.L.loot,this.job=t.job||null,this.mod=this.L.mod,this.len=Math.round((H_+Math.min(4,this.night-1)*45)*(this.mod==="rush"?.55:1)),this.g=this.mod==="moon"?4.2:14,this.st={},this.dim=0,this.nextEv=80+this.R()*60,this.jobs=t.jobs||[],this.pick=0,this.time=this.len,this.money=0,this.ev=[],this.t=0,this.over=null,this.phase="steal",this.fx=[],this.fxid=0,this.chime=0;let e=42,n=this.D=Array.from({length:e},(c,h)=>Array.from({length:e},(u,f)=>h===f?0:1e9));this.adj=Array.from({length:e},()=>[]);for(let[c,h]of this.L.rails)n[c][h]=n[h][c]=7.5,this.adj[c].push(h),this.adj[h].push(c);for(let c=0;c<e;c++)for(let h=0;h<e;h++)for(let u=0;u<e;u++)n[h][c]+n[c][u]<n[h][u]&&(n[h][u]=n[h][c]+n[c][u]);this.lobby||this.unblock(),this.G=Array.from({length:e},(c,h)=>this.L.boxes.filter(u=>u.x1>se(h)-7.5/2-1.6&&u.x0<se(h)+7.5/2+1.6&&u.z1>re(h)-7.5/2-1.6&&u.z0<re(h)+7.5/2+1.6)),this.ps=[];for(let c of t.players||[{id:0}])this.join(c);let s=this.ps.length;this.quota=Of(this.night,s,this.mod),this.cells=[...Array(e).keys()].filter(c=>this.L.room[c]>=0&&this.L.room[c]!==this.L.vault);let r=0,o=0,a=this.L.hatch;for(let c of this.cells){let h=Rt(se(c)-a.x,re(c)-a.z);h>r&&(r=h,o=c)}this.m={x:se(o),z:re(o),yaw:0,s:"patrol",t:0,path:[],tgt:null,walk:0,speed:0,under:0,stuck:0,calm:30,checks:0};let l=(this.night>2||this.night===2&&this.R()<.5||this.mod==="party")&&this.L.racks.length?this.L.racks[Math.floor(this.R()*this.L.racks.length)]:null;this.u=l?{x:se(l.i),z:re(l.i),hx:se(l.i),hz:re(l.i),yaw:0,s:"home",t:this.mod==="party"?15:70,path:[],walk:0,frozen:0}:null,this.lobby&&(this.m.x=99),this.c=[],this.cc=null,this.ccn=0;{let c=this.R();this.cp=!this.lobby&&(this.night>2||this.night>1&&this.ps.length>1)?75+c*90:1e9}if(!this.lobby){let c=this.L.racks.filter(d=>Rt(d.x-a.x,d.z-a.z)>9),h=Math.min(this.night<3?1:2,c.length);for(;h-- >0;){let d=c.splice(Math.floor(this.R()*c.length),1)[0];d&&(d.sc={w:this.R()<.5?0:1,t:0})}let u=Math.min(.9,.2+this.night*.22),f=this.mod==="party"?2:this.night<2?0:this.night===2?this.u?0:1:this.night<5?1:2;for(let d=0;d<f;d++){let m=this.cells.filter(g=>Rt(se(g)-a.x,re(g)-a.z)>14),y=m[Math.floor(this.R()*m.length)];if(y!==void 0){let g={x:se(y)+1,z:re(y)-1};this.solid(g,.25,0),this.c.push({k:"teeth",x:g.x,z:g.z,yaw:0,s:"idle",t:5,path:[],by:-1,n:0})}}if(this.night>2&&this.R()<u*(this.L.place.layout==="stage"?.9:.5)){let d=this.L.bigCells,m=d[Math.floor(this.R()*d.length)];this.c.push({k:"spot",x:se(m)+2.6,z:re(m)+2.6,yaw:0,base:this.R()*6.28,s:"sweep",t:this.R()*9,lit:0,by:-1})}for(let d of this.L.spill)this.fx.push({id:this.fxid++,k:"marbles",x:d.x,z:d.z,t:1e6,w:0,by:-1})}}join(t){let e=this.L,n=e.spawn||{x:e.hatch.x,z:e.hatch.z-1.9},s=this.ps.length,r={id:t.id,name:t.name||"",col:t.col||0,x:n.x+[0,1,-1,2][s%4]*.9,y:0,z:n.z,vx:0,vy:0,vz:0,yaw:(this.lobby,0),pitch:0,ground:!0,hang:!1,crouch:!1,lamp:!this.lobby,stam:1,tired:0,hold:null,sack:[],arms:[1,1],leg:1,out:!1,away:!1,still:0,stun:0,walk:0,carried:!1,wig:0,tight:0,note:0,safe:0,hid:-1,low:0,by:-1,grabs:-1,dance:0,bit:0,pry:0,wrig:0,toys:{popgun:0,music:0,marbles:0,monkey:0,glue:0,...t.toys},look:t.look||"",grip:1,noGrip:0,burst:0,eq:null,voice:0,vt:0,sp:0,remote:!!t.remote},o=e.start;return r.tr={a:o,b:this.adj[o][0],t:0,x:se(o),z:re(o),v:0},t.parts&&(r.arms=[...t.parts.a],r.leg=t.parts.l),this.st[t.id]||={got:0,lost:0,broke:0,loud:0,hid:0,bonk:0,ff:0,bite:0,dance:0,toss:0},this.ps.push(r),r}leave(t){let e=this.P(t);if(e){this.drop(e),this.letGo(e),e.by>=0&&this.letGo(this.P(e.by));for(let n of this.L.hides)n.by===t&&(n.by=-1);for(let n of e.sack)n.gone=!1,n.rest=!1,n.p=[e.x,.5,e.z];this.ps=this.ps.filter(n=>n!==e),this.m.tgt===t&&(this.m.tgt=null),this.check()}}P(t){return this.ps.find(e=>e.id===t)}say(t,e={}){this.ev.push({type:t,...e}),t==="over"&&(this.aw=this.awards());let n=this.st[e.p];!n||this.guest||(t==="cash"&&(n.got+=e.n),t==="snip"&&n.lost++,t==="latchon"&&n.bite++)}live(){return this.ps.filter(t=>!t.out&&!t.away)}cell(t,e){return Pn(Math.floor(e/7.5+6/2),0,5)*7+Pn(Math.floor(t/7.5+7/2),0,6)}noise(t,e,n,s){if(this.guest){this.say("noise",{r:t,x:e,z:n,why:s});return}if(this.lobby)return;this.chime>0&&(t*=.35);{let a=this.ps.find(l=>!l.out&&Rt(l.x-e,l.z-n)<.7);a&&this.st[a.id]&&(this.st[a.id].loud+=t);for(let l of this.c)l.k==="teeth"&&l.s==="idle"&&t>5&&Rt(l.x-e,l.z-n)<t*.75&&(l.wake=1)}let r=this.m,o=Rt(r.x-e,r.z-n);if(r.s==="sleep"&&t>9&&o<t*.6){this.go("hunt",{goal:[e,n],path:this.path(r.x,r.z,e,n)}),this.say("woke");return}["patrol","hunt","search"].includes(r.s)&&o<t&&(r.s!=="hunt"&&this.say("heard",{d:o}),this.go("hunt",{goal:[e,n],path:this.path(r.x,r.z,e,n)}))}floorAt(t,e,n){let s=0;for(let r of this.G[this.cell(t,e)])n>r.h-.32&&r.h>s&&t>r.x0-.2&&t<r.x1+.2&&e>r.z0-.2&&e<r.z1+.2&&(s=r.h);return s}solid(t,e,n,s,r){let o=0;for(let a of this.G[this.cell(t.x,t.z)]){if(n>a.h-.3||s&&a.crawl||r&&a.h<2.6)continue;let l=Pn(t.x,a.x0,a.x1),c=Pn(t.z,a.z0,a.z1),h=t.x-l,u=t.z-c,f=Rt(h,u);if(!(f>=e))if(o=1,f>1e-6)t.x=l+h/f*e,t.z=c+u/f*e;else{let d=t.x-a.x0,m=a.x1-t.x,y=t.z-a.z0,g=a.z1-t.z,p=Math.min(d,m,y,g);p===d?t.x=a.x0-e:p===m?t.x=a.x1+e:p===y?t.z=a.z0-e:t.z=a.z1+e}}return o}los(t,e,n,s,r,o,a){let l=s-t,c=o-n,h=(y,g,p,b,_)=>{let v=0,P=1,E,A;if(Math.abs(l)<1e-9){if(t<y||t>g)return!1}else{if(E=(y-t)/l,A=(g-t)/l,E>A){let I=E;E=A,A=I}if(E>v&&(v=E),A<P&&(P=A),v>P)return!1}if(Math.abs(c)<1e-9){if(n<p||n>b)return!1}else{if(E=(p-n)/c,A=(b-n)/c,E>A){let I=E;E=A,A=I}if(E>v&&(v=E),A<P&&(P=A),v>P)return!1}return Math.min(e+(r-e)*v,e+(r-e)*P)<_},u=Math.min(t,s),f=Math.max(t,s),d=Math.min(n,o),m=Math.max(n,o);for(let y of this.L.boxes)if(y.h>.7&&y.x1>u&&y.x0<f&&y.z1>d&&y.z0<m&&!(a&&y.h<2.85)&&h(y.x0,y.x1,y.z0,y.z1,y.h))return!1;for(let y of this.L.gates)if(y.leaf&&Math.abs(y.open)<.45){let g=y.vert?.05:.85,p=y.vert?.85:.05;if(h(y.x-g,y.x+g,y.z-p,y.z+p,2.7))return!1}return!0}keep(t){this.lobby?(t.x=Pn(t.x,-8,8),t.z=Pn(t.z,-6.9,-.6)):(t.x=Pn(t.x,-7*7.5/2+.42,7*7.5/2-.42),t.z=Pn(t.z,-6*7.5/2+.42,6*7.5/2-.42))}clear(t,e,n,s){let r=Rt(n-t,s-e)||1,o=(s-e)/r*.45,a=-(n-t)/r*.45,l=Math.max(0,1-.9/r),c=t+(n-t)*l,h=e+(s-e)*l;for(let u of[-1,1])for(let f of this.G[this.cell(t,e)]){if(f.h<.5)continue;let d=0,m=1,y=1;for(let[g,p,b,_]of[[t+o*u,c-t,f.x0,f.x1],[e+a*u,h-e,f.z0,f.z1]])if(Math.abs(p)<1e-9)(g<b||g>_)&&(y=0);else{let v=(b-g)/p,P=(_-g)/p;v>P&&([v,P]=[P,v]),d=Math.max(d,v),m=Math.min(m,P),d>m&&(y=0)}if(y)return!1}return!0}nav(){let t=105,e=90,n=new Uint8Array(t*e),s=o=>(o%t-(t-1)/2)*.5,r=o=>(Math.floor(o/t)-(e-1)/2)*.5;for(let o=0;o<n.length;o++)this.L.room[this.cell(s(o),r(o))]<0&&(n[o]=2);for(let o of this.L.boxes)if(!(o.h<.3))for(let[a,l]of[[.62,1],[.33,2]]){let c=Math.max(0,Math.ceil((o.x0-a)/.5+(t-1)/2)),h=Math.min(t-1,Math.floor((o.x1+a)/.5+(t-1)/2)),u=Math.max(0,Math.ceil((o.z0-a)/.5+(e-1)/2)),f=Math.min(e-1,Math.floor((o.z1+a)/.5+(e-1)/2));for(let d=u;d<=f;d++)for(let m=c;m<=h;m++){let y=(m-(t-1)/2)*.5,g=(d-(e-1)/2)*.5;Rt(Math.max(o.x0-y,0,y-o.x1),Math.max(o.z0-g,0,g-o.z1))<a-.001&&(n[d*t+m]=Math.max(n[d*t+m],l))}}return this.N_={NW:t,NH:e,b:n,X:s,Z:r,g:new Float32Array(n.length),from:new Int32Array(n.length),tag:new Uint32Array(n.length),run:0}}unblock(){let t=this.L;for(let e=0;e<4;e++){this.N_=null;let{NW:n,NH:s,b:r,X:o,Z:a}=this.nav(),l=t.hatch,c=new Uint8Array(r.length),h=[];for(let v=0;v<r.length;v++)r[v]<2&&Rt(o(v)-l.x,a(v)-l.z+1.9)<.8&&(c[v]=1,h.push(v));for(;h.length;){let v=h.pop(),P=v%n;for(let[E,A]of[[v-1,P>0],[v+1,P<n-1],[v-n,v>=n],[v+n,v<r.length-n]])A&&r[E]<2&&!c[E]&&(c[E]=1,h.push(E))}let u=new Set;for(let v=0;v<r.length;v++)c[v]&&u.add(t.room[this.cell(o(v),a(v))]);let f=t.exit,d=t.room.filter((v,P,E)=>v>=0&&v!==t.vault&&E.indexOf(v)===P&&!u.has(v)),m=0;for(let v=0;v<r.length;v++)c[v]&&Rt(o(v)-f.x,a(v)-f.z)<1&&(m=1);if(!d.length&&m)return;let y=new Set(d),g=v=>{let P=0,E=0;for(let A=Math.max(0,Math.floor((v.z0-.9)/.5+(s-1)/2));A<=Math.min(s-1,Math.ceil((v.z1+.9)/.5+(s-1)/2));A++)for(let I=Math.max(0,Math.floor((v.x0-.9)/.5+(n-1)/2));I<=Math.min(n-1,Math.ceil((v.x1+.9)/.5+(n-1)/2));I++){let w=A*n+I;r[w]>1||(c[w]?P=1:(y.has(t.room[this.cell(o(w),a(w))])||!m&&t.room[this.cell(o(w),a(w))]!==t.vault)&&(E=1))}return P&&E},p=v=>t.hides.some(P=>P.b===v),b=t.boxes.filter(v=>v.m&&v.kind!=="stage"&&!p(v)&&g(v)),_=b.filter(v=>!t.boxesIn.some(P=>P.b===v));if(!_.length){_=b.slice(0,2);for(let v of t.boxesIn)if(_.includes(v.b)){v.open=1,v.t=1,v.has="";for(let P of t.loot)P.box===v.id&&(P.box=-1,P.p=[v.b.x,.3,v.b.z],P.rest=!1)}}if(!_.length)return;for(let v of _)for(let P of t.loot)P.box<0&&P.p[1]>.1&&P.p[0]>v.x0-.3&&P.p[0]<v.x1+.3&&P.p[2]>v.z0-.3&&P.p[2]<v.z1+.3&&(P.rest=!1);_.length&&(t.boxes=t.boxes.filter(v=>!_.includes(v)),this.cleared=(this.cleared||0)+_.length)}}open(t,e,n,s){let r=this.N_||this.nav(),{NW:o,NH:a,b:l}=r,c=Rt(n-t,s-e),h=Math.ceil(c/.22);for(let u=1;u<h;u++){let f=t+(n-t)*u/h,d=e+(s-e)*u/h;if(!(Math.min(u,h-u)*c/h<.45)&&l[Pn(Math.round(d/.5+(a-1)/2),0,a-1)*o+Pn(Math.round(f/.5+(o-1)/2),0,o-1)]>1)return!1}return!0}path(t,e,n,s){let r=this.N_||this.nav(),{NW:o,NH:a,b:l,X:c,Z:h,g:u,from:f,tag:d}=r,m=++r.run,y=(tt,Z)=>Pn(Math.round(Z/.5+(a-1)/2),0,a-1)*o+Pn(Math.round(tt/.5+(o-1)/2),0,o-1),g=(tt,Z)=>{let C=y(tt,Z);if(l[C]<2)return C;let Y=C%o,O=Math.floor(C/o),G=this.L.room[this.cell(tt,Z)],lt=-1,B=1e9;for(let N=-7;N<=7;N++)for(let q=-7;q<=7;q++){let H=Y+q,K=O+N;if(H<0||K<0||H>=o||K>=a)continue;let pt=K*o+H;if(l[pt]>1)continue;let gt=Rt(c(pt)-tt,h(pt)-Z)+(this.L.room[this.cell(c(pt),h(pt))]===G?0:6);gt<B&&(B=gt,lt=pt)}return lt},p=g(t,e),b=g(n,s);if(p<0)return[[n,s]];let _=b>=0?b%o:0,v=b>=0?Math.floor(b/o):0,P=tt=>{let Z=Math.abs(tt%o-_),C=Math.abs(Math.floor(tt/o)-v);return(Math.max(Z,C)+.41*Math.min(Z,C))*.5},E=[],A=[],I=(tt,Z)=>{let C=E.length;for(E.push(tt),A.push(Z);C;){let Y=C-1>>1;if(A[Y]<=Z)break;E[C]=E[Y],A[C]=A[Y],C=Y}E[C]=tt,A[C]=Z},w=()=>{let tt=E[0],Z=E.pop(),C=A.pop(),Y=E.length;if(Y){let O=0;for(;;){let G=2*O+1;if(G>=Y||(G+1<Y&&A[G+1]<A[G]&&G++,A[G]>=C))break;E[O]=E[G],A[O]=A[G],O=G}E[O]=Z,A[O]=C}return tt};u[p]=0,f[p]=-1,d[p]=m,I(p,P(p));let x=p,M=1e9,z=!1;for(;E.length;){let tt=w();if(d[tt]!==m||u[tt]<0)continue;if(tt===b){x=tt,z=!0;break}let Z=P(tt),C=u[tt];Z<M&&(M=Z,x=tt),u[tt]=-C-1e-6;let Y=tt%o,O=Math.floor(tt/o);for(let G=-1;G<=1;G++)for(let lt=-1;lt<=1;lt++){if(!lt&&!G)continue;let B=Y+lt,N=O+G;if(B<0||N<0||B>=o||N>=a)continue;let q=N*o+B;if(l[q]>1||lt&&G&&(l[O*o+B]>1||l[N*o+Y]>1)||d[q]===m&&u[q]<0)continue;let H=C+(lt&&G?.7071:.5)*(l[q]?1.7:1);(d[q]!==m||H<u[q])&&(d[q]=m,u[q]=H,f[q]=tt,I(q,H+P(q)))}}let U=[];for(let tt=x;tt>=0;tt=f[tt])U.push([c(tt),h(tt),l[tt]]);U.reverse();let W=(tt,Z)=>{let C=Rt(Z[0]-tt[0],Z[1]-tt[1]),Y=Math.ceil(C/.2);for(let O=1;O<Y;O++)if(l[y(tt[0]+(Z[0]-tt[0])*O/Y,tt[1]+(Z[1]-tt[1])*O/Y)]>(tt[2]||Z[2]?1:0))return!1;return!0},V=[],J=0;for(;J<U.length-1;){let tt=Math.min(U.length-1,J+24);for(;tt>J+1&&!W(U[J],U[tt]);)tt--;V.push([U[tt][0],U[tt][1]]),J=tt}for(z&&(V.length&&Rt(V.at(-1)[0]-n,V.at(-1)[1]-s)<.5&&V.pop(),V.push([n,s]));V.length>1&&this.clear(t,e,V[1][0],V[1][1]);)V.shift();return V}hidden(t){return t.hid>=0||t.low>0}step(t,e){if(!this.over){this.t+=t;for(let n of this.ps){let s=e[n.id]||G_;if(n.remote||this.guest&&n!==this.me){!this.guest&&!n.away&&this.act(n,s);continue}if(!n.away){if(n.out){this.ghost(t,n,s);continue}this.move(t,n,s),this.trolley(t,n,s),this.guest||this.act(n,s)}}if(this.doors(t),this.guest){this.time-=this.lobby?0:t;return}if(this.lobby){this.things(t),this.screams(t);return}this.time-=t,this.things(t),this.toys(t);for(let n of this.ps)n.safe=Math.max(0,n.safe-t),(n.vt-=t)<=0&&n.voice>.22&&!n.out&&!n.away&&(n.vt=.5,this.noise(3.5+n.voice*13,n.x,n.z,"voice"));this.maker(t),this.u&&this.understudy(t);for(let n of this.c)n.k==="teeth"?this.teeth(t,n):this.spot(t,n);this.happen(t),this.copycat(t),this.screams(t);for(let n of this.live()){let s=this.st[n.id];this.hidden(n)&&(s.hid+=t),n.dance&&(s.dance+=t)}if(this.chime-=t,this.dim-=t,this.phase==="steal"&&this.time<=0)this.money>=this.quota?this.escape():this.end("late");else if(this.phase==="escape"){let n=this.L.exit;for(let s of this.live())if(Rt(s.x-n.x,s.z-n.z)<n.r&&s.y<1.4&&!s.carried){for(let r of s.sack)this.bankIt(r,s);s.sack=[],s.hold&&xe[s.hold.k]&&(this.bankIt(s.hold,s),s.hold=null),s.away=!0,this.say("away",{p:s.id}),this.m.tgt===s.id&&this.go("patrol",{path:[],tgt:null}),this.check()}this.time<=0&&!this.over&&this.end(this.ps.some(s=>s.away)?"win":"shut")}}}headOf(t,e){let n=e?.82:-.82,s=Math.sin(t.ry),r=Math.cos(t.ry);return[t.x+r*n+s*.1,1.75,t.z-s*n+r*.1]}screams(t){this.L.racks.forEach((e,n)=>{let s=e.sc;if(!s||s.done)return;let[r,o,a]=this.headOf(e,s.w),l=this.live().find(c=>!c.crouch&&!this.hidden(c)&&!c.carried&&!c.hang&&c.y<1&&Rt(c.x-r,c.z-a)<1.75);s.t=l?s.t+t:Math.max(0,s.t-t),!(s.t<.22)&&(s.done=1,this.say("scream",{p:l.id,id:n,w:s.w,x:r,y:o,z:a}),this.lobby||(this.noise(27,r,a,"scream"),this.st[l.id].scare=(this.st[l.id].scare||0)+1))})}copycat(t){let e=this.R,n=this.cc;if(!n){if(this.phase!=="steal"||(this.cp-=t)>0)return;let h=this.live().filter(p=>!p.carried&&p.hid<0),u=p=>Math.min(60,...this.ps.filter(b=>b!==p&&!b.out&&!b.away).map(b=>Rt(b.x-p.x,b.z-p.z))),f=[...h].sort((p,b)=>u(b)-u(p))[0];if(!f){this.cp=8;return}let d=this.ps.filter(p=>p!==f),m=d.length?d[Math.floor(e()*d.length)]:f,y=this.cells.filter(p=>{let b=Rt(se(p)-f.x,re(p)-f.z);return b>7&&b<19&&!this.L.boxes.some(_=>se(p)>_.x0-.5&&se(p)<_.x1+.5&&re(p)>_.z0-.5&&re(p)<_.z1+.5)&&!this.live().some(_=>this.los(_.x,1.5,_.z,se(p),1.3,re(p)))}),g=y[Math.floor(e()*y.length)];if(g===void 0){this.cp=5;return}this.cc={n:++this.ccn,x:se(g),z:re(g),yaw:0,s:"walk",by:f.id,as:m.id,t:48,path:[],re:0,walk:0,sp:0,talk:2+e()*3,act:0};return}n.t-=t;let s=this.P(n.by);if(n.s==="bite"){n.sp=0,n.t<=0&&this.uncopy(130);return}if(!s||s.out||s.away||s.carried||this.phase!=="steal"){this.uncopy(40);return}let r=s.x-n.x,o=s.z-n.z,a=Rt(r,o),l=this.los(n.x,1.3,n.z,s.x,s.y+1,s.z);if(n.t<=0&&(a>5||!l)){this.uncopy(70);return}if(n.t<-14){this.uncopy(70);return}(n.talk-=t)<=0&&a<15&&(n.talk=5+e()*5,this.say("mimic",{as:n.as,x:n.x,z:n.z}));let c=n.s!=="walk"?0:l?3.1:.9;if(l&&a<3.3&&n.s==="walk"&&(n.s="act",n.act=2.6+e()*2.2),n.s==="act"){n.sp=0,n.yaw+=Vs(Math.atan2(-r,-o)-n.yaw)*Math.min(1,t*6),(n.act-=t)<=0&&(n.s="creep"),a>6&&(n.s="walk");return}if(n.s==="creep"&&(a>6||!l)&&(n.s="walk"),a<1.05&&s.y<1&&l&&!this.hidden(s)){n.s="bite",n.t=1.1,n.yaw=Math.atan2(-r,-o),this.say("copybite",{p:s.id,as:n.as,x:n.x,z:n.z}),this.drop(s),this.letGo(s);let h=0;for(let u of s.sack){let f=h++*2.1;u.gone=!1,u.rest=!1,u.p=[s.x,1,s.z],u.v=[Math.sin(f)*2.4,3,Math.cos(f)*2.4]}s.sack=[],this.push(s,r/(a||1)*7,2.4,o/(a||1)*7,1),this.noise(28,n.x,n.z,"copycat"),this.st[s.id]&&(this.st[s.id].fool=(this.st[s.id].fool||0)+1);return}if(a>c){(n.re-=t)<=0&&(n.re=.45,n.path=l&&this.open(n.x,n.z,s.x,s.z)?[[s.x,s.z]]:this.path(n.x,n.z,s.x,s.z));let h=n.path[0];if(n.sp=0,h){let u=h[0]-n.x,f=h[1]-n.z,d=Rt(u,f)||1;if(d<.3)n.path.shift();else{let m=n.s==="creep"?1.7:2.7,y=Math.min(d,m*t);n.x+=u/d*y,n.z+=f/d*y,n.walk+=y,n.sp=m,n.yaw+=Vs(Math.atan2(-u,-f)-n.yaw)*Math.min(1,t*8),this.solid(n,.24,0),this.keep(n)}}}}uncopy(t){let e=this.cc;e&&(this.say("copygone",{x:e.x,z:e.z}),this.cc=null,this.cp=t+this.R()*70)}happen(t){if(this.phase!=="steal"||(this.nextEv-=t)>0)return;let e=this.R,n=this.mod==="storm"?e()<.75?"thunder":"phone":["chime","phone","dim","slam","phone","chime"][Math.floor(e()*6)];if(this.nextEv=this.mod==="storm"?11+e()*16:60+e()*70,n==="chime"){this.chime=8;let s=this.L.boxes.filter(o=>o.kind==="clock"),r=s[Math.floor(e()*s.length)];this.say("chime",{x:r?.x||0,z:r?.z||0})}else if(n==="thunder")this.chime=3.2,this.say("thunder",{});else if(n==="dim")this.dim=13,this.say("dim",{});else if(n==="slam"){for(let s of this.L.gates)s.leaf&&(s.t=0);this.say("slam",{})}else{let s=this.cells[Math.floor(e()*this.cells.length)],r={x:se(s)+(e()-.5)*4,z:re(s)+(e()-.5)*4};this.solid(r,.3,0),this.fx.push({id:this.fxid++,k:"phone",x:r.x,z:r.z,t:17,w:0,by:-1}),this.say("phone",{x:r.x,z:r.z})}}check(){this.over||this.lobby||this.guest||!this.ps.length||this.live().length||this.end(this.ps.some(t=>t.away)?"win":"caught")}end(t){this.over||(this.over=t,this.say("over",{w:t}))}escape(t){this.phase="escape";{let e=t||this.ps[0],n=this.path(e.x,e.z,this.L.exit.x,this.L.exit.z),s=0,r=[e.x,e.z];for(let o of n)s+=Rt(o[0]-r[0],o[1]-r[1]),r=o;this.time=Math.round(45+s/1.9)}this.m.calm=0,this.say("escape",{p:t?.id}),["patrol","search","hunt"].includes(this.m.s)&&(this.m.path=[]),this.m.sniff=3}ghost(t,e,n){let s=[-Math.sin(e.yaw),-Math.cos(e.yaw)];e.x+=(s[0]*n.f-s[1]*n.s)*5*t,e.z+=(s[1]*n.f+s[0]*n.s)*5*t,this.keep(e),e.y+=((n.up?3:n.down?.5:2)-e.y)*t*2}move(t,e,n){let s=this.m;e.stun=Math.max(0,e.stun-t),n.lampT&&e.arms[0]&&(e.lamp=!e.lamp,this.say("click",{p:e.id}));let r=[-Math.sin(e.yaw),-Math.cos(e.yaw)],o=[-r[1],r[0]],a=r[0]*n.f+o[0]*n.s,l=r[1]*n.f+o[1]*n.s,c=Rt(a,l);c>1&&(a/=c,l/=c);let h=c>.1||n.up||n.down&&e.hang||n.grab||n.throw||n.stash;if(e.still=h||(n.look||0)>1.3?0:e.still+t,e.wish=[a,l],e.sp=0,e.running=!1,n.dance&&(e.dance=e.dance?0:1),e.dance&&(c>.1||n.up||e.stun>0||e.hid>=0||e.hold)&&(e.dance=0),e.dance&&(e.still=0),e.carried){e.x=s.x-Math.sin(s.yaw+1.2)*.7,e.z=s.z-Math.cos(s.yaw+1.2)*.7,e.y=1,e.vx=e.vy=e.vz=0,e.wig=h?Math.min(1,e.wig+t):Math.max(0,e.wig-t*.5);return}if(e.by>=0){let _=this.P(e.by);if(_&&!_.out&&!_.away&&Rt(_.x-e.x,_.z-e.z)<3.2){e.x+=(_.x-Math.sin(_.yaw)*.95-e.x)*.3,e.z+=(_.z-Math.cos(_.yaw)*.95-e.z)*.3,e.y=_.y+.4,this.solid(e,.25,e.y),e.vx=e.vy=e.vz=0,e.hang=e.crouch=!1,e.ground=!1,e.wrig=n.up?e.wrig+t:0;return}}if(e.hid>=0){let _=this.L.hides[e.hid];e.x=_.x,e.z=_.z,e.y=_.type==="peg"?.25:.05,e.vx=e.vy=e.vz=0,e.hang=e.crouch=!1,e.ground=!0;return}e.stun>0&&(a*=.1,l*=.1);let u=(e.hold?xe[e.hold.k]?.w||.3:0)+e.sack.reduce((_,v)=>_+(xe[v.k]?.w||.5)*.5,0)+(e.grabs>=0?1.6:0),f=(e.crouch?1.75:n.run&&!e.tired&&c>.1&&e.leg?5.4:3.2)*(e.leg?e.leg===2?.88:1:.7)*(e.bit?.75:1)*(e.burst>0?1.16:1)/(1+u*.1);e.burst=Math.max(0,e.burst-t),e.running=e.ground&&!!n.run&&!e.tired&&c>.1&&!!e.leg&&!e.crouch&&e.stun<=0,e.running?(e.stam-=t/8,e.stam<=0&&(e.stam=0,e.tired=1)):(e.stam=Math.min(1,e.stam+t/8),e.stam>.35&&(e.tired=0));let d=e.tr,m=e.x,y=e.y,g=e.z;if(e.hang?(e.grip-=e.y>.6?t/(12+4*this.up.string)*(1+u*.15):0,e.grip<=0?(e.grip=0,e.noGrip=1,e.hang=!1,this.say("grip",{p:e.id})):n.down&&(e.hang=!1,e.soft=1)):(e.grip=Math.min(1,e.grip+t/5),e.grip>.35&&(e.noGrip=0)),n.up&&!e.hang&&e.stun<=0&&!e.low&&!e.noGrip&&(e.hang=!0,e.ground=!1,this.say("up",{p:e.id})),e.hang){e.crouch=!1;let _=n.up?2.9/(1+u*.2):0;e.vy+=(_-e.vy)*(1-Math.exp(-t*8));let v=(2.75+this.up.string*.5)*(1-.75*d.v),P=d.x+a*v,E=d.z+l*v;e.vx+=((P-e.x)*7-e.vx*2.6)*t,e.vz+=((E-e.z)*7-e.vz*2.6)*t,e.y+=e.vy*t,e.y>2.95&&(e.y=2.95,e.vy=0)}else{let _=1-Math.exp(-t*(e.ground?e.stun>0?4:13:2));e.vx+=(a*f-e.vx)*_,e.vz+=(l*f-e.vz)*_,e.vy-=this.g*t,e.y+=e.vy*t,e.y>3.3&&(e.y=3.3,e.vy=Math.min(0,e.vy)),e.crouch=!!n.down||e.low>0}e.x+=e.vx*t,e.z+=e.vz*t,e.y<1.9&&this.swing(e,.3,e);let p=this.solid(e,.3,e.y,e.crouch&&e.y<.3);if(this.keep(e),p){let _=Rt(e.vx,e.vz);e.vx=(e.x-m)/t,e.vz=(e.z-g)/t,e.hang&&_>3.2&&(this.say("bump",{p:e.id,n:_}),this.noise(_*1.6,e.x,e.z,"bump"))}if(e.low=0,e.crouch&&e.y<.3)for(let _ of this.L.boxes)_.crawl&&e.x>_.x0-.12&&e.x<_.x1+.12&&e.z>_.z0-.12&&e.z<_.z1+.12&&(e.low=_.crawl);if(e.fly>0){e.fly-=t;let _=this.m;!this.guest&&!this.lobby&&Rt(e.x-_.x,e.z-_.z)<.95&&e.y<2.7&&!["sleep","dizzy","slip"].includes(_.s)&&(e.fly=0,this.freeAll(),this.go("dizzy",{dur:5,tgt:null}),this.say("bonk",{x:_.x,z:_.z,by:"friend"}))}let b=e.low?0:this.floorAt(e.x,e.z,Math.max(y,e.y));if(e.y<=b){let _=-e.vy;!e.ground&&_>3.6&&(this.say("land",{p:e.id,n:_}),this.noise(_*(e.soft?.6:1.3),e.x,e.z,"thud")),e.soft=0,e.y=b,e.vy=0,n.up||(e.hang=!1),e.ground=!e.hang}else e.hang||(e.ground=e.y<b+.02);if(e.hang){let _=6.3+this.up.string,v=O_-e.y-1.9,P=Math.sqrt(Math.max(1,_*_-v*v)),E=e.x-d.x,A=e.z-d.z,I=Rt(E,A);e.tight=I/P,I>P&&(e.x=d.x+E/I*P,e.z=d.z+A/I*P)}else e.tight=0;if(e.ground){let _=Rt(e.x-m,e.z-g)/t;e.sp=_;let v=Math.floor(e.walk/1.15);e.walk+=_*t,Math.floor(e.walk/1.15)>v&&(this.say("step",{p:e.id,run:e.running,soft:e.crouch,peg:e.leg===2}),e.crouch||this.noise((e.running?9:3.2)*(e.leg===2?1.5:1),e.x,e.z,"step"),e.sack.length&&e.running&&(this.say("rattle",{p:e.id}),this.noise(7+e.sack.length*1.5,e.x,e.z,"sack")))}else e.sp=Rt(e.vx,e.vy,e.vz)}eyeH(t){return t.low?Math.max(.34,t.low-.2):t.crouch?.85:t.hid>=0&&this.L.hides[t.hid].type==="peg"?1.5:B_}eye(t){return[t.x,t.y+this.eyeH(t),t.z]}dir(t){let e=Math.cos(t.pitch);return[-Math.sin(t.yaw)*e,Math.sin(t.pitch),-Math.cos(t.yaw)*e]}act(t,e){if(t.out){t.aim=null;return}let n=this.eye(t),s=this.dir(t);if(t.carried){t.aim=null,t.wig>.9&&(t.carried=!1,t.wig=0,this.push(t,0,0,0,0),t.safe=5,this.go("dizzy",{dur:3.2,tgt:null}),this.say("wriggle",{p:t.id}));return}if(t.by>=0){if(t.aim=null,t.wrig>.8){t.wrig=0;let a=this.P(t.by);this.letGo(a),this.say("wriggle",{p:t.id,by:"friend"})}return}if(t.bit){if(t.aim=null,e.grab&&++t.pry>=5){let a=this.c[t.bit-1];t.pry=0,a&&this.spit(a,t,s)}if(e.grab&&this.say("pry",{p:t.id}),e.grab)return}if(t.grabs>=0){t.aim=null;let a=this.P(t.grabs);!a||a.by!==t.id||Rt(a.x-t.x,a.z-t.z)>3.2||a.out||a.hid>=0||!t.arms[1]?this.letGo(t):e.throw?(this.letGo(t),a.fly=1.4,this.push(a,s[0]*10+t.vx*.5,Math.max(1.5,s[1]*8+3.4),s[2]*10+t.vz*.5,.5),this.st[t.id].toss++,this.say("yeet",{p:a.id,by:t.id}),this.noise(8,t.x,t.z,"throw")):e.grab&&(this.letGo(t),this.push(a,0,0,0,0));return}if(e.eq!==void 0&&e.eq!==null&&(t.eq=e.eq&&t.toys[e.eq]>0&&(t.arms[1]||e.eq==="glue")&&!this.lobby?t.eq===e.eq?null:e.eq:null),t.hid>=0){t.aim=null,(e.grab||!t.remote&&(e.up||e.throw))&&this.unhide(t);return}if(t.aim=t.stun>0?null:this.target(t,n,s),e.throw&&t.hold){let a=t.hold,l=9.5/(1+(xe[a.k]?.w||.3)*.35);this.drop(t),a.v=[s[0]*l+t.vx*.5,s[1]*l+1.6,s[2]*l+t.vz*.5],this.say("throw",{p:t.id})}else if(e.throw&&t.eq)t.eq=null;else if(e.grab&&t.stun<=0)if(t.hold){let a=t.hold;this.drop(t),a.v=[t.vx*.4,0,t.vz*.4],this.say("place",{p:t.id})}else t.eq?this.play(t,n,s):t.aim&&this.use(t,t.aim);if(e.stash&&t.hold&&xe[t.hold.k])if(xe[t.hold.k].big)this.say("no",{p:t.id,why:"Too big for the sack"});else if(t.sack.length>=4+this.up.sack*2)this.say("no",{p:t.id,why:"Sack is full"});else{let l=t.hold;this.drop(t),t.sack.push(l),l.gone=!0,l.rest=!0,this.say("stash",{p:t.id,k:l.k})}let r=this.L.hatch,o=Rt(t.x-r.x,t.z-r.z);if(t.home=o<r.r+.6&&t.y<1,t.home){if(t.sack.length){for(let a of t.sack)this.bankIt(a,t);t.sack=[]}e.leave&&!t.hold&&this.phase==="steal"&&this.money>=this.quota&&this.escape(t)}}letGo(t){if(!t||t.grabs<0)return;let e=this.P(t.grabs);t.grabs=-1,e&&(e.by=-1,e.wrig=0)}drop(t){let e=t.hold;e&&(t.hold=null,e.held=-1,e.lp=t.id,e.rest=!1,e.v=[0,0,0])}bankIt(t,e){t.gone=!0,t.held=-1;let n=Math.max(1,Math.round(t.val));this.money+=n,this.say("cash",{p:e?.id,k:t.k,n}),this.money>=this.quota&&!this.met&&(this.met=1,this.say("quota"))}target(t,e,n){let s=null,r=null,o=1e9,a=t.hang?3.1:2.6,l=(c,h,u,f,d)=>{let m=c-e[0],y=h-e[1],g=u-e[2],p=m*n[0]+y*n[1]+g*n[2];if(p<.1||p>a)return;let b=Rt(m-n[0]*p,y-n[1]*p,g-n[2]*p);b<f&&b*2+p*.4<o&&(o=b*2+p*.4,r=d,s=[c,h,u])};for(let c of this.loot)!c.gone&&c.held<0&&c.box<0&&l(c.p[0],c.p[1]+.18,c.p[2],.38,{o:c});for(let c of this.L.boxesIn)c.open||l(c.x,c.y,c.z,.6,{c});for(let c of this.L.hides)c.by<0&&l(c.x,1.35,c.z,c.type==="peg"?.32:.75,{h:c});if(t.arms[1]&&t.grabs<0)for(let c of this.ps)c!==t&&!c.out&&!c.away&&c.hid<0&&c.by<0&&c.grabs!==t.id&&!c.carried&&l(c.x,c.y+1,c.z,.42,{q:c});for(let c of this.L.stations)l(c.x,c.y+.15,c.z,.45,{s:c});if(this.m.s==="sleep"&&!this.m.robbed&&l(this.m.x,.8,this.m.z,.8,{m:1}),r&&!this.lobby&&(r.o||r.q||r.c)){let c=1-.25/Math.max(.3,Rt(s[0]-e[0],s[2]-e[2]));if(!this.los(e[0],e[1],e[2],e[0]+(s[0]-e[0])*c,s[1],e[2]+(s[2]-e[2])*c,1))return null}return r}use(t,e){if(e.q){let s=e.q;this.letGo(s),t.grabs=s.id,s.by=t.id,s.hang=!1,s.wrig=0,t.eq=null,this.say("nab",{p:s.id,by:t.id});return}if(e.s){this.say("station",{p:t.id,id:e.s.id,kind:e.s.type,n:e.s.n});return}if(e.m){this.m.robbed=1,this.bankIt({val:60,k:"wallet"},t),this.say("pick",{p:t.id});return}if(e.h){let s=e.h,r=this.m.tgt===t.id&&this.m.s==="chase"&&(this.m.lost||0)<1.3;s.by=t.id,s.open=1,t.hid=s.id,t.eq=null,t.still=0,t.hold&&this.drop(t),t.vx=t.vz=0,t.yaw=s.ry+Math.PI,t.pitch=0,t.x=s.x,t.z=s.z,this.say("hide",{p:t.id,id:s.id,yaw:t.yaw,x:s.x,z:s.z}),this.noise(3,s.x,s.z,"door"),r&&(this.m.knows=t.id);return}if(e.c){if(e.c.open=1,this.say("open",{p:t.id,id:e.c.id,x:e.c.x,z:e.c.z}),this.noise(4.5,e.c.x,e.c.z,"creak"),e.c.has==="jack")this.say("jack",{p:t.id,id:e.c.id}),this.noise(22,e.c.x,e.c.z,"jack");else for(let s of this.loot)s.box===e.c.id&&(s.box=-1,s.p[1]=e.c.y);e.c.has||this.say("empty",{p:t.id});return}let n=e.o;if(n.k==="limb"){let s=this.P(n.who)||t;if(s!==t&&n.part!=="head"&&Rt(s.x-t.x,s.z-t.z)>3){t.hold=n,n.held=t.id,n.rest=!1,this.say("grab",{p:t.id,k:"limb"});return}if(n.part==="head"){t.hold=n,n.held=t.id,n.rest=!1,this.say("grab",{p:t.id,k:"limb"});return}this.mend(s,n);return}if(n.toy){if(t.toys[n.k]>=9)return;t.toys[n.k]+=en[n.k].per,n.gone=!0,this.say("toy",{p:t.id,k:n.k});return}if(!t.arms[1]&&xe[n.k].big){this.say("no",{p:t.id,why:"You need both hands"});return}t.hold=n,n.held=t.id,n.rest=!1,n.grace=.8,n.hv=[0,0,0],this.say("grab",{p:t.id,k:n.k,v:Math.round(n.val)}),n.k==="chicken"&&this.noise(6,t.x,t.z,"chicken")}hurt(t){return t.arms[1]?t.arms[0]?t.leg?null:["leg","leg","leg"]:[0,"left arm","arm"]:[1,"right arm","arm"]}worn(t){return this.hurt(t)||(t.arms[1]===2?[1,"right arm","arm"]:t.arms[0]===2?[0,"left arm","arm"]:t.leg===2?["leg","leg","leg"]:null)}price(t){return V_[t]+5*Math.min(6,this.night-1)}restring(t){let e=this.worn(t);if(!e)return this.say("no",{p:t.id,why:"All your strings are fine"});let n=this.price(e[2]);if(this.bank<n)return this.say("no",{p:t.id,why:`A new ${e[1]} costs $${n}. Try the scrap box`});this.bank-=n,e[0]==="leg"?t.leg=1:t.arms[e[0]]=1,this.say("fixed",{p:t.id,part:e[0],paid:n})}scrap(t){let e=this.hurt(t);if(!e)return this.say("no",{p:t.id,why:this.worn(t)?"You already look ridiculous":"You\u2019re not missing anything"});e[0]==="leg"?t.leg=2:t.arms[e[0]]=2,this.say("scrap",{p:t.id,part:e[0]})}mend(t,e){e.part==="leg"?t.leg=e.junk?2:1:t.arms[e.part]=e.junk?2:1,e.gone=!0,e.held=-1,this.say("fixed",{p:t.id,part:e.part})}unhide(t){let e=this.L.hides[t.hid];if(!e)return;e.by=-1,e.open=1,t.hid=-1;let n={x:e.fx,z:e.fz};this.solid(n,.3,0),t.x=n.x,t.z=n.z,t.y=0,t.safe=Math.max(t.safe,.4),this.say("unhide",{p:t.id,id:e.id,x:t.x,z:t.z}),e.type==="ward"&&this.noise(4,e.x,e.z,"door")}push(t,e,n,s,r){t.vx=e,t.vy=n,t.vz=s,t.stun=Math.max(t.stun,r),t.hang=!1,n>0&&(t.ground=!1),t.remote&&this.say("push",{p:t.id,vx:e,vy:n,vz:s,stun:r,x:t.x,y:t.y,z:t.z})}buy(t,e){let n=Ai[t],s=en[t],r=n?n.$*(this.up[t]+1):s.$;if(n&&this.up[t]>=3)return this.say("no",{p:e.id,why:"You have the best one"});if(this.bank<r)return this.say("no",{p:e.id,why:`You need $${r-this.bank} more`});this.bank-=r,n?this.up[t]++:e.toys[t]+=s.per,this.say("bought",{p:e.id,id:t})}play(t,e,n){let s=t.eq,r=this.m;if(!s||t.toys[s]<=0)return;if(s==="glue"){let c=this.worn(t)?.[0]??null;if(c===null){this.say("no",{p:t.id,why:"You\u2019re all in one piece"});return}let h=this.loot.find(u=>u.k==="limb"&&!u.gone&&u.who===t.id&&u.part===c)||{part:c};t.toys.glue--,t.toys.glue||(t.eq=null),this.mend(t,h);return}if(t.toys[s]--,t.toys[s]||(t.eq=null),s==="popgun"){this.say("pop",{p:t.id,e,l:n}),this.noise(7,t.x,t.z,"pop");let c=(d,m,y,g,p)=>{let b=1e9;for(let _=0;_<=6;_++){let v=m+(y-m)*_/6,P=d-e[0],E=v-e[1],A=g-e[2],I=P*n[0]+E*n[1]+A*n[2];I>.2&&I<16&&Rt(P-n[0]*I,E-n[1]*I,A-n[2]*I)<p&&(b=Math.min(b,I))}return b<1e9&&this.los(e[0],e[1],e[2],d,y*.7,g,1)?b:1e9},h=[[c(r.x,.5,2.6,r.z,.6),"m"]];this.u?.s==="creep"&&h.push([c(this.u.x,.4,1.7,this.u.z,.5),"u"]),this.cc&&this.cc.s!=="bite"&&h.push([c(this.cc.x,.5,1.6,this.cc.z,.38),"cc"]);for(let d of this.c)d.s!=="off"&&h.push([d.k==="spot"?c(d.x,3.1,3.8,d.z,.6):c(d.x,.1,.5,d.z,.35),d]);for(let d of this.live())d!==t&&d.hid<0&&h.push([c(d.x,d.y+.3,d.y+1.6,d.z,.4),d]);h.sort((d,m)=>d[0]-m[0]);let[u,f]=h[0];if(u<1e9){let d=this.st[t.id];if(f==="cc"||(f==="m"||f==="u"||f?.k?d.bonk++:d.ff++),f==="cc"){let m=this.cc;d.bonk++,d.sharp||(d.sharp=0),d.sharp++,this.say("copyhit",{p:t.id,x:m.x,z:m.z,as:m.as});let y=["mic","glove","whistle","trophy"][Math.floor(this.R()*4)];this.loot.push({id:this.loot.length,k:y,xtra:1,val:y==="trophy"?70:45,p:[m.x,1.1,m.z],v:[0,3,0],rest:!1,box:-1,ry:0,gone:!1,held:-1}),this.uncopy(130)}else f?.k?f.k==="spot"?(f.s="off",f.t=28,this.say("pop2",{x:f.x,z:f.z})):this.spit(f,this.P(f.by),n,26):f==="m"?(this.freeAll(),this.go("dizzy",{dur:6.5,tgt:null}),this.say("bonk",{x:r.x,z:r.z})):f==="u"?this.banish("bonk"):(this.push(f,n[0]*5,3,n[2]*5,1.1),this.drop(f),this.say("bonked",{p:f.id,x:f.x,z:f.z}))}return}let o=t.x+n[0]*1.1,a=t.z+n[2]*1.1,l={x:o,z:a};this.solid(l,.2,.1),this.fx.push({id:this.fxid++,k:s,x:l.x,z:l.z,t:{music:20,marbles:90,monkey:15}[s],w:s==="monkey"?2.5:0,by:t.id}),this.say("put",{p:t.id,k:s,x:l.x,z:l.z})}freeAll(){for(let t of this.ps)t.carried&&(t.carried=!1,t.wig=0,this.push(t,0,0,0,0),t.safe=4)}toys(t){let e=this.m;for(let n of this.fx){n.t-=t;let s=Rt(n.x-e.x,n.z-e.z);if(n.k==="phone"&&(n.w-=t,n.w<=0)){n.w=2.4,this.say("ring",{x:n.x,z:n.z}),s<40&&["patrol","search","hunt"].includes(e.s)&&this.go("lured",{path:this.path(e.x,e.z,n.x,n.z),fx:n.id});for(let r of this.c)r.k==="teeth"&&r.s==="idle"&&Rt(r.x-n.x,r.z-n.z)<9&&(r.wake=1)}if(n.k==="monkey"&&(n.w-=t,n.w<=0&&(n.w=.45,this.say("monkey",{x:n.x,z:n.z}),s<24&&!["sleep","dizzy","slip","snip","carry","lured"].includes(e.s)&&!(e.s==="chase"&&s>9)&&this.go("lured",{path:this.path(e.x,e.z,n.x,n.z),fx:n.id}))),n.k==="music"&&s<7&&!["sleep","dizzy","slip"].includes(e.s)&&(n.w+=t,n.w>(e.s==="chase"?1.6:.9)&&(this.freeAll(),e.robbed=0,this.go("sleep",{dur:Math.max(7,n.t+3),tgt:null}),this.say("sleep",{x:e.x,z:e.z}),n.w=-99)),n.k==="marbles"){if(s<1.15&&!["sleep","dizzy","slip"].includes(e.s)&&e.speed>.5)this.freeAll(),this.go("slip",{dur:5.5,tgt:null}),this.say("slip",{x:e.x,z:e.z}),n.t=0;else for(let r of this.live())if(r.ground&&!r.crouch&&r.sp>2&&r.hid<0&&Rt(n.x-r.x,n.z-r.z)<.95&&(r.id!==n.by||n.t<88)&&r.by<0){this.push(r,r.vx*1.4,3,r.vz*1.4,1.3),this.drop(r),this.say("slipped",{p:r.id,x:r.x,z:r.z}),this.noise(10,r.x,r.z,"fall"),n.t=0;break}}}this.fx=this.fx.filter(n=>n.t>0)}trolley(t,e){let n=e.tr,s=0;if(e.hang){let o=e.wish,a=e.hold&&xe[e.hold.k]?.w||0,l=(3.7+this.up.trolley*.8)*(e.burst>0?1.5:1)/(1+a*.15)*t*(Rt(...o)>.2?1:0);for(let c=0;c<3&&l>1e-5;c++){let h=n.t<1e-4?n.a:n.t>.9999?n.b:-1;if(h>=0){let m=.5,y=-1;for(let g of this.adj[h]){let p=((se(g)-se(h))*o[0]+(re(g)-re(h))*o[1])/7.5;p>m&&(m=p,y=g)}if(y<0)break;n.a=h,n.b=y,n.t=0}let u=((se(n.b)-se(n.a))*o[0]+(re(n.b)-re(n.a))*o[1])/7.5;if(Math.abs(u)<.42)break;let f=Pn(n.t+Math.sign(u)*l/7.5,0,1),d=Math.abs(f-n.t)*7.5;if(n.t=f,l-=d,s+=d,d<1e-6)break}}else{let o=null,a=1e9;for(let[h,u]of this.L.rails){let f=se(h),d=re(h),m=se(u)-f,y=re(u)-d,g=Pn(((e.x-f)*m+(e.z-d)*y)/(7.5*7.5),0,1),p=Rt(f+m*g-e.x,d+y*g-e.z);p<a-1e-6&&(a=p,o={a:h,b:u,t:g})}let l=Rt(n.x-e.x,n.z-e.z),c=(6.4+this.up.trolley+Math.max(0,l-4)*6)*t;for(let h=0;h<4&&c>1e-5;h++){let u=n.a===o.a&&n.b===o.b?o.t:n.a===o.b&&n.b===o.a?1-o.t:-1,f=g=>Math.min(this.D[g][o.a]+o.t*7.5,this.D[g][o.b]+(1-o.t)*7.5),d=u>=0?u:n.t*7.5+f(n.a)<(1-n.t)*7.5+f(n.b)?0:1,m=(d-n.t)*7.5,y=Math.min(Math.abs(m),c);if(n.t+=Math.sign(m)*y/7.5,c-=y,s+=y,Math.abs(d-n.t)<1e-5&&u<0){let g=d?n.b:n.a;if(g===o.a||g===o.b)n.a=g,n.b=g===o.a?o.b:o.a,n.t=0;else{let p=this.adj[g][0],b=1e9;for(let _ of this.adj[g])f(_)<b&&(b=f(_),p=_);n.a=g,n.b=p,n.t=0}}else if(u>=0&&Math.abs(m)<=y+1e-6)break}}n.x=se(n.a)+(se(n.b)-se(n.a))*n.t,n.z=re(n.a)+(re(n.b)-re(n.a))*n.t;let r=s/t/4;n.v+=(Math.min(1,r)-n.v)*(1-Math.exp(-t*6)),n.d=(n.d||0)+s,n.d>2.6&&(n.d=0,e.hang&&(this.say("squeak",{p:e.id}),this.noise(Math.max(2,5.2-this.up.trolley*1.6),n.x,n.z,"rail")))}things(t){for(let e of this.ps)if(e.remote&&e.fly>0){e.fly-=t;let n=this.m;!this.lobby&&Rt(e.x-n.x,e.z-n.z)<.95&&e.y<2.7&&!["sleep","dizzy","slip"].includes(n.s)&&(e.fly=0,this.freeAll(),this.go("dizzy",{dur:5,tgt:null}),this.say("bonk",{x:n.x,z:n.z,by:"friend"}))}for(let e of this.loot){if(e.gone||e.box>=0)continue;let n=xe[e.k]||{r:.2,w:.3};if(e.held>=0){let r=this.P(e.held);if(!r){e.held=-1;continue}this.carry(e,r,t)}else if(e.rest){if(e.k!=="limb")continue}else{e.v[1]-=this.g*t;let r={x:e.p[0]+e.v[0]*t,z:e.p[2]+e.v[2]*t},o=e.p[1]+e.v[1]*t;if(o<2.2&&this.swing(r,n.r),this.solid(r,n.r,Math.max(o,e.p[1])+.1)){let l=Rt(e.v[0],e.v[2]);l>2&&this.hit(e,l);let c=(r.x-e.p[0])/t,h=(r.z-e.p[2])/t;Math.abs(c-e.v[0])>.5&&(e.v[0]*=-.3),Math.abs(h-e.v[2])>.5&&(e.v[2]*=-.3)}this.keep(r),e.p[0]=r.x,e.p[2]=r.z;let a=this.floorAt(r.x,r.z,e.p[1]+.2);e.p[1]=o,o<=a&&(e.p[1]=a,e.v[1]<-1.8?(this.hit(e,-e.v[1]),e.v[1]*=-.3):e.v[1]=0,e.v[0]*=1-5*t,e.v[2]*=1-5*t,Rt(...e.v)<.15&&(e.rest=!0,e.v=[0,0,0]))}let s=this.L.hatch;if(Rt(e.p[0]-s.x,e.p[2]-s.z)<s.r&&e.p[1]<1.2){if(xe[e.k]){let r=this.P(e.held);r&&(r.hold=null),this.bankIt(e,r)}else if(e.k==="limb"){let r=this.P(e.who),o=this.P(e.held);if(r&&(e.part==="head"||e.held>=0))if(o&&(o.hold=null),e.part==="head"){e.gone=!0,e.held=-1,r.out=!1,r.arms=[1,1],r.leg=1,r.x=s.x,r.z=s.z-1.6,r.y=0,r.safe=8;for(let a of this.loot)a.k==="limb"&&a.who===r.id&&(a.gone=!0);this.push(r,0,0,0,0),this.say("revive",{p:r.id})}else this.mend(r,e)}}}}carry(t,e,n){if(e.arms[1]===2&&e.running&&!this.guest&&this.R()<n*.11){this.drop(e),this.say("fumble",{p:e.id});return}let s=xe[t.k]||{r:.2,w:.3},r=this.eye(e),o=this.dir(e),a=1.02+s.r,l=15/(1+s.w*.5),c=[r[0]+o[0]*a-t.p[0],Math.max(e.y+.04,r[1]+o[1]*a-.24)-t.p[1],r[2]+o[2]*a-t.p[2]].map(v=>Pn(v*l,-9,9)),h=t.hv||[0,0,0];t.grace=Math.max(0,(t.grace||0)-n),t.cd=Math.max(0,(t.cd||0)-n);let u={x:t.p[0]+c[0]*n,z:t.p[2]+c[2]*n},f=u.x,d=u.z,m=t.p[1]+c[1]*n,y=this.floorAt(t.p[0],t.p[2],t.p[1]+.3);m<y&&(m=y),m<2.2&&this.swing(u,s.r*.9,e);let g=Rt(t.p[0]-r[0],t.p[2]-r[2])>1.75+s.r||t.grace>0;this.solid(u,s.r*(g?.7:.9),m,0,g),this.keep(u),g&&(t.cd=Math.max(t.cd,.3));let p=u.x-f,b=u.z-d,_=Rt(p,b);if(_>1e-4&&!t.grace&&!t.cd){let v=-(h[0]*p+h[2]*b)/_;v>4.4&&(t.cd=.6,this.hit(t,v*.8))}t.hv=[(u.x-t.p[0])/n,(m-t.p[1])/n,(u.z-t.p[2])/n],t.p=[u.x,m,u.z],Rt(u.x-r[0],u.z-r[2])>3&&!t.grace?(t.far=(t.far||0)+n,t.far>.9&&(t.far=0,this.guest||(this.drop(e),this.say("lost",{p:e.id})))):t.far=0}hit(t,e){let n=xe[t.k];if(!n){this.say("knock",{x:t.p[0],z:t.p[2]});return}if(this.say("loot",{k:t.k,x:t.p[0],y:t.p[1],z:t.p[2],n:Math.min(1,e/8)}),this.noise(4+e*1.6*n.l,t.p[0],t.p[2],n.n),e>3&&(n.f||t.fr)){let s=Math.min(t.val-1,Math.max(n.$,t.val)*Math.min(.5,(e-2.6)*.05*(n.f+(t.fr||0)*.5)));if(s>=1){t.val-=s;let r=this.st[t.held>=0?t.held:t.lp];r&&(r.broke+=s),this.say("dent",{n:Math.round(s),x:t.p[0],y:t.p[1],z:t.p[2]})}}}swing(t,e,n){for(let s of this.L.gates){if(!s.leaf||Math.abs(t.x-s.x)>2.4||Math.abs(t.z-s.z)>2.4)continue;let r=t.x-(s.vert?s.x:s.x-Nf/2),o=t.z-(s.vert?s.z-Nf/2:s.z),a=Math.cos(s.open),l=Math.sin(s.open),c=s.vert?l:a,h=s.vert?a:l,u=s.vert?a:-l,f=s.vert?-l:a,d=r*c+o*h,m=r*u+o*f,y=e+.05;if(d<-.05||d>Nf+e*.4||Math.abs(m)>=y)continue;let g=m<0?-1:1,p=y-Math.abs(m),b=s.open;s.open=Pn(s.open-g*Math.min(.14,p/Math.max(.4,d)),-1.9,1.9);let _=p-Math.abs(s.open-b)*Math.max(.4,d);if(_>.001&&t!==this.m&&(t.x+=u*g*_,t.z+=f*g*_),Math.abs(b)<.05&&Math.abs(s.open)>Math.abs(b)){let v=n||{};this.say("door",{x:s.x,z:s.z,big:t===this.m,soft:v.crouch,loc:1}),t!==this.m&&(!this.guest||n===this.me)&&this.noise(v.running?11:v.crouch?2:4.6,s.x,s.z,"door")}s.t=2.2}}doors(t){let e=this.m;["sleep","dizzy","slip"].includes(e.s)||this.swing(e,.45),this.u?.s==="creep"&&this.swing(this.u,.3,{crouch:1}),this.cc&&this.swing(this.cc,.3,{crouch:1});for(let n of this.ps)(n.remote||this.guest&&n!==this.me)&&!n.out&&!n.away&&n.hid<0&&n.y<1.9&&this.swing({x:n.x,z:n.z},.3,n);for(let n of this.L.gates)if(!(!n.leaf||!n.open)&&(n.t-=t,n.t<=0)){let s=n.open;n.open-=Math.sign(s)*Math.min(Math.abs(s),(.5+Math.abs(s)*1.4)*t),Math.abs(n.open)<.02&&(n.open=0,this.say("latch",{x:n.x,z:n.z,loc:1}))}for(let n of this.L.hides)n.open=Math.max(0,n.open-t*1.3)}sees(t){let e=this.m,n=t.x-e.x,s=t.z-e.z,r=Rt(n,s);if(t.safe>0||t.out||t.away||t.carried)return 0;let o=e.s==="chase"&&e.tgt===t.id;if(t.hid>=0)return this.L.hides[t.hid].type==="peg"&&r<6&&t.still<.2&&Math.abs(Vs(Math.atan2(n,s)-e.yaw))<1?r:0;if(t.low&&!(o&&r<1.6))return 0;if(r<.1)return .1;let a=(t.lamp&&t.arms[0]?11:5.5)*(t.crouch?.75:1)*(this.phase==="escape"?1.4:1);return r>a||Math.abs(Vs(Math.atan2(n,s)-e.yaw))>(o?1.7:.95)&&r>1.5||t.y>2.2&&e.s==="patrol"&&r>6?0:this.los(e.x,2.45,e.z,t.x,t.y+(t.crouch?.6:1.2),t.z)?r:0}walk(t,e){let n=this.m,s=n.path[0];if(!s)return n.speed=0,!0;let r=s[0]-n.x,o=s[1]-n.z,a=Rt(r,o);if(a<.35)return n.path.shift(),!n.path.length;let l=Vs(Math.atan2(r,o)-n.yaw);n.yaw+=l*(1-Math.exp(-t*6));let c=n.x,h=n.z,u=Math.abs(l)>1.3?.3:1,f=Math.min(a,e*u*t);n.x+=r/a*f,n.z+=o/a*f,this.solid(n,.42,0),this.keep(n);let d=Rt(n.x-c,n.z-h)/t;if(n.speed=d,d<e*.2*u){if(n.stuck+=t,n.stuck>.7&&(n.stuck=0,n.path.shift(),!n.path.length))return!0}else n.stuck=0;let m=Math.floor(n.walk/1.5);return n.walk+=d*t,Math.floor(n.walk/1.5)>m&&this.say("stomp",{x:n.x,z:n.z,run:e>3}),!1}turn(t,e,n,s=5){let r=this.m;r.yaw+=Vs(Math.atan2(t-r.x,e-r.z)-r.yaw)*(1-Math.exp(-n*s))}go(t,e={}){let n=this.m;if(n.s==="inspect"&&(n.hm=0),n.s=t,n.t=0,Object.assign(n,e),t==="spot"){let s=this.P(n.tgt);s&&this.scare(s)}this.say("mood",{s:t,p:n.tgt})}scare(t){t.burst=3,t.stam=1,t.tired=0,t.grip=Math.max(t.grip,.5),t.noGrip=0}far(t,e){let n=[...this.cells].sort((r,o)=>Rt(se(o)-t,re(o)-e)-Rt(se(r)-t,re(r)-e)),s=n[Math.floor(this.R()*4)];return this.path(this.m.x,this.m.z,se(s),re(s))}wander(t,e){this.go("patrol",{path:this.far(t.x,t.z),rest:1.5,calm:e,tgt:null,knows:null})}maker(t){let e=this.m,n=this.phase==="escape";e.t+=t,e.calm=Math.max(0,e.calm-t);let s=(n?1.1:1)*(this.mod==="awake"?1.14:1)+Math.min(.16,(this.night-1)*.04),r=this.live(),o=null,a=1e9;for(let h of r){let u=this.sees(h);h.seen=u,u?(["patrol","hunt","search"].includes(e.s)&&(h.note+=t*(h.still>.35?.45:u<4?1.9:.95)*(h.crouch?.6:1)*(n?1.8:1)),u<a&&(a=u,o=h)):h.note=Math.max(0,h.note-t*.5)}if(["patrol","hunt","search"].includes(e.s)){let h=r.find(f=>f.note>=1);if(h){h.note=0,h.still>.35&&!n?this.go("inspect",{tgt:h.id,path:this.path(e.x,e.z,h.x,h.z),wait:2.6+this.R()*1.6,look:0}):this.go("spot",{tgt:h.id,path:[],speed:0});return}let u=r.find(f=>f.seen&&f.note>.25);u&&this.turn(u.x,u.z,t,4)}let l=this.P(e.tgt),c=l?Rt(l.x-e.x,l.z-e.z):99;switch(e.s){case"patrol":if(n&&(e.sniff-=t)<=0&&r.length){e.sniff=5;let h=r.reduce((u,f)=>Rt(u.x-e.x,u.z-e.z)<Rt(f.x-e.x,f.z-e.z)?u:f);h.hid<0&&(e.path=this.path(e.x,e.z,h.x,h.z),e.rest=0)}if(!e.path.length||this.walk(t,(n?3.1:1.95)*s))if(e.speed=0,(e.rest=(e.rest??0)-t)<=0){let h=this.cell(e.x,e.z),u=this.cells.filter(g=>g!==h),f=r[Math.floor(this.R()*r.length)],d=f&&!e.calm&&f.safe<=0?u.filter(g=>Rt(se(g)-f.x,re(g)-f.z)<7.5*1.6):[],m=d.length&&this.R()<.4?d:u,y=m[Math.floor(this.R()*m.length)];e.path=this.path(e.x,e.z,se(y),re(y)),e.rest=.8+this.R()*1.8}else e.yaw+=Math.sin(e.t*1.6)*t*.9;break;case"hunt":this.walk(t,2.8*s)&&this.go("search",{base:e.yaw,checks:1});break;case"search":{if(e.speed=0,e.to){if(!e.at)this.walk(t,2.1)&&(e.at=1,e.t=0,this.say("sniff",{x:e.x,z:e.z}));else{let h=this.L.hides[e.to-1];if(this.turn(h.x,h.z,t,6),e.t>2.2){e.to=e.at=0;let u=this.P(h.by);if(u&&u.hid===h.id&&this.R()<(h.type==="peg"?.12:.3)){this.unhide(u),u.safe=0,this.go("spot",{tgt:u.id,path:[]}),this.say("found",{p:u.id});return}e.base=e.yaw,e.t=2.5}}break}if(e.yaw=e.base+Math.sin(e.t*1.5)*1.5,e.t>1.6&&e.checks>0){e.checks--;let h=this.L.hides.filter(u=>Rt(u.x-e.x,u.z-e.z)<7&&this.L.room[this.cell(u.fx,u.fz)]===this.L.room[this.cell(e.x,e.z)]);if(h.length){let u=h[Math.floor(this.R()*h.length)];e.to=u.id+1,e.at=0,e.path=this.path(e.x,e.z,u.fx,u.fz)}}e.t>4.4&&(this.say("giveup"),this.go("patrol",{path:this.far(e.x,e.z),rest:.3,tgt:null,knows:null,calm:8}));break}case"spot":e.speed=0,l&&this.turn(l.x,l.z,t,10),e.t>.85&&this.go("chase",{path:[],lost:0,re:0,last:l?[l.x,l.z]:[e.x,e.z]});break;case"chase":{if(!l||l.out||l.away){this.go("search",{base:e.yaw,checks:1});break}let h=l.seen;if(h?(e.last=[l.x,l.z],e.lost=0):e.lost=(e.lost||0)+t,l.hid>=0&&e.knows===l.id){let f=this.L.hides[l.hid];(!e.path.length||(e.re-=t)<=0)&&(e.re=.5,e.path=this.path(e.x,e.z,f.fx,f.fz)),this.walk(t,4.1*s),(Rt(e.x-f.fx,e.z-f.fz)<1.3||e.t>9)&&(this.unhide(l),e.knows=null,l.safe=0,this.say("found",{p:l.id}),this.snip(l));break}let u=l.y>2.1;if(h&&this.los(e.x,.4,e.z,l.x,.4,l.z)&&this.open(e.x,e.z,l.x,l.z)?e.path=[[l.x,l.z]]:(e.re=(e.re||0)-t)<=0&&(e.re=.5,e.path=this.path(e.x,e.z,...e.lost>.8?e.last:[l.x,l.z])),u&&c<.8?(e.speed=0,this.turn(l.x,l.z,t)):this.walk(t,4.2*s),u)e.under=c<2.4?e.under+t:0,e.under>2.6&&(e.under=0,this.push(l,0,-2,0,.8),this.say("yank",{p:l.id}));else if(l.hid<0&&(c<1.1&&(h||c<.8)||(e.rt=h&&c<1.75&&e.speed<.4?(e.rt||0)+t:0)>.8)){e.rt=0,this.snip(l);break}e.lost>3&&this.go("search",{base:e.yaw,checks:2});break}case"inspect":{if(!l||l.out){this.go("patrol",{path:[]});break}if(l.still<.05&&l.hid<0){this.go("spot",{path:[]});break}if(c>1.5&&l.y<2.1&&e.t<8)e.path.length||(e.path=this.path(e.x,e.z,l.x,l.z)),this.walk(t,1.9);else if(e.speed=0,this.turn(l.x,l.z,t,6),e.look+=t,e.look>.1&&!e.hm&&(e.hm=1,this.say("hm",{p:l.id})),e.look>e.wait)if(l.safe=9,l.hold&&this.R()<.6){let h=l.hold;this.drop(l);let u=this.L.boxes.filter(d=>d.kind==="table"||d.kind==="desk"||d.kind==="dresser"),f=u[Math.floor(this.R()*u.length)];f&&(h.p=[f.x,f.h,f.z],h.rest=!0),this.say("took",{p:l.id}),this.wander(l,14)}else{let h=l.y<1&&this.R()<.12?this.L.racks.map(u=>({r:u,d:Rt(u.x-l.x,u.z-l.z)})).filter(u=>u.d>7).sort((u,f)=>u.d-f.d)[0]:0;h?(l.carried=!0,l.wig=0,l.hang=!1,this.go("carry",{path:this.path(e.x,e.z,se(h.r.i),re(h.r.i)),rack:h.r}),this.say("carry",{p:l.id})):this.wander(l,14)}break}case"carry":if(!l||!l.carried){this.go("patrol",{path:[]});break}if(this.walk(t,2)){l.carried=!1,l.safe=12;let h={x:se(e.rack.i),z:re(e.rack.i)};this.solid(h,.3,0),l.x=h.x,l.z=h.z,l.y=0,this.push(l,0,0,0,0),this.say("hung",{p:l.id}),this.wander(l,14)}break;case"snip":if(e.speed=0,e.t>2.6){let h=l||e;for(let u of this.loot)if(u.k==="limb"&&!u.gone&&u.held<0&&!u.racked&&u.part!=="head"){let f=this.L.racks.map(d=>({r:d,d:Rt(d.x-h.x,d.z-h.z)})).filter(d=>d.d>5).sort((d,m)=>d.d-m.d)[0];f&&(u.p=[f.r.x+Math.sin(f.r.ry)*.6,0,f.r.z+Math.cos(f.r.ry)*.6],u.v=[0,0,0],u.rest=!0,u.racked=1)}this.wander(h,22)}break;case"lured":{let h=this.fx.find(u=>u.id===e.fx);if(!h){this.go("search",{base:e.yaw,checks:0});break}this.walk(t,3.2*s)&&(e.speed=0,this.turn(h.x,h.z,t),(e.w=(e.w||0)+t)>3.5&&(e.w=0,h.t=0,this.say("smash",{x:h.x,z:h.z}),this.go("search",{base:e.yaw,checks:0})));break}case"dizzy":case"slip":e.speed=0,e.t>e.dur&&this.go("search",{base:e.yaw,checks:1});break;case"sleep":e.speed=0,e.t>e.dur&&(this.say("woke"),this.go("patrol",{path:[],rest:2}));break}}snip(t){let e=this.m;this.drop(t),this.letGo(t),t.by>=0&&this.letGo(this.P(t.by)),t.dance=0;let n=t.arms[0]?0:t.arms[1]?1:t.leg?"leg":"head",s=t.x-e.x,r=t.z-e.z,o=Rt(s,r)||1,a=n==="leg"?t.leg===2:n!=="head"&&t.arms[n]===2;if(n==="leg")t.leg=0;else if(n==="head"){t.out=!0;for(let l of t.sack)l.gone=!1,l.rest=!1,l.p=[t.x+this.R()-.5,1,t.z+this.R()-.5],l.v=[this.R()-.5,3,this.R()-.5];t.sack=[]}else t.arms[n]=0;t.eq=null,t.safe=18,this.loot.push({id:this.loot.length,k:"limb",part:n,junk:a?1:0,who:t.id,val:0,p:[t.x,t.y+1,t.z],v:[-r/o*2.5,3,s/o*2.5],rest:!1,box:-1,ry:0,gone:!1,held:-1}),this.push(t,s/o*8,2.6,r/o*8,.45),this.say("snip",{p:t.id,part:n}),this.go("snip",{tgt:t.id}),this.check()}spit(t,e,n,s=32){e&&(e.bit=0);let r={x:t.x+(n?.[0]||0)*2.5,z:t.z+(n?.[2]||0)*2.5};e&&(r.x=e.x+n[0]*2.4,r.z=e.z+n[2]*2.4),this.solid(r,.2,0),this.keep(r),t.x=r.x,t.z=r.z,t.by=-1,t.s="off",t.t=s,t.wake=0,this.say("spat",{p:e?.id,x:t.x,z:t.z})}teeth(t,e){if(e.t-=t,e.s==="off"){e.t<=0&&(e.s="idle");return}let n=this.live();if(e.s==="bite"){let a=this.P(e.by);if(!a||a.out||a.away||a.hid>=0||!a.bit){a&&(a.bit=0),e.s="off",e.t=12,e.by=-1;return}e.x=a.x,e.z=a.z,(e.n-=t)<=0&&(e.n=.5,this.say("chomp",{p:a.id,x:e.x,z:e.z}),this.noise(8.5,e.x,e.z,"teeth")),e.t<=0&&this.spit(e,a,[Math.sin(e.yaw),0,Math.cos(e.yaw)]);return}if(e.s==="idle"){let a=n.find(l=>!this.hidden(l)&&Rt(l.x-e.x,l.z-e.z)<5.5&&(l.sp>2.2||l.voice>.25)&&l.y<1);if(e.wake||a){e.wake=0;let l=a||n.filter(c=>!this.hidden(c)).sort((c,h)=>Rt(c.x-e.x,c.z-e.z)-Rt(h.x-e.x,h.z-e.z))[0];if(!l)return;e.s="chase",e.by=l.id,e.t=10,e.path=[],e.re=0,this.say("chatter",{x:e.x,z:e.z})}return}let s=this.P(e.by),r=s?Rt(s.x-e.x,s.z-e.z):99;if(!s||s.out||s.away||this.hidden(s)||r>17||e.t<=0||s.still>1.1&&r>1){e.s="idle",e.by=-1,e.t=3;return}(e.re-=t)<=0&&(e.re=.4,e.path=this.los(e.x,.3,e.z,s.x,.9,s.z)&&this.open(e.x,e.z,s.x,s.z)?[[s.x,s.z]]:this.path(e.x,e.z,s.x,s.z),this.say("chatter",{x:e.x,z:e.z,soft:1}));let o=e.path[0];if(o){let a=o[0]-e.x,l=o[1]-e.z,c=Rt(a,l)||1;if(c<.25)e.path.shift();else{let h=Math.min(c,4.2*t);e.x+=a/c*h,e.z+=l/c*h,e.yaw=Math.atan2(a,l),this.solid(e,.16,0,1),this.keep(e)}}r<.7&&s.y<.8&&!s.bit&&s.by<0&&(s.bit=this.c.indexOf(e)+1,s.pry=0,e.s="bite",e.t=12,e.n=0,this.say("latchon",{p:s.id}))}spot(t,e){if(e.t-=t*(e.s==="sweep"?0:1),e.s==="off"){e.t<=0&&(e.s="sweep");return}if(e.s==="hit"){let o=this.P(e.by);o&&!this.hidden(o)&&(e.yaw+=Vs(Math.atan2(o.x-e.x,o.z-e.z)-e.yaw)*t*5,e.dist=Rt(o.x-e.x,o.z-e.z)),e.t<=0&&(e.s="sweep",e.by=-1,e.cool=5);return}e.cool=Math.max(0,(e.cool||0)-t),e.a=(e.a||0)+t,e.yaw=e.base+Math.sin(e.a*.43)*1.5,e.dist=5+Math.sin(e.a*.27)*2;let n=e.x+Math.sin(e.yaw)*e.dist,s=e.z+Math.cos(e.yaw)*e.dist,r=this.live().find(o=>!this.hidden(o)&&o.still<.45&&Rt(o.x-n,o.z-s)<1.35&&this.los(e.x,3.4,e.z,o.x,1,o.z));r&&!e.cool?(e.lit+=t)>.5&&(e.lit=0,e.s="hit",e.by=r.id,e.t=5,this.say("spotlit",{p:r.id,x:e.x,z:e.z}),this.noise(34,r.x,r.z,"spotlight")):e.lit=Math.max(0,e.lit-t)}awards(){let t=this.ps,e=this.st,n=(a,l)=>{let c=t.filter(h=>e[h.id]?.[a]>=l).sort((h,u)=>e[u.id][a]-e[h.id][a])[0];return c&&[c,e[c.id][a]]},s=[],r=(a,l,c,h)=>{let u=n(a,l);u&&s.push({id:u[0].id,name:u[0].name,t:c,d:h(Math.round(u[1])),w:s.filter(f=>f.id===u[0].id).length})};if(r("ff",1,"World\u2019s worst friend",a=>`Shot a teammate ${a===1?"once":a+" times"}`),r("toss",1,"Puppet tosser",a=>`Threw a friend ${a===1?"once":a+" times"}`),r("lost",2,"Coming apart",a=>`Lost ${a} body parts`),r("broke",12,"Butterfingers",a=>`Broke $${a} of loot`),r("bite",1,"Chew toy",a=>`Bitten ${a===1?"once":a+" times"}`),r("hid",25,"Professional coward",a=>`Hid for ${a} seconds`),r("scare",2,"Jumpiest puppet",a=>`Screamed at ${a} times`),r("sharp",1,"Not fooled",()=>"Shot a copycat"),r("fool",1,"So gullible",a=>`Fell for a copycat ${a===1?"once":a+" times"}`),r("bonk",1,"Nose sniper",a=>`${a} perfect ${a===1?"shot":"shots"}`),r("dance",5,"Dance fever",a=>`Danced for ${a} seconds on the job`),r("got",30,"Star thief",a=>`Banked $${a}`),t.length>1){let a=t.find(l=>e[l.id].got<1);a&&s.push({id:a.id,name:a.name,t:"Moral support",d:"Banked nothing at all",w:0})}let o=n("loud",400);return o&&s.push({id:o[0].id,name:o[0].name,t:"Loudest puppet alive",d:"He could hear you from the garden",w:1}),s.sort((a,l)=>a.w-l.w).slice(0,4).map(({w:a,...l})=>l)}watched(){let t=this.u;return this.live().some(e=>{if(e.hid>=0)return!1;let n=t.x-e.x,s=t.z-e.z;return Rt(n,s)>15?!1:Math.abs(Vs(Math.atan2(-n,-s)-e.yaw))<.85&&this.los(e.x,e.y+1.4,e.z,t.x,1.3,t.z)})}banish(t){let e=this.u;this.say("banish",{x:e.x,z:e.z,why:t}),e.s="home",e.t=this.mod==="party"?20:65,e.x=e.hx,e.z=e.hz}understudy(t){let e=this.u;if(e.t-=t,e.s==="home"){e.t<=0&&!this.live().some(o=>Rt(o.x-e.x,o.z-e.z)<6)&&(e.s="creep",e.t=90,e.seen=0);return}let n=this.live().filter(o=>o.hid<0&&!o.carried).sort((o,a)=>Rt(o.x-e.x,o.z-e.z)-Rt(a.x-e.x,a.z-e.z))[0];if(!n||e.t<=0)return this.banish("gone");if(e.frozen=this.watched(),e.frozen){let o=this.L.gates.some(a=>Rt(a.x-e.x,a.z-e.z)<1.5);e.seen+=t*(o?4.5:1),e.gr=1.1,e.seen>9&&this.banish("gone");return}if((e.gr=(e.gr||0)-t)>0)return;let s=Rt(n.x-e.x,n.z-e.z);(e.re=(e.re||0)-t)<=0&&(e.re=.4,e.path=this.los(e.x,.4,e.z,n.x,.4,n.z)&&this.open(e.x,e.z,n.x,n.z)?[[n.x,n.z]]:this.path(e.x,e.z,n.x,n.z));let r=e.path[0];if(r){let o=r[0]-e.x,a=r[1]-e.z,l=Rt(o,a)||1;if(l<.3)e.path.shift();else{let c=Math.min(l,2.9*t);e.x+=o/l*c,e.z+=a/l*c,e.walk+=c,e.yaw=Math.atan2(o,a),this.solid(e,.28,0)}}s<1.05&&n.y<1.4&&(this.drop(n),this.push(n,0,0,0,.9),this.say("shriek",{p:n.id,x:e.x,z:e.z}),this.noise(26,e.x,e.z,"shriek"),this.banish("shriek"))}};var pm=F,ba=7*7.5/2,Ma=6*7.5/2,_a=(i,t,e)=>i<t?t:i>e?e:i,gc=Math.hypot;var hm=22,W_=[1,.9,.42,.55,.4,1.6,.8,.9,1.2,.8,1.2,1.2,1,.8,.62,.7,.72,.55,.42,.7,.33,.6],X_=[0,.5,.8,1.1,.5,.35,.25,.4,.5,.8,.3,.3,.4,.5,.55,.4,.9,.9,.7,.7,.7,.8],Ws=10,xc=Math.round(7*7.5*Ws),Gf=Math.round(6*7.5*Ws),Ci=new Uint8Array(xc*Gf*4),yc=new la(Ci,xc,Gf);yc.magFilter=yc.minFilter=Yn;var Xs={lMap:{value:yc},lCol:{value:new ie(1.5,.82,.38)},lMoon:{value:new ie(.34,.5,.95)},tA:{value:null},tN:{value:null},uHaze:{value:0},uAmb:{value:new ie(.05,.06,.1)}},um=i=>"float["+i.length+"]("+i.map(t=>t.toFixed(3)).join(",")+")",q_=`texture2D(lMap,(p+vec2(${ba.toFixed(3)},${Ma.toFixed(3)}))/vec2(${(ba*2).toFixed(3)},${(Ma*2).toFixed(3)}))`;function Gs(i={}){let t=i.det||1;delete i.det;let e=new ui({color:16777215,roughness:1,metalness:1,...i});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Xs,{uDet:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aC;attribute vec4 aM;uniform float uDet;varying vec3 vLP;varying vec3 vLN;varying vec4 vAC;flat varying vec4 vM;varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vLP=position*uDet;vLN=normal;vAC=aC;vM=aM;vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;varying vec3 vLP;varying vec3 vLN;varying vec4 vAC;flat varying vec4 vM;varying vec3 vWP;uniform sampler2DArray tA;uniform sampler2DArray tN;uniform sampler2D lMap;uniform vec3 lCol;uniform vec3 lMoon;uniform vec3 uAmb;uniform float uHaze;uniform mat3 normalMatrix;
const float REP[${hm}]=${um(W_)};const float BMP[${hm}]=${um(X_)};vec4 LM(vec2 p){return ${q_};}vec3 sN;vec3 sT;vec3 sB;float sBm;vec3 sBase;`).replace("#include <map_fragment>",`float lay=vM.x;bool glowing=lay>=199.;int ly=glowing?0:int(lay+.5);int gr=int(vM.y+.5);vec3 an=abs(vLN);vec3 dx=dFdx(vLP),dy=dFdy(vLP);vec2 uv,gx,gy;
if(an.x>an.y&&an.x>an.z){if(gr==1){uv=vLP.yz;gx=dx.yz;gy=dy.yz;sT=vec3(0,1,0);sB=vec3(0,0,1);}else{uv=vLP.zy;gx=dx.zy;gy=dy.zy;sT=vec3(0,0,1);sB=vec3(0,1,0);}}
else if(an.y>an.z){if(gr==2){uv=vLP.zx;gx=dx.zx;gy=dy.zx;sT=vec3(0,0,1);sB=vec3(1,0,0);}else{uv=vLP.xz;gx=dx.xz;gy=dy.xz;sT=vec3(1,0,0);sB=vec3(0,0,1);}}
else{if(gr==1){uv=vLP.yx;gx=dx.yx;gy=dy.yx;sT=vec3(0,1,0);sB=vec3(1,0,0);}else{uv=vLP.xy;gx=dx.xy;gy=dy.xy;sT=vec3(1,0,0);sB=vec3(0,1,0);}}
float rp=REP[ly];uv*=rp;gx*=rp;gy*=rp;vec3 tc=vec3(uv,float(ly));sN=textureGrad(tN,tc,gx,gy).rgb;sBm=BMP[ly];sBase=pow(vAC.rgb,vec3(2.2));diffuseColor.rgb*=sBase*textureGrad(tA,tc,gx,gy).rgb*1.12;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vM.z/255.*mix(.62,1.25,sN.b),.07,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=min(vM.w/255.,.8);").replace("#include <normal_fragment_maps>","{vec3 ln=normalize(vLN)+(sT*(sN.r*2.-1.)+sB*(sN.g*2.-1.))*sBm;normal=normalize(normalMatrix*normalize(ln));}").replace("#include <emissivemap_fragment>","if(glowing){totalEmissiveRadiance+=sBase*vM.z/20.;diffuseColor.rgb*=.1;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec3 vv=normalize(cameraPosition-vWP);
{vec2 p=vWP.xz+wn.xz*.16;vec4 lm=LM(p);float E=.45;vec2 gd=vec2(LM(p+vec2(E,0.)).g-LM(p-vec2(E,0.)).g,LM(p+vec2(0.,E)).g-LM(p-vec2(0.,E)).g);vec3 Ld=normalize(vec3(gd.x*2.6,.5,gd.y*2.6));
float hi=smoothstep(.12,.45,vWP.y);float k=mix(lm.r,lm.g,hi)*smoothstep(3.5,2.4,vWP.y);float nl=max(dot(wn,Ld),0.)+.10;float occ=mix(lm.a,1.,smoothstep(0.,1.2,vWP.y)*.7);float ao=vAC.a*vAC.a*occ;
reflectedLight.indirectDiffuse*=ao;reflectedLight.directDiffuse*=mix(1.,vAC.a*occ,.55);reflectedLight.indirectDiffuse+=material.diffuseColor*(lCol*k*nl*mix(1.,ao,.6)+lMoon*lm.b*max(0.,wn.y)*smoothstep(1.3,0.,vWP.y));
float ra=max(roughnessFactor*roughnessFactor,.02);float ex=min(2./(ra*ra),900.);float sp=pow(max(dot(wn,normalize(Ld+vv)),0.),ex)*(ex+8.)*.025;float fr=pow(1.-max(dot(wn,vv),0.),5.);vec3 f0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
reflectedLight.directSpecular+=lCol*k*sp*(f0+fr*.25*(1.-roughnessFactor))*mix(.4,1.,ao);reflectedLight.indirectSpecular+=(uAmb*1.6+lCol*lm.g*.3*(.5+.5*reflect(-vv,wn).y))*f0*metalnessFactor*2.2*ao;}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float fd=length(cameraPosition-vWP);float ff=0.;
#ifdef USE_FOG
ff=1.-exp(-fogDensity*fogDensity*fd*fd);
#endif
vec3 hz=vec3(0.);if(uHaze>.5){float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float mx=min(fd,15.);vec3 dr=(vWP-cameraPosition)/fd;for(int i=0;i<6;i++){vec3 q=cameraPosition+dr*mx*(float(i)+jit)/6.;vec4 a=LM(q.xz);hz+=(lCol*a.g*a.g*smoothstep(3.5,2.7,q.y)*(1.-.5*smoothstep(2.4,0.,q.y))+lMoon*a.b*.35*smoothstep(3.4,.2,q.y));}hz*=mx/6.*.0105*uHaze;}

#ifdef USE_FOG
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff)+hz;
#endif
if(!(gl_FragColor.r>=0.&&gl_FragColor.g>=0.&&gl_FragColor.b>=0.))gl_FragColor=vec4(0.,0.,0.,1.);gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(24.));}`).replace("#include <fog_fragment>","")},e.customProgramCacheKey=()=>"surf",e}var $_={},Ge=i=>$_[i]||={world:()=>Gs(),prop:()=>Gs({det:1.6}),held:()=>Gs({det:1.6,color:6974058}),skin:()=>Gs({det:2.6}),ghost:()=>Gs({det:2.6,color:9077888}),limb:()=>Gs({det:2.6,emissive:3014560,emissiveIntensity:.4}),gold:()=>Gs({det:1.6,color:16765514,metalness:1,roughness:.55,emissive:9067520,emissiveIntensity:.7}),hot:()=>Gs({det:1.6,emissive:16753183,emissiveIntensity:.16})}[i](),qs=(i,t={})=>new Kn({color:i,...t}),pi={},va=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function mm(i){for(let t in i.parts){pi[t]={};for(let e in i.parts[t]){let n=i.parts[t][e],s=va(n.p,Uint16Array),r=va(n.n,Int8Array),o=va(n.a,Uint8Array),a=va(n.m,Uint8Array),l=new Float32Array(n.v*3),c=new Int8Array(n.v*4),h=new Uint8Array(n.v),u=new Uint8Array(n.v),f=new Uint8Array(n.v);for(let d=0;d<n.v;d++){for(let m=0;m<3;m++)l[d*3+m]=n.lo[m]+s[d*3+m]/65535*n.sz[m],c[d*4+m]=r[d*3+m];h[d]=o[d],f[d]=a[d*2],u[d]=a[d*2+1]}pi[t][e]={P:l,N:c,A:h,Mi:f,G:u,I:va(n.i,n.w?Uint32Array:Uint16Array),o:n.o,up:n.up,pal:i.pal}}}pi.sm_bust&&(pi.it_bust=pi.sm_bust)}var vc=i=>{let t=typeof i=="number"?i:parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]};function sn(i,t="",e=null,n=null){let s=pi[i][t],r=s.P.length/3,o=new Uint8Array(r*4),a=new Uint8Array(r*4);for(let c=0;c<r;c++){let h=s.pal[s.Mi[c]],u=e?.[h.n]||h.c;o[c*4]=u[0],o[c*4+1]=u[1],o[c*4+2]=u[2],o[c*4+3]=s.A[c],a[c*4]=h.l,a[c*4+1]=s.G[c],a[c*4+2]=h.e?_a(h.e*20,1,255):h.r,a[c*4+3]=h.e?0:h.m}let l=s.I;if(n){let c=[];for(let h=0;h<l.length;h+=3)n.includes(s.pal[s.Mi[l[h]]].n)||c.push(l[h],l[h+1],l[h+2]);l=c}return{P:s.P,N:s.N,aC:o,aM:a,I:l,o:s.o,up:s.up}}function ei(i){let t=new tn;return t.setAttribute("position",new Ye(i.P,3)),t.setAttribute("normal",new Ye(i.N,4,!0)),t.setAttribute("aC",new Ye(i.aC,4,!0)),t.setAttribute("aM",new Ye(i.aM,4)),t.setIndex(new Ye(i.I instanceof Array?new Uint32Array(i.I):i.I,1)),t}var Y_={},rn=(i,t="")=>Y_[i+"|"+t]||=ei(sn(i,t)),fm=i=>!!pi[i],dm=i=>pi[i],Vn=class{constructor(){this.L=[]}add(t,e=0,n=0,s=0,r=0,o=1,a=null){return this.L.push([t,e,n,s,r,o,a]),this}build(){let t=0,e=0;for(let[f]of this.L)t+=f.P.length/3,e+=f.I.length;let n=new Float32Array(t*3),s=new Int8Array(t*4),r=new Uint8Array(t*4),o=new Uint8Array(t*4),a=new Uint32Array(e),l=0,c=0,h=new pm,u=new de;for(let[f,d,m,y,g,p,b]of this.L){let _=f.P.length/3,v=Math.cos(g),P=Math.sin(g);b&&u.getNormalMatrix(b);for(let E=0;E<_;E++){let A=f.P[E*3],I=f.P[E*3+1],w=f.P[E*3+2],x=f.N[E*4],M=f.N[E*4+1],z=f.N[E*4+2];b&&(h.set(A,I,w).applyMatrix4(b),A=h.x,I=h.y,w=h.z,h.set(x,M,z).applyMatrix3(u).normalize(),x=h.x*127,M=h.y*127,z=h.z*127),A*=p,I*=p,w*=p;let U=(l+E)*3,W=(l+E)*4;n[U]=A*v+w*P+d,n[U+1]=I+m,n[U+2]=-A*P+w*v+y,s[W]=x*v+z*P,s[W+1]=M,s[W+2]=-x*P+z*v}if(r.set(f.aC,l*4),o.set(f.aM,l*4),g&&Math.abs(P)>.7)for(let E=0;E<_;E++){let A=(l+E)*4+1;o[A]===0?o[A]=2:o[A]===2&&(o[A]=0)}for(let E=0;E<f.I.length;E++)a[c+E]=f.I[E]+l;l+=_,c+=f.I.length}return{P:n,N:s,aC:r,aM:o,I:a}}};function oe(i,t,e,n,s=.012,r=255){let[o,a,l=160,c=0,h]=n,u=Math.min(s,i/2.2,t/2.2,e/2.2),f=[],d=[],m=i/2,y=t/2,g=e/2,p=[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]],b=[m,y,g],_={};for(let[A,I]of p){let w=(A+1)%3,x=(A+2)%3;for(let M of[-1,1])for(let z of[-1,1]){let U=[0,0,0],W=[0,0,0,0];U[A]=I*b[A],U[w]=M*(b[w]-u),U[x]=z*(b[x]-u),W[A]=I*127,_[A+","+I+","+M+","+z]=f.length/3,f.push(...U),d.push(...W)}}let v=(A,I)=>{let w=(A+1)%3,x=(A+2)%3;return _[A+","+I[A]+","+I[w]+","+I[x]]},P=[],E=(A,I,w,x)=>{let M=A*3,z=I*3,U=w*3,W=f[z]-f[M],V=f[z+1]-f[M+1],J=f[z+2]-f[M+2],tt=f[U]-f[M],Z=f[U+1]-f[M+1],C=f[U+2]-f[M+2];(V*C-J*Z)*x[0]+(J*tt-W*C)*x[1]+(W*Z-V*tt)*x[2]>0?P.push(A,I,w):P.push(A,w,I)};for(let[A,I]of p){let w=(A+1)%3,x=(A+2)%3,M=[0,0,0];M[A]=I;let z=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,W])=>{let V=[0,0,0];return V[A]=I,V[w]=U,V[x]=W,v(A,V)});E(z[0],z[1],z[2],M),E(z[0],z[2],z[3],M)}if(u>.001){for(let A=0;A<3;A++){let I=(A+1)%3,w=(A+2)%3;for(let x of[-1,1])for(let M of[-1,1]){let z=[0,0,0],U=[0,0,0],W=[0,0,0];z[A]=-1,U[A]=1;for(let C of[z,U])C[I]=x,C[w]=M;W[I]=x,W[w]=M;let V=v(I,z),J=v(I,U),tt=v(w,U),Z=v(w,z);E(V,J,tt,W),E(V,tt,Z,W)}}for(let A of[-1,1])for(let I of[-1,1])for(let w of[-1,1]){let x=[A,I,w];E(v(0,x),v(1,x),v(2,x),x)}}return So(f,d,P,o,a,l,c,h??(i>=t&&i>=e?0:t>=e?1:2),r)}function So(i,t,e,n,s,r,o,a,l=255){let c=i.length/3,h=new Uint8Array(c*4),u=new Uint8Array(c*4),f=vc(s);for(let d=0;d<c;d++)h.set([f[0],f[1],f[2],typeof l=="function"?l(i[d*3],i[d*3+1],i[d*3+2]):l],d*4),u.set([n,a,r,o],d*4);return{P:new Float32Array(i),N:new Int8Array(t),aC:h,aM:u,I:e}}var Hf=(i,t,e,n,s,r=0,o=255)=>So([i,e,r,t,e,r,t,n,r,i,n,r],[0,0,127,0,0,0,127,0,0,0,127,0,0,0,127,0],[0,1,2,0,2,3],s[0],s[1],s[2]??200,s[3]??0,s[4]??0,o),mc=(i,t,e,n,s)=>So([-i/2,e,-t/2,i/2,e,-t/2,i/2,e,t/2,-i/2,e,t/2],[0,n*127,0,0,0,n*127,0,0,0,n*127,0,0,0,n*127,0,0],n>0?[0,2,1,0,3,2]:[0,1,2,0,2,3],s[0],s[1],s[2]??200,s[3]??0,s[4]??0);function In(i,t,e,n=12,s=i){let r=[],o=[],a=[];for(let l=0;l<=n;l++){let c=l/n*6.2832,h=Math.cos(c),u=Math.sin(c);if(r.push(h*i,0,u*i,h*s,t,u*s),o.push(h*127,0,u*127,0,h*127,0,u*127,0),l<n){let f=l*2;a.push(f,f+1,f+3,f,f+3,f+2)}}return So(r,o,a,e[0],e[1],e[2]??160,e[3]??0,1)}var xs=(i,t,e,n=0,s=18)=>{let r=[0,0,n],o=[0,0,127,0],a=[];for(let l=0;l<=s;l++){let c=l/s*6.2832;r.push(Math.cos(c)*i,Math.sin(c)*t,n),o.push(0,0,127,0),l&&a.push(0,l,l+1)}return So(r,o,a,e[0],e[1],e[2]??180,e[3]??0,0)},vr=(i,t,e=0,n=0,s=0,r=[0,60,0])=>{let o=new Os(i,12,8),a=[...o.attributes.position.array],l=[];for(let c=0;c<a.length/3;c++)l.push(a[c*3]/i*127,a[c*3+1]/i*127,a[c*3+2]/i*127,0),a[c*3]+=e,a[c*3+1]+=n,a[c*3+2]+=s;return So(a,l,[...o.index.array],r[0],t,r[1],r[2],0)},dn={b:["The gentleman","The lady"],skin:["#d9a878","#b97f52","#e6c39a","#8f5b38","#5b3522","#f2ede2","#7fb08a","#6f93b8","#c2574a","#d8a53a"],c1:["#5a2f5f","#2f6b4d","#a83c2c","#2d4a7a","#c98a2e","#1f1d22","#e6dcc4","#2f7f86","#b0486a","#7a5230","#6d7a2f","#e0591e"],c2:["#2c2f3a","#e6dcc4","#7a1f22","#c9a24a","#33506e","#4a2a1a","#5b7f4a","#8a5a8f","#d98f9f","#111114"],hair:["#2a1a12","#c96a2a","#5a2c17","#d9b45a","#e9e2d4","#8a2f26","#4f79a0","#7fae5a"],hat:["Own hat","No hat","party","crown","chef","cone","lamp","beanie","horns","fez","pirate","flower","it_duck","it_bucket","it_teapot","it_pan","it_plunger","it_candle","it_melon","it_chicken","it_drum","it_trophy","it_vase","it_bell"],face:["Plain","specs","monocle","patch","clown","mous","beard"]},Wf={party:"Party hat",crown:"Crown",chef:"Chef hat",cone:"Traffic cone",lamp:"Lampshade",beanie:"Propeller cap",horns:"Horned helmet",fez:"Fez",pirate:"Pirate hat",flower:"Flower crown",it_duck:"Duck",it_bucket:"Bucket",it_teapot:"Teapot",it_pan:"Frying pan",it_plunger:"Plunger",it_candle:"Candle",it_melon:"Melon",it_chicken:"Chicken",it_drum:"Drum",it_trophy:"Trophy",it_vase:"Vase",it_bell:"Bell",specs:"Glasses",monocle:"Monocle",patch:"Eyepatch",clown:"Clown nose",mous:"Moustache",beard:"Beard"},gm=["b","skin","c1","c2","hair","hat","face"],_c=i=>{let t=String(i||"").split("-").map(Number);return Object.fromEntries(gm.map((e,n)=>[e,Number.isInteger(t[n])&&t[n]>=0&&t[n]<dn[e].length?t[n]:0]))},wa=i=>gm.map(t=>i[t]||0).join("-"),Ri=["0-0-0-0-0-0-0","1-2-1-1-1-0-0","0-1-3-3-3-7-5","1-2-8-9-6-11-1"],Vf={};function bc(i){if(Vf[i])return Vf[i];let t=_c(i),e=["rig_plum","rig_fern"][t.b],n={},s=(r,o)=>r.forEach(a=>n[a]=vc(o));return s(["pt_skin"],dn.skin[t.skin]),s(["ft_coat","ft_dress"],dn.c1[t.c1]),s(["ft_coat2","ft_dress2"],"#"+vc(dn.c1[t.c1]).map(r=>Math.round(r*.72).toString(16).padStart(2,"0")).join("")),s(["ft_trous","ft_collar","ft_apron","ft_trim","ft_shirt2"],dn.c2[t.c2]),s(["ft_hair"],dn.hair[t.hair]),t.b&&s(["ft_coat2"],dn.c2[t.c2]),Vf[i]=xm(e,n,t.hat?["ft_hat","ft_band"]:null,t.hat>1?(dn.hat[t.hat].startsWith("it_")?"":"hat_")+dn.hat[t.hat]:null,t.face?"face_"+dn.face[t.face]:null)}function xm(i,t=null,e=null,n=null,s=null){let r={};for(let o in pi[i]){let a=sn(i,o,t,o==="Head"?e:null);if(o==="Head"&&(n||s)){let l=pi[i].PupilL.o,c=pi[i].PupilR.o,h=[(l[0]+c[0])/2,(l[1]+c[1])/2,Math.max(l[2],c[2])],u=Math.abs(l[0]-c[0])/2,f=new Vn().add(a),d=-9,m=pi[i].Head;for(let y=0;y<m.Mi.length;y++)["ft_hat","ft_band"].includes(m.pal[m.Mi[y]].n)||(d=Math.max(d,m.P[y*3+1]));if(n&&n.startsWith("it_")){let y=sn(n),g=Z_[n]||[1,0,0,0],p=new Se().makeRotationFromEuler(new Jn(g[2],g[3]||0,g[1])),b=y.P,_=new pm,v=9;for(let P=0;P<b.length;P+=3)v=Math.min(v,_.set(b[P],b[P+1],b[P+2]).applyMatrix4(p).y);f.add(y,0,d-.035-v*g[0]-(g[4]||0),-.01,0,g[0],p)}else n&&f.add(sn(n),0,d-(i==="rig_fern"?.1:.045),i==="rig_fern"?.02:-.01,0,i==="rig_fern"?1.35:1.5);s&&f.add(sn(s),h[0],h[1],h[2]+.012,0,u/.082),a={...f.build(),o:a.o,up:a.up}}r[o]={g:ei(a),o:a.o,up:a.up,r:a}}return r}var Z_={it_bucket:[1.35,Math.PI,0,0,.34],it_pan:[1.1,Math.PI,0],it_drum:[.9,0,0],it_melon:[1.05,0,0],it_duck:[1.35,0,0],it_teapot:[1.15,0,0],it_vase:[1,Math.PI,0],it_trophy:[1,0,0],it_plunger:[1.2,0,0],it_candle:[1.25,0,0],it_chicken:[1.1,0,0],it_bell:[1.4,0,0]},j_={},wo=i=>i.includes("-")?bc(i):j_[i]||=xm("rig_"+i),mi=class{constructor(t,e=!0,n=Ge("skin")){this.o=new De,this.j={};let s=wo(t);this.look=t;let r=o=>{if(this.j[o])return this.j[o];let a=s[o],l=new ge(a.g,n);return l.castShadow=e,l.receiveShadow=!0,l.position.fromArray(a.o),l.userData.p=l.position.clone(),this.j[o]=l,(a.up?r(a.up):this.o).add(l),l};for(let o in s)r(o)}wear(t){if(t===this.look)return;let e=wo(t);this.look=t;for(let n in this.j){let s=e[n];s&&(this.j[n].geometry=s.g,this.j[n].position.fromArray(s.o),this.j[n].userData.p.fromArray(s.o))}}spares(t,e){let n=t[0]+" "+t[1]+" "+e;if(this.sp===n+this.look)return;this.sp=n+this.look;let s=wo(this.look),r=this.j;r.ArmL.visible=!!t[0],r.ArmR.visible=!!t[1],r.LegL.visible=!!e,r.ForeL.geometry=t[0]===2?rn("lo_whisk"):s.ForeL.g,r.ForeR.geometry=t[1]===2?rn("lo_plunger"):s.ForeR.g,r.ShinL.geometry=e===2?rn("lo_leg"):s.ShinL.g}r(t,e=0,n=0,s=0){this.j[t].rotation.set(e,n,s)}limb(t,e,n,s){this.r("Arm"+t,-n,0,e*(t==="L"?-1:1)),this.r("Fore"+t,-s)}leg(t,e,n,s=0){this.r("Leg"+t,-e,0,s*(t==="L"?-1:1)),this.r("Shin"+t,n)}face(t,e,n,s,r=0,o=0){let a=this.j;for(let l of["L","R"]){a["Lid"+l].rotation.x=-1.25+t*1.8;let c=a["Brow"+l],h=a["Pupil"+l];c.position.copy(c.userData.p),c.position.y+=e*.055,c.rotation.z=n*(l==="L"?.45:-.45),h.position.copy(h.userData.p),h.position.x+=r*.028,h.position.y+=o*.035}a.Jaw.rotation.x=s*.45,a.Jaw.position.copy(a.Jaw.userData.p),a.Jaw.position.y-=s*.05}bake(t=null){this.o.updateMatrixWorld(!0);let e=new Vn,n=wo(this.look),s=new Se().copy(this.o.matrixWorld).invert();for(let r in this.j){if(t){let o=this.j[r],a=0;for(;o;)o===this.j[t]&&(a=1),o=o.parent;if(a)continue}e.add(n[r].r,0,0,0,0,1,new Se().multiplyMatrices(s,this.j[r].matrixWorld))}return e.build()}},ym=(i,t)=>{i.limb("L",.15,.05,.15),i.limb("R",.1,.1,.2),i.leg("L",.1,.2,.05),i.leg("R",.02,.1,.05),i.r("Head",.5,0,t?.25:-.2),i.face(.35,-.2,.3,.5)},J_={},K_=(i,t,e)=>J_[i+t+e]||=(()=>{let n=new mi(i,!1);return ym(n,t),n.bake(e?"Head":null)})();async function vm(){let i=async e=>{let n=await createImageBitmap(await(await(self.puppetGet||fetch)(e)).blob(),{colorSpaceConversion:"none"}),s=document.createElement("canvas");s.width=512,s.height=n.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0);let o=n.height/512,a=new Uint8Array(512*512*4*o);for(let l=0;l<o;l++)a.set(r.getImageData(0,l*512,512,512).data,l*512*512*4);return s.width=s.height=1,[a,o]},t=async(e,n)=>{let[s,r]=await i(e),o=new ao(s,512,512,r);return o.format=Zn,o.wrapS=o.wrapT=sa,o.minFilter=ls,o.magFilter=Yn,o.generateMipmaps=!0,o.anisotropy=4,n&&(o.colorSpace=fn),o.needsUpdate=!0,o};[Xs.tA.value,Xs.tN.value]=await Promise.all([t("data/surf_a.jpg",1),t("data/surf_n.jpg",0)])}var Mo=(i,t)=>{let e=document.createElement("canvas");e.width=256,e.height=96;let n=e.getContext("2d");n.fillStyle="#d9c9a4",n.beginPath(),n.roundRect(4,4,248,88,12),n.fill(),n.fillStyle="#2a1713",n.textAlign="center",n.font="700 30px Oswald,Arial Narrow,sans-serif",n.fillText(i,128,42,236),n.fillStyle="#9c2318",n.fillText(t,128,78,236);let s=new $i(e);return s.colorSpace=fn,new ge(new qi(.62,.23),new Kn({map:s,transparent:!0,color:13421772}))},Q_={house:["#d9a441","#3a1d16"],factory:["#c9532f","#f2dfb2"],theater:["#7d1f2b","#f0c766"],hotel:["#2f6b62","#f3dcb0"],museum:["#33456e","#ecd9a8"]};function tb(i){let t=di[i.pi],e=gs[i.mod],n=document.createElement("canvas"),s=n.width=344,r=n.height=480,o=n.getContext("2d"),[a,l]=Q_[t.key],c=i.seed||1,h=()=>(c=c*16807%2147483647)/2147483647;o.fillStyle=a,o.fillRect(0,0,s,r),o.strokeStyle=l,o.lineWidth=5,o.strokeRect(13,13,s-26,r-26),o.lineWidth=1.5,o.strokeRect(21,21,s-42,r-42),o.fillStyle=l,o.save(),o.translate(s/2,196);let u=(...g)=>{o.beginPath(),g.forEach(([p,b],_)=>_?o.lineTo(p,b):o.moveTo(p,b)),o.closePath(),o.fill()},f=(g,p,b,_=b)=>{o.beginPath(),o.ellipse(g,p,b,_,0,0,7),o.fill()},d=g=>{o.fillStyle=a,g(),o.fillStyle=l};if(t.key==="house")u([-92,70],[-92,-10],[-50,-62],[0,-34],[0,70]),u([-6,70],[-6,-50],[44,-106],[94,-50],[94,70]),o.fillRect(58,-112,16,40),d(()=>{for(let[g,p]of[[-70,6],[-36,6],[18,-30],[56,-30],[18,20],[56,20]])o.fillRect(g,p,18,26);o.fillRect(34,40,20,30)});else if(t.key==="factory"){o.save(),o.translate(-26,0);for(let g=0;g<10;g++)o.rotate(Math.PI/5),o.fillRect(-13,-88,26,30);f(0,0,66),d(()=>f(0,0,26)),o.restore(),o.save(),o.translate(68,44);for(let g=0;g<8;g++)o.rotate(Math.PI/4),o.fillRect(-9,-52,18,20);f(0,0,38),d(()=>f(0,0,14)),o.restore()}else if(t.key==="theater")for(let[g,p,b]of[[-42,-.2,1],[42,.2,-1]])o.save(),o.translate(g,b>0?-14:14),o.rotate(p),o.beginPath(),o.moveTo(-52,-62),o.quadraticCurveTo(0,-80,52,-62),o.quadraticCurveTo(58,40,0,78),o.quadraticCurveTo(-58,40,-52,-62),o.fill(),d(()=>{f(-21,-20,12,8),f(21,-20,12,8),o.beginPath(),o.arc(0,b>0?12:52,27,b>0?.15:3.3,b>0?3:6.1),o.lineWidth=11,o.strokeStyle=a,o.stroke()}),o.strokeStyle=a,o.lineWidth=4,o.restore();else if(t.key==="hotel")f(0,-66,34),d(()=>f(0,-66,16)),o.fillRect(-9,-36,18,122),o.fillRect(8,38,34,16),o.fillRect(8,66,26,16),u([-88,-20],[-34,-8],[-34,62],[-88,50]),d(()=>{o.font='400 34px "Caveat Brush",cursive',o.textAlign="center",o.fillText(String(1+Math.floor(h()*98)),-61,34)});else{f(0,-40,62,58),o.fillRect(-34,0,68,40),d(()=>{f(-24,-36,17,20),f(24,-36,17,20),u([0,-16],[-9,4],[9,4]);for(let g of[-20,-4,12])o.fillRect(g,18,5,22)}),o.save();for(let g of[.55,-.55]){o.save(),o.translate(0,62),o.rotate(g),o.fillRect(-84,-8,168,16);for(let p of[-1,1])f(p*86,-9,12),f(p*86,9,12);o.restore()}o.restore()}o.restore(),o.textAlign="center",o.fillStyle=l;let m=(g,p,b,_="400")=>{for(o.font=`${_} ${b}px "Caveat Brush",cursive`;o.measureText(g).width>s-60&&b>14;)o.font=`${_} ${--b}px "Caveat Brush",cursive`;o.fillText(g,s/2,p)};m(t.name,72,50),m(e.n,338,38);{let g=e.d.split(" "),p="",b=372;o.font="500 21px Oswald,Arial Narrow,sans-serif";for(let _ of[...g,null])_===null||o.measureText(p+" "+_).width>s-76?(o.fillText(p,s/2,b),b+=26,p=_||""):p=p?p+" "+_:_}m(e.pay>1?`Pays ${Math.round(e.pay*100-100)}% extra`:"Normal pay",448,30),o.globalAlpha=.16;for(let g=0;g<260;g++)o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*s,h()*r,1+h()*5,1+h()*2);o.globalAlpha=.13,o.fillStyle="#000";for(let g of[r*.33,r*.66])o.fillRect(0,g,s,2);o.globalAlpha=1;let y=new $i(n);return y.colorSpace=fn,y.anisotropy=4,y}function eb(i,t){Ci.fill(0);for(let s=3;s<Ci.length;s+=4)Ci[s]=255;let e=(s,r,o,a,l)=>{let c=Math.max(0,Math.floor((s+ba)*Ws)),h=Math.min(xc-1,Math.ceil((r+ba)*Ws)),u=Math.max(0,Math.floor((o+Ma)*Ws)),f=Math.min(Gf-1,Math.ceil((a+Ma)*Ws));for(let d=u;d<=f;d++)for(let m=c;m<=h;m++)l((m+.5)/Ws-ba,(d+.5)/Ws-Ma,(d*xc+m)*4)},n=(s,r,o,a,l,c,h)=>{let u=l-r,f=h-a,d=0,m=1,y,g;if(Math.abs(u)<1e-9){if(r<s.x0||r>s.x1)return!1}else if(y=(s.x0-r)/u,g=(s.x1-r)/u,y>g&&([y,g]=[g,y]),y>d&&(d=y),g<m&&(m=g),d>m)return!1;if(Math.abs(f)<1e-9){if(a<s.z0||a>s.z1)return!1}else if(y=(s.z0-a)/f,g=(s.z1-a)/f,y>g&&([y,g]=[g,y]),y>d&&(d=y),g<m&&(m=g),d>m)return!1;return Math.min(o+(c-o)*d,o+(c-o)*m)<s.h};for(let s of i.lamps){let r=s.k==="chandelier",o=r?7:4.8,a=i.boxes.filter(h=>h.x1>s.x-o&&h.x0<s.x+o&&h.z1>s.z-o&&h.z0<s.z+o),l=a.filter(h=>h.h>2.5),c=a.filter(h=>h.h<=2.5&&h.h>.3&&!(h.m==="seats"||h.m==="chair"));e(s.x-o,s.x+o,s.z-o,s.z+o,(h,u,f)=>{let d=gc(h-s.x,u-s.z)/o;if(d>=1)return;let m=(1-d*d)**2*(r?200:235);for(let g of l)if(n(g,s.x,3.1,s.z,h,1.6,u))return;Ci[f+1]=Math.min(255,Ci[f+1]+m);let y=0;for(let[g,p]of[[0,0],[.16,.1],[-.1,.16]]){let b=1;for(let _ of c)if(n(_,s.x+g,3.1,s.z+p,h,.04,u)){b=0;break}y+=b}Ci[f]=Math.min(255,Ci[f]+m*y/3)})}for(let s of t)e(s.x+s.nx*2.2-1.8,s.x+s.nx*2.2+1.8,s.z+s.nz*2.2-1.8,s.z+s.nz*2.2+1.8,(r,o,a)=>{let l=(r-s.x)*s.nx+(o-s.z)*s.nz,c=Math.abs((r-s.x)*s.nz+(o-s.z)*s.nx+l*.22);if(l<.9||l>3.5)return;let h=Math.min(1,Math.max(0,(.6-c)*8))*Math.min(1,c*14)*Math.min(1,Math.abs(l-2.1)*9)*Math.min(1,(l-.9)*5)*Math.min(1,(3.5-l)*4);Ci[a+2]=Math.max(Ci[a+2],215*h)});for(let s of i.boxes){let r=s.h>2.6,o=r?.85:.5,a=r?.5:.72,l=r?.3:.14,c=s.crawl?.35:.15;e(s.x0-o,s.x1+o,s.z0-o,s.z1+o,(h,u,f)=>{let d=Math.max(s.x0-h,0,h-s.x1),m=Math.max(s.z0-u,0,u-s.z1),y=gc(d,m),g=y<=0?r?1:c:1-a*Math.exp(-y/l);Ci[f+3]*=g})}yc.needsUpdate=!0}var nb={pine:[1,12160350,120,0],dark:[1,4860442,100,0],iron:[6,5659230,130,150],marble:[9,14077371,70,0]};function _m(i,t){let e=new De,n=Array.from({length:42},()=>({bag:new Vn,g:new De})),s=(C,Y)=>n[_a(Math.floor(Y/7.5+6/2),0,5)*7+_a(Math.floor(C/7.5+7/2),0,6)],r=[],o=(i.seed*7+3)%2147483646+1,a=()=>(o=o*16807%2147483647)/2147483647,l=C=>C[Math.floor(a()*C.length)],c=i.lobby,h=c?4.6:5.4,u=nb[i.place.trim],f=[],d=C=>c?{w:13,f:2,c:9386550,fc:11041880}:i.place.rooms[i.kinds[i.room[C]]],m=[],y={},g={},p=[],b=(C,Y,O,G,lt,B=Ge("world"))=>{let N=new ge(C,B);return N.position.set(Y,O,G),N.castShadow=N.receiveShadow=!0,lt.add(N),N},_=(C,Y,O)=>{if(c)return"skip";let G=C%7+Y,lt=Math.floor(C/7)+O;if(G<0||G>=7||lt<0||lt>=6)return"outer";let B=lt*7+G;return i.gap.has(B)?"outer":i.links[Math.min(C,B)+","+Math.max(C,B)]},v=(C,Y,O,G,lt,B,N,q=0,H=h)=>{let K=(lt+B)/2,pt=B-lt,gt=(L,Mt,ht,Tt=0)=>C.add(L,Y+Math.cos(G)*Mt+Math.sin(G)*Tt,ht,O-Math.sin(G)*Mt+Math.cos(G)*Tt,G),Pt=(L,Mt,ht,Tt,ft)=>gt(Hf(L,Mt,ht,Tt,ft,0,255),0,0),ot=N.w,dt=L=>{let Mt=vc(L);return Math.round(Mt[0]*.5)<<16|Math.round(Mt[1]*.5)<<8|Math.round(Mt[2]*.5)};if(ot===3)Pt(lt,B,q,H,[3,N.c,215]),q||gt(oe(pt,.14,.05,[20,7301730,220],.01),K,.07,.02);else if(ot===17)Pt(lt,B,q,H,[17,N.c,190,0,0]),q||gt(oe(pt,.18,.05,u,.012),K,.09,.02),q<3&&gt(oe(pt,.12,.06,u,.014),K,3,.025);else if(ot===16)q<2.05&&Pt(lt,B,q,2.05,[16,N.c,90]),Pt(lt,B,Math.max(q,2.05),H,[4,13616814,225]),q<2.05&&gt(oe(pt,.07,.045,[0,dt(N.c),60],.014),K,2.05,.02),q||gt(oe(pt,.16,.045,[0,dt(N.c),60],.014),K,.08,.02);else{if(!q){Pt(lt,B,0,1,[1,u[1],125,0,1]),gt(oe(pt,.19,.055,u,.016),K,.095,.025),gt(oe(pt,.08,.075,u,.018),K,1,.03);let L=Math.max(1,Math.round(pt/.72)),Mt=pt/L;for(let ht=0;ht<L;ht++)gt(oe(Mt-.16,.6,.035,u,.016),lt+Mt*(ht+.5),.56,.008)}Pt(lt,B,Math.max(q,1),Math.max(3,q),[ot,N.c,205]),Pt(lt,B,Math.max(3,q),H,[4,12168076,225]),q<3&&gt(oe(pt,.1,.06,u,.016),K,3,.025)}H===h&&gt(oe(pt,.16,.14,ot===3?[20,8025194,220]:u,.03),K,H-.08,.05)},P=(C,Y,O,G,lt,B,N,q)=>{let H=(gt,Pt,ot,dt=.02,L=1)=>C.add(gt,Y+Math.cos(G)*Pt+Math.sin(G)*dt,ot,O-Math.sin(G)*Pt+Math.cos(G)*dt,G,L),K=a();if(B>1.9)return;let pt=B>1.1?2.15:1.85;if(K<.3)A(H,lt,pt);else if(K<.42&&N.w!==16)H(sn("sconce"),lt,1.95,.02,1.25);else if(K<.5&&i.place.key==="theater")H(sn(l(["mask1","mask2"])),lt,pt+.1,.07,1.2);else if(K<.56&&N.w===16)H(sn("towel"),lt,.55,.04);else if(K<.64&&(N.w===3||N.w===17))for(let gt=0;gt<3;gt++)H(In(.035+.015*gt,h,[6,12085564,90,200]),lt-.2+gt*.17,0,.1);else K<.72&&H(sn("clock"),0,-50)},E=[6,12160060,90,190],A=(C,Y,O)=>{let G=.5+a()*.25,lt=G*1.28,B=a(),N=l([3424826,4862016,3880228,2504266]),q=a()<.6?E:[1,4138007,90,0];C(Hf(-G/2,G/2,-lt/2,lt/2,[7,N,120]),Y,O,.035);for(let K of[-1,1])C(oe(.075,lt+.14,.06,q,.02),Y+K*(G/2+.03),O,.03),C(oe(G+.14,.075,.06,q,.02),Y,O+K*(lt/2+.03),.03);let H=(K,pt,gt,Pt)=>C(K,Y+pt*G,O+gt*G,.038+Pt*.004);H(xs(G*.3,G*.3,[7,l([8007466,3100010,5661485,6963043]),150]),0,-.42,0),H(xs(G*.2,G*.26,[7,14267532,120]),0,.03,1),B<.5?H(xs(G*.24,G*.13,[7,10470077,120]),0,.25,2):(H(xs(G*.27,G*.05,[7,1907228,120]),0,.22,2),H(xs(G*.16,G*.17,[7,1907228,120]),0,.32,2));for(let K of[-1,1])H(xs(G*.055,G*.06,[7,15920608,70]),K*.085,.08,2),H(xs(G*.025,G*.028,[7,1182987,40]),K*.085+(B-.5)*.03,.075,3);H(xs(G*.045,G*.04,[7,12604988,100]),0,0,3),H(xs(G*.15,G*.03,[7,3875863,180]),0,-.07,3)};if(c){let C=n[i.start].bag,Y=-3.75;C.add(mc(17,7.2,0,1,[2,11041880,150]),0,0,Y).add(mc(17,7.2,h,-1,[17,5914412,200]),0,0,Y);for(let G=0;G<9;G++)C.add(oe(.14,.2,7.1,[1,4860442,120],.02),-8+G*2,h-.1,Y);let O=d(0);v(C,0,-7.19,0,-8.29,8.29,O),v(C,0,-.31,Math.PI,-8.29,8.29,O),v(C,-8.29,Y,Math.PI/2,-3.44,3.44,O),v(C,8.29,Y,-Math.PI/2,-3.44,3.44,O)}else for(let C=0;C<42;C++){if(i.gap.has(C))continue;let Y=se(C),O=re(C),G=n[C].bag,lt=d(C),B=[];G.add(mc(7.5,7.5,0,1,[lt.f,lt.fc,lt.f===18?110:lt.f===2?150:230]),Y,0,O).add(mc(7.5,7.5,h,-1,lt.w===3||lt.w===17?[17,6969932,210]:[4,11050116,230]),Y,0,O);for(let N of[-2.5,0,2.5])G.add(oe(.2,.26,7.5,u[0]===6?[6,4869456,150,120]:[1,4861984,130],.025),Y+N,h-.12,O);for(let[N,q]of[[0,-1],[0,1],[-1,0],[1,0]]){let H=_(C,N,q);if(H==="open")continue;let K=N?N>0?-Math.PI/2:Math.PI/2:q>0?Math.PI:0,pt=Y+N*(7.5/2-.11),gt=O+q*(7.5/2-.11),Pt=7.5/2;if(H==="outer"||H==="wall")v(G,pt,gt,K,-Pt,Pt,lt);else{v(G,pt,gt,K,-Pt,-.85,lt),v(G,pt,gt,K,.85,Pt,lt),H==="vent"&&v(G,pt,gt,K,-.85,.85,lt,0,2.9);let L=u,Mt=(ht,Tt,ft,Ut,Ct)=>G.add(oe(Tt,Ut,Ct,L,.018),pt+Math.cos(K)*ht-Math.sin(K)*.08,ft,gt-Math.sin(K)*ht-Math.cos(K)*.08,K);for(let ht of[-1,1])Mt(ht*.9,.17,h/2,h,.29);H==="door"?Mt(0,1.7,2.72,.5,.26):Mt(0,1.8,2.9+.02,.1,.32)}let ot=i.exit&&C===i.exit.i&&N===i.exit.dx&&q===i.exit.dz,dt=L=>{let Mt=Y+(N?N*3.2:Math.cos(K)*L),ht=O+(q?q*3.2:-Math.sin(K)*L),Tt=0;for(let ft of i.boxes)ft.m&&Mt>ft.x0-.45&&Mt<ft.x1+.45&&ht>ft.z0-.45&&ht<ft.z1+.45&&(Tt=Math.max(Tt,ft.h||2.6));for(let ft of i.racks)gc(ft.x-Mt,ft.z-ht)<1.2&&(Tt=2.6);return Tt};if(H==="outer"&&!ot&&a()<.8){let L=l([-1.2,0,1.2]);if(dt(L)<1.5){let ht=pt+Math.cos(K)*L,Tt=gt-Math.sin(K)*L,ft=(Ut,Ct,R,S)=>G.add(Ut,pt+Math.cos(K)*(L+Ct)+Math.sin(K)*S,R,gt-Math.sin(K)*(L+Ct)+Math.cos(K)*S,K);ft(Hf(-.6,.6,1.45,3.35,[200,6259652,12]),0,0,.012);for(let Ut of[-1,1])ft(oe(.11,2.1,.12,u,.02),Ut*.63,2.4,.04);ft(oe(1.5,.12,.13,u,.02),0,3.42,.04),ft(oe(1.6,.09,.24,u,.02),0,1.4,.1),ft(oe(.05,1.9,.06,u,.01),0,2.4,.03);for(let Ut of[2.05,2.75])ft(oe(1.2,.05,.06,u,.01),0,Ut,.03);if(lt.w!==3&&lt.w!==17&&lt.w!==16){for(let Ut of[-1,1])ft({...sn("drape"),P:ib(sn("drape").P,.62,.95,1)},Ut*.72,.55,.16);ft(sb(.02,2.2),0,3.5,.17)}f.push({x:ht,z:Tt,nx:-N,nz:-q});continue}}for(let L of H==="outer"||H==="wall"?[-2.35,0,2.35]:[-2.35,2.35])ot&&Math.abs(L)<2||a()<.75&&P(G,pt,gt,K,L+(a()-.5)*.3,dt(L),lt,C)}if(C!==i.start){if(lt.f===2&&a()<.6&&!i.boxes.some(N=>N.m&&N.m!=="chair"&&Math.abs(N.x-Y)<1.6&&Math.abs(N.z-O)<1.2&&N.h>.2)){let N=l([8006443,3100010,4153157,6965866,lt.c]);G.add(oe(3.5,.018,2.5,[19,3811874,240],.008),Y,.009,O).add(oe(3.3,.02,2.3,[19,12098147,240],.004),Y,.012,O).add(oe(3.05,.022,2.05,[19,N,240],.004),Y,.014,O).add(oe(1.5,.024,1,[19,12098147,240],.004),Y,.015,O).add(oe(1.38,.026,.88,[19,N,240],.004),Y,.016,O)}for(let N=0;N<4;N++){if(a()>.5)continue;let q=Y+(a()-.5)*5.4,H=O+(a()-.5)*5.4;i.boxes.some(K=>q>K.x0-.5&&q<K.x1+.5&&H>K.z0-.5&&H<K.z1+.5)||Math.abs(q-Y)<.8&&Math.abs(H-O)<.8||G.add(sn(l(lt.w===3||lt.w===17?["paints","rope","papers","limbs","broomless","bookpile"].filter(fm):["papers","bookpile","papers","limbs"])),q,.001,H,a()*6)}}}let I=C=>i.boxesIn.find(Y=>Y.b===C),w={ward:1,locker:1};for(let C of i.boxes){if(!C.m&&C.kind!=="counter")continue;let Y=s(C.x,C.z),O=Y.bag,G=C.m||C.kind,lt=C.ry||0;if(G==="pillar"){let N=i.place.key==="factory";O.add(oe(.36,h,.36,N?[3,9071196,220]:[1,5913126,120],.03),C.x,h/2,C.z).add(oe(.5,.3,.5,u,.03),C.x,.15,C.z).add(oe(.5,.2,.5,u,.03),C.x,h-.3,C.z);continue}if(G==="counter"){let N=C.w,q=C.d,H=C.h;O.add(oe(N,.09,q+.12,[1,10117688,80],.025),C.x,H-.045,C.z).add(oe(N-.1,H-.1,q-.1,[1,4860442,120],.012),C.x,(H-.1)/2,C.z);let K=Math.round(N/.42),pt=N/K;for(let gt=0;gt<K;gt++){let Pt=C.x-N/2+(gt+.5)*pt;O.add(oe(pt-.01,.3,.03,[5,gt%2?11023400:14734e3,240],.012),Pt,H-.22,C.z+q/2+.06).add(oe(.05,H-.15,.04,[1,8210987,110],.012),Pt,H/2-.06,C.z+q/2-.03)}continue}if(G==="stage"){O.add(oe(C.w,.28,C.d,[2,10119748,120],.02),C.x,.14,C.z);let N=Math.round(C.w/1.5),q=C.w/N;for(let H=0;H<N;H++){let K=C.x-C.w/2+(H+.5)*q;s(K,C.z).bag.add(sn("bigdrape"),K,.3,C.z0+.16,0,1.02).add(sn("bigdrape"),K,3.3,C.z0+.2,0,.7)}for(let H=0;H<C.w/.8;H++){let K=C.x0+.4+H*.8;s(K,C.z).bag.add(vr(.05,16767392,K,.33,C.z1-.1,[200,90,0]))}continue}if(!fm(G)){console.warn("no model",G);continue}let B=Object.keys(dm(G)).filter(N=>N);if(O.add(sn(G),C.x,0,C.z,lt,1),B.length){let N=new De;N.position.set(C.x,0,C.z),N.rotation.y=lt,Y.g.add(N);let q=Object.fromEntries(B.map(K=>{let pt=b(rn(G,K),...dm(G)[K].o,N);return[K,pt]})),H=I(C);if(G==="cab"&&H&&(y[H.id]=K=>{q.L.rotation.y=-K*1.9,q.R.rotation.y=K*1.9}),G==="chest"&&H&&(y[H.id]=K=>q.lid.rotation.x=-K*1.7),w[G]){let K=i.hides.find(gt=>gt.b===C),pt=gt=>{let Pt=Math.sin(Math.min(1,gt)*Math.PI)*1.5;q.L.rotation.y=-Pt,q.R.rotation.y=Pt};K&&(g[K.id]=pt)}}}{let C={house:["bottles","candles","stack","bowl","lampd","letters"],mus:["bust","stack","letters","bust","candles"],hot:["letters","bottles","lampd","bowl","candles"],fac:["gears","bottles","letters","stack","lampd","gears"]},Y={factory:C.fac,museum:C.mus,hotel:C.hot}[i.place.key]||C.house,O={reception:2,table:3,dining:5,desk:1,dresser:2,bench:1,piano:2,fire:2,sink:1,vanity:1,crates:1,crate:1,barrel:1,cab:1,shelf:1,chest:0};for(let G of i.boxes){let lt=O[G.kind];if(!lt||c&&G.kind==="crate")continue;let B=fi[G.m],N=Math.cos(G.ry),q=Math.sin(G.ry);for(let H=0;H<lt;H++){if(a()<.28)continue;let K=(lt===1?(a()-.5)*.7:(H/(lt-1)-.5)*.82)*(B[0]-.3),pt=G.kind==="piano"?-.12:G.kind==="table"||G.kind==="dining"?(a()-.5)*.5:-.08-a()*.06,gt=G.x+N*K+q*pt,Pt=G.z-q*K+N*pt;if(i.loot.some(dt=>dt.box<0&&gc(dt.p[0]-gt,dt.p[2]-Pt)<.42&&Math.abs(dt.p[1]-G.h)<.5))continue;let ot=Math.max(G.h,B[3]?.[0]?.[1]||G.h)-(G.kind==="shelf"?.01:G.kind==="cab"?.02:0);s(G.x,G.z).bag.add(sn("sm_"+l(Y)),gt,ot,Pt,a()*6)}}}for(let C of i.decor)s(C.x,C.z).bag.add(sn(C.k),C.x,C.y,C.z,C.ry);let x=[];for(let C of i.racks){let Y=s(C.x,C.z),O=Y.bag,G=Math.sin(C.ry),lt=Math.cos(C.ry),B=(q,H,K,pt=0)=>O.add(q,C.x+lt*H+G*pt,K,C.z-G*H+lt*pt,C.ry);B(oe(2.5,.09,.09,[1,10119740,110],.02),0,2.6);for(let q of[-1,1])B(oe(.09,.09,.4,[1,4860442,120],.02),q*1.1,2.6,-.14);B(In(.012,.16,E,8),0,2.45);let N=[];[-.82,.82].forEach((q,H)=>{let K=Ri[Math.floor(a()*2)],pt=C.look;if(B({...K_(K,H,pt)},q,.28+.1*H,.1),pt){let gt=new mi(K,!1);ym(gt,H);let Pt=new De;Pt.position.set(C.x+lt*q+G*.1,.28+.1*H,C.z-G*q+lt*.1),Pt.rotation.y=C.ry;for(let ot in gt.j)if(ot!=="Head"&&gt.j[ot].parent!==gt.j.Head){let dt=gt.j[ot],L=0;for(;dt;)dt===gt.j.Head&&(L=1),dt=dt.parent;L||(gt.j[ot].geometry=bm)}Pt.add(gt.o),Y.g.add(Pt),N.push(gt)}for(let[gt,Pt]of[[-.24,1.6],[0,2.1],[.24,1.6]])B(In(.003,2.56-Pt-.28,[0,14273968,200],4),q+gt*.9,Pt+.28+0,.1)}),x.push({r:C,pups:N})}for(let C of i.lamps){let Y=s(C.x,C.z).bag,O=C.k==="chandelier"?3.35:c?3:3.12,G=C.k==="chandelier"?"chandelier":"lamp";Y.add(sn(G),C.x,O,C.z,0,G==="lamp"?1.15:1.25).add(In(.011,h-O-.25,[0,1709588,160],6),C.x,O+.26,C.z)}for(let[C,Y]of i.rails){let O=Y===C+1,G=(se(C)+se(Y))/2,lt=(re(C)+re(Y))/2,B=c?4.38:5;for(let N of[-.25,.25]){let q=G+(O?N*7.5:0),H=lt+(O?0:N*7.5),K=s(q,H).bag;for(let pt of[-1,1])K.add(oe(O?7.5/2:.06,.1,O?.06:7.5/2,[6,12618298,80,190],.012),q+(O?0:pt*.1),B,H+(O?pt*.1:0));for(let pt of[-.12,.12])K.add(oe(O?.05:.32,.22,O?.32:.05,[6,3882307,140,160],.01),q+(O?pt*7.5:0),B+.12,H+(O?0:pt*7.5))}}for(let C of i.gates){if(!C.leaf)continue;let Y=new De;Y.position.set(C.vert?C.x:C.x-.77,.02,C.vert?C.z-.77:C.z);let O=b(rn(i.place.door),0,0,0,Y);O.rotation.y=C.vert?-Math.PI/2:0,e.add(Y),m.push({g:C,p:Y})}let M=null;if(!c){let C=i.hatch,Y=s(C.x,C.z).bag,O=i.start;for(let[lt,B,N,q]of[[2.3,.2,0,-1.05],[2.3,.2,0,1.05],[.2,2,-1.05,0],[.2,2,1.05,0]])Y.add(oe(lt,.1,B,[1,7219742,110],.025),C.x+N,.05,C.z+q);for(let[lt,B]of[[-1.05,-1.05],[1.05,-1.05]])Y.add(In(.035,.95,[6,12160060,80,200],10),C.x+lt,.05,C.z+B).add(vr(.09,16765562,C.x+lt,1.05,C.z+B,[200,110,0]));let G=oe(1.95,1.95,.09,[17,9065776,140],.02);Y.add(G,C.x,1,C.z+1.13),M=new ge(new uo(.98,40),qs(16764006)),M.rotation.x=-Math.PI/2,M.position.set(C.x,.03,C.z),e.add(M)}let z=null;if(i.exit){let C=i.exit,Y=new De;Y.position.set(C.x+C.dx*.74,0,C.z+C.dz*.74),Y.rotation.y=Math.atan2(-C.dx,-C.dz);let O=new Vn;for(let q of[-1,1])O.add(oe(.18,3,.22,u,.03),q*1.04,1.5,0);O.add(oe(2.3,.2,.24,u,.03),0,3.05,0).add(oe(2.4,.08,.4,u,.02),0,.04,.05),b(ei(O.build()),0,0,0,Y);let G=new ge(new qi(1.95,2.95),qs(1054764));G.position.set(0,1.5,.02),Y.add(G);let lt=new Vn;for(let q of[-.75,-.45,-.15,.15,.45,.75])lt.add(In(.026,2.95,[6,3092790,130,180],8),q,.02,.09);for(let q of[.5,1.5,2.5])lt.add(oe(1.95,.06,.05,[6,3092790,130,180],.01),0,q,.09);let B=b(ei(lt.build()),0,0,0,Y),N=new ge(new Ei(1.1,1.5,h,24,1,!0),new Je({transparent:!0,depthWrite:!1,side:Si,blending:fs,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;uniform float t;varying vec2 u;varying float f;void main(){float s=.75+.25*sin(u.x*40.+t*2.)*sin(u.x*17.-t);gl_FragColor=vec4(vec3(.35,.9,1.)*k*s*max(f,0.)*f*(1.-u.y*.7)*.5,1.);}"}));N.position.set(0,h/2,.75),N.renderOrder=6,N.visible=!1,Y.add(N),e.add(Y),z={g:Y,pane:G,bars:B,shaft:N,k:0},f.push()}let U={};if(c){let C=n[i.start].bag;for(let O=0;O<27;O++){let G=-8+O*.62,lt=3.62-Math.abs(Math.sin(O*.6))*.28;for(let B of[-7.02,-.48])C.add(vr(.05,[16747098,16765562,9429192][O%3],G,lt,B,[200,60,0]))}for(let O=0;O<5;O++)C.add(sn("bigdrape"),-8.15,.02,-6.5+O*1.4,Math.PI/2,1.3);let Y=-3.75;C.add(oe(.14,2.7,.2,u,.03),8.2,1.35,Y-.9).add(oe(.14,2.7,.2,u,.03),8.2,1.35,Y+.9).add(oe(.16,.2,2.1,u,.03),8.2,2.75,Y).add(sn(i.place.door),8.22,.02,Y-.77,-Math.PI/2),P(C,0,-.31,Math.PI,-4.2,0,{w:13},0);for(let O of[-3.6,4.6])A((G,lt,B,N=.02)=>C.add(G,-lt,B,-.31-N,Math.PI),O,2.2);C.add(sn("sconce"),2.6,2.1,-.33,Math.PI,1.3).add(sn("sconce"),-.4,2.1,-.33,Math.PI,1.3);for(let O of i.stations){let G=Ai[O.id],lt=en[O.id];if(G||lt){let B=b(rn("it_"+O.id),O.x,O.y,O.z,e,Ge("prop"));B.scale.setScalar(1.25),U[O.id]={o:B,s:O,set:N=>{let q=U[O.id];q.t!==N&&(q.t=N,q.l&&e.remove(q.l),q.l=Mo((G||lt).n,N),q.l.position.set(O.x,1.72,O.z-.3),e.add(q.l))}}}else if(O.type==="go"){let B=Mo("Night "+(t?.night||1),"Click to go");B.scale.setScalar(2.1),B.position.set(7.98,3.2,O.z),B.rotation.y=-Math.PI/2,e.add(B)}else if(O.type==="job"){let B=t?.jobs?.[O.n];if(!B)continue;let N=new ge(new qi(.86,1.2),new Kn({map:tb(B),color:12103844}));N.position.set(O.x,O.y,-.33),N.rotation.set(0,Math.PI,(O.n-1)*.035),e.add(N);let q=b(ei(vr(.035,13643807,0,0,0,[0,40,0])),O.x,O.y+.54,-.36,e);(U.jobs||={posters:[],pick:-1}).posters.push({o:N,pin:q})}else if(O.type==="fix"){let B=new Vn;B.add(oe(1.5,.05,.05,[1,10119740,110],.015),O.x,2.35,-.5).add(oe(.05,1.4,.05,[1,4860442,110],.015),O.x-.7,1.7,-.42).add(oe(.05,1.4,.05,[1,4860442,110],.015),O.x+.7,1.7,-.42);let N=wo(Ri[0]),q=wo(Ri[1]);[[N.ForeL,-.45],[q.ForeR,-.12],[N.ShinL,.2],[q.ForeL,.5]].forEach(([H,K])=>B.add(H.r,O.x+K,2.05,-.5,Math.PI).add(In(.004,.3,[0,15260864,200],4),O.x+K,2.04,-.5));for(let H=0;H<3;H++)B.add(In(.05,.11,[5,[13124910,14725194,4165510][H],220],12),O.x-.3+H*.16,.93,-.62);b(ei(B.build()),0,0,0,e),U.fix={set:H=>{let K=U.fix;K.t!==H&&(K.t=H,K.l&&e.remove(K.l),K.l=Mo("Restring",H),K.l.scale.setScalar(1.5),K.l.position.set(O.x,2.72,-.5),K.l.rotation.y=Math.PI,e.add(K.l))}}}else if(O.type==="scrap"){let B=new Vn;[["lo_plunger",-.12,.5,.2],["lo_whisk",.1,-.4,.9],["lo_leg",.02,.3,2]].forEach(([q,H,K,pt])=>B.add(sn(q),0,0,0,0,1,new Se().makeRotationFromEuler(new Jn(Math.PI+.2,pt,K)).setPosition(O.x+H,.78,O.z+.08))),b(ei(B.build()),0,0,0,e);let N=Mo("Scrap box","Free");N.scale.setScalar(1.2),N.position.set(O.x,1.35,-.45),N.rotation.y=Math.PI,e.add(N)}else if(O.type==="dress"){let B=Mo("Wardrobe","Change your look");B.scale.setScalar(1.5),B.position.set(O.x,2.75,O.z-.25),B.rotation.y=Math.PI,e.add(B)}else{let B=b(rn("it_mic"),O.x,O.y,O.z,e,Ge("prop"));U.voice={o:B,s:O,set:N=>{let q=U.voice;q.t!==N&&(q.t=N,q.l&&e.remove(q.l),q.l=Mo("Your voice",N),q.l.position.set(O.x,1.75,O.z),q.l.rotation.y=Math.PI,e.add(q.l))}}}}}let W=0;n.forEach((C,Y)=>{if(!(!C.bag.L.length&&!C.g.children.length)){if(C.bag.L.length){let O=C.bag.build(),G=ei(O);W+=O.I.length/3,r.push(G);let lt=new ge(G,Ge("world"));lt.castShadow=lt.receiveShadow=!0,C.mesh=lt,C.g.add(lt)}e.add(C.g),C.bag=null}}),eb(i,f);let V=new Uint8Array(42),J=Math.PI*2,tt=C=>Math.atan2(Math.sin(C),Math.cos(C));function Z(C,Y,O,G){if(V.fill(0),c)return V.fill(1),V;let lt=_a(Math.floor(Y/7.5+6/2),0,5)*7+_a(Math.floor(C/7.5+7/2),0,6),B=(N,q,H,K,pt)=>{if(V[N]=1,pt>12)return;let gt=N%7,Pt=Math.floor(N/7);for(let[ot,dt]of[[0,-1],[0,1],[-1,0],[1,0]]){let L=gt+ot,Mt=Pt+dt;if(L<0||L>=7||Mt<0||Mt>=6)continue;let ht=Mt*7+L;if(ht===q||i.gap.has(ht))continue;let Tt=i.links[Math.min(N,ht)+","+Math.max(N,ht)];if(Tt==="wall")continue;let ft=Tt==="open"?7.5/2:.95,Ut=se(N)+ot*7.5/2,Ct=re(N)+dt*7.5/2,R=[[Ut+(dt?-ft:0),Ct+(ot?-ft:0)],[Ut+(dt?ft:0),Ct+(ot?ft:0)]],S=Math.abs(ot?Ut-C:Ct-Y),Q=Math.abs(ot?Ct-Y:Ut-C);if(S<.7&&Q<ft+.7){B(ht,N,H,K,pt+1);continue}let ct=tt(Math.atan2(-(R[0][0]-C),-(R[0][1]-Y))-O),mt=tt(Math.atan2(-(R[1][0]-C),-(R[1][1]-Y))-O);if(ct>mt&&([ct,mt]=[mt,ct]),mt-ct>Math.PI){Math.min(K,ct)>H&&B(ht,N,H,Math.min(K,ct),pt+1),K>Math.max(H,mt)&&B(ht,N,Math.max(H,mt),K,pt+1);continue}let ut=Math.max(H,ct),Vt=Math.min(K,mt);Vt>ut&&B(ht,N,ut,Vt,pt+1)}};return B(lt,-1,-G,G,0),V}return{root:e,cells:n,vis:V,look:Z,doors:m,lids:y,hd:g,hole:M,gate:z,tags:U,racks:x,tris:W,wins:f,dispose(){r.forEach(C=>C.dispose())}}}var bm=new tn;for(let[i,t,e]of[["position",3,Float32Array],["normal",4,Int8Array],["aC",4,Uint8Array],["aM",4,Uint8Array]])bm.setAttribute(i,new Ye(new e(t*3),t,i==="normal"||i==="aC"));var ib=(i,t,e,n)=>{let s=new Float32Array(i.length);for(let r=0;r<i.length;r+=3)s[r]=i[r]*t,s[r+1]=i[r+1]*e,s[r+2]=i[r+2]*n;return s},sb=(i,t)=>{let e=In(i,t,[6,12160060,80,200],8),n=new Float32Array(e.P.length),s=new Int8Array(e.N.length);for(let r=0;r<n.length/3;r++)n[r*3]=e.P[r*3+1]-t/2,n[r*3+1]=e.P[r*3],n[r*3+2]=e.P[r*3+2],s[r*4]=0,s[r*4+1]=e.N[r*4],s[r*4+2]=e.N[r*4+2];return{...e,P:n,N:s,I:Array.from(e.I).reverse()}};var Mm="puppet-heist-settings",wm={low:{res:.7,shadow:0,post:0,glow:0,haze:0,far:26},medium:{res:.9,shadow:512,post:1,glow:0,haze:1,far:34},high:{res:1.15,shadow:1024,post:1,glow:1,haze:1,far:46},ultra:{res:2,shadow:2048,post:1,glow:1,haze:1,far:60}},Mc={fwd:["Forward","KeyW"],left:["Left","KeyA"],back:["Back","KeyS"],right:["Right","KeyD"],run:["Run","ShiftLeft"],crouch:["Crouch","KeyC"],up:["Climb your string","Space"],use:["Grab, open, use","Mouse0"],toss:["Throw, put away","Mouse2"],stash:["Put in sack","KeyE"],lamp:["Lamp","KeyF"],listen:["Hold still and listen","KeyQ"],t1:["Cork gun","Digit1"],t2:["Music box","Digit2"],t3:["Marbles","Digit3"],t4:["Wind-up monkey","Digit4"],t5:["Glue pot","Digit5"],map:["Hold for big map","Tab"],dance:["Dance","KeyG"],chat:["Type to friends","KeyT"],talk:["Push to talk","KeyV"],mute:["Mute your mic","KeyM"]},Xf={sens:1,invert:!1,fov:75,bright:1,vol:.9,music:.7,voices:1,quality:"auto",bob:!0,hold:!1,fps:!1,film:!0,guide:!0,mini:!0,told:{},stolen:{},played:0,look:"",ptt:!1,mimic:!0,best:0,total:0,vfx:"puppet",name:"",keys:Object.fromEntries(Object.entries(Mc).map(([i,t])=>[i,t[1]]))},Et=structuredClone(Xf);try{let i=JSON.parse(localStorage.getItem(Mm)||"{}");Object.assign(Et,i,{keys:{...Xf.keys,...i.keys}})}catch{}var Pi=()=>{try{localStorage.setItem(Mm,JSON.stringify(Et))}catch{}},wc=i=>({Mouse0:"Left click",Mouse1:"Middle click",Mouse2:"Right click",Mouse3:"Mouse back",Mouse4:"Mouse forward",Space:"Space",Tab:"Tab",ShiftLeft:"Shift",ShiftRight:"Right Shift",CapsLock:"Caps Lock",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"})[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "),rb=i=>/^(Control|Meta|Alt|Escape|F\d)/.test(i);function ni(i,t,e){let n=ni.tab||"Graphics",s=null,r=(d,m={},...y)=>{let g=document.createElement(d);for(let p in m)p in g?g[p]=m[p]:g.setAttribute(p,m[p]);return g.append(...y),g},o=(d,m)=>{Et[d]=m,Pi(),t(d)},a=(d,m,y)=>r("label",{className:"set"},r("span",{},d,...y?[r("small",{},y)]:[]),m),l=(d,m,y,g,p)=>{let b=r("output",{},p(Et[d])),_=r("input",{type:"range",min:m,max:y,step:g,value:Et[d]});return _.oninput=()=>{o(d,+_.value),b.textContent=p(+_.value)},r("span",{className:"rng"},_,b)},c=d=>{let m=r("input",{type:"checkbox",checked:!!Et[d]});return m.onchange=()=>o(d,m.checked),m},h=(d,m)=>{let y=r("select",{},...Object.entries(m).map(([g,p])=>r("option",{value:g},p)));return y.value=Et[d],y.onchange=()=>{o(d,y.value),f()},y},u=d=>Math.round(d*100)+"%",f=()=>{ni.tab=n;let d={Graphics:()=>[a("Quality",h("quality",{auto:"Automatic",low:"Low, fastest",medium:"Medium",high:"High",ultra:"Ultra"}),Et.quality==="auto"?"Now using "+e().level:""),a("Brightness",l("bright",.5,2.2,.05,u)),a("Field of view",l("fov",60,100,1,m=>m+"\xB0")),a("Film look",c("film"),"Grain and soft edges, like an old horror tape"),a("Head movement",c("bob")),a("Mini map",c("mini")),a("Yarn trail",c("guide"),"Shows the way to the hatch when you\u2019re carrying loot, and the way out"),a("Show frames per second",c("fps"))],Mouse:()=>[a("Mouse speed",l("sens",.2,3,.05,u)),a("Flip up and down",c("invert")),a("Hold to crouch",c("hold"),"Off means one press to crouch, one to stand")],Keys:()=>[r("p",{className:"fine"},"Click one, then press the new key or mouse button. Ctrl is off limits in a browser, because Ctrl+W closes the tab."),r("div",{className:"binds"},...Object.entries(Mc).map(([m,[y]])=>{let g=r("button",{className:"bind"+(s===m?" wait":"")},s===m?"Press a key":wc(Et.keys[m]));return g.onclick=()=>{s=m,ni.catch=p=>{if(ni.catch=null,s=null,p&&!rb(p)){let b=Object.keys(Et.keys).find(_=>Et.keys[_]===p&&_!==m);b&&(Et.keys[b]=Et.keys[m]),Et.keys[m]=p,Pi(),t("keys")}f()},f()},r("div",{},r("span",{},y),g)})),r("button",{onclick:()=>{Et.keys={...Xf.keys},Pi(),t("keys"),f()}},"Reset keys")],Sound:()=>[a("Everything",l("vol",0,1,.05,u)),a("Music",l("music",0,1,.05,u)),a("Friends\u2019 voices",l("voices",0,2,.05,u)),a("Push to talk",c("ptt"),"Off means your mic is always on"),a("The copycat can repeat my voice",c("mimic"),"One monster plays back bits of what you said. Only kept while you play, never saved")]};i.replaceChildren(r("div",{className:"tabs"},...Object.keys(d).map(m=>{let y=r("button",{className:m===n?"on":""},m);return y.setAttribute("aria-pressed",m===n),y.onclick=()=>{n=m,s=null,ni.catch=null,f()},y})),r("div",{className:"sets"},...d[n]()))};return f(),f}var Em=Object.keys(en),$t=i=>Math.round(i*100)/100,qf=(...i)=>i.reduce((t,e,n)=>t|(e?1<<n:0),0),Sm="puppet-heist-",Sa=6,ob=i=>String(i??"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g," ").trim(),To=[16738893,3525045,16169275,11898111];function $f(i,t,e){let n=i.m,s=i.u,r=[];for(let o of i.loot){let a=[o.id,$t(o.p[0]),$t(o.p[1]),$t(o.p[2]),qf(o.gone,o.rest,o.box<0,o.racked),Math.round(o.val),o.held,$t(o.ry)];o.k==="limb"?a.push(o.part,o.who,o.junk||0):o.xtra&&a.push(o.k);let l=a.join();(t||e[o.id]!==l)&&(e[o.id]=l,r.push(a))}return{t:$t(i.t),tm:$t(i.time),$:i.money,q:i.quota,ph:i.phase,b:i.bank,up:i.up,m:[$t(n.x),$t(n.z),$t(n.yaw),n.s,$t(n.speed),n.tgt,$t(n.t),$t(n.walk),n.robbed?1:0,$t(n.look||0)],cc:i.cc&&[i.cc.n,$t(i.cc.x),$t(i.cc.z),$t(i.cc.yaw),i.cc.s,i.cc.as,$t(i.cc.sp),$t(i.cc.walk)],dm:$t(i.dim),ch:$t(i.chime),pk:i.pick,c:i.c.map(o=>[o.k,$t(o.x),$t(o.z),$t(o.yaw),o.s,o.by,$t(o.dist||0)]),...t?{sp:i.fx.filter(o=>o.t>9e4).map(o=>o.id)}:{},u:s&&[$t(s.x),$t(s.z),$t(s.yaw),s.s,$t(s.walk),s.frozen?1:0],fx:i.fx.filter(o=>o.t<9e4).map(o=>[o.id,o.k,$t(o.x),$t(o.z),$t(o.t)]),bx:i.L.boxesIn.filter(o=>o.open).map(o=>o.id),hb:i.L.hides.filter(o=>o.by>=0).map(o=>[o.id,o.by]),L:r,ps:i.ps.map(o=>[o.id,$t(o.x),$t(o.y),$t(o.z),$t(o.yaw),$t(o.pitch),qf(o.hang,o.crouch,o.lamp,o.ground,o.running,o.arms[0],o.arms[1],o.leg,o.out,o.away,o.carried),o.hold?o.hold.id:-1,o.sack.length,o.hid,Em.map(a=>o.toys[a]),$t(o.tr.x),$t(o.tr.z),$t(o.vy),$t(o.sp),$t(o.walk),$t(o.stun),$t(o.voice),o.eq,o.name,o.col,$t(o.note),$t(o.low),$t(o.still),o.look||"",o.arms,o.leg,o.by,o.grabs,o.bit,o.dance?1:0,o.nm?1:0])}}var vn=(i,t)=>!!(i>>t&1);function Tm(i,t,e){i.t=t.t,i.time=t.tm,i.money=t.$,i.quota=t.q,i.phase=t.ph,i.bank=t.b,i.up=t.up;let n=i.m;if(n.to_=[t.m[0],t.m[1],t.m[2]],[,,,n.s,n.speed,n.tgt,n.t]=t.m,n.robbed=t.m[8],n.look=t.m[9],n.nw=t.m[7],Math.hypot(n.x-t.m[0],n.z-t.m[1])>3&&([n.x,n.z,n.yaw]=t.m),t.u?(i.u||={x:t.u[0],z:t.u[1],walk:0},Object.assign(i.u,{to_:t.u,s:t.u[3],frozen:t.u[5],nw:t.u[4]}),Math.hypot(i.u.x-t.u[0],i.u.z-t.u[1])>3&&(i.u.x=t.u[0],i.u.z=t.u[1])):i.u=null,i.spill||=i.fx.filter(r=>r.t>9e4),t.sp&&(i.spill=i.spill.filter(r=>t.sp.includes(r.id))),i.fx=[...i.spill,...t.fx.map(([r,o,a,l,c])=>({id:r,k:o,x:a,z:l,t:c,w:0}))],t.cc){let[r,o,a,l,c,h,u,f]=t.cc;i.cc?.n!==r&&(i.cc={n:r,x:o,z:a,yaw:l,walk:f}),Object.assign(i.cc,{s:c,as:h,sp:u,nw:f,to_:[o,a,l]})}else i.cc=null;i.dim=t.dm,i.chime=t.ch,i.pick=t.pk,i.c.length=t.c.length,t.c.forEach(([r,o,a,l,c,h,u],f)=>{let d=i.c[f]||={x:o,z:a,yaw:l};Object.assign(d,{k:r,s:c,by:h,dist:u,to_:[o,a,l]}),Math.hypot(d.x-o,d.z-a)>3&&(d.x=o,d.z=a)});for(let r of t.bx)i.L.boxesIn[r].open=1;for(let r of i.L.hides)r.by=-1;for(let[r,o]of t.hb)i.L.hides[r].by=o;for(let r of t.L){let o=i.loot[r[0]];o||(o={id:r[0],...r.length===9?{k:r[8],xtra:1,box:-1}:{k:"limb",part:r[8],who:r[9],junk:r[10]},v:[0,0,0],p:[r[1],r[2],r[3]]},i.loot[r[0]]=o),o.to_=[r[1],r[2],r[3]],o.gone=vn(r[4],0),o.rest=vn(r[4],1),vn(r[4],2)&&(o.box>=0&&(o.p=[...o.to_]),o.box=-1),o.racked=vn(r[4],3),o.val=r[5],o.held=r[6]}let s=new Set;for(let r of t.ps){s.add(r[0]);let o=i.P(r[0]);o||(o=i.join({id:r[0],name:r[19],col:r[20]}));let a=r[6],l=r[0]===e;o.name=r[19],o.col=r[20],typeof r[24]=="string"&&(o.look=r[24]),o.arms=r[25]||[1,1],o.leg=r[26],o.by=r[27],o.grabs=r[28],o.bit=r[29],l||(o.nm=r[31]),o.out=vn(a,8),o.away=vn(a,9),o.carried=vn(a,10),o.hold=r[7]>=0&&i.loot[r[7]]||null,o.sack=Array(r[8]).fill({k:"duck"}),Em.forEach((c,h)=>o.toys[c]=r[10][h]),o.eq=r[18],o.note=r[21],l?o.hid!==r[9]&&!(o.hidT>0)&&(o.hid=r[9]):(o.hid=r[9],o.to_=[r[1],r[2],r[3],r[4]],o.pitch=r[5],o.hang=vn(a,0),o.crouch=vn(a,1),o.lamp=vn(a,2),o.ground=vn(a,3),o.running=vn(a,4),o.tr.x=r[11],o.tr.z=r[12],o.vy=r[13],o.sp=r[14],o.nw=r[15],o.stun=r[16],o.voice=r[17],o.low=r[22],o.still=r[23],o.dance=r[30],Math.hypot(o.x-r[1],o.z-r[3])>4&&([,o.x,o.y,o.z]=r))}i.ps=i.ps.filter(r=>s.has(r.id))}var Am=i=>[$t(i.x),$t(i.y),$t(i.z),$t(i.vx),$t(i.vy),$t(i.vz),$t(i.yaw),$t(i.pitch),qf(i.hang,i.crouch,i.lamp,i.ground,i.running,i.dance,i.nm),$t(i.still),$t(i.low),$t(i.walk),$t(i.sp),i.tr.a,i.tr.b,$t(i.tr.t),$t(i.voice),$t(i.by>=0?i.wrig:i.wig)];function Cm(i,t){!Array.isArray(t)||t.length<18||t.some(e=>!Number.isFinite(e))||(i.hid<0&&!i.out&&(i.x=Math.max(-25.9,Math.min(25.9,t[0])),i.y=t[1],i.z=Math.max(-22.1,Math.min(22.1,t[2])),[i.vx,i.vy,i.vz]=[t[3],t[4],t[5]]),i.yaw=t[6],i.pitch=t[7],i.hang=vn(t[8],0),i.crouch=vn(t[8],1),i.lamp=vn(t[8],2),i.ground=vn(t[8],3),i.running=vn(t[8],4),i.dance=vn(t[8],5)?1:0,i.nm=vn(t[8],6),i.still=t[9],i.low=t[10],i.walk=t[11],i.sp=t[12],t[13]>=0&&t[13]<42&&t[14]>=0&&t[14]<42&&(i.tr.a=t[13],i.tr.b=t[14],i.tr.t=t[15]),i.voice=t[16],i.carried?i.wig=t[17]:i.by>=0&&(i.wrig=t[17]))}var Sc=class{constructor(t){this.opts=t,this.friends=new Map,this.calls=new Map,this.on={},this.role=null,this.next=1}fire(t,...e){this.on[t]?.(...e)}open(t,e){return new Promise((n,s)=>{let r=self.Peer;if(!r)return s(new Error("offline"));let o=e?{...this.opts,config:{iceServers:[]}}:this.opts,a=this.peer=t?new r(t,o):new r(o),l=0;a.on("open",()=>{l=1,n(a)}),a.on("error",c=>{l?c.type==="peer-unavailable"&&this.fire("nohost"):s(c)}),a.on("disconnected",()=>{setTimeout(()=>{try{!a.destroyed&&a.disconnected&&a.reconnect()}catch{}},2500)}),a.on("call",c=>{c.answer(this.mic),this.voice(c)})})}async host(t){this.lan=!!t;let e="ABCDEFGHJKMNPRSTUVWXYZ";for(let n=0;n<4;n++){this.code=(t?"L":"")+Array.from({length:t?3:4},()=>e[Math.floor(Math.random()*e.length)]).join("");try{await this.open(Sm+this.code,t);break}catch(s){if(s.type!=="unavailable-id"||n===3)throw s}}return this.role="host",this.beat=setInterval(()=>{for(let[n,s]of this.friends)if(performance.now()-s.seenAt>12e3){this.friends.delete(n);try{n.close()}catch{}this.fire("left",s)}else n.open&&n.send({hb:1})},2e3),this.peer.on("connection",n=>{n.on("data",r=>{let o=this.friends.get(n);if(o&&(o.seenAt=performance.now()),r?.bye)return s();if(r?.hi&&!this.friends.has(n)){if(r.v!==Sa){n.send({old:Sa});return}if(this.friends.size>=3){n.send({full:1});return}let l=ob(r.hi).slice(0,14)||"Puppet";for(let h=2,u=l;this.taken?.(l);h++)l=u.slice(0,11)+" "+h;let c={c:n,id:this.claim?this.claim(l):this.next++,name:l,seen:{},seenAt:performance.now()};c.col=[1,2,3].find(h=>![...this.friends.values()].some(u=>u.col===h)),this.friends.set(n,c),n.send({you:c.id,peers:[...this.friends.values()].filter(h=>h!==c).map(h=>h.c.peer)}),this.fire("join",c);return}let a=this.friends.get(n);a&&this.fire("msg",a,r)});let s=()=>{let r=this.friends.get(n);r&&(this.friends.delete(n),this.fire("left",r))};n.on("close",s),n.on("error",s),n.on("iceStateChanged",r=>{(r==="failed"||r==="closed")&&s()})}),this.code}async join(t,e){t=t.toUpperCase().trim(),this.lan=t[0]==="L",await this.open(null,this.lan),this.role="guest";let n=this.link=this.peer.connect(Sm+t,{reliable:!0,serialization:"json"});return new Promise((s,r)=>{let o=setTimeout(()=>r(new Error("timeout")),15e3);this.on.nohost=()=>{clearTimeout(o),r(new Error("nohost"))},n.on("open",()=>n.send({hi:e||"Puppet",v:Sa})),n.on("error",r),n.on("data",l=>{if(this.heard=performance.now(),l.old)clearTimeout(o),r(new Error("old"));else if(l.full)clearTimeout(o),r(new Error("full"));else if(l.you){clearTimeout(o),this.id=l.you,this.heard=performance.now(),this.beat=setInterval(()=>{performance.now()-this.heard>12e3?this.fire("lost"):this.send({hb:1})},2e3);for(let c of[n.peer,...l.peers]){let h=this.peer.call(c,this.mic,{metadata:{id:l.you}});h&&this.voice(h)}s(l.you)}else this.fire("msg",null,l)});let a=()=>this.fire("lost");n.on("close",a),n.on("iceStateChanged",l=>{(l==="failed"||l==="closed")&&a()})})}voice(t){t.on("stream",e=>{this.calls.get(t.peer)?.stream!==e&&(this.calls.set(t.peer,{c:t,stream:e}),this.fire("stream",t.peer,e))}),t.on("close",()=>{this.calls.delete(t.peer),this.fire("hush",t.peer)})}async info(){let t=[];for(let e of this.role==="guest"?[this.link]:[...this.friends.keys()])try{let n=await e.peerConnection.getStats(),s=null;n.forEach(a=>{a.type==="candidate-pair"&&a.state==="succeeded"&&(a.nominated||!s)&&(s=a)});let r=s&&n.get(s.localCandidateId),o=s&&n.get(s.remoteCandidateId);t.push(`${r?.candidateType||"?"} to ${o?.candidateType||"?"}, ${Math.round((s?.currentRoundTripTime||0)*1e3)} ms`)}catch{t.push("unknown")}return t.join(" | ")}kick(t){for(let[e,n]of this.friends)n.id===t&&(e.send({out:1}),this.friends.delete(e),setTimeout(()=>{try{e.close()}catch{}},400),this.fire("left",n))}sendAll(t){for(let e of this.friends.values())e.c.open&&e.c.send(t)}send(t){this.link?.open&&this.link.send(t)}quit(){clearInterval(this.beat),this.role==="guest"&&this.send({bye:1});try{this.peer?.destroy()}catch{}this.role=null,this.friends.clear(),this.calls.clear()}},Eo={puppet:["Puppet",1.38,.35],squeaky:["Squeaky",1.8,.1],giant:["Giant",.66,.15],tin:["Tin can",1.05,.75],plain:["Just me",1,0]},ab="class S extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'p',defaultValue:1,automationRate:'k-rate'}]}constructor(){super();this.b=new Float32Array(8192);this.w=0;this.f=0}process(i,o,q){const x=i[0][0],y=o[0][0],p=q.p[0],N=1400;if(!y)return true;for(let n=0;n<y.length;n++){this.b[this.w]=x?x[n]:0;if(Math.abs(p-1)<.01)y[n]=this.b[this.w];else{this.f+=(1-p)/N;this.f-=Math.floor(this.f);let s=0;for(let k=0;k<2;k++){const f=(this.f+k*.5)%1,d=f*N+2,r=(this.w-d+8192)%8192,a=Math.floor(r),t=r-a,g=Math.sin(Math.PI*f);s+=g*g*(this.b[a]*(1-t)+this.b[(a+1)%8192]*t)}y[n]=s}this.w=(this.w+1)%8192}return true}}registerProcessor('shift',S)",lb="class T extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const x=i[0][0];if(x)for(let k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}}registerProcessor('tap',T)",Ec=class{constructor(t,e){this.ac=t,this.bus=e,this.on=new Map,this.level=0,this.muted=!1,this.buf=new Float32Array(512),this.out=t.createMediaStreamDestination(),this.stream=this.out.stream,this.clips=new Map,this.allow=()=>!0,this.ready=t.audioWorklet?t.audioWorklet.addModule(URL.createObjectURL(new Blob([lb],{type:"text/javascript"}))).catch(()=>{}):Promise.resolve()}async tap(t,e){await this.ready;try{let n=new AudioWorkletNode(this.ac,"tap",{numberOfOutputs:0}),s={cur:[],q:0,v:0};return n.port.onmessage=r=>this.hear(t,s,r.data),e.connect(n),n}catch{}}hear(t,e,n){if(!this.allow(t)){e.cur=[],e.v=0,this.clips.delete(t);return}let s=this.ac.sampleRate,r=0;for(let l of n)r+=l*l;let o=Math.sqrt(r/n.length)>.018;if(!o&&!e.cur.length)return;e.cur.push(n),o?(e.q=0,e.v++):e.q++;let a=e.cur.length*2048/s;if(!(e.q*2048/s<.3&&a<2.8)){if(e.v*2048/s>.4){let l=this.ac.createBuffer(1,e.cur.length*2048,s),c=l.getChannelData(0);e.cur.forEach((u,f)=>c.set(u,f*2048));let h=this.clips.get(t)||[];h.length<7?h.push(l):h[Math.floor(Math.random()*7)]=l,this.clips.set(t,h)}e.cur=[],e.q=e.v=0}}clip(t){let e=this.clips.get(t);return e?.length?e[Math.floor(Math.random()*e.length)]:null}async start(t){let e=this.ac,n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});this.raw=n;let s=e.createMediaStreamSource(n);this.me=e.createAnalyser(),this.me.fftSize=512,s.connect(this.me);let r;try{await e.audioWorklet.addModule(URL.createObjectURL(new Blob([ab],{type:"text/javascript"}))),r=new AudioWorkletNode(e,"shift",{outputChannelCount:[1]}),this.p=r.parameters.get("p"),s.connect(r)}catch{r=s}this.wet=e.createGain(),this.dry=e.createGain();let o=e.createDelay(.05),a=e.createGain(),l=e.createBiquadFilter();o.delayTime.value=.0042,a.gain.value=.55,l.type="bandpass",l.frequency.value=1300,l.Q.value=.7,this.gate=e.createGain(),r.connect(this.dry).connect(this.gate),r.connect(l).connect(o),o.connect(a).connect(o),o.connect(this.wet).connect(this.gate),this.gate.connect(this.out),this.set(t),this.tap("me",this.gate)}set(t){this.kind=t;let[,e,n]=Eo[t]||Eo.puppet;this.p&&(this.p.value=this.tiny?Math.max(1.9,e):e),this.wet&&(this.wet.gain.value=n*1.6,this.dry.gain.value=1-n*.6)}mute(t){this.muted!==t&&(this.muted=t,this.gate&&this.gate.gain.setTargetAtTime(t?0:1,this.ac.currentTime,.012))}rms(t){t.getFloatTimeDomainData(this.buf);let e=0;for(let n of this.buf)e+=n*n;return Math.sqrt(e/this.buf.length)}mine(){if(!this.me||this.muted)return this.level=0;let t=Math.min(1,Math.max(0,(this.rms(this.me)-.012)*7));return this.level+=(t-this.level)*(t>this.level?.6:.15)}add(t,e){this.drop(t);let n=this.ac,s=new Audio;s.srcObject=e,s.muted=!0,s.play?.().catch(()=>{});let r=n.createMediaStreamSource(e),o=n.createAnalyser(),a=n.createBiquadFilter(),l=n.createGain(),c=n.createPanner();o.fftSize=512,a.type="lowpass",a.frequency.value=15e3,c.panningModel="HRTF",c.distanceModel="linear",c.refDistance=1.5,c.maxDistance=17,c.rolloffFactor=1,r.connect(o),r.connect(a).connect(l).connect(c).connect(this.bus);let h={el:s,s:r,a:o,l:a,g:l,p:c,v:0};this.on.set(t,h),this.tap(t,r).then(u=>h.tap=u)}drop(t){let e=this.on.get(t);e&&(e.s.disconnect(),e.g.disconnect(),e.p.disconnect(),e.el.srcObject=null,this.on.delete(t))}place(t,e,n,s,r,o,a,l){let c=this.on.get(t);if(!c)return 0;let h=this.ac.currentTime;a&&(e=l.x,n=l.y,s=l.z-.5),c.p.positionX.setTargetAtTime(e,h,.04),c.p.positionY.setTargetAtTime(n,h,.04),c.p.positionZ.setTargetAtTime(s,h,.04),c.l.frequency.setTargetAtTime(r?15e3:750,h,.08),c.g.gain.setTargetAtTime(o*(c.vol??1)*(r?1.25:.8),h,.08);let u=Math.min(1,Math.max(0,(this.rms(c.a)-.01)*7));return c.v+=(u-c.v)*(u>c.v?.6:.2)}};var et=i=>document.getElementById(i),Fi=F,Yf=matchMedia("(prefers-reduced-motion:reduce)").matches,an=(i,t,e)=>i<t?t:i>e?e:i,Ke=(i,t)=>1-Math.exp(-i*t),Ue=Math.hypot,Ji=i=>Math.atan2(Math.sin(i),Math.cos(i)),Js=(i,t)=>i+Math.random()*(t-i),Fe=new Fi,_s=new Fi,Fn=new Fi,Zi=new Fi,Rm=new Xi,cb=new Se,Ha=new Fi(0,1,0),bs=!!self.PUPPET_ONLINE,qc=[],Lc=[];addEventListener("error",i=>qc.push((i.message||"error")+" @ "+String(i.filename||"").split("/").pop().slice(0,30)+":"+i.lineno+":"+i.colno));addEventListener("unhandledrejection",i=>qc.push("promise: "+String(i.reason?.stack||i.reason).slice(0,240)));var ld=async i=>{let t=self.PUPPET_PACK?.[i];if(t===void 0)return fetch(i);if(delete self.PUPPET_PACK[i],typeof t!="string")return{json:async()=>t};let e=atob(t),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new Response(n)};self.puppetGet=ld;if(!document.createElement("canvas").getContext("webgl2")){et("load").textContent="This browser can\u2019t draw 3D right now. Try Chrome or Edge, and check that hardware acceleration is on.";for(let i of["alone","friends","dress1"])et(i).disabled=!0;throw new Error("no webgl2")}var He=new Bl({canvas:et("view"),antialias:!0,powerPreference:"high-performance"});He.shadowMap.enabled=!0;He.shadowMap.type=yf;He.toneMapping=xa;He.autoClear=!1;He.info.autoReset=!1;var pe=new ho;pe.background=new ie(329485);pe.fog=new Hl(329486,.042);var ae=new mn(75,1,.05,40);ae.rotation.order="YXZ";pe.add(ae);var cd=new ho,Cr=new mn(55,1,.01,10);cd.add(Cr);var Oo="medium",si=1,zi=null,kc=null,Ks=null,hb={uniforms:{tDiffuse:{value:null},t:{value:0},amt:{value:1},hurt:{value:0},res:{value:new vt(1,1)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform float amt;uniform float hurt;uniform vec2 res;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 q=.5+d*(1.+r2*.045*amt);float ca=(.0009+r2*.0055)*amt+hurt*.012;vec3 c=vec3(texture2D(tDiffuse,q+d*ca).r,texture2D(tDiffuse,q).g,texture2D(tDiffuse,q-d*ca).b);
float l=dot(c,vec3(.299,.587,.114));c=mix(c,vec3(l),.10*amt);c+=mix(vec3(-.004,.004,.016),vec3(.02,.006,-.016),smoothstep(.0,.65,l))*amt;c=mix(c,c*c*(3.-2.*c),.32*amt);
vec2 g=floor(u*res/1.6);float n=h(g+fract(t)*91.7)-.5;c+=n*(.055*amt)*(1.15-l);c*=1.-.012*amt*sin(u.y*res.y*1.7);c*=1.-smoothstep(.18,.62,r2)*.55*amt;gl_FragColor=vec4(max(c,0.),1.);}`},za=()=>wm[Oo];function Da(){let i=Math.min(devicePixelRatio,2)*za().res/(devicePixelRatio>1.4?1.25:1)*si;He.setPixelRatio(Math.max(.4,i)),He.setSize(innerWidth,innerHeight,!1);for(let t of[ae,Cr])t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix();zi&&(zi.setPixelRatio(He.getPixelRatio()),zi.setSize(innerWidth,innerHeight),kc.setSize(innerWidth*He.getPixelRatio()/2,innerHeight*He.getPixelRatio()/2),Ks.uniforms.res.value.set(innerWidth,innerHeight).multiplyScalar(He.getPixelRatio()))}addEventListener("resize",Da);var Ua=new go(8165080,4863526,.7),$c=new xo(9416959,.3);$c.position.set(4,9,3);pe.add(Ua,$c);var hd=(i,t,e,n,s,r)=>{let o=new nc(i,0,t,e,n,s);return r&&(o.castShadow=!0,o.shadow.camera.near=.25,o.shadow.bias=-.002,o.shadow.normalBias=.03),o},Sn=hd(16768942,26,.66,.75,.4,1);ae.add(Sn,Sn.target);Sn.position.set(-.3,-.22,0);Sn.target.position.set(0,-.1,-6);var sh=new ga(16764822,0,5,1.8);ae.add(sh);sh.position.set(0,0,-.2);var yi=hd(16747066,15,.75,.6,1.2,1);pe.add(yi,yi.target);var ji=new ga(16758085,0,7,1.6);pe.add(ji);var Zf=bs?[0,1,2].map(()=>{let i=hd(16768942,14,.5,.8,1.1);return pe.add(i,i.target),i}):[];function Ym(i){Oo=i;let t=za();for(let e of[Sn,yi])e.castShadow=t.shadow>0,t.shadow&&e.shadow.mapSize.x!==(e===yi?Math.min(1024,t.shadow):t.shadow)&&(e.shadow.mapSize.setScalar(e===yi?Math.min(1024,t.shadow):t.shadow),e.shadow.map?.dispose(),e.shadow.map=null);ae.far=t.far,Xs.uHaze.value=t.haze,t.post&&!zi&&(zi=new hc(He,new Mn(4,4,{type:Qn,samples:2})),zi.addPass(new uc(pe,ae)),kc=new bo(new vt(256,256),.34,.65,1),zi.addPass(kc),zi.addPass(new fc),Ks=new _o(hb),zi.addPass(Ks)),zi&&(kc.enabled=!!t.glow,Ks.enabled=Et.film),Da()}var Na=()=>{Ym(Et.quality==="auto"?Pa:Et.quality)},Pa="medium",wn,No,Io,Ki={},Nn={},ub="duck chicken bell horn melon trombone radio drum pan bucket projector step1 step2 cash lose thud clack grab throwp boing snip strain hum hey hm gone laugh stomp squeak heart sting jack creak door drone chase glass pop bonk slip zzz cymbal music chime shriek sniff bellring alarm thunder ring chatter chomp whoosh waltz fanfare".split(" ");async function zc(){if(wn)return wn.resume();wn=new(window.AudioContext||window.webkitAudioContext),Io=wn.createGain(),Io.gain.value=Et.vol,Io.connect(wn.destination),No=wn.createDynamicsCompressor(),No.connect(Io),await Promise.all(ub.map(async i=>{try{Ki[i]=await wn.decodeAudioData(await(await ld(`sfx/${i}.mp3`)).arrayBuffer())}catch{}}));for(let i of["drone","chase","alarm","waltz"])if(Ki[i]){let t=wn.createBufferSource(),e=wn.createGain();t.buffer=Ki[i],t.loop=!0,e.gain.value=0,t.connect(e).connect(No),t.start(),Nn[i]=e.gain}}function Xt(i,t=1,e=1){if(!Ki[i])return;let n=wn.createBufferSource(),s=wn.createGain();return n.buffer=Ki[i],n.playbackRate.value=e*Js(.95,1.05),s.gain.value=t,n.connect(s).connect(No),n.start(),n}function ne(i,t,e,n,s=1,r=1,o=2.4){if(!Ki[i]||!D||Ue(t-ae.position.x,n-ae.position.z)>34)return;let l=wn.createBufferSource(),c=wn.createGain(),h=wn.createPanner(),u=wn.createBiquadFilter();l.buffer=Ki[i],l.playbackRate.value=r*Js(.96,1.04),h.panningModel="HRTF",h.refDistance=o,h.rolloffFactor=1.35,h.positionX.value=t,h.positionY.value=e,h.positionZ.value=n;let f=D.los(ae.position.x,ae.position.y,ae.position.z,t,e,n,1);return u.type="lowpass",u.frequency.value=f?16e3:1100,c.gain.value=s*(f?1:.8),l.connect(c).connect(u).connect(h).connect(No),l.start(),{s:l,p:h,l:u}}function fb(){if(!wn)return;let i=wn.listener,t=ae.getWorldDirection(Fe),e=ae.position;i.positionX?(i.positionX.value=e.x,i.positionY.value=e.y,i.positionZ.value=e.z,i.forwardX.value=t.x,i.forwardY.value=t.y,i.forwardZ.value=t.z):(i.setPosition(e.x,e.y,e.z),i.setOrientation(t.x,t.y,t.z,0,1,0))}var Zm={};async function db(){let i=0,t=()=>self.puppetBroken||(et("load").textContent=`Unlocking the doors\u2026 ${++i} of 3`);await Promise.all([vm().then(t),...["props","things"].map(async e=>{mm(await(await ld(`data/${e}.json`)).json()),t()})])}var ki,Co,_r,Me,Fo,vs,Gn,Tr,ri,br,Ia,jm,Di,Yc,La=[],Dc=[],Tn=(i,t,e,n,s,r)=>{let o=new ge(i,t);return o.position.set(e,n,s),r.add(o),o},er=()=>Et.look||Ri[rt?.col||0];function pb(i){let t=new Wl(new Ei(1,1,1,5),new ui({color:i,emissive:i,emissiveIntensity:.35,roughness:.8}),14);t.frustumCulled=!1,pe.add(t);let e=Tn(rn("it_trolley"),Ge("prop"),0,0,0,pe);return e.scale.set(1.5,-1.5,1.5),{r:t,t:e}}function mb(){ki=new mi("maker"),ki.o.scale.setScalar(1.5),ki.root=new De,ki.root.add(ki.o),pe.add(ki.root);let i=[6,2829363,110,180];Co=new De,Tn(new Ei(.08,.08,.2,14),qs(16767392),0,-.2,0,Co);let t=new Vn;t.add(In(.12,.07,i,14,.03),0,-.1).add(In(.125,.04,i,14),0,-.34).add(oe(.2,.02,.2,i,.004),0,-.34);for(let u=0;u<6;u++)t.add(In(.008,.24,i,5),Math.cos(u*1.047)*.108,-.32,Math.sin(u*1.047)*.108);Tn(ei(t.build()),Ge("prop"),0,0,0,Co),ki.j.ForeL.add(Co),Co.position.set(0,-.36,.03),_r=new De;let e=new ui({color:14015458,roughness:.2,metalness:.55,emissive:2106410,side:2}),n=new ui({color:11740958,roughness:.3});_r.b=[-1,1].map(u=>{let f=new De,d=new ua;return d.moveTo(0,0),d.lineTo(u*.06,.02),d.lineTo(u*.012,.62),d.lineTo(0,.6),Tn(new Kl(d,{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),e,0,0,u*.01,f),Tn(new fo(.06,.018,10,24),n,-u*.06,-.12,0,f),_r.add(f),f}),ki.j.ForeR.add(_r),_r.position.set(0,-.36,.04),_r.rotation.x=Math.PI*.98,vs=new De;for(let u=0;u<5;u++)Tn(new Ql(.07),qs(16769658),Math.cos(u*1.257)*.45,0,Math.sin(u*1.257)*.45,vs);pe.add(vs),Gn=new mi(Ri[1],!0,Ge("ghost")),pe.add(Gn.o),Gn.o.visible=!1,Tr=new mi(er()),pe.add(Tr.o),Tr.o.visible=!1,Me={g:new De,arm:[],str:[],toy:{}},Cr.add(Me.g),Me.h=new go(12570879,7031344,.7),Me.d=new xo(16769200,2),Me.d.position.set(-1,2,2),cd.add(Me.h),Cr.add(Me.d,Me.d.target),Me.d.target.position.set(0,0,-1),[0,1].forEach(u=>{let f=new De;f.hand=Tn(rn("it_sack"),Ge("skin"),0,0,0,f),f.hand.scale.setScalar(.95),Me.g.add(f),Me.arm.push(f),Me.str.push(Tn(new Ei(.0012,.0016,1,6),qs(16180928,{transparent:!0,opacity:.55,fog:!1}),0,0,0,Me.g))}),Me.torch=Tn(rn("it_lamp"),Ge("prop"),0,-.36,.05,Me.arm[0]),Me.torch.rotation.x=Math.PI+.05,Me.torch.scale.setScalar(.72),Me.torch.position.set(0,-.27,.06);for(let u in en){let f=Tn(rn("it_"+u),Ge("prop"),.2,-.27,-.5,Me.g);f.visible=!1,Me.toy[u]=f}Jm();let s=200;Fo=new Xl(new tn().setAttribute("position",new Ye(new Float32Array(s*3).map(()=>Js(-5,5)),3)),new ca({color:16769712,size:.014,transparent:!0,opacity:.5,depthWrite:!1})),Fo.frustumCulled=!1,pe.add(Fo);for(let u=0;u<(bs?4:1);u++)La.push(pb(To[u]));{let u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d"),d=f.createRadialGradient(32,32,2,32,32,31);d.addColorStop(0,"rgba(0,0,0,.85)"),d.addColorStop(.6,"rgba(0,0,0,.4)"),d.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=d,f.fillRect(0,0,64,64);let m=new Kn({map:new $i(u),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let y=0;y<9;y++){let g=Tn(new qi(1,1),m,0,.03,0,pe);g.rotation.x=-Math.PI/2,g.visible=!1,g.renderOrder=1,Dc.push(g)}}{let f=new tn;f.setAttribute("position",new Ye(new Float32Array(1320),3)),f.setAttribute("uv",new Ye(new Float32Array(880),2));let d=[];for(let m=0;m<219;m++)d.push(m*2,m*2+1,m*2+3,m*2,m*2+3,m*2+2);f.setIndex(d),ri=new ge(f,new Je({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{t:{value:0},c:{value:new ie(1,.75,.3)},a:{value:0}},vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float t;uniform vec3 c;uniform float a;varying vec2 u;varying float d;void main(){float tw=.75+.25*sin(u.x*46.+u.y*5.);float run=.95+1.3*pow(.5+.5*sin(u.x*2.4-t*5.),6.);float e=1.-pow(abs(u.y*2.-1.),3.);gl_FragColor=vec4(c*tw*run,a*e*exp(-d*.035)*smoothstep(.2,1.4,u.x));}"})),ri.frustumCulled=!1,ri.renderOrder=2,ri.n=220,pe.add(ri)}let r=()=>{let u=new De,f=d=>new Je({transparent:!0,depthWrite:!1,side:2,blending:fs,uniforms:{c:{value:new ie(1,.86,.6)},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 n;varying vec3 e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float k;varying vec2 u;varying vec3 n;varying vec3 e;void main(){"+d+"}"});return u.c=new ge(new Ei(.1,1,1,28,1,!0).translate(0,-.5,0),f("float f=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(c*k*f*f*(.06+.5*u.y*u.y)*.55,1.);")),u.d=new ge(new uo(1,40).rotateX(-Math.PI/2),f("float d=length(u-.5)*2.;gl_FragColor=vec4(c*k*(1.-smoothstep(.72,1.,d))*.5,1.);")),u.add(u.c,u.d),u.c.renderOrder=5,u.aim=(d,m,y,g,p,b,_=0)=>{u.c.position.set(d,m,y),Fe.set(d-g,m-_,y-p);let v=Fe.length();u.c.quaternion.setFromUnitVectors(Ha,Fe.divideScalar(v)),u.c.scale.set(b,v,b),u.d.position.set(g,_+.035,p),u.d.scale.setScalar(b)},pe.add(u),u.visible=!1,u};br=r(),Ia=r();{Di=new De;let u=qs(590083),f=new ui({color:15326382,roughness:.45,emissive:2761748});Tn(new Os(1,20,14),u,0,0,0,Di).scale.set(.115,.16,.05),Tn(new Os(1,12,8),new ui({color:10496554,roughness:.3}),0,-.075,.034,Di).scale.set(.06,.04,.035),Tn(new fo(1,.13,8,28),new ui({color:9180434,roughness:.35}),0,0,.012,Di).scale.set(.113,.158,.11);for(let g=0;g<16;g++){let p=g/16*6.2832,b=Tn(new Jl(.0165,.062-.016*(g%2),6),f,Math.cos(p)*.088,Math.sin(p)*.128,.04,Di);b.rotation.z=p+Math.PI/2}Di.visible=!1,pe.add(Di)}jm=[0,1,2].map(()=>Tn(new Ei(.004,.004,1,5),qs(15786168),0,0,0,pe));let o=new ho,a=new mn(30,1,.1,10),l=document.createElement("canvas"),c=new go(16777215,11573888,34),h=new xo(16777215,7);o.add(c),h.position.set(1,2,3),o.add(h),Yc=(u,f,d,m,y,g=l)=>{c.intensity=u.isMesh?34:1.5,h.intensity=u.isMesh?7:2.6;let p=new Mn(m,y),b=new Uint8Array(m*y*4),_=g.getContext("2d");g.width=m,g.height=y,a.aspect=m/y,a.updateProjectionMatrix(),a.position.set(...f),a.lookAt(...d),o.add(u),He.setRenderTarget(p),He.setClearColor(0,0),He.clear(),He.render(o,a),He.readRenderTargetPixels(p,0,0,m,y,b);let v=_.createImageData(m,y);for(let P=0;P<y;P++)for(let E=0;E<m;E++){let A=((y-1-P)*m+E)*4,I=(P*m+E)*4;for(let w=0;w<3;w++)v.data[I+w]=255*Math.min(1,b[A+w]/255)**.45;v.data[I+3]=b[A+3]}return _.putImageData(v,0,0),o.remove(u),He.setRenderTarget(null),p.dispose(),g};for(let u in en)Zm[u]=Yc(new ge(rn("it_"+u),Ge("prop")),[.6,.55,1],[0,.13,0],96,96).toDataURL()}function Jm(){let i=er();rt&&(rt.look=i),Me.k="",Tr.wear(i)}var D=null,rt=null,Ce=null,js=[],Va=[],Zc=[],Lo=new Map,xi=new Map,me="menu",Ln=0,on=0,Ui=0,ed=0,Fa=0,Uc=0,Nc=0,ko=0,Tc=0,jf=0,Mr=0,Wn=0,Ac=75,Ar=0,Ea=1.55,zo=()=>({v:4,night:1,bank:0,up:{},toys:{0:{popgun:2}},parts:{},names:{},job:null,seed:1+Math.floor(Math.random()*1e6)}),Km="puppet-heist-saves",ud=()=>new Date().toLocaleDateString("en-CA"),kn={},nr="solo",ce=zo();var Sr=0,Fc=0,jc=0,wr=0,Do=[],Uo=null,Qm=0,t0=0;try{kn=JSON.parse(localStorage.getItem(Km)||"{}")||{}}catch{}var fd=()=>{zt.role!=="guest"&&nr!=="daily"&&(kn[nr]=structuredClone(ce));try{localStorage.setItem(Km,JSON.stringify(kn))}catch{}},gb=i=>{ce.toys[i.id]={...i.toys},ce.parts[i.id]={a:[...i.arms],l:i.leg}},Cc=()=>{ce.up={...D.up},ce.bank=D.bank;for(let i of D.ps)ce.toys[i.id]={...i.toys},ce.parts[i.id]={a:[...i.arms],l:i.leg};fd()},zt=new Sc(self.PUPPET_PEER||{debug:0}),Ie=null,Qi={},Pm=0,Qs={},Oc=[],ka=[],xb={};function e0(){Ce&&(pe.remove(Ce.root),Ce.dispose());for(let i of[...js.filter(Boolean),...Zc.map(t=>t.g),...Lo.values(),...Do])pe.remove(i);Do=[],js=[],Va=[],Zc=[],Lo.clear()}function rh(i){e0(),D=new pc(i),rt=D.P(Ar)||D.ps[0],rt.remote=!1,D.me=rt,rt.look=er(),Ce=_m(D.L,D),pe.add(Ce.root);let t=D.lobby?-.7:0;La.forEach(e=>e.y=5.02+t),Va=Ce.racks,tr=new Set,vb=[],nd=0,id=0,wr=0,Ie&&(Ie.tiny=D.mod==="heads",Ie.set(Et.vfx)),D.loot.forEach(n0),Ui=on=Fa=Mr=0;for(let e of D.ps)e.bub&&pe.remove(e.bub.s);for(let[e,n]of xi)D.P(e)||(pe.remove(n.o,n.tag),xi.delete(e));Et.quality==="auto"&&(si=Math.max(si,.8)),Da()}var yb=i=>i==="leg"?"ShinL":i===0?"ForeL":"ForeR",tr=new Set,vb=[],nd=0,id=0;function n0(i){let t;if(i.k==="limb"){let n=D.P(i.who)?.look||er();if(i.part==="head"){let s=new mi(n,!0,Ge("limb"));s.face(.2,.8,.6,.5),t=s.j.Head,t.position.set(0,.05,0)}else t=new ge(i.junk?rn(i.part==="leg"?"lo_leg":i.part?"lo_plunger":"lo_whisk"):bc(n)[yb(i.part)].g,Ge("limb")),t.rotation.set(Math.PI/2,0,0),t.position.y=.12}else t=new ge(rn("it_"+i.k),Ge("prop")),t.castShadow=!0,t.receiveShadow=!0,i.toy&&t.scale.setScalar(1.2),i.sz&&t.scale.setScalar(i.sz);let e=new De;if(e.add(t),e.m=t,i.box>=0){t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.getSize(new Fi),s=Math.max(n.x,n.z),r=D.L.boxesIn[i.box].b,o=r.kind==="chest"?.3:.8;i.ry=r.ry+(n.z>n.x?Math.PI/2:0),t.scale.multiplyScalar(Math.min(1,.85/s,o/n.y,.5/Math.min(n.x,n.z)))}pe.add(e),js[D.loot.indexOf(i)]=e}var _b=()=>[{id:0,name:Et.name||"You",col:0,toys:ce.toys[0],parts:ce.parts[0],look:Et.look||Ri[0]},...[...zt.friends.values()].map(i=>({id:i.id,name:i.name,col:i.col,toys:ce.toys[i.id],parts:ce.parts[i.id],remote:!0,look:i.look||Ri[i.col]}))];function Er(i,t){let e=i?null:ce.job||{pi:0,mod:"none",seed:ce.seed},n={seed:i?1:e.seed,night:ce.night,up:ce.up,bank:ce.bank,lobby:i,players:_b(),job:e,jobs:i?Uf(ce.night,ce.seed):[]};if(xb={},ka=[],Qs={},rh(n),zt.role==="host"){for(let s of zt.friends.values())s.seen={};zt.sendAll({go:{...n,players:n.players.map(s=>({...s,remote:!0}))},msg:t})}i&&(fd(),ce.night>1&&Math.random()<.4&&(D.L.racks[0].sc={w:Math.random()<.5?0:1,t:0})),dd(i,t)}function dd(i,t){if(rt.yaw=0,rt.pitch=0,me="play",Sr=0,Ni(null),et("view").focus(),bb(i?t?.[2]:null),i)Jc(t?.[0]||"The wagon",t?.[1]||"Pick a job off the wall, then click the door",4.5);else{let e=gs[D.mod];Jc(D.L.place.name,`${D.mod==="none"?"":e.n+". "+e.d+". "}Steal $${D.quota}, then get out alive`,4.4),D.night===1&&(ko=5);let n=D.L.wanted;et("want").innerHTML="";let s=D.L.prize;if(s){let r=document.createElement("div");r.id="pz",r.textContent=`Big prize: ${xe[s.k].n.toLowerCase()}, $${s.val}, in the ${s.name}${D.L.room[D.L.start]!==void 0&&s.room===D.L.vault?" (climb in through a vent)":""}`,et("want").append(r)}n.length&&et("want").append("Wanted, pays double: "+n.map(r=>xe[r].n.toLowerCase()).join(", "))}et("want").hidden=!!i,et("fade").style.opacity=0,(i||D.night>1)&&(ko=0,et("tip").style.opacity=0),Rr=0,$s=!1,pd()}var sd=0;function bb(i){let t=et("bill");if(!i?.length){t.classList.remove("in");return}let e=document.createElement("h3");e.textContent="Last night\u2019s stars",t.replaceChildren(e,...i.map(n=>{let s=document.createElement("div"),r=document.createElement("b"),o=document.createElement("span");return r.textContent=D.ps.length>1||i.some(a=>a.id!==i[0].id)?`${n.name}: ${n.t}`:n.t,o.textContent=n.d,s.append(r,o),s})),setTimeout(()=>{t.classList.add("in"),Xt("fanfare",.4)},500),sd=13}var rd=i=>{et("fade").style.opacity=1,setTimeout(i,380)};function Mb(i){if(zt.role==="guest")return;let t=D,e=i==="win",n=gs[t.mod].pay,s=i==="caught"?2600:900;if(nr==="daily"){let o=ud(),a=kn.daily?.d===o?kn.daily.s:0,l=e?t.money:0;l>a&&(kn.daily={d:o,s:l}),fd(),setTimeout(()=>rd(()=>Ba(e?`Tonight\u2019s special: you stole $${l}. ${l>a?"That\u2019s your best today":"Your best today is $"+a}.`:`Tonight\u2019s special: you didn\u2019t make it out, so it doesn\u2019t count.${a?" Your best today is $"+a+".":""}`)),s);return}for(let o of t.ps){ce.toys[o.id]={...o.toys};let a=!e||o.out;ce.parts[o.id]={a:o.arms.map(l=>o.out?2:l||(a?2:0)),l:o.out?2:o.leg||(a?2:0)}}let r;if(e){let o=Math.round((t.money-t.quota+t.quota*.45)*n),a=t.ps.filter(c=>c.away).length,l=t.hurt(rt);ce.bank+=Math.max(0,o),ce.night++,r=[t.ps.length>1&&a<t.ps.length?`${a} of ${t.ps.length} made it out`:"Got away with it",`You stole $${t.money} and kept $${Math.max(0,o)}. ${l?"You\u2019re missing parts. Restring them at the bench":"Spend it, pick a job, then click the door"}`]}else{let o=t.ps.some(a=>a.out||t.hurt(a))?". He kept your parts, so we fixed you with junk":". Try again";r={caught:["He cut every string","You were hanging in his window with a price tag"+o],late:["The sun came up",`You only stole $${t.money} of $${t.quota}`+o],shut:["You didn\u2019t make it out","The way out closed"+o]}[i]}zt.role&&zt.sendAll({ov:i}),e&&(Et.best=Math.max(Et.best,ce.night-1)),Pi(),ce.seed=1+Math.floor(Math.random()*1e6),ce.job=null,r.push(t.aw||t.awards()),setTimeout(()=>rd(()=>Er(!0,r)),s)}var od=0,Bc=0;function Jc(i,t="",e=2){et("big").textContent=i,et("small").textContent=t,et("say").style.opacity=1,od=e}function Yt(i,t=""){et("note").textContent=i,et("note").className=t,et("note").style.opacity=1,Bc=2.4}var pn=i=>wc(Et.keys[i]),Im=()=>D.m.tgt===rt.id,wb=[["seen",()=>rt.seen&&rt.note>.3,()=>"He\u2019s looking your way. Stop moving and hang limp.",1],["insp",()=>D.m.s==="inspect"&&Im(),()=>"Don\u2019t move. He thinks you\u2019re just a puppet.",1],["chase",()=>D.m.s==="spot"||D.m.s==="chase"&&Im(),()=>"Run! Break his line of sight, then hide in a wardrobe or under a table.",1],["carry",()=>rt.carried,()=>"He\u2019s putting you away. Keep pressing keys to wriggle free.",1],["hid",()=>rt.hid>=0,()=>`He can\u2019t see you in here. ${pn("use")} to climb out.`,1],["esc",()=>D.phase==="escape",()=>"Blue yarn on the floor leads to the way out. Look for the tall blue light. Anything you carry counts.",1],["bit",()=>rt.bit,()=>`Wind-up teeth! ${pn("use")}, fast, to pry them off.`,1],["spotl",()=>D.c.some(i=>i.k==="spot"&&i.s!=="off"&&Ue(i.x-rt.x,i.z-rt.z)<7),()=>"That spotlight is looking for you. Freeze when it touches you, or cork it.",1],["copy",()=>Qc&&Ln-Qc>2.5,()=>"That was a copycat. Look for a string: real puppets always have one going up to the ceiling.",1],["fix",()=>D.lobby&&D.worn(rt),()=>"Restringing a part costs money at the bench. The scrap box next to it is free, and it shows.",1],["job",()=>D.lobby,()=>"Three jobs on the wall by the door. Harder ones pay more. Click one to pick it."],["scr",()=>Kc&&Ln-Kc>2.5,()=>"Some of them are only pretending to be puppets. Crouch when you pass close."],["lis",()=>!D.lobby&&D.t>14&&!gi,()=>`Stand still and hold ${pn("listen")} to listen. You\u2019ll hear him, traps and good loot through the walls.`],["jackt",()=>!D.lobby&&D.L.boxesIn.some(i=>i.has==="jack"&&!i.open&&Ue(i.x-rt.x,i.z-rt.z)<2.6),()=>"If a box rattles, leave it shut."],["limb",()=>D.loot.some(i=>i.k==="limb"&&!i.gone&&i.racked&&i.who===rt.id),()=>"He hung your missing part on a rack. Follow the green arrow to get it back."],["high",()=>rt.hang&&rt.y>1,()=>"Move to slide along the rail and swing out to high shelves."],["hold",()=>rt.hold&&xe[rt.hold.k]&&!xe[rt.hold.k].big,()=>`${pn("stash")} puts it in your sack. ${pn("toss")} throws it.`],["big",()=>rt.hold&&xe[rt.hold.k]?.big,()=>"Too big for the sack. Carry it home, and mind the doorframes."],["toy",()=>Object.values(rt.toys).some(i=>i),()=>"You have a toy. Press its number, then "+pn("use")+" to use it on him."],["near",()=>D.L.hides.some(i=>i.by<0&&Ue(i.x-rt.x,i.z-rt.z)<2),()=>`You can hide in wardrobes and on empty hooks. ${pn("crouch")} lets you crawl under beds and tables.`],["yarn",()=>rt.hold&&xe[rt.hold.k]||rt.sack.length>1,()=>"Follow the golden yarn on the floor to the hatch. Drop your loot in the glow."],["grip",()=>rt.hang&&rt.grip<.5,()=>`You can\u2019t hang forever. Watch the bar, and press ${pn("crouch")} to drop fast.`],["up",()=>D.t>30,()=>`Hold ${pn("up")} to climb your string. Some rooms only open up high.`],["loby",()=>D.lobby,()=>"Look at something on the counter and click to buy it."]],gi=0,Kc=0,Qc=0,Ii={id:"copy",arms:[1,1],leg:1,hid:-1,by:-1,grabs:-1,y:0,pitch:0,still:0,stun:0,ground:!0,lamp:!0,jt:0},te=i=>i.p===rt.id,En=i=>D.P(i.p)||rt;function oh(i){let t=D.m,e=D.L;switch(i.type){case"step":te(i)&&Xt(Math.random()<.5?"step1":"step2",i.soft?.05:i.run?.34:.17,i.run?1.15:1);break;case"rattle":te(i)&&Xt("clack",.16,1.5);break;case"land":te(i)&&(Xt("thud",.5),on=.1);break;case"bump":te(i)&&(Xt("thud",.35,1.4),on=.07);break;case"up":te(i)&&Xt("strain",.16,1.2);break;case"squeak":te(i)&&Xt("squeak",.11);break;case"click":te(i)&&Xt("clack",.2,1.8);break;case"stomp":{let n=Ue(t.x-rt.x,t.z-rt.z);ne("stomp",i.x,.2,i.z,i.run?1.5:.95,i.run?1.1:1,3),n<7&&(on=Math.max(on,(7-n)*(i.run?.012:.005)));break}case"door":ne("door",i.x,1.3,i.z,i.big?1:i.soft?.2:.5,1,2.6);break;case"open":ne("creak",i.x,1,i.z,.55),e.boxesIn[i.id].open=1,te(i)&&(Wn=1);break;case"empty":te(i)&&Yt("Empty");break;case"jack":{let n=e.boxesIn[i.id],s=new De,r=new mi(Ri[1]).j.Head;r.position.set(0,0,0),r.scale.setScalar(1.25);let o=new De;for(let a=0;a<9;a++){let l=new ge(Sb,Eb);l.rotation.x=Math.PI/2+.15,l.position.y=a*.062,o.add(l)}s.add(o,r),s.position.set(n.x,n.y,n.z),s.rotation.y=n.b.ry,pe.add(s),Zc.push({g:s,h:r,s:o,t:0}),ne("jack",n.x,1,n.z,1.6,1,4),te(i)&&(Xt("sting",.3),on=.3),Yt("Jack-in-the-box! He heard that.","bad");break}case"grab":te(i)&&(Xt("grab",.35,1.2),Wn=1,xe[i.k]?Yt(`${rt.hold?.au?"Solid gold "+xe[i.k].n.toLowerCase():xe[i.k].n}, $${i.v}`,i.v>=70?"good":""):Yt("Carry it to them, or drop it down the hatch"));break;case"toy":te(i)&&(Xt("bell",.35,1.5),Wn=1,Yt(`${en[i.k].n}. ${en[i.k].d}`,"good"));break;case"place":te(i)&&Xt("throwp",.1,.8);break;case"throw":te(i)&&(Xt("throwp",.3),Wn=1);break;case"stash":te(i)&&(Xt("grab",.3,.8),Yt("In the sack"));break;case"no":te(i)&&(Xt("clack",.2,.7),Yt(i.why));break;case"loot":ne(xe[i.k].s||i.k,i.x,i.y,i.z,.3+i.n*.9);break;case"knock":ne("clack",i.x,.1,i.z,.4);break;case"dent":Ue(i.x-rt.x,i.z-rt.z)<5&&Yt(`Dented it, \u2212$${i.n}`,"bad");break;case"cash":Xt("cash",.6);{Et.total+=i.n;let n=dn.hat.indexOf("it_"+i.k)>=0&&!Et.stolen[i.k];n&&(Et.stolen[i.k]=1,Pi()),Yt(`+$${i.n}${n?". New hat: "+Wf["it_"+i.k].toLowerCase():""}`,"good")}Ce.flash=1;break;case"quota":Jc("That\u2019s enough",`${pn("stash")} at the hatch to call your ride, or get greedy`,4);break;case"heard":ne("hm",t.x,2.5,t.z,1.1,1,3.5);break;case"mood":i.s==="spot"&&i.p===rt.id&&D.guest&&D.scare(rt),i.s==="spot"&&(ne("hey",t.x,2.5,t.z,1.5,1,4),i.p===rt.id&&Xt("sting",.5)),(i.s==="dizzy"||i.s==="slip"||i.s==="sleep")&&(Mr=0);break;case"hm":ne("hm",t.x,2.5,t.z,1.2,.9,3);break;case"giveup":ne("gone",t.x,2.5,t.z,.9,1,3);break;case"sniff":ne("sniff",i.x,2.3,i.z,1.2,1,3);break;case"found":te(i)&&(Xt("sting",.7),on=.3,Yt("He found you!","bad"));break;case"snip":{Xt("snip",te(i)?1:.5),setTimeout(()=>ne("laugh",D.m.x,2.5,D.m.z,1.4,1,4),500);let n={leg:"leg",0:"left arm. No more light",1:"right arm",head:"last string"}[i.part];te(i)?(Xt("sting",.7),on=.4,Ui=1,Fa=.55,Yt(`SNIP! He took your ${n}.`,"bad")):Yt(`He got ${En(i).name||"your friend"}!`,"bad");break}case"fixed":te(i)&&(Xt("bell",.5,1.2),Yt(i.paid?`Restrung, \u2212$${i.paid}`:"Good as new","good"));break;case"scrap":te(i)&&(Xt("boing",.6,1.2),Yt({0:"A whisk for a left hand. It\u2019ll do",1:"A plunger for a right hand. Don\u2019t run while holding things",leg:"A table leg. Slower, and it clonks"}[i.part],"good"));break;case"fumble":te(i)&&(Xt("boing",.5,.8),Yt("Your plunger let go!","bad"));break;case"latchon":ne("chomp",En(i).x,.4,En(i).z,1),te(i)&&(Xt("sting",.5),Ui=.5,on=.3,Yt(`Wind-up teeth! ${pn("use")}, fast!`,"bad"));break;case"chomp":ne("chomp",i.x,.3,i.z,.9),te(i)&&(on=Math.max(on,.1));break;case"pry":te(i)&&(Wn=1,Xt("clack",.3,1.3));break;case"spat":ne("boing",i.x,.3,i.z,.7,1.4),te(i)&&Yt("Got them off! They\u2019ll be back","good");break;case"chatter":ne("chatter",i.x,.2,i.z,i.soft?.5:1,1,2.6);break;case"spotlit":ne("door",i.x,3,i.z,1,.7),te(i)?(Xt("sting",.6),on=.15,Yt("The spotlight found you! Run!","bad")):Yt(`The spotlight found ${En(i).name}!`,"bad");break;case"pop2":ne("glass",i.x,3,i.z,1),Yt("Lights out","good");break;case"thunder":wr=1,setTimeout(()=>D&&Xt("thunder",.7),350+Math.random()*500);break;case"dim":Xt("clack",.4,.5),Yt("The lamps are failing","bad");break;case"slam":Xt("door",.8,.7),on=.12,Yt("Every door in the place just slammed");break;case"phone":Yt("A phone is ringing. He\u2019ll go and answer it","good");break;case"ring":ne("ring",i.x,.4,i.z,1.1,1,4);break;case"scream":{ne("shriek",i.x,i.y,i.z,2,1.15,4);let n=Va[i.id];n&&(n.scr=1.5,n.scw=i.w),Ue(i.x-rt.x,i.z-rt.z)<5&&(Xt("sting",.9),on=.45,Ui=D.lobby?0:.35,Kc||(Kc=Ln)),D.lobby?setTimeout(()=>ne("laugh",i.x,i.y,i.z,1,1.5),900):te(i)&&Yt("It was alive! He heard that","bad");break}case"chat":Xb(i);break;case"mimic":{Ii.jt=Ln+1.6;let n=i.as===Ar?"me":i.as===0&&zt.role==="guest"?zt.link?.peer:Object.keys(Qi).find(r=>Qi[r]===i.as),s=Et.mimic&&Ie?.clip(n);if(s)Ki.mimic=s,ne("mimic",i.x,1.4,i.z,1.5,1,3);else for(let r=0;r<4;r++)setTimeout(()=>D&&ne("hm",i.x,1.4,i.z,.8,Js(1.5,2.2)),r*170);break}case"copybite":ne("shriek",i.x,1.4,i.z,1.8,.9,4),Qc||(Qc=Ln),te(i)?(Xt("sting",.9),on=.5,Ui=.6,rt.yaw=Math.atan2(-(i.x-rt.x),-(i.z-rt.z)),Yt(D.ps.length>1&&i.as!==rt.id?`That wasn\u2019t ${D.P(i.as)?.name}!`:"That wasn\u2019t you!","bad")):Yt(`Something bit ${En(i).name}!`,"bad");break;case"copygone":ne("whoosh",i.x,1,i.z,.8,1.6),ne("clack",i.x,.2,i.z,.7,.7);break;case"copyhit":ne("bonk",i.x,1.4,i.z,1.2,1.2),Yt("A copycat! It dropped something","good");break;case"nab":te(i)?(Xt("grab",.5,.8),Yt(`${D.P(i.by)?.name||"Someone"} picked you up`)):i.by===rt.id&&(Xt("grab",.4),Yt(`Got ${En(i).name}. ${pn("toss")} throws them`));break;case"yeet":ne("whoosh",En(i).x,1.4,En(i).z,1.2),te(i)?(Xt("whoosh",.7),Yt(`${D.P(i.by)?.name||"Someone"} threw you!`,"bad")):i.by===rt.id&&Xt("whoosh",.5);break;case"revive":Xt("bell",.6,1.1),Yt(te(i)?"You\u2019re back in one piece":`${En(i).name} is back`,"good"),te(i)&&(rt.out=!1);break;case"yank":te(i)&&(Xt("snip",.4,.6),Xt("strain",.6),on=.3,Yt("He yanked your string!","bad"));break;case"lost":te(i)&&(Xt("throwp",.2),Yt("You lost your grip on it"));break;case"grip":te(i)&&(Xt("strain",.5,.8),Yt("Your hands slipped. Rest a moment","bad"));break;case"latch":ne("clack",i.x,1.1,i.z,.22,.8);break;case"took":te(i)&&(Yt("He took it and put it back somewhere","bad"),Xt("grab",.4,.7));break;case"carry":te(i)&&Xt("grab",.5,.6);break;case"hung":te(i)&&(Xt("thud",.4),Yt("He put you back on your peg"));break;case"wriggle":Xt("boing",.6),te(i)&&Yt("You slipped out! Run!","good");break;case"hide":te(i)?(Xt("door",.3,1.2),rt.hid=i.id,rt.x=i.x,rt.z=i.z,rt.yaw=i.yaw,rt.pitch=0,rt.hidT=.4,rt.hid>=0&&(e.hides[i.id].open=1)):(ne("door",i.x,1.3,i.z,.4,1.2),e.hides[i.id].open=1);break;case"unhide":e.hides[i.id].open=1,te(i)?(rt.hid=-1,rt.hidT=.4,rt.x=i.x,rt.z=i.z,rt.y=0,Xt("door",.3,1.2)):ne("door",i.x,1.3,i.z,.4,1.2);break;case"push":te(i)&&zt.role==="guest"&&(D.push(rt,i.vx,i.vy,i.vz,i.stun),rt.x=i.x,rt.y=i.y,rt.z=i.z);break;case"pop":te(i)?(Xt("pop",.7),Wn=1.4,on=.06):ne("pop",En(i).x,1.4,En(i).z,1),Hc.push({p:new Fi(...i.e).add(Zi.set(...i.l).multiplyScalar(.5)),v:new Fi(...i.l).multiplyScalar(26),t:.7});break;case"bonk":ne("bonk",i.x,2.4,i.z,1.5,1,4),Yt(i.by==="friend"?"BONK! Knocked out by a flying puppet":"BONK! Right on the nose","good");break;case"bonked":ne("bonk",i.x,1.4,i.z,1.2,1.3),te(i)&&(Ui=.3,on=.3,Yt("Hey! Friendly fire","bad"));break;case"sleep":ne("gone",i.x,2.4,i.z,.8,.7),Yt("He\u2019s asleep. Tiptoe, or pick his pocket","good");break;case"woke":ne("hm",t.x,2.4,t.z,1.2);break;case"pick":te(i)&&Xt("grab",.5,1.4),Yt("Picked his pocket","good");break;case"slip":ne("slip",i.x,.4,i.z,1.6,1,4),(D.mod!=="marbles"||Ue(i.x-rt.x,i.z-rt.z)<16)&&Yt("Down he goes!","good");break;case"slipped":ne("slip",i.x,.3,i.z,1,1.3),te(i)&&(on=.3,Nc=.8,Yt("You found the marbles","bad"));break;case"put":if(ne("clack",i.x,.1,i.z,.6),i.k==="music"){let n=ne("music",i.x,.3,i.z,.8,1,2.2);n&&(n.s.loop=!1)}break;case"monkey":ne("cymbal",i.x,.3,i.z,1,1,3);break;case"smash":ne("glass",i.x,.3,i.z,.8,.7);break;case"shriek":ne("shriek",i.x,1.4,i.z,1.5,1,4),te(i)&&(Ui=.5,on=.4,Xt("sting",.5),Yt("That puppet was alive!","bad"));break;case"banish":i.why==="bonk"&&(ne("bonk",i.x,1.4,i.z,1),Yt("Back on your hook","good"));break;case"chime":ne("chime",i.x,2,i.z,1.6,1,9),Yt("The clock is chiming. He can hardly hear you","good");break;case"escape":Xt("bellring",.7),Jc("GET OUT!","He knows. Follow the blue yarn to the window",4);break;case"away":Xt("cash",.5,.8),Yt(te(i)?"You\u2019re out!":`${En(i).name} got out`,"good");break;case"bought":te(i)&&Xt("cash",.6),Yt(`${(Ai[i.id]||en[i.id]).n}${te(i)?"":", bought by "+En(i).name}`,"good");break;case"station":if(i.kind==="dress"){te(i)&&ad();break}if(zt.role==="guest"){i.kind==="voice"&&te(i)&&Lm();break}if(i.kind==="job")D.pick!==i.n&&(D.pick=i.n,Xt("clack",.4,.8),te(i)||Yt(`${En(i).name} picked ${di[D.jobs[i.n].pi].name.replace(/^The/,"the")}`));else if(i.kind==="fix")D.restring(En(i)),Cc();else if(i.kind==="scrap")D.scrap(En(i)),Cc();else if(i.kind==="go"){let n=D.ps.find(s=>D.hurt(s));if(n&&!D.sure){D.sure=1,te(i)&&Yt(`${n===rt?"You\u2019re":n.name+" is"} missing a ${D.hurt(n)[1]}! Click again to go anyway`,"bad"),Xt("clack",.3,.6);break}D.gone||(D.gone=1,Cc(),ce.job=D.jobs[D.pick],zt.sendAll({fade:1}),rd(()=>Er(!1)))}else i.kind==="voice"?te(i)&&Lm():(D.buy(i.id,En(i)),Cc());break;case"over":i.w!=="win"?Xt("lose",.6):Xt("cash",.8),me==="play"&&(Rr=1),Mb(i.w);break}}var Rr=0;var Hc=[],Sb=new fo(.09,.012,6,18),Eb=new ui({color:12160060,roughness:.35,metalness:.4,emissive:2759176});function Lm(){let i=Object.keys(Eo);Et.vfx=i[(i.indexOf(Et.vfx)+1)%i.length],Pi(),Ie?.set(Et.vfx),Xt("clack",.3,1.4),Yt("Voice: "+Eo[Et.vfx][0])}function Tb(i){ko>0&&(ko-=i)<=0&&(et("tip").style.opacity=0);for(let[t,e,n,s]of wb)if(!Et.told[t]&&(s||ko<=0)&&e()){Et.told[t]=1,Pi(),et("tip").textContent=n(),et("tip").style.opacity=1,ko=6;break}}var Ab=["main","paused","settings","dress","help"];function Ni(i){et("hud").hidden=!!i,et("sheet").hidden=!i,et("sheet").className="sheet"+(i==="dress"?" side":i==="main"?" menu":"");for(let t of Ab)et(t).hidden=t!==i;Sr=i==="dress"&&me==="menu"?1:0,i&&(Cb(),oi.clear(),et(i).querySelector(".go")?.focus({focusVisible:!1}))}function ys(i){for(let t of[0,1,2])et("m"+t).hidden=t!==i;if(i===1){(Et.best||Et.total)&&(et("load").textContent=`Best run: ${Et.best} ${Et.best===1?"night":"nights"} survived. Stolen so far: $${Et.total.toLocaleString()}.`);let t=kn.solo,e=kn.daily?.d===ud()?kn.daily.s:0;et("cont").parentNode.hidden=!(t&&(t.night>1||t.bank)),t&&(et("conts").textContent=`Night ${t.night}, $${t.bank} in the tin`),et("dailys").textContent=e?`Your best today: $${e}`:"One job, the same for everyone today"}if(i===2){et("yes").hidden=!bs,et("nope").hidden=bs;let t=kn.coop;et("hostc").hidden=!(t?.night>1),t&&(et("hostc").textContent=`Carry on, night ${t.night}`)}et("m"+i).querySelector("button:not(:disabled)")?.focus({focusVisible:!1})}function i0(){et("crew").replaceChildren(...D.ps.filter(i=>i!==rt).map(i=>{let t=document.createElement("div"),e=document.createElement("i"),n=document.createElement("b"),s=document.createElement("input");t.className="crew",e.style.background="#"+To[i.col].toString(16).padStart(6,"0"),n.textContent=i.name;let r=Object.keys(Qi).find(a=>Qi[a]===i.id)||(i.id===0?zt.link?.peer:null),o=Ie?.on.get(r);if(Object.assign(s,{type:"range",min:0,max:2,step:.1,value:o?.vol??1,disabled:!o}),s.setAttribute("aria-label",i.name+"\u2019s volume"),s.oninput=()=>{o&&(o.vol=+s.value)},t.append(e,n,s),zt.role==="host"){let a=document.createElement("button");a.className="link",a.textContent="Kick",a.onclick=()=>{zt.kick(i.id),i0()},t.append(a)}return t}))}function ah(){me==="play"&&(me=zt.role?"menuing":"pause",et("why").textContent=zt.role?"The night carries on without you. Careful.":"He\u2019s frozen too. Take your time.",et("room").hidden=!zt.role,et("code2").textContent=zt.code||"",zt.role&&i0(),et("quit").textContent=zt.role==="host"?"End for everyone":"Back to the menu",Ni("paused"))}var Ta="Hats",km=i=>i.startsWith?.("it_")&&!Et.stolen[i.slice(3)],Aa={};function ad(){let i=me==="menu";i||(me="dress");let t=_c(er()),e=(f,d,m)=>{let y=document.createElement(f);return y.className=d,m&&(y.textContent=m),y},n=(f,d)=>Wf[d]||d,s=f=>typeof f=="string"?f:"#"+f.toString(16).padStart(6,"0"),r=f=>et("tagn").textContent=f,o=()=>r({Hats:n("hat",dn.hat[t.hat]),Faces:n("face",dn.face[t.face]),Clothes:dn.b[t.b],Paint:"Wood and hair"}[Ta]),a=(f,d)=>{t[f]=d,Et.look=wa(t),Pi(),Jm(),zt.role==="guest"&&(Qs.look=Et.look),Xt(f==="hat"?"boing":"grab",.22,1.4),jc=5,u()},l=(f,d,m,y,g)=>{let p={...t,[f]:d},b=wa(p)+m,_=e("canvas","");if(!Aa[b]){let v=new mi(wa(p),!1);v.limb("L",.18,.1,.2),v.limb("R",.18,.1,.2),v.face(.05,.2,0,.1),v.o.updateMatrixWorld(!0);let P=v.j.Head.getWorldPosition(new Fi).y;v.o.rotation.y=.35,Aa[b]=g?Yc(v.o,[0,1.12,5],[0,1.02,0],m,y,document.createElement("canvas")):Yc(v.o,[0,P+.42,2.35],[0,P+(f==="hat"?.44:.3),0],m,y,document.createElement("canvas"));let E=Object.keys(Aa);E.length>150&&delete Aa[E[0]]}return _.width=m,_.height=y,_.getContext("2d").drawImage(Aa[b],0,0),_},c=(f,d,m,y)=>{let g=e("div","cubs"+(y?" two":""));return dn[f].forEach((p,b)=>{let _=km(p),v=e("button","cub"+(t[f]===b?" on":"")+(_?" no":"")),P=_?`Steal a ${n(f,p).toLowerCase()} to wear it`:n(f,p);v.append(l(f,b,d,m,y)),v.setAttribute("aria-label",P),v.setAttribute("aria-pressed",t[f]===b),v.onmouseenter=v.onfocus=()=>r(P),v.onmouseleave=o,v.onclick=()=>_?(Xt("clack",.3,.6),r(P)):a(f,b),g.append(v)}),g},h=(f,d,m)=>{let y=e("div","sws");return dn[f].forEach((g,p)=>{let b=e("button",`sw ${m}`+(t[f]===p?" on":""));b.style.backgroundColor=s(g),b.setAttribute("aria-label",`${d} ${p+1}`),b.setAttribute("aria-pressed",t[f]===p),b.onclick=()=>a(f,p),y.append(b)}),[e("div","lab",d),y]},u=()=>{let f=et("shelf").scrollTop;et("rack").replaceChildren(...["Hats","Faces","Clothes","Paint"].map(d=>{let m=e("button",d===Ta?"on":"",d);return m.setAttribute("role","tab"),m.setAttribute("aria-selected",d===Ta),m.onclick=()=>{Ta=d,et("shelf").scrollTop=0,Xt("throwp",.15,.8),u()},m})),et("shelf").replaceChildren(...{Hats:()=>[c("hat",108,108)],Faces:()=>[c("face",108,108)],Clothes:()=>[c("b",200,278,1),...h("c1","Main cloth","cl"),...h("c2","Trim","cl")],Paint:()=>[...h("skin","What you\u2019re carved from","wo"),...h("hair","Hair wool","ha")]}[Ta]()),et("shelf").scrollTop=f,o()};et("shuffle").onclick=()=>{for(let f in dn)do t[f]=Math.floor(Math.random()*dn[f].length);while(f==="hat"&&km(dn.hat[t.hat]));a("b",t.b)},et("worn").onclick=()=>i?(Ni("main"),ys(0)):s0(),Ni("dress"),u()}function s0(){me="play",Ni(null),et("view").focus(),pd()}var th="main",zm=()=>{ni.catch=null,Ni(th)};function Jf(i){th=i,Ni("settings"),ni(et("panel"),r0,()=>({level:Oo}))}function r0(i){i==="quality"&&(si=1,Na()),i==="vol"&&Io&&(Io.gain.value=Et.vol),i==="keys"&&o0(),et("fps").hidden=!Et.fps,Ks&&(Ks.enabled=Et.film),et("map").hidden=!Et.mini,He.toneMappingExposure=1.25*Et.bright}function o0(){et("keys").replaceChildren(...["fwd left back right|Move","use","toss","up","crouch","run","stash","lamp","listen","dance",...bs?["chat","talk","mute"]:[],"t1 t2 t3 t4 t5|Toys","map"].map(i=>{let[t,e]=i.split("|"),n=document.createElement("div"),s=document.createElement("kbd");return s.textContent=t.split(" ").map(r=>wc(Et.keys[r])).join(" "),n.append(e||Mc[t][0],s),n}))}var oi=new Set,Oa=new Set,Vc=et("view"),Ga=!1,Ms=!1,a0=!1,ws=!1,l0=0,$s=!1,Gc=0,Wc=0,Li=null,Wa=!1;function c0(i){if(!Ms){if(i===1&&!a0){ws=!0;return}Wa=!0}}function pd(i){if(ws||Ms)return;if(!Vc.requestPointerLock){ws=!0;return}Wa=!1;let t=()=>c0(i);try{Vc.requestPointerLock({unadjustedMovement:!0})?.catch?.(n=>{n?.name==="NotSupportedError"?Vc.requestPointerLock()?.catch?.(t):t()})}catch{t()}}function Cb(){document.pointerLockElement&&document.exitPointerLock()}document.addEventListener("pointerlockchange",()=>{Ms=document.pointerLockElement===Vc,l0=performance.now(),Gc=Wc=0,Li=null,Ms?(a0=!0,Wa=!1):me==="play"&&ah()});document.addEventListener("pointerlockerror",()=>setTimeout(()=>c0(0),50));function h0(i,t){let e=Math.abs(i)+Math.abs(t),n=Math.abs(Gc)+Math.abs(Wc);if(performance.now()-l0<120)return Gc=Wc=0,null;if(Math.abs(i)>innerWidth*.3||Math.abs(t)>innerHeight*.4)return Li=null,null;if(e>90&&e>n*4+40){let s=Li&&Math.sign(Li[0]||i)===Math.sign(i||Li[0])&&Math.sign(Li[1]||t)===Math.sign(t||Li[1])&&e<(Math.abs(Li[0])+Math.abs(Li[1]))*2.5;if(Li=[i,t],!s)return null}else Li=null;return Gc=i,Wc=t,[an(i,-220,220),an(t,-220,220)]}addEventListener("mousemove",i=>{if(me!=="play"||!D||!Ms&&!ws)return;let t=h0(i.movementX,i.movementY);if(!t||Fa>0)return;let e=.0021*Et.sens;if(rt.yaw=Ji(rt.yaw-t[0]*e),rt.pitch=an(rt.pitch-t[1]*e*(Et.invert?-1:1),-1.45,1.5),rt.hid>=0&&!D.lobby){let n=D.L.hides[rt.hid].ry+Math.PI;rt.yaw=n+an(Ji(rt.yaw-n),-1,1)}ed+=Ue(...t)*e});var md=i=>{oi.add(i),Oa.add(i)};addEventListener("mousedown",i=>{if(ni.catch){i.preventDefault();let t=ni.catch;t("Mouse"+i.button);return}if(me==="play"){if(i.preventDefault(),!Ms&&!ws){pd(1);return}md("Mouse"+i.button)}},!0);addEventListener("mouseup",i=>oi.delete("Mouse"+i.button));addEventListener("contextmenu",i=>{(me==="play"||ni.catch)&&i.preventDefault()});addEventListener("wheel",i=>{me==="play"&&i.preventDefault()},{passive:!1});addEventListener("keydown",i=>{if(Ga){i.code==="Enter"||i.code==="NumpadEnter"?(i.preventDefault(),v0()):(i.code==="Escape"||i.code==="Tab")&&(i.preventDefault(),y0());return}if(ni.catch){i.preventDefault(),i.stopPropagation(),ni.catch(i.code==="Escape"?null:i.code);return}if(i.code==="Escape"){me==="play"&&!Ms&&ah();return}if(me==="play"){if(/^Control/.test(i.code)&&!i.repeat){Yt(`Crouch is ${pn("crouch")} here. Ctrl+W would close this tab`);return}if(i.ctrlKey||i.metaKey){i.code!=="KeyR"&&i.preventDefault();return}(Object.values(Et.keys).includes(i.code)||/^(Arrow|Space|Tab|Alt)/.test(i.code))&&i.preventDefault(),i.repeat||md(i.code)}},!0);addEventListener("keyup",i=>oi.delete(i.code));addEventListener("blur",()=>{oi.clear(),ws&&ah()});addEventListener("beforeunload",i=>{["play","pause","menuing","dress"].includes(me)&&!D?.lobby&&!self.noloop&&(i.preventDefault(),i.returnValue="")});var ii=i=>oi.has(Et.keys[i])||i==="run"&&Et.keys.run==="ShiftLeft"&&oi.has("ShiftRight")?1:0,Yi=i=>Oa.has(Et.keys[i]);function Rb(i){let t=me==="play",e=rt;if(!t||Ga)return Oa.clear(),Ie?.me&&Et.ptt&&Ie.mute(!0),{f:0,s:0,down:$s};let n=Yi("dance");Yi("chat")&&zt.role&&x0();let s=(oi.has("ArrowLeft")?1:0)-(oi.has("ArrowRight")?1:0),r=(oi.has("ArrowUp")?1:0)-(oi.has("ArrowDown")?1:0);e.yaw+=s*2.2*i,e.pitch=an(e.pitch+r*1.5*i,-1.45,1.5),Et.hold?$s=!!ii("crouch"):Yi("crouch")&&($s=!$s),!Et.hold&&$s&&(ii("up")||ii("run")&&!e.low)&&($s=!1),Ie?.me&&Et.ptt?Ie.mute(!ii("talk")):Yi("mute")&&Ie&&(Ie.mute(!Ie.muted),Yt(Ie.muted?"Mic off":"Mic on"));let o={f:ii("fwd")-ii("back"),s:ii("right")-ii("left"),run:ii("run"),up:ii("up"),down:e.hang?ii("crouch"):$s,grab:Yi("use"),throw:Yi("toss"),stash:Yi("stash"),lampT:Yi("lamp"),leave:Yi("stash")&&!e.hold,dance:n,look:ed/i,eq:null};return Object.keys(en).forEach((a,l)=>{Yi("t"+(l+1))&&(o.eq=a,!e.toys[a]&&!D.lobby&&Yt(`No ${en[a].n.toLowerCase()}. Find one or buy one between nights`))}),ed=0,Oa.clear(),o}function Pb(){zt.on.join=i=>{Qi[i.c.peer]=i.id;let t=D.join({id:i.id,name:i.name,col:i.col,toys:ce.toys[i.id],parts:ce.parts[i.id],remote:!0});!D.lobby&&D.phase==="escape"&&(t.away=!1),i.seen={},i.c.send({go:{seed:D.seed0,night:D.night,up:D.up,bank:D.bank,lobby:D.lobby,job:D.job,jobs:D.jobs,players:D.ps.map(e=>({parts:{a:e.arms,l:e.leg},id:e.id,name:e.name,col:e.col,remote:!0,look:e.look}))}}),zt.sendAll({who:Qi,st:$f(D,!0,{})}),Yt(`${i.name} joined`,"good"),Xt("bell",.4,1.2)},zt.taken=i=>i===(Et.name||"You")||[...zt.friends.values()].some(t=>t.name===i),zt.claim=i=>(ce.names||={},ce.names[i]===void 0&&(ce.names[i]=1+Object.keys(ce.names).length),ce.names[i]),zt.on.left=i=>{let t=D.P(i.id);if(t){for(let e in t.arms)t.out&&(t.arms[e]=2);gb(t),t.out&&(ce.parts[i.id].l=2)}D.leave(i.id),Yt(`${i.name} left`)},zt.on.msg=(i,t)=>{if(i){let e=D.P(i.id);if(!e)return;if(t.me&&(Cm(e,t.me),t.nz))for(let n of t.nz.slice(0,8))Number.isFinite(n[0])&&D.noise(Math.min(24,n[0]),n[1],n[2],"friend");t.do&&(typeof t.do.look=="string"&&(i.look=wa(_c(t.do.look)),e.look=i.look,delete t.do.look),t.do.say!==void 0&&(_0(e,t.do.say),delete t.do.say),i.acts={...i.acts,...t.do});return}if(t.fade&&(et("fade").style.opacity=1),t.ov&&D&&(Rr=1,D.over||=t.ov,Xt(t.ov==="win"?"cash":"lose",.7),setTimeout(()=>{D?.over&&(et("fade").style.opacity=1)},t.ov==="caught"?2300:700)),t.out){zt.quit(),Ba("The host sent you home.");return}if(t.who&&(Qi=t.who),t.go&&(Ar=zt.id,rh({...t.go,guest:!0}),Qs.look=er(),dd(D.lobby,t.msg),me==="menuing"&&(me="play")),t.st&&D?.guest&&(Tm(D,t.st,Ar),rt=D.P(Ar)||rt,D.me=rt,rt.remote=!1),t.ev&&D)for(let e of t.ev)oh(e)},zt.on.lost=()=>{zt.role==="guest"&&(zt.quit(),Ba("The host left, so the game ended."))},zt.on.stream=(i,t)=>Ie?.add(i,t),zt.on.hush=i=>Ie?.drop(i)}function Ba(i){me="menu",Rr=0,gd(),e0(),Ie?.on.forEach((t,e)=>Ie.drop(e)),Ar=0,zt.role=null,g0(),et("fade").style.opacity=0,et("load").textContent=i,Ni("main"),ys(0)}async function u0(){if(await zc(),!Ie){Ie=new Ec(wn,No),Ie.allow=i=>{let t=i==="me"?null:D?.P(i===zt.link?.peer?0:Qi[i]);return Et.mimic&&!t?.nm},zt.mic=Ie.stream;try{await Ie.start(Et.vfx)}catch{et("load").textContent="No microphone, so friends can\u2019t hear you. You can still hear them."}}}var f0=i=>({nohost:"No game with that code. Check it with your friend.",full:"That game already has four puppets.",old:"You and your friend have different versions. Both refresh the page and try again.",timeout:"Found the room, but couldn\u2019t connect to it. One of you may be on a strict network, like a school or work. Try a phone hotspot."})[i?.message]||"Couldn\u2019t connect. Check your internet and try again.";async function Dm(i){eh(!0,"Opening a room\u2026");try{await u0(),await zt.host(et("lan").checked),nr="coop",ce=i&&kn.coop?structuredClone(kn.coop):zo(),Er(!0,["Room "+zt.code,(zt.lan?"Friends on your network can join with that code. ":"Send your friends that code. ")+"Click the door when everyone is in"]),ih&&navigator.clipboard?.writeText(M0()).then(()=>Yt("Invite link copied. Send it to your friends","good")).catch(()=>Yt("Press Esc to copy the invite link"))}catch(t){zt.quit(),et("load").textContent=f0(t)}eh(!1)}async function Um(){let i=et("code").value.trim();if(!d0){if(i.length!==4){et("load").textContent="Type the four-letter code your friend sees.";return}eh(!0,"Knocking\u2026");try{await u0(),await zt.join(i,Et.name||"Puppet"),zt.code=i.toUpperCase()}catch(t){zt.quit(),et("load").textContent=f0(t)}eh(!1)}}var d0=!1,eh=(i,t)=>{d0=i;for(let e of["alone","friends","dress1","host","hostc","join"])et(e).disabled=i;t&&(et("load").textContent=t)};function Ib(i){if(rt.nm=Et.mimic?0:1,!(!zt.role||!D)){if(Ie&&D&&(rt.voice=Ie.mine(),et("mic").hidden=!Ie.me,et("mic").className=Ie.muted?"off":rt.voice>.1?"on":"",(Nm-=i)<=0)){Nm=.05;for(let[t,e]of Object.entries(Qi))Fm(t,e);zt.role==="guest"&&zt.link&&Fm(zt.link.peer,0)}if(!((Pm-=i)>0))if(Pm=.05,zt.role==="guest")zt.send({me:Am(rt),...Object.keys(Qs).length?{do:Qs}:{},...Oc.length?{nz:Oc}:{}}),Qs={},Oc=[];else{Kf-=.05;let t=Kf<=0;t&&(Kf=2);for(let e of zt.friends.values())e.c.dataChannel?.bufferedAmount>2e5||e.c.send({st:$f(D,t,e.seen),...ka.length?{ev:ka}:{}});ka=[]}}}var Nm=0,Kf=0;function Fm(i,t){let e=D.P(t);if(!e||t===Ar)return;let n=e.y+(e.crouch?.8:1.5),s=D.eye(rt),r={x:s[0],y:s[1],z:s[2]},o=e.out&&rt.out,a=e.out!==rt.out&&e.out,l=Ie.place(i,e.x,n,e.z,o||D.los(r.x,r.y,r.z,e.x,n,e.z,1),a?0:Et.voices,o,r);(zt.role==="guest"||!e.remote)&&(e.voice=l),e.jaw=l}var p0=(i,t,e)=>(Fe.set(i,t,e).project(ae),Fe.z<1&&Math.abs(Fe.x)<1.1&&Math.abs(Fe.y)<1.2);function Lb(i,t){let e=D.m,n=ki,s=n.root;if(D.lobby){s.visible=!1,yi.intensity=0,vs.visible=!1;return}s.visible=!0;let r=e.walk*Math.PI/1.5,o=Math.min(1,e.speed/2),a=Math.sin(r),l=Math.cos(r),c=e.s==="chase",h=e.s==="spot",u=D.P(e.tgt)||(rt.seen?rt:null),f=e.s==="slip",d=e.s==="sleep",m=e.s==="dizzy";n.dn=(n.dn||0)+((f?1:0)-(n.dn||0))*Ke(i,f?9:4),n.nod=(n.nod||0)+((d?1:0)-(n.nod||0))*Ke(i,3),s.position.set(e.x,Math.abs(l)*.07*o+n.dn*.35,e.z),s.rotation.set(0,e.yaw,0),n.o.rotation.set(-n.dn*1.5,0,m?Math.sin(t*3.2)*.14:d?Math.sin(t*.9)*.05:0);let y=0,g=9,p=0;if(u){let x=u.x-e.x,M=u.z-e.z;g=Ue(x,M),y=Ji(Math.atan2(x,M)-e.yaw),p=u.y+(u.crouch?.6:1.4)-2.55}let b=u&&(c||h||e.s==="inspect"||e.s==="snip"||u.note>.1&&u.seen);n.hy=(n.hy||0)+((b?an(y,-1.2,1.2):Math.sin(t*.8)*.35*(e.s==="search"?2:1)*(1-n.nod))-(n.hy||0))*Ke(i,7);let _=e.s==="inspect"&&e.speed<.1||e.s==="search"&&e.at?1:0;n.ln=(n.ln||0)+(_-(n.ln||0))*Ke(i,4),n.leg("L",a*.55*o+n.dn*.9,Math.max(0,-l)*.9*o+n.dn*.5),n.leg("R",-a*.55*o+n.dn*.5,Math.max(0,l)*.9*o+n.dn*.9),n.r("Torso",.1*o+.3*n.ln+(c?.16:0)+n.nod*.25,0,a*.06*o),n.r("Head",m?Math.sin(t*6)*.2:(b?an(-Math.atan2(p,Math.max(.8,g)),-.6,.75):.05)-.1*n.ln+n.nod*.6,m?Math.cos(t*6)*.3:n.hy,n.ln*Math.sin(t*1.3)*.3),n.limb("L",.3+n.dn,.75*(1-n.nod)+(c?.35:0)+a*.06*o,1.05*(1-n.nod*.7));let v=c?Math.abs(Math.sin(t*11)):e.s==="snip"||h?Math.abs(Math.sin(t*7)):.12;n.limb("R",.25+n.dn,c||e.s==="snip"||h?1.5:.25-a*.35*o,c?.5:h?.1:.35),Co.rotation.set(1.8+(c?.35:0)-n.j.Torso.rotation.x+Math.sin(t*5)*.12*(o+.2),0,0),_r.b.forEach((x,M)=>x.rotation.z=(M?1:-1)*-.38*v),n.face(d?1:m||f?.5:c?-.1:b?0:.32,c||h?-1:b?.9:0,c||h?-1:0,d?.3+Math.sin(t*2)*.3:c||h||f?.8:e.s==="snip"?.6:n.ln*.25),n.j.Head.scale.setScalar(D.mod==="heads"?1.75:1),vs.visible=m||f,vs.visible&&(vs.position.set(e.x-Math.sin(e.yaw)*n.dn*2.4,3.05-n.dn*2.2,e.z-Math.cos(e.yaw)*n.dn*2.4),vs.rotation.y=t*5),d&&t>(n.z||0)&&(n.z=t+2,ne("zzz",e.x,2.4,e.z,.8,1,2.5));let P=1+Math.sin(t*17)*.05+Math.sin(t*7.3)*.06,E=e.x+Math.cos(e.yaw)*.42+Math.sin(e.yaw)*.75,A=e.z-Math.sin(e.yaw)*.42+Math.cos(e.yaw)*.75;yi.position.set(E,1.75,A),yi.target.position.set(e.x+Math.sin(e.yaw)*6+Math.sin(e.yaw+n.hy)*3,.7,e.z+Math.cos(e.yaw)*6+Math.cos(e.yaw+n.hy)*3);let I=Ue(e.x-rt.x,e.z-rt.z),w=c||h||D.phase==="escape";yi.intensity=(f?6:d?14:w?72:48)*P,yi.color.setHex(w?16734762:16751176),yi.shadow.autoUpdate=I<17}function Om(i,t,e){let n=i.id==="copy"?7:i.id,s=xi.get(i.id),r=i.look||Ri[i.col||0];s&&s.wear(r),s||(s=new mi(r),pe.add(s.o),xi.set(i.id,s),s.tag=kb(i),pe.add(s.tag),s.lamp=new ge(rn("it_lamp"),Ge("prop")),s.lamp.scale.setScalar(.75),s.j.ForeL.add(s.lamp),s.lamp.position.set(0,-.3,.06),s.lamp.rotation.x=Math.PI/2);let o=i.hid>=0&&D.L.hides[i.hid]?.type==="ward",a=!i.out&&!i.away&&!o;if(s.o.visible=a,s.tag.visible=a&&i.hid<0&&Ue(i.x-rt.x,i.z-rt.z)<14,!a)return;let l=i.walk*Math.PI/1.15,c=i.ground?Math.min(1,(i.sp||0)/3.2):0,h=Math.sin(l),u=Math.cos(l),f=i.crouch?1:0,d=i.still>.35&&!i.carried?1:0,m=i.hid>=0;if(s.k=(s.k||0)+(f-(s.k||0))*Ke(t,10),s.o.position.set(i.x,i.y+Math.abs(u)*.05*c-s.k*.38-(i.low?.3:0),i.z),s.o.rotation.set(i.stun>.4&&!i.carried?-1.2:i.low?1.1:0,i.yaw+Math.PI,0),s.leg("L",h*.65*c+s.k*1.2,Math.max(0,-u)*c+s.k*1.5),s.leg("R",-h*.65*c+s.k*1.2,Math.max(0,u)*c+s.k*1.5),s.r("Torso",.14*c+s.k*.3,0,h*.06*c),d||m){let g=Math.sin(e*1.7+n*2)*.06;s.r("Head",.5,0,.35+g),s.limb("L",.4,.2,1.1),s.limb("R",.3,0,.1)}else s.r("Head",an(-i.pitch,-.7,.7),0,0),s.limb("L",.15,.9,.7),s.limb("R",.15,i.hold||i.eq?1.3:h*.6*c,i.hold||i.eq?.4:.35);if(i.hang){let g=e*9;s.limb("L",2.7,.2,.3+.3*Math.sin(g)),s.limb("R",2.7,.2,.3-.3*Math.sin(g)),s.leg("L",.4*Math.sin(e*5),.6),s.leg("R",-.4*Math.sin(e*5),.6)}i.carried&&(s.limb("L",2.4+Math.sin(e*20)*.3,0,.2),s.limb("R",2.4-Math.sin(e*19)*.3,0,.2));let y=i.by>=0||(i.fly||0)>0||i.stun>.3&&i.y>.4;if(y){let g=Math.sin(e*19+n);s.limb("L",2.2+g*.4,.3,.3),s.limb("R",2.2-g*.4,.3,.3),s.leg("L",g*.7,.5),s.leg("R",-g*.7,.5),i.by>=0?s.o.rotation.x=-1.1:s.o.rotation.x=e*9%6.28}else if(i.dance){let g=e*8.4+n,p=Math.sin(g),b=Math.floor(e*1.05+n)%3;s.o.position.y+=Math.abs(p)*.09,s.o.rotation.y+=b===2?e*5:p*.3,s.limb("L",b?2.4+p*.4:1.4,b?.2:p*1.1,b?.4:1.5),s.limb("R",b?2.4-p*.4:1.4,b?.2:-p*1.1,b?.4:1.5),s.leg("L",Math.max(0,p)*1.1,Math.max(0,p)*1.4,.15),s.leg("R",Math.max(0,-p)*1.1,Math.max(0,-p)*1.4,.15),s.r("Torso",0,0,p*.16),s.r("Head",0,0,-p*.35)}i.grabs>=0&&(s.limb("L",.1,2.9,.2),s.limb("R",.1,2.9,.2)),s.spares(i.arms,i.leg),s.j.Head.scale.setScalar(D.mod==="heads"?1.9:1),s.lamp.visible=i.lamp,s.face((e+n*1.3)%3.4<.12?1:d?.25:0,d?-.2:.3,0,Math.min(1.3,(i.jaw||0)*1.6+(i.carried||y?.8:0)),d?Math.sin(e*5):Math.sin(e*.9)*.4),s.tag.position.set(i.x,i.y+2.55-s.k*.4,i.z),Math.floor(l/Math.PI)!==s.st&&c>.2&&!i.crouch&&ne(Math.random()<.5?"step1":"step2",i.x,0,i.z,i.running?.9:.5),s.st=Math.floor(l/Math.PI)}function kb(i){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.font="700 38px Oswald,Arial Narrow,sans-serif",e.textAlign="center",e.lineWidth=8,e.strokeStyle="#000a",e.strokeText(i.name,128,44,240),e.fillStyle="#"+To[i.col].toString(16).padStart(6,"0"),e.fillText(i.name,128,44,240);let n=new $i(t);n.colorSpace=fn;let s=new pr(new Fs({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(.9,.225,1),s}function Bm(i,t,e,n,s){let r=s.tr;if(i.r.visible=i.t.visible=!s.out&&!s.away,!i.r.visible)return;i.t.position.set(r.x,i.y,r.z),Fe.set(t,e,n),_s.set(r.x,i.y-.23,r.z);let o=s.hang?0:an(1.2-Fe.distanceTo(_s)/6,0,1)*.8,a=14;for(let l=0;l<a;l++){let c=(f,d)=>d.lerpVectors(Fe,_s,f).setY(Fe.y+(_s.y-Fe.y)*f-Math.sin(f*Math.PI)*o);c(l/a,Fn),c((l+1)/a,Zi);let h=Zi.distanceTo(Fn)||.01,u=[(Fn.x+Zi.x)/2,(Fn.y+Zi.y)/2,(Fn.z+Zi.z)/2];Rm.setFromUnitVectors(Ha,Zi.sub(Fn).multiplyScalar(1/h)),i.r.setMatrixAt(l,cb.compose(Fn.set(...u),Rm,Zi.set(.018,h*1.05,.018)))}i.r.instanceMatrix.needsUpdate=!0}function zb(i,t){let e=rt,n=D.L,s=D.m,r=D.eye(e);Fa>0&&(Fa-=i,e.yaw+=Ji(Math.atan2(-(s.x-e.x),-(s.z-e.z))-e.yaw)*Ke(i,9),e.pitch+=(.3-e.pitch)*Ke(i,9));let o=e.ground?Math.min(1,(e.sp||0)/3.5):0;Uc+=i*(e.sp||0)*2.72*(e.ground?1:0);let a=!Yf&&Et.bob,l=e.leg?0:1,c=a?Math.abs(Math.sin(Uc))*.04*o*(1+l*2.2):0,h=e.still>.35&&!e.carried&&!D.lobby?1:0;Nc+=((h?.045:0)+(e.hang?-(e.vx*Math.cos(e.yaw)-e.vz*Math.sin(e.yaw))*.014:0)+l*Math.sin(Uc)*.05*o-Nc)*Ke(i,5),on=Math.max(0,on-i*.7);let u=Yf?0:on;Math.abs(Ea-r[1])>2&&(Ea=r[1]),Ea+=(r[1]-Ea)*Ke(i,16),ae.position.set(r[0],e.out?e.y+.6:Ea+c+Js(-u,u)*.3,r[2]),Rr&&D.over==="caught"&&(ae.position.y=Math.max(.35,ae.position.y-(D.fall=(D.fall||0)+i*2))),ae.rotation.set(e.pitch+Js(-u,u)*.12,e.yaw+Js(-u,u)*.12,a?Nc:0);let f=me==="menu"?46:me==="dress"?50:Et.fov+(e.running?6:0);Ac+=(f-Ac)*Ke(i,6),(Math.abs(ae.fov-Ac)>.05||ae.far!==za().far)&&(ae.fov=Ac,ae.far=za().far,ae.updateProjectionMatrix());let d=me==="menu",m=me==="dress"||Sr;if(d||m){let[x,M,z,U]=d?Uo:[1.2,.02,-2.5,-1],W=t*.4;m?ae.position.set(x-U*-.62,M+1.5,z+U*3.15):ae.position.set(x-1.15+Math.sin(t*.13)*.1,M+1.22+Math.sin(t*.19)*.04,z+3.5),m?ae.lookAt(x+U*-.72,M+1.22,z):ae.lookAt(x-1.15,M+1.16,z-.5),jc*=Math.exp(-i*2.2),Fc+=jc*i;let V=Tr,J=Math.sin(t*1.3),tt=U>0?0:Math.PI,Z=d&&!m,C=d?.16:0;V.o.visible=!0,V.o.position.set(x+(d?Math.sin(t*.7)*.035:0),M+C+(d?J*.012:0),z),V.o.rotation.set(0,tt+(Z?Math.sin(t*.35)*.28-.12:Fc),d?Math.sin(t*.7)*.03:0);let Y=Z?an(Qm*.9-.35,-.9,.9):an(-Ji(Fc),-.9,.9)*.8,O=Z?an(t0*.5,-.4,.4):0,G=Z&&t%7<.35?Math.sin(t*60)*.1:0;V.r("Torso",0,0,J*.02),V.r("Head",O+G,Y-(Z?Math.sin(t*.35)*.28-.12:0),J*.06+G),d?(V.limb("L",1.25+J*.06,.15,.9+J*.1),V.limb("R",1-J*.07,.5+G*2,1.2-J*.1),V.leg("L",.1+J*.05,.22),V.leg("R",-.04-J*.05,.16)):(V.limb("L",.25+J*.04,.1,.3),V.limb("R",.25-J*.04,1.2+J*.12,1.2),V.leg("L",0,0),V.leg("R",0,0)),V.face(t%3.2<.12?1:Z&&Ra>.5?-.15:0,Ra>.5?.9:.3,Ra>.5?.7:0,Ra>.5?.5:.15,an(Y,-1,1)*.7,0)}else Tr.o.visible=!1;jm.forEach((x,M)=>{if(x.visible=d,!d)return;let z=Tr.j[["ForeL","ForeR","Head"][M]];z.updateWorldMatrix(!0,!1),Fe.set(0,M<2?-.3:.62,0).applyMatrix4(z.matrixWorld),_s.set(Fe.x+(M<2?(M?1:-1)*-.06:0),5.3,Fe.z),Fn.subVectors(_s,Fe);let U=Fn.length();x.position.copy(Fe).addScaledVector(Fn,.5),x.quaternion.setFromUnitVectors(Ha,Fn.multiplyScalar(1/U)),x.scale.set(1,U,1)}),ae.updateMatrixWorld(),Cr.position.copy(ae.position),Cr.quaternion.copy(ae.quaternion);{let x=Math.atan(Math.tan(ae.fov*Math.PI/360)*ae.aspect)+.12,M=Ce.look(ae.position.x,ae.position.z,ae.rotation.y,Math.abs(ae.rotation.x)>.75||me==="dress"||d?Math.PI:Math.min(Math.PI,x/Math.cos(ae.rotation.x)));for(let z=0;z<M.length;z++)Ce.cells[z].g.visible=!!M[z];Ce.see=(z,U)=>!!M[D.cell(z,U)]}let y=e.lamp&&e.arms[0]&&!e.out&&e.hid<0?1:0;Sn.intensity+=(y*(9.5+4*(D.up.lamp||0))-Sn.intensity)*Ke(i,25),Sn.shadow.autoUpdate=y>0,sh.intensity=y*1.6+.5,Ua.intensity=D.lobby?1.2:(y?.72:1.1)*(D.mod==="blackout"?.6:1),Ua.color.setHex(D.lobby?16767400:8165080),$c.intensity=D.lobby?.15:.22;let g=D.phase==="escape",p=1+Math.sin(t*11)*.02+Math.sin(t*3.7)*.02;if(g)Xs.lCol.value.setRGB(1.25+Math.sin(t*5)*.55,.3,.16);else{let x=D.dim>0?D.dim>12?Math.sin(t*50)>0?.7:.1:D.dim<.8?Math.sin(t*40)>0?.6:.05:.04:d?.5:1;Xs.lCol.value.setRGB(1.75*p*x,.98*p*x,.47*p*x)}wr=Math.max(0,wr-i*1.3);{let x=wr>0?wr*(.5+.5*Math.sin(wr*34)):0,M=Yf?.4:1;Xs.lMoon.value.setRGB(.34+x*7*M,.5+x*8*M,.95+x*9*M),$c.intensity+=x*2.4*M}if(g){let x=n.exit;ji.position.set(x.x,1.6,x.z),ji.color.setHex(9430783),ji.intensity=34}else ji.position.set(n.hatch.x,1,n.hatch.z),ji.color.setHex(16758085),ji.intensity=D.lobby?0:14;Lb(i,t),d?Db(i,t):(Sn.position.set(-.3,-.22,0),Sn.target.position.set(0,-.1,-6),Ia.visible=!1,Sn.angle=.66),Nb(i,t),Ub(i,t);let b=d?null:D.u;if(Gn.o.visible=!!b&&b.s==="creep",Gn.o.visible){Gn.o.position.set(b.x,0,b.z),Gn.o.rotation.y=b.yaw||0;let x=Math.sin(b.walk*2.4);Gn.leg("L",x*.5,.3),Gn.leg("R",-x*.5,.3),Gn.limb("L",.2,1.35+x*.1,.2),Gn.limb("R",.2,1.35-x*.1,.2),Gn.r("Head",.1,0,.35),Gn.face(-.3,.9,0,1)}let _=0;for(let x of Zf)x.intensity=0;La.forEach(x=>x.r.visible=x.t.visible=!1);for(let x of d?[]:D.ps){let M=La[x.col]||La[0];if(x===rt){Bm(M,r[0],e.y+(e.low?.8:1.95),r[2],e);continue}if(Om(x,i,t),Bm(M,x.x,x.y+1.9-(x.crouch?.5:0),x.z,x),x.lamp&&x.arms[0]&&!x.out&&!x.away&&x.hid<0&&Zf[_]){let z=Zf[_++],U=[-Math.sin(x.yaw),-Math.cos(x.yaw)];z.position.set(x.x+U[0]*.4,x.y+1.2,x.z+U[1]*.4),z.target.position.set(x.x+U[0]*6,x.y+1.2+Math.tan(x.pitch)*6,x.z+U[1]*6),z.intensity=22}}for(let x of D.ps)if(x.bub){let M=x.bub;M.s.position.set(x.x,x.y+2.75+M.s.scale.y/2,x.z),M.s.visible=!x.out&&!x.away,Ln>M.t&&(pe.remove(M.s),x.bub=null)}let v=d?null:D.cc;if(v){if(D.guest&&v.to_){let z=Ke(i,12);v.x+=(v.to_[0]-v.x)*z,v.z+=(v.to_[1]-v.z)*z,v.yaw+=Ji(v.to_[2]-v.yaw)*z,v.walk+=((v.nw??v.walk)-v.walk)*z}let x=D.P(v.as)||rt;if(Ii.n!==v.n+"/"+D.seed0){Ii.n=v.n+"/"+D.seed0;let z=xi.get("copy");z&&(pe.remove(z.o,z.tag),xi.delete("copy"));let U=x.name||"You",W=Math.max(1,Math.floor(U.length/2)-(U.length>3,0));Ii.name=U.length<3?U+U.at(-1):U.slice(0,W)+U.slice(W,W+2).split("").reverse().join("")+U.slice(W+2),Ii.name===U&&(Ii.name=U+U.at(-1)),Ii.look=x.look||Ri[x.col||0],Ii.col=x.col||0}Object.assign(Ii,{x:v.x,z:v.z,yaw:v.yaw,walk:v.walk,sp:v.sp||0,dance:v.s==="act"?1:0,jaw:Ln<Ii.jt?.3+.5*Math.abs(Math.sin(t*17)):0}),Om(Ii,i,t);let M=xi.get("copy");v.s==="bite"&&M&&(M.limb("L",.5,1.7,.2),M.limb("R",.5,1.7,.2),M.face(-.6,1.3,-.6,0))}for(let[x,M]of xi)!D.P(x)&&!(x==="copy"&&v)&&(pe.remove(M.o,M.tag),xi.delete(x));for(let x of Ce.doors)x.p.visible=Ce.see(x.g.x-.3,x.g.z-.3)||Ce.see(x.g.x+.3,x.g.z+.3),x.p.rotation.y=x.g.vert?x.g.open:-x.g.open;for(let x of n.boxesIn)x.open&&x.t<1&&(x.t=Math.min(1,x.t+i*(x.has==="jack"?6:2.6)),Ce.lids[x.id]?.(1-(1-x.t)**3));for(let x of n.hides)(x.open>0||x.was)&&(Ce.hd[x.id]?.(x.open),x.was=x.open>0);if(Ce.hole&&(Ce.flash=Math.max(0,(Ce.flash||0)-i*1.5),Ce.hole.material.color.setRGB(1,.8+.2*Ce.flash,.4+.6*Ce.flash).multiplyScalar(g?.3:1.3+Math.sin(t*3)*.1)),Ce.gate){let x=Ce.gate;x.k+=((g?1:0)-x.k)*Ke(i,3),x.bars.position.y=x.k*2.9,x.pane.material.color.setRGB(.06+x.k*.7,.09+x.k*1.7,.17+x.k*2.1),x.shaft.visible=x.k>.02,x.shaft.material.uniforms.k.value=x.k,x.shaft.material.uniforms.t.value=t}for(let x in Ce.tags){let M=Ce.tags[x];if(M.o&&(M.o.rotation.y=t*.7),x==="voice")M.set(bs?Eo[Et.vfx][0]:"For the co-op version");else if(Ai[x])M.set(D.up[x]>=3?"Maxed out":"$"+Ai[x].$*(D.up[x]+1));else if(x==="fix"){let z=D.worn(rt);M.set(z?`${z[1][0].toUpperCase()+z[1].slice(1)}, $${D.price(z[2])}`:"Nothing broken")}else x==="jobs"?M.posters.forEach(({o:z,pin:U},W)=>{let V=W===D.pick;z.material.color.setScalar(V?1.15:.45),z.scale.setScalar(V?1.12:1),U.scale.setScalar(V?1.6:1)}):M.set("$"+en[x].$)}for(;js.length<D.loot.length&&D.loot[js.length];)n0(D.loot[js.length]);Ge("limb").emissiveIntensity=.5+Math.sin(t*4)*.3,D.loot.forEach((x,M)=>{let z=js[M];if(z&&(z.visible=!x.gone&&x.box<0&&(x.held>=0||Ce.see(x.p[0],x.p[2])),!!z.visible)){z.position.fromArray(x.p);{let U=x.held>=0&&x.hv?x.hv:null,W=Ke(i,7),V=x.ry||0,J=Math.cos(V),tt=Math.sin(V),Z=0,C=0;if(U?(Z=an((U[2]*J+U[0]*tt)*.07,-.6,.6),C=an(-(U[0]*J-U[2]*tt)*.07,-.6,.6)):!x.rest&&Math.abs(x.v[1])>.8&&(z.sp=(z.sp||0)+i*7,Z=Math.sin(z.sp)*1.1,C=Math.cos(z.sp*.8)*.7),x.k!=="limb"){let Y=Ge(x.held===rt.id?"held":x.au?"gold":x.hot||x.prize?"hot":"prop");z.m.material!==Y&&(z.m.material=Y),z.m.rotation.x+=(Z-z.m.rotation.x)*W,z.m.rotation.z+=(C-z.m.rotation.z)*W}}x.held>=0?x.ry=(D.P(x.held)?.yaw||0)+.4:x.rest||(x.ry+=i*4*Math.min(1,Ue(...x.v)/4)),z.rotation.y=x.ry||0,x.k==="limb"&&(z.position.y+=Math.sin(t*3)*.04+.05)}});let P=new Set;for(let x of D.fx){P.add(x.id);let M=Lo.get(x.id);if(!M){if(M=new De,x.k==="marbles"){let z=new Vn;for(let U=0;U<30;U++){let W=U*2.4,V=Math.sqrt(U/30)*1;z.add(vr(.035,[3112912,13117498,4173410,14722346][U%4],Math.cos(W)*V,.035,Math.sin(W)*V,[0,25,0]))}M.add(new ge(ei(z.build()),Ge("prop")))}else if(x.k==="phone")M.add(new ge(rn("phone"),Ge("prop"))),M.h=new ge(rn("phone","set"),Ge("prop")),M.h.position.set(0,.15,-.02),M.add(M.h),M.scale.setScalar(1.6);else{let z=new ge(rn("it_"+x.k),Ge("prop"));z.scale.setScalar(1.3),M.add(z)}M.position.set(x.x,0,x.z),pe.add(M),Lo.set(x.id,M)}if(x.k==="monkey"&&x.t<12.5&&(M.position.y=Math.abs(Math.sin(t*14))*.08,M.rotation.y=Math.sin(t*9)*.4),M.h){let z=x.t%2.4<1.2?1:0;M.h.rotation.z=Math.sin(t*60)*.12*z,M.h.position.y=.15+Math.abs(Math.sin(t*45))*.025*z}x.k==="music"&&(M.rotation.y=Math.sin(t*2)*.05)}for(let[x,M]of Lo)P.has(x)||(pe.remove(M),Lo.delete(x));for(let x=Hc.length;x--;){let M=Hc[x];M.t-=i,M.o||=Tn(new Os(.035,8,6),Hb(),0,0,0,pe),M.p.addScaledVector(M.v,i),M.o.position.copy(M.p),M.t<=0&&(pe.remove(M.o),Hc.splice(x,1))}Zc.forEach(x=>{x.t+=i;let M=Math.min(1,x.t*6),z=M*(1+Math.exp(-x.t*2.2)*Math.sin(x.t*16)*.5);x.s.scale.y=Math.max(.05,z),x.h.position.y=.62*z,x.h.rotation.z=Math.sin(x.t*11)*.5*Math.exp(-x.t)});let E=null;for(let x of Va){let M=d?ae.position.x:e.x,z=d?ae.position.z:e.z,U=Ue(x.r.x-M,x.r.z-z);if(!x.pups.length||U>16)continue;let W=p0(x.r.x,1.6,x.r.z);x.scr=Math.max(0,(x.scr||0)-i),x.pups.forEach((V,J)=>{let[tt,,Z]=D.headOf(x.r,J),C=an(Ji(Math.atan2(M-tt,z-Z)-x.r.ry),-1.45,1.45),Y=W?U>4?Ke(i,.5):0:Ke(i,7);V.a=(V.a||0)+(C-(V.a||0))*Y;let O=V.j.Head,G=O.userData.p;if(x.scr>0&&x.scw===J){let B=x.scr,N=Math.min(1,(1.5-B)*9)*Math.min(1,B*3),q=Math.sin(t*70)*.12*N;V.lu=an(Ue(M-tt,z-Z)-.62,.25,1.25),V.a=C,O.position.set(G.x+Math.sin(C)*V.lu*N,G.y-.1*N,G.z+Math.cos(C)*V.lu*N),V.r("Head",-.15+q,C+q,q*1.5),O.scale.setScalar(1+N*.35),V.face(-.6,1.3,-.6,2),V.j.Jaw.visible=!1,E=[V,N];for(let H of["PupilL","PupilR"])V.j[H].scale.setScalar(.5);V.done=1}else{if(O.position.copy(G),V.done===1){V.done=2,V.j.Jaw.visible=!0;for(let N of["PupilL","PupilR"])V.j[N].scale.setScalar(1)}O.scale.setScalar(D.mod==="heads"?1.5:1);let B=x.r.sc&&x.r.sc.w===J&&!x.r.sc.done&&!V.done&&(t+J*3)%3.1<.3?Math.sin(t*45)*.16:0;V.r("Head",-.05+B,V.a+B,V.done?.5:0),V.face(V.done?.8:-.1,V.done?0:.8,0,V.done?.2:.7)}})}if(v?.s==="bite"&&xi.get("copy")){let x=xi.get("copy");x.j.Jaw.visible=!1,x.j.Head.scale.setScalar(1.3),E=[x,1]}if(Di.visible=!!E,E){let[x,M]=E,z=x.j.Jaw.userData.p,U=x.j.PupilL.userData.p.z;x.j.Head.add(Di),Di.position.set(0,z.y-.015,Math.max(U,z.z)+.03),Di.scale.set(.6+.75*M,(.25+1*M)*(1+Math.sin(t*55)*.07),1.4),x.o.getWorldPosition(Fe),Ue(ae.position.x-Fe.x,ae.position.z-Fe.z)<5&&(Sn.intensity*=Math.sin(t*47)>.2?.55:.2)}let A=0,I=(x,M,z,U)=>{let W=Dc[A++];W&&(W.visible=!0,W.position.set(x,M+.035,z),W.scale.setScalar(U))};D.lobby||I(s.x,0,s.z,2.1),Gn.o.visible&&I(b.x,0,b.z,1.2);for(let x of D.ps)x!==rt&&!x.out&&!x.away&&x.hid<0&&I(x.x,D.floorAt(x.x,x.z,x.y+.1),x.z,1.25-Math.min(.6,x.y*.2));for(me==="dress"&&I(1.2,0,-2.5,1.3),d&&I(Uo[0],Uo[1],Uo[2],1.3),e.hold&&I(e.hold.p[0],D.floorAt(e.hold.p[0],e.hold.p[2],e.hold.p[1]+.2),e.hold.p[2],.8);A<Dc.length;)Dc[A++].visible=!1;Fb(i,t);let w=Fo.geometry.attributes.position.array;for(let x=0;x<w.length;x+=3){w[x]+=Math.sin(t*.3+x)*i*.05,w[x+1]-=i*.03;for(let M=0;M<3;M++){let z=ae.position.getComponent(M);w[x+M]<z-4?w[x+M]+=8:w[x+M]>z+4&&(w[x+M]-=8)}}Fo.geometry.attributes.position.needsUpdate=!0,Fo.material.opacity=y?.5:.12,Vb(i,t,y,o,h)}var Ra=0;function Db(i,t){let[e,n,s]=Uo,r=t%26,o=an((r-9)/4,0,1)-an((r-19)/4,0,1),a=o*o*(3-2*o),l=D.m;Ra=a,l.s=a>.97?"snip":"patrol",l.speed=a>.02&&a<.97?1:0,l.walk+=i*l.speed,l.x=e+4.4-3.4*a,l.z=s-1.15,l.yaw=a>.97?-.42:r<19?-1.2:1.35,l.tgt=null,ki.root.visible=a>0&&!Sr,yi.intensity*=a*.45,vs.visible=!1,ki.root.position.y=n,Sn.position.set(Sr?1.2:-1.9,Sr?.9:1.5,.4),Sn.target.position.set(Sr?1.1:1.15,-.25,-3.4),Sn.angle=.25,Sn.intensity=30,Sn.shadow.autoUpdate=!0,sh.intensity=.25,ji.position.set(e+.5,n+2.7,s-.75),ji.color.setHex(16742986),ji.intensity=7,Ua.intensity=.35,Ia.visible=!0,Ia.aim(e+.9,5.2,s+1.2,e,s,.85,n+.01),Ia.c.material.uniforms.k.value=.8+Math.sin(t*9)*.02}var Ao=[],Rc=[],Hm=0,Vm=0;function Pc(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d");if(n.translate(32,32),t)n.strokeStyle=n.fillStyle=i,n.lineWidth=4,n.beginPath(),n.arc(0,0,27,0,7),n.stroke(),n.fillStyle="#0d0705dd",n.fill(),n.fillStyle=i,n.font="700 38px Oswald,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,0,3);else{let r=n.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,"#fff"),r.addColorStop(.18,i),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r;for(let o of[0,Math.PI/2])n.save(),n.rotate(o),n.scale(1,.11),n.beginPath(),n.arc(0,0,31,0,7),n.fill(),n.restore();n.beginPath(),n.arc(0,0,7,0,7),n.fill()}let s=new $i(e);return s.colorSpace=fn,s}function Ub(i,t){if(!Ao.length){let c=["#8d8468","#fff1c8","#ffc23d","#ff7df0"].map(u=>Pc(u));for(let u=0;u<26;u++){let f=new pr(new Fs({map:c[1],transparent:!0,depthWrite:!1,blending:fs,fog:!1}));f.T4=c,f.visible=!1,f.renderOrder=4,pe.add(f),Ao.push(f)}let h={him:Pc("#ff4a38","\u2702"),trap:Pc("#ffb03a","!"),loot:Pc("#8dffb0","$")};for(let u=0;u<22;u++){let f=new pr(new Fs({map:h.him,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));f.G=h,f.visible=!1,f.renderOrder=9,pe.add(f),Rc.push(f)}}let e=D.lobby||me==="menu",n=rt,s=ae.position;if((Hm-=i)<=0&&(Hm=.3,!e))for(let c of D.loot){if(c.gone||c.box>=0||c.held>=0||!xe[c.k]){c.vis=0;continue}let h=Ue(c.p[0]-s.x,c.p[2]-s.z);c.vis=h<19&&Ce.see(c.p[0],c.p[2])&&D.los(s.x,s.y,s.z,c.p[0],c.p[1]+.22,c.p[2])?1:0,c.vis&&h<11&&p0(c.p[0],c.p[1]+.2,c.p[2])&&(c.spot=1)}let r=0;if(!e)for(let c of D.loot){if(!c.vis||c.gone||c.held>=0||r>=Ao.length)continue;let h=yr(c),u=Ue(c.p[0]-s.x,c.p[2]-s.z);if(u<1.6)continue;let f=[4.6,3.2,2.3,1.5][h],d=(t+c.id*1.7)%f/.55,m=d<1?Math.sin(d*Math.PI):0;if(!m)continue;let y=Ao[r++];y.visible=!0,y.material.map=y.T4[h],y.material.opacity=m*[.4,.85,1,1][h];{let g=.42/u;y.position.set(c.p[0]+(s.x-c.p[0])*g,c.p[1]+.3+(s.y-c.p[1]-.3)*g,c.p[2]+(s.z-c.p[2])*g),y.material.color.setScalar([1,1.6,2.6,3.4][h])}y.scale.setScalar([.3,.6,1,1.35][h]*(.5+.5*m)*(.7+u*.055)),y.material.rotation=m*.5}for(;r<Ao.length;)Ao[r++].visible=!1;if(!e&&(Vm-=i)<=0){Vm=.75;for(let c of D.L.boxesIn)c.has==="jack"&&!c.open&&Ue(c.x-n.x,c.z-n.z)<3.4&&Math.random()<.6&&(c.shk=t+.4,ne("clack",c.x,c.y,c.z,.5,2.1,2),setTimeout(()=>D&&ne("clack",c.x,c.y,c.z,.4,2.4,2),90));for(let c of D.c)c.k==="teeth"&&c.s==="idle"&&Ue(c.x-n.x,c.z-n.z)<8&&ne("clack",c.x,.1,c.z,.55,1.75,2.2);for(let c of D.L.racks)c.sc&&!c.sc.done&&Ue(c.x-n.x,c.z-n.z)<5.5&&Math.random()<.33&&ne("sniff",c.x,1.7,c.z,.5,1.5,2)}for(let c of D.L.boxesIn)if(c.shk&&!c.open){let h=c.shk>t?Math.abs(Math.sin(t*38))*.07:0;Ce.lids[c.id]?.(h),h||(c.shk=0)}let o=!e&&me==="play"&&!Ga&&ii("listen")&&n.still>.12&&!n.out&&!n.carried;gi+=((o?1:0)-gi)*Ke(i,o?3:8),gi<.01&&(gi=0),gi&&(Sn.intensity*=1-gi*.8,Ua.intensity*=1-gi*.45);let a=0,l=(c,h,u,f,d)=>{let m=Ue(h-s.x,f-s.z),y=Rc[a];!y||m>d||m<.8||(a++,y.visible=!0,y.material.map=y.G[c],y.material.opacity=Math.min(1,gi*1.3)*(1-m/d*.45)*(.8+.2*Math.sin(t*(c==="him"?9:4)+h)),y.position.set(h,u,f),y.scale.setScalar((c==="him"?.105:.066)*Math.max(3,m)*(1+.1*Math.sin(t*5+f))))};if(gi>.15){let c=D.m;l("him",c.x,1.9,c.z,34);for(let h of D.c)h.k==="teeth"&&l("trap",h.x,.3,h.z,15);for(let h of D.L.boxesIn)h.has==="jack"&&!h.open&&l("trap",h.x,h.y+.2,h.z,13);D.L.racks.forEach(h=>{if(h.sc&&!h.sc.done){let[u,f,d]=D.headOf(h,h.sc.w);l("trap",u,f,d,14)}}),D.u?.s==="creep"&&l("trap",D.u.x,1.3,D.u.z,16),D.cc&&l("trap",D.cc.x,1.4,D.cc.z,16);for(let h of D.loot)!h.gone&&h.held<0&&xe[h.k]&&(yr(h)>1||h.box>=0&&yr(h)>0)&&l("loot",h.p[0],h.p[1]+.2,h.p[2],15)}for(;a<Rc.length;)Rc[a++].visible=!1}function Nb(i,t){if(me==="menu"){br.visible=!1;return}for(;Do.length<D.c.length;){let n=D.c[Do.length],s=new De;if(n.k==="teeth")s.add(new ge(rn("teeth"),Ge("prop"))),s.j=new ge(rn("teeth","jaw"),Ge("prop")),s.j.position.set(0,.13,-.05),s.add(s.j),s.scale.setScalar(1.5);else{let r=new Vn;r.add(In(.05,1.6,[6,3355962,120,180],8),0,.1,0),s.add(new ge(ei(r.build()),Ge("prop"))),s.h=new De;let o=new Vn;o.add(In(.17,.46,[6,2434603,110,160],16,.13),0,-.3,0).add(vr(.135,16773320,0,-.27,0,[200,150,0])).add(In(.2,.05,[6,12160060,80,190],16),0,-.3,0),s.h.add(new ge(ei(o.build()),Ge("prop"))),s.add(s.h)}pe.add(s),Do.push(s)}let e=0;D.c.forEach((n,s)=>{let r=Do[s];if(D.guest&&n.to_){let o=Ke(i,12);n.x+=(n.to_[0]-n.x)*o,n.z+=(n.to_[1]-n.z)*o,n.yaw+=Ji(n.to_[2]-n.yaw)*o}if(n.k==="teeth"){let o=n.s==="bite"?D.P(n.by):null,a=n.s==="chase";r.visible=Ce.see(n.x,n.z)||!!o,r.position.set(n.x,(o?.32+o.y:0)+(a?Math.abs(Math.sin(t*17))*.09:0),n.z),o?(r.position.x-=Math.sin(o.yaw)*.24,r.position.z-=Math.cos(o.yaw)*.24,r.rotation.set(.3,o.yaw+Math.PI+Math.PI,Math.sin(t*15)*.15)):r.rotation.set(0,n.yaw+(n.s==="off"?Math.sin(t*30)*.08:0),0);let l=a||o?.5+.5*Math.sin(t*34):n.s==="idle"?.12+(t%5<.2?.3:0):0;r.j.rotation.x=l*.75}else{r.position.set(n.x,3.55,n.z),r.visible=Ce.see(n.x,n.z);let o=n.s!=="off",a=n.x+Math.sin(n.yaw)*(n.dist||5),l=n.z+Math.cos(n.yaw)*(n.dist||5);if(Fe.set(n.x-a,3.55,n.z-l).normalize(),r.h.quaternion.setFromUnitVectors(Ha,Fe),o&&!e){e=1,br.visible=Ce.see(a,l)||r.visible,br.aim(n.x,3.5,n.z,a,l,1.3);let c=[br.c.material.uniforms,br.d.material.uniforms],h=n.s==="hit";for(let u of c)u.c.value.setRGB(1,h?.35:.86,h?.2:.6),u.k.value=h?1.6:1}}}),e||(br.visible=!1)}function Fb(i,t){let e=rt,n=D.phase==="escape",s=Et.guide&&!D.lobby&&!e.out&&!e.away&&me!=="menu"&&(n||e.sack.length||e.hold&&xe[e.hold.k]||D.money>=D.quota),r=ri.material.uniforms;if(r.t.value=t,r.a.value+=((s?.95:0)-r.a.value)*Ke(i,5),ri.visible=r.a.value>.01,!s||(n?r.c.value.setRGB(.35,1.5,1.9):r.c.value.setRGB(1.5,.85,.28),(nd-=i)>0))return;nd=.25;let o=n?D.L.exit:D.L.hatch,a=[[e.x,e.z],...D.path(e.x,e.z,o.x,o.z)],l=[];for(let d=1;d<a.length;d++){let[m,y]=a[d-1],[g,p]=a[d],b=Math.max(1,Math.round(Ue(g-m,p-y)/.5));for(let _=d>1?1:0;_<=b;_++)l.push([m+(g-m)*_/b,y+(p-y)*_/b])}for(let d=0;d<6;d++)for(let m=1;m<l.length-1;m++)l[m]=[(l[m-1][0]+l[m][0]*2+l[m+1][0])/4,(l[m-1][1]+l[m][1]*2+l[m+1][1])/4];let c=ri.geometry.attributes.position.array,h=ri.geometry.attributes.uv.array,u=0,f=Math.min(ri.n,l.length);for(let d=0;d<ri.n;d++){let m=Math.min(d,f-1),y=l[Math.max(0,m-1)],g=l[Math.min(f-1,m+1)],p=l[m]||[e.x,e.z],b=g?g[0]-y[0]:1,_=g?g[1]-y[1]:0,v=Ue(b,_)||1;b/=v,_/=v,d&&d<f&&(u+=Ue(l[d][0]-l[d-1][0],l[d][1]-l[d-1][1]));let P=Math.sin(u*1.7)*.1;for(let E of[0,1]){let A=(d*2+E)*3,I=(E-.5)*.15+P;c[A]=p[0]-_*I,c[A+1]=.06,c[A+2]=p[1]+b*I,h[(d*2+E)*2]=u,h[(d*2+E)*2+1]=E}}ri.geometry.attributes.position.needsUpdate=ri.geometry.attributes.uv.needsUpdate=!0}function Ob(i){let t=et("map"),e=D.L,n=i?Math.min(innerWidth*.7/(7*7.5),innerHeight*.66/(6*7.5)):3.6,s=Math.round(7*7.5*n),r=Math.round(6*7.5*n),o=Math.min(2,devicePixelRatio);t.className=i?"big":"",t.width!==s*o&&(t.width=s*o,t.height=r*o,t.style.width=s+"px",t.style.height=r+"px");let a=t.getContext("2d"),l=y=>(y+7*7.5/2)*n,c=y=>(y+6*7.5/2)*n;a.setTransform(o,0,0,o,0,0),a.clearRect(0,0,s,r);let h=7.5*n;a.lineCap="round";for(let y=0;y<42;y++){let g=e.room[y],p=l(se(y)-7.5/2),b=c(re(y)-7.5/2);g<0||!tr.has(g)||(a.fillStyle=g===e.room[e.start]?"#6b5636":"#4a3d33",a.fillRect(p,b,h+.5,h+.5))}a.strokeStyle="#f0dfb8",a.lineWidth=i?3:1.5;let u=(y,g,p,b)=>{a.beginPath(),a.moveTo(y,g),a.lineTo(p,b),a.stroke()};for(let y=0;y<42;y++){if(!tr.has(e.room[y]))continue;let g=y%7,p=Math.floor(y/7),b=l(se(y)-7.5/2),_=c(re(y)-7.5/2);for(let[v,P]of[[0,-1],[0,1],[-1,0],[1,0]]){let E=g+v,A=p+P,I=E<0||E>=7||A<0||A>=6,w=A*7+E,x=I?"wall":e.links[Math.min(y,w)+","+Math.max(y,w)];if(x==="open")continue;let M=v>0?b+h:b,z=P>0?_+h:_,U=v?M:b+h,W=P?z:_+h;x==="wall"?u(M,z,U,W):(u(M,z,M+(U-M)*.38,z+(W-z)*.38),u(M+(U-M)*(1-.38),z+(W-z)*(1-.38),U,W),x==="vent"&&(a.setLineDash([2,3]),a.strokeStyle="#f6b93b",u(M+(U-M)*.38,z+(W-z)*.38,M+(U-M)*(1-.38),z+(W-z)*(1-.38)),a.setLineDash([]),a.strokeStyle="#f0dfb8"))}}let f=(y,g,p,b,_)=>{if(a.fillStyle=b,a.beginPath(),a.arc(l(y),c(g),p,0,7),a.fill(),_&&i){a.font="700 16px Oswald,sans-serif",a.textAlign="center",a.fillStyle="#fff5de",a.strokeStyle="#000",a.lineWidth=4;let v=a.measureText(_).width/2+5,P=an(l(y),v,s-v),E=c(g)-p-6<16?c(g)+p+18:c(g)-p-6;a.strokeText(_,P,E),a.fillText(_,P,E)}},d=i?2:1;if(i){let y=new Set([-1]);a.font="500 15px Oswald,sans-serif",a.textAlign="center",a.fillStyle="#f0dfb8bb";for(let g=0;g<42;g++){let p=e.room[g];if(!(!tr.has(p)||y.has(p))){y.add(p);{let b=a.measureText(e.kinds[p]).width/2+5;a.fillText(e.kinds[p],an(l(se(g)),b,s-b),c(re(g))+5)}}}}f(e.hatch.x,e.hatch.z,4*d,"#ffc23d","Hatch");for(let y of D.loot)y.spot&&!y.gone&&y.held<0&&!y.prize&&f(y.p[0],y.p[2],(1.3+yr(y)*.7)*d,["#a89a80","#fff5de","#ffc23d","#ff8df0"][yr(y)]);{let y=e.prize&&D.loot[e.prize.id];y&&!y.gone&&i&&f(y.p[0],y.p[2],6,"#ff8df0","Big prize")}D.phase==="escape"&&f(e.exit.x,e.exit.z,(4+Math.sin(Ln*8))*d,"#5fe6ff","Way out");for(let y of D.loot)y.k==="limb"&&!y.gone&&f(y.p[0],y.p[2],3*d,"#7dffc4",y.who===rt.id?"Your "+(y.part==="leg"?"leg":y.part==="head"?"head":"arm"):"");for(let y of D.ps)y!==rt&&!y.out&&!y.away&&f(y.x,y.z,3*d,"#"+To[y.col].toString(16).padStart(6,"0"),y.name);a.save(),a.translate(l(rt.x),c(rt.z)),a.rotate(-rt.yaw),a.fillStyle="#fff5de",a.strokeStyle="#000",a.lineWidth=1.5,a.beginPath();let m=i?11:6;a.moveTo(0,-m),a.lineTo(m*.7,m*.8),a.lineTo(0,m*.35),a.lineTo(-m*.7,m*.8),a.closePath(),a.fill(),a.stroke(),a.restore()}var Bb,Hb=()=>Bb||=new Kn({color:13279338});function Vb(i,t,e,n,s){let r=rt;Wn=Math.max(0,Wn-i*3.5),Me.g.visible=!r.out&&!r.away&&r.hid<0,Me.h.intensity=D.lobby?1.6:e?1.2:.38,Me.d.intensity=D.lobby?1.4:e?2:.25,Me.torch.visible=!!r.arms[0]&&!D.lobby,Me.g.visible&&=me!=="dress";{let l=r.arms.join()+er();if(Me.k!==l){Me.k=l;let c=bc(er());Me.arm[0].hand.geometry=r.arms[0]===2?rn("lo_whisk"):c.ForeL.g,Me.arm[1].hand.geometry=r.arms[1]===2?rn("lo_plunger"):c.ForeR.g}}let o=r.hang&&Math.abs(r.vy)>.5,a=r.eq&&r.arms[1]?r.eq:null;for(let l in Me.toy)Me.toy[l].visible=l===a;if([0,1].forEach(l=>{let c=Me.arm[l],h=l?1:-1,u=h*.29,f=-.3,d=-.42,m=1.35,y=h*.16,g=0;if(o){let _=Math.sin(t*9+l*Math.PI);u=h*.16,f=.02+_*.13,d=-.45,m=2.5,y=0}else r.hold&&(l||xe[r.hold.k]?.big)?(u=h*.2,f=-.2,d=-.5,m=1.6,y=-h*.22):l&&a?(u=.22,f=-.24+Wn*.03,d=-.38+Wn*.06,m=1.6,y=-.05):l&&Wn?(u=.16,f=-.14,d=-.52,m=1.65):s?(f=-.38,m=.75,u=h*.36,g=h*.2):!r.ground&&r.hang&&(u=h*.4,f=-.12+Math.sin(t*2.2+l)*.03,m=1.7,y=-h*.5);r.dance?(f=-.16+Math.sin(t*8.4+l*3.1)*.1,d=-.5,m=1.9,g=h*Math.sin(t*4.2)*.4):r.grabs>=0?(u=h*.24,f=.05,d=-.5,m=2.6):r.bit&&l&&(f=-.32-Wn*.06,u=.1,d=-.42,m=1.1),f+=Math.sin(Uc+l*Math.PI)*.018*n+Math.sin(t*1.4+l)*.004,c.userData.p||=new Fi(u,f,d),c.userData.r||=new Fi(m,y,g),c.userData.p.lerp(Zi.set(u,f,d),Ke(i,12)),c.userData.r.lerp(Zi.set(m,y,g),Ke(i,12)),c.position.copy(c.userData.p),c.rotation.set(c.userData.r.x,c.userData.r.y,c.userData.r.z,"YXZ"),c.visible=!!r.arms[l];let p=Me.str[l];Fe.set(0,-.27,.02).applyQuaternion(c.quaternion).add(c.position),_s.set(Fe.x*.55,.9,Fe.z-.05),r.arms[l]||(Fe.set(h*.24+Math.sin(t*2+l)*.03,.05,-.5),_s.set(h*.2,.9,-.5)),Fn.subVectors(_s,Fe);let b=Fn.length();p.position.copy(Fe).addScaledVector(Fn,.5),p.quaternion.setFromUnitVectors(Ha,Fn.multiplyScalar(1/b)),p.scale.set(1,b,1)}),a){let l=Me.toy[a],c=Me.arm[1].userData.p;l.position.set(c.x-.03,c.y+(a==="popgun"?.02:.05),c.z-.3+Wn*.07),l.rotation.set(Wn*.35,a==="popgun"?.05:.4+Math.sin(t)*.05,0),l.scale.setScalar(a==="popgun"?.7:a==="glue"?.6:.75)}}var Ro=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Gb(i,t){let e=D,n=rt,s=e.m,r=e.lobby,o=e.phase==="escape";Ro(et("cash"),"$"+(r?e.bank:e.money)),Ro(et("goal"),r?" to spend":" of $"+e.quota);let a=Math.max(0,e.time),l=Math.floor((e.len-a)/e.len*360);Ro(et("time"),r?"Night "+e.night+" next":o?Math.ceil(a)+"s":(Math.floor(l/60)||12)+":"+String(Math.floor(l%60/5)*5).padStart(2,"0")+" am"),et("time").classList.toggle("late",!r&&(o||a<60));let c=n.hang||n.noGrip,h=c?n.grip:n.stam;et("stam").style.opacity=h<.98?1:0,et("stam").firstChild.style.width=h*100+"%",et("stam").classList.toggle("tired",!!(c?n.noGrip||n.grip<.25:n.tired)),et("stam").classList.toggle("grip",!!c);{let M=ii("map")&&!r;if(!r&&!n.out){let z=e.L.room[e.cell(n.x,n.z)];tr.has(z)||(tr.add(z),tr.size>1&&Bc<=0&&Yt("The "+e.L.kinds[z]))}et("map").hidden=r||!(Et.mini||M),((id-=i)<=0||M!==Gm)&&(id=.12,Gm=M,et("map").hidden||Ob(M))}let u=4+e.up.sack*2,f=n.sack.length+"/"+u+r;et("sack").dataset.k!==f&&(et("sack").dataset.k=f,et("sack").innerHTML=r?"":[...Array(u)].map((M,z)=>`<i class="${z<n.sack.length?"on":""}"></i>`).join(""));let d=JSON.stringify([n.toys,n.eq,Et.keys.t1,Et.keys.t2,Et.keys.t3,Et.keys.t4,Et.keys.t5]);et("toys").dataset.k!==d&&(et("toys").dataset.k=d,et("toys").innerHTML=Object.keys(en).map((M,z)=>`<div class="${n.eq===M?"on":""} ${n.toys[M]?"":"none"}"><img alt="" src="${Zm[M]}"><b>${n.toys[M]||""}</b><kbd></kbd></div>`).join(""),et("toys").querySelectorAll("kbd").forEach((M,z)=>M.textContent=pn("t"+(z+1))));let m=(M,z,U,W)=>{let V=et(M);V.style.opacity=W?1:0,W&&(V.style.transform=`rotate(${-(Math.atan2(-(z-n.x),-(U-n.z))-n.yaw)}rad)`)},y=o?e.L.exit:e.L.hatch;et("comp").hidden=r,et("home").className=o?"esc":"",m("home",y.x,y.z,!r),Ro(et("dist"),r?"":Math.round(Ue(y.x-n.x,y.z-n.z))+" m");let g=e.loot.find(M=>M.k==="limb"&&!M.gone&&(M.who===n.id||M.part==="head")&&M.held!==n.id);m("limbs",g?.p[0],g?.p[2],!!g),e.guest&&(n.aim=n.out||n.carried||n.hid>=0||n.stun>0?null:e.target(n,e.eye(n),e.dir(n)),n.home=Ue(n.x-e.L.hatch.x,n.z-e.L.hatch.z)<1.6&&n.y<1);let p="",b=n.aim;n.out?p="You\u2019re out. A friend can carry your head to the hatch":n.away?p="You made it. Waiting for the others":n.carried?p="Keep pressing keys to wriggle free":n.hid>=0?p=`${pn("use")}: climb out`:n.bit?p=`${pn("use")}, fast! Pry the teeth off`:n.by>=0?p=`Hold ${pn("up")} to wriggle free`:n.grabs>=0?p=`${pn("toss")}: throw them. ${pn("use")}: put them down`:n.home&&e.money>=e.quota&&!n.hold&&!o?p=`${pn("stash")}: call your ride and run`:n.hold?p=Ue(e.L.hatch.x-n.x,e.L.hatch.z-n.z)<3?"Drop it down the hatch":"":n.eq?p={popgun:"Aim for his nose",music:"Put it down near him",marbles:"Spill them where he\u2019ll walk",monkey:"Wind it up and walk away",glue:"Click to stick a missing part back on"}[n.eq]:b&&(p=b.q?"Pick up "+(b.q.name||"your friend"):b.c?"Open":b.h?b.h.type==="ward"?"Hide in the wardrobe":"Hang yourself up and play dead":b.m?"Pick his pocket":b.s?Ai[b.s.id]?Ai[b.s.id].d:en[b.s.id]?en[b.s.id].d:b.s.type==="go"?"Go to "+di[e.jobs[e.pick]?.pi??0].name.replace(/^The/,"the"):b.s.type==="job"&&e.jobs[b.s.n]?`${di[e.jobs[b.s.n].pi].name}: steal $${Of(e.night,e.ps.length,e.jobs[b.s.n].mod)}`:b.s.type==="fix"?e.worn(n)?`Restring your ${e.worn(n)[1]} for $${e.price(e.worn(n)[2])}`:"Restring lost parts here":b.s.type==="scrap"?"Free spare parts. You get what you pay for":b.s.type==="dress"?"Change your look":"Change your voice":b.o.k==="limb"?b.o.part==="head"?"Pick up your friend\u2019s head":b.o.who===n.id?"Put yourself back together":"Pick up your friend\u2019s "+(b.o.part==="leg"?"leg":"arm"):xe[b.o.k]?`${b.o.au?"Solid gold "+xe[b.o.k].n.toLowerCase():xe[b.o.k].n}, $${Math.round(b.o.val)}${b.o.prize?". The big prize":b.o.hot?" (wanted)":""}${xe[b.o.k].big?". Two hands":""}`:en[b.o.k].n),Wa&&!Ms&&!ws&&me==="play"&&(p="Click to play"),Ro(et("act"),p),et("dot").classList.toggle("on",!!b&&!n.hold),et("dot").hidden=n.hid>=0;let _=s.tgt===n.id,v=s.s==="chase"||s.s==="spot",P=v&&_,E=r?0:s.s==="inspect"&&_||P?1:n.note;et("eye").style.opacity=E>.05?.35+E*.65:0,et("eye").classList.toggle("red",P),et("lid").style.transform=`scaleY(${an(E,.12,1)})`,Ui=Math.max(0,Ui-i*.7);let A=r?99:Ue(s.x-n.x,s.z-n.z),I=["sleep","dizzy","slip"].includes(s.s),w=I?0:an((9-A)/9,0,1)*(P?1:s.s==="inspect"?.9:.5);et("vig").style.opacity=(r?.25:.5)+Math.max(w*.5,gi*.5),gi>.3&&t>Tc&&w<=.12&&(Tc=t+1.4,Xt("heart",.25,.8)),et("blood").style.opacity=Ui*.6+(P?.14:0)+(o?.1+Math.sin(t*8)*.06:0),et("slats").hidden=!0,od>0&&(od-=i)<=0&&(et("say").style.opacity=0),Bc>0&&(Bc-=i)<=0&&(et("note").style.opacity=0),sd>0&&(sd-=i)<=0&&et("bill").classList.remove("in"),Mr+=((P||o?1:v?.5:0)-Mr)*Ke(i,v?4:.9);let x=Et.music;Nn.chase&&(Nn.chase.value=Mr>.02?Mr*.42*x:0),Nn.drone&&(Nn.drone.value=(r?.1:.4)*(1-Mr*.6)*x),Nn.alarm&&(Nn.alarm.value=o?.13*x:0),Nn.waltz&&(Nn.waltz.value+=((r?.1*x:0)-Nn.waltz.value)*Ke(i,1.5)),w>.12&&t>Tc&&(Tc=t+1.15-w*.65,Xt("heart",w*.8)),!r&&t>jf&&Ki.hum&&s.s==="patrol"&&!o&&(jf=t+Ki.hum.duration*.98,Zs=ne("hum",s.x,2.4,s.z,1.3,1,3)),Zs&&(Zs.p.positionX.value=s.x,Zs.p.positionZ.value=s.z,Math.floor(t*5)!==Math.floor((t-i)*5)&&(Zs.l.frequency.value=e.los(ae.position.x,ae.position.y,ae.position.z,s.x,2.4,s.z,1)?16e3:1100),(s.s!=="patrol"||r)&&(gd(),jf=t+1))}var Gm=0,Zs=null,gd=()=>{if(Zs){try{Zs.s.stop()}catch{}Zs=null}},Wm=0,Po=0,Ys=16;var Ic=0,Qf=0,Ca=0,td=["low","medium","high"];function m0(i){requestAnimationFrame(m0);let t=i-Wm;if(Wm=i,!(document.hidden&&zt.role)){if(t>250){Po=0,nh(.05);return}if(Ys+=(t-Ys)*.05,Qf++,Ic+=t,Ic>500&&(Et.fps&&Ro(et("fps"),Math.round(Qf*1e3/Ic)+" fps, "+Oo+(si<1?" "+Math.round(si*100)+"%":"")),Ic=Qf=0),Et.quality==="auto")if(Ca+=t,me==="menu"||D?.lobby){if(Ca>1600){Ca=0;let e=td.indexOf(Pa);Ys>24&&e>0?(Pa=td[e-1],Xm=e,Na()):Ys<17.6&&e<Math.min(2,Xm-1)&&(Pa=td[e+1],Na()),Ys=18}}else Ca>1200&&(Ca=0,Ys>21&&si>.55?(si=Math.max(.55,si*.85),Da()):Ys<15&&si<1&&(si=Math.min(1,si*1.08),Da()));nh(Math.min(.05,t/1e3))}}if(bs){let i=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"}))),t=0;i.onmessage=()=>{let e=performance.now();if(document.hidden&&zt.role&&D)for(let n=Math.min(.25,(e-t)/1e3);n>.001;n-=.033)nh(Math.min(.033,n),!1);t=e},addEventListener("pagehide",()=>zt.quit())}var Xm=3,Wb=i=>{let t=D,e=Ke(i,13),n=t.m,s=(r,o)=>{r.x+=(o[0]-r.x)*e,r.z+=(o[1]-r.z)*e,r.yaw+=Ji(o[2]-(r.yaw||0))*e};if(n.to_){s(n,n.to_);let r=Math.floor(n.walk/1.5);n.walk+=((n.nw??n.walk)-n.walk)*e,Math.floor(n.walk/1.5)>r&&oh({type:"stomp",x:n.x,z:n.z,run:n.speed>3})}t.u?.to_&&(s(t.u,t.u.to_),t.u.walk=t.u.nw);for(let r of t.ps)r!==rt&&r.to_&&(r.x+=(r.to_[0]-r.x)*e,r.y+=(r.to_[1]-r.y)*e,r.z+=(r.to_[2]-r.z)*e,r.yaw+=Ji(r.to_[3]-r.yaw)*e,r.walk+=((r.nw??r.walk)-r.walk)*e);for(let r of t.loot)if(r?.to_)for(let o=0;o<3;o++)r.p[o]+=(r.to_[o]-r.p[o])*e;rt.hold&&rt.hold.held===rt.id&&(t.carry(rt.hold,rt,Math.min(i,.033)),rt.hold.to_=null),rt.hidT>0&&(rt.hidT-=i)};function nh(i,t=!0){if(Ln+=i,!D)return;let e=me==="play"||me==="menuing"||me==="dress";if(e){if(Po+=i,Po>=1/60-1e-5){let n=Rb(Po),s=D.guest;if(s)for(let o of["grab","throw","stash","leave","eq"])n[o]&&(Qs[o]=n[o]);for(;Po>=1/60-1e-5;){Po-=1/60;let o={[rt.id]:n};if(zt.role==="host")for(let a of zt.friends.values())o[a.id]={f:0,s:0,eq:null,...a.acts},a.acts=null;D.step(1/60,o),n={...n,grab:0,throw:0,stash:0,lampT:0,leave:0,dance:0,eq:null}}let r=D.ev;D.ev=[];for(let o of r){if(["noise","step","stomp","squeak","rattle","ring","chatter","chomp","latch","up"].includes(o.type)||(Lc.push(o.type+(o.s?":"+o.s:"")+(o.p!==void 0?"#"+o.p:"")),Lc.length>40&&Lc.shift()),s&&o.type==="noise"){Oc.push([+o.r.toFixed(1),+o.x.toFixed(1),+o.z.toFixed(1)]);continue}o.type!=="noise"&&(oh(o),zt.role==="host"&&!o.loc&&!["step","rattle","land","bump","up","squeak","click","stomp","over"].includes(o.type)&&ka.push(o))}}D.guest&&Wb(i),Ib(i),Gb(i,Ln),me==="play"&&Tb(i),Rr&&D.lobby&&(Rr=0)}if(!e){for(let n in Nn)Nn[n].value=n==="waltz"&&me==="menu"?Nn[n].value+(.34*Et.music-Nn[n].value)*.03:Nn[n].value*.95;gd()}!t||me==="pause"&&!qm||(zb(i,Ln),fb(),He.info.reset(),za().post?(Ks.uniforms.t.value=Ln%10,Ks.uniforms.hurt.value=Ui,zi.render()):(He.clear(),He.render(pe,ae)),e&&(He.setRenderTarget(null),He.clearDepth(),He.render(cd,Cr)),qm=!1)}var qm=!0;function g0(){rh({seed:77,night:1,job:{pi:2,mod:"none",seed:77}});let i=D.L.boxes.find(t=>t.m==="stage"||t.kind==="stage");Uo=[i.x+.95,.28,i.z+.35,1],rt.x=i.x,rt.z=i.z+3,rt.lamp=!1,D.u=null,D.c=[],js.forEach(t=>t&&(t.visible=!1))}function x0(){Ga=!0,oi.clear(),et("chat").hidden=!1,et("chat").value="",et("chat").focus()}function y0(){Ga=!1,et("chat").hidden=!0,et("view").focus()}function v0(){let i=et("chat").value.trim().slice(0,90);y0(),i&&(zt.role==="guest"?Qs.say=i:_0(rt,i))}function _0(i,t){t=String(t).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g," ").trim().slice(0,90),!(!t||(i.ct||0)>Ln)&&(i.ct=Ln+.7,D.say("chat",{p:i.id,t}),!D.lobby&&!i.out&&D.noise(6,i.x,i.z,"chat"))}function Xb(i){let t=D.P(i.p);if(!t||t!==rt&&!D.lobby&&!(t.out&&rt.out)&&(t.out!==rt.out||Ue(t.x-rt.x,t.z-rt.z)>18))return;let n=document.createElement("div"),s=document.createElement("b");for(s.textContent=t.name+" ",s.style.color="#"+To[t.col].toString(16).padStart(6,"0"),n.append(s,i.t),et("log").append(n);et("log").children.length>5;)et("log").firstChild.remove();if(setTimeout(()=>n.remove(),9e3),t!==rt){t.bub={t:Ln+5,s:qb(i.t)};for(let r=0;r<Math.min(5,1+i.t.length/9);r++)setTimeout(()=>D&&ne("hm",t.x,t.y+1.4,t.z,.5,Js(1.7,2.5)),r*130)}}function qb(i){let t=document.createElement("canvas"),e=t.getContext("2d"),n='400 34px "Caveat Brush",cursive';e.font=n;let s=[""];for(let c of i.split(" ")){let h=s.at(-1)+(s.at(-1)?" ":"")+c;e.measureText(h).width>380&&s.at(-1)?s.push(c):s[s.length-1]=h}let r=Math.min(430,Math.max(...s.map(c=>e.measureText(c).width))+44),o=s.length*38+44;t.width=r,t.height=o,e.font=n,e.fillStyle="#f1e6c8",e.beginPath(),e.roundRect(2,2,r-4,o-24,16),e.fill(),e.beginPath(),e.moveTo(r/2-12,o-24),e.lineTo(r/2,o-3),e.lineTo(r/2+12,o-24),e.fill(),e.fillStyle="#23120c",e.textAlign="center",s.forEach((c,h)=>e.fillText(c,r/2,40+h*38,r-24));let a=new $i(t);a.colorSpace=fn;let l=new pr(new Fs({map:a,transparent:!0,depthWrite:!1,color:13617338}));return l.scale.set(r/260,o/260,1),pe.add(l),l}async function b0(){let i=He.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=s=>typeof s=="number"?+s.toFixed(1):s;return["WHAT WENT WRONG: ","",`Puppet heist ${Sa}, ${new Date().toISOString().slice(0,16)}`,`Browser: ${navigator.userAgent}`,`Graphics: ${t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"?"}, ${innerWidth}x${innerHeight}@${devicePixelRatio}, ${Oo} ${Math.round(si*100)}%, ${Math.round(1e3/Ys)} fps`,`Playing: ${zt.role==="guest"?"as a friend":zt.role||"alone, "+nr}${zt.lan?", same network":""}, mic ${Ie?Ie.me?"on":"refused":"off"}, mouse ${Ms?"locked":ws?"free":"unlocked"}`,zt.role?"Connection: "+await zt.info():"",D?`Place: ${D.lobby?"wagon":D.L.place.key}, twist ${D.mod}, seed ${D.seed0}, night ${D.night}, ${e(D.t)}s in, $${D.money}/${D.quota}, bank $${D.bank}, ${D.phase}${D.over?" over: "+D.over:""}`:"",...(D?.ps||[]).map(s=>`${s===rt?"ME ":""}#${s.id}: at ${e(s.x)},${e(s.y)},${e(s.z)} arms ${s.arms} leg ${s.leg} hid ${s.hid} hold ${s.hold?.k||"-"} ${s.out?"OUT":""}${s.away?"AWAY":""}${s.carried?"CARRIED":""} by ${s.by} grabs ${s.grabs} bit ${s.bit} stun ${e(s.stun)}`),D?`Him: ${D.m.s} at ${e(D.m.x)},${e(D.m.z)} after ${D.m.tgt}. Copycat: ${D.cc?D.cc.s:"-"}`:"","Just happened: "+Lc.slice(-28).join(", "),"Errors: "+(qc.length?`
`+[...new Set(qc)].slice(-8).join(`
`):"none")].filter((s,r)=>s||r===1).join(`
`)}async function $b(){let i=await b0();et("bugt").value=i,et("bugt").hidden=!1;let t=!1;try{await navigator.clipboard.writeText(i),t=!0}catch{et("bugt").select();try{t=document.execCommand("copy")}catch{}}et("bug").textContent=t?"Copied. Paste it to Claude":"Copy the text below",setTimeout(()=>et("bug").textContent="Copy bug report",5e3)}var ih=bs&&self===top&&/^http/.test(location.protocol),M0=()=>ih?location.href.split("#")[0]+"#"+zt.code:zt.code,Yb=()=>({save:ce,mode:nr,inGame:me!=="menu"&&!zt.role});async function $m(i={}){o0(),r0(),et("name").value=Et.name,Ni("main");for(let n of["alone","friends","dress1"])et(n).disabled=!0;i.save?.v===4&&i.mode&&(kn[i.mode]=i.save);try{await Promise.all([db(),...['30px "Caveat Brush"',"500 20px Oswald","700 20px Oswald"].map(n=>document.fonts?.load(n).catch(()=>{}))])}catch(n){console.error(n),et("load").textContent="The house could not load. Refresh the page to try again.",self.puppetBroken&&self.puppetMissing(self.puppetBroken);return}Pa=navigator.hardwareConcurrency>4?"high":"medium",Na(),mb(),g0(),He.compile(pe,ae),et("load").textContent="Headphones on. You need to hear him coming.";for(let n of["alone","friends","dress1"])et(n).disabled=!1;ys(0),self.puppetBroken?self.puppetMissing(self.puppetBroken):matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches&&(et("load").textContent="This one needs a computer with a keyboard and mouse.");{let n=bs&&location.hash.match(/^#([A-Za-z]{4})$/);n&&(ys(2),et("code").value=n[1].toUpperCase(),et("load").textContent="You\u2019re invited! Type your name and press Join.",(Et.name?et("join"):et("name")).focus())}let t=(n,s)=>et(n).onclick=()=>{zc().then(()=>Xt("clack",.35,.8)),s()},e=(n,s)=>{if(nr=n,ce=s,zc(),n==="daily"){let r=dc(+ud().replaceAll("-","")),o=Object.keys(gs);ce.night=3,ce.job={pi:Math.floor(r()*di.length),mod:o[1+Math.floor(r()*(o.length-1))],seed:1+Math.floor(r()*1e6)},ce.toys={0:{popgun:3,marbles:1,monkey:1,glue:1}},Er(!1)}else ce.night===1&&!ce.bank&&!Et.played?(Et.played=1,Pi(),Er(!1)):Er(!0,["The wagon","Pick a job off the wall, then click the door"])};t("alone",()=>ys(1)),t("friends",()=>ys(2)),t("b1",()=>ys(0)),t("b2",()=>ys(0)),t("set1",()=>Jf("main")),t("help1",()=>{th="main",Ni("help")}),t("b3",zm),t("dress1",ad),et("cont").onclick=()=>e("solo",{...zo(),...structuredClone(kn.solo)}),et("fresh").onclick=()=>e("solo",zo()),et("daily").onclick=()=>e("daily",zo()),et("host").onclick=()=>Dm(!1),et("hostc").onclick=()=>Dm(!0),et("join").onclick=Um,et("code").onkeydown=n=>n.key==="Enter"&&Um(),et("name").oninput=n=>{Et.name=n.target.value.slice(0,14),Pi()},et("on").onclick=s0,et("set2").onclick=()=>Jf("paused"),et("help2").onclick=()=>{th="paused",Ni("help")},et("back").onclick=zm,et("copy").textContent=ih?"Copy invite link":"Copy",et("copy").onclick=()=>navigator.clipboard?.writeText(M0()).then(()=>{et("copy").textContent="Copied",setTimeout(()=>et("copy").textContent=ih?"Copy invite link":"Copy",2500)}).catch(()=>{}),et("bug").onclick=$b,et("quit").onclick=()=>{let n=zt.role;n&&zt.quit(),Ba(n==="guest"?"You left the game.":n?"You closed the room.":nr==="daily"?"":kn.solo&&!D?.lobby?"You left mid-job, so that night starts over from the wagon.":"")},et("sheet").addEventListener("pointermove",n=>{Qm=n.clientX/innerWidth*2-1,t0=n.clientY/innerHeight*2-1,n.buttons&&!et("dress").hidden&&n.target===et("sheet")&&(Fc+=n.movementX*.011,jc=n.movementX*.3)}),addEventListener("pointerdown",()=>{me==="menu"&&zc()});for(let n of document.querySelectorAll(".full"))n.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().then(()=>navigator.keyboard?.lock?.(["KeyW","ControlLeft","Tab","Escape"]).catch(()=>{})).catch(()=>{})};Pb(),self.noloop||requestAnimationFrame(m0),self.heist={get sim(){return D},get me(){return rt},tick:nh,down:oi,tap:Oa,press:md,enter:Er,start:e,fresh:zo,menu:ys,toMenu:Ba,build:rh,opened:dd,get save(){return ce},set save(n){ce=n},saves:kn,S:Et,net:zt,ren:He,scene:pe,cam:ae,steady:h0,react:oh,quality:Na,settings:Jf,pause:ah,get world(){return Ce},dressUp:ad,get racks(){return Va},get known(){return tr},get voice(){return Ie},get level(){return Oo},set level(n){Ym(n)},get peerOf(){return Qi},report:b0,sendChat:v0,startChat:x0,get ask(){return Wa},get rigs(){return xi},set free(n){ws=n},get state(){return me},set state(n){me=n},set T(n){Ln=n}}}var Xc=window.claude?.hot;Xc?.snapshot?.(Yb);Xc?.ready?Xc.ready(i=>$m(i||{})):$m(Xc?.data??{});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
