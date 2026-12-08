((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HJ:function HJ(){},WI:function WI(d){this.$ti=d},b3p:function b3p(d){this.a=d},b3q:function b3q(d,e){this.a=d
this.b=e},
cqB(d){var x
B.c5G()
if(d.length===0)return
x=A.c4(new B.c6q(d))
self.window.addEventListener("beforeunload",x)
$.cdS=new B.c6p(x)},
c5G(){var x=$.cdS
if(x!=null)x.$0()
$.cdS=null},
c6q:function c6q(d){this.a=d},
c6p:function c6p(d){this.a=d},
aB_(d){var x,w,v=new B.aB0(),u=J.M(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aAZ(t,x,w)},
ccd(d){var x,w,v,u=J.M(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kD(t,y.N,y.z):C.aU
if(u.h(d,"cree_le")!=null)A.c1(J.m(u.h(d,"cree_le")))
return new B.KN(s,x,w,v)},
cyX(d){var x,w,v,u,t,s,r=J.M(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.afi
x=A.a([],y.t)
for(r=J.ah(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kD(s,u,t))}return new B.a8J(x)},
crv(d){var x=J.M(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oN(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.arP(w,v)},
cOJ(d){var x,w,v=J.M(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.arU(u,A.jr(w)?w:null,v)},
aAZ:function aAZ(d,e,f){this.a=d
this.c=e
this.w=f},
aB0:function aB0(){},
KN:function KN(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a8J:function a8J(d){this.a=d},
ayh(d){return B.cPH(d)},
cPH(d){var x=0,w=A.k(y.y),v
var $async$ayh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ayh,w)},
ciD(d,e,f,g,h,i,j,k,l,m){return new B.wY(f,m,h,l,i,d,j,k,e,g,null)},
cnC(d,e,f,g,h,i,j,k,l,m,n){return new B.alu(e,g,f,d,n,k,j,i,h,l,m,null)},
cpw(d,e){var x=null
return new A.K(C.nR,A.d(d.toUpperCase(),x,2,C.Y,x,x,A.G(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
wY:function wY(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_d:function a_d(d,e){var _=this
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
bh1:function bh1(d){this.a=d},
bh0:function bh0(){},
bgQ:function bgQ(d){this.a=d},
bgR:function bgR(d){this.a=d},
bgP:function bgP(d){this.a=d},
bgS:function bgS(d){this.a=d},
bgT:function bgT(){},
bgU:function bgU(d){this.a=d},
bgO:function bgO(d,e){this.a=d
this.b=e},
bgV:function bgV(){},
bgW:function bgW(d){this.a=d},
bgs:function bgs(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgw:function bgw(d){this.a=d},
bgx:function bgx(d){this.a=d},
bgu:function bgu(d){this.a=d},
bgy:function bgy(d){this.a=d},
bgz:function bgz(d){this.a=d},
bgA:function bgA(d){this.a=d},
bgt:function bgt(d,e){this.a=d
this.b=e},
bgB:function bgB(){},
bgC:function bgC(d){this.a=d},
bgY:function bgY(d){this.a=d},
bgZ:function bgZ(d){this.a=d},
bgr:function bgr(d){this.a=d},
bgM:function bgM(d){this.a=d},
bgN:function bgN(d){this.a=d},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgK:function bgK(d){this.a=d},
bgL:function bgL(d){this.a=d},
bgX:function bgX(){},
bgn:function bgn(d,e){this.a=d
this.b=e},
bgk:function bgk(d,e){this.a=d
this.b=e},
bgl:function bgl(d){this.a=d},
bgm:function bgm(d,e){this.a=d
this.b=e},
bgq:function bgq(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgh:function bgh(d){this.a=d},
bgi:function bgi(d,e){this.a=d
this.b=e},
bgo:function bgo(){},
bgp:function bgp(){},
bgE:function bgE(d){this.a=d},
bgF:function bgF(d){this.a=d},
bgG:function bgG(d){this.a=d},
bgH:function bgH(d){this.a=d},
bgD:function bgD(d){this.a=d},
bgI:function bgI(d){this.a=d},
bh_:function bh_(d){this.a=d},
alu:function alu(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Z5:function Z5(d,e){this.c=d
this.a=e},
zy:function zy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Ne:function Ne(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqv:function aqv(d,e){var _=this
_.d=$
_.dJ$=d
_.b8$=e
_.c=_.a=null},
bTQ:function bTQ(d,e){this.a=d
this.b=e},
a5B:function a5B(){},
cSR(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ah(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bt(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bd(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.bd(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cqL(d){var x=new B.c6T(),w=J.M(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c6T:function c6T(){},
b27:function b27(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b29:function b29(d){this.a=d},
b2a:function b2a(d){this.a=d},
b2b:function b2b(d){this.a=d},
b28:function b28(d){this.a=d},
a8p:function a8p(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aEj:function aEj(d){this.a=d},
aEk:function aEk(d){this.a=d},
cr_(d){var x=y.U,w=A.F(new A.ai(A.a(d.split(" "),y.s),new B.c7y(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gU(w),0).toUpperCase()
return(J.p(C.b.gU(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c7y:function c7y(){},
acm:function acm(){this.a=null},
aXY:function aXY(){},
pr:function pr(d,e,f){this.e=d
this.a=e
this.b=f},
aTa:function aTa(d){this.a=d},
aTb:function aTb(d){this.a=d},
cbw(d){var x=new B.acU(d)
x.aMK(d)
return x},
acU:function acU(d){this.d=d
this.c=null},
aT7:function aT7(d){this.a=d},
aT8:function aT8(d){this.a=d},
aT9:function aT9(d){this.a=d},
SQ:function SQ(){},
aSX:function aSX(){},
aSY:function aSY(){},
aSZ:function aSZ(d){this.a=d},
aSW:function aSW(d){this.a=d},
cEp(d,e){var x=y.N
x=new B.aeV(d,e,A.y(x,y.E),A.y(x,y.z))
x.aMU(d,e)
return x},
aeV:function aeV(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aY_:function aY_(d){this.a=d},
aY0:function aY0(d){this.a=d},
aY1:function aY1(d){this.a=d},
aY2:function aY2(d){this.a=d},
aY3:function aY3(d){this.a=d},
aY4:function aY4(d){this.a=d},
aY5:function aY5(d){this.a=d},
aY6:function aY6(d){this.a=d},
aXZ:function aXZ(d){this.a=d},
aY7:function aY7(d){this.a=d},
cEs(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>"))
x=J.cu(x,new B.aYb(),y.W)
return A.F(x,!0,x.$ti.i("aC.E"))},
cEr(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aYa(w))
return w},
cEq(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aY9(w))
return w},
aYb:function aYb(){},
aYa:function aYa(d){this.a=d},
aY9:function aY9(d){this.a=d},
aeX:function aeX(d){this.a=d},
aYc:function aYc(){},
cc3:function cc3(d){this.a=d},
cR8(){return C.b.mA(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c7G())!==-1},
c7G:function c7G(){},
clq(){var x=A.a([],y.d),w=$.clr
$.clr=w+1
return new B.V1(w,x,D.b5I,$.ae())},
V1:function V1(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aYi:function aYi(d){this.a=d},
aYe:function aYe(d){this.a=d},
aYf:function aYf(d){this.a=d},
aYg:function aYg(d){this.a=d},
aYh:function aYh(){},
cc4(d,e,f){return new B.V3(d,f,e,null)},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V4:function V4(){this.c=this.a=null},
aYj:function aYj(){},
aYl:function aYl(d){this.a=d},
aYk:function aYk(d){this.a=d},
cji(d,e,f,g){var x,w={}
w.a=d
x=new B.ab0(g.i("ab0<0>"))
x.aMq(e,f,w,g)
return x},
ab0:function ab0(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aM8:function aM8(d,e){this.a=d
this.b=e},
aM7:function aM7(d){this.a=d},
a_X:function a_X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bkG:function bkG(){},
ahu:function ahu(d){this.b=this.a=$
this.$ti=d},
ahv:function ahv(){},
cab(d,e){return B.cxW(d,e)},
cxW(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cab=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a0R("ws")&&!d.a0R("wss"))throw A.l(A.fo(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AD(r,A.ia(null,null,null,!1,y.D))
u=new A.aG($.aM,y.cF)
p=new A.bl(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.LM("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qa(r,"open",!1,y.C).gU(0).bk(0,new B.aDd(p,q),y.H)
t=y.C
s=y.H
new A.qa(r,"error",!1,t).gU(0).bk(0,new B.aDe(p,q),s)
A.hU(r,"message",new B.aDf(q),!1,y.m)
new A.qa(r,"close",!1,t).gU(0).bk(0,new B.aDg(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cab,w)},
AD:function AD(d,e){this.a=d
this.b=e},
aDd:function aDd(d,e){this.a=d
this.b=e},
aDe:function aDe(d,e){this.a=d
this.b=e},
aDf:function aDf(d){this.a=d},
aDg:function aDg(d,e){this.a=d
this.b=e},
ccI(){return new B.LL("Connection Closed")},
vo:function vo(){},
Lf:function Lf(d){this.a=d},
GJ:function GJ(d){this.a=d},
H7:function H7(d,e){this.a=d
this.b=e},
LM:function LM(d){this.a=d},
LL:function LL(d){this.a=d},
cxe(d){var x=null,w=$.aM,v=new B.ahu(y.Z),u=y.X,t=A.ia(x,x,x,!0,u),s=A.ia(x,x,x,!0,u)
v.a=B.cji(new A.d5(s,A.x(s).i("d5<1>")),new A.NK(t),!0,u)
v.b=B.cji(new A.d5(t,A.x(t).i("d5<1>")),new A.NK(s),!1,u)
v=new B.azx(new A.bl(new A.aG(w,y.d4),y.w),v)
v.aMa(d)
return v},
azx:function azx(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azB:function azB(d){this.a=d},
azy:function azy(d){this.a=d},
azz:function azz(d){this.a=d},
azA:function azA(d,e){this.a=d
this.b=e},
azC:function azC(d){this.a=d},
avQ:function avQ(d,e){this.b=d
this.a=e},
aj2:function aj2(d){this.a=d},
cQE(d){switch(d){case"new":return D.b5v
case"checking":return D.b5w
case"connected":return D.b5y
case"completed":return D.b5x
case"failed":return D.QG
case"disconnected":return D.b5A
case"closed":return D.QH
case"count":return D.b5z}return D.QH},
cQF(d){switch(d){case"new":return D.QI
case"gathering":return D.b5B
case"complete":return D.b5C}return D.QI},
cT9(d){switch(d){case"stable":return D.b5D
case"have-local-offer":return D.b5E
case"have-local-pranswer":return D.b5G
case"have-remote-offer":return D.b5F
case"have-remote-pranswer":return D.b5H
case"closed":return D.QR}return D.QR},
cSA(d){switch(d){case"new":return D.QL
case"connecting":return D.QM
case"connected":return D.QN
case"closed":return D.w9
case"disconnected":return D.QK
case"failed":return D.QJ}return D.w9},
crW(d){if(d==null)return null
return $.cTz.h(0,d)},
yx:function yx(d,e){this.a=d
this.b=e},
UY:function UY(d,e){this.a=d
this.b=e},
yv:function yv(d,e){this.a=d
this.b=e},
og:function og(d,e){this.a=d
this.b=e},
aeY:function aeY(d,e){this.a=d
this.b=e},
yw:function yw(d,e){this.a=d
this.b=e},
aXX:function aXX(){},
SR:function SR(){},
J5:function J5(){},
aSV:function aSV(){},
K3:function K3(d,e,f){this.a=d
this.b=e
this.c=f},
UZ:function UZ(){},
cc2:function cc2(){},
aeW:function aeW(){},
K4:function K4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
K2:function K2(d){this.b=d},
aY8:function aY8(d){this.d=d},
V_:function V_(){},
aYd:function aYd(){},
DU:function DU(d,e){this.a=d
this.b=e},
X6:function X6(d,e,f){this.a=d
this.b=e
this.d=f},
V0:function V0(d,e){this.b=d
this.c=e},
V2:function V2(d,e,f){this.a=d
this.b=e
this.c=f},
cec(){var x=0,w=A.k(y.H),v
var $async$cec=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cec,w)},
cb6(d){var x=0,w=A.k(y.y)
var $async$cb6=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cb6,w)},
ade(d){var x=0,w=A.k(y.H),v
var $async$ade=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b7Z("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$ade)
case 2:return A.i(null,w)}})
return A.j($async$ade,w)},
aV2(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aV2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kD(y.f.a(A.G6(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Yc(0,u),$async$aV2)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aV2,w)},
b7Z(d,e,f,g){return B.cHS(d,e,f,g,f.i("0?"))},
cHS(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b7Z=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7Y(),$async$b7Z)
case 3:v=D.Md.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b7Z,w)},
b7Y(){var x=0,w=A.k(y.H),v,u
var $async$b7Y=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cnh?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Md.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7Y)
case 4:$.cnh=!0
case 3:return A.i(null,w)}})
return A.j($async$b7Y,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HJ.prototype={
E(d,e){this.a.E(0,e)},
e1(d,e){this.a.e1(d,e)},
al(d){return this.a.al(0)},
$iey:1}
B.WI.prototype={
i8(d){var x=A.cI("subscription"),w=A.ia(new B.b3p(x),null,null,!0,this.$ti.y[1])
x.b=d.im(new B.b3q(this,w),w.gpr(w),w.gty())
return new A.d5(w,A.x(w).i("d5<1>"))}}
B.aAZ.prototype={}
B.KN.prototype={}
B.a8J.prototype={}
B.wY.prototype={
P(){return new B.a_d(A.b8(y.N),C.U)}}
B.a_d.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b27(B.clq(),B.clq())
p.d!==$&&A.aO()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a8p(new A.di(o,o,y.g),new A.di(o,o,y.n))
p.e!==$&&A.aO()
p.e=v
x.ch=new B.bh1(p)
p.fy=!0
p.fx!==$&&A.aO()
p.fx=new B.acm()
u=w.x
if(u!=null){t=$.ju()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.ju()
t=p.r
s=w.e
q=w.d
u.bsu(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.WR()
return}if(x.f)p.U8()
p.t_()},
U8(){var x=0,w=A.k(y.H),v,u=this,t
var $async$U8=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u7("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$U8)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U8,w)},
m(){var x=this,w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
if(w!=null)w.Y(0)
w=x.fx
w===$&&A.e()
w.d5()
if(x.fy)w.hw()
w=$.ju()
if(!(w.r&&w.a===x.r&&!x.y)){B.c5G()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.NV()}x.a6()},
WR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$WR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.goD()
o=$.ju()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q0(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).el(m)}B.cqB(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.bd("/messagerie/appels/"+s.r+"/signaux"),$async$WR)
case 7:r=e
for(o=J.ah(r),m=s.f;o.t();){q=o.gH(o)
p=B.ccd(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mm(A.b("Appel termin\xe9"))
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
break}n.f=new B.bgQ(s)
n.r=new B.bgR(s)
n.w=new B.bgS(s)
s.z=!0
if(o)s.l(new B.bgT())
s.dx=A.ic(C.ch,new B.bgU(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c9(n,A.x(n).i("c9<1>")).de(s.gatq())
o=o.w
s.fr=new A.c9(o,A.x(o).i("c9<1>")).de(new B.bgV())
s.cy=A.ic(C.e7,new B.bgW(s))
s.y4()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$WR,w)},
aVC(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dh(C.e8,new B.bgs(this))},
t_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$t_)
case 10:r=e
j=s.r=B.aB_(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.Fq(j.c),$async$t_)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.ju()
i.bsc(j)
B.cqB(s.r)
if(s.a.f)i.ZD()
q=B.aB_(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mm(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.goD()
g="ice"
s.a.toString
j=$.ak()
p=j.a_y()
o=s.Kk()
x=12
return A.c(p,$async$t_)
case 12:n=e
m=B.cyX(n)
x=15
return A.c(o,$async$t_)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bgv(s))
x=16
return A.c(A.hu(C.nG,null,y.z),$async$t_)
case 16:if(s.c==null){x=1
break}s.mm(null)
x=1
break
case 14:s.aVC()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wL(A.V(["iceServers",m.a],y.N,y.z),!1),$async$t_)
case 17:j.f=new B.bgw(s)
j.r=new B.bgx(s)
j.w=new B.bgy(s)
if(s.c==null){x=1
break}s.l(new B.bgz(s))
i.bzl()
s.dx=A.ic(C.ch,new B.bgA(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c9(i,A.x(i).i("c9<1>")).de(s.gatq())
i=j.w
s.fr=new A.c9(i,A.x(i).i("c9<1>")).de(new B.bgB())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ak()
j.Z8(C.c.pX("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ic(C.e7,new B.bgC(s))
s.y4()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.qm().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aDk(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ca?k.a:s.b6_(g)
j.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mm(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t_,w)},
b6_(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Kk(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Kk=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a5o(),$async$Kk)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gj(!1),$async$Kk)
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
return A.j($async$Kk,w)},
a5o(){var x=0,w=A.k(y.y),v,u=this
var $async$a5o=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ayh(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5o,w)},
y4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$y4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.bd("/messagerie/appels/"+s.r+"/signaux"),$async$y4)
case 7:r=e
for(p=J.ah(r);p.t();){q=p.gH(p)
s.atr(B.ccd(q))}u=2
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
return A.j($async$y4,w)},
atr(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Li(d)
break
case"reponse":if(!t.a.f)return
v=B.crv(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Yb(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.bgY(t),y.a).hm(new B.bgZ(t))
break
case"candidat_ice":u=B.cOJ(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Y4(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.J_()
break
case"refuse":t.mm(A.b("Appel refus\xe9"))
break
case"annule":t.mm(A.b("Appel annul\xe9"))
break
case"termine":t.mm(A.b("Appel termin\xe9"))
break}},
J_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$J_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qG(),$async$J_)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bgr(s))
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
return A.c(q.ES(),$async$J_)
case 14:r=e
if(s.c!=null&&!s.y)s.Uq("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J_,w)},
Li(d){return this.ber(d)},
ber(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Li=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.crv(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qG(),$async$Li)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bgM(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bgN(s))
$.ju().azC("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.ET(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Li)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Wm()
s.Uq("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Li,w)},
Wm(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Wm=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.d5()
u.l(new B.bgJ(u,!1))
t=$.ju()
t.bBw()
s=u.Q
t.adY(u.as,s)
B.cec()
case 1:return A.i(v,w)}})
return A.j($async$Wm,w)},
xX(d,e,f){return this.aXo(d,e,f)},
Uq(d,e){return this.xX(d,e,!0)},
aXo(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xX=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.axw(t.r,e,d),$async$xX)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xX,w)},
L7(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$L7=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.d5()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ak()
x=9
return A.c(q.On(r,"termine"),$async$L7)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c5G()
$.ju().QO()
r=s.c
if(r!=null)A.N(r,!1).bQ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L7,w)},
ar_(){var x=this
if(!x.x||x.y)return
$.ju().bDd()
x.l(new B.bgK(x))
$.aV.aX$.push(new B.bgL(x))},
mm(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.d5()
x=v.r
if(x.length!==0){v.a.toString
w=$.ak()
w.On(x,"termine").hm(new B.bgX())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.L(u,u,u,u,u,C.j,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c5G()
$.ju().QO()
x=v.c
if(x!=null)A.N(x,!1).bQ()},
T4(){var x=0,w=A.k(y.H),v=this,u,t
var $async$T4=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a4m(u),$async$T4)
case 2:if(v.c!=null)v.l(new B.bgn(v,u))
$.ju().adY(v.as,u)
return A.i(null,w)}})
return A.j($async$T4,w)},
T3(){var x=0,w=A.k(y.H),v=this,u,t
var $async$T3=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.SZ(!v.as),$async$T3)
case 2:u=$.ju()
t=v.Q
u.adY(v.as,t)
return A.i(null,w)}})
return A.j($async$T3,w)},
SZ(d){return this.aOS(d)},
aOS(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$SZ=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.HA(d),$async$SZ)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.qm().$1("Appel : haut-parleur impossible : "+A.aDk(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bgk(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$SZ,w)},
BS(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Ed(),$async$BS)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.S0(!0),$async$BS)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bgl(u))
$.ju().azB(!0)
u.Uq("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.S0(q),$async$BS)
case 7:if(u.c!=null)u.l(new B.bgm(u,q))
$.ju().azB(q)
case 1:return A.i(v,w)}})
return A.j($async$BS,w)},
Io(){var x=0,w=A.k(y.H),v=this,u
var $async$Io=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Yk(),$async$Io)
case 2:return A.i(null,w)}})
return A.j($async$Io,w)},
asA(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.ju()
if(w.x){u=A.b(v)
x=C.d.ao(w.cx.a,1e6)
return u+" "+(C.c.be(C.d.k(C.d.ao(x,60)),2,"0")+":"+C.c.be(C.d.k(C.d.a7(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
T5(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$T5=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Ed(),$async$T5)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bgq(u))
$.ju().azC("video")
u.Uq("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$T5,w)},
I4(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$I4=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Sn(),$async$I4)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bV(s)?A.b("Statistiques indisponibles pour cet appel."):B.cqL(s)
t=u.c
t.toString
x=4
return A.c(A.bt(null,null,!0,null,new B.bgj(r),t,null,!0,y.H),$async$I4)
case 4:case 1:return A.i(v,w)}})
return A.j($async$I4,w)},
Ir(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ir=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ek(),$async$Ir)
case 5:if(u.c!=null)u.l(new B.bgo())
x=1
break
case 4:x=6
return A.c(t.At(),$async$Ir)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bgp())
case 1:return A.i(v,w)}})
return A.j($async$Ir,w)},
b8Z(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auB,u,u,new B.bgE(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.er,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aU(x?D.arP:D.arK,C.f,u,u)
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bgF(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.er,u,u,u),u,u))}if(v.x){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auy,u,u,new B.bgG(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.er,u,u,u),u,u))
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.aum,u,u,new B.bgH(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.er,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dY(D.rw,new B.bgI(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q0(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.el(p,B.cc4(o.e,!1,D.QS),C.t,!1,p,q.gajk(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.by(A.E(A.a([new B.Ne(x,v,u,56,p),C.T,B.cpw(x,22),C.u,A.d(q.asA(),p,p,p,p,p,D.xv,p,p,p)],y.p),C.n,C.h,C.K),p,p)}x=A.a([A.UJ(0,x)],y.p)
if(q.ch)x.push(A.hm(p,A.kN(A.T(12),B.cc4(o.d,!0,D.QS),C.aS),160,p,p,16,16,110))
if(q.ch)x.push(A.hm(p,new A.an(36,36,A.aI(!1,D.auA,C.m,p,C.o,p,p,p,p,q.gajk(),p,A.cl(C.aff,p,p,p,p,C.Q,C.cF,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hm(p,new B.Z5(q.gaqZ(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hm(24,B.cnC(q.ay,!0,v,o,q.gajo(),q.gajj(),q.gajl(),q.gajm(),q.gapH(),q.gaqD(),!0),p,p,0,0,p,p))
x=A.eC(C.bB,x,C.j,C.bp,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hm(p,A.o7(B.cc4(o.e,!1,D.wb),0),1,p,0,p,0,1))
if(q.x)v.push(A.hm(p,new B.Z5(q.gaqZ(),p),p,p,16,p,16,p))
o=B.cpw(q.a.e,24)
u=A.d(q.asA(),p,p,p,p,p,D.xv,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.a9(A.by(new B.Ne(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.E(A.a([C.T,o,C.u,new A.K(C.nR,u,p),t,B.cnC(q.ay,!1,r,s,q.gajo(),q.gajj(),q.gajl(),q.gajm(),q.gapH(),q.gaqD(),q.x),C.T],x),C.n,C.h,C.k))
v=A.eC(C.bB,v,C.j,C.bp,p)
o=v}return A.aei(w,A.dC(p,C.l,A.f2(!0,o,C.Q,!0),p,p,p),new B.bh_(q),y.K)}}
B.alu.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.a9(new B.zy(C.tW,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.arQ:D.arR,q=A.b("Appel vid\xe9o")
r=A.a9(new B.zy(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.arD:D.arC
w=y.p
q=A.a1(A.a([s,r,A.a9(new B.zy(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u,u)
x=A.b("Plus")
return A.Y(u,A.E(A.a([q,C.T,A.a1(A.a([A.a9(new B.zy(C.D8,!1,x,v.r?v.Q:u,u,u),1),A.a9(new B.zy(D.D4,!1,A.b("Terminer"),v.as,C.dv,u),1),D.aov],w),C.n,C.h,C.k,u,u)],w),C.n,C.h,C.K),C.m,u,u,new A.ab(D.rw,u,u,t,u,u,C.x),u,u,u,C.Cf,D.aiN,u,u,u)}}
B.Z5.prototype={
v(d){var x=null
return A.E(A.a([new A.an(48,48,A.aI(!1,D.aul,C.m,x,C.o,x,x,x,x,this.c,x,A.cl(C.l0,x,x,x,x,C.Q,C.cF,x,x)),x),C.a5,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.UD,x,x,x)],y.p),C.n,C.h,C.K)}}
B.zy.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.l0
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cl(s,t,t,t,t,C.Q,C.cF,t,t)
return A.o7(A.E(A.a([new A.an(72,72,A.aI(!1,A.aU(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bdK,C.ab,t,t)],y.p),C.n,C.h,C.K),w)}}
B.Ne.prototype={
P(){return new B.aqv(null,null)}}
B.aqv.prototype={
W(){var x,w=this
w.a_()
x=A.cj(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Qv(0,!0)
w.d!==$&&A.aO()
w.d=x},
aW(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.Qv(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aLl()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kM(v,x,v,v,t):A.kM(C.q,v,A.d(B.cr_(u.c),v,v,v,v,v,A.G(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.an(r,r,A.hH(q,new B.bTQ(w,s),u),v)}}
B.a5B.prototype={
m(){var x=this,w=x.b8$
if(w!=null)w.R(0,x.geJ())
x.b8$=null
x.a6()},
bN(){this.cu()
this.cj()
this.eK()}}
B.b27.prototype={
Gj(d){return this.bBd(!1)},
bBd(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iF(0),$async$Gj)
case 3:$.ayU()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SQ().B1(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gj)
case 4:q=f
u.b=q
t.sBf(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gj,w)},
wL(d,e){return this.bC3(d,!1)},
bC3(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iF(0),$async$wL)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gj(!1),$async$wL)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ayU().abT(d,A.y(y.N,y.z)),$async$wL)
case 6:t=v.a=g
s=u.Hn(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Y1(0,p,u),$async$wL)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.Dh(),$async$wL)
case 11:t.e=new B.b29(v)
t.Q=new B.b2a(v)
t.d=new B.b2b(v)
return A.i(null,w)}})
return A.j($async$wL,w)},
aVq(d){var x,w,v,u=this
u.c=d
x=d.q0(0)
w=x.length!==0?C.b.gU(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBf(0,d)
u.Ih()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBf(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ih(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ih=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Rt(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aV2(n,s),$async$Ih)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.qm().$1("Appel : volume distant impossible : "+A.aDk(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ih,w)},
Dh(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cEs(o)
m=B.cEr(o)
B.cEq(o)
r=new B.aY8(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.HE(r),$async$Dh)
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
return A.j($async$Dh,w)},
ES(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$ES=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Zk(0),$async$ES)
case 3:t=e
x=4
return A.c(s.HC(0,t),$async$ES)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ES,w)},
ET(d){return this.brp(d)},
brp(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$ET=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HF(0,new B.DU(d.h(0,"sdp"),d.h(0,"type"))),$async$ET)
case 3:x=4
return A.c(s.Zh(0),$async$ET)
case 4:t=f
x=5
return A.c(s.HC(0,t),$async$ET)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ET,w)},
Yb(d){return this.bn6(d)},
bn6(d){var x=0,w=A.k(y.H),v=this,u
var $async$Yb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HF(0,new B.DU(d.h(0,"sdp"),d.h(0,"type"))),$async$Yb)
case 2:return A.i(null,w)}})
return A.j($async$Yb,w)},
Y4(d){return this.bmP(d)},
bmP(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Y4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.XW(new B.K3(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e9(d.h(0,"sdpMLineIndex")))),$async$Y4)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Y4,w)},
a4m(d){return this.aFg(d)},
aFg(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4m=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Rt(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slD(0,t)
return A.i(null,w)}})
return A.j($async$a4m,w)},
HA(d){return this.aF5(d)},
aF5(d){var x=0,w=A.k(y.H),v=this
var $async$HA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ade(d),$async$HA)
case 2:v.CW=d
x=3
return A.c(v.Ih(),$async$HA)
case 3:return A.i(null,w)}})
return A.j($async$HA,w)},
S0(d){return this.aEY(d)},
aEY(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$S0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q0(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slD(0,d)
return A.i(null,w)}})
return A.j($async$S0,w)},
Yk(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yk=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q0(0)
if(s==null)s=D.Gj
if(s.length===0){x=1
break}x=3
return A.c(B.cb6(C.b.gU(s)),$async$Yk)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yk,w)},
qG(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qG=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q0(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ayU()
m=y.N
l=y.S
x=7
return A.c(new B.SQ().B1(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qG)
case 7:r=a2
q=J.cgu(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f5(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cV(m,y.H),$async$qG)
case 8:s.d.sBf(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cwp(e,p,m),$async$qG)
case 9:o=a2
s.as=o
x=10
return A.c(s.Dh(),$async$qG)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cgt(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6L(n)
if(!i.b(g)){f=new A.aG($.aM,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qG)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.I)(m),++h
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
return A.j($async$qG,w)},
Ed(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Ed=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qG(),$async$Ed)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.ES(),$async$Ed)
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
return A.j($async$Ed,w)},
At(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$At=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cf()===C.b_){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.ayU()
x=7
return A.c(new B.SQ().Hb(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$At)
case 7:q=a3
p=J.cgu(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f5(p)
l=s.b
k=l==null?null:l.q0(0)
n=k==null?D.Gj:k
s.ax=J.av(n)!==0?J.f5(n):null
x=8
return A.c(r.a2K(o),$async$At)
case 8:s.at=q
s.ay=!0
s.d.sBf(0,q)
x=9
return A.c(s.Dh(),$async$At)
case 9:o.c=new B.b28(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cgt(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6L(m)
if(!g.b(e)){d=new A.aG($.aM,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$At)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.I)(l),++f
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
return A.j($async$At,w)},
Ek(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ek=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2K(q),$async$Ek)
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
o=o==null?null:o.Hn(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6L(p)
if(!k.b(i)){h=new A.aG($.aM,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ek)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.I)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBf(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ek,w)},
Sn(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Sn=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aU
x=1
break}u=4
x=7
return A.c(J.cwO(o),$async$Sn)
case 7:r=e
q=B.cSR(r,s.Q)
s.Q=q
A.qm().$1("Appel : statistiques : "+B.cqL(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aU
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Sn,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hn(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6L(r)
if(!m.b(k)){j=new A.aG($.aM,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hw)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.I)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.ade(!1),$async$hw)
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
p=p==null?null:p.al(0)
x=20
return A.c(y.x.b(p)?p:A.cV(p,y.H),$async$hw)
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
p=p==null?null:p.Hn(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6L(q)
if(!m.b(k)){j=new A.aG($.aM,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hw)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.I)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$hw)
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
return A.c(s.e.m(),$async$hw)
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
return A.j($async$hw,w)}}
B.a8p.prototype={
gbps(){return this.b!=null&&!this.e},
Z8(d,e){return this.bpt(d,e)},
bpt(d,e){var x=0,w=A.k(y.H),v=this
var $async$Z8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Ig(),$async$Z8)
case 2:return A.i(null,w)}})
return A.j($async$Z8,w)},
Ig(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Ig=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cxe(B.cab(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Ig)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkH().a.E(0,C.ac.f7(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d5(o,A.x(o).i("d5<1>")).bp(s.gbdx(),!0,s.gbbB(),new B.aEj(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8D()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ig,w)},
bdy(d){var x,w,v,u
try{x=C.ac.d6(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.ccd(w))}catch(u){}},
a8D(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aJa[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dh(A.cK(0,0,0,x),new B.aEk(w))},
NV(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$NV=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$NV)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkH().al(0)
x=7
return A.c(y._.b(s)?s:A.cV(s,y.z),$async$NV)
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
return A.j($async$NV,w)}}
B.acm.prototype={
u7(d){return this.byr(d)},
byr(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u7=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.P5():r).aR(0),$async$u7)
case 6:r=t.a
r.toString
x=7
return A.c(r.xh(A.wn(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u7)
case 7:x=8
return A.c(t.a.jw(C.LR),$async$u7)
case 8:x=9
return A.c(t.a.iS(1),$async$u7)
case 9:x=10
return A.c(t.a.ei(0),$async$u7)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.qm().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$u7,w)},
d5(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d5=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$d5)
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
return A.j($async$d5,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$hw)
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
return A.j($async$hw,w)}}
B.aXY.prototype={
abT(d,e){return this.br1(d,e)},
br1(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$abT=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hO(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c6(t)))
t=J.m(s)
v=B.cEp(C.dd.gno().br(new A.fp(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$abT,w)}}
B.pr.prototype={
Rt(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aTa(x))
return x},
q0(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aTb(x))
return x},
Hn(d){var x=A.F(this.Rt(0),!0,y.G)
C.b.u(x,this.q0(0))
return x}}
B.acU.prototype={
aMK(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aT7(x)))
w.addEventListener("mute",A.c4(new B.aT8(x)))
w.addEventListener("unmute",A.c4(new B.aT9(x)))},
slD(d,e){this.d.enabled=e},
Yc(d,e){return this.bn9(0,e)},
bn9(d,e){var x=0,w=A.k(y.H),v=this
var $async$Yc=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dD(v.d.applyConstraints(y.m.a(A.c6(e))),y.X),$async$Yc)
case 2:return A.i(null,w)}})
return A.j($async$Yc,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.SQ.prototype={
B1(d,e){return this.aE8(0,e)},
aE8(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B1=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cR8())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.h7(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aSX())
e.cc(0,"audio",new B.aSY())}catch(a0){A.ql("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f8(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fQ(s,new B.aSZ(r))
J.h7(e.h(0,"audio"),"optional")
J.nq(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.bs(a0)
A.ql("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c6(e)
x=10
return A.c(A.dD(o.getUserMedia(h.a(n)),h),$async$B1)
case 10:m=a2
i=m
h=i.id
v=new B.pr(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dD(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B1)
case 11:l=a2
h=l
g=h.id
v=new B.pr(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B1,w)},
Hb(d){return this.aDv(d)},
aDv(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hb=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c6(d)
n=y.m
x=10
return A.c(A.dD(s.getDisplayMedia(n.a(r)),n),$async$Hb)
case 10:q=f
n=q
m=n.id
v=new B.pr(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c6(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dD(n.getUserMedia({video:m,audio:l}),y.m),$async$Hb)
case 11:p=f
l=p
m=l.id
v=new B.pr(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a7(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hb,w)}}
B.aeV.prototype={
aMU(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aY_(x)))
w.addEventListener("icecandidate",A.c4(new B.aY0(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aY1(x)))
w.onicegatheringstatechange=A.c4(new B.aY2(x))
w.addEventListener("signalingstatechange",A.c4(new B.aY3(x)))
if(!$.cf0())w.addEventListener("connectionstatechange",A.c4(new B.aY4(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aY5(x)))
w.addEventListener("track",A.c4(new B.aY6(x)))},
Zk(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createOffer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zk)
case 3:t=f
v=new B.DU(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zk,w)},
Zh(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createAnswer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zh)
case 3:t=f
v=new B.DU(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zh,w)},
HC(d,e){return this.aFa(0,e)},
aFa(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HC=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HC)
case 2:return A.i(null,w)}})
return A.j($async$HC,w)},
HF(d,e){return this.aFq(0,e)},
aFq(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HF=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HF)
case 2:return A.i(null,w)}})
return A.j($async$HF,w)},
XW(d){return this.bmn(d)},
bmn(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$XW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dD(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$XW)
case 2:return A.i(null,w)}})
return A.j($async$XW,w)},
RH(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$RH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dD(r.getStats(),y.m),$async$RH)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5Z(new B.aY7(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$RH,w)},
al(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$al=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$al,w)},
Y1(d,e,f){return this.bmK(0,e,f)},
bmK(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Y1=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeX(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Y1,w)}}
B.aeX.prototype={
a2K(d){return this.bDH(d)},
bDH(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2K=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2K,w)},
HE(d){return this.aFi(d)},
aFi(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HE=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("ac<1,at<o,@>>")
n=A.c6(A.F(new A.ac(o,new B.aYc(),n),!0,n.i("aC.E")))
o=n==null?A.c6([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dD(p.setParameters(r),y.X),$async$HE)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$HE)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a7(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HE,w)}}
B.cc3.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.V1.prototype={
sazP(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FF()
if(x!=null)x.style.objectFit=e},
aty(){var x=this,w=x.FF(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.aww(u,x.z!=null,0,t))},
sBf(d,e){var x,w,v,u,t=this
if(e==null){x=t.FF()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q0(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Rt(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aXj()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FF()
if(u!=null){u.srcObject=t.x
x=t.FF()
x.toString
t.aj2(x)}t.sn(0,t.a.bpZ(t.z!=null))},
aXj(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FF(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].Y(0)
q=u.FF()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eU()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iF(d){var x=0,w=A.k(y.H),v=this
var $async$iF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Ot()
$.tj().wQ("RTCVideoRenderer-"+v.Q,new B.aYi(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
aj2(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.V3.prototype={
P(){return new B.V4()}}
B.V4.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb7G())
x=v.a
w=x.c
w.as=x.e
w.sazP(0,x.d===D.wb?"contain":"cover")},
b7H(){if(this.c!=null)this.l(new B.aYj())},
m(){if(this.c!=null)this.a6()},
aW(d){var x,w
this.ba(d)
A.dh(A.cK(0,0,10,0),new B.aYl(this))
x=this.a
w=x.c
w.sazP(0,x.d===D.wb?"contain":"cover")},
v(d){return new A.ji(new B.aYk(this),null)}}
B.ab0.prototype={
aMq(d,e,f,g){var x=this,w=$.aM
x.a!==$&&A.aO()
x.a=new B.a_X(d,x,new A.bl(new A.aG(w,y.c),y.u),e)
if(f.a.gj0())f.a=new B.WI(g.i("@<0>").aT(g).i("WI<1,2>")).i8(f.a)
w=A.ia(null,new B.aM8(f,x),null,!0,g)
x.b!==$&&A.aO()
x.b=w},
apw(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.al(0)}}
B.a_X.prototype={
E(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e1(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.b_7(d,e)},
hk(d){return this.e1(d,null)},
b_7(d,e){var x=this
if(x.w){x.a.a.e1(d,e)
return}x.c.kj(d,e)
x.apx()
x.b.apw()
x.a.a.al(0).hm(new B.bkG())},
al(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.apw()
x.c.d9(0,x.a.a.al(0))}return x.c.a},
apx(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dr(0)
return},
$iey:1}
B.ahu.prototype={}
B.ahv.prototype={}
B.AD.prototype={
ako(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H7(d,e))
x.al(0)},
agO(d){var x
if((this.b.b&4)!==0)throw A.l(B.ccI())
x=A.c6(d)
x.toString
this.a.send(x)},
zj(d,e,f){return this.bp7(0,e,f)},
bp7(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zj=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.ccI())
u.al(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zj,w)},
$iccH:1}
B.vo.prototype={}
B.Lf.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.Lf&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.GJ.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.GJ&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hn(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.H7.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.H7&&e.a===this.a&&e.b===this.b},
gG(d){return A.hn([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.LM.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibA:1}
B.LL.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.azx.prototype={
gkH(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aN()
v=w.w=new B.avQ(w,x)}return v},
aMa(d){d.iM(0,new B.azB(this),new B.azC(this),y.a)}}
B.avQ.prototype={
al(d){var x=this.b
x.e=x.d=null
return this.aHq(0)}}
B.aj2.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.yx.prototype={
K(){return"RTCSignalingState."+this.b}}
B.UY.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yv.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.og.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeY.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yw.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aXX.prototype={}
B.SR.prototype={}
B.J5.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aSV.prototype={}
B.K3.prototype={}
B.UZ.prototype={}
B.cc2.prototype={}
B.aeW.prototype={}
B.K4.prototype={}
B.K2.prototype={}
B.aY8.prototype={}
B.V_.prototype={}
B.aYd.prototype={}
B.DU.prototype={}
B.X6.prototype={}
B.V0.prototype={}
B.V2.prototype={
aww(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.V2(x,w,v)},
bpZ(d){return this.aww(null,d,null,null)},
k(d){var x=this
return A.ag(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KN)","bP(K3)","bP(V0)","bP(og)","~(@)","pr(@)","K2(aE)","at<o,@>(K4)","bP(ccH)","~(vo)"])
B.b3p.prototype={
$0(){return J.cws(this.a.bg())},
$S:1}
B.b3q.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.bs(v)
this.b.e1(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c6q.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.f7(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c6p.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aB0.prototype={
$1(d){if(d==null)return null
return A.c1(J.m(d))},
$S:125}
B.bh1.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bh0())},
$S:0}
B.bh0.prototype={
$0(){},
$S:0}
B.bgQ.prototype={
$1(d){this.a.xX("candidat_ice",d,!1)},
$S:164}
B.bgR.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgP(x))},
$S:0}
B.bgP.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgS.prototype={
$0(){this.a.mm(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgT.prototype={
$0(){},
$S:0}
B.bgU.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bgO(x,w))},
$S:33}
B.bgO.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).el(this.b)},
$S:0}
B.bgV.prototype={
$1(d){},
$S:224}
B.bgW.prototype={
$1(d){this.a.y4()},
$S:33}
B.bgs.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xX("annule",C.aU,!1)
x.mm(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgv.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgw.prototype={
$1(d){this.a.xX("candidat_ice",d,!1)},
$S:164}
B.bgx.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgu(x))},
$S:0}
B.bgu.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgy.prototype={
$0(){this.a.mm(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgz.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bgA.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bgt(x,w))},
$S:33}
B.bgt.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).el(this.b)},
$S:0}
B.bgB.prototype={
$1(d){},
$S:224}
B.bgC.prototype={
$1(d){this.a.y4()},
$S:33}
B.bgY.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Wm()},
$S:38}
B.bgZ.prototype={
$1(d){this.a.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bgr.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgM.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgN.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bgJ.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.bgK.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bgL.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bQ()},
$S:7}
B.bgX.prototype={
$1(d){return A.y(y.N,y.z)},
$S:203}
B.bgn.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bgk.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bgl.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bgm.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bgq.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bgj.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.er,x,x,x),v=this.a,u=A.dt(A.d(v,x,x,x,x,x,C.er,x,x,x),x,C.t,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bgh(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bgi(v,d),x,x)],y.p),D.rw,u,x,w)},
$S:6}
B.bgh.prototype={
$0(){return A.N(this.a,!1).bQ()},
$S:0}
B.bgi.prototype={
$0(){var x,w,v=null
A.wJ(new A.qD(this.a))
x=this.b
A.N(x,!1).bQ()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.L(v,v,v,v,v,C.j,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bgo.prototype={
$0(){},
$S:0}
B.bgp.prototype={
$0(){},
$S:0}
B.bgE.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bQ()
x.Io()},
$S:0}
B.bgF.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bQ()
x.Ir()},
$S:0}
B.bgG.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bQ()
x.I4()},
$S:0}
B.bgH.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Px().bk(0,new B.bgD(x),y.H)},
$S:0}
B.bgD.prototype={
$1(d){return this.a.ar_()},
$S:10}
B.bgI.prototype={
$1(d){return A.f2(!0,A.E(this.a,C.n,C.h,C.K),C.Q,!0)},
$S:83}
B.bh_.prototype={
$2(d,e){if(!d)this.a.L7()},
$S:210}
B.bTQ.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cmO(A.Y(u,u,C.m,u,u,new A.ab(u,u,A.bN(C.q.b_(t*(1-s)),C.z,3),u,u,u,C.aR),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.Y(u,u,C.m,u,u,new A.ab(u,u,A.bN(C.q,C.z,2),u,u,u,C.aR),u,w,u,u,u,u,u,w)
e.toString
return A.eC(C.a_,A.a([s,w,e],y.p),C.j,C.bp,u)},
$S:1169}
B.c6T.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1170}
B.b29.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b2a.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gU(x):null
if(w!=null)this.a.aVq(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b2b.prototype={
$1(d){var x
if(d===D.QG){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b28.prototype={
$0(){var x=this.a
if(x.ay){x.Ek()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aEj.prototype={
$1(d){return this.a.a8D()},
$S:23}
B.aEk.prototype={
$0(){var x=this.a
if(!x.e)x.Ig()},
$S:0}
B.c7y.prototype={
$1(d){return d.length!==0},
$S:8}
B.aTa.prototype={
$1(d){return this.a.push(B.cbw(d))},
$S:23}
B.aTb.prototype={
$1(d){return this.a.push(B.cbw(d))},
$S:23}
B.aT7.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aT8.prototype={
$1(d){},
$S:28}
B.aT9.prototype={
$1(d){},
$S:28}
B.aSX.prototype={
$0(){return!1},
$S:37}
B.aSY.prototype={
$0(){return!1},
$S:37}
B.aSZ.prototype={
$1(d){J.fQ(d,new B.aSW(this.a))},
$S:164}
B.aSW.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.aY_.prototype={
$1(d){},
$S:28}
B.aY0.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.K3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.aY1.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cQE(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cf0())switch(w.cx.a){case 0:w.cy=D.QL
break
case 1:w.cy=D.QM
break
case 3:w.cy=D.QN
break
case 5:w.cy=D.QJ
break
case 6:w.cy=D.QK
break
case 7:w.cy=D.w9
break
default:break}},
$S:34}
B.aY2.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cQF(w.iceGatheringState)},
$S:34}
B.aY3.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cT9(w.signalingState)},
$S:34}
B.aY4.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cSA(w.connectionState)},
$S:34}
B.aY5.prototype={
$1(d){},
$S:34}
B.aY6.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cbw(d.track)
w=d.streams
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
v=J.cu(w,new B.aXZ(v),y.h)
u.$1(new B.V0(A.F(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aXZ.prototype={
$1(d){return new B.pr(d,d.id,this.a.as)},
$S:z+7}
B.aY7.prototype={
$2(d,e){var x,w,v=y.M.a(A.G6(d)),u=A.y(y.N,y.z)
for(x=v.gdI(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.X6(d.id,d.type,u))},
$S:1171}
B.aYb.prototype={
$1(d){var x,w="id",v=y.f.a(A.G6(d)),u=J.dm(v)
if(u.ai(v,w))u.j(v,w,C.e.C(A.ik(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.K2(x)},
$S:z+8}
B.aYa.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.G6(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bp(j)
x=d.maxFramerate
x=x==null?o:A.bp(x)
w=d.minBitrate
w=w==null?o:A.bp(w)
v=d.numTemporalLayers
v=v==null?o:A.bp(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bp(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.V(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.crW(p.h(0,"priority"))
l=k==null?D.wa:k
this.a.push(new B.K4(q,r,s,u,t,v,w,x,j,l,B.crW(p.h(0,"networkPriority"))))},
$S:23}
B.aY9.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bp(v)
u=d.parameters
u=u==null?s:A.G6(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aeW())},
$S:23}
B.aYc.prototype={
$1(d){var x,w,v=A.y(y.N,y.z)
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
x=$.cw6()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c7G.prototype={
$1(d){return J.io(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:8}
B.aYi.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aj2(t)
v=y.bU.c
w.push(A.hU(t,"canplay",new B.aYe(x),!1,v))
w.push(A.hU(t,"resize",new B.aYf(x),!1,v))
w.push(A.hU(t,"error",new B.aYg(t),!1,v))
w.push(A.hU(t,"ended",new B.aYh(),!1,v))
return t},
$S:158}
B.aYe.prototype={
$1(d){this.a.aty()},
$S:23}
B.aYf.prototype={
$1(d){this.a.aty()},
$S:23}
B.aYg.prototype={
$1(d){var x,w,v=this.a.error
A.ql("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.LV.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.oa(x,C.LU.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aYh.prototype={
$1(d){},
$S:23}
B.aYj.prototype={
$0(){},
$S:0}
B.aYl.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aYk.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aN_("RTCVideoRenderer-"+w.Q)
else w=A.Y(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.by(A.Y(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1172}
B.aM8.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.im(w.glx(w),new B.aM7(v),w.gty())},
$S:0}
B.aM7.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.apx()
x=x.b
x===$&&A.e()
x.al(0)},
$S:0}
B.bkG.prototype={
$1(d){},
$S:24}
B.aDd.prototype={
$1(d){this.a.d9(0,this.b)},
$S:28}
B.aDe.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LM("Failed to connect WebSocket"))
else this.b.ako(1006,"error")},
$S:28}
B.aDf.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.Lf(A.bF(x))
else if(typeof x==="object"&&A.cjS(y.m.a(x),"ArrayBuffer"))w.b=new B.GJ(A.Jf(y.R.a(x),0,null))
else throw A.l(A.ar("unexpected message type: "+J.aL(x).k(0)))
v.E(0,w.bg())},
$S:22}
B.aDg.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.ako(d.code,d.reason)},
$S:28}
B.azB.prototype={
$1(d){var x=d.b,w=this.a
new A.d5(x,A.x(x).i("d5<1>")).de(new B.azy(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d5(x,A.x(x).i("d5<1>")).byN(new B.azz(d),new B.azA(w,d))
w.f.dr(0)},
$S:z+10}
B.azy.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Lf
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.GJ
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.H7){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.al(0)}}},
$S:z+11}
B.azz.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ao(B.ccI())
s=A.c6(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.agO(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.agO(new Uint8Array(A.bz(u)))
break $label1$1}t=A.b3("Cannot send "+J.aL(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.LL))throw r}},
$S:18}
B.azA.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zj(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.LL))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azC.prototype={
$1(d){var x,w=d instanceof A.XS?d:new B.aj2(J.m(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.al(0)},
$S:34};(function aliases(){var x=B.HJ.prototype
x.aHq=x.al
x=B.a5B.prototype
x.aLl=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_d.prototype,"gatq","atr",2)
w(v,"gaqD","L7",0)
w(v,"gaqZ","ar_",1)
w(v,"gajm","T4",0)
w(v,"gajl","T3",0)
w(v,"gajj","BS",0)
w(v,"gajk","Io",0)
w(v,"gajo","T5",0)
w(v,"gapH","b8Z",1)
x(v=B.a8p.prototype,"gbdx","bdy",6)
w(v,"gbbB","a8D",1)
w(B.V1.prototype,"ge7","m",0)
w(B.V4.prototype,"gb7G","b7H",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a8,[B.HJ,B.aAZ,B.KN,B.a8J,B.b27,B.a8p,B.acm,B.aXX,B.SR,B.J5,B.aSV,B.UZ,B.V_,B.aYd,B.ahv,B.a_X,B.ahu,B.AD,B.vo,B.LM,B.aj2,B.K3,B.cc2,B.aeW,B.K4,B.K2,B.aY8,B.DU,B.X6,B.V0,B.V2])
v(B.WI,A.h2)
w(A.AP,[B.b3p,B.c6p,B.bh1,B.bh0,B.bgR,B.bgP,B.bgS,B.bgT,B.bgO,B.bgs,B.bgv,B.bgx,B.bgu,B.bgy,B.bgz,B.bgt,B.bgr,B.bgM,B.bgN,B.bgJ,B.bgK,B.bgn,B.bgk,B.bgl,B.bgm,B.bgq,B.bgh,B.bgi,B.bgo,B.bgp,B.bgE,B.bgF,B.bgG,B.bgH,B.b28,B.aEk,B.aSX,B.aSY,B.aYj,B.aYl,B.aM8,B.aM7,B.azA])
w(A.qE,[B.b3q,B.c6q,B.aB0,B.bgQ,B.bgU,B.bgV,B.bgW,B.bgw,B.bgA,B.bgB,B.bgC,B.bgY,B.bgZ,B.bgL,B.bgX,B.bgj,B.bgD,B.bgI,B.c6T,B.b29,B.b2a,B.b2b,B.aEj,B.c7y,B.aTa,B.aTb,B.aT7,B.aT8,B.aT9,B.aSZ,B.aY_,B.aY0,B.aY1,B.aY2,B.aY3,B.aY4,B.aY5,B.aY6,B.aXZ,B.aYb,B.aYa,B.aY9,B.aYc,B.c7G,B.aYi,B.aYe,B.aYf,B.aYg,B.aYh,B.bkG,B.aDd,B.aDe,B.aDf,B.aDg,B.azB,B.azy,B.azz,B.azC])
w(A.a0,[B.wY,B.Ne,B.V3])
w(A.a2,[B.a_d,B.a5B,B.V4])
w(A.PW,[B.bh_,B.bTQ,B.aSW,B.aY7,B.aYk])
w(A.X,[B.alu,B.Z5,B.zy])
v(B.aqv,B.a5B)
v(B.aXY,B.aXX)
v(B.pr,B.SR)
v(B.acU,B.J5)
v(B.SQ,B.aSV)
v(B.aeV,B.UZ)
v(B.aeX,B.V_)
v(B.cc3,B.aYd)
v(B.V1,A.dG)
w(B.ahv,[B.ab0,B.azx])
w(B.vo,[B.Lf,B.GJ,B.H7])
v(B.LL,B.LM)
v(B.avQ,B.HJ)
w(A.anb,[B.yx,B.UY,B.yv,B.og,B.aeY,B.yw])
x(B.a5B,A.eH)})()
A.avr(b.typeUniverse,JSON.parse('{"HJ":{"ey":["1"]},"WI":{"h2":["1","2"],"h2.S":"1","h2.T":"2"},"Ne":{"a0":[],"n":[]},"wY":{"a0":[],"n":[]},"a_d":{"a2":["wY"]},"alu":{"X":[],"n":[]},"Z5":{"X":[],"n":[]},"zy":{"X":[],"n":[]},"aqv":{"a2":["Ne"]},"pr":{"SR":[]},"acU":{"J5":[]},"aeV":{"UZ":[]},"aeX":{"V_":[]},"V1":{"dG":["V2"],"b0":[]},"V3":{"a0":[],"n":[]},"V4":{"a2":["V3"]},"a_X":{"ey":["1"]},"AD":{"ccH":[]},"Lf":{"vo":[]},"GJ":{"vo":[]},"H7":{"vo":[]},"LM":{"bA":[]},"LL":{"bA":[]},"avQ":{"ey":["@"]},"aj2":{"bA":[]}}'))
A.com(b.typeUniverse,JSON.parse('{"HJ":1,"a_X":1,"ahv":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("AD"),L:x("bA"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<at<o,Q>>"),t:x("B<at<o,@>>"),Q:x("B<J5>"),B:x("B<aeW>"),O:x("B<K4>"),o:x("B<X6>"),d:x("B<jP<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<a8?>"),m:x("aE"),M:x("Sx<a8?,a8?>"),l:x("H<aE>"),F:x("H<at<o,@>>"),J:x("H<X6>"),j:x("H<@>"),I:x("H<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("SR"),G:x("J5"),h:x("pr"),R:x("rb"),a:x("bP"),K:x("a8"),W:x("K2"),Y:x("UZ"),e:x("V_"),v:x("DU"),Z:x("ahu<a8?>"),N:x("o"),i:x("rN"),k:x("fP"),D:x("vo"),U:x("ai<o>"),g:x("di<KN>"),n:x("di<~>"),V:x("bl<AD>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_k<aE>"),C:x("qa<aE>"),cF:x("aG<AD>"),c:x("aG<@>"),d4:x("aG<~>"),q:x("FI"),y:x("Q"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("at<o,@>?"),X:x("a8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rw=new A.S(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.afi=new B.a8J(C.c6)
D.aiN=new A.R(8,20,8,20)
D.aov=new A.ee(1,C.b3,C.x2,null)
D.D4=new A.aa(57639,"MaterialIcons",null,!1)
D.arC=new A.aa(58337,"MaterialIcons",null,!1)
D.arD=new A.aa(58341,"MaterialIcons",null,!1)
D.arK=new A.aa(58721,"MaterialIcons",null,!0)
D.arP=new A.aa(58888,"MaterialIcons",null,!1)
D.arQ=new A.aa(59048,"MaterialIcons",null,!1)
D.arR=new A.aa(59049,"MaterialIcons",null,!1)
D.aum=new A.aq(C.oh,null,C.f,null,null)
D.aul=new A.aq(C.oh,28,C.f,null,null)
D.arW=new A.aa(61044,"MaterialIcons",null,!1)
D.auy=new A.aq(D.arW,null,C.f,null,null)
D.Dg=new A.aa(58923,"MaterialIcons",null,!1)
D.auB=new A.aq(D.Dg,null,C.f,null,null)
D.auA=new A.aq(D.Dg,20,C.f,null,null)
D.aJa=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.Gj=A.a(x([]),y.Q)
D.Md=new A.fN("FlutterWebRTC.Method",C.br,null)
D.b5v=new B.og(0,"RTCIceConnectionStateNew")
D.b5w=new B.og(1,"RTCIceConnectionStateChecking")
D.b5x=new B.og(2,"RTCIceConnectionStateCompleted")
D.b5y=new B.og(3,"RTCIceConnectionStateConnected")
D.b5z=new B.og(4,"RTCIceConnectionStateCount")
D.QG=new B.og(5,"RTCIceConnectionStateFailed")
D.b5A=new B.og(6,"RTCIceConnectionStateDisconnected")
D.QH=new B.og(7,"RTCIceConnectionStateClosed")
D.QI=new B.UY(0,"RTCIceGatheringStateNew")
D.b5B=new B.UY(1,"RTCIceGatheringStateGathering")
D.b5C=new B.UY(2,"RTCIceGatheringStateComplete")
D.w9=new B.yv(0,"RTCPeerConnectionStateClosed")
D.QJ=new B.yv(1,"RTCPeerConnectionStateFailed")
D.QK=new B.yv(2,"RTCPeerConnectionStateDisconnected")
D.QL=new B.yv(3,"RTCPeerConnectionStateNew")
D.QM=new B.yv(4,"RTCPeerConnectionStateConnecting")
D.QN=new B.yv(5,"RTCPeerConnectionStateConnected")
D.QO=new B.yw(0,"veryLow")
D.wa=new B.yw(1,"low")
D.QP=new B.yw(2,"medium")
D.QQ=new B.yw(3,"high")
D.b5D=new B.yx(0,"RTCSignalingStateStable")
D.b5E=new B.yx(1,"RTCSignalingStateHaveLocalOffer")
D.b5F=new B.yx(2,"RTCSignalingStateHaveRemoteOffer")
D.b5G=new B.yx(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b5H=new B.yx(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QR=new B.yx(5,"RTCSignalingStateClosed")
D.b5I=new B.V2(0,0,0)
D.wb=new B.aeY(0,"RTCVideoViewObjectFitContain")
D.QS=new B.aeY(1,"RTCVideoViewObjectFitCover")
D.xv=new A.z(!0,C.aO,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bdK=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cdS=null
$.cnh=!1
$.clr=1
$.cTz=A.V(["very-low",D.QO,"low",D.wa,"medium",D.QP,"high",D.QQ],y.N,A.aA("yw"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cXo","ayU",()=>new B.aXY())
x($,"cVr","cf0",()=>C.c.q(A.az(A.az(A.az(A.ceF(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d1z","cw6",()=>A.V([D.QO,"very-low",D.wa,"low",D.QP,"medium",D.QQ,"high"],A.aA("yw"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"uw7ZkZ/o3hW+kURvIpgROxZG8EA=");