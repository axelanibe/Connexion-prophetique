((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ib:function Ib(){},XA:function XA(d){this.$ti=d},b3R:function b3R(d){this.a=d},b3S:function b3S(d,e){this.a=d
this.b=e},
cu_(d){var x
A.ayx()
if(d.length===0)return
x=A.cb(new B.c9L(d))
self.window.addEventListener("beforeunload",x)
$.chC=new B.c9K(x)},
c9L:function c9L(d){this.a=d},
c9K:function c9K(d){this.a=d},
aBp(d){var x,w,v=new B.aBq(),u=J.S(d),t=u.h(d,"id")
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
return new B.aBo(t,x,w)},
cfW(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ht(t,y.N,y.z):C.aJ
if(u.h(d,"cree_le")!=null)A.bu(J.n(u.h(d,"cree_le")))
return new B.Lm(s,x,w,v)},
cC3(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.agS
x=A.a([],y.t)
for(r=J.a9(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gF(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ht(s,u,t))}return new B.a9N(x)},
cuX(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nQ(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.asm(w,v)},
cQX(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.asr(u,A.hq(w)?w:null,v)},
aBo:function aBo(d,e,f){this.a=d
this.c=e
this.w=f},
aBq:function aBq(){},
Lm:function Lm(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9N:function a9N(d){this.a=d},
ayE(d){return B.cS_(d)},
cS_(d){var x=0,w=A.k(y.y),v
var $async$ayE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ayE,w)},
cej(d,e,f,g,h,i,j,k,l,m){return new B.rg(f,m,h,l,i,d,j,k,e,g,null)},
cqW(d,e,f,g,h,i,j,k,l,m,n){return new B.alT(e,g,f,d,n,k,j,i,h,l,m,null)},
csU(d,e){var x=null
return new A.I(C.oN,A.d(d.toUpperCase(),x,2,C.R,x,x,A.t(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a_,x,x),x)},
rg:function rg(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
alT:function alT(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bUR:function bUR(d,e){this.a=d
this.b=e},
a6A:function a6A(){},
cVq(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a9(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gF(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bh(j,"video/"))m=C.c.bM(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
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
cu9(d){var x=new B.cac(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.ar(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cac:function cac(){},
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
aEy:function aEy(d){this.a=d},
aEz:function aEz(d){this.a=d},
cur(d){var x=y.U,w=A.H(new A.ae(A.a(d.split(" "),y.s),new B.caX(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaK(w),0)).toUpperCase()},
caX:function caX(){},
adc:function adc(){this.a=null},
aPM:function aPM(d){this.a=d},
aYb:function aYb(){},
pR:function pR(d,e){this.e=d
this.b=e},
aTf:function aTf(d){this.a=d},
aTg:function aTg(d){this.a=d},
cf4(d){var x=new B.adF(d)
x.aOm(d)
return x},
adF:function adF(d){this.d=d
this.c=null},
aTc:function aTc(d){this.a=d},
aTd:function aTd(d){this.a=d},
aTe:function aTe(d){this.a=d},
Tw:function Tw(){},
aT0:function aT0(){},
aT1:function aT1(){},
aT2:function aT2(d){this.a=d},
aT_:function aT_(d){this.a=d},
cHu(d,e){var x=y.N
x=new B.afF(d,e,A.B(x,y.E),A.B(x,y.z))
x.aOu(d,e)
return x},
afF:function afF(d,e,f,g){var _=this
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
cHx(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aI>"))
x=J.d_(x,new B.aYp(),y.W)
return A.H(x,!0,x.$ti.i("aD.E"))},
cHw(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aM(x,new B.aYo(w))
return w},
cHv(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aM(x,new B.aYn(w))
return w},
aYp:function aYp(){},
aYo:function aYo(d){this.a=d},
aYn:function aYn(d){this.a=d},
afH:function afH(d){this.a=d},
aYq:function aYq(){},
cfJ:function cfJ(d){this.a=d},
cTl(){return C.b.oo(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cb6())!==-1},
cb6:function cb6(){},
coZ(){var x=A.a([],y.d),w=$.cp_
$.cp_=w+1
return new B.VL(w,x,D.bbp,$.ad())},
VL:function VL(d,e,f,g){var _=this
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
cmN(d,e,f,g){var x,w={}
w.a=d
x=new B.abU(g.i("abU<0>"))
x.aO3(e,f,w,g)
return x},
abU:function abU(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aMl:function aMl(d,e){this.a=d
this.b=e},
aMk:function aMk(d){this.a=d},
a0J:function a0J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
blf:function blf(){},
aid:function aid(d){this.b=this.a=$
this.$ti=d},
aie:function aie(){},
cdM(d,e){return B.cB5(d,e)},
cB5(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cdM=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a2N("ws")&&!d.a2N("wss"))throw A.p(A.fX(d,"url","only ws: and wss: schemes are supported"))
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
else new A.qE(r,"open",!1,y.C).gP(0).bv(0,new B.aDD(p,q),y.H)
t=y.C
s=y.H
new A.qE(r,"error",!1,t).gP(0).bv(0,new B.aDE(p,q),s)
A.ic(r,"message",new B.aDF(q),!1,y.m)
new A.qE(r,"close",!1,t).gP(0).bv(0,new B.aDG(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdM,w)},
AI:function AI(d,e){this.a=d
this.b=e},
aDD:function aDD(d,e){this.a=d
this.b=e},
aDE:function aDE(d,e){this.a=d
this.b=e},
aDF:function aDF(d){this.a=d},
aDG:function aDG(d,e){this.a=d
this.b=e},
cgq(){return new B.Mq("Connection Closed")},
vJ:function vJ(){},
LR:function LR(d){this.a=d},
Hc:function Hc(d){this.a=d},
HD:function HD(d,e){this.a=d
this.b=e},
Mr:function Mr(d){this.a=d},
Mq:function Mq(d){this.a=d},
cAu(d){var x=null,w=$.aT,v=new B.aid(y.Z),u=y.X,t=A.kc(x,x,x,!0,u),s=A.kc(x,x,x,!0,u)
v.a=B.cmN(new A.dQ(s,A.x(s).i("dQ<1>")),new A.Ok(t),!0,u)
v.b=B.cmN(new A.dQ(t,A.x(t).i("dQ<1>")),new A.Ok(s),!1,u)
v=new B.azV(new A.bB(new A.aL(w,y.d4),y.w),v)
v.aNP(d)
return v},
azV:function azV(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azZ:function azZ(d){this.a=d},
azW:function azW(d){this.a=d},
azX:function azX(d){this.a=d},
azY:function azY(d,e){this.a=d
this.b=e},
aA_:function aA_(d){this.a=d},
awq:function awq(d,e){this.b=d
this.a=e},
ajQ:function ajQ(d){this.a=d},
cSY(d){switch(d){case"new":return D.bbc
case"checking":return D.bbd
case"connected":return D.bbf
case"completed":return D.bbe
case"failed":return D.RF
case"disconnected":return D.bbh
case"closed":return D.RG
case"count":return D.bbg}return D.RG},
cSZ(d){switch(d){case"new":return D.RH
case"gathering":return D.bbi
case"complete":return D.bbj}return D.RH},
cVJ(d){switch(d){case"stable":return D.bbk
case"have-local-offer":return D.bbl
case"have-local-pranswer":return D.bbn
case"have-remote-offer":return D.bbm
case"have-remote-pranswer":return D.bbo
case"closed":return D.RQ}return D.RQ},
cV0(d){switch(d){case"new":return D.RK
case"connecting":return D.RL
case"connected":return D.RM
case"closed":return D.xg
case"disconnected":return D.RJ
case"failed":return D.RI}return D.xg},
cvp(d){if(d==null)return null
return $.cW9.h(0,d)},
yC:function yC(d,e){this.a=d
this.b=e},
VH:function VH(d,e){this.a=d
this.b=e},
yA:function yA(d,e){this.a=d
this.b=e},
oF:function oF(d,e){this.a=d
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
VI:function VI(){},
cfI:function cfI(){},
afG:function afG(){},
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
VJ:function VJ(){},
aYr:function aYr(){},
E7:function E7(d,e){this.a=d
this.b=e},
Y_:function Y_(d,e){this.b=d
this.d=e},
VK:function VK(d,e){this.b=d
this.c=e},
VM:function VM(d,e,f){this.a=d
this.b=e
this.c=f},
ci0(){var x=0,w=A.k(y.H),v
var $async$ci0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ci0,w)},
ceL(d){var x=0,w=A.k(y.y)
var $async$ceL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.p("The is not a video track => "+d.l(0))
throw A.p("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$ceL,w)},
adZ(d){var x=0,w=A.k(y.H),v
var $async$adZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b8t("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$adZ)
case 2:return A.i(null,w)}})
return A.j($async$adZ,w)},
aUR(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUR=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ht(y.f.a(A.GB(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.ZK(0,u),$async$aUR)
case 5:case 4:v=A.eb(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUR,w)},
b8t(d,e,f,g){return B.cL_(d,e,f,g,f.i("0?"))},
cL_(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b8t=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b8s(),$async$b8t)
case 3:v=D.Nf.ck(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b8t,w)},
b8s(){var x=0,w=A.k(y.H),v,u
var $async$b8s=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cqG?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Nf.ck("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$b8s)
case 4:$.cqG=!0
case 3:return A.i(null,w)}})
return A.j($async$b8s,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Ib.prototype={
E(d,e){this.a.E(0,e)},
en(d,e){this.a.en(d,e)},
aA(d){return this.a.aA(0)},
$ieZ:1}
B.XA.prototype={
ib(d){var x=A.cK("subscription"),w=A.kc(new B.b3R(x),null,null,!0,this.$ti.y[1])
x.b=d.io(new B.b3S(this,w),w.gtQ(w),w.gtC())
return new A.dQ(w,A.x(w).i("dQ<1>"))}}
B.aBo.prototype={}
B.Lm.prototype={}
B.a9N.prototype={}
B.rg.prototype={
O(){return new B.a01(A.b4(y.N),C.Y)}}
B.a01.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b2B(B.coZ(),B.coZ())
o.d!==$&&A.b2()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a9w(new A.dq(n,n,y.g),new A.dq(n,n,y.n))
o.e!==$&&A.b2()
o.e=v
x.ch=new B.bhn(o)
o.fy=!0
o.fx!==$&&A.b2()
o.fx=new B.adc()
u=w.x
if(u!=null){t=$.hZ()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.hZ()
t=o.r
s=w.e
q=w.d
p=w.f
u.buQ(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.Ua()
return}if(x.f)o.Vt()
o.t1()},
Vt(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Vt=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wI("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Vt)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Vt,w)},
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
w=$.hZ()
if(!(w.w&&w.a===x.r&&!x.y)){A.ayx()
w=x.d
w===$&&A.e()
w.h8()
w=x.e
w===$&&A.e()
w.Fb()}x.a4()},
Ua(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Ua=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ai()
s.w=o.gnk()
o=$.hZ()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.oK(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aC(o,0,!1).dT(m)}B.cu_(s.r)
u=4
s.a.toString
o=$.ai()
x=7
return A.c(o.c6("/messagerie/appels/"+s.r+"/signaux"),$async$Ua)
case 7:r=e
for(o=J.a9(r),m=s.f;o.u();){q=o.gF(o)
p=B.cfW(q)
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
s.dx=A.fC(C.c8,new B.bhf(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c7(n,A.x(n).i("c7<1>")).d2(s.gavp())
o=o.w
s.fr=new A.c7(o,A.x(o).i("c7<1>")).d2(new B.bhg())
s.cy=A.fC(C.es,new B.bhh(s))
s.yg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ua,w)},
aXg(){var x=this.db
if(x!=null)x.W(0)
this.db=A.dl(C.et,new B.bgO(this))},
t1(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t1=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$t1)
case 10:r=e
j=s.r=B.aBp(r).a
x=8
break
case 9:i=$.ai()
x=11
return A.c(i.FF(j.c),$async$t1)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.hZ()
i.buw(j)
B.cu_(s.r)
if(s.a.f)i.a0p()
q=B.aBp(r)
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
p=j.a1o()
o=s.L_()
x=12
return A.c(p,$async$t1)
case 12:n=e
m=B.cC3(n)
x=15
return A.c(o,$async$t1)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bgR(s))
x=16
return A.c(A.f8(C.oy,null,y.z),$async$t1)
case 16:if(s.c==null){x=1
break}s.md(null)
x=1
break
case 14:s.aXg()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wW(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$t1)
case 17:j.f=new B.bgS(s)
j.r=new B.bgT(s)
j.w=new B.bgU(s)
if(s.c==null){x=1
break}s.k(new B.bgV(s))
i.bBV()
s.dx=A.fC(C.c8,new B.bgW(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c7(i,A.x(i).i("c7<1>")).d2(s.gavp())
i=j.w
s.fr=new A.c7(i,A.x(i).i("c7<1>")).d2(new B.bgX())
s.a.toString
i=$.ai()
l=i.b
if(l!=null&&J.aF(l)!==0){s.a.toString
$.ai()
j.a_K(C.c.jp("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.fC(C.es,new B.bgY(s))
s.yg()
u=2
x=6
break
case 4:u=3
f=t
k=A.ao(f)
if(s.c==null){x=1
break}A.p9().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aDK(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cR?k.a:s.b7K(g)
j.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.md(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t1,w)},
b7K(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
L_(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$L_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a7n(),$async$L_)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.GE(!1),$async$L_)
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
return A.j($async$L_,w)},
a7n(){var x=0,w=A.k(y.y),v,u=this
var $async$a7n=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ayE(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7n,w)},
yg(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yg=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ai()
x=7
return A.c(p.c6("/messagerie/appels/"+s.r+"/signaux"),$async$yg)
case 7:r=e
for(p=J.a9(r);p.u();){q=p.gF(p)
s.avq(B.cfW(q))}u=2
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
return A.j($async$yg,w)},
avq(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.M1(d)
break
case"reponse":if(!t.a.f)return
v=B.cuX(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.ZJ(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bv(0,new B.bhj(t),y.a).fM(new B.bhk(t))
break
case"candidat_ice":u=B.cQX(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Zz(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jv()
break
case"refuse":t.md(A.b("Appel refus\xe9"))
break
case"annule":t.md(A.b("Appel annul\xe9"))
break
case"termine":t.md(A.b("Appel termin\xe9"))
break}},
Jv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$Jv)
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
return A.c(q.F6(),$async$Jv)
case 14:r=e
if(s.c!=null&&!s.y)s.VN("offre",r)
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
return A.j($async$Jv,w)},
M1(d){return this.bgk(d)},
bgk(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$M1=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cuX(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$M1)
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
$.hZ().aBk("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.F7(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$M1)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.XS()
s.VN("reponse",r)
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
return A.j($async$M1,w)},
XS(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$XS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.W(0)
t=u.fx
t===$&&A.e()
t.d7()
u.k(new B.bh4(u,!1))
t=$.hZ()
t.bEj()
s=u.Q
t.afS(u.as,s)
B.ci0()
case 1:return A.i(v,w)}})
return A.j($async$XS,w)},
y9(d,e,f){return this.aZ8(d,e,f)},
VN(d,e){return this.y9(d,e,!0)},
aZ8(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y9=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ai()
x=6
return A.c(s.azh(t.r,e,d),$async$y9)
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
return A.j($async$y9,w)},
LR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LR=A.f(function(d,e){if(d===1){t=e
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
return A.c(q.Pm(r,"termine"),$async$LR)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.ayx()
$.hZ().H0()
r=s.c
if(r!=null)A.K(r,!1).bl()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LR,w)},
asS(){var x=this
if(!x.x||x.y)return
$.hZ().bFT()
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
w.Pm(x,"termine").fM(new B.bhi())}if(d!=null&&v.c!=null)v.c.C(y.q).f.H(A.R(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.ayx()
$.hZ().H0()
x=v.c
if(x!=null)A.K(x,!1).bl()},
Uk(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Uk=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a6r(u),$async$Uk)
case 2:if(v.c!=null)v.k(new B.bgJ(v,u))
$.hZ().afS(v.as,u)
return A.i(null,w)}})
return A.j($async$Uk,w)},
Uj(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Uj=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Ub(!v.as),$async$Uj)
case 2:u=$.hZ()
t=v.Q
u.afS(v.as,t)
return A.i(null,w)}})
return A.j($async$Uj,w)},
Ub(d){return this.aQp(d)},
aQp(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ub=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.HU(d),$async$Ub)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ao(o)
A.p9().$1("Appel : haut-parleur impossible : "+A.aDK(A.u(s)))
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
return A.j($async$Ub,w)},
BW(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Em(),$async$BW)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.T5(!0),$async$BW)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bgH(u))
$.hZ().aBj(!0)
u.VN("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.T5(q),$async$BW)
case 7:if(u.c!=null)u.k(new B.bgI(u,q))
$.hZ().aBj(q)
case 1:return A.i(v,w)}})
return A.j($async$BW,w)},
IL(){var x=0,w=A.k(y.H),v=this,u
var $async$IL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.ZT(),$async$IL)
case 2:return A.i(null,w)}})
return A.j($async$IL,w)},
aut(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.hZ()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.ba(C.d.l(C.d.aq(x,60)),2,"0")+":"+C.c.ba(C.d.l(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Ul(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Ul=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Em(),$async$Ul)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bgM(u))
$.hZ().aBk("video")
u.VN("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Ul,w)},
Is(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Is=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Tq(),$async$Is)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c8(s)?A.b("Statistiques indisponibles pour cet appel."):B.cu9(s)
t=u.c
t.toString
x=4
return A.c(A.bP(null,null,!0,null,new B.bgF(r),t,null,!0,y.H),$async$Is)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Is,w)},
IO(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Es(),$async$IO)
case 5:if(u.c!=null)u.k(new B.bgK())
x=1
break
case 4:x=6
return A.c(t.Au(),$async$IO)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bgL())
case 1:return A.i(v,w)}})
return A.j($async$IO,w)},
baZ(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayY,u,u,new B.bh_(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.cS,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.aw0:D.avW,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bh0(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cS,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayV,u,u,new B.bh1(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.cS,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayD,u,u,new B.bh2(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.cS,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dO(D.tC,new B.bh3(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oK(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ec(p,A.afI(o.e,!1,C.xi),C.x,!1,p,q.gal_(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bm(A.A(A.a([new B.NP(x,v,u,56,p),C.V,B.csU(x,22),C.u,A.d(q.aut(),p,p,p,p,p,D.yD,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.E0(0,x)],y.p)
if(q.ch)x.push(A.ep(p,A.il(A.P(12),A.afI(o.d,!0,C.xi),C.aI),160,p,p,16,16,110))
if(q.ch)x.push(A.ep(p,new A.ac(36,36,A.aH(!1,D.ayX,C.l,p,C.p,p,p,p,p,q.gal_(),p,A.cv(C.agP,p,p,p,p,C.O,C.cn,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ep(p,new B.ZL(q.gasR(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ep(24,B.cqW(q.ay,!0,v,o,q.gal3(),q.gakZ(),q.gal0(),q.gal1(),q.gart(),q.gasy(),!0),p,p,0,0,p,p))
x=A.ed(C.bd,x,C.m,C.bc,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ep(p,A.pY(A.afI(o.e,!1,C.qd),0),1,p,0,p,0,1))
if(q.x)v.push(A.ep(p,new B.ZL(q.gasR(),p),p,p,16,p,16,p))
o=B.csU(q.a.e,24)
u=A.d(q.aut(),p,p,p,p,p,D.yD,C.a_,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bm(new B.NP(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.V,o,C.u,new A.I(C.oN,u,p),t,B.cqW(q.ay,!1,r,s,q.gal3(),q.gakZ(),q.gal0(),q.gal1(),q.gart(),q.gasy(),q.x),C.V],x),C.n,C.h,C.j))
v=A.ed(C.bd,v,C.m,C.bc,p)
o=v}return A.Km(w,A.dj(p,C.k,A.e3(!0,o,C.O,!0),p,p),new B.bhl(q),y.K)}}
B.alT.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.a_(new B.zA(C.v3,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aw2:D.aw3,q=A.b("Appel vid\xe9o")
r=A.a_(new B.zA(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.avM:D.avL
w=y.p
q=A.V(A.a([s,r,A.a_(new B.zA(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.j,u,u)
x=A.b("Plus")
return A.U(u,A.A(A.a([q,C.V,A.V(A.a([A.a_(new B.zA(C.E4,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.zA(C.uW,!1,A.b("Terminer"),v.as,C.bN,u),1),D.asB],w),C.n,u,C.h,C.j,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.Y(D.tC,u,u,t,u,u,C.w),u,u,u,C.oM,D.amy,u,u,u)}}
B.ZL.prototype={
v(d){var x=null
return A.A(A.a([new A.ac(48,48,A.aH(!1,D.ayC,C.l,x,C.p,x,x,x,x,this.c,x,A.cv(C.fl,x,x,x,x,C.O,C.cn,x,x)),x),C.W,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.VQ,x,x,x)],y.p),C.n,C.h,C.G)}}
B.zA.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.fl
if(!r)x=C.i
else x=u.d?C.k:C.i
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.O,C.cn,t,t)
return A.pY(A.A(A.a([new A.ac(72,72,A.aH(!1,A.ax(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bkw,C.a_,t,t)],y.p),C.n,C.h,C.G),w)}}
B.NP.prototype={
O(){return new B.ar0(null,null)}}
B.ar0.prototype={
V(){var x,w=this
w.Z()
x=A.cE(null,A.cM(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.RE(0,!0)
w.d!==$&&A.b2()
w.d=x},
aW(d){var x,w
this.bd(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cM(0,0,x?1100:2400,0)
w.RE(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aMV()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iI(v,x,v,v,t):A.iI(C.t,v,A.d(B.cur(u.c),v,v,v,v,v,A.t(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.hN(q,new B.bUR(w,s),u),v)}}
B.a6A.prototype={
m(){var x=this,w=x.b_$
if(w!=null)w.R(0,x.gel())
x.b_$=null
x.a4()},
bO(){this.cq()
this.ce()
this.em()}}
B.b2B.prototype={
gaCV(){return this.e},
gazQ(){return this.c},
GE(d){return this.bE_(!1)},
bE_(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jJ(0),$async$GE)
case 3:$.azk()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Tw().B1(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$GE)
case 4:q=f
u.b=q
t.sBg(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GE,w)},
wW(d,e){return this.bEQ(d,!1)},
bEQ(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wW=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jJ(0),$async$wW)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.GE(!1),$async$wW)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.azk().adU(d,A.B(y.N,y.z)),$async$wW)
case 6:t=v.a=g
s=u.HI(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Zw(0,p,u),$async$wW)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.Dl(),$async$wW)
case 11:t.e=new B.b2D(v)
t.Q=new B.b2E(v)
t.d=new B.b2F(v)
return A.i(null,w)}})
return A.j($async$wW,w)},
aX0(d){var x,w,v,u=this
u.c=d
x=d.oK(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBg(0,d)
u.ID()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBg(0,d)
v=u.r
if(v!=null)v.$0()}}},
ID(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$ID=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.SA(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUR(n,s),$async$ID)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ao(l)
A.p9().$1("Appel : volume distant impossible : "+A.aDK(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$ID,w)},
Dl(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dl=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Z(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cHx(o)
m=B.cHw(o)
B.cHv(o)
r=new B.aYm(m)
q=r.d
if(q==null||J.aF(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.HX(r),$async$Dl)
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
return A.j($async$Dl,w)},
F6(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F6=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a0_(0),$async$F6)
case 3:t=e
x=4
return A.c(s.HV(0,t),$async$F6)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F6,w)},
F7(d){return this.btT(d)},
btT(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HY(0,new B.E7(d.h(0,"sdp"),d.h(0,"type"))),$async$F7)
case 3:x=4
return A.c(s.a_X(0),$async$F7)
case 4:t=f
x=5
return A.c(s.HV(0,t),$async$F7)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F7,w)},
ZJ(d){return this.bpr(d)},
bpr(d){var x=0,w=A.k(y.H),v=this,u
var $async$ZJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HY(0,new B.E7(d.h(0,"sdp"),d.h(0,"type"))),$async$ZJ)
case 2:return A.i(null,w)}})
return A.j($async$ZJ,w)},
Zz(d){return this.bp8(d)},
bp8(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Zz=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Zp(new B.KF(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$Zz)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Zz,w)},
a6r(d){return this.aGW(d)},
aGW(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a6r=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.SA(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slx(0,t)
return A.i(null,w)}})
return A.j($async$a6r,w)},
HU(d){return this.aGJ(d)},
aGJ(d){var x=0,w=A.k(y.H),v=this
var $async$HU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.adZ(d),$async$HU)
case 2:v.CW=d
x=3
return A.c(v.ID(),$async$HU)
case 3:return A.i(null,w)}})
return A.j($async$HU,w)},
T5(d){return this.aGA(d)},
aGA(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$T5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oK(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slx(0,d)
return A.i(null,w)}})
return A.j($async$T5,w)},
ZT(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$ZT=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oK(0)
if(s==null)s=D.Hj
if(s.length===0){x=1
break}x=3
return A.c(B.ceL(C.b.gP(s)),$async$ZT)
case 3:case 1:return A.i(v,w)}})
return A.j($async$ZT,w)},
qF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qF=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.oK(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.azk()
m=y.N
l=y.S
x=7
return A.c(new B.Tw().B1(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qF)
case 7:r=a2
q=J.ck8(r)
if(J.aF(q)===0){v=!1
x=1
break}p=J.fD(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.eb(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cH(m,y.H),$async$qF)
case 8:s.d.sBg(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.czM(e,p,m),$async$qF)
case 9:o=a2
s.as=o
x=10
return A.c(s.Dl(),$async$qF)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ck7(m)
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
return A.c(g,$async$qF)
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
return A.j($async$qF,w)},
Em(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Em=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qF(),$async$Em)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.F6(),$async$Em)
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
return A.j($async$Em,w)},
Au(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Au=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cn()===C.b6){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.azk()
x=7
return A.c(new B.Tw().Hw(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$Au)
case 7:q=a3
p=J.ck8(q)
if(J.aF(p)===0){v=!1
x=1
break}o=J.fD(p)
l=s.b
k=l==null?null:l.oK(0)
n=k==null?D.Hj:k
s.ax=J.aF(n)!==0?J.fD(n):null
x=8
return A.c(r.a4K(o),$async$Au)
case 8:s.at=q
s.ay=!0
s.d.sBg(0,q)
x=9
return A.c(s.Dl(),$async$Au)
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
l=l==null?null:J.ck7(l)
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
return A.c(e,$async$Au)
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
return A.j($async$Au,w)},
Es(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Es=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a4K(q),$async$Es)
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
o=o==null?null:o.HI(0)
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
return A.c(i,$async$Es)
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
s.d.sBg(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Es,w)},
Tq(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Tq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aJ
x=1
break}u=4
x=7
return A.c(J.cA6(o),$async$Tq)
case 7:r=e
q=B.cVq(r,s.Q)
s.Q=q
A.p9().$1("Appel : statistiques : "+B.cu9(q))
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
return A.j($async$Tq,w)},
h8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.HI(0)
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
return A.c(B.adZ(!1),$async$h8)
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
p=p==null?null:p.HI(0)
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
gbrV(){return this.b!=null&&!this.e},
a_K(d,e){return this.brW(d,e)},
brW(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_K=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.IC(),$async$a_K)
case 2:return A.i(null,w)}})
return A.j($async$a_K,w)},
IC(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$IC=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aF(r)===0){x=1
break}u=4
q=B.cAu(B.cdM(A.cz(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$IC)
case 7:s.f=0
p=s.y
if(p!=null&&J.aF(p)!==0)try{o=y.N
q.gkv().a.E(0,C.a7.ex(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dQ(o,A.x(o).i("dQ<1>")).bx(s.gbft(),!0,s.gbdU(),new B.aEy(s))
u=2
x=6
break
case 4:u=3
m=t
s.aaK()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IC,w)},
bfu(d){var x,w,v,u
try{x=C.a7.cN(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cfW(w))}catch(u){}},
aaK(){var x,w=this,v=w.c
if(v!=null)v.W(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aNJ[v]
w.f=v+1
v=w.d
if(v!=null)v.W(0)
w.d=A.dl(A.cM(0,0,0,x),new B.aEz(w))},
Fb(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Fb=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.W(0)
s=t.c
s=s==null?null:s.W(0)
x=2
return A.c(y.x.b(s)?s:A.cH(s,y.H),$async$Fb)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkv().aA(0)
x=7
return A.c(y._.b(s)?s:A.cH(s,y.z),$async$Fb)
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
return A.j($async$Fb,w)}}
B.adc.prototype={
wI(d){return this.bB2(d)},
bB2(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wI=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.PK(!1,!1):r).aU(0),$async$wI)
case 6:r=t.a
r.toString
x=7
return A.c(r.uQ(A.AD(A.cz("asset:///"+d,0,null),null,null),null,!0),$async$wI)
case 7:x=8
return A.c(t.a.jt(C.MQ),$async$wI)
case 8:x=9
return A.c(t.a.iM(1),$async$wI)
case 9:t.a.ej(0).fM(new B.aPM(d))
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
return A.j($async$wI,w)},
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
adU(d,e){return this.btw(d,e)},
btw(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$adU=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.B(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iR(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cd(t)))
t=J.n(s)
v=B.cHu(C.dR.gpE().bf(new A.fx(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$adU,w)}}
B.pR.prototype={
SA(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aI>"))
J.h8(w,new B.aTf(x))
return x},
oK(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aI>"))
J.h8(w,new B.aTg(x))
return x},
HI(d){var x=A.H(this.SA(0),!0,y.G)
C.b.t(x,this.oK(0))
return x}}
B.adF.prototype={
aOm(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aTc(x)))
w.addEventListener("mute",A.cb(new B.aTd(x)))
w.addEventListener("unmute",A.cb(new B.aTe(x)))},
slx(d,e){this.d.enabled=e},
ZK(d,e){return this.bpu(0,e)},
bpu(d,e){var x=0,w=A.k(y.H),v=this
var $async$ZK=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dR(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$ZK)
case 2:return A.i(null,w)}})
return A.j($async$ZK,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Tw.prototype={
B1(d,e){return this.aFL(0,e)},
aFL(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B1=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cTl())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fM(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aT0())
e.cb(0,"audio",new B.aT1())}catch(a0){A.qO("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fd(e.h(0,"audio"),i,i).an(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.h8(s,new B.aT2(r))
J.fM(e.h(0,"audio"),"optional")
J.tK(e.h(0,"audio"),r)}}catch(a0){q=A.ao(a0)
p=A.bF(a0)
A.qO("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cd(e)
x=10
return A.c(A.dR(o.getUserMedia(h.a(n)),h),$async$B1)
case 10:m=a2
v=new B.pR(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dR(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B1)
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
return A.j($async$B1,w)},
Hw(d){return this.aFb(d)},
aFb(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hw=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.c(A.dR(s.getDisplayMedia(n.a(r)),n),$async$Hw)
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
return A.c(A.dR(n.getUserMedia({video:m,audio:l}),y.m),$async$Hw)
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
return A.j($async$Hw,w)}}
B.afF.prototype={
aOu(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.aYd(x)))
w.addEventListener("icecandidate",A.cb(new B.aYe(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.aYf(x)))
w.onicegatheringstatechange=A.cb(new B.aYg(x))
w.addEventListener("signalingstatechange",A.cb(new B.aYh(x)))
if(!$.ciR())w.addEventListener("connectionstatechange",A.cb(new B.aYi(x)))
w.addEventListener("negotiationneeded",A.cb(new B.aYj(x)))
w.addEventListener("track",A.cb(new B.aYk(x)))},
a0_(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createOffer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0_)
case 3:t=f
v=new B.E7(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0_,w)},
a_X(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_X=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createAnswer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a_X)
case 3:t=f
v=new B.E7(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_X,w)},
HV(d,e){return this.aGQ(0,e)},
aGQ(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HV)
case 2:return A.i(null,w)}})
return A.j($async$HV,w)},
HY(d,e){return this.aH5(0,e)},
aH5(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HY=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HY)
case 2:return A.i(null,w)}})
return A.j($async$HY,w)},
Zp(d){return this.boF(d)},
boF(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Zp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dR(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Zp)
case 2:return A.i(null,w)}})
return A.j($async$Zp,w)},
SM(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$SM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dR(r.getStats(),y.m),$async$SM)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7_(new B.aYl(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$SM,w)},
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
Zw(d,e,f){return this.bp1(0,e,f)},
bp1(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Zw=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.afH(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zw,w)}}
B.afH.prototype={
a4K(d){return this.bGl(d)},
bGl(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4K=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ao(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a4K,w)},
HX(d){return this.aGY(d)},
aGY(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HX=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("an<1,as<o,@>>")
n=A.cd(A.H(new A.an(o,new B.aYq(),n),!0,n.i("aD.E")))
o=n==null?A.cd([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dR(p.setParameters(r),y.X),$async$HX)
case 7:x=8
return A.c(A.eb(!0,y.y),$async$HX)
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
return A.j($async$HX,w)}}
B.cfJ.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ao(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.p("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.VL.prototype={
saBy(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FT()
if(x!=null)x.style.objectFit=e},
gbGg(){return this.z!=null},
gbIx(){return"RTCVideoRenderer-"+this.Q},
avx(){var x=this,w=x.FT(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.ayq(u,x.z!=null,0,t))},
sBg(d,e){var x,w,v,u,t=this
if(e==null){x=t.FT()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.oK(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a9(y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aI>")))
for(;x.u();){w=x.gF(x)
t.x.addTrack(w)}}if(e.SA(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a9(y.l.b(x)?x:new A.dw(x,A.a5(x).i("dw<1,aI>")))
for(;x.u();){w=x.gF(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aZ_()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FT()
if(u!=null){u.srcObject=t.x
x=t.FT()
x.toString
t.akH(x)}t.sp(0,t.a.bsr(t.z!=null))},
aZ_(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FT(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].W(0)
q=u.FT()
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
while(true)switch(x){case 0:$.GW()
$.qR().uu("RTCVideoRenderer-"+v.Q,new B.aYw(v),!0)
return A.i(null,w)}})
return A.j($async$jJ,w)},
akH(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.abU.prototype={
aO3(d,e,f,g){var x=this,w=$.aT
x.a!==$&&A.b2()
x.a=new B.a0J(d,x,new A.bB(new A.aL(w,y.c),y.u),e)
if(f.a.giV())f.a=new B.XA(g.i("@<0>").aX(g).i("XA<1,2>")).ib(f.a)
w=A.kc(null,new B.aMl(f,x),null,!0,g)
x.b!==$&&A.b2()
x.b=w},
arj(){var x,w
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
en(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.b0V(d,e)},
hW(d){return this.en(d,null)},
b0V(d,e){var x=this
if(x.w){x.a.a.en(d,e)
return}x.c.mi(d,e)
x.ark()
x.b.arj()
x.a.a.aA(0).fM(new B.blf())},
aA(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.arj()
x.c.d9(0,x.a.a.aA(0))}return x.c.a},
ark(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dM(0)
return},
$ieZ:1}
B.aid.prototype={}
B.aie.prototype={}
B.AI.prototype={
amk(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HD(d,e))
x.aA(0)},
air(d){var x
if((this.b.b&4)!==0)throw A.p(B.cgq())
x=A.cd(d)
x.toString
this.a.send(x)},
zo(d,e,f){return this.brx(0,e,f)},
brx(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zo=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.cgq())
u.aA(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zo,w)},
$icgp:1}
B.vJ.prototype={}
B.LR.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.LR&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hc.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hc&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hC(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HD.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HD&&e.a===this.a&&e.b===this.b},
gG(d){return A.hC([this.a,this.b])},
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
B.azV.prototype={
gkv(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aW()
v=w.w=new B.awq(w,x)}return v},
aNP(d){d.jq(0,new B.azZ(this),new B.aA_(this),y.a)}}
B.awq.prototype={
aA(d){var x=this.b
x.e=x.d=null
return this.aJ0(0)}}
B.ajQ.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ica:1}
B.yC.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VH.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yA.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oF.prototype={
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
B.VI.prototype={}
B.cfI.prototype={}
B.afG.prototype={}
B.KG.prototype={}
B.KE.prototype={}
B.aYm.prototype={}
B.VJ.prototype={}
B.aYr.prototype={}
B.E7.prototype={}
B.Y_.prototype={}
B.VK.prototype={}
B.VM.prototype={
ayq(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VM(x,w,v)},
bsr(d){return this.ayq(null,d,null,null)},
l(d){var x=this
return A.ag(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ay<~>()","~()","~(Lm)","bZ(KF)","bZ(VK)","bZ(oF)","~(@)","pR(@)","KE(aI)","as<o,@>(KG)","bZ(cgp)","~(vJ)"])
B.b3R.prototype={
$0(){return J.czP(this.a.bp())},
$S:1}
B.b3S.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ao(v)
if(y.i.b(u)){x=u
w=A.bF(v)
this.b.en(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c9L.prototype={
$1(d){var x,w,v,u=$.ai().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.ex(A.Z(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:24}
B.c9K.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aBq.prototype={
$1(d){if(d==null)return null
return A.bu(J.n(d))},
$S:94}
B.bhn.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bhm())},
$S:0}
B.bhm.prototype={
$0(){},
$S:0}
B.bhb.prototype={
$1(d){this.a.y9("candidat_ice",d,!1)},
$S:167}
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
$S:21}
B.bh9.prototype={
$0(){return this.a.cx=new A.aC(Date.now(),0,!1).dT(this.b)},
$S:0}
B.bhg.prototype={
$1(d){},
$S:237}
B.bhh.prototype={
$1(d){this.a.yg()},
$S:21}
B.bgO.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y9("annule",C.aJ,!1)
x.md(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgR.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgS.prototype={
$1(d){this.a.y9("candidat_ice",d,!1)},
$S:167}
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
$S:21}
B.bgP.prototype={
$0(){return this.a.cx=new A.aC(Date.now(),0,!1).dT(this.b)},
$S:0}
B.bgX.prototype={
$1(d){},
$S:237}
B.bgY.prototype={
$1(d){this.a.yg()},
$S:21}
B.bhj.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.XS()},
$S:36}
B.bhk.prototype={
$1(d){this.a.md(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:27}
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
x.CW=new A.aC(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bh5.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bh6.prototype={
$1(d){var x=this.a.c
if(x!=null)A.K(x,!1).bl()},
$S:6}
B.bhi.prototype={
$1(d){return A.B(y.N,y.z)},
$S:239}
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
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.cS,x,x,x),v=this.a,u=A.d4(A.d(v,x,x,x,x,x,C.cS,x,x,x),x,C.x,x,x,x,C.E)
return A.bY(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bgD(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bgE(v,d),x,x)],y.p),D.tC,u,x,w)},
$S:9}
B.bgD.prototype={
$0(){return A.K(this.a,!1).bl()},
$S:0}
B.bgE.prototype={
$0(){var x,w,v=null
A.r4(new A.o4(this.a))
x=this.b
A.K(x,!1).bl()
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
A.K(w,!1).bl()
x.IL()},
$S:0}
B.bh0.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bl()
x.IO()},
$S:0}
B.bh1.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bl()
x.Is()},
$S:0}
B.bh2.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).du().bv(0,new B.bgZ(x),y.H)},
$S:0}
B.bgZ.prototype={
$1(d){return this.a.asS()},
$S:5}
B.bh3.prototype={
$1(d){return A.e3(!0,A.A(this.a,C.n,C.h,C.G),C.O,!0)},
$S:52}
B.bhl.prototype={
$2(d,e){if(!d)this.a.LR()},
$S:350}
B.bUR.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cqj(A.U(u,u,C.l,u,u,new A.Y(u,u,A.bf(C.t.aQ(t*(1-s)),C.v,3),u,u,u,C.aY),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.U(u,u,C.l,u,u,new A.Y(u,u,A.bf(C.t,C.v,2),u,u,u,C.aY),u,w,u,u,u,u,u,w)
e.toString
return A.ed(C.Z,A.a([s,w,e],y.p),C.m,C.bc,u)},
$S:1205}
B.cac.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aH(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1206}
B.b2D.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b2E.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aX0(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b2F.prototype={
$1(d){var x
if(d===D.RF){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b2C.prototype={
$0(){var x=this.a
if(x.ay){x.Es()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aEy.prototype={
$1(d){return this.a.aaK()},
$S:25}
B.aEz.prototype={
$0(){var x=this.a
if(!x.e)x.IC()},
$S:0}
B.caX.prototype={
$1(d){return d.length!==0},
$S:7}
B.aPM.prototype={
$1(d){A.p9().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:32}
B.aTf.prototype={
$1(d){return this.a.push(B.cf4(d))},
$S:25}
B.aTg.prototype={
$1(d){return this.a.push(B.cf4(d))},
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
$S:53}
B.aT1.prototype={
$0(){return!1},
$S:53}
B.aT2.prototype={
$1(d){J.h8(d,new B.aT_(this.a))},
$S:167}
B.aT_.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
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
v=B.cSY(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ciR())switch(w.cx.a){case 0:w.cy=D.RK
break
case 1:w.cy=D.RL
break
case 3:w.cy=D.RM
break
case 5:w.cy=D.RI
break
case 6:w.cy=D.RJ
break
case 7:w.cy=D.xg
break
default:break}},
$S:32}
B.aYg.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cSZ(w.iceGatheringState)},
$S:32}
B.aYh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cVJ(w.signalingState)},
$S:32}
B.aYi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cV0(w.connectionState)},
$S:32}
B.aYj.prototype={
$1(d){},
$S:32}
B.aYk.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cf4(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dw(w,A.a5(w).i("dw<1,aI>"))
v=J.d_(w,new B.aYc(v),y.h)
u.$1(new B.VK(A.H(v,!0,v.$ti.i("aD.E")),x))}},
$S:29}
B.aYc.prototype={
$1(d){return new B.pR(d,this.a.as)},
$S:z+7}
B.aYl.prototype={
$2(d,e){var x,w,v=y.M.a(A.GB(d)),u=A.B(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gF(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Y_(d.type,u))},
$S:1207}
B.aYp.prototype={
$1(d){var x="id",w=y.f.a(A.GB(d)),v=J.dE(w)
if(v.an(w,x))v.j(w,x,C.f.B(A.id(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.KE()},
$S:z+8}
B.aYo.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GB(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.by(j)
x=d.maxFramerate
x=x==null?o:A.by(x)
w=d.minBitrate
w=w==null?o:A.by(w)
v=d.numTemporalLayers
v=v==null?o:A.by(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.by(t)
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
k=B.cvp(p.h(0,"priority"))
l=k==null?D.xh:k
this.a.push(new B.KG(q,r,s,u,t,v,w,x,j,l,B.cvp(p.h(0,"networkPriority"))))},
$S:25}
B.aYn.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.by(v)
u=d.parameters
u=u==null?s:A.GB(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.afG())},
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
x=$.czD()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cb6.prototype={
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
x.akH(t)
v=y.bU.c
w.push(A.ic(t,"canplay",new B.aYs(x),!1,v))
w.push(A.ic(t,"resize",new B.aYt(x),!1,v))
w.push(A.ic(t,"error",new B.aYu(t),!1,v))
w.push(A.ic(t,"ended",new B.aYv(),!1,v))
return t},
$S:170}
B.aYs.prototype={
$1(d){this.a.avx()},
$S:25}
B.aYt.prototype={
$1(d){this.a.avx()},
$S:25}
B.aYu.prototype={
$1(d){var x,w,v=this.a.error
A.qO("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.MU.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oy(x,C.MT.h(0,A.aA(v,"code")),w,null))},
$S:24}
B.aYv.prototype={
$1(d){},
$S:25}
B.aMl.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.io(w.gln(w),new B.aMk(v),w.gtC())},
$S:0}
B.aMk.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.ark()
x=x.b
x===$&&A.e()
x.aA(0)},
$S:0}
B.blf.prototype={
$1(d){},
$S:27}
B.aDD.prototype={
$1(d){this.a.d9(0,this.b)},
$S:29}
B.aDE.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Mr("Failed to connect WebSocket"))
else this.b.amk(1006,"error")},
$S:29}
B.aDF.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cK("data")
if(typeof x==="string")w.b=new B.LR(A.bX(x))
else if(typeof x==="object"&&A.cnj(y.m.a(x),"ArrayBuffer"))w.b=new B.Hc(A.JM(y.R.a(x),0,null))
else throw A.p(A.aq("unexpected message type: "+J.aP(x).l(0)))
v.E(0,w.bp())},
$S:24}
B.aDG.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.amk(d.code,d.reason)},
$S:29}
B.azZ.prototype={
$1(d){var x=d.b,w=this.a
new A.dQ(x,A.x(x).i("dQ<1>")).d2(new B.azW(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dQ(x,A.x(x).i("dQ<1>")).bBn(new B.azX(d),new B.azY(w,d))
w.f.dM(0)},
$S:z+10}
B.azW.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LR
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hc
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HD){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aA(0)}}},
$S:z+11}
B.azX.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aK(B.cgq())
s=A.cd(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.air(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.air(new Uint8Array(A.bO(u)))
break $label1$1}t=A.bd("Cannot send "+J.aP(d).l(0))
throw A.p(t)}}catch(r){if(!(A.ao(r) instanceof B.Mq))throw r}},
$S:18}
B.azY.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zo(0,s.d,s.e),$async$$0)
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
B.aA_.prototype={
$1(d){var x,w=d instanceof A.YL?d:new B.ajQ(J.n(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hW(w)
v=v.a
v===$&&A.e()
v.aA(0)},
$S:32};(function aliases(){var x=B.Ib.prototype
x.aJ0=x.aA
x=B.a6A.prototype
x.aMV=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a01.prototype,"gavp","avq",2)
w(v,"gasy","LR",0)
w(v,"gasR","asS",1)
w(v,"gal1","Uk",0)
w(v,"gal0","Uj",0)
w(v,"gakZ","BW",0)
w(v,"gal_","IL",0)
w(v,"gal3","Ul",0)
w(v,"gart","baZ",1)
x(v=B.a9w.prototype,"gbft","bfu",6)
w(v,"gbdU","aaK",1)
w(B.VL.prototype,"gdA","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.Ib,B.aBo,B.Lm,B.a9N,B.b2B,B.a9w,B.adc,B.aYa,B.Ty,B.JB,B.aSZ,B.VI,B.VJ,B.aYr,B.aie,B.a0J,B.aid,B.AI,B.vJ,B.Mr,B.ajQ,B.KF,B.cfI,B.afG,B.KG,B.KE,B.aYm,B.E7,B.Y_,B.VK,B.VM])
v(B.XA,A.hc)
w(A.AV,[B.b3R,B.c9K,B.bhn,B.bhm,B.bhc,B.bha,B.bhd,B.bhe,B.bh9,B.bgO,B.bgR,B.bgT,B.bgQ,B.bgU,B.bgV,B.bgP,B.bgN,B.bh7,B.bh8,B.bh4,B.bh5,B.bgJ,B.bgG,B.bgH,B.bgI,B.bgM,B.bgD,B.bgE,B.bgK,B.bgL,B.bh_,B.bh0,B.bh1,B.bh2,B.b2C,B.aEz,B.aT0,B.aT1,B.aMl,B.aMk,B.azY])
w(A.r5,[B.b3S,B.c9L,B.aBq,B.bhb,B.bhf,B.bhg,B.bhh,B.bgS,B.bgW,B.bgX,B.bgY,B.bhj,B.bhk,B.bh6,B.bhi,B.bgF,B.bgZ,B.bh3,B.cac,B.b2D,B.b2E,B.b2F,B.aEy,B.caX,B.aPM,B.aTf,B.aTg,B.aTc,B.aTd,B.aTe,B.aT2,B.aYd,B.aYe,B.aYf,B.aYg,B.aYh,B.aYi,B.aYj,B.aYk,B.aYc,B.aYp,B.aYo,B.aYn,B.aYq,B.cb6,B.aYw,B.aYs,B.aYt,B.aYu,B.aYv,B.blf,B.aDD,B.aDE,B.aDF,B.aDG,B.azZ,B.azW,B.azX,B.aA_])
w(A.a1,[B.rg,B.NP])
w(A.a3,[B.a01,B.a6A])
w(A.QB,[B.bhl,B.bUR,B.aT_,B.aYl])
w(A.a6,[B.alT,B.ZL,B.zA])
v(B.ar0,B.a6A)
v(B.aYb,B.aYa)
v(B.pR,B.Ty)
v(B.adF,B.JB)
v(B.Tw,B.aSZ)
v(B.afF,B.VI)
v(B.afH,B.VJ)
v(B.cfJ,B.aYr)
v(B.VL,A.dN)
w(B.aie,[B.abU,B.azV])
w(B.vJ,[B.LR,B.Hc,B.HD])
v(B.Mq,B.Mr)
v(B.awq,B.Ib)
w(A.anz,[B.yC,B.VH,B.yA,B.oF,B.yB])
x(B.a6A,A.eI)})()
A.aw_(b.typeUniverse,JSON.parse('{"Ib":{"eZ":["1"]},"XA":{"hc":["1","2"],"hc.S":"1","hc.T":"2"},"NP":{"a1":[],"m":[]},"rg":{"a1":[],"m":[]},"a01":{"a3":["rg"]},"alT":{"a6":[],"m":[]},"ZL":{"a6":[],"m":[]},"zA":{"a6":[],"m":[]},"ar0":{"a3":["NP"]},"pR":{"Ty":[]},"adF":{"JB":[]},"afF":{"VI":[]},"afH":{"VJ":[]},"VL":{"dN":["VM"],"b0":[]},"a0J":{"eZ":["1"]},"AI":{"cgp":[]},"LR":{"vJ":[]},"Hc":{"vJ":[]},"HD":{"vJ":[]},"Mr":{"ca":[]},"Mq":{"ca":[]},"awq":{"eZ":["@"]},"ajQ":{"ca":[]}}'))
A.crG(b.typeUniverse,JSON.parse('{"Ib":1,"a0J":1,"aie":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("AI"),L:x("ca"),_:x("ay<@>"),x:x("ay<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<JB>"),B:x("C<afG>"),O:x("C<KG>"),o:x("C<Y_>"),d:x("C<kd<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<ah?>"),m:x("aI"),M:x("Td<ah?,ah?>"),l:x("J<aI>"),F:x("J<as<o,@>>"),J:x("J<Y_>"),j:x("J<@>"),I:x("J<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("Ty"),G:x("JB"),h:x("pR"),R:x("rv"),a:x("bZ"),K:x("ah"),W:x("KE"),Y:x("VI"),e:x("VJ"),v:x("E7"),Z:x("aid<ah?>"),N:x("o"),i:x("tc"),k:x("hp"),D:x("vJ"),U:x("ae<o>"),g:x("dq<Lm>"),n:x("dq<~>"),V:x("bB<AI>"),u:x("bB<@>"),w:x("bB<~>"),bU:x("a08<aI>"),C:x("qE<aI>"),cF:x("aL<AI>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Gb"),y:x("L"),z:x("@"),S:x("w"),A:x("aI?"),cO:x("as<o,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tC=new A.T(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.agS=new B.a9N(C.bm)
D.amy=new A.Q(8,20,8,20)
D.asB=new A.ds(1,C.aL,C.y8,null)
D.avL=new A.a4(58337,"MaterialIcons",null,!1)
D.avM=new A.a4(58341,"MaterialIcons",null,!1)
D.avW=new A.a4(58721,"MaterialIcons",null,!0)
D.aw0=new A.a4(58888,"MaterialIcons",null,!1)
D.aw2=new A.a4(59048,"MaterialIcons",null,!1)
D.aw3=new A.a4(59049,"MaterialIcons",null,!1)
D.ayD=new A.au(C.v_,null,C.i,null,null)
D.ayC=new A.au(C.v_,28,C.i,null,null)
D.aw9=new A.a4(61044,"MaterialIcons",null,!1)
D.ayV=new A.au(D.aw9,null,C.i,null,null)
D.Ec=new A.a4(58923,"MaterialIcons",null,!1)
D.ayY=new A.au(D.Ec,null,C.i,null,null)
D.ayX=new A.au(D.Ec,20,C.i,null,null)
D.aNJ=A.a(x([1,2,4,8,16]),A.aB("C<w>"))
D.Hj=A.a(x([]),y.Q)
D.Nf=new A.fS("FlutterWebRTC.Method",C.bA,null)
D.bbc=new B.oF(0,"RTCIceConnectionStateNew")
D.bbd=new B.oF(1,"RTCIceConnectionStateChecking")
D.bbe=new B.oF(2,"RTCIceConnectionStateCompleted")
D.bbf=new B.oF(3,"RTCIceConnectionStateConnected")
D.bbg=new B.oF(4,"RTCIceConnectionStateCount")
D.RF=new B.oF(5,"RTCIceConnectionStateFailed")
D.bbh=new B.oF(6,"RTCIceConnectionStateDisconnected")
D.RG=new B.oF(7,"RTCIceConnectionStateClosed")
D.RH=new B.VH(0,"RTCIceGatheringStateNew")
D.bbi=new B.VH(1,"RTCIceGatheringStateGathering")
D.bbj=new B.VH(2,"RTCIceGatheringStateComplete")
D.xg=new B.yA(0,"RTCPeerConnectionStateClosed")
D.RI=new B.yA(1,"RTCPeerConnectionStateFailed")
D.RJ=new B.yA(2,"RTCPeerConnectionStateDisconnected")
D.RK=new B.yA(3,"RTCPeerConnectionStateNew")
D.RL=new B.yA(4,"RTCPeerConnectionStateConnecting")
D.RM=new B.yA(5,"RTCPeerConnectionStateConnected")
D.RN=new B.yB(0,"veryLow")
D.xh=new B.yB(1,"low")
D.RO=new B.yB(2,"medium")
D.RP=new B.yB(3,"high")
D.bbk=new B.yC(0,"RTCSignalingStateStable")
D.bbl=new B.yC(1,"RTCSignalingStateHaveLocalOffer")
D.bbm=new B.yC(2,"RTCSignalingStateHaveRemoteOffer")
D.bbn=new B.yC(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbo=new B.yC(4,"RTCSignalingStateHaveRemotePrAnswer")
D.RQ=new B.yC(5,"RTCSignalingStateClosed")
D.bbp=new B.VM(0,0,0)
D.yD=new A.y(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkw=new A.y(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cqG=!1
$.cp_=1
$.cW9=A.Z(["very-low",D.RN,"low",D.xh,"medium",D.RO,"high",D.RP],y.N,A.aB("yB"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cZT","azk",()=>new B.aYb())
x($,"cXV","ciR",()=>C.c.q(A.aA(A.aA(A.aA(A.ciz(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d43","czD",()=>A.Z([D.RN,"very-low",D.xh,"low",D.RO,"medium",D.RP,"high"],A.aB("yB"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"JqXJ6b1X/KV/+i0yj6CWw+FmNRA=");