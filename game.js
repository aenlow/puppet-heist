(()=>{var k0=0,Ed=1,L0=2;var Np=1,wf=2,cs=3,Ns=0,Hn=1,Ai=2,Xi=0,to=1,ms=2,Td=3,Ad=4,z0=5,hr=100,D0=101,U0=102,N0=103,F0=104,O0=200,B0=201,H0=202,V0=203,Zh=204,jh=205,G0=206,W0=207,X0=208,q0=209,$0=210,Y0=211,Z0=212,j0=213,J0=214,Jh=0,Kh=1,Qh=2,so=3,tu=4,eu=5,nu=6,iu=7,Fp=0,K0=1,Q0=2,Us=0,Sf=1,Ef=2,Tf=3,xa=4,tg=5,Af=6,Cf=7;var Op=300,ro=301,oo=302,su=303,ru=304,sc=306,sa=1e3,fr=1001,ou=1002,ti=1003,eg=1004;var Wa=1005;var Kn=1006,dh=1007;var us=1008;var gs=1009,Bp=1010,Hp=1011,ra=1012,Rf=1013,dr=1014,Wi=1015,si=1016,Pf=1017,If=1018,ao=1020,Vp=35902,Gp=1021,Wp=1022,Qn=1023,Xp=1024,qp=1025,eo=1026,lo=1027,kf=1028,Lf=1029,$p=1030,zf=1031;var Df=1033,bl=33776,Ml=33777,wl=33778,Sl=33779,au=35840,lu=35841,cu=35842,hu=35843,uu=36196,fu=37492,du=37496,pu=37808,mu=37809,gu=37810,xu=37811,yu=37812,vu=37813,_u=37814,bu=37815,Mu=37816,wu=37817,Su=37818,Eu=37819,Tu=37820,Au=37821,El=36492,Cu=36494,Ru=36495,Yp=36283,Pu=36284,Iu=36285,ku=36286;var Tl=2300,Lu=2301,ph=2302,Cd=2400,Rd=2401,Pd=2402;var ng=3200,ig=3201;var Zp=0,sg=1,zs="",fn="srgb",_o="srgb-linear",rc="linear",De="srgb";var Lr=7680;var Id=519,rg=512,og=513,ag=514,jp=515,lg=516,cg=517,hg=518,ug=519,zu=35044;var kd="300 es",fs=2e3,Al=2001,Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mh=Math.PI/180,Cl=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function kn(i,t,e){return Math.max(t,Math.min(e,i))}function fg(i,t){return(i%t+t)%t}function gh(i,t,e){return(1-e)*i+e*t}function Gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],C=s[2],E=s[5],T=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*g+a*_+l*E,r[6]=o*p+a*v+l*T,r[1]=c*x+h*b+u*C,r[4]=c*g+h*_+u*E,r[7]=c*p+h*v+u*T,r[2]=f*x+d*b+m*C,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xh.makeScale(t,e)),this}rotate(t){return this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new me;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dg(){let i=Rl("canvas");return i.style.display="block",i}var Ld={};function Ko(i){i in Ld||(Ld[i]=!0,console.warn(i))}function pg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=no(i.r),i.g=no(i.g),i.b=no(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zs?rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zd=[.64,.33,.3,.6,.15,.06],Dd=[.2126,.7152,.0722],Ud=[.3127,.329],Nd=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[_o]:{primaries:zd,whitePoint:Ud,transfer:rc,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:Dd,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:zd,whitePoint:Ud,transfer:De,toXYZ:Nd,fromXYZ:Fd,luminanceCoefficients:Dd,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var zr,Du=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zr===void 0&&(zr=Rl("canvas")),zr.width=t.width,zr.height=t.height;let n=zr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xg=0,Pl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yh(s[o].image)):r.push(yh(s[o]))}else r=yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Du.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yg=0,Vn=class i extends Fs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fr,s=fr,r=Kn,o=us,a=Qn,l=gs,c=i.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ds(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Op;Vn.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,C=(p+1)/2,E=(h+f)/4,T=(u+x)/4,I=(m+g)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=I/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uu=class extends Fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nu=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,p*b);g=Math.sin(g*E)/C,a=Math.sin(a*E)/C}let v=a*b;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new F,Od=new qi,xs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),qa.subVectors(this.max,Vo),Dr.subVectors(t.a,Vo),Ur.subVectors(t.b,Vo),Nr.subVectors(t.c,Vo),Cs.subVectors(Ur,Dr),Rs.subVectors(Nr,Ur),ir.subVectors(Dr,Nr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-ir.z,ir.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,ir.z,0,-ir.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-ir.y,ir.x,0];return!_h(e,Dr,Ur,Nr,qa)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,Dr,Ur,Nr,qa))?!1:($a.crossVectors(Cs,Rs),e=[$a.x,$a.y,$a.z],_h(e,Dr,Ur,Nr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ss=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,Xa=new xs,Dr=new F,Ur=new F,Nr=new F,Cs=new F,Rs=new F,ir=new F,Vo=new F,qa=new F,$a=new F,sr=new F;function _h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vg=new xs,Go=new F,bh=new F,Os=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(bh)),this.expandByPoint(Go.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},rs=new F,Mh=new F,Ya=new F,Ps=new F,wh=new F,Za=new F,Sh=new F,Il=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Ps.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),a=Ps.dot(this.direction),l=-Ps.dot(Ya),c=Ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(Ya,f),d}intersectSphere(t,e){rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){wh.subVectors(e,t),Za.subVectors(n,t),Sh.crossVectors(wh,Za);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,t);let l=a*this.direction.dot(Za.crossVectors(Ps,Za));if(l<0)return null;let c=a*this.direction.dot(wh.cross(Ps));if(c<0||l+c>o)return null;let h=-a*Ps.dot(Sh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,bg)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Is.crossVectors(n,jn),Is.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Is.crossVectors(n,jn)),Is.normalize(),ja.crossVectors(jn,Is),s[0]=Is.x,s[4]=ja.x,s[8]=jn.x,s[1]=Is.y,s[5]=ja.y,s[9]=jn.y,s[2]=Is.z,s[6]=ja.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],_=n[7],v=n[11],C=n[15],E=s[0],T=s[4],I=s[8],w=s[12],y=s[1],M=s[5],k=s[9],U=s[13],G=s[2],V=s[6],J=s[10],et=s[14],Z=s[3],R=s[7],Y=s[11],O=s[15];return r[0]=o*E+a*y+l*G+c*Z,r[4]=o*T+a*M+l*V+c*R,r[8]=o*I+a*k+l*J+c*Y,r[12]=o*w+a*U+l*et+c*O,r[1]=h*E+u*y+f*G+d*Z,r[5]=h*T+u*M+f*V+d*R,r[9]=h*I+u*k+f*J+d*Y,r[13]=h*w+u*U+f*et+d*O,r[2]=m*E+x*y+g*G+p*Z,r[6]=m*T+x*M+g*V+p*R,r[10]=m*I+x*k+g*J+p*Y,r[14]=m*w+x*U+g*et+p*O,r[3]=b*E+_*y+v*G+C*Z,r[7]=b*T+_*M+v*V+C*R,r[11]=b*I+_*k+v*J+C*Y,r[15]=b*w+_*U+v*et+C*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,C=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,E=e*b+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=b*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=C*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=l*c,_=l*h,v=l*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+v)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-b)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ei.copy(this);let c=1/r,h=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===fs)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Al)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fs){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,m,x;if(a===fs)m=(o+r)*u,x=-2*u;else if(a===Al)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new F,Ei=new Ee,_g=new F(0,0,0),bg=new F(1,1,1),Is=new F,ja=new F,jn=new F,Bd=new Ee,Hd=new qi,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var kl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mg=0,Vd=new F,Or=new qi,os=new Ee,Ja=new F,Wo=new F,wg=new F,Sg=new qi,Gd=new F(1,0,0),Wd=new F(0,1,0),Xd=new F(0,0,1),qd={type:"added"},Eg={type:"removed"},Br={type:"childadded",child:null},Eh={type:"childremoved",child:null},gn=class i extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ei,n=new qi,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new me}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(Xd,t)}translateOnAxis(t,e){return Vd.copy(t).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(Xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Wo,Ja,this.up):os.lookAt(Ja,Wo,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(os),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eg),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new F(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new F,as=new F,Th=new F,ls=new F,Hr=new F,Vr=new F,$d=new F,Ah=new F,Ch=new F,Rh=new F,Ph=new Be,Ih=new Be,kh=new Be,Ds=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),as.subVectors(n,e),Th.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(as),l=Ti.dot(Th),c=as.dot(as),h=as.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ph.setScalar(0),Ih.setScalar(0),kh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),as.subVectors(t,e),Ti.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ti.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),Vr.subVectors(r,n),Ah.subVectors(t,n);let l=Hr.dot(Ah),c=Vr.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,s);let h=Hr.dot(Ch),u=Vr.dot(Ch);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hr,o);Rh.subVectors(t,r);let d=Hr.dot(Rh),m=Vr.dot(Rh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Vr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return $d.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector($d,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Hr,o).addScaledVector(Vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=fg(t,1),e=kn(e,0,1),n=kn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Kp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Se.fromWorkingColorSpace(In.copy(this),t),Math.round(kn(In.r*255,0,255))*65536+Math.round(kn(In.g*255,0,255))*256+Math.round(kn(In.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=fn){Se.fromWorkingColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ks),this.setHSL(ks.h+t,ks.s+e,ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ks),t.getHSL(Ka);let n=gh(ks.h,Ka.h,e),s=gh(ks.s,Ka.s,e),r=gh(ks.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ie;ie.NAMES=Kp;var Tg=0,ys=class extends Fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ds(),this.name="",this.blending=to,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=jh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(n.blending=this.blending),this.side!==Ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zh&&(n.blendSrc=this.blendSrc),this.blendDst!==jh&&(n.blendDst=this.blendDst),this.blendEquation!==hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Id&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends ys{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new F,Qa=new vt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zu&&(t.usage=this.usage),t}};var Ll=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zl=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ag=0,di=new Ee,zh=new gn,Gr=new F,Jn=new xs,Xo=new xs,bn=new F,Ke=class i extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?zl:Ll)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Jn.min,Xo.min),Jn.expandByPoint(bn),bn.addVectors(Jn.max,Xo.max),Jn.expandByPoint(bn)):(Jn.expandByPoint(Xo.min),Jn.expandByPoint(Xo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(t,c),bn.add(Gr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let c=new F,h=new F,u=new F,f=new vt,d=new vt,m=new vt,x=new F,g=new F;function p(I,w,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let M=1/(d.x*m.y-m.x*d.y);isFinite(M)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(M),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(M),a[I].add(x),a[w].add(x),a[y].add(x),l[I].add(g),l[w].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,w=b.length;I<w;++I){let y=b[I],M=y.start,k=y.count;for(let U=M,G=M+k;U<G;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new F,v=new F,C=new F,E=new F;function T(I){C.fromBufferAttribute(s,I),E.copy(C);let w=a[I];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(E,w);let M=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,M)}for(let I=0,w=b.length;I<w;++I){let y=b[I],M=y.start,k=y.count;for(let U=M,G=M+k;U<G;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new Ee,rr=new Il,tl=new Os,Zd=new F,el=new F,nl=new F,il=new F,Dh=new F,sl=new F,jd=new F,rl=new F,xe=class extends gn{constructor(t=new Ke,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Dh.fromBufferAttribute(u,t),o?sl.addScaledVector(Dh,h):sl.addScaledVector(Dh.sub(e),h))}e.add(sl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(tl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(tl,Zd)===null||rr.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,C=_;v<C;v+=3){let E=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=ol(this,p,t,n,c,h,u,E,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=ol(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,C=_;v<C;v+=3){let E=v,T=v+1,I=v+2;s=ol(this,p,t,n,c,h,u,E,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,v=g+2;s=ol(this,o,t,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Cg(i,t,e,n,s,r,o,a){let l;if(t.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;rl.copy(a),rl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:i}}function ol(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,el),i.getVertexPosition(l,nl),i.getVertexPosition(c,il);let h=Cg(i,t,e,n,el,nl,il,jd);if(h){let u=new F;Ds.getBarycoord(jd,el,nl,il,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Ds.getNormal(el,nl,il,f.normal),h.face=f,h.barycoord=u}return h}var oa=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function m(x,g,p,b,_,v,C,E,T,I,w){let y=v/T,M=C/I,k=v/2,U=C/2,G=E/2,V=T+1,J=I+1,et=0,Z=0,R=new F;for(let Y=0;Y<J;Y++){let O=Y*M-U;for(let W=0;W<V;W++){let lt=W*y-k;R[x]=lt*b,R[g]=O*_,R[p]=G,c.push(R.x,R.y,R.z),R[x]=0,R[g]=0,R[p]=E>0?1:-1,h.push(R.x,R.y,R.z),u.push(W/T),u.push(1-Y/I),et+=1}}for(let Y=0;Y<I;Y++)for(let O=0;O<T;O++){let W=f+O+V*Y,lt=f+O+V*(Y+1),B=f+(O+1)+V*(Y+1),N=f+(O+1)+V*Y;l.push(W,lt,N),l.push(lt,B,N),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ho(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=ho(i[e]);for(let s in n)t[s]=n[s]}return t}function Rg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Vs={clone:ho,merge:Un},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends ys{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=Rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Dl=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new F,Jd=new vt,Kd=new vt,mn=class extends Dl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,Kd),e.subVectors(Kd,Jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wr=-90,Xr=1,Fu=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new mn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new mn(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new mn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new mn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new mn(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Al)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ul=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ro,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ou=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ul(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oa(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Kn),new Fu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Uh=new F,kg=new F,Lg=new me,hs=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lg.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new Os,al=new F,aa=class{constructor(t=new hs,e=new hs,n=new hs,s=new hs,r=new hs,o=new hs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fs){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,g-d,v-p).normalize(),n[1].setComponents(l+r,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+b).normalize(),n[3].setComponents(l-o,f-h,g-m,v-b).normalize(),n[4].setComponents(l-a,f-u,g-x,v-_).normalize(),e===fs)n[5].setComponents(l+a,f+u,g+x,v+_).normalize();else if(e===Al)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $i=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;m.push(v,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,v=b+c*(p+1),C=b+1+c*(p+1),E=b+1+c*p;d.push(_,v,E),d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Lx=`struct PhysicalMaterial {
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
}`,zx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,Ky=`#define MATCAP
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
}`,Qy=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,a1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Fg,alphatest_fragment:Og,alphatest_pars_fragment:Bg,aomap_fragment:Hg,aomap_pars_fragment:Vg,batching_pars_vertex:Gg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:qg,bsdfs:$g,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:jg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:Qg,color_fragment:tx,color_pars_fragment:ex,color_pars_vertex:nx,color_vertex:ix,common:sx,cube_uv_reflection_fragment:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:fx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:yx,fog_pars_vertex:vx,fog_fragment:_x,fog_pars_fragment:bx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:wx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Tx,lights_toon_fragment:Cx,lights_toon_pars_fragment:Rx,lights_phong_fragment:Px,lights_phong_pars_fragment:Ix,lights_physical_fragment:kx,lights_physical_pars_fragment:Lx,lights_fragment_begin:zx,lights_fragment_maps:Dx,lights_fragment_end:Ux,logdepthbuf_fragment:Nx,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Bx,map_fragment:Hx,map_pars_fragment:Vx,map_particle_fragment:Gx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:$x,morphcolor_vertex:Yx,morphnormal_vertex:Zx,morphtarget_pars_vertex:jx,morphtarget_vertex:Jx,normal_fragment_begin:Kx,normal_fragment_maps:Qx,normal_pars_fragment:ty,normal_pars_vertex:ey,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ay,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:xy,shadowmap_vertex:yy,shadowmask_pars_fragment:vy,skinbase_vertex:_y,skinning_pars_vertex:by,skinning_vertex:My,skinnormal_vertex:wy,specularmap_fragment:Sy,specularmap_pars_fragment:Ey,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ay,transmission_fragment:Cy,transmission_pars_fragment:Ry,uv_pars_fragment:Py,uv_pars_vertex:Iy,uv_vertex:ky,worldpos_vertex:Ly,background_vert:zy,background_frag:Dy,backgroundCube_vert:Uy,backgroundCube_frag:Ny,cube_vert:Fy,cube_frag:Oy,depth_vert:By,depth_frag:Hy,distanceRGBA_vert:Vy,distanceRGBA_frag:Gy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:$y,meshbasic_vert:Yy,meshbasic_frag:Zy,meshlambert_vert:jy,meshlambert_frag:Jy,meshmatcap_vert:Ky,meshmatcap_frag:Qy,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:o1,meshtoon_frag:a1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:f1,sprite_frag:d1},Lt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Vi={basic:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Un([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Un([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Un([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ie(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Un([Lt.points,Lt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Un([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Un([Lt.common,Lt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Un([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Un([Lt.sprite,Lt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Un([Lt.common,Lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Un([Lt.lights,Lt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Vi.physical={uniforms:Un([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var ll={r:0,b:0,g:0},ar=new ei,p1=new Ee;function m1(i,t,e,n,s,r,o){let a=new ie(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,v=m(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===sc)?(h===void 0&&(h=new xe(new oa(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ho(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(ar)),h.material.toneMapped=Se.getTransfer(v.colorSpace)!==De,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new xe(new $i(2,2),new Qe({name:"BackgroundMaterial",uniforms:ho(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Se.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(ll,Qp(i)),n.buffers.color.setClear(ll.r,ll.g,ll.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:g}}function g1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,M,k,U,G){let V=!1,J=u(U,k,M);r!==J&&(r=J,c(r.object)),V=d(y,U,k,G),V&&m(y,U,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,M,k,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,M,k){let U=k.wireframe===!0,G=n[y.id];G===void 0&&(G={},n[y.id]=G);let V=G[M.id];V===void 0&&(V={},G[M.id]=V);let J=V[U];return J===void 0&&(J=f(l()),V[U]=J),J}function f(y){let M=[],k=[],U=[];for(let G=0;G<e;G++)M[G]=0,k[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:k,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,M,k,U){let G=r.attributes,V=M.attributes,J=0,et=k.getAttributes();for(let Z in et)if(et[Z].location>=0){let Y=G[Z],O=V[Z];if(O===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),Y===void 0||Y.attribute!==O||O&&Y.data!==O.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function m(y,M,k,U){let G={},V=M.attributes,J=0,et=k.getAttributes();for(let Z in et)if(et[Z].location>=0){let Y=V[Z];Y===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));let O={};O.attribute=Y,Y&&Y.data&&(O.data=Y.data),G[Z]=O,J++}r.attributes=G,r.attributesNum=J,r.index=U}function x(){let y=r.newAttributes;for(let M=0,k=y.length;M<k;M++)y[M]=0}function g(y){p(y,0)}function p(y,M){let k=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;k[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),G[y]!==M&&(i.vertexAttribDivisor(y,M),G[y]=M)}function b(){let y=r.newAttributes,M=r.enabledAttributes;for(let k=0,U=M.length;k<U;k++)M[k]!==y[k]&&(i.disableVertexAttribArray(k),M[k]=0)}function _(y,M,k,U,G,V,J){J===!0?i.vertexAttribIPointer(y,M,k,G,V):i.vertexAttribPointer(y,M,k,U,G,V)}function v(y,M,k,U){x();let G=U.attributes,V=k.getAttributes(),J=M.defaultAttributeValues;for(let et in V){let Z=V[et];if(Z.location>=0){let R=G[et];if(R===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(R=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(R=y.instanceColor)),R!==void 0){let Y=R.normalized,O=R.itemSize,W=t.get(R);if(W===void 0)continue;let lt=W.buffer,B=W.type,N=W.bytesPerElement,q=B===i.INT||B===i.UNSIGNED_INT||R.gpuType===Rf;if(R.isInterleavedBufferAttribute){let H=R.data,K=H.stride,pt=R.offset;if(H.isInstancedInterleavedBuffer){for(let xt=0;xt<Z.locationSize;xt++)p(Z.location+xt,H.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let xt=0;xt<Z.locationSize;xt++)g(Z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let xt=0;xt<Z.locationSize;xt++)_(Z.location+xt,O/Z.locationSize,B,Y,K*N,(pt+O/Z.locationSize*xt)*N,q)}else{if(R.isInstancedBufferAttribute){for(let H=0;H<Z.locationSize;H++)p(Z.location+H,R.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let H=0;H<Z.locationSize;H++)g(Z.location+H);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let H=0;H<Z.locationSize;H++)_(Z.location+H,O/Z.locationSize,B,Y,O*N,O/Z.locationSize*H*N,q)}}else if(J!==void 0){let Y=J[et];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(Z.location,Y);break;case 3:i.vertexAttrib3fv(Z.location,Y);break;case 4:i.vertexAttrib4fv(Z.location,Y);break;default:i.vertexAttrib1fv(Z.location,Y)}}}}b()}function C(){I();for(let y in n){let M=n[y];for(let k in M){let U=M[k];for(let G in U)h(U[G].object),delete U[G];delete M[k]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let k in M){let U=M[k];for(let G in U)h(U[G].object),delete U[G];delete M[k]}delete n[y.id]}function T(y){for(let M in n){let k=n[M];if(k[y.id]===void 0)continue;let U=k[y.id];for(let G in U)h(U[G].object),delete U[G];delete k[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function x1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==gs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wi&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hs,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,_=b*4,v=p.clippingState||null;l.value=v,v=h(m,f,_,d);for(let C=0;C!==_;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function _1(i){let t=new WeakMap;function e(o,a){return a===su?o.mapping=ro:a===ru&&(o.mapping=oo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===su||a===ru)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ou(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var uo=class extends Dl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kr=4,Qd=[.125,.215,.35,.446,.526,.582],ur=20,Nh=new uo,tp=new ie,Fh=null,Oh=0,Bh=0,Hh=!1,cr=(1+Math.sqrt(5))/2,qr=1/cr,ep=[new F(-cr,qr,0),new F(cr,qr,0),new F(-qr,0,cr),new F(qr,0,cr),new F(0,cr,-qr),new F(0,cr,qr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Nl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fh,Oh,Bh),this._renderer.xr.enabled=Hh,t.scissorTest=!1,cl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ro||t.mapping===oo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:si,format:Qn,colorSpace:_o,depthBuffer:!1},s=np(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=M1(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Nh)}_sceneToCubeUV(t,e,n,s){let a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(tp),h.toneMapping=Us,h.autoClear=!1;let d=new ni({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),m=new xe(new oa,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(tp),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;cl(s,b*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ro||t.mapping===oo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;cl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Nh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let p=[],b=0;for(let T=0;T<ur;++T){let I=T/x,w=Math.exp(-I*I/2);p.push(w),T===0?b+=w:T<g&&(b+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-Kr?s-_+Kr:0),E=4*(this._cubeSize-v);cl(e,C,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Nh)}};function b1(i){let t=[],e=[],n=[],s=i,r=i-Kr+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Kr?l=Qd[o-i+Kr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,I=E>2?0:-1,w=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];b.set(w,x*m*E),_.set(f,g*m*E);let y=[E,E,E,E,E,E];v.set(y,p*m*E)}let C=new Ke;C.setAttribute("position",new Ze(b,x)),C.setAttribute("uv",new Ze(_,g)),C.setAttribute("faceIndex",new Ze(v,p)),t.push(C),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function np(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=sc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function M1(i,t,e){let n=new Float32Array(ur),s=new F(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function ip(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uf(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function sp(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Uf(){return`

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
	`}function w1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===su||l===ru,h=l===ro||l===oo;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Nl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function S1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let _=0,v=b.length;_<v;_+=3){let C=b[_+0],E=b[_+1],T=b[_+2];f.push(C,E,E,T,T,C)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let C=_+0,E=_+1,T=_+2;f.push(C,E,E,T,T,C)}}else return;let g=new(Jp(f)?zl:Ll)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function T1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),T=new co(E,v,C,u);T.type=Wi,T.needsUpdate=!0;let I=_*4;for(let y=0;y<u;y++){let M=g[y],k=p[y],U=b[y],G=v*C*4*y;for(let V=0;V<M.count;V++){let J=V*I;d===!0&&(s.fromBufferAttribute(M,V),E[G+J+0]=s.x,E[G+J+1]=s.y,E[G+J+2]=s.z,E[G+J+3]=0),m===!0&&(s.fromBufferAttribute(k,V),E[G+J+4]=s.x,E[G+J+5]=s.y,E[G+J+6]=s.z,E[G+J+7]=0),x===!0&&(s.fromBufferAttribute(U,V),E[G+J+8]=s.x,E[G+J+9]=s.y,E[G+J+10]=s.z,E[G+J+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new vt(v,C)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Fl=class extends Vn{constructor(t,e,n,s,r,o,a,l,c,h=eo){if(h!==eo&&h!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===eo&&(n=dr),n===void 0&&h===lo&&(n=ao),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},em=new Vn,rp=new Fl(1,1),nm=new co,im=new Nu,sm=new Ul,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),yn(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),yn(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),yn(e,n)}}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=jp,r=rp):r=em,e.setTexture2D(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||im,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sm,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nm,s)}function Z1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return k1;case 35666:return L1;case 35674:return z1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return H1;case 36294:return V1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Y1}}function j1(i,t){i.uniform1fv(this.addr,t)}function J1(i,t){let e=bo(t,this.size,2);i.uniform2fv(this.addr,e)}function K1(i,t){let e=bo(t,this.size,3);i.uniform3fv(this.addr,e)}function Q1(i,t){let e=bo(t,this.size,4);i.uniform4fv(this.addr,e)}function tv(i,t){let e=bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ev(i,t){let e=bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nv(i,t){let e=bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iv(i,t){i.uniform1iv(this.addr,t)}function sv(i,t){i.uniform2iv(this.addr,t)}function rv(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function av(i,t){i.uniform1uiv(this.addr,t)}function lv(i,t){i.uniform2uiv(this.addr,t)}function cv(i,t){i.uniform3uiv(this.addr,t)}function hv(i,t){i.uniform4uiv(this.addr,t)}function uv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||em,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||im,r[o])}function dv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sm,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nm,r[o])}function mv(i){switch(i){case 5126:return j1;case 35664:return J1;case 35665:return K1;case 35666:return Q1;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z1(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function gv(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(e,c===void 0?new Bu(a,i,t):new Hu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vu(a),up(e,u)),e=u}}}var io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);gv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xv=37297,yv=0;function vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dp=new me;function _v(i){Se._getMatrix(dp,Se.workingColorSpace,i);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case rc:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vv(i.getShaderSource(t),o)}else return s}function bv(i,t){let e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,t){let e;switch(t){case Sf:e="Linear";break;case Ef:e="Reinhard";break;case Tf:e="Cineon";break;case xa:e="ACESFilmic";break;case Af:e="AgX";break;case Cf:e="Neutral";break;case tg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new F;function wv(){Se.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qo(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(Av,Rv)}var Cv=new Map;function Rv(i,t){let e=_e[t];if(e===void 0){let n=Cv.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gu(e)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(Pv,Iv)}function Iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function kv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Np?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case oo:t="ENVMAP_TYPE_CUBE";break;case sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===oo&&(t="ENVMAP_MODE_REFRACTION"),t}function Dv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fp:t="ENVMAP_BLENDING_MULTIPLY";break;case K0:t="ENVMAP_BLENDING_MIX";break;case Q0:t="ENVMAP_BLENDING_ADD";break}return t}function Uv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Nv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kv(e),c=Lv(e),h=zv(e),u=Dv(e),f=Uv(e),d=Sv(e),m=Ev(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(g=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?_e.tonemapping_pars_fragment:"",e.toneMapping!==Us?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=Gu(o),o=mp(o,e),o=gp(o,e),a=Gu(a),a=mp(a,e),a=gp(a,e),o=xp(o),a=xp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,v=b+p+a,C=fp(s,s.VERTEX_SHADER,_),E=fp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(M){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(E).trim(),V=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let et=pp(s,C,"vertex"),Z=pp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+k+`
`+et+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||G==="")&&(J=!1);J&&(M.diagnostics={runnable:V,programLog:k,vertexShader:{log:U,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(E),I=new io(s,x),w=Tv(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,xv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var Fv=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xu(t),e.set(t,n)),n}},Xu=class{constructor(t){this.id=Fv++,this.code=t,this.usedTimes=0}};function Ov(i,t,e,n,s,r,o){let a=new kl,l=new Wu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,y,M,k,U){let G=k.fog,V=U.geometry,J=w.isMeshStandardMaterial?k.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),Z=et&&et.mapping===sc?et.image.height:null,R=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,O=Y!==void 0?Y.length:0,W=0;V.morphAttributes.position!==void 0&&(W=1),V.morphAttributes.normal!==void 0&&(W=2),V.morphAttributes.color!==void 0&&(W=3);let lt,B,N,q;if(R){let Ie=Vi[R];lt=Ie.vertexShader,B=Ie.fragmentShader}else lt=w.vertexShader,B=w.fragmentShader,l.update(w),N=l.getVertexShaderID(w),q=l.getFragmentShaderID(w);let H=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),pt=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,It=!!w.map,ot=!!w.matcap,dt=!!et,L=!!w.aoMap,Mt=!!w.lightMap,ht=!!w.bumpMap,Tt=!!w.normalMap,ft=!!w.displacementMap,Ft=!!w.emissiveMap,Ct=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,ct=w.dispersion>0,mt=w.iridescence>0,ut=w.sheen>0,Xt=w.transmission>0,St=S&&!!w.anisotropyMap,Ht=Q&&!!w.clearcoatMap,ve=Q&&!!w.clearcoatNormalMap,bt=Q&&!!w.clearcoatRoughnessMap,qt=mt&&!!w.iridescenceMap,ee=mt&&!!w.iridescenceThicknessMap,le=ut&&!!w.sheenColorMap,Gt=ut&&!!w.sheenRoughnessMap,be=!!w.specularMap,de=!!w.specularColorMap,Pe=!!w.specularIntensityMap,X=Xt&&!!w.transmissionMap,kt=Xt&&!!w.thicknessMap,at=!!w.gradientMap,yt=!!w.alphaMap,Nt=w.alphaTest>0,zt=!!w.alphaHash,pe=!!w.extensions,We=Us;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(We=i.toneMapping);let _n={shaderID:R,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:B,defines:w.defines,customVertexShaderID:N,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:pt,instancingColor:pt&&U.instanceColor!==null,instancingMorph:pt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_o,alphaToCoverage:!!w.alphaToCoverage,map:It,matcap:ot,envMap:dt,envMapMode:dt&&et.mapping,envMapCubeUVHeight:Z,aoMap:L,lightMap:Mt,bumpMap:ht,normalMap:Tt,displacementMap:f&&ft,emissiveMap:Ft,normalMapObjectSpace:Tt&&w.normalMapType===sg,normalMapTangentSpace:Tt&&w.normalMapType===Zp,metalnessMap:Ct,roughnessMap:P,anisotropy:S,anisotropyMap:St,clearcoat:Q,clearcoatMap:Ht,clearcoatNormalMap:ve,clearcoatRoughnessMap:bt,dispersion:ct,iridescence:mt,iridescenceMap:qt,iridescenceThicknessMap:ee,sheen:ut,sheenColorMap:le,sheenRoughnessMap:Gt,specularMap:be,specularColorMap:de,specularIntensityMap:Pe,transmission:Xt,transmissionMap:X,thicknessMap:kt,gradientMap:at,opaque:w.transparent===!1&&w.blending===to&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:Nt,alphaHash:zt,combine:w.combine,mapUv:It&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:Mt&&x(w.lightMap.channel),bumpMapUv:ht&&x(w.bumpMap.channel),normalMapUv:Tt&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:Ft&&x(w.emissiveMap.channel),metalnessMapUv:Ct&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:St&&x(w.anisotropyMap.channel),clearcoatMapUv:Ht&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(w.sheenRoughnessMap.channel),specularMapUv:be&&x(w.specularMap.channel),specularColorMapUv:de&&x(w.specularColorMap.channel),specularIntensityMapUv:Pe&&x(w.specularIntensityMap.channel),transmissionMapUv:X&&x(w.transmissionMap.channel),thicknessMapUv:kt&&x(w.thicknessMap.channel),alphaMapUv:yt&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(It||yt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:It&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===De,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Se.getTransfer(w.emissiveMap.colorSpace)===De,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ai,flipSided:w.side===Hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:pe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&w.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let M in w.defines)y.push(M),y.push(w.defines[M]);return w.isRawShaderMaterial===!1&&(b(y,w),_(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let y=m[w.type],M;if(y){let k=Vi[y];M=Vs.clone(k.uniforms)}else M=w.uniforms;return M}function C(w,y){let M;for(let k=0,U=h.length;k<U;k++){let G=h[k];if(G.cacheKey===y){M=G,++M.usedTimes;break}}return M===void 0&&(M=new Nv(i,y,w,r),h.push(M)),M}function E(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:I}}function Bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _p(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Hv),n.length>1&&n.sort(f||vp),s.length>1&&s.sort(f||vp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _p,i.set(n,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ie};break;case"SpotLight":e={position:new F,direction:new F,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xv=0;function qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){let t=new Gv,e=Wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ee,o=new Ee;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,_=0,v=0,C=0,E=0,T=0;c.sort(qv);for(let w=0,y=c.length;w<y;w++){let M=c[w],k=M.color,U=M.intensity,G=M.distance,V=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=k.r*U,u+=k.g*U,f+=k.b*U;else if(M.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(M.sh.coefficients[J],U);T++}else if(M.isDirectionalLight){let J=t.get(M);if(J.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let et=M.shadow,Z=e.get(M);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=M.shadow.matrix,b++}n.directional[d]=J,d++}else if(M.isSpotLight){let J=t.get(M);J.position.setFromMatrixPosition(M.matrixWorld),J.color.copy(k).multiplyScalar(U),J.distance=G,J.coneCos=Math.cos(M.angle),J.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),J.decay=M.decay,n.spot[x]=J;let et=M.shadow;if(M.map&&(n.spotLightMap[C]=M.map,C++,et.updateMatrices(M),M.castShadow&&E++),n.spotLightMatrix[x]=et.matrix,M.castShadow){let Z=e.get(M);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=V,v++}x++}else if(M.isRectAreaLight){let J=t.get(M);J.color.copy(k).multiplyScalar(U),J.halfWidth.set(M.width*.5,0,0),J.halfHeight.set(0,M.height*.5,0),n.rectArea[g]=J,g++}else if(M.isPointLight){let J=t.get(M);if(J.color.copy(M.color).multiplyScalar(M.intensity),J.distance=M.distance,J.decay=M.decay,M.castShadow){let et=M.shadow,Z=e.get(M);Z.shadowIntensity=et.intensity,Z.shadowBias=et.bias,Z.shadowNormalBias=et.normalBias,Z.shadowRadius=et.radius,Z.shadowMapSize=et.mapSize,Z.shadowCameraNear=et.camera.near,Z.shadowCameraFar=et.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=M.shadow.matrix,_++}n.point[m]=J,m++}else if(M.isHemisphereLight){let J=t.get(M);J.skyColor.copy(M.color).multiplyScalar(U),J.groundColor.copy(M.groundColor).multiplyScalar(U),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==C||I.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=C,I.numLightProbes=T,n.version=Xv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function bp(i){let t=new $v(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bp(i),t.set(s,[a])):r>=o.length?(a=new bp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qu=class extends ys{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$u=class extends ys{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`;function Jv(i,t,e){let n=new aa,s=new vt,r=new vt,o=new Be,a=new qu({depthPacking:ig}),l=new $u,c={},h=e.maxTextureSize,u={[Ns]:Hn,[Hn]:Ns,[Ai]:Ai},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Zv,fragmentShader:jv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let p=this.type;this.render=function(E,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==cs&&this.type===cs,G=p===cs&&this.type!==cs;for(let V=0,J=E.length;V<J;V++){let et=E[V],Z=et.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let R=Z.getFrameExtents();if(s.multiply(R),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/R.x),s.x=r.x*R.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/R.y),s.y=r.y*R.y,Z.mapSize.y=r.y)),Z.map===null||U===!0||G===!0){let O=this.type!==cs?{minFilter:ti,magFilter:ti}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Mn(s.x,s.y,O),Z.map.texture.name=et.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let Y=Z.getViewportCount();for(let O=0;O<Y;O++){let W=Z.getViewport(O);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),k.viewport(o),Z.updateMatrices(et,O),n=Z.getFrustum(),v(T,I,Z.camera,et,this.type)}Z.isPointLightShadow!==!0&&this.type===cs&&b(Z,I),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,M)};function b(E,T){let I=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,I,d,x,null)}function _(E,T,I,w){let y=null,M=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)y=M;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=y.uuid,U=T.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let V=G[U];V===void 0&&(V=y.clone(),G[U]=V,T.addEventListener("dispose",C)),y=V}if(y.visible=T.visible,y.wireframe=T.wireframe,w===cs?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=I}return y}function v(E,T,I,w,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===cs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let U=t.update(E),G=E.material;if(Array.isArray(G)){let V=U.groups;for(let J=0,et=V.length;J<et;J++){let Z=V[J],R=G[Z.materialIndex];if(R&&R.visible){let Y=_(E,R,w,y);E.onBeforeShadow(i,E,T,I,U,Y,Z),i.renderBufferDirect(I,null,U,Y,E,Z),E.onAfterShadow(i,E,T,I,U,Y,Z)}}}else if(G.visible){let V=_(E,G,w,y);E.onBeforeShadow(i,E,T,I,U,V,null),i.renderBufferDirect(I,null,U,V,E,null),E.onAfterShadow(i,E,T,I,U,V,null)}}let k=E.children;for(let U=0,G=k.length;U<G;U++)v(k[U],T,I,w,y)}function C(E){E.target.removeEventListener("dispose",C);for(let I in c){let w=c[I],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Kv={[Jh]:Kh,[Qh]:nu,[tu]:iu,[so]:eu,[Kh]:Jh,[nu]:Qh,[iu]:tu,[eu]:so};function Qv(i,t){function e(){let X=!1,kt=new Be,at=null,yt=new Be(0,0,0,0);return{setMask:function(Nt){at!==Nt&&!X&&(i.colorMask(Nt,Nt,Nt,Nt),at=Nt)},setLocked:function(Nt){X=Nt},setClear:function(Nt,zt,pe,We,_n){_n===!0&&(Nt*=We,zt*=We,pe*=We),kt.set(Nt,zt,pe,We),yt.equals(kt)===!1&&(i.clearColor(Nt,zt,pe,We),yt.copy(kt))},reset:function(){X=!1,at=null,yt.set(-1,0,0,0)}}}function n(){let X=!1,kt=!1,at=null,yt=null,Nt=null;return{setReversed:function(zt){if(kt!==zt){let pe=t.get("EXT_clip_control");kt?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT);let We=Nt;Nt=null,this.setClear(We)}kt=zt},getReversed:function(){return kt},setTest:function(zt){zt?H(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(zt){at!==zt&&!X&&(i.depthMask(zt),at=zt)},setFunc:function(zt){if(kt&&(zt=Kv[zt]),yt!==zt){switch(zt){case Jh:i.depthFunc(i.NEVER);break;case Kh:i.depthFunc(i.ALWAYS);break;case Qh:i.depthFunc(i.LESS);break;case so:i.depthFunc(i.LEQUAL);break;case tu:i.depthFunc(i.EQUAL);break;case eu:i.depthFunc(i.GEQUAL);break;case nu:i.depthFunc(i.GREATER);break;case iu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=zt}},setLocked:function(zt){X=zt},setClear:function(zt){Nt!==zt&&(kt&&(zt=1-zt),i.clearDepth(zt),Nt=zt)},reset:function(){X=!1,at=null,yt=null,Nt=null,kt=!1}}}function s(){let X=!1,kt=null,at=null,yt=null,Nt=null,zt=null,pe=null,We=null,_n=null;return{setTest:function(Ie){X||(Ie?H(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ie){kt!==Ie&&!X&&(i.stencilMask(Ie),kt=Ie)},setFunc:function(Ie,On,Yn){(at!==Ie||yt!==On||Nt!==Yn)&&(i.stencilFunc(Ie,On,Yn),at=Ie,yt=On,Nt=Yn)},setOp:function(Ie,On,Yn){(zt!==Ie||pe!==On||We!==Yn)&&(i.stencilOp(Ie,On,Yn),zt=Ie,pe=On,We=Yn)},setLocked:function(Ie){X=Ie},setClear:function(Ie){_n!==Ie&&(i.clearStencil(Ie),_n=Ie)},reset:function(){X=!1,kt=null,at=null,yt=null,Nt=null,zt=null,pe=null,We=null,_n=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,C=null,E=null,T=new ie(0,0,0),I=0,w=!1,y=null,M=null,k=null,U=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,et=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=et>=2);let R=null,Y={},O=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),lt=new Be().fromArray(O),B=new Be().fromArray(W);function N(X,kt,at,yt){let Nt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(X,zt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<at;pe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(kt+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return zt}let q={};q[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(so),ht(!1),Tt(Ed),H(i.CULL_FACE),L(Xi);function H(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function K(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function pt(X,kt){return u[X]!==kt?(i.bindFramebuffer(X,kt),u[X]=kt,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=kt),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function xt(X,kt){let at=d,yt=!1;if(X){at=f.get(kt),at===void 0&&(at=[],f.set(kt,at));let Nt=X.textures;if(at.length!==Nt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,pe=Nt.length;zt<pe;zt++)at[zt]=i.COLOR_ATTACHMENT0+zt;at.length=Nt.length,yt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,yt=!0);yt&&i.drawBuffers(at)}function It(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let ot={[hr]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};ot[N0]=i.MIN,ot[F0]=i.MAX;let dt={[O0]:i.ZERO,[B0]:i.ONE,[H0]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[$0]:i.SRC_ALPHA_SATURATE,[X0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[V0]:i.ONE_MINUS_SRC_COLOR,[jh]:i.ONE_MINUS_SRC_ALPHA,[q0]:i.ONE_MINUS_DST_COLOR,[W0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[Z0]:i.ONE_MINUS_CONSTANT_COLOR,[j0]:i.CONSTANT_ALPHA,[J0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(X,kt,at,yt,Nt,zt,pe,We,_n,Ie){if(X===Xi){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),X!==z0){if(X!==g||Ie!==w){if((p!==hr||v!==hr)&&(i.blendEquation(i.FUNC_ADD),p=hr,v=hr),Ie)switch(X){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ad:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ad:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,_=null,C=null,E=null,T.set(0,0,0),I=0,g=X,w=Ie}return}Nt=Nt||kt,zt=zt||at,pe=pe||yt,(kt!==p||Nt!==v)&&(i.blendEquationSeparate(ot[kt],ot[Nt]),p=kt,v=Nt),(at!==b||yt!==_||zt!==C||pe!==E)&&(i.blendFuncSeparate(dt[at],dt[yt],dt[zt],dt[pe]),b=at,_=yt,C=zt,E=pe),(We.equals(T)===!1||_n!==I)&&(i.blendColor(We.r,We.g,We.b,_n),T.copy(We),I=_n),g=X,w=!1}function Mt(X,kt){X.side===Ai?K(i.CULL_FACE):H(i.CULL_FACE);let at=X.side===Hn;kt&&(at=!at),ht(at),X.blending===to&&X.transparent===!1?L(Xi):L(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let yt=X.stencilWrite;a.setTest(yt),yt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function Tt(X){X!==k0?(H(i.CULL_FACE),X!==M&&(X===Ed?i.cullFace(i.BACK):X===L0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),M=X}function ft(X){X!==k&&(J&&i.lineWidth(X),k=X)}function Ft(X,kt,at){X?(H(i.POLYGON_OFFSET_FILL),(U!==kt||G!==at)&&(i.polygonOffset(kt,at),U=kt,G=at)):K(i.POLYGON_OFFSET_FILL)}function Ct(X){X?H(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+V-1),R!==X&&(i.activeTexture(X),R=X)}function S(X,kt,at){at===void 0&&(R===null?at=i.TEXTURE0+V-1:at=R);let yt=Y[at];yt===void 0&&(yt={type:void 0,texture:void 0},Y[at]=yt),(yt.type!==X||yt.texture!==kt)&&(R!==at&&(i.activeTexture(at),R=at),i.bindTexture(X,kt||q[X]),yt.type=X,yt.texture=kt)}function Q(){let X=Y[R];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ee(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function le(X){lt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),lt.copy(X))}function Gt(X){B.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function be(X,kt){let at=c.get(kt);at===void 0&&(at=new WeakMap,c.set(kt,at));let yt=at.get(X);yt===void 0&&(yt=i.getUniformBlockIndex(kt,X.name),at.set(X,yt))}function de(X,kt){let yt=c.get(kt).get(X);l.get(kt)!==yt&&(i.uniformBlockBinding(kt,yt,X.__bindingPointIndex),l.set(kt,yt))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},R=null,Y={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,C=null,E=null,T=new ie(0,0,0),I=0,w=!1,y=null,M=null,k=null,U=null,G=null,lt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:K,bindFramebuffer:pt,drawBuffers:xt,useProgram:It,setBlending:L,setMaterial:Mt,setFlipSided:ht,setCullFace:Tt,setLineWidth:ft,setPolygonOffset:Ft,setScissorTest:Ct,activeTexture:P,bindTexture:S,unbindTexture:Q,compressedTexImage2D:ct,compressedTexImage3D:mt,texImage2D:qt,texImage3D:ee,updateUBOMapping:be,uniformBlockBinding:de,texStorage2D:ve,texStorage3D:bt,texSubImage2D:ut,texSubImage3D:Xt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ht,scissor:le,viewport:Gt,reset:Pe}}function Mp(i,t,e,n){let s=t_(n);switch(e){case Gp:return i*t;case Xp:return i*t;case qp:return i*t*2;case kf:return i*t/s.components*s.byteLength;case Lf:return i*t/s.components*s.byteLength;case $p:return i*t*2/s.components*s.byteLength;case zf:return i*t*2/s.components*s.byteLength;case Wp:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Df:return i*t*4/s.components*s.byteLength;case bl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lu:case hu:return Math.max(i,16)*Math.max(t,8)/4;case au:case cu:return Math.max(i,8)*Math.max(t,8)/2;case uu:case fu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _u:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Su:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Au:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case El:case Cu:case Ru:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yp:case Pu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Iu:case ku:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t_(i){switch(i){case gs:case Bp:return{byteLength:1,components:1};case ra:case Hp:case si:return{byteLength:2,components:1};case Pf:case If:return{byteLength:2,components:4};case dr:case Rf:case Wi:return{byteLength:4,components:1};case Vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function e_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return d?new OffscreenCanvas(P,S):Rl("canvas")}function x(P,S,Q){let ct=1,mt=Ct(P);if((mt.width>Q||mt.height>Q)&&(ct=Q/Math.max(mt.width,mt.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(ct*mt.width),Xt=Math.floor(ct*mt.height);u===void 0&&(u=m(ut,Xt));let St=S?m(ut,Xt):u;return St.width=ut,St.height=Xt,St.getContext("2d").drawImage(P,0,0,ut,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ut+"x"+Xt+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,S,Q,ct,mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut=S;if(S===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Q===i.UNSIGNED_INT&&(ut=i.RGB32UI),Q===i.BYTE&&(ut=i.RGB8I),Q===i.SHORT&&(ut=i.RGB16I),Q===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Q===i.BYTE&&(ut=i.RGBA8I),Q===i.SHORT&&(ut=i.RGBA16I),Q===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),S===i.RGBA){let Xt=mt?rc:Se.getTransfer(ct);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=Xt===De?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(P,S){let Q;return P?S===null||S===dr||S===ao?Q=i.DEPTH24_STENCIL8:S===Wi?Q=i.DEPTH32F_STENCIL8:S===ra&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===dr||S===ao?Q=i.DEPTH_COMPONENT24:S===Wi?Q=i.DEPTH_COMPONENT32F:S===ra&&(Q=i.DEPTH_COMPONENT16),Q}function C(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=P.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&h.delete(S)}function T(P){let S=P.target;S.removeEventListener("dispose",T),y(S)}function I(P){let S=n.get(P);if(S.__webglInit===void 0)return;let Q=P.source,ct=f.get(Q);if(ct){let mt=ct[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&w(P),Object.keys(ct).length===0&&f.delete(Q)}n.remove(P)}function w(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let Q=P.source,ct=f.get(Q);delete ct[S.__cacheKey],o.memory.textures--}function y(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let mt=0;mt<S.__webglFramebuffer[ct].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[ct][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=P.textures;for(let ct=0,mt=Q.length;ct<mt;ct++){let ut=n.get(Q[ct]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(Q[ct])}n.remove(P)}let M=0;function k(){M=0}function U(){let P=M;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),M+=1,P}function G(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){let Q=n.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Q,P,S);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function J(P,S){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){B(Q,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function et(P,S){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){B(Q,P,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function Z(P,S){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){N(Q,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}let R={[sa]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[ou]:i.MIRRORED_REPEAT},Y={[ti]:i.NEAREST,[eg]:i.NEAREST_MIPMAP_NEAREST,[Wa]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},O={[rg]:i.NEVER,[ug]:i.ALWAYS,[og]:i.LESS,[jp]:i.LEQUAL,[ag]:i.EQUAL,[hg]:i.GEQUAL,[lg]:i.GREATER,[cg]:i.NOTEQUAL};function W(P,S){if(S.type===Wi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Kn||S.magFilter===dh||S.magFilter===Wa||S.magFilter===us||S.minFilter===Kn||S.minFilter===dh||S.minFilter===Wa||S.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,R[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,R[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,R[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Y[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,O[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ti||S.minFilter!==Wa&&S.minFilter!==us||S.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function lt(P,S){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));let ct=S.source,mt=f.get(ct);mt===void 0&&(mt={},f.set(ct,mt));let ut=G(S);if(ut!==P.__cacheKey){mt[ut]===void 0&&(mt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),mt[ut].usedTimes++;let Xt=mt[P.__cacheKey];Xt!==void 0&&(mt[P.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(S)),P.__cacheKey=ut,P.__webglTexture=mt[ut].texture}return Q}function B(P,S,Q){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);let mt=lt(P,S),ut=S.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+Q);let Xt=n.get(ut);if(ut.version!==Xt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Q);let St=Se.getPrimaries(Se.workingColorSpace),Ht=S.colorSpace===zs?null:Se.getPrimaries(S.colorSpace),ve=S.colorSpace===zs||St===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let bt=x(S.image,!1,s.maxTextureSize);bt=Ft(S,bt);let qt=r.convert(S.format,S.colorSpace),ee=r.convert(S.type),le=_(S.internalFormat,qt,ee,S.colorSpace,S.isVideoTexture);W(ct,S);let Gt,be=S.mipmaps,de=S.isVideoTexture!==!0,Pe=Xt.__version===void 0||mt===!0,X=ut.dataReady,kt=C(S,bt);if(S.isDepthTexture)le=v(S.format===lo,S.type),Pe&&(de?e.texStorage2D(i.TEXTURE_2D,1,le,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,le,bt.width,bt.height,0,qt,ee,null));else if(S.isDataTexture)if(be.length>0){de&&Pe&&e.texStorage2D(i.TEXTURE_2D,kt,le,be[0].width,be[0].height);for(let at=0,yt=be.length;at<yt;at++)Gt=be[at],de?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,qt,ee,Gt.data):e.texImage2D(i.TEXTURE_2D,at,le,Gt.width,Gt.height,0,qt,ee,Gt.data);S.generateMipmaps=!1}else de?(Pe&&e.texStorage2D(i.TEXTURE_2D,kt,le,bt.width,bt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,qt,ee,bt.data)):e.texImage2D(i.TEXTURE_2D,0,le,bt.width,bt.height,0,qt,ee,bt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,le,be[0].width,be[0].height,bt.depth);for(let at=0,yt=be.length;at<yt;at++)if(Gt=be[at],S.format!==Qn)if(qt!==null)if(de){if(X)if(S.layerUpdates.size>0){let Nt=Mp(Gt.width,Gt.height,S.format,S.type);for(let zt of S.layerUpdates){let pe=Gt.data.subarray(zt*Nt/Gt.data.BYTES_PER_ELEMENT,(zt+1)*Nt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,zt,Gt.width,Gt.height,1,qt,pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Gt.width,Gt.height,bt.depth,qt,Gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,le,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Gt.width,Gt.height,bt.depth,qt,ee,Gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,le,Gt.width,Gt.height,bt.depth,0,qt,ee,Gt.data)}else{de&&Pe&&e.texStorage2D(i.TEXTURE_2D,kt,le,be[0].width,be[0].height);for(let at=0,yt=be.length;at<yt;at++)Gt=be[at],S.format!==Qn?qt!==null?de?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,qt,Gt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,le,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Gt.width,Gt.height,qt,ee,Gt.data):e.texImage2D(i.TEXTURE_2D,at,le,Gt.width,Gt.height,0,qt,ee,Gt.data)}else if(S.isDataArrayTexture)if(de){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,le,bt.width,bt.height,bt.depth),X)if(S.layerUpdates.size>0){let at=Mp(bt.width,bt.height,S.format,S.type);for(let yt of S.layerUpdates){let Nt=bt.data.subarray(yt*at/bt.data.BYTES_PER_ELEMENT,(yt+1)*at/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,bt.width,bt.height,1,qt,ee,Nt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,qt,ee,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,le,bt.width,bt.height,bt.depth,0,qt,ee,bt.data);else if(S.isData3DTexture)de?(Pe&&e.texStorage3D(i.TEXTURE_3D,kt,le,bt.width,bt.height,bt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,qt,ee,bt.data)):e.texImage3D(i.TEXTURE_3D,0,le,bt.width,bt.height,bt.depth,0,qt,ee,bt.data);else if(S.isFramebufferTexture){if(Pe)if(de)e.texStorage2D(i.TEXTURE_2D,kt,le,bt.width,bt.height);else{let at=bt.width,yt=bt.height;for(let Nt=0;Nt<kt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,le,at,yt,0,qt,ee,null),at>>=1,yt>>=1}}else if(be.length>0){if(de&&Pe){let at=Ct(be[0]);e.texStorage2D(i.TEXTURE_2D,kt,le,at.width,at.height)}for(let at=0,yt=be.length;at<yt;at++)Gt=be[at],de?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,qt,ee,Gt):e.texImage2D(i.TEXTURE_2D,at,le,qt,ee,Gt);S.generateMipmaps=!1}else if(de){if(Pe){let at=Ct(bt);e.texStorage2D(i.TEXTURE_2D,kt,le,at.width,at.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,ee,bt)}else e.texImage2D(i.TEXTURE_2D,0,le,qt,ee,bt);g(S)&&p(ct),Xt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function N(P,S,Q){if(S.image.length!==6)return;let ct=lt(P,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let ut=n.get(mt);if(mt.version!==ut.__version||ct===!0){e.activeTexture(i.TEXTURE0+Q);let Xt=Se.getPrimaries(Se.workingColorSpace),St=S.colorSpace===zs?null:Se.getPrimaries(S.colorSpace),Ht=S.colorSpace===zs||Xt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,qt=[];for(let yt=0;yt<6;yt++)!ve&&!bt?qt[yt]=x(S.image[yt],!0,s.maxCubemapSize):qt[yt]=bt?S.image[yt].image:S.image[yt],qt[yt]=Ft(S,qt[yt]);let ee=qt[0],le=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),be=_(S.internalFormat,le,Gt,S.colorSpace),de=S.isVideoTexture!==!0,Pe=ut.__version===void 0||ct===!0,X=mt.dataReady,kt=C(S,ee);W(i.TEXTURE_CUBE_MAP,S);let at;if(ve){de&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,be,ee.width,ee.height);for(let yt=0;yt<6;yt++){at=qt[yt].mipmaps;for(let Nt=0;Nt<at.length;Nt++){let zt=at[Nt];S.format!==Qn?le!==null?de?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,zt.width,zt.height,le,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,be,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,0,0,zt.width,zt.height,le,Gt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt,be,zt.width,zt.height,0,le,Gt,zt.data)}}}else{if(at=S.mipmaps,de&&Pe){at.length>0&&kt++;let yt=Ct(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,be,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(bt){de?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,qt[yt].width,qt[yt].height,le,Gt,qt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,be,qt[yt].width,qt[yt].height,0,le,Gt,qt[yt].data);for(let Nt=0;Nt<at.length;Nt++){let pe=at[Nt].image[yt].image;de?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,pe.width,pe.height,le,Gt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,be,pe.width,pe.height,0,le,Gt,pe.data)}}else{de?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,le,Gt,qt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,be,le,Gt,qt[yt]);for(let Nt=0;Nt<at.length;Nt++){let zt=at[Nt];de?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,0,0,le,Gt,zt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Nt+1,be,le,Gt,zt.image[yt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),ut.__version=mt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function q(P,S,Q,ct,mt,ut){let Xt=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),Ht=_(Q.internalFormat,Xt,St,Q.colorSpace),ve=n.get(S),bt=n.get(Q);if(bt.__renderTarget=S,!ve.__hasExternalTextures){let qt=Math.max(1,S.width>>ut),ee=Math.max(1,S.height>>ut);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ut,Ht,qt,ee,S.depth,0,Xt,St,null):e.texImage2D(mt,ut,Ht,qt,ee,0,Xt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,mt,bt.__webglTexture,0,ht(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,mt,bt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(P,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ct=S.depthTexture,mt=ct&&ct.isDepthTexture?ct.type:null,ut=v(S.stencilBuffer,mt),Xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ht(S);Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ut,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,P)}else{let ct=S.textures;for(let mt=0;mt<ct.length;mt++){let ut=ct[mt],Xt=r.convert(ut.format,ut.colorSpace),St=r.convert(ut.type),Ht=_(ut.internalFormat,Xt,St,ut.colorSpace),ve=ht(S);Q&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Ht,S.width,S.height):Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(S.depthTexture);ct.__renderTarget=S,(!ct.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let mt=ct.__webglTexture,ut=ht(S);if(S.depthTexture.format===eo)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(S.depthTexture.format===lo)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function pt(P){let S=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){let mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",mt)};ct.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=ct}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");K(S.__webglFramebuffer,P)}else if(Q){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),H(S.__webglDepthbuffer[ct],P,!1);else{let mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),H(S.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,S,Q){let ct=n.get(P);S!==void 0&&q(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&pt(P)}function It(P){let S=P.texture,Q=n.get(P),ct=n.get(S);P.addEventListener("dispose",T);let mt=P.textures,ut=P.isWebGLCubeRenderTarget===!0,Xt=mt.length>1;if(Xt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,o.memory.textures++),ut){Q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[St]=[];for(let Ht=0;Ht<S.mipmaps.length;Ht++)Q.__webglFramebuffer[St][Ht]=i.createFramebuffer()}else Q.__webglFramebuffer[St]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let St=0;St<S.mipmaps.length;St++)Q.__webglFramebuffer[St]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let St=0,Ht=mt.length;St<Ht;St++){let ve=n.get(mt[St]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let St=0;St<mt.length;St++){let Ht=mt[St];Q.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[St]);let ve=r.convert(Ht.format,Ht.colorSpace),bt=r.convert(Ht.type),qt=_(Ht.internalFormat,ve,bt,Ht.colorSpace,P.isXRRenderTarget===!0),ee=ht(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,qt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Q.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),H(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),W(i.TEXTURE_CUBE_MAP,S);for(let St=0;St<6;St++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ht=0;Ht<S.mipmaps.length;Ht++)q(Q.__webglFramebuffer[St][Ht],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht);else q(Q.__webglFramebuffer[St],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let St=0,Ht=mt.length;St<Ht;St++){let ve=mt[St],bt=n.get(ve);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),W(i.TEXTURE_2D,ve),q(Q.__webglFramebuffer,P,ve,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(ve)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),W(St,S),S.mipmaps&&S.mipmaps.length>0)for(let Ht=0;Ht<S.mipmaps.length;Ht++)q(Q.__webglFramebuffer[Ht],P,S,i.COLOR_ATTACHMENT0,St,Ht);else q(Q.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,St,0);g(S)&&p(St),e.unbindTexture()}P.depthBuffer&&pt(P)}function ot(P){let S=P.textures;for(let Q=0,ct=S.length;Q<ct;Q++){let mt=S[Q];if(g(mt)){let ut=b(P),Xt=n.get(mt).__webglTexture;e.bindTexture(ut,Xt),p(ut),e.unbindTexture()}}}let dt=[],L=[];function Mt(P){if(P.samples>0){if(Tt(P)===!1){let S=P.textures,Q=P.width,ct=P.height,mt=i.COLOR_BUFFER_BIT,ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(P),St=S.length>1;if(St)for(let Ht=0;Ht<S.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ht=0;Ht<S.length;Ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let ve=n.get(S[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,Q,ct,0,0,Q,ct,mt,i.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(i.COLOR_ATTACHMENT0+Ht),P.depthBuffer&&P.resolveDepthBuffer===!1&&(dt.push(ut),L.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ht=0;Ht<S.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ht]);let ve=n.get(S[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,ve,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ht(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ft(P,S){let Q=P.colorSpace,ct=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==_o&&Q!==zs&&(Se.getTransfer(Q)===De?(ct!==Qn||mt!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=xt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Tt}function n_(i,t){function e(n,s=zs){let r,o=Se.getTransfer(s);if(n===gs)return i.UNSIGNED_BYTE;if(n===Pf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===If)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bp)return i.BYTE;if(n===Hp)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Rf)return i.INT;if(n===dr)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Gp)return i.ALPHA;if(n===Wp)return i.RGB;if(n===Qn)return i.RGBA;if(n===Xp)return i.LUMINANCE;if(n===qp)return i.LUMINANCE_ALPHA;if(n===eo)return i.DEPTH_COMPONENT;if(n===lo)return i.DEPTH_STENCIL;if(n===kf)return i.RED;if(n===Lf)return i.RED_INTEGER;if(n===$p)return i.RG;if(n===zf)return i.RG_INTEGER;if(n===Df)return i.RGBA_INTEGER;if(n===bl||n===Ml||n===wl||n===Sl)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===au||n===lu||n===cu||n===hu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uu||n===fu||n===du)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uu||n===fu)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===du)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pu||n===mu||n===gu||n===xu||n===yu||n===vu||n===_u||n===bu||n===Mu||n===wu||n===Su||n===Eu||n===Tu||n===Au)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_u)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Su)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Cu||n===Ru)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yp||n===Pu||n===Iu||n===ku)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yu=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i_={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Fs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new Zu,g=e.getContextAttributes(),p=null,b=null,_=[],v=[],C=new vt,E=null,T=new mn;T.viewport=new Be;let I=new mn;I.viewport=new Be;let w=[T,I],y=new Yu,M=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getTargetRaySpace()},this.getControllerGrip=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getGripSpace()},this.getHand=function(B){let N=_[B];return N===void 0&&(N=new ta,_[B]=N),N.getHandSpace()};function U(B){let N=v.indexOf(B.inputSource);if(N===-1)return;let q=_[N];q!==void 0&&(q.update(B.inputSource,B.frame,c||o),q.dispatchEvent({type:B.type,data:B.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let B=0;B<_.length;B++){let N=v[B];N!==null&&(v[B]=null,_[B].disconnect(N))}M=null,k=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let N={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,N),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let N=null,q=null,H=null;g.depth&&(H=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,N=g.stencil?lo:eo,q=g.stencil?ao:dr);let K={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Mn(f.textureWidth,f.textureHeight,{format:Qn,type:gs,depthTexture:new Fl(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(B){for(let N=0;N<B.removed.length;N++){let q=B.removed[N],H=v.indexOf(q);H>=0&&(v[H]=null,_[H].disconnect(q))}for(let N=0;N<B.added.length;N++){let q=B.added[N],H=v.indexOf(q);if(H===-1){for(let pt=0;pt<_.length;pt++)if(pt>=v.length){v.push(q),H=pt;break}else if(v[pt]===null){v[pt]=q,H=pt;break}if(H===-1)break}let K=_[H];K&&K.connect(q)}}let J=new F,et=new F;function Z(B,N,q){J.setFromMatrixPosition(N.matrixWorld),et.setFromMatrixPosition(q.matrixWorld);let H=J.distanceTo(et),K=N.projectionMatrix.elements,pt=q.projectionMatrix.elements,xt=K[14]/(K[10]-1),It=K[14]/(K[10]+1),ot=(K[9]+1)/K[5],dt=(K[9]-1)/K[5],L=(K[8]-1)/K[0],Mt=(pt[8]+1)/pt[0],ht=xt*L,Tt=xt*Mt,ft=H/(-L+Mt),Ft=ft*-L;if(N.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ft),B.translateZ(ft),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),K[10]===-1)B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Ct=xt+ft,P=It+ft,S=ht-Ft,Q=Tt+(H-Ft),ct=ot*It/P*Ct,mt=dt*It/P*Ct;B.projectionMatrix.makePerspective(S,Q,ct,mt,Ct,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function R(B,N){N===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(N.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let N=B.near,q=B.far;x.texture!==null&&(x.depthNear>0&&(N=x.depthNear),x.depthFar>0&&(q=x.depthFar)),y.near=I.near=T.near=N,y.far=I.far=T.far=q,(M!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,k=y.far),T.layers.mask=B.layers.mask|2,I.layers.mask=B.layers.mask|4,y.layers.mask=T.layers.mask|I.layers.mask;let H=B.parent,K=y.cameras;R(y,H);for(let pt=0;pt<K.length;pt++)R(K[pt],H);K.length===2?Z(y,T,I):y.projectionMatrix.copy(T.projectionMatrix),Y(B,y,H)};function Y(B,N,q){q===null?B.matrix.copy(N.matrixWorld):(B.matrix.copy(q.matrixWorld),B.matrix.invert(),B.matrix.multiply(N.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Cl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let O=null;function W(B,N){if(h=N.getViewerPose(c||o),m=N,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let H=!1;q.length!==y.cameras.length&&(y.cameras.length=0,H=!0);for(let pt=0;pt<q.length;pt++){let xt=q[pt],It=null;if(d!==null)It=d.getViewport(xt);else{let dt=u.getViewSubImage(f,xt);It=dt.viewport,pt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,f.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(b))}let ot=w[pt];ot===void 0&&(ot=new mn,ot.layers.enable(pt),ot.viewport=new Be,w[pt]=ot),ot.matrix.fromArray(xt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(xt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(It.x,It.y,It.width,It.height),pt===0&&(y.matrix.copy(ot.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),H===!0&&y.cameras.push(ot)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let pt=u.getDepthInformation(q[0]);pt&&pt.isValid&&pt.texture&&x.init(t,pt,s.renderState)}}for(let q=0;q<_.length;q++){let H=v[q],K=_[q];H!==null&&K!==void 0&&K.update(H,N,c||o)}O&&O(B,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),m=null}let lt=new tm;lt.setAnimationLoop(W),this.setAnimationLoop=function(B){O=B},this.dispose=function(){}}},lr=new ei,o_=new Ee;function a_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Qp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,lr.copy(v),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(lr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let C=_.program;n.updateUBOMapping(b,C);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),C=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=I.length;w<y;w++){let M=I[w];if(d(M,E,w,C)===!0){let k=M.__offset,U=Array.isArray(M.value)?M.value:[M.value],G=0;for(let V=0;V<U.length;V++){let J=U[V],et=x(J);typeof J=="number"||typeof J=="boolean"?(M.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,k+G,M.__data)):J.isMatrix3?(M.__data[0]=J.elements[0],M.__data[1]=J.elements[1],M.__data[2]=J.elements[2],M.__data[3]=0,M.__data[4]=J.elements[3],M.__data[5]=J.elements[4],M.__data[6]=J.elements[5],M.__data[7]=0,M.__data[8]=J.elements[6],M.__data[9]=J.elements[7],M.__data[10]=J.elements[8],M.__data[11]=0):(J.toArray(M.__data,G),G+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,v,C){let E=b.value,T=_+"_"+v;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let I=C[T];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[T]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(b){let _=b.uniforms,v=0,C=16;for(let T=0,I=_.length;T<I;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,M=w.length;y<M;y++){let k=w[y],U=Array.isArray(k.value)?k.value:[k.value];for(let G=0,V=U.length;G<V;G++){let J=U[G],et=x(J),Z=v%C,R=Z%et.boundary,Y=Z+R;v+=R,Y!==0&&C-Y<et.storage&&(v+=C-Y),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=et.storage}}}let E=v%C;return E>0&&(v+=C-E),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ol=class{constructor(t={}){let{canvas:e=dg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Us,this.toneMappingExposure=1;let v=this,C=!1,E=0,T=0,I=null,w=-1,y=null,M=new Be,k=new Be,U=null,G=new ie(0),V=0,J=e.width,et=e.height,Z=1,R=null,Y=null,O=new Be(0,0,J,et),W=new Be(0,0,J,et),lt=!1,B=new aa,N=!1,q=!1,H=new Ee,K=new Ee,pt=new F,xt=new Be,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function dt(){return I===null?Z:1}let L=n;function Mt(A,$){return e.getContext(A,$)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),L===null){let $="webgl2";if(L=Mt($,A),L===null)throw Mt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,Tt,ft,Ft,Ct,P,S,Q,ct,mt,ut,Xt,St,Ht,ve,bt,qt,ee,le,Gt,be,de,Pe,X;function kt(){ht=new S1(L),ht.init(),de=new n_(L,ht),Tt=new y1(L,ht,t,de),ft=new Qv(L,ht),Tt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Ft=new A1(L),Ct=new Bv,P=new e_(L,ht,ft,Ct,Tt,de,Ft),S=new _1(v),Q=new w1(v),ct=new zg(L),Pe=new g1(L,ct),mt=new E1(L,ct,Ft,Pe),ut=new R1(L,mt,ct,Ft),le=new C1(L,Tt,P),bt=new v1(Ct),Xt=new Ov(v,S,Q,ht,Tt,Pe,bt),St=new a_(v,Ct),Ht=new Vv,ve=new Yv(ht),ee=new m1(v,S,Q,ft,ut,d,l),qt=new Jv(v,ut,Tt),X=new l_(L,Ft,Tt,ft),Gt=new x1(L,ht,Ft),be=new T1(L,ht,Ft),Ft.programs=Xt.programs,v.capabilities=Tt,v.extensions=ht,v.properties=Ct,v.renderLists=Ht,v.shadowMap=qt,v.state=ft,v.info=Ft}kt();let at=new ju(v,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(J,et,!1))},this.getSize=function(A){return A.set(J,et)},this.setSize=function(A,$,st=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,et=$,e.width=Math.floor(A*Z),e.height=Math.floor($*Z),st===!0&&(e.style.width=A+"px",e.style.height=$+"px"),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(J*Z,et*Z).floor()},this.setDrawingBufferSize=function(A,$,st){J=A,et=$,Z=st,e.width=Math.floor(A*st),e.height=Math.floor($*st),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(O)},this.setViewport=function(A,$,st,rt){A.isVector4?O.set(A.x,A.y,A.z,A.w):O.set(A,$,st,rt),ft.viewport(M.copy(O).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(W)},this.setScissor=function(A,$,st,rt){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,$,st,rt),ft.scissor(k.copy(W).multiplyScalar(Z).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){ft.setScissorTest(lt=A)},this.setOpaqueSort=function(A){R=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(A=!0,$=!0,st=!0){let rt=0;if(A){let j=!1;if(I!==null){let At=I.texture.format;j=At===Df||At===zf||At===Lf}if(j){let At=I.texture.type,Vt=At===gs||At===dr||At===ra||At===ao||At===Pf||At===If,jt=ee.getClearColor(),Jt=ee.getClearAlpha(),ue=jt.r,ye=jt.g,Kt=jt.b;Vt?(m[0]=ue,m[1]=ye,m[2]=Kt,m[3]=Jt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=ue,x[1]=ye,x[2]=Kt,x[3]=Jt,L.clearBufferiv(L.COLOR,0,x))}else rt|=L.COLOR_BUFFER_BIT}$&&(rt|=L.DEPTH_BUFFER_BIT),st&&(rt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Ht.dispose(),ve.dispose(),Ct.dispose(),S.dispose(),Q.dispose(),ut.dispose(),Pe.dispose(),X.dispose(),Xt.dispose(),at.dispose(),at.removeEventListener("sessionstart",z),at.removeEventListener("sessionend",nt),gt.stop()};function yt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Ft.autoReset,$=qt.enabled,st=qt.autoUpdate,rt=qt.needsUpdate,j=qt.type;kt(),Ft.autoReset=A,qt.enabled=$,qt.autoUpdate=st,qt.needsUpdate=rt,qt.type=j}function zt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){let $=A.target;$.removeEventListener("dispose",pe),We($)}function We(A){_n(A),Ct.remove(A)}function _n(A){let $=Ct.get(A).programs;$!==void 0&&($.forEach(function(st){Xt.releaseProgram(st)}),A.isShaderMaterial&&Xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,st,rt,j,At){$===null&&($=It);let Vt=j.isMesh&&j.matrixWorld.determinant()<0,jt=pn(A,$,st,rt,j);ft.setMaterial(rt,Vt);let Jt=st.index,ue=1;if(rt.wireframe===!0){if(Jt=mt.getWireframeAttribute(st),Jt===void 0)return;ue=2}let ye=st.drawRange,Kt=st.attributes.position,Ae=ye.start*ue,qe=(ye.start+ye.count)*ue;At!==null&&(Ae=Math.max(Ae,At.start*ue),qe=Math.min(qe,(At.start+At.count)*ue)),Jt!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,Jt.count)):Kt!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,Kt.count));let $e=qe-Ae;if($e<0||$e===1/0)return;Pe.setup(j,rt,jt,st,Jt);let Bn,Le=Gt;if(Jt!==null&&(Bn=ct.get(Jt),Le=be,Le.setIndex(Bn)),j.isMesh)rt.wireframe===!0?(ft.setLineWidth(rt.wireframeLinewidth*dt()),Le.setMode(L.LINES)):Le.setMode(L.TRIANGLES);else if(j.isLine){let te=rt.linewidth;te===void 0&&(te=1),ft.setLineWidth(te*dt()),j.isLineSegments?Le.setMode(L.LINES):j.isLineLoop?Le.setMode(L.LINE_LOOP):Le.setMode(L.LINE_STRIP)}else j.isPoints?Le.setMode(L.POINTS):j.isSprite&&Le.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Le.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Le.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let te=j._multiDrawStarts,is=j._multiDrawCounts,ze=j._multiDrawCount,wi=Jt?ct.get(Jt).bytesPerElement:1,kr=Ct.get(rt).currentProgram.getUniforms();for(let Zn=0;Zn<ze;Zn++)kr.setValue(L,"_gl_DrawID",Zn),Le.render(te[Zn]/wi,is[Zn])}else if(j.isInstancedMesh)Le.renderInstances(Ae,$e,j.count);else if(st.isInstancedBufferGeometry){let te=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,is=Math.min(st.instanceCount,te);Le.renderInstances(Ae,$e,is)}else Le.render(Ae,$e)};function Ie(A,$,st){A.transparent===!0&&A.side===Ai&&A.forceSinglePass===!1?(A.side=Hn,A.needsUpdate=!0,Me(A,$,st),A.side=Ns,A.needsUpdate=!0,Me(A,$,st),A.side=Ai):Me(A,$,st)}this.compile=function(A,$,st=null){st===null&&(st=A),p=ve.get(st),p.init($),_.push(p),st.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),A!==st&&A.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let rt=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let At=j.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let jt=At[Vt];Ie(jt,st,j),rt.add(jt)}else Ie(At,st,j),rt.add(At)}),_.pop(),p=null,rt},this.compileAsync=function(A,$,st=null){let rt=this.compile(A,$,st);return new Promise(j=>{function At(){if(rt.forEach(function(Vt){Ct.get(Vt).currentProgram.isReady()&&rt.delete(Vt)}),rt.size===0){j(A);return}setTimeout(At,10)}ht.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let On=null;function Yn(A){On&&On(A)}function z(){gt.stop()}function nt(){gt.start()}let gt=new tm;gt.setAnimationLoop(Yn),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(A){On=A,at.setAnimationLoop(A),A===null?gt.stop():gt.start()},at.addEventListener("sessionstart",z),at.addEventListener("sessionend",nt),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,$,I),p=ve.get(A,_.length),p.init($),_.push(p),K.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(K),q=this.localClippingEnabled,N=bt.init(this.clippingPlanes,q),g=Ht.get(A,b.length),g.init(),b.push(g),at.enabled===!0&&at.isPresenting===!0){let At=v.xr.getDepthSensingMesh();At!==null&&Et(At,$,-1/0,v.sortObjects)}Et(A,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(R,Y),ot=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ot&&ee.addToRenderList(g,A),this.info.render.frame++,N===!0&&bt.beginShadows();let st=p.state.shadowsArray;qt.render(st,A,$),N===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,j=g.transmissive;if(p.setupLights(),$.isArrayCamera){let At=$.cameras;if(j.length>0)for(let Vt=0,jt=At.length;Vt<jt;Vt++){let Jt=At[Vt];Dt(rt,j,A,Jt)}ot&&ee.render(A);for(let Vt=0,jt=At.length;Vt<jt;Vt++){let Jt=At[Vt];_t(g,A,Jt,Jt.viewport)}}else j.length>0&&Dt(rt,j,A,$),ot&&ee.render(A),_t(g,A,$);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(v,A,$),Pe.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],N===!0&&bt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Et(A,$,st,rt){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||B.intersectsSprite(A)){rt&&xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let Vt=ut.update(A),jt=A.material;jt.visible&&g.push(A,Vt,jt,st,xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||B.intersectsObject(A))){let Vt=ut.update(A),jt=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xt.copy(A.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),xt.copy(Vt.boundingSphere.center)),xt.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(jt)){let Jt=Vt.groups;for(let ue=0,ye=Jt.length;ue<ye;ue++){let Kt=Jt[ue],Ae=jt[Kt.materialIndex];Ae&&Ae.visible&&g.push(A,Vt,Ae,st,xt.z,Kt)}}else jt.visible&&g.push(A,Vt,jt,st,xt.z,null)}}let At=A.children;for(let Vt=0,jt=At.length;Vt<jt;Vt++)Et(At[Vt],$,st,rt)}function _t(A,$,st,rt){let j=A.opaque,At=A.transmissive,Vt=A.transparent;p.setupLightsView(st),N===!0&&bt.setGlobalState(v.clippingPlanes,st),rt&&ft.viewport(M.copy(rt)),j.length>0&&Ot(j,$,st),At.length>0&&Ot(At,$,st),Vt.length>0&&Ot(Vt,$,st),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Dt(A,$,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new Mn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?si:gs,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let At=p.state.transmissionRenderTarget[rt.id],Vt=rt.viewport||M;At.setSize(Vt.z,Vt.w);let jt=v.getRenderTarget();v.setRenderTarget(At),v.getClearColor(G),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ot&&ee.render(st);let Jt=v.toneMapping;v.toneMapping=Us;let ue=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),N===!0&&bt.setGlobalState(v.clippingPlanes,rt),Ot(A,st,rt),P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Kt=0,Ae=$.length;Kt<Ae;Kt++){let qe=$[Kt],$e=qe.object,Bn=qe.geometry,Le=qe.material,te=qe.group;if(Le.side===Ai&&$e.layers.test(rt.layers)){let is=Le.side;Le.side=Hn,Le.needsUpdate=!0,Ut($e,st,rt,Bn,Le,te),Le.side=is,Le.needsUpdate=!0,ye=!0}}ye===!0&&(P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At))}v.setRenderTarget(jt),v.setClearColor(G,V),ue!==void 0&&(rt.viewport=ue),v.toneMapping=Jt}function Ot(A,$,st){let rt=$.isScene===!0?$.overrideMaterial:null;for(let j=0,At=A.length;j<At;j++){let Vt=A[j],jt=Vt.object,Jt=Vt.geometry,ue=rt===null?Vt.material:rt,ye=Vt.group;jt.layers.test(st.layers)&&Ut(jt,$,st,Jt,ue,ye)}}function Ut(A,$,st,rt,j,At){A.onBeforeRender(v,$,st,rt,j,At),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(v,$,st,rt,A,At),j.transparent===!0&&j.side===Ai&&j.forceSinglePass===!1?(j.side=Hn,j.needsUpdate=!0,v.renderBufferDirect(st,$,rt,j,A,At),j.side=Ns,j.needsUpdate=!0,v.renderBufferDirect(st,$,rt,j,A,At),j.side=Ai):v.renderBufferDirect(st,$,rt,j,A,At),A.onAfterRender(v,$,st,rt,j,At)}function Me(A,$,st){$.isScene!==!0&&($=It);let rt=Ct.get(A),j=p.state.lights,At=p.state.shadowsArray,Vt=j.state.version,jt=Xt.getParameters(A,j.state,At,$,st),Jt=Xt.getProgramCacheKey(jt),ue=rt.programs;rt.environment=A.isMeshStandardMaterial?$.environment:null,rt.fog=$.fog,rt.envMap=(A.isMeshStandardMaterial?Q:S).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,ue===void 0&&(A.addEventListener("dispose",pe),ue=new Map,rt.programs=ue);let ye=ue.get(Jt);if(ye!==void 0){if(rt.currentProgram===ye&&rt.lightsStateVersion===Vt)return en(A,jt),ye}else jt.uniforms=Xt.getUniforms(A),A.onBeforeCompile(jt,v),ye=Xt.acquireProgram(jt,Jt),ue.set(Jt,ye),rt.uniforms=jt.uniforms;let Kt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=bt.uniform),en(A,jt),rt.needsLights=ui(A),rt.lightsStateVersion=Vt,rt.needsLights&&(Kt.ambientLightColor.value=j.state.ambient,Kt.lightProbe.value=j.state.probe,Kt.directionalLights.value=j.state.directional,Kt.directionalLightShadows.value=j.state.directionalShadow,Kt.spotLights.value=j.state.spot,Kt.spotLightShadows.value=j.state.spotShadow,Kt.rectAreaLights.value=j.state.rectArea,Kt.ltc_1.value=j.state.rectAreaLTC1,Kt.ltc_2.value=j.state.rectAreaLTC2,Kt.pointLights.value=j.state.point,Kt.pointLightShadows.value=j.state.pointShadow,Kt.hemisphereLights.value=j.state.hemi,Kt.directionalShadowMap.value=j.state.directionalShadowMap,Kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Kt.spotShadowMap.value=j.state.spotShadowMap,Kt.spotLightMatrix.value=j.state.spotLightMatrix,Kt.spotLightMap.value=j.state.spotLightMap,Kt.pointShadowMap.value=j.state.pointShadowMap,Kt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=ye,rt.uniformsList=null,ye}function Xe(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=io.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function en(A,$){let st=Ct.get(A);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.batchingColor=$.batchingColor,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.instancingMorph=$.instancingMorph,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function pn(A,$,st,rt,j){$.isScene!==!0&&($=It),P.resetTextureUnits();let At=$.fog,Vt=rt.isMeshStandardMaterial?$.environment:null,jt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_o,Jt=(rt.isMeshStandardMaterial?Q:S).get(rt.envMap||Vt),ue=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ye=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Kt=!!st.morphAttributes.position,Ae=!!st.morphAttributes.normal,qe=!!st.morphAttributes.color,$e=Us;rt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($e=v.toneMapping);let Bn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Le=Bn!==void 0?Bn.length:0,te=Ct.get(rt),is=p.state.lights;if(N===!0&&(q===!0||A!==y)){let fi=A===y&&rt.id===w;bt.setState(rt,A,fi)}let ze=!1;rt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==is.state.version||te.outputColorSpace!==jt||j.isBatchedMesh&&te.batching===!1||!j.isBatchedMesh&&te.batching===!0||j.isBatchedMesh&&te.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&te.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&te.instancing===!1||!j.isInstancedMesh&&te.instancing===!0||j.isSkinnedMesh&&te.skinning===!1||!j.isSkinnedMesh&&te.skinning===!0||j.isInstancedMesh&&te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&te.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&te.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&te.instancingMorph===!1&&j.morphTexture!==null||te.envMap!==Jt||rt.fog===!0&&te.fog!==At||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==bt.numPlanes||te.numIntersection!==bt.numIntersection)||te.vertexAlphas!==ue||te.vertexTangents!==ye||te.morphTargets!==Kt||te.morphNormals!==Ae||te.morphColors!==qe||te.toneMapping!==$e||te.morphTargetsCount!==Le)&&(ze=!0):(ze=!0,te.__version=rt.version);let wi=te.currentProgram;ze===!0&&(wi=Me(rt,$,j));let kr=!1,Zn=!1,Bo=!1,Ye=wi.getUniforms(),Hi=te.uniforms;if(ft.useProgram(wi.program)&&(kr=!0,Zn=!0,Bo=!0),rt.id!==w&&(w=rt.id,Zn=!0),kr||y!==A){ft.buffers.depth.getReversed()?(H.copy(A.projectionMatrix),mg(H),gg(H),Ye.setValue(L,"projectionMatrix",H)):Ye.setValue(L,"projectionMatrix",A.projectionMatrix),Ye.setValue(L,"viewMatrix",A.matrixWorldInverse);let Ts=Ye.map.cameraPosition;Ts!==void 0&&Ts.setValue(L,pt.setFromMatrixPosition(A.matrixWorld)),Tt.logarithmicDepthBuffer&&Ye.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ye.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,Zn=!0,Bo=!0)}if(j.isSkinnedMesh){Ye.setOptional(L,j,"bindMatrix"),Ye.setOptional(L,j,"bindMatrixInverse");let fi=j.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),Ye.setValue(L,"boneTexture",fi.boneTexture,P))}j.isBatchedMesh&&(Ye.setOptional(L,j,"batchingTexture"),Ye.setValue(L,"batchingTexture",j._matricesTexture,P),Ye.setOptional(L,j,"batchingIdTexture"),Ye.setValue(L,"batchingIdTexture",j._indirectTexture,P),Ye.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Ye.setValue(L,"batchingColorTexture",j._colorsTexture,P));let Ho=st.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0)&&le.update(j,st,wi),(Zn||te.receiveShadow!==j.receiveShadow)&&(te.receiveShadow=j.receiveShadow,Ye.setValue(L,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Hi.envMap.value=Jt,Hi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&$.environment!==null&&(Hi.envMapIntensity.value=$.environmentIntensity),Zn&&(Ye.setValue(L,"toneMappingExposure",v.toneMappingExposure),te.needsLights&&Bi(Hi,Bo),At&&rt.fog===!0&&St.refreshFogUniforms(Hi,At),St.refreshMaterialUniforms(Hi,rt,Z,et,p.state.transmissionRenderTarget[A.id]),io.upload(L,Xe(te),Hi,P)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(io.upload(L,Xe(te),Hi,P),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ye.setValue(L,"center",j.center),Ye.setValue(L,"modelViewMatrix",j.modelViewMatrix),Ye.setValue(L,"normalMatrix",j.normalMatrix),Ye.setValue(L,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let fi=rt.uniformsGroups;for(let Ts=0,As=fi.length;Ts<As;Ts++){let Sd=fi[Ts];X.update(Sd,wi),X.bind(Sd,wi)}}return wi}function Bi(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function ui(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,$,st){Ct.get(A.texture).__webglTexture=$,Ct.get(A.depthTexture).__webglTexture=st;let rt=Ct.get(A);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){let st=Ct.get(A);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,st=0){I=A,E=$,T=st;let rt=!0,j=null,At=!1,Vt=!1;if(A){let Jt=Ct.get(A);if(Jt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(L.FRAMEBUFFER,null),rt=!1;else if(Jt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Jt.__hasExternalTextures)P.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(Jt.__boundDepthTexture!==Kt){if(Kt!==null&&Ct.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let ue=A.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(Vt=!0);let ye=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ye[$])?j=ye[$][st]:j=ye[$],At=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?j=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(ye)?j=ye[st]:j=ye,M.copy(A.viewport),k.copy(A.scissor),U=A.scissorTest}else M.copy(O).multiplyScalar(Z).floor(),k.copy(W).multiplyScalar(Z).floor(),U=lt;if(ft.bindFramebuffer(L.FRAMEBUFFER,j)&&rt&&ft.drawBuffers(A,j),ft.viewport(M),ft.scissor(k),ft.setScissorTest(U),At){let Jt=Ct.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,Jt.__webglTexture,st)}else if(Vt){let Jt=Ct.get(A.texture),ue=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,st||0,ue)}w=-1},this.readRenderTargetPixels=function(A,$,st,rt,j,At,Vt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){ft.bindFramebuffer(L.FRAMEBUFFER,jt);try{let Jt=A.texture,ue=Jt.format,ye=Jt.type;if(!Tt.textureFormatReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-rt&&st>=0&&st<=A.height-j&&L.readPixels($,st,rt,j,de.convert(ue),de.convert(ye),At)}finally{let Jt=I!==null?Ct.get(I).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,$,st,rt,j,At,Vt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){let Jt=A.texture,ue=Jt.format,ye=Jt.type;if(!Tt.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-rt&&st>=0&&st<=A.height-j){ft.bindFramebuffer(L.FRAMEBUFFER,jt);let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,At.byteLength,L.STREAM_READ),L.readPixels($,st,rt,j,de.convert(ue),de.convert(ye),0);let Ae=I!==null?Ct.get(I).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Ae);let qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pg(L,qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,At),L.deleteBuffer(Kt),L.deleteSync(qe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,st=0){A.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);let rt=Math.pow(2,-st),j=Math.floor(A.image.width*rt),At=Math.floor(A.image.height*rt),Vt=$!==null?$.x:0,jt=$!==null?$.y:0;P.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,st,0,0,Vt,jt,j,At),ft.unbindTexture()},this.copyTextureToTexture=function(A,$,st=null,rt=null,j=0){A.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,A=arguments[1],$=arguments[2],j=arguments[3]||0,st=null);let At,Vt,jt,Jt,ue,ye,Kt,Ae,qe,$e=A.isCompressedTexture?A.mipmaps[j]:A.image;st!==null?(At=st.max.x-st.min.x,Vt=st.max.y-st.min.y,jt=st.isBox3?st.max.z-st.min.z:1,Jt=st.min.x,ue=st.min.y,ye=st.isBox3?st.min.z:0):(At=$e.width,Vt=$e.height,jt=$e.depth||1,Jt=0,ue=0,ye=0),rt!==null?(Kt=rt.x,Ae=rt.y,qe=rt.z):(Kt=0,Ae=0,qe=0);let Bn=de.convert($.format),Le=de.convert($.type),te;$.isData3DTexture?(P.setTexture3D($,0),te=L.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),te=L.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let is=L.getParameter(L.UNPACK_ROW_LENGTH),ze=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),kr=L.getParameter(L.UNPACK_SKIP_ROWS),Zn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,$e.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ye);let Bo=A.isDataArrayTexture||A.isData3DTexture,Ye=$.isDataArrayTexture||$.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Hi=Ct.get(A),Ho=Ct.get($),fi=Ct.get(Hi.__renderTarget),Ts=Ct.get(Ho.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,fi.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ts.__webglFramebuffer);for(let As=0;As<jt;As++)Bo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,j,ye+As),A.isDepthTexture?(Ye&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get($).__webglTexture,j,qe+As),L.blitFramebuffer(Jt,ue,At,Vt,Kt,Ae,At,Vt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ye?L.copyTexSubImage3D(te,j,Kt,Ae,qe+As,Jt,ue,At,Vt):L.copyTexSubImage2D(te,j,Kt,Ae,qe+As,Jt,ue,At,Vt);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ye?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(te,j,Kt,Ae,qe,At,Vt,jt,Bn,Le,$e.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(te,j,Kt,Ae,qe,At,Vt,jt,Bn,$e.data):L.texSubImage3D(te,j,Kt,Ae,qe,At,Vt,jt,Bn,Le,$e):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,j,Kt,Ae,At,Vt,Bn,Le,$e.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,j,Kt,Ae,$e.width,$e.height,Bn,$e.data):L.texSubImage2D(L.TEXTURE_2D,j,Kt,Ae,At,Vt,Bn,Le,$e);L.pixelStorei(L.UNPACK_ROW_LENGTH,is),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ze),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,kr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zn),j===0&&$.generateMipmaps&&L.generateMipmap(te),ft.unbindTexture()},this.copyTextureToTexture3D=function(A,$,st=null,rt=null,j=0){return A.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,A=arguments[2],$=arguments[3],j=arguments[4]||0),Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,st,rt,j)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){E=0,T=0,I=null,ft.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}},Bl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ju=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new F,Hl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bs=class extends ys{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$r,qo=new F,Yr=new F,Zr=new F,jr=new vt,$o=new vt,rm=new Ee,ul=new F,Yo=new F,fl=new F,wp=new vt,Gh=new vt,Sp=new vt,pr=class extends gn{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ju(e,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new Hl(n,3,0,!1)),$r.setAttribute("uv",new Hl(n,2,3,!1))}this.geometry=$r,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),rm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;dl(ul.set(-.5,-.5,0),Zr,o,Yr,s,r),dl(Yo.set(.5,-.5,0),Zr,o,Yr,s,r),dl(fl.set(.5,.5,0),Zr,o,Yr,s,r),wp.set(0,0),Gh.set(1,0),Sp.set(1,1);let a=t.ray.intersectTriangle(ul,Yo,fl,!1,qo);if(a===null&&(dl(Yo.set(-.5,.5,0),Zr,o,Yr,s,r),Gh.set(0,1),a=t.ray.intersectTriangle(ul,fl,Yo,!1,qo),a===null))return;let l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:Ds.getInterpolation(qo,ul,Yo,fl,wp,Gh,Sp,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function dl(i,t,e,n,s,r){jr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($o.x=r*jr.x-s*jr.y,$o.y=s*jr.x+r*jr.y):$o.copy(jr),i.copy(t),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(rm)}var la=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ti,h=ti,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new Ee,Ep=new Ee,pl=[],Tp=new xs,c_=new Ee,Zo=new xe,jo=new Os,Gl=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),Tp.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Tp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),jo.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),t.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Ep.multiplyMatrices(n,Jr),Zo.matrixWorld=Ep,Zo.raycast(t,pl);for(let o=0,a=pl.length;o<a;o++){let l=pl[o];l.instanceId=r,l.object=this,e.push(l)}pl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,kf,Wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends ys{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new Ee,Ku=new Il,ml=new Os,gl=new F,Wl=class extends gn{constructor(t=new Ke,e=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Ap.copy(s).invert(),Ku.copy(t.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);gl.fromBufferAttribute(u,g),Cp(gl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)gl.fromBufferAttribute(u,m),Cp(gl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(i,t,e,n,s,r,o){let a=Ku.distanceSqToPoint(i);if(a<e){let l=new F;Ku.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yi=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,l=new Ee;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(kn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(kn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ha=class extends pi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qu=class extends ha{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xl=new F,Wh=new Nf,Xh=new Nf,qh=new Nf,tf=class extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xl.subVectors(s[0],s[1]).add(s[0]),c=xl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Xh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),qh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),qh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Wh.calc(l),Xh.calc(l),qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h_(i,t){let e=1-i;return e*e*t}function u_(i,t){return 2*(1-i)*i*t}function f_(i,t){return i*i*t}function ea(i,t,e,n){return h_(i,t)+u_(i,e)+f_(i,n)}function d_(i,t){let e=1-i;return e*e*e*t}function p_(i,t){let e=1-i;return 3*e*e*i*t}function m_(i,t){return 3*(1-i)*i*i*t}function g_(i,t){return i*i*i*t}function na(i,t,e,n,s){return d_(i,t)+p_(i,e)+m_(i,n)+g_(i,s)}var Xl=class extends pi{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ef=class extends pi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y),na(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends pi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nf=class extends pi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends pi{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sf=class extends pi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y),ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Rp(a,l.x,c.x,h.x,u.x),Rp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:Qu,CatmullRomCurve3:tf,CubicBezierCurve:Xl,CubicBezierCurve3:ef,EllipseCurve:ha,LineCurve:ql,LineCurve3:nf,QuadraticBezierCurve:$l,QuadraticBezierCurve3:sf,SplineCurve:Yl}),of=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rf[s.type]().fromJSON(s))}return this}},Zl=class extends of{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ql(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $l(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xl(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ha(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var po=class i extends Ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ci=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function b(){let v=new F,C=new F,E=0,T=(e-t)/n;for(let I=0;I<=r;I++){let w=[],y=I/r,M=y*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,G=U*l+a,V=Math.sin(G),J=Math.cos(G);C.x=M*V,C.y=-y*n+g,C.z=M*J,u.push(C.x,C.y,C.z),v.set(V,T,J).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-y),w.push(m++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let y=x[w][I],M=x[w+1][I],k=x[w+1][I+1],U=x[w][I+1];(t>0||w!==0)&&(h.push(y,M,U),E+=3),(e>0||w!==r-1)&&(h.push(M,k,U),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let C=m,E=new vt,T=new F,I=0,w=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;let M=m;for(let k=0;k<=s;k++){let G=k/s*l+a,V=Math.cos(G),J=Math.sin(G);T.x=w*J,T.y=g*y,T.z=w*V,u.push(T.x,T.y,T.z),f.push(0,y,0),E.x=V*.5+.5,E.y=J*.5*y+.5,d.push(E.x,E.y),m++}for(let k=0;k<s;k++){let U=C+k,G=M+k;v===!0?h.push(G,G+1,U):h.push(G+1,G,U),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jl=class i extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},af=class i extends Ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new F,v=new F,C=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],C),l(_,v,C,b)}function l(b,_,v,C){let E=C+1,T=[];for(let I=0;I<=E;I++){T[I]=[];let w=b.clone().lerp(v,I/E),y=_.clone().lerp(v,I/E),M=E-I;for(let k=0;k<=M;k++)k===0&&I===E?T[I][k]=w:T[I][k]=w.clone().lerp(y,k/M)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){let y=Math.floor(w/2);w%2===0?(f(T[I][y+1]),f(T[I+1][y]),f(T[I][y])):(f(T[I][y+1]),f(T[I+1][y+1]),f(T[I+1][y]))}}function c(b){let _=new F;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new F;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=g(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;o.push(v,1-C)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],C=o[b+4],E=Math.max(_,v,C),T=Math.min(_,v,C);E>.9&&T<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let b=new F,_=new F,v=new F,C=new F,E=new vt,T=new vt,I=new vt;for(let w=0,y=0;w<r.length;w+=9,y+=6){b.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),C.copy(b).add(_).add(v).divideScalar(3);let M=g(C);x(E,y+0,b,M),x(T,y+2,_,M),x(I,y+4,v,M)}}function x(b,_,v,C){C<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ua=class extends Zl{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zl().fromJSON(s))}return this}},x_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=om(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=M_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return fa(r,o,e,a,l,d,0),o}};function om(i,t,e,n,s){let r,o;if(s===L_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Pp(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Pp(r,i[r],i[r+1],o);return o&&ac(o,o.next)&&(pa(o),o=o.next),o}function mr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ac(e,e.next)||nn(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?v_(i,n,s,r):y_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),pa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=__(mr(i),t,e),fa(i,t,e,n,s,r,2)):o===2&&b_(i,t,e,n,s,r):fa(mr(i),t,e,n,s,r,1);break}}}function y_(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Qr(s,a,r,l,o,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=lf(d,m,t,e,n),b=lf(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Qr(a,h,l,u,c,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qr(a,h,l,u,c,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Qr(a,h,l,u,c,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qr(a,h,l,u,c,f,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function __(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ac(s,r)&&am(s,n,n.next,r)&&da(s,r)&&da(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),pa(n),pa(n.next),n=i=r),n=n.next}while(n!==i);return mr(n)}function b_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P_(o,a)){let l=lm(o,a);o=mr(o,o.next),l=mr(l,l.next),fa(o,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function M_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=om(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(R_(c));for(s.sort(w_),r=0;r<s.length;r++)e=S_(s[r],e);return e}function w_(i,t){return i.x-t.x}function S_(i,t){let e=E_(i,t);if(!e)return t;let n=lm(e,i);return mr(n,n.next),mr(e,e.next)}function E_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Qr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),da(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&T_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function T_(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function A_(i,t,e,n){let s=i;do s.z===0&&(s.z=lf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C_(s)}function C_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function lf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function R_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function P_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I_(i,t)&&(da(i,t)&&da(t,i)&&k_(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||ac(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ac(i,t){return i.x===t.x&&i.y===t.y}function am(i,t,e,n){let s=vl(nn(i,t,e)),r=vl(nn(i,t,n)),o=vl(nn(e,n,i)),a=vl(nn(e,n,t));return!!(s!==r&&o!==a||s===0&&yl(i,e,t)||r===0&&yl(i,n,t)||o===0&&yl(e,i,n)||a===0&&yl(e,t,n))}function yl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vl(i){return i>0?1:i<0?-1:0}function I_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&am(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function da(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function k_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lm(i,t){let e=new cf(i.i,i.x,i.y),n=new cf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pp(i,t,e,n){let s=new cf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cf(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ia=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ip(t),kp(n,t);let o=t.length;e.forEach(Ip);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kp(n,e[l]);let a=x_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ip(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jl=class i extends Ke{constructor(t=new ua([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:z_,_,v=!1,C,E,T,I;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),E=new F,T=new F,I=new F),f||(g=0,d=0,m=0,x=0);let w=a.extractPoints(c),y=w.shape,M=w.holes;if(!ia.isClockWise(y)){y=y.reverse();for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];ia.isClockWise(L)&&(M[ot]=L.reverse())}}let U=ia.triangulateShape(y,M),G=y;for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];y=y.concat(L)}function V(ot,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(dt,L)}let J=y.length,et=U.length;function Z(ot,dt,L){let Mt,ht,Tt,ft=ot.x-dt.x,Ft=ot.y-dt.y,Ct=L.x-ot.x,P=L.y-ot.y,S=ft*ft+Ft*Ft,Q=ft*P-Ft*Ct;if(Math.abs(Q)>Number.EPSILON){let ct=Math.sqrt(S),mt=Math.sqrt(Ct*Ct+P*P),ut=dt.x-Ft/ct,Xt=dt.y+ft/ct,St=L.x-P/mt,Ht=L.y+Ct/mt,ve=((St-ut)*P-(Ht-Xt)*Ct)/(ft*P-Ft*Ct);Mt=ut+ft*ve-ot.x,ht=Xt+Ft*ve-ot.y;let bt=Mt*Mt+ht*ht;if(bt<=2)return new vt(Mt,ht);Tt=Math.sqrt(bt/2)}else{let ct=!1;ft>Number.EPSILON?Ct>Number.EPSILON&&(ct=!0):ft<-Number.EPSILON?Ct<-Number.EPSILON&&(ct=!0):Math.sign(Ft)===Math.sign(P)&&(ct=!0),ct?(Mt=-Ft,ht=ft,Tt=Math.sqrt(S)):(Mt=ft,ht=Ft,Tt=Math.sqrt(S/2))}return new vt(Mt/Tt,ht/Tt)}let R=[];for(let ot=0,dt=G.length,L=dt-1,Mt=ot+1;ot<dt;ot++,L++,Mt++)L===dt&&(L=0),Mt===dt&&(Mt=0),R[ot]=Z(G[ot],G[L],G[Mt]);let Y=[],O,W=R.concat();for(let ot=0,dt=M.length;ot<dt;ot++){let L=M[ot];O=[];for(let Mt=0,ht=L.length,Tt=ht-1,ft=Mt+1;Mt<ht;Mt++,Tt++,ft++)Tt===ht&&(Tt=0),ft===ht&&(ft=0),O[Mt]=Z(L[Mt],L[Tt],L[ft]);Y.push(O),W=W.concat(O)}for(let ot=0;ot<g;ot++){let dt=ot/g,L=d*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+x;for(let ht=0,Tt=G.length;ht<Tt;ht++){let ft=V(G[ht],R[ht],Mt);H(ft.x,ft.y,-L)}for(let ht=0,Tt=M.length;ht<Tt;ht++){let ft=M[ht];O=Y[ht];for(let Ft=0,Ct=ft.length;Ft<Ct;Ft++){let P=V(ft[Ft],O[Ft],Mt);H(P.x,P.y,-L)}}}let lt=m+x;for(let ot=0;ot<J;ot++){let dt=f?V(y[ot],W[ot],lt):y[ot];v?(T.copy(C.normals[0]).multiplyScalar(dt.x),E.copy(C.binormals[0]).multiplyScalar(dt.y),I.copy(_[0]).add(T).add(E),H(I.x,I.y,I.z)):H(dt.x,dt.y,0)}for(let ot=1;ot<=h;ot++)for(let dt=0;dt<J;dt++){let L=f?V(y[dt],W[dt],lt):y[dt];v?(T.copy(C.normals[ot]).multiplyScalar(L.x),E.copy(C.binormals[ot]).multiplyScalar(L.y),I.copy(_[ot]).add(T).add(E),H(I.x,I.y,I.z)):H(L.x,L.y,u/h*ot)}for(let ot=g-1;ot>=0;ot--){let dt=ot/g,L=d*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+x;for(let ht=0,Tt=G.length;ht<Tt;ht++){let ft=V(G[ht],R[ht],Mt);H(ft.x,ft.y,u+L)}for(let ht=0,Tt=M.length;ht<Tt;ht++){let ft=M[ht];O=Y[ht];for(let Ft=0,Ct=ft.length;Ft<Ct;Ft++){let P=V(ft[Ft],O[Ft],Mt);v?H(P.x,P.y+_[h-1].y,_[h-1].x+L):H(P.x,P.y,u+L)}}}B(),N();function B(){let ot=s.length/3;if(f){let dt=0,L=J*dt;for(let Mt=0;Mt<et;Mt++){let ht=U[Mt];K(ht[2]+L,ht[1]+L,ht[0]+L)}dt=h+g*2,L=J*dt;for(let Mt=0;Mt<et;Mt++){let ht=U[Mt];K(ht[0]+L,ht[1]+L,ht[2]+L)}}else{for(let dt=0;dt<et;dt++){let L=U[dt];K(L[2],L[1],L[0])}for(let dt=0;dt<et;dt++){let L=U[dt];K(L[0]+J*h,L[1]+J*h,L[2]+J*h)}}n.addGroup(ot,s.length/3-ot,0)}function N(){let ot=s.length/3,dt=0;q(G,dt),dt+=G.length;for(let L=0,Mt=M.length;L<Mt;L++){let ht=M[L];q(ht,dt),dt+=ht.length}n.addGroup(ot,s.length/3-ot,1)}function q(ot,dt){let L=ot.length;for(;--L>=0;){let Mt=L,ht=L-1;ht<0&&(ht=ot.length-1);for(let Tt=0,ft=h+g*2;Tt<ft;Tt++){let Ft=J*Tt,Ct=J*(Tt+1),P=dt+Mt+Ft,S=dt+ht+Ft,Q=dt+ht+Ct,ct=dt+Mt+Ct;pt(P,S,Q,ct)}}}function H(ot,dt,L){l.push(ot),l.push(dt),l.push(L)}function K(ot,dt,L){xt(ot),xt(dt),xt(L);let Mt=s.length/3,ht=b.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);It(ht[0]),It(ht[1]),It(ht[2])}function pt(ot,dt,L,Mt){xt(ot),xt(dt),xt(Mt),xt(dt),xt(L),xt(Mt);let ht=s.length/3,Tt=b.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);It(Tt[0]),It(Tt[1]),It(Tt[3]),It(Tt[1]),It(Tt[2]),It(Tt[3])}function xt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function It(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rf[s.type]().fromJSON(s)),new i(n,t.options)}},z_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-m),new vt(x,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-m),new vt(g,1-p)]}};function D_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kl=class i extends af{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hs=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let _=h[p][b+1],v=h[p][b],C=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||l<Math.PI)&&d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ql=class i extends Ke{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new F,f=new F,d=new F,m=new F,x=new F,g=new F,p=new F;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;b(v,r,o,t,d),b(v+.01,r,o,t,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let C=0;C<=s;++C){let E=C/s*Math.PI*2,T=-e*Math.cos(E),I=e*Math.sin(E);u.x=d.x+(T*p.x+I*x.x),u.y=d.y+(T*p.y+I*x.y),u.z=d.z+(T*p.z+I*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(C/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let C=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),T=(s+1)*_+v,I=(s+1)*(_-1)+v;a.push(C,E,I),a.push(E,T,I)}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2));function b(_,v,C,E,T){let I=Math.cos(_),w=Math.sin(_),y=C/v*_,M=Math.cos(y);T.x=E*(2+M)*.5*I,T.y=E*(2+M)*w*.5,T.z=E*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var tc=class extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ii=class extends ys{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zp,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _l(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function U_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var go=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hf=class extends go{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:r=t,a=2*e-n;break;case Pd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:o=t,l=2*n-e;break;case Pd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[c+C]+_*o[l+C]+v*o[u+C];return r}},uf=class extends go{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ff=class extends go{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_l(e,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_l(t.times,Array),values:_l(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ff(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tl:e=this.InterpolantFactoryMethodDiscrete;break;case Lu:e=this.InterpolantFactoryMethodLinear;break;case ph:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return Lu;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&U_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ph,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Lu;var gr=class extends Ri{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Tl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends Ri{};df.prototype.ValueTypeName="color";var pf=class extends Ri{};pf.prototype.ValueTypeName="number";var mf=class extends go{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ec=class extends Ri{InterpolantFactoryMethodLinear(t){return new mf(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Ri{constructor(t,e,n){super(t,e,n)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Tl;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends Ri{};gf.prototype.ValueTypeName="vector";var xf=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},N_=new xf,yf=class{constructor(t){this.manager=t!==void 0?t:N_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yf.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yo=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$h=new Ee,Lp=new F,zp=new F,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lp),zp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zp),e.updateMatrixWorld(),$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vf=class extends ma{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Cl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},nc=class extends xo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Dp=new Ee,Jo=new F,Yh=new F,_f=class extends ma{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jo),Yh.copy(n.position),Yh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yh),n.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp)}},ga=class extends xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bf=class extends ma{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Up(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Up();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Up(){return performance.now()}var Ff="\\[\\]\\.:\\/",F_=new RegExp("["+Ff+"]","g"),Of="[^"+Ff+"]",O_="[^"+Ff.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",Of),H_=/(WCOD+)?/.source.replace("WCOD",O_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Of),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Of),W_=new RegExp("^"+B_+H_+V_+G_+"$"),X_=["material","materials","bones","map"],Mf=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(t){let e=W_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Mf;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},q_=new uo(-1,1,1,-1,0,1),Bf=class extends Ke{constructor(){super(),this.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ce([0,2,0,0,2,0],2))}},$_=new Bf,Gs=class{constructor(t){this._mesh=new xe($_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,q_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mo=class extends ri{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vs.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Gs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ya=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},cc=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mo(lc),this.copyPass.material.blending=Xi,this.clock=new ic}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ya!==void 0&&(o instanceof ya?n=!0:o instanceof cc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uc=class extends ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var hm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wo=class i extends ri{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,o,{type:si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Mn(r,o,{type:si});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Mn(r,o,{type:si});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=hm;this.highPassUniforms=Vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new vt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=lc;this.copyUniforms=Vs.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new ni,this.fsQuad=new Gs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};wo.BlurDirectionX=new vt(1,0);wo.BlurDirectionY=new vt(0,1);var um={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends ri{constructor(){super();let t=um;this.uniforms=Vs.clone(t.uniforms),this.material=new tc({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Af?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ve=(i,t,e,n,s,r,o={})=>({n:i,$:t,w:e,l:n,r:s,f:r,...o}),he={duck:Ve("Rubber duck",8,.3,.6,.17,0),chicken:Ve("Rubber chicken",10,.3,1.2,.2,0),celery:Ve("Prize celery",6,.3,.7,.2,0,{s:"throwp"}),glove:Ve("Lucky glove",9,.2,.4,.17,0,{s:"throwp"}),whistle:Ve("Slide whistle",15,.3,1.2,.2,.2,{s:"bell"}),plunger:Ve("Plunger",7,.4,.8,.2,0,{s:"boing"}),bucket:Ve("Bucket",8,.7,1.3,.2,0),pan:Ve("Frying pan",12,.8,1.7,.22,0),coconut:Ve("Coconut halves",12,.4,.9,.17,.2,{s:"clack"}),shoes:Ve("Stage shoes",18,.6,.8,.2,0,{s:"thud"}),bell:Ve("Desk bell",24,.5,1.5,.15,.2),horn:Ve("Clown horn",20,.5,1.2,.18,.3),teapot:Ve("Teapot",36,.4,1.1,.2,1.2,{s:"glass"}),candle:Ve("Candlestick",38,.5,1.2,.17,.1,{s:"bell"}),globe:Ve("Snow globe",52,.5,1,.15,1.6,{s:"glass"}),melon:Ve("Prize melon",26,1.1,.8,.24,1.2),trombone:Ve("Trombone",60,.9,1.4,.3,.5),trophy:Ve("Puppetry trophy",85,.9,1.4,.22,.3,{s:"pan"}),clock:Ve("Mantel clock",95,1,1.2,.24,.9,{s:"bell"}),mic:Ve("Stage microphone",90,.8,1,.2,.6,{s:"clack"}),vase:Ve("Fancy vase",125,.7,1.2,.21,2,{s:"glass"}),drum:Ve("Big drum",70,1.3,1.7,.28,.4,{big:1}),radio:Ve("Old radio",100,1.4,1.1,.26,.9,{big:1}),recorder:Ve("Tape recorder",150,1.9,1.2,.32,.9,{big:1,s:"projector"}),bust:Ve("Marble bust",135,1.8,1.2,.24,1.3,{big:1,s:"thud"}),projector:Ve("Film projector",185,2.2,1.4,.36,.9,{big:1}),crown:Ve("Golden crown",280,.8,1.3,.18,.1,{s:"bell"})},sn={popgun:{n:"Cork gun",d:"Knocks him silly for a few seconds",$:35,per:2},music:{n:"Music box",d:"Sends him to sleep if he hears it",$:40,per:1},marbles:{n:"Bag of marbles",d:"Whoever steps on them falls over",$:25,per:1},monkey:{n:"Wind-up monkey",d:"Makes a racket somewhere you aren\u2019t",$:20,per:1},glue:{n:"Glue pot",d:"Sticks a missing part back on",$:30,per:1}},Gn={string:{n:"Stronger string",d:"Hang on longer and swing further",$:60},trolley:{n:"Oiled trolley",d:"Ride faster, squeak less",$:55},felt:{n:"Felt shoes",d:"He hears your steps from less far",$:85},sack:{n:"Bigger sack",d:"Two more things per trip",$:80},lamp:{n:"Brighter lamp",d:"See further in the dark",$:45},legs:{n:"Springy legs",d:"Run for longer",$:70},ears:{n:"Ear trumpet",d:"Hear further when you listen",$:50}},mi={shelf:[1.78,.56,2.35,[[-.4,2.36,0],[.45,2.36,0]]],cab:[1.3,.68,1.95,[[0,1.98,0]]],chest:[1.2,.75,.7],ward:[1.45,.95,2.45],locker:[1.35,.88,2.42],bed:[2.12,1.38,.72,[[.1,.75,0]],.36],sofa:[1.95,.92,.72,[[.1,.58,.08]]],armchair:[1,.92,.72,[[0,.58,.08]]],desk:[1.7,.75,.8,[[.15,.81,.1]]],dresser:[1.38,.6,1,[[-.3,1,0],[.35,1,0]]],clock:[.72,.52,2.3],stove:[1.16,.78,.97],sink:[1.64,.7,.93,[[-.1,.95,.12]]],fridge:[.88,.8,1.8,[[0,1.8,0]]],tub:[2,.9,.65],toilet:[.52,.72,.8],basin:[.7,.58,.85],piano:[1.6,.75,1.27,[[-.3,1.28,-.14]]],fire:[1.82,.72,1.46,[[0,1.47,.05]]],crates:[.95,.9,1.27,[[0,1.28,0]]],barrel:[.72,.72,.93,[[0,.93,0]]],boxes:[1.2,.62,.85],bench:[1.95,.92,.92,[[-.35,.92,.16],[.72,.92,.12]],.68],radiator:[1.25,.22,.72],plant:[.6,.6,.9],conveyor:[3.25,.95,.88,[[.4,.87,0],[-.92,.87,0]]],machine:[1.45,.95,1.95],boiler:[1.35,1,2.1],drums:[1.15,.62,1.75,[[0,1.78,0]]],spools:[1.55,.5,1.7],vanity:[1.55,.62,.82,[[.05,.82,.12]]],rail:[1.95,.62,1.75,[],.95],spotlight:[.75,.75,1.9],mannequin:[.6,.6,1.7],flats:[2.05,.65,1.9],ladder:[.55,.55,2],rack:[2.5,.3,0],table:[1.75,1.2,.9,[[.55,.9,0],[-.55,.9,.25]],.74],dining:[3.25,1.25,.88,[[1.2,.89,0],[-1.2,.89,.2],[.2,.89,-.2]],.72],toypile:[1.5,1.5,.5],horse:[.5,1.5,1.05],pillar:[.42,.42,5.4],crate:[.66,.66,.62,[[0,.63,0]]],chair:[.5,.52,.5,[[0,.54,0]]],seats:[1.95,.7,.9,[[-.6,.5,.1]]],stage:[6,2.6,.28],pedestal:[.68,.68,.91,[[0,.91,0]]],vitrine:[1.58,.78,1.18,[[-.35,1.19,0],[.4,1.19,0]]],armor:[.8,.74,2.2],column:[.64,.64,5.4],reception:[2.76,.92,1.1,[[.95,1.11,.05],[-.98,1.11,.05]]]};for(let i of["shelf2","shelf3","shelf4"])mi[i]=mi.shelf;var fm=i=>i.startsWith("shelf"),Wt=(i,t,e,n,s,r="")=>({w:i,f:t,c:e,fc:n,a:s.split(" "),m:r.split(" ").filter(Boolean)}),gi=[{key:"house",layout:"dine",home:"hall",name:"The house",door:"door_house",trim:"pine",lamp:"lamp",big:"ballroom",rooms:{parlour:Wt(14,2,10238516,11041880,"shelf shelf2 sofa armchair piano fire clock plant","table armchair"),bedroom:Wt(13,19,4679326,5992340,"bed bed ward dresser chest armchair radiator"),kitchen:Wt(16,18,10467492,14209732,"stove sink fridge cab cab barrel","table table"),bathroom:Wt(16,18,8827832,13949142,"tub toilet basin ward radiator cab"),study:Wt(14,19,6637168,7166538,"desk shelf shelf2 clock armchair chest","desk"),nursery:Wt(15,2,12153468,11569762,"bed dresser shelf4 chest ward rack","horse toypile"),pantry:Wt(17,2,10127957,9400400,"barrel crates shelf2 cab boxes","crates"),hall:Wt(13,19,9067062,8010292,"ward clock rack chest radiator plant"),attic:Wt(17,2,9140838,8413768,"crates boxes chest rack barrel ward","crates pillar horse"),laundry:Wt(16,20,12169356,10130826,"sink cab rail barrel boxes radiator","table"),"sewing room":Wt(15,2,8359762,10517077,"bench spools rail dresser mannequin shelf3","mannequin table"),ballroom:Wt(14,2,3104600,12093276,"fire sofa sofa clock piano shelf plant"),gallery:Wt(14,19,3099243,8007477,"shelf2 chest clock dresser")}},{key:"factory",layout:"belts",home:"packing room",name:"The toy factory",door:"door_factory",trim:"iron",lamp:"lamp",big:"assembly hall",rooms:{"machine room":Wt(3,20,10123880,9276034,"machine bench machine drums crates","conveyor pillar"),"paint shop":Wt(16,20,12035434,9473156,"drums bench shelf2 drums locker","table drums"),"doll room":Wt(15,2,11034478,10517077,"shelf3 rack bench shelf3 chest","toypile horse"),"thread store":Wt(17,20,8227434,9276034,"spools spools cab crates spools","crates"),"locker room":Wt(16,18,8364954,13224384,"locker locker basin toilet radiator locker"),"boiler room":Wt(3,21,8018512,6975092,"boiler drums barrel crates boiler","pillar"),"packing room":Wt(17,20,11045466,9539206,"boxes crates boxes chest cab","crates conveyor"),office:Wt(13,19,5664847,5595210,"desk cab clock shelf plant","desk"),"tool room":Wt(3,21,9073768,7369850,"bench bench cab locker chest","bench"),"toy store":Wt(15,2,5208480,11044448,"shelf4 shelf4 chest boxes shelf4","toypile"),canteen:Wt(16,18,12753498,13617334,"stove sink fridge cab radiator","dining"),"assembly hall":Wt(3,20,9071196,9276034,"machine shelf4 crates bench drums locker"),gallery:Wt(13,19,7024442,4864560,"cab chest clock shelf4")}},{key:"theater",layout:"stage",home:"foyer",name:"The old theater",door:"door_theatre",trim:"dark",lamp:"lamp",big:"auditorium",rooms:{foyer:Wt(14,19,9054764,8007475,"sofa plant clock chest rack","plant"),"dressing room":Wt(13,2,10510444,10122320,"vanity vanity rail ward dresser","mannequin armchair"),"costume store":Wt(17,2,8022666,9400400,"rail rail ward chest mannequin rail","rail"),"props store":Wt(3,2,8808538,9071180,"shelf4 crates flats chest barrel horse","crates toypile"),"scene shop":Wt(3,20,8156264,9078396,"flats bench drums ladder crates","bench"),"green room":Wt(15,19,4157528,4874060,"sofa armchair cab fridge piano","table"),"ticket office":Wt(13,2,11045439,10122320,"desk cab shelf clock",""),"lighting store":Wt(17,20,6056572,8684154,"spotlight locker crates cab spotlight","crates"),"puppet store":Wt(15,2,5917304,9400400,"rack rack shelf3 chest rack","mannequin"),washroom:Wt(16,18,11055264,13290174,"basin toilet locker toilet radiator"),auditorium:Wt(14,19,7216938,6234664,"plant sofa clock chest"),gallery:Wt(14,19,3813456,6234664,"chest vanity clock dresser")}},{key:"hotel",layout:"lobby",home:"front hall",name:"The grand hotel",door:"door_house",trim:"dark",lamp:"lamp",big:"grand lobby",rooms:{"guest room":Wt(13,19,4155996,8018495,"bed bed ward dresser vanity armchair radiator","armchair"),"blue room":Wt(14,19,4019848,4872312,"bed ward dresser armchair chest radiator","table"),"pink suite":Wt(15,19,11888508,9063004,"bed sofa vanity dresser plant ward","armchair table"),"hotel kitchen":Wt(16,18,12043440,13683904,"stove stove sink fridge cab shelf2","table table crates"),laundry:Wt(16,20,10465464,9867914,"rail rail sink barrel boxes cab","rail"),"smoking lounge":Wt(14,2,5909028,8147510,"sofa armchair fire clock shelf piano","table armchair"),"breakfast room":Wt(13,2,12622418,10911576,"cab dresser plant fridge radiator","dining table"),"linen closet":Wt(17,2,9214612,9400400,"shelf2 cab rail boxes ward","boxes"),spa:Wt(16,18,7645101,13030096,"tub tub basin locker plant toilet","table"),"manager\u2019s office":Wt(14,19,4873274,4866096,"desk shelf cab clock chest","desk"),"luggage room":Wt(17,20,10126440,9209982,"chest chest boxes crates chest","crates chest"),"boiler room":Wt(3,21,7229512,6711404,"boiler boiler drums barrel","pillar"),"front hall":Wt(13,19,8007468,6040106,"clock sofa plant chest rack"),"grand lobby":Wt(14,18,8206892,13221806,"sofa plant armchair clock piano fire"),gallery:Wt(14,19,2771524,4991530,"cab dresser clock shelf2")}},{key:"museum",layout:"museum",home:"cloakroom",name:"The puppet museum",door:"door_theatre",trim:"marble",lamp:"lamp",big:"great hall",rooms:{armory:Wt(4,18,9076592,12103840,"armor armor chest vitrine crates armor","pedestal vitrine"),"painting hall":Wt(14,2,8004656,9397312,"sofa plant pedestal clock pedestal","pedestal sofa"),antiques:Wt(13,19,4872776,5915700,"dresser clock vitrine cab shelf2 vitrine","vitrine table"),workroom:Wt(3,20,8812138,9407362,"bench crates shelf3 boxes bench","crates table"),"puppet wing":Wt(15,2,5521518,8806463,"rack rack vitrine shelf3 rack","mannequin pedestal"),"toy wing":Wt(15,2,4161420,10517077,"shelf4 vitrine chest shelf4","horse toypile pedestal"),library:Wt(14,19,3820088,6044208,"shelf shelf shelf desk shelf2","desk table"),"gift shop":Wt(13,2,11569724,11042904,"shelf4 shelf4 cab desk shelf4","table"),"storage vault":Wt(3,21,8025194,7106678,"crates crates barrel boxes locker","crates"),washroom:Wt(16,18,10923170,13289660,"basin toilet locker toilet radiator"),cloakroom:Wt(13,19,5914456,5910584,"ward rack ward chest sofa rail"),"great hall":Wt(4,18,11050120,13617338,"armor pedestal vitrine sofa plant"),gallery:Wt(14,19,2042950,3810352,"vitrine clock chest pedestal")}}],vs={none:{n:"Quiet night",d:"Nothing unusual. Probably",pay:1,q:1},blackout:{n:"Power cut",d:"Every lamp in the place is dead",pay:1.35,q:1},storm:{n:"Thunderstorm",d:"Thunder hides your noise. Lightning shows you off",pay:1.1,q:1.05},ducks:{n:"Duck collector",d:"Everything is a rubber duck. They all squeak",pay:1.15,q:1},marbles:{n:"Marble spill",d:"Somebody dropped a truckload",pay:1.3,q:1},moon:{n:"Loose strings",d:"Things fall very, very slowly",pay:1.1,q:1.1},rush:{n:"Early bird",d:"He\u2019s up at dawn. You get half the night",pay:1.6,q:.75},heads:{n:"Big head night",d:"Enormous heads. Tiny voices",pay:1.1,q:1},glass:{n:"Fine china",d:"Worth more. Breaks if you look at it",pay:1.2,q:1.25},awake:{n:"Too much coffee",d:"He\u2019s fast, twitchy and wide awake",pay:1.5,q:.95},party:{n:"Puppet party",d:"More of them are alive than usual",pay:1.4,q:.95}},yr=i=>i.val>=160?3:i.val>=70?2:i.val>=24?1:0,dc=i=>{let t=Math.abs(Math.floor(i))%2147483646+1,e=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<7;n++)e();return e};function Hf(i,t){let e=dc(t),n=o=>{for(let a=o.length;a-- >1;){let l=Math.floor(e()*(a+1));[o[a],o[l]]=[o[l],o[a]]}return o},s=n(gi.map((o,a)=>a)).slice(0,3),r=n(Object.keys(vs).filter(o=>o!=="none"));return s.map((o,a)=>({pi:o,mod:a===0?i<3||e()<.5?"none":r[2]:r[a-1],seed:Math.floor(e()*1e6)+1}))}var se=i=>(i%7-6/2)*7.5,re=i=>(Math.floor(i/7)-5/2)*7.5,hn=.22,dm=i=>(t,e,n,s,r,o,a={})=>{let l={x:t,z:e,w:n,d:s,h:r,x0:t-n/2,x1:t+n/2,z0:e-s/2,z1:e+s/2,kind:o,...a};return i.push(l),l};function pm(i,t,e){let n=i%2147483646+1,s=()=>(n=n*16807%2147483647)/2147483647,r=z=>z[Math.floor(s()*z.length)],o=z=>{for(let nt=z.length;nt-- >1;){let gt=Math.floor(s()*(nt+1));[z[nt],z[gt]]=[z[gt],z[nt]]}return z};for(let z=0;z<9;z++)s();let a=e?.pi??(t-1)%gi.length,l=gi[a],c=l.layout,h=e?.mod||"none",u=[...Array(42).keys()],f=[];for(let z=0;z<42;z++)z%7<6&&f.push([z,z+1]),z+7<42&&f.push([z,z+7]);let d=35+Math.floor(s()*7),m=s()<.6,x=m?3:2,g=m?2:3,p=Math.floor(s()*(7-x+1)),b=Math.floor(s()*(5-g+1)),_=b*7+p,v=[];for(let z=0;z<g;z++)for(let nt=0;nt<x;nt++){let gt=(b+z)*7+p+nt;u[gt]=_,v.push(gt)}let C=new Set,E=Math.floor(s()*9),T=()=>{let z=new Set([d]),nt=[d];for(;nt.length;){let gt=nt.pop();for(let[Et,_t]of f){let Dt=Et===gt?_t:_t===gt?Et:-1;Dt>=0&&!C.has(Dt)&&!z.has(Dt)&&(z.add(Dt),nt.push(Dt))}}return z.size===42-C.size};for(let z=0;z<70&&C.size<E;z++){let nt=Math.floor(s()*42),gt=nt%7,Et=Math.floor(nt/7),_t=gt===0||gt===6||Et===0||Et===5,Dt=[nt-1,nt+1,nt-7,nt+7].some(Ot=>C.has(Ot));C.has(nt)||v.includes(nt)||Math.abs(gt-d%7)+Math.abs(Et-5)<2||!(_t||Dt)||!Dt&&s()<.5||(C.add(nt),T()||C.delete(nt))}for(let z of C)u[z]=-1;let I=f.filter(([z,nt])=>!C.has(z)&&!C.has(nt)),w=()=>new Set(u.filter(z=>z>=0)),y=z=>u.filter(nt=>nt===z).length,M=37-C.size,k=Math.round((42-C.size)*(.44+s()*.14));for(let[z,nt]of o([...I])){if(M<=k)break;let gt=u[z],Et=u[nt];if(gt!==Et&&gt!==_&&Et!==_&&y(gt)+y(Et)<=3){for(let _t=0;_t<42;_t++)u[_t]===Et&&(u[_t]=gt);M--}}let U=u.map((z,nt)=>nt),G=z=>U[z]===z?z:U[z]=G(U[z]);I.forEach(([z,nt])=>{u[z]===u[nt]&&(U[G(z)]=G(nt))});let V=[],J=[];for(let z of o(I.filter(([nt,gt])=>u[nt]!==u[gt])))G(z[0])!==G(z[1])?(U[G(z[0])]=G(z[1]),V.push(z)):J.push(z);for(let z=0;z<9&&J.length;z++)V.push(J.shift());let et=-1;for(let z of o([...w()])){if(z===u[d]||z===_)continue;let nt=V.filter(([_t,Dt])=>u[_t]===z||u[Dt]===z),gt=new Set([u[d]]),Et=1;for(;Et;){Et=0;for(let[_t,Dt]of V){if(u[_t]===z||u[Dt]===z)continue;let Ot=u[_t],Ut=u[Dt];gt.has(Ot)!==gt.has(Ut)&&(gt.add(Ot).add(Ut),Et=1)}}if(gt.size===w().size-1&&y(z)<3){et=z;for(let _t of nt)V.splice(V.indexOf(_t),1),J.push(_t);break}}let Z={},R=l.home,Y=o(Object.keys(l.rooms).filter(z=>z!=="gallery"&&z!==l.big&&z!==R)),O=0;for(let z of w())Z[z]=z===u[d]?R:z===et?"gallery":z===_?l.big:Y[O++%Y.length];let W=(z,nt,gt)=>z.some(Et=>Et[0]===nt&&Et[1]===gt||Et[0]===gt&&Et[1]===nt),lt=J.filter(([z,nt])=>u[z]===et||u[nt]===et||s()<.3),B=I.filter(([z,nt])=>u[z]===u[nt]||W(V,z,nt)||W(lt,z,nt)),N=Array.from({length:42},()=>[]);for(let[z,nt]of I)(u[z]===u[nt]||W(V,z,nt))&&(N[z].push(nt),N[nt].push(z));let q=[],H=dm(q),K=7*7.5/2,pt=6*7.5/2;H(0,-pt,K*2+hn,hn,5.4,"outer"),H(0,pt,K*2+hn,hn,5.4,"outer"),H(-K,0,hn,pt*2,5.4,"outer"),H(K,0,hn,pt*2,5.4,"outer");let xt=[],It={};for(let[z,nt]of f)if(C.has(z)!==C.has(nt)){It[z+","+nt]="wall";let gt=nt===z+1,Et=(se(z)+se(nt))/2,_t=(re(z)+re(nt))/2;gt?H(Et,_t,hn,7.5+hn,5.4,"wall"):H(Et,_t,7.5+hn,hn,5.4,"wall")}for(let[z,nt]of I){if(u[z]===u[nt]){It[z+","+nt]="open";continue}let gt=nt===z+1,Et=(se(z)+se(nt))/2,_t=(re(z)+re(nt))/2,Dt=(7.5-1.7)/2,Ot=W(V,z,nt),Ut=W(lt,z,nt);if(It[z+","+nt]=Ot?"door":Ut?"vent":"wall",Ot||Ut){for(let Me of[-1,1])gt?H(Et,_t+Me*(.85+Dt/2),hn,Dt,5.4,"wall"):H(Et+Me*(.85+Dt/2),_t,Dt,hn,5.4,"wall");Ot?xt.push({x:Et,z:_t,vert:gt,a:z,b:nt,open:0,t:0,leaf:s()<.78}):gt?H(Et,_t,hn,1.7,2.9,"sill"):H(Et,_t,1.7,hn,2.9,"sill")}else gt?H(Et,_t,hn,7.5,5.4,"wall"):H(Et,_t,7.5,hn,5.4,"wall")}let ot={[d]:0},dt=[d];for(;dt.length;){let z=dt.shift();for(let nt of N[z])nt in ot||(ot[nt]=ot[z]+1,dt.push(nt))}let L=Object.keys(ot).map(Number).filter(z=>(z%7===0||z%7===6||z<7||z>=35)&&u[z]!==_).sort((z,nt)=>ot[nt]-ot[z]||z-nt),Mt=L[Math.floor(s()*Math.min(4,L.length))],ht=Mt%7===0?[-1,0]:Mt%7===6?[1,0]:Mt<7?[0,-1]:[0,1],Tt={i:Mt,dx:ht[0],dz:ht[1],x:se(Mt)+ht[0]*(7.5/2-.9),z:re(Mt)+ht[1]*(7.5/2-.9),r:1.4},ft=[],Ft=[],Ct=[],P=[],S=[],Q=[],ct=[],mt=(z,nt,gt)=>{let Et=z%7,_t=Math.floor(z/7),Dt=Et+nt,Ot=_t+gt;if(Dt<0||Dt>=7||Ot<0||Ot>=6)return 2;let Ut=Ot*7+Dt;return C.has(Ut)?2:u[z]===u[Ut]?0:W(V,z,Ut)?1:2},ut=(z,nt,gt,Et,_t,Dt)=>Q.push({id:Q.length,type:z,x:nt,z:gt,ry:Et,fx:nt+Math.sin(Et)*_t,fz:gt+Math.cos(Et)*_t,b:Dt,by:-1,open:0}),Xt=(z,nt,gt,Et,_t,Dt,Ot)=>{let Ut=mi[z],Me=Math.abs(Math.sin(Et))>.5,Xe=H(nt,gt,Me?Ut[1]:Ut[0],Me?Ut[0]:Ut[1],Ut[2],fm(z)?"shelf":z,{m:z,ry:Et,i:_t,crawl:Ut[4]||0}),en=Math.sin(Et),pn=Math.cos(Et);for(let[Bi,ui,A]of Ut[3]||[])ft.push({x:nt+Bi*pn+A*en,z:gt-Bi*en+A*pn,y:ui,v:Dt,hi:ui>1.7,back:Ot?9:Ut[1]/2+.02+A,fx:en,fz:pn,i:_t});return(z==="ward"||z==="locker")&&ut("ward",nt,gt,Et,1.15,Xe),(z==="chest"||z==="cab")&&Ft.push({id:Ft.length,b:Xe,x:nt,z:gt,y:z==="chest"?.43:1,fx:nt+en*.8,fz:gt+pn*.8,open:0,t:0,v:Dt}),Xe},St=(z,nt,gt,Et,_t,Dt)=>{let Ot=mi[z],Ut=Math.abs(Math.sin(Et))>.5,Me=(Ut?Ot[1]:Ot[0])/2-.04,Xe=(Ut?Ot[0]:Ot[1])/2-.04;return q.some(en=>en.kind!=="stage"&&nt+Me>en.x0&&nt-Me<en.x1&&gt+Xe>en.z0&&gt-Xe<en.z1)?null:Xt(z,nt,gt,Et,_t,Dt,1)};for(let z=0;z<42;z++){if(C.has(z))continue;let nt=se(z),gt=re(z),Et=u[z]===et,_t={},Dt=l.rooms[Z[u[z]]];for(let[Ot,Ut]of o([[0,-1],[0,1],[-1,0],[1,0]])){let Me=mt(z,Ot,Ut);if(Me)for(let Xe of Me===2?o([-1,0,1]):[-1,1]){let en=Ot?`${Ot},${Xe}`:`${Xe},${Ut}`;if(Xe&&_t[en]||z===d&&(Ut===1||Xe===0))continue;if(z===Mt&&Ot===Tt.dx&&Ut===Tt.dz){Xe&&(_t[en]=1);continue}if(s()<.07)continue;Xe&&(_t[en]=1);let pn=s()<.84?r(Dt.a):r(["ward","cab","chest","crates"]);if(Et&&(pn==="rack"||pn==="ward")&&(pn="cab"),u[z]===_&&(pn==="ward"||s()<.25))continue;let Bi=mi[pn],ui=Ot?Ot>0?-Math.PI/2:Math.PI/2:Ut>0?Math.PI:0,A=7.5/2-hn/2-Bi[1]/2-.07,$=Xe*(7.5/2-hn-Bi[0]/2-.12),st=nt+(Ot?Ot*A:$),rt=gt+(Ot?$:Ut*A);if(pn!=="horse"){if(pn==="rack"){Ct.push({x:st,z:rt,ry:ui,i:z,look:!0}),ut("peg",st+Math.sin(ui)*.3,rt+Math.cos(ui)*.3,ui,.9);continue}Xt(pn,st,rt,ui,z,Et)}}}if(z!==d&&u[z]!==_){for(let Ot=0,Ut=Dt.m.length?Dt.m:["crate"];Ot<2;Ot++)if(s()<(Ot?.4:.85))t:{let Me=r(Ut),Xe=mi[Me],en=r([-1,1])*(Xe[0]>2?0:1.6),pn=r([-1,1])*1.65;if(Me==="pillar"||Me==="column")H(nt+en,gt+pn,mi[Me][0],mi[Me][1],5.4,Me,{m:Me,i:z,ry:0});else if(!St(Me,nt+en,gt+pn,Xe[1]>1.4?0:r([0,Math.PI]),z,Et))break t;if(Me==="table"||Me==="dining"){for(let Bi of[-1,1])if(s()<.75){let ui=nt+en+(s()-.5)*.6,A=gt+pn+Bi*(Xe[1]/2+.32);Math.abs(A-gt)<3&&St("chair",ui,A,Bi>0?Math.PI:0,z,Et)}}}}(s()<.6||z===d||Et)&&P.push({x:nt+(s()<.5?-1.1:1.1),z:gt+(s()<.5?-1.1:1.1),i:z,k:"lamp"}),s()<.16&&ft.push({x:nt+(s()-.5)*2,y:0,z:gt-1.2,v:Et,back:9,fx:0,fz:0,i:z})}{let z=se(_),nt=re(_),gt=z+(x-1)*7.5/2,Et=nt+(g-1)*7.5/2;for(let _t=P.length;_t--;)u[P[_t].i]===_&&P.splice(_t,1);if(c==="dine"){for(let _t of[-1,1])P.push({x:gt+_t*(m?5:1.6),z:Et+_t*(m?0:5),i:_,k:"chandelier"});St("dining",gt+(m?2.2:0),Et+1.75,0,_,0);for(let _t of[-1,1])for(let Dt of[-1,0,1])s()<.8&&St("chair",gt+(m?2.2:0)+Dt*1,Et+1.75+_t*.95,_t>0?Math.PI:0,_,0);St("sofa",gt-(m?5.4:1.9),Et-1.7,0,_,0),St("armchair",gt-(m?5.6:1.9),Et+1.9,Math.PI,_,0)}else if(c==="belts"){for(let _t of[-1,1])for(let Dt of m?[-1,0,1]:[0])s()<.9&&St("conveyor",gt+Dt*6+1.9*(m?0:1)*0,Et+_t*(m?1.8:5.2),0,_,0),P.push({x:gt+Dt*6+1,z:Et+_t*(m?3.2:5),i:_,k:"lamp"});St("toypile",gt+(m?3.4:1.8),Et+(m?5.2:1.6),0,_,0),St("machine",gt-(m?3.2:1.8),Et-(m?5.1:1.7),0,_,0)}else if(c==="lobby"){for(let _t of[-1,1])P.push({x:gt+_t*(m?5.4:1.8),z:Et+_t*(m?0:5.4),i:_,k:"chandelier"});St("reception",gt,nt-7.5/2+2.3,0,_,0);for(let _t of[-1,1])for(let Dt of[-1,1]){let Ot=gt+_t*(m?6.2:3.4),Ut=Et+Dt*(m?2.4:5.2);St("sofa",Ot,Ut-1,0,_,0),St(Dt>0?"armchair":"table",Ot,Ut+1.1,Math.PI,_,0)}for(let[_t,Dt]of[[-1,-1],[1,-1],[-1,1],[1,1]])H(gt+_t*(m?3:2.4),Et+Dt*(m?3.4:2.6),.64,.64,5.4,"column",{m:"column",i:_,ry:0})}else if(c==="museum"){ct.push({k:"skeleton",x:gt,z:Et,y:0,ry:m?0:Math.PI/2});for(let _t of[-1.3,1.2])H(gt+(m?_t:0),Et-(m?0:_t),.1,.1,2.3,"post",{});for(let[_t,Dt]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]]){let Ot=gt+_t*(m?7:4.4),Ut=Et+Dt*(m?4.3:6.8);St(s()<.55?"pedestal":"vitrine",Ot,Ut,0,_,0)}for(let[_t,Dt]of[[-1,-1],[1,-1],[-1,1],[1,1]])ct.push({k:"stanchion",x:gt+_t*(m?3.6:1.7),z:Et+Dt*(m?1.7:3.6),y:0,ry:0}),H(gt+_t*(m?4.4:3.1),Et+Dt*(m?2.9:4.6),.64,.64,5.4,"column",{m:"column",i:_,ry:0});for(let _t of[-1,1])P.push({x:gt+_t*(m?5.6:1.9),z:Et+_t*(m?.6:5.6),i:_,k:"chandelier"})}else{let _t=H(gt,nt-3.75+1.5,x*7.5-.5,2.7,.28,"stage",{m:"stage",i:_,ry:0});for(let Dt=q.length;Dt--;){let Ot=q[Dt];if(Ot!==_t&&Ot.i!==void 0&&Ot.h<5.4&&Ot.x1>_t.x0&&Ot.x0<_t.x1&&Ot.z1>_t.z0&&Ot.z0<_t.z1){q.splice(Dt,1);for(let Ut of[Ft,Q])for(let Me=Ut.length;Me--;)Ut[Me].b===Ot&&Ut.splice(Me,1);for(let Ut=ft.length;Ut--;)ft[Ut].x>Ot.x0-.1&&ft[Ut].x<Ot.x1+.1&&ft[Ut].z>Ot.z0-.1&&ft[Ut].z<Ot.z1+.1&&ft.splice(Ut,1)}}for(let Dt=Ct.length;Dt--;)if(u[Ct[Dt].i]===_){let Ot=Q.findIndex(Ut=>Ut.type==="peg"&&Math.hypot(Ut.x-Ct[Dt].x,Ut.z-Ct[Dt].z)<.5);Ot>=0&&Q.splice(Ot,1),Ct.splice(Dt,1)}Q.forEach((Dt,Ot)=>Dt.id=Ot),Ft.forEach((Dt,Ot)=>Dt.id=Ot);for(let Dt of[-1,1])for(let Ot=0;Ot<(m?4:6);Ot++)for(let Ut of m?[0,1]:[0]){let Me=gt+Dt*(1.9+Ut*2.1),Xe=nt+1.2+Ot*1.75;s()<.88&&Math.abs((Xe-nt)/7.5%1)>=0&&St("seats",Me,Xe,Math.PI,_,0)}ft.push({x:gt-1.5,y:.29,z:_t.z,v:0,back:9,fx:0,fz:1,i:_},{x:gt+1.8,y:.29,z:_t.z,v:0,back:9,fx:0,fz:1,i:_}),P.push({x:gt-2.2,z:_t.z+.3,i:_,k:"lamp"},{x:gt+2.2,z:_t.z+.3,i:_,k:"lamp"},{x:gt,z:Et+3,i:_,k:"chandelier"})}}let Ht=(z,nt)=>Math.max(0,Math.min(5,Math.floor(nt/7.5+6/2)))*7+Math.max(0,Math.min(6,Math.floor(z/7.5+7/2))),ve=["duck","chicken","bell","horn","pan","bucket","celery","glove","whistle","plunger","coconut","shoes","teapot","candle","globe","melon"],bt=["trombone","melon","drum","radio","vase","trophy","clock","mic","recorder",...c==="museum"?["bust","bust","vase","trophy"]:[]],qt=27+t*3,ee=(z,nt,gt)=>{let Et=he[z]?.r||.2,_t=nt.x,Dt=nt.z;gt===void 0&&nt.back<Et+.05&&(_t+=nt.fx*(Et+.05-nt.back),Dt+=nt.fz*(Et+.05-nt.back)),S.push({id:S.length,k:z,toy:z in sn?1:0,val:he[z]?.$||0,p:[_t,nt.y,Dt],v:[0,0,0],rest:!0,box:gt??-1,ry:s()*6,gone:!1,held:-1})},le=(z,nt)=>z.filter(gt=>he[gt].r<=nt.back+.12),Gt=ft.filter(z=>!q.some(nt=>nt.h>z.y+.05&&nt.h-(nt.crawl||0)>=0&&z.x>nt.x0-.02&&z.x<nt.x1+.02&&z.z>nt.z0-.02&&z.z<nt.z1+.02)),be=o(Gt.filter(z=>z.v)),de=o(Gt.filter(z=>!z.v&&z.hi)),Pe=o(Gt.filter(z=>!z.v&&!z.hi)),X=z=>z.i!==void 0?z.i:Ht(z.x,z.z),kt=[...Pe].filter(z=>(ot[X(z)]??0)>=4&&u[X(z)]!==_&&z.y>.2),at=s()<.5&&kt[0]||be[0]||kt[0]||Pe[0],yt=r(["crown","crown","projector","recorder","bust"].filter(z=>!at||he[z].r<=at.back+.12))||"crown",Nt=null;if(at){ee(yt,at);let z=S.at(-1);z.prize=1,z.val=Math.round((170+Math.min(5,t)*45+s()*60)/5)*5,s()<.5&&be[0]&&(z.val+=40);for(let nt of[be,Pe,de]){let gt=nt.indexOf(at);gt>=0&&nt.splice(gt,1)}Nt={id:z.id,k:yt,room:u[X(at)],name:Z[u[X(at)]],val:z.val}}for(let z of be.slice(0,3))ee(r(le(bt,z)),z);for(let z of de.slice(0,7))ee(r(le(s()<.38?bt:ve,z)),z);let zt=Math.min(6,1+t);o([...Ft]).forEach((z,nt)=>{z.has=nt<zt?"jack":nt<zt+5?"toy":nt<zt+23?"loot":"",z.has==="toy"&&ee(r(Object.keys(sn)),z,z.id),z.has==="loot"&&ee(r(s()<.09?["mic","vase","candle","globe","trophy"]:ve.filter(gt=>he[gt].r<.21)),z,z.id)});let pe=qt+14-S.length;for(let z of Pe){if(pe--<=0)break;ee(r(le(s()<.1?bt:ve,z)),z)}let We=z=>{let nt=z.box>=0?Ft[z.box].b:null,gt=nt?Ht(nt.x,nt.z):Ht(z.p[0],z.p[2]);return ot[gt]??9};for(let z of S)he[z.k]&&!z.prize&&(z.val=Math.max(4,Math.round(z.val*(.8+s()*.5))));{let z=o(S.filter(nt=>he[nt.k]&&nt.val<40&&!nt.prize&&We(nt)>4)).slice(0,1+Math.floor(s()*3));for(let nt of z)nt.au=1,nt.val=Math.round(85+s()*75)}let _n=S.filter(z=>he[z.k]&&!z.prize&&!z.au),Ie=o([...new Set(_n.map(z=>z.k))]),On=h==="ducks"?[]:Ie.slice(0,3);for(let z of S)On.includes(z.k)&&!z.prize&&!z.au&&(z.hot=1,z.val*=2);{let z=[150,220,300][t-1]||300*1.23**(t-3),nt=o(["duck","chicken","celery","glove","whistle","plunger","bucket","pan","coconut","shoes"]),gt=0;for(let[Et,_t]of[[3,.3],[5,.9]]){let Dt=S.filter(Ut=>he[Ut.k]&&!Ut.prize&&We(Ut)<=Et).sort((Ut,Me)=>Me.val-Ut.val),Ot=Dt.reduce((Ut,Me)=>Ut+Me.val,0);for(let Ut of Dt){if(Ot<=z*_t)break;Ot-=Ut.val;let Me=he[Ut.k].r;Ut.k=nt.find((Xe,en)=>en>=gt%nt.length&&he[Xe].r<=Me+.02)||"glove",gt++,Ut.au=0,Ut.hot=0,Ut.val=Math.max(4,Math.round(he[Ut.k].$*(.7+s()*.5)))*(Ut.hot?2:1),Ot+=Ut.val}}}if(h==="ducks")for(let z of S)he[z.k]&&!z.prize&&(z.val=z.val>=60||We(z)<=3?z.val:Math.round(8+s()*s()*90),z.k="duck",z.sz=Math.min(2.6,.7+z.val/48));if(h==="glass")for(let z of S)he[z.k]&&(z.val=Math.round(z.val*1.5),z.fr=3);if(h==="blackout")for(let z=P.length;z--;)P[z].i!==d&&P.splice(z,1);let Yn=[];if(h==="marbles")for(let z=0;z<90&&Yn.length<26;z++){let nt=Math.floor(s()*42),gt=se(nt)+(s()-.5)*5,Et=re(nt)+(s()-.5)*5;u[nt]>=0&&nt!==d&&u[nt]!==et&&!q.some(_t=>gt>_t.x0-.5&&gt<_t.x1+.5&&Et>_t.z0-.5&&Et<_t.z1+.5)&&Yn.push({x:gt,z:Et})}return{prize:Nt,mod:h,gap:C,decor:ct,wanted:On,spill:Yn,place:l,pi:a,seed:i,room:u,kinds:Z,start:d,vault:et,big:_,bigCells:v,wide:m,rails:B,links:It,gates:xt,boxes:q,racks:Ct,lamps:P,loot:S,boxesIn:Ft,hides:Q,near:N,exit:Tt,stations:[],R:s,dist:ot,hatch:{x:se(d),z:re(d)+2.5,r:1.05}}}function mm(){let i=[],t=dm(i),e=-7.3,n=-.2,s=(e+n)/2;t(0,e,17,hn,5.4,"outer"),t(0,n,17,hn,5.4,"outer"),t(-8.4,s,hn,7.3,5.4,"outer"),t(8.4,s,hn,7.3,5.4,"outer"),t(-3.4,e+.75,7.6,.8,1,"counter",{ry:0}),t(4,e+.75,5.4,.8,1,"counter",{ry:0});let r=(h,u,f,d)=>{let m=mi[h],x=Math.abs(Math.sin(d))>.5;t(u,f,x?m[1]:m[0],x?m[0]:m[1],m[2],fm(h)?"shelf":h,{m:h,ry:d,crawl:m[4]||0})};r("sofa",-6.9,n-.62,Math.PI),r("armchair",-5.2,n-.62,Math.PI),r("barrel",-4.2,n-.55,0),r("ward",1.2,n-.65,Math.PI),r("bench",-2.05,n-.62,Math.PI),r("crate",-.45,n-.5,.3);let o=[],a=Object.keys(Gn),l=Object.keys(sn);a.forEach((h,u)=>o.push({id:h,type:"up",x:-6.75+u*1.11,y:1.02,z:e+.8})),l.forEach((h,u)=>o.push({id:h,type:"toy",x:1.9+u*1.05,y:1.02,z:e+.8})),o.push({id:"go",type:"go",x:8,y:1.3,z:s},{id:"voice",type:"voice",x:-4.2,y:.95,z:n-.55},{id:"dress",type:"dress",x:1.2,y:1.2,z:n-.75},{id:"fix",type:"fix",x:-2.2,y:1,z:n-.75},{id:"scrap",type:"scrap",x:-.45,y:.7,z:n-.6});for(let h=0;h<3;h++)o.push({id:"job"+h,type:"job",n:h,x:5.55+h*1.05,y:1.75,z:n-.16});let c=17;return{lobby:!0,mod:"none",gap:new Set,decor:[],wanted:[],spill:[],place:gi[0],pi:0,seed:1,room:Array(42).fill(0),kinds:{0:"hall"},start:c,vault:-1,rails:[[c-1,c],[c,c+1]],links:{},gates:[],boxes:i,racks:[{x:3.55,z:n-.3,ry:Math.PI,i:c+1,look:!0}],lamps:[-6,-2,2,6].map(h=>({x:h,z:s,i:c,k:"lamp"})),loot:[],boxesIn:[],hides:[],near:Array.from({length:42},()=>[]),exit:null,stations:o,R:Math.random,dist:{},hatch:{x:99,z:99,r:1},spawn:{x:0,z:s}}}var Y_=5.05,Z_=1.55,Vf=1.54,j_=560,J_={arm:30,leg:35},Wf=(i,t,e)=>Math.round(([0,150,220,300][i]||300*1.23**(i-3))*(1+.3*(Math.max(1,t)-1))*vs[e].q/10)*10,Rt=Math.hypot,wn=(i,t,e)=>i<t?t:i>e?e:i,_s=i=>Math.atan2(Math.sin(i),Math.cos(i)),K_={f:0,s:0},pc=class{constructor(t={}){this.night=t.night||1,this.seed0=t.seed,this.guest=!!t.guest,this.lobby=!!t.lobby,this.heat=0,this.ht=0,this.L=this.lobby?mm():pm(t.seed||1,this.night,t.job),this.R=this.L.R,this.loot=this.L.loot,this.job=t.job||null,this.mod=this.L.mod,this.len=Math.round((j_+Math.min(4,this.night-1)*45)*(this.mod==="rush"?.55:1)),this.g=this.mod==="moon"?4.2:14,this.st={},this.dim=0,this.nextEv=80+this.R()*60,this.jobs=t.jobs||[],this.pick=0,this.time=this.len,this.money=0,this.ev=[],this.t=0,this.over=null,this.phase="steal",this.fx=[],this.fxid=0,this.chime=0;let e=42,n=this.D=Array.from({length:e},(c,h)=>Array.from({length:e},(u,f)=>h===f?0:1e9));this.adj=Array.from({length:e},()=>[]);for(let[c,h]of this.L.rails)n[c][h]=n[h][c]=7.5,this.adj[c].push(h),this.adj[h].push(c);for(let c=0;c<e;c++)for(let h=0;h<e;h++)for(let u=0;u<e;u++)n[h][c]+n[c][u]<n[h][u]&&(n[h][u]=n[h][c]+n[c][u]);this.lobby||this.unblock(),this.G=Array.from({length:e},(c,h)=>this.L.boxes.filter(u=>u.x1>se(h)-7.5/2-1.6&&u.x0<se(h)+7.5/2+1.6&&u.z1>re(h)-7.5/2-1.6&&u.z0<re(h)+7.5/2+1.6)),this.ps=[];for(let c of t.players||[{id:0}])this.join(c);let s=this.ps.length;this.quota=Wf(this.night,s,this.mod),this.cells=[...Array(e).keys()].filter(c=>this.L.room[c]>=0&&this.L.room[c]!==this.L.vault);let r=0,o=0,a=this.L.hatch;for(let c of this.cells){let h=Rt(se(c)-a.x,re(c)-a.z);h>r&&(r=h,o=c)}this.m={x:se(o),z:re(o),yaw:0,s:"patrol",t:0,path:[],tgt:null,walk:0,speed:0,under:0,stuck:0,calm:30,checks:0};let l=(this.night>2||this.night===2&&this.R()<.5||this.mod==="party")&&this.L.racks.length?this.L.racks[Math.floor(this.R()*this.L.racks.length)]:null;this.u=l?{x:se(l.i),z:re(l.i),hx:se(l.i),hz:re(l.i),yaw:0,s:"home",t:this.mod==="party"?15:70,path:[],walk:0,frozen:0}:null,this.lobby&&(this.m.x=99),this.c=[],this.cc=null,this.ccn=0;{let c=this.R();this.cp=!this.lobby&&(this.night>2||this.night>1&&this.ps.length>1)?75+c*90:1e9}if(!this.lobby){let c=this.L.racks.filter(d=>Rt(d.x-a.x,d.z-a.z)>9),h=Math.min(this.night<3?1:2,c.length);for(;h-- >0;){let d=c.splice(Math.floor(this.R()*c.length),1)[0];d&&(d.sc={w:this.R()<.5?0:1,t:0})}let u=Math.min(.9,.2+this.night*.22),f=this.mod==="party"?2:this.night<2?0:this.night===2?this.u?0:1:this.night<5?1:2;for(let d=0;d<f;d++){let m=this.cells.filter(g=>Rt(se(g)-a.x,re(g)-a.z)>14),x=m[Math.floor(this.R()*m.length)];if(x!==void 0){let g={x:se(x)+1,z:re(x)-1};this.solid(g,.25,0),this.c.push({k:"teeth",x:g.x,z:g.z,yaw:0,s:"idle",t:5,path:[],by:-1,n:0})}}if(this.night>2&&this.R()<u*(this.L.place.layout==="stage"?.9:.5)){let d=this.L.bigCells,m=d[Math.floor(this.R()*d.length)];this.c.push({k:"spot",x:se(m)+2.6,z:re(m)+2.6,yaw:0,base:this.R()*6.28,s:"sweep",t:this.R()*9,lit:0,by:-1})}for(let d of this.L.spill)this.fx.push({id:this.fxid++,k:"marbles",x:d.x,z:d.z,t:1e6,w:0,by:-1})}}join(t){let e=this.L,n=e.spawn||{x:e.hatch.x,z:e.hatch.z-1.9},s=this.ps.length,r={id:t.id,name:t.name||"",col:t.col||0,x:n.x+[0,1,-1,2][s%4]*.9,y:0,z:n.z,vx:0,vy:0,vz:0,yaw:(this.lobby,0),pitch:0,ground:!0,hang:!1,crouch:!1,lamp:!this.lobby,stam:1,tired:0,hold:null,sack:[],arms:[1,1],leg:1,out:!1,away:!1,still:0,stun:0,walk:0,carried:!1,wig:0,tight:0,note:0,safe:0,hid:-1,low:0,by:-1,grabs:-1,cash:t.cash||0,up:{string:0,trolley:0,felt:0,sack:0,lamp:0,legs:0,ears:0,...t.up},tan:-1,dance:0,bit:0,pry:0,wrig:0,toys:{popgun:0,music:0,marbles:0,monkey:0,glue:0,...t.toys},look:t.look||"",grip:1,noGrip:0,burst:0,eq:null,voice:0,vt:0,sp:0,remote:!!t.remote},o=e.start;return r.tr={a:o,b:this.adj[o][0],t:0,x:se(o),z:re(o),v:0},t.parts&&(r.arms=[...t.parts.a],r.leg=t.parts.l),this.st[t.id]||={got:0,lost:0,broke:0,loud:0,hid:0,bonk:0,ff:0,bite:0,dance:0,toss:0,knot:0},this.ps.push(r),r}leave(t){let e=this.P(t);if(e){if(e.tan>=0){let n=this.P(e.tan);n&&(n.tan=-1)}for(let n of this.kn?.keys()||[])n.split("-").includes(String(t))&&this.kn.delete(n);this.drop(e),this.letGo(e),e.by>=0&&this.letGo(this.P(e.by));for(let n of this.L.hides)n.by===t&&(n.by=-1);for(let n of e.sack)n.gone=!1,n.rest=!1,n.p=[e.x,.5,e.z];this.ps=this.ps.filter(n=>n!==e),this.m.tgt===t&&(this.m.tgt=null),this.check()}}P(t){return this.ps.find(e=>e.id===t)}say(t,e={}){this.ev.push({type:t,...e}),t==="over"&&(this.aw=this.awards());let n=this.st[e.p];!n||this.guest||(t==="cash"&&(n.got+=e.n),t==="snip"&&n.lost++,t==="latchon"&&n.bite++)}live(){return this.ps.filter(t=>!t.out&&!t.away)}cell(t,e){return wn(Math.floor(e/7.5+6/2),0,5)*7+wn(Math.floor(t/7.5+7/2),0,6)}noise(t,e,n,s){if(this.guest){this.say("noise",{r:t,x:e,z:n,why:s});return}if(this.lobby)return;t*=1+this.heat*.12,this.chime>0&&(t*=.35);{let a=this.ps.find(l=>!l.out&&Rt(l.x-e,l.z-n)<.7);a&&this.st[a.id]&&(this.st[a.id].loud+=t);for(let l of this.c)l.k==="teeth"&&l.s==="idle"&&t>5&&Rt(l.x-e,l.z-n)<t*.75&&(l.wake=1)}let r=this.m,o=Rt(r.x-e,r.z-n);if(r.s==="sleep"&&t>9&&o<t*.6){this.go("hunt",{goal:[e,n],path:this.path(r.x,r.z,e,n)}),this.say("woke");return}["patrol","hunt","search"].includes(r.s)&&o<t&&(r.s!=="hunt"&&this.say("heard",{d:o}),this.go("hunt",{goal:[e,n],path:this.path(r.x,r.z,e,n)}))}floorAt(t,e,n){let s=0;for(let r of this.G[this.cell(t,e)])n>r.h-.32&&r.h>s&&t>r.x0-.2&&t<r.x1+.2&&e>r.z0-.2&&e<r.z1+.2&&(s=r.h);return s}solid(t,e,n,s,r){let o=0;for(let a of this.G[this.cell(t.x,t.z)]){if(n>a.h-.3||s&&a.crawl||r&&a.h<2.6)continue;let l=wn(t.x,a.x0,a.x1),c=wn(t.z,a.z0,a.z1),h=t.x-l,u=t.z-c,f=Rt(h,u);if(!(f>=e))if(o=1,f>1e-6)t.x=l+h/f*e,t.z=c+u/f*e;else{let d=t.x-a.x0,m=a.x1-t.x,x=t.z-a.z0,g=a.z1-t.z,p=Math.min(d,m,x,g);p===d?t.x=a.x0-e:p===m?t.x=a.x1+e:p===x?t.z=a.z0-e:t.z=a.z1+e}}return o}los(t,e,n,s,r,o,a){let l=s-t,c=o-n,h=(x,g,p,b,_)=>{let v=0,C=1,E,T;if(Math.abs(l)<1e-9){if(t<x||t>g)return!1}else{if(E=(x-t)/l,T=(g-t)/l,E>T){let I=E;E=T,T=I}if(E>v&&(v=E),T<C&&(C=T),v>C)return!1}if(Math.abs(c)<1e-9){if(n<p||n>b)return!1}else{if(E=(p-n)/c,T=(b-n)/c,E>T){let I=E;E=T,T=I}if(E>v&&(v=E),T<C&&(C=T),v>C)return!1}return Math.min(e+(r-e)*v,e+(r-e)*C)<_},u=Math.min(t,s),f=Math.max(t,s),d=Math.min(n,o),m=Math.max(n,o);for(let x of this.L.boxes)if(x.h>.7&&x.x1>u&&x.x0<f&&x.z1>d&&x.z0<m&&!(a&&x.h<2.85)&&h(x.x0,x.x1,x.z0,x.z1,x.h))return!1;for(let x of this.L.gates)if(x.leaf&&Math.abs(x.open)<.45){let g=x.vert?.05:.85,p=x.vert?.85:.05;if(h(x.x-g,x.x+g,x.z-p,x.z+p,2.7))return!1}return!0}keep(t){this.lobby?(t.x=wn(t.x,-8,8),t.z=wn(t.z,-6.9,-.6)):(t.x=wn(t.x,-7*7.5/2+.42,7*7.5/2-.42),t.z=wn(t.z,-6*7.5/2+.42,6*7.5/2-.42))}clear(t,e,n,s){let r=Rt(n-t,s-e)||1,o=(s-e)/r*.45,a=-(n-t)/r*.45,l=Math.max(0,1-.9/r),c=t+(n-t)*l,h=e+(s-e)*l;for(let u of[-1,1])for(let f of this.G[this.cell(t,e)]){if(f.h<.5)continue;let d=0,m=1,x=1;for(let[g,p,b,_]of[[t+o*u,c-t,f.x0,f.x1],[e+a*u,h-e,f.z0,f.z1]])if(Math.abs(p)<1e-9)(g<b||g>_)&&(x=0);else{let v=(b-g)/p,C=(_-g)/p;v>C&&([v,C]=[C,v]),d=Math.max(d,v),m=Math.min(m,C),d>m&&(x=0)}if(x)return!1}return!0}nav(){let t=105,e=90,n=new Uint8Array(t*e),s=o=>(o%t-(t-1)/2)*.5,r=o=>(Math.floor(o/t)-(e-1)/2)*.5;for(let o=0;o<n.length;o++)this.L.room[this.cell(s(o),r(o))]<0&&(n[o]=2);for(let o of this.L.boxes)if(!(o.h<.3))for(let[a,l]of[[.62,1],[.33,2]]){let c=Math.max(0,Math.ceil((o.x0-a)/.5+(t-1)/2)),h=Math.min(t-1,Math.floor((o.x1+a)/.5+(t-1)/2)),u=Math.max(0,Math.ceil((o.z0-a)/.5+(e-1)/2)),f=Math.min(e-1,Math.floor((o.z1+a)/.5+(e-1)/2));for(let d=u;d<=f;d++)for(let m=c;m<=h;m++){let x=(m-(t-1)/2)*.5,g=(d-(e-1)/2)*.5;Rt(Math.max(o.x0-x,0,x-o.x1),Math.max(o.z0-g,0,g-o.z1))<a-.001&&(n[d*t+m]=Math.max(n[d*t+m],l))}}return this.N_={NW:t,NH:e,b:n,X:s,Z:r,g:new Float32Array(n.length),from:new Int32Array(n.length),tag:new Uint32Array(n.length),run:0}}unblock(){let t=this.L;for(let e=0;e<4;e++){this.N_=null;let{NW:n,NH:s,b:r,X:o,Z:a}=this.nav(),l=t.hatch,c=new Uint8Array(r.length),h=[];for(let v=0;v<r.length;v++)r[v]<2&&Rt(o(v)-l.x,a(v)-l.z+1.9)<.8&&(c[v]=1,h.push(v));for(;h.length;){let v=h.pop(),C=v%n;for(let[E,T]of[[v-1,C>0],[v+1,C<n-1],[v-n,v>=n],[v+n,v<r.length-n]])T&&r[E]<2&&!c[E]&&(c[E]=1,h.push(E))}let u=new Set;for(let v=0;v<r.length;v++)c[v]&&u.add(t.room[this.cell(o(v),a(v))]);let f=t.exit,d=t.room.filter((v,C,E)=>v>=0&&v!==t.vault&&E.indexOf(v)===C&&!u.has(v)),m=0;for(let v=0;v<r.length;v++)c[v]&&Rt(o(v)-f.x,a(v)-f.z)<1&&(m=1);if(!d.length&&m)return;let x=new Set(d),g=v=>{let C=0,E=0;for(let T=Math.max(0,Math.floor((v.z0-.9)/.5+(s-1)/2));T<=Math.min(s-1,Math.ceil((v.z1+.9)/.5+(s-1)/2));T++)for(let I=Math.max(0,Math.floor((v.x0-.9)/.5+(n-1)/2));I<=Math.min(n-1,Math.ceil((v.x1+.9)/.5+(n-1)/2));I++){let w=T*n+I;r[w]>1||(c[w]?C=1:(x.has(t.room[this.cell(o(w),a(w))])||!m&&t.room[this.cell(o(w),a(w))]!==t.vault)&&(E=1))}return C&&E},p=v=>t.hides.some(C=>C.b===v),b=t.boxes.filter(v=>v.m&&v.kind!=="stage"&&!p(v)&&g(v)),_=b.filter(v=>!t.boxesIn.some(C=>C.b===v));if(!_.length){_=b.slice(0,2);for(let v of t.boxesIn)if(_.includes(v.b)){v.open=1,v.t=1,v.has="";for(let C of t.loot)C.box===v.id&&(C.box=-1,C.p=[v.b.x,.3,v.b.z],C.rest=!1)}}if(!_.length)return;for(let v of _)for(let C of t.loot)C.box<0&&C.p[1]>.1&&C.p[0]>v.x0-.3&&C.p[0]<v.x1+.3&&C.p[2]>v.z0-.3&&C.p[2]<v.z1+.3&&(C.rest=!1);_.length&&(t.boxes=t.boxes.filter(v=>!_.includes(v)),this.cleared=(this.cleared||0)+_.length)}}roomy(t,e){let n=this.N_||this.nav(),{NW:s,NH:r,b:o}=n;return o[wn(Math.round(e/.5+(r-1)/2),0,r-1)*s+wn(Math.round(t/.5+(s-1)/2),0,s-1)]<2}open(t,e,n,s){let r=this.N_||this.nav(),{NW:o,NH:a,b:l}=r,c=Rt(n-t,s-e),h=Math.ceil(c/.22);if(!this.los(t,.5,e,n,.5,s,1))return!1;for(let u=1;u<h;u++){let f=t+(n-t)*u/h,d=e+(s-e)*u/h;if(!(Math.min(u,h-u)*c/h<.45)&&l[wn(Math.round(d/.5+(a-1)/2),0,a-1)*o+wn(Math.round(f/.5+(o-1)/2),0,o-1)]>1)return!1}return!0}path(t,e,n,s){let r=this.N_||this.nav(),{NW:o,NH:a,b:l,X:c,Z:h,g:u,from:f,tag:d}=r,m=++r.run,x=(et,Z)=>wn(Math.round(Z/.5+(a-1)/2),0,a-1)*o+wn(Math.round(et/.5+(o-1)/2),0,o-1),g=(et,Z)=>{let R=x(et,Z);if(l[R]<2)return R;let Y=R%o,O=Math.floor(R/o),W=this.L.room[this.cell(et,Z)],lt=-1,B=1e9;for(let N=-7;N<=7;N++)for(let q=-7;q<=7;q++){let H=Y+q,K=O+N;if(H<0||K<0||H>=o||K>=a)continue;let pt=K*o+H;if(l[pt]>1)continue;let xt=Rt(c(pt)-et,h(pt)-Z)+(this.L.room[this.cell(c(pt),h(pt))]===W?0:6);xt<B&&(B=xt,lt=pt)}return lt},p=g(t,e),b=g(n,s);if(p<0)return[[n,s]];let _=b>=0?b%o:0,v=b>=0?Math.floor(b/o):0,C=et=>{let Z=Math.abs(et%o-_),R=Math.abs(Math.floor(et/o)-v);return(Math.max(Z,R)+.41*Math.min(Z,R))*.5},E=[],T=[],I=(et,Z)=>{let R=E.length;for(E.push(et),T.push(Z);R;){let Y=R-1>>1;if(T[Y]<=Z)break;E[R]=E[Y],T[R]=T[Y],R=Y}E[R]=et,T[R]=Z},w=()=>{let et=E[0],Z=E.pop(),R=T.pop(),Y=E.length;if(Y){let O=0;for(;;){let W=2*O+1;if(W>=Y||(W+1<Y&&T[W+1]<T[W]&&W++,T[W]>=R))break;E[O]=E[W],T[O]=T[W],O=W}E[O]=Z,T[O]=R}return et};u[p]=0,f[p]=-1,d[p]=m,I(p,C(p));let y=p,M=1e9,k=!1;for(;E.length;){let et=w();if(d[et]!==m||u[et]<0)continue;if(et===b){y=et,k=!0;break}let Z=C(et),R=u[et];Z<M&&(M=Z,y=et),u[et]=-R-1e-6;let Y=et%o,O=Math.floor(et/o);for(let W=-1;W<=1;W++)for(let lt=-1;lt<=1;lt++){if(!lt&&!W)continue;let B=Y+lt,N=O+W;if(B<0||N<0||B>=o||N>=a)continue;let q=N*o+B;if(l[q]>1||lt&&W&&(l[O*o+B]>1||l[N*o+Y]>1)||d[q]===m&&u[q]<0)continue;let H=R+(lt&&W?.7071:.5)*(l[q]?1.7:1);(d[q]!==m||H<u[q])&&(d[q]=m,u[q]=H,f[q]=et,I(q,H+C(q)))}}let U=[];for(let et=y;et>=0;et=f[et])U.push([c(et),h(et),l[et]]);U.reverse();let G=(et,Z)=>{let R=Rt(Z[0]-et[0],Z[1]-et[1]),Y=Math.ceil(R/.2);for(let O=1;O<Y;O++)if(l[x(et[0]+(Z[0]-et[0])*O/Y,et[1]+(Z[1]-et[1])*O/Y)]>(et[2]||Z[2]?1:0))return!1;return!0},V=[],J=0;for(;J<U.length-1;){let et=Math.min(U.length-1,J+24);for(;et>J+1&&!G(U[J],U[et]);)et--;V.push([U[et][0],U[et][1]]),J=et}for(k&&(V.length&&Rt(V.at(-1)[0]-n,V.at(-1)[1]-s)<.5&&V.pop(),V.push([n,s]));V.length>1&&this.open(t,e,V[1][0],V[1][1]);)V.shift();return V}hidden(t){return t.hid>=0||t.low>0}hold(t,e,n,s){let r=Rt(t.x-e,t.z-n);if(r<.001||r>3.5||this.lobby)return;let o=s+.32;if(this.inWall(e,n,o))return;let a=this.inWall(t.x,t.z,o);for(let l=1,c=Math.ceil(r/.06);l<c&&!a;l++)a=this.inWall(e+(t.x-e)*l/c,n+(t.z-n)*l/c,o);a&&(t.x=e,t.z=n,t.vx!==void 0&&(t.vx*=-.2,t.vz*=-.2))}inWall(t,e,n){return this.G[this.cell(t,e)].some(s=>s.h>2.6&&!s.m&&n<s.h&&t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1)}movers(){let t=[[this.m,0]];for(let e of this.ps)!e.remote&&!e.out&&!e.away&&e.hid<0&&(!this.guest||e===this.me)&&t.push([e,e.y]);if(!this.guest){for(let e of this.c)e.k==="teeth"&&t.push([e,0]);this.cc&&t.push([this.cc,0]),this.u?.s==="creep"&&t.push([this.u,0])}return this.guest?t.slice(1):t}step(t,e){if(this.over)return;let n=this.movers().map(([s,r])=>[s,s.x,s.z,r,s.hid]);this.step1(t,e);for(let[s,r,o,a,l]of n)s.hid===l&&!(s===this.u&&s.s!=="creep")&&this.hold(s,r,o,Math.min(a,s.y??0))}step1(t,e){this.t+=t;for(let n of this.ps){let s=e[n.id]||K_;if(n.remote||this.guest&&n!==this.me){!this.guest&&!n.away&&this.act(n,s);continue}if(!n.away){if(n.out){this.ghost(t,n,s);continue}this.move(t,n,s),this.trolley(t,n,s),this.guest||this.act(n,s)}}if(this.doors(t),this.guest){this.time-=this.lobby?0:t;return}if(this.lobby){this.things(t),this.screams(t),this.tangle(t);return}this.time-=t,this.things(t),this.toys(t);for(let n of this.ps)n.safe=Math.max(0,n.safe-t),(n.vt-=t)<=0&&n.voice>.22&&!n.out&&!n.away&&(n.vt=.5,this.noise(3.5+n.voice*13,n.x,n.z,"voice"));this.maker(t),this.u&&this.understudy(t);for(let n of this.c)n.k==="teeth"?this.teeth(t,n):this.spot(t,n);this.happen(t),this.copycat(t),this.tangle(t),this.screams(t);for(let n of this.live()){let s=this.st[n.id];this.hidden(n)&&(s.hid+=t),n.dance&&(s.dance+=t)}if(this.chime-=t,this.dim-=t,this.phase==="steal"&&this.time<=0)this.money>=this.quota?this.escape():this.end("late");else if(this.phase==="escape"){let n=this.L.exit;for(let s of this.live())if(Rt(s.x-n.x,s.z-n.z)<n.r&&s.y<1.4&&!s.carried){for(let r of s.sack)this.bankIt(r,s);s.sack=[],s.hold&&he[s.hold.k]&&(this.bankIt(s.hold,s),s.hold=null),s.away=!0,this.say("away",{p:s.id}),this.m.tgt===s.id&&this.go("patrol",{path:[],tgt:null}),this.check()}this.time<=0&&!this.over&&this.end(this.ps.some(s=>s.away)?"win":"shut")}}headOf(t,e){let n=e?.82:-.82,s=Math.sin(t.ry),r=Math.cos(t.ry);return[t.x+r*n+s*.1,1.75,t.z-s*n+r*.1]}screams(t){this.L.racks.forEach((e,n)=>{let s=e.sc;if(!s||s.done)return;let[r,o,a]=this.headOf(e,s.w),l=this.live().find(c=>!c.crouch&&!this.hidden(c)&&!c.carried&&!c.hang&&c.y<1&&Rt(c.x-r,c.z-a)<1.75);s.t=l?s.t+t:Math.max(0,s.t-t),!(s.t<.22)&&(s.done=1,this.say("scream",{p:l.id,id:n,w:s.w,x:r,y:o,z:a}),this.lobby||(this.noise(27,r,a,"scream"),this.st[l.id].scare=(this.st[l.id].scare||0)+1))})}tangle(t){let e=this.kn||=new Map,n=this.ps,s=r=>!r.out&&!r.away&&!r.carried&&r.hid<0&&r.by<0&&r.grabs<0;for(let r=0;r<n.length;r++)for(let o=r+1;o<n.length;o++){let a=n[r],l=n[o],c=a.id+"-"+l.id,h=e.get(c)||{x:0,cd:6,on:0};e.set(c,h);let u=l.x-a.x,f=l.z-a.z,d=Rt(u,f),m=Math.atan2(u,f);if(h.on){h.t+=t,d>.25&&(h.sum+=_s(m-h.last),h.last=m),(!s(a)||!s(l)||d>8||h.t>18||Math.abs(h.sum)>5.4)&&(h.on=0,h.cd=28,a.tan=l.tan=-1,this.say("untangle",{p:a.id,q:l.id}));continue}if((h.cd-=t)>0||!s(a)||!s(l)||a.tan>=0||l.tan>=0||d>4.5){h.x=0;continue}let x=a.tr,g=l.tr,p=[a.x-x.x,a.z-x.z],b=[l.x-g.x,l.z-g.z],_=p[0]*b[1]-p[1]*b[0],v=0;if(Rt(...p)>.45&&Rt(...b)>.45&&Math.abs(_)>.08){let C=g.x-x.x,E=g.z-x.z,T=(C*b[1]-E*b[0])/_,I=(C*p[1]-E*p[0])/_;v=T>.02&&T<.98&&I>.02&&I<.98}h.x=v?h.x+t:0,h.x>.06&&(Object.assign(h,{on:1,t:0,sum:0,last:m,x:0}),a.tan=l.id,l.tan=a.id,this.st[a.id].knot++,this.st[l.id].knot++,this.say("tangle",{p:a.id,q:l.id}),this.noise(9,a.x,a.z,"tangle"))}}copycat(t){let e=this.R,n=this.cc;if(!n){if(this.phase!=="steal"||(this.cp-=t)>0)return;let h=this.live().filter(p=>!p.carried&&p.hid<0),u=p=>Math.min(60,...this.ps.filter(b=>b!==p&&!b.out&&!b.away).map(b=>Rt(b.x-p.x,b.z-p.z))),f=[...h].sort((p,b)=>u(b)-u(p))[0];if(!f){this.cp=8;return}let d=this.ps.filter(p=>p!==f),m=d.length?d[Math.floor(e()*d.length)]:f,x=this.cells.filter(p=>{let b=Rt(se(p)-f.x,re(p)-f.z);return b>7&&b<19&&!this.L.boxes.some(_=>se(p)>_.x0-.5&&se(p)<_.x1+.5&&re(p)>_.z0-.5&&re(p)<_.z1+.5)&&!this.live().some(_=>this.los(_.x,1.5,_.z,se(p),1.3,re(p)))}),g=x[Math.floor(e()*x.length)];if(g===void 0){this.cp=5;return}this.cc={n:++this.ccn,x:se(g),z:re(g),yaw:0,s:"walk",by:f.id,as:m.id,t:48,path:[],re:0,walk:0,sp:0,talk:2+e()*3,act:0};return}n.t-=t;let s=this.P(n.by);if(n.s==="bite"){n.sp=0,n.t<=0&&this.uncopy(130);return}if(!s||s.out||s.away||s.carried||this.phase!=="steal"){this.uncopy(40);return}let r=s.x-n.x,o=s.z-n.z,a=Rt(r,o),l=this.los(n.x,1.3,n.z,s.x,s.y+1,s.z);if(n.t<=0&&(a>5||!l)){this.uncopy(70);return}if(n.t<-14){this.uncopy(70);return}(n.talk-=t)<=0&&a<15&&(n.talk=5+e()*5,this.say("mimic",{as:n.as,x:n.x,z:n.z}));let c=n.s!=="walk"?0:l?3.1:.9;if(l&&a<3.3&&n.s==="walk"&&(n.s="act",n.act=2.6+e()*2.2),n.s==="act"){n.sp=0,n.yaw+=_s(Math.atan2(-r,-o)-n.yaw)*Math.min(1,t*6),(n.act-=t)<=0&&(n.s="creep"),a>6&&(n.s="walk");return}if(n.s==="creep"&&(a>6||!l)&&(n.s="walk"),a<1.05&&s.y<1&&l&&!this.hidden(s)){n.s="bite",n.t=1.1,n.yaw=Math.atan2(-r,-o),this.say("copybite",{p:s.id,as:n.as,x:n.x,z:n.z}),this.drop(s),this.letGo(s);let h=0;for(let u of s.sack){let f=h++*2.1;u.gone=!1,u.rest=!1,u.p=[s.x,1,s.z],u.v=[Math.sin(f)*2.4,3,Math.cos(f)*2.4]}s.sack=[],this.push(s,r/(a||1)*7,2.4,o/(a||1)*7,1),this.noise(28,n.x,n.z,"copycat"),this.st[s.id]&&(this.st[s.id].fool=(this.st[s.id].fool||0)+1);return}if(a>c){(n.re-=t)<=0&&(n.re=.45,n.path=l&&this.open(n.x,n.z,s.x,s.z)?[[s.x,s.z]]:this.path(n.x,n.z,s.x,s.z));let h=n.path[0];if(n.sp=0,h){let u=h[0]-n.x,f=h[1]-n.z,d=Rt(u,f)||1;if(d<.3)n.path.shift();else{let m=n.s==="creep"?1.7:2.7,x=Math.min(d,m*t);n.x+=u/d*x,n.z+=f/d*x,n.walk+=x,n.sp=m,n.yaw+=_s(Math.atan2(-u,-f)-n.yaw)*Math.min(1,t*8),this.solid(n,.24,0),this.keep(n)}}}}uncopy(t){let e=this.cc;e&&(this.say("copygone",{x:e.x,z:e.z}),this.cc=null,this.cp=t+this.R()*70)}happen(t){if(this.phase!=="steal"||(this.nextEv-=t)>0)return;let e=this.R,n=this.mod==="storm"?e()<.75?"thunder":"phone":["chime","phone","dim","slam","phone","chime"][Math.floor(e()*6)];if(this.nextEv=this.mod==="storm"?11+e()*16:60+e()*70,n==="chime"){this.chime=8;let s=this.L.boxes.filter(o=>o.kind==="clock"),r=s[Math.floor(e()*s.length)];this.say("chime",{x:r?.x||0,z:r?.z||0})}else if(n==="thunder")this.chime=3.2,this.say("thunder",{});else if(n==="dim")this.dim=13,this.say("dim",{});else if(n==="slam"){for(let s of this.L.gates)s.leaf&&(s.t=0);this.say("slam",{})}else{let s=this.cells[Math.floor(e()*this.cells.length)],r={x:se(s)+(e()-.5)*4,z:re(s)+(e()-.5)*4};this.solid(r,.3,0),this.fx.push({id:this.fxid++,k:"phone",x:r.x,z:r.z,t:17,w:0,by:-1}),this.say("phone",{x:r.x,z:r.z})}}check(){this.over||this.lobby||this.guest||!this.ps.length||this.live().length||this.end(this.ps.some(t=>t.away)?"win":"caught")}end(t){this.over||(this.over=t,this.say("over",{w:t}))}escape(t){this.phase="escape";{let e=t||this.ps[0],n=this.path(e.x,e.z,this.L.exit.x,this.L.exit.z),s=0,r=[e.x,e.z];for(let o of n)s+=Rt(o[0]-r[0],o[1]-r[1]),r=o;this.time=Math.round(45+s/1.9)}this.m.calm=0,this.say("escape",{p:t?.id}),["patrol","search","hunt"].includes(this.m.s)&&(this.m.path=[]),this.m.sniff=3}ghost(t,e,n){let s=[-Math.sin(e.yaw),-Math.cos(e.yaw)];e.x+=(s[0]*n.f-s[1]*n.s)*5*t,e.z+=(s[1]*n.f+s[0]*n.s)*5*t,this.keep(e),e.y+=((n.up?3:n.down?.5:2)-e.y)*t*2}move(t,e,n){let s=this.m;e.stun=Math.max(0,e.stun-t),n.lampT&&e.arms[0]&&(e.lamp=!e.lamp,this.say("click",{p:e.id}));let r=[-Math.sin(e.yaw),-Math.cos(e.yaw)],o=[-r[1],r[0]],a=r[0]*n.f+o[0]*n.s,l=r[1]*n.f+o[1]*n.s,c=Rt(a,l);c>1&&(a/=c,l/=c);let h=c>.1||n.up||n.down&&e.hang||n.grab||n.throw||n.stash;if(e.still=h||(n.look||0)>1.3?0:e.still+t,e.wish=[a,l],e.sp=0,e.running=!1,n.dance&&(e.dance=e.dance?0:1),e.dance&&(c>.1||n.up||e.stun>0||e.hid>=0||e.hold)&&(e.dance=0),e.dance&&(e.still=0),e.carried){e.x=s.x-Math.sin(s.yaw+1.2)*.7,e.z=s.z-Math.cos(s.yaw+1.2)*.7,e.y=1,this.solid(e,.28,1),e.vx=e.vy=e.vz=0,e.wig=h?Math.min(1,e.wig+t):Math.max(0,e.wig-t*.5);return}if(e.by>=0){let _=this.P(e.by);if(_&&!_.out&&!_.away&&Rt(_.x-e.x,_.z-e.z)<3.2){e.x+=(_.x-Math.sin(_.yaw)*.95-e.x)*.3,e.z+=(_.z-Math.cos(_.yaw)*.95-e.z)*.3,e.y=_.y+.4,this.solid(e,.25,e.y),e.vx=e.vy=e.vz=0,e.hang=e.crouch=!1,e.ground=!1,e.wrig=n.up?e.wrig+t:0;return}}if(e.hid>=0){let _=this.L.hides[e.hid];e.x=_.x,e.z=_.z,e.y=_.type==="peg"?.25:.05,e.vx=e.vy=e.vz=0,e.hang=e.crouch=!1,e.ground=!0;return}e.stun>0&&(a*=.1,l*=.1);let u=(e.hold?he[e.hold.k]?.w||.3:0)+e.sack.reduce((_,v)=>_+(he[v.k]?.w||.5)*.5,0)+(e.grabs>=0?1.6:0),f=(e.crouch?1.75:n.run&&!e.tired&&c>.1&&e.leg?5.4:3.2)*(e.leg?e.leg===2?.88:1:.7)*(e.bit?.75:1)*(e.tan>=0?.82:1)*(e.burst>0?1.16:1)/(1+u*.1);e.burst=Math.max(0,e.burst-t),e.air=e.ground?0:Math.max(0,(e.air||0)-t),e.running=e.ground&&!!n.run&&!e.tired&&c>.1&&!!e.leg&&!e.crouch&&e.stun<=0,e.running?(e.stam-=t/(8+3*e.up.legs),e.stam<=0&&(e.stam=0,e.tired=1)):(e.stam=Math.min(1,e.stam+t/8),e.stam>.35&&(e.tired=0));let d=e.tr,m=e.x,x=e.y,g=e.z;if(e.hang?(e.grip-=e.y>.6?t/(12+4*e.up.string)*(1+u*.15):0,e.grip<=0?(e.grip=0,e.noGrip=1,e.hang=!1,this.say("grip",{p:e.id})):(n.down||!n.up&&e.y<.85&&e.vy<1.2&&e.y-this.floorAt(e.x,e.z,e.y+.2)<.85)&&(e.hang=!1,e.soft=1)):(e.grip=Math.min(1,e.grip+t/5),e.grip>.35&&(e.noGrip=0)),e.upT=n.up?(e.upT||0)+t:0,n.hop&&e.ground&&!e.hang&&!e.low&&e.stun<=0&&(e.vy=3.7,e.ground=!1,e.soft=1,this.say("hop",{p:e.id})),n.up&&!e.hang&&e.stun<=0&&!e.low&&!e.noGrip&&(e.upT>.14||e.y>.7)&&(e.hang=!0,e.ground=!1,this.say("up",{p:e.id})),e.hang){e.crouch=!1;let _=n.up?2.9/(1+u*.2):0;e.vy+=(_-e.vy)*(1-Math.exp(-t*8));let v=(2.75+e.up.string*.5)*(1-.75*d.v),C=d.x+a*v,E=d.z+l*v;e.vx+=((C-e.x)*7-e.vx*2.6)*t,e.vz+=((E-e.z)*7-e.vz*2.6)*t,e.y+=e.vy*t,e.y>2.95&&(e.y=2.95,e.vy=0)}else{let _=1-Math.exp(-t*(e.ground?e.stun>0?4:14:e.air>0?1.5:4.5));e.vx+=(a*f-e.vx)*_,e.vz+=(l*f-e.vz)*_,e.vy-=this.g*t,e.y+=e.vy*t,e.y>3.3&&(e.y=3.3,e.vy=Math.min(0,e.vy)),e.crouch=!!n.down||e.low>0}if(c>.1&&e.y<1&&!e.hang)for(let _ of this.L.gates){let v=_.vert,C=v?_.x-e.x:_.z-e.z,E=v?_.z-e.z:_.x-e.x,T=v?a:l,I=v?l:a,w=Rt(a,l);if(Math.abs(C)>1.1||Math.abs(E)>1.1||Math.abs(E)<.3||Math.abs(T)<.8*w||Math.abs(C)>.3&&T*C<0||I*E<-.45*w)continue;let y=Math.sign(E)*Math.min(Math.abs(E)-.28,1.9*t);v?e.z+=y:e.x+=y;break}e.x+=e.vx*t,e.z+=e.vz*t,e.y<1.9&&this.swing(e,.3,e);let p=this.solid(e,.3,e.y,e.crouch&&e.y<.3);if(this.keep(e),p){let _=Rt(e.vx,e.vz);e.vx=(e.x-m)/t,e.vz=(e.z-g)/t;let v=Rt(e.vx,e.vz);v>9&&(e.vx*=9/v,e.vz*=9/v),e.hang&&_>3.2&&(this.say("bump",{p:e.id,n:_}),this.noise(_*1.6,e.x,e.z,"bump"))}if(e.tan>=0){let _=this.P(e.tan);if(_&&!_.out&&!_.away){let v=_.x-e.x,C=_.z-e.z,E=Rt(v,C);if(E>1.9){let T=Math.min((E-1.9)*.5,7*t);e.x+=v/E*T,e.z+=C/E*T,this.solid(e,.3,e.y,e.crouch&&e.y<.3),this.keep(e)}}}if(e.low=0,e.crouch&&e.y<.3)for(let _ of this.L.boxes)_.crawl&&e.x>_.x0-.12&&e.x<_.x1+.12&&e.z>_.z0-.12&&e.z<_.z1+.12&&(e.low=_.crawl);if(e.fly>0){e.fly-=t;let _=this.m;!this.guest&&!this.lobby&&Rt(e.x-_.x,e.z-_.z)<.95&&e.y<2.7&&!["sleep","dizzy","slip"].includes(_.s)&&(e.fly=0,this.freeAll(),this.go("dizzy",{dur:5,tgt:null}),this.say("bonk",{x:_.x,z:_.z,by:"friend"}))}let b=e.low?0:this.floorAt(e.x,e.z,Math.max(x,e.y));if(e.y<=b){let _=-e.vy;!e.ground&&_>3.6&&(this.say("land",{p:e.id,n:_}),this.noise(_*(e.soft?.6:1.3)*(1-.18*e.up.felt),e.x,e.z,"thud")),e.soft=0,e.y=b,e.vy=0,n.up||(e.hang=!1),e.ground=!e.hang}else e.hang||(e.ground=e.y<b+.02);if(e.hang){let _=6.3+e.up.string,v=Y_-e.y-1.9,C=Math.sqrt(Math.max(1,_*_-v*v)),E=e.x-d.x,T=e.z-d.z,I=Rt(E,T);e.tight=I/C,I>C&&(e.x=d.x+E/I*C,e.z=d.z+T/I*C)}else e.tight=0;if(e.ground){let _=Rt(e.x-m,e.z-g)/t;e.sp=_;let v=Math.floor(e.walk/1.15);e.walk+=_*t,Math.floor(e.walk/1.15)>v&&(this.say("step",{p:e.id,run:e.running,soft:e.crouch,peg:e.leg===2}),e.crouch||this.noise((e.running?9:3.2)*(e.leg===2?1.5:1)*(1-.18*e.up.felt),e.x,e.z,"step"),e.sack.length&&e.running&&(this.say("rattle",{p:e.id}),this.noise(7+e.sack.length*1.5,e.x,e.z,"sack")))}else e.sp=Rt(e.vx,e.vy,e.vz)}eyeH(t){return t.low?Math.max(.34,t.low-.2):t.crouch?.85:t.hid>=0&&this.L.hides[t.hid].type==="peg"?1.5:Z_}eye(t){return[t.x,t.y+this.eyeH(t),t.z]}dir(t){let e=Math.cos(t.pitch);return[-Math.sin(t.yaw)*e,Math.sin(t.pitch),-Math.cos(t.yaw)*e]}act(t,e){if(t.out){t.aim=null;return}let n=this.eye(t),s=this.dir(t);if(t.carried){t.aim=null,t.wig>.9&&(t.carried=!1,t.wig=0,this.push(t,0,0,0,0),t.safe=5,this.go("dizzy",{dur:3.2,tgt:null}),this.say("wriggle",{p:t.id}));return}if(t.by>=0){if(t.aim=null,t.wrig>.8){t.wrig=0;let a=this.P(t.by);this.letGo(a),this.say("wriggle",{p:t.id,by:"friend"})}return}if(t.bit){if(t.aim=null,e.grab&&++t.pry>=5){let a=this.c[t.bit-1];t.pry=0,a&&this.spit(a,t,s)}if(e.grab&&this.say("pry",{p:t.id}),e.grab)return}if(t.grabs>=0){t.aim=null;let a=this.P(t.grabs);!a||a.by!==t.id||Rt(a.x-t.x,a.z-t.z)>3.2||a.out||a.hid>=0||!t.arms[1]?this.letGo(t):e.throw?(this.letGo(t),a.fly=1.4,this.push(a,s[0]*10+t.vx*.5,Math.max(1.5,s[1]*8+3.4),s[2]*10+t.vz*.5,.5),this.st[t.id].toss++,this.say("yeet",{p:a.id,by:t.id}),this.noise(8,t.x,t.z,"throw")):e.grab&&(this.letGo(t),this.push(a,0,0,0,0));return}if(e.eq!==void 0&&e.eq!==null&&(t.eq=e.eq&&t.toys[e.eq]>0&&(t.arms[1]||e.eq==="glue")&&!this.lobby?t.eq===e.eq?null:e.eq:null),t.hid>=0){t.aim=null,(e.grab||!t.remote&&(e.up||e.throw))&&this.unhide(t);return}if(t.aim=t.stun>0?null:this.target(t,n,s),e.throw&&t.hold){let a=t.hold,l=9.5/(1+(he[a.k]?.w||.3)*.35);this.drop(t),a.v=[s[0]*l+t.vx*.5,s[1]*l+1.6,s[2]*l+t.vz*.5],this.say("throw",{p:t.id})}else if(e.throw&&t.eq)t.eq=null;else if(e.grab&&t.stun<=0)if(t.hold){let a=t.hold;this.drop(t),a.v=[t.vx*.4,0,t.vz*.4],this.say("place",{p:t.id})}else t.eq?this.play(t,n,s):t.aim&&this.use(t,t.aim);if(e.stash&&this.lobby&&t.aim?.q){this.give(t,t.aim.q);return}if(e.stash&&t.hold&&he[t.hold.k])if(he[t.hold.k].big)this.say("no",{p:t.id,why:"Too big for the sack"});else if(t.sack.length>=4+t.up.sack*2)this.say("no",{p:t.id,why:"Sack is full"});else{let l=t.hold;this.drop(t),t.sack.push(l),l.gone=!0,l.rest=!0,this.say("stash",{p:t.id,k:l.k})}let r=this.L.hatch,o=Rt(t.x-r.x,t.z-r.z);if(t.home=o<r.r+.6&&t.y<1,t.home){if(t.sack.length){for(let a of t.sack)this.bankIt(a,t);t.sack=[]}e.leave&&!t.hold&&this.phase==="steal"&&this.money>=this.quota&&this.escape(t)}}letGo(t){if(!t||t.grabs<0)return;let e=this.P(t.grabs);t.grabs=-1,e&&(e.by=-1,e.wrig=0)}drop(t){let e=t.hold;e&&(t.hold=null,e.held=-1,e.lp=t.id,e.rest=!1,e.v=[0,0,0])}bankIt(t,e){t.gone=!0,t.held=-1;let n=Math.max(1,Math.round(t.val));this.money+=n,this.say("cash",{p:e?.id,k:t.k,n}),this.money>=this.quota&&!this.met&&(this.met=1,this.say("quota"));let s=this.phase!=="steal"?this.heat:this.money>=this.quota*4?3:this.money>=this.quota*2.5?2:this.money>=this.quota*1.5?1:0;s>this.heat&&(this.heat=s,this.ht=12,this.say("heat",{n:s}))}target(t,e,n){let s=null,r=null,o=1e9,a=t.hang?3.1:2.6,l=(c,h,u,f,d)=>{let m=c-e[0],x=h-e[1],g=u-e[2],p=m*n[0]+x*n[1]+g*n[2];if(p<.1||p>a)return;let b=Rt(m-n[0]*p,x-n[1]*p,g-n[2]*p);b<f&&b*2+p*.4<o&&(o=b*2+p*.4,r=d,s=[c,h,u])};for(let c of this.loot)!c.gone&&c.held<0&&c.box<0&&l(c.p[0],c.p[1]+.18,c.p[2],.38,{o:c});for(let c of this.L.boxesIn)c.open||l(c.x,c.y,c.z,.6,{c});for(let c of this.L.hides)c.by<0&&l(c.x,1.35,c.z,c.type==="peg"?.32:.75,{h:c});if(t.arms[1]&&t.grabs<0)for(let c of this.ps)c!==t&&!c.out&&!c.away&&c.hid<0&&c.by<0&&c.grabs!==t.id&&!c.carried&&l(c.x,c.y+1,c.z,.42,{q:c});for(let c of this.L.stations)l(c.x,c.y+.15,c.z,.45,{s:c});if(this.m.s==="sleep"&&!this.m.robbed&&l(this.m.x,.8,this.m.z,.8,{m:1}),r&&!this.lobby&&(r.o||r.q||r.c||r.h||r.m)){let c=1-.25/Math.max(.3,Rt(s[0]-e[0],s[2]-e[2]));if(!this.los(e[0],e[1],e[2],e[0]+(s[0]-e[0])*c,s[1],e[2]+(s[2]-e[2])*c,1))return null}return r}use(t,e){if(e.q){let s=e.q;this.letGo(s),t.grabs=s.id,s.by=t.id,s.hang=!1,s.wrig=0,t.eq=null,this.say("nab",{p:s.id,by:t.id});return}if(e.s){this.say("station",{p:t.id,id:e.s.id,kind:e.s.type,n:e.s.n});return}if(e.m){this.m.robbed=1,this.bankIt({val:60,k:"wallet"},t),this.say("pick",{p:t.id});return}if(e.h){let s=e.h,r=this.m.tgt===t.id&&this.m.s==="chase"&&(this.m.lost||0)<1.3;s.by=t.id,s.open=1,t.hid=s.id,t.eq=null,t.still=0,t.hold&&this.drop(t),t.vx=t.vz=0,t.yaw=s.ry+Math.PI,t.pitch=0,t.x=s.x,t.z=s.z,this.say("hide",{p:t.id,id:s.id,yaw:t.yaw,x:s.x,z:s.z}),this.noise(3,s.x,s.z,"door"),r&&(this.m.knows=t.id);return}if(e.c){if(e.c.open=1,this.say("open",{p:t.id,id:e.c.id,x:e.c.x,z:e.c.z}),this.noise(4.5,e.c.x,e.c.z,"creak"),e.c.has==="jack")this.say("jack",{p:t.id,id:e.c.id}),this.noise(22,e.c.x,e.c.z,"jack");else for(let s of this.loot)s.box===e.c.id&&(s.box=-1,s.p[1]=e.c.y);e.c.has||this.say("empty",{p:t.id});return}let n=e.o;if(n.k==="limb"){let s=this.P(n.who)||t;if(s!==t&&n.part!=="head"&&Rt(s.x-t.x,s.z-t.z)>3){t.hold=n,n.held=t.id,n.rest=!1,this.say("grab",{p:t.id,k:"limb"});return}if(n.part==="head"){t.hold=n,n.held=t.id,n.rest=!1,this.say("grab",{p:t.id,k:"limb"});return}this.mend(s,n);return}if(n.toy){if(t.toys[n.k]>=9)return;t.toys[n.k]+=sn[n.k].per,n.gone=!0,this.say("toy",{p:t.id,k:n.k});return}if(!t.arms[1]&&he[n.k].big){this.say("no",{p:t.id,why:"You need both hands"});return}t.hold=n,n.held=t.id,n.rest=!1,n.grace=.8,n.hv=[0,0,0],this.say("grab",{p:t.id,k:n.k,v:Math.round(n.val)}),n.k==="chicken"&&this.noise(6,t.x,t.z,"chicken")}hurt(t){return t.arms[1]?t.arms[0]?t.leg?null:["leg","leg","leg"]:[0,"left arm","arm"]:[1,"right arm","arm"]}worn(t){return this.hurt(t)||(t.arms[1]===2?[1,"right arm","arm"]:t.arms[0]===2?[0,"left arm","arm"]:t.leg===2?["leg","leg","leg"]:null)}price(t){return J_[t]+5*Math.min(6,this.night-1)}restring(t){let e=this.worn(t);if(!e)return this.say("no",{p:t.id,why:"All your strings are fine"});let n=this.price(e[2]);if(t.cash<n)return this.say("no",{p:t.id,why:`A new ${e[1]} costs $${n}. Try the scrap box`});t.cash-=n,e[0]==="leg"?t.leg=1:t.arms[e[0]]=1,this.say("fixed",{p:t.id,part:e[0],paid:n})}scrap(t){let e=this.hurt(t);if(!e)return this.say("no",{p:t.id,why:this.worn(t)?"You already look ridiculous":"You\u2019re not missing anything"});e[0]==="leg"?t.leg=2:t.arms[e[0]]=2,this.say("scrap",{p:t.id,part:e[0]})}mend(t,e){e.part==="leg"?t.leg=e.junk?2:1:t.arms[e.part]=e.junk?2:1,e.gone=!0,e.held=-1,this.say("fixed",{p:t.id,part:e.part})}unhide(t){let e=this.L.hides[t.hid];if(!e)return;e.by=-1,e.open=1,t.hid=-1;let n={x:e.fx,z:e.fz};this.solid(n,.3,0),t.x=n.x,t.z=n.z,t.y=0,t.safe=Math.max(t.safe,.4),this.say("unhide",{p:t.id,id:e.id,x:t.x,z:t.z}),e.type==="ward"&&this.noise(4,e.x,e.z,"door")}push(t,e,n,s,r){t.vx=e,t.vy=n,t.vz=s,t.stun=Math.max(t.stun,r),t.hang=!1,n>0&&(t.ground=!1,t.air=1.5),t.remote&&this.say("push",{p:t.id,vx:e,vy:n,vz:s,stun:r,x:t.x,y:t.y,z:t.z})}buy(t,e){let n=Gn[t],s=sn[t],r=n?n.$*(e.up[t]+1):s.$;if(n&&e.up[t]>=3)return this.say("no",{p:e.id,why:"You have the best one"});if(e.cash<r)return this.say("no",{p:e.id,why:`You need $${r-e.cash} more`});e.cash-=r,n?e.up[t]++:e.toys[t]+=s.per,this.say("bought",{p:e.id,id:t})}give(t,e){let n=Math.min(10,t.cash);if(n<1)return this.say("no",{p:t.id,why:"Your pockets are empty"});t.cash-=n,e.cash+=n,this.say("gave",{p:e.id,by:t.id,n})}play(t,e,n){let s=t.eq,r=this.m;if(!s||t.toys[s]<=0)return;if(s==="glue"){let c=this.worn(t)?.[0]??null;if(c===null){this.say("no",{p:t.id,why:"You\u2019re all in one piece"});return}let h=this.loot.find(u=>u.k==="limb"&&!u.gone&&u.who===t.id&&u.part===c)||{part:c};t.toys.glue--,t.toys.glue||(t.eq=null),this.mend(t,h);return}if(t.toys[s]--,t.toys[s]||(t.eq=null),s==="popgun"){this.say("pop",{p:t.id,e,l:n}),this.noise(7,t.x,t.z,"pop");let c=(d,m,x,g,p)=>{let b=1e9;for(let _=0;_<=6;_++){let v=m+(x-m)*_/6,C=d-e[0],E=v-e[1],T=g-e[2],I=C*n[0]+E*n[1]+T*n[2];I>.2&&I<16&&Rt(C-n[0]*I,E-n[1]*I,T-n[2]*I)<p&&(b=Math.min(b,I))}return b<1e9&&this.los(e[0],e[1],e[2],d,x*.7,g,1)?b:1e9},h=[[c(r.x,.5,2.6,r.z,.6),"m"]];this.u?.s==="creep"&&h.push([c(this.u.x,.4,1.7,this.u.z,.5),"u"]),this.cc&&this.cc.s!=="bite"&&h.push([c(this.cc.x,.5,1.6,this.cc.z,.38),"cc"]);for(let d of this.c)d.s!=="off"&&h.push([d.k==="spot"?c(d.x,3.1,3.8,d.z,.6):c(d.x,.1,.5,d.z,.35),d]);for(let d of this.live())d!==t&&d.hid<0&&h.push([c(d.x,d.y+.3,d.y+1.6,d.z,.4),d]);h.sort((d,m)=>d[0]-m[0]);let[u,f]=h[0];if(u<1e9){let d=this.st[t.id];if(f==="cc"||(f==="m"||f==="u"||f?.k?d.bonk++:d.ff++),f==="cc"){let m=this.cc;d.bonk++,d.sharp||(d.sharp=0),d.sharp++,this.say("copyhit",{p:t.id,x:m.x,z:m.z,as:m.as});let x=["mic","glove","whistle","trophy"][Math.floor(this.R()*4)];this.loot.push({id:this.loot.length,k:x,xtra:1,val:x==="trophy"?70:45,p:[m.x,1.1,m.z],v:[0,3,0],rest:!1,box:-1,ry:0,gone:!1,held:-1}),this.uncopy(130)}else f?.k?f.k==="spot"?(f.s="off",f.t=28,this.say("pop2",{x:f.x,z:f.z})):this.spit(f,this.P(f.by),n,26):f==="m"?(this.freeAll(),this.go("dizzy",{dur:6.5,tgt:null}),this.say("bonk",{x:r.x,z:r.z})):f==="u"?this.banish("bonk"):(this.push(f,n[0]*5,3,n[2]*5,1.1),this.drop(f),this.say("bonked",{p:f.id,x:f.x,z:f.z}))}return}let o=t.x+n[0]*1.1,a=t.z+n[2]*1.1,l={x:o,z:a};this.solid(l,.2,.1),this.fx.push({id:this.fxid++,k:s,x:l.x,z:l.z,t:{music:20,marbles:90,monkey:15}[s],w:s==="monkey"?2.5:0,by:t.id}),this.say("put",{p:t.id,k:s,x:l.x,z:l.z})}freeAll(){for(let t of this.ps)t.carried&&(t.carried=!1,t.wig=0,this.push(t,0,0,0,0),t.safe=4)}toys(t){let e=this.m;for(let n of this.fx){n.t-=t;let s=Rt(n.x-e.x,n.z-e.z);if(n.k==="phone"&&(n.w-=t,n.w<=0)){n.w=2.4,this.say("ring",{x:n.x,z:n.z}),s<40&&["patrol","search","hunt"].includes(e.s)&&this.go("lured",{path:this.path(e.x,e.z,n.x,n.z),fx:n.id});for(let r of this.c)r.k==="teeth"&&r.s==="idle"&&Rt(r.x-n.x,r.z-n.z)<9&&(r.wake=1)}if(n.k==="monkey"&&(n.w-=t,n.w<=0&&(n.w=.45,this.say("monkey",{x:n.x,z:n.z}),s<24&&!["sleep","dizzy","slip","snip","carry","lured"].includes(e.s)&&!(e.s==="chase"&&s>9)&&this.go("lured",{path:this.path(e.x,e.z,n.x,n.z),fx:n.id}))),n.k==="music"&&s<7&&!["sleep","dizzy","slip"].includes(e.s)&&(n.w+=t,n.w>(e.s==="chase"?1.6:.9)&&(this.freeAll(),e.robbed=0,this.go("sleep",{dur:Math.max(7,n.t+3),tgt:null}),this.say("sleep",{x:e.x,z:e.z}),n.w=-99)),n.k==="marbles"){if(s<1.15&&!["sleep","dizzy","slip"].includes(e.s)&&e.speed>.5)this.freeAll(),this.go("slip",{dur:5.5,tgt:null}),this.say("slip",{x:e.x,z:e.z}),n.t=0;else for(let r of this.live())if(r.ground&&!r.crouch&&r.sp>2&&r.hid<0&&Rt(n.x-r.x,n.z-r.z)<.95&&(r.id!==n.by||n.t<88)&&r.by<0){this.push(r,r.vx*1.4,3,r.vz*1.4,1.3),this.drop(r),this.say("slipped",{p:r.id,x:r.x,z:r.z}),this.noise(10,r.x,r.z,"fall"),n.t=0;break}}}this.fx=this.fx.filter(n=>n.t>0)}trolley(t,e){let n=e.tr,s=0;if(e.hang){let o=e.wish,a=e.hold&&he[e.hold.k]?.w||0,l=(3.7+e.up.trolley*.8)*(e.burst>0?1.5:1)/(1+a*.15)*t*(Rt(...o)>.2?1:0);for(let c=0;c<3&&l>1e-5;c++){let h=n.t<1e-4?n.a:n.t>.9999?n.b:-1;if(h>=0){let m=.5,x=-1;for(let g of this.adj[h]){let p=((se(g)-se(h))*o[0]+(re(g)-re(h))*o[1])/7.5;p>m&&(m=p,x=g)}if(x<0)break;n.a=h,n.b=x,n.t=0}let u=((se(n.b)-se(n.a))*o[0]+(re(n.b)-re(n.a))*o[1])/7.5;if(Math.abs(u)<.42)break;let f=wn(n.t+Math.sign(u)*l/7.5,0,1),d=Math.abs(f-n.t)*7.5;if(n.t=f,l-=d,s+=d,d<1e-6)break}}else{let o=null,a=1e9;for(let[h,u]of this.L.rails){let f=se(h),d=re(h),m=se(u)-f,x=re(u)-d,g=wn(((e.x-f)*m+(e.z-d)*x)/(7.5*7.5),0,1),p=Rt(f+m*g-e.x,d+x*g-e.z);p<a-1e-6&&(a=p,o={a:h,b:u,t:g})}let l=Rt(n.x-e.x,n.z-e.z),c=(6.4+e.up.trolley+Math.max(0,l-4)*6)*t;for(let h=0;h<4&&c>1e-5;h++){let u=n.a===o.a&&n.b===o.b?o.t:n.a===o.b&&n.b===o.a?1-o.t:-1,f=g=>Math.min(this.D[g][o.a]+o.t*7.5,this.D[g][o.b]+(1-o.t)*7.5),d=u>=0?u:n.t*7.5+f(n.a)<(1-n.t)*7.5+f(n.b)?0:1,m=(d-n.t)*7.5,x=Math.min(Math.abs(m),c);if(n.t+=Math.sign(m)*x/7.5,c-=x,s+=x,Math.abs(d-n.t)<1e-5&&u<0){let g=d?n.b:n.a;if(g===o.a||g===o.b)n.a=g,n.b=g===o.a?o.b:o.a,n.t=0;else{let p=this.adj[g][0],b=1e9;for(let _ of this.adj[g])f(_)<b&&(b=f(_),p=_);n.a=g,n.b=p,n.t=0}}else if(u>=0&&Math.abs(m)<=x+1e-6)break}}n.x=se(n.a)+(se(n.b)-se(n.a))*n.t,n.z=re(n.a)+(re(n.b)-re(n.a))*n.t;let r=s/t/4;n.v+=(Math.min(1,r)-n.v)*(1-Math.exp(-t*6)),n.d=(n.d||0)+s,n.d>2.6&&(n.d=0,e.hang&&(this.say("squeak",{p:e.id}),this.noise(Math.max(2,5.2-e.up.trolley*1.6),n.x,n.z,"rail")))}things(t){for(let e of this.ps)if(e.remote&&e.fly>0){e.fly-=t;let n=this.m;!this.lobby&&Rt(e.x-n.x,e.z-n.z)<.95&&e.y<2.7&&!["sleep","dizzy","slip"].includes(n.s)&&(e.fly=0,this.freeAll(),this.go("dizzy",{dur:5,tgt:null}),this.say("bonk",{x:n.x,z:n.z,by:"friend"}))}for(let e of this.loot){if(e.gone||e.box>=0)continue;let n=he[e.k]||{r:.2,w:.3};if(e.held>=0){let r=this.P(e.held);if(!r){e.held=-1;continue}this.carry(e,r,t)}else if(e.rest){if(e.k!=="limb")continue}else{e.v[1]-=this.g*t;let r={x:e.p[0]+e.v[0]*t,z:e.p[2]+e.v[2]*t},o=e.p[1]+e.v[1]*t;if(o<2.2&&this.swing(r,n.r),this.solid(r,n.r,Math.max(o,e.p[1])+.1)){let l=Rt(e.v[0],e.v[2]);l>2&&this.hit(e,l);let c=(r.x-e.p[0])/t,h=(r.z-e.p[2])/t;Math.abs(c-e.v[0])>.5&&(e.v[0]*=-.3),Math.abs(h-e.v[2])>.5&&(e.v[2]*=-.3)}this.keep(r),e.p[0]=r.x,e.p[2]=r.z;let a=this.floorAt(r.x,r.z,e.p[1]+.2);e.p[1]=o,o<=a&&(e.p[1]=a,e.v[1]<-1.8?(this.hit(e,-e.v[1]),e.v[1]*=-.3):e.v[1]=0,e.v[0]*=1-5*t,e.v[2]*=1-5*t,Rt(...e.v)<.15&&(e.rest=!0,e.v=[0,0,0]))}let s=this.L.hatch;if(Rt(e.p[0]-s.x,e.p[2]-s.z)<s.r&&e.p[1]<1.2){if(he[e.k]){let r=this.P(e.held);r&&(r.hold=null),this.bankIt(e,r)}else if(e.k==="limb"){let r=this.P(e.who),o=this.P(e.held);if(r&&(e.part==="head"||e.held>=0))if(o&&(o.hold=null),e.part==="head"){e.gone=!0,e.held=-1,r.out=!1,r.arms=[1,1],r.leg=1,r.x=s.x,r.z=s.z-1.6,r.y=0,r.safe=8;for(let a of this.loot)a.k==="limb"&&a.who===r.id&&(a.gone=!0);this.push(r,0,0,0,0),this.say("revive",{p:r.id})}else this.mend(r,e)}}}}carry(t,e,n){if(e.arms[1]===2&&e.running&&!this.guest&&this.R()<n*.11){this.drop(e),this.say("fumble",{p:e.id});return}let s=he[t.k]||{r:.2,w:.3},r=this.eye(e),o=this.dir(e),a=1.02+s.r,l=15/(1+s.w*.5),c=[r[0]+o[0]*a-t.p[0],Math.max(e.y+.04,r[1]+o[1]*a-.24)-t.p[1],r[2]+o[2]*a-t.p[2]].map(v=>wn(v*l,-9,9)),h=t.hv||[0,0,0];t.grace=Math.max(0,(t.grace||0)-n),t.cd=Math.max(0,(t.cd||0)-n);let u={x:t.p[0]+c[0]*n,z:t.p[2]+c[2]*n},f=u.x,d=u.z,m=t.p[1]+c[1]*n,x=this.floorAt(t.p[0],t.p[2],t.p[1]+.3);m<x&&(m=x),m<2.2&&this.swing(u,s.r*.9,e);let g=Rt(t.p[0]-r[0],t.p[2]-r[2])>1.75+s.r||t.grace>0;this.solid(u,s.r*(g?.7:.9),m,0,g),this.keep(u),g&&(t.cd=Math.max(t.cd,.3));let p=u.x-f,b=u.z-d,_=Rt(p,b);if(_>1e-4&&!t.grace&&!t.cd){let v=-(h[0]*p+h[2]*b)/_;v>4.4&&(t.cd=.6,this.hit(t,v*.8))}t.hv=[(u.x-t.p[0])/n,(m-t.p[1])/n,(u.z-t.p[2])/n],t.p=[u.x,m,u.z],Rt(u.x-r[0],u.z-r[2])>3&&!t.grace?(t.far=(t.far||0)+n,t.far>.9&&(t.far=0,this.guest||(this.drop(e),this.say("lost",{p:e.id})))):t.far=0}hit(t,e){let n=he[t.k];if(!n){this.say("knock",{x:t.p[0],z:t.p[2]});return}if(this.say("loot",{k:t.k,x:t.p[0],y:t.p[1],z:t.p[2],n:Math.min(1,e/8)}),this.noise(4+e*1.6*n.l,t.p[0],t.p[2],n.n),e>3&&(n.f||t.fr)){let s=Math.min(t.val-1,Math.max(n.$,t.val)*Math.min(.5,(e-2.6)*.05*(n.f+(t.fr||0)*.5)));if(s>=1){t.val-=s;let r=this.st[t.held>=0?t.held:t.lp];r&&(r.broke+=s),this.say("dent",{n:Math.round(s),x:t.p[0],y:t.p[1],z:t.p[2]})}}}swing(t,e,n){for(let s of this.L.gates){if(!s.leaf||Math.abs(t.x-s.x)>2.4||Math.abs(t.z-s.z)>2.4)continue;let r=t.x-(s.vert?s.x:s.x-Vf/2),o=t.z-(s.vert?s.z-Vf/2:s.z),a=Math.cos(s.open),l=Math.sin(s.open),c=s.vert?l:a,h=s.vert?a:l,u=s.vert?a:-l,f=s.vert?-l:a,d=r*c+o*h,m=r*u+o*f,x=e+.05;if(d<-.05||d>Vf+e*.4||Math.abs(m)>=x)continue;let g=m<0?-1:1,p=x-Math.abs(m),b=s.open;s.open=wn(s.open-g*Math.min(.14,p/Math.max(.4,d)),-1.9,1.9);let _=p-Math.abs(s.open-b)*Math.max(.4,d);if(_>.001&&t!==this.m&&(t.x+=u*g*_,t.z+=f*g*_),Math.abs(b)<.05&&Math.abs(s.open)>Math.abs(b)){let v=n||{};this.say("door",{x:s.x,z:s.z,big:t===this.m,soft:v.crouch,loc:1}),t!==this.m&&(!this.guest||n===this.me)&&this.noise(v.running?11:v.crouch?2:4.6,s.x,s.z,"door")}s.t=2.2}}doors(t){let e=this.m;["sleep","dizzy","slip"].includes(e.s)||this.swing(e,.45),this.u?.s==="creep"&&this.swing(this.u,.3,{crouch:1}),this.cc&&this.swing(this.cc,.3,{crouch:1});for(let n of this.ps)(n.remote||this.guest&&n!==this.me)&&!n.out&&!n.away&&n.hid<0&&n.y<1.9&&this.swing({x:n.x,z:n.z},.3,n);for(let n of this.L.gates)if(!(!n.leaf||!n.open)&&(n.t-=t,n.t<=0)){let s=n.open;n.open-=Math.sign(s)*Math.min(Math.abs(s),(.5+Math.abs(s)*1.4)*t),Math.abs(n.open)<.02&&(n.open=0,this.say("latch",{x:n.x,z:n.z,loc:1}))}for(let n of this.L.hides)n.open=Math.max(0,n.open-t*1.3)}sees(t){let e=this.m,n=t.x-e.x,s=t.z-e.z,r=Rt(n,s);if(t.safe>0||t.out||t.away||t.carried)return 0;let o=e.s==="chase"&&e.tgt===t.id;if(t.hid>=0)return this.L.hides[t.hid].type==="peg"&&r<6&&t.still<.2&&Math.abs(_s(Math.atan2(n,s)-e.yaw))<1?r:0;if(t.low&&!(o&&r<1.6))return 0;if(r<.1)return .1;let a=(t.lamp&&t.arms[0]?11:5.5)*(t.crouch?.75:1)*(this.phase==="escape"?1.4:1);return r>a||Math.abs(_s(Math.atan2(n,s)-e.yaw))>(o?1.7:.95)&&r>1.5||t.y>2.2&&e.s==="patrol"&&r>6?0:this.los(e.x,2.45,e.z,t.x,t.y+(t.crouch?.6:1.2),t.z)?r:0}walk(t,e){let n=this.m,s=n.path[0];if(!s)return n.speed=0,!0;let r=s[0]-n.x,o=s[1]-n.z,a=Rt(r,o);if(a<.35)return n.path.shift(),!n.path.length;let l=_s(Math.atan2(r,o)-n.yaw);n.yaw+=l*(1-Math.exp(-t*6));let c=n.x,h=n.z,u=Math.abs(l)>1.3?.3:1,f=Math.min(a,e*u*t);n.x+=r/a*f,n.z+=o/a*f,this.solid(n,.42,0),this.keep(n);let d=Rt(n.x-c,n.z-h)/t;if(n.speed=d,d<e*.2*u){if(n.stuck+=t,n.stuck>.7&&(n.stuck=0,n.path.shift(),!n.path.length))return!0}else n.stuck=0;let m=Math.floor(n.walk/1.5);return n.walk+=d*t,Math.floor(n.walk/1.5)>m&&this.say("stomp",{x:n.x,z:n.z,run:e>3}),!1}turn(t,e,n,s=5){let r=this.m;r.yaw+=_s(Math.atan2(t-r.x,e-r.z)-r.yaw)*(1-Math.exp(-n*s))}go(t,e={}){let n=this.m;if(n.s==="inspect"&&(n.hm=0),n.s=t,n.t=0,Object.assign(n,e),t==="spot"){let s=this.P(n.tgt);s&&this.scare(s)}this.say("mood",{s:t,p:n.tgt})}scare(t){t.burst=3,t.stam=1,t.tired=0,t.grip=Math.max(t.grip,.5),t.noGrip=0}far(t,e){let n=[...this.cells].sort((r,o)=>Rt(se(o)-t,re(o)-e)-Rt(se(r)-t,re(r)-e)),s=n[Math.floor(this.R()*4)];return this.path(this.m.x,this.m.z,se(s),re(s))}wander(t,e){this.go("patrol",{path:this.far(t.x,t.z),rest:1.5,calm:e,tgt:null,knows:null})}maker(t){let e=this.m,n=this.phase==="escape";e.t+=t,e.calm=Math.max(0,e.calm-t);let s=(n?1.1:1)*(this.mod==="awake"?1.14:1)+Math.min(.16,(this.night-1)*.04)+this.heat*.045,r=this.live(),o=null,a=1e9;for(let h of r){let u=this.sees(h);h.seen=u,u?(["patrol","hunt","search"].includes(e.s)&&(h.note+=t*(h.still>.35?.45:u<4?1.9:.95)*(h.crouch?.6:1)*(n?1.8:1)),u<a&&(a=u,o=h)):h.note=Math.max(0,h.note-t*.5)}if(["patrol","hunt","search"].includes(e.s)){let h=r.find(f=>f.note>=1);if(h){h.note=0,h.still>.35&&!n?this.go("inspect",{tgt:h.id,path:this.path(e.x,e.z,h.x,h.z),wait:2.6+this.R()*1.6,look:0}):this.go("spot",{tgt:h.id,path:[],speed:0});return}let u=r.find(f=>f.seen&&f.note>.25);u&&this.turn(u.x,u.z,t,4)}let l=this.P(e.tgt),c=l?Rt(l.x-e.x,l.z-e.z):99;switch(e.s){case"patrol":if(this.heat>1&&this.phase==="steal"&&(this.ht-=t)<=0&&r.length){this.ht=this.heat>2?24:38;let h=r[Math.floor(this.R()*r.length)];e.path=this.path(e.x,e.z,h.x+(this.R()-.5)*14,h.z+(this.R()-.5)*14),e.rest=0}if(n&&(e.sniff-=t)<=0&&r.length){e.sniff=5;let h=r.reduce((u,f)=>Rt(u.x-e.x,u.z-e.z)<Rt(f.x-e.x,f.z-e.z)?u:f);h.hid<0&&(e.path=this.path(e.x,e.z,h.x,h.z),e.rest=0)}if(!e.path.length||this.walk(t,(n?3.1:1.95)*s))if(e.speed=0,(e.rest=(e.rest??0)-t)<=0){let h=this.cell(e.x,e.z),u=this.cells.filter(g=>g!==h),f=r[Math.floor(this.R()*r.length)],d=f&&!e.calm&&f.safe<=0?u.filter(g=>Rt(se(g)-f.x,re(g)-f.z)<7.5*1.6):[],m=d.length&&this.R()<.4?d:u,x=m[Math.floor(this.R()*m.length)];e.path=this.path(e.x,e.z,se(x),re(x)),e.rest=.8+this.R()*1.8}else e.yaw+=Math.sin(e.t*1.6)*t*.9;break;case"hunt":this.walk(t,2.8*s)&&this.go("search",{base:e.yaw,checks:1});break;case"search":{if(e.speed=0,e.to){if(!e.at)this.walk(t,2.1)&&(e.at=1,e.t=0,this.say("sniff",{x:e.x,z:e.z}));else{let h=this.L.hides[e.to-1];if(this.turn(h.x,h.z,t,6),e.t>2.2){e.to=e.at=0;let u=this.P(h.by);if(u&&u.hid===h.id&&this.R()<(h.type==="peg"?.12:.3)){this.unhide(u),u.safe=0,this.go("spot",{tgt:u.id,path:[]}),this.say("found",{p:u.id});return}e.base=e.yaw,e.t=2.5}}break}if(e.yaw=e.base+Math.sin(e.t*1.5)*1.5,e.t>1.6&&e.checks>0){e.checks--;let h=this.L.hides.filter(u=>Rt(u.x-e.x,u.z-e.z)<7&&this.L.room[this.cell(u.fx,u.fz)]===this.L.room[this.cell(e.x,e.z)]);if(h.length){let u=h[Math.floor(this.R()*h.length)];e.to=u.id+1,e.at=0,e.path=this.path(e.x,e.z,u.fx,u.fz)}}e.t>4.4&&(this.say("giveup"),this.go("patrol",{path:this.far(e.x,e.z),rest:.3,tgt:null,knows:null,calm:8}));break}case"spot":e.speed=0,l&&this.turn(l.x,l.z,t,10),e.t>.85&&this.go("chase",{path:[],lost:0,re:0,last:l?[l.x,l.z]:[e.x,e.z]});break;case"chase":{if(!l||l.out||l.away){this.go("search",{base:e.yaw,checks:1});break}let h=l.seen;if(h?(e.last=[l.x,l.z],e.lost=0):e.lost=(e.lost||0)+t,l.hid>=0&&e.knows===l.id){let f=this.L.hides[l.hid];(!e.path.length||(e.re-=t)<=0)&&(e.re=.5,e.path=this.path(e.x,e.z,f.fx,f.fz)),this.walk(t,4.1*s),(Rt(e.x-f.fx,e.z-f.fz)<1.3||e.t>9)&&(this.unhide(l),e.knows=null,l.safe=0,this.say("found",{p:l.id}),this.snip(l));break}let u=l.y>2.1;if(h&&this.los(e.x,.4,e.z,l.x,.4,l.z)&&this.open(e.x,e.z,l.x,l.z)?e.path=[[l.x,l.z]]:(e.re=(e.re||0)-t)<=0&&(e.re=.5,e.path=this.path(e.x,e.z,...e.lost>.8?e.last:[l.x,l.z])),u&&c<.8?(e.speed=0,this.turn(l.x,l.z,t)):this.walk(t,4.2*s),u)e.under=c<2.4?e.under+t:0,e.under>2.6&&(e.under=0,this.push(l,0,-2,0,.8),this.say("yank",{p:l.id}));else if(l.hid<0&&this.los(e.x,1.5,e.z,l.x,l.y+.9,l.z,1)&&(c<1.1&&(h||c<.8)||(e.rt=h&&c<1.75&&e.speed<.4?(e.rt||0)+t:0)>.8)){e.rt=0,this.snip(l);break}e.lost>3&&this.go("search",{base:e.yaw,checks:2});break}case"inspect":{if(!l||l.out){this.go("patrol",{path:[]});break}if(l.still<.05&&l.hid<0){this.go("spot",{path:[]});break}if(c>1.5&&l.y<2.1&&e.t<8)e.path.length||(e.path=this.path(e.x,e.z,l.x,l.z)),this.walk(t,1.9);else if(e.speed=0,this.turn(l.x,l.z,t,6),e.look+=t,e.look>.1&&!e.hm&&(e.hm=1,this.say("hm",{p:l.id})),e.look>e.wait)if(l.safe=9,l.hold&&this.R()<.6){let h=l.hold;this.drop(l);let u=this.L.boxes.filter(d=>d.kind==="table"||d.kind==="desk"||d.kind==="dresser"),f=u[Math.floor(this.R()*u.length)];f&&(h.p=[f.x,f.h,f.z],h.rest=!0),this.say("took",{p:l.id}),this.wander(l,14)}else{let h=l.y<1&&this.R()<.12?this.L.racks.map(u=>({r:u,d:Rt(u.x-l.x,u.z-l.z)})).filter(u=>u.d>7).sort((u,f)=>u.d-f.d)[0]:0;h?(l.carried=!0,l.wig=0,l.hang=!1,this.go("carry",{path:this.path(e.x,e.z,se(h.r.i),re(h.r.i)),rack:h.r}),this.say("carry",{p:l.id})):this.wander(l,14)}break}case"carry":if(!l||!l.carried){this.go("patrol",{path:[]});break}if(this.walk(t,2)){l.carried=!1,l.safe=12;let h={x:se(e.rack.i),z:re(e.rack.i)};this.solid(h,.3,0),l.x=h.x,l.z=h.z,l.y=0,this.push(l,0,0,0,0),this.say("hung",{p:l.id}),this.wander(l,14)}break;case"snip":if(e.speed=0,e.t>2.6){let h=l||e;for(let u of this.loot)if(u.k==="limb"&&!u.gone&&u.held<0&&!u.racked&&u.part!=="head"){let f=this.L.racks.map(d=>({r:d,d:Rt(d.x-h.x,d.z-h.z)})).filter(d=>d.d>5).sort((d,m)=>d.d-m.d)[0];f&&(u.p=[f.r.x+Math.sin(f.r.ry)*.6,0,f.r.z+Math.cos(f.r.ry)*.6],u.v=[0,0,0],u.rest=!0,u.racked=1)}this.wander(h,22)}break;case"lured":{let h=this.fx.find(u=>u.id===e.fx);if(!h){this.go("search",{base:e.yaw,checks:0});break}this.walk(t,3.2*s)&&(e.speed=0,this.turn(h.x,h.z,t),(e.w=(e.w||0)+t)>3.5&&(e.w=0,h.t=0,this.say("smash",{x:h.x,z:h.z}),this.go("search",{base:e.yaw,checks:0})));break}case"dizzy":case"slip":e.speed=0,e.t>e.dur&&this.go("search",{base:e.yaw,checks:1});break;case"sleep":e.speed=0,e.t>e.dur&&(this.say("woke"),this.go("patrol",{path:[],rest:2}));break}}snip(t){let e=this.m;this.drop(t),this.letGo(t),t.by>=0&&this.letGo(this.P(t.by)),t.dance=0;let n=t.arms[0]?0:t.arms[1]?1:t.leg?"leg":"head",s=t.x-e.x,r=t.z-e.z,o=Rt(s,r)||1,a=n==="leg"?t.leg===2:n!=="head"&&t.arms[n]===2;if(n==="leg")t.leg=0;else if(n==="head"){t.out=!0;for(let l of t.sack)l.gone=!1,l.rest=!1,l.p=[t.x+this.R()-.5,1,t.z+this.R()-.5],l.v=[this.R()-.5,3,this.R()-.5];t.sack=[]}else t.arms[n]=0;t.eq=null,t.safe=18,this.loot.push({id:this.loot.length,k:"limb",part:n,junk:a?1:0,who:t.id,val:0,p:[t.x,t.y+1,t.z],v:[-r/o*2.5,3,s/o*2.5],rest:!1,box:-1,ry:0,gone:!1,held:-1}),this.push(t,s/o*8,2.6,r/o*8,.45),this.say("snip",{p:t.id,part:n}),this.go("snip",{tgt:t.id}),this.check()}spit(t,e,n,s=32){e&&(e.bit=0);let r={x:t.x+(n?.[0]||0)*2.5,z:t.z+(n?.[2]||0)*2.5},o=e||t;e&&(r.x=e.x+n[0]*2.4,r.z=e.z+n[2]*2.4),this.solid(r,.2,0),this.keep(r);for(let a=1;a>.1&&(this.inWall(r.x,r.z,.3)||!this.los(o.x,.3,o.z,r.x,.3,r.z,1));a-=.25)r.x=o.x+(r.x-o.x)*.6,r.z=o.z+(r.z-o.z)*.6;t.x=r.x,t.z=r.z,t.by=-1,t.s="off",t.t=s,t.wake=0,this.say("spat",{p:e?.id,x:t.x,z:t.z})}teeth(t,e){if(e.t-=t,e.s==="off"){e.t<=0&&(e.s="idle");return}let n=this.live();if(e.s==="bite"){let a=this.P(e.by);if(!a||a.out||a.away||a.hid>=0||!a.bit){a&&(a.bit=0),e.s="off",e.t=12,e.by=-1;return}e.x=a.x,e.z=a.z,(e.n-=t)<=0&&(e.n=.5,this.say("chomp",{p:a.id,x:e.x,z:e.z}),this.noise(8.5,e.x,e.z,"teeth")),e.t<=0&&this.spit(e,a,[Math.sin(e.yaw),0,Math.cos(e.yaw)]);return}if(e.s==="idle"){let a=n.find(l=>!this.hidden(l)&&Rt(l.x-e.x,l.z-e.z)<5.5&&(l.sp>2.2||l.voice>.25)&&l.y<1);if(e.wake||a){e.wake=0;let l=a||n.filter(c=>!this.hidden(c)).sort((c,h)=>Rt(c.x-e.x,c.z-e.z)-Rt(h.x-e.x,h.z-e.z))[0];if(!l)return;e.s="chase",e.by=l.id,e.t=10,e.path=[],e.re=0,this.say("chatter",{x:e.x,z:e.z})}return}let s=this.P(e.by),r=s?Rt(s.x-e.x,s.z-e.z):99;if(!s||s.out||s.away||this.hidden(s)||r>17||e.t<=0||s.still>1.1&&r>1){e.s="idle",e.by=-1,e.t=3;return}(e.re-=t)<=0&&(e.re=.4,e.path=this.los(e.x,.3,e.z,s.x,.9,s.z)&&this.open(e.x,e.z,s.x,s.z)?[[s.x,s.z]]:this.path(e.x,e.z,s.x,s.z),this.say("chatter",{x:e.x,z:e.z,soft:1}));let o=e.path[0];if(o){let a=o[0]-e.x,l=o[1]-e.z,c=Rt(a,l)||1;if(c<.25)e.path.shift();else{let h=Math.min(c,4.2*t);e.x+=a/c*h,e.z+=l/c*h,e.yaw=Math.atan2(a,l),this.solid(e,.16,0,1),this.keep(e)}}r<.7&&s.y<.8&&!s.bit&&s.by<0&&(s.bit=this.c.indexOf(e)+1,s.pry=0,e.s="bite",e.t=12,e.n=0,this.say("latchon",{p:s.id}))}spot(t,e){if(e.t-=t*(e.s==="sweep"?0:1),e.s==="off"){e.t<=0&&(e.s="sweep");return}if(e.s==="hit"){let o=this.P(e.by);o&&!this.hidden(o)&&(e.yaw+=_s(Math.atan2(o.x-e.x,o.z-e.z)-e.yaw)*t*5,e.dist=Rt(o.x-e.x,o.z-e.z)),e.t<=0&&(e.s="sweep",e.by=-1,e.cool=5);return}e.cool=Math.max(0,(e.cool||0)-t),e.a=(e.a||0)+t,e.yaw=e.base+Math.sin(e.a*.43)*1.5,e.dist=5+Math.sin(e.a*.27)*2;let n=e.x+Math.sin(e.yaw)*e.dist,s=e.z+Math.cos(e.yaw)*e.dist,r=this.live().find(o=>!this.hidden(o)&&o.still<.45&&Rt(o.x-n,o.z-s)<1.35&&this.los(e.x,3.4,e.z,o.x,1,o.z));r&&!e.cool?(e.lit+=t)>.5&&(e.lit=0,e.s="hit",e.by=r.id,e.t=5,this.say("spotlit",{p:r.id,x:e.x,z:e.z}),this.noise(34,r.x,r.z,"spotlight")):e.lit=Math.max(0,e.lit-t)}awards(){let t=this.ps,e=this.st,n=(a,l)=>{let c=t.filter(h=>e[h.id]?.[a]>=l).sort((h,u)=>e[u.id][a]-e[h.id][a])[0];return c&&[c,e[c.id][a]]},s=[],r=(a,l,c,h)=>{let u=n(a,l);u&&s.push({id:u[0].id,name:u[0].name,t:c,d:h(Math.round(u[1])),w:s.filter(f=>f.id===u[0].id).length})};if(r("ff",1,"World\u2019s worst friend",a=>`Shot a teammate ${a===1?"once":a+" times"}`),r("toss",1,"Puppet tosser",a=>`Threw a friend ${a===1?"once":a+" times"}`),r("lost",2,"Coming apart",a=>`Lost ${a} body parts`),r("broke",12,"Butterfingers",a=>`Broke $${a} of loot`),r("bite",1,"Chew toy",a=>`Bitten ${a===1?"once":a+" times"}`),r("hid",25,"Professional coward",a=>`Hid for ${a} seconds`),r("scare",2,"Jumpiest puppet",a=>`Screamed at ${a} times`),r("knot",2,"Tangled up",a=>`Got knotted with a friend ${a} times`),r("sharp",1,"Not fooled",()=>"Shot a copycat"),r("fool",1,"So gullible",a=>`Fell for a copycat ${a===1?"once":a+" times"}`),r("bonk",1,"Nose sniper",a=>`${a} perfect ${a===1?"shot":"shots"}`),r("dance",5,"Dance fever",a=>`Danced for ${a} seconds on the job`),r("got",30,"Star thief",a=>`Banked $${a}`),t.length>1){let a=t.find(l=>e[l.id].got<1);a&&s.push({id:a.id,name:a.name,t:"Moral support",d:"Banked nothing at all",w:0})}let o=n("loud",400);return o&&s.push({id:o[0].id,name:o[0].name,t:"Loudest puppet alive",d:"He could hear you from the garden",w:1}),s.sort((a,l)=>a.w-l.w).slice(0,4).map(({w:a,...l})=>l)}watched(){let t=this.u;return this.live().some(e=>{if(e.hid>=0)return!1;let n=t.x-e.x,s=t.z-e.z;return Rt(n,s)>15?!1:Math.abs(_s(Math.atan2(-n,-s)-e.yaw))<.85&&this.los(e.x,e.y+1.4,e.z,t.x,1.3,t.z)})}banish(t){let e=this.u;this.say("banish",{x:e.x,z:e.z,why:t}),e.s="home",e.t=this.mod==="party"?20:65,e.x=e.hx,e.z=e.hz}understudy(t){let e=this.u;if(e.t-=t,e.s==="home"){e.t<=0&&!this.live().some(o=>Rt(o.x-e.x,o.z-e.z)<6)&&(e.s="creep",e.t=90,e.seen=0);return}let n=this.live().filter(o=>o.hid<0&&!o.carried).sort((o,a)=>Rt(o.x-e.x,o.z-e.z)-Rt(a.x-e.x,a.z-e.z))[0];if(!n||e.t<=0)return this.banish("gone");if(e.frozen=this.watched(),e.frozen){let o=this.L.gates.some(a=>Rt(a.x-e.x,a.z-e.z)<1.5);e.seen+=t*(o?4.5:1),e.gr=1.1,e.seen>9&&this.banish("gone");return}if((e.gr=(e.gr||0)-t)>0)return;let s=Rt(n.x-e.x,n.z-e.z);(e.re=(e.re||0)-t)<=0&&(e.re=.4,e.path=this.los(e.x,.4,e.z,n.x,.4,n.z)&&this.open(e.x,e.z,n.x,n.z)?[[n.x,n.z]]:this.path(e.x,e.z,n.x,n.z));let r=e.path[0];if(r){let o=r[0]-e.x,a=r[1]-e.z,l=Rt(o,a)||1;if(l<.3)e.path.shift();else{let c=Math.min(l,2.9*t);e.x+=o/l*c,e.z+=a/l*c,e.walk+=c,e.yaw=Math.atan2(o,a),this.solid(e,.28,0)}}s<1.05&&n.y<1.4&&(this.drop(n),this.push(n,0,0,0,.9),this.say("shriek",{p:n.id,x:e.x,z:e.z}),this.noise(26,e.x,e.z,"shriek"),this.banish("shriek"))}};var bm=F,ba=7*7.5/2,Ma=6*7.5/2,_a=(i,t,e)=>i<t?t:i>e?e:i,gc=Math.hypot;var xm=22,Q_=[1,.9,.42,.55,.4,1.6,.8,.9,1.2,.8,1.2,1.2,1,.8,.62,.7,.72,.55,.42,.7,.33,.6],tb=[0,.5,.8,1.1,.5,.35,.25,.4,.5,.8,.3,.3,.4,.5,.55,.4,.9,.9,.7,.7,.7,.8],Xs=10,xc=Math.round(7*7.5*Xs),Yf=Math.round(6*7.5*Xs),Pi=new Uint8Array(xc*Yf*4),yc=new la(Pi,xc,Yf);yc.magFilter=yc.minFilter=Kn;var qs={lMap:{value:yc},lCol:{value:new ie(1.5,.82,.38)},lMoon:{value:new ie(.34,.5,.95)},tA:{value:null},tN:{value:null},uHaze:{value:0},uAmb:{value:new ie(.05,.06,.1)}},ym=i=>"float["+i.length+"]("+i.map(t=>t.toFixed(3)).join(",")+")",eb=`texture2D(lMap,(p+vec2(${ba.toFixed(3)},${Ma.toFixed(3)}))/vec2(${(ba*2).toFixed(3)},${(Ma*2).toFixed(3)}))`;function Ws(i={}){let t=i.det||1;delete i.det;let e=new ii({color:16777215,roughness:1,metalness:1,...i});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,qs,{uDet:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aC;attribute vec4 aM;uniform float uDet;varying vec3 vLP;varying vec3 vLN;varying vec4 vAC;flat varying vec4 vM;varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vLP=position*uDet;vLN=normal;vAC=aC;vM=aM;vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;varying vec3 vLP;varying vec3 vLN;varying vec4 vAC;flat varying vec4 vM;varying vec3 vWP;uniform sampler2DArray tA;uniform sampler2DArray tN;uniform sampler2D lMap;uniform vec3 lCol;uniform vec3 lMoon;uniform vec3 uAmb;uniform float uHaze;uniform mat3 normalMatrix;
const float REP[${xm}]=${ym(Q_)};const float BMP[${xm}]=${ym(tb)};vec4 LM(vec2 p){return ${eb};}vec3 sN;vec3 sT;vec3 sB;float sBm;vec3 sBase;`).replace("#include <map_fragment>",`float lay=vM.x;bool glowing=lay>=199.;int ly=glowing?0:int(lay+.5);int gr=int(vM.y+.5);vec3 an=abs(vLN);vec3 dx=dFdx(vLP),dy=dFdy(vLP);vec2 uv,gx,gy;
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
if(!(gl_FragColor.r>=0.&&gl_FragColor.g>=0.&&gl_FragColor.b>=0.))gl_FragColor=vec4(0.,0.,0.,1.);gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(24.));}`).replace("#include <fog_fragment>","")},e.customProgramCacheKey=()=>"surf",e}var nb={},Ge=i=>nb[i]||={world:()=>Ws(),prop:()=>Ws({det:1.6}),held:()=>Ws({det:1.6,color:6974058}),skin:()=>Ws({det:2.6}),ghost:()=>Ws({det:2.6,color:9077888}),limb:()=>Ws({det:2.6,emissive:3014560,emissiveIntensity:.4}),gold:()=>Ws({det:1.6,color:16765514,metalness:1,roughness:.55,emissive:9067520,emissiveIntensity:.7}),hot:()=>Ws({det:1.6,emissive:16753183,emissiveIntensity:.16})}[i](),$s=(i,t={})=>new ni({color:i,...t}),Cn={},va=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)};function Mm(i){for(let t in i.parts){Cn[t]={};for(let e in i.parts[t]){let n=i.parts[t][e],s=va(n.p,Uint16Array),r=va(n.n,Int8Array),o=va(n.a,Uint8Array),a=va(n.m,Uint8Array),l=new Float32Array(n.v*3),c=new Int8Array(n.v*4),h=new Uint8Array(n.v),u=new Uint8Array(n.v),f=new Uint8Array(n.v);for(let d=0;d<n.v;d++){for(let m=0;m<3;m++)l[d*3+m]=n.lo[m]+s[d*3+m]/65535*n.sz[m],c[d*4+m]=r[d*3+m];h[d]=o[d],f[d]=a[d*2],u[d]=a[d*2+1]}Cn[t][e]={P:l,N:c,A:h,Mi:f,G:u,I:va(n.i,n.w?Uint32Array:Uint16Array),o:n.o,up:n.up,pal:i.pal}}}Cn.sm_bust&&(Cn.it_bust=Cn.sm_bust),Cn.it_shoes&&(Cn.it_legs=Cn.it_shoes,Cn.it_ears=Cn.it_horn)}var vc=i=>{let t=typeof i=="number"?i:parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]};function on(i,t="",e=null,n=null){let s=Cn[i][t],r=s.P.length/3,o=new Uint8Array(r*4),a=new Uint8Array(r*4);for(let c=0;c<r;c++){let h=s.pal[s.Mi[c]],u=e?.[h.n]||h.c;o[c*4]=u[0],o[c*4+1]=u[1],o[c*4+2]=u[2],o[c*4+3]=s.A[c],a[c*4]=h.l,a[c*4+1]=s.G[c],a[c*4+2]=h.e?_a(h.e*20,1,255):h.r,a[c*4+3]=h.e?0:h.m}let l=s.I;if(n){let c=[];for(let h=0;h<l.length;h+=3)n.includes(s.pal[s.Mi[l[h]]].n)||c.push(l[h],l[h+1],l[h+2]);l=c}return{P:s.P,N:s.N,aC:o,aM:a,I:l,o:s.o,up:s.up}}function oi(i){let t=new Ke;return t.setAttribute("position",new Ze(i.P,3)),t.setAttribute("normal",new Ze(i.N,4,!0)),t.setAttribute("aC",new Ze(i.aC,4,!0)),t.setAttribute("aM",new Ze(i.aM,4)),t.setIndex(new Ze(i.I instanceof Array?new Uint32Array(i.I):i.I,1)),t}var ib={},an=(i,t="")=>ib[i+"|"+t]||=oi(on(i,t)),vm=i=>!!Cn[i],_m=i=>Cn[i],Wn=class{constructor(){this.L=[]}add(t,e=0,n=0,s=0,r=0,o=1,a=null){return this.L.push([t,e,n,s,r,o,a]),this}build(){let t=0,e=0;for(let[f]of this.L)t+=f.P.length/3,e+=f.I.length;let n=new Float32Array(t*3),s=new Int8Array(t*4),r=new Uint8Array(t*4),o=new Uint8Array(t*4),a=new Uint32Array(e),l=0,c=0,h=new bm,u=new me;for(let[f,d,m,x,g,p,b]of this.L){let _=f.P.length/3,v=Math.cos(g),C=Math.sin(g);b&&u.getNormalMatrix(b);for(let E=0;E<_;E++){let T=f.P[E*3],I=f.P[E*3+1],w=f.P[E*3+2],y=f.N[E*4],M=f.N[E*4+1],k=f.N[E*4+2];b&&(h.set(T,I,w).applyMatrix4(b),T=h.x,I=h.y,w=h.z,h.set(y,M,k).applyMatrix3(u).normalize(),y=h.x*127,M=h.y*127,k=h.z*127),T*=p,I*=p,w*=p;let U=(l+E)*3,G=(l+E)*4;n[U]=T*v+w*C+d,n[U+1]=I+m,n[U+2]=-T*C+w*v+x,s[G]=y*v+k*C,s[G+1]=M,s[G+2]=-y*C+k*v}if(r.set(f.aC,l*4),o.set(f.aM,l*4),g&&Math.abs(C)>.7)for(let E=0;E<_;E++){let T=(l+E)*4+1;o[T]===0?o[T]=2:o[T]===2&&(o[T]=0)}for(let E=0;E<f.I.length;E++)a[c+E]=f.I[E]+l;l+=_,c+=f.I.length}return{P:n,N:s,aC:r,aM:o,I:a}}};function oe(i,t,e,n,s=.012,r=255){let[o,a,l=160,c=0,h]=n,u=Math.min(s,i/2.2,t/2.2,e/2.2),f=[],d=[],m=i/2,x=t/2,g=e/2,p=[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]],b=[m,x,g],_={};for(let[T,I]of p){let w=(T+1)%3,y=(T+2)%3;for(let M of[-1,1])for(let k of[-1,1]){let U=[0,0,0],G=[0,0,0,0];U[T]=I*b[T],U[w]=M*(b[w]-u),U[y]=k*(b[y]-u),G[T]=I*127,_[T+","+I+","+M+","+k]=f.length/3,f.push(...U),d.push(...G)}}let v=(T,I)=>{let w=(T+1)%3,y=(T+2)%3;return _[T+","+I[T]+","+I[w]+","+I[y]]},C=[],E=(T,I,w,y)=>{let M=T*3,k=I*3,U=w*3,G=f[k]-f[M],V=f[k+1]-f[M+1],J=f[k+2]-f[M+2],et=f[U]-f[M],Z=f[U+1]-f[M+1],R=f[U+2]-f[M+2];(V*R-J*Z)*y[0]+(J*et-G*R)*y[1]+(G*Z-V*et)*y[2]>0?C.push(T,I,w):C.push(T,w,I)};for(let[T,I]of p){let w=(T+1)%3,y=(T+2)%3,M=[0,0,0];M[T]=I;let k=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U,G])=>{let V=[0,0,0];return V[T]=I,V[w]=U,V[y]=G,v(T,V)});E(k[0],k[1],k[2],M),E(k[0],k[2],k[3],M)}if(u>.001){for(let T=0;T<3;T++){let I=(T+1)%3,w=(T+2)%3;for(let y of[-1,1])for(let M of[-1,1]){let k=[0,0,0],U=[0,0,0],G=[0,0,0];k[T]=-1,U[T]=1;for(let R of[k,U])R[I]=y,R[w]=M;G[I]=y,G[w]=M;let V=v(I,k),J=v(I,U),et=v(w,U),Z=v(w,k);E(V,J,et,G),E(V,et,Z,G)}}for(let T of[-1,1])for(let I of[-1,1])for(let w of[-1,1]){let y=[T,I,w];E(v(0,y),v(1,y),v(2,y),y)}}return To(f,d,C,o,a,l,c,h??(i>=t&&i>=e?0:t>=e?1:2),r)}function To(i,t,e,n,s,r,o,a,l=255){let c=i.length/3,h=new Uint8Array(c*4),u=new Uint8Array(c*4),f=vc(s);for(let d=0;d<c;d++)h.set([f[0],f[1],f[2],typeof l=="function"?l(i[d*3],i[d*3+1],i[d*3+2]):l],d*4),u.set([n,a,r,o],d*4);return{P:new Float32Array(i),N:new Int8Array(t),aC:h,aM:u,I:e}}var qf=(i,t,e,n,s,r=0,o=255)=>To([i,e,r,t,e,r,t,n,r,i,n,r],[0,0,127,0,0,0,127,0,0,0,127,0,0,0,127,0],[0,1,2,0,2,3],s[0],s[1],s[2]??200,s[3]??0,s[4]??0,o),mc=(i,t,e,n,s)=>To([-i/2,e,-t/2,i/2,e,-t/2,i/2,e,t/2,-i/2,e,t/2],[0,n*127,0,0,0,n*127,0,0,0,n*127,0,0,0,n*127,0,0],n>0?[0,2,1,0,3,2]:[0,1,2,0,2,3],s[0],s[1],s[2]??200,s[3]??0,s[4]??0);function Ln(i,t,e,n=12,s=i){let r=[],o=[],a=[];for(let l=0;l<=n;l++){let c=l/n*6.2832,h=Math.cos(c),u=Math.sin(c);if(r.push(h*i,0,u*i,h*s,t,u*s),o.push(h*127,0,u*127,0,h*127,0,u*127,0),l<n){let f=l*2;a.push(f,f+1,f+3,f,f+3,f+2)}}return To(r,o,a,e[0],e[1],e[2]??160,e[3]??0,1)}var bs=(i,t,e,n=0,s=18)=>{let r=[0,0,n],o=[0,0,127,0],a=[];for(let l=0;l<=s;l++){let c=l/s*6.2832;r.push(Math.cos(c)*i,Math.sin(c)*t,n),o.push(0,0,127,0),l&&a.push(0,l,l+1)}return To(r,o,a,e[0],e[1],e[2]??180,e[3]??0,0)},vr=(i,t,e=0,n=0,s=0,r=[0,60,0])=>{let o=new Hs(i,12,8),a=[...o.attributes.position.array],l=[];for(let c=0;c<a.length/3;c++)l.push(a[c*3]/i*127,a[c*3+1]/i*127,a[c*3+2]/i*127,0),a[c*3]+=e,a[c*3+1]+=n,a[c*3+2]+=s;return To(a,l,[...o.index.array],r[0],t,r[1],r[2],0)},dn={b:["The gentleman","The lady"],skin:["#d9a878","#b97f52","#e6c39a","#8f5b38","#5b3522","#f2ede2","#7fb08a","#6f93b8","#c2574a","#d8a53a"],c1:["#5a2f5f","#2f6b4d","#a83c2c","#2d4a7a","#c98a2e","#1f1d22","#e6dcc4","#2f7f86","#b0486a","#7a5230","#6d7a2f","#e0591e"],c2:["#2c2f3a","#e6dcc4","#7a1f22","#c9a24a","#33506e","#4a2a1a","#5b7f4a","#8a5a8f","#d98f9f","#111114"],hair:["#2a1a12","#c96a2a","#5a2c17","#d9b45a","#e9e2d4","#8a2f26","#4f79a0","#7fae5a"],hat:["Own hat","No hat","party","crown","chef","cone","lamp","beanie","horns","fez","pirate","flower","it_duck","it_bucket","it_teapot","it_pan","it_plunger","it_candle","it_melon","it_chicken","it_drum","it_trophy","it_vase","it_bell"],face:["Plain","specs","monocle","patch","clown","mous","beard"]},Zf={party:"Party hat",crown:"Crown",chef:"Chef hat",cone:"Traffic cone",lamp:"Lampshade",beanie:"Propeller cap",horns:"Horned helmet",fez:"Fez",pirate:"Pirate hat",flower:"Flower crown",it_duck:"Duck",it_bucket:"Bucket",it_teapot:"Teapot",it_pan:"Frying pan",it_plunger:"Plunger",it_candle:"Candle",it_melon:"Melon",it_chicken:"Chicken",it_drum:"Drum",it_trophy:"Trophy",it_vase:"Vase",it_bell:"Bell",specs:"Glasses",monocle:"Monocle",patch:"Eyepatch",clown:"Clown nose",mous:"Moustache",beard:"Beard"},wm=["b","skin","c1","c2","hair","hat","face"],_c=i=>{let t=String(i||"").split("-").map(Number);return Object.fromEntries(wm.map((e,n)=>[e,Number.isInteger(t[n])&&t[n]>=0&&t[n]<dn[e].length?t[n]:0]))},wa=i=>wm.map(t=>i[t]||0).join("-"),Ii=["0-0-0-0-0-0-0","1-2-1-1-1-0-0","0-1-3-3-3-7-5","1-2-8-9-6-11-1"],$f={};function bc(i){if($f[i])return $f[i];let t=_c(i),e=["rig_plum","rig_fern"][t.b],n={},s=(r,o)=>r.forEach(a=>n[a]=vc(o));return s(["pt_skin"],dn.skin[t.skin]),s(["ft_coat","ft_dress"],dn.c1[t.c1]),s(["ft_coat2","ft_dress2"],"#"+vc(dn.c1[t.c1]).map(r=>Math.round(r*.72).toString(16).padStart(2,"0")).join("")),s(["ft_trous","ft_collar","ft_apron","ft_trim","ft_shirt2"],dn.c2[t.c2]),s(["ft_hair"],dn.hair[t.hair]),t.b&&s(["ft_coat2"],dn.c2[t.c2]),$f[i]=Sm(e,n,t.hat?["ft_hat","ft_band"]:null,t.hat>1?(dn.hat[t.hat].startsWith("it_")?"":"hat_")+dn.hat[t.hat]:null,t.face?"face_"+dn.face[t.face]:null)}function Sm(i,t=null,e=null,n=null,s=null){let r={};for(let o in Cn[i]){let a=on(i,o,t,o==="Head"?e:null);if(o==="Head"&&(n||s)){let l=Cn[i].PupilL.o,c=Cn[i].PupilR.o,h=[(l[0]+c[0])/2,(l[1]+c[1])/2,Math.max(l[2],c[2])],u=Math.abs(l[0]-c[0])/2,f=new Wn().add(a),d=-9,m=Cn[i].Head;for(let x=0;x<m.Mi.length;x++)["ft_hat","ft_band"].includes(m.pal[m.Mi[x]].n)||(d=Math.max(d,m.P[x*3+1]));if(n&&n.startsWith("it_")){let x=on(n),g=sb[n]||[1,0,0,0],p=new Ee().makeRotationFromEuler(new ei(g[2],g[3]||0,g[1])),b=x.P,_=new bm,v=9;for(let C=0;C<b.length;C+=3)v=Math.min(v,_.set(b[C],b[C+1],b[C+2]).applyMatrix4(p).y);f.add(x,0,d-.035-v*g[0]-(g[4]||0),-.01,0,g[0],p)}else n&&f.add(on(n),0,d-(i==="rig_fern"?.1:.045),i==="rig_fern"?.02:-.01,0,i==="rig_fern"?1.35:1.5);s&&f.add(on(s),h[0],h[1],h[2]+.012,0,u/.082),a={...f.build(),o:a.o,up:a.up}}r[o]={g:oi(a),o:a.o,up:a.up,r:a}}return r}var sb={it_bucket:[1.35,Math.PI,0,0,.34],it_pan:[1.1,Math.PI,0],it_drum:[.9,0,0],it_melon:[1.05,0,0],it_duck:[1.35,0,0],it_teapot:[1.15,0,0],it_vase:[1,Math.PI,0],it_trophy:[1,0,0],it_plunger:[1.2,0,0],it_candle:[1.25,0,0],it_chicken:[1.1,0,0],it_bell:[1.4,0,0]},rb={},Eo=i=>i.includes("-")?bc(i):rb[i]||=Sm("rig_"+i),xi=class{constructor(t,e=!0,n=Ge("skin")){this.o=new Ue,this.j={};let s=Eo(t);this.look=t;let r=o=>{if(this.j[o])return this.j[o];let a=s[o],l=new xe(a.g,n);return l.castShadow=e,l.receiveShadow=!0,l.position.fromArray(a.o),l.userData.p=l.position.clone(),this.j[o]=l,(a.up?r(a.up):this.o).add(l),l};for(let o in s)r(o)}wear(t){if(t===this.look)return;let e=Eo(t);this.look=t;for(let n in this.j){let s=e[n];s&&(this.j[n].geometry=s.g,this.j[n].position.fromArray(s.o),this.j[n].userData.p.fromArray(s.o))}}spares(t,e){let n=t[0]+" "+t[1]+" "+e;if(this.sp===n+this.look)return;this.sp=n+this.look;let s=Eo(this.look),r=this.j;r.ArmL.visible=!!t[0],r.ArmR.visible=!!t[1],r.LegL.visible=!!e,r.ForeL.geometry=t[0]===2?an("lo_whisk"):s.ForeL.g,r.ForeR.geometry=t[1]===2?an("lo_plunger"):s.ForeR.g,r.ShinL.geometry=e===2?an("lo_leg"):s.ShinL.g}r(t,e=0,n=0,s=0){this.j[t].rotation.set(e,n,s)}limb(t,e,n,s){this.r("Arm"+t,-n,0,e*(t==="L"?-1:1)),this.r("Fore"+t,-s)}leg(t,e,n,s=0){this.r("Leg"+t,-e,0,s*(t==="L"?-1:1)),this.r("Shin"+t,n)}face(t,e,n,s,r=0,o=0){let a=this.j;for(let l of["L","R"]){a["Lid"+l].rotation.x=-1.25+t*1.8;let c=a["Brow"+l],h=a["Pupil"+l];c.position.copy(c.userData.p),c.position.y+=e*.055,c.rotation.z=n*(l==="L"?.45:-.45),h.position.copy(h.userData.p),h.position.x+=r*.028,h.position.y+=o*.035}a.Jaw.rotation.x=s*.45,a.Jaw.position.copy(a.Jaw.userData.p),a.Jaw.position.y-=s*.05}bake(t=null){this.o.updateMatrixWorld(!0);let e=new Wn,n=Eo(this.look),s=new Ee().copy(this.o.matrixWorld).invert();for(let r in this.j){if(t){let o=this.j[r],a=0;for(;o;)o===this.j[t]&&(a=1),o=o.parent;if(a)continue}e.add(n[r].r,0,0,0,0,1,new Ee().multiplyMatrices(s,this.j[r].matrixWorld))}return e.build()}},Em=(i,t)=>{i.limb("L",.15,.05,.15),i.limb("R",.1,.1,.2),i.leg("L",.1,.2,.05),i.leg("R",.02,.1,.05),i.r("Head",.5,0,t?.25:-.2),i.face(.35,-.2,.3,.5)},ob={},ab=(i,t,e)=>ob[i+t+e]||=(()=>{let n=new xi(i,!1);return Em(n,t),n.bake(e?"Head":null)})();async function Tm(){let i=async e=>{let n=await createImageBitmap(await(await(self.puppetGet||fetch)(e)).blob(),{colorSpaceConversion:"none"}),s=document.createElement("canvas");s.width=512,s.height=n.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0);let o=n.height/512,a=new Uint8Array(512*512*4*o);for(let l=0;l<o;l++)a.set(r.getImageData(0,l*512,512,512).data,l*512*512*4);return s.width=s.height=1,[a,o]},t=async(e,n)=>{let[s,r]=await i(e),o=new co(s,512,512,r);return o.format=Qn,o.wrapS=o.wrapT=sa,o.minFilter=us,o.magFilter=Kn,o.generateMipmaps=!0,o.anisotropy=4,n&&(o.colorSpace=fn),o.needsUpdate=!0,o};[qs.tA.value,qs.tN.value]=await Promise.all([t("data/surf_a.jpg",1),t("data/surf_n.jpg",0)])}var So=(i,t)=>{let e=document.createElement("canvas");e.width=256,e.height=96;let n=e.getContext("2d");n.fillStyle="#d9c9a4",n.beginPath(),n.roundRect(4,4,248,88,12),n.fill(),n.fillStyle="#2a1713",n.textAlign="center",n.font="700 30px Oswald,Arial Narrow,sans-serif",n.fillText(i,128,42,236),n.fillStyle="#9c2318",n.fillText(t,128,78,236);let s=new Yi(e);return s.colorSpace=fn,new xe(new $i(.62,.23),new ni({map:s,transparent:!0,color:13421772}))},lb={house:["#d9a441","#3a1d16"],factory:["#c9532f","#f2dfb2"],theater:["#7d1f2b","#f0c766"],hotel:["#2f6b62","#f3dcb0"],museum:["#33456e","#ecd9a8"]};function cb(i){let t=gi[i.pi],e=vs[i.mod],n=document.createElement("canvas"),s=n.width=344,r=n.height=480,o=n.getContext("2d"),[a,l]=lb[t.key],c=i.seed||1,h=()=>(c=c*16807%2147483647)/2147483647;o.fillStyle=a,o.fillRect(0,0,s,r),o.strokeStyle=l,o.lineWidth=5,o.strokeRect(13,13,s-26,r-26),o.lineWidth=1.5,o.strokeRect(21,21,s-42,r-42),o.fillStyle=l,o.save(),o.translate(s/2,196);let u=(...g)=>{o.beginPath(),g.forEach(([p,b],_)=>_?o.lineTo(p,b):o.moveTo(p,b)),o.closePath(),o.fill()},f=(g,p,b,_=b)=>{o.beginPath(),o.ellipse(g,p,b,_,0,0,7),o.fill()},d=g=>{o.fillStyle=a,g(),o.fillStyle=l};if(t.key==="house")u([-92,70],[-92,-10],[-50,-62],[0,-34],[0,70]),u([-6,70],[-6,-50],[44,-106],[94,-50],[94,70]),o.fillRect(58,-112,16,40),d(()=>{for(let[g,p]of[[-70,6],[-36,6],[18,-30],[56,-30],[18,20],[56,20]])o.fillRect(g,p,18,26);o.fillRect(34,40,20,30)});else if(t.key==="factory"){o.save(),o.translate(-26,0);for(let g=0;g<10;g++)o.rotate(Math.PI/5),o.fillRect(-13,-88,26,30);f(0,0,66),d(()=>f(0,0,26)),o.restore(),o.save(),o.translate(68,44);for(let g=0;g<8;g++)o.rotate(Math.PI/4),o.fillRect(-9,-52,18,20);f(0,0,38),d(()=>f(0,0,14)),o.restore()}else if(t.key==="theater")for(let[g,p,b]of[[-42,-.2,1],[42,.2,-1]])o.save(),o.translate(g,b>0?-14:14),o.rotate(p),o.beginPath(),o.moveTo(-52,-62),o.quadraticCurveTo(0,-80,52,-62),o.quadraticCurveTo(58,40,0,78),o.quadraticCurveTo(-58,40,-52,-62),o.fill(),d(()=>{f(-21,-20,12,8),f(21,-20,12,8),o.beginPath(),o.arc(0,b>0?12:52,27,b>0?.15:3.3,b>0?3:6.1),o.lineWidth=11,o.strokeStyle=a,o.stroke()}),o.strokeStyle=a,o.lineWidth=4,o.restore();else if(t.key==="hotel")f(0,-66,34),d(()=>f(0,-66,16)),o.fillRect(-9,-36,18,122),o.fillRect(8,38,34,16),o.fillRect(8,66,26,16),u([-88,-20],[-34,-8],[-34,62],[-88,50]),d(()=>{o.font='400 34px "Caveat Brush",cursive',o.textAlign="center",o.fillText(String(1+Math.floor(h()*98)),-61,34)});else{f(0,-40,62,58),o.fillRect(-34,0,68,40),d(()=>{f(-24,-36,17,20),f(24,-36,17,20),u([0,-16],[-9,4],[9,4]);for(let g of[-20,-4,12])o.fillRect(g,18,5,22)}),o.save();for(let g of[.55,-.55]){o.save(),o.translate(0,62),o.rotate(g),o.fillRect(-84,-8,168,16);for(let p of[-1,1])f(p*86,-9,12),f(p*86,9,12);o.restore()}o.restore()}o.restore(),o.textAlign="center",o.fillStyle=l;let m=(g,p,b,_="400")=>{for(o.font=`${_} ${b}px "Caveat Brush",cursive`;o.measureText(g).width>s-60&&b>14;)o.font=`${_} ${--b}px "Caveat Brush",cursive`;o.fillText(g,s/2,p)};m(t.name,72,50),m(e.n,338,38);{let g=e.d.split(" "),p="",b=372;o.font="500 21px Oswald,Arial Narrow,sans-serif";for(let _ of[...g,null])_===null||o.measureText(p+" "+_).width>s-76?(o.fillText(p,s/2,b),b+=26,p=_||""):p=p?p+" "+_:_}m(e.pay>1?`Pays ${Math.round(e.pay*100-100)}% extra`:"Normal pay",448,30),o.globalAlpha=.16;for(let g=0;g<260;g++)o.fillStyle=h()<.5?"#000":"#fff",o.fillRect(h()*s,h()*r,1+h()*5,1+h()*2);o.globalAlpha=.13,o.fillStyle="#000";for(let g of[r*.33,r*.66])o.fillRect(0,g,s,2);o.globalAlpha=1;let x=new Yi(n);return x.colorSpace=fn,x.anisotropy=4,x}function hb(i,t){Pi.fill(0);for(let s=3;s<Pi.length;s+=4)Pi[s]=255;let e=(s,r,o,a,l)=>{let c=Math.max(0,Math.floor((s+ba)*Xs)),h=Math.min(xc-1,Math.ceil((r+ba)*Xs)),u=Math.max(0,Math.floor((o+Ma)*Xs)),f=Math.min(Yf-1,Math.ceil((a+Ma)*Xs));for(let d=u;d<=f;d++)for(let m=c;m<=h;m++)l((m+.5)/Xs-ba,(d+.5)/Xs-Ma,(d*xc+m)*4)},n=(s,r,o,a,l,c,h)=>{let u=l-r,f=h-a,d=0,m=1,x,g;if(Math.abs(u)<1e-9){if(r<s.x0||r>s.x1)return!1}else if(x=(s.x0-r)/u,g=(s.x1-r)/u,x>g&&([x,g]=[g,x]),x>d&&(d=x),g<m&&(m=g),d>m)return!1;if(Math.abs(f)<1e-9){if(a<s.z0||a>s.z1)return!1}else if(x=(s.z0-a)/f,g=(s.z1-a)/f,x>g&&([x,g]=[g,x]),x>d&&(d=x),g<m&&(m=g),d>m)return!1;return Math.min(o+(c-o)*d,o+(c-o)*m)<s.h};for(let s of i.lamps){let r=s.k==="chandelier",o=r?7:4.8,a=i.boxes.filter(h=>h.x1>s.x-o&&h.x0<s.x+o&&h.z1>s.z-o&&h.z0<s.z+o),l=a.filter(h=>h.h>2.5),c=a.filter(h=>h.h<=2.5&&h.h>.3&&!(h.m==="seats"||h.m==="chair"));e(s.x-o,s.x+o,s.z-o,s.z+o,(h,u,f)=>{let d=gc(h-s.x,u-s.z)/o;if(d>=1)return;let m=(1-d*d)**2*(r?200:235);for(let g of l)if(n(g,s.x,3.1,s.z,h,1.6,u))return;Pi[f+1]=Math.min(255,Pi[f+1]+m);let x=0;for(let[g,p]of[[0,0],[.16,.1],[-.1,.16]]){let b=1;for(let _ of c)if(n(_,s.x+g,3.1,s.z+p,h,.04,u)){b=0;break}x+=b}Pi[f]=Math.min(255,Pi[f]+m*x/3)})}for(let s of t)e(s.x+s.nx*2.2-1.8,s.x+s.nx*2.2+1.8,s.z+s.nz*2.2-1.8,s.z+s.nz*2.2+1.8,(r,o,a)=>{let l=(r-s.x)*s.nx+(o-s.z)*s.nz,c=Math.abs((r-s.x)*s.nz+(o-s.z)*s.nx+l*.22);if(l<.9||l>3.5)return;let h=Math.min(1,Math.max(0,(.6-c)*8))*Math.min(1,c*14)*Math.min(1,Math.abs(l-2.1)*9)*Math.min(1,(l-.9)*5)*Math.min(1,(3.5-l)*4);Pi[a+2]=Math.max(Pi[a+2],215*h)});for(let s of i.boxes){let r=s.h>2.6,o=r?.85:.5,a=r?.5:.72,l=r?.3:.14,c=s.crawl?.35:.15;e(s.x0-o,s.x1+o,s.z0-o,s.z1+o,(h,u,f)=>{let d=Math.max(s.x0-h,0,h-s.x1),m=Math.max(s.z0-u,0,u-s.z1),x=gc(d,m),g=x<=0?r?1:c:1-a*Math.exp(-x/l);Pi[f+3]*=g})}yc.needsUpdate=!0}var ub={pine:[1,12160350,120,0],dark:[1,4860442,100,0],iron:[6,5659230,130,150],marble:[9,14077371,70,0]};function Am(i,t){let e=new Ue,n=Array.from({length:42},()=>({bag:new Wn,g:new Ue})),s=(R,Y)=>n[_a(Math.floor(Y/7.5+6/2),0,5)*7+_a(Math.floor(R/7.5+7/2),0,6)],r=[],o=(i.seed*7+3)%2147483646+1,a=()=>(o=o*16807%2147483647)/2147483647,l=R=>R[Math.floor(a()*R.length)],c=i.lobby,h=c?4.6:5.4,u=ub[i.place.trim],f=[],d=R=>c?{w:13,f:2,c:9386550,fc:11041880}:i.place.rooms[i.kinds[i.room[R]]],m=[],x={},g={},p=[],b=(R,Y,O,W,lt,B=Ge("world"))=>{let N=new xe(R,B);return N.position.set(Y,O,W),N.castShadow=N.receiveShadow=!0,lt.add(N),N},_=(R,Y,O)=>{if(c)return"skip";let W=R%7+Y,lt=Math.floor(R/7)+O;if(W<0||W>=7||lt<0||lt>=6)return"outer";let B=lt*7+W;return i.gap.has(B)?"outer":i.links[Math.min(R,B)+","+Math.max(R,B)]},v=(R,Y,O,W,lt,B,N,q=0,H=h)=>{let K=(lt+B)/2,pt=B-lt,xt=(L,Mt,ht,Tt=0)=>R.add(L,Y+Math.cos(W)*Mt+Math.sin(W)*Tt,ht,O-Math.sin(W)*Mt+Math.cos(W)*Tt,W),It=(L,Mt,ht,Tt,ft)=>xt(qf(L,Mt,ht,Tt,ft,0,255),0,0),ot=N.w,dt=L=>{let Mt=vc(L);return Math.round(Mt[0]*.5)<<16|Math.round(Mt[1]*.5)<<8|Math.round(Mt[2]*.5)};if(ot===3)It(lt,B,q,H,[3,N.c,215]),q||xt(oe(pt,.14,.05,[20,7301730,220],.01),K,.07,.02);else if(ot===17)It(lt,B,q,H,[17,N.c,190,0,0]),q||xt(oe(pt,.18,.05,u,.012),K,.09,.02),q<3&&xt(oe(pt,.12,.06,u,.014),K,3,.025);else if(ot===16)q<2.05&&It(lt,B,q,2.05,[16,N.c,90]),It(lt,B,Math.max(q,2.05),H,[4,13616814,225]),q<2.05&&xt(oe(pt,.07,.045,[0,dt(N.c),60],.014),K,2.05,.02),q||xt(oe(pt,.16,.045,[0,dt(N.c),60],.014),K,.08,.02);else{if(!q){It(lt,B,0,1,[1,u[1],125,0,1]),xt(oe(pt,.19,.055,u,.016),K,.095,.025),xt(oe(pt,.08,.075,u,.018),K,1,.03);let L=Math.max(1,Math.round(pt/.72)),Mt=pt/L;for(let ht=0;ht<L;ht++)xt(oe(Mt-.16,.6,.035,u,.016),lt+Mt*(ht+.5),.56,.008)}It(lt,B,Math.max(q,1),Math.max(3,q),[ot,N.c,205]),It(lt,B,Math.max(3,q),H,[4,12168076,225]),q<3&&xt(oe(pt,.1,.06,u,.016),K,3,.025)}H===h&&xt(oe(pt,.16,.14,ot===3?[20,8025194,220]:u,.03),K,H-.08,.05)},C=(R,Y,O,W,lt,B,N,q)=>{let H=(xt,It,ot,dt=.02,L=1)=>R.add(xt,Y+Math.cos(W)*It+Math.sin(W)*dt,ot,O-Math.sin(W)*It+Math.cos(W)*dt,W,L),K=a();if(B>1.9)return;let pt=B>1.1?2.15:1.85;if(K<.3)T(H,lt,pt);else if(K<.42&&N.w!==16)H(on("sconce"),lt,1.95,.02,1.25);else if(K<.5&&i.place.key==="theater")H(on(l(["mask1","mask2"])),lt,pt+.1,.07,1.2);else if(K<.56&&N.w===16)H(on("towel"),lt,.55,.04);else if(K<.64&&(N.w===3||N.w===17))for(let xt=0;xt<3;xt++)H(Ln(.035+.015*xt,h,[6,12085564,90,200]),lt-.2+xt*.17,0,.1);else K<.72&&H(on("clock"),0,-50)},E=[6,12160060,90,190],T=(R,Y,O)=>{let W=.5+a()*.25,lt=W*1.28,B=a(),N=l([3424826,4862016,3880228,2504266]),q=a()<.6?E:[1,4138007,90,0];R(qf(-W/2,W/2,-lt/2,lt/2,[7,N,120]),Y,O,.035);for(let K of[-1,1])R(oe(.075,lt+.14,.06,q,.02),Y+K*(W/2+.03),O,.03),R(oe(W+.14,.075,.06,q,.02),Y,O+K*(lt/2+.03),.03);let H=(K,pt,xt,It)=>R(K,Y+pt*W,O+xt*W,.038+It*.004);H(bs(W*.3,W*.3,[7,l([8007466,3100010,5661485,6963043]),150]),0,-.42,0),H(bs(W*.2,W*.26,[7,14267532,120]),0,.03,1),B<.5?H(bs(W*.24,W*.13,[7,10470077,120]),0,.25,2):(H(bs(W*.27,W*.05,[7,1907228,120]),0,.22,2),H(bs(W*.16,W*.17,[7,1907228,120]),0,.32,2));for(let K of[-1,1])H(bs(W*.055,W*.06,[7,15920608,70]),K*.085,.08,2),H(bs(W*.025,W*.028,[7,1182987,40]),K*.085+(B-.5)*.03,.075,3);H(bs(W*.045,W*.04,[7,12604988,100]),0,0,3),H(bs(W*.15,W*.03,[7,3875863,180]),0,-.07,3)};if(c){let R=n[i.start].bag,Y=-3.75;R.add(mc(17,7.2,0,1,[2,11041880,150]),0,0,Y).add(mc(17,7.2,h,-1,[17,5914412,200]),0,0,Y);for(let W=0;W<9;W++)R.add(oe(.14,.2,7.1,[1,4860442,120],.02),-8+W*2,h-.1,Y);let O=d(0);v(R,0,-7.19,0,-8.29,8.29,O),v(R,0,-.31,Math.PI,-8.29,8.29,O),v(R,-8.29,Y,Math.PI/2,-3.44,3.44,O),v(R,8.29,Y,-Math.PI/2,-3.44,3.44,O)}else for(let R=0;R<42;R++){if(i.gap.has(R))continue;let Y=se(R),O=re(R),W=n[R].bag,lt=d(R),B=[];W.add(mc(7.5,7.5,0,1,[lt.f,lt.fc,lt.f===18?110:lt.f===2?150:230]),Y,0,O).add(mc(7.5,7.5,h,-1,lt.w===3||lt.w===17?[17,6969932,210]:[4,11050116,230]),Y,0,O);for(let N of[-2.5,0,2.5])W.add(oe(.2,.26,7.5,u[0]===6?[6,4869456,150,120]:[1,4861984,130],.025),Y+N,h-.12,O);for(let[N,q]of[[0,-1],[0,1],[-1,0],[1,0]]){let H=_(R,N,q);if(H==="open")continue;let K=N?N>0?-Math.PI/2:Math.PI/2:q>0?Math.PI:0,pt=Y+N*(7.5/2-.11),xt=O+q*(7.5/2-.11),It=7.5/2;if(H==="outer"||H==="wall")v(W,pt,xt,K,-It,It,lt);else{v(W,pt,xt,K,-It,-.85,lt),v(W,pt,xt,K,.85,It,lt),H==="vent"&&v(W,pt,xt,K,-.85,.85,lt,0,2.9);let L=u,Mt=(ht,Tt,ft,Ft,Ct)=>W.add(oe(Tt,Ft,Ct,L,.018),pt+Math.cos(K)*ht-Math.sin(K)*.08,ft,xt-Math.sin(K)*ht-Math.cos(K)*.08,K);for(let ht of[-1,1])Mt(ht*.9,.17,h/2,h,.29);H==="door"?Mt(0,1.7,2.72,.5,.26):Mt(0,1.8,2.9+.02,.1,.32)}let ot=i.exit&&R===i.exit.i&&N===i.exit.dx&&q===i.exit.dz,dt=L=>{let Mt=Y+(N?N*3.2:Math.cos(K)*L),ht=O+(q?q*3.2:-Math.sin(K)*L),Tt=0;for(let ft of i.boxes)ft.m&&Mt>ft.x0-.45&&Mt<ft.x1+.45&&ht>ft.z0-.45&&ht<ft.z1+.45&&(Tt=Math.max(Tt,ft.h||2.6));for(let ft of i.racks)gc(ft.x-Mt,ft.z-ht)<1.2&&(Tt=2.6);return Tt};if(H==="outer"&&!ot&&a()<.8){let L=l([-1.2,0,1.2]);if(dt(L)<1.5){let ht=pt+Math.cos(K)*L,Tt=xt-Math.sin(K)*L,ft=(Ft,Ct,P,S)=>W.add(Ft,pt+Math.cos(K)*(L+Ct)+Math.sin(K)*S,P,xt-Math.sin(K)*(L+Ct)+Math.cos(K)*S,K);ft(qf(-.6,.6,1.45,3.35,[200,6259652,12]),0,0,.012);for(let Ft of[-1,1])ft(oe(.11,2.1,.12,u,.02),Ft*.63,2.4,.04);ft(oe(1.5,.12,.13,u,.02),0,3.42,.04),ft(oe(1.6,.09,.24,u,.02),0,1.4,.1),ft(oe(.05,1.9,.06,u,.01),0,2.4,.03);for(let Ft of[2.05,2.75])ft(oe(1.2,.05,.06,u,.01),0,Ft,.03);if(lt.w!==3&&lt.w!==17&&lt.w!==16){for(let Ft of[-1,1])ft({...on("drape"),P:fb(on("drape").P,.62,.95,1)},Ft*.72,.55,.16);ft(db(.02,2.2),0,3.5,.17)}f.push({x:ht,z:Tt,nx:-N,nz:-q});continue}}for(let L of H==="outer"||H==="wall"?[-2.35,0,2.35]:[-2.35,2.35])ot&&Math.abs(L)<2||a()<.75&&C(W,pt,xt,K,L+(a()-.5)*.3,dt(L),lt,R)}if(R!==i.start){if(lt.f===2&&a()<.6&&!i.boxes.some(N=>N.m&&N.m!=="chair"&&Math.abs(N.x-Y)<1.6&&Math.abs(N.z-O)<1.2&&N.h>.2)){let N=l([8006443,3100010,4153157,6965866,lt.c]);W.add(oe(3.5,.018,2.5,[19,3811874,240],.008),Y,.009,O).add(oe(3.3,.02,2.3,[19,12098147,240],.004),Y,.012,O).add(oe(3.05,.022,2.05,[19,N,240],.004),Y,.014,O).add(oe(1.5,.024,1,[19,12098147,240],.004),Y,.015,O).add(oe(1.38,.026,.88,[19,N,240],.004),Y,.016,O)}for(let N=0;N<4;N++){if(a()>.5)continue;let q=Y+(a()-.5)*5.4,H=O+(a()-.5)*5.4;i.boxes.some(K=>q>K.x0-.5&&q<K.x1+.5&&H>K.z0-.5&&H<K.z1+.5)||Math.abs(q-Y)<.8&&Math.abs(H-O)<.8||W.add(on(l(lt.w===3||lt.w===17?["paints","rope","papers","limbs","broomless","bookpile"].filter(vm):["papers","bookpile","papers","limbs"])),q,.001,H,a()*6)}}}let I=R=>i.boxesIn.find(Y=>Y.b===R),w={ward:1,locker:1};for(let R of i.boxes){if(!R.m&&R.kind!=="counter")continue;let Y=s(R.x,R.z),O=Y.bag,W=R.m||R.kind,lt=R.ry||0;if(W==="pillar"){let N=i.place.key==="factory";O.add(oe(.36,h,.36,N?[3,9071196,220]:[1,5913126,120],.03),R.x,h/2,R.z).add(oe(.5,.3,.5,u,.03),R.x,.15,R.z).add(oe(.5,.2,.5,u,.03),R.x,h-.3,R.z);continue}if(W==="counter"){let N=R.w,q=R.d,H=R.h;O.add(oe(N,.09,q+.12,[1,10117688,80],.025),R.x,H-.045,R.z).add(oe(N-.1,H-.1,q-.1,[1,4860442,120],.012),R.x,(H-.1)/2,R.z);let K=Math.round(N/.42),pt=N/K;for(let xt=0;xt<K;xt++){let It=R.x-N/2+(xt+.5)*pt;O.add(oe(pt-.01,.3,.03,[5,xt%2?11023400:14734e3,240],.012),It,H-.22,R.z+q/2+.06).add(oe(.05,H-.15,.04,[1,8210987,110],.012),It,H/2-.06,R.z+q/2-.03)}continue}if(W==="stage"){O.add(oe(R.w,.28,R.d,[2,10119748,120],.02),R.x,.14,R.z);let N=Math.round(R.w/1.5),q=R.w/N;for(let H=0;H<N;H++){let K=R.x-R.w/2+(H+.5)*q;s(K,R.z).bag.add(on("bigdrape"),K,.3,R.z0+.16,0,1.02).add(on("bigdrape"),K,3.3,R.z0+.2,0,.7)}for(let H=0;H<R.w/.8;H++){let K=R.x0+.4+H*.8;s(K,R.z).bag.add(vr(.05,16767392,K,.33,R.z1-.1,[200,90,0]))}continue}if(!vm(W)){console.warn("no model",W);continue}let B=Object.keys(_m(W)).filter(N=>N);if(O.add(on(W),R.x,0,R.z,lt,1),B.length){let N=new Ue;N.position.set(R.x,0,R.z),N.rotation.y=lt,Y.g.add(N);let q=Object.fromEntries(B.map(K=>{let pt=b(an(W,K),..._m(W)[K].o,N);return[K,pt]})),H=I(R);if(W==="cab"&&H&&(x[H.id]=K=>{q.L.rotation.y=-K*1.9,q.R.rotation.y=K*1.9}),W==="chest"&&H&&(x[H.id]=K=>q.lid.rotation.x=-K*1.7),w[W]){let K=i.hides.find(xt=>xt.b===R),pt=xt=>{let It=Math.sin(Math.min(1,xt)*Math.PI)*1.5;q.L.rotation.y=-It,q.R.rotation.y=It};K&&(g[K.id]=pt)}}}{let R={house:["bottles","candles","stack","bowl","lampd","letters"],mus:["bust","stack","letters","bust","candles"],hot:["letters","bottles","lampd","bowl","candles"],fac:["gears","bottles","letters","stack","lampd","gears"]},Y={factory:R.fac,museum:R.mus,hotel:R.hot}[i.place.key]||R.house,O={reception:2,table:3,dining:5,desk:1,dresser:2,bench:1,piano:2,fire:2,sink:1,vanity:1,crates:1,crate:1,barrel:1,cab:1,shelf:1,chest:0};for(let W of i.boxes){let lt=O[W.kind];if(!lt||c&&W.kind==="crate")continue;let B=mi[W.m],N=Math.cos(W.ry),q=Math.sin(W.ry);for(let H=0;H<lt;H++){if(a()<.28)continue;let K=(lt===1?(a()-.5)*.7:(H/(lt-1)-.5)*.82)*(B[0]-.3),pt=W.kind==="piano"?-.12:W.kind==="table"||W.kind==="dining"?(a()-.5)*.5:-.08-a()*.06,xt=W.x+N*K+q*pt,It=W.z-q*K+N*pt;if(i.loot.some(dt=>dt.box<0&&gc(dt.p[0]-xt,dt.p[2]-It)<.42&&Math.abs(dt.p[1]-W.h)<.5))continue;let ot=Math.max(W.h,B[3]?.[0]?.[1]||W.h)-(W.kind==="shelf"?.01:W.kind==="cab"?.02:0);s(W.x,W.z).bag.add(on("sm_"+l(Y)),xt,ot,It,a()*6)}}}for(let R of i.decor)s(R.x,R.z).bag.add(on(R.k),R.x,R.y,R.z,R.ry);let y=[];for(let R of i.racks){let Y=s(R.x,R.z),O=Y.bag,W=Math.sin(R.ry),lt=Math.cos(R.ry),B=(q,H,K,pt=0)=>O.add(q,R.x+lt*H+W*pt,K,R.z-W*H+lt*pt,R.ry);B(oe(2.5,.09,.09,[1,10119740,110],.02),0,2.6);for(let q of[-1,1])B(oe(.09,.09,.4,[1,4860442,120],.02),q*1.1,2.6,-.14);B(Ln(.012,.16,E,8),0,2.45);let N=[];[-.82,.82].forEach((q,H)=>{let K=Ii[Math.floor(a()*2)],pt=R.look;if(B({...ab(K,H,pt)},q,.28+.1*H,.1),pt){let xt=new xi(K,!1);Em(xt,H);let It=new Ue;It.position.set(R.x+lt*q+W*.1,.28+.1*H,R.z-W*q+lt*.1),It.rotation.y=R.ry;for(let ot in xt.j)if(ot!=="Head"&&xt.j[ot].parent!==xt.j.Head){let dt=xt.j[ot],L=0;for(;dt;)dt===xt.j.Head&&(L=1),dt=dt.parent;L||(xt.j[ot].geometry=Cm)}It.add(xt.o),Y.g.add(It),N.push(xt)}for(let[xt,It]of[[-.24,1.6],[0,2.1],[.24,1.6]])B(Ln(.003,2.56-It-.28,[0,14273968,200],4),q+xt*.9,It+.28+0,.1)}),y.push({r:R,pups:N})}for(let R of i.lamps){let Y=s(R.x,R.z).bag,O=R.k==="chandelier"?3.35:c?3:3.12,W=R.k==="chandelier"?"chandelier":"lamp";Y.add(on(W),R.x,O,R.z,0,W==="lamp"?1.15:1.25).add(Ln(.011,h-O-.25,[0,1709588,160],6),R.x,O+.26,R.z)}for(let[R,Y]of i.rails){let O=Y===R+1,W=(se(R)+se(Y))/2,lt=(re(R)+re(Y))/2,B=c?4.38:5;for(let N of[-.25,.25]){let q=W+(O?N*7.5:0),H=lt+(O?0:N*7.5),K=s(q,H).bag;for(let pt of[-1,1])K.add(oe(O?7.5/2:.06,.1,O?.06:7.5/2,[6,12618298,80,190],.012),q+(O?0:pt*.1),B,H+(O?pt*.1:0));for(let pt of[-.12,.12])K.add(oe(O?.05:.32,.22,O?.32:.05,[6,3882307,140,160],.01),q+(O?pt*7.5:0),B+.12,H+(O?0:pt*7.5))}}for(let R of i.gates){if(!R.leaf)continue;let Y=new Ue;Y.position.set(R.vert?R.x:R.x-.77,.02,R.vert?R.z-.77:R.z);let O=b(an(i.place.door),0,0,0,Y);O.rotation.y=R.vert?-Math.PI/2:0,e.add(Y),m.push({g:R,p:Y})}let M=null;if(!c){let R=i.hatch,Y=s(R.x,R.z).bag,O=i.start;for(let[lt,B,N,q]of[[2.3,.2,0,-1.05],[2.3,.2,0,1.05],[.2,2,-1.05,0],[.2,2,1.05,0]])Y.add(oe(lt,.1,B,[1,7219742,110],.025),R.x+N,.05,R.z+q);for(let[lt,B]of[[-1.05,-1.05],[1.05,-1.05]])Y.add(Ln(.035,.95,[6,12160060,80,200],10),R.x+lt,.05,R.z+B).add(vr(.09,16765562,R.x+lt,1.05,R.z+B,[200,110,0]));let W=oe(1.95,1.95,.09,[17,9065776,140],.02);Y.add(W,R.x,1,R.z+1.13),M=new xe(new po(.98,40),$s(16764006)),M.rotation.x=-Math.PI/2,M.position.set(R.x,.03,R.z),e.add(M)}let k=null;if(i.exit){let R=i.exit,Y=new Ue;Y.position.set(R.x+R.dx*.74,0,R.z+R.dz*.74),Y.rotation.y=Math.atan2(-R.dx,-R.dz);let O=new Wn;for(let q of[-1,1])O.add(oe(.18,3,.22,u,.03),q*1.04,1.5,0);O.add(oe(2.3,.2,.24,u,.03),0,3.05,0).add(oe(2.4,.08,.4,u,.02),0,.04,.05),b(oi(O.build()),0,0,0,Y);let W=new xe(new $i(1.95,2.95),$s(1054764));W.position.set(0,1.5,.02),Y.add(W);let lt=new Wn;for(let q of[-.75,-.45,-.15,.15,.45,.75])lt.add(Ln(.026,2.95,[6,3092790,130,180],8),q,.02,.09);for(let q of[.5,1.5,2.5])lt.add(oe(1.95,.06,.05,[6,3092790,130,180],.01),0,q,.09);let B=b(oi(lt.build()),0,0,0,Y),N=new xe(new Ci(1.1,1.5,h,24,1,!0),new Qe({transparent:!0,depthWrite:!1,side:Ai,blending:ms,uniforms:{k:{value:0},t:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;uniform float t;varying vec2 u;varying float f;void main(){float s=.75+.25*sin(u.x*40.+t*2.)*sin(u.x*17.-t);gl_FragColor=vec4(vec3(.35,.9,1.)*k*s*max(f,0.)*f*(1.-u.y*.7)*.5,1.);}"}));N.position.set(0,h/2,.75),N.renderOrder=6,N.visible=!1,Y.add(N),e.add(Y),k={g:Y,pane:W,bars:B,shaft:N,k:0},f.push()}let U={};if(c){let R=n[i.start].bag;for(let O=0;O<27;O++){let W=-8+O*.62,lt=3.62-Math.abs(Math.sin(O*.6))*.28;for(let B of[-7.02,-.48])R.add(vr(.05,[16747098,16765562,9429192][O%3],W,lt,B,[200,60,0]))}for(let O=0;O<5;O++)R.add(on("bigdrape"),-8.15,.02,-6.5+O*1.4,Math.PI/2,1.3);let Y=-3.75;R.add(oe(.14,2.7,.2,u,.03),8.2,1.35,Y-.9).add(oe(.14,2.7,.2,u,.03),8.2,1.35,Y+.9).add(oe(.16,.2,2.1,u,.03),8.2,2.75,Y).add(on(i.place.door),8.22,.02,Y-.77,-Math.PI/2),C(R,0,-.31,Math.PI,-4.2,0,{w:13},0);for(let O of[-3.6,4.6])T((W,lt,B,N=.02)=>R.add(W,-lt,B,-.31-N,Math.PI),O,2.2);R.add(on("sconce"),2.6,2.1,-.33,Math.PI,1.3).add(on("sconce"),-.4,2.1,-.33,Math.PI,1.3);for(let O of i.stations){let W=Gn[O.id],lt=sn[O.id];if(W||lt){let B=b(an("it_"+O.id),O.x,O.y,O.z,e,Ge("prop"));B.scale.setScalar(1.25),U[O.id]={o:B,s:O,set:N=>{let q=U[O.id];q.t!==N&&(q.t=N,q.l&&e.remove(q.l),q.l=So((W||lt).n,N),q.l.position.set(O.x,1.72,O.z-.3),e.add(q.l))}}}else if(O.type==="go"){let B=So("Night "+(t?.night||1),"Click to go");B.scale.setScalar(2.1),B.position.set(7.98,3.2,O.z),B.rotation.y=-Math.PI/2,e.add(B)}else if(O.type==="job"){let B=t?.jobs?.[O.n];if(!B)continue;let N=new xe(new $i(.86,1.2),new ni({map:cb(B),color:12103844}));N.position.set(O.x,O.y,-.33),N.rotation.set(0,Math.PI,(O.n-1)*.035),e.add(N);let q=b(oi(vr(.035,13643807,0,0,0,[0,40,0])),O.x,O.y+.54,-.36,e);(U.jobs||={posters:[],pick:-1}).posters.push({o:N,pin:q})}else if(O.type==="fix"){let B=new Wn;B.add(oe(1.5,.05,.05,[1,10119740,110],.015),O.x,2.35,-.5).add(oe(.05,1.4,.05,[1,4860442,110],.015),O.x-.7,1.7,-.42).add(oe(.05,1.4,.05,[1,4860442,110],.015),O.x+.7,1.7,-.42);let N=Eo(Ii[0]),q=Eo(Ii[1]);[[N.ForeL,-.45],[q.ForeR,-.12],[N.ShinL,.2],[q.ForeL,.5]].forEach(([H,K])=>B.add(H.r,O.x+K,2.05,-.5,Math.PI).add(Ln(.004,.3,[0,15260864,200],4),O.x+K,2.04,-.5));for(let H=0;H<3;H++)B.add(Ln(.05,.11,[5,[13124910,14725194,4165510][H],220],12),O.x-.3+H*.16,.93,-.62);b(oi(B.build()),0,0,0,e),U.fix={set:H=>{let K=U.fix;K.t!==H&&(K.t=H,K.l&&e.remove(K.l),K.l=So("Restring",H),K.l.scale.setScalar(1.5),K.l.position.set(O.x,2.72,-.5),K.l.rotation.y=Math.PI,e.add(K.l))}}}else if(O.type==="scrap"){let B=new Wn;[["lo_plunger",-.12,.5,.2],["lo_whisk",.1,-.4,.9],["lo_leg",.02,.3,2]].forEach(([q,H,K,pt])=>B.add(on(q),0,0,0,0,1,new Ee().makeRotationFromEuler(new ei(Math.PI+.2,pt,K)).setPosition(O.x+H,.78,O.z+.08))),b(oi(B.build()),0,0,0,e);let N=So("Scrap box","Free");N.scale.setScalar(1.2),N.position.set(O.x,1.35,-.45),N.rotation.y=Math.PI,e.add(N)}else if(O.type==="dress"){let B=So("Wardrobe","Change your look");B.scale.setScalar(1.5),B.position.set(O.x,2.75,O.z-.25),B.rotation.y=Math.PI,e.add(B)}else{let B=b(an("it_mic"),O.x,O.y,O.z,e,Ge("prop"));U.voice={o:B,s:O,set:N=>{let q=U.voice;q.t!==N&&(q.t=N,q.l&&e.remove(q.l),q.l=So("Your voice",N),q.l.position.set(O.x,1.75,O.z),q.l.rotation.y=Math.PI,e.add(q.l))}}}}}let G=0;n.forEach((R,Y)=>{if(!(!R.bag.L.length&&!R.g.children.length)){if(R.bag.L.length){let O=R.bag.build(),W=oi(O);G+=O.I.length/3,r.push(W);let lt=new xe(W,Ge("world"));lt.castShadow=lt.receiveShadow=!0,R.mesh=lt,R.g.add(lt)}e.add(R.g),R.bag=null}}),hb(i,f);let V=new Uint8Array(42),J=Math.PI*2,et=R=>Math.atan2(Math.sin(R),Math.cos(R));function Z(R,Y,O,W){if(V.fill(0),c)return V.fill(1),V;let lt=_a(Math.floor(Y/7.5+6/2),0,5)*7+_a(Math.floor(R/7.5+7/2),0,6),B=(N,q,H,K,pt)=>{if(V[N]=1,pt>12)return;let xt=N%7,It=Math.floor(N/7);for(let[ot,dt]of[[0,-1],[0,1],[-1,0],[1,0]]){let L=xt+ot,Mt=It+dt;if(L<0||L>=7||Mt<0||Mt>=6)continue;let ht=Mt*7+L;if(ht===q||i.gap.has(ht))continue;let Tt=i.links[Math.min(N,ht)+","+Math.max(N,ht)];if(Tt==="wall")continue;let ft=Tt==="open"?7.5/2:.95,Ft=se(N)+ot*7.5/2,Ct=re(N)+dt*7.5/2,P=[[Ft+(dt?-ft:0),Ct+(ot?-ft:0)],[Ft+(dt?ft:0),Ct+(ot?ft:0)]],S=Math.abs(ot?Ft-R:Ct-Y),Q=Math.abs(ot?Ct-Y:Ft-R);if(S<.7&&Q<ft+.7){B(ht,N,H,K,pt+1);continue}let ct=et(Math.atan2(-(P[0][0]-R),-(P[0][1]-Y))-O),mt=et(Math.atan2(-(P[1][0]-R),-(P[1][1]-Y))-O);if(ct>mt&&([ct,mt]=[mt,ct]),mt-ct>Math.PI){Math.min(K,ct)>H&&B(ht,N,H,Math.min(K,ct),pt+1),K>Math.max(H,mt)&&B(ht,N,Math.max(H,mt),K,pt+1);continue}let ut=Math.max(H,ct),Xt=Math.min(K,mt);Xt>ut&&B(ht,N,ut,Xt,pt+1)}};return B(lt,-1,-W,W,0),V}return{root:e,cells:n,vis:V,look:Z,doors:m,lids:x,hd:g,hole:M,gate:k,tags:U,racks:y,tris:G,wins:f,dispose(){r.forEach(R=>R.dispose())}}}var Cm=new Ke;for(let[i,t,e]of[["position",3,Float32Array],["normal",4,Int8Array],["aC",4,Uint8Array],["aM",4,Uint8Array]])Cm.setAttribute(i,new Ze(new e(t*3),t,i==="normal"||i==="aC"));var fb=(i,t,e,n)=>{let s=new Float32Array(i.length);for(let r=0;r<i.length;r+=3)s[r]=i[r]*t,s[r+1]=i[r+1]*e,s[r+2]=i[r+2]*n;return s},db=(i,t)=>{let e=Ln(i,t,[6,12160060,80,200],8),n=new Float32Array(e.P.length),s=new Int8Array(e.N.length);for(let r=0;r<n.length/3;r++)n[r*3]=e.P[r*3+1]-t/2,n[r*3+1]=e.P[r*3],n[r*3+2]=e.P[r*3+2],s[r*4]=0,s[r*4+1]=e.N[r*4],s[r*4+2]=e.N[r*4+2];return{...e,P:n,N:s,I:Array.from(e.I).reverse()}};var Rm="puppet-heist-settings",Pm={low:{res:.7,shadow:0,post:0,glow:0,haze:0,far:26},medium:{res:.9,shadow:512,post:1,glow:0,haze:1,far:34},high:{res:1.15,shadow:1024,post:1,glow:1,haze:1,far:46},ultra:{res:2,shadow:2048,post:1,glow:1,haze:1,far:60}},Mc={fwd:["Forward","KeyW"],left:["Left","KeyA"],back:["Back","KeyS"],right:["Right","KeyD"],run:["Run","ShiftLeft"],crouch:["Crouch","KeyC"],up:["Climb your string","Space"],use:["Grab, open, use","Mouse0"],toss:["Throw, put away","Mouse2"],stash:["Put in sack","KeyE"],lamp:["Lamp","KeyF"],listen:["Hold still and listen","KeyQ"],t1:["Cork gun","Digit1"],t2:["Music box","Digit2"],t3:["Marbles","Digit3"],t4:["Wind-up monkey","Digit4"],t5:["Glue pot","Digit5"],map:["Hold for big map","Tab"],dance:["Dance","KeyG"],chat:["Type to friends","KeyT"],talk:["Push to talk","KeyV"],mute:["Mute your mic","KeyM"]},jf={sens:1,invert:!1,fov:75,bright:1,vol:.9,music:.7,voices:1,quality:"auto",bob:!0,hold:!1,fps:!1,film:!0,guide:!0,mini:!0,told:{},stolen:{},played:0,look:"",ptt:!1,mimic:!0,best:0,total:0,vfx:"puppet",name:"",keys:Object.fromEntries(Object.entries(Mc).map(([i,t])=>[i,t[1]]))},wt=structuredClone(jf);try{let i=JSON.parse(localStorage.getItem(Rm)||"{}");Object.assign(wt,i,{keys:{...jf.keys,...i.keys}})}catch{}var ki=()=>{try{localStorage.setItem(Rm,JSON.stringify(wt))}catch{}},wc=i=>({Mouse0:"Left click",Mouse1:"Middle click",Mouse2:"Right click",Mouse3:"Mouse back",Mouse4:"Mouse forward",Space:"Space",Tab:"Tab",ShiftLeft:"Shift",ShiftRight:"Right Shift",CapsLock:"Caps Lock",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"})[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "),pb=i=>/^(Control|Meta|Alt|Escape|F\d)/.test(i);function ai(i,t,e){let n=ai.tab||"Graphics",s=null,r=(d,m={},...x)=>{let g=document.createElement(d);for(let p in m)p in g?g[p]=m[p]:g.setAttribute(p,m[p]);return g.append(...x),g},o=(d,m)=>{wt[d]=m,ki(),t(d)},a=(d,m,x)=>r("label",{className:"set"},r("span",{},d,...x?[r("small",{},x)]:[]),m),l=(d,m,x,g,p)=>{let b=r("output",{},p(wt[d])),_=r("input",{type:"range",min:m,max:x,step:g,value:wt[d]});return _.oninput=()=>{o(d,+_.value),b.textContent=p(+_.value)},r("span",{className:"rng"},_,b)},c=d=>{let m=r("input",{type:"checkbox",checked:!!wt[d]});return m.onchange=()=>o(d,m.checked),m},h=(d,m)=>{let x=r("select",{},...Object.entries(m).map(([g,p])=>r("option",{value:g},p)));return x.value=wt[d],x.onchange=()=>{o(d,x.value),f()},x},u=d=>Math.round(d*100)+"%",f=()=>{ai.tab=n;let d={Graphics:()=>[a("Quality",h("quality",{auto:"Automatic",low:"Low, fastest",medium:"Medium",high:"High",ultra:"Ultra"}),wt.quality==="auto"?"Now using "+e().level:""),a("Brightness",l("bright",.5,2.2,.05,u)),a("Field of view",l("fov",60,100,1,m=>m+"\xB0")),a("Film look",c("film"),"Grain and soft edges, like an old horror tape"),a("Head movement",c("bob")),a("Mini map",c("mini")),a("Yarn trail",c("guide"),"Shows the way to the hatch when you\u2019re carrying loot, and the way out"),a("Show frames per second",c("fps"))],Mouse:()=>[a("Mouse speed",l("sens",.2,3,.05,u)),a("Flip up and down",c("invert")),a("Hold to crouch",c("hold"),"Off means one press to crouch, one to stand")],Keys:()=>[r("p",{className:"fine"},"Click one, then press the new key or mouse button. Ctrl is off limits in a browser, because Ctrl+W closes the tab."),r("div",{className:"binds"},...Object.entries(Mc).map(([m,[x]])=>{let g=r("button",{className:"bind"+(s===m?" wait":"")},s===m?"Press a key":wc(wt.keys[m]));return g.onclick=()=>{s=m,ai.catch=p=>{if(ai.catch=null,s=null,p&&!pb(p)){let b=Object.keys(wt.keys).find(_=>wt.keys[_]===p&&_!==m);b&&(wt.keys[b]=wt.keys[m]),wt.keys[m]=p,ki(),t("keys")}f()},f()},r("div",{},r("span",{},x),g)})),r("button",{onclick:()=>{wt.keys={...jf.keys},ki(),t("keys"),f()}},"Reset keys")],Sound:()=>[a("Everything",l("vol",0,1,.05,u)),a("Music",l("music",0,1,.05,u)),a("Friends\u2019 voices",l("voices",0,2,.05,u)),a("Push to talk",c("ptt"),"Off means your mic is always on"),a("The copycat can repeat my voice",c("mimic"),"One monster plays back bits of what you said. Only kept while you play, never saved")]};i.replaceChildren(r("div",{className:"tabs"},...Object.keys(d).map(m=>{let x=r("button",{className:m===n?"on":""},m);return x.setAttribute("aria-pressed",m===n),x.onclick=()=>{n=m,s=null,ai.catch=null,f()},x})),r("div",{className:"sets"},...d[n]()))};return f(),f}var km=Object.keys(sn),Zt=i=>Math.round(i*100)/100,Jf=(...i)=>i.reduce((t,e,n)=>t|(e?1<<n:0),0),Im="puppet-heist-",Sa=7,mb=i=>String(i??"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g," ").trim(),Co=[16738893,3525045,16169275,11898111];function Kf(i,t,e){let n=i.m,s=i.u,r=[];for(let o of i.loot){let a=[o.id,Zt(o.p[0]),Zt(o.p[1]),Zt(o.p[2]),Jf(o.gone,o.rest,o.box<0,o.racked),Math.round(o.val),o.held,Zt(o.ry)];o.k==="limb"?a.push(o.part,o.who,o.junk||0):o.xtra&&a.push(o.k);let l=a.join();(t||e[o.id]!==l)&&(e[o.id]=l,r.push(a))}return{t:Zt(i.t),tm:Zt(i.time),$:i.money,q:i.quota,ph:i.phase,ht:i.heat,m:[Zt(n.x),Zt(n.z),Zt(n.yaw),n.s,Zt(n.speed),n.tgt,Zt(n.t),Zt(n.walk),n.robbed?1:0,Zt(n.look||0)],cc:i.cc&&[i.cc.n,Zt(i.cc.x),Zt(i.cc.z),Zt(i.cc.yaw),i.cc.s,i.cc.as,Zt(i.cc.sp),Zt(i.cc.walk)],dm:Zt(i.dim),ch:Zt(i.chime),pk:i.pick,c:i.c.map(o=>[o.k,Zt(o.x),Zt(o.z),Zt(o.yaw),o.s,o.by,Zt(o.dist||0)]),...t?{sp:i.fx.filter(o=>o.t>9e4).map(o=>o.id)}:{},u:s&&[Zt(s.x),Zt(s.z),Zt(s.yaw),s.s,Zt(s.walk),s.frozen?1:0],fx:i.fx.filter(o=>o.t<9e4).map(o=>[o.id,o.k,Zt(o.x),Zt(o.z),Zt(o.t)]),bx:i.L.boxesIn.filter(o=>o.open).map(o=>o.id),hb:i.L.hides.filter(o=>o.by>=0).map(o=>[o.id,o.by]),L:r,ps:i.ps.map(o=>[o.id,Zt(o.x),Zt(o.y),Zt(o.z),Zt(o.yaw),Zt(o.pitch),Jf(o.hang,o.crouch,o.lamp,o.ground,o.running,o.arms[0],o.arms[1],o.leg,o.out,o.away,o.carried),o.hold?o.hold.id:-1,o.sack.length,o.hid,km.map(a=>o.toys[a]),Zt(o.tr.x),Zt(o.tr.z),Zt(o.vy),Zt(o.sp),Zt(o.walk),Zt(o.stun),Zt(o.voice),o.eq,o.name,o.col,Zt(o.note),Zt(o.low),Zt(o.still),o.look||"",o.arms,o.leg,o.by,o.grabs,o.bit,o.dance?1:0,o.nm?1:0,o.cash,Object.keys(Gn).map(a=>o.up[a]),o.tan])}}var vn=(i,t)=>!!(i>>t&1);function Lm(i,t,e){i.t=t.t,i.time=t.tm,i.money=t.$,i.quota=t.q,i.phase=t.ph,i.heat=t.ht;let n=i.m;if(n.to_=[t.m[0],t.m[1],t.m[2]],[,,,n.s,n.speed,n.tgt,n.t]=t.m,n.robbed=t.m[8],n.look=t.m[9],n.nw=t.m[7],Math.hypot(n.x-t.m[0],n.z-t.m[1])>3&&([n.x,n.z,n.yaw]=t.m),t.u?(i.u||={x:t.u[0],z:t.u[1],walk:0},Object.assign(i.u,{to_:t.u,s:t.u[3],frozen:t.u[5],nw:t.u[4]}),Math.hypot(i.u.x-t.u[0],i.u.z-t.u[1])>3&&(i.u.x=t.u[0],i.u.z=t.u[1])):i.u=null,i.spill||=i.fx.filter(r=>r.t>9e4),t.sp&&(i.spill=i.spill.filter(r=>t.sp.includes(r.id))),i.fx=[...i.spill,...t.fx.map(([r,o,a,l,c])=>({id:r,k:o,x:a,z:l,t:c,w:0}))],t.cc){let[r,o,a,l,c,h,u,f]=t.cc;i.cc?.n!==r&&(i.cc={n:r,x:o,z:a,yaw:l,walk:f}),Object.assign(i.cc,{s:c,as:h,sp:u,nw:f,to_:[o,a,l]})}else i.cc=null;i.dim=t.dm,i.chime=t.ch,i.pick=t.pk,i.c.length=t.c.length,t.c.forEach(([r,o,a,l,c,h,u],f)=>{let d=i.c[f]||={x:o,z:a,yaw:l};Object.assign(d,{k:r,s:c,by:h,dist:u,to_:[o,a,l]}),Math.hypot(d.x-o,d.z-a)>3&&(d.x=o,d.z=a)});for(let r of t.bx)i.L.boxesIn[r].open=1;for(let r of i.L.hides)r.by=-1;for(let[r,o]of t.hb)i.L.hides[r].by=o;for(let r of t.L){let o=i.loot[r[0]];o||(o={id:r[0],...r.length===9?{k:r[8],xtra:1,box:-1}:{k:"limb",part:r[8],who:r[9],junk:r[10]},v:[0,0,0],p:[r[1],r[2],r[3]]},i.loot[r[0]]=o),o.to_=[r[1],r[2],r[3]],o.gone=vn(r[4],0),o.rest=vn(r[4],1),vn(r[4],2)&&(o.box>=0&&(o.p=[...o.to_]),o.box=-1),o.racked=vn(r[4],3),o.val=r[5],o.held=r[6]}let s=new Set;for(let r of t.ps){s.add(r[0]);let o=i.P(r[0]);o||(o=i.join({id:r[0],name:r[19],col:r[20]}));let a=r[6],l=r[0]===e;o.name=r[19],o.col=r[20],typeof r[24]=="string"&&(o.look=r[24]),o.arms=r[25]||[1,1],o.leg=r[26],o.by=r[27],o.grabs=r[28],o.bit=r[29],l||(o.nm=r[31]),o.cash=r[32],o.tan=r[34]??-1,Object.keys(Gn).forEach((c,h)=>o.up[c]=r[33][h]),o.out=vn(a,8),o.away=vn(a,9),o.carried=vn(a,10),o.hold=r[7]>=0&&i.loot[r[7]]||null,o.sack=Array(r[8]).fill({k:"duck"}),km.forEach((c,h)=>o.toys[c]=r[10][h]),o.eq=r[18],o.note=r[21],l?o.hid!==r[9]&&!(o.hidT>0)&&(o.hid=r[9]):(o.hid=r[9],o.to_=[r[1],r[2],r[3],r[4]],o.pitch=r[5],o.hang=vn(a,0),o.crouch=vn(a,1),o.lamp=vn(a,2),o.ground=vn(a,3),o.running=vn(a,4),o.tr.x=r[11],o.tr.z=r[12],o.vy=r[13],o.sp=r[14],o.nw=r[15],o.stun=r[16],o.voice=r[17],o.low=r[22],o.still=r[23],o.dance=r[30],Math.hypot(o.x-r[1],o.z-r[3])>4&&([,o.x,o.y,o.z]=r))}i.ps=i.ps.filter(r=>s.has(r.id))}var zm=i=>[Zt(i.x),Zt(i.y),Zt(i.z),Zt(i.vx),Zt(i.vy),Zt(i.vz),Zt(i.yaw),Zt(i.pitch),Jf(i.hang,i.crouch,i.lamp,i.ground,i.running,i.dance,i.nm),Zt(i.still),Zt(i.low),Zt(i.walk),Zt(i.sp),i.tr.a,i.tr.b,Zt(i.tr.t),Zt(i.voice),Zt(i.by>=0?i.wrig:i.wig)];function Dm(i,t){!Array.isArray(t)||t.length<18||t.some(e=>!Number.isFinite(e))||(i.hid<0&&!i.out&&(i.x=Math.max(-25.9,Math.min(25.9,t[0])),i.y=t[1],i.z=Math.max(-22.1,Math.min(22.1,t[2])),[i.vx,i.vy,i.vz]=[t[3],t[4],t[5]]),i.yaw=t[6],i.pitch=t[7],i.hang=vn(t[8],0),i.crouch=vn(t[8],1),i.lamp=vn(t[8],2),i.ground=vn(t[8],3),i.running=vn(t[8],4),i.dance=vn(t[8],5)?1:0,i.nm=vn(t[8],6),i.still=t[9],i.low=t[10],i.walk=t[11],i.sp=t[12],t[13]>=0&&t[13]<42&&t[14]>=0&&t[14]<42&&(i.tr.a=t[13],i.tr.b=t[14],i.tr.t=t[15]),i.voice=t[16],i.carried?i.wig=t[17]:i.by>=0&&(i.wrig=t[17]))}var Sc=class{constructor(t){this.opts=t,this.friends=new Map,this.calls=new Map,this.on={},this.role=null,this.next=1}fire(t,...e){this.on[t]?.(...e)}open(t,e){return new Promise((n,s)=>{let r=self.Peer;if(!r)return s(new Error("offline"));let o=e?{...this.opts,config:{iceServers:[]}}:this.opts,a=this.peer=t?new r(t,o):new r(o),l=0;a.on("open",()=>{l=1,n(a)}),a.on("error",c=>{l?c.type==="peer-unavailable"&&this.fire("nohost"):s(c)}),a.on("disconnected",()=>{setTimeout(()=>{try{!a.destroyed&&a.disconnected&&a.reconnect()}catch{}},2500)}),a.on("call",c=>{c.answer(this.mic),this.voice(c)})})}async host(t){this.lan=!!t;let e="ABCDEFGHJKMNPRSTUVWXYZ";for(let n=0;n<4;n++){this.code=(t?"L":"")+Array.from({length:t?3:4},()=>e[Math.floor(Math.random()*e.length)]).join("");try{await this.open(Im+this.code,t);break}catch(s){if(s.type!=="unavailable-id"||n===3)throw s}}return this.role="host",this.beat=setInterval(()=>{for(let[n,s]of this.friends)if(performance.now()-s.seenAt>12e3){this.friends.delete(n);try{n.close()}catch{}this.fire("left",s)}else n.open&&n.send({hb:1})},2e3),this.peer.on("connection",n=>{n.on("data",r=>{let o=this.friends.get(n);if(o&&(o.seenAt=performance.now()),r?.bye)return s();if(r?.hi&&!this.friends.has(n)){if(r.v!==Sa){n.send({old:Sa});return}if(this.friends.size>=3){n.send({full:1});return}let l=mb(r.hi).slice(0,14)||"Puppet";for(let h=2,u=l;this.taken?.(l);h++)l=u.slice(0,11)+" "+h;let c={c:n,id:this.claim?this.claim(l):this.next++,name:l,seen:{},seenAt:performance.now()};c.col=[1,2,3].find(h=>![...this.friends.values()].some(u=>u.col===h)),this.friends.set(n,c),n.send({you:c.id,peers:[...this.friends.values()].filter(h=>h!==c).map(h=>h.c.peer)}),this.fire("join",c);return}let a=this.friends.get(n);a&&this.fire("msg",a,r)});let s=()=>{let r=this.friends.get(n);r&&(this.friends.delete(n),this.fire("left",r))};n.on("close",s),n.on("error",s),n.on("iceStateChanged",r=>{(r==="failed"||r==="closed")&&s()})}),this.code}async join(t,e){t=t.toUpperCase().trim(),this.lan=t[0]==="L",await this.open(null,this.lan),this.role="guest";let n=this.link=this.peer.connect(Im+t,{reliable:!0,serialization:"json"});return new Promise((s,r)=>{let o=setTimeout(()=>r(new Error("timeout")),15e3);this.on.nohost=()=>{clearTimeout(o),r(new Error("nohost"))},n.on("open",()=>n.send({hi:e||"Puppet",v:Sa})),n.on("error",r),n.on("data",l=>{if(this.heard=performance.now(),l.old)clearTimeout(o),r(new Error("old"));else if(l.full)clearTimeout(o),r(new Error("full"));else if(l.you){clearTimeout(o),this.id=l.you,this.heard=performance.now(),this.beat=setInterval(()=>{performance.now()-this.heard>12e3?this.fire("lost"):this.send({hb:1})},2e3);for(let c of[n.peer,...l.peers]){let h=this.peer.call(c,this.mic,{metadata:{id:l.you}});h&&this.voice(h)}s(l.you)}else this.fire("msg",null,l)});let a=()=>this.fire("lost");n.on("close",a),n.on("iceStateChanged",l=>{(l==="failed"||l==="closed")&&a()})})}voice(t){t.on("stream",e=>{this.calls.get(t.peer)?.stream!==e&&(this.calls.set(t.peer,{c:t,stream:e}),this.fire("stream",t.peer,e))}),t.on("close",()=>{this.calls.delete(t.peer),this.fire("hush",t.peer)})}async info(){let t=[];for(let e of this.role==="guest"?[this.link]:[...this.friends.keys()])try{let n=await e.peerConnection.getStats(),s=null;n.forEach(a=>{a.type==="candidate-pair"&&a.state==="succeeded"&&(a.nominated||!s)&&(s=a)});let r=s&&n.get(s.localCandidateId),o=s&&n.get(s.remoteCandidateId);t.push(`${r?.candidateType||"?"} to ${o?.candidateType||"?"}, ${Math.round((s?.currentRoundTripTime||0)*1e3)} ms`)}catch{t.push("unknown")}return t.join(" | ")}kick(t){for(let[e,n]of this.friends)n.id===t&&(e.send({out:1}),this.friends.delete(e),setTimeout(()=>{try{e.close()}catch{}},400),this.fire("left",n))}sendAll(t){for(let e of this.friends.values())e.c.open&&e.c.send(t)}send(t){this.link?.open&&this.link.send(t)}quit(){clearInterval(this.beat),this.role==="guest"&&this.send({bye:1});try{this.peer?.destroy()}catch{}this.role=null,this.friends.clear(),this.calls.clear()}},Ao={puppet:["Puppet",1.38,.35],squeaky:["Squeaky",1.8,.1],giant:["Giant",.66,.15],tin:["Tin can",1.05,.75],plain:["Just me",1,0]},gb="class S extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'p',defaultValue:1,automationRate:'k-rate'}]}constructor(){super();this.b=new Float32Array(8192);this.w=0;this.f=0}process(i,o,q){const x=i[0][0],y=o[0][0],p=q.p[0],N=1400;if(!y)return true;for(let n=0;n<y.length;n++){this.b[this.w]=x?x[n]:0;if(Math.abs(p-1)<.01)y[n]=this.b[this.w];else{this.f+=(1-p)/N;this.f-=Math.floor(this.f);let s=0;for(let k=0;k<2;k++){const f=(this.f+k*.5)%1,d=f*N+2,r=(this.w-d+8192)%8192,a=Math.floor(r),t=r-a,g=Math.sin(Math.PI*f);s+=g*g*(this.b[a]*(1-t)+this.b[(a+1)%8192]*t)}y[n]=s}this.w=(this.w+1)%8192}return true}}registerProcessor('shift',S)",xb="class T extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const x=i[0][0];if(x)for(let k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}}registerProcessor('tap',T)",Ec=class{constructor(t,e){this.ac=t,this.bus=e,this.on=new Map,this.level=0,this.muted=!1,this.buf=new Float32Array(512),this.out=t.createMediaStreamDestination(),this.stream=this.out.stream,this.clips=new Map,this.allow=()=>!0,this.ready=t.audioWorklet?t.audioWorklet.addModule(URL.createObjectURL(new Blob([xb],{type:"text/javascript"}))).catch(()=>{}):Promise.resolve()}async tap(t,e){await this.ready;try{let n=new AudioWorkletNode(this.ac,"tap",{numberOfOutputs:0}),s={cur:[],q:0,v:0};return n.port.onmessage=r=>this.hear(t,s,r.data),e.connect(n),n}catch{}}hear(t,e,n){if(!this.allow(t)){e.cur=[],e.v=0,this.clips.delete(t);return}let s=this.ac.sampleRate,r=0;for(let l of n)r+=l*l;let o=Math.sqrt(r/n.length)>.018;if(!o&&!e.cur.length)return;e.cur.push(n),o?(e.q=0,e.v++):e.q++;let a=e.cur.length*2048/s;if(!(e.q*2048/s<.3&&a<2.8)){if(e.v*2048/s>.4){let l=this.ac.createBuffer(1,e.cur.length*2048,s),c=l.getChannelData(0);e.cur.forEach((u,f)=>c.set(u,f*2048));let h=this.clips.get(t)||[];h.length<7?h.push(l):h[Math.floor(Math.random()*7)]=l,this.clips.set(t,h)}e.cur=[],e.q=e.v=0}}clip(t){let e=this.clips.get(t);return e?.length?e[Math.floor(Math.random()*e.length)]:null}async start(t){let e=this.ac,n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});this.raw=n;let s=e.createMediaStreamSource(n);this.me=e.createAnalyser(),this.me.fftSize=512,s.connect(this.me);let r;try{await e.audioWorklet.addModule(URL.createObjectURL(new Blob([gb],{type:"text/javascript"}))),r=new AudioWorkletNode(e,"shift",{outputChannelCount:[1]}),this.p=r.parameters.get("p"),s.connect(r)}catch{r=s}this.wet=e.createGain(),this.dry=e.createGain();let o=e.createDelay(.05),a=e.createGain(),l=e.createBiquadFilter();o.delayTime.value=.0042,a.gain.value=.55,l.type="bandpass",l.frequency.value=1300,l.Q.value=.7,this.gate=e.createGain(),r.connect(this.dry).connect(this.gate),r.connect(l).connect(o),o.connect(a).connect(o),o.connect(this.wet).connect(this.gate),this.gate.connect(this.out),this.set(t),this.tap("me",this.gate)}set(t){this.kind=t;let[,e,n]=Ao[t]||Ao.puppet;this.p&&(this.p.value=this.tiny?Math.max(1.9,e):e),this.wet&&(this.wet.gain.value=n*1.6,this.dry.gain.value=1-n*.6)}mute(t){this.muted!==t&&(this.muted=t,this.gate&&this.gate.gain.setTargetAtTime(t?0:1,this.ac.currentTime,.012))}rms(t){t.getFloatTimeDomainData(this.buf);let e=0;for(let n of this.buf)e+=n*n;return Math.sqrt(e/this.buf.length)}mine(){if(!this.me||this.muted)return this.level=0;let t=Math.min(1,Math.max(0,(this.rms(this.me)-.012)*7));return this.level+=(t-this.level)*(t>this.level?.6:.15)}add(t,e){this.drop(t);let n=this.ac,s=new Audio;s.srcObject=e,s.muted=!0,s.play?.().catch(()=>{});let r=n.createMediaStreamSource(e),o=n.createAnalyser(),a=n.createBiquadFilter(),l=n.createGain(),c=n.createPanner();o.fftSize=512,a.type="lowpass",a.frequency.value=15e3,c.panningModel="HRTF",c.distanceModel="linear",c.refDistance=1.5,c.maxDistance=17,c.rolloffFactor=1,r.connect(o),r.connect(a).connect(l).connect(c).connect(this.bus);let h={el:s,s:r,a:o,l:a,g:l,p:c,v:0};this.on.set(t,h),this.tap(t,r).then(u=>h.tap=u)}drop(t){let e=this.on.get(t);e&&(e.s.disconnect(),e.g.disconnect(),e.p.disconnect(),e.el.srcObject=null,this.on.delete(t))}place(t,e,n,s,r,o,a,l){let c=this.on.get(t);if(!c)return 0;let h=this.ac.currentTime;a&&(e=l.x,n=l.y,s=l.z-.5),c.p.positionX.setTargetAtTime(e,h,.04),c.p.positionY.setTargetAtTime(n,h,.04),c.p.positionZ.setTargetAtTime(s,h,.04),c.l.frequency.setTargetAtTime(r?15e3:750,h,.08),c.g.gain.setTargetAtTime(o*(c.vol??1)*(r?1.25:.8),h,.08);let u=Math.min(1,Math.max(0,(this.rms(c.a)-.01)*7));return c.v+=(u-c.v)*(u>c.v?.6:.2)}};var tt=i=>document.getElementById(i),Mi=F,Qf=matchMedia("(prefers-reduced-motion:reduce)").matches,cn=(i,t,e)=>i<t?t:i>e?e:i,je=(i,t)=>1-Math.exp(-i*t),Fe=Math.hypot,Qi=i=>Math.atan2(Math.sin(i),Math.cos(i)),Js=(i,t)=>i+Math.random()*(t-i),Ne=new Mi,Ki=new Mi,Fn=new Mi,ji=new Mi,Um=new qi,yb=new Ee,Ha=new Mi(0,1,0),ns=!!self.PUPPET_ONLINE,Zc=[],Dc=[];addEventListener("error",i=>Zc.push((i.message||"error")+" @ "+String(i.filename||"").split("/").pop().slice(0,30)+":"+i.lineno+":"+i.colno));addEventListener("unhandledrejection",i=>Zc.push("promise: "+String(i.reason?.stack||i.reason).slice(0,240)));var pd=async i=>{let t=self.PUPPET_PACK?.[i];if(t===void 0)return fetch(i);if(delete self.PUPPET_PACK[i],typeof t!="string")return{json:async()=>t};let e=atob(t),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new Response(n)};self.puppetGet=pd;if(!document.createElement("canvas").getContext("webgl2")){tt("load").textContent="This browser can\u2019t draw 3D right now. Try Chrome or Edge, and check that hardware acceleration is on.";for(let i of["alone","friends","dress1"])tt(i).disabled=!0;throw new Error("no webgl2")}var He=new Ol({canvas:tt("view"),antialias:!0,powerPreference:"high-performance"});He.shadowMap.enabled=!0;He.shadowMap.type=wf;He.toneMapping=xa;He.autoClear=!1;He.info.autoReset=!1;var fe=new fo;fe.background=new ie(329485);fe.fog=new Bl(329486,.042);var ae=new mn(75,1,.05,40);ae.rotation.order="YXZ";fe.add(ae);var md=new fo,Pr=new mn(55,1,.01,10);md.add(Pr);var Oo="medium",li=1,Ui=null,Uc=null,Ks=null,vb={uniforms:{tDiffuse:{value:null},t:{value:0},amt:{value:1},hurt:{value:0},res:{value:new vt(1,1)}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform float amt;uniform float hurt;uniform vec2 res;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 q=.5+d*(1.+r2*.045*amt);float ca=(.0009+r2*.0055)*amt+hurt*.012;vec3 c=vec3(texture2D(tDiffuse,q+d*ca).r,texture2D(tDiffuse,q).g,texture2D(tDiffuse,q-d*ca).b);
float l=dot(c,vec3(.299,.587,.114));c=mix(c,vec3(l),.10*amt);c+=mix(vec3(-.004,.004,.016),vec3(.02,.006,-.016),smoothstep(.0,.65,l))*amt;c=mix(c,c*c*(3.-2.*c),.32*amt);
vec2 g=floor(u*res/1.6);float n=h(g+fract(t)*91.7)-.5;c+=n*(.055*amt)*(1.15-l);c*=1.-.012*amt*sin(u.y*res.y*1.7);c*=1.-smoothstep(.18,.62,r2)*.55*amt;gl_FragColor=vec4(max(c,0.),1.);}`},za=()=>Pm[Oo];function Da(){let i=Math.min(devicePixelRatio,2)*za().res/(devicePixelRatio>1.4?1.25:1)*li;He.setPixelRatio(Math.max(.4,i)),He.setSize(innerWidth,innerHeight,!1);for(let t of[ae,Pr])t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix();Ui&&(Ui.setPixelRatio(He.getPixelRatio()),Ui.setSize(innerWidth,innerHeight),Uc.setSize(innerWidth*He.getPixelRatio()/2,innerHeight*He.getPixelRatio()/2),Ks.uniforms.res.value.set(innerWidth,innerHeight).multiplyScalar(He.getPixelRatio()))}addEventListener("resize",Da);var Ua=new yo(8165080,4863526,.7),jc=new vo(9416959,.3);jc.position.set(4,9,3);fe.add(Ua,jc);var gd=(i,t,e,n,s,r)=>{let o=new nc(i,0,t,e,n,s);return r&&(o.castShadow=!0,o.shadow.camera.near=.25,o.shadow.bias=-.002,o.shadow.normalBias=.03),o},An=gd(16768942,26,.66,.75,.4,1);ae.add(An,An.target);An.position.set(-.3,-.22,0);An.target.position.set(0,-.1,-6);var lh=new ga(16764822,0,5,1.8);ae.add(lh);lh.position.set(0,0,-.2);var bi=gd(16747066,15,.75,.6,1.2,1);fe.add(bi,bi.target);var Ji=new ga(16758085,0,7,1.6);fe.add(Ji);var td=ns?[0,1,2].map(()=>{let i=gd(16768942,14,.5,.8,1.1);return fe.add(i,i.target),i}):[];function e0(i){Oo=i;let t=za();for(let e of[An,bi])e.castShadow=t.shadow>0,t.shadow&&e.shadow.mapSize.x!==(e===bi?Math.min(1024,t.shadow):t.shadow)&&(e.shadow.mapSize.setScalar(e===bi?Math.min(1024,t.shadow):t.shadow),e.shadow.map?.dispose(),e.shadow.map=null);ae.far=t.far,qs.uHaze.value=t.haze,t.post&&!Ui&&(Ui=new hc(He,new Mn(4,4,{type:si,samples:2})),Ui.addPass(new uc(fe,ae)),Uc=new wo(new vt(256,256),.34,.65,1),Ui.addPass(Uc),Ui.addPass(new fc),Ks=new Mo(vb),Ui.addPass(Ks)),Ui&&(Uc.enabled=!!t.glow,Ks.enabled=wt.film),Da()}var Na=()=>{e0(wt.quality==="auto"?Pa:wt.quality)},Pa="medium",Tn,No,ko,ts={},Nn={},_b="duck chicken bell horn melon trombone radio drum pan bucket projector step1 step2 cash lose thud clack grab throwp boing snip strain hum hey hm gone laugh stomp squeak heart sting jack creak door drone chase glass pop bonk slip zzz cymbal music chime shriek sniff bellring alarm thunder ring chatter chomp whoosh waltz fanfare".split(" ");async function Nc(){if(Tn)return Tn.resume();Tn=new(window.AudioContext||window.webkitAudioContext),ko=Tn.createGain(),ko.gain.value=wt.vol,ko.connect(Tn.destination),No=Tn.createDynamicsCompressor(),No.connect(ko),await Promise.all(_b.map(async i=>{try{ts[i]=await Tn.decodeAudioData(await(await pd(`sfx/${i}.mp3`)).arrayBuffer())}catch{}}));for(let i of["drone","chase","alarm","waltz"])if(ts[i]){let t=Tn.createBufferSource(),e=Tn.createGain();t.buffer=ts[i],t.loop=!0,e.gain.value=0,t.connect(e).connect(No),t.start(),Nn[i]=e.gain}}function Bt(i,t=1,e=1){if(!ts[i])return;let n=Tn.createBufferSource(),s=Tn.createGain();return n.buffer=ts[i],n.playbackRate.value=e*Js(.95,1.05),s.gain.value=t,n.connect(s).connect(No),n.start(),n}function ne(i,t,e,n,s=1,r=1,o=2.4){if(!ts[i]||!D||Fe(t-ae.position.x,n-ae.position.z)>34)return;let l=Tn.createBufferSource(),c=Tn.createGain(),h=Tn.createPanner(),u=Tn.createBiquadFilter();l.buffer=ts[i],l.playbackRate.value=r*Js(.96,1.04),h.panningModel="HRTF",h.refDistance=o,h.rolloffFactor=1.35,h.positionX.value=t,h.positionY.value=e,h.positionZ.value=n;let f=D.los(ae.position.x,ae.position.y,ae.position.z,t,e,n,1);return u.type="lowpass",u.frequency.value=f?16e3:1100,c.gain.value=s*(f?1:.8),l.connect(c).connect(u).connect(h).connect(No),l.start(),{s:l,p:h,l:u}}function bb(){if(!Tn)return;let i=Tn.listener,t=ae.getWorldDirection(Ne),e=ae.position;i.positionX?(i.positionX.value=e.x,i.positionY.value=e.y,i.positionZ.value=e.z,i.forwardX.value=t.x,i.forwardY.value=t.y,i.forwardZ.value=t.z):(i.setPosition(e.x,e.y,e.z),i.setOrientation(t.x,t.y,t.z,0,1,0))}var n0={};async function Mb(){let i=0,t=()=>self.puppetBroken||(tt("load").textContent=`Unlocking the doors\u2026 ${++i} of 3`);await Promise.all([Tm().then(t),...["props","things"].map(async e=>{Mm(await(await pd(`data/${e}.json`)).json()),t()})])}var Di,Po,_r,we,Fo,ws,qn,Cr,ci,br,Ia,i0,Ni,Jc,ka=[],Fc=[],En=(i,t,e,n,s,r)=>{let o=new xe(i,t);return o.position.set(e,n,s),r.add(o),o},er=()=>wt.look||Ii[it?.col||0];function wb(i){let t=new Gl(new Ci(1,1,1,5),new ii({color:i,emissive:i,emissiveIntensity:.35,roughness:.8}),14);t.frustumCulled=!1,fe.add(t);let e=En(an("it_trolley"),Ge("prop"),0,0,0,fe);return e.scale.set(1.5,-1.5,1.5),{r:t,t:e}}function Sb(){Di=new xi("maker"),Di.o.scale.setScalar(1.5),Di.root=new Ue,Di.root.add(Di.o),fe.add(Di.root);let i=[6,2829363,110,180];Po=new Ue,En(new Ci(.08,.08,.2,14),$s(16767392),0,-.2,0,Po);let t=new Wn;t.add(Ln(.12,.07,i,14,.03),0,-.1).add(Ln(.125,.04,i,14),0,-.34).add(oe(.2,.02,.2,i,.004),0,-.34);for(let u=0;u<6;u++)t.add(Ln(.008,.24,i,5),Math.cos(u*1.047)*.108,-.32,Math.sin(u*1.047)*.108);En(oi(t.build()),Ge("prop"),0,0,0,Po),Di.j.ForeL.add(Po),Po.position.set(0,-.36,.03),_r=new Ue;let e=new ii({color:14015458,roughness:.2,metalness:.55,emissive:2106410,side:2}),n=new ii({color:11740958,roughness:.3});_r.b=[-1,1].map(u=>{let f=new Ue,d=new ua;return d.moveTo(0,0),d.lineTo(u*.06,.02),d.lineTo(u*.012,.62),d.lineTo(0,.6),En(new Jl(d,{depth:.014,bevelEnabled:!0,bevelSize:.004,bevelThickness:.003,bevelSegments:1}),e,0,0,u*.01,f),En(new mo(.06,.018,10,24),n,-u*.06,-.12,0,f),_r.add(f),f}),Di.j.ForeR.add(_r),_r.position.set(0,-.36,.04),_r.rotation.x=Math.PI*.98,ws=new Ue;for(let u=0;u<5;u++)En(new Kl(.07),$s(16769658),Math.cos(u*1.257)*.45,0,Math.sin(u*1.257)*.45,ws);fe.add(ws),qn=new xi(Ii[1],!0,Ge("ghost")),fe.add(qn.o),qn.o.visible=!1,Cr=new xi(er()),fe.add(Cr.o),Cr.o.visible=!1,we={g:new Ue,arm:[],str:[],toy:{}},Pr.add(we.g),we.h=new yo(12570879,7031344,.7),we.d=new vo(16769200,2),we.d.position.set(-1,2,2),md.add(we.h),Pr.add(we.d,we.d.target),we.d.target.position.set(0,0,-1),[0,1].forEach(u=>{let f=new Ue;f.hand=En(an("it_sack"),Ge("skin"),0,0,0,f),f.hand.scale.setScalar(.95),we.g.add(f),we.arm.push(f),we.str.push(En(new Ci(.0012,.0016,1,6),$s(16180928,{transparent:!0,opacity:.55,fog:!1}),0,0,0,we.g))}),we.torch=En(an("it_lamp"),Ge("prop"),0,-.36,.05,we.arm[0]),we.torch.rotation.x=Math.PI+.05,we.torch.scale.setScalar(.72),we.torch.position.set(0,-.27,.06);for(let u in sn){let f=En(an("it_"+u),Ge("prop"),.2,-.27,-.5,we.g);f.visible=!1,we.toy[u]=f}s0();let s=200;Fo=new Wl(new Ke().setAttribute("position",new Ze(new Float32Array(s*3).map(()=>Js(-5,5)),3)),new ca({color:16769712,size:.014,transparent:!0,opacity:.5,depthWrite:!1})),Fo.frustumCulled=!1,fe.add(Fo);for(let u=0;u<(ns?4:1);u++)ka.push(wb(Co[u]));{let u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d"),d=f.createRadialGradient(32,32,2,32,32,31);d.addColorStop(0,"rgba(0,0,0,.85)"),d.addColorStop(.6,"rgba(0,0,0,.4)"),d.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=d,f.fillRect(0,0,64,64);let m=new ni({map:new Yi(u),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let x=0;x<9;x++){let g=En(new $i(1,1),m,0,.03,0,fe);g.rotation.x=-Math.PI/2,g.visible=!1,g.renderOrder=1,Fc.push(g)}}{let f=new Ke;f.setAttribute("position",new Ze(new Float32Array(1320),3)),f.setAttribute("uv",new Ze(new Float32Array(880),2));let d=[];for(let m=0;m<219;m++)d.push(m*2,m*2+1,m*2+3,m*2,m*2+3,m*2+2);f.setIndex(d),ci=new xe(f,new Qe({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{t:{value:0},c:{value:new ie(1,.75,.3)},a:{value:0}},vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float t;uniform vec3 c;uniform float a;varying vec2 u;varying float d;void main(){float tw=.75+.25*sin(u.x*46.+u.y*5.);float run=.95+1.3*pow(.5+.5*sin(u.x*2.4-t*5.),6.);float e=1.-pow(abs(u.y*2.-1.),3.);gl_FragColor=vec4(c*tw*run,a*e*exp(-d*.035)*smoothstep(.2,1.4,u.x));}"})),ci.frustumCulled=!1,ci.renderOrder=2,ci.n=220,fe.add(ci)}let r=()=>{let u=new Ue,f=d=>new Qe({transparent:!0,depthWrite:!1,side:2,blending:ms,uniforms:{c:{value:new ie(1,.86,.6)},k:{value:1}},vertexShader:"varying vec2 u;varying vec3 n;varying vec3 e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float k;varying vec2 u;varying vec3 n;varying vec3 e;void main(){"+d+"}"});return u.c=new xe(new Ci(.1,1,1,28,1,!0).translate(0,-.5,0),f("float f=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(c*k*f*f*(.06+.5*u.y*u.y)*.55,1.);")),u.d=new xe(new po(1,40).rotateX(-Math.PI/2),f("float d=length(u-.5)*2.;gl_FragColor=vec4(c*k*(1.-smoothstep(.72,1.,d))*.5,1.);")),u.add(u.c,u.d),u.c.renderOrder=5,u.aim=(d,m,x,g,p,b,_=0)=>{u.c.position.set(d,m,x),Ne.set(d-g,m-_,x-p);let v=Ne.length();u.c.quaternion.setFromUnitVectors(Ha,Ne.divideScalar(v)),u.c.scale.set(b,v,b),u.d.position.set(g,_+.035,p),u.d.scale.setScalar(b)},fe.add(u),u.visible=!1,u};br=r(),Ia=r();{Ni=new Ue;let u=$s(590083),f=new ii({color:15326382,roughness:.45,emissive:2761748});En(new Hs(1,20,14),u,0,0,0,Ni).scale.set(.115,.16,.05),En(new Hs(1,12,8),new ii({color:10496554,roughness:.3}),0,-.075,.034,Ni).scale.set(.06,.04,.035),En(new mo(1,.13,8,28),new ii({color:9180434,roughness:.35}),0,0,.012,Ni).scale.set(.113,.158,.11);for(let g=0;g<16;g++){let p=g/16*6.2832,b=En(new jl(.0165,.062-.016*(g%2),6),f,Math.cos(p)*.088,Math.sin(p)*.128,.04,Ni);b.rotation.z=p+Math.PI/2}Ni.visible=!1,fe.add(Ni)}if(ns)for(let u=0;u<2;u++){let f=En(new Ql(.15,.045,60,8),new ii({color:15324836,emissive:4864540,roughness:.8}),0,0,0,fe);f.visible=!1,Md.push(f)}i0=[0,1,2].map(()=>En(new Ci(.004,.004,1,5),$s(15786168),0,0,0,fe));let o=new fo,a=new mn(30,1,.1,10),l=document.createElement("canvas"),c=new yo(16777215,11573888,34),h=new vo(16777215,7);o.add(c),h.position.set(1,2,3),o.add(h),Jc=(u,f,d,m,x,g=l)=>{c.intensity=u.isMesh?34:1.5,h.intensity=u.isMesh?7:2.6;let p=new Mn(m,x),b=new Uint8Array(m*x*4),_=g.getContext("2d");g.width=m,g.height=x,a.aspect=m/x,a.updateProjectionMatrix(),a.position.set(...f),a.lookAt(...d),o.add(u),He.setRenderTarget(p),He.setClearColor(0,0),He.clear(),He.render(o,a),He.readRenderTargetPixels(p,0,0,m,x,b);let v=_.createImageData(m,x);for(let C=0;C<x;C++)for(let E=0;E<m;E++){let T=((x-1-C)*m+E)*4,I=(C*m+E)*4;for(let w=0;w<3;w++)v.data[I+w]=255*Math.min(1,b[T+w]/255)**.45;v.data[I+3]=b[T+3]}return _.putImageData(v,0,0),o.remove(u),He.setRenderTarget(null),p.dispose(),g};for(let u in sn)n0[u]=Jc(new xe(an("it_"+u),Ge("prop")),[.6,.55,1],[0,.13,0],96,96).toDataURL()}function s0(){let i=er();it&&(it.look=i),we.k="",Cr.wear(i)}var D=null,it=null,Re=null,js=[],Va=[],Kc=[],Lo=new Map,_i=new Map,ge="menu",zn=0,tn=0,Fi=0,od=0,Fa=0,Oc=0,Bc=0,zo=0,Tc=0,ed=0,wr=0,$n=0,Ac=75,Rr=0,Ea=1.55,Er=()=>({v:4,night:1,cash:{},ups:{},toys:{0:{popgun:2}},parts:{},names:{},job:null,seed:1+Math.floor(Math.random()*1e6)}),r0="puppet-heist-saves",xd=()=>new Date().toLocaleDateString("en-CA"),Rn={},nr="solo",ce=Er();var Tr=0,Hc=0,Qc=0,Sr=0,Do=[],Uo=null,o0=0,a0=0;try{Rn=JSON.parse(localStorage.getItem(r0)||"{}")||{}}catch{}var yd=()=>{Pt.role!=="guest"&&nr!=="daily"&&(Rn[nr]=structuredClone(ce));try{localStorage.setItem(r0,JSON.stringify(Rn))}catch{}},l0=i=>{ce.toys[i.id]={...i.toys},ce.parts[i.id]={a:[...i.arms],l:i.leg},ce.cash[i.id]=i.cash,ce.ups[i.id]={...i.up}},Cc=()=>{for(let i of D.ps)l0(i);yd()},Pt=new Sc(self.PUPPET_PEER||{debug:0}),ke=null,es={},Nm=0,Qs={},Vc=[],La=[],Eb={};function c0(){Re&&(fe.remove(Re.root),Re.dispose());for(let i of[...js.filter(Boolean),...Kc.map(t=>t.g),...Lo.values(),...Do])fe.remove(i);Do=[],js=[],Va=[],Kc=[],Lo.clear()}function ch(i){c0(),D=new pc(i),it=D.P(Rr)||D.ps[0],it.remote=!1,D.me=it,it.look=er(),Re=Am(D.L,D),fe.add(Re.root);let t=D.lobby?-.7:0;ka.forEach(e=>e.y=5.02+t),Va=Re.racks,tr=new Set,Ab=[],ad=0,ld=0,Sr=0,ke&&(ke.tiny=D.mod==="heads",ke.set(wt.vfx)),D.loot.forEach(h0),Fi=tn=Fa=wr=0;for(let e of D.ps)e.bub&&fe.remove(e.bub.s);for(let[e,n]of _i)D.P(e)||(fe.remove(n.o,n.tag),_i.delete(e));wt.quality==="auto"&&(li=Math.max(li,.8)),Da()}var Tb=i=>i==="leg"?"ShinL":i===0?"ForeL":"ForeR",tr=new Set,Ab=[],ad=0,ld=0;function h0(i){let t;if(i.k==="limb"){let n=D.P(i.who)?.look||er();if(i.part==="head"){let s=new xi(n,!0,Ge("limb"));s.face(.2,.8,.6,.5),t=s.j.Head,t.position.set(0,.05,0)}else t=new xe(i.junk?an(i.part==="leg"?"lo_leg":i.part?"lo_plunger":"lo_whisk"):bc(n)[Tb(i.part)].g,Ge("limb")),t.rotation.set(Math.PI/2,0,0),t.position.y=.12}else t=new xe(an("it_"+i.k),Ge("prop")),t.castShadow=!0,t.receiveShadow=!0,i.toy&&t.scale.setScalar(1.2),i.sz&&t.scale.setScalar(i.sz);let e=new Ue;if(e.add(t),e.m=t,i.box>=0){t.geometry.computeBoundingBox();let n=t.geometry.boundingBox.getSize(new Mi),s=Math.max(n.x,n.z),r=D.L.boxesIn[i.box].b,o=r.kind==="chest"?.3:.8;i.ry=r.ry+(n.z>n.x?Math.PI/2:0),t.scale.multiplyScalar(Math.min(1,.85/s,o/n.y,.5/Math.min(n.x,n.z)))}fe.add(e),js[D.loot.indexOf(i)]=e}var Cb=()=>[{id:0,name:wt.name||"You",col:0,toys:ce.toys[0],parts:ce.parts[0],cash:ce.cash[0],up:ce.ups[0],look:wt.look||Ii[0]},...[...Pt.friends.values()].map(i=>({id:i.id,name:i.name,col:i.col,toys:ce.toys[i.id],parts:ce.parts[i.id],cash:ce.cash[i.id],up:ce.ups[i.id],remote:!0,look:i.look||Ii[i.col]}))];function Ar(i,t){let e=i?null:ce.job||{pi:0,mod:"none",seed:ce.seed},n={seed:i?1:e.seed,night:ce.night,lobby:i,players:Cb(),job:e,jobs:i?Hf(ce.night,ce.seed):[]};if(Eb={},La=[],Qs={},ch(n),Pt.role==="host"){for(let s of Pt.friends.values())s.seen={};Pt.sendAll({go:{...n,players:n.players.map(s=>({...s,remote:!0}))},msg:t})}i&&(yd(),ce.night>1&&Math.random()<.4&&(D.L.racks[0].sc={w:Math.random()<.5?0:1,t:0})),vd(i,t)}function vd(i,t){if(it.yaw=0,it.pitch=0,ge="play",Tr=0,Oi(null),tt("view").focus(),Rb(i?t?.[2]:null),i)th(t?.[0]||"The wagon",t?.[1]||"Pick a job off the wall, then click the door",4.5);else{let e=vs[D.mod];th(D.L.place.name,`${D.mod==="none"?"":e.n+". "+e.d+". "}Steal $${D.quota}, then get out alive`,4.4),D.night===1&&(zo=5);let n=D.L.wanted;tt("want").innerHTML="";let s=D.L.prize;if(s){let r=document.createElement("div");r.id="pz",r.textContent=`Big prize: ${he[s.k].n.toLowerCase()}, $${s.val}, in the ${s.name}${D.L.room[D.L.start]!==void 0&&s.room===D.L.vault?" (climb in through a vent)":""}`,tt("want").append(r)}n.length&&tt("want").append("Wanted, pays double: "+n.map(r=>he[r].n.toLowerCase()).join(", "))}tt("want").hidden=!!i,tt("fade").style.opacity=0,(i||D.night>1)&&(zo=0,tt("tip").style.opacity=0),Ir=0,Zi=!1,_d()}var cd=0;function Rb(i){let t=tt("bill");if(!i?.length){t.classList.remove("in");return}let e=document.createElement("h3");e.textContent="Last night\u2019s stars",t.replaceChildren(e,...i.map(n=>{let s=document.createElement("div"),r=document.createElement("b"),o=document.createElement("span");return r.textContent=D.ps.length>1||i.some(a=>a.id!==i[0].id)?`${n.name}: ${n.t}`:n.t,o.textContent=n.d,s.append(r,o),s})),setTimeout(()=>{t.classList.add("in"),Bt("fanfare",.4)},500),cd=13}var hd=i=>{tt("fade").style.opacity=1,setTimeout(i,380)};function Pb(i){if(Pt.role==="guest")return;let t=D,e=i==="win",n=vs[t.mod].pay,s=i==="caught"?2600:900;if(nr==="daily"){let o=xd(),a=Rn.daily?.d===o?Rn.daily.s:0,l=e?t.money:0;l>a&&(Rn.daily={d:o,s:l}),yd(),setTimeout(()=>hd(()=>Ba(e?`Tonight\u2019s special: you stole $${l}. ${l>a?"That\u2019s your best today":"Your best today is $"+a}.`:`Tonight\u2019s special: you didn\u2019t make it out, so it doesn\u2019t count.${a?" Your best today is $"+a+".":""}`)),s);return}for(let o of t.ps){ce.toys[o.id]={...o.toys};let a=!e||o.out;ce.parts[o.id]={a:o.arms.map(l=>o.out?2:l||(a?2:0)),l:o.out?2:o.leg||(a?2:0)}}let r;if(e){let o=Math.round((t.quota*.4+(t.money-t.quota)*.4)*n),a=Math.max(0,Math.round(o/t.ps.length**.7)),l=t.ps.filter(h=>h.away).length,c=t.hurt(it);for(let h of t.ps)ce.cash[h.id]=(h.cash||0)+a,ce.ups[h.id]={...h.up};ce.night++,r=[t.ps.length>1&&l<t.ps.length?`${l} of ${t.ps.length} made it out`:"Got away with it",`You stole $${t.money}. ${t.ps.length>1?"Everyone gets":"Your cut is"} $${a}. ${c?"You\u2019re missing parts. Restring them at the bench":"Spend it, pick a job, then click the door"}`]}else{let o=t.ps.some(a=>a.out||t.hurt(a))?". He kept your parts, so we fixed you with junk":". Try again";r={caught:["He cut every string","You were hanging in his window with a price tag"+o],late:["The sun came up",`You only stole $${t.money} of $${t.quota}`+o],shut:["You didn\u2019t make it out","The way out closed"+o]}[i]}Pt.role&&Pt.sendAll({ov:i}),e&&(wt.best=Math.max(wt.best,ce.night-1)),ki(),ce.seed=1+Math.floor(Math.random()*1e6),ce.job=null,r.push(t.aw||t.awards()),setTimeout(()=>hd(()=>Ar(!0,r)),s)}var ud=0,Gc=0;function th(i,t="",e=2){tt("big").textContent=i,tt("small").textContent=t,tt("say").style.opacity=1,ud=e}function $t(i,t=""){tt("note").textContent=i,tt("note").className=t,tt("note").style.opacity=1,Gc=2.4}var ln=i=>wc(wt.keys[i]),Fm=()=>D.m.tgt===it.id,Ib=[["seen",()=>it.seen&&it.note>.3,()=>"He\u2019s looking your way. Stop moving and hang limp.",1],["insp",()=>D.m.s==="inspect"&&Fm(),()=>"Don\u2019t move. He thinks you\u2019re just a puppet.",1],["chase",()=>D.m.s==="spot"||D.m.s==="chase"&&Fm(),()=>"Run! Break his line of sight, then hide in a wardrobe or under a table.",1],["carry",()=>it.carried,()=>"He\u2019s putting you away. Keep pressing keys to wriggle free.",1],["hid",()=>it.hid>=0,()=>`He can\u2019t see you in here. ${ln("use")} to climb out.`,1],["esc",()=>D.phase==="escape",()=>"Blue yarn on the floor leads to the way out. Look for the tall blue light. Anything you carry counts.",1],["bit",()=>it.bit,()=>`Wind-up teeth! ${ln("use")}, fast, to pry them off.`,1],["spotl",()=>D.c.some(i=>i.k==="spot"&&i.s!=="off"&&Fe(i.x-it.x,i.z-it.z)<7),()=>"That spotlight is looking for you. Freeze when it touches you, or cork it.",1],["copy",()=>nh&&zn-nh>2.5,()=>"That was a copycat. Look for a string: real puppets always have one going up to the ceiling.",1],["fix",()=>D.lobby&&D.worn(it),()=>"Restringing a part costs money at the bench. The scrap box next to it is free, and it shows.",1],["job",()=>D.lobby,()=>"Three jobs on the wall by the door. Harder ones pay more. Click one to pick it."],["scr",()=>eh&&zn-eh>2.5,()=>"Some of them are only pretending to be puppets. Crouch when you pass close."],["lis",()=>!D.lobby&&D.t>14&&!vi,()=>`Stand still and hold ${ln("listen")} to listen. You\u2019ll hear him, traps and good loot through the walls.`],["jackt",()=>!D.lobby&&D.L.boxesIn.some(i=>i.has==="jack"&&!i.open&&Fe(i.x-it.x,i.z-it.z)<2.6),()=>"If a box rattles, leave it shut."],["limb",()=>D.loot.some(i=>i.k==="limb"&&!i.gone&&i.racked&&i.who===it.id),()=>"He hung your missing part on a rack. Follow the green arrow to get it back."],["high",()=>it.hang&&it.y>1,()=>"Move to slide along the rail and swing out to high shelves."],["hold",()=>it.hold&&he[it.hold.k]&&!he[it.hold.k].big,()=>`${ln("stash")} puts it in your sack. ${ln("toss")} throws it.`],["big",()=>it.hold&&he[it.hold.k]?.big,()=>"Too big for the sack. Carry it home, and mind the doorframes."],["toy",()=>Object.values(it.toys).some(i=>i),()=>"You have a toy. Press its number, then "+ln("use")+" to use it on him."],["near",()=>D.L.hides.some(i=>i.by<0&&Fe(i.x-it.x,i.z-it.z)<2),()=>`You can hide in wardrobes and on empty hooks. ${ln("crouch")} lets you crawl under beds and tables.`],["yarn",()=>it.hold&&he[it.hold.k]||it.sack.length>1,()=>"Follow the golden yarn on the floor to the hatch. Drop your loot in the glow."],["grip",()=>it.hang&&it.grip<.5,()=>`You can\u2019t hang forever. Watch the bar, and press ${ln("crouch")} to drop fast.`],["up",()=>D.t>30,()=>`Hold ${ln("up")} to climb your string. Some rooms only open up high.`],["loby",()=>D.lobby,()=>"Look at something on the counter and click to buy it."]],vi=0,eh=0,nh=0,Li={id:"copy",arms:[1,1],leg:1,hid:-1,by:-1,grabs:-1,y:0,pitch:0,still:0,stun:0,ground:!0,lamp:!0,jt:0},Qt=i=>i.p===it.id,Sn=i=>D.P(i.p)||it;function hh(i){let t=D.m,e=D.L;switch(i.type){case"step":Qt(i)&&Bt(Math.random()<.5?"step1":"step2",i.soft?.05:i.run?.34:.17,i.run?1.15:1);break;case"rattle":Qt(i)&&Bt("clack",.16,1.5);break;case"land":Qt(i)&&(Bt("thud",.5),tn=.1);break;case"bump":Qt(i)&&(Bt("thud",.35,1.4),tn=.07);break;case"up":Qt(i)&&Bt("strain",.16,1.2);break;case"squeak":Qt(i)&&Bt("squeak",.11);break;case"click":Qt(i)&&Bt("clack",.2,1.8);break;case"stomp":{let n=Fe(t.x-it.x,t.z-it.z);ne("stomp",i.x,.2,i.z,i.run?1.5:.95,i.run?1.1:1,3),n<7&&(tn=Math.max(tn,(7-n)*(i.run?.012:.005)));break}case"door":ne("door",i.x,1.3,i.z,i.big?1:i.soft?.2:.5,1,2.6);break;case"open":ne("creak",i.x,1,i.z,.55),e.boxesIn[i.id].open=1,Qt(i)&&($n=1);break;case"empty":Qt(i)&&$t("Empty");break;case"jack":{let n=e.boxesIn[i.id],s=new Ue,r=new xi(Ii[1]).j.Head;r.position.set(0,0,0),r.scale.setScalar(1.25);let o=new Ue;for(let a=0;a<9;a++){let l=new xe(kb,Lb);l.rotation.x=Math.PI/2+.15,l.position.y=a*.062,o.add(l)}s.add(o,r),s.position.set(n.x,n.y,n.z),s.rotation.y=n.b.ry,fe.add(s),Kc.push({g:s,h:r,s:o,t:0}),ne("jack",n.x,1,n.z,1.6,1,4),Qt(i)&&(Bt("sting",.3),tn=.3),$t("Jack-in-the-box! He heard that.","bad");break}case"grab":Qt(i)&&(Bt("grab",.35,1.2),$n=1,he[i.k]?$t(`${it.hold?.au?"Solid gold "+he[i.k].n.toLowerCase():he[i.k].n}, $${i.v}`,i.v>=70?"good":""):$t("Carry it to them, or drop it down the hatch"));break;case"toy":Qt(i)&&(Bt("bell",.35,1.5),$n=1,$t(`${sn[i.k].n}. ${sn[i.k].d}`,"good"));break;case"place":Qt(i)&&Bt("throwp",.1,.8);break;case"throw":Qt(i)&&(Bt("throwp",.3),$n=1);break;case"stash":Qt(i)&&(Bt("grab",.3,.8),$t("In the sack"));break;case"no":Qt(i)&&(Bt("clack",.2,.7),$t(i.why));break;case"loot":ne(he[i.k].s||i.k,i.x,i.y,i.z,.3+i.n*.9);break;case"knock":ne("clack",i.x,.1,i.z,.4);break;case"dent":Fe(i.x-it.x,i.z-it.z)<5&&$t(`Dented it, \u2212$${i.n}`,"bad");break;case"cash":Bt("cash",.6);{wt.total+=i.n;let n=dn.hat.indexOf("it_"+i.k)>=0&&!wt.stolen[i.k];n&&(wt.stolen[i.k]=1,ki()),$t(`+$${i.n}${n?". New hat: "+Zf["it_"+i.k].toLowerCase():""}`,"good")}Re.flash=1;break;case"quota":th("That\u2019s enough",`${ln("stash")} at the hatch to call your ride, or get greedy`,4);break;case"heard":ne("hm",t.x,2.5,t.z,1.1,1,3.5);break;case"mood":i.s==="spot"&&i.p===it.id&&D.guest&&D.scare(it),i.s==="spot"&&(ne("hey",t.x,2.5,t.z,1.5,1,4),i.p===it.id&&Bt("sting",.5)),(i.s==="dizzy"||i.s==="slip"||i.s==="sleep")&&(wr=0);break;case"hm":ne("hm",t.x,2.5,t.z,1.2,.9,3);break;case"giveup":ne("gone",t.x,2.5,t.z,.9,1,3);break;case"sniff":ne("sniff",i.x,2.3,i.z,1.2,1,3);break;case"found":Qt(i)&&(Bt("sting",.7),tn=.3,$t("He found you!","bad"));break;case"snip":{Bt("snip",Qt(i)?1:.5),setTimeout(()=>ne("laugh",D.m.x,2.5,D.m.z,1.4,1,4),500);let n={leg:"leg",0:"left arm. No more light",1:"right arm",head:"last string"}[i.part];Qt(i)?(Bt("sting",.7),tn=.4,Fi=1,Fa=.55,$t(`SNIP! He took your ${n}.`,"bad")):$t(`He got ${Sn(i).name||"your friend"}!`,"bad");break}case"fixed":Qt(i)&&(Bt("bell",.5,1.2),$t(i.paid?`Restrung, \u2212$${i.paid}`:"Good as new","good"));break;case"scrap":Qt(i)&&(Bt("boing",.6,1.2),$t({0:"A whisk for a left hand. It\u2019ll do",1:"A plunger for a right hand. Don\u2019t run while holding things",leg:"A table leg. Slower, and it clonks"}[i.part],"good"));break;case"fumble":Qt(i)&&(Bt("boing",.5,.8),$t("Your plunger let go!","bad"));break;case"latchon":ne("chomp",Sn(i).x,.4,Sn(i).z,1),Qt(i)&&(Bt("sting",.5),Fi=.5,tn=.3,$t(`Wind-up teeth! ${ln("use")}, fast!`,"bad"));break;case"chomp":ne("chomp",i.x,.3,i.z,.9),Qt(i)&&(tn=Math.max(tn,.1));break;case"pry":Qt(i)&&($n=1,Bt("clack",.3,1.3));break;case"spat":ne("boing",i.x,.3,i.z,.7,1.4),Qt(i)&&$t("Got them off! They\u2019ll be back","good");break;case"chatter":ne("chatter",i.x,.2,i.z,i.soft?.5:1,1,2.6);break;case"spotlit":ne("door",i.x,3,i.z,1,.7),Qt(i)?(Bt("sting",.6),tn=.15,$t("The spotlight found you! Run!","bad")):$t(`The spotlight found ${Sn(i).name}!`,"bad");break;case"pop2":ne("glass",i.x,3,i.z,1),$t("Lights out","good");break;case"thunder":Sr=1,setTimeout(()=>D&&Bt("thunder",.7),350+Math.random()*500);break;case"dim":Bt("clack",.4,.5),$t("The lamps are failing","bad");break;case"slam":Bt("door",.8,.7),tn=.12,$t("Every door in the place just slammed");break;case"phone":$t("A phone is ringing. He\u2019ll go and answer it","good");break;case"ring":ne("ring",i.x,.4,i.z,1.1,1,4);break;case"scream":{ne("shriek",i.x,i.y,i.z,2,1.15,4);let n=Va[i.id];n&&(n.scr=1.5,n.scw=i.w),Fe(i.x-it.x,i.z-it.z)<5&&(Bt("sting",.9),tn=.45,Fi=D.lobby?0:.35,eh||(eh=zn)),D.lobby?setTimeout(()=>ne("laugh",i.x,i.y,i.z,1,1.5),900):Qt(i)&&$t("It was alive! He heard that","bad");break}case"chat":Qb(i);break;case"mimic":{Li.jt=zn+1.6;let n=i.as===Rr?"me":i.as===0&&Pt.role==="guest"?Pt.link?.peer:Object.keys(es).find(r=>es[r]===i.as),s=wt.mimic&&ke?.clip(n);if(s)ts.mimic=s,ne("mimic",i.x,1.4,i.z,1.5,1,3);else for(let r=0;r<4;r++)setTimeout(()=>D&&ne("hm",i.x,1.4,i.z,.8,Js(1.5,2.2)),r*170);break}case"copybite":ne("shriek",i.x,1.4,i.z,1.8,.9,4),nh||(nh=zn),Qt(i)?(Bt("sting",.9),tn=.5,Fi=.6,it.yaw=Math.atan2(-(i.x-it.x),-(i.z-it.z)),$t(D.ps.length>1&&i.as!==it.id?`That wasn\u2019t ${D.P(i.as)?.name}!`:"That wasn\u2019t you!","bad")):$t(`Something bit ${Sn(i).name}!`,"bad");break;case"copygone":ne("whoosh",i.x,1,i.z,.8,1.6),ne("clack",i.x,.2,i.z,.7,.7);break;case"copyhit":ne("bonk",i.x,1.4,i.z,1.2,1.2),$t("A copycat! It dropped something","good");break;case"heat":Bt("stomp",.8,.7),Bt("sting",.35),$t(["","He\u2019s noticed things are missing","He\u2019s angry now. He\u2019ll come looking","He\u2019s furious. Get out while you can"][i.n],"bad");break;case"gave":Qt(i)?(Bt("cash",.6),$t(`${D.P(i.by)?.name||"Someone"} gave you $${i.n}`,"good")):i.by===it.id&&(Bt("grab",.3),$t(`You gave ${Sn(i).name} $${i.n}`));break;case"tangle":case"untangle":{let n=i.type==="tangle",s=D.P(i.p),r=D.P(i.q),o=i.p===it.id?r:i.q===it.id?s:null;ne(n?"strain":"boing",(s||it).x,2,(s||it).z,.9),o&&(Bt(n?"strain":"boing",.4),n&&(tn=.12),$t(n?`Tangled with ${o.name}!`:"Untangled",n?"bad":"good"));break}case"hop":Qt(i)&&Bt("squeak",.06,1.5);break;case"nab":Qt(i)?(Bt("grab",.5,.8),$t(`${D.P(i.by)?.name||"Someone"} picked you up`)):i.by===it.id&&(Bt("grab",.4),$t(`Got ${Sn(i).name}. ${ln("toss")} throws them`));break;case"yeet":ne("whoosh",Sn(i).x,1.4,Sn(i).z,1.2),Qt(i)?(Bt("whoosh",.7),$t(`${D.P(i.by)?.name||"Someone"} threw you!`,"bad")):i.by===it.id&&Bt("whoosh",.5);break;case"revive":Bt("bell",.6,1.1),$t(Qt(i)?"You\u2019re back in one piece":`${Sn(i).name} is back`,"good"),Qt(i)&&(it.out=!1);break;case"yank":Qt(i)&&(Bt("snip",.4,.6),Bt("strain",.6),tn=.3,$t("He yanked your string!","bad"));break;case"lost":Qt(i)&&(Bt("throwp",.2),$t("You lost your grip on it"));break;case"grip":Qt(i)&&(Bt("strain",.5,.8),$t("Your hands slipped. Rest a moment","bad"));break;case"latch":ne("clack",i.x,1.1,i.z,.22,.8);break;case"took":Qt(i)&&($t("He took it and put it back somewhere","bad"),Bt("grab",.4,.7));break;case"carry":Qt(i)&&Bt("grab",.5,.6);break;case"hung":Qt(i)&&(Bt("thud",.4),$t("He put you back on your peg"));break;case"wriggle":Bt("boing",.6),Qt(i)&&$t("You slipped out! Run!","good");break;case"hide":Qt(i)?(Bt("door",.3,1.2),it.hid=i.id,it.x=i.x,it.z=i.z,it.yaw=i.yaw,it.pitch=0,it.hidT=.4,it.hid>=0&&(e.hides[i.id].open=1)):(ne("door",i.x,1.3,i.z,.4,1.2),e.hides[i.id].open=1);break;case"unhide":e.hides[i.id].open=1,Qt(i)?(it.hid=-1,it.hidT=.4,it.x=i.x,it.z=i.z,it.y=0,Bt("door",.3,1.2)):ne("door",i.x,1.3,i.z,.4,1.2);break;case"push":Qt(i)&&Pt.role==="guest"&&(D.push(it,i.vx,i.vy,i.vz,i.stun),it.x=i.x,it.y=i.y,it.z=i.z);break;case"pop":Qt(i)?(Bt("pop",.7),$n=1.4,tn=.06):ne("pop",Sn(i).x,1.4,Sn(i).z,1),Wc.push({p:new Mi(...i.e).add(ji.set(...i.l).multiplyScalar(.5)),v:new Mi(...i.l).multiplyScalar(26),t:.7});break;case"bonk":ne("bonk",i.x,2.4,i.z,1.5,1,4),$t(i.by==="friend"?"BONK! Knocked out by a flying puppet":"BONK! Right on the nose","good");break;case"bonked":ne("bonk",i.x,1.4,i.z,1.2,1.3),Qt(i)&&(Fi=.3,tn=.3,$t("Hey! Friendly fire","bad"));break;case"sleep":ne("gone",i.x,2.4,i.z,.8,.7),$t("He\u2019s asleep. Tiptoe, or pick his pocket","good");break;case"woke":ne("hm",t.x,2.4,t.z,1.2);break;case"pick":Qt(i)&&Bt("grab",.5,1.4),$t("Picked his pocket","good");break;case"slip":ne("slip",i.x,.4,i.z,1.6,1,4),(D.mod!=="marbles"||Fe(i.x-it.x,i.z-it.z)<16)&&$t("Down he goes!","good");break;case"slipped":ne("slip",i.x,.3,i.z,1,1.3),Qt(i)&&(tn=.3,Bc=.8,$t("You found the marbles","bad"));break;case"put":if(ne("clack",i.x,.1,i.z,.6),i.k==="music"){let n=ne("music",i.x,.3,i.z,.8,1,2.2);n&&(n.s.loop=!1)}break;case"monkey":ne("cymbal",i.x,.3,i.z,1,1,3);break;case"smash":ne("glass",i.x,.3,i.z,.8,.7);break;case"shriek":ne("shriek",i.x,1.4,i.z,1.5,1,4),Qt(i)&&(Fi=.5,tn=.4,Bt("sting",.5),$t("That puppet was alive!","bad"));break;case"banish":i.why==="bonk"&&(ne("bonk",i.x,1.4,i.z,1),$t("Back on your hook","good"));break;case"chime":ne("chime",i.x,2,i.z,1.6,1,9),$t("The clock is chiming. He can hardly hear you","good");break;case"escape":Bt("bellring",.7),th("GET OUT!","He knows. Follow the blue yarn to the window",4);break;case"away":Bt("cash",.5,.8),$t(Qt(i)?"You\u2019re out!":`${Sn(i).name} got out`,"good");break;case"bought":Qt(i)&&Bt("cash",.6),$t(`${(Gn[i.id]||sn[i.id]).n}${Qt(i)?"":", bought by "+Sn(i).name}`,"good");break;case"station":if(i.kind==="dress"){Qt(i)&&fd();break}if(Pt.role==="guest"){i.kind==="voice"&&Qt(i)&&Om();break}if(i.kind==="job")D.pick!==i.n&&(D.pick=i.n,Bt("clack",.4,.8),Qt(i)||$t(`${Sn(i).name} picked ${gi[D.jobs[i.n].pi].name.replace(/^The/,"the")}`));else if(i.kind==="fix")D.restring(Sn(i)),Cc();else if(i.kind==="scrap")D.scrap(Sn(i)),Cc();else if(i.kind==="go"){let n=D.ps.find(s=>D.hurt(s));if(n&&!D.sure){D.sure=1,Qt(i)&&$t(`${n===it?"You\u2019re":n.name+" is"} missing a ${D.hurt(n)[1]}! Click again to go anyway`,"bad"),Bt("clack",.3,.6);break}D.gone||(D.gone=1,Cc(),ce.job=D.jobs[D.pick],Pt.sendAll({fade:1}),hd(()=>Ar(!1)))}else i.kind==="voice"?Qt(i)&&Om():(D.buy(i.id,Sn(i)),Cc());break;case"over":i.w!=="win"?Bt("lose",.6):Bt("cash",.8),ge==="play"&&(Ir=1),Pb(i.w);break}}var Ir=0;var Wc=[],kb=new mo(.09,.012,6,18),Lb=new ii({color:12160060,roughness:.35,metalness:.4,emissive:2759176});function Om(){let i=Object.keys(Ao);wt.vfx=i[(i.indexOf(wt.vfx)+1)%i.length],ki(),ke?.set(wt.vfx),Bt("clack",.3,1.4),$t("Voice: "+Ao[wt.vfx][0])}function zb(i){zo>0&&(zo-=i)<=0&&(tt("tip").style.opacity=0);for(let[t,e,n,s]of Ib)if(!wt.told[t]&&(s||zo<=0)&&e()){wt.told[t]=1,ki(),tt("tip").textContent=n(),tt("tip").style.opacity=1,zo=6;break}}var Db=["main","paused","settings","dress","help"];function Oi(i){tt("hud").hidden=!!i,tt("sheet").hidden=!i,tt("sheet").className="sheet"+(i==="dress"?" side":i==="main"?" menu":"");for(let t of Db)tt(t).hidden=t!==i;Tr=i==="dress"&&ge==="menu"?1:0,i&&(Ub(),hi.clear(),tt(i).querySelector(".go")?.focus({focusVisible:!1}))}function Ms(i){for(let t of[0,1,2])tt("m"+t).hidden=t!==i;if(i===1){(wt.best||wt.total)&&(tt("load").textContent=`Best run: ${wt.best} ${wt.best===1?"night":"nights"} survived. Stolen so far: $${wt.total.toLocaleString()}.`);let t=Rn.solo,e=Rn.daily?.d===xd()?Rn.daily.s:0;tt("cont").parentNode.hidden=!(t&&(t.night>1||t.cash?.[0])),t&&(tt("conts").textContent=`Night ${t.night}, $${t.cash?.[0]||0} in your pocket`),tt("dailys").textContent=e?`Your best today: $${e}`:"One job, the same for everyone today"}if(i===2){tt("yes").hidden=!ns,tt("nope").hidden=ns;let t=Rn.coop;tt("hostc").hidden=!(t?.night>1),t&&(tt("hostc").textContent=`Carry on, night ${t.night}`)}tt("m"+i).querySelector("button:not(:disabled)")?.focus({focusVisible:!1})}function u0(){tt("crew").replaceChildren(...D.ps.filter(i=>i!==it).map(i=>{let t=document.createElement("div"),e=document.createElement("i"),n=document.createElement("b"),s=document.createElement("input");t.className="crew",e.style.background="#"+Co[i.col].toString(16).padStart(6,"0"),n.textContent=i.name;let r=Object.keys(es).find(a=>es[a]===i.id)||(i.id===0?Pt.link?.peer:null),o=ke?.on.get(r);if(Object.assign(s,{type:"range",min:0,max:2,step:.1,value:o?.vol??1,disabled:!o}),s.setAttribute("aria-label",i.name+"\u2019s volume"),s.oninput=()=>{o&&(o.vol=+s.value)},t.append(e,n,s),Pt.role==="host"){let a=document.createElement("button");a.className="link",a.textContent="Kick",a.onclick=()=>{Pt.kick(i.id),u0()},t.append(a)}return t}))}function uh(){ge==="play"&&(ge=Pt.role?"menuing":"pause",tt("why").textContent=Pt.role?"The night carries on without you. Careful.":"He\u2019s frozen too. Take your time.",Pt.role&&sh&&(tt("why").textContent+=" "+sh),tt("room").hidden=!Pt.role,tt("code2").textContent=Pt.code||"",Pt.role&&u0(),tt("quit").textContent=Pt.role==="host"?"End for everyone":"Back to the menu",Oi("paused"))}var Ta="Hats",Bm=i=>i.startsWith?.("it_")&&!wt.stolen[i.slice(3)],Aa={};function fd(){let i=ge==="menu";i||(ge="dress");let t=_c(er()),e=(f,d,m)=>{let x=document.createElement(f);return x.className=d,m&&(x.textContent=m),x},n=(f,d)=>Zf[d]||d,s=f=>typeof f=="string"?f:"#"+f.toString(16).padStart(6,"0"),r=f=>tt("tagn").textContent=f,o=()=>r({Hats:n("hat",dn.hat[t.hat]),Faces:n("face",dn.face[t.face]),Clothes:dn.b[t.b],Paint:"Wood and hair"}[Ta]),a=(f,d)=>{t[f]=d,wt.look=wa(t),ki(),s0(),Pt.role==="guest"&&(Qs.look=wt.look),Bt(f==="hat"?"boing":"grab",.22,1.4),Qc=5,u()},l=(f,d,m,x,g)=>{let p={...t,[f]:d},b=wa(p)+m,_=e("canvas","");if(!Aa[b]){let v=new xi(wa(p),!1);v.limb("L",.18,.1,.2),v.limb("R",.18,.1,.2),v.face(.05,.2,0,.1),v.o.updateMatrixWorld(!0);let C=v.j.Head.getWorldPosition(new Mi).y;v.o.rotation.y=.35,Aa[b]=g?Jc(v.o,[0,1.12,5],[0,1.02,0],m,x,document.createElement("canvas")):Jc(v.o,[0,C+.42,2.35],[0,C+(f==="hat"?.44:.3),0],m,x,document.createElement("canvas"));let E=Object.keys(Aa);E.length>150&&delete Aa[E[0]]}return _.width=m,_.height=x,_.getContext("2d").drawImage(Aa[b],0,0),_},c=(f,d,m,x)=>{let g=e("div","cubs"+(x?" two":""));return dn[f].forEach((p,b)=>{let _=Bm(p),v=e("button","cub"+(t[f]===b?" on":"")+(_?" no":"")),C=_?`Steal a ${n(f,p).toLowerCase()} to wear it`:n(f,p);v.append(l(f,b,d,m,x)),v.setAttribute("aria-label",C),v.setAttribute("aria-pressed",t[f]===b),v.onmouseenter=v.onfocus=()=>r(C),v.onmouseleave=o,v.onclick=()=>_?(Bt("clack",.3,.6),r(C)):a(f,b),g.append(v)}),g},h=(f,d,m)=>{let x=e("div","sws");return dn[f].forEach((g,p)=>{let b=e("button",`sw ${m}`+(t[f]===p?" on":""));b.style.backgroundColor=s(g),b.setAttribute("aria-label",`${d} ${p+1}`),b.setAttribute("aria-pressed",t[f]===p),b.onclick=()=>a(f,p),x.append(b)}),[e("div","lab",d),x]},u=()=>{let f=tt("shelf").scrollTop;tt("rack").replaceChildren(...["Hats","Faces","Clothes","Paint"].map(d=>{let m=e("button",d===Ta?"on":"",d);return m.setAttribute("role","tab"),m.setAttribute("aria-selected",d===Ta),m.onclick=()=>{Ta=d,tt("shelf").scrollTop=0,Bt("throwp",.15,.8),u()},m})),tt("shelf").replaceChildren(...{Hats:()=>[c("hat",108,108)],Faces:()=>[c("face",108,108)],Clothes:()=>[c("b",200,278,1),...h("c1","Main cloth","cl"),...h("c2","Trim","cl")],Paint:()=>[...h("skin","What you\u2019re carved from","wo"),...h("hair","Hair wool","ha")]}[Ta]()),tt("shelf").scrollTop=f,o()};tt("shuffle").onclick=()=>{for(let f in dn)do t[f]=Math.floor(Math.random()*dn[f].length);while(f==="hat"&&Bm(dn.hat[t.hat]));a("b",t.b)},tt("worn").onclick=()=>i?(Oi("main"),Ms(0)):f0(),Oi("dress"),u()}function f0(){ge="play",Oi(null),tt("view").focus(),_d()}var ih="main",Hm=()=>{ai.catch=null,Oi(ih)};function nd(i){ih=i,Oi("settings"),ai(tt("panel"),d0,()=>({level:Oo}))}function d0(i){i==="quality"&&(li=1,Na()),i==="vol"&&ko&&(ko.gain.value=wt.vol),i==="keys"&&p0(),tt("fps").hidden=!wt.fps,Ks&&(Ks.enabled=wt.film),tt("map").hidden=!wt.mini,He.toneMappingExposure=1.25*wt.bright}function p0(){tt("keys").replaceChildren(...["fwd left back right|Move","use","toss","up","crouch","run","stash","lamp","listen","dance",...ns?["chat","talk","mute"]:[],"t1 t2 t3 t4 t5|Toys","map"].map(i=>{let[t,e]=i.split("|"),n=document.createElement("div"),s=document.createElement("kbd");return s.textContent=t.split(" ").map(r=>wc(wt.keys[r])).join(" "),n.append(e||Mc[t][0],s),n}))}var hi=new Set,Oa=new Set,Xc=tt("view"),Rc=0,Ga=!1,Ss=!1,m0=!1,Es=!1,g0=0,Zi=!1,qc=0,$c=0,zi=null,fh=!1;function x0(i){if(!Ss){if(i===1&&!m0){Es=!0;return}fh=!0}}function _d(i){if(Es||Ss)return;if(!Xc.requestPointerLock){Es=!0;return}fh=!1;let t=()=>x0(i);try{Xc.requestPointerLock({unadjustedMovement:!0})?.catch?.(n=>{n?.name==="NotSupportedError"?Xc.requestPointerLock()?.catch?.(t):t()})}catch{t()}}function Ub(){document.pointerLockElement&&document.exitPointerLock()}document.addEventListener("pointerlockchange",()=>{Ss=document.pointerLockElement===Xc,g0=performance.now(),qc=$c=0,zi=null,Ss?(m0=!0,fh=!1):ge==="play"&&uh()});document.addEventListener("pointerlockerror",()=>setTimeout(()=>x0(0),50));function y0(i,t){let e=Math.abs(i)+Math.abs(t),n=Math.abs(qc)+Math.abs($c);if(performance.now()-g0<120)return qc=$c=0,null;if(Math.abs(i)>innerWidth*.3||Math.abs(t)>innerHeight*.4)return zi=null,null;if(e>90&&e>n*4+40){let s=zi&&Math.sign(zi[0]||i)===Math.sign(i||zi[0])&&Math.sign(zi[1]||t)===Math.sign(t||zi[1])&&e<(Math.abs(zi[0])+Math.abs(zi[1]))*2.5;if(zi=[i,t],!s)return null}else zi=null;return qc=i,$c=t,[cn(i,-220,220),cn(t,-220,220)]}addEventListener("mousemove",i=>{if(ge!=="play"||!D||!Ss&&!Es)return;let t=y0(i.movementX,i.movementY);if(!t||Fa>0)return;let e=.0021*wt.sens;if(it.yaw=Qi(it.yaw-t[0]*e),it.pitch=cn(it.pitch-t[1]*e*(wt.invert?-1:1),-1.45,1.5),it.hid>=0&&!D.lobby){let n=D.L.hides[it.hid].ry+Math.PI;it.yaw=n+cn(Qi(it.yaw-n),-1,1)}od+=Fe(...t)*e});var bd=i=>{hi.add(i),Oa.add(i)};addEventListener("mousedown",i=>{if(ai.catch){i.preventDefault();let t=ai.catch;t("Mouse"+i.button);return}if(ge==="play"){if(i.preventDefault(),!Ss&&!Es){_d(1);return}bd("Mouse"+i.button)}},!0);addEventListener("mouseup",i=>hi.delete("Mouse"+i.button));addEventListener("contextmenu",i=>{(ge==="play"||ai.catch)&&i.preventDefault()});addEventListener("wheel",i=>{ge==="play"&&i.preventDefault()},{passive:!1});addEventListener("keydown",i=>{if(Ga){i.code==="Enter"||i.code==="NumpadEnter"?(i.preventDefault(),C0()):(i.code==="Escape"||i.code==="Tab")&&(i.preventDefault(),A0());return}if(ai.catch){i.preventDefault(),i.stopPropagation(),ai.catch(i.code==="Escape"?null:i.code);return}if(i.code==="Escape"){ge==="play"&&!Ss&&uh();return}if(ge==="play"){if(/^Control/.test(i.code)&&!i.repeat){$t(`Crouch is ${ln("crouch")} here. Ctrl+W would close this tab`);return}if(i.ctrlKey||i.metaKey){i.code!=="KeyR"&&i.preventDefault();return}(Object.values(wt.keys).includes(i.code)||/^(Arrow|Space|Tab|Alt)/.test(i.code))&&i.preventDefault(),i.repeat||bd(i.code)}},!0);addEventListener("keyup",i=>hi.delete(i.code));addEventListener("blur",()=>{hi.clear(),Es&&uh()});addEventListener("beforeunload",i=>{["play","pause","menuing","dress"].includes(ge)&&!D?.lobby&&!self.noloop&&(i.preventDefault(),i.returnValue="")});var Xn=i=>hi.has(wt.keys[i])||i==="run"&&wt.keys.run==="ShiftLeft"&&hi.has("ShiftRight")?1:0,yi=i=>Oa.has(wt.keys[i]);function Nb(i){let t=ge==="play",e=it;if(!t||Ga)return Oa.clear(),ke?.me&&wt.ptt&&ke.mute(!0),{f:0,s:0,down:Zi};let n=yi("dance");yi("chat")&&Pt.role&&T0();let s=(hi.has("ArrowLeft")?1:0)-(hi.has("ArrowRight")?1:0),r=(hi.has("ArrowUp")?1:0)-(hi.has("ArrowDown")?1:0);e.yaw+=s*2.2*i,e.pitch=cn(e.pitch+r*1.5*i,-1.45,1.5),wt.hold?Zi=!!Xn("crouch"):yi("crouch")&&!e.hang&&(e.ground||e.y<.5)&&(Zi=!Zi),e.hang&&(Zi=!1,Rc=1),Rc&&!Xn("crouch")&&(Rc=0),Rc&&!e.hang&&(Zi=!1),!wt.hold&&Zi&&(Xn("up")||Xn("run")&&!e.low)&&(Zi=!1),ke?.me&&wt.ptt?ke.mute(!Xn("talk")):yi("mute")&&ke&&(ke.mute(!ke.muted),$t(ke.muted?"Mic off":"Mic on"));let o={f:Xn("fwd")-Xn("back"),s:Xn("right")-Xn("left"),run:Xn("run"),up:Xn("up"),hop:yi("up"),down:e.hang?Xn("crouch")||yi("crouch"):Zi,grab:yi("use"),throw:yi("toss"),stash:yi("stash"),lampT:yi("lamp"),leave:yi("stash")&&!e.hold,dance:n,look:od/i,eq:null};return Object.keys(sn).forEach((a,l)=>{yi("t"+(l+1))&&(o.eq=a,!e.toys[a]&&!D.lobby&&$t(`No ${sn[a].n.toLowerCase()}. Find one or buy one between nights`))}),od=0,Oa.clear(),o}function Fb(){Pt.on.join=i=>{es[i.c.peer]=i.id,ce.toys[i.id]||={popgun:2};let t=D.join({id:i.id,name:i.name,col:i.col,toys:ce.toys[i.id],parts:ce.parts[i.id],cash:ce.cash[i.id],up:ce.ups[i.id],remote:!0});!D.lobby&&D.phase==="escape"&&(t.away=!1),i.seen={},i.c.send({go:{seed:D.seed0,night:D.night,lobby:D.lobby,job:D.job,jobs:D.jobs,players:D.ps.map(e=>({cash:e.cash,up:e.up,toys:e.toys,parts:{a:e.arms,l:e.leg},id:e.id,name:e.name,col:e.col,remote:!0,look:e.look}))}}),Pt.sendAll({who:es,st:Kf(D,!0,{})}),$t(`${i.name} joined`,"good"),Bt("bell",.4,1.2)},Pt.taken=i=>i===(wt.name||"You")||[...Pt.friends.values()].some(t=>t.name===i),Pt.claim=i=>(ce.names||={},ce.names[i]===void 0&&(ce.names[i]=1+Object.keys(ce.names).length),ce.names[i]),Pt.on.left=i=>{let t=D.P(i.id);if(t){for(let e in t.arms)t.out&&(t.arms[e]=2);l0(t),t.out&&(ce.parts[i.id].l=2)}D.leave(i.id),$t(`${i.name} left`)},Pt.on.msg=(i,t)=>{if(i){let e=D.P(i.id);if(!e)return;if(t.me&&(Dm(e,t.me),t.nz))for(let n of t.nz.slice(0,8))Number.isFinite(n[0])&&D.noise(Math.min(24,n[0]),n[1],n[2],"friend");t.do&&(typeof t.do.look=="string"&&(i.look=wa(_c(t.do.look)),e.look=i.look,delete t.do.look),t.do.say!==void 0&&(R0(e,t.do.say),delete t.do.say),i.acts={...i.acts,...t.do});return}if(t.fade&&(tt("fade").style.opacity=1),t.ov&&D&&(Ir=1,D.over||=t.ov,Bt(t.ov==="win"?"cash":"lose",.7),setTimeout(()=>{D?.over&&(tt("fade").style.opacity=1)},t.ov==="caught"?2300:700)),t.out){Pt.quit(),Ba("The host sent you home.");return}if(t.who&&(es=t.who),t.go&&(Rr=Pt.id,ch({...t.go,guest:!0}),Qs.look=er(),vd(D.lobby,t.msg),ge==="menuing"&&(ge="play")),t.st&&D?.guest&&(Lm(D,t.st,Rr),it=D.P(Rr)||it,D.me=it,it.remote=!1),t.ev&&D)for(let e of t.ev)hh(e)},Pt.on.lost=()=>{Pt.role==="guest"&&(Pt.quit(),Ba("The host left, so the game ended."))},Pt.on.stream=(i,t)=>ke?.add(i,t),Pt.on.hush=i=>ke?.drop(i)}function Ba(i){ge="menu",Ir=0,wd(),c0(),ke?.on.forEach((t,e)=>ke.drop(e)),Rr=0,Pt.role=null,E0(),tt("fade").style.opacity=0,tt("load").textContent=i,Oi("main"),Ms(0)}async function v0(){if(await Nc(),ke)return;ke=new Ec(Tn,No),ke.allow=t=>{let e=t==="me"?null:D?.P(t===Pt.link?.peer?0:es[t]);return wt.mimic&&!e?.nm},Pt.mic=ke.stream,tt("load").textContent="Your browser is asking to use your microphone. Pick Allow or Block to go on.",sh="";let i=ke.start(wt.vfx).catch(t=>{sh=navigator.mediaDevices?t?.name==="NotFoundError"?"No microphone found. Press "+ln("chat")+" in the game to type instead.":"Your mic is blocked. To turn it on, click the icon left of the address, allow the microphone, and refresh.":"This address isn\u2019t secure (https), so the browser won\u2019t allow a microphone. Press "+ln("chat")+" in the game to type instead."});await Promise.race([i,new Promise(t=>setTimeout(t,15e3))]),tt("load").textContent="Connecting\u2026"}var sh="",_0=i=>({nohost:"No game with that code. Check it with your friend.",full:"That game already has four puppets.",old:"You and your friend have different versions. Both refresh the page and try again.",timeout:"Found the room, but couldn\u2019t connect to it. One of you may be on a strict network, like a school or work. Try a phone hotspot. If the host ticked \u201CSame network only\u201D, host again with it off."})[i?.message]||"Couldn\u2019t connect. Check your internet and try again.";async function Vm(i){rh(!0,"Opening a room\u2026");try{await v0(),await Pt.host(tt("lan").checked),nr="coop",ce=i&&Rn.coop?{...Er(),...structuredClone(Rn.coop)}:Er(),Ar(!0,["Room "+Pt.code,(Pt.lan?"Friends on your network can join with that code. ":"Send your friends that code. ")+"Click the door when everyone is in"]),ah&&I0(dd()).then(t=>t?$t("Invite link copied. Send it to your friends","good"):$t("Press Esc to copy the invite link"))}catch(t){Pt.quit(),tt("load").textContent=_0(t)}rh(!1)}async function Gm(){let i=tt("code").value.trim();if(!b0){if(i.length!==4){tt("load").textContent="Type the four-letter code your friend sees.";return}rh(!0,"Knocking\u2026");try{await v0(),tt("load").textContent="Knocking\u2026";try{await Pt.join(i,wt.name||"Puppet")}catch(t){if(t?.message!=="timeout")throw t;Pt.quit(),tt("load").textContent="Still knocking. Trying once more\u2026",await Pt.join(i,wt.name||"Puppet")}Pt.code=i.toUpperCase()}catch(t){Pt.quit(),tt("load").textContent=_0(t)}rh(!1)}}var b0=!1,rh=(i,t)=>{b0=i;for(let e of["alone","friends","dress1","host","hostc","join"])tt(e).disabled=i;t&&(tt("load").textContent=t)};function Ob(i){if(it.nm=wt.mimic?0:1,!(!Pt.role||!D)){if(ke&&D&&(it.voice=ke.mine(),tt("mic").hidden=!ke.me,tt("mic").className=ke.muted?"off":it.voice>.1?"on":"",(Wm-=i)<=0)){Wm=.05;for(let[t,e]of Object.entries(es))Xm(t,e);Pt.role==="guest"&&Pt.link&&Xm(Pt.link.peer,0)}if(!((Nm-=i)>0))if(Nm=.05,Pt.role==="guest")Pt.send({me:zm(it),...Object.keys(Qs).length?{do:Qs}:{},...Vc.length?{nz:Vc}:{}}),Qs={},Vc=[];else{id-=.05;let t=id<=0;t&&(id=2);for(let e of Pt.friends.values())e.c.dataChannel?.bufferedAmount>2e5||e.c.send({st:Kf(D,t,e.seen),...La.length?{ev:La}:{}});La=[]}}}var Wm=0,id=0;function Xm(i,t){let e=D.P(t);if(!e||t===Rr)return;let n=e.y+(e.crouch?.8:1.5),s=D.eye(it),r={x:s[0],y:s[1],z:s[2]},o=e.out&&it.out,a=e.out!==it.out&&e.out,l=ke.place(i,e.x,n,e.z,o||D.los(r.x,r.y,r.z,e.x,n,e.z,1),a?0:wt.voices,o,r);(Pt.role==="guest"||!e.remote)&&(e.voice=l),e.jaw=l}var M0=(i,t,e)=>(Ne.set(i,t,e).project(ae),Ne.z<1&&Math.abs(Ne.x)<1.1&&Math.abs(Ne.y)<1.2);function Bb(i,t){let e=D.m,n=Di,s=n.root;if(D.lobby){s.visible=!1,bi.intensity=0,ws.visible=!1;return}s.visible=!0;let r=e.walk*Math.PI/1.5,o=Math.min(1,e.speed/2),a=Math.sin(r),l=Math.cos(r),c=e.s==="chase",h=e.s==="spot",u=D.P(e.tgt)||(it.seen?it:null),f=e.s==="slip",d=e.s==="sleep",m=e.s==="dizzy";n.dn=(n.dn||0)+((f?1:0)-(n.dn||0))*je(i,f?9:4),n.nod=(n.nod||0)+((d?1:0)-(n.nod||0))*je(i,3),s.position.set(e.x,Math.abs(l)*.07*o+n.dn*.35,e.z),s.rotation.set(0,e.yaw,0),n.o.rotation.set(-n.dn*1.5,0,m?Math.sin(t*3.2)*.14:d?Math.sin(t*.9)*.05:0);let x=0,g=9,p=0;if(u){let M=u.x-e.x,k=u.z-e.z;g=Fe(M,k),x=Qi(Math.atan2(M,k)-e.yaw),p=u.y+(u.crouch?.6:1.4)-2.55}let b=u&&(c||h||e.s==="inspect"||e.s==="snip"||u.note>.1&&u.seen);n.hy=(n.hy||0)+((b?cn(x,-1.2,1.2):Math.sin(t*.8)*.35*(e.s==="search"?2:1)*(1-n.nod))-(n.hy||0))*je(i,7);let _=e.s==="inspect"&&e.speed<.1||e.s==="search"&&e.at?1:0;n.ln=(n.ln||0)+(_-(n.ln||0))*je(i,4),n.leg("L",a*.55*o+n.dn*.9,Math.max(0,-l)*.9*o+n.dn*.5),n.leg("R",-a*.55*o+n.dn*.5,Math.max(0,l)*.9*o+n.dn*.9),n.r("Torso",.1*o+.3*n.ln+(c?.16:0)+n.nod*.25,0,a*.06*o),n.r("Head",m?Math.sin(t*6)*.2:(b?cn(-Math.atan2(p,Math.max(.8,g)),-.6,.75):.05)-.1*n.ln+n.nod*.6,m?Math.cos(t*6)*.3:n.hy,n.ln*Math.sin(t*1.3)*.3);{let M=Math.sin(e.yaw),k=Math.cos(e.yaw),U=[0,.45,-.45].some(G=>!D.los(e.x,1.7,e.z,e.x+(M+k*G)*1.5,1.7,e.z+(k-M*G)*1.5,1))?1:0;n.tk=(n.tk||0)+(U-(n.tk||0))*je(i,14)}let v=1-.85*n.tk;n.limb("L",.3+n.dn,(.75*(1-n.nod)+(c?.35:0)+a*.06*o)*v,1.05*(1-n.nod*.7));let C=c?Math.abs(Math.sin(t*11)):e.s==="snip"||h?Math.abs(Math.sin(t*7)):.12;n.limb("R",.25+n.dn,c||e.s==="snip"||h?1.5*v:.25-a*.35*o,c?.5:h?.1:.35),Po.rotation.set(1.8+(c?.35:0)-n.j.Torso.rotation.x+Math.sin(t*5)*.12*(o+.2),0,0),_r.b.forEach((M,k)=>M.rotation.z=(k?1:-1)*-.38*C),n.face(d?1:m||f?.5:c?-.1:b?0:.32,c||h?-1:b?.9:0,c||h?-1:0,d?.3+Math.sin(t*2)*.3:c||h||f?.8:e.s==="snip"?.6:n.ln*.25),n.j.Head.scale.setScalar(D.mod==="heads"?1.75:1),ws.visible=m||f,ws.visible&&(ws.position.set(e.x-Math.sin(e.yaw)*n.dn*2.4,3.05-n.dn*2.2,e.z-Math.cos(e.yaw)*n.dn*2.4),ws.rotation.y=t*5),d&&t>(n.z||0)&&(n.z=t+2,ne("zzz",e.x,2.4,e.z,.8,1,2.5));let E=1+Math.sin(t*17)*.05+Math.sin(t*7.3)*.06,T=e.x+Math.cos(e.yaw)*.42+Math.sin(e.yaw)*.75,I=e.z-Math.sin(e.yaw)*.42+Math.cos(e.yaw)*.75;bi.position.set(T,1.75,I),bi.target.position.set(e.x+Math.sin(e.yaw)*6+Math.sin(e.yaw+n.hy)*3,.7,e.z+Math.cos(e.yaw)*6+Math.cos(e.yaw+n.hy)*3);let w=Fe(e.x-it.x,e.z-it.z),y=c||h||D.phase==="escape";bi.intensity=(f?6:d?14:y?72:48)*E,bi.color.setHex(y?16734762:16751176),bi.shadow.autoUpdate=w<17}function qm(i,t,e){let n=i.id==="copy"?7:i.id,s=_i.get(i.id),r=i.look||Ii[i.col||0];s&&s.wear(r),s||(s=new xi(r),fe.add(s.o),_i.set(i.id,s),s.tag=Hb(i),fe.add(s.tag),s.lamp=new xe(an("it_lamp"),Ge("prop")),s.lamp.scale.setScalar(.75),s.j.ForeL.add(s.lamp),s.lamp.position.set(0,-.3,.06),s.lamp.rotation.x=Math.PI/2);let o=i.hid>=0&&D.L.hides[i.hid]?.type==="ward",a=!i.out&&!i.away&&!o;if(s.o.visible=a,s.tag.visible=a&&i.hid<0&&Fe(i.x-it.x,i.z-it.z)<14,!a)return;let l=i.walk*Math.PI/1.15,c=i.ground?Math.min(1,(i.sp||0)/3.2):0,h=Math.sin(l),u=Math.cos(l),f=i.crouch?1:0,d=i.still>.35&&!i.carried?1:0,m=i.hid>=0;if(s.k=(s.k||0)+(f-(s.k||0))*je(t,10),s.o.position.set(i.x,i.y+Math.abs(u)*.05*c-s.k*.38-(i.low?.3:0),i.z),s.o.rotation.set(i.stun>.4&&!i.carried?-1.2:i.low?1.1:0,i.yaw+Math.PI,0),s.leg("L",h*.65*c+s.k*1.2,Math.max(0,-u)*c+s.k*1.5),s.leg("R",-h*.65*c+s.k*1.2,Math.max(0,u)*c+s.k*1.5),s.r("Torso",.14*c+s.k*.3,0,h*.06*c),d||m){let g=Math.sin(e*1.7+n*2)*.06;s.r("Head",.5,0,.35+g),s.limb("L",.4,.2,1.1),s.limb("R",.3,0,.1)}else s.r("Head",cn(-i.pitch,-.7,.7),0,0),s.limb("L",.15,.9,.7),s.limb("R",.15,i.hold||i.eq?1.3:h*.6*c,i.hold||i.eq?.4:.35);if(i.hang){let g=e*9;s.limb("L",2.7,.2,.3+.3*Math.sin(g)),s.limb("R",2.7,.2,.3-.3*Math.sin(g)),s.leg("L",.4*Math.sin(e*5),.6),s.leg("R",-.4*Math.sin(e*5),.6)}i.carried&&(s.limb("L",2.4+Math.sin(e*20)*.3,0,.2),s.limb("R",2.4-Math.sin(e*19)*.3,0,.2));let x=i.by>=0||(i.fly||0)>0||i.stun>.3&&i.y>.4;if(x){let g=Math.sin(e*19+n);s.limb("L",2.2+g*.4,.3,.3),s.limb("R",2.2-g*.4,.3,.3),s.leg("L",g*.7,.5),s.leg("R",-g*.7,.5),i.by>=0?s.o.rotation.x=-1.1:s.o.rotation.x=e*9%6.28}else if(i.dance){let g=e*8.4+n,p=Math.sin(g),b=Math.floor(e*1.05+n)%3;s.o.position.y+=Math.abs(p)*.09,s.o.rotation.y+=b===2?e*5:p*.3,s.limb("L",b?2.4+p*.4:1.4,b?.2:p*1.1,b?.4:1.5),s.limb("R",b?2.4-p*.4:1.4,b?.2:-p*1.1,b?.4:1.5),s.leg("L",Math.max(0,p)*1.1,Math.max(0,p)*1.4,.15),s.leg("R",Math.max(0,-p)*1.1,Math.max(0,-p)*1.4,.15),s.r("Torso",0,0,p*.16),s.r("Head",0,0,-p*.35)}i.grabs>=0&&(s.limb("L",.1,2.9,.2),s.limb("R",.1,2.9,.2)),s.spares(i.arms,i.leg),s.j.Head.scale.setScalar(D.mod==="heads"?1.9:1),s.lamp.visible=i.lamp,s.face((e+n*1.3)%3.4<.12?1:d?.25:0,d?-.2:.3,0,Math.min(1.3,(i.jaw||0)*1.6+(i.carried||x?.8:0)),d?Math.sin(e*5):Math.sin(e*.9)*.4),s.tag.position.set(i.x,i.y+2.55-s.k*.4,i.z),Math.floor(l/Math.PI)!==s.st&&c>.2&&!i.crouch&&ne(Math.random()<.5?"step1":"step2",i.x,0,i.z,i.running?.9:.5),s.st=Math.floor(l/Math.PI)}function Hb(i){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.font="700 38px Oswald,Arial Narrow,sans-serif",e.textAlign="center",e.lineWidth=8,e.strokeStyle="#000a",e.strokeText(i.name,128,44,240),e.fillStyle="#"+Co[i.col].toString(16).padStart(6,"0"),e.fillText(i.name,128,44,240);let n=new Yi(t);n.colorSpace=fn;let s=new pr(new Bs({map:n,transparent:!0,depthWrite:!1}));return s.scale.set(.9,.225,1),s}var Pc=new Mi,Md=[],w0=0;function $m(i,t,e,n,s){let r=s.tr;if(i.r.visible=i.t.visible=!s.out&&!s.away,!i.r.visible)return;i.t.position.set(r.x,i.y,r.z),Ne.set(t,e,n),Ki.set(r.x,i.y-.23,r.z);let o=s.tan>=0&&D.P(s.tan)?D.P(s.tan):null;if(o&&(Pc.set((s.x+o.x)/2,Math.min(4.3,(s.y+o.y)/2+1.95),(s.z+o.z)/2),s.id<o.id)){let c=Md[w0++];c&&(c.visible=!0,c.position.copy(Pc),c.rotation.set(performance.now()*.0013,performance.now()*.001,0))}let a=o||s.hang?0:cn(1.2-Ne.distanceTo(Ki)/6,0,1)*.8,l=14;for(let c=0;c<l;c++){let h=(d,m)=>o?d<.4?m.lerpVectors(Ne,Pc,d/.4):m.lerpVectors(Pc,Ki,(d-.4)/.6):m.lerpVectors(Ne,Ki,d).setY(Ne.y+(Ki.y-Ne.y)*d-Math.sin(d*Math.PI)*a);h(c/l,Fn),h((c+1)/l,ji);let u=ji.distanceTo(Fn)||.01,f=[(Fn.x+ji.x)/2,(Fn.y+ji.y)/2,(Fn.z+ji.z)/2];Um.setFromUnitVectors(Ha,ji.sub(Fn).multiplyScalar(1/u)),i.r.setMatrixAt(c,yb.compose(Fn.set(...f),Um,ji.set(.018,u*1.05,.018)))}i.r.instanceMatrix.needsUpdate=!0}function Vb(i,t){let e=it,n=D.L,s=D.m,r=D.eye(e);Fa>0&&(Fa-=i,e.yaw+=Qi(Math.atan2(-(s.x-e.x),-(s.z-e.z))-e.yaw)*je(i,9),e.pitch+=(.3-e.pitch)*je(i,9));let o=e.ground?Math.min(1,(e.sp||0)/3.5):0;Oc+=i*(e.sp||0)*2.72*(e.ground?1:0);let a=!Qf&&wt.bob,l=e.leg?0:1,c=a?Math.abs(Math.sin(Oc))*.04*o*(1+l*2.2):0,h=e.still>.35&&!e.carried&&!D.lobby?1:0;Bc+=((h?.045:0)+(e.hang?-(e.vx*Math.cos(e.yaw)-e.vz*Math.sin(e.yaw))*.014:0)+l*Math.sin(Oc)*.05*o-Bc)*je(i,5),tn=Math.max(0,tn-i*.7);let u=Qf?0:tn;Math.abs(Ea-r[1])>2&&(Ea=r[1]),Ea+=(r[1]-Ea)*je(i,16),ae.position.set(r[0],e.out?e.y+.6:Ea+c+Js(-u,u)*.3,r[2]),Ir&&D.over==="caught"&&(ae.position.y=Math.max(.35,ae.position.y-(D.fall=(D.fall||0)+i*2))),ae.rotation.set(e.pitch+Js(-u,u)*.12,e.yaw+Js(-u,u)*.12,a?Bc:0);let f=ge==="menu"?46:ge==="dress"?50:wt.fov+(e.running?6:0);Ac+=(f-Ac)*je(i,6),(Math.abs(ae.fov-Ac)>.05||ae.far!==za().far)&&(ae.fov=Ac,ae.far=za().far,ae.updateProjectionMatrix());let d=ge==="menu",m=ge==="dress"||Tr;if(d||m){let[y,M,k,U]=d?Uo:[1.2,.02,-2.5,-1],G=t*.4;m?ae.position.set(y-U*-.62,M+1.5,k+U*3.15):ae.position.set(y-1.15+Math.sin(t*.13)*.1,M+1.22+Math.sin(t*.19)*.04,k+3.5),m?ae.lookAt(y+U*-.72,M+1.22,k):ae.lookAt(y-1.15,M+1.16,k-.5),Qc*=Math.exp(-i*2.2),Hc+=Qc*i;let V=Cr,J=Math.sin(t*1.3),et=U>0?0:Math.PI,Z=d&&!m,R=d?.16:0;V.o.visible=!0,V.o.position.set(y+(d?Math.sin(t*.7)*.035:0),M+R+(d?J*.012:0),k),V.o.rotation.set(0,et+(Z?Math.sin(t*.35)*.28-.12:Hc),d?Math.sin(t*.7)*.03:0);let Y=Z?cn(o0*.9-.35,-.9,.9):cn(-Qi(Hc),-.9,.9)*.8,O=Z?cn(a0*.5,-.4,.4):0,W=Z&&t%7<.35?Math.sin(t*60)*.1:0;V.r("Torso",0,0,J*.02),V.r("Head",O+W,Y-(Z?Math.sin(t*.35)*.28-.12:0),J*.06+W),d?(V.limb("L",1.25+J*.06,.15,.9+J*.1),V.limb("R",1-J*.07,.5+W*2,1.2-J*.1),V.leg("L",.1+J*.05,.22),V.leg("R",-.04-J*.05,.16)):(V.limb("L",.25+J*.04,.1,.3),V.limb("R",.25-J*.04,1.2+J*.12,1.2),V.leg("L",0,0),V.leg("R",0,0)),V.face(t%3.2<.12?1:Z&&Ra>.5?-.15:0,Ra>.5?.9:.3,Ra>.5?.7:0,Ra>.5?.5:.15,cn(Y,-1,1)*.7,0)}else Cr.o.visible=!1;i0.forEach((y,M)=>{if(y.visible=d,!d)return;let k=Cr.j[["ForeL","ForeR","Head"][M]];k.updateWorldMatrix(!0,!1),Ne.set(0,M<2?-.3:.62,0).applyMatrix4(k.matrixWorld),Ki.set(Ne.x+(M<2?(M?1:-1)*-.06:0),5.3,Ne.z),Fn.subVectors(Ki,Ne);let U=Fn.length();y.position.copy(Ne).addScaledVector(Fn,.5),y.quaternion.setFromUnitVectors(Ha,Fn.multiplyScalar(1/U)),y.scale.set(1,U,1)}),ae.updateMatrixWorld(),Pr.position.copy(ae.position),Pr.quaternion.copy(ae.quaternion);{let y=Math.atan(Math.tan(ae.fov*Math.PI/360)*ae.aspect)+.12,M=Re.look(ae.position.x,ae.position.z,ae.rotation.y,Math.abs(ae.rotation.x)>.75||ge==="dress"||d?Math.PI:Math.min(Math.PI,y/Math.cos(ae.rotation.x)));for(let k=0;k<M.length;k++)Re.cells[k].g.visible=!!M[k];Re.see=(k,U)=>!!M[D.cell(k,U)]}let x=e.lamp&&e.arms[0]&&!e.out&&e.hid<0?1:0;An.intensity+=(x*(9.5+4*(it.up.lamp||0))-An.intensity)*je(i,25),An.shadow.autoUpdate=x>0,lh.intensity=x*1.6+.5,Ua.intensity=D.lobby?1.2:(x?.72:1.1)*(D.mod==="blackout"?.6:1),Ua.color.setHex(D.lobby?16767400:8165080),jc.intensity=D.lobby?.15:.22;let g=D.phase==="escape",p=1+Math.sin(t*11)*.02+Math.sin(t*3.7)*.02;if(g)qs.lCol.value.setRGB(1.25+Math.sin(t*5)*.55,.3,.16);else{let y=D.dim>0?D.dim>12?Math.sin(t*50)>0?.7:.1:D.dim<.8?Math.sin(t*40)>0?.6:.05:.04:d?.5:1;qs.lCol.value.setRGB(1.75*p*y,.98*p*y,.47*p*y)}Sr=Math.max(0,Sr-i*1.3);{let y=Sr>0?Sr*(.5+.5*Math.sin(Sr*34)):0,M=Qf?.4:1;qs.lMoon.value.setRGB(.34+y*7*M,.5+y*8*M,.95+y*9*M),jc.intensity+=y*2.4*M}if(g){let y=n.exit;Ji.position.set(y.x,1.6,y.z),Ji.color.setHex(9430783),Ji.intensity=34}else Ji.position.set(n.hatch.x,1,n.hatch.z),Ji.color.setHex(16758085),Ji.intensity=D.lobby?0:14;Bb(i,t),d?Gb(i,t):(An.position.set(-.3,-.22,0),An.target.position.set(0,-.1,-6),Ia.visible=!1,An.angle=.66),Xb(i,t),Wb(i,t);let b=d?null:D.u;if(qn.o.visible=!!b&&b.s==="creep",qn.o.visible){qn.o.position.set(b.x,0,b.z),qn.o.rotation.y=b.yaw||0;let y=Math.sin(b.walk*2.4);qn.leg("L",y*.5,.3),qn.leg("R",-y*.5,.3),qn.limb("L",.2,1.35+y*.1,.2),qn.limb("R",.2,1.35-y*.1,.2),qn.r("Head",.1,0,.35),qn.face(-.3,.9,0,1)}let _=0;for(let y of td)y.intensity=0;ka.forEach(y=>y.r.visible=y.t.visible=!1),w0=0;for(let y of Md)y.visible=!1;for(let y of d?[]:D.ps){let M=ka[y.col]||ka[0];if(y===it){$m(M,r[0],e.y+(e.low?.8:1.95),r[2],e);continue}if(qm(y,i,t),$m(M,y.x,y.y+1.9-(y.crouch?.5:0),y.z,y),y.lamp&&y.arms[0]&&!y.out&&!y.away&&y.hid<0&&td[_]){let k=td[_++],U=[-Math.sin(y.yaw),-Math.cos(y.yaw)];k.position.set(y.x+U[0]*.4,y.y+1.2,y.z+U[1]*.4),k.target.position.set(y.x+U[0]*6,y.y+1.2+Math.tan(y.pitch)*6,y.z+U[1]*6),k.intensity=22}}for(let y of D.ps)if(y.bub){let M=y.bub;M.s.position.set(y.x,y.y+2.75+M.s.scale.y/2,y.z),M.s.visible=!y.out&&!y.away,zn>M.t&&(fe.remove(M.s),y.bub=null)}let v=d?null:D.cc;if(v){if(D.guest&&v.to_){let k=je(i,12);v.x+=(v.to_[0]-v.x)*k,v.z+=(v.to_[1]-v.z)*k,v.yaw+=Qi(v.to_[2]-v.yaw)*k,v.walk+=((v.nw??v.walk)-v.walk)*k}let y=D.P(v.as)||it;if(Li.n!==v.n+"/"+D.seed0){Li.n=v.n+"/"+D.seed0;let k=_i.get("copy");k&&(fe.remove(k.o,k.tag),_i.delete("copy"));let U=y.name||"You",G=Math.max(1,Math.floor(U.length/2)-(U.length>3,0));Li.name=U.length<3?U+U.at(-1):U.slice(0,G)+U.slice(G,G+2).split("").reverse().join("")+U.slice(G+2),Li.name===U&&(Li.name=U+U.at(-1)),Li.look=y.look||Ii[y.col||0],Li.col=y.col||0}Object.assign(Li,{x:v.x,z:v.z,yaw:v.yaw,walk:v.walk,sp:v.sp||0,dance:v.s==="act"?1:0,jaw:zn<Li.jt?.3+.5*Math.abs(Math.sin(t*17)):0}),qm(Li,i,t);let M=_i.get("copy");v.s==="bite"&&M&&(M.limb("L",.5,1.7,.2),M.limb("R",.5,1.7,.2),M.face(-.6,1.3,-.6,0))}for(let[y,M]of _i)!D.P(y)&&!(y==="copy"&&v)&&(fe.remove(M.o,M.tag),_i.delete(y));for(let y of Re.doors)y.p.visible=Re.see(y.g.x-.3,y.g.z-.3)||Re.see(y.g.x+.3,y.g.z+.3),y.p.rotation.y=y.g.vert?y.g.open:-y.g.open;for(let y of n.boxesIn)y.open&&y.t<1&&(y.t=Math.min(1,y.t+i*(y.has==="jack"?6:2.6)),Re.lids[y.id]?.(1-(1-y.t)**3));for(let y of n.hides)(y.open>0||y.was)&&(Re.hd[y.id]?.(y.open),y.was=y.open>0);if(Re.hole&&(Re.flash=Math.max(0,(Re.flash||0)-i*1.5),Re.hole.material.color.setRGB(1,.8+.2*Re.flash,.4+.6*Re.flash).multiplyScalar(g?.3:1.3+Math.sin(t*3)*.1)),Re.gate){let y=Re.gate;y.k+=((g?1:0)-y.k)*je(i,3),y.bars.position.y=y.k*2.9,y.pane.material.color.setRGB(.06+y.k*.7,.09+y.k*1.7,.17+y.k*2.1),y.shaft.visible=y.k>.02,y.shaft.material.uniforms.k.value=y.k,y.shaft.material.uniforms.t.value=t}for(let y in Re.tags){let M=Re.tags[y];if(M.o&&(M.o.rotation.y=t*.7),y==="voice")M.set(ns?Ao[wt.vfx][0]:"For the co-op version");else if(Gn[y])M.set(it.up[y]>=3?"Maxed out":"$"+Gn[y].$*(it.up[y]+1));else if(y==="fix"){let k=D.worn(it);M.set(k?`${k[1][0].toUpperCase()+k[1].slice(1)}, $${D.price(k[2])}`:"Nothing broken")}else y==="jobs"?M.posters.forEach(({o:k,pin:U},G)=>{let V=G===D.pick;k.material.color.setScalar(V?1.15:.45),k.scale.setScalar(V?1.12:1),U.scale.setScalar(V?1.6:1)}):M.set("$"+sn[y].$)}for(;js.length<D.loot.length&&D.loot[js.length];)h0(D.loot[js.length]);Ge("limb").emissiveIntensity=.5+Math.sin(t*4)*.3,D.loot.forEach((y,M)=>{let k=js[M];if(k&&(k.visible=!y.gone&&y.box<0&&(y.held>=0||Re.see(y.p[0],y.p[2])),!!k.visible)){k.position.fromArray(y.p);{let U=y.held>=0&&y.hv?y.hv:null,G=je(i,7),V=y.ry||0,J=Math.cos(V),et=Math.sin(V),Z=0,R=0;if(U?(Z=cn((U[2]*J+U[0]*et)*.07,-.6,.6),R=cn(-(U[0]*J-U[2]*et)*.07,-.6,.6)):!y.rest&&Math.abs(y.v[1])>.8&&(k.sp=(k.sp||0)+i*7,Z=Math.sin(k.sp)*1.1,R=Math.cos(k.sp*.8)*.7),y.k!=="limb"){let Y=Ge(y.held===it.id?"held":y.au?"gold":y.hot||y.prize?"hot":"prop");k.m.material!==Y&&(k.m.material=Y),k.m.rotation.x+=(Z-k.m.rotation.x)*G,k.m.rotation.z+=(R-k.m.rotation.z)*G}}y.held>=0?y.ry=(D.P(y.held)?.yaw||0)+.4:y.rest||(y.ry+=i*4*Math.min(1,Fe(...y.v)/4)),k.rotation.y=y.ry||0,y.k==="limb"&&(k.position.y+=Math.sin(t*3)*.04+.05)}});let C=new Set;for(let y of D.fx){C.add(y.id);let M=Lo.get(y.id);if(!M){if(M=new Ue,y.k==="marbles"){let k=new Wn;for(let U=0;U<30;U++){let G=U*2.4,V=Math.sqrt(U/30)*1;k.add(vr(.035,[3112912,13117498,4173410,14722346][U%4],Math.cos(G)*V,.035,Math.sin(G)*V,[0,25,0]))}M.add(new xe(oi(k.build()),Ge("prop")))}else if(y.k==="phone")M.add(new xe(an("phone"),Ge("prop"))),M.h=new xe(an("phone","set"),Ge("prop")),M.h.position.set(0,.15,-.02),M.add(M.h),M.scale.setScalar(1.6);else{let k=new xe(an("it_"+y.k),Ge("prop"));k.scale.setScalar(1.3),M.add(k)}M.position.set(y.x,0,y.z),fe.add(M),Lo.set(y.id,M)}if(y.k==="monkey"&&y.t<12.5&&(M.position.y=Math.abs(Math.sin(t*14))*.08,M.rotation.y=Math.sin(t*9)*.4),M.h){let k=y.t%2.4<1.2?1:0;M.h.rotation.z=Math.sin(t*60)*.12*k,M.h.position.y=.15+Math.abs(Math.sin(t*45))*.025*k}y.k==="music"&&(M.rotation.y=Math.sin(t*2)*.05)}for(let[y,M]of Lo)C.has(y)||(fe.remove(M),Lo.delete(y));for(let y=Wc.length;y--;){let M=Wc[y];M.t-=i,M.o||=En(new Hs(.035,8,6),Zb(),0,0,0,fe),M.p.addScaledVector(M.v,i),M.o.position.copy(M.p),M.t<=0&&(fe.remove(M.o),Wc.splice(y,1))}Kc.forEach(y=>{y.t+=i;let M=Math.min(1,y.t*6),k=M*(1+Math.exp(-y.t*2.2)*Math.sin(y.t*16)*.5);y.s.scale.y=Math.max(.05,k),y.h.position.y=.62*k,y.h.rotation.z=Math.sin(y.t*11)*.5*Math.exp(-y.t)});let E=null;for(let y of Va){let M=d?ae.position.x:e.x,k=d?ae.position.z:e.z,U=Fe(y.r.x-M,y.r.z-k);if(!y.pups.length||U>16)continue;let G=M0(y.r.x,1.6,y.r.z);y.scr=Math.max(0,(y.scr||0)-i),y.pups.forEach((V,J)=>{let[et,,Z]=D.headOf(y.r,J),R=cn(Qi(Math.atan2(M-et,k-Z)-y.r.ry),-1.45,1.45),Y=G?U>4?je(i,.5):0:je(i,7);V.a=(V.a||0)+(R-(V.a||0))*Y;let O=V.j.Head,W=O.userData.p;if(y.scr>0&&y.scw===J){let B=y.scr,N=Math.min(1,(1.5-B)*9)*Math.min(1,B*3),q=Math.sin(t*70)*.12*N;V.lu=cn(Fe(M-et,k-Z)-.62,.25,1.25),V.a=R,O.position.set(W.x+Math.sin(R)*V.lu*N,W.y-.1*N,W.z+Math.cos(R)*V.lu*N),V.r("Head",-.15+q,R+q,q*1.5),O.scale.setScalar(1+N*.35),V.face(-.6,1.3,-.6,2),V.j.Jaw.visible=!1,E=[V,N];for(let H of["PupilL","PupilR"])V.j[H].scale.setScalar(.5);V.done=1}else{if(O.position.copy(W),V.done===1){V.done=2,V.j.Jaw.visible=!0;for(let N of["PupilL","PupilR"])V.j[N].scale.setScalar(1)}O.scale.setScalar(D.mod==="heads"?1.5:1);let B=y.r.sc&&y.r.sc.w===J&&!y.r.sc.done&&!V.done&&(t+J*3)%3.1<.3?Math.sin(t*45)*.16:0;V.r("Head",-.05+B,V.a+B,V.done?.5:0),V.face(V.done?.8:-.1,V.done?0:.8,0,V.done?.2:.7)}})}if(v?.s==="bite"&&_i.get("copy")){let y=_i.get("copy");y.j.Jaw.visible=!1,y.j.Head.scale.setScalar(1.3),E=[y,1]}if(Ni.visible=!!E,E){let[y,M]=E,k=y.j.Jaw.userData.p,U=y.j.PupilL.userData.p.z;y.j.Head.add(Ni),Ni.position.set(0,k.y-.015,Math.max(U,k.z)+.03),Ni.scale.set(.6+.75*M,(.25+1*M)*(1+Math.sin(t*55)*.07),1.4),y.o.getWorldPosition(Ne),Fe(ae.position.x-Ne.x,ae.position.z-Ne.z)<5&&(An.intensity*=Math.sin(t*47)>.2?.55:.2)}let T=0,I=(y,M,k,U)=>{let G=Fc[T++];G&&(G.visible=!0,G.position.set(y,M+.035,k),G.scale.setScalar(U))};D.lobby||I(s.x,0,s.z,2.1),qn.o.visible&&I(b.x,0,b.z,1.2);for(let y of D.ps)y!==it&&!y.out&&!y.away&&y.hid<0&&I(y.x,D.floorAt(y.x,y.z,y.y+.1),y.z,1.25-Math.min(.6,y.y*.2));for(ge==="dress"&&I(1.2,0,-2.5,1.3),d&&I(Uo[0],Uo[1],Uo[2],1.3),e.hold&&I(e.hold.p[0],D.floorAt(e.hold.p[0],e.hold.p[2],e.hold.p[1]+.2),e.hold.p[2],.8);T<Fc.length;)Fc[T++].visible=!1;qb(i,t);let w=Fo.geometry.attributes.position.array;for(let y=0;y<w.length;y+=3){w[y]+=Math.sin(t*.3+y)*i*.05,w[y+1]-=i*.03;for(let M=0;M<3;M++){let k=ae.position.getComponent(M);w[y+M]<k-4?w[y+M]+=8:w[y+M]>k+4&&(w[y+M]-=8)}}Fo.geometry.attributes.position.needsUpdate=!0,Fo.material.opacity=x?.5:.12,jb(i,t,x,o,h)}var Ra=0;function Gb(i,t){let[e,n,s]=Uo,r=t%26,o=cn((r-9)/4,0,1)-cn((r-19)/4,0,1),a=o*o*(3-2*o),l=D.m;Ra=a,l.s=a>.97?"snip":"patrol",l.speed=a>.02&&a<.97?1:0,l.walk+=i*l.speed,l.x=e+4.4-3.4*a,l.z=s-1.15,l.yaw=a>.97?-.42:r<19?-1.2:1.35,l.tgt=null,Di.root.visible=a>0&&!Tr,bi.intensity*=a*.45,ws.visible=!1,Di.root.position.y=n,An.position.set(Tr?1.2:-1.9,Tr?.9:1.5,.4),An.target.position.set(Tr?1.1:1.15,-.25,-3.4),An.angle=.25,An.intensity=30,An.shadow.autoUpdate=!0,lh.intensity=.25,Ji.position.set(e+.5,n+2.7,s-.75),Ji.color.setHex(16742986),Ji.intensity=7,Ua.intensity=.35,Ia.visible=!0,Ia.aim(e+.9,5.2,s+1.2,e,s,.85,n+.01),Ia.c.material.uniforms.k.value=.8+Math.sin(t*9)*.02}var Ro=[],Ic=[],Ym=0,Zm=0;function kc(i,t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d");if(n.translate(32,32),t)n.strokeStyle=n.fillStyle=i,n.lineWidth=4,n.beginPath(),n.arc(0,0,27,0,7),n.stroke(),n.fillStyle="#0d0705dd",n.fill(),n.fillStyle=i,n.font="700 38px Oswald,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,0,3);else{let r=n.createRadialGradient(0,0,0,0,0,30);r.addColorStop(0,"#fff"),r.addColorStop(.18,i),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r;for(let o of[0,Math.PI/2])n.save(),n.rotate(o),n.scale(1,.11),n.beginPath(),n.arc(0,0,31,0,7),n.fill(),n.restore();n.beginPath(),n.arc(0,0,7,0,7),n.fill()}let s=new Yi(e);return s.colorSpace=fn,s}function Wb(i,t){if(!Ro.length){let c=["#8d8468","#fff1c8","#ffc23d","#ff7df0"].map(u=>kc(u));for(let u=0;u<26;u++){let f=new pr(new Bs({map:c[1],transparent:!0,depthWrite:!1,blending:ms,fog:!1}));f.T4=c,f.visible=!1,f.renderOrder=4,fe.add(f),Ro.push(f)}let h={him:kc("#ff4a38","\u2702"),trap:kc("#ffb03a","!"),loot:kc("#8dffb0","$")};for(let u=0;u<22;u++){let f=new pr(new Bs({map:h.him,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));f.G=h,f.visible=!1,f.renderOrder=9,fe.add(f),Ic.push(f)}}let e=D.lobby||ge==="menu",n=it,s=ae.position;if((Ym-=i)<=0&&(Ym=.3,!e))for(let c of D.loot){if(c.gone||c.box>=0||c.held>=0||!he[c.k]){c.vis=0;continue}let h=Fe(c.p[0]-s.x,c.p[2]-s.z);c.vis=h<19&&Re.see(c.p[0],c.p[2])&&D.los(s.x,s.y,s.z,c.p[0],c.p[1]+.22,c.p[2])?1:0,c.vis&&h<11&&M0(c.p[0],c.p[1]+.2,c.p[2])&&(c.spot=1)}let r=0;if(!e)for(let c of D.loot){if(!c.vis||c.gone||c.held>=0||r>=Ro.length)continue;let h=yr(c),u=Fe(c.p[0]-s.x,c.p[2]-s.z);if(u<1.6)continue;let f=[4.6,3.2,2.3,1.5][h],d=(t+c.id*1.7)%f/.55,m=d<1?Math.sin(d*Math.PI):0;if(!m)continue;let x=Ro[r++];x.visible=!0,x.material.map=x.T4[h],x.material.opacity=m*[.4,.85,1,1][h];{let g=.42/u;x.position.set(c.p[0]+(s.x-c.p[0])*g,c.p[1]+.3+(s.y-c.p[1]-.3)*g,c.p[2]+(s.z-c.p[2])*g),x.material.color.setScalar([1,1.6,2.6,3.4][h])}x.scale.setScalar([.3,.6,1,1.35][h]*(.5+.5*m)*(.7+u*.055)),x.material.rotation=m*.5}for(;r<Ro.length;)Ro[r++].visible=!1;if(!e&&(Zm-=i)<=0){Zm=.75;for(let c of D.L.boxesIn)c.has==="jack"&&!c.open&&Fe(c.x-n.x,c.z-n.z)<3.4&&Math.random()<.6&&(c.shk=t+.4,ne("clack",c.x,c.y,c.z,.5,2.1,2),setTimeout(()=>D&&ne("clack",c.x,c.y,c.z,.4,2.4,2),90));for(let c of D.c)c.k==="teeth"&&c.s==="idle"&&Fe(c.x-n.x,c.z-n.z)<8&&ne("clack",c.x,.1,c.z,.55,1.75,2.2);for(let c of D.L.racks)c.sc&&!c.sc.done&&Fe(c.x-n.x,c.z-n.z)<5.5&&Math.random()<.33&&ne("sniff",c.x,1.7,c.z,.5,1.5,2)}for(let c of D.L.boxesIn)if(c.shk&&!c.open){let h=c.shk>t?Math.abs(Math.sin(t*38))*.07:0;Re.lids[c.id]?.(h),h||(c.shk=0)}let o=!e&&ge==="play"&&!Ga&&Xn("listen")&&n.still>.12&&!n.out&&!n.carried;vi+=((o?1:0)-vi)*je(i,o?3:8),vi<.01&&(vi=0),vi&&(An.intensity*=1-vi*.8,Ua.intensity*=1-vi*.45);let a=0,l=(c,h,u,f,d)=>{let m=Fe(h-s.x,f-s.z),x=Ic[a];!x||m>d*(1+.3*it.up.ears)||m<.8||(a++,x.visible=!0,x.material.map=x.G[c],x.material.opacity=Math.min(1,vi*1.3)*Math.max(.35,1-m/d*.45)*(.8+.2*Math.sin(t*(c==="him"?9:4)+h)),x.position.set(h,u,f),x.scale.setScalar((c==="him"?.105:.066)*Math.max(3,m)*(1+.1*Math.sin(t*5+f))))};if(vi>.15){let c=D.m;l("him",c.x,1.9,c.z,34);for(let h of D.c)h.k==="teeth"&&l("trap",h.x,.3,h.z,15);for(let h of D.L.boxesIn)h.has==="jack"&&!h.open&&l("trap",h.x,h.y+.2,h.z,13);D.L.racks.forEach(h=>{if(h.sc&&!h.sc.done){let[u,f,d]=D.headOf(h,h.sc.w);l("trap",u,f,d,14)}}),D.u?.s==="creep"&&l("trap",D.u.x,1.3,D.u.z,16),D.cc&&l("trap",D.cc.x,1.4,D.cc.z,16);for(let h of D.loot)!h.gone&&h.held<0&&he[h.k]&&(yr(h)>1||h.box>=0&&yr(h)>0)&&l("loot",h.p[0],h.p[1]+.2,h.p[2],15)}for(;a<Ic.length;)Ic[a++].visible=!1}function Xb(i,t){if(ge==="menu"){br.visible=!1;return}for(;Do.length<D.c.length;){let n=D.c[Do.length],s=new Ue;if(n.k==="teeth")s.add(new xe(an("teeth"),Ge("prop"))),s.j=new xe(an("teeth","jaw"),Ge("prop")),s.j.position.set(0,.13,-.05),s.add(s.j),s.scale.setScalar(1.5);else{let r=new Wn;r.add(Ln(.05,1.6,[6,3355962,120,180],8),0,.1,0),s.add(new xe(oi(r.build()),Ge("prop"))),s.h=new Ue;let o=new Wn;o.add(Ln(.17,.46,[6,2434603,110,160],16,.13),0,-.3,0).add(vr(.135,16773320,0,-.27,0,[200,150,0])).add(Ln(.2,.05,[6,12160060,80,190],16),0,-.3,0),s.h.add(new xe(oi(o.build()),Ge("prop"))),s.add(s.h)}fe.add(s),Do.push(s)}let e=0;D.c.forEach((n,s)=>{let r=Do[s];if(D.guest&&n.to_){let o=je(i,12);n.x+=(n.to_[0]-n.x)*o,n.z+=(n.to_[1]-n.z)*o,n.yaw+=Qi(n.to_[2]-n.yaw)*o}if(n.k==="teeth"){let o=n.s==="bite"?D.P(n.by):null,a=n.s==="chase";r.visible=Re.see(n.x,n.z)||!!o,r.position.set(n.x,(o?.32+o.y:0)+(a?Math.abs(Math.sin(t*17))*.09:0),n.z),o?(r.position.x-=Math.sin(o.yaw)*.24,r.position.z-=Math.cos(o.yaw)*.24,r.rotation.set(.3,o.yaw+Math.PI+Math.PI,Math.sin(t*15)*.15)):r.rotation.set(0,n.yaw+(n.s==="off"?Math.sin(t*30)*.08:0),0);let l=a||o?.5+.5*Math.sin(t*34):n.s==="idle"?.12+(t%5<.2?.3:0):0;r.j.rotation.x=l*.75}else{r.position.set(n.x,3.55,n.z),r.visible=Re.see(n.x,n.z);let o=n.s!=="off",a=n.x+Math.sin(n.yaw)*(n.dist||5),l=n.z+Math.cos(n.yaw)*(n.dist||5);if(Ne.set(n.x-a,3.55,n.z-l).normalize(),r.h.quaternion.setFromUnitVectors(Ha,Ne),o&&!e){e=1,br.visible=Re.see(a,l)||r.visible,br.aim(n.x,3.5,n.z,a,l,1.3);let c=[br.c.material.uniforms,br.d.material.uniforms],h=n.s==="hit";for(let u of c)u.c.value.setRGB(1,h?.35:.86,h?.2:.6),u.k.value=h?1.6:1}}}),e||(br.visible=!1)}function qb(i,t){let e=it,n=D.phase==="escape",s=wt.guide&&!D.lobby&&!e.out&&!e.away&&ge!=="menu"&&(n||e.sack.length||e.hold&&he[e.hold.k]||D.money>=D.quota),r=ci.material.uniforms;if(r.t.value=t,r.a.value+=((s?.95:0)-r.a.value)*je(i,5),ci.visible=r.a.value>.01,!s||(n?r.c.value.setRGB(.35,1.5,1.9):r.c.value.setRGB(1.5,.85,.28),(ad-=i)>0))return;ad=.25;let o=n?D.L.exit:D.L.hatch,a=[[e.x,e.z],...D.path(e.x,e.z,o.x,o.z)],l=[];for(let d=1;d<a.length;d++){let[m,x]=a[d-1],[g,p]=a[d],b=Math.max(1,Math.round(Fe(g-m,p-x)/.5));for(let _=d>1?1:0;_<=b;_++)l.push([m+(g-m)*_/b,x+(p-x)*_/b])}for(let d=0;d<6;d++)for(let m=1;m<l.length-1;m++){let x=[(l[m-1][0]+l[m][0]*2+l[m+1][0])/4,(l[m-1][1]+l[m][1]*2+l[m+1][1])/4];D.roomy(x[0],x[1])&&(l[m]=x)}let c=ci.geometry.attributes.position.array,h=ci.geometry.attributes.uv.array,u=0,f=Math.min(ci.n,l.length);for(let d=0;d<ci.n;d++){let m=Math.min(d,f-1),x=l[Math.max(0,m-1)],g=l[Math.min(f-1,m+1)],p=l[m]||[e.x,e.z],b=g?g[0]-x[0]:1,_=g?g[1]-x[1]:0,v=Fe(b,_)||1;b/=v,_/=v,d&&d<f&&(u+=Fe(l[d][0]-l[d-1][0],l[d][1]-l[d-1][1]));let C=Math.sin(u*1.7)*.1;for(let E of[0,1]){let T=(d*2+E)*3,I=(E-.5)*.15+C;c[T]=p[0]-_*I,c[T+1]=.06,c[T+2]=p[1]+b*I,h[(d*2+E)*2]=u,h[(d*2+E)*2+1]=E}}ci.geometry.attributes.position.needsUpdate=ci.geometry.attributes.uv.needsUpdate=!0}function $b(i){let t=tt("map"),e=D.L,n=i?Math.min(innerWidth*.7/(7*7.5),innerHeight*.66/(6*7.5)):3.6,s=Math.round(7*7.5*n),r=Math.round(6*7.5*n),o=Math.min(2,devicePixelRatio);t.className=i?"big":"",t.width!==s*o&&(t.width=s*o,t.height=r*o,t.style.width=s+"px",t.style.height=r+"px");let a=t.getContext("2d"),l=x=>(x+7*7.5/2)*n,c=x=>(x+6*7.5/2)*n;a.setTransform(o,0,0,o,0,0),a.clearRect(0,0,s,r);let h=7.5*n;a.lineCap="round";for(let x=0;x<42;x++){let g=e.room[x],p=l(se(x)-7.5/2),b=c(re(x)-7.5/2);g<0||!tr.has(g)||(a.fillStyle=g===e.room[e.start]?"#6b5636":"#4a3d33",a.fillRect(p,b,h+.5,h+.5))}a.strokeStyle="#f0dfb8",a.lineWidth=i?3:1.5;let u=(x,g,p,b)=>{a.beginPath(),a.moveTo(x,g),a.lineTo(p,b),a.stroke()};for(let x=0;x<42;x++){if(!tr.has(e.room[x]))continue;let g=x%7,p=Math.floor(x/7),b=l(se(x)-7.5/2),_=c(re(x)-7.5/2);for(let[v,C]of[[0,-1],[0,1],[-1,0],[1,0]]){let E=g+v,T=p+C,I=E<0||E>=7||T<0||T>=6,w=T*7+E,y=I?"wall":e.links[Math.min(x,w)+","+Math.max(x,w)];if(y==="open")continue;let M=v>0?b+h:b,k=C>0?_+h:_,U=v?M:b+h,G=C?k:_+h;y==="wall"?u(M,k,U,G):(u(M,k,M+(U-M)*.38,k+(G-k)*.38),u(M+(U-M)*(1-.38),k+(G-k)*(1-.38),U,G),y==="vent"&&(a.setLineDash([2,3]),a.strokeStyle="#f6b93b",u(M+(U-M)*.38,k+(G-k)*.38,M+(U-M)*(1-.38),k+(G-k)*(1-.38)),a.setLineDash([]),a.strokeStyle="#f0dfb8"))}}let f=(x,g,p,b,_)=>{if(a.fillStyle=b,a.beginPath(),a.arc(l(x),c(g),p,0,7),a.fill(),_&&i){a.font="700 16px Oswald,sans-serif",a.textAlign="center",a.fillStyle="#fff5de",a.strokeStyle="#000",a.lineWidth=4;let v=a.measureText(_).width/2+5,C=cn(l(x),v,s-v),E=c(g)-p-6<16?c(g)+p+18:c(g)-p-6;a.strokeText(_,C,E),a.fillText(_,C,E)}},d=i?2:1;if(i){let x=new Set([-1]);a.font="500 15px Oswald,sans-serif",a.textAlign="center",a.fillStyle="#f0dfb8bb";for(let g=0;g<42;g++){let p=e.room[g];if(!(!tr.has(p)||x.has(p))){x.add(p);{let b=a.measureText(e.kinds[p]).width/2+5;a.fillText(e.kinds[p],cn(l(se(g)),b,s-b),c(re(g))+5)}}}}f(e.hatch.x,e.hatch.z,4*d,"#ffc23d","Hatch");for(let x of D.loot)x.spot&&!x.gone&&x.held<0&&!x.prize&&f(x.p[0],x.p[2],(1.3+yr(x)*.7)*d,["#a89a80","#fff5de","#ffc23d","#ff8df0"][yr(x)]);{let x=e.prize&&D.loot[e.prize.id];x&&!x.gone&&i&&f(x.p[0],x.p[2],6,"#ff8df0","Big prize")}D.phase==="escape"&&f(e.exit.x,e.exit.z,(4+Math.sin(zn*8))*d,"#5fe6ff","Way out");for(let x of D.loot)x.k==="limb"&&!x.gone&&f(x.p[0],x.p[2],3*d,"#7dffc4",x.who===it.id?"Your "+(x.part==="leg"?"leg":x.part==="head"?"head":"arm"):"");for(let x of D.ps)x!==it&&!x.out&&!x.away&&f(x.x,x.z,3*d,"#"+Co[x.col].toString(16).padStart(6,"0"),x.name);a.save(),a.translate(l(it.x),c(it.z)),a.rotate(-it.yaw),a.fillStyle="#fff5de",a.strokeStyle="#000",a.lineWidth=1.5,a.beginPath();let m=i?11:6;a.moveTo(0,-m),a.lineTo(m*.7,m*.8),a.lineTo(0,m*.35),a.lineTo(-m*.7,m*.8),a.closePath(),a.fill(),a.stroke(),a.restore()}var Yb,Zb=()=>Yb||=new ni({color:13279338});function jb(i,t,e,n,s){let r=it;$n=Math.max(0,$n-i*3.5),we.g.visible=!r.out&&!r.away&&r.hid<0,we.h.intensity=D.lobby?1.6:e?1.2:.38,we.d.intensity=D.lobby?1.4:e?2:.25,we.torch.visible=!!r.arms[0]&&!D.lobby,we.g.visible&&=ge!=="dress";{let l=r.arms.join()+er();if(we.k!==l){we.k=l;let c=bc(er());we.arm[0].hand.geometry=r.arms[0]===2?an("lo_whisk"):c.ForeL.g,we.arm[1].hand.geometry=r.arms[1]===2?an("lo_plunger"):c.ForeR.g}}let o=r.hang&&Math.abs(r.vy)>.5,a=r.eq&&r.arms[1]?r.eq:null;for(let l in we.toy)we.toy[l].visible=l===a;if([0,1].forEach(l=>{let c=we.arm[l],h=l?1:-1,u=h*.29,f=-.3,d=-.42,m=1.35,x=h*.16,g=0;if(o){let _=Math.sin(t*9+l*Math.PI);u=h*.16,f=.02+_*.13,d=-.45,m=2.5,x=0}else r.hold&&(l||he[r.hold.k]?.big)?(u=h*.2,f=-.2,d=-.5,m=1.6,x=-h*.22):l&&a?(u=.22,f=-.24+$n*.03,d=-.38+$n*.06,m=1.6,x=-.05):l&&$n?(u=.16,f=-.14,d=-.52,m=1.65):s?(f=-.38,m=.75,u=h*.36,g=h*.2):!r.ground&&r.hang&&(u=h*.4,f=-.12+Math.sin(t*2.2+l)*.03,m=1.7,x=-h*.5);r.dance?(f=-.16+Math.sin(t*8.4+l*3.1)*.1,d=-.5,m=1.9,g=h*Math.sin(t*4.2)*.4):r.grabs>=0?(u=h*.24,f=.05,d=-.5,m=2.6):r.bit&&l&&(f=-.32-$n*.06,u=.1,d=-.42,m=1.1),f+=Math.sin(Oc+l*Math.PI)*.018*n+Math.sin(t*1.4+l)*.004,c.userData.p||=new Mi(u,f,d),c.userData.r||=new Mi(m,x,g),c.userData.p.lerp(ji.set(u,f,d),je(i,12)),c.userData.r.lerp(ji.set(m,x,g),je(i,12)),c.position.copy(c.userData.p),c.rotation.set(c.userData.r.x,c.userData.r.y,c.userData.r.z,"YXZ"),c.visible=!!r.arms[l];let p=we.str[l];Ne.set(0,-.27,.02).applyQuaternion(c.quaternion).add(c.position),Ki.set(Ne.x*.55,.9,Ne.z-.05),r.arms[l]||(Ne.set(h*.24+Math.sin(t*2+l)*.03,.05,-.5),Ki.set(h*.2,.9,-.5)),Fn.subVectors(Ki,Ne);let b=Fn.length();p.position.copy(Ne).addScaledVector(Fn,.5),p.quaternion.setFromUnitVectors(Ha,Fn.multiplyScalar(1/b)),p.scale.set(1,b,1)}),a){let l=we.toy[a],c=we.arm[1].userData.p;l.position.set(c.x-.03,c.y+(a==="popgun"?.02:.05),c.z-.3+$n*.07),l.rotation.set($n*.35,a==="popgun"?.05:.4+Math.sin(t)*.05,0),l.scale.setScalar(a==="popgun"?.7:a==="glue"?.6:.75)}}var Mr=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Jb(i,t){let e=D,n=it,s=e.m,r=e.lobby,o=e.phase==="escape";Mr(tt("cash"),"$"+(r?n.cash:e.money)),Mr(tt("goal"),r?" in your pocket":" of $"+e.quota);let a=Math.max(0,e.time),l=Math.floor((e.len-a)/e.len*360);Mr(tt("time"),r?"Night "+e.night+" next":o?Math.ceil(a)+"s":(Math.floor(l/60)||12)+":"+String(Math.floor(l%60/5)*5).padStart(2,"0")+" am"),tt("time").classList.toggle("late",!r&&(o||a<60));let c=n.hang||n.noGrip,h=c?n.grip:n.stam;tt("stam").style.opacity=h<.98?1:0,tt("stam").firstChild.style.width=h*100+"%",tt("stam").classList.toggle("tired",!!(c?n.noGrip||n.grip<.25:n.tired)),tt("stam").classList.toggle("grip",!!c);{let M=Xn("map")&&!r;if(!r&&!n.out){let k=e.L.room[e.cell(n.x,n.z)];tr.has(k)||(tr.add(k),tr.size>1&&Gc<=0&&$t("The "+e.L.kinds[k]))}tt("map").hidden=r||!(wt.mini||M),((ld-=i)<=0||M!==jm)&&(ld=.12,jm=M,tt("map").hidden||$b(M))}let u=4+n.up.sack*2,f=n.sack.length+"/"+u+r;tt("sack").dataset.k!==f&&(tt("sack").dataset.k=f,tt("sack").innerHTML=r?"":[...Array(u)].map((M,k)=>`<i class="${k<n.sack.length?"on":""}"></i>`).join(""));let d=JSON.stringify([n.toys,n.eq,wt.keys.t1,wt.keys.t2,wt.keys.t3,wt.keys.t4,wt.keys.t5]);tt("toys").dataset.k!==d&&(tt("toys").dataset.k=d,tt("toys").innerHTML=Object.keys(sn).map((M,k)=>`<div class="${n.eq===M?"on":""} ${n.toys[M]?"":"none"}"><img alt="" src="${n0[M]}"><b>${n.toys[M]||""}</b><kbd></kbd></div>`).join(""),tt("toys").querySelectorAll("kbd").forEach((M,k)=>M.textContent=ln("t"+(k+1))));let m=(M,k,U,G)=>{let V=tt(M);V.style.opacity=G?1:0,G&&(V.style.transform=`rotate(${-(Math.atan2(-(k-n.x),-(U-n.z))-n.yaw)}rad)`)},x=o?e.L.exit:e.L.hatch;tt("comp").hidden=r,tt("home").className=o?"esc":"",m("home",x.x,x.z,!r),Mr(tt("dist"),r?"":Math.round(Fe(x.x-n.x,x.z-n.z))+" m");let g=e.loot.find(M=>M.k==="limb"&&!M.gone&&(M.who===n.id||M.part==="head")&&M.held!==n.id);m("limbs",g?.p[0],g?.p[2],!!g),e.guest&&(n.aim=n.out||n.carried||n.hid>=0||n.stun>0?null:e.target(n,e.eye(n),e.dir(n)),n.home=Fe(n.x-e.L.hatch.x,n.z-e.L.hatch.z)<1.6&&n.y<1);let p="",b=n.aim;n.out?p="You\u2019re out. A friend can carry your head to the hatch":n.away?p="You made it. Waiting for the others":n.carried?p="Keep pressing keys to wriggle free":n.hid>=0?p=`${ln("use")}: climb out`:n.bit?p=`${ln("use")}, fast! Pry the teeth off`:n.tan>=0?p=`Tangled with ${e.P(n.tan)?.name||"a friend"}. Circle around each other`:n.by>=0?p=`Hold ${ln("up")} to wriggle free`:n.grabs>=0?p=`${ln("toss")}: throw them. ${ln("use")}: put them down`:n.home&&e.money>=e.quota&&!n.hold&&!o?p=`${ln("stash")}: call your ride and run`:n.hold?p=Fe(e.L.hatch.x-n.x,e.L.hatch.z-n.z)<3?"Drop it down the hatch":"":n.eq?p={popgun:"Aim for his nose",music:"Put it down near him",marbles:"Spill them where he\u2019ll walk",monkey:"Wind it up and walk away",glue:"Click to stick a missing part back on"}[n.eq]:b&&(p=b.q?`Pick up ${b.q.name||"your friend"}${r?`. ${ln("stash")} gives them $10`:""}`:b.c?"Open":b.h?b.h.type==="ward"?"Hide in the wardrobe":"Hang yourself up and play dead":b.m?"Pick his pocket":b.s?Gn[b.s.id]?`${Gn[b.s.id].d}. You have ${n.up[b.s.id]} of 3`:sn[b.s.id]?sn[b.s.id].d:b.s.type==="go"?"Go to "+gi[e.jobs[e.pick]?.pi??0].name.replace(/^The/,"the"):b.s.type==="job"&&e.jobs[b.s.n]?`${gi[e.jobs[b.s.n].pi].name}: steal $${Wf(e.night,e.ps.length,e.jobs[b.s.n].mod)}`:b.s.type==="fix"?e.worn(n)?`Restring your ${e.worn(n)[1]} for $${e.price(e.worn(n)[2])}`:"Restring lost parts here":b.s.type==="scrap"?"Free spare parts. You get what you pay for":b.s.type==="dress"?"Change your look":"Change your voice":b.o.k==="limb"?b.o.part==="head"?"Pick up your friend\u2019s head":b.o.who===n.id?"Put yourself back together":"Pick up your friend\u2019s "+(b.o.part==="leg"?"leg":"arm"):he[b.o.k]?`${b.o.au?"Solid gold "+he[b.o.k].n.toLowerCase():he[b.o.k].n}, $${Math.round(b.o.val)}${b.o.prize?". The big prize":b.o.hot?" (wanted)":""}${he[b.o.k].big?". Two hands":""}`:sn[b.o.k].n),Lc=ge==="play"&&!Ss&&!Es?Lc+i:0,tt("clk").hidden=Lc<.35,Lc>=.35&&(p=""),Mr(tt("rm"),r&&Pt.role&&Pt.code?"Room "+Pt.code:""),Mr(tt("act"),p),tt("dot").classList.toggle("on",!!b&&!n.hold),tt("dot").hidden=n.hid>=0;let _=s.tgt===n.id,v=s.s==="chase"||s.s==="spot",C=v&&_,E=r?0:s.s==="inspect"&&_||C?1:n.note;tt("eye").style.opacity=E>.05?.35+E*.65:0,tt("eye").classList.toggle("red",C),tt("lid").style.transform=`scaleY(${cn(E,.12,1)})`,Fi=Math.max(0,Fi-i*.7);let T=r?99:Fe(s.x-n.x,s.z-n.z),I=["sleep","dizzy","slip"].includes(s.s),w=I?0:cn((9-T)/9,0,1)*(C?1:s.s==="inspect"?.9:.5);tt("vig").style.opacity=(r?.25:.5)+Math.max(w*.5,vi*.5),vi>.3&&t>Tc&&w<=.12&&(Tc=t+1.4,Bt("heart",.25,.8)),tt("blood").style.opacity=Fi*.6+(C?.14:0)+(o?.1+Math.sin(t*8)*.06:0),tt("slats").hidden=!0,ud>0&&(ud-=i)<=0&&(tt("say").style.opacity=0),Gc>0&&(Gc-=i)<=0&&(tt("note").style.opacity=0),cd>0&&(cd-=i)<=0&&tt("bill").classList.remove("in"),wr+=((C||o?1:v?.5:0)-wr)*je(i,v?4:.9);let y=wt.music;Nn.chase&&(Nn.chase.value=wr>.02?wr*.42*y:0),Nn.drone&&(Nn.drone.value=(r?.1:.4)*(1-wr*.6)*y),Nn.alarm&&(Nn.alarm.value=o?.13*y:0),Nn.waltz&&(Nn.waltz.value+=((r?.1*y:0)-Nn.waltz.value)*je(i,1.5)),w>.12&&t>Tc&&(Tc=t+1.15-w*.65,Bt("heart",w*.8)),!r&&t>ed&&ts.hum&&s.s==="patrol"&&!o&&(ed=t+ts.hum.duration*.98,Zs=ne("hum",s.x,2.4,s.z,1.3,1,3)),Zs&&(Zs.p.positionX.value=s.x,Zs.p.positionZ.value=s.z,Math.floor(t*5)!==Math.floor((t-i)*5)&&(Zs.l.frequency.value=e.los(ae.position.x,ae.position.y,ae.position.z,s.x,2.4,s.z,1)?16e3:1100),(s.s!=="patrol"||r)&&(wd(),ed=t+1))}var Lc=0,jm=0,Zs=null,wd=()=>{if(Zs){try{Zs.s.stop()}catch{}Zs=null}},Jm=0,Io=0,Ys=16;var zc=0,sd=0,Ca=0,rd=["low","medium","high"];function S0(i){requestAnimationFrame(S0);let t=i-Jm;if(Jm=i,!(document.hidden&&Pt.role)){if(t>250){Io=0,oh(.05);return}if(Ys+=(t-Ys)*.05,sd++,zc+=t,zc>500&&(wt.fps&&Mr(tt("fps"),Math.round(sd*1e3/zc)+" fps, "+Oo+(li<1?" "+Math.round(li*100)+"%":"")),zc=sd=0),wt.quality==="auto")if(Ca+=t,ge==="menu"||D?.lobby){if(Ca>1600){Ca=0;let e=rd.indexOf(Pa);Ys>24&&e>0?(Pa=rd[e-1],Km=e,Na()):Ys<17.6&&e<Math.min(2,Km-1)&&(Pa=rd[e+1],Na()),Ys=18}}else Ca>1200&&(Ca=0,Ys>21&&li>.55?(li=Math.max(.55,li*.85),Da()):Ys<15&&li<1&&(li=Math.min(1,li*1.08),Da()));oh(Math.min(.05,t/1e3))}}if(ns){let i=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"}))),t=0;i.onmessage=()=>{let e=performance.now();if(document.hidden&&Pt.role&&D)for(let n=Math.min(.25,(e-t)/1e3);n>.001;n-=.033)oh(Math.min(.033,n),!1);t=e},addEventListener("pagehide",()=>Pt.quit())}var Km=3,Kb=i=>{let t=D,e=je(i,13),n=t.m,s=(r,o)=>{r.x+=(o[0]-r.x)*e,r.z+=(o[1]-r.z)*e,r.yaw+=Qi(o[2]-(r.yaw||0))*e};if(n.to_){s(n,n.to_);let r=Math.floor(n.walk/1.5);n.walk+=((n.nw??n.walk)-n.walk)*e,Math.floor(n.walk/1.5)>r&&hh({type:"stomp",x:n.x,z:n.z,run:n.speed>3})}t.u?.to_&&(s(t.u,t.u.to_),t.u.walk=t.u.nw);for(let r of t.ps)r!==it&&r.to_&&(r.x+=(r.to_[0]-r.x)*e,r.y+=(r.to_[1]-r.y)*e,r.z+=(r.to_[2]-r.z)*e,r.yaw+=Qi(r.to_[3]-r.yaw)*e,r.walk+=((r.nw??r.walk)-r.walk)*e);for(let r of t.loot)if(r?.to_)for(let o=0;o<3;o++)r.p[o]+=(r.to_[o]-r.p[o])*e;it.hold&&it.hold.held===it.id&&(t.carry(it.hold,it,Math.min(i,.033)),it.hold.to_=null),it.hidT>0&&(it.hidT-=i)};function oh(i,t=!0){if(zn+=i,!D)return;let e=ge==="play"||ge==="menuing"||ge==="dress";if(e){if(Io+=i,Io>=1/60-1e-5){let n=Nb(Io),s=D.guest;if(s)for(let o of["grab","throw","stash","leave","eq"])n[o]&&(Qs[o]=n[o]);for(;Io>=1/60-1e-5;){Io-=1/60;let o={[it.id]:n};if(Pt.role==="host")for(let a of Pt.friends.values())o[a.id]={f:0,s:0,eq:null,...a.acts},a.acts=null;D.step(1/60,o),n={...n,grab:0,throw:0,stash:0,lampT:0,leave:0,dance:0,hop:0,eq:null}}let r=D.ev;D.ev=[];for(let o of r){if(["noise","step","stomp","squeak","rattle","ring","chatter","chomp","latch","up"].includes(o.type)||(Dc.push(o.type+(o.s?":"+o.s:"")+(o.p!==void 0?"#"+o.p:"")),Dc.length>40&&Dc.shift()),s&&o.type==="noise"){Vc.push([+o.r.toFixed(1),+o.x.toFixed(1),+o.z.toFixed(1)]);continue}o.type!=="noise"&&(hh(o),Pt.role==="host"&&!o.loc&&!["step","rattle","land","bump","up","squeak","click","stomp","over"].includes(o.type)&&La.push(o))}}D.guest&&Kb(i),Ob(i),Jb(i,zn),ge==="play"&&zb(i),Ir&&D.lobby&&(Ir=0)}if(!e){for(let n in Nn)Nn[n].value=n==="waltz"&&ge==="menu"?Nn[n].value+(.34*wt.music-Nn[n].value)*.03:Nn[n].value*.95;wd()}!t||ge==="pause"&&!Qm||(Vb(i,zn),bb(),He.info.reset(),za().post?(Ks.uniforms.t.value=zn%10,Ks.uniforms.hurt.value=Fi,Ui.render()):(He.clear(),He.render(fe,ae)),e&&(He.setRenderTarget(null),He.clearDepth(),He.render(md,Pr)),Qm=!1)}var Qm=!0;function E0(){ch({seed:77,night:1,job:{pi:2,mod:"none",seed:77}});let i=D.L.boxes.find(t=>t.m==="stage"||t.kind==="stage");Uo=[i.x+.95,.28,i.z+.35,1],it.x=i.x,it.z=i.z+3,it.lamp=!1,D.u=null,D.c=[],js.forEach(t=>t&&(t.visible=!1))}function T0(){Ga=!0,hi.clear(),tt("chat").hidden=!1,tt("chat").value="",tt("chat").focus()}function A0(){Ga=!1,tt("chat").hidden=!0,tt("view").focus()}function C0(){let i=tt("chat").value.trim().slice(0,90);A0(),i&&(Pt.role==="guest"?Qs.say=i:R0(it,i))}function R0(i,t){t=String(t).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g," ").trim().slice(0,90),!(!t||(i.ct||0)>zn)&&(i.ct=zn+.7,D.say("chat",{p:i.id,t}),!D.lobby&&!i.out&&D.noise(6,i.x,i.z,"chat"))}function Qb(i){let t=D.P(i.p);if(!t||t!==it&&!D.lobby&&!(t.out&&it.out)&&(t.out!==it.out||Fe(t.x-it.x,t.z-it.z)>18))return;let n=document.createElement("div"),s=document.createElement("b");for(s.textContent=t.name+" ",s.style.color="#"+Co[t.col].toString(16).padStart(6,"0"),n.append(s,i.t),tt("log").append(n);tt("log").children.length>5;)tt("log").firstChild.remove();if(setTimeout(()=>n.remove(),9e3),t!==it){t.bub={t:zn+5,s:tM(i.t)};for(let r=0;r<Math.min(5,1+i.t.length/9);r++)setTimeout(()=>D&&ne("hm",t.x,t.y+1.4,t.z,.5,Js(1.7,2.5)),r*130)}}function tM(i){let t=document.createElement("canvas"),e=t.getContext("2d"),n='400 34px "Caveat Brush",cursive';e.font=n;let s=[""];for(let c of i.split(" ")){let h=s.at(-1)+(s.at(-1)?" ":"")+c;e.measureText(h).width>380&&s.at(-1)?s.push(c):s[s.length-1]=h}let r=Math.min(430,Math.max(...s.map(c=>e.measureText(c).width))+44),o=s.length*38+44;t.width=r,t.height=o,e.font=n,e.fillStyle="#f1e6c8",e.beginPath(),e.roundRect(2,2,r-4,o-24,16),e.fill(),e.beginPath(),e.moveTo(r/2-12,o-24),e.lineTo(r/2,o-3),e.lineTo(r/2+12,o-24),e.fill(),e.fillStyle="#23120c",e.textAlign="center",s.forEach((c,h)=>e.fillText(c,r/2,40+h*38,r-24));let a=new Yi(t);a.colorSpace=fn;let l=new pr(new Bs({map:a,transparent:!0,depthWrite:!1,color:13617338}));return l.scale.set(r/260,o/260,1),fe.add(l),l}async function P0(){let i=He.getContext(),t=i.getExtension("WEBGL_debug_renderer_info"),e=s=>typeof s=="number"?+s.toFixed(1):s;return["WHAT WENT WRONG: ","",`Puppet heist ${Sa}, ${new Date().toISOString().slice(0,16)}`,`Browser: ${navigator.userAgent}`,`Graphics: ${t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"?"}, ${innerWidth}x${innerHeight}@${devicePixelRatio}, ${Oo} ${Math.round(li*100)}%, ${Math.round(1e3/Ys)} fps`,`Playing: ${Pt.role==="guest"?"as a friend":Pt.role||"alone, "+nr}${Pt.lan?", same network":""}, mic ${ke?ke.me?"on":"refused":"off"}, mouse ${Ss?"locked":Es?"free":"unlocked"}`,Pt.role?"Connection: "+await Pt.info():"",D?`Place: ${D.lobby?"wagon":D.L.place.key}, twist ${D.mod}, seed ${D.seed0}, night ${D.night}, ${e(D.t)}s in, $${D.money}/${D.quota}, heat ${D.heat}, ${D.phase}${D.over?" over: "+D.over:""}`:"",...(D?.ps||[]).map(s=>`${s===it?"ME ":""}#${s.id}: at ${e(s.x)},${e(s.y)},${e(s.z)} arms ${s.arms} leg ${s.leg} hid ${s.hid} hold ${s.hold?.k||"-"} ${s.out?"OUT":""}${s.away?"AWAY":""}${s.carried?"CARRIED":""} by ${s.by} grabs ${s.grabs} bit ${s.bit} stun ${e(s.stun)}`),D?`Him: ${D.m.s} at ${e(D.m.x)},${e(D.m.z)} after ${D.m.tgt}. Copycat: ${D.cc?D.cc.s:"-"}`:"","Just happened: "+Dc.slice(-28).join(", "),"Errors: "+(Zc.length?`
`+[...new Set(Zc)].slice(-8).join(`
`):"none")].filter((s,r)=>s||r===1).join(`
`)}async function eM(){let i=await P0();tt("bugt").value=i,tt("bugt").hidden=!1;let t=!1;try{await navigator.clipboard.writeText(i),t=!0}catch{tt("bugt").select();try{t=document.execCommand("copy")}catch{}}tt("bug").textContent=t?"Copied. Paste it to Claude":"Copy the text below",setTimeout(()=>tt("bug").textContent="Copy bug report",5e3)}var I0=async i=>{try{return await navigator.clipboard.writeText(i),!0}catch{}let t=document.createElement("textarea");t.value=i,t.style.cssText="position:fixed;opacity:0;user-select:text",document.body.append(t);let e=document.activeElement;t.select();let n=!1;try{n=document.execCommand("copy")}catch{}return t.remove(),e?.focus?.(),n},ah=ns&&self===top&&/^http/.test(location.protocol),dd=()=>ah?location.href.split("#")[0]+"#"+Pt.code:Pt.code,nM=()=>({save:ce,mode:nr,inGame:ge!=="menu"&&!Pt.role});async function t0(i={}){p0(),d0(),tt("name").value=wt.name,Oi("main");for(let n of["alone","friends","dress1"])tt(n).disabled=!0;i.save?.v===4&&i.mode&&(Rn[i.mode]=i.save);try{await Promise.all([Mb(),...['30px "Caveat Brush"',"500 20px Oswald","700 20px Oswald"].map(n=>document.fonts?.load(n).catch(()=>{}))])}catch(n){console.error(n),tt("load").textContent="The house could not load. Refresh the page to try again.",self.puppetBroken&&self.puppetMissing(self.puppetBroken);return}Pa=navigator.hardwareConcurrency>4?"high":"medium",Na(),Sb(),E0(),He.compile(fe,ae),tt("load").textContent="Headphones on. You need to hear him coming.";for(let n of["alone","friends","dress1"])tt(n).disabled=!1;Ms(0),self.puppetBroken?self.puppetMissing(self.puppetBroken):matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches&&(tt("load").textContent="This one needs a computer with a keyboard and mouse.");{let n=ns&&location.hash.match(/^#([A-Za-z]{4})$/);n&&(Ms(2),tt("code").value=n[1].toUpperCase(),tt("load").textContent="You\u2019re invited! Type your name and press Join.",(wt.name?tt("join"):tt("name")).focus())}let t=(n,s)=>tt(n).onclick=()=>{Nc().then(()=>Bt("clack",.35,.8)),s()},e=(n,s)=>{if(nr=n,ce=s,Nc(),n==="daily"){let r=dc(+xd().replaceAll("-","")),o=Object.keys(vs);ce.night=3,ce.job={pi:Math.floor(r()*gi.length),mod:o[1+Math.floor(r()*(o.length-1))],seed:1+Math.floor(r()*1e6)},ce.toys={0:{popgun:3,marbles:1,monkey:1,glue:1}},Ar(!1)}else ce.night===1&&!wt.played?(wt.played=1,ki(),Ar(!1)):Ar(!0,["The wagon","Pick a job off the wall, then click the door"])};t("alone",()=>Ms(1)),t("friends",()=>Ms(2)),t("b1",()=>Ms(0)),t("b2",()=>Ms(0)),t("set1",()=>nd("main")),t("help1",()=>{ih="main",Oi("help")}),t("b3",Hm),t("dress1",fd);for(let n of["solo","coop"]){let s=Rn[n];s?.bank!==void 0&&(s.cash={0:Math.min(400,s.bank)},s.ups={0:s.up||{}},delete s.bank,delete s.up)}tt("cont").onclick=()=>e("solo",{...Er(),...structuredClone(Rn.solo)}),tt("fresh").onclick=()=>e("solo",Er()),tt("daily").onclick=()=>e("daily",Er()),tt("host").onclick=()=>Vm(!1),tt("hostc").onclick=()=>Vm(!0),tt("join").onclick=Gm,tt("code").onkeydown=tt("name").onkeydown=n=>{n.key==="Enter"&&tt("code").value&&Gm()},tt("code").oninput=()=>{let n=tt("code").value,s=n.match(/#([A-Za-z]{4})\s*$/),r=(s?s[1]:/:\/\//.test(n)?"":n.replace(/[^A-Za-z]/g,"").slice(0,4)).toUpperCase();n!==r&&(tt("code").value=r),r.length===4&&(tt("load").textContent="Now press Join a friend.")},tt("name").oninput=n=>{wt.name=n.target.value.slice(0,14),ki()},tt("on").onclick=f0,tt("set2").onclick=()=>nd("paused"),tt("help2").onclick=()=>{ih="paused",Oi("help")},tt("back").onclick=Hm,tt("copy").textContent=ah?"Copy invite link":"Copy",tt("copy").onclick=async()=>{tt("copy").textContent=await I0(dd())?"Copied":dd(),setTimeout(()=>tt("copy").textContent=ah?"Copy invite link":"Copy",6e3)},tt("bug").onclick=eM,tt("quit").onclick=()=>{let n=Pt.role;n&&Pt.quit(),Ba(n==="guest"?"You left the game.":n?"You closed the room.":nr==="daily"?"":Rn.solo&&!D?.lobby?"You left mid-job, so that night starts over from the wagon.":"")},tt("sheet").addEventListener("pointermove",n=>{o0=n.clientX/innerWidth*2-1,a0=n.clientY/innerHeight*2-1,n.buttons&&!tt("dress").hidden&&n.target===tt("sheet")&&(Hc+=n.movementX*.011,Qc=n.movementX*.3)}),addEventListener("pointerdown",()=>{ge==="menu"&&Nc()});for(let n of document.querySelectorAll(".full"))n.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().then(()=>navigator.keyboard?.lock?.(["KeyW","ControlLeft","Tab","Escape"]).catch(()=>{})).catch(()=>{})};Fb(),self.noloop||requestAnimationFrame(S0),self.heist={get sim(){return D},get me(){return it},tick:oh,down:hi,tap:Oa,press:bd,enter:Ar,start:e,fresh:Er,menu:Ms,toMenu:Ba,build:ch,opened:vd,get save(){return ce},set save(n){ce=n},saves:Rn,S:wt,net:Pt,ren:He,scene:fe,cam:ae,steady:y0,react:hh,quality:Na,settings:nd,pause:uh,get world(){return Re},dressUp:fd,get racks(){return Va},get known(){return tr},get voice(){return ke},get level(){return Oo},set level(n){e0(n)},get peerOf(){return es},report:P0,sendChat:C0,startChat:T0,get ask(){return fh},get rigs(){return _i},set free(n){Es=n},get state(){return ge},set state(n){ge=n},set T(n){zn=n}}}var Yc=window.claude?.hot;Yc?.snapshot?.(nM);Yc?.ready?Yc.ready(i=>t0(i||{})):t0(Yc?.data??{});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
