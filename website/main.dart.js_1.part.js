((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ia:function Ia(){},XB:function XB(d){this.$ti=d},b3R:function b3R(d){this.a=d},b3S:function b3S(d,e){this.a=d
this.b=e},
cul(d){var x
A.ayw()
if(d.length===0)return
x=A.cb(new B.ca8(d))
self.window.addEventListener("beforeunload",x)
$.ci_=new B.ca7(x)},
ca8:function ca8(d){this.a=d},
ca7:function ca7(d){this.a=d},
aBo(d){var x,w,v=new B.aBp(),u=J.S(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.aj(u.h(d,"appele_id"))
A.aj(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aBn(t,x,w)},
cgi(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hs(t,y.N,y.z):C.aJ
if(u.h(d,"cree_le")!=null)A.bt(J.n(u.h(d,"cree_le")))
return new B.Lm(s,x,w,v)},
cCq(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.agT
x=A.a([],y.t)
for(r=J.a9(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gF(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hs(s,u,t))}return new B.a9N(x)},
cvj(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nR(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.asm(w,v)},
cRk(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.asr(u,A.hp(w)?w:null,v)},
aBn:function aBn(d,e,f){this.a=d
this.c=e
this.w=f},
aBp:function aBp(){},
Lm:function Lm(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9N:function a9N(d){this.a=d},
ayD(d){return B.cSn(d)},
cSn(d){var x=0,w=A.k(y.y),v
var $async$ayD=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ayD,w)},
ceG(d,e,f,g,h,i,j,k,l,m){return new B.rd(f,m,h,l,i,d,j,k,e,g,null)},
crh(d,e,f,g,h,i,j,k,l,m,n){return new B.alS(e,g,f,d,n,k,j,i,h,l,m,null)},
ctf(d,e){var x=null
return new A.I(C.oO,A.d(d.toUpperCase(),x,2,C.R,x,x,A.t(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a_,x,x),x)},
rd:function rd(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.as=m
_.a=n},
a01:function a01(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=null
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ay=!0
_.ch=!1
_.CW=null
_.cx=e
_.fr=_.dy=_.dx=_.db=_.cy=null
_.fx=$
_.fy=!1
_.go=null
_.k1=_.id=!1
_.c=_.a=null},
bhn:function bhn(d){this.a=d},
bhm:function bhm(){},
bhb:function bhb(d){this.a=d},
bhc:function bhc(d){this.a=d},
bha:function bha(d){this.a=d},
bhd:function bhd(d){this.a=d},
bhe:function bhe(){},
bhf:function bhf(d){this.a=d},
bh9:function bh9(d,e){this.a=d
this.b=e},
bhg:function bhg(){},
bhh:function bhh(d){this.a=d},
bgO:function bgO(d){this.a=d},
bgR:function bgR(d){this.a=d},
bgS:function bgS(d){this.a=d},
bgT:function bgT(d){this.a=d},
bgQ:function bgQ(d){this.a=d},
bgU:function bgU(d){this.a=d},
bgV:function bgV(d){this.a=d},
bgW:function bgW(d){this.a=d},
bgP:function bgP(d,e){this.a=d
this.b=e},
bgX:function bgX(){},
bgY:function bgY(d){this.a=d},
bhj:function bhj(d){this.a=d},
bhk:function bhk(d){this.a=d},
bgN:function bgN(d){this.a=d},
bh7:function bh7(d){this.a=d},
bh8:function bh8(d){this.a=d},
bh4:function bh4(d,e){this.a=d
this.b=e},
bh5:function bh5(d){this.a=d},
bh6:function bh6(d){this.a=d},
bhi:function bhi(){},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgG:function bgG(d,e){this.a=d
this.b=e},
bgH:function bgH(d){this.a=d},
bgI:function bgI(d,e){this.a=d
this.b=e},
bgM:function bgM(d){this.a=d},
bgF:function bgF(d){this.a=d},
bgD:function bgD(d){this.a=d},
bgE:function bgE(d,e){this.a=d
this.b=e},
bgK:function bgK(){},
bgL:function bgL(){},
bh_:function bh_(d){this.a=d},
bh0:function bh0(d){this.a=d},
bh1:function bh1(d){this.a=d},
bh2:function bh2(d){this.a=d},
bgZ:function bgZ(d){this.a=d},
bh3:function bh3(d){this.a=d},
bhl:function bhl(d){this.a=d},
alS:function alS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
ZL:function ZL(d,e){this.c=d
this.a=e},
zA:function zA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NP:function NP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ar0:function ar0(d,e){var _=this
_.d=$
_.dg$=d
_.b_$=e
_.c=_.a=null},
bVg:function bVg(d,e){this.a=d
this.b=e},
a6B:function a6B(){},
cVN(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a9(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gF(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bi(j,"video/"))m=C.c.bM(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.f.B(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.f.B(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.f.B(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.f.B(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.f.B(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.f.B(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.f.B(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.f.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Z(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cuv(d){var x=new B.caA(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.ar(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
caA:function caA(){},
b2B:function b2B(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b2D:function b2D(d){this.a=d},
b2E:function b2E(d){this.a=d},
b2F:function b2F(d){this.a=d},
b2C:function b2C(d){this.a=d},
a9w:function a9w(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aEx:function aEx(d){this.a=d},
aEy:function aEy(d){this.a=d},
cuO(d){var x=y.U,w=A.H(new A.ae(A.a(d.split(" "),y.s),new B.cbk(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaK(w),0)).toUpperCase()},
cbk:function cbk(){},
adb:function adb(){this.a=null},
aPM:function aPM(d){this.a=d},
aYb:function aYb(){},
pR:function pR(d,e){this.e=d
this.b=e},
aTf:function aTf(d){this.a=d},
aTg:function aTg(d){this.a=d},
cfr(d){var x=new B.adE(d)
x.aOn(d)
return x},
adE:function adE(d){this.d=d
this.c=null},
aTc:function aTc(d){this.a=d},
aTd:function aTd(d){this.a=d},
aTe:function aTe(d){this.a=d},
Tw:function Tw(){},
aT0:function aT0(){},
aT1:function aT1(){},
aT2:function aT2(d){this.a=d},
aT_:function aT_(d){this.a=d},
cHS(d,e){var x=y.N
x=new B.afE(d,e,A.B(x,y.E),A.B(x,y.z))
x.aOv(d,e)
return x},
afE:function afE(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aYd:function aYd(d){this.a=d},
aYe:function aYe(d){this.a=d},
aYf:function aYf(d){this.a=d},
aYg:function aYg(d){this.a=d},
aYh:function aYh(d){this.a=d},
aYi:function aYi(d){this.a=d},
aYj:function aYj(d){this.a=d},
aYk:function aYk(d){this.a=d},
aYc:function aYc(d){this.a=d},
aYl:function aYl(d){this.a=d},
cHV(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aJ>"))
x=J.d_(x,new B.aYp(),y.W)
return A.H(x,!0,x.$ti.i("aD.E"))},
cHU(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aM(x,new B.aYo(w))
return w},
cHT(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aM(x,new B.aYn(w))
return w},
aYp:function aYp(){},
aYo:function aYo(d){this.a=d},
aYn:function aYn(d){this.a=d},
afG:function afG(d){this.a=d},
aYq:function aYq(){},
cg5:function cg5(d){this.a=d},
cTJ(){return C.b.oo(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cbu())!==-1},
cbu:function cbu(){},
cpk(){var x=A.a([],y.d),w=$.cpl
$.cpl=w+1
return new B.VM(w,x,D.bbl,$.ad())},
VM:function VM(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
aYw:function aYw(d){this.a=d},
aYs:function aYs(d){this.a=d},
aYt:function aYt(d){this.a=d},
aYu:function aYu(d){this.a=d},
aYv:function aYv(){},
cn8(d,e,f,g){var x,w={}
w.a=d
x=new B.abU(g.i("abU<0>"))
x.aO4(e,f,w,g)
return x},
abU:function abU(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aMk:function aMk(d,e){this.a=d
this.b=e},
aMj:function aMj(d){this.a=d},
a0J:function a0J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
blh:function blh(){},
aic:function aic(d){this.b=this.a=$
this.$ti=d},
aid:function aid(){},
ce8(d,e){return B.cBs(d,e)},
cBs(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$ce8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a2Q("ws")&&!d.a2Q("wss"))throw A.p(A.fX(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AI(r,A.kc(null,null,null,!1,y.D))
u=new A.aL($.aT,y.cF)
p=new A.bB(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.hZ(new B.Mr("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qD(r,"open",!1,y.C).gP(0).bv(0,new B.aDC(p,q),y.H)
t=y.C
s=y.H
new A.qD(r,"error",!1,t).gP(0).bv(0,new B.aDD(p,q),s)
A.ic(r,"message",new B.aDE(q),!1,y.m)
new A.qD(r,"close",!1,t).gP(0).bv(0,new B.aDF(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ce8,w)},
AI:function AI(d,e){this.a=d
this.b=e},
aDC:function aDC(d,e){this.a=d
this.b=e},
aDD:function aDD(d,e){this.a=d
this.b=e},
aDE:function aDE(d){this.a=d},
aDF:function aDF(d,e){this.a=d
this.b=e},
cgO(){return new B.Mq("Connection Closed")},
vJ:function vJ(){},
LR:function LR(d){this.a=d},
Hb:function Hb(d){this.a=d},
HC:function HC(d,e){this.a=d
this.b=e},
Mr:function Mr(d){this.a=d},
Mq:function Mq(d){this.a=d},
cAR(d){var x=null,w=$.aT,v=new B.aic(y.Z),u=y.X,t=A.kc(x,x,x,!0,u),s=A.kc(x,x,x,!0,u)
v.a=B.cn8(new A.dQ(s,A.y(s).i("dQ<1>")),new A.Ok(t),!0,u)
v.b=B.cn8(new A.dQ(t,A.y(t).i("dQ<1>")),new A.Ok(s),!1,u)
v=new B.azU(new A.bB(new A.aL(w,y.d4),y.w),v)
v.aNQ(d)
return v},
azU:function azU(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azY:function azY(d){this.a=d},
azV:function azV(d){this.a=d},
azW:function azW(d){this.a=d},
azX:function azX(d,e){this.a=d
this.b=e},
azZ:function azZ(d){this.a=d},
awp:function awp(d,e){this.b=d
this.a=e},
ajP:function ajP(d){this.a=d},
cTl(d){switch(d){case"new":return D.bb8
case"checking":return D.bb9
case"connected":return D.bbb
case"completed":return D.bba
case"failed":return D.RG
case"disconnected":return D.bbd
case"closed":return D.RH
case"count":return D.bbc}return D.RH},
cTm(d){switch(d){case"new":return D.RI
case"gathering":return D.bbe
case"complete":return D.bbf}return D.RI},
cW5(d){switch(d){case"stable":return D.bbg
case"have-local-offer":return D.bbh
case"have-local-pranswer":return D.bbj
case"have-remote-offer":return D.bbi
case"have-remote-pranswer":return D.bbk
case"closed":return D.RR}return D.RR},
cVn(d){switch(d){case"new":return D.RL
case"connecting":return D.RM
case"connected":return D.RN
case"closed":return D.xh
case"disconnected":return D.RK
case"failed":return D.RJ}return D.xh},
cvM(d){if(d==null)return null
return $.cWw.h(0,d)},
yC:function yC(d,e){this.a=d
this.b=e},
VI:function VI(d,e){this.a=d
this.b=e},
yA:function yA(d,e){this.a=d
this.b=e},
oG:function oG(d,e){this.a=d
this.b=e},
yB:function yB(d,e){this.a=d
this.b=e},
aYa:function aYa(){},
Ty:function Ty(){},
JB:function JB(){},
aSZ:function aSZ(){},
KF:function KF(d,e,f){this.a=d
this.b=e
this.c=f},
VJ:function VJ(){},
cg4:function cg4(){},
afF:function afF(){},
KG:function KG(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
KE:function KE(){},
aYm:function aYm(d){this.d=d},
VK:function VK(){},
aYr:function aYr(){},
E6:function E6(d,e){this.a=d
this.b=e},
Y0:function Y0(d,e){this.b=d
this.d=e},
VL:function VL(d,e){this.b=d
this.c=e},
VN:function VN(d,e,f){this.a=d
this.b=e
this.c=f},
cio(){var x=0,w=A.k(y.H),v
var $async$cio=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cio,w)},
cf7(d){var x=0,w=A.k(y.y)
var $async$cf7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.p("The is not a video track => "+d.l(0))
throw A.p("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cf7,w)},
adY(d){var x=0,w=A.k(y.H),v
var $async$adY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b8t("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$adY)
case 2:return A.i(null,w)}})
return A.j($async$adY,w)},
aUR(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUR=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hs(y.f.a(A.GA(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.ZN(0,u),$async$aUR)
case 5:case 4:v=A.eb(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUR,w)},
b8t(d,e,f,g){return B.cLn(d,e,f,g,f.i("0?"))},
cLn(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b8t=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b8s(),$async$b8t)
case 3:v=D.Ng.ck(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b8t,w)},
b8s(){var x=0,w=A.k(y.H),v,u
var $async$b8s=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cr1?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Ng.ck("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$b8s)
case 4:$.cr1=!0
case 3:return A.i(null,w)}})
return A.j($async$b8s,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Ia.prototype={
E(d,e){this.a.E(0,e)},
em(d,e){this.a.em(d,e)},
aA(d){return this.a.aA(0)},
$ieY:1}
B.XB.prototype={
ib(d){var x=A.cK("subscription"),w=A.kc(new B.b3R(x),null,null,!0,this.$ti.y[1])
x.b=d.io(new B.b3S(this,w),w.gtT(w),w.gtF())
return new A.dQ(w,A.y(w).i("dQ<1>"))}}
B.aBn.prototype={}
B.Lm.prototype={}
B.a9N.prototype={}
B.rd.prototype={
O(){return new B.a01(A.b3(y.N),C.Y)}}
B.a01.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b2B(B.cpk(),B.cpk())
o.d!==$&&A.b4()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a9w(new A.dq(n,n,y.g),new A.dq(n,n,y.n))
o.e!==$&&A.b4()
o.e=v
x.ch=new B.bhn(o)
o.fy=!0
o.fx!==$&&A.b4()
o.fx=new B.adb()
u=w.x
if(u!=null){t=$.hY()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.hY()
t=o.r
s=w.e
q=w.d
p=w.f
u.buX(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.Ue()
return}if(x.f)o.Vw()
o.t4()},
Vw(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Vw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wN("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Vw)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Vw,w)},
m(){var x=this,w=x.cy
if(w!=null)w.W(0)
w=x.db
if(w!=null)w.W(0)
w=x.dx
if(w!=null)w.W(0)
w=x.dy
if(w!=null)w.W(0)
w=x.fr
if(w!=null)w.W(0)
w=x.fx
w===$&&A.e()
w.d7()
if(x.fy)w.h8()
w=$.hY()
if(!(w.w&&w.a===x.r&&!x.y)){A.ayw()
w=x.d
w===$&&A.e()
w.h8()
w=x.e
w===$&&A.e()
w.Fg()}x.a4()},
Ue(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Ue=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ai()
s.w=o.gnk()
o=$.hY()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.oL(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aB(o,0,!1).dM(m)}B.cul(s.r)
u=4
s.a.toString
o=$.ai()
x=7
return A.c(o.c6("/messagerie/appels/"+s.r+"/signaux"),$async$Ue)
case 7:r=e
for(o=J.a9(r),m=s.f;o.u();){q=o.gF(o)
p=B.cgi(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.md(A.b("Appel termin\xe9"))
x=1
break $async$outer}}u=2
x=6
break
case 4:u=3
k=t
x=6
break
case 3:x=2
break
case 6:o=s.c!=null
if(!o||s.y){x=1
break}n.f=new B.bhb(s)
n.r=new B.bhc(s)
n.w=new B.bhd(s)
s.z=!0
if(o)s.k(new B.bhe())
s.dx=A.fC(C.c9,new B.bhf(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c7(n,A.y(n).i("c7<1>")).d2(s.gavq())
o=o.w
s.fr=new A.c7(o,A.y(o).i("c7<1>")).d2(new B.bhg())
s.cy=A.fC(C.es,new B.bhh(s))
s.yl()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ue,w)},
aXl(){var x=this.db
if(x!=null)x.W(0)
this.db=A.dl(C.et,new B.bgO(this))},
t4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$t4)
case 10:r=e
j=s.r=B.aBo(r).a
x=8
break
case 9:i=$.ai()
x=11
return A.c(i.FK(j.c),$async$t4)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.hY()
i.buD(j)
B.cul(s.r)
if(s.a.f)i.a0s()
q=B.aBo(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.md(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ai()
s.w=j.gnk()
g="ice"
s.a.toString
j=$.ai()
p=j.a1r()
o=s.L4()
x=12
return A.c(p,$async$t4)
case 12:n=e
m=B.cCq(n)
x=15
return A.c(o,$async$t4)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bgR(s))
x=16
return A.c(A.f6(C.oy,null,y.z),$async$t4)
case 16:if(s.c==null){x=1
break}s.md(null)
x=1
break
case 14:s.aXl()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.x0(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$t4)
case 17:j.f=new B.bgS(s)
j.r=new B.bgT(s)
j.w=new B.bgU(s)
if(s.c==null){x=1
break}s.k(new B.bgV(s))
i.bC1()
s.dx=A.fC(C.c9,new B.bgW(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c7(i,A.y(i).i("c7<1>")).d2(s.gavq())
i=j.w
s.fr=new A.c7(i,A.y(i).i("c7<1>")).d2(new B.bgX())
s.a.toString
i=$.ai()
l=i.b
if(l!=null&&J.aF(l)!==0){s.a.toString
$.ai()
j.a_N(C.c.jp("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.fC(C.es,new B.bgY(s))
s.yl()
u=2
x=6
break
case 4:u=3
f=t
k=A.ao(f)
if(s.c==null){x=1
break}A.p9().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aDJ(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cQ?k.a:s.b7R(g)
j.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.md(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t4,w)},
b7R(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
L4(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$L4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a7q(),$async$L4)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.GJ(!1),$async$L4)
case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
p=t
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L4,w)},
a7q(){var x=0,w=A.k(y.y),v,u=this
var $async$a7q=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ayD(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7q,w)},
yl(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yl=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ai()
x=7
return A.c(p.c6("/messagerie/appels/"+s.r+"/signaux"),$async$yl)
case 7:r=e
for(p=J.a9(r);p.u();){q=p.gF(p)
s.avr(B.cgi(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$yl,w)},
avr(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.M6(d)
break
case"reponse":if(!t.a.f)return
v=B.cvj(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.ZM(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bv(0,new B.bhj(t),y.a).fM(new B.bhk(t))
break
case"candidat_ice":u=B.cRk(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.ZC(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.JB()
break
case"refuse":t.md(A.b("Appel refus\xe9"))
break
case"annule":t.md(A.b("Appel annul\xe9"))
break
case"termine":t.md(A.b("Appel termin\xe9"))
break}},
JB(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$JB=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qH(),$async$JB)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bgN(s))
u=2
x=8
break
case 6:u=5
o=t
x=8
break
case 5:x=2
break
case 8:case 4:if(s.c==null||s.y||s.x){x=1
break}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fb(),$async$JB)
case 14:r=e
if(s.c!=null&&!s.y)s.VQ("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.md(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$JB,w)},
M6(d){return this.bgr(d)},
bgr(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$M6=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cvj(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qH(),$async$M6)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bh7(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bh8(s))
$.hY().aBl("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fc(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$M6)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.XV()
s.VQ("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.md(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$M6,w)},
XV(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$XV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.W(0)
t=u.fx
t===$&&A.e()
t.d7()
u.k(new B.bh4(u,!1))
t=$.hY()
t.bEq()
s=u.Q
t.afU(u.as,s)
B.cio()
case 1:return A.i(v,w)}})
return A.j($async$XV,w)},
yd(d,e,f){return this.aZd(d,e,f)},
VQ(d,e){return this.yd(d,e,!0)},
aZd(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$yd=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ai()
x=6
return A.c(s.azi(t.r,e,d),$async$yd)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.md(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$yd,w)},
LW(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.W(0)
r=s.fx
r===$&&A.e()
r.d7()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ai()
x=9
return A.c(q.Pr(r,"termine"),$async$LW)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.ayw()
$.hY().H6()
r=s.c
if(r!=null)A.J(r,!1).bg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LW,w)},
asT(){var x=this
if(!x.x||x.y)return
$.hY().bG_()
x.k(new B.bh5(x))
$.aS.aI$.push(new B.bh6(x))},
md(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.W(0)
x=v.fx
x===$&&A.e()
x.d7()
x=v.r
if(x.length!==0){v.a.toString
w=$.ai()
w.Pr(x,"termine").fM(new B.bhi())}if(d!=null&&v.c!=null)v.c.C(y.q).f.H(A.R(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.ayw()
$.hY().H6()
x=v.c
if(x!=null)A.J(x,!1).bg()},
Uo(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Uo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a6u(u),$async$Uo)
case 2:if(v.c!=null)v.k(new B.bgJ(v,u))
$.hY().afU(v.as,u)
return A.i(null,w)}})
return A.j($async$Uo,w)},
Un(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Un=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Uf(!v.as),$async$Un)
case 2:u=$.hY()
t=v.Q
u.afU(v.as,t)
return A.i(null,w)}})
return A.j($async$Un,w)},
Uf(d){return this.aQs(d)},
aQs(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Uf=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.I_(d),$async$Uf)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ao(o)
A.p9().$1("Appel : haut-parleur impossible : "+A.aDJ(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bgG(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Uf,w)},
C0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Er(),$async$C0)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.T9(!0),$async$C0)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bgH(u))
$.hY().aBk(!0)
u.VQ("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.T9(q),$async$C0)
case 7:if(u.c!=null)u.k(new B.bgI(u,q))
$.hY().aBk(q)
case 1:return A.i(v,w)}})
return A.j($async$C0,w)},
IR(){var x=0,w=A.k(y.H),v=this,u
var $async$IR=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.ZW(),$async$IR)
case 2:return A.i(null,w)}})
return A.j($async$IR,w)},
auu(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.hY()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.ba(C.d.l(C.d.aq(x,60)),2,"0")+":"+C.c.ba(C.d.l(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Up(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Up=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Er(),$async$Up)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bgM(u))
$.hY().aBl("video")
u.VQ("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Up,w)},
Iy(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Iy=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Tu(),$async$Iy)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c8(s)?A.b("Statistiques indisponibles pour cet appel."):B.cuv(s)
t=u.c
t.toString
x=4
return A.c(A.bP(null,null,!0,null,new B.bgF(r),t,null,!0,y.H),$async$Iy)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Iy,w)},
IU(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ex(),$async$IU)
case 5:if(u.c!=null)u.k(new B.bgK())
x=1
break
case 4:x=6
return A.c(t.Az(),$async$IU)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bgL())
case 1:return A.i(v,w)}})
return A.j($async$IU,w)},
bb5(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayY,u,u,new B.bh_(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.cJ,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ay(x?D.aw0:D.avW,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bh0(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cJ,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayV,u,u,new B.bh1(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.cJ,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayD,u,u,new B.bh2(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.cJ,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dO(D.tE,new B.bh3(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oL(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ec(p,A.afH(o.e,!1,C.xj),C.x,!1,p,q.gal1(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bm(A.A(A.a([new B.NP(x,v,u,56,p),C.V,B.ctf(x,22),C.u,A.d(q.auu(),p,p,p,p,p,D.yE,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.E_(0,x)],y.p)
if(q.ch)x.push(A.ep(p,A.i0(A.P(12),A.afH(o.d,!0,C.xj),C.aG),160,p,p,16,16,110))
if(q.ch)x.push(A.ep(p,new A.ac(36,36,A.aI(!1,D.ayX,C.l,p,C.o,p,p,p,p,q.gal1(),p,A.cv(C.agQ,p,p,p,p,C.O,C.cn,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ep(p,new B.ZL(q.gasS(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ep(24,B.crh(q.ay,!0,v,o,q.gal5(),q.gal0(),q.gal2(),q.gal3(),q.garu(),q.gasz(),!0),p,p,0,0,p,p))
x=A.ee(C.bd,x,C.m,C.bc,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ep(p,A.uT(A.afH(o.e,!1,C.qe),0),1,p,0,p,0,1))
if(q.x)v.push(A.ep(p,new B.ZL(q.gasS(),p),p,p,16,p,16,p))
o=B.ctf(q.a.e,24)
u=A.d(q.auu(),p,p,p,p,p,D.yE,C.a_,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bm(new B.NP(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.V,o,C.u,new A.I(C.oO,u,p),t,B.crh(q.ay,!1,r,s,q.gal5(),q.gal0(),q.gal2(),q.gal3(),q.garu(),q.gasz(),q.x),C.V],x),C.n,C.h,C.j))
v=A.ee(C.bd,v,C.m,C.bc,p)
o=v}return A.Km(w,A.dj(p,C.k,A.e3(!0,o,C.O,!0),p,p,p),new B.bhl(q),y.K)}}
B.alS.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.a_(new B.zA(C.v4,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aw2:D.aw3,q=A.b("Appel vid\xe9o")
r=A.a_(new B.zA(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.avM:D.avL
w=y.p
q=A.V(A.a([s,r,A.a_(new B.zA(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.j,u,u)
x=A.b("Plus")
return A.U(u,A.A(A.a([q,C.V,A.V(A.a([A.a_(new B.zA(C.E5,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.zA(C.uX,!1,A.b("Terminer"),v.as,C.bO,u),1),D.asB],w),C.n,u,C.h,C.j,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.Y(D.tE,u,u,t,u,u,C.w),u,u,u,C.oN,D.amy,u,u,u)}}
B.ZL.prototype={
v(d){var x=null
return A.A(A.a([new A.ac(48,48,A.aI(!1,D.ayC,C.l,x,C.o,x,x,x,x,this.c,x,A.cv(C.fl,x,x,x,x,C.O,C.cn,x,x)),x),C.W,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.VR,x,x,x)],y.p),C.n,C.h,C.G)}}
B.zA.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.fl
if(!r)x=C.i
else x=u.d?C.k:C.i
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.O,C.cn,t,t)
return A.uT(A.A(A.a([new A.ac(72,72,A.aI(!1,A.ay(u.c,x,t,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bks,C.a_,t,t)],y.p),C.n,C.h,C.G),w)}}
B.NP.prototype={
O(){return new B.ar0(null,null)}}
B.ar0.prototype={
V(){var x,w=this
w.Z()
x=A.cE(null,A.cT(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.H0(0,!0)
w.d!==$&&A.b4()
w.d=x},
aW(d){var x,w
this.bd(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cT(0,0,x?1100:2400,0)
w.H0(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aMX()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iI(v,x,v,v,t):A.iI(C.t,v,A.d(B.cuO(u.c),v,v,v,v,v,A.t(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.ik(q,new B.bVg(w,s),u),v)}}
B.a6B.prototype={
m(){var x=this,w=x.b_$
if(w!=null)w.R(0,x.gek())
x.b_$=null
x.a4()},
bO(){this.cq()
this.ce()
this.el()}}
B.b2B.prototype={
gaCW(){return this.e},
gazR(){return this.c},
GJ(d){return this.bE6(!1)},
bE6(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jJ(0),$async$GJ)
case 3:$.azj()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Tw().B6(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$GJ)
case 4:q=f
u.b=q
t.sBl(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GJ,w)},
x0(d,e){return this.bEX(d,!1)},
bEX(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$x0=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jJ(0),$async$x0)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.GJ(!1),$async$x0)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.azj().adX(d,A.B(y.N,y.z)),$async$x0)
case 6:t=v.a=g
s=u.HO(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Zz(0,p,u),$async$x0)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.Dq(),$async$x0)
case 11:t.e=new B.b2D(v)
t.Q=new B.b2E(v)
t.d=new B.b2F(v)
return A.i(null,w)}})
return A.j($async$x0,w)},
aX5(d){var x,w,v,u=this
u.c=d
x=d.oL(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBl(0,d)
u.IJ()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBl(0,d)
v=u.r
if(v!=null)v.$0()}}},
IJ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$IJ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.SE(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUR(n,s),$async$IJ)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ao(l)
A.p9().$1("Appel : volume distant impossible : "+A.aDJ(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$IJ,w)},
Dq(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Z(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cHV(o)
m=B.cHU(o)
B.cHT(o)
r=new B.aYm(m)
q=r.d
if(q==null||J.aF(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.I2(r),$async$Dq)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Dq,w)},
Fb(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fb=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a02(0),$async$Fb)
case 3:t=e
x=4
return A.c(s.I0(0,t),$async$Fb)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fb,w)},
Fc(d){return this.bu_(d)},
bu_(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.I3(0,new B.E6(d.h(0,"sdp"),d.h(0,"type"))),$async$Fc)
case 3:x=4
return A.c(s.a0_(0),$async$Fc)
case 4:t=f
x=5
return A.c(s.I0(0,t),$async$Fc)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fc,w)},
ZM(d){return this.bpy(d)},
bpy(d){var x=0,w=A.k(y.H),v=this,u
var $async$ZM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.I3(0,new B.E6(d.h(0,"sdp"),d.h(0,"type"))),$async$ZM)
case 2:return A.i(null,w)}})
return A.j($async$ZM,w)},
ZC(d){return this.bpf(d)},
bpf(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ZC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Zs(new B.KF(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$ZC)
case 3:case 1:return A.i(v,w)}})
return A.j($async$ZC,w)},
a6u(d){return this.aGX(d)},
aGX(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a6u=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.SE(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slx(0,t)
return A.i(null,w)}})
return A.j($async$a6u,w)},
I_(d){return this.aGK(d)},
aGK(d){var x=0,w=A.k(y.H),v=this
var $async$I_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.adY(d),$async$I_)
case 2:v.CW=d
x=3
return A.c(v.IJ(),$async$I_)
case 3:return A.i(null,w)}})
return A.j($async$I_,w)},
T9(d){return this.aGB(d)},
aGB(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$T9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oL(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slx(0,d)
return A.i(null,w)}})
return A.j($async$T9,w)},
ZW(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$ZW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oL(0)
if(s==null)s=D.Hk
if(s.length===0){x=1
break}x=3
return A.c(B.cf7(C.b.gP(s)),$async$ZW)
case 3:case 1:return A.i(v,w)}})
return A.j($async$ZW,w)},
qH(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qH=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.oL(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.azj()
m=y.N
l=y.S
x=7
return A.c(new B.Tw().B6(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qH)
case 7:r=a2
q=J.ckv(r)
if(J.aF(q)===0){v=!1
x=1
break}p=J.fD(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.eb(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cH(m,y.H),$async$qH)
case 8:s.d.sBl(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cA8(e,p,m),$async$qH)
case 9:o=a2
s.as=o
x=10
return A.c(s.Dq(),$async$qH)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cku(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a7S(n)
if(!i.b(g)){f=new A.aL($.aT,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qH)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.G)(m),++h
x=11
break
case 13:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qH,w)},
Er(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Er=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qH(),$async$Er)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Fb(),$async$Er)
case 8:r=e
v=r
x=1
break
u=2
x=7
break
case 5:u=4
p=t
v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Er,w)},
Az(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Az=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cn()===C.b7){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.azj()
x=7
return A.c(new B.Tw().HC(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$Az)
case 7:q=a3
p=J.ckv(q)
if(J.aF(p)===0){v=!1
x=1
break}o=J.fD(p)
l=s.b
k=l==null?null:l.oL(0)
n=k==null?D.Hk:k
s.ax=J.aF(n)!==0?J.fD(n):null
x=8
return A.c(r.a4N(o),$async$Az)
case 8:s.at=q
s.ay=!0
s.d.sBl(0,q)
x=9
return A.c(s.Dq(),$async$Az)
case 9:o.c=new B.b2C(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cku(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a7S(m)
if(!g.b(e)){d=new A.aL($.aT,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Az)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.G)(l),++f
x=10
break
case 12:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Az,w)},
Ex(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ex=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a4N(q),$async$Ex)
case 9:case 8:u=2
x=6
break
case 4:u=3
g=t
x=6
break
case 3:x=2
break
case 6:o=s.at
o=o==null?null:o.HO(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a7S(p)
if(!k.b(i)){h=new A.aL($.aT,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ex)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.G)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBl(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ex,w)},
Tu(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Tu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aJ
x=1
break}u=4
x=7
return A.c(J.cAt(o),$async$Tu)
case 7:r=e
q=B.cVN(r,s.Q)
s.Q=q
A.p9().$1("Appel : statistiques : "+B.cuv(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aJ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Tu,w)},
h8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.HO(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a7S(r)
if(!m.b(k)){j=new A.aL($.aT,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h8)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.G)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.adY(!1),$async$h8)
case 15:u=2
x=14
break
case 12:u=11
g=t
x=14
break
case 11:x=2
break
case 14:u=17
p=s.a
p=p==null?null:p.aA(0)
x=20
return A.c(y.x.b(p)?p:A.cH(p,y.H),$async$h8)
case 20:u=2
x=19
break
case 17:u=16
f=t
x=19
break
case 16:x=2
break
case 19:s.a=null
p=s.b
p=p==null?null:p.HO(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a7S(q)
if(!m.b(k)){j=new A.aL($.aT,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h8)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.G)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$h8)
case 33:u=2
x=32
break
case 30:u=29
d=t
x=32
break
case 29:x=2
break
case 32:u=35
x=38
return A.c(s.e.m(),$async$h8)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$h8,w)}}
B.a9w.prototype={
gbs1(){return this.b!=null&&!this.e},
a_N(d,e){return this.bs2(d,e)},
bs2(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_N=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.II(),$async$a_N)
case 2:return A.i(null,w)}})
return A.j($async$a_N,w)},
II(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$II=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aF(r)===0){x=1
break}u=4
q=B.cAR(B.ce8(A.cD(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$II)
case 7:s.f=0
p=s.y
if(p!=null&&J.aF(p)!==0)try{o=y.N
q.gkv().a.E(0,C.a7.ew(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dQ(o,A.y(o).i("dQ<1>")).bx(s.gbfA(),!0,s.gbe0(),new B.aEx(s))
u=2
x=6
break
case 4:u=3
m=t
s.aaN()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$II,w)},
bfB(d){var x,w,v,u
try{x=C.a7.cN(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cgi(w))}catch(u){}},
aaN(){var x,w=this,v=w.c
if(v!=null)v.W(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aNF[v]
w.f=v+1
v=w.d
if(v!=null)v.W(0)
w.d=A.dl(A.cT(0,0,0,x),new B.aEy(w))},
Fg(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Fg=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.W(0)
s=t.c
s=s==null?null:s.W(0)
x=2
return A.c(y.x.b(s)?s:A.cH(s,y.H),$async$Fg)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkv().aA(0)
x=7
return A.c(y._.b(s)?s:A.cH(s,y.z),$async$Fg)
case 7:v=1
x=6
break
case 4:v=3
q=u
x=6
break
case 3:x=1
break
case 6:t.b=null
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Fg,w)}}
B.adb.prototype={
wN(d){return this.bB9(d)},
bB9(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wN=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.PK(!1,!1):r).aU(0),$async$wN)
case 6:r=t.a
r.toString
x=7
return A.c(r.uU(A.AD(A.cD("asset:///"+d,0,null),null,null),null,!0),$async$wN)
case 7:x=8
return A.c(t.a.jt(C.MR),$async$wN)
case 8:x=9
return A.c(t.a.iM(1),$async$wN)
case 9:t.a.ei(0).fM(new B.aPM(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.ao(p)
A.p9().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wN,w)},
d7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aU(0)
x=6
return A.c(y.x.b(s)?s:A.cH(s,y.H),$async$d7)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$d7,w)},
h8(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h8=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cH(s,y.H),$async$h8)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:t.a=null
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$h8,w)}}
B.aYb.prototype={
adX(d,e){return this.btD(d,e)},
btD(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$adX=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.B(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iR(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cd(t)))
t=J.n(s)
v=B.cHS(C.dR.gpF().bh(new A.fx(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$adX,w)}}
B.pR.prototype={
SE(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aJ>"))
J.h8(w,new B.aTf(x))
return x},
oL(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aJ>"))
J.h8(w,new B.aTg(x))
return x},
HO(d){var x=A.H(this.SE(0),!0,y.G)
C.b.t(x,this.oL(0))
return x}}
B.adE.prototype={
aOn(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aTc(x)))
w.addEventListener("mute",A.cb(new B.aTd(x)))
w.addEventListener("unmute",A.cb(new B.aTe(x)))},
slx(d,e){this.d.enabled=e},
ZN(d,e){return this.bpB(0,e)},
bpB(d,e){var x=0,w=A.k(y.H),v=this
var $async$ZN=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dR(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$ZN)
case 2:return A.i(null,w)}})
return A.j($async$ZN,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Tw.prototype={
B6(d,e){return this.aFM(0,e)},
aFM(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B6=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cTJ())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fM(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aT0())
e.cb(0,"audio",new B.aT1())}catch(a0){A.qL("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fc(e.h(0,"audio"),i,i).an(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.h8(s,new B.aT2(r))
J.fM(e.h(0,"audio"),"optional")
J.tJ(e.h(0,"audio"),r)}}catch(a0){q=A.ao(a0)
p=A.bE(a0)
A.qL("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cd(e)
x=10
return A.c(A.dR(o.getUserMedia(h.a(n)),h),$async$B6)
case 10:m=a2
v=new B.pR(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dR(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B6)
case 11:l=a2
v=new B.pR(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ao(f)
i=J.n(k)
throw A.p("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B6,w)},
HC(d){return this.aFc(d)},
aFc(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HC=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.c(A.dR(s.getDisplayMedia(n.a(r)),n),$async$HC)
case 10:q=f
v=new B.pR(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cd(A.Z(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dR(n.getUserMedia({video:m,audio:l}),y.m),$async$HC)
case 11:p=f
v=new B.pR(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ao(j)
n=J.n(o)
throw A.p("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HC,w)}}
B.afE.prototype={
aOv(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.aYd(x)))
w.addEventListener("icecandidate",A.cb(new B.aYe(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.aYf(x)))
w.onicegatheringstatechange=A.cb(new B.aYg(x))
w.addEventListener("signalingstatechange",A.cb(new B.aYh(x)))
if(!$.cjd())w.addEventListener("connectionstatechange",A.cb(new B.aYi(x)))
w.addEventListener("negotiationneeded",A.cb(new B.aYj(x)))
w.addEventListener("track",A.cb(new B.aYk(x)))},
a02(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a02=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createOffer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a02)
case 3:t=f
v=new B.E6(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a02,w)},
a0_(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createAnswer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0_)
case 3:t=f
v=new B.E6(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0_,w)},
I0(d,e){return this.aGR(0,e)},
aGR(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I0=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$I0)
case 2:return A.i(null,w)}})
return A.j($async$I0,w)},
I3(d,e){return this.aH6(0,e)},
aH6(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$I3)
case 2:return A.i(null,w)}})
return A.j($async$I3,w)},
Zs(d){return this.boM(d)},
boM(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Zs=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dR(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Zs)
case 2:return A.i(null,w)}})
return A.j($async$Zs,w)},
SQ(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$SQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dR(r.getStats(),y.m),$async$SQ)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7_(new B.aYl(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$SQ,w)},
aA(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.eb(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aA,w)},
Zz(d,e,f){return this.bp8(0,e,f)},
bp8(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Zz=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.afG(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zz,w)}}
B.afG.prototype={
a4N(d){return this.bGs(d)},
bGs(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4N=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ao(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a4N,w)},
I2(d){return this.aGZ(d)},
aGZ(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$I2=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("an<1,as<o,@>>")
n=A.cd(A.H(new A.an(o,new B.aYq(),n),!0,n.i("aD.E")))
o=n==null?A.cd([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dR(p.setParameters(r),y.X),$async$I2)
case 7:x=8
return A.c(A.eb(!0,y.y),$async$I2)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ao(l)
if(y.L.b(p)){q=p
throw A.p("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I2,w)}}
B.cg5.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ao(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.p("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.VM.prototype={
saBz(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FY()
if(x!=null)x.style.objectFit=e},
gbGn(){return this.z!=null},
gbIE(){return"RTCVideoRenderer-"+this.Q},
avy(){var x=this,w=x.FY(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.ayr(u,x.z!=null,0,t))},
sBl(d,e){var x,w,v,u,t=this
if(e==null){x=t.FY()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.oL(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a9(y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aJ>")))
for(;x.u();){w=x.gF(x)
t.x.addTrack(w)}}if(e.SE(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a9(y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aJ>")))
for(;x.u();){w=x.gF(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aZ4()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FY()
if(u!=null){u.srcObject=t.x
x=t.FY()
x.toString
t.akJ(x)}t.sp(0,t.a.bsy(t.z!=null))},
aZ4(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FY(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].W(0)
q=u.FY()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eP()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jJ(d){var x=0,w=A.k(y.H),v=this
var $async$jJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.GV()
$.qO().uy("RTCVideoRenderer-"+v.Q,new B.aYw(v),!0)
return A.i(null,w)}})
return A.j($async$jJ,w)},
akJ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.abU.prototype={
aO4(d,e,f,g){var x=this,w=$.aT
x.a!==$&&A.b4()
x.a=new B.a0J(d,x,new A.bB(new A.aL(w,y.c),y.u),e)
if(f.a.giV())f.a=new B.XB(g.i("@<0>").aX(g).i("XB<1,2>")).ib(f.a)
w=A.kc(null,new B.aMk(f,x),null,!0,g)
x.b!==$&&A.b4()
x.b=w},
ark(){var x,w
this.d=!0
x=this.c
if(x!=null)x.W(0)
w=this.b
w===$&&A.e()
w.aA(0)}}
B.a0J.prototype={
E(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
em(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.b10(d,e)},
hW(d){return this.em(d,null)},
b10(d,e){var x=this
if(x.w){x.a.a.em(d,e)
return}x.c.mi(d,e)
x.arl()
x.b.ark()
x.a.a.aA(0).fM(new B.blh())},
aA(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ark()
x.c.d9(0,x.a.a.aA(0))}return x.c.a},
arl(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dL(0)
return},
$ieY:1}
B.aic.prototype={}
B.aid.prototype={}
B.AI.prototype={
amm(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HC(d,e))
x.aA(0)},
ait(d){var x
if((this.b.b&4)!==0)throw A.p(B.cgO())
x=A.cd(d)
x.toString
this.a.send(x)},
zt(d,e,f){return this.brE(0,e,f)},
brE(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zt=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.cgO())
u.aA(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zt,w)},
$icgN:1}
B.vJ.prototype={}
B.LR.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.LR&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hb.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hb&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hB(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HC.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HC&&e.a===this.a&&e.b===this.b},
gG(d){return A.hB([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Mr.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ica:1}
B.Mq.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.azU.prototype={
gkv(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aX()
v=w.w=new B.awp(w,x)}return v},
aNQ(d){d.jq(0,new B.azY(this),new B.azZ(this),y.a)}}
B.awp.prototype={
aA(d){var x=this.b
x.e=x.d=null
return this.aJ1(0)}}
B.ajP.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ica:1}
B.yC.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VI.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yA.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oG.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.yB.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aYa.prototype={}
B.Ty.prototype={}
B.JB.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aSZ.prototype={}
B.KF.prototype={}
B.VJ.prototype={}
B.cg4.prototype={}
B.afF.prototype={}
B.KG.prototype={}
B.KE.prototype={}
B.aYm.prototype={}
B.VK.prototype={}
B.aYr.prototype={}
B.E6.prototype={}
B.Y0.prototype={}
B.VL.prototype={}
B.VN.prototype={
ayr(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VN(x,w,v)},
bsy(d){return this.ayr(null,d,null,null)},
l(d){var x=this
return A.ag(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ax<~>()","~()","~(Lm)","bZ(KF)","bZ(VL)","bZ(oG)","~(@)","pR(@)","KE(aJ)","as<o,@>(KG)","bZ(cgN)","~(vJ)"])
B.b3R.prototype={
$0(){return J.cAb(this.a.bp())},
$S:1}
B.b3S.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ao(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.em(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.ca8.prototype={
$1(d){var x,w,v,u=$.ai().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.ew(A.Z(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:24}
B.ca7.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aBp.prototype={
$1(d){if(d==null)return null
return A.bt(J.n(d))},
$S:95}
B.bhn.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bhm())},
$S:0}
B.bhm.prototype={
$0(){},
$S:0}
B.bhb.prototype={
$1(d){this.a.yd("candidat_ice",d,!1)},
$S:164}
B.bhc.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bha(x))},
$S:0}
B.bha.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bhd.prototype={
$0(){this.a.md(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bhe.prototype={
$0(){},
$S:0}
B.bhf.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bh9(x,w))},
$S:20}
B.bh9.prototype={
$0(){return this.a.cx=new A.aB(Date.now(),0,!1).dM(this.b)},
$S:0}
B.bhg.prototype={
$1(d){},
$S:200}
B.bhh.prototype={
$1(d){this.a.yl()},
$S:20}
B.bgO.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yd("annule",C.aJ,!1)
x.md(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgR.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgS.prototype={
$1(d){this.a.yd("candidat_ice",d,!1)},
$S:164}
B.bgT.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bgQ(x))},
$S:0}
B.bgQ.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgU.prototype={
$0(){this.a.md(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgV.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bgW.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bgP(x,w))},
$S:20}
B.bgP.prototype={
$0(){return this.a.cx=new A.aB(Date.now(),0,!1).dM(this.b)},
$S:0}
B.bgX.prototype={
$1(d){},
$S:200}
B.bgY.prototype={
$1(d){this.a.yl()},
$S:20}
B.bhj.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.XV()},
$S:36}
B.bhk.prototype={
$1(d){this.a.md(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.bgN.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bh7.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bh8.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bh4.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aB(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bh5.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bh6.prototype={
$1(d){var x=this.a.c
if(x!=null)A.J(x,!1).bg()},
$S:6}
B.bhi.prototype={
$1(d){return A.B(y.N,y.z)},
$S:192}
B.bgJ.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bgG.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bgH.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bgI.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bgM.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bgF.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.cJ,x,x,x),v=this.a,u=A.d5(A.d(v,x,x,x,x,x,C.cJ,x,x,x),x,C.x,x,x,x,C.E)
return A.bY(A.a([A.aH(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bgD(d),x,x),A.aH(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bgE(v,d),x,x)],y.p),D.tE,u,x,w)},
$S:9}
B.bgD.prototype={
$0(){return A.J(this.a,!1).bg()},
$S:0}
B.bgE.prototype={
$0(){var x,w,v=null
A.r1(new A.o5(this.a))
x=this.b
A.J(x,!1).bg()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.H(A.R(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bgK.prototype={
$0(){},
$S:0}
B.bgL.prototype={
$0(){},
$S:0}
B.bh_.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.J(w,!1).bg()
x.IR()},
$S:0}
B.bh0.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.J(w,!1).bg()
x.IU()},
$S:0}
B.bh1.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.J(w,!1).bg()
x.Iy()},
$S:0}
B.bh2.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.J(w,!1).dV().bv(0,new B.bgZ(x),y.H)},
$S:0}
B.bgZ.prototype={
$1(d){return this.a.asT()},
$S:5}
B.bh3.prototype={
$1(d){return A.e3(!0,A.A(this.a,C.n,C.h,C.G),C.O,!0)},
$S:55}
B.bhl.prototype={
$2(d,e){if(!d)this.a.LW()},
$S:269}
B.bVg.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cgE(A.U(u,u,C.l,u,u,new A.Y(u,u,A.bf(C.t.aQ(t*(1-s)),C.v,3),u,u,u,C.aY),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.U(u,u,C.l,u,u,new A.Y(u,u,A.bf(C.t,C.v,2),u,u,u,C.aY),u,w,u,u,u,u,u,w)
e.toString
return A.ee(C.Z,A.a([s,w,e],y.p),C.m,C.bc,u)},
$S:1204}
B.caA.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aH(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1205}
B.b2D.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b2E.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aX5(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b2F.prototype={
$1(d){var x
if(d===D.RG){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b2C.prototype={
$0(){var x=this.a
if(x.ay){x.Ex()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aEx.prototype={
$1(d){return this.a.aaN()},
$S:25}
B.aEy.prototype={
$0(){var x=this.a
if(!x.e)x.II()},
$S:0}
B.cbk.prototype={
$1(d){return d.length!==0},
$S:7}
B.aPM.prototype={
$1(d){A.p9().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:32}
B.aTf.prototype={
$1(d){return this.a.push(B.cfr(d))},
$S:25}
B.aTg.prototype={
$1(d){return this.a.push(B.cfr(d))},
$S:25}
B.aTc.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:29}
B.aTd.prototype={
$1(d){},
$S:29}
B.aTe.prototype={
$1(d){},
$S:29}
B.aT0.prototype={
$0(){return!1},
$S:54}
B.aT1.prototype={
$0(){return!1},
$S:54}
B.aT2.prototype={
$1(d){J.h8(d,new B.aT_(this.a))},
$S:164}
B.aT_.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:47}
B.aYd.prototype={
$1(d){},
$S:29}
B.aYe.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KF(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:29}
B.aYf.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cTl(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cjd())switch(w.cx.a){case 0:w.cy=D.RL
break
case 1:w.cy=D.RM
break
case 3:w.cy=D.RN
break
case 5:w.cy=D.RJ
break
case 6:w.cy=D.RK
break
case 7:w.cy=D.xh
break
default:break}},
$S:32}
B.aYg.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cTm(w.iceGatheringState)},
$S:32}
B.aYh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cW5(w.signalingState)},
$S:32}
B.aYi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cVn(w.connectionState)},
$S:32}
B.aYj.prototype={
$1(d){},
$S:32}
B.aYk.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cfr(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aJ>"))
v=J.d_(w,new B.aYc(v),y.h)
u.$1(new B.VL(A.H(v,!0,v.$ti.i("aD.E")),x))}},
$S:29}
B.aYc.prototype={
$1(d){return new B.pR(d,this.a.as)},
$S:z+7}
B.aYl.prototype={
$2(d,e){var x,w,v=y.M.a(A.GA(d)),u=A.B(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gF(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Y0(d.type,u))},
$S:1206}
B.aYp.prototype={
$1(d){var x="id",w=y.f.a(A.GA(d)),v=J.dD(w)
if(v.an(w,x))v.j(w,x,C.f.B(A.id(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.KE()},
$S:z+8}
B.aYo.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GA(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bx(j)
x=d.maxFramerate
x=x==null?o:A.bx(x)
w=d.minBitrate
w=w==null?o:A.bx(w)
v=d.numTemporalLayers
v=v==null?o:A.bx(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bx(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.Z(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cvM(p.h(0,"priority"))
l=k==null?D.xi:k
this.a.push(new B.KG(q,r,s,u,t,v,w,x,j,l,B.cvM(p.h(0,"networkPriority"))))},
$S:25}
B.aYn.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.GA(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.afF())},
$S:25}
B.aYq.prototype={
$1(d){var x,w,v=A.B(y.N,y.z)
v.j(0,"active",d.b)
x=d.a
if(x!=null)v.j(0,"rid",x)
x=d.c
if(x!=null)v.j(0,"maxBitrate",x)
x=d.e
if(x!=null)v.j(0,"maxFramerate",x)
x=d.d
if(x!=null)v.j(0,"minBitrate",x)
x=d.f
if(x!=null)v.j(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.j(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.j(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.j(0,"ssrc",x)
x=$.cA_()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cbu.prototype={
$1(d){return J.ij(self.window.navigator.userAgent,A.bs(d,!1,!1))},
$S:7}
B.aYw.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].W(0)
C.b.ai(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.akJ(t)
v=y.bU.c
w.push(A.ic(t,"canplay",new B.aYs(x),!1,v))
w.push(A.ic(t,"resize",new B.aYt(x),!1,v))
w.push(A.ic(t,"error",new B.aYu(t),!1,v))
w.push(A.ic(t,"ended",new B.aYv(),!1,v))
return t},
$S:157}
B.aYs.prototype={
$1(d){this.a.avy()},
$S:25}
B.aYt.prototype={
$1(d){this.a.avy()},
$S:25}
B.aYu.prototype={
$1(d){var x,w,v=this.a.error
A.qL("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.MV.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oz(x,C.MU.h(0,A.aA(v,"code")),w,null))},
$S:24}
B.aYv.prototype={
$1(d){},
$S:25}
B.aMk.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.io(w.gln(w),new B.aMj(v),w.gtF())},
$S:0}
B.aMj.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.arl()
x=x.b
x===$&&A.e()
x.aA(0)},
$S:0}
B.blh.prototype={
$1(d){},
$S:26}
B.aDC.prototype={
$1(d){this.a.d9(0,this.b)},
$S:29}
B.aDD.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Mr("Failed to connect WebSocket"))
else this.b.amm(1006,"error")},
$S:29}
B.aDE.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cK("data")
if(typeof x==="string")w.b=new B.LR(A.bX(x))
else if(typeof x==="object"&&A.cnF(y.m.a(x),"ArrayBuffer"))w.b=new B.Hb(A.JM(y.R.a(x),0,null))
else throw A.p(A.aq("unexpected message type: "+J.aP(x).l(0)))
v.E(0,w.bp())},
$S:24}
B.aDF.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.amm(d.code,d.reason)},
$S:29}
B.azY.prototype={
$1(d){var x=d.b,w=this.a
new A.dQ(x,A.y(x).i("dQ<1>")).d2(new B.azV(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dQ(x,A.y(x).i("dQ<1>")).bBu(new B.azW(d),new B.azX(w,d))
w.f.dL(0)},
$S:z+10}
B.azV.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LR
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hb
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HC){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aA(0)}}},
$S:z+11}
B.azW.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aK(B.cgO())
s=A.cd(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ait(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ait(new Uint8Array(A.bO(u)))
break $label1$1}t=A.bd("Cannot send "+J.aP(d).l(0))
throw A.p(t)}}catch(r){if(!(A.ao(r) instanceof B.Mq))throw r}},
$S:18}
B.azX.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zt(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ao(q) instanceof B.Mq))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azZ.prototype={
$1(d){var x,w=d instanceof A.YM?d:new B.ajP(J.n(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hW(w)
v=v.a
v===$&&A.e()
v.aA(0)},
$S:32};(function aliases(){var x=B.Ia.prototype
x.aJ1=x.aA
x=B.a6B.prototype
x.aMX=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a01.prototype,"gavq","avr",2)
w(v,"gasz","LW",0)
w(v,"gasS","asT",1)
w(v,"gal3","Uo",0)
w(v,"gal2","Un",0)
w(v,"gal0","C0",0)
w(v,"gal1","IR",0)
w(v,"gal5","Up",0)
w(v,"garu","bb5",1)
x(v=B.a9w.prototype,"gbfA","bfB",6)
w(v,"gbe0","aaN",1)
w(B.VM.prototype,"gdz","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.Ia,B.aBn,B.Lm,B.a9N,B.b2B,B.a9w,B.adb,B.aYa,B.Ty,B.JB,B.aSZ,B.VJ,B.VK,B.aYr,B.aid,B.a0J,B.aic,B.AI,B.vJ,B.Mr,B.ajP,B.KF,B.cg4,B.afF,B.KG,B.KE,B.aYm,B.E6,B.Y0,B.VL,B.VN])
v(B.XB,A.hc)
w(A.AV,[B.b3R,B.ca7,B.bhn,B.bhm,B.bhc,B.bha,B.bhd,B.bhe,B.bh9,B.bgO,B.bgR,B.bgT,B.bgQ,B.bgU,B.bgV,B.bgP,B.bgN,B.bh7,B.bh8,B.bh4,B.bh5,B.bgJ,B.bgG,B.bgH,B.bgI,B.bgM,B.bgD,B.bgE,B.bgK,B.bgL,B.bh_,B.bh0,B.bh1,B.bh2,B.b2C,B.aEy,B.aT0,B.aT1,B.aMk,B.aMj,B.azX])
w(A.r2,[B.b3S,B.ca8,B.aBp,B.bhb,B.bhf,B.bhg,B.bhh,B.bgS,B.bgW,B.bgX,B.bgY,B.bhj,B.bhk,B.bh6,B.bhi,B.bgF,B.bgZ,B.bh3,B.caA,B.b2D,B.b2E,B.b2F,B.aEx,B.cbk,B.aPM,B.aTf,B.aTg,B.aTc,B.aTd,B.aTe,B.aT2,B.aYd,B.aYe,B.aYf,B.aYg,B.aYh,B.aYi,B.aYj,B.aYk,B.aYc,B.aYp,B.aYo,B.aYn,B.aYq,B.cbu,B.aYw,B.aYs,B.aYt,B.aYu,B.aYv,B.blh,B.aDC,B.aDD,B.aDE,B.aDF,B.azY,B.azV,B.azW,B.azZ])
w(A.a1,[B.rd,B.NP])
w(A.a3,[B.a01,B.a6B])
w(A.QB,[B.bhl,B.bVg,B.aT_,B.aYl])
w(A.a6,[B.alS,B.ZL,B.zA])
v(B.ar0,B.a6B)
v(B.aYb,B.aYa)
v(B.pR,B.Ty)
v(B.adE,B.JB)
v(B.Tw,B.aSZ)
v(B.afE,B.VJ)
v(B.afG,B.VK)
v(B.cg5,B.aYr)
v(B.VM,A.dN)
w(B.aid,[B.abU,B.azU])
w(B.vJ,[B.LR,B.Hb,B.HC])
v(B.Mq,B.Mr)
v(B.awp,B.Ia)
w(A.anz,[B.yC,B.VI,B.yA,B.oG,B.yB])
x(B.a6B,A.eH)})()
A.aw_(b.typeUniverse,JSON.parse('{"Ia":{"eY":["1"]},"XB":{"hc":["1","2"],"hc.S":"1","hc.T":"2"},"NP":{"a1":[],"m":[]},"rd":{"a1":[],"m":[]},"a01":{"a3":["rd"]},"alS":{"a6":[],"m":[]},"ZL":{"a6":[],"m":[]},"zA":{"a6":[],"m":[]},"ar0":{"a3":["NP"]},"pR":{"Ty":[]},"adE":{"JB":[]},"afE":{"VJ":[]},"afG":{"VK":[]},"VM":{"dN":["VN"],"b0":[]},"a0J":{"eY":["1"]},"AI":{"cgN":[]},"LR":{"vJ":[]},"Hb":{"vJ":[]},"HC":{"vJ":[]},"Mr":{"ca":[]},"Mq":{"ca":[]},"awp":{"eY":["@"]},"ajP":{"ca":[]}}'))
A.cs1(b.typeUniverse,JSON.parse('{"Ia":1,"a0J":1,"aid":1}'))
var y=(function rtii(){var x=A.aC
return{b:x("AI"),L:x("ca"),_:x("ax<@>"),x:x("ax<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<JB>"),B:x("C<afF>"),O:x("C<KG>"),o:x("C<Y0>"),d:x("C<kd<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<ah?>"),m:x("aJ"),M:x("Td<ah?,ah?>"),l:x("K<aJ>"),F:x("K<as<o,@>>"),J:x("K<Y0>"),j:x("K<@>"),I:x("K<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("Ty"),G:x("JB"),h:x("pR"),R:x("rs"),a:x("bZ"),K:x("ah"),W:x("KE"),Y:x("VJ"),e:x("VK"),v:x("E6"),Z:x("aic<ah?>"),N:x("o"),i:x("t9"),k:x("hS"),D:x("vJ"),U:x("ae<o>"),g:x("dq<Lm>"),n:x("dq<~>"),V:x("bB<AI>"),u:x("bB<@>"),w:x("bB<~>"),bU:x("a08<aJ>"),C:x("qD<aJ>"),cF:x("aL<AI>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Ga"),y:x("L"),z:x("@"),S:x("w"),A:x("aJ?"),cO:x("as<o,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tE=new A.T(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.agT=new B.a9N(C.bm)
D.amy=new A.Q(8,20,8,20)
D.asB=new A.ds(1,C.aL,C.y9,null)
D.avL=new A.a4(58337,"MaterialIcons",null,!1)
D.avM=new A.a4(58341,"MaterialIcons",null,!1)
D.avW=new A.a4(58721,"MaterialIcons",null,!0)
D.aw0=new A.a4(58888,"MaterialIcons",null,!1)
D.aw2=new A.a4(59048,"MaterialIcons",null,!1)
D.aw3=new A.a4(59049,"MaterialIcons",null,!1)
D.ayD=new A.au(C.v0,null,C.i,null,null)
D.ayC=new A.au(C.v0,28,C.i,null,null)
D.aw9=new A.a4(61044,"MaterialIcons",null,!1)
D.ayV=new A.au(D.aw9,null,C.i,null,null)
D.Ed=new A.a4(58923,"MaterialIcons",null,!1)
D.ayY=new A.au(D.Ed,null,C.i,null,null)
D.ayX=new A.au(D.Ed,20,C.i,null,null)
D.aNF=A.a(x([1,2,4,8,16]),A.aC("C<w>"))
D.Hk=A.a(x([]),y.Q)
D.Ng=new A.fS("FlutterWebRTC.Method",C.bz,null)
D.bb8=new B.oG(0,"RTCIceConnectionStateNew")
D.bb9=new B.oG(1,"RTCIceConnectionStateChecking")
D.bba=new B.oG(2,"RTCIceConnectionStateCompleted")
D.bbb=new B.oG(3,"RTCIceConnectionStateConnected")
D.bbc=new B.oG(4,"RTCIceConnectionStateCount")
D.RG=new B.oG(5,"RTCIceConnectionStateFailed")
D.bbd=new B.oG(6,"RTCIceConnectionStateDisconnected")
D.RH=new B.oG(7,"RTCIceConnectionStateClosed")
D.RI=new B.VI(0,"RTCIceGatheringStateNew")
D.bbe=new B.VI(1,"RTCIceGatheringStateGathering")
D.bbf=new B.VI(2,"RTCIceGatheringStateComplete")
D.xh=new B.yA(0,"RTCPeerConnectionStateClosed")
D.RJ=new B.yA(1,"RTCPeerConnectionStateFailed")
D.RK=new B.yA(2,"RTCPeerConnectionStateDisconnected")
D.RL=new B.yA(3,"RTCPeerConnectionStateNew")
D.RM=new B.yA(4,"RTCPeerConnectionStateConnecting")
D.RN=new B.yA(5,"RTCPeerConnectionStateConnected")
D.RO=new B.yB(0,"veryLow")
D.xi=new B.yB(1,"low")
D.RP=new B.yB(2,"medium")
D.RQ=new B.yB(3,"high")
D.bbg=new B.yC(0,"RTCSignalingStateStable")
D.bbh=new B.yC(1,"RTCSignalingStateHaveLocalOffer")
D.bbi=new B.yC(2,"RTCSignalingStateHaveRemoteOffer")
D.bbj=new B.yC(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbk=new B.yC(4,"RTCSignalingStateHaveRemotePrAnswer")
D.RR=new B.yC(5,"RTCSignalingStateClosed")
D.bbl=new B.VN(0,0,0)
D.yE=new A.x(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bks=new A.x(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cr1=!1
$.cpl=1
$.cWw=A.Z(["very-low",D.RO,"low",D.xi,"medium",D.RP,"high",D.RQ],y.N,A.aC("yB"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d_f","azj",()=>new B.aYb())
x($,"cYh","cjd",()=>C.c.q(A.aA(A.aA(A.aA(A.ciW(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d4q","cA_",()=>A.Z([D.RO,"very-low",D.xi,"low",D.RP,"medium",D.RQ,"high"],A.aC("yB"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"kR3N3FkuGqlqY3ZoGWgWYZRVN2s=");