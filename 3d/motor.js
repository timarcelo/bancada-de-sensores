var Ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,Vc=1,Ou=2;var to=1,Bu=2,ds=3,Qi=0,Dn=1,An=2,di=0,ps=1,Gc=2,Hc=3,Wc=4,zu=5;var vr=100,ku=101,Vu=102,Gu=103,Hu=104,Wu=200,Xu=201,Yu=202,qu=203,Xc=204,Yc=205,Zu=206,$u=207,Ju=208,Ku=209,ju=210,Qu=211,tf=212,ef=213,nf=214,ea=0,na=1,ia=2,Zr=3,ra=4,sa=5,oa=6,aa=7,qc=0,rf=1,sf=2,si=0,Zc=1,$c=2,Jc=3,Kc=4,jc=5,Qc=6,th=7;var eh=300,tr=301,Sr=302,Ya=303,qa=304,eo=306,$r=1e3,Zn=1001,Jr=1002,xn=1003,of=1004;var no=1005;var Mn=1006,Za=1007;var er=1008;var On=1009,nh=1010,ih=1011,ms=1012,$a=1013,oi=1014,ai=1015,li=1016,Ja=1017,Ka=1018,gs=1020,rh=35902,sh=35899,oh=1021,ah=1022,Kn=1023,ui=1026,nr=1027,lh=1028,ja=1029,ir=1030,Qa=1031;var tl=1033,io=33776,ro=33777,so=33778,oo=33779,el=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,ll=37488,cl=37489,ao=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,yl=37815,xl=37816,vl=37817,Sl=37818,Ml=37819,bl=37820,wl=37821,Tl=36492,El=36494,Al=36495,Cl=36283,Rl=36284,lo=36285,Pl=36286;var Ds=2300,la=2301,Qo=2302,Cc=2303,Rc=2400,Pc=2401,Ic=2402;var af=3200;var Il=0,lf=1,Di="",Tn="srgb",Ns="srgb-linear",Us="linear",ke="srgb";var ta=7680;var cf=519,hf=512,uf=513,ff=514,Ll=515,df=516,pf=517,Dl=518,mf=519,gf=35044;var ch="300 es",ni=2e3,Kr=2001;function pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=Fs("canvas");return i.style.display="block",i}var Qh={},jr=null;function hh(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=yf(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=yf(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mr(...i){let t=i.join(" ");t in Qh||(Qh[t]=!0,pe(...i))}function xf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var vf={[ea]:na,[ia]:oa,[ra]:aa,[Zr]:sa,[na]:ea,[oa]:ia,[aa]:ra,[sa]:Zr},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Yr=Math.PI/180,Qr=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function uh(i,t){return(i%t+t)%t}function gp(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function _p(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function yp(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function xp(i,t=1){return t-Math.abs(uh(i,t*2)-t)}function vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bp(i,t){return i+Math.random()*(t-i)}function wp(i){return i*(.5-Math.random())}function Tp(i){i!==void 0&&(tu=i);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ep(i){return i*Yr}function Ap(i){return i*Qr}function Cp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ip(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),h=o((t-n)/2),p=s((n-t)/2),y=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*y,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*y,a*l);break;case"ZYZ":i.set(c*y,c*p,a*u,a*l);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Nl={DEG2RAD:Yr,RAD2DEG:Qr,generateUUID:Mr,clamp:Te,euclideanModulo:uh,mapLinear:gp,inverseLerp:_p,lerp:Ps,damp:yp,pingpong:xp,smoothstep:vp,smootherstep:Sp,randInt:Mp,randFloat:bp,randFloatSpread:wp,seededRandom:Tp,degToRad:Ep,radToDeg:Ap,isPowerOfTwo:Cp,ceilPowerOfTwo:Rp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:Pn,denormalize:Xr},Ct=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],p=s[o+1],y=s[o+2],M=s[o+3];if(f!==M||c!==h||l!==p||u!==y){let _=c*h+l*p+u*y+f*M;_<0&&(h=-h,p=-p,y=-y,M=-M,_=-_);let d=1-a;if(_<.9995){let E=Math.acos(_),P=Math.sin(E);d=Math.sin(d*E)/P,a=Math.sin(a*E)/P,c=c*d+h*a,l=l*d+p*a,u=u*d+y*a,f=f*d+M*a}else{c=c*d+h*a,l=l*d+p*a,u=u*d+y*a,f=f*d+M*a;let E=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=E,l*=E,u*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],y=s[o+3];return t[e]=a*y+u*f+c*p-l*h,t[e+1]=c*y+u*h+l*f-a*p,t[e+2]=l*y+u*p+a*h-c*f,t[e+3]=u*y-a*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),p=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*y,this._y=l*p*f-h*u*y,this._z=l*u*y+h*p*f,this._w=l*u*f-h*p*y;break;case"YXZ":this._x=h*u*f+l*p*y,this._y=l*p*f-h*u*y,this._z=l*u*y-h*p*f,this._w=l*u*f+h*p*y;break;case"ZXY":this._x=h*u*f-l*p*y,this._y=l*p*f+h*u*y,this._z=l*u*y+h*p*f,this._w=l*u*f-h*p*y;break;case"ZYX":this._x=h*u*f-l*p*y,this._y=l*p*f+h*u*y,this._z=l*u*y-h*p*f,this._w=l*u*f+h*p*y;break;case"YZX":this._x=h*u*f+l*p*y,this._y=l*p*f+h*u*y,this._z=l*u*y-h*p*f,this._w=l*u*f-h*p*y;break;case"XZY":this._x=h*u*f-l*p*y,this._y=l*p*f-h*u*y,this._z=l*u*y+h*p*f,this._w=l*u*f+h*p*y;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new z,eu=new Ke,de=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],y=n[8],M=r[0],_=r[3],d=r[6],E=r[1],P=r[4],x=r[7],T=r[2],C=r[5],U=r[8];return s[0]=o*M+a*E+c*T,s[3]=o*_+a*P+c*C,s[6]=o*d+a*x+c*U,s[1]=l*M+u*E+f*T,s[4]=l*_+u*P+f*C,s[7]=l*d+u*x+f*U,s[2]=h*M+p*E+y*T,s[5]=h*_+p*P+y*C,s[8]=h*d+p*x+y*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*s,p=l*s-o*c,y=e*f+n*h+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=f*M,t[1]=(r*l-u*n)*M,t[2]=(a*n-r*o)*M,t[3]=h*M,t[4]=(u*e-r*c)*M,t[5]=(r*s-a*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ic=new de,nu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ke&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?Us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return mr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return mr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var Ie=Lp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Fs("canvas")),Lr.width=t.width,Lr.height=t.height;let r=Lr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rc(r[o].image)):s.push(rc(r[o]))}else s=rc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Np=0,sc=new z,Ln=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,r=Zn,s=Mn,o=er,a=Kn,c=On,l=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Mr(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=eh;Ln.DEFAULT_ANISOTROPY=1;var Qe=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],y=c[9],M=c[2],_=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(y-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(y+_)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(l+1)/2,x=(p+1)/2,T=(d+1)/2,C=(u+h)/4,U=(f+M)/4,v=(y+_)/4;return P>x&&P>T?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=C/n,s=U/n):x>T?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=C/r,s=v/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=U/s,r=v/s),this.set(n,r,s,e),this}let E=Math.sqrt((_-y)*(_-y)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(_-y)/E,this.y=(f-M)/E,this.z=(h-u)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:n.depth},s=new Ln(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ts(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends Ln{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,c,l,u,f,h,p,y,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,f,h,p,y,M,_)}set(t,e,n,r,s,o,a,c,l,u,f,h,p,y,M,_){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=y,d[11]=M,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Dr.setFromMatrixColumn(t,0).length(),s=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=o*u,p=o*f,y=a*u,M=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+y*l,e[5]=h-M*l,e[9]=-a*c,e[2]=M-h*l,e[6]=y+p*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,p=c*f,y=l*u,M=l*f;e[0]=h+M*a,e[4]=y*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-y,e[6]=M+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,p=c*f,y=l*u,M=l*f;e[0]=h-M*a,e[4]=-o*f,e[8]=y+p*a,e[1]=p+y*a,e[5]=o*u,e[9]=M-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,p=o*f,y=a*u,M=a*f;e[0]=c*u,e[4]=y*l-p,e[8]=h*l+M,e[1]=c*f,e[5]=M*l+h,e[9]=p*l-y,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,p=o*l,y=a*c,M=a*l;e[0]=c*u,e[4]=M-h*f,e[8]=y*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+y,e[10]=h-M*f}else if(t.order==="XZY"){let h=o*c,p=o*l,y=a*c,M=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+M,e[5]=o*u,e[9]=p*f-y,e[2]=y*f-p,e[6]=a*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Fp)}lookAt(t,e,n){let r=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Bi.crossVectors(n,Vn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Bi.crossVectors(n,Vn)),Bi.normalize(),Ao.crossVectors(Vn,Bi),r[0]=Bi.x,r[4]=Ao.x,r[8]=Vn.x,r[1]=Bi.y,r[5]=Ao.y,r[9]=Vn.y,r[2]=Bi.z,r[6]=Ao.z,r[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],y=n[2],M=n[6],_=n[10],d=n[14],E=n[3],P=n[7],x=n[11],T=n[15],C=r[0],U=r[4],v=r[8],A=r[12],k=r[1],q=r[5],H=r[9],Q=r[13],X=r[2],K=r[6],dt=r[10],et=r[14],j=r[3],ot=r[7],ft=r[11],St=r[15];return s[0]=o*C+a*k+c*X+l*j,s[4]=o*U+a*q+c*K+l*ot,s[8]=o*v+a*H+c*dt+l*ft,s[12]=o*A+a*Q+c*et+l*St,s[1]=u*C+f*k+h*X+p*j,s[5]=u*U+f*q+h*K+p*ot,s[9]=u*v+f*H+h*dt+p*ft,s[13]=u*A+f*Q+h*et+p*St,s[2]=y*C+M*k+_*X+d*j,s[6]=y*U+M*q+_*K+d*ot,s[10]=y*v+M*H+_*dt+d*ft,s[14]=y*A+M*Q+_*et+d*St,s[3]=E*C+P*k+x*X+T*j,s[7]=E*U+P*q+x*K+T*ot,s[11]=E*v+P*H+x*dt+T*ft,s[15]=E*A+P*Q+x*et+T*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],y=t[3],M=t[7],_=t[11],d=t[15],E=c*p-l*h,P=a*p-l*f,x=a*h-c*f,T=o*p-l*u,C=o*h-c*u,U=o*f-a*u;return e*(M*E-_*P+d*x)-n*(y*E-_*T+d*C)+r*(y*P-M*T+d*U)-s*(y*x-M*C+_*U)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],y=t[12],M=t[13],_=t[14],d=t[15],E=e*a-n*o,P=e*c-r*o,x=e*l-s*o,T=n*c-r*a,C=n*l-s*a,U=r*l-s*c,v=u*M-f*y,A=u*_-h*y,k=u*d-p*y,q=f*_-h*M,H=f*d-p*M,Q=h*d-p*_,X=E*Q-P*H+x*q+T*k-C*A+U*v;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return t[0]=(a*Q-c*H+l*q)*K,t[1]=(r*H-n*Q-s*q)*K,t[2]=(M*U-_*C+d*T)*K,t[3]=(h*C-f*U-p*T)*K,t[4]=(c*k-o*Q-l*A)*K,t[5]=(e*Q-r*k+s*A)*K,t[6]=(_*x-y*U-d*P)*K,t[7]=(u*U-h*x+p*P)*K,t[8]=(o*H-a*k+l*v)*K,t[9]=(n*k-e*H-s*v)*K,t[10]=(y*C-M*x+d*E)*K,t[11]=(f*x-u*C-p*E)*K,t[12]=(a*A-o*q-c*v)*K,t[13]=(e*q-n*A+r*v)*K,t[14]=(M*P-y*T-_*E)*K,t[15]=(u*T-f*P+h*E)*K,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,f=a+a,h=s*l,p=s*u,y=s*f,M=o*u,_=o*f,d=a*f,E=c*l,P=c*u,x=c*f,T=n.x,C=n.y,U=n.z;return r[0]=(1-(M+d))*T,r[1]=(p+x)*T,r[2]=(y-P)*T,r[3]=0,r[4]=(p-x)*C,r[5]=(1-(h+d))*C,r[6]=(_+E)*C,r[7]=0,r[8]=(y+P)*U,r[9]=(_-E)*U,r[10]=(1-(h+M))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(r[0],r[1],r[2]).length(),a=Dr.set(r[4],r[5],r[6]).length(),c=Dr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Qn.copy(this);let l=1/o,u=1/a,f=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=ni,c=!1){let l=this.elements,u=2*s/(e-t),f=2*s/(n-r),h=(e+t)/(e-t),p=(n+r)/(n-r),y,M;if(c)y=s/(o-s),M=o*s/(o-s);else if(a===ni)y=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Kr)y=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=ni,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-r),h=-(e+t)/(e-t),p=-(n+r)/(n-r),y,M;if(c)y=1/(o-s),M=o/(o-s);else if(a===ni)y=-2/(o-s),M=-(o+s)/(o-s);else if(a===Kr)y=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=y,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new z,Qn=new Ve,Up=new z(0,0,0),Fp=new z(1,1,1),Bi=new z,Ao=new z,Vn=new z,ru=new Ve,su=new Ke,$n=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,ou=new z,Nr=new Ke,Si=new Ve,Co=new z,ws=new z,Bp=new z,zp=new Ke,au=new z(1,0,0),lu=new z(0,1,0),cu=new z(0,0,1),hu={type:"added"},kp={type:"removed"},Ur={type:"childadded",child:null},oc={type:"childremoved",child:null},an=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new $n,n=new Ke,r=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new de}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ws,Co,this.up):Si.lookAt(Co,ws,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(Si),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),y=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),y.length>0&&(n.nodes=y)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new z(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let _=e.getJointPose(M,n),d=this._getHandJoint(l,M);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,y=.005;l.inputState.pinching&&h>p+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ie.workingColorSpace){if(t=uh(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ac(o,s,t+1/3),this.g=ac(o,s,t),this.b=ac(o,s,t-1/3)}return Ie.colorSpaceToWorking(this,r),this}setStyle(t,e=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Ie.workingToColorSpace(wn.copy(this),t),Math.round(Te(wn.r*255,0,255))*65536+Math.round(Te(wn.g*255,0,255))*256+Math.round(Te(wn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(wn.copy(this),e);let n=wn.r,r=wn.g,s=wn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Tn){Ie.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,r=wn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ro);let n=Ps(zi.h,Ro.h,e),r=Ps(zi.s,Ro.s,e),s=Ps(zi.l,Ro.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Se;Se.NAMES=Sf;var fa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new z,Mi=new z,lc=new z,bi=new z,Fr=new z,Or=new z,uu=new z,cc=new z,hc=new z,uc=new z,fc=new Qe,dc=new Qe,pc=new Qe,Ai=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ti.subVectors(t,e),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ti.subVectors(r,e),Mi.subVectors(n,e),lc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Mi),c=ti.dot(lc),l=Mi.dot(Mi),u=Mi.dot(lc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,y=(o*u-a*c)*h;return s.set(1-p-y,y,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return fc.setScalar(0),dc.setScalar(0),pc.setScalar(0),fc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,n),pc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(fc,s.x),o.addScaledVector(dc,s.y),o.addScaledVector(pc,s.z),o}static isFrontFacing(t,e,n,r){return ti.subVectors(n,e),Mi.subVectors(t,e),ti.cross(Mi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ti.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Fr.subVectors(r,n),Or.subVectors(s,n),cc.subVectors(t,n);let c=Fr.dot(cc),l=Or.dot(cc);if(c<=0&&l<=0)return e.copy(n);hc.subVectors(t,r);let u=Fr.dot(hc),f=Or.dot(hc);if(u>=0&&f<=u)return e.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Fr,o);uc.subVectors(t,s);let p=Fr.dot(uc),y=Or.dot(uc);if(y>=0&&p<=y)return e.copy(s);let M=p*l-c*y;if(M<=0&&l>=0&&y<=0)return a=l/(l-y),e.copy(n).addScaledVector(Or,a);let _=u*y-p*f;if(_<=0&&f-u>=0&&p-y>=0)return uu.subVectors(s,r),a=(f-u)/(f-u+(p-y)),e.copy(r).addScaledVector(uu,a);let d=1/(_+M+h);return o=M*d,a=h*d,e.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),Io.subVectors(this.max,Ts),Br.subVectors(t.a,Ts),zr.subVectors(t.b,Ts),kr.subVectors(t.c,Ts),ki.subVectors(zr,Br),Vi.subVectors(kr,zr),ur.subVectors(Br,kr);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-ur.z,ur.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,ur.z,0,-ur.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-ur.y,ur.x,0];return!mc(e,Br,zr,kr,Io)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,Br,zr,kr,Io))?!1:(Lo.crossVectors(ki,Vi),e=[Lo.x,Lo.y,Lo.z],mc(e,Br,zr,kr,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new z,new z,new z,new z,new z,new z,new z,new z],ei=new z,Po=new Ri,Br=new z,zr=new z,kr=new z,ki=new z,Vi=new z,ur=new z,Ts=new z,Io=new z,Lo=new z,fr=new z;function mc(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fr.fromArray(i,s);let a=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),c=t.dot(fr),l=e.dot(fr),u=n.dot(fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var fn=new z,Do=new Ct,Gp=0,En=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),r=Pn(r,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Bs=class extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zs=class extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Ri,Es=new z,gc=new z,gr=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Es,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(gc)),this.expandByPoint(Es.copy(t.center).sub(gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wp=0,qn=new Ve,_c=new an,Vr=new z,Gn=new Ri,As=new Ri,yn=new z,je=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?zs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new de().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Gn.min,As.min),Gn.expandByPoint(yn),yn.addVectors(Gn.max,As.max),Gn.expandByPoint(yn)):(Gn.expandByPoint(As.min),Gn.expandByPoint(As.max))}Gn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)yn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(yn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(t,l),yn.add(Vr)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let v=0;v<n.count;v++)a[v]=new z,c[v]=new z;let l=new z,u=new z,f=new z,h=new Ct,p=new Ct,y=new Ct,M=new z,_=new z;function d(v,A,k){l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,k),h.fromBufferAttribute(s,v),p.fromBufferAttribute(s,A),y.fromBufferAttribute(s,k),u.sub(l),f.sub(l),p.sub(h),y.sub(h);let q=1/(p.x*y.y-y.x*p.y);isFinite(q)&&(M.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(q),_.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(q),a[v].add(M),a[A].add(M),a[k].add(M),c[v].add(_),c[A].add(_),c[k].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let v=0,A=E.length;v<A;++v){let k=E[v],q=k.start,H=k.count;for(let Q=q,X=q+H;Q<X;Q+=3)d(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let P=new z,x=new z,T=new z,C=new z;function U(v){T.fromBufferAttribute(r,v),C.copy(T);let A=a[v];P.copy(A),P.sub(T.multiplyScalar(T.dot(A))).normalize(),x.crossVectors(C,A);let q=x.dot(c[v])<0?-1:1;o.setXYZW(v,P.x,P.y,P.z,q)}for(let v=0,A=E.length;v<A;++v){let k=E[v],q=k.start,H=k.count;for(let Q=q,X=q+H;Q<X;Q+=3)U(t.getX(Q+0)),U(t.getX(Q+1)),U(t.getX(Q+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(t)for(let h=0,p=t.count;h<p;h+=3){let y=t.getX(h+0),M=t.getX(h+1),_=t.getX(h+2);r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,M),o.fromBufferAttribute(e,_),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,_),a.add(u),c.add(u),l.add(u),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,y=0;for(let M=0,_=c.length;M<_;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*u;for(let d=0;d<u;d++)h[y++]=l[p++]}return new En(h,u,f)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new z,Xp=new z,Yp=new de,Un=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=yc.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(yc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),r=this.coplanarPoint(yc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,Pi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=ps,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=Yc,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new z,xc=new z,No=new z,Uo=new z,Wi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){xc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(xc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Uo.dot(this.direction),c=-Uo.dot(No),l=Uo.lengthSq(),u=Math.abs(1-o*o),f,h,p,y;if(u>0)if(f=o*c-a,h=o*a-c,y=s*u,f>=0)if(h>=-y)if(h<=y){let M=1/u;f*=M,h*=M,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-y?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=y?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xc).addScaledVector(No,h),p}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),r=Ti.dot(Ti)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,p=t.z-o.z,y=e.x-o.x,M=e.y-o.y,_=e.z-o.z,d=n.x-o.x,E=n.y-o.y,P=n.z-o.z,x=Math.abs(c),T=Math.abs(l),C=Math.abs(u),U,v,A,k,q,H,Q,X,K,dt,et,j;if(x>=T&&x>=C?(A=c,H=f,K=y,j=d,c>=0?(U=l,v=u,k=h,q=p,Q=M,X=_,dt=E,et=P):(U=u,v=l,k=p,q=h,Q=_,X=M,dt=P,et=E)):T>=C?(A=l,H=h,K=M,j=E,l>=0?(U=u,v=c,k=p,q=f,Q=_,X=y,dt=P,et=d):(U=c,v=u,k=f,q=p,Q=y,X=_,dt=d,et=P)):(A=u,H=p,K=_,j=P,u>=0?(U=c,v=l,k=f,q=h,Q=y,X=M,dt=d,et=E):(U=l,v=c,k=h,q=f,Q=M,X=y,dt=E,et=d)),A===0)return null;let ot=U/A,ft=v/A,St=1/A,Kt=k-ot*H,Xt=q-ft*H,me=Q-ot*K,ye=X-ft*K,be=dt-ot*j,G=et-ft*j,O=be*ye-G*me,F=Kt*G-Xt*be,D=me*Xt-ye*Kt;if(r){if(O<0||F<0||D<0)return null}else if((O<0||F<0||D<0)&&(O>0||F>0||D>0))return null;let Y=O+F+D;if(Y===0)return null;let gt=St*(O*H+F*K+D*j);return(Y>0?gt<0:gt>0)?null:this.at(gt/Y,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new Ve,dr=new Wi,Fo=new gr,du=new z,Oo=new z,Bo=new z,zo=new z,vc=new z,ko=new z,pu=new z,Vo=new z,Jt=class extends an{constructor(t=new je,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(vc.fromBufferAttribute(f,t),o?ko.addScaledVector(vc,u):ko.addScaledVector(vc.sub(e),u))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),dr.copy(t.ray).recast(t.near),!(Fo.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Fo,du)===null||dr.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(s).invert(),dr.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,M=h.length;y<M;y++){let _=h[y],d=o[_.materialIndex],E=Math.max(_.start,p.start),P=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let x=E,T=P;x<T;x+=3){let C=a.getX(x),U=a.getX(x+1),v=a.getX(x+2);r=Go(this,d,t,n,l,u,f,C,U,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let y=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let _=y,d=M;_<d;_+=3){let E=a.getX(_),P=a.getX(_+1),x=a.getX(_+2);r=Go(this,o,t,n,l,u,f,E,P,x),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,M=h.length;y<M;y++){let _=h[y],d=o[_.materialIndex],E=Math.max(_.start,p.start),P=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let x=E,T=P;x<T;x+=3){let C=x,U=x+1,v=x+2;r=Go(this,d,t,n,l,u,f,C,U,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let y=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let _=y,d=M;_<d;_+=3){let E=_,P=_+1,x=_+2;r=Go(this,o,t,n,l,u,f,E,P,x),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function Zp(i,t,e,n,r,s,o,a){let c;if(t.side===Dn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Qi,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:i}}function Go(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,Bo),i.getVertexPosition(l,zo);let u=Zp(i,t,e,n,Oo,Bo,zo,pu);if(u){let f=new z;Ai.getBarycoord(pu,Oo,Bo,zo,f),r&&(u.uv=Ai.getInterpolatedAttribute(r,a,c,l,f,new Ct)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,a,c,l,f,new Ct)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new z,materialIndex:0};Ai.getNormal(Oo,Bo,zo,h.normal),u.face=h,u.barycoord=f}return u}var da=class extends Ln{constructor(t=null,e=1,n=1,r,s,o,a,c,l=xn,u=xn,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=new gr,$p=new Ct(.5,.5),Ho=new z,is=class{constructor(t=new Un,e=new Un,n=new Un,r=new Un,s=new Un,o=new Un){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],y=s[8],M=s[9],_=s[10],d=s[11],E=s[12],P=s[13],x=s[14],T=s[15];if(r[0].setComponents(l-o,p-u,d-y,T-E).normalize(),r[1].setComponents(l+o,p+u,d+y,T+E).normalize(),r[2].setComponents(l+a,p+f,d+M,T+P).normalize(),r[3].setComponents(l-a,p-f,d-M,T-P).normalize(),n)r[4].setComponents(c,h,_,x).normalize(),r[5].setComponents(l-c,p-h,d-_,T-x).normalize();else if(r[4].setComponents(l-c,p-h,d-_,T-x).normalize(),e===ni)r[5].setComponents(l+c,p+h,d+_,T+x).normalize();else if(e===Kr)r[5].setComponents(c,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=$p.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ho.x=r.normal.x>0?t.max.x:t.min.x,Ho.y=r.normal.y>0?t.max.y:t.min.y,Ho.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ii=class extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pa=new z,ma=new z,mu=new Ve,Cs=new Wi,Wo=new gr,Sc=new z,gu=new z,Hn=class extends an{constructor(t=new je,e=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)pa.fromBufferAttribute(e,r-1),ma.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Ce(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;mu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(mu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let M=p,_=y-1;M<_;M+=l){let d=u.getX(M),E=u.getX(M+1),P=Xo(this,t,Cs,c,d,E,M);P&&e.push(P)}if(this.isLineLoop){let M=u.getX(y-1),_=u.getX(p),d=Xo(this,t,Cs,c,M,_,y-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let M=p,_=y-1;M<_;M+=l){let d=Xo(this,t,Cs,c,M,M+1,M);d&&e.push(d)}if(this.isLineLoop){let M=Xo(this,t,Cs,c,y-1,p,y-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xo(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(pa.fromBufferAttribute(a,r),ma.fromBufferAttribute(a,s),e.distanceSqToSegment(pa,ma,Sc,gu)>n)return;Sc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sc);if(!(l<t.near||l>t.far))return{distance:l,point:gu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _u=new z,yu=new z,rs=class extends Hn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)_u.fromBufferAttribute(e,r),yu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_u.distanceTo(yu);t.setAttribute("lineDistance",new Ce(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ks=class extends Ln{constructor(t=[],e=tr,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ss=class extends Ln{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Ln{constructor(t,e,n=oi,r,s,o,a=xn,c=xn,l,u=ui,f=1){if(u!==ui&&u!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends Xi{constructor(t,e=oi,n=tr,r,s,o=xn,a=xn,c,l=ui){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vs=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends je{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,p=0;y("z","y","x",-1,-1,n,e,t,o,s,0),y("z","y","x",1,-1,n,e,-t,o,s,1),y("x","z","y",1,1,t,n,e,r,o,2),y("x","z","y",1,-1,t,n,-e,r,o,3),y("x","y","z",1,-1,t,e,n,r,s,4),y("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function y(M,_,d,E,P,x,T,C,U,v,A){let k=x/U,q=T/v,H=x/2,Q=T/2,X=C/2,K=U+1,dt=v+1,et=0,j=0,ot=new z;for(let ft=0;ft<dt;ft++){let St=ft*q-Q;for(let Kt=0;Kt<K;Kt++){let Xt=Kt*k-H;ot[M]=Xt*E,ot[_]=St*P,ot[d]=X,l.push(ot.x,ot.y,ot.z),ot[M]=0,ot[_]=0,ot[d]=C>0?1:-1,u.push(ot.x,ot.y,ot.z),f.push(Kt/U),f.push(1-ft/v),et+=1}}for(let ft=0;ft<v;ft++)for(let St=0;St<U;St++){let Kt=h+St+K*ft,Xt=h+St+K*(ft+1),me=h+(St+1)+K*(ft+1),ye=h+(St+1)+K*ft;c.push(Kt,Xt,ye),c.push(Xt,me,ye),j+=6}a.addGroup(p,j,A),p+=j,h+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class i extends je{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],y=0,M=[],_=n/2,d=0;E(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(p,2));function E(){let x=new z,T=new z,C=0,U=(e-t)/n;for(let v=0;v<=s;v++){let A=[],k=v/s,q=k*(e-t)+t;for(let H=0;H<=r;H++){let Q=H/r,X=Q*c+a,K=Math.sin(X),dt=Math.cos(X);T.x=q*K,T.y=-k*n+_,T.z=q*dt,f.push(T.x,T.y,T.z),x.set(K,U,dt).normalize(),h.push(x.x,x.y,x.z),p.push(Q,1-k),A.push(y++)}M.push(A)}for(let v=0;v<r;v++)for(let A=0;A<s;A++){let k=M[A][v],q=M[A+1][v],H=M[A+1][v+1],Q=M[A][v+1];(t>0||A!==0)&&(u.push(k,q,Q),C+=3),(e>0||A!==s-1)&&(u.push(q,H,Q),C+=3)}l.addGroup(d,C,0),d+=C}function P(x){let T=y,C=new Ct,U=new z,v=0,A=x===!0?t:e,k=x===!0?1:-1;for(let H=1;H<=r;H++)f.push(0,_*k,0),h.push(0,k,0),p.push(.5,.5),y++;let q=y;for(let H=0;H<=r;H++){let X=H/r*c+a,K=Math.cos(X),dt=Math.sin(X);U.x=A*dt,U.y=_*k,U.z=A*K,f.push(U.x,U.y,U.z),h.push(0,k,0),C.x=K*.5+.5,C.y=dt*.5*k+.5,p.push(C.x,C.y),y++}for(let H=0;H<r;H++){let Q=T+H,X=q+H;x===!0?u.push(X,X+1,Q):u.push(X+1,X,Q),v+=3}l.addGroup(d,v,x===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _a=class i extends je{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let P=new z,x=new z,T=new z;for(let C=0;C<e.length;C+=3)p(e[C+0],P),p(e[C+1],x),p(e[C+2],T),c(P,x,T,E)}function c(E,P,x,T){let C=T+1,U=[];for(let v=0;v<=C;v++){U[v]=[];let A=E.clone().lerp(x,v/C),k=P.clone().lerp(x,v/C),q=C-v;for(let H=0;H<=q;H++)H===0&&v===C?U[v][H]=A:U[v][H]=A.clone().lerp(k,H/q)}for(let v=0;v<C;v++)for(let A=0;A<2*(C-v)-1;A++){let k=Math.floor(A/2);A%2===0?(h(U[v][k+1]),h(U[v+1][k]),h(U[v][k])):(h(U[v][k+1]),h(U[v+1][k+1]),h(U[v+1][k]))}}function l(E){let P=new z;for(let x=0;x<s.length;x+=3)P.x=s[x+0],P.y=s[x+1],P.z=s[x+2],P.normalize().multiplyScalar(E),s[x+0]=P.x,s[x+1]=P.y,s[x+2]=P.z}function u(){let E=new z;for(let P=0;P<s.length;P+=3){E.x=s[P+0],E.y=s[P+1],E.z=s[P+2];let x=_(E)/2/Math.PI+.5,T=d(E)/Math.PI+.5;o.push(x,1-T)}y(),f()}function f(){for(let E=0;E<o.length;E+=6){let P=o[E+0],x=o[E+2],T=o[E+4],C=Math.max(P,x,T),U=Math.min(P,x,T);C>.9&&U<.1&&(P<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),T<.2&&(o[E+4]+=1))}}function h(E){s.push(E.x,E.y,E.z)}function p(E,P){let x=E*3;P.x=t[x+0],P.y=t[x+1],P.z=t[x+2]}function y(){let E=new z,P=new z,x=new z,T=new z,C=new Ct,U=new Ct,v=new Ct;for(let A=0,k=0;A<s.length;A+=9,k+=6){E.set(s[A+0],s[A+1],s[A+2]),P.set(s[A+3],s[A+4],s[A+5]),x.set(s[A+6],s[A+7],s[A+8]),C.set(o[k+0],o[k+1]),U.set(o[k+2],o[k+3]),v.set(o[k+4],o[k+5]),T.copy(E).add(P).add(x).divideScalar(3);let q=_(T);M(C,k+0,E,q),M(U,k+2,P,q),M(v,k+4,x,q)}}function M(E,P,x,T){T<0&&E.x===1&&(o[P]=E.x-1),x.x===0&&x.z===0&&(o[P]=T/2/Math.PI+.5)}function _(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yo=new z,qo=new z,Mc=new z,Zo=new Ai,ya=class extends je{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Yr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),h={},p=[];for(let y=0;y<c;y+=3){o?(l[0]=o.getX(y),l[1]=o.getX(y+1),l[2]=o.getX(y+2)):(l[0]=y,l[1]=y+1,l[2]=y+2);let{a:M,b:_,c:d}=Zo;if(M.fromBufferAttribute(a,l[0]),_.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Zo.getNormal(Mc),f[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,f[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let P=(E+1)%3,x=f[E],T=f[P],C=Zo[u[E]],U=Zo[u[P]],v=`${x}_${T}`,A=`${T}_${x}`;A in h&&h[A]?(Mc.dot(h[A].normal)<=s&&(p.push(C.x,C.y,C.z),p.push(U.x,U.y,U.z)),h[A]=null):v in h||(h[v]={index0:l[E],index1:l[P],normal:Mc.clone()})}}for(let y in h)if(h[y]){let{index0:M,index1:_}=h[y];Yo.fromBufferAttribute(a,M),qo.fromBufferAttribute(a,_),p.push(Yo.x,Yo.y,Yo.z),p.push(qo.x,qo.y,qo.z)}this.setAttribute("position",new Ce(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ct:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,r=[],s=[],o=[],a=new z,c=new Ve;for(let p=0;p<=t;p++){let y=p/t;r[p]=this.getTangentAt(y,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Te(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,y))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Te(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let y=1;y<=t;y++)s[y].applyMatrix4(c.makeRotationAxis(r[y],p*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},os=class extends Wn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xa=class extends os{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var xu=new z,vu=new z,bc=new fh,wc=new fh,Tc=new fh,va=class extends Wn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new z){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(vu.subVectors(r[0],r[1]).add(r[0]),l=vu);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(xu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(l.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),y<1e-4&&(y=M),_<1e-4&&(_=M),bc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,y,M,_),wc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,y,M,_),Tc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,y,M,_)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),wc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Tc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(bc.calc(c),wc.calc(c),Tc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Jp(i,t){let e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function jp(i,t){return i*i*t}function Is(i,t,e,n){return Jp(i,t)+Kp(i,e)+jp(i,n)}function Qp(i,t){let e=1-i;return e*e*e*t}function tm(i,t){let e=1-i;return 3*e*e*i*t}function em(i,t){return 3*(1-i)*i*i*t}function nm(i,t){return i*i*i*t}function Ls(i,t,e,n,r){return Qp(i,t)+tm(i,e)+em(i,n)+nm(i,r)}var Gs=class extends Wn{constructor(t=new Ct,e=new Ct,n=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,r.x,s.x,o.x,a.x),Ls(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends Wn{constructor(t=new z,e=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new z){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,r.x,s.x,o.x,a.x),Ls(t,r.y,s.y,o.y,a.y),Ls(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hs=class extends Wn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Wn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ws=class extends Wn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Is(t,r.x,s.x,o.x),Is(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Wn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Is(t,r.x,s.x,o.x),Is(t,r.y,s.y,o.y),Is(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Su(a,c.x,l.x,u.x,f.x),Su(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:va,CubicBezierCurve:Gs,CubicBezierCurve3:Sa,EllipseCurve:os,LineCurve:Hs,LineCurve3:Ma,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:ba,SplineCurve:Xs}),wa=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Mu[r.type]().fromJSON(r))}return this}},fi=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hs(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Ws(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Gs(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r),new Ct(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new os(t,e,n,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ta=class extends fi{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new fi().fromJSON(r))}return this}};function im(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Mf(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=lm(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,f=c;for(let h=e;h<r;h+=e){let p=i[h],y=i[h+1];p<a&&(a=p),y<c&&(c=y),p>u&&(u=p),y>f&&(f=y)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ys(s,o,e,a,c,l,0),o}function Mf(i,t,e,n,r){let s;if(r===xm(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=bu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=bu(o/n|0,i[o],i[o+1],s);return s&&as(s,s.next)&&(Zs(s),s=s.next),s}function _r(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(as(e,e.next)||rn(e.prev,e,e.next)===0)){if(Zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,r,s,o){if(!i)return;!o&&s&&dm(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?sm(i,n,r,s):rm(i)){t.push(c.i,i.i,l.i),Zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=om(_r(i),t),Ys(i,t,e,n,r,s,2)):o===2&&am(i,t,e,n,r,s):Ys(_r(i),t,e,n,r,s,1);break}}}function rm(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),p=Math.max(a,c,l),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=h&&y.y>=f&&y.y<=p&&Rs(r,a,s,c,o,l,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function sm(i,t,e,n){let r=i.prev,s=i,o=i.next;if(rn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,c,l),y=Math.min(u,f,h),M=Math.max(a,c,l),_=Math.max(u,f,h),d=Lc(p,y,t,e,n),E=Lc(M,_,t,e,n),P=i.prevZ,x=i.nextZ;for(;P&&P.z>=d&&x&&x.z<=E;){if(P.x>=p&&P.x<=M&&P.y>=y&&P.y<=_&&P!==r&&P!==o&&Rs(a,u,c,f,l,h,P.x,P.y)&&rn(P.prev,P,P.next)>=0||(P=P.prevZ,x.x>=p&&x.x<=M&&x.y>=y&&x.y<=_&&x!==r&&x!==o&&Rs(a,u,c,f,l,h,x.x,x.y)&&rn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;P&&P.z>=d;){if(P.x>=p&&P.x<=M&&P.y>=y&&P.y<=_&&P!==r&&P!==o&&Rs(a,u,c,f,l,h,P.x,P.y)&&rn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=M&&x.y>=y&&x.y<=_&&x!==r&&x!==o&&Rs(a,u,c,f,l,h,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function om(i,t){let e=i;do{let n=e.prev,r=e.next.next;!as(n,r)&&wf(n,e,e.next,r)&&qs(n,r)&&qs(r,n)&&(t.push(n.i,e.i,r.i),Zs(e),Zs(e.next),e=i=r),e=e.next}while(e!==i);return _r(e)}function am(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gm(o,a)){let c=Tf(o,a);o=_r(o,o.next),c=_r(c,c.next),Ys(o,t,e,n,r,s,0),Ys(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function lm(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Mf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(mm(l))}r.sort(cm);for(let s=0;s<r.length;s++)e=hm(r[s],e);return e}function cm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function hm(i,t){let e=um(i,t);if(!e)return t;let n=Tf(e,i);return _r(n,n.next),_r(e,e.next)}function um(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(as(i,e))return e;do{if(as(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&bf(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let f=Math.abs(r-e.y)/(n-e.x);qs(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&fm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function fm(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function dm(i,t,e,n){let r=i;do r.z===0&&(r.z=Lc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,pm(r)}function pm(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Rs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,r,s,o,a)}function gm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_m(i,t)&&(qs(i,t)&&qs(t,i)&&ym(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||as(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){let r=Jo(rn(i,t,e)),s=Jo(rn(i,t,n)),o=Jo(rn(e,n,i)),a=Jo(rn(e,n,t));return!!(r!==s&&o!==a||r===0&&$o(i,e,t)||s===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function _m(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function ym(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tf(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function bu(i,t,e,n){let r=Dc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Nc=class{static triangulate(t,e,n=2){return im(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];wu(t),Tu(n,t);let o=t.length;e.forEach(wu);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Tu(n,e[c]);let a=Nc.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yi=class i extends _a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qi=class i extends je{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=t/a,h=e/c,p=[],y=[],M=[],_=[];for(let d=0;d<u;d++){let E=d*h-o;for(let P=0;P<l;P++){let x=P*f-s;y.push(x,-E,0),M.push(0,0,1),_.push(P/a),_.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let P=E+l*d,x=E+l*(d+1),T=E+1+l*(d+1),C=E+1+l*d;p.push(P,x,C),p.push(x,T,C)}this.setIndex(p),this.setAttribute("position",new Ce(y,3)),this.setAttribute("normal",new Ce(M,3)),this.setAttribute("uv",new Ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $s=class i extends je{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,h=new z,p=[],y=[],M=[],_=[];for(let d=0;d<=n;d++){let E=[],P=d/n,x=o+P*a,T=t*Math.cos(x),C=Math.sqrt(t*t-T*T),U=0;d===0&&o===0?U=.5/e:d===n&&c===Math.PI&&(U=-.5/e);for(let v=0;v<=e;v++){let A=v/e,k=r+A*s;f.x=-C*Math.cos(k),f.y=T,f.z=C*Math.sin(k),y.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),_.push(A+U,1-P),E.push(l++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let P=u[d][E+1],x=u[d][E],T=u[d+1][E],C=u[d+1][E+1];(d!==0||o>0)&&p.push(P,x,C),(d!==n-1||c<Math.PI)&&p.push(x,T,C)}this.setIndex(p),this.setAttribute("position",new Ce(y,3)),this.setAttribute("normal",new Ce(M,3)),this.setAttribute("uv",new Ce(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Li=class i extends je{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],u=[],f=[],h=new z,p=new z,y=new z;for(let M=0;M<=n;M++){let _=o+M/n*a;for(let d=0;d<=r;d++){let E=d/r*s;p.x=(t+e*Math.cos(_))*Math.cos(E),p.y=(t+e*Math.cos(_))*Math.sin(E),p.z=e*Math.sin(_),l.push(p.x,p.y,p.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),y.subVectors(p,h).normalize(),u.push(y.x,y.y,y.z),f.push(d/r),f.push(M/n)}}for(let M=1;M<=n;M++)for(let _=1;_<=r;_++){let d=(r+1)*M+_-1,E=(r+1)*(M-1)+_-1,P=(r+1)*(M-1)+_,x=(r+1)*M+_;c.push(d,E,x),c.push(E,P,x)}this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Eu(r))r.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Eu(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let r in n)t[r]=n[r]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Ef={clone:br,merge:Cn},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new de().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Aa=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ca=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Zi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:s=t,a=2*e-n;break;case Ic:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pc:o=t,c=2*n-e;break;case Ic:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,y=(n-e)/(r-e),M=y*y,_=M*y,d=-h*_+2*h*M-h*y,E=(1+h)*_+(-1.5-2*h)*M+(-.5+h)*y+1,P=(-1-p)*_+(1.5+p)*M+.5*y,x=p*_-p*M;for(let T=0;T!==a;++T)s[T]=d*o[u+T]+E*o[l+T]+P*o[c+T]+x*o[f+T];return s}},Ia=class extends Zi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(r-e),f=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*f+o[c+h]*u;return s}},La=class extends Zi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends Zi{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let y=(n-e)/(r-e),M=1-y;for(let _=0;_!==a;++_)s[_]=o[l+_]*M+o[c+_]*y;return s}let h=a*2,p=t-1;for(let y=0;y!==a;++y){let M=o[l+y],_=o[c+y],d=p*h+y*2,E=f[d],P=f[d+1],x=t*h+y*2,T=u[x],C=u[x+1],U=wm(n,e,E,T,r);s[y]=Af(U,M,P,C,_)}return s}};function Af(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function bm(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function wm(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Af(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=bm(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Yn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ec(t.settings)&&(n.settings={inTangents:Gr(t.settings.inTangents,Array),outTangents:Gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ec(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){_e("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){_e("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&mp(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){_e("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Qo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*n,h=f-n,p=f+n;for(let y=0;y!==n;++y){let M=e[f+y];if(M!==e[h+y]||M!==e[p+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ec(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=la;var $i=class extends Yn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ds;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Yn{constructor(t,e,n,r){super(t,e,n,r)}};Na.prototype.ValueTypeName="color";var Ua=class extends Yn{constructor(t,e,n,r){super(t,e,n,r)}};Ua.prototype.ValueTypeName="number";var Fa=class extends Zi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ke.slerpFlat(s,0,o,l-a,o,l,c);return s}},Js=class extends Yn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ds;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Yn{constructor(t,e,n,r){super(t,e,n,r)}};Oa.prototype.ValueTypeName="vector";var Uc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ba=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],y=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Ba,yr=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Fc=class extends Error{constructor(t,e){super(t),this.response=e}},Ks=class extends yr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Uc.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(Ei[t]!==void 0){Ei[t].push({onLoad:e,onProgress:n,onError:r});return}Ei[t]=[],Ei[t].push({onLoad:e,onProgress:n,onError:r});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ei[t],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,y=p!==0,M=0,_=new ReadableStream({start(d){E();function E(){f.read().then(({done:P,value:x})=>{if(P)d.close();else{M+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:y,loaded:M,total:p});for(let C=0,U=u.length;C<U;C++){let v=u[C];v.onProgress&&v.onProgress(T)}d.enqueue(x),E()}},P=>{d.error(P)})}}});return new Response(_)}else throw new Fc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(y=>p.decode(y))}}}).then(l=>{Uc.add(`file:${t}`,l);let u=Ei[t];delete Ei[t];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=Ei[t];if(u===void 0)throw this.manager.itemError(t),l;delete Ei[t];for(let f=0,h=u.length;f<h;f++){let p=u[f];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},za=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new Ve,Ru=new z,Pu=new z,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new z,jo=new Ke,hi=new z,Qs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,jo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ko,jo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new z,Iu=new Ct,Lu=new Ct,In=class extends Qs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cs=class extends Qs{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oc=class extends ka{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hr=-90,Wr=1,Ga=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(Hr,Wr,t,e);r.layers=this.layers,this.add(r);let s=new In(Hr,Wr,t,e);s.layers=this.layers,this.add(s);let o=new In(Hr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new In(Hr,Wr,t,e);a.layers=this.layers,this.add(a);let c=new In(Hr,Wr,t,e);c.layers=this.layers,this.add(c);let l=new In(Hr,Wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ha=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ph="\\[\\]\\.:\\/",Tm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Em="[^"+ph.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",mh),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Im=new RegExp("^"+Am+Cm+Rm+Pm+"$"),Lm=["material","materials","bones","map"],Bc=class{constructor(t,e,n){let r=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Bc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var Du=new Ve,hs=class{constructor(t,e,n=0,r=1/0){this.ray=new Wi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(t,e=!0,n=[]){return zc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)zc(t[r],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function zc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)zc(s[o],t,e,!0)}}var us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kc=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}},Uu=new Ct,fs=class{constructor(t=new Ct(1/0,1/0),e=new Ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Uu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Uu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Wa=class extends rs{constructor(t=10,e=10,n=4473924,r=8947848){n=new Se(n),r=new Se(r);let s=e/2,o=t/e,a=t/2,c=[],l=[];for(let h=0,p=0,y=-a;h<=e;h++,y+=o){c.push(-a,0,y,a,0,y),c.push(y,0,-a,y,0,a);let M=h===s?n:r;M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3}let u=new je;u.setAttribute("position",new Ce(c,3)),u.setAttribute("color",new Ce(l,3));let f=new Ii({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Xa=class extends rs{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new je;s.setIndex(new En(n,1)),s.setAttribute("position",new Ce(r,3)),super(s,new Ii({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ri=class{constructor(){this.type="ShapePath",this.color=new Se,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new fi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,r){return this.currentPath.quadraticCurveTo(t,e,n,r),this}bezierCurveTo(t,e,n,r,s,o){return this.currentPath.bezierCurveTo(t,e,n,r,s,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(c,l){let u=!1,f=l.length;for(let h=0,p=f-1;h<f;p=h++){let y=l[h],M=l[p];y.y>c.y!=M.y>c.y&&c.x<(M.x-y.x)*(c.y-y.y)/(M.y-y.y)+y.x&&(u=!u)}return u}function e(c,l){let u=l.getCenter(new Ct);if(t(u,c))return u;let f=u.y,h=[],p=c.length;for(let y=0;y<p;y++){let M=c[y],_=c[(y+1)%p];if(M.y>f!=_.y>f){let d=M.x+(f-M.y)*(_.x-M.x)/(_.y-M.y);h.push(d)}}return h.length>1&&(h.sort((y,M)=>y-M),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(pe('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let r=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),s=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let u=ls.area(l);if(u===0)continue;let f=new fs;for(let h=0;h<l.length;h++)f.expandByPoint(l[h]);s.push({subPath:c,points:l,boundingBox:f,interiorPoint:e(l,f),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}s.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<s.length;c++){let l=s[c],u=0;for(let f=c-1;f>=0;f--){let h=s[f];if(h.boundingBox.containsBox(l.boundingBox)&&t(l.interiorPoint,h.points)){l.container=h.exclude?h.container:h,u=h.winding,l.winding+=u;break}}r(l.winding)===r(u)&&(l.exclude=!0)}for(let c of s)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let c of s){if(c.exclude||c.role!=="outer")continue;let l=new Ta;l.curves=c.subPath.curves,o.push(l),a.set(c,l)}for(let c of s){if(c.exclude||c.role!=="hole")continue;let l=a.get(c.container);if(!l)continue;let u=new fi;u.curves=c.subPath.curves,l.holes.push(u)}return o}},xr=class extends ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gh(i,t,e,n){let r=Dm(n);switch(e){case oh:return i*t;case lh:return i*t/r.components*r.byteLength;case ja:return i*t/r.components*r.byteLength;case ir:return i*t*2/r.components*r.byteLength;case Qa:return i*t*2/r.components*r.byteLength;case ah:return i*t*3/r.components*r.byteLength;case Kn:return i*t*4/r.components*r.byteLength;case tl:return i*t*4/r.components*r.byteLength;case io:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case sl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case ao:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case On:case nh:return{byteLength:1,components:1};case ms:case ih:case li:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case oi:case $a:case ai:return{byteLength:4,components:1};case rh:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Jf(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Vm(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,y)=>p.start-y.start);let h=0;for(let p=1;p<f.length;p++){let y=f[h],M=f[p];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++h,f[h]=M)}f.length=h+1;for(let p=0,y=f.length;p<y;p++){let M=f[p];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,f0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,o_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,f_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Gm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:Ym,alphatest_pars_fragment:qm,aomap_fragment:Zm,aomap_pars_fragment:$m,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:sg,clipping_planes_vertex:og,color_fragment:ag,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,cube_uv_reflection_fragment:fg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:_g,colorspace_fragment:yg,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Mg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Ng,envmap_vertex:wg,fog_vertex:Tg,fog_pars_vertex:Eg,fog_fragment:Ag,fog_pars_fragment:Cg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Fg,lights_phong_fragment:Og,lights_phong_pars_fragment:Bg,lights_physical_fragment:zg,lights_physical_pars_fragment:kg,lights_fragment_begin:Vg,lights_fragment_maps:Gg,lights_fragment_end:Hg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:Yg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Zg,map_fragment:$g,map_pars_fragment:Jg,map_particle_fragment:Kg,map_particle_pars_fragment:jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:r0,morphtarget_vertex:s0,normal_fragment_begin:o0,normal_fragment_maps:a0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:f0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:_0,premultiplied_alpha_fragment:y0,project_vertex:x0,dithering_fragment:v0,dithering_pars_fragment:S0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:T0,shadowmap_vertex:E0,shadowmask_pars_fragment:A0,skinbase_vertex:C0,skinning_pars_vertex:R0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:D0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:z0,uv_vertex:k0,worldpos_vertex:V0,background_vert:G0,background_frag:H0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:q0,depth_vert:Z0,depth_frag:$0,distance_vert:J0,distance_frag:K0,equirect_vert:j0,equirect_frag:Q0,linedashed_vert:t_,linedashed_frag:e_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:r_,meshlambert_frag:s_,meshmatcap_vert:o_,meshmatcap_frag:a_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:h_,meshphong_frag:u_,meshphysical_vert:f_,meshphysical_frag:d_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:__,shadow_vert:y_,shadow_frag:x_,sprite_vert:v_,sprite_frag:S_},Zt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},mi={basic:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Cn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Cn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Cn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Cn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Cn([Zt.points,Zt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Cn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Cn([Zt.common,Zt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Cn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Cn([Zt.sprite,Zt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Cn([Zt.common,Zt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Cn([Zt.lights,Zt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};mi.physical={uniforms:Cn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Ul={r:0,b:0,g:0},M_=new Ve,Kf=new de;Kf.set(-1,0,0,0,1,0,0,0,1);function b_(i,t,e,n,r,s){let o=new Se(0),a=r===!0?0:1,c,l,u=null,f=0,h=null;function p(E){let P=E.isScene===!0?E.background:null;if(P&&P.isTexture){let x=E.backgroundBlurriness>0;P=t.get(P,x)}return P}function y(E){let P=!1,x=p(E);x===null?_(o,a):x&&x.isColor&&(_(x,1),P=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,P){let x=p(P);x&&(x.isCubeTexture||x.mapping===eo)?(l===void 0&&(l=new Jt(new ln(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:br(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(P.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kf),l.material.toneMapped=Ie.getTransfer(x.colorSpace)!==ke,(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new qi(2,2),new Xn({name:"BackgroundMaterial",uniforms:br(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(x.colorSpace)!==ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function _(E,P){E.getRGB(Ul,dh(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,P,s)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,P=1){o.set(E),a=P,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,_(o,a)},render:y,addToRenderList:M,dispose:d}}function w_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(q,H,Q,X,K){let dt=!1,et=f(q,X,Q,H);s!==et&&(s=et,l(s.object)),dt=p(q,X,Q,K),dt&&y(q,X,Q,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(dt||o)&&(o=!1,x(q,H,Q,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(q){return i.bindVertexArray(q)}function u(q){return i.deleteVertexArray(q)}function f(q,H,Q,X){let K=X.wireframe===!0,dt=n[H.id];dt===void 0&&(dt={},n[H.id]=dt);let et=q.isInstancedMesh===!0?q.id:0,j=dt[et];j===void 0&&(j={},dt[et]=j);let ot=j[Q.id];ot===void 0&&(ot={},j[Q.id]=ot);let ft=ot[K];return ft===void 0&&(ft=h(c()),ot[K]=ft),ft}function h(q){let H=[],Q=[],X=[];for(let K=0;K<e;K++)H[K]=0,Q[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:X,object:q,attributes:{},index:null}}function p(q,H,Q,X){let K=s.attributes,dt=H.attributes,et=0,j=Q.getAttributes();for(let ot in j)if(j[ot].location>=0){let St=K[ot],Kt=dt[ot];if(Kt===void 0&&(ot==="instanceMatrix"&&q.instanceMatrix&&(Kt=q.instanceMatrix),ot==="instanceColor"&&q.instanceColor&&(Kt=q.instanceColor)),St===void 0||St.attribute!==Kt||Kt&&St.data!==Kt.data)return!0;et++}return s.attributesNum!==et||s.index!==X}function y(q,H,Q,X){let K={},dt=H.attributes,et=0,j=Q.getAttributes();for(let ot in j)if(j[ot].location>=0){let St=dt[ot];St===void 0&&(ot==="instanceMatrix"&&q.instanceMatrix&&(St=q.instanceMatrix),ot==="instanceColor"&&q.instanceColor&&(St=q.instanceColor));let Kt={};Kt.attribute=St,St&&St.data&&(Kt.data=St.data),K[ot]=Kt,et++}s.attributes=K,s.attributesNum=et,s.index=X}function M(){let q=s.newAttributes;for(let H=0,Q=q.length;H<Q;H++)q[H]=0}function _(q){d(q,0)}function d(q,H){let Q=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;Q[q]=1,X[q]===0&&(i.enableVertexAttribArray(q),X[q]=1),K[q]!==H&&(i.vertexAttribDivisor(q,H),K[q]=H)}function E(){let q=s.newAttributes,H=s.enabledAttributes;for(let Q=0,X=H.length;Q<X;Q++)H[Q]!==q[Q]&&(i.disableVertexAttribArray(Q),H[Q]=0)}function P(q,H,Q,X,K,dt,et){et===!0?i.vertexAttribIPointer(q,H,Q,K,dt):i.vertexAttribPointer(q,H,Q,X,K,dt)}function x(q,H,Q,X){M();let K=X.attributes,dt=Q.getAttributes(),et=H.defaultAttributeValues;for(let j in dt){let ot=dt[j];if(ot.location>=0){let ft=K[j];if(ft===void 0&&(j==="instanceMatrix"&&q.instanceMatrix&&(ft=q.instanceMatrix),j==="instanceColor"&&q.instanceColor&&(ft=q.instanceColor)),ft!==void 0){let St=ft.normalized,Kt=ft.itemSize,Xt=t.get(ft);if(Xt===void 0)continue;let me=Xt.buffer,ye=Xt.type,be=Xt.bytesPerElement,G=ye===i.INT||ye===i.UNSIGNED_INT||ft.gpuType===$a;if(ft.isInterleavedBufferAttribute){let O=ft.data,F=O.stride,D=ft.offset;if(O.isInstancedInterleavedBuffer){for(let Y=0;Y<ot.locationSize;Y++)d(ot.location+Y,O.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Y=0;Y<ot.locationSize;Y++)_(ot.location+Y);i.bindBuffer(i.ARRAY_BUFFER,me);for(let Y=0;Y<ot.locationSize;Y++)P(ot.location+Y,Kt/ot.locationSize,ye,St,F*be,(D+Kt/ot.locationSize*Y)*be,G)}else{if(ft.isInstancedBufferAttribute){for(let O=0;O<ot.locationSize;O++)d(ot.location+O,ft.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let O=0;O<ot.locationSize;O++)_(ot.location+O);i.bindBuffer(i.ARRAY_BUFFER,me);for(let O=0;O<ot.locationSize;O++)P(ot.location+O,Kt/ot.locationSize,ye,St,Kt*be,Kt/ot.locationSize*O*be,G)}}else if(et!==void 0){let St=et[j];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(ot.location,St);break;case 3:i.vertexAttrib3fv(ot.location,St);break;case 4:i.vertexAttrib4fv(ot.location,St);break;default:i.vertexAttrib1fv(ot.location,St)}}}}E()}function T(){A();for(let q in n){let H=n[q];for(let Q in H){let X=H[Q];for(let K in X){let dt=X[K];for(let et in dt)u(dt[et].object),delete dt[et];delete X[K]}}delete n[q]}}function C(q){if(n[q.id]===void 0)return;let H=n[q.id];for(let Q in H){let X=H[Q];for(let K in X){let dt=X[K];for(let et in dt)u(dt[et].object),delete dt[et];delete X[K]}}delete n[q.id]}function U(q){for(let H in n){let Q=n[H];for(let X in Q){let K=Q[X];if(K[q.id]===void 0)continue;let dt=K[q.id];for(let et in dt)u(dt[et].object),delete dt[et];delete K[q.id]}}}function v(q){for(let H in n){let Q=n[H],X=q.isInstancedMesh===!0?q.id:0,K=Q[X];if(K!==void 0){for(let dt in K){let et=K[dt];for(let j in et)u(et[j].object),delete et[j];delete K[dt]}delete Q[X],Object.keys(Q).length===0&&delete n[H]}}}function A(){k(),o=!0,s!==r&&(s=r,l(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfObject:v,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:_,disableUnusedAttributes:E}}function T_(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];e.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function E_(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(U){return!(U!==Kn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let v=U===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==On&&U!==ai&&!v&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(pe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:x,maxSamples:T,samples:C}}function A_(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Un,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let y=f.clippingPlanes,M=f.clipIntersection,_=f.clipShadows,d=i.get(f);if(!r||y===null||y.length===0||s&&!_)s?u(null):l();else{let E=s?0:n,P=E*4,x=d.clippingState||null;c.value=x,x=u(y,h,P,p);for(let T=0;T!==P;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,y){let M=f!==null?f.length:0,_=null;if(M!==0){if(_=c.value,y!==!0||_===null){let d=p+M*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(_===null||_.length<d)&&(_=new Float32Array(d));for(let P=0,x=p;P!==M;++P,x+=4)o.copy(f[P]).applyMatrix4(E,a),o.normal.toArray(_,x),_[x+3]=o.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,_}}var ys=4,C_=6,R_=20,P_=256,co=new cs,Rf=new Se,_h=null,yh=0,xh=0,vh=!1,I_=new z,wr=new z,Ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=I_}=s;_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(_h,yh,xh),this._renderer.xr.enabled=vh,t.scissorTest=!1,_s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===Sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:li,format:Kn,colorSpace:Ns,depthBuffer:!1},r=Pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=L_(s)),this._blurMaterial=N_(s,t,e),this._ggxMaterial=D_(s,t,e)}return r}_compileMaterial(t){let e=new Jt(new je,t);this._renderer.compile(e,co)}_sceneToCubeUV(t,e,n,r,s){let c=new In(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Rf),f.toneMapping=si,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new ln,new Jn({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,_=M.material,d=!1,E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,d=!0):(_.color.copy(Rf),d=!0);for(let P=0;P<6;P++){let x=P%3;x===0?(c.up.set(0,l[P],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[P],s.y,s.z)):x===1?(c.up.set(0,0,l[P]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[P],s.z)):(c.up.set(0,l[P],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[P]));let T=this._cubeSize;_s(r,x*T,P>2?T:0,T,T),f.setRenderTarget(r),d&&f.render(M,c),f.render(t,c)}f.toneMapping=p,f.autoClear=h,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===tr||t.mapping===Sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;_s(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,co)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),h=l*1.25,p=f*h,{_lodMax:y}=this,M=this._sizeLods[n],_=3*M*(n>y-ys?n-y+ys:0),d=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=y-e,_s(s,_,d,3*M,2*M),r.setRenderTarget(s),r.render(a,co),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=y-n,_s(t,_,d,3*M,2*M),r.setRenderTarget(t),r.render(a,co)}_blur(t,e,n,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,o),this._blurPass(s,t,n,n,o)}_blurPass(t,e,n,r,s){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[r];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[r],f=3*u*(r>this._lodMax-ys?r-this._lodMax+ys:0),h=4*(this._cubeSize-u);_s(e,f,h,3*u,2*u),o.setRenderTarget(e),o.render(c,co)}};function L_(i){let t=[],e=[],n=i,r=i-ys+1+C_;for(let s=0;s<r;s++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),c=-a,l=1+a,u=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,h=6,p=3,y=new Float32Array(p*h*f),M=new Float32Array(p*h*f);for(let d=0;d<f;d++){let E=d%3*2/3-1,P=d>2?0:-1,x=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(x,p*h*d);for(let T=0;T<h;T++){let C=u[T*2]*2-1,U=u[T*2+1]*2-1;d===0?wr.set(1,U,C):d===1?wr.set(-C,1,-U):d===2?wr.set(-C,U,1):d===3?wr.set(-1,U,-C):d===4?wr.set(-C,-1,U):wr.set(C,U,-1),wr.toArray(M,(d*h+T)*p)}}let _=new je;_.setAttribute("position",new En(y,p)),_.setAttribute("outputDirection",new En(M,p)),e.push(new Jt(_,null)),n>ys&&n--}return{lodMeshes:e,sizeLods:t}}function Pf(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function D_(i,t,e){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:P_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function N_(i,t,e){return new Xn({name:"SphericalGaussianBlur",defines:{SAMPLES:R_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function If(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Lf(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function zl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bl=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ks(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:di});s.uniforms.tEquirect.value=e;let o=new Jt(r,s),a=e.minFilter;return e.minFilter===er&&(e.minFilter=Mn),new Ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}};function U_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ya||p===qa)if(t.has(h)){let y=t.get(h).texture;return a(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let M=new Bl(y.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",l),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let p=h.mapping,y=p===Ya||p===qa,M=p===tr||p===Sr;if(y||M){let _=e.get(h),d=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Ol(i)),_=y?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{let E=h.image;return y&&E&&E.height>0||M&&E&&c(E)?(n===null&&(n=new Ol(i)),_=y?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function a(h,p){return p===Ya?h.mapping=tr:p===qa&&(h.mapping=Sr),h}function c(h){let p=0,y=6;for(let M=0;M<y;M++)h[M]!==void 0&&p++;return p===y}function l(h){let p=h.target;p.removeEventListener("dispose",l);let y=t.get(p);y!==void 0&&(t.delete(p),y.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function F_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&mr("WebGLRenderer: "+n+" extension not supported."),r}}}function O_(i,t,e,n){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let y in h.attributes)t.remove(h.attributes[y]);h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(f){let h=[],p=f.index,y=f.attributes.position,M=0;if(y===void 0)return;if(p!==null){let E=p.array;M=p.version;for(let P=0,x=E.length;P<x;P+=3){let T=E[P+0],C=E[P+1],U=E[P+2];h.push(T,C,C,U,U,T)}}else{let E=y.array;M=y.version;for(let P=0,x=E.length/3-1;P<x;P+=3){let T=P+0,C=P+1,U=P+2;h.push(T,C,C,U,U,T)}}let _=new(y.count>=65535?zs:Bs)(h,1);_.version=M;let d=s.get(f);d&&t.remove(d),s.set(f,_)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function B_(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,s,f*o),e.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,f*o,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let M=0;for(let _=0;_<p;_++)M+=h[_];e.update(M,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function z_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function k_(i,t,e){let n=new WeakMap,r=new Qe;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],P=0;p===!0&&(P=1),y===!0&&(P=2),M===!0&&(P=3);let x=a.attributes.position.count*P,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let C=new Float32Array(x*T*4*f),U=new Os(C,x,T,f);U.type=ai,U.needsUpdate=!0;let v=P*4;for(let k=0;k<f;k++){let q=_[k],H=d[k],Q=E[k],X=x*T*4*k;for(let K=0;K<q.count;K++){let dt=K*v;p===!0&&(r.fromBufferAttribute(q,K),C[X+dt+0]=r.x,C[X+dt+1]=r.y,C[X+dt+2]=r.z,C[X+dt+3]=0),y===!0&&(r.fromBufferAttribute(H,K),C[X+dt+4]=r.x,C[X+dt+5]=r.y,C[X+dt+6]=r.z,C[X+dt+7]=0),M===!0&&(r.fromBufferAttribute(Q,K),C[X+dt+8]=r.x,C[X+dt+9]=r.y,C[X+dt+10]=r.z,C[X+dt+11]=Q.itemSize===4?r.w:1)}}h={count:f,texture:U,size:new Ct(x,T)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let y=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function V_(i,t,e,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=t.get(l,f);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var G_={[Zc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function H_(i,t,e,n,r,s){let o=new Fn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new je;l.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Jt(l,u),h=new cs(-1,1,1,-1,0,1),p=null,y=null,M=!1,_,d=null,E=[],P=!1;this.setSize=function(x,T){o.setSize(x,T),a!==null&&a.setSize(x,T),c!==null&&c.setSize(x,T);for(let C=0;C<E.length;C++){let U=E[C];U.setSize&&U.setSize(x,T)}},this.setEffects=function(x){E=x,P=E.length>0&&E[0].isRenderPass===!0;let T=o.width,C=o.height;E.length>0&&a===null&&(a=new Fn(T,C,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(T,C,{type:li,depthBuffer:!1,stencilBuffer:!1}));for(let U=0;U<E.length;U++){let v=E[U];v.setSize&&v.setSize(T,C)}},this.begin=function(x,T){if(M||x.toneMapping===si&&E.length===0)return!1;if(d=T,T!==null){let C=T.width,U=T.height;(o.width!==C||o.height!==U)&&this.setSize(C,U)}return P===!1&&x.setRenderTarget(o),_=x.toneMapping,x.toneMapping=si,!0},this.hasRenderPass=function(){return P},this.end=function(x,T){x.toneMapping=_,M=!0;let C=o,U=a;for(let v=0;v<E.length;v++){let A=E[v];A.enabled!==!1&&(A.render(x,U,C,T),A.needsSwap!==!1&&(C=U,U=U===a?c:a))}if(p!==x.outputColorSpace||y!==x.toneMapping){p=x.outputColorSpace,y=x.toneMapping,u.defines={},Ie.getTransfer(p)===ke&&(u.defines.SRGB_TRANSFER="");let v=G_[y];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,x.setRenderTarget(d),x.render(f,h),d=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var jf=new Ln,bh=new Xi(1,1),Qf=new Os,td=new ua,ed=new ks,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Df[r];if(s===void 0&&(s=new Float32Array(r),Df[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kl(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),mn(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),mn(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),mn(e,n)}}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function sy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=e.isReversedDepthBuffer()?Dl:Ll,s=bh):s=jf,e.setTexture2D(t||s,r)}function oy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||td,r)}function ay(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||ed,r)}function ly(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Qf,r)}function cy(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return Y_;case 35666:return q_;case 35674:return Z_;case 35675:return $_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(i,t){i.uniform1fv(this.addr,t)}function uy(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function fy(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function dy(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function py(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function my(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gy(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _y(i,t){i.uniform1iv(this.addr,t)}function yy(i,t){i.uniform2iv(this.addr,t)}function xy(i,t){i.uniform3iv(this.addr,t)}function vy(i,t){i.uniform4iv(this.addr,t)}function Sy(i,t){i.uniform1uiv(this.addr,t)}function My(i,t){i.uniform2uiv(this.addr,t)}function by(i,t){i.uniform3uiv(this.addr,t)}function wy(i,t){i.uniform4uiv(this.addr,t)}function Ty(i,t,e){let n=this.cache,r=t.length,s=kl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=bh:o=jf;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Ey(i,t,e){let n=this.cache,r=t.length,s=kl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||td,s[o])}function Ay(i,t,e){let n=this.cache,r=t.length,s=kl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||ed,s[o])}function Cy(i,t,e){let n=this.cache,r=t.length,s=kl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Qf,s[o])}function Ry(i){switch(i){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return Sy;case 36294:return My;case 36295:return by;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Cy}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ry(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,t){i.seq.push(t),i.map[t.id]=t}function Py(i,t,e){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),o=Sh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Bf(e,l===void 0?new wh(a,i,t):new Th(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Eh(a),Bf(e,f)),e=f}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Py(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Iy=37297,Ly=0;function Dy(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kf=new de;function Ny(i){Ie._getMatrix(kf,Ie.workingColorSpace,i);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Us:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Dy(i.getShaderSource(t),a)}else return s}function Uy(i,t){let e=Ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Fy={[Zc]:"Linear",[$c]:"Reinhard",[Jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[jc]:"Custom"};function Oy(i,t){let e=Fy[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new z;function By(){Ie.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Gy,Wy)}var Hy=new Map;function Wy(i,t){let e=Ee[t];if(e===void 0){let n=Hy.get(t);if(n!==void 0)e=Ee[n],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ah(e)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(Xy,Yy)}function Yy(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qy={[to]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function Zy(i){return qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $y={[tr]:"ENVMAP_TYPE_CUBE",[Sr]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE_UV"};function Jy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$y[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ky={[Sr]:"ENVMAP_MODE_REFRACTION"};function jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qy={[qc]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qy[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nx(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Zy(e),l=Jy(e),u=jy(e),f=tx(e),h=ex(e),p=zy(e),y=ky(s),M=r.createProgram(),_,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(uo).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(uo).join(`
`),d.length>0&&(d+=`
`)):(_=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),d=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Ee.tonemapping_pars_fragment:"",e.toneMapping!==si?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),By(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=Ah(o),o=Gf(o,e),o=Hf(o,e),a=Ah(a),a=Gf(a,e),a=Hf(a,e),o=Wf(o),a=Wf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let P=E+_+o,x=E+d+a,T=zf(r,r.VERTEX_SHADER,P),C=zf(r,r.FRAGMENT_SHADER,x);r.attachShader(M,T),r.attachShader(M,C),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function U(q){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(M)||"",Q=r.getShaderInfoLog(T)||"",X=r.getShaderInfoLog(C)||"",K=H.trim(),dt=Q.trim(),et=X.trim(),j=!0,ot=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,T,C);else{let ft=Vf(r,T,"vertex"),St=Vf(r,C,"fragment");_e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+K+`
`+ft+`
`+St)}else K!==""?pe("WebGLProgram: Program Info Log:",K):(dt===""||et==="")&&(ot=!1);ot&&(q.diagnostics={runnable:j,programLog:K,vertexShader:{log:dt,prefix:_},fragmentShader:{log:et,prefix:d}})}r.deleteShader(T),r.deleteShader(C),v=new xs(r,M),A=Vy(r,M)}let v;this.getUniforms=function(){return v===void 0&&U(this),v};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(M,Iy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=C,this}var ix=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}};function rx(i){return i===ir||i===ao||i===lo}function sx(i,t,e,n,r,s){let o=new es,a=new Ch,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function M(v,A,k,q,H,Q){let X=q.fog,K=H.geometry,dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?q.environment:null,et=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=t.get(v.envMap||dt,et),ot=j&&j.mapping===eo?j.image.height:null,ft=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&pe("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let St=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Kt=St!==void 0?St.length:0,Xt=0;K.morphAttributes.position!==void 0&&(Xt=1),K.morphAttributes.normal!==void 0&&(Xt=2),K.morphAttributes.color!==void 0&&(Xt=3);let me,ye,be,G;if(ft){let Ue=mi[ft];me=Ue.vertexShader,ye=Ue.fragmentShader}else{me=v.vertexShader,ye=v.fragmentShader;let Ue=a.getVertexShaderStage(v),Le=a.getFragmentShaderStage(v);a.update(v,Ue,Le),be=Ue.id,G=Le.id}let O=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),D=H.isInstancedMesh===!0,Y=H.isBatchedMesh===!0,gt=!!v.map,It=!!v.matcap,W=!!j,pt=!!v.aoMap,nt=!!v.lightMap,xt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Rt=!!v.displacementMap,$t=!!v.emissiveMap,Nt=!!v.metalnessMap,rt=!!v.roughnessMap,b=v.anisotropy>0,oe=v.clearcoat>0,fe=v.dispersion>0,N=v.retroreflectivity>0,S=v.iridescence>0,$=v.sheen>0,st=v.transmission>0,_t=b&&!!v.anisotropyMap,Lt=oe&&!!v.clearcoatMap,Ft=oe&&!!v.clearcoatNormalMap,yt=oe&&!!v.clearcoatRoughnessMap,vt=S&&!!v.iridescenceMap,Bt=S&&!!v.iridescenceThicknessMap,zt=$&&!!v.sheenColorMap,Ot=$&&!!v.sheenRoughnessMap,wt=!!v.specularMap,ae=!!v.specularColorMap,te=!!v.specularIntensityMap,xe=st&&!!v.transmissionMap,J=st&&!!v.thicknessMap,Gt=!!v.gradientMap,bt=!!v.alphaMap,kt=v.alphaTest>0,Yt=!!v.alphaHash,Et=!!v.extensions,ce=si;v.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ce=i.toneMapping);let se={shaderID:ft,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:ye,defines:v.defines,customVertexShaderID:be,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Y,batchingColor:Y&&H._colorsTexture!==null,instancing:D,instancingColor:D&&H.instanceColor!==null,instancingMorph:D&&H.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:gt,matcap:It,envMap:W,envMapMode:W&&j.mapping,envMapCubeUVHeight:ot,aoMap:pt,lightMap:nt,bumpMap:xt,normalMap:Mt,displacementMap:Rt,emissiveMap:$t,normalMapObjectSpace:Mt&&v.normalMapType===lf,normalMapTangentSpace:Mt&&v.normalMapType===Il,packedNormalMap:Mt&&v.normalMapType===Il&&rx(v.normalMap.format),metalnessMap:Nt,roughnessMap:rt,anisotropy:b,anisotropyMap:_t,clearcoat:oe,clearcoatMap:Lt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:yt,dispersion:fe,retroreflection:N,iridescence:S,iridescenceMap:vt,iridescenceThicknessMap:Bt,sheen:$,sheenColorMap:zt,sheenRoughnessMap:Ot,specularMap:wt,specularColorMap:ae,specularIntensityMap:te,transmission:st,transmissionMap:xe,thicknessMap:J,gradientMap:Gt,opaque:v.transparent===!1&&v.blending===ps&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:kt,alphaHash:Yt,combine:v.combine,mapUv:gt&&y(v.map.channel),aoMapUv:pt&&y(v.aoMap.channel),lightMapUv:nt&&y(v.lightMap.channel),bumpMapUv:xt&&y(v.bumpMap.channel),normalMapUv:Mt&&y(v.normalMap.channel),displacementMapUv:Rt&&y(v.displacementMap.channel),emissiveMapUv:$t&&y(v.emissiveMap.channel),metalnessMapUv:Nt&&y(v.metalnessMap.channel),roughnessMapUv:rt&&y(v.roughnessMap.channel),anisotropyMapUv:_t&&y(v.anisotropyMap.channel),clearcoatMapUv:Lt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&y(v.sheenRoughnessMap.channel),specularMapUv:wt&&y(v.specularMap.channel),specularColorMapUv:ae&&y(v.specularColorMap.channel),specularIntensityMapUv:te&&y(v.specularIntensityMap.channel),transmissionMapUv:xe&&y(v.transmissionMap.channel),thicknessMapUv:J&&y(v.thicknessMap.channel),alphaMapUv:bt&&y(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Mt||b),vertexNormals:!!K.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(gt||bt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||K.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:F,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:Xt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:Q.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:gt&&v.map.isVideoTexture===!0&&Ie.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:$t&&v.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Et&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&v.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function _(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let k in v.defines)A.push(k),A.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(d(A,v),E(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function d(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function E(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function P(v){let A=p[v.type],k;if(A){let q=mi[A];k=Ef.clone(q.uniforms)}else k=v.uniforms;return k}function x(v,A){let k=u.get(A);return k!==void 0?++k.usedTimes:(k=new nx(i,A,v,r),l.push(k),u.set(A,k)),k}function T(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function C(v){a.remove(v)}function U(){a.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:P,acquireProgram:x,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:U}}function ox(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,y,M,_,d){let E=i[t];return E===void 0?(E={id:h.id,object:h,geometry:p,material:y,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:_,group:d},i[t]=E):(E.id=h.id,E.object=h,E.geometry=p,E.material=y,E.materialVariant=o(h),E.groupOrder=M,E.renderOrder=h.renderOrder,E.z=_,E.group=d),t++,E}function c(h,p,y,M,_,d,E){E.reversedDepth===!0&&(_=-_);let P=a(h,p,y,M,_,d);y.transmission>0?n.push(P):y.transparent===!0?r.push(P):e.push(P)}function l(h,p,y,M,_,d){let E=a(h,p,y,M,_,d);y.transmission>0?n.unshift(E):y.transparent===!0?r.unshift(E):e.unshift(E)}function u(h,p){e.length>1&&e.sort(h||ax),n.length>1&&n.sort(p||Yf),r.length>1&&r.sort(p||Yf)}function f(){for(let h=t,p=i.length;h<p;h++){let y=i[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:f,sort:u}}function lx(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new qf,i.set(n,[o])):r>=s.length?(o=new qf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Se};break;case"SpotLight":e={position:new z,direction:new z,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ux=0;function fx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dx(i){let t=new cx,e=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let r=new z,s=new Ve,o=new Ve;function a(l){let u=0,f=0,h=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let p=0,y=0,M=0,_=0,d=0,E=0,P=0,x=0,T=0,C=0,U=0,v=0,A=0,k=0;l.sort(fx);for(let H=0,Q=l.length;H<Q;H++){let X=l[H],K=X.color,dt=X.intensity,et=X.distance,j=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===ir?j=X.shadow.map.texture:j=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)u+=K.r*dt,f+=K.g*dt,h+=K.b*dt;else if(X.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(X.sh.coefficients[ot],dt);k++}else if(X.isSunLight){let ot=t.get(X);if(ot.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let ft=X.shadow,St=e.get(X);St.shadowIntensity=ft.intensity,St.shadowBias=ft.bias,St.shadowNormalBias=ft.normalBias,St.shadowRadius=ft.radius,St.shadowMapSize.copy(ft.mapSize).multiply(ft.getFrameExtents()),n.sunShadow[y]=St,n.sunShadowMap[y]=j;let Kt=ft.getViewportCount();for(let Xt=0;Xt<Kt;Xt++)n.sunShadowMatrix[M+Xt]=ft.getMatrix(Xt),n.sunShadowCascade[M+Xt]=ft._cascadeData[Xt];M+=Kt,y++}n.sun[p]=ot,p++}else if(X.isDirectionalLight){let ot=t.get(X);if(ot.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let ft=X.shadow,St=e.get(X);St.shadowIntensity=ft.intensity,St.shadowBias=ft.bias,St.shadowNormalBias=ft.normalBias,St.shadowRadius=ft.radius,St.shadowMapSize=ft.mapSize,n.directionalShadow[_]=St,n.directionalShadowMap[_]=j,n.directionalShadowMatrix[_]=X.shadow.matrix,T++}n.directional[_]=ot,_++}else if(X.isSpotLight){let ot=t.get(X);ot.position.setFromMatrixPosition(X.matrixWorld),ot.color.copy(K).multiplyScalar(dt),ot.distance=et,ot.coneCos=Math.cos(X.angle),ot.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),ot.decay=X.decay,n.spot[E]=ot;let ft=X.shadow;if(X.map&&(n.spotLightMap[v]=X.map,v++,ft.updateMatrices(X),X.castShadow&&A++),n.spotLightMatrix[E]=ft.matrix,X.castShadow){let St=e.get(X);St.shadowIntensity=ft.intensity,St.shadowBias=ft.bias,St.shadowNormalBias=ft.normalBias,St.shadowRadius=ft.radius,St.shadowMapSize=ft.mapSize,n.spotShadow[E]=St,n.spotShadowMap[E]=j,U++}E++}else if(X.isRectAreaLight){let ot=t.get(X);ot.color.copy(K).multiplyScalar(dt),ot.halfWidth.set(X.width*.5,0,0),ot.halfHeight.set(0,X.height*.5,0),n.rectArea[P]=ot,P++}else if(X.isPointLight){let ot=t.get(X);if(ot.color.copy(X.color).multiplyScalar(X.intensity),ot.distance=X.distance,ot.decay=X.decay,X.castShadow){let ft=X.shadow,St=e.get(X);St.shadowIntensity=ft.intensity,St.shadowBias=ft.bias,St.shadowNormalBias=ft.normalBias,St.shadowRadius=ft.radius,St.shadowMapSize=ft.mapSize,St.shadowCameraNear=ft.camera.near,St.shadowCameraFar=ft.camera.far,n.pointShadow[d]=St,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=X.shadow.matrix,C++}n.point[d]=ot,d++}else if(X.isHemisphereLight){let ot=t.get(X);ot.skyColor.copy(X.color).multiplyScalar(dt),ot.groundColor.copy(X.groundColor).multiplyScalar(dt),n.hemi[x]=ot,x++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let q=n.hash;(q.sunLength!==p||q.directionalLength!==_||q.pointLength!==d||q.spotLength!==E||q.rectAreaLength!==P||q.hemiLength!==x||q.numSunShadows!==y||q.numDirectionalShadows!==T||q.numPointShadows!==C||q.numSpotShadows!==U||q.numSpotMaps!==v||q.numLightProbes!==k)&&(n.sun.length=p,n.directional.length=_,n.spot.length=E,n.rectArea.length=P,n.point.length=d,n.hemi.length=x,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=U,n.spotShadowMap.length=U,n.spotLightMatrix.length=U+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=k,q.sunLength=p,q.directionalLength=_,q.pointLength=d,q.spotLength=E,q.rectAreaLength=P,q.hemiLength=x,q.numSunShadows=y,q.numDirectionalShadows=T,q.numPointShadows=C,q.numSpotShadows=U,q.numSpotMaps=v,q.numLightProbes=k,n.version=ux++)}function c(l,u){let f=0,h=0,p=0,y=0,M=0,_=0,d=u.matrixWorldInverse;for(let E=0,P=l.length;E<P;E++){let x=l[E];if(x.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(d),f++}else if(x.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),h++}else if(x.isSpotLight){let T=n.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),y++}else if(x.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let T=n.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function Zf(i){let t=new dx(i),e=[],n=[],r=[];function s(h){f.camera=h,e.length=0,n.length=0,r.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function c(h){r.push(h)}function l(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function px(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Zf(i),t.set(r,[a])):s>=o.length?(a=new Zf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_x=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],yx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],$f=new Ve,ho=new z,Mh=new z;function xx(i,t,e){let n=new is,r=new Ct,s=new Ct,o=new Qe,a=new Ca,c=new Ra,l={},u=e.maxTextureSize,f={[Qi]:Dn,[Dn]:Qi,[An]:An},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let y=new je;y.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Jt(y,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let d=this.type;this.render=function(C,U,v){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;this.type===Bu&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let A=i.getRenderTarget(),k=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),H=i.state;H.setBlending(di),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Q=d!==this.type;Q&&U.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=C.length;X<K;X++){let dt=C[X],et=dt.shadow;if(et===void 0){pe("WebGLShadowMap:",dt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;r.copy(et.mapSize);let j=et.getFrameExtents();r.multiply(j),s.copy(et.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,et.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,et.mapSize.y=s.y));let ot=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=ot,et.map===null||Q===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===ds){if(dt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new Fn(r.x,r.y,{format:ir,type:li,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),et.map.texture.name=dt.name+".shadowMap",et.map.depthTexture=new Xi(r.x,r.y,ai),et.map.depthTexture.name=dt.name+".shadowMapDepth",et.map.depthTexture.format=ui,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=xn,et.map.depthTexture.magFilter=xn}else dt.isPointLight?(et.map=new Bl(r.x),et.map.depthTexture=new ga(r.x,oi)):(et.map=new Fn(r.x,r.y),et.map.depthTexture=new Xi(r.x,r.y,oi)),et.map.depthTexture.name=dt.name+".shadowMap",et.map.depthTexture.format=ui,this.type===to?(et.map.depthTexture.compareFunction=ot?Dl:Ll,et.map.depthTexture.minFilter=Mn,et.map.depthTexture.magFilter=Mn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=xn,et.map.depthTexture.magFilter=xn);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==r.x||et.map.height!==r.y)&&et.map.setSize(r.x,r.y);let ft=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();dt.isPointLight!==!0&&et.updateMatrices(dt,v);for(let St=0;St<ft;St++){let Kt=et.getCamera(St);if(dt.isPointLight){let Xt=et.camera,me=et.matrix,ye=dt.distance||Xt.far;ye!==Xt.far&&(Xt.far=ye,Xt.updateProjectionMatrix()),ho.setFromMatrixPosition(dt.matrixWorld),Xt.position.copy(ho),Mh.copy(Xt.position),Mh.add(_x[St]),Xt.up.copy(yx[St]),Xt.lookAt(Mh),Xt.updateMatrixWorld(),me.makeTranslation(-ho.x,-ho.y,-ho.z),$f.multiplyMatrices(Xt.projectionMatrix,Xt.matrixWorldInverse),et._frustum.setFromProjectionMatrix($f,Xt.coordinateSystem,Xt.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,St),i.clear();else{St===0&&(i.setRenderTarget(et.map),i.clear());let Xt=et.getViewport(St);o.set(s.x*Xt.x,s.y*Xt.y,s.x*Xt.z,s.y*Xt.w),H.viewport(o)}n=et.getFrustum(St),x(U,v,Kt,dt,this.type)}et.isPointLightShadow!==!0&&this.type===ds&&E(et,v),et.needsUpdate=!1}d=this.type,_.needsUpdate=!1,i.setRenderTarget(A,k,q)};function E(C,U){let v=t.update(M);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Fn(r.x,r.y,{format:ir,type:li}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(U,null,v,h,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(U,null,v,p,M,null)}function P(C,U,v,A){let k=null,q=v.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(q!==void 0)k=q;else if(k=v.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let H=k.uuid,Q=U.uuid,X=l[H];X===void 0&&(X={},l[H]=X);let K=X[Q];K===void 0&&(K=k.clone(),X[Q]=K,U.addEventListener("dispose",T)),k=K}if(k.visible=U.visible,k.wireframe=U.wireframe,A===ds?k.side=U.shadowSide!==null?U.shadowSide:U.side:k.side=U.shadowSide!==null?U.shadowSide:f[U.side],k.alphaMap=U.alphaMap,k.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,k.map=U.map,k.clipShadows=U.clipShadows,k.clippingPlanes=U.clippingPlanes,k.clipIntersection=U.clipIntersection,k.displacementMap=U.displacementMap,k.displacementScale=U.displacementScale,k.displacementBias=U.displacementBias,k.wireframeLinewidth=U.wireframeLinewidth,k.linewidth=U.linewidth,v.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let H=i.properties.get(k);H.light=v}return k}function x(C,U,v,A,k){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&k===ds)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,C.matrixWorld);let Q=t.update(C),X=C.material;if(Array.isArray(X)){let K=Q.groups;for(let dt=0,et=K.length;dt<et;dt++){let j=K[dt],ot=X[j.materialIndex];if(ot&&ot.visible){let ft=P(C,ot,A,k);C.onBeforeShadow(i,C,U,v,Q,ft,j),i.renderBufferDirect(v,null,Q,ft,C,j),C.onAfterShadow(i,C,U,v,Q,ft,j)}}}else if(X.visible){let K=P(C,X,A,k);C.onBeforeShadow(i,C,U,v,Q,K,null),i.renderBufferDirect(v,null,Q,K,C,null),C.onAfterShadow(i,C,U,v,Q,K,null)}}let H=C.children;for(let Q=0,X=H.length;Q<X;Q++)x(H[Q],U,v,A,k)}function T(C){C.target.removeEventListener("dispose",T);for(let v in l){let A=l[v],k=C.target.uuid;k in A&&(A[k].dispose(),delete A[k])}}}function vx(i,t){function e(){let J=!1,Gt=new Qe,bt=null,kt=new Qe(0,0,0,0);return{setMask:function(Yt){bt!==Yt&&!J&&(i.colorMask(Yt,Yt,Yt,Yt),bt=Yt)},setLocked:function(Yt){J=Yt},setClear:function(Yt,Et,ce,se,Ue){Ue===!0&&(Yt*=se,Et*=se,ce*=se),Gt.set(Yt,Et,ce,se),kt.equals(Gt)===!1&&(i.clearColor(Yt,Et,ce,se),kt.copy(Gt))},reset:function(){J=!1,bt=null,kt.set(-1,0,0,0)}}}function n(){let J=!1,Gt=!1,bt=null,kt=null,Yt=null;return{setReversed:function(Et){if(Gt!==Et){let ce=t.get("EXT_clip_control");Et?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Gt=Et;let se=Yt;Yt=null,this.setClear(se)}},getReversed:function(){return Gt},setTest:function(Et){Et?O(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Et){bt!==Et&&!J&&(i.depthMask(Et),bt=Et)},setFunc:function(Et){if(Gt&&(Et=vf[Et]),kt!==Et){switch(Et){case ea:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=Et}},setLocked:function(Et){J=Et},setClear:function(Et){Yt!==Et&&(Yt=Et,Gt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){J=!1,bt=null,kt=null,Yt=null,Gt=!1}}}function r(){let J=!1,Gt=null,bt=null,kt=null,Yt=null,Et=null,ce=null,se=null,Ue=null;return{setTest:function(Le){J||(Le?O(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Le){Gt!==Le&&!J&&(i.stencilMask(Le),Gt=Le)},setFunc:function(Le,zn,kn){(bt!==Le||kt!==zn||Yt!==kn)&&(i.stencilFunc(Le,zn,kn),bt=Le,kt=zn,Yt=kn)},setOp:function(Le,zn,kn){(Et!==Le||ce!==zn||se!==kn)&&(i.stencilOp(Le,zn,kn),Et=Le,ce=zn,se=kn)},setLocked:function(Le){J=Le},setClear:function(Le){Ue!==Le&&(i.clearStencil(Le),Ue=Le)},reset:function(){J=!1,Gt=null,bt=null,kt=null,Yt=null,Et=null,ce=null,se=null,Ue=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},h={},p=new WeakMap,y=[],M=null,_=!1,d=null,E=null,P=null,x=null,T=null,C=null,U=null,v=new Se(0,0,0),A=0,k=!1,q=null,H=null,Q=null,X=null,K=null,dt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,j=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ot)[1]),et=j>=1):ot.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),et=j>=2);let ft=null,St={},Kt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),me=new Qe().fromArray(Kt),ye=new Qe().fromArray(Xt);function be(J,Gt,bt,kt){let Yt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(J,Et),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<bt;ce++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Gt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Gt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return Et}let G={};G[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(Zr),xt(!1),Mt(Vc),O(i.CULL_FACE),pt(di);function O(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function F(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function D(J,Gt){return h[J]!==Gt?(i.bindFramebuffer(J,Gt),h[J]=Gt,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Gt),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Y(J,Gt){let bt=y,kt=!1;if(J){bt=p.get(Gt),bt===void 0&&(bt=[],p.set(Gt,bt));let Yt=J.textures;if(bt.length!==Yt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,ce=Yt.length;Et<ce;Et++)bt[Et]=i.COLOR_ATTACHMENT0+Et;bt.length=Yt.length,kt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(bt)}function gt(J){return M!==J?(i.useProgram(J),M=J,!0):!1}let It={[vr]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};It[Gu]=i.MIN,It[Hu]=i.MAX;let W={[Wu]:i.ZERO,[Xu]:i.ONE,[Yu]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[ef]:i.CONSTANT_ALPHA,[nf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(J,Gt,bt,kt,Yt,Et,ce,se,Ue,Le){if(J===di){_===!0&&(F(i.BLEND),_=!1);return}if(_===!1&&(O(i.BLEND),_=!0),J!==zu){if(J!==d||Le!==k){if((E!==vr||T!==vr)&&(i.blendEquation(i.FUNC_ADD),E=vr,T=vr),Le)switch(J){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",J);break}else switch(J){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",J);break}P=null,x=null,C=null,U=null,v.set(0,0,0),A=0,d=J,k=Le}return}Yt=Yt||Gt,Et=Et||bt,ce=ce||kt,(Gt!==E||Yt!==T)&&(i.blendEquationSeparate(It[Gt],It[Yt]),E=Gt,T=Yt),(bt!==P||kt!==x||Et!==C||ce!==U)&&(i.blendFuncSeparate(W[bt],W[kt],W[Et],W[ce]),P=bt,x=kt,C=Et,U=ce),(se.equals(v)===!1||Ue!==A)&&(i.blendColor(se.r,se.g,se.b,Ue),v.copy(se),A=Ue),d=J,k=!1}function nt(J,Gt){J.side===An?F(i.CULL_FACE):O(i.CULL_FACE);let bt=J.side===Dn;Gt&&(bt=!bt),xt(bt),J.blending===ps&&J.transparent===!1?pt(di):pt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);let kt=J.stencilWrite;a.setTest(kt),kt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),$t(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(J){q!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),q=J)}function Mt(J){J!==Fu?(O(i.CULL_FACE),J!==H&&(J===Vc?i.cullFace(i.BACK):J===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),H=J}function Rt(J){J!==Q&&(et&&i.lineWidth(J),Q=J)}function $t(J,Gt,bt){J?(O(i.POLYGON_OFFSET_FILL),(X!==Gt||K!==bt)&&(X=Gt,K=bt,o.getReversed()&&(Gt=-Gt),i.polygonOffset(Gt,bt))):F(i.POLYGON_OFFSET_FILL)}function Nt(J){J?O(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function rt(J){J===void 0&&(J=i.TEXTURE0+dt-1),ft!==J&&(i.activeTexture(J),ft=J)}function b(J,Gt,bt){bt===void 0&&(ft===null?bt=i.TEXTURE0+dt-1:bt=ft);let kt=St[bt];kt===void 0&&(kt={type:void 0,texture:void 0},St[bt]=kt),(kt.type!==J||kt.texture!==Gt)&&(ft!==bt&&(i.activeTexture(bt),ft=bt),i.bindTexture(J,Gt||G[J]),kt.type=J,kt.texture=Gt)}function oe(){let J=St[ft];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(J){_e("WebGLState:",J)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(J){_e("WebGLState:",J)}}function S(){try{i.texSubImage2D(...arguments)}catch(J){_e("WebGLState:",J)}}function $(){try{i.texSubImage3D(...arguments)}catch(J){_e("WebGLState:",J)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(J){_e("WebGLState:",J)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(J){_e("WebGLState:",J)}}function Lt(){try{i.texStorage2D(...arguments)}catch(J){_e("WebGLState:",J)}}function Ft(){try{i.texStorage3D(...arguments)}catch(J){_e("WebGLState:",J)}}function yt(){try{i.texImage2D(...arguments)}catch(J){_e("WebGLState:",J)}}function vt(){try{i.texImage3D(...arguments)}catch(J){_e("WebGLState:",J)}}function Bt(J){return f[J]!==void 0?f[J]:i.getParameter(J)}function zt(J,Gt){f[J]!==Gt&&(i.pixelStorei(J,Gt),f[J]=Gt)}function Ot(J){me.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),me.copy(J))}function wt(J){ye.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ye.copy(J))}function ae(J,Gt){let bt=l.get(Gt);bt===void 0&&(bt=new WeakMap,l.set(Gt,bt));let kt=bt.get(J);kt===void 0&&(kt=i.getUniformBlockIndex(Gt,J.name),bt.set(J,kt))}function te(J,Gt){let kt=l.get(Gt).get(J);c.get(Gt)!==kt&&(i.uniformBlockBinding(Gt,kt,J.__bindingPointIndex),c.set(Gt,kt))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ft=null,St={},h={},p=new WeakMap,y=[],M=null,_=!1,d=null,E=null,P=null,x=null,T=null,C=null,U=null,v=new Se(0,0,0),A=0,k=!1,q=null,H=null,Q=null,X=null,K=null,me.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:O,disable:F,bindFramebuffer:D,drawBuffers:Y,useProgram:gt,setBlending:pt,setMaterial:nt,setFlipSided:xt,setCullFace:Mt,setLineWidth:Rt,setPolygonOffset:$t,setScissorTest:Nt,activeTexture:rt,bindTexture:b,unbindTexture:oe,compressedTexImage2D:fe,compressedTexImage3D:N,texImage2D:yt,texImage3D:vt,pixelStorei:zt,getParameter:Bt,updateUBOMapping:ae,uniformBlockBinding:te,texStorage2D:Lt,texStorage3D:Ft,texSubImage2D:S,texSubImage3D:$,compressedTexSubImage2D:st,compressedTexSubImage3D:_t,scissor:Ot,viewport:wt,reset:xe}}function Sx(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap,f=new Set,h,p=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,S){return y?new OffscreenCanvas(N,S):Fs("canvas")}function _(N,S,$){let st=1,_t=fe(N);if((_t.width>$||_t.height>$)&&(st=$/Math.max(_t.width,_t.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Lt=Math.floor(st*_t.width),Ft=Math.floor(st*_t.height);h===void 0&&(h=M(Lt,Ft));let yt=S?M(Lt,Ft):h;return yt.width=Lt,yt.height=Ft,yt.getContext("2d").drawImage(N,0,0,Lt,Ft),pe("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Lt+"x"+Ft+")."),yt}else return"data"in N&&pe("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),N;return N}function d(N){return N.generateMipmaps}function E(N){i.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(N,S,$,st,_t,Lt=!1){if(N!==null){if(i[N]!==void 0)return i[N];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ft;st&&(Ft=t.get("EXT_texture_norm16"),Ft||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=S;if(S===i.RED&&($===i.FLOAT&&(yt=i.R32F),$===i.HALF_FLOAT&&(yt=i.R16F),$===i.UNSIGNED_BYTE&&(yt=i.R8),$===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.R16_EXT),$===i.SHORT&&Ft&&(yt=Ft.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(yt=i.R8UI),$===i.UNSIGNED_SHORT&&(yt=i.R16UI),$===i.UNSIGNED_INT&&(yt=i.R32UI),$===i.BYTE&&(yt=i.R8I),$===i.SHORT&&(yt=i.R16I),$===i.INT&&(yt=i.R32I)),S===i.RG&&($===i.FLOAT&&(yt=i.RG32F),$===i.HALF_FLOAT&&(yt=i.RG16F),$===i.UNSIGNED_BYTE&&(yt=i.RG8),$===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RG16_EXT),$===i.SHORT&&Ft&&(yt=Ft.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(yt=i.RG8UI),$===i.UNSIGNED_SHORT&&(yt=i.RG16UI),$===i.UNSIGNED_INT&&(yt=i.RG32UI),$===i.BYTE&&(yt=i.RG8I),$===i.SHORT&&(yt=i.RG16I),$===i.INT&&(yt=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),$===i.UNSIGNED_INT&&(yt=i.RGB32UI),$===i.BYTE&&(yt=i.RGB8I),$===i.SHORT&&(yt=i.RGB16I),$===i.INT&&(yt=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),$===i.UNSIGNED_INT&&(yt=i.RGBA32UI),$===i.BYTE&&(yt=i.RGBA8I),$===i.SHORT&&(yt=i.RGBA16I),$===i.INT&&(yt=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RGB16_EXT),$===i.SHORT&&Ft&&(yt=Ft.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),S===i.RGBA){let vt=Lt?Us:Ie.getTransfer(_t);$===i.FLOAT&&(yt=i.RGBA32F),$===i.HALF_FLOAT&&(yt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(yt=vt===ke?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RGBA16_EXT),$===i.SHORT&&Ft&&(yt=Ft.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function T(N,S){let $;return N?S===null||S===oi||S===gs?$=i.DEPTH24_STENCIL8:S===ai?$=i.DEPTH32F_STENCIL8:S===ms&&($=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===gs?$=i.DEPTH_COMPONENT24:S===ai?$=i.DEPTH_COMPONENT32F:S===ms&&($=i.DEPTH_COMPONENT16),$}function C(N,S){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==xn&&N.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?S.mipmaps.length:1}function U(N){let S=N.target;S.removeEventListener("dispose",U),A(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function v(N){let S=N.target;S.removeEventListener("dispose",v),q(S)}function A(N){let S=n.get(N);if(S.__webglInit===void 0)return;let $=N.source,st=p.get($);if(st){let _t=st[S.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&k(N),Object.keys(st).length===0&&p.delete($)}n.remove(N)}function k(N){let S=n.get(N);i.deleteTexture(S.__webglTexture);let $=N.source,st=p.get($);delete st[S.__cacheKey],o.memory.textures--}function q(N){let S=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let _t=0;_t<S.__webglFramebuffer[st].length;_t++)i.deleteFramebuffer(S.__webglFramebuffer[st][_t]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=N.textures;for(let st=0,_t=$.length;st<_t;st++){let Lt=n.get($[st]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove($[st])}n.remove(N)}let H=0;function Q(){H=0}function X(){return H}function K(N){H=N}function dt(){let N=H;return N>=r.maxTextures&&pe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,N}function et(N){let S=[];return S.push(N.wrapS),S.push(N.wrapT),S.push(N.wrapR||0),S.push(N.magFilter),S.push(N.minFilter),S.push(N.anisotropy),S.push(N.internalFormat),S.push(N.format),S.push(N.type),S.push(N.generateMipmaps),S.push(N.premultiplyAlpha),S.push(N.flipY),S.push(N.unpackAlignment),S.push(N.colorSpace),S.join()}function j(N,S){let $=n.get(N);if(N.isVideoTexture&&b(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let st=N.image;if(st===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{F($,N,S);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function ot(N,S){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){F($,N,S);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function ft(N,S){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){F($,N,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function St(N,S){let $=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&$.__version!==N.version){D($,N,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let Kt={[$r]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},Xt={[xn]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},me={[hf]:i.NEVER,[mf]:i.ALWAYS,[uf]:i.LESS,[Ll]:i.LEQUAL,[ff]:i.EQUAL,[Dl]:i.GEQUAL,[df]:i.GREATER,[pf]:i.NOTEQUAL};function ye(N,S){if(S.type===ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Mn||S.magFilter===Za||S.magFilter===no||S.magFilter===er||S.minFilter===Mn||S.minFilter===Za||S.minFilter===no||S.minFilter===er)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Kt[S.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Kt[S.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Kt[S.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Xt[S.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Xt[S.minFilter]),S.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==no&&S.minFilter!==er||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function be(N,S){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,S.addEventListener("dispose",U));let st=S.source,_t=p.get(st);_t===void 0&&(_t={},p.set(st,_t));let Lt=et(S);if(Lt!==N.__cacheKey){_t[Lt]===void 0&&(_t[Lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),_t[Lt].usedTimes++;let Ft=_t[N.__cacheKey];Ft!==void 0&&(_t[N.__cacheKey].usedTimes--,Ft.usedTimes===0&&k(S)),N.__cacheKey=Lt,N.__webglTexture=_t[Lt].texture}return $}function G(N,S,$){return Math.floor(Math.floor(N/$)/S)}function O(N,S,$,st){let Lt=N.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,st,S.data);else{Lt.sort((zt,Ot)=>zt.start-Ot.start);let Ft=0;for(let zt=1;zt<Lt.length;zt++){let Ot=Lt[Ft],wt=Lt[zt],ae=Ot.start+Ot.count,te=G(wt.start,S.width,4),xe=G(Ot.start,S.width,4);wt.start<=ae+1&&te===xe&&G(wt.start+wt.count-1,S.width,4)===te?Ot.count=Math.max(Ot.count,wt.start+wt.count-Ot.start):(++Ft,Lt[Ft]=wt)}Lt.length=Ft+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),Bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let zt=0,Ot=Lt.length;zt<Ot;zt++){let wt=Lt[zt],ae=Math.floor(wt.start/4),te=Math.ceil(wt.count/4),xe=ae%S.width,J=Math.floor(ae/S.width),Gt=te,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),e.pixelStorei(i.UNPACK_SKIP_ROWS,J),e.texSubImage2D(i.TEXTURE_2D,0,xe,J,Gt,bt,$,st,S.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function F(N,S,$){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let _t=be(N,S),Lt=S.source;e.bindTexture(st,N.__webglTexture,i.TEXTURE0+$);let Ft=n.get(Lt);if(Lt.version!==Ft.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let bt=Ie.getPrimaries(Ie.workingColorSpace),kt=S.colorSpace===Di?null:Ie.getPrimaries(S.colorSpace),Yt=S.colorSpace===Di||bt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let vt=_(S.image,!1,r.maxTextureSize);vt=oe(S,vt);let Bt=s.convert(S.format,S.colorSpace),zt=s.convert(S.type),Ot=x(S.internalFormat,Bt,zt,S.normalized,S.colorSpace,S.isVideoTexture);ye(st,S);let wt,ae=S.mipmaps,te=S.isVideoTexture!==!0,xe=Ft.__version===void 0||_t===!0,J=Lt.dataReady,Gt=C(S,vt);if(S.isDepthTexture)Ot=T(S.format===nr,S.type),xe&&(te?e.texStorage2D(i.TEXTURE_2D,1,Ot,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,vt.width,vt.height,0,Bt,zt,null));else if(S.isDataTexture)if(ae.length>0){te&&xe&&e.texStorage2D(i.TEXTURE_2D,Gt,Ot,ae[0].width,ae[0].height);for(let bt=0,kt=ae.length;bt<kt;bt++)wt=ae[bt],te?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Bt,zt,wt.data):e.texImage2D(i.TEXTURE_2D,bt,Ot,wt.width,wt.height,0,Bt,zt,wt.data);S.generateMipmaps=!1}else te?(xe&&e.texStorage2D(i.TEXTURE_2D,Gt,Ot,vt.width,vt.height),J&&O(S,vt,Bt,zt)):e.texImage2D(i.TEXTURE_2D,0,Ot,vt.width,vt.height,0,Bt,zt,vt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){te&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Ot,ae[0].width,ae[0].height,vt.depth);for(let bt=0,kt=ae.length;bt<kt;bt++)if(wt=ae[bt],S.format!==Kn)if(Bt!==null)if(te){if(J)if(S.layerUpdates.size>0){let Yt=gh(wt.width,wt.height,S.format,S.type);for(let Et of S.layerUpdates){let ce=wt.data.subarray(Et*Yt/wt.data.BYTES_PER_ELEMENT,(Et+1)*Yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Et,wt.width,wt.height,1,Bt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,wt.width,wt.height,vt.depth,Bt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Ot,wt.width,wt.height,vt.depth,0,wt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,wt.width,wt.height,vt.depth,Bt,zt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Ot,wt.width,wt.height,vt.depth,0,Bt,zt,wt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{te&&xe&&e.texStorage2D(i.TEXTURE_2D,Gt,Ot,ae[0].width,ae[0].height);for(let bt=0,kt=ae.length;bt<kt;bt++)wt=ae[bt],S.format!==Kn?Bt!==null?te?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Bt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Ot,wt.width,wt.height,0,wt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Bt,zt,wt.data):e.texImage2D(i.TEXTURE_2D,bt,Ot,wt.width,wt.height,0,Bt,zt,wt.data)}else if(S.isDataArrayTexture)if(te){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Ot,vt.width,vt.height,vt.depth),J)if(S.layerUpdates.size>0){let bt=gh(vt.width,vt.height,S.format,S.type);for(let kt of S.layerUpdates){let Yt=vt.data.subarray(kt*bt/vt.data.BYTES_PER_ELEMENT,(kt+1)*bt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,vt.width,vt.height,1,Bt,zt,Yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Bt,zt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,vt.width,vt.height,vt.depth,0,Bt,zt,vt.data);else if(S.isData3DTexture)te?(xe&&e.texStorage3D(i.TEXTURE_3D,Gt,Ot,vt.width,vt.height,vt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Bt,zt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,vt.width,vt.height,vt.depth,0,Bt,zt,vt.data);else if(S.isFramebufferTexture){if(xe)if(te)e.texStorage2D(i.TEXTURE_2D,Gt,Ot,vt.width,vt.height);else{let bt=vt.width,kt=vt.height;for(let Yt=0;Yt<Gt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Ot,bt,kt,0,Bt,zt,null),bt>>=1,kt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),vt.parentNode!==bt){bt.appendChild(vt),f.add(S),bt.onpaint=kt=>{let Yt=kt.changedElements;for(let Et of f)Yt.includes(Et.image)&&(Et.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,vt);else{let Yt=i.RGBA,Et=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Et,ce,vt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(te&&xe){let bt=fe(ae[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Ot,bt.width,bt.height)}for(let bt=0,kt=ae.length;bt<kt;bt++)wt=ae[bt],te?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Bt,zt,wt):e.texImage2D(i.TEXTURE_2D,bt,Ot,Bt,zt,wt);S.generateMipmaps=!1}else if(te){if(xe){let bt=fe(vt);e.texStorage2D(i.TEXTURE_2D,Gt,Ot,bt.width,bt.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,zt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Bt,zt,vt);d(S)&&E(st),Ft.__version=Lt.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function D(N,S,$){if(S.image.length!==6)return;let st=be(N,S),_t=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let Lt=n.get(_t);if(_t.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+$);let Ft=Ie.getPrimaries(Ie.workingColorSpace),yt=S.colorSpace===Di?null:Ie.getPrimaries(S.colorSpace),vt=S.colorSpace===Di||Ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Bt=S.isCompressedTexture||S.image[0].isCompressedTexture,zt=S.image[0]&&S.image[0].isDataTexture,Ot=[];for(let Et=0;Et<6;Et++)!Bt&&!zt?Ot[Et]=_(S.image[Et],!0,r.maxCubemapSize):Ot[Et]=zt?S.image[Et].image:S.image[Et],Ot[Et]=oe(S,Ot[Et]);let wt=Ot[0],ae=s.convert(S.format,S.colorSpace),te=s.convert(S.type),xe=x(S.internalFormat,ae,te,S.normalized,S.colorSpace),J=S.isVideoTexture!==!0,Gt=Lt.__version===void 0||st===!0,bt=_t.dataReady,kt=C(S,wt);ye(i.TEXTURE_CUBE_MAP,S);let Yt;if(Bt){J&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,xe,wt.width,wt.height);for(let Et=0;Et<6;Et++){Yt=Ot[Et].mipmaps;for(let ce=0;ce<Yt.length;ce++){let se=Yt[ce];S.format!==Kn?ae!==null?J?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,se.width,se.height,ae,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,xe,se.width,se.height,0,se.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,se.width,se.height,ae,te,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,xe,se.width,se.height,0,ae,te,se.data)}}}else{if(Yt=S.mipmaps,J&&Gt){Yt.length>0&&kt++;let Et=fe(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,xe,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(zt){J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Ot[Et].width,Ot[Et].height,ae,te,Ot[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,xe,Ot[Et].width,Ot[Et].height,0,ae,te,Ot[Et].data);for(let ce=0;ce<Yt.length;ce++){let Ue=Yt[ce].image[Et].image;J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,Ue.width,Ue.height,ae,te,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,xe,Ue.width,Ue.height,0,ae,te,Ue.data)}}else{J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ae,te,Ot[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,xe,ae,te,Ot[Et]);for(let ce=0;ce<Yt.length;ce++){let se=Yt[ce];J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,ae,te,se.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,xe,ae,te,se.image[Et])}}}d(S)&&E(i.TEXTURE_CUBE_MAP),Lt.__version=_t.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Y(N,S,$,st,_t,Lt){let Ft=s.convert($.format,$.colorSpace),yt=s.convert($.type),vt=x($.internalFormat,Ft,yt,$.normalized,$.colorSpace),Bt=n.get(S),zt=n.get($);if(zt.__renderTarget=S,!Bt.__hasExternalTextures){let Ot=Math.max(1,S.width>>Lt),wt=Math.max(1,S.height>>Lt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Lt,vt,Ot,wt,S.depth,0,Ft,yt,null):e.texImage2D(_t,Lt,vt,Ot,wt,0,Ft,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,_t,zt.__webglTexture,0,Nt(S)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,_t,zt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),S.depthBuffer){let st=S.depthTexture,_t=st&&st.isDepthTexture?st.type:null,Lt=T(S.stencilBuffer,_t),Ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(S),Lt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(S),Lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,N)}else{let st=S.textures;for(let _t=0;_t<st.length;_t++){let Lt=st[_t],Ft=s.convert(Lt.format,Lt.colorSpace),yt=s.convert(Lt.type),vt=x(Lt.internalFormat,Ft,yt,Lt.normalized,Lt.colorSpace);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(S),vt,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(S),vt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,vt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(N,S,$){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(S.depthTexture);if(_t.__renderTarget=S,(!_t.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),st){if(_t.__webglInit===void 0&&(_t.__webglInit=!0,S.depthTexture.addEventListener("dispose",U)),_t.__webglTexture===void 0){_t.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S.depthTexture);let Bt=s.convert(S.depthTexture.format),zt=s.convert(S.depthTexture.type),Ot;S.depthTexture.format===ui?Ot=i.DEPTH_COMPONENT24:S.depthTexture.format===nr&&(Ot=i.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ot,S.width,S.height,0,Bt,zt,null)}}else j(S.depthTexture,0);let Lt=_t.__webglTexture,Ft=Nt(S),yt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,vt=S.depthTexture.format===nr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,yt,Lt,0,Ft):i.framebufferTexture2D(i.FRAMEBUFFER,vt,yt,Lt,0);else if(S.depthTexture.format===nr)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,yt,Lt,0,Ft):i.framebufferTexture2D(i.FRAMEBUFFER,vt,yt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(N){let S=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==N.depthTexture){let st=N.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let _t=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",_t)};st.addEventListener("dispose",_t),S.__depthDisposeCallback=_t}S.__boundDepthTexture=st}if(N.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let st=0;st<6;st++)It(S.__webglFramebuffer[st],N,st);else{let st=N.texture.mipmaps;st&&st.length>0?It(S.__webglFramebuffer[0],N,0):It(S.__webglFramebuffer,N,0)}else if($){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),gt(S.__webglDepthbuffer[st],N,!1);else{let _t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Lt)}}else{let st=N.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),gt(S.__webglDepthbuffer,N,!1);else{let _t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(N,S,$){let st=n.get(N);S!==void 0&&Y(st.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&W(N)}function nt(N){let S=N.texture,$=n.get(N),st=n.get(S);N.addEventListener("dispose",v);let _t=N.textures,Lt=N.isWebGLCubeRenderTarget===!0,Ft=_t.length>1;if(Ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,o.memory.textures++),Lt){$.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[yt]=[];for(let vt=0;vt<S.mipmaps.length;vt++)$.__webglFramebuffer[yt][vt]=i.createFramebuffer()}else $.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)$.__webglFramebuffer[yt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let yt=0,vt=_t.length;yt<vt;yt++){let Bt=n.get(_t[yt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&rt(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let yt=0;yt<_t.length;yt++){let vt=_t[yt];$.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[yt]);let Bt=s.convert(vt.format,vt.colorSpace),zt=s.convert(vt.type),Ot=x(vt.internalFormat,Bt,zt,vt.normalized,vt.colorSpace,N.isXRRenderTarget===!0),wt=Nt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Ot,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,$.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),gt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ye(i.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)Y($.__webglFramebuffer[yt][vt],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,vt);else Y($.__webglFramebuffer[yt],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);d(S)&&E(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let yt=0,vt=_t.length;yt<vt;yt++){let Bt=_t[yt],zt=n.get(Bt),Ot=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,zt.__webglTexture),ye(Ot,Bt),Y($.__webglFramebuffer,N,Bt,i.COLOR_ATTACHMENT0+yt,Ot,0),d(Bt)&&E(Ot)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(yt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,st.__webglTexture),ye(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let vt=0;vt<S.mipmaps.length;vt++)Y($.__webglFramebuffer[vt],N,S,i.COLOR_ATTACHMENT0,yt,vt);else Y($.__webglFramebuffer,N,S,i.COLOR_ATTACHMENT0,yt,0);d(S)&&E(yt),e.unbindTexture()}N.depthBuffer&&W(N)}function xt(N){let S=N.textures;for(let $=0,st=S.length;$<st;$++){let _t=S[$];if(d(_t)){let Lt=P(N),Ft=n.get(_t).__webglTexture;e.bindTexture(Lt,Ft),E(Lt),e.unbindTexture()}}}let Mt=[],Rt=[];function $t(N){if(N.samples>0){if(rt(N)===!1){let S=N.textures,$=N.width,st=N.height,_t=i.COLOR_BUFFER_BIT,Lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(N),yt=S.length>1;if(yt)for(let Bt=0;Bt<S.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let vt=N.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Bt=0;Bt<S.length;Bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let zt=n.get(S[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,$,st,0,0,$,st,_t,i.NEAREST),c===!0&&(Mt.length=0,Rt.length=0,Mt.push(i.COLOR_ATTACHMENT0+Bt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(Mt.push(Lt),Rt.push(Lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Bt=0;Bt<S.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let zt=n.get(S[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let S=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Nt(N){return Math.min(r.maxSamples,N.samples)}function rt(N){let S=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function b(N){let S=o.render.frame;u.get(N)!==S&&(u.set(N,S),N.update())}function oe(N,S){let $=N.colorSpace,st=N.format,_t=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Ns&&$!==Di&&(Ie.getTransfer($)===ke?(st!==Kn||_t!==On)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",$)),S}function fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=dt,this.resetTextureUnits=Q,this.getTextureUnits=X,this.setTextureUnits=K,this.setTexture2D=j,this.setTexture2DArray=ot,this.setTexture3D=ft,this.setTextureCube=St,this.rebindTextures=pt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=rt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Mx(i,t){function e(n,r=Di){let s,o=Ie.getTransfer(r);if(n===On)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Kn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===lh)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===io||n===ro||n===so||n===oo)if(o===ke)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===rl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===ol||n===al||n===ll||n===cl||n===ao||n===hl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sl||n===ol)return o===ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===al)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return s.COMPRESSED_R11_EAC;if(n===cl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return s.COMPRESSED_RG11_EAC;if(n===hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===yl||n===xl||n===vl||n===Sl||n===Ml||n===bl||n===wl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===El||n===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Tl)return o===ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===lo||n===Pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Cl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:bx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends ii{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,y=null,M=typeof XRWebGLBinding<"u",_=new Ph,d={},E=e.getContextAttributes(),P=null,x=null,T=[],C=[],U=new Ct,v=null,A=null,k=new In;k.viewport=new Qe;let q=new In;q.viewport=new Qe;let H=[k,q],Q=new Ha,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let O=T[G];return O===void 0&&(O=new ns,T[G]=O),O.getTargetRaySpace()},this.getControllerGrip=function(G){let O=T[G];return O===void 0&&(O=new ns,T[G]=O),O.getGripSpace()},this.getHand=function(G){let O=T[G];return O===void 0&&(O=new ns,T[G]=O),O.getHandSpace()};function dt(G){let O=C.indexOf(G.inputSource);if(O===-1)return;let F=T[O];F!==void 0&&(F.update(G.inputSource,G.frame,l||o),F.dispatchEvent({type:G.type,data:G.inputSource}))}function et(){r.removeEventListener("select",dt),r.removeEventListener("selectstart",dt),r.removeEventListener("selectend",dt),r.removeEventListener("squeeze",dt),r.removeEventListener("squeezestart",dt),r.removeEventListener("squeezeend",dt),r.removeEventListener("end",et),r.removeEventListener("inputsourceschange",j);for(let G=0;G<T.length;G++){let O=C[G];O!==null&&(C[G]=null,T[G].disconnect(O))}X=null,K=null,_.reset();for(let G in d)delete d[G];if(t.setRenderTarget(P),p=null,h=null,f=null,r=null,x=null,be.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(U.width,U.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(P=t.getRenderTarget(),r.addEventListener("select",dt),r.addEventListener("selectstart",dt),r.addEventListener("selectend",dt),r.addEventListener("squeeze",dt),r.addEventListener("squeezestart",dt),r.addEventListener("squeezeend",dt),r.addEventListener("end",et),r.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(U),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,D=null,Y=null;E.depth&&(Y=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=E.stencil?nr:ui,D=E.stencil?gs:oi);let gt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(gt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Fn(h.textureWidth,h.textureHeight,{format:Kn,type:On,depthTexture:new Xi(h.textureWidth,h.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let F={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,F),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(G){for(let O=0;O<G.removed.length;O++){let F=G.removed[O],D=C.indexOf(F);D>=0&&(C[D]=null,T[D].disconnect(F))}for(let O=0;O<G.added.length;O++){let F=G.added[O],D=C.indexOf(F);if(D===-1){for(let gt=0;gt<T.length;gt++)if(gt>=C.length){C.push(F),D=gt;break}else if(C[gt]===null){C[gt]=F,D=gt;break}if(D===-1)break}let Y=T[D];Y&&Y.connect(F)}}let ot=new z,ft=new z;function St(G,O,F){ot.setFromMatrixPosition(O.matrixWorld),ft.setFromMatrixPosition(F.matrixWorld);let D=ot.distanceTo(ft),Y=O.projectionMatrix.elements,gt=F.projectionMatrix.elements,It=Y[14]/(Y[10]-1),W=Y[14]/(Y[10]+1),pt=(Y[9]+1)/Y[5],nt=(Y[9]-1)/Y[5],xt=(Y[8]-1)/Y[0],Mt=(gt[8]+1)/gt[0],Rt=It*xt,$t=It*Mt,Nt=D/(-xt+Mt),rt=Nt*-xt;if(O.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(rt),G.translateZ(Nt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Y[10]===-1)G.projectionMatrix.copy(O.projectionMatrix),G.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let b=It+Nt,oe=W+Nt,fe=Rt-rt,N=$t+(D-rt),S=pt*W/oe*b,$=nt*W/oe*b;G.projectionMatrix.makePerspective(fe,N,S,$,b,oe),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Kt(G,O){O===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(O.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let O=G.near,F=G.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(F=_.depthFar)),Q.near=q.near=k.near=O,Q.far=q.far=k.far=F,(X!==Q.near||K!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),X=Q.near,K=Q.far),Q.layers.mask=G.layers.mask|6,k.layers.mask=Q.layers.mask&-5,q.layers.mask=Q.layers.mask&-3;let D=G.parent,Y=Q.cameras;Kt(Q,D);for(let gt=0;gt<Y.length;gt++)Kt(Y[gt],D);Y.length===2?St(Q,k,q):Q.projectionMatrix.copy(k.projectionMatrix),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Xt(G,Q,D)};function Xt(G,O,F){F===null?G.matrix.copy(O.matrixWorld):(G.matrix.copy(F.matrixWorld),G.matrix.invert(),G.matrix.multiply(O.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(O.projectionMatrix),G.projectionMatrixInverse.copy(O.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Qr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Q)},this.getCameraTexture=function(G){return d[G]};let me=null;function ye(G,O){if(u=O.getViewerPose(l||o),y=O,u!==null){let F=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let D=!1;F.length!==Q.cameras.length&&(Q.cameras.length=0,D=!0);for(let W=0;W<F.length;W++){let pt=F[W],nt=null;if(p!==null)nt=p.getViewport(pt);else{let Mt=f.getViewSubImage(h,pt);nt=Mt.viewport,W===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let xt=H[W];xt===void 0&&(xt=new In,xt.layers.enable(W),xt.viewport=new Qe,H[W]=xt),xt.matrix.fromArray(pt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(pt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(nt.x,nt.y,nt.width,nt.height),W===0&&(Q.matrix.copy(xt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),D===!0&&Q.cameras.push(xt)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let W=f.getDepthInformation(F[0]);W&&W.isValid&&W.texture&&_.init(W,r.renderState)}if(Y&&Y.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let W=0;W<F.length;W++){let pt=F[W].camera;if(pt){let nt=d[pt];nt||(nt=new Vs,d[pt]=nt);let xt=f.getCameraImage(pt);nt.sourceTexture=xt}}}}for(let F=0;F<T.length;F++){let D=C[F],Y=T[F];D!==null&&Y!==void 0&&Y.update(D,O,l||o)}me&&me(G,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),y=null}let be=new Jf;be.setAnimationLoop(ye),this.setAnimationLoop=function(G){me=G},this.dispose=function(){}}},Tx=new Ve,nd=new de;nd.set(-1,0,0,0,1,0,0,0,1);function Ex(i,t){function e(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function n(_,d){d.color.getRGB(_.fogColor.value,dh(i)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,E,P,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),f(_,d)):d.isMeshPhongMaterial?(s(_,d),u(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),h(_,d),d.isMeshPhysicalMaterial&&p(_,d,x)):d.isMeshMatcapMaterial?(s(_,d),y(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),M(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?c(_,d,E,P):d.isSpriteMaterial?l(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,e(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Dn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,e(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Dn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,e(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,e(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);let E=t.get(d),P=E.envMap,x=E.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(x)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(nd),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function c(_,d,E,P){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*E,_.scale.value=P*.5,d.map&&(_.map.value=d.map,e(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function l(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,e(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,e(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function f(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function h(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,E){_.ior.value=d.ior,d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=E.texture,_.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,d){d.matcap&&(_.matcap.value=d.matcap)}function M(_,d){let E=t.get(d).light;_.referencePosition.value.setFromMatrixPosition(E.matrixWorld),_.nearDistance.value=E.shadow.camera.near,_.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ax(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,T){let C=T.program;n.uniformBlockBinding(x,C)}function l(x,T){let C=r[x.id];C===void 0&&(_(x),C=u(x),r[x.id]=C,x.addEventListener("dispose",E));let U=T.program;n.updateUBOMapping(x,U);let v=t.render.frame;s[x.id]!==v&&(h(x),s[x.id]=v)}function u(x){let T=f();x.__bindingPointIndex=T;let C=i.createBuffer(),U=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,U,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,C),C}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return _e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let T=r[x.id],C=x.uniforms,U=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,A=C.length;v<A;v++){let k=C[v];if(Array.isArray(k))for(let q=0,H=k.length;q<H;q++)p(k[q],v,q,U);else p(k,v,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,T,C,U){if(M(x,T,C,U)===!0){let v=x.__offset,A=x.value;if(Array.isArray(A)){let k=0;for(let q=0;q<A.length;q++){let H=A[q],Q=d(H);y(H,x.__data,k),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function y(x,T,C){typeof x=="number"||typeof x=="boolean"?T[0]=x:x.isMatrix3?(T[0]=x.elements[0],T[1]=x.elements[1],T[2]=x.elements[2],T[3]=0,T[4]=x.elements[3],T[5]=x.elements[4],T[6]=x.elements[5],T[7]=0,T[8]=x.elements[6],T[9]=x.elements[7],T[10]=x.elements[8],T[11]=0):ArrayBuffer.isView(x)?T.set(new x.constructor(x.buffer,x.byteOffset,T.length)):x.toArray(T,C)}function M(x,T,C,U){let v=x.value,A=T+"_"+C;if(U[A]===void 0)return typeof v=="number"||typeof v=="boolean"?U[A]=v:ArrayBuffer.isView(v)?U[A]=v.slice():U[A]=v.clone(),!0;{let k=U[A];if(typeof v=="number"||typeof v=="boolean"){if(k!==v)return U[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(k.equals(v)===!1)return k.copy(v),!0}}return!1}function _(x){let T=x.uniforms,C=0,U=16;for(let A=0,k=T.length;A<k;A++){let q=Array.isArray(T[A])?T[A]:[T[A]];for(let H=0,Q=q.length;H<Q;H++){let X=q[H],K=Array.isArray(X.value)?X.value:[X.value];for(let dt=0,et=K.length;dt<et;dt++){let j=K[dt],ot=d(j),ft=C%U,St=ft%ot.boundary,Kt=ft+St;C+=St,Kt!==0&&U-Kt<ot.storage&&(C+=U-Kt),X.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=C,C+=ot.storage}}}let v=C%U;return v>0&&(C+=U-v),x.__size=C,x.__cache={},this}function d(x){let T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=48,T.storage=48):x.isMatrix4?(T.boundary=64,T.storage=64):x.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",x),T}function E(x){let T=x.target;T.removeEventListener("dispose",E);let C=o.indexOf(T.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function P(){for(let x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:P}}var Cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Rx(){return pi===null&&(pi=new da(Cx,16,16,ir,li),pi.name="DFG_LUT",pi.minFilter=Mn,pi.magFilter=Mn,pi.wrapS=Zn,pi.wrapT=Zn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Lh=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=On}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let M=p,_=new Set([tl,Qa,ja]),d=new Set([On,oi,ms,gs,Ja,Ka]),E=new Uint32Array(4),P=new Int32Array(4),x=new z,T=null,C=null,U=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,q=!1,H=null,Q=null,X=null,K=null;this._outputColorSpace=Tn;let dt=0,et=0,j=null,ot=-1,ft=null,St=new Qe,Kt=new Qe,Xt=null,me=new Se(0),ye=0,be=e.width,G=e.height,O=1,F=null,D=null,Y=new Qe(0,0,be,G),gt=new Qe(0,0,be,G),It=!1,W=new is,pt=!1,nt=!1,xt=new Ve,Mt=new z,Rt=new Qe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function rt(){return j===null?O:1}let b=n;function oe(w,Z){return e.getContext(w,Z)}let fe,N,S,$,st,_t,Lt,Ft,yt,vt,Bt,zt,Ot,wt,ae,te,xe,J,Gt,bt,kt,Yt,Et;try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ue,!1),e.addEventListener("webglcontextrestored",Le,!1),e.addEventListener("webglcontextcreationerror",zn,!1),b===null){let Z="webgl2";if(b=oe(Z,w),b===null)throw oe(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(w){throw e.removeEventListener("webglcontextlost",Ue,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",zn,!1),_e("WebGLRenderer: "+w.message),w}function ce(){fe=new F_(b),fe.init(),kt=new Mx(b,fe),N=new E_(b,fe,t,kt),S=new vx(b,fe),N.reversedDepthBuffer&&h&&S.buffers.depth.setReversed(!0),Q=b.createFramebuffer(),X=b.createFramebuffer(),K=b.createFramebuffer(),$=new z_(b),st=new ox,_t=new Sx(b,fe,S,st,N,kt,$),Lt=new U_(k),Ft=new Vm(b),Yt=new w_(b,Ft),yt=new O_(b,Ft,$,Yt),vt=new V_(b,yt,Ft,Yt,$),J=new k_(b,N,_t),ae=new A_(st),Bt=new sx(k,Lt,fe,N,Yt,ae),zt=new Ex(k,st),Ot=new lx,wt=new px(fe),xe=new b_(k,Lt,S,vt,y,c),te=new xx(k,vt,N),Et=new Ax(b,$,N,S),Gt=new T_(b,fe,$),bt=new B_(b,fe,$),$.programs=Bt.programs,k.capabilities=N,k.extensions=fe,k.properties=st,k.renderLists=Ot,k.shadowMap=te,k.state=S,k.info=$}M!==On&&(A=new H_(M,e.width,e.height,a,r,s));let se=new Ih(k,b);this.xr=se,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(be,G,!1))},this.getSize=function(w){return w.set(be,G)},this.setSize=function(w,Z,mt=!0){if(se.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=w,G=Z,e.width=Math.floor(w*O),e.height=Math.floor(Z*O),mt===!0&&(e.style.width=w+"px",e.style.height=Z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,Z)},this.getDrawingBufferSize=function(w){return w.set(be*O,G*O).floor()},this.setDrawingBufferSize=function(w,Z,mt){be=w,G=Z,O=mt,e.width=Math.floor(w*mt),e.height=Math.floor(Z*mt),this.setViewport(0,0,w,Z)},this.setEffects=function(w){if(M===On){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Z=0;Z<w.length;Z++)if(w[Z].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(St)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,Z,mt,at){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,Z,mt,at),S.viewport(St.copy(Y).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,Z,mt,at){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,Z,mt,at),S.scissor(Kt.copy(gt).multiplyScalar(O).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(w){S.setScissorTest(It=w)},this.setOpaqueSort=function(w){F=w},this.setTransparentSort=function(w){D=w},this.getClearColor=function(w){return w.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(w=!0,Z=!0,mt=!0){let at=0;if(w){let ct=!1;if(j!==null){let qt=j.texture.format;ct=_.has(qt)}if(ct){let qt=j.texture.type,Ht=d.has(qt),Wt=xe.getClearColor(),ee=xe.getClearAlpha(),ne=Wt.r,Me=Wt.g,we=Wt.b;Ht?(E[0]=ne,E[1]=Me,E[2]=we,E[3]=ee,b.clearBufferuiv(b.COLOR,0,E)):(P[0]=ne,P[1]=Me,P[2]=we,P[3]=ee,b.clearBufferiv(b.COLOR,0,P))}else at|=b.COLOR_BUFFER_BIT}Z&&(at|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(at|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&b.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ue,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",zn,!1),xe.dispose(),Ot.dispose(),wt.dispose(),st.dispose(),Lt.dispose(),vt.dispose(),Yt.dispose(),Et.dispose(),Bt.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ni),se.removeEventListener("sessionend",xo),_i.stop()};function Ue(w){w.preventDefault(),hh("WebGLRenderer: Context Lost."),q=!0}function Le(){hh("WebGLRenderer: Context Restored."),q=!1;let w=$.autoReset,Z=te.enabled,mt=te.autoUpdate,at=te.needsUpdate,ct=te.type;ce(),$.autoReset=w,te.enabled=Z,te.autoUpdate=mt,te.needsUpdate=at,te.type=ct}function zn(w){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kn(w){let Z=w.target;Z.removeEventListener("dispose",kn),ql(Z)}function ql(w){Ar(w),st.remove(w)}function Ar(w){let Z=st.get(w).programs;Z!==void 0&&(Z.forEach(function(mt){Bt.releaseProgram(mt)}),w.isShaderMaterial&&Bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Z,mt,at,ct,qt){Z===null&&(Z=$t);let Ht=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Wt=$l(w,Z,mt,at,ct);S.setMaterial(at,Ht);let ee=mt.index,ne=1;if(at.wireframe===!0){if(ee=yt.getWireframeAttribute(mt),ee===void 0)return;ne=2}let Me=mt.drawRange,we=mt.attributes.position,ie=Me.start*ne,Fe=(Me.start+Me.count)*ne;qt!==null&&(ie=Math.max(ie,qt.start*ne),Fe=Math.min(Fe,(qt.start+qt.count)*ne)),ee!==null?(ie=Math.max(ie,0),Fe=Math.min(Fe,ee.count)):we!=null&&(ie=Math.max(ie,0),Fe=Math.min(Fe,we.count));let sn=Fe-ie;if(sn<0||sn===1/0)return;Yt.setup(ct,at,Wt,mt,ee);let Ge,He=Gt;if(ee!==null&&(Ge=Ft.get(ee),He=bt,He.setIndex(Ge)),ct.isMesh)at.wireframe===!0?(S.setLineWidth(at.wireframeLinewidth*rt()),He.setMode(b.LINES)):He.setMode(b.TRIANGLES);else if(ct.isLine){let dn=at.linewidth;dn===void 0&&(dn=1),S.setLineWidth(dn*rt()),ct.isLineSegments?He.setMode(b.LINES):ct.isLineLoop?He.setMode(b.LINE_LOOP):He.setMode(b.LINE_STRIP)}else ct.isPoints?He.setMode(b.POINTS):ct.isSprite&&He.setMode(b.TRIANGLES);if(ct.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))He.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let dn=ct._multiDrawStarts,Qt=ct._multiDrawCounts,Sn=ct._multiDrawCount,Pe=ee?Ft.get(ee).bytesPerElement:1,un=st.get(at).currentProgram.getUniforms();for(let Nn=0;Nn<Sn;Nn++)un.setValue(b,"_gl_DrawID",Nn),He.render(dn[Nn]/Pe,Qt[Nn])}else if(ct.isInstancedMesh)He.renderInstances(ie,sn,ct.count);else if(mt.isInstancedBufferGeometry){let dn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Qt=Math.min(mt.instanceCount,dn);He.renderInstances(ie,sn,Qt)}else He.render(ie,sn)};function sr(w,Z,mt,at){H!==null&&w.isNodeMaterial&&H.setObject(at,w),pt===!0&&ae.setState(w,mt,!1),w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=Dn,w.needsUpdate=!0,Pr(w,Z,at),w.side=Qi,w.needsUpdate=!0,Pr(w,Z,at),w.side=An):Pr(w,Z,at)}this.compile=function(w,Z,mt=null){mt===null&&(mt=w),H!==null&&H.renderStart(w,Z,mt),C=wt.get(mt),C.init(Z),v.push(C),mt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Z.layers)&&(C.pushLight(ct),ct.castShadow&&C.pushShadow(ct))}),w!==mt&&w.traverseVisible(function(ct){ct.isLight&&ct.layers.test(Z.layers)&&(C.pushLight(ct),ct.castShadow&&C.pushShadow(ct))}),C.setupLights(),H!==null&&H.updateLights(C.state.lightsArray),nt=this.localClippingEnabled,pt=ae.init(this.clippingPlanes,nt),pt===!0&&ae.setGlobalState(this.clippingPlanes,Z),H!==null&&te.render(C.state.shadowsArray,mt,Z);let at=new Set;return w.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let qt=ct.material;if(qt)if(Array.isArray(qt))for(let Ht=0;Ht<qt.length;Ht++){let Wt=qt[Ht];sr(Wt,mt,Z,ct),at.add(Wt)}else sr(qt,mt,Z,ct),at.add(qt)}),C=v.pop(),H!==null&&H.renderEnd(),at},this.compileAsync=function(w,Z,mt=null){let at=this.compile(w,Z,mt);return new Promise(ct=>{function qt(){if(at.forEach(function(Ht){let ee=st.get(Ht).currentProgram;(ee===void 0||ee.isReady())&&at.delete(Ht)}),at.size===0){ct(w);return}setTimeout(qt,10)}fe.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let Cr=null;function yo(w){Cr&&Cr(w)}function Ni(){_i.stop()}function xo(){_i.start()}let _i=new Jf;_i.setAnimationLoop(yo),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(w){Cr=w,se.setAnimationLoop(w),w===null?_i.stop():_i.start()},se.addEventListener("sessionstart",Ni),se.addEventListener("sessionend",xo),this.render=function(w,Z){if(Z!==void 0&&Z.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;H!==null&&H.renderStart(w,Z);let mt=se.enabled===!0&&se.isPresenting===!0,at=A!==null&&(j===null||mt)&&A.begin(k,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(Z),Z=se.getCamera()),w.isScene===!0&&w.onBeforeRender(k,w,Z,j),C=wt.get(w,v.length),C.init(Z),C.state.textureUnits=_t.getTextureUnits(),v.push(C),xt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W.setFromProjectionMatrix(xt,ni,Z.reversedDepth),nt=this.localClippingEnabled,pt=ae.init(this.clippingPlanes,nt),T=Ot.get(w,U.length),T.init(),U.push(T),se.enabled===!0&&se.isPresenting===!0){let Ht=k.xr.getDepthSensingMesh();Ht!==null&&Ss(Ht,Z,-1/0,k.sortObjects)}Ss(w,Z,0,k.sortObjects),T.finish(),H!==null&&H.updateLights(C.state.lightsArray),k.sortObjects===!0&&T.sort(F,D),Nt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Nt&&xe.addToRenderList(T,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pt===!0&&ae.beginShadows();let ct=C.state.shadowsArray;if(te.render(ct,w,Z),pt===!0&&ae.endShadows(),(at&&A.hasRenderPass())===!1){let Ht=T.opaque,Wt=T.transmissive;if(C.setupLights(),Z.isArrayCamera){let ee=Z.cameras;if(Wt.length>0)for(let ne=0,Me=ee.length;ne<Me;ne++){let we=ee[ne];Rr(Ht,Wt,w,we)}Nt&&xe.render(w);for(let ne=0,Me=ee.length;ne<Me;ne++){let we=ee[ne];vo(T,w,we,we.viewport)}}else Wt.length>0&&Rr(Ht,Wt,w,Z),Nt&&xe.render(w),vo(T,w,Z)}j!==null&&et===0&&(_t.updateMultisampleRenderTarget(j),_t.updateRenderTargetMipmap(j)),at&&A.end(k),w.isScene===!0&&w.onAfterRender(k,w,Z),Yt.resetDefaultState(),ot=-1,ft=null,v.pop(),v.length>0?(C=v[v.length-1],_t.setTextureUnits(C.state.textureUnits),pt===!0&&ae.setGlobalState(k.clippingPlanes,C.state.camera)):C=null,U.pop(),U.length>0?T=U[U.length-1]:T=null,H!==null&&H.renderEnd()};function Ss(w,Z,mt,at){if(w.visible===!1)return;if(w.layers.test(Z.layers)){if(w.isGroup)mt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Z);else if(w.isLightProbeGrid)C.pushLightProbeGrid(w);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(W)){at&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let Ht=vt.update(w),Wt=w.material;Wt.visible&&T.push(w,Ht,Wt,mt,Rt.z,null,Z)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(W))){let Ht=vt.update(w),Wt=w.material;if(at&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Rt.copy(Ht.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Wt)){let ee=Ht.groups;for(let ne=0,Me=ee.length;ne<Me;ne++){let we=ee[ne],ie=Wt[we.materialIndex];ie&&ie.visible&&T.push(w,Ht,ie,mt,Rt.z,we,Z)}}else Wt.visible&&T.push(w,Ht,Wt,mt,Rt.z,null,Z)}}let qt=w.children;for(let Ht=0,Wt=qt.length;Ht<Wt;Ht++)Ss(qt[Ht],Z,mt,at)}function vo(w,Z,mt,at){let{opaque:ct,transmissive:qt,transparent:Ht}=w;C.setupLightsView(mt),pt===!0&&ae.setGlobalState(k.clippingPlanes,mt),at&&S.viewport(St.copy(at)),ct.length>0&&Ui(ct,Z,mt),qt.length>0&&Ui(qt,Z,mt),Ht.length>0&&Ui(Ht,Z,mt),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Rr(w,Z,mt,at){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[at.id]===void 0){let ie=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[at.id]=new Fn(1,1,{generateMipmaps:!0,type:ie?li:On,minFilter:er,samples:Math.max(4,N.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let qt=C.state.transmissionRenderTarget[at.id],Ht=at.viewport||St;qt.setSize(Ht.z*k.transmissionResolutionScale,Ht.w*k.transmissionResolutionScale);let Wt=k.getRenderTarget(),ee=k.getActiveCubeFace(),ne=k.getActiveMipmapLevel();k.setRenderTarget(qt),k.getClearColor(me),ye=k.getClearAlpha(),ye<1&&k.setClearColor(16777215,.5),k.clear(),Nt&&xe.render(mt);let Me=k.toneMapping;k.toneMapping=si;let we=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),C.setupLightsView(at),pt===!0&&ae.setGlobalState(k.clippingPlanes,at),Ui(w,mt,at),_t.updateMultisampleRenderTarget(qt),_t.updateRenderTargetMipmap(qt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Fe=0,sn=Z.length;Fe<sn;Fe++){let Ge=Z[Fe],{object:He,geometry:dn,material:Qt,group:Sn}=Ge;if(Qt.side===An&&He.layers.test(at.layers)){let Pe=Qt.side;Qt.side=Dn,Qt.needsUpdate=!0,So(He,mt,at,dn,Qt,Sn),Qt.side=Pe,Qt.needsUpdate=!0,ie=!0}}ie===!0&&(_t.updateMultisampleRenderTarget(qt),_t.updateRenderTargetMipmap(qt))}k.setRenderTarget(Wt,ee,ne),k.setClearColor(me,ye),we!==void 0&&(at.viewport=we),k.toneMapping=Me}function Ui(w,Z,mt){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let ct=0,qt=w.length;ct<qt;ct++){let Ht=w[ct],{object:Wt,geometry:ee,group:ne}=Ht,Me=Ht.material;Me.allowOverride===!0&&at!==null&&(Me=at),Wt.layers.test(mt.layers)&&So(Wt,Z,mt,ee,Me,ne)}}function So(w,Z,mt,at,ct,qt){H!==null&&ct.isNodeMaterial&&H.setObject(w,ct),w.onBeforeRender(k,Z,mt,at,ct,qt),w.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ct.onBeforeRender(k,Z,mt,at,w,qt),ct.transparent===!0&&ct.side===An&&ct.forceSinglePass===!1?(ct.side=Dn,ct.needsUpdate=!0,k.renderBufferDirect(mt,Z,at,ct,w,qt),ct.side=Qi,ct.needsUpdate=!0,k.renderBufferDirect(mt,Z,at,ct,w,qt),ct.side=An):k.renderBufferDirect(mt,Z,at,ct,w,qt),w.onAfterRender(k,Z,mt,at,ct,qt)}function Pr(w,Z,mt){Z.isScene!==!0&&(Z=$t);let at=st.get(w),ct=C.state.lights,qt=C.state.shadowsArray,Ht=ct.state.version,Wt=Bt.getParameters(w,ct.state,qt,Z,mt,C.state.lightProbeGridArray),ee=Bt.getProgramCacheKey(Wt),ne=at.programs;at.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Z.environment:null,at.fog=Z.fog;let Me=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;at.envMap=Lt.get(w.envMap||at.environment,Me),at.envMapRotation=at.environment!==null&&w.envMap===null?Z.environmentRotation:w.envMapRotation,ne===void 0&&(w.addEventListener("dispose",kn),ne=new Map,at.programs=ne);let we=ne.get(ee);if(we!==void 0){if(at.currentProgram===we&&at.lightsStateVersion===Ht)return Ms(w,Wt),we}else Wt.uniforms=Bt.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,mt,Wt),w.onBeforeCompile(Wt,k),we=Bt.acquireProgram(Wt,ee),ne.set(ee,we),at.uniforms=Wt.uniforms;let ie=at.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=ae.uniform),Ms(w,Wt),at.needsLights=Ir(w),at.lightsStateVersion=Ht,at.needsLights&&(ie.ambientLightColor.value=ct.state.ambient,ie.lightProbe.value=ct.state.probe,ie.sunLights.value=ct.state.sun,ie.sunLightShadows.value=ct.state.sunShadow,ie.directionalLights.value=ct.state.directional,ie.directionalLightShadows.value=ct.state.directionalShadow,ie.spotLights.value=ct.state.spot,ie.spotLightShadows.value=ct.state.spotShadow,ie.rectAreaLights.value=ct.state.rectArea,ie.ltc_1.value=ct.state.rectAreaLTC1,ie.ltc_2.value=ct.state.rectAreaLTC2,ie.pointLights.value=ct.state.point,ie.pointLightShadows.value=ct.state.pointShadow,ie.hemisphereLights.value=ct.state.hemi,ie.sunShadowMatrix.value=ct.state.sunShadowMatrix,ie.sunShadowCascade.value=ct.state.sunShadowCascade,ie.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,ie.spotLightMatrix.value=ct.state.spotLightMatrix,ie.spotLightMap.value=ct.state.spotLightMap,ie.pointShadowMatrix.value=ct.state.pointShadowMatrix),at.lightProbeGrid=C.state.lightProbeGridArray.length>0,at.currentProgram=we,at.uniformsList=null,we}function Mo(w){if(w.uniformsList===null){let Z=w.currentProgram.getUniforms();w.uniformsList=xs.seqWithValue(Z.seq,w.uniforms)}return w.uniformsList}function Ms(w,Z){let mt=st.get(w);mt.outputColorSpace=Z.outputColorSpace,mt.batching=Z.batching,mt.batchingColor=Z.batchingColor,mt.instancing=Z.instancing,mt.instancingColor=Z.instancingColor,mt.instancingMorph=Z.instancingMorph,mt.skinning=Z.skinning,mt.morphTargets=Z.morphTargets,mt.morphNormals=Z.morphNormals,mt.morphColors=Z.morphColors,mt.morphTargetsCount=Z.morphTargetsCount,mt.numClippingPlanes=Z.numClippingPlanes,mt.numIntersection=Z.numClipIntersection,mt.vertexAlphas=Z.vertexAlphas,mt.vertexTangents=Z.vertexTangents,mt.toneMapping=Z.toneMapping}function Zl(w,Z){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;x.setFromMatrixPosition(Z.matrixWorld);for(let mt=0,at=w.length;mt<at;mt++){let ct=w[mt];if(ct.texture!==null&&ct.boundingBox.containsPoint(x))return ct}return null}function $l(w,Z,mt,at,ct){Z.isScene!==!0&&(Z=$t),_t.resetTextureUnits();let qt=Z.fog,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Z.environment:null,Wt=j===null?k.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ie.workingColorSpace,ee=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ne=Lt.get(at.envMap||Ht,ee),Me=at.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,we=!!mt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ie=!!mt.morphAttributes.position,Fe=!!mt.morphAttributes.normal,sn=!!mt.morphAttributes.color,Ge=si;at.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ge=k.toneMapping);let He=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,dn=He!==void 0?He.length:0,Qt=st.get(at),Sn=C.state.lights;if(pt===!0&&(nt===!0||w!==ft)){let Ye=w===ft&&at.id===ot;ae.setState(at,w,Ye)}let Pe=!1;at.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Sn.state.version||Qt.outputColorSpace!==Wt||ct.isBatchedMesh&&Qt.batching===!1||!ct.isBatchedMesh&&Qt.batching===!0||ct.isBatchedMesh&&Qt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Qt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Qt.instancing===!1||!ct.isInstancedMesh&&Qt.instancing===!0||ct.isSkinnedMesh&&Qt.skinning===!1||!ct.isSkinnedMesh&&Qt.skinning===!0||ct.isInstancedMesh&&Qt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Qt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Qt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Qt.instancingMorph===!1&&ct.morphTexture!==null||Qt.envMap!==ne||at.fog===!0&&Qt.fog!==qt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ae.numPlanes||Qt.numIntersection!==ae.numIntersection)||Qt.vertexAlphas!==Me||Qt.vertexTangents!==we||Qt.morphTargets!==ie||Qt.morphNormals!==Fe||Qt.morphColors!==sn||Qt.toneMapping!==Ge||Qt.morphTargetsCount!==dn||!!Qt.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(Pe=!0):(Pe=!0,Qt.__version=at.version);let un=Qt.currentProgram;Pe===!0&&(un=Pr(at,Z,ct),H&&at.isNodeMaterial&&H.onUpdateProgram(at,un,Qt));let Nn=!1,We=!1,yi=!1,ze=un.getUniforms(),Ze=Qt.uniforms;if(S.useProgram(un.program)&&(Nn=!0,We=!0,yi=!0),at.id!==ot&&(ot=at.id,We=!0),Qt.needsLights){let Ye=Zl(C.state.lightProbeGridArray,ct);Qt.lightProbeGrid!==Ye&&(Qt.lightProbeGrid=Ye,We=!0)}if(Nn||ft!==w){S.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ze.setValue(b,"projectionMatrix",w.projectionMatrix),ze.setValue(b,"viewMatrix",w.matrixWorldInverse);let jn=ze.map.cameraPosition;jn!==void 0&&jn.setValue(b,Mt.setFromMatrixPosition(w.matrixWorld)),N.logarithmicDepthBuffer&&ze.setValue(b,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ze.setValue(b,"isOrthographic",w.isOrthographicCamera===!0),ft!==w&&(ft=w,We=!0,yi=!0)}if(Qt.needsLights&&(Sn.state.sunShadowMap.length>0&&ze.setValue(b,"sunShadowMap",Sn.state.sunShadowMap,_t),Sn.state.directionalShadowMap.length>0&&ze.setValue(b,"directionalShadowMap",Sn.state.directionalShadowMap,_t),Sn.state.spotShadowMap.length>0&&ze.setValue(b,"spotShadowMap",Sn.state.spotShadowMap,_t),Sn.state.pointShadowMap.length>0&&ze.setValue(b,"pointShadowMap",Sn.state.pointShadowMap,_t)),ct.isSkinnedMesh){ze.setOptional(b,ct,"bindMatrix"),ze.setOptional(b,ct,"bindMatrixInverse");let Ye=ct.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ze.setValue(b,"boneTexture",Ye.boneTexture,_t))}ct.isBatchedMesh&&(ze.setOptional(b,ct,"batchingTexture"),ze.setValue(b,"batchingTexture",ct._matricesTexture,_t),ze.setOptional(b,ct,"batchingIdTexture"),ze.setValue(b,"batchingIdTexture",ct._indirectTexture,_t),ze.setOptional(b,ct,"batchingColorTexture"),ct._colorsTexture!==null&&ze.setValue(b,"batchingColorTexture",ct._colorsTexture,_t));let ci=mt.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&J.update(ct,mt,un),(We||Qt.receiveShadow!==ct.receiveShadow)&&(Qt.receiveShadow=ct.receiveShadow,ze.setValue(b,"receiveShadow",ct.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Z.environment!==null&&(Ze.envMapIntensity.value=Z.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=Rx()),We){if(ze.setValue(b,"toneMappingExposure",k.toneMappingExposure),Qt.needsLights&&Jl(Ze,yi),qt&&at.fog===!0&&zt.refreshFogUniforms(Ze,qt),zt.refreshMaterialUniforms(Ze,at,O,G,C.state.transmissionRenderTarget[w.id]),Qt.needsLights&&Qt.lightProbeGrid){let Ye=Qt.lightProbeGrid;Ze.probesSH.value=Ye.texture,Ze.probesMin.value.copy(Ye.boundingBox.min),Ze.probesMax.value.copy(Ye.boundingBox.max),Ze.probesResolution.value.copy(Ye.resolution)}xs.upload(b,Mo(Qt),Ze,_t)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(xs.upload(b,Mo(Qt),Ze,_t),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ze.setValue(b,"center",ct.center),ze.setValue(b,"modelViewMatrix",ct.modelViewMatrix),ze.setValue(b,"normalMatrix",ct.normalMatrix),ze.setValue(b,"modelMatrix",ct.matrixWorld),at.uniformsGroups!==void 0){let Ye=at.uniformsGroups;for(let jn=0,Fi=Ye.length;jn<Fi;jn++){let wo=Ye[jn];Et.update(wo,un),Et.bind(wo,un)}}return un}function Jl(w,Z){w.ambientLightColor.needsUpdate=Z,w.lightProbe.needsUpdate=Z,w.sunLights.needsUpdate=Z,w.sunLightShadows.needsUpdate=Z,w.directionalLights.needsUpdate=Z,w.directionalLightShadows.needsUpdate=Z,w.pointLights.needsUpdate=Z,w.pointLightShadows.needsUpdate=Z,w.spotLights.needsUpdate=Z,w.spotLightShadows.needsUpdate=Z,w.rectAreaLights.needsUpdate=Z,w.hemisphereLights.needsUpdate=Z}function Ir(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return dt},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,Z,mt){let at=st.get(w);at.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=Z,st.get(w.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:mt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Z){let mt=st.get(w);mt.__webglFramebuffer=Z,mt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(w,Z=0,mt=0){j=w,dt=Z,et=mt;let at=null,ct=!1,qt=!1;if(w){let Wt=st.get(w);if(Wt.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(b.FRAMEBUFFER,Wt.__webglFramebuffer),St.copy(w.viewport),Kt.copy(w.scissor),Xt=w.scissorTest,S.viewport(St),S.scissor(Kt),S.setScissorTest(Xt),ot=-1;return}else if(Wt.__webglFramebuffer===void 0)_t.setupRenderTarget(w);else if(Wt.__hasExternalTextures)_t.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Me=w.depthTexture;if(Wt.__boundDepthTexture!==Me){if(Me!==null&&st.has(Me)&&(w.width!==Me.image.width||w.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(w)}}let ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(qt=!0);let ne=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?at=ne[Z][mt]:at=ne[Z],ct=!0):w.samples>0&&_t.useMultisampledRTT(w)===!1?at=st.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?at=ne[mt]:at=ne,St.copy(w.viewport),Kt.copy(w.scissor),Xt=w.scissorTest}else St.copy(Y).multiplyScalar(O).floor(),Kt.copy(gt).multiplyScalar(O).floor(),Xt=It;if(mt!==0&&(at=Q),S.bindFramebuffer(b.FRAMEBUFFER,at)&&S.drawBuffers(w,at),S.viewport(St),S.scissor(Kt),S.setScissorTest(Xt),ct){let Wt=st.get(w.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,mt)}else if(qt){let Wt=Z;for(let ee=0;ee<w.textures.length;ee++){let ne=st.get(w.textures[ee]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+ee,ne.__webglTexture,mt,Wt)}}else if(w!==null&&mt!==0){let Wt=st.get(w.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Wt.__webglTexture,mt)}ot=-1};function bo(w){let Z=st.get(w);return(Z.__readFormat!==w.format||Z.__readType!==w.type)&&(Z.__readFormat=w.format,Z.__readType=w.type,Z.__formatReadable=N.textureFormatReadable(w.format),Z.__typeReadable=N.textureTypeReadable(w.type)),Z}this.readRenderTargetPixels=function(w,Z,mt,at,ct,qt,Ht,Wt=0){if(!(w&&w.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(ee=ee[Ht]),ee){S.bindFramebuffer(b.FRAMEBUFFER,ee);try{let ne=w.textures[Wt],Me=ne.format,we=ne.type;w.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Wt);let ie=bo(ne);if(ie.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=w.width-at&&mt>=0&&mt<=w.height-ct&&b.readPixels(Z,mt,at,ct,kt.convert(Me),kt.convert(we),qt)}finally{let ne=j!==null?st.get(j).__webglFramebuffer:null;S.bindFramebuffer(b.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(w,Z,mt,at,ct,qt,Ht,Wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(ee=ee[Ht]),ee)if(Z>=0&&Z<=w.width-at&&mt>=0&&mt<=w.height-ct){S.bindFramebuffer(b.FRAMEBUFFER,ee);let ne=w.textures[Wt],Me=ne.format,we=ne.type;w.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Wt);let ie=bo(ne);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Fe),b.bufferData(b.PIXEL_PACK_BUFFER,qt.byteLength,b.STREAM_READ),b.readPixels(Z,mt,at,ct,kt.convert(Me),kt.convert(we),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);let sn=j!==null?st.get(j).__webglFramebuffer:null;S.bindFramebuffer(b.FRAMEBUFFER,sn);let Ge=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await xf(b,Ge,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Fe),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,qt),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(Fe),b.deleteSync(Ge),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Z=null,mt=0){let at=Math.pow(2,-mt),ct=Math.floor(w.image.width*at),qt=Math.floor(w.image.height*at),Ht=Z!==null?Z.x:0,Wt=Z!==null?Z.y:0;_t.setTexture2D(w,0),b.copyTexSubImage2D(b.TEXTURE_2D,mt,0,0,Ht,Wt,ct,qt),S.unbindTexture()},this.copyTextureToTexture=function(w,Z,mt=null,at=null,ct=0,qt=0){let Ht,Wt,ee,ne,Me,we,ie,Fe,sn,Ge=w.isCompressedTexture?w.mipmaps[qt]:w.image;if(mt!==null)Ht=mt.max.x-mt.min.x,Wt=mt.max.y-mt.min.y,ee=mt.isBox3?mt.max.z-mt.min.z:1,ne=mt.min.x,Me=mt.min.y,we=mt.isBox3?mt.min.z:0;else{let Ze=Math.pow(2,-ct);Ht=Math.floor(Ge.width*Ze),Wt=Math.floor(Ge.height*Ze),w.isDataArrayTexture?ee=Ge.depth:w.isData3DTexture?ee=Math.floor(Ge.depth*Ze):ee=1,ne=0,Me=0,we=0}at!==null?(ie=at.x,Fe=at.y,sn=at.z):(ie=0,Fe=0,sn=0);let He=kt.convert(Z.format),dn=kt.convert(Z.type),Qt;Z.isData3DTexture?(_t.setTexture3D(Z,0),Qt=b.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(_t.setTexture2DArray(Z,0),Qt=b.TEXTURE_2D_ARRAY):(_t.setTexture2D(Z,0),Qt=b.TEXTURE_2D),S.activeTexture(b.TEXTURE0),S.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Z.flipY),S.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),S.pixelStorei(b.UNPACK_ALIGNMENT,Z.unpackAlignment);let Sn=S.getParameter(b.UNPACK_ROW_LENGTH),Pe=S.getParameter(b.UNPACK_IMAGE_HEIGHT),un=S.getParameter(b.UNPACK_SKIP_PIXELS),Nn=S.getParameter(b.UNPACK_SKIP_ROWS),We=S.getParameter(b.UNPACK_SKIP_IMAGES);S.pixelStorei(b.UNPACK_ROW_LENGTH,Ge.width),S.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ge.height),S.pixelStorei(b.UNPACK_SKIP_PIXELS,ne),S.pixelStorei(b.UNPACK_SKIP_ROWS,Me),S.pixelStorei(b.UNPACK_SKIP_IMAGES,we);let yi=w.isDataArrayTexture||w.isData3DTexture,ze=Z.isDataArrayTexture||Z.isData3DTexture;if(w.isDepthTexture){let Ze=st.get(w),ci=st.get(Z),Ye=st.get(Ze.__renderTarget),jn=st.get(ci.__renderTarget);S.bindFramebuffer(b.READ_FRAMEBUFFER,Ye.__webglFramebuffer),S.bindFramebuffer(b.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Fi=0;Fi<ee;Fi++)yi&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,st.get(w).__webglTexture,ct,we+Fi),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,st.get(Z).__webglTexture,qt,sn+Fi)),b.blitFramebuffer(ne,Me,Ht,Wt,ie,Fe,Ht,Wt,b.DEPTH_BUFFER_BIT,b.NEAREST);S.bindFramebuffer(b.READ_FRAMEBUFFER,null),S.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(ct!==0||w.isRenderTargetTexture||st.has(w)){let Ze=st.get(w),ci=st.get(Z);S.bindFramebuffer(b.READ_FRAMEBUFFER,X),S.bindFramebuffer(b.DRAW_FRAMEBUFFER,K);for(let Ye=0;Ye<ee;Ye++)yi?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ze.__webglTexture,ct,we+Ye):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ze.__webglTexture,ct),ze?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ci.__webglTexture,qt,sn+Ye):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ci.__webglTexture,qt),ct!==0?b.blitFramebuffer(ne,Me,Ht,Wt,ie,Fe,Ht,Wt,b.COLOR_BUFFER_BIT,b.NEAREST):ze?b.copyTexSubImage3D(Qt,qt,ie,Fe,sn+Ye,ne,Me,Ht,Wt):b.copyTexSubImage2D(Qt,qt,ie,Fe,ne,Me,Ht,Wt);S.bindFramebuffer(b.READ_FRAMEBUFFER,null),S.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else ze?w.isDataTexture||w.isData3DTexture?b.texSubImage3D(Qt,qt,ie,Fe,sn,Ht,Wt,ee,He,dn,Ge.data):Z.isCompressedArrayTexture?b.compressedTexSubImage3D(Qt,qt,ie,Fe,sn,Ht,Wt,ee,He,Ge.data):b.texSubImage3D(Qt,qt,ie,Fe,sn,Ht,Wt,ee,He,dn,Ge):w.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,qt,ie,Fe,Ht,Wt,He,dn,Ge.data):w.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,qt,ie,Fe,Ge.width,Ge.height,He,Ge.data):b.texSubImage2D(b.TEXTURE_2D,qt,ie,Fe,Ht,Wt,He,dn,Ge);S.pixelStorei(b.UNPACK_ROW_LENGTH,Sn),S.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Pe),S.pixelStorei(b.UNPACK_SKIP_PIXELS,un),S.pixelStorei(b.UNPACK_SKIP_ROWS,Nn),S.pixelStorei(b.UNPACK_SKIP_IMAGES,We),qt===0&&Z.generateMipmaps&&b.generateMipmap(Qt),S.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&_t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_t.setTextureCube(w,0):w.isData3DTexture?_t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_t.setTexture2DArray(w,0):_t.setTexture2D(w,0),S.unbindTexture()},this.resetState=function(){dt=0,et=0,j=null,S.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var id={type:"change"},Uh={type:"start"},sd={type:"end"},Vl=new Wi,rd=new Un,Px=Math.cos(70*Nl.DEG2RAD),gn=new z,Bn=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dh=1e-6,Nh=class extends xr{constructor(t,e=null){super(t,e),this.state=Xe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ke,this._lastTargetPosition=new z,this._quat=new Ke().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new z,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new z,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lx.bind(this),this._onPointerDown=Ix.bind(this),this._onPointerUp=Dx.bind(this),this._onContextMenu=kx.bind(this),this._onMouseWheel=Fx.bind(this),this._onKeyDown=Ox.bind(this),this._onTouchStart=Bx.bind(this),this._onTouchMove=zx.bind(this),this._onMouseDown=Nx.bind(this),this._onMouseMove=Ux.bind(this),this._interceptControlDown=Vx.bind(this),this._interceptControlUp=Gx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(id),this.update(),this.state=Xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),r<-Math.PI?r+=Bn:r>Math.PI&&(r-=Bn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=gn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<Px?this.object.lookAt(this.target):(rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(rd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dh||this._lastTargetPosition.distanceToSquared(this.target)>Dh?(this.dispatchEvent(id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;gn.copy(r).sub(this.target);let s=gn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ix(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Lx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sd),this.state=Xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Nx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xe.DOLLY;break;case Ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}break;case Ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Uh)}function Ux(i){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sd))}function Ox(i){this.enabled!==!1&&this._handleKeyDown(i)}function Bx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Xe.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xe.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Uh)}function zx(i){switch(this._trackPointer(i),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xe.NONE}}function kx(i){this.enabled!==!1&&i.preventDefault()}function Vx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Tr=new hs,cn=new z,rr=new z,tn=new Ke,od={X:new z(1,0,0),Y:new z(0,1,0),Z:new z(0,0,1)},Fh={type:"change"},ad={type:"mouseDown",mode:null},ld={type:"mouseUp",mode:null},cd={type:"objectChange"},Bh=class extends xr{constructor(t,e=null){super(void 0,e);let n=new zh(this);this._root=n;let r=new kh;this._gizmo=r,n.add(r);let s=new Vh;this._plane=s,n.add(s);let o=this;function a(P,x){let T=x;Object.defineProperty(o,P,{get:function(){return T!==void 0?T:x},set:function(C){T!==C&&(T=C,s[P]=C,r[P]=C,o.dispatchEvent({type:P+"-changed",value:C}),o.dispatchEvent(Fh))}}),o[P]=x,s[P]=x,r[P]=x}a("camera",t),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new z,l=new z,u=new Ke,f=new Ke,h=new z,p=new Ke,y=new z,M=new z,_=new z,d=0,E=new z;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",f),a("cameraPosition",h),a("cameraQuaternion",p),a("pointStart",y),a("pointEnd",M),a("rotationAxis",_),a("rotationAngle",d),a("eye",E),this._offset=new z,this._startNorm=new z,this._endNorm=new z,this._cameraScale=new z,this._parentPosition=new z,this._parentQuaternion=new Ke,this._parentQuaternionInv=new Ke,this._parentScale=new z,this._worldScaleStart=new z,this._worldQuaternionInv=new Ke,this._worldScale=new z,this._positionStart=new z,this._quaternionStart=new Ke,this._scaleStart=new z,this._getPointer=Hx.bind(this),this._onPointerDown=Xx.bind(this),this._onPointerHover=Wx.bind(this),this._onPointerMove=Yx.bind(this),this._onPointerUp=qx.bind(this),e!==null&&this.connect(e)}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Tr.setFromCamera(t,this.camera);let e=Oh(this._gizmo.picker[this.mode],Tr);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Tr.setFromCamera(t,this.camera);let e=Oh(this._plane,Tr,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,ad.mode=this.mode,this.dispatchEvent(ad)}}pointerMove(t){let e=this.axis,n=this.mode,r=this.object,s=this.space;if(n==="scale"?s="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(s="world"),r===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Tr.setFromCamera(t,this.camera);let o=Oh(this._plane,Tr,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(tn.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(cn),e.search("X")!==-1&&(cn.x=Math.round(cn.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(cn.y=Math.round(cn.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(cn.z=Math.round(cn.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(cn)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(n==="scale"){if(e.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),rr.set(a,a,a)}else cn.copy(this.pointStart),rr.copy(this.pointEnd),cn.applyQuaternion(this._worldQuaternionInv),rr.applyQuaternion(this._worldQuaternionInv),rr.divide(cn),e.search("X")===-1&&(rr.x=1),e.search("Y")===-1&&(rr.y=1),e.search("Z")===-1&&(rr.z=1);r.scale.copy(this._scaleStart).multiply(rr),this.scaleSnap&&(e.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(cn.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(cn.copy(this.rotationAxis).cross(this.eye))*a):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(od[e]),cn.copy(od[e]),s==="local"&&cn.applyQuaternion(this.worldQuaternion),cn.cross(this.eye),cn.length()===0?c=!0:this.rotationAngle=this._offset.dot(cn.normalize())*a),(e==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&e!=="E"&&e!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(tn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(tn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Fh),this.dispatchEvent(cd)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(ld.mode=this.mode,this.dispatchEvent(ld)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Fh),this.dispatchEvent(cd),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Tr}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}setColors(t,e,n,r){let s=this._gizmo.materialLib;s.xAxis.color.set(t),s.yAxis.color.set(e),s.zAxis.color.set(n),s.active.color.set(r),s.xAxisTransparent.color.set(t),s.yAxisTransparent.color.set(e),s.zAxisTransparent.color.set(n),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(t),s.yAxis._color&&s.yAxis._color.set(e),s.zAxis._color&&s.zAxis._color.set(n),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(t),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(e),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(n),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function Hx(i){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:i.button};{let t=this.domElement.getBoundingClientRect(),e=this.viewport,n,r,s,o;return e!==null?(n=e.x,r=t.height-e.y-e.w,s=e.z,o=e.w):(n=0,r=0,s=t.width,o=t.height),{x:(i.clientX-t.left-n)/s*2-1,y:-(i.clientY-t.top-r)/o*2+1,button:i.button}}}function Wx(i){if(this.enabled)switch(i.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(i));break}}function Xx(i){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(i)),this.pointerDown(this._getPointer(i)))}function Yx(i){this.enabled&&this.pointerMove(this._getPointer(i))}function qx(i){this.enabled&&(this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(i)))}function Oh(i,t,e){let n=t.intersectObject(i,!0);for(let r=0;r<n.length;r++)if(n[r].object.visible||e)return n[r];return!1}var Gl=new $n,qe=new z(0,1,0),hd=new z(0,0,0),ud=new Ve,Hl=new Ke,Xl=new Ke,gi=new z,Yl=new Ve,mo=new z(1,0,0),Er=new z(0,1,0),go=new z(0,0,1),Wl=new z,fo=new z,po=new z,zh=class extends an{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){let e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),this.parent&&(Yl.copy(this.parent.matrixWorld).invert(),Yl.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},kh=class extends an{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let t=new Jn({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new Ii({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=t.clone();n.opacity=.15;let r=e.clone();r.opacity=.5;let s=t.clone();s.color.setHex(16711680);let o=t.clone();o.color.setHex(65280);let a=t.clone();a.color.setHex(255);let c=t.clone();c.color.setHex(16711680),c.opacity=.5;let l=t.clone();l.color.setHex(65280),l.opacity=.5;let u=t.clone();u.color.setHex(255),u.opacity=.5;let f=t.clone();f.opacity=.25;let h=t.clone();h.color.setHex(16776960),h.opacity=.25;let p=t.clone();p.color.setHex(16776960);let y=t.clone();y.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:p,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let M=new vn(0,.04,.1,12);M.translate(0,.05,0);let _=new ln(.08,.08,.08);_.translate(0,.04,0);let d=new je;d.setAttribute("position",new Ce([0,0,0,1,0,0],3));let E=new vn(.0075,.0075,.5,3);E.translate(0,.25,0);function P(K,dt){let et=new Li(K,.0075,3,64,dt*Math.PI*2);return et.rotateY(Math.PI/2),et.rotateX(Math.PI/2),et}function x(){let K=new je;return K.setAttribute("position",new Ce([0,0,0,1,1,1],3)),K}let T={X:[[new Jt(M,s),[.5,0,0],[0,0,-Math.PI/2]],[new Jt(M,s),[-.5,0,0],[0,0,Math.PI/2]],[new Jt(E,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Jt(M,o),[0,.5,0]],[new Jt(M,o),[0,-.5,0],[Math.PI,0,0]],[new Jt(E,o)]],Z:[[new Jt(M,a),[0,0,.5],[Math.PI/2,0,0]],[new Jt(M,a),[0,0,-.5],[-Math.PI/2,0,0]],[new Jt(E,a),null,[Math.PI/2,0,0]]],XYZ:[[new Jt(new Yi(.1,0),f),[0,0,0]]],XY:[[new Jt(new ln(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new Jt(new ln(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Jt(new ln(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},C={X:[[new Jt(new vn(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new Jt(new vn(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Jt(new vn(.2,0,.6,4),n),[0,.3,0]],[new Jt(new vn(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Jt(new vn(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new Jt(new vn(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new Jt(new Yi(.2,0),n)]],XY:[[new Jt(new ln(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new Jt(new ln(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Jt(new ln(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},U={START:[[new Jt(new Yi(.01,2),r),null,null,null,"helper"]],END:[[new Jt(new Yi(.01,2),r),null,null,null,"helper"]],DELTA:[[new Hn(x(),r),null,null,null,"helper"]],X:[[new Hn(d,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Hn(d,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Hn(d,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},v={XYZE:[[new Jt(P(.5,1),y),null,[0,Math.PI/2,0]]],X:[[new Jt(P(.5,.5),s)]],Y:[[new Jt(P(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new Jt(P(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new Jt(P(.75,1),h),null,[0,Math.PI/2,0]]]},A={AXIS:[[new Hn(d,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},k={XYZE:[[new Jt(new $s(.25,10,8),n)]],X:[[new Jt(new Li(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Jt(new Li(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Jt(new Li(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Jt(new Li(.75,.1,2,24),n)]]},q={X:[[new Jt(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new Jt(E,s),[0,0,0],[0,0,-Math.PI/2]],[new Jt(_,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new Jt(_,o),[0,.5,0]],[new Jt(E,o)],[new Jt(_,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new Jt(_,a),[0,0,.5],[Math.PI/2,0,0]],[new Jt(E,a),[0,0,0],[Math.PI/2,0,0]],[new Jt(_,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new Jt(new ln(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new Jt(new ln(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Jt(new ln(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Jt(new ln(.1,.1,.1),f)]]},H={X:[[new Jt(new vn(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new Jt(new vn(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Jt(new vn(.2,0,.6,4),n),[0,.3,0]],[new Jt(new vn(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Jt(new vn(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new Jt(new vn(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new Jt(new ln(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new Jt(new ln(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Jt(new ln(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Jt(new ln(.2,.2,.2),n),[0,0,0]]]},Q={X:[[new Hn(d,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Hn(d,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Hn(d,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function X(K){let dt=new an;for(let et in K)for(let j=K[et].length;j--;){let ot=K[et][j][0].clone(),ft=K[et][j][1],St=K[et][j][2],Kt=K[et][j][3],Xt=K[et][j][4];ot.name=et,ot.tag=Xt,ft&&ot.position.set(ft[0],ft[1],ft[2]),St&&ot.rotation.set(St[0],St[1],St[2]),Kt&&ot.scale.set(Kt[0],Kt[1],Kt[2]),ot.updateMatrix();let me=ot.geometry.clone();me.applyMatrix4(ot.matrix),ot.geometry=me,ot.renderOrder=1/0,ot.position.set(0,0,0),ot.rotation.set(0,0,0),ot.scale.set(1,1,1),dt.add(ot)}return dt}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=X(T)),this.add(this.gizmo.rotate=X(v)),this.add(this.gizmo.scale=X(q)),this.add(this.picker.translate=X(C)),this.add(this.picker.rotate=X(k)),this.add(this.picker.scale=X(H)),this.add(this.helper.translate=X(U)),this.add(this.helper.rotate=X(A)),this.add(this.helper.scale=X(Q)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){let n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Xl;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(tn.setFromEuler(Gl.set(0,0,0)),o.quaternion.copy(n).multiply(tn),Math.abs(qe.copy(mo).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(tn.setFromEuler(Gl.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(tn),Math.abs(qe.copy(Er).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(tn.setFromEuler(Gl.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(tn),Math.abs(qe.copy(go).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(tn.setFromEuler(Gl.set(0,Math.PI/2,0)),qe.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(ud.lookAt(hd,qe,Er)),o.quaternion.multiply(tn),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),cn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),cn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(cn),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(qe.copy(mo).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(qe.copy(Er).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(qe.copy(go).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(qe.copy(go).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(qe.copy(mo).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(qe.copy(Er).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(Hl.copy(n),qe.copy(this.eye).applyQuaternion(tn.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(ud.lookAt(this.eye,hd,Er)),o.name==="X"&&(tn.setFromAxisAngle(mo,Math.atan2(-qe.y,qe.z)),tn.multiplyQuaternions(Hl,tn),o.quaternion.copy(tn)),o.name==="Y"&&(tn.setFromAxisAngle(Er,Math.atan2(qe.x,qe.z)),tn.multiplyQuaternions(Hl,tn),o.quaternion.copy(tn)),o.name==="Z"&&(tn.setFromAxisAngle(go,Math.atan2(qe.y,qe.x)),tn.multiplyQuaternions(Hl,tn),o.quaternion.copy(tn))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(t)}},Vh=class extends Jt{constructor(){super(new qi(1e5,1e5,2,2),new Jn({visible:!1,wireframe:!0,side:An,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),Wl.copy(mo).applyQuaternion(e==="local"?this.worldQuaternion:Xl),fo.copy(Er).applyQuaternion(e==="local"?this.worldQuaternion:Xl),po.copy(go).applyQuaternion(e==="local"?this.worldQuaternion:Xl),qe.copy(fo),this.mode){case"translate":case"scale":switch(this.axis){case"X":qe.copy(this.eye).cross(Wl),gi.copy(Wl).cross(qe);break;case"Y":qe.copy(this.eye).cross(fo),gi.copy(fo).cross(qe);break;case"Z":qe.copy(this.eye).cross(po),gi.copy(po).cross(qe);break;case"XY":gi.copy(po);break;case"YZ":gi.copy(Wl);break;case"XZ":qe.copy(po),gi.copy(fo);break;case"XYZ":case"E":gi.set(0,0,0);break}break;default:gi.set(0,0,0)}gi.length()===0?this.quaternion.copy(this.cameraQuaternion):(Yl.lookAt(cn.set(0,0,0),gi,qe),this.quaternion.setFromRotationMatrix(Yl)),super.updateMatrixWorld(t)}};var _o=Tn,Gh=class i extends yr{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,r){let s=this,o=new Ks(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(t,function(a){try{e(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(t)}},n,r)}parse(t){let e=this;function n(O,F){if(O.nodeType!==1)return;O.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let D=T(O),Y=!1,gt=null;switch(O.nodeName){case"svg":F=M(O,F);break;case"style":s(O);break;case"g":F=M(O,F);break;case"path":F=M(O,F),O.hasAttribute("d")&&(gt=r(O));break;case"rect":F=M(O,F),gt=c(O);break;case"polygon":F=M(O,F),gt=l(O);break;case"polyline":F=M(O,F),gt=u(O);break;case"circle":F=M(O,F),gt=f(O);break;case"ellipse":F=M(O,F),gt=h(O);break;case"line":F=M(O,F),gt=p(O);break;case"defs":Y=!0;break;case"use":F=M(O,F);let pt=(O.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),nt=O.viewportElement.getElementById(pt);nt?n(nt,F):console.warn("SVGLoader: 'use node' references non-existent node id: "+pt);break;default:}if(gt){F.fill!==void 0&&F.fill!=="none"&&!F.fill.startsWith("url")&&gt.color.setStyle(F.fill,_o),v(gt,ye),K.push(gt);let W=Object.assign({},F);W.strokeWidth=F.strokeWidth*Q(ye),gt.userData={node:O,style:W,transform:ye.clone(),gradients:et}}let It=O.childNodes;for(let W=0;W<It.length;W++){let pt=It[W];Y&&pt.nodeName!=="style"&&pt.nodeName!=="defs"||n(pt,F)}D&&(j.pop(),j.length>0?ye.copy(j[j.length-1]):ye.identity())}function r(O){let F=new ri,D=new Ct,Y=new Ct,gt=new Ct,It=!0,W=!1,pt=O.getAttribute("d");if(pt===""||pt==="none")return null;let nt=pt.match(/[a-df-z][^a-df-z]*/ig);for(let xt=0,Mt=nt.length;xt<Mt;xt++){let Rt=nt[xt],$t=Rt.charAt(0),Nt=Rt.slice(1).trim();It===!0&&(W=!0,It=!1);let rt;switch($t){case"M":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2)D.x=rt[b+0],D.y=rt[b+1],Y.x=D.x,Y.y=D.y,b===0?F.moveTo(D.x,D.y):F.lineTo(D.x,D.y),b===0&&gt.copy(D);break;case"H":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b++)D.x=rt[b],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"V":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b++)D.y=rt[b],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"L":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2)D.x=rt[b+0],D.y=rt[b+1],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"C":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=6)F.bezierCurveTo(rt[b+0],rt[b+1],rt[b+2],rt[b+3],rt[b+4],rt[b+5]),Y.x=rt[b+2],Y.y=rt[b+3],D.x=rt[b+4],D.y=rt[b+5],b===0&&W===!0&&gt.copy(D);break;case"S":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=4)F.bezierCurveTo(_(D.x,Y.x),_(D.y,Y.y),rt[b+0],rt[b+1],rt[b+2],rt[b+3]),Y.x=rt[b+0],Y.y=rt[b+1],D.x=rt[b+2],D.y=rt[b+3],b===0&&W===!0&&gt.copy(D);break;case"Q":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=4)F.quadraticCurveTo(rt[b+0],rt[b+1],rt[b+2],rt[b+3]),Y.x=rt[b+0],Y.y=rt[b+1],D.x=rt[b+2],D.y=rt[b+3],b===0&&W===!0&&gt.copy(D);break;case"T":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2){let fe=_(D.x,Y.x),N=_(D.y,Y.y);F.quadraticCurveTo(fe,N,rt[b+0],rt[b+1]),Y.x=fe,Y.y=N,D.x=rt[b+0],D.y=rt[b+1],b===0&&W===!0&&gt.copy(D)}break;case"A":rt=d(Nt,[3,4],7);for(let b=0,oe=rt.length;b<oe;b+=7){if(rt[b+5]==D.x&&rt[b+6]==D.y)continue;let fe=D.clone();D.x=rt[b+5],D.y=rt[b+6],Y.x=D.x,Y.y=D.y,o(F,rt[b],rt[b+1],rt[b+2],rt[b+3],rt[b+4],fe,D),b===0&&W===!0&&gt.copy(D)}break;case"m":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2)D.x+=rt[b+0],D.y+=rt[b+1],Y.x=D.x,Y.y=D.y,b===0?F.moveTo(D.x,D.y):F.lineTo(D.x,D.y),b===0&&gt.copy(D);break;case"h":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b++)D.x+=rt[b],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"v":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b++)D.y+=rt[b],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"l":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2)D.x+=rt[b+0],D.y+=rt[b+1],Y.x=D.x,Y.y=D.y,F.lineTo(D.x,D.y),b===0&&W===!0&&gt.copy(D);break;case"c":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=6)F.bezierCurveTo(D.x+rt[b+0],D.y+rt[b+1],D.x+rt[b+2],D.y+rt[b+3],D.x+rt[b+4],D.y+rt[b+5]),Y.x=D.x+rt[b+2],Y.y=D.y+rt[b+3],D.x+=rt[b+4],D.y+=rt[b+5],b===0&&W===!0&&gt.copy(D);break;case"s":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=4)F.bezierCurveTo(_(D.x,Y.x),_(D.y,Y.y),D.x+rt[b+0],D.y+rt[b+1],D.x+rt[b+2],D.y+rt[b+3]),Y.x=D.x+rt[b+0],Y.y=D.y+rt[b+1],D.x+=rt[b+2],D.y+=rt[b+3],b===0&&W===!0&&gt.copy(D);break;case"q":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=4)F.quadraticCurveTo(D.x+rt[b+0],D.y+rt[b+1],D.x+rt[b+2],D.y+rt[b+3]),Y.x=D.x+rt[b+0],Y.y=D.y+rt[b+1],D.x+=rt[b+2],D.y+=rt[b+3],b===0&&W===!0&&gt.copy(D);break;case"t":rt=d(Nt);for(let b=0,oe=rt.length;b<oe;b+=2){let fe=_(D.x,Y.x),N=_(D.y,Y.y);F.quadraticCurveTo(fe,N,D.x+rt[b+0],D.y+rt[b+1]),Y.x=fe,Y.y=N,D.x=D.x+rt[b+0],D.y=D.y+rt[b+1],b===0&&W===!0&&gt.copy(D)}break;case"a":rt=d(Nt,[3,4],7);for(let b=0,oe=rt.length;b<oe;b+=7){if(rt[b+5]==0&&rt[b+6]==0)continue;let fe=D.clone();D.x+=rt[b+5],D.y+=rt[b+6],Y.x=D.x,Y.y=D.y,o(F,rt[b],rt[b+1],rt[b+2],rt[b+3],rt[b+4],fe,D),b===0&&W===!0&&gt.copy(D)}break;case"Z":case"z":F.currentPath.autoClose=!0,F.currentPath.curves.length>0&&(D.copy(gt),F.currentPath.currentPoint.copy(D),It=!0);break;default:console.warn(Rt)}W=!1}return F}function s(O){if(!(!O.sheet||!O.sheet.cssRules||!O.sheet.cssRules.length))for(let F=0;F<O.sheet.cssRules.length;F++){let D=O.sheet.cssRules[F];if(D.type!==1)continue;let Y=D.selectorText.split(/,/gm).filter(Boolean).map(gt=>gt.trim());for(let gt=0;gt<Y.length;gt++){let It=Object.fromEntries(Object.entries(D.style).filter(([,W])=>W!==""));dt[Y[gt]]=Object.assign(dt[Y[gt]]||{},It)}}}function o(O,F,D,Y,gt,It,W,pt){if(F==0||D==0){O.lineTo(pt.x,pt.y);return}Y=Y*Math.PI/180,F=Math.abs(F),D=Math.abs(D);let nt=(W.x-pt.x)/2,xt=(W.y-pt.y)/2,Mt=Math.cos(Y)*nt+Math.sin(Y)*xt,Rt=-Math.sin(Y)*nt+Math.cos(Y)*xt,$t=F*F,Nt=D*D,rt=Mt*Mt,b=Rt*Rt,oe=rt/$t+b/Nt;if(oe>1){let vt=Math.sqrt(oe);F=vt*F,D=vt*D,$t=F*F,Nt=D*D}let fe=$t*b+Nt*rt,N=($t*Nt-fe)/fe,S=Math.sqrt(Math.max(0,N));gt===It&&(S=-S);let $=S*F*Rt/D,st=-S*D*Mt/F,_t=Math.cos(Y)*$-Math.sin(Y)*st+(W.x+pt.x)/2,Lt=Math.sin(Y)*$+Math.cos(Y)*st+(W.y+pt.y)/2,Ft=a(1,0,(Mt-$)/F,(Rt-st)/D),yt=a((Mt-$)/F,(Rt-st)/D,(-Mt-$)/F,(-Rt-st)/D)%(Math.PI*2);O.currentPath.absellipse(_t,Lt,F,D,Ft,Ft+yt,It===0,Y)}function a(O,F,D,Y){let gt=O*D+F*Y,It=Math.sqrt(O*O+F*F)*Math.sqrt(D*D+Y*Y),W=Math.acos(Math.max(-1,Math.min(1,gt/It)));return O*Y-F*D<0&&(W=-W),W}function c(O){let F=x(O.getAttribute("x")||0),D=x(O.getAttribute("y")||0),Y=x(O.getAttribute("rx")||O.getAttribute("ry")||0),gt=x(O.getAttribute("ry")||O.getAttribute("rx")||0),It=x(O.getAttribute("width")),W=x(O.getAttribute("height")),pt=1-.551915024494,nt=new ri;return nt.moveTo(F+Y,D),nt.lineTo(F+It-Y,D),(Y!==0||gt!==0)&&nt.bezierCurveTo(F+It-Y*pt,D,F+It,D+gt*pt,F+It,D+gt),nt.lineTo(F+It,D+W-gt),(Y!==0||gt!==0)&&nt.bezierCurveTo(F+It,D+W-gt*pt,F+It-Y*pt,D+W,F+It-Y,D+W),nt.lineTo(F+Y,D+W),(Y!==0||gt!==0)&&nt.bezierCurveTo(F+Y*pt,D+W,F,D+W-gt*pt,F,D+W-gt),nt.lineTo(F,D+gt),(Y!==0||gt!==0)&&nt.bezierCurveTo(F,D+gt*pt,F+Y*pt,D,F+Y,D),nt}function l(O){function F(It,W,pt){let nt=x(W),xt=x(pt);gt===0?Y.moveTo(nt,xt):Y.lineTo(nt,xt),gt++}let D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,Y=new ri,gt=0;return O.getAttribute("points").replace(D,F),Y.currentPath.autoClose=!0,Y}function u(O){function F(It,W,pt){let nt=x(W),xt=x(pt);gt===0?Y.moveTo(nt,xt):Y.lineTo(nt,xt),gt++}let D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,Y=new ri,gt=0;return O.getAttribute("points").replace(D,F),Y.currentPath.autoClose=!1,Y}function f(O){let F=x(O.getAttribute("cx")||0),D=x(O.getAttribute("cy")||0),Y=x(O.getAttribute("r")||0),gt=new fi;gt.absarc(F,D,Y,0,Math.PI*2);let It=new ri;return It.subPaths.push(gt),It}function h(O){let F=x(O.getAttribute("cx")||0),D=x(O.getAttribute("cy")||0),Y=x(O.getAttribute("rx")||0),gt=x(O.getAttribute("ry")||0),It=new fi;It.absellipse(F,D,Y,gt,0,Math.PI*2);let W=new ri;return W.subPaths.push(It),W}function p(O){let F=x(O.getAttribute("x1")||0),D=x(O.getAttribute("y1")||0),Y=x(O.getAttribute("x2")||0),gt=x(O.getAttribute("y2")||0),It=new ri;return It.moveTo(F,D),It.lineTo(Y,gt),It.currentPath.autoClose=!1,It}function y(O){let F="http://www.w3.org/1999/xlink",D=O.querySelectorAll("linearGradient, radialGradient"),Y=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],gt={};for(let W of D){let pt=W.getAttribute("id");if(!pt)continue;let nt={type:W.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},xt=W.getAttributeNS(F,"href")||W.getAttribute("href")||"";xt.startsWith("#")&&(nt.href=xt.substring(1));for(let Rt of Y)W.hasAttribute(Rt)&&(nt.attrs[Rt]=W.getAttribute(Rt));let Mt=W.querySelectorAll("stop");if(Mt.length>0){nt.stops=[];for(let Rt of Mt){let $t=Rt.getAttribute("stop-color");!$t&&Rt.style&&($t=Rt.style["stop-color"]),$t||($t="#000");let Nt=Rt.getAttribute("stop-opacity");(Nt===null||Nt==="")&&Rt.style&&(Nt=Rt.style["stop-opacity"]),Nt=Nt===null||Nt===""||Nt===void 0?1:Math.max(0,Math.min(1,parseFloat(Nt)));let rt=Math.max(0,Math.min(1,parseFloat(Rt.getAttribute("offset")||"0")));nt.stops.push({offset:rt,color:$t,opacity:Nt})}}gt[pt]=nt}function It(W,pt){let nt=gt[W];if(!nt||pt.has(W))return nt;if(pt.add(W),nt.href&&gt[nt.href]){let xt=It(nt.href,pt);if(xt){nt.stops||(nt.stops=xt.stops);for(let Mt in xt.attrs)Mt in nt.attrs||(nt.attrs[Mt]=xt.attrs[Mt])}}return nt}for(let W in gt)It(W,new Set);for(let W in gt){let Rt=function($t){return typeof $t!="string"?0:$t.endsWith("%")?parseFloat($t)/100:x($t)},pt=gt[W],nt=pt.attrs,xt=nt.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Mt={type:pt.type,gradientUnits:xt,spreadMethod:nt.spreadMethod==="reflect"||nt.spreadMethod==="repeat"?nt.spreadMethod:"pad",gradientTransform:null,stops:(pt.stops||[]).slice().sort(($t,Nt)=>$t.offset-Nt.offset)};if(nt.gradientTransform&&(Mt.gradientTransform=new de,U(nt.gradientTransform,Mt.gradientTransform)),pt.type==="linearGradient")Mt.x1=nt.x1!==void 0?Rt(nt.x1):0,Mt.y1=nt.y1!==void 0?Rt(nt.y1):0,Mt.x2=nt.x2!==void 0?Rt(nt.x2):xt==="objectBoundingBox"?1:0,Mt.y2=nt.y2!==void 0?Rt(nt.y2):0;else{let $t=xt==="objectBoundingBox"?.5:0,Nt=xt==="objectBoundingBox"?.5:0;Mt.cx=nt.cx!==void 0?Rt(nt.cx):$t,Mt.cy=nt.cy!==void 0?Rt(nt.cy):$t,Mt.r=nt.r!==void 0?Rt(nt.r):Nt,Mt.fx=nt.fx!==void 0?Rt(nt.fx):Mt.cx,Mt.fy=nt.fy!==void 0?Rt(nt.fy):Mt.cy}et[W]=Mt}}function M(O,F){F=Object.assign({},F);let D={};if(O.hasAttribute("class")){let W=O.getAttribute("class").split(/\s/).filter(Boolean).map(pt=>pt.trim());for(let pt=0;pt<W.length;pt++)D=Object.assign(D,dt["."+W[pt]])}O.hasAttribute("id")&&(D=Object.assign(D,dt["#"+O.getAttribute("id")]));function Y(W,pt,nt){nt===void 0&&(nt=function(Mt){return Mt}),O.hasAttribute(W)&&(F[pt]=nt(O.getAttribute(W))),D[pt]&&(F[pt]=nt(D[pt])),O.style&&O.style[W]!==""&&(F[pt]=nt(O.style[W]))}function gt(W){return Math.max(0,Math.min(1,x(W)))}function It(W){return Math.max(0,x(W))}return Y("fill","fill"),Y("fill-opacity","fillOpacity",gt),Y("fill-rule","fillRule"),Y("opacity","opacity",gt),Y("stroke","stroke"),Y("stroke-opacity","strokeOpacity",gt),Y("stroke-width","strokeWidth",It),Y("stroke-linejoin","strokeLineJoin"),Y("stroke-linecap","strokeLineCap"),Y("stroke-miterlimit","strokeMiterLimit",It),Y("visibility","visibility"),F}function _(O,F){return O-(F-O)}function d(O,F,D){if(typeof O!="string")throw new TypeError("Invalid input: "+typeof O);let Y={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},gt=0,It=1,W=2,pt=3,nt=gt,xt=!0,Mt="",Rt="",$t=[];function Nt(fe,N,S){let $=new SyntaxError('Unexpected character "'+fe+'" at index '+N+".");throw $.partial=S,$}function rt(){Mt!==""&&(Rt===""?$t.push(Number(Mt)):$t.push(Number(Mt)*Math.pow(10,Number(Rt)))),Mt="",Rt=""}let b,oe=O.length;for(let fe=0;fe<oe;fe++){if(b=O[fe],Array.isArray(F)&&F.includes($t.length%D)&&Y.FLAGS.test(b)){nt=It,Mt=b,rt();continue}if(nt===gt){if(Y.WHITESPACE.test(b))continue;if(Y.DIGIT.test(b)||Y.SIGN.test(b)){nt=It,Mt=b;continue}if(Y.POINT.test(b)){nt=W,Mt=b;continue}Y.COMMA.test(b)&&(xt&&Nt(b,fe,$t),xt=!0)}if(nt===It){if(Y.DIGIT.test(b)){Mt+=b;continue}if(Y.POINT.test(b)){Mt+=b,nt=W;continue}if(Y.EXP.test(b)){nt=pt;continue}Y.SIGN.test(b)&&Mt.length===1&&Y.SIGN.test(Mt[0])&&Nt(b,fe,$t)}if(nt===W){if(Y.DIGIT.test(b)){Mt+=b;continue}if(Y.EXP.test(b)){nt=pt;continue}Y.POINT.test(b)&&Mt[Mt.length-1]==="."&&Nt(b,fe,$t)}if(nt===pt){if(Y.DIGIT.test(b)){Rt+=b;continue}if(Y.SIGN.test(b)){if(Rt===""){Rt+=b;continue}Rt.length===1&&Y.SIGN.test(Rt)&&Nt(b,fe,$t)}}Y.WHITESPACE.test(b)?(rt(),nt=gt,xt=!1):Y.COMMA.test(b)?(rt(),nt=gt,xt=!0):Y.SIGN.test(b)?(rt(),nt=It,Mt=b):Y.POINT.test(b)?(rt(),nt=W,Mt=b):Nt(b,fe,$t)}return rt(),$t}let E=["mm","cm","in","pt","pc","px"],P={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function x(O){let F="px";if(typeof O=="string"||O instanceof String)for(let Y=0,gt=E.length;Y<gt;Y++){let It=E[Y];if(O.endsWith(It)){F=It,O=O.substring(0,O.length-It.length);break}}let D;return F==="px"&&e.defaultUnit!=="px"?D=P.in[e.defaultUnit]/e.defaultDPI:(D=P[F][e.defaultUnit],D<0&&(D=P[F].in*e.defaultDPI)),D*parseFloat(O)}function T(O){if(!(O.hasAttribute("transform")||O.nodeName==="use"&&(O.hasAttribute("x")||O.hasAttribute("y"))))return null;let F=C(O);return j.length>0&&F.premultiply(j[j.length-1]),ye.copy(F),j.push(F),F}function C(O){let F=new de;if(O.nodeName==="use"&&(O.hasAttribute("x")||O.hasAttribute("y"))){let D=x(O.getAttribute("x")||0),Y=x(O.getAttribute("y")||0);F.makeTranslation(D,Y)}return O.hasAttribute("transform")&&U(O.getAttribute("transform"),F),F}function U(O,F){let D=ot,Y=O.split(")");for(let gt=Y.length-1;gt>=0;gt--){let It=Y[gt].trim();if(It==="")continue;let W=It.indexOf("("),pt=It.length;if(W>0&&W<pt){let nt=It.slice(0,W),xt=d(It.slice(W+1));switch(D.identity(),nt){case"translate":if(xt.length>=1){let Mt=xt[0],Rt=0;xt.length>=2&&(Rt=xt[1]),D.makeTranslation(Mt,Rt)}break;case"rotate":if(xt.length>=1){let Mt=0,Rt=0,$t=0;Mt=xt[0]*Math.PI/180,xt.length>=3&&(Rt=xt[1],$t=xt[2]),ft.makeTranslation(-Rt,-$t),St.makeRotation(Mt),Kt.multiplyMatrices(St,ft),ft.makeTranslation(Rt,$t),D.multiplyMatrices(ft,Kt)}break;case"scale":if(xt.length>=1){let Mt=xt[0],Rt=Mt;xt.length>=2&&(Rt=xt[1]),D.makeScale(Mt,Rt)}break;case"skewX":xt.length===1&&D.set(1,Math.tan(xt[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":xt.length===1&&D.set(1,0,0,Math.tan(xt[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":xt.length===6&&D.set(xt[0],xt[2],xt[4],xt[1],xt[3],xt[5],0,0,1);break}F.premultiply(D)}}return F}function v(O,F){function D(W){me.set(W.x,W.y,1).applyMatrix3(F),W.set(me.x,me.y)}function Y(W){let pt=W.xRadius,nt=W.yRadius,xt=Math.cos(W.aRotation),Mt=Math.sin(W.aRotation),Rt=new z(pt*xt,pt*Mt,0),$t=new z(-nt*Mt,nt*xt,0),Nt=Rt.applyMatrix3(F),rt=$t.applyMatrix3(F),b=ot.set(Nt.x,rt.x,0,Nt.y,rt.y,0,0,0,1),oe=ft.copy(b).invert(),S=St.copy(oe).transpose().multiply(oe).elements,$=X(S[0],S[1],S[4]),st=Math.sqrt($.rt1),_t=Math.sqrt($.rt2);if(W.xRadius=1/st,W.yRadius=1/_t,W.aRotation=Math.atan2($.sn,$.cs),!((W.aEndAngle-W.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let Ft=ft.set(st,0,0,0,_t,0,0,0,1),yt=St.set($.cs,$.sn,0,-$.sn,$.cs,0,0,0,1),vt=Ft.multiply(yt).multiply(b),Bt=zt=>{let{x:Ot,y:wt}=new z(Math.cos(zt),Math.sin(zt),0).applyMatrix3(vt);return Math.atan2(wt,Ot)};W.aStartAngle=Bt(W.aStartAngle),W.aEndAngle=Bt(W.aEndAngle),A(F)&&(W.aClockwise=!W.aClockwise)}}function gt(W){let pt=q(F),nt=H(F);W.xRadius*=pt,W.yRadius*=nt;let xt=pt>Number.EPSILON?Math.atan2(F.elements[1],F.elements[0]):Math.atan2(-F.elements[3],F.elements[4]);W.aRotation+=xt,A(F)&&(W.aStartAngle*=-1,W.aEndAngle*=-1,W.aClockwise=!W.aClockwise)}let It=O.subPaths;for(let W=0,pt=It.length;W<pt;W++){let xt=It[W].curves;for(let Mt=0;Mt<xt.length;Mt++){let Rt=xt[Mt];Rt.isLineCurve?(D(Rt.v1),D(Rt.v2)):Rt.isCubicBezierCurve?(D(Rt.v0),D(Rt.v1),D(Rt.v2),D(Rt.v3)):Rt.isQuadraticBezierCurve?(D(Rt.v0),D(Rt.v1),D(Rt.v2)):Rt.isEllipseCurve&&(Xt.set(Rt.aX,Rt.aY),D(Xt),Rt.aX=Xt.x,Rt.aY=Xt.y,k(F)?Y(Rt):gt(Rt))}}}function A(O){let F=O.elements;return F[0]*F[4]-F[1]*F[3]<0}function k(O){let F=O.elements,D=F[0]*F[3]+F[1]*F[4];if(D===0)return!1;let Y=q(O),gt=H(O);return Math.abs(D/(Y*gt))>Number.EPSILON}function q(O){let F=O.elements;return Math.sqrt(F[0]*F[0]+F[1]*F[1])}function H(O){let F=O.elements;return Math.sqrt(F[3]*F[3]+F[4]*F[4])}function Q(O){let F=O.elements,D=F[0]*F[4]-F[1]*F[3];return Math.sqrt(Math.abs(D))}function X(O,F,D){let Y,gt,It,W,pt,nt=O+D,xt=O-D,Mt=Math.sqrt(xt*xt+4*F*F);return nt>0?(Y=.5*(nt+Mt),pt=1/Y,gt=O*pt*D-F*pt*F):nt<0?gt=.5*(nt-Mt):(Y=.5*Mt,gt=-.5*Mt),xt>0?It=xt+Mt:It=xt-Mt,Math.abs(It)>2*Math.abs(F)?(pt=-2*F/It,W=1/Math.sqrt(1+pt*pt),It=pt*W):Math.abs(F)===0?(It=1,W=0):(pt=-.5*It/F,It=1/Math.sqrt(1+pt*pt),W=pt*It),xt>0&&(pt=It,It=-W,W=pt),{rt1:Y,rt2:gt,cs:It,sn:W}}let K=[],dt={},et={},j=[],ot=new de,ft=new de,St=new de,Kt=new de,Xt=new Ct,me=new z,ye=new de,be=new DOMParser().parseFromString(t,"image/svg+xml");return y(be),n(be.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:K,gradients:et,xml:be.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,r=null,s=fd.exec(e.fill);if(s){let a=t.userData.gradients&&t.userData.gradients[s[1]];r=Zx(a,t)}let o=new Jn({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1});return r!==null?o.map=r:o.color=n,o}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(fd.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Jn({color:new Se().setStyle(e.stroke,_o),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:An,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,r,s){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(t,e,n,r){let s=[],o=[],a=[];if(i.pointsToStrokeWithBuffers(t,e,n,r,s,o,a)===0)return null;let c=new je;return c.setAttribute("position",new Ce(s,3)),c.setAttribute("normal",new Ce(o,3)),c.setAttribute("uv",new Ce(a,2)),c}static pointsToStrokeWithBuffers(t,e,n,r,s,o,a,c){let l=new Ct,u=new Ct,f=new Ct,h=new Ct,p=new Ct,y=new Ct,M=new Ct,_=new Ct,d=new Ct,E=new Ct,P=new Ct,x=new Ct,T=new Ct,C=new Ct,U=new Ct,v=new Ct,A=new Ct;n=n!==void 0?n:12,r=r!==void 0?r:.001,c=c!==void 0?c:0,t=It(t);let k=t.length;if(k<2)return 0;let q=t[0].equals(t[k-1]),H,Q=t[0],X,K=e.strokeWidth/2,dt=1/(k-1),et=0,j,ot,ft,St,Kt=!1,Xt=0,me=c*3,ye=c*2;be(t[0],t[1],l).multiplyScalar(K),_.copy(t[0]).sub(l),d.copy(t[0]).add(l),E.copy(_),P.copy(d);for(let W=1;W<k;W++){H=t[W],W===k-1?q?X=t[1]:X=void 0:X=t[W+1];let pt=l;if(be(Q,H,pt),f.copy(pt).multiplyScalar(K),x.copy(H).sub(f),T.copy(H).add(f),j=et+dt,ot=!1,X!==void 0){be(H,X,u),f.copy(u).multiplyScalar(K),C.copy(H).sub(f),U.copy(H).add(f),ft=!0,f.subVectors(X,Q),pt.dot(f)<0&&(ft=!1),W===1&&(Kt=ft),f.subVectors(X,H),f.normalize();let nt=Math.abs(pt.dot(f));if(nt>Number.EPSILON){let xt=K/nt;f.multiplyScalar(-xt),h.subVectors(H,Q),p.copy(h).setLength(xt).add(f),v.copy(p).negate();let Mt=p.length(),Rt=h.length();h.divideScalar(Rt),y.subVectors(X,H);let $t=y.length();if(y.divideScalar($t),h.dot(v)<Rt&&y.dot(v)<$t&&(ot=!0),A.copy(p).add(H),v.add(H),ot){let Nt=ft?d:_,rt=(A.x-Nt.x)*(v.y-Nt.y)-(A.y-Nt.y)*(v.x-Nt.x);(ft&&rt<0||!ft&&rt>0)&&v.copy(Nt)}switch(St=!1,ot?ft?(U.copy(v),T.copy(v)):(C.copy(v),x.copy(v)):F(),e.strokeLineJoin){case"bevel":D(ft,ot,j);break;case"round":Y(ft,ot),ft?O(H,x,C,j,0):O(H,U,T,j,1);break;default:let Nt=K*e.strokeMiterLimit/Mt;if(Nt<1)if(e.strokeLineJoin!=="miter-clip"){D(ft,ot,j);break}else Y(ft,ot),ft?(y.subVectors(A,x).multiplyScalar(Nt).add(x),M.subVectors(A,C).multiplyScalar(Nt).add(C),G(x,j,0),G(y,j,0),G(H,j,.5),G(H,j,.5),G(y,j,0),G(M,j,0),G(H,j,.5),G(M,j,0),G(C,j,0)):(y.subVectors(A,T).multiplyScalar(Nt).add(T),M.subVectors(A,U).multiplyScalar(Nt).add(U),G(T,j,1),G(y,j,1),G(H,j,.5),G(H,j,.5),G(y,j,1),G(M,j,1),G(H,j,.5),G(M,j,1),G(U,j,1));else ot?(ft?(G(d,et,1),G(_,et,0),G(A,j,0),G(d,et,1),G(A,j,0),G(v,j,1)):(G(d,et,1),G(_,et,0),G(A,j,1),G(_,et,0),G(v,j,0),G(A,j,1)),ft?C.copy(A):U.copy(A)):ft?(G(x,j,0),G(A,j,0),G(H,j,.5),G(H,j,.5),G(A,j,0),G(C,j,0)):(G(T,j,1),G(A,j,1),G(H,j,.5),G(H,j,.5),G(A,j,1),G(U,j,1)),St=!0;break}}else F()}else F();!q&&W===k-1&&gt(t[0],E,P,ft,!0,et),et=j,Q=H,_.copy(C),d.copy(U)}if(!q)gt(H,x,T,ft,!1,j);else if(ot&&s){let W=A,pt=v;Kt!==ft&&(W=v,pt=A),ft?(St||Kt)&&(pt.toArray(s,0),pt.toArray(s,9),St&&W.toArray(s,3)):(St||!Kt)&&(pt.toArray(s,3),pt.toArray(s,9),St&&W.toArray(s,0))}if(s){let W=[new Ct,new Ct,new Ct],pt=c*3;for(let nt=pt;nt<me;nt+=9)W[0].set(s[nt],s[nt+1]),W[1].set(s[nt+3],s[nt+4]),W[2].set(s[nt+6],s[nt+7]),ls.area(W)<0&&(s[nt+3]=W[0].x,s[nt+4]=W[0].y)}return Xt;function be(W,pt,nt){return nt.subVectors(pt,W),nt.set(-nt.y,nt.x).normalize()}function G(W,pt,nt){s&&(s[me]=W.x,s[me+1]=W.y,s[me+2]=0,o&&(o[me]=0,o[me+1]=0,o[me+2]=1),me+=3,a&&(a[ye]=pt,a[ye+1]=nt,ye+=2)),Xt+=3}function O(W,pt,nt,xt,Mt){l.copy(pt).sub(W).normalize(),u.copy(nt).sub(W).normalize();let Rt=Math.PI,$t=l.dot(u);Math.abs($t)<1&&(Rt=Math.abs(Math.acos($t))),Rt/=n,f.copy(pt);for(let Nt=0,rt=n-1;Nt<rt;Nt++)h.copy(f).rotateAround(W,Rt),G(f,xt,Mt),G(h,xt,Mt),G(W,xt,.5),f.copy(h);G(f,xt,Mt),G(nt,xt,Mt),G(W,xt,.5)}function F(){G(d,et,1),G(_,et,0),G(x,j,0),G(d,et,1),G(x,j,0),G(T,j,1)}function D(W,pt,nt){pt?W?(G(d,et,1),G(_,et,0),G(x,j,0),G(d,et,1),G(x,j,0),G(v,j,1),G(x,nt,0),G(C,nt,0),G(v,nt,.5)):(G(d,et,1),G(_,et,0),G(T,j,1),G(_,et,0),G(v,j,0),G(T,j,1),G(T,nt,1),G(v,nt,0),G(U,nt,1)):W?(G(x,nt,0),G(C,nt,0),G(H,nt,.5)):(G(T,nt,1),G(U,nt,0),G(H,nt,.5))}function Y(W,pt){pt&&(W?(G(d,et,1),G(_,et,0),G(x,j,0),G(d,et,1),G(x,j,0),G(v,j,1),G(x,et,0),G(H,j,.5),G(v,j,1),G(H,j,.5),G(C,et,0),G(v,j,1)):(G(d,et,1),G(_,et,0),G(T,j,1),G(_,et,0),G(v,j,0),G(T,j,1),G(T,et,1),G(v,j,0),G(H,j,.5),G(H,j,.5),G(v,j,0),G(U,et,1)))}function gt(W,pt,nt,xt,Mt,Rt){switch(e.strokeLineCap){case"round":Mt?O(W,nt,pt,Rt,.5):O(W,pt,nt,Rt,.5);break;case"square":if(Mt)l.subVectors(pt,W),u.set(l.y,-l.x),f.addVectors(l,u).add(W),h.subVectors(u,l).add(W),xt?(f.toArray(s,3),h.toArray(s,0),h.toArray(s,9)):(f.toArray(s,3),a[7]===1?h.toArray(s,9):f.toArray(s,9),h.toArray(s,0));else{l.subVectors(nt,W),u.set(l.y,-l.x),f.addVectors(l,u).add(W),h.subVectors(u,l).add(W);let $t=s.length;xt?(f.toArray(s,$t-3),h.toArray(s,$t-6),h.toArray(s,$t-12)):(h.toArray(s,$t-6),f.toArray(s,$t-3),h.toArray(s,$t-12))}break;default:break}}function It(W){let pt=!1;for(let xt=1,Mt=W.length-1;xt<Mt;xt++)if(W[xt].distanceTo(W[xt+1])<r){pt=!0;break}if(!pt)return W;let nt=[];nt.push(W[0]);for(let xt=1,Mt=W.length-1;xt<Mt;xt++)W[xt].distanceTo(W[xt+1])>=r&&nt.push(W[xt]);return nt.push(W[W.length-1]),nt}}},fd=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Zx(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,r=i.gradientUnits==="objectBoundingBox",s=null;if(r&&(s=$x(t,n),s===null))return null;function o(f,h,p){p.set(f,h,1),i.gradientTransform&&p.applyMatrix3(i.gradientTransform),r&&p.set(s.minX+p.x*s.width,s.minY+p.y*s.height,1),n&&p.applyMatrix3(n)}let a=document.createElement("canvas"),c;if(i.type==="linearGradient"){a.width=e,a.height=1;let f=a.getContext("2d"),h=f.createLinearGradient(0,0,e,0);dd(h,i.stops),f.fillStyle=h,f.fillRect(0,0,e,1);let p=new z,y=new z;o(i.x1,i.y1,p),o(i.x2,i.y2,y);let M=y.x-p.x,_=y.y-p.y,d=M*M+_*_||1e-20,E=M/d,P=_/d,x=-(E*p.x+P*p.y);c=new de().set(E,P,x,0,0,.5,0,0,1)}else{let f=i.cx,h=i.cy,p=i.fx,y=i.fy,M=i.r;if(i.gradientTransform){let v=new z;v.set(f,h,1).applyMatrix3(i.gradientTransform),f=v.x,h=v.y,v.set(p,y,1).applyMatrix3(i.gradientTransform),p=v.x,y=v.y}if(r&&(f=s.minX+f*s.width,h=s.minY+h*s.height,p=s.minX+p*s.width,y=s.minY+y*s.height,M=M*Math.sqrt((s.width*s.width+s.height*s.height)/2)),M<=0)return null;a.width=e,a.height=e;let _=a.getContext("2d"),d=f-M,E=h-M,P=2*M,x=e/P;_.setTransform(x,0,0,x,-d*x,-E*x);let T=_.createRadialGradient(p,y,0,f,h,M);dd(T,i.stops),_.fillStyle=T,_.fillRect(d,E,P,P);let C=n?n.clone().invert():new de;c=new de().set(1/P,0,-d/P,0,1/P,-E/P,0,0,1).multiply(C)}let l=new ss(a);l.colorSpace=_o,l.flipY=!1,l.matrixAutoUpdate=!1,l.matrix=c;let u=i.spreadMethod==="reflect"?Jr:i.spreadMethod==="repeat"?$r:Zn;return l.wrapS=u,l.wrapT=u,l}function $x(i,t){let e=t?t.clone().invert():null,n=new Ct,r=new fs;for(let s of i.subPaths)for(let o of s.getPoints())n.copy(o),e&&n.applyMatrix3(e),r.expandByPoint(n);return r.isEmpty()?null:{minX:r.min.x,minY:r.min.y,width:r.max.x-r.min.x,height:r.max.y-r.min.y}}function dd(i,t){let e=new Se;for(let n of t){let r=n.color;if(n.opacity<1){e.setStyle(n.color,_o);let s=/rgb\(([^)]+)\)/.exec(e.getStyle(_o));s&&(r=`rgba(${s[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),r)}}function Jx(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,r=n.count,s;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)s=n.array;else{s=new Float64Array(r*3);for(let x=0;x<r;x++)s[3*x+0]=n.getX(x),s[3*x+1]=n.getY(x),s[3*x+2]=n.getZ(x)}let o=Math.cos(t),a=(1+1e-10)*100,c=r/3,l=new Float64Array(c*3);for(let x=0;x<c;x++){let T=9*x,C=s[T+0],U=s[T+1],v=s[T+2],A=s[T+3],k=s[T+4],q=s[T+5],H=s[T+6],Q=s[T+7],X=s[T+8],K=H-A,dt=Q-k,et=X-q,j=C-A,ot=U-k,ft=v-q,St=dt*ft-et*ot,Kt=et*j-K*ft,Xt=K*ot-dt*j,me=1/(Math.sqrt(St*St+Kt*Kt+Xt*Xt)||1);l[3*x+0]=St*me,l[3*x+1]=Kt*me,l[3*x+2]=Xt*me}let u=new Int32Array(r),f=new Float64Array(r*3),h=1;for(;h<r*2;)h<<=1;let p=h-1,y=new Int32Array(h),M=0;for(let x=0;x<r;x++){let T=3*x,C=Math.trunc(s[T+0]*a),U=Math.trunc(s[T+1]*a),v=Math.trunc(s[T+2]*a),A=(Math.imul(C,73856093)^Math.imul(U,19349663)^Math.imul(v,83492791))&p;for(;;){let k=y[A];if(k===0){let H=3*M;f[H+0]=C,f[H+1]=U,f[H+2]=v,y[A]=M+1,u[x]=M++;break}let q=3*(k-1);if(f[q+0]===C&&f[q+1]===U&&f[q+2]===v){u[x]=k-1;break}A=A+1&p}}let _=new Int32Array(M+1);for(let x=0;x<r;x++)_[u[x]+1]++;for(let x=0;x<M;x++)_[x+1]+=_[x];let d=new Int32Array(r),E=_.slice(0,M);for(let x=0;x<c;x++){let T=3*x;d[E[u[T+0]]++]=x,d[E[u[T+1]]++]=x,d[E[u[T+2]]++]=x}let P=new Float32Array(r*3);for(let x=0;x<c;x++){let T=3*x,C=l[T+0],U=l[T+1],v=l[T+2];for(let A=0;A<3;A++){let k=T+A,q=u[k],H=0,Q=0,X=0;for(let dt=_[q],et=_[q+1];dt<et;dt++){let j=3*d[dt],ot=l[j+0],ft=l[j+1],St=l[j+2];C*ot+U*ft+v*St>o&&(H+=ot,Q+=ft,X+=St)}let K=1/(Math.sqrt(H*H+Q*Q+X*X)||1);P[3*k+0]=H*K,P[3*k+1]=Q*K,P[3*k+2]=X*K}}return e.setAttribute("normal",new En(P,3,!1)),e}async function Kx(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:m}=await import("node:module");var o=m(import.meta.url)}var a=!1;e.setup=function(){if(a)return;a=!0,e.initTBB();function m(L,B,ut=(At=>At)){if(B)for(let At of B)L.push_back(ut(At));return L}function g(L=0){return typeof L!="object"&&(L={segments:L}),{...e._DefaultCircularQuality(),...L}}e.segmentsFor=function(L,B){return e._SegmentsFor(g(B),L)},e.forDivisions=function(L,B){return e._ForDivisions(L,B)};function R(L,B=(ut=>ut)){let ut=[],At=L.size();for(let Vt=0;Vt<At;Vt++)ut.push(B(L.get(Vt)));return ut}function I(L,B,ut){let At=$h(L,B);try{return ut(At)}finally{Jh(At)}}function V(L,B,ut){let At={failed:!1,failure:void 0},Vt=I(L(At),B,le=>ut(le,At));if(At.failed)throw Vt.delete(),At.failure;return Vt}function it(L){return L._IsEmpty()?L.status():"NoError"}function tt(L){let B=it(L);if(B!=="NoError")throw new e.ManifoldError(B)}function lt(L){for(let B of L){let ut=it(B);if(ut!=="NoError"){for(let At of L)At.delete();throw new e.ManifoldError(ut)}}return L}function ht(L){return lt([L])[0]}function Tt(L){return typeof L?.[0]=="number"||typeof L?.x=="number"}function Pt(L){let B=Array.isArray(L)?L:[...L];if(B.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};Tt(B[0])&&(B=[B]);let ut=B.length,At=0,Vt=B!==L;for(let De=0;De<ut;De++){let on=B[De];Array.isArray(on)||(Vt||(B=B.slice(),Vt=!0),on=[...on],B[De]=on),At+=on.length}let le=new Float64Array(At*2),Ae=new Uint32Array(ut+1),ve=0,Re=0;for(let De=0;De<ut;De++){let on=B[De],Be=on.length;for(let vi=0;vi<Be;vi++){let hr=on[vi];Array.isArray(hr)?(le[ve++]=hr[0],le[ve++]=hr[1]):(le[ve++]=hr.x,le[ve++]=hr.y)}Re+=Be,Ae[De+1]=Re}return{points:le,offsets:Ae}}function Dt(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0}:L[0]}function Ut(L){return L[0]instanceof Array?{x:L[0][0],y:L[0][1],z:L[0][2]}:typeof L[0]=="number"?{x:L[0],y:L[1]??0,z:L[2]??0}:L[0]}function jt(L){if(L==="Square")return 0;if(L==="Round")return 1;if(L==="Miter")return 2;if(L==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function re(L,B){if(L.length!==B)throw new TypeError(`Expected matrix with ${B} elements`)}function he(L){for(let B of L)re(B,16);return L.flatMap(B=>[...B])}let ue=e.CrossSection;function ge(L,B){if(L instanceof ue)return B(L);let ut=new e.CrossSection(L);try{return B(ut)}finally{ut.delete()}}e.CrossSection.prototype.translate=function(...L){return this._Translate(Dt(L))},e.CrossSection.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L}):this._Scale(Dt([L]))},e.CrossSection.prototype.transform=function(L){return re(L,9),this._Transform(L)},e.CrossSection.prototype.mirror=function(L){return this._Mirror(Dt([L]))},e.CrossSection.prototype.warp=function(L){return V(B=>function(ut){if(!B.failed)try{let At=Mt(ut,"double"),Vt=Mt(ut+8,"double"),le=[At,Vt];L(le),$t(ut,le[0],"double"),$t(ut+8,le[1],"double")}catch(At){B.failed=!0,B.failure=At}},"vi",B=>this._Warp(B))},e.CrossSection.prototype.warpBatch=function(L){return V(B=>function(ut,At){if(!B.failed)try{let Vt=e.HEAPF64??K;if(!Vt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let le=new Float64Array(Vt.buffer,ut,At*2).slice();L(le,At);let Ae=e.HEAPF64??K;new Float64Array(Ae.buffer,ut,At*2).set(le)}catch(Vt){B.failed=!0,B.failure=Vt}},"vii",B=>this._WarpBatch(B))},e.CrossSection.prototype.decompose=function(){let L=this._Decompose(),B=R(L);return L.delete(),B},e.CrossSection.prototype.bounds=function(){let L=this._Bounds();return{min:["x","y"].map(B=>L.min[B]),max:["x","y"].map(B=>L.max[B])}},e.CrossSection.prototype.centroid=function(){let L=this._Centroid();return[L.x,L.y]},e.CrossSection.prototype.windingNumber=function(L){let B=new e.Vector_vec2;for(let Vt of L)B.push_back(Dt([Vt]));let ut=this._WindingNumber(B);B.delete();let At=R(ut);return ut.delete(),At},e.CrossSection.prototype.offset=function(L,B="Round",ut=2,At=0){return this._Offset(L,jt(B),ut,g(At))},e.CrossSection.prototype.simplify=function(L=0){return this._Simplify(L)},e.CrossSection.prototype.extrude=function(L,B=0,ut=0,At=[1,1],Vt=!1){typeof At=="number"&&(At=[At,At]),At=Dt([At]);let le=this._ToPolygons(),Ae=e._Extrude(le,L,B,ut,At);le.delete();let ve=ht(Ae);if(!Vt)return ve;let Re=ve._Translate({x:0,y:0,z:-L/2});return ve.delete(),Re},e.CrossSection.prototype.revolve=function(L=0,B=360){let ut=this._ToPolygons(),At=e._Revolve(ut,g(L),B);return ut.delete(),ht(At)},e.CrossSection.prototype.sweep=function(L){let B=he(L),ut=this._ToPolygons(),At=e._SweepPolygons(ut,B);return ut.delete(),ht(At)},e.CrossSection.prototype.add=function(L){return ge(L,B=>this._add(B))},e.CrossSection.prototype.subtract=function(L){return ge(L,B=>this._subtract(B))},e.CrossSection.prototype.intersect=function(L){return ge(L,B=>this._intersect(B))},e.CrossSection.prototype.toPolygons=function(){let{points:L,offsets:B}=this._ToPolygonsPacked(),ut=B.length-1,At=new Array(ut);for(let Vt=0;Vt<ut;Vt++){let le=B[Vt],Ae=B[Vt+1],ve=new Array(Ae-le);for(let Re=le,De=0;Re<Ae;Re++,De++)ve[De]=[L[Re*2],L[Re*2+1]];At[Vt]=ve}return At};let Oe=L=>B=>function(ut,...At){if(!B.failed)try{let Vt=Mt(ut,"double"),le=Mt(ut+8,"double"),Ae=Mt(ut+16,"double"),ve=[Vt,le,Ae];L(ve,...At),$t(ut,ve[0],"double"),$t(ut+8,ve[1],"double"),$t(ut+16,ve[2],"double")}catch(Vt){B.failed=!0,B.failure=Vt}};e.Manifold.prototype.warp=function(L){return ht(V(Oe(L),"vi",B=>this._Warp(B)))};let Ne=L=>B=>function(ut,At,...Vt){if(!B.failed)try{let le=e.HEAPF64??K;if(!le)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Ae=new Float64Array(le.buffer,ut,At*3).slice();L(Ae,At,...Vt);let ve=e.HEAPF64??K;new Float64Array(ve.buffer,ut,At*3).set(Ae)}catch(le){B.failed=!0,B.failure=le}};e.Manifold.prototype.warpBatch=function(L){return ht(V(Ne(L),"vii",B=>this._WarpBatch(B)))};for(let L of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","removeOverlaps","withPrecision","calculateCurvature","removeDegenerates"]){let B=e.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];e.Manifold.prototype[L]=function(...ut){return ht(B.apply(this,ut))}}e.Manifold.prototype.sweep=function(L,B){return ht(B?V(Oe(B),"vid",ut=>this._SweepWarp(L,ut)):this._Sweep(he(L)))},e.Manifold.prototype.sweepBatch=function(L,B){return ht(V(Ne(B),"viid",ut=>this._SweepBatch(L,ut)))},e.Manifold.prototype.asOriginal=function(L=-1){return ht(this._AsOriginal(L))};for(let L of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let B=e.Manifold.prototype["_"+L[0].toUpperCase()+L.slice(1)];e.Manifold.prototype[L]=function(...ut){return tt(this),B.apply(this,ut)}}e.Manifold.prototype.getPrecision=function(){let L=this._GetPrecision();return tt(this),L},e.Manifold.prototype.minGap=function(L,B){return tt(this),tt(L),this._MinGap(L,B)},e.Manifold.prototype.calculateNormals=function(L=52.5){return ht(this._CalculateNormals(L))},e.Manifold.prototype.flagNormals=function(L){return ht(this._FlagNormals(L))},e.Manifold.prototype.smoothByNormals=function(){return ht(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(L,B){let ut=this._NumProp(),At=V(Vt=>function(le,Ae,ve){if(!Vt.failed)try{let Re=[];for(let Be=0;Be<L;++Be)Re[Be]=Mt(le+8*Be,"double");let De=[];for(let Be=0;Be<3;++Be)De[Be]=Mt(Ae+8*Be,"double");let on=[];for(let Be=0;Be<ut;++Be)on[Be]=Mt(ve+8*Be,"double");B(Re,De,on);for(let Be=0;Be<L;++Be)$t(le+8*Be,Re[Be],"double")}catch(Re){Vt.failed=!0,Vt.failure=Re}},"viii",Vt=>this._SetProperties(L,Vt));return ht(At)},e.Manifold.prototype.translate=function(...L){return this._Translate(Ut(L))},e.Manifold.prototype.rotate=function(L,B,ut){return Array.isArray(L)?this._Rotate(...L):this._Rotate(L,B??0,ut??0)},e.Manifold.prototype.scale=function(L){return typeof L=="number"?this._Scale({x:L,y:L,z:L}):this._Scale(Ut([L]))},e.Manifold.prototype.transform=function(L){return re(L,16),this._Transform(L)},e.Manifold.prototype.mirror=function(L){return this._Mirror(Ut([L]))},e.Manifold.prototype.trimByPlane=function(L,B=0){return this._TrimByPlane(Ut([L]),B)},e.Manifold.prototype.slice=function(L=0){tt(this);let B=this._Slice(L),ut=new ue(B);return B.delete(),ut},e.Manifold.prototype.project=function(){tt(this);let L=this._Project(),B=new ue(L);return L.delete(),B},e.Manifold.prototype.windingNumber=function(L){tt(this);let B=new e.Vector_vec3;for(let Vt of L)B.push_back(Ut([Vt]));let ut=this._WindingNumber(B);B.delete();let At=R(ut);return ut.delete(),At};function hn(L){try{return R(L,B=>({...B,position:["x","y","z"].map(ut=>B.position[ut]),normal:["x","y","z"].map(ut=>B.normal[ut])}))}finally{L.delete()}}e.Manifold.prototype.rayCast=function(L,B){return tt(this),hn(this._RayCast(Ut([L]),Ut([B])))},e.Manifold.prototype.nearestPoint=function(L){tt(this);let B=new e.Vector_vec3;try{return ec(B,L),hn(this._NearestPoint(B))}finally{B.delete()}},e.Manifold.prototype.split=function(L){let B=this._Split(L),ut=R(B);return B.delete(),lt(ut)},e.Manifold.prototype.splitByPlane=function(L,B=0){let ut=this._SplitByPlane(Ut([L]),B),At=R(ut);return ut.delete(),lt(At)},e.Manifold.prototype.decompose=function(){let L=this._Decompose(),B=R(L);return L.delete(),lt(B)},e.Manifold.prototype.convexDecomposition=function(L=0){let B=this._ConvexDecomposition(L),ut=R(B);return B.delete(),lt(ut)},e.Manifold.prototype.boundingBox=function(){tt(this);let L=this._boundingBox();return{min:["x","y","z"].map(B=>L.min[B]),max:["x","y","z"].map(B=>L.max[B])}},e.Manifold.prototype.centroid=function(){tt(this);let L=this._Centroid();return[L.x,L.y,L.z]},e.Manifold.prototype.simplify=function(L=0){return ht(this._Simplify(L))};class en{constructor(B,{numProp:ut=3,triVerts:At=new Uint32Array,vertProperties:Vt=new B,mergeFromVert:le=new Uint32Array,mergeToVert:Ae=new Uint32Array,runIndex:ve=new Uint32Array,runOriginalID:Re=new Uint32Array,faceID:De=new Uint32Array,halfedgeTangent:on=new B,runTransform:Be=new B,runFlags:vi=new Uint8Array}={}){this.numProp=ut,this.triVerts=At,this.vertProperties=Vt,this.mergeFromVert=le,this.mergeToVert=Ae,this.runIndex=ve,this.runOriginalID=Re,this.faceID=De,this.halfedgeTangent=on,this.runTransform=Be,this.runFlags=vi}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(B){return this.triVerts.subarray(3*B,3*(B+1))}position(B){return this.vertProperties.subarray(this.numProp*B,this.numProp*B+3)}extras(B){return this.vertProperties.subarray(this.numProp*B+3,this.numProp*(B+1))}tangent(B){return this.halfedgeTangent.subarray(4*B,4*(B+1))}transform(B){let ut=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(B>=0&&12*(B+1)<=(this.runTransform?.length??0)))return ut;for(let At of[0,1,2,3])for(let Vt of[0,1,2])ut[4*At+Vt]=this.runTransform[12*B+3*At+Vt];return ut}backside(B){return this.runFlags!=null&&B<this.runFlags.length&&(this.runFlags[B]&1)!==0}hasNormals(B){return this.runFlags!=null&&B<this.runFlags.length&&(this.runFlags[B]&2)!==0}}class nn extends en{constructor(B){super(Float32Array,B)}merge(B=0){return new nn(e._Merge(this,B))}}class $e extends en{constructor(B){super(Float64Array,B)}merge(B=0){return new $e(e._Merge64(this,B))}}let _n=Symbol.for("manifold-3d.Mesh64");$e.prototype[_n]=!0,e.Mesh=nn,e.Mesh64=$e,e.Manifold.prototype.getMesh=function(){return tt(this),new nn(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return tt(this),new $e(this._GetMesh64JS())},e.ManifoldError=function(B,...ut){let At=e._ErrorMessage(e.status[B]?.value??-1),Vt=Error.apply(this,[At,...ut]);Vt.name=this.name="ManifoldError",this.message=Vt.message,this.stack=Vt.stack,this.code=B},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(L){let{points:B,offsets:ut}=Pt(L);return e._OfPolygonsPacked(B,ut)},e.CrossSection.evenOdd=function(L){let{points:B,offsets:ut}=Pt(L);return e._EvenOdd(B,ut)},e.CrossSection.nonZero=function(L){let{points:B,offsets:ut}=Pt(L);return e._NonZero(B,ut)},e.CrossSection.square=function(...L){let B;L.length==0?B={x:1,y:1}:typeof L[0]=="number"?B={x:L[0],y:L[0]}:B=Dt(L);let ut=L[1]||!1;return e._Square(B,ut)},e.CrossSection.circle=function(L,B=0){return e._Circle(L,g(B))};function Rn(L){return function(...B){B.length==1&&(B=B[0]);let ut=new e.Vector_crossSection;for(let Vt of B)ge(Vt,le=>ut.push_back(le));let At=e["_crossSection"+L](ut);return ut.delete(),At}}e.CrossSection.union=Rn("UnionN"),e.CrossSection.difference=Rn("DifferenceN"),e.CrossSection.intersection=Rn("IntersectionN");function Oi(L,B){m(L,B,ut=>ut instanceof Array?{x:ut[0],y:ut[1]}:ut)}e.CrossSection.hull=function(...L){L.length==1&&(L=L[0]);let B=new e.Vector_vec2;for(let At of L)if(At instanceof ue)e._crossSectionCollectVertices(B,At);else if(Tt(At))Oi(B,[At]);else{let Vt=Tt(At[0])?[At]:At;for(let le of Vt)Oi(B,le)}let ut=e._crossSectionHullPoints(B);return B.delete(),ut},e.CrossSection.prototype=Object.create(ue.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>L=>L instanceof ue});let lr=e.Manifold;e.Manifold=function(L){return ht(L?.[_n]?e._FromMesh64(L):e._FromMesh(L))},e.Manifold.tetrahedron=function(){return ht(e._Tetrahedron())},e.Manifold.cube=function(...L){let B;L.length==0?B={x:1,y:1,z:1}:typeof L[0]=="number"?B={x:L[0],y:L[0],z:L[0]}:B=Ut(L);let ut=L[1]||!1;return ht(e._Cube(B,ut))},e.Manifold.cylinder=function(L,B,ut=-1,At=0,Vt=!1){return ht(e._Cylinder(L,B,ut,g(At),Vt))},e.Manifold.sphere=function(L,B=0){return ht(e._Sphere(L,g(B)))},e.Manifold.extrude=function(L,B,ut=0,At=0,Vt=[1,1],le=!1){return ge(L,Ae=>Ae.extrude(B,ut,At,Vt,le))},e.Manifold.revolve=function(L,B=0,ut=360){return ge(L,At=>At.revolve(B,ut))},e.Manifold.reserveIDs=function(L){return e._ReserveIDs(L)};function cr(L){return function(...B){B.length==1&&(B=B[0]);let ut=new e.Vector_manifold;for(let Vt of B)ut.push_back(Vt);let At=e["_manifold"+L+"N"](ut);return ut.delete(),At}}e.Manifold.union=cr("Union"),e.Manifold.difference=cr("Difference"),e.Manifold.intersection=cr("Intersection");function Eo(L,B,ut,At,Vt,le,Ae){let ve={min:{x:ut.min[0],y:ut.min[1],z:ut.min[2]},max:{x:ut.max[0],y:ut.max[1],z:ut.max[2]}},Re=De=>[Mt(De,"double"),Mt(De+8,"double"),Mt(De+16,"double")];return ht(V(De=>function(on){if(De.failed)return Vt-1;try{return B(Re(on))}catch(Be){return De.failed=!0,De.failure=Be,Vt-1}},"di",(De,on)=>{let Be=vi=>L._LevelSet(De,ve,At,Vt,le,vi);return Ae==null?Be(0):I((vi,hr)=>{if(on.failed)return 1;try{return Ae({min:Re(vi),max:Re(hr)})?1:0}catch(dp){return on.failed=!0,on.failure=dp,1}},"iii",Be)}))}e.Manifold.levelSet=function(L,B,ut,At=0,Vt=-1,le){return Eo(e,L,B,ut,At,Vt,le)};function jh(L,B,ut){return V(At=>function(Vt,le,Ae){let ve=()=>{let Re=e.HEAPF64??K;new Float64Array(Re.buffer,le,Ae).fill(B-1)};if(At.failed){ve();return}try{let Re=e.HEAPF64??K;if(!Re)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let De=new Float64Array(Re.buffer,Vt,Ae*3).slice(),on=new Float64Array(Ae);L(De,on,Ae);let Be=e.HEAPF64??K;new Float64Array(Be.buffer,le,Ae).set(on)}catch(Re){At.failed=!0,At.failure=Re,ve()}},"viii",ut)}e.Manifold.levelSetBatch=function(L,B,ut,At=0,Vt=-1){let le={min:{x:B.min[0],y:B.min[1],z:B.min[2]},max:{x:B.max[0],y:B.max[1],z:B.max[2]}};return ht(jh(L,At,Ae=>e._LevelSetBatch(Ae,le,ut,At,Vt)))},e.ExecutionContext.prototype.fromMesh=function(L){return ht(L?.[_n]?this._FromMesh64(L):this._FromMesh(L))},e.ExecutionContext.prototype.levelSet=function(L,B,ut,At=0,Vt=-1,le){return Eo(this,L,B,ut,At,Vt,le)},e.ExecutionContext.prototype.levelSetBatch=function(L,B,ut,At=0,Vt=-1){let le={min:{x:B.min[0],y:B.min[1],z:B.min[2]},max:{x:B.max[0],y:B.max[1],z:B.max[2]}};return ht(jh(L,At,Ae=>this._LevelSetBatch(Ae,le,ut,At,Vt)))};function ec(L,B){m(L,B,ut=>ut instanceof Array?{x:ut[0],y:ut[1],z:ut[2]}:ut)}e.Manifold.hull=function(...L){L.length==1&&(L=L[0]);let B=[],ut=new e.Vector_vec3;for(let ve of L)ve instanceof lr?B.push(ve):Tt(ve)?ec(ut,[ve]):ec(ut,ve);if(ut.size()==0){let ve=new e.Vector_manifold;m(ve,B),ut.delete();let Re=e._manifoldHull(ve);return ve.delete(),ht(Re)}let At=1/0;for(let ve of B){let Re=it(ve);if(Re!=="NoError")throw ut.delete(),new e.ManifoldError(Re);e._manifoldCollectVertices(ut,ve),ve._IsEmpty()||(At=Math.min(At,ve._GetPrecision()))}let Vt=e._manifoldHullPoints(ut);if(ut.delete(),!isFinite(At)||At==Vt._GetPrecision())return ht(Vt);let le=Vt._WithPrecision(At);Vt.delete();let Ae=le._Hull();return le.delete(),ht(Ae)},e.Manifold.prototype=Object.create(lr.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>L=>L instanceof lr}),e.triangulate=function(L,B=-1,ut=!0){let{points:At,offsets:Vt}=Pt(L),le=e._Triangulate(At,Vt,B,ut),Ae=le.length/3,ve=new Array(Ae);for(let Re=0,De=0;Re<Ae;Re++,De+=3)ve[Re]=[le[De],le[De+1],le[De+2]];return ve},e.version=function(){let L=e._Version();return[L[0],L[1],L[2]]}};var c=[],l="./this.program",u=(m,g)=>{throw g},f=import.meta.url,h="";function p(m){return e.locateFile?e.locateFile(m,h):h+m}var y,M;if(s){var _=o("node:fs");f.startsWith("file:")&&(h=o("node:path").dirname(o("node:url").fileURLToPath(f))+"/"),M=m=>{m=T(m)?new URL(m):m;var g=_.readFileSync(m);return g},y=async(m,g=!0)=>{m=T(m)?new URL(m):m;var R=_.readFileSync(m,g?void 0:"utf8");return R},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(m,g)=>{throw process.exitCode=m,g}}else if(n||r){try{h=new URL(".",f).href}catch{}r&&(M=m=>{var g=new XMLHttpRequest;return g.open("GET",m,!1),g.responseType="arraybuffer",g.send(null),new Uint8Array(g.response)}),y=async m=>{if(T(m))return new Promise((R,I)=>{var V=new XMLHttpRequest;V.open("GET",m,!0),V.responseType="arraybuffer",V.onload=()=>{if(V.status==200||V.status==0&&V.response){R(V.response);return}I(V.status)},V.onerror=I,V.send(null)});var g=await fetch(m,{credentials:"same-origin"});if(g.ok)return g.arrayBuffer();throw new Error(g.status+" : "+g.url)}}var d=console.log.bind(console),E=console.error.bind(console),P,x=!1,T=m=>m.startsWith("file://"),C,U,v,A,k,q,H,Q,X,K,dt,et,j=!1;function ot(){var m=To.buffer;v=new Int8Array(m),k=new Int16Array(m),e.HEAPU8=A=new Uint8Array(m),q=new Uint16Array(m),H=new Int32Array(m),Q=new Uint32Array(m),X=new Float32Array(m),K=new Float64Array(m),dt=new BigInt64Array(m),et=new BigUint64Array(m)}function ft(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)xt(e.preRun.shift());It(nt)}function St(){j=!0,ar.K()}function Kt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)pt(e.postRun.shift());It(W)}function Xt(m){e.onAbort?.(m),m="Aborted("+m+")",E(m),x=!0,m+=". Build with -sASSERTIONS for more info.";var g=new WebAssembly.RuntimeError(m);throw U?.(g),g}var me;function ye(){return e.locateFile?p("manifold.wasm"):new URL("manifold.wasm",import.meta.url).href}function be(m){if(m==me&&P)return new Uint8Array(P);if(M)return M(m);throw"both async and sync fetching of the wasm failed"}async function G(m){if(!P)try{var g=await y(m);return new Uint8Array(g)}catch{}return be(m)}async function O(m,g){try{var R=await G(m),I=await WebAssembly.instantiate(R,g);return I}catch(V){E(`failed to asynchronously prepare wasm: ${V}`),Xt(V)}}async function F(m,g,R){if(!m&&!T(g)&&!s)try{var I=fetch(g,{credentials:"same-origin"}),V=await WebAssembly.instantiateStreaming(I,R);return V}catch(it){E(`wasm streaming compile failed: ${it}`),E("falling back to ArrayBuffer instantiation")}return O(g,R)}function D(){var m={a:hp};return m}async function Y(){function m(it,tt){return ar=it.exports,ar=up(ar),cp(ar),ot(),ar}function g(it){return m(it.instance)}var R=D();if(e.instantiateWasm)return new Promise((it,tt)=>{e.instantiateWasm(R,(lt,ht)=>{it(m(lt,ht))})});me??=ye();var I=await F(P,me,R),V=g(I);return V}class gt{name="ExitStatus";constructor(g){this.message=`Program terminated with exit(${g})`,this.status=g}}var It=m=>{for(;m.length>0;)m.shift()(e)},W=[],pt=m=>W.push(m),nt=[],xt=m=>nt.push(m);function Mt(m,g="i8"){switch(g.endsWith("*")&&(g="*"),g){case"i1":return v[m>>>0];case"i8":return v[m>>>0];case"i16":return k[m>>>1>>>0];case"i32":return H[m>>>2>>>0];case"i64":return dt[m>>>3>>>0];case"float":return X[m>>>2>>>0];case"double":return K[m>>>3>>>0];case"*":return Q[m>>>2>>>0];default:Xt(`invalid type for getValue: ${g}`)}}var Rt=!0;function $t(m,g,R="i8"){switch(R.endsWith("*")&&(R="*"),R){case"i1":v[m>>>0]=g;break;case"i8":v[m>>>0]=g;break;case"i16":k[m>>>1>>>0]=g;break;case"i32":H[m>>>2>>>0]=g;break;case"i64":dt[m>>>3>>>0]=BigInt(g);break;case"float":X[m>>>2>>>0]=g;break;case"double":K[m>>>3>>>0]=g;break;case"*":Q[m>>>2>>>0]=g;break;default:Xt(`invalid type for setValue: ${R}`)}}class Nt{constructor(g){this.excPtr=g,this.ptr=g-24}set_type(g){Q[this.ptr+4>>>2>>>0]=g}get_type(){return Q[this.ptr+4>>>2>>>0]}set_destructor(g){Q[this.ptr+8>>>2>>>0]=g}get_destructor(){return Q[this.ptr+8>>>2>>>0]}set_caught(g){g=g?1:0,v[this.ptr+12>>>0]=g}get_caught(){return v[this.ptr+12>>>0]!=0}set_rethrown(g){g=g?1:0,v[this.ptr+13>>>0]=g}get_rethrown(){return v[this.ptr+13>>>0]!=0}init(g,R){this.set_adjusted_ptr(0),this.set_type(g),this.set_destructor(R)}set_adjusted_ptr(g){Q[this.ptr+16>>>2>>>0]=g}get_adjusted_ptr(){return Q[this.ptr+16>>>2>>>0]}}var rt=0,b=0;function oe(m,g,R){m>>>=0,g>>>=0,R>>>=0;var I=new Nt(m);throw I.init(g,R),rt=m,b++,rt}var fe=()=>Xt(""),N={},S=m=>{for(;m.length;){var g=m.pop(),R=m.pop();R(g)}};function $(m){return this.fromWireType(Q[m>>>2>>>0])}var st={},_t={},Lt={},Ft=class extends Error{constructor(g){super(g),this.name="InternalError"}},yt=m=>{throw new Ft(m)},vt=(m,g,R)=>{m.forEach(lt=>Lt[lt]=g);function I(lt){var ht=R(lt);ht.length!==m.length&&yt("Mismatched type converter count");for(var Tt=0;Tt<m.length;++Tt)te(m[Tt],ht[Tt])}var V=new Array(g.length),it=[],tt=0;for(let[lt,ht]of g.entries())_t.hasOwnProperty(ht)?V[lt]=_t[ht]:(it.push(ht),st.hasOwnProperty(ht)||(st[ht]=[]),st[ht].push(()=>{V[lt]=_t[ht],++tt,tt===it.length&&I(V)}));it.length===0&&I(V)},Bt=function(m){m>>>=0;var g=N[m];delete N[m];var R=g.rawConstructor,I=g.rawDestructor,V=g.fields,it=V.map(tt=>tt.getterReturnType).concat(V.map(tt=>tt.setterArgumentType));vt([m],it,tt=>{var lt={};for(var[ht,Tt]of V.entries()){let Pt=tt[ht],Dt=Tt.getter,Ut=Tt.getterContext,jt=tt[ht+V.length],re=Tt.setter,he=Tt.setterContext;lt[Tt.fieldName]={read:ue=>Pt.fromWireType(Dt(Ut,ue)),write:(ue,ge)=>{var Oe=[];re(he,ue,jt.toWireType(Oe,ge)),S(Oe)},optional:Pt.optional}}return[{name:g.name,fromWireType:Pt=>{var Dt={};for(var Ut in lt)Dt[Ut]=lt[Ut].read(Pt);return I(Pt),Dt},toWireType:(Pt,Dt)=>{for(var Ut in lt)if(!(Ut in Dt)&&!lt[Ut].optional)throw new TypeError(`Missing field: "${Ut}"`);var jt=R();for(Ut in lt)lt[Ut].write(jt,Dt[Ut]);return Pt!==null&&Pt.push(I,jt),jt},readValueFromPointer:$,destructorFunction:I}]})},zt=m=>{m>>>=0;for(var g="";;){var R=A[m++>>>0];if(!R)return g;g+=String.fromCharCode(R)}},Ot=class extends Error{constructor(g){super(g),this.name="BindingError"}},wt=m=>{throw new Ot(m)};function ae(m,g,R={}){var I=g.name;if(m||wt(`type "${I}" must have a positive integer typeid pointer`),_t.hasOwnProperty(m)){if(R.ignoreDuplicateRegistrations)return;wt(`Cannot register type '${I}' twice`)}if(_t[m]=g,delete Lt[m],st.hasOwnProperty(m)){var V=st[m];delete st[m],V.forEach(it=>it())}}function te(m,g,R={}){return ae(m,g,R)}var xe=(m,g,R)=>{switch(g){case 1:return R?I=>v[I>>>0]:I=>A[I>>>0];case 2:return R?I=>k[I>>>1>>>0]:I=>q[I>>>1>>>0];case 4:return R?I=>H[I>>>2>>>0]:I=>Q[I>>>2>>>0];case 8:return R?I=>dt[I>>>3>>>0]:I=>et[I>>>3>>>0];default:throw new TypeError(`invalid integer width (${g}): ${m}`)}},J=function(m,g,R,I,V){m>>>=0,g>>>=0,R>>>=0,g=zt(g);let it=I===0n,tt=lt=>lt;if(it){let lt=R*8;tt=ht=>BigInt.asUintN(lt,ht),V=tt(V)}te(m,{name:g,fromWireType:tt,toWireType:(lt,ht)=>(typeof ht=="number"&&(ht=BigInt(ht)),ht),readValueFromPointer:xe(g,R,!it),destructorFunction:null})};function Gt(m,g,R,I){m>>>=0,g>>>=0,g=zt(g),te(m,{name:g,fromWireType:function(V){return!!V},toWireType:function(V,it){return it?R:I},readValueFromPointer:function(V){return this.fromWireType(A[V>>>0])},destructorFunction:null})}var bt=m=>({count:m.count,deleteScheduled:m.deleteScheduled,preservePointerOnDelete:m.preservePointerOnDelete,ptr:m.ptr,ptrType:m.ptrType,smartPtr:m.smartPtr,smartPtrType:m.smartPtrType}),kt=m=>{function g(R){return R.$$.ptrType.registeredClass.name}wt(g(m)+" instance already deleted")},Yt=!1,Et=m=>{},ce=m=>{m.smartPtr?m.smartPtrType.rawDestructor(m.smartPtr):m.ptrType.registeredClass.rawDestructor(m.ptr)},se=m=>{m.count.value-=1;var g=m.count.value===0;g&&ce(m)},Ue=m=>globalThis.FinalizationRegistry?(Yt=new FinalizationRegistry(g=>{se(g.$$)}),Ue=g=>{var R=g.$$,I=!!R.smartPtr;if(I){var V={$$:R};Yt.register(g,V,g)}return g},Et=g=>Yt.unregister(g),Ue(m)):(Ue=g=>g,m),Le=[],zn=()=>{for(;Le.length;){var m=Le.pop();m.$$.deleteScheduled=!1,m.delete()}},kn,ql=()=>{let m=Ar.prototype;Object.assign(m,{isAliasOf(R){if(!(this instanceof Ar)||!(R instanceof Ar))return!1;var I=this.$$.ptrType.registeredClass,V=this.$$.ptr;R.$$=R.$$;for(var it=R.$$.ptrType.registeredClass,tt=R.$$.ptr;I.baseClass;)V=I.upcast(V),I=I.baseClass;for(;it.baseClass;)tt=it.upcast(tt),it=it.baseClass;return I===it&&V===tt},clone(){if(this.$$.ptr||kt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var R=Ue(Object.create(Object.getPrototypeOf(this),{$$:{value:bt(this.$$)}}));return R.$$.count.value+=1,R.$$.deleteScheduled=!1,R},delete(){this.$$.ptr||kt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&wt("Object already scheduled for deletion"),Et(this),se(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||kt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&wt("Object already scheduled for deletion"),Le.push(this),Le.length===1&&kn&&kn(zn),this.$$.deleteScheduled=!0,this}});let g=Symbol.dispose;g&&(m[g]=m.delete)};function Ar(){}var sr=(m,g)=>Object.defineProperty(g,"name",{value:m}),Cr={},yo=(m,g,R)=>{if(m[g].overloadTable===void 0){var I=m[g];m[g]=function(...V){return m[g].overloadTable.hasOwnProperty(V.length)||wt(`Function '${R}' called with an invalid number of arguments (${V.length}) - expects one of (${m[g].overloadTable})!`),m[g].overloadTable[V.length].apply(this,V)},m[g].overloadTable=[],m[g].overloadTable[I.argCount]=I}},Ni=(m,g,R)=>{e.hasOwnProperty(m)?((R===void 0||e[m].overloadTable!==void 0&&e[m].overloadTable[R]!==void 0)&&wt(`Cannot register public name '${m}' twice`),yo(e,m,m),e[m].overloadTable.hasOwnProperty(R)&&wt(`Cannot register multiple overloads of a function with the same number of arguments (${R})!`),e[m].overloadTable[R]=g):(e[m]=g,e[m].argCount=R)},xo=48,_i=57,Ss=m=>{m=m.replace(/[^a-zA-Z0-9_]/g,"$");var g=m.charCodeAt(0);return g>=xo&&g<=_i?`_${m}`:m};function vo(m,g,R,I,V,it,tt,lt){this.name=m,this.constructor=g,this.instancePrototype=R,this.rawDestructor=I,this.baseClass=V,this.getActualType=it,this.upcast=tt,this.downcast=lt,this.pureVirtualFunctions=[]}var Rr=(m,g,R)=>{for(;g!==R;)g.upcast||wt(`Expected null or instance of ${R.name}, got an instance of ${g.name}`),m=g.upcast(m),g=g.baseClass;return m},Ui=m=>{if(m===null)return"null";var g=typeof m;return g==="object"||g==="array"||g==="function"?m.toString():""+m};function So(m,g){if(g===null)return this.isReference&&wt(`null is not a valid ${this.name}`),0;g.$$||wt(`Cannot pass "${Ui(g)}" as a ${this.name}`),g.$$.ptr||wt(`Cannot pass deleted object as a pointer of type ${this.name}`);var R=g.$$.ptrType.registeredClass,I=Rr(g.$$.ptr,R,this.registeredClass);return I}function Pr(m,g){var R;if(g===null)return this.isReference&&wt(`null is not a valid ${this.name}`),this.isSmartPointer?(R=this.rawConstructor(),m!==null&&m.push(this.rawDestructor,R),R):0;(!g||!g.$$)&&wt(`Cannot pass "${Ui(g)}" as a ${this.name}`),g.$$.ptr||wt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&g.$$.ptrType.isConst&&wt(`Cannot convert argument of type ${g.$$.smartPtrType?g.$$.smartPtrType.name:g.$$.ptrType.name} to parameter type ${this.name}`);var I=g.$$.ptrType.registeredClass;if(R=Rr(g.$$.ptr,I,this.registeredClass),this.isSmartPointer)switch(g.$$.smartPtr===void 0&&wt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:g.$$.smartPtrType===this?R=g.$$.smartPtr:wt(`Cannot convert argument of type ${g.$$.smartPtrType?g.$$.smartPtrType.name:g.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:R=g.$$.smartPtr;break;case 2:if(g.$$.smartPtrType===this)R=g.$$.smartPtr;else{var V=g.clone();R=this.rawShare(R,We.toHandle(()=>V.delete())),m!==null&&m.push(this.rawDestructor,R)}break;default:wt("Unsupported sharing policy")}return R}function Mo(m,g){if(g===null)return this.isReference&&wt(`null is not a valid ${this.name}`),0;g.$$||wt(`Cannot pass "${Ui(g)}" as a ${this.name}`),g.$$.ptr||wt(`Cannot pass deleted object as a pointer of type ${this.name}`),g.$$.ptrType.isConst&&wt(`Cannot convert argument of type ${g.$$.ptrType.name} to parameter type ${this.name}`);var R=g.$$.ptrType.registeredClass,I=Rr(g.$$.ptr,R,this.registeredClass);return I}var Ms=(m,g,R)=>{if(g===R)return m;if(R.baseClass===void 0)return null;var I=Ms(m,g,R.baseClass);return I===null?null:R.downcast(I)},Zl={},$l=(m,g)=>{for(g===void 0&&wt("ptr should not be undefined");m.baseClass;)g=m.upcast(g),m=m.baseClass;return g},Jl=(m,g)=>(g=$l(m,g),Zl[g]),Ir=(m,g)=>{(!g.ptrType||!g.ptr)&&yt("makeClassHandle requires ptr and ptrType");var R=!!g.smartPtrType,I=!!g.smartPtr;return R!==I&&yt("Both smartPtrType and smartPtr must be specified"),g.count={value:1},Ue(Object.create(m,{$$:{value:g,writable:!0}}))};function bo(m){var g=this.getPointee(m);if(!g)return this.destructor(m),null;var R=Jl(this.registeredClass,g);if(R!==void 0){if(R.$$.count.value===0)return R.$$.ptr=g,R.$$.smartPtr=m,R.clone();var I=R.clone();return this.destructor(m),I}function V(){return this.isSmartPointer?Ir(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:g,smartPtrType:this,smartPtr:m}):Ir(this.registeredClass.instancePrototype,{ptrType:this,ptr:m})}var it=this.registeredClass.getActualType(g),tt=Cr[it];if(!tt)return V.call(this);var lt;this.isConst?lt=tt.constPointerType:lt=tt.pointerType;var ht=Ms(g,this.registeredClass,lt.registeredClass);return ht===null?V.call(this):this.isSmartPointer?Ir(lt.registeredClass.instancePrototype,{ptrType:lt,ptr:ht,smartPtrType:this,smartPtr:m}):Ir(lt.registeredClass.instancePrototype,{ptrType:lt,ptr:ht})}var w=()=>{Object.assign(Z.prototype,{getPointee(m){return this.rawGetPointee&&(m=this.rawGetPointee(m)),m},destructor(m){this.rawDestructor?.(m)},readValueFromPointer:$,fromWireType:bo})};function Z(m,g,R,I,V,it,tt,lt,ht,Tt,Pt){this.name=m,this.registeredClass=g,this.isReference=R,this.isConst=I,this.isSmartPointer=V,this.pointeeType=it,this.sharingPolicy=tt,this.rawGetPointee=lt,this.rawConstructor=ht,this.rawShare=Tt,this.rawDestructor=Pt,!V&&g.baseClass===void 0?I?(this.toWireType=So,this.destructorFunction=null):(this.toWireType=Mo,this.destructorFunction=null):this.toWireType=Pr}var mt=(m,g,R)=>{e.hasOwnProperty(m)||yt("Replacing nonexistent public symbol"),e[m].overloadTable!==void 0&&R!==void 0?e[m].overloadTable[R]=g:(e[m]=g,e[m].argCount=R)},at=m=>bs.get(m),ct=(m,g,R=[],I=!1)=>{var V=at(g),it=V(...R);function tt(lt){return m[0]=="p"?lt>>>0:lt}return tt(it)},qt=(m,g,R=!1)=>(...I)=>ct(m,g,I,R),Ht=(m,g,R=!1)=>{m=zt(m);function I(){if(m.includes("p"))return qt(m,g,R);var it=at(g);return it}var V=I();return typeof V!="function"&&wt(`unknown function pointer with signature ${m}: ${g}`),V};class Wt extends Error{}var ee=m=>{var g=Kh(m),R=zt(g);return xi(g),R},ne=(m,g)=>{var R=[],I={};function V(it){if(!I[it]&&!_t[it]){if(Lt[it]){Lt[it].forEach(V);return}R.push(it),I[it]=!0}}throw g.forEach(V),new Wt(`${m}: `+R.map(ee).join([", "]))};function Me(m,g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut){m>>>=0,g>>>=0,R>>>=0,I>>>=0,V>>>=0,it>>>=0,tt>>>=0,lt>>>=0,ht>>>=0,Tt>>>=0,Pt>>>=0,Dt>>>=0,Ut>>>=0,Pt=zt(Pt),it=Ht(V,it),lt&&=Ht(tt,lt),Tt&&=Ht(ht,Tt),Ut=Ht(Dt,Ut);var jt=Ss(Pt);Ni(jt,function(){ne(`Cannot construct ${Pt} due to unbound types`,[I])}),vt([m,g,R],I?[I]:[],re=>{re=re[0];var he,ue;I?(he=re.registeredClass,ue=he.instancePrototype):ue=Ar.prototype;var ge=sr(Pt,function(...$e){if(Object.getPrototypeOf(this)!==Oe)throw new Ot(`Use 'new' to construct ${Pt}`);if(Ne.constructor_body===void 0)throw new Ot(`${Pt} has no accessible constructor`);var _n=Ne.constructor_body[$e.length];if(_n===void 0)throw new Ot(`Tried to invoke ctor of ${Pt} with invalid number of parameters (${$e.length}) - expected (${Object.keys(Ne.constructor_body).toString()}) parameters instead!`);return _n.apply(this,$e)}),Oe=Object.create(ue,{constructor:{value:ge}});ge.prototype=Oe;var Ne=new vo(Pt,ge,Oe,Ut,he,it,lt,Tt);Ne.baseClass&&(Ne.baseClass.__derivedClasses??=[],Ne.baseClass.__derivedClasses.push(Ne));var hn=new Z(Pt,Ne,!0,!1,!1),en=new Z(Pt+"*",Ne,!1,!1,!1),nn=new Z(Pt+" const*",Ne,!1,!0,!1);return Cr[m]={pointerType:en,constPointerType:nn},mt(jt,ge),[hn,en,nn]})}var we=(m,g)=>{for(var R=[],I=0;I<m;I++)R.push(Q[g+I*4>>>2>>>0]);return R};function ie(m){for(var g=1;g<m.length;++g)if(m[g]!==null&&m[g].destructorFunction===void 0)return!0;return!1}var Fe={ftfn:function(g,R,I,V,it,tt,lt,ht){return function(Tt){var Pt=ht(null,Tt),Dt=I(V,Pt),Ut=tt(Dt);return Ut}},ftf:function(g,R,I,V,it,tt,lt){return function(){var ht=I(V),Tt=tt(ht);return Tt}},tffn:function(g,R,I,V,it,tt,lt){return function(){var ht=lt(null,this);I(V,ht)}},ttfn:function(g,R,I,V,it,tt,lt){return function(){var ht=lt(null,this),Tt=I(V,ht),Pt=tt(Tt);return Pt}},ttfnn:function(g,R,I,V,it,tt,lt,ht){return function(Tt){var Pt=lt(null,this),Dt=ht(null,Tt),Ut=I(V,Pt,Dt),jt=tt(Ut);return jt}},ttfnntnnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt,re){return function(he,ue,ge,Oe,Ne,hn){var en=lt(null,this),nn=ht(null,he),$e=Tt(null,ue),_n=Pt(null,ge),Rn=Dt(null,Oe),Oi=Ut(null,Ne),lr=jt(null,hn),cr=I(V,en,nn,$e,_n,Rn,Oi,lr);re($e);var Eo=tt(cr);return Eo}},ttfnntnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt){return function(re,he,ue,ge,Oe){var Ne=lt(null,this),hn=ht(null,re),en=Tt(null,he),nn=Pt(null,ue),$e=Dt(null,ge),_n=Ut(null,Oe),Rn=I(V,Ne,hn,en,nn,$e,_n);jt(en);var Oi=tt(Rn);return Oi}},tffnt:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt){var Dt=lt(null,this),Ut=ht(null,Pt);I(V,Dt,Ut),Tt(Ut)}},tffnnt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut){var jt=lt(null,this),re=ht(null,Dt),he=Tt(null,Ut);I(V,jt,re,he),Pt(he)}},ttfnnt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut){var jt=lt(null,this),re=ht(null,Dt),he=Tt(null,Ut),ue=I(V,jt,re,he);Pt(he);var ge=tt(ue);return ge}},tffnn:function(g,R,I,V,it,tt,lt,ht){return function(Tt){var Pt=lt(null,this),Dt=ht(null,Tt);I(V,Pt,Dt)}},tffnnn:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt,Dt){var Ut=lt(null,this),jt=ht(null,Pt),re=Tt(null,Dt);I(V,Ut,jt,re)}},ttfnnn:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt,Dt){var Ut=lt(null,this),jt=ht(null,Pt),re=Tt(null,Dt),he=I(V,Ut,jt,re),ue=tt(he);return ue}},ttfnt:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt){var Dt=lt(null,this),Ut=ht(null,Pt),jt=I(V,Dt,Ut);Tt(Ut);var re=tt(jt);return re}},ttfnnnnt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut){return function(jt,re,he,ue){var ge=lt(null,this),Oe=ht(null,jt),Ne=Tt(null,re),hn=Pt(null,he),en=Dt(null,ue),nn=I(V,ge,Oe,Ne,hn,en);Ut(en);var $e=tt(nn);return $e}},ftfnn:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt,Dt){var Ut=ht(null,Pt),jt=Tt(null,Dt),re=I(V,Ut,jt),he=tt(re);return he}},ftftn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut){var jt=ht(null,Dt),re=Tt(null,Ut),he=I(V,jt,re);Pt(jt);var ue=tt(he);return ue}},ftfnt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut){var jt=ht(null,Dt),re=Tt(null,Ut),he=I(V,jt,re);Pt(re);var ue=tt(he);return ue}},fffnn:function(g,R,I,V,it,tt,lt,ht,Tt){return function(Pt,Dt){var Ut=ht(null,Pt),jt=Tt(null,Dt);I(V,Ut,jt)}},ttfntn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut){var jt=lt(null,this),re=ht(null,Dt),he=Tt(null,Ut),ue=I(V,jt,re,he);Pt(re);var ge=tt(ue);return ge}},ttfnnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt){return function(Dt,Ut,jt){var re=lt(null,this),he=ht(null,Dt),ue=Tt(null,Ut),ge=Pt(null,jt),Oe=I(V,re,he,ue,ge),Ne=tt(Oe);return Ne}},ttfntt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt){return function(Ut,jt){var re=lt(null,this),he=ht(null,Ut),ue=Tt(null,jt),ge=I(V,re,he,ue);Pt(he),Dt(ue);var Oe=tt(ge);return Oe}},ftfnnntn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt){return function(re,he,ue,ge,Oe){var Ne=ht(null,re),hn=Tt(null,he),en=Pt(null,ue),nn=Dt(null,ge),$e=Ut(null,Oe),_n=I(V,Ne,hn,en,nn,$e);jt(nn);var Rn=tt(_n);return Rn}},ftfnnnnt:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt){return function(re,he,ue,ge,Oe){var Ne=ht(null,re),hn=Tt(null,he),en=Pt(null,ue),nn=Dt(null,ge),$e=Ut(null,Oe),_n=I(V,Ne,hn,en,nn,$e);jt($e);var Rn=tt(_n);return Rn}},ftfnnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt){return function(Ut,jt,re,he){var ue=ht(null,Ut),ge=Tt(null,jt),Oe=Pt(null,re),Ne=Dt(null,he),hn=I(V,ue,ge,Oe,Ne),en=tt(hn);return en}},ftfntn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt){return function(Ut,jt,re){var he=ht(null,Ut),ue=Tt(null,jt),ge=Pt(null,re),Oe=I(V,he,ue,ge);Dt(ue);var Ne=tt(Oe);return Ne}},ftfntnnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt,re){return function(he,ue,ge,Oe,Ne,hn){var en=ht(null,he),nn=Tt(null,ue),$e=Pt(null,ge),_n=Dt(null,Oe),Rn=Ut(null,Ne),Oi=jt(null,hn),lr=I(V,en,nn,$e,_n,Rn,Oi);re(nn);var cr=tt(lr);return cr}},ftfntnnn:function(g,R,I,V,it,tt,lt,ht,Tt,Pt,Dt,Ut,jt){return function(re,he,ue,ge,Oe){var Ne=ht(null,re),hn=Tt(null,he),en=Pt(null,ue),nn=Dt(null,ge),$e=Ut(null,Oe),_n=I(V,Ne,hn,en,nn,$e);jt(hn);var Rn=tt(_n);return Rn}},fff:function(g,R,I,V,it,tt,lt){return function(){I(V)}}};function sn(m,g,R,I){let V=[g?"t":"f",R?"t":"f",I?"t":"f"];for(let it=g?1:2;it<m.length;++it){let tt=m[it],lt="";tt.destructorFunction===void 0?lt="u":tt.destructorFunction===null?lt="n":lt="t",V.push(lt)}return V.join("")}function Ge(m,g,R,I,V,it){var tt=g.length;tt<2&&wt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var lt=g[1]!==null&&R!==null,ht=ie(g),Tt=!g[0].isVoid,Pt=g[0],Dt=g[1],Ut=[m,wt,I,V,S,Pt.fromWireType.bind(Pt),Dt?.toWireType.bind(Dt)],jt=2;jt<tt;++jt){var re=g[jt];Ut.push(re.toWireType.bind(re))}if(!ht)for(var jt=lt?1:2;jt<g.length;++jt)g[jt].destructorFunction!==null&&Ut.push(g[jt].destructorFunction);var he=sn(g,lt,Tt,it),ue=Fe[he](...Ut);return sr(m,ue)}var He=function(m,g,R,I,V,it){m>>>=0,R>>>=0,I>>>=0,V>>>=0,it>>>=0;var tt=we(g,R);V=Ht(I,V),vt([],[m],lt=>{lt=lt[0];var ht=`constructor ${lt.name}`;if(lt.registeredClass.constructor_body===void 0&&(lt.registeredClass.constructor_body=[]),lt.registeredClass.constructor_body[g-1]!==void 0)throw new Ot(`Cannot register multiple constructors with identical number of parameters (${g-1}) for class '${lt.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return lt.registeredClass.constructor_body[g-1]=()=>{ne(`Cannot construct ${lt.name} due to unbound types`,tt)},vt([],tt,Tt=>(Tt.splice(1,0,null),lt.registeredClass.constructor_body[g-1]=Ge(ht,Tt,null,V,it),[])),[]})},dn=m=>{m=m.trim();let g=m.indexOf("(");return g===-1?m:m.slice(0,g)},Qt=function(m,g,R,I,V,it,tt,lt,ht,Tt){m>>>=0,g>>>=0,I>>>=0,V>>>=0,it>>>=0,tt>>>=0;var Pt=we(R,I);g=zt(g),g=dn(g),it=Ht(V,it,ht),vt([],[m],Dt=>{Dt=Dt[0];var Ut=`${Dt.name}.${g}`;g.startsWith("@@")&&(g=Symbol[g.substring(2)]),lt&&Dt.registeredClass.pureVirtualFunctions.push(g);function jt(){ne(`Cannot call ${Ut} due to unbound types`,Pt)}var re=Dt.registeredClass.instancePrototype,he=re[g];return he===void 0||he.overloadTable===void 0&&he.className!==Dt.name&&he.argCount===R-2?(jt.argCount=R-2,jt.className=Dt.name,re[g]=jt):(yo(re,g,Ut),re[g].overloadTable[R-2]=jt),vt([],Pt,ue=>{var ge=Ge(Ut,ue,Dt,it,tt,ht);return re[g].overloadTable===void 0?(ge.argCount=R-2,re[g]=ge):re[g].overloadTable[R-2]=ge,[]}),[]})},Sn=function(m,g,R){m>>>=0,g>>>=0,m=zt(m),vt([],[g],I=>(I=I[0],e[m]=I.fromWireType(R),[]))},Pe=[],un=[0,1,,1,null,1,!0,1,!1,1];function Nn(m){m>>>=0,m>9&&--un[m+1]===0&&(un[m]=void 0,Pe.push(m))}var We={toValue:m=>(m||wt(`Cannot use deleted val. handle = ${m}`),un[m]),toHandle:m=>{switch(m){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let g=Pe.pop()||un.length;return un[g]=m,un[g+1]=1,g}}}},yi={name:"emscripten::val",fromWireType:m=>{var g=We.toValue(m);return Nn(m),g},toWireType:(m,g)=>We.toHandle(g),readValueFromPointer:$,destructorFunction:null};function ze(m){return m>>>=0,te(m,yi)}var Ze=(m,g,R)=>{switch(g){case 1:return R?function(I){return this.fromWireType(v[I>>>0])}:function(I){return this.fromWireType(A[I>>>0])};case 2:return R?function(I){return this.fromWireType(k[I>>>1>>>0])}:function(I){return this.fromWireType(q[I>>>1>>>0])};case 4:return R?function(I){return this.fromWireType(H[I>>>2>>>0])}:function(I){return this.fromWireType(Q[I>>>2>>>0])};default:throw new TypeError(`invalid integer width (${g}): ${m}`)}};function ci(m){return m===0?"object":m===1?"number":"string"}function Ye(m,g,R,I,V){m>>>=0,g>>>=0,R>>>=0,g=zt(g);let it=ci(V);switch(it){case"object":{let Tt=function(){};Tt.values={},te(m,{name:g,constructor:Tt,valueType:it,fromWireType:function(Pt){return this.constructor.values[Pt]},toWireType:(Pt,Dt)=>Dt.value,readValueFromPointer:Ze(g,R,I),destructorFunction:null}),Ni(g,Tt);break}case"number":{var tt={};te(m,{name:g,keysMap:tt,valueType:it,fromWireType:Tt=>Tt,toWireType:(Tt,Pt)=>Pt,readValueFromPointer:Ze(g,R,I),destructorFunction:null}),Ni(g,tt),delete e[g].argCount;break}case"string":{var lt={},ht={},tt={};te(m,{name:g,valuesMap:lt,reverseMap:ht,keysMap:tt,valueType:it,fromWireType:function(Pt){return this.reverseMap[Pt]},toWireType:function(Pt,Dt){return this.valuesMap[Dt]},readValueFromPointer:Ze(g,R,I),destructorFunction:null}),Ni(g,tt),delete e[g].argCount;break}}}var jn=(m,g)=>{var R=_t[m];return R===void 0&&wt(`${g} has unknown type ${ee(m)}`),R};function Fi(m,g,R){m>>>=0,g>>>=0;var I=jn(m,"enum");switch(g=zt(g),I.valueType){case"object":{var V=I.constructor,it=Object.create(I.constructor.prototype,{value:{value:R},constructor:{value:sr(`${I.name}_${g}`,function(){})}});V.values[R]=it,V[g]=it;break}case"number":{I.keysMap[g]=R;break}case"string":{I.valuesMap[g]=R,I.reverseMap[R]=g,I.keysMap[g]=g;break}}}var wo=(m,g)=>{switch(g){case 4:return function(R){return this.fromWireType(X[R>>>2>>>0])};case 8:return function(R){return this.fromWireType(K[R>>>3>>>0])};default:throw new TypeError(`invalid float width (${g}): ${m}`)}},pd=function(m,g,R){m>>>=0,g>>>=0,R>>>=0,g=zt(g),te(m,{name:g,fromWireType:I=>I,toWireType:(I,V)=>V,readValueFromPointer:wo(g,R),destructorFunction:null})};function md(m,g,R,I,V,it,tt,lt){m>>>=0,R>>>=0,I>>>=0,V>>>=0,it>>>=0;var ht=we(g,R);m=zt(m),m=dn(m),V=Ht(I,V,tt),Ni(m,function(){ne(`Cannot call ${m} due to unbound types`,ht)},g-1),vt([],ht,Tt=>{var Pt=[Tt[0],null].concat(Tt.slice(1));return mt(m,Ge(m,Pt,null,V,it,tt),g-1),[]})}var gd=function(m,g,R,I,V){m>>>=0,g>>>=0,R>>>=0,g=zt(g);let it=I===0,tt=ht=>ht;if(it){var lt=32-8*R;tt=ht=>ht<<lt>>>lt,V=tt(V)}te(m,{name:g,fromWireType:tt,toWireType:(ht,Tt)=>Tt,readValueFromPointer:xe(g,R,I!==0),destructorFunction:null})},_d=(m,g,R)=>{let I=(V,it)=>{let tt=0;return{next(){if(tt>=V)return{done:!0};let lt=tt;return tt++,{value:it(lt),done:!1}},[Symbol.iterator](){return this}}};m[Symbol.iterator]||(m[Symbol.iterator]=function(){let V=this[g]();return I(V,it=>this[R](it))})},yd=function(m,g,R,I){m>>>=0,g>>>=0,R>>>=0,I>>>=0,R=zt(R),I=zt(I),vt([],[m,g],V=>{let it=V[0];return _d(it.registeredClass.instancePrototype,R,I),[]})};function xd(m,g,R){m>>>=0,R>>>=0;var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],V=I[g];function it(tt){var lt=Q[tt>>>2>>>0],ht=Q[tt+4>>>2>>>0];return new V(v.buffer,ht,lt)}R=zt(R),te(m,{name:R,fromWireType:it,readValueFromPointer:it},{ignoreDuplicateRegistrations:!0})}var vd=Object.assign({optional:!0},yi);function Sd(m,g){m>>>=0,g>>>=0,te(m,vd)}var Md=(m,g,R,I)=>{if(R>>>=0,!(I>0))return 0;for(var V=R,it=R+I-1,tt=0;tt<m.length;++tt){var lt=m.codePointAt(tt);if(lt<=127){if(R>=it)break;g[R++>>>0]=lt}else if(lt<=2047){if(R+1>=it)break;g[R++>>>0]=192|lt>>6,g[R++>>>0]=128|lt&63}else if(lt<=65535){if(R+2>=it)break;g[R++>>>0]=224|lt>>12,g[R++>>>0]=128|lt>>6&63,g[R++>>>0]=128|lt&63}else{if(R+3>=it)break;g[R++>>>0]=240|lt>>18,g[R++>>>0]=128|lt>>12&63,g[R++>>>0]=128|lt>>6&63,g[R++>>>0]=128|lt&63,tt++}}return g[R>>>0]=0,R-V},bd=(m,g,R)=>Md(m,A,g,R),wd=m=>{for(var g=0,R=0;R<m.length;++R){var I=m.charCodeAt(R);I<=127?g++:I<=2047?g+=2:I>=55296&&I<=57343?(g+=4,++R):g+=3}return g},Hh=globalThis.TextDecoder&&new TextDecoder,Wh=(m,g,R,I)=>{var V=g+R;if(I)return V;for(;m[g]&&!(g>=V);)++g;return g},Td=(m,g=0,R,I)=>{g>>>=0;var V=Wh(m,g,R,I);if(V-g>16&&m.buffer&&Hh)return Hh.decode(m.subarray(g,V));for(var it="";g<V;){var tt=m[g++];if(!(tt&128)){it+=String.fromCharCode(tt);continue}var lt=m[g++]&63;if((tt&224)==192){it+=String.fromCharCode((tt&31)<<6|lt);continue}var ht=m[g++]&63;if((tt&240)==224?tt=(tt&15)<<12|lt<<6|ht:tt=(tt&7)<<18|lt<<12|ht<<6|m[g++]&63,tt<65536)it+=String.fromCharCode(tt);else{var Tt=tt-65536;it+=String.fromCharCode(55296|Tt>>10,56320|Tt&1023)}}return it},Ed=(m,g,R)=>(m>>>=0,m?Td(A,m,g,R):"");function Ad(m,g){m>>>=0,g>>>=0,g=zt(g);var R=!0;te(m,{name:g,fromWireType(I){var V=Q[I>>>2>>>0],it=I+4,tt;if(R)tt=Ed(it,V,!0);else{tt="";for(var lt=0;lt<V;++lt)tt+=String.fromCharCode(A[it+lt>>>0])}return xi(I),tt},toWireType(I,V){V instanceof ArrayBuffer&&(V=new Uint8Array(V));var it,tt=typeof V=="string";tt||ArrayBuffer.isView(V)&&V.BYTES_PER_ELEMENT==1||wt("Cannot pass non-string to std::string"),R&&tt?it=wd(V):it=V.length;var lt=tc(4+it+1),ht=lt+4;if(Q[lt>>>2>>>0]=it,tt)if(R)bd(V,ht,it+1);else for(var Tt=0;Tt<it;++Tt){var Pt=V.charCodeAt(Tt);Pt>255&&(xi(lt),wt("String has UTF-16 code units that do not fit in 8 bits")),A[ht+Tt>>>0]=Pt}else A.set(V,ht>>>0);return I!==null&&I.push(xi,lt),lt},readValueFromPointer:$,destructorFunction(I){xi(I)}})}var Xh=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Cd=(m,g,R)=>{var I=m>>>1,V=Wh(q,I,g/2,R);if(V-I>16&&Xh)return Xh.decode(q.subarray(I>>>0,V>>>0));for(var it="",tt=I;tt<V;++tt){var lt=q[tt>>>0];it+=String.fromCharCode(lt)}return it},Rd=(m,g,R)=>{if(R??=2147483647,R<2)return 0;R-=2;for(var I=g,V=R<m.length*2?R/2:m.length,it=0;it<V;++it){var tt=m.charCodeAt(it);k[g>>>1>>>0]=tt,g+=2}return k[g>>>1>>>0]=0,g-I},Pd=m=>m.length*2,Id=(m,g,R)=>{for(var I="",V=m>>>2,it=0;!(it>=g/4);it++){var tt=Q[V+it>>>0];if(!tt&&!R)break;I+=String.fromCodePoint(tt)}return I},Ld=(m,g,R)=>{if(g>>>=0,R??=2147483647,R<4)return 0;for(var I=g,V=I+R-4,it=0;it<m.length;++it){var tt=m.codePointAt(it);if(tt>65535&&it++,H[g>>>2>>>0]=tt,g+=4,g+4>V)break}return H[g>>>2>>>0]=0,g-I},Dd=m=>{for(var g=0,R=0;R<m.length;++R){var I=m.codePointAt(R);I>65535&&R++,g+=4}return g};function Nd(m,g,R){m>>>=0,g>>>=0,R>>>=0,R=zt(R);var I,V,it;g===2?(I=Cd,V=Rd,it=Pd):(I=Id,V=Ld,it=Dd),te(m,{name:R,fromWireType:tt=>{var lt=Q[tt>>>2>>>0],ht=I(tt+4,lt*g,!0);return xi(tt),ht},toWireType:(tt,lt)=>{typeof lt!="string"&&wt(`Cannot pass non-string to C++ string type ${R}`);var ht=it(lt),Tt=tc(4+ht+g);return Q[Tt>>>2>>>0]=ht/g,V(lt,Tt+4,ht+g),tt!==null&&tt.push(xi,Tt),Tt},readValueFromPointer:$,destructorFunction(tt){xi(tt)}})}function Ud(m,g,R,I,V,it){m>>>=0,g>>>=0,R>>>=0,I>>>=0,V>>>=0,it>>>=0,N[m]={name:zt(g),rawConstructor:Ht(R,I),rawDestructor:Ht(V,it),fields:[]}}function Fd(m,g,R,I,V,it,tt,lt,ht,Tt){m>>>=0,g>>>=0,R>>>=0,I>>>=0,V>>>=0,it>>>=0,tt>>>=0,lt>>>=0,ht>>>=0,Tt>>>=0,N[m].fields.push({fieldName:zt(g),getterReturnType:R,getter:Ht(I,V),getterContext:it,setterArgumentType:tt,setter:Ht(lt,ht),setterContext:Tt})}var Od=function(m,g){m>>>=0,g>>>=0,g=zt(g),te(m,{isVoid:!0,name:g,fromWireType:()=>{},toWireType:(R,I)=>{}})};function Bd(m,g){m>>>=0,g>>>=0,m=We.toValue(m),g=We.toValue(g),m.set(g)}var Kl=[],zd=m=>{var g=Kl.length;return Kl.push(m),g},kd=(m,g)=>{for(var R=new Array(m),I=0;I<m;++I)R[I]=jn(Q[g+I*4>>>2>>>0],`parameter ${I}`);return R},Vd=(m,g,R)=>{var I=[],V=m(I,R);return I.length&&(Q[g>>>2>>>0]=We.toHandle(I)),V},Gd={},Yh=m=>{var g=Gd[m];return g===void 0?zt(m):g},Hd=function(m,g,R){g>>>=0;var I=8,[V,...it]=kd(m,g),tt=V.toWireType.bind(V),lt=it.map(Dt=>Dt.readValueFromPointer.bind(Dt));m--;var ht=new Array(m),Tt=(Dt,Ut,jt,re)=>{for(var he=0,ue=0;ue<m;++ue)ht[ue]=lt[ue](re+he),he+=I;var ge;switch(R){case 0:ge=We.toValue(Dt).apply(null,ht);break;case 2:ge=Reflect.construct(We.toValue(Dt),ht);break;case 3:ge=ht[0];break;case 1:ge=We.toValue(Dt)[Yh(Ut)](...ht);break}return Vd(tt,jt,ge)},Pt=`methodCaller<(${it.map(Dt=>Dt.name)}) => ${V.name}>`;return zd(sr(Pt,Tt))};function Wd(m,g){return m>>>=0,g>>>=0,m=We.toValue(m),g=We.toValue(g),m==g}function Xd(m,g){return m>>>=0,g>>>=0,m=We.toValue(m),g=We.toValue(g),We.toHandle(m[g])}function Yd(m){m>>>=0,m>9&&(un[m+1]+=1)}function qd(m,g,R,I,V){return m>>>=0,g>>>=0,R>>>=0,I>>>=0,V>>>=0,Kl[m](g,R,I,V)}function Zd(m){return m>>>=0,We.toHandle(Yh(m))}function $d(){return We.toHandle({})}function Jd(m){m>>>=0;var g=We.toValue(m);S(g),Nn(m)}function Kd(m,g,R){m>>>=0,g>>>=0,R>>>=0,m=We.toValue(m),g=We.toValue(g),R=We.toValue(R),m[g]=R}var jd=()=>4294901760,Qd=(m,g)=>Math.ceil(m/g)*g,tp=m=>{var g=To.buffer.byteLength,R=(m-g+65535)/65536|0;try{return To.grow(R),ot(),1}catch{}};function ep(m){m>>>=0;var g=A.length,R=jd();if(m>R)return!1;for(var I=1;I<=4;I*=2){var V=g*(1+.2/I);V=Math.min(V,m+100663296);var it=Math.min(R,Qd(Math.max(m,V),65536)),tt=tp(it);if(tt)return!0}return!1}var np=(m,g)=>{if(or)for(var R=m;R<m+g;R++){var I=at(R);I&&or.set(I,R)}},or,ip=m=>(or||(or=new WeakMap,np(0,bs.length)),or.get(m)||0),jl=[],rp=()=>jl.length?jl.pop():bs.grow(1),Ql=(m,g)=>bs.set(m,g),qh=m=>{let g=m.length;return[g%128|128,g>>7,...m]},sp={i:127,p:127,j:126,f:125,d:124,e:111},Zh=m=>qh(Array.from(m,g=>{var R=sp[g];return R})),op=(m,g)=>{var R=Uint8Array.of(0,97,115,109,1,0,0,0,1,...qh([1,96,...Zh(g.slice(1)),...Zh(g[0]==="v"?"":g[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),I=new WebAssembly.Module(R),V=new WebAssembly.Instance(I,{e:{f:m}}),it=V.exports.f;return it},$h=(m,g)=>{var R=ip(m);if(R)return R;var I=rp();try{Ql(I,m)}catch(it){if(!(it instanceof TypeError))throw it;var V=op(m,g);Ql(I,V)}return or.set(m,I),I},Jh=m=>{or.delete(at(m)),Ql(m,null),jl.push(m)};if(ql(),w(),e.noExitRuntime&&(Rt=e.noExitRuntime),e.print&&(d=e.print),e.printErr&&(E=e.printErr),e.wasmBinary&&(P=e.wasmBinary),e.arguments&&(c=e.arguments),e.thisProgram&&(l=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=$h,e.removeFunction=Jh;var Kh,tc,xi,ap,lp,To,bs;function cp(m){Kh=m.L,tc=m.N,xi=m.O,ap=To=m.J,lp=bs=m.M}var hp={p:oe,C:fe,l:Bt,x:J,F:Gt,i:Me,k:He,a:Qt,I:Sn,D:ze,A:Ye,z:Fi,w:pd,c:md,j:gd,n:yd,d:xd,o:Sd,E:Ad,s:Nd,m:Ud,h:Fd,G:Od,r:Bd,g:Hd,b:Nn,q:Wd,H:Xd,y:Yd,f:qd,t:Zd,u:$d,e:Jd,v:Kd,B:ep};function up(m){m=Object.assign({},m);var g=I=>V=>I(V)>>>0,R=I=>()=>I()>>>0;return m.L=g(m.L),m.N=g(m.N),m._emscripten_stack_alloc=g(m._emscripten_stack_alloc),m.emscripten_stack_get_current=R(m.emscripten_stack_get_current),m}function fp(){ft();function m(){e.calledRun=!0,!x&&(St(),C?.(e),e.onRuntimeInitialized?.(),Kt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),m()},1)):m()}var ar;return ar=await Y(),fp(),j?t=e:t=new Promise((m,g)=>{C=m,U=g}),t}var jx=Kx;export{Ri as Box3,Xa as Box3Helper,En as BufferAttribute,je as BufferGeometry,ss as CanvasTexture,Se as Color,Va as DirectionalLight,An as DoubleSide,ya as EdgesGeometry,$n as Euler,Wa as GridHelper,Hi as Group,za as HemisphereLight,Ii as LineBasicMaterial,rs as LineSegments,jx as Manifold,Nl as MathUtils,Ve as Matrix4,Jt as Mesh,Jn as MeshBasicMaterial,Aa as MeshStandardMaterial,an as Object3D,Nh as OrbitControls,In as PerspectiveCamera,Un as Plane,qi as PlaneGeometry,Ke as Quaternion,hs as Raycaster,Tn as SRGBColorSpace,Gh as SVGLoader,fa as Scene,Bh as TransformControls,Ct as Vector2,z as Vector3,Lh as WebGLRenderer,Jx as toCreasedNormals};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
