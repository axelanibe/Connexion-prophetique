((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G8:function G8(){},Um:function Um(d){this.$ti=d},aYQ:function aYQ(d){this.a=d},aYR:function aYR(d,e){this.a=d
this.b=e},
c5Z(d){var x
B.bO2()
if(d.length===0)return
x=A.bD(new B.bOH(d))
self.window.addEventListener("beforeunload",x)
$.bVc=new B.bOG(x)},
bO2(){var x=$.bVc
if(x!=null)x.$0()
$.bVc=null},
bOH:function bOH(d){this.a=d},
bOG:function bOG(d){this.a=d},
avT(d){var x,w,v=new B.avU(),u=J.K(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a2(u.h(d,"appele_id"))
A.a2(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avS(t,x,w)},
bTQ(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mk(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bI(J.o(u.h(d,"cree_le")))
return new B.J7(s,x,w,v)},
cdK(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a1G
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mk(s,u,t))}return new B.a5l(x)},
c6P(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pg(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anm(w,v)},
csb(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anp(u,A.jt(w)?w:null,v)},
avS:function avS(d,e,f){this.a=d
this.c=e
this.w=f},
avU:function avU(){},
J7:function J7(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5l:function a5l(d){this.a=d},
atk(d){return B.ct5(d)},
ct5(d){var x=0,w=A.i(y.y),v
var $async$atk=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$atk,w)},
bZB(d,e,f,g,h,i,j,k,l,m){return new B.vA(f,m,h,l,i,d,j,k,e,g,null)},
c3j(d,e,f,g,h,i,j,k,l,m,n){return new B.ahv(e,g,f,d,n,k,j,i,h,l,m,null)},
c53(d,e){var x=null
return new A.a_(C.mo,A.k(d.toUpperCase(),x,2,C.Y,x,x,A.bC(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.ak,x,x),x)},
vA:function vA(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xs:function Xs(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=null
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ay=!0
_.ch=null
_.CW=e
_.dy=_.dx=_.db=_.cy=_.cx=null
_.fr=$
_.fx=!1
_.fy=null
_.id=_.go=!1
_.c=_.a=null},
b9W:function b9W(d){this.a=d},
b9V:function b9V(){},
b9I:function b9I(d){this.a=d},
b9J:function b9J(d){this.a=d},
b9H:function b9H(d){this.a=d},
b9K:function b9K(d){this.a=d},
b9L:function b9L(){},
b9M:function b9M(d){this.a=d},
b9G:function b9G(d,e){this.a=d
this.b=e},
b9N:function b9N(){},
b9O:function b9O(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9o:function b9o(d){this.a=d},
b9p:function b9p(d){this.a=d},
b9q:function b9q(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9m:function b9m(d,e){this.a=d
this.b=e},
b9u:function b9u(){},
b9v:function b9v(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9R:function b9R(d){this.a=d},
b9S:function b9S(d){this.a=d},
b9T:function b9T(d){this.a=d},
b9F:function b9F(d){this.a=d},
b9C:function b9C(d,e){this.a=d
this.b=e},
b9D:function b9D(d){this.a=d},
b9E:function b9E(d){this.a=d},
b9P:function b9P(){},
b9h:function b9h(d,e){this.a=d
this.b=e},
b9f:function b9f(d,e){this.a=d
this.b=e},
b9g:function b9g(d,e){this.a=d
this.b=e},
b9k:function b9k(d){this.a=d},
b9e:function b9e(d){this.a=d},
b9c:function b9c(d){this.a=d},
b9d:function b9d(d,e){this.a=d
this.b=e},
b9i:function b9i(){},
b9j:function b9j(){},
b9x:function b9x(d){this.a=d},
b9y:function b9y(d){this.a=d},
b9z:function b9z(d){this.a=d},
b9A:function b9A(d){this.a=d},
b9w:function b9w(d){this.a=d},
b9B:function b9B(d){this.a=d},
b9U:function b9U(d){this.a=d},
ahv:function ahv(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Ww:function Ww(d,e){this.c=d
this.a=e},
xR:function xR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lk:function Lk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
am8:function am8(d,e){var _=this
_.d=$
_.e_$=d
_.bd$=e
_.c=_.a=null},
bCw:function bCw(d,e){this.a=d
this.b=e},
a2h:function a2h(){},
cvR(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.bZ(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,"bytesSent"))
n=l==null?d:C.e.u(l)
l=A.b8(k.h(0,"packetsSent"))
o=l==null?d:C.e.u(l)
u=A.b8(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.b8(k.h(0,"frameWidth"))
v=l==null?d:C.e.u(l)
l=A.b8(k.h(0,"frameHeight"))
w=l==null?d:C.e.u(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
p=l==null?d:C.e.u(l)
r=A.b8(k.h(0,"jitter"))
if(r==null)r=d
i=A.b8(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
q=l==null?d:C.e.u(l)
s=A.b8(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.b8(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.b8(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.u(l)
l=A.b8(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.u(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.N(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c68(d){var x=new B.bP6(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aD(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bP6:function bP6(){},
aXF:function aXF(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXH:function aXH(d){this.a=d},
aXI:function aXI(d){this.a=d},
aXJ:function aXJ(d){this.a=d},
aXG:function aXG(d){this.a=d},
a51:function a51(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
az7:function az7(d){this.a=d},
az8:function az8(d){this.a=d},
c6n(d){var x=y.U,w=A.G(new A.aj(A.a(d.split(" "),y.s),new B.bPz(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bPz:function bPz(){},
a8N:function a8N(){this.a=null},
aSv:function aSv(){},
oi:function oi(d,e){this.e=d
this.b=e},
aNJ:function aNJ(d){this.a=d},
aNK:function aNK(d){this.a=d},
bT4(d){var x=new B.a9j(d)
x.aGf(d)
return x},
a9j:function a9j(d){this.d=d
this.c=null},
aNG:function aNG(d){this.a=d},
aNH:function aNH(d){this.a=d},
aNI:function aNI(d){this.a=d},
QQ:function QQ(){},
aNv:function aNv(){},
aNw:function aNw(){},
aNx:function aNx(d){this.a=d},
aNu:function aNu(d){this.a=d},
cjb(d,e){var x=y.N
x=new B.abp(d,e,A.z(x,y.E),A.z(x,y.z))
x.aGp(d,e)
return x},
abp:function abp(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSx:function aSx(d){this.a=d},
aSy:function aSy(d){this.a=d},
aSz:function aSz(d){this.a=d},
aSA:function aSA(d){this.a=d},
aSB:function aSB(d){this.a=d},
aSC:function aSC(d){this.a=d},
aSD:function aSD(d){this.a=d},
aSE:function aSE(d){this.a=d},
aSw:function aSw(d){this.a=d},
aSF:function aSF(d){this.a=d},
cje(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a1(x).i("d_<1,aq>"))
x=J.cF(x,new B.aSJ(),y.W)
return A.G(x,!0,x.$ti.i("av.E"))},
cjd(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aSI(w))
return w},
cjc(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aSH(w))
return w},
aSJ:function aSJ(){},
aSI:function aSI(d){this.a=d},
aSH:function aSH(d){this.a=d},
abr:function abr(d){this.a=d},
aSK:function aSK(){},
bTE:function bTE(d){this.a=d},
cum(){return C.b.lZ(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bPH())!==-1},
bPH:function bPH(){},
c1h(){var x=A.a([],y.d),w=$.c1i
$.c1i=w+1
return new B.SM(w,x,D.aCI,$.a9())},
SM:function SM(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aSQ:function aSQ(d){this.a=d},
aSM:function aSM(d){this.a=d},
aSN:function aSN(d){this.a=d},
aSO:function aSO(d){this.a=d},
aSP:function aSP(){},
bTF(d,e,f){return new B.SO(d,f,e,null)},
SO:function SO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SP:function SP(){this.c=this.a=null},
aSR:function aSR(){},
aST:function aST(d){this.a=d},
aSS:function aSS(d){this.a=d},
c_f(d,e,f,g){var x,w={}
w.a=d
x=new B.a7v(g.i("a7v<0>"))
x.aFY(e,f,w,g)
return x},
a7v:function a7v(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGO:function aGO(d,e){this.a=d
this.b=e},
aGN:function aGN(d){this.a=d},
Y8:function Y8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bdd:function bdd(){},
adY:function adY(d){this.b=this.a=$
this.$ti=d},
adZ:function adZ(){},
bRO(d,e){return B.ccK(d,e)},
ccK(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bRO=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Yh("ws")&&!d.Yh("wss"))throw A.j(A.fd(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yQ(r,A.hH(null,null,null,!1,y.D))
u=new A.au($.aB,y.cF)
p=new A.b6(u,y.V)
if(J.p(r.readyState,1))p.cX(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hE(new B.K3("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p3(r,"open",!1,y.C).gS(0).bb(0,new B.ay0(p,q),y.H)
t=y.C
s=y.H
new A.p3(r,"error",!1,t).gS(0).bb(0,new B.ay1(p,q),s)
A.hv(r,"message",new B.ay2(q),!1,y.m)
new A.p3(r,"close",!1,t).gS(0).bb(0,new B.ay3(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bRO,w)},
yQ:function yQ(d,e){this.a=d
this.b=e},
ay0:function ay0(d,e){this.a=d
this.b=e},
ay1:function ay1(d,e){this.a=d
this.b=e},
ay2:function ay2(d){this.a=d},
ay3:function ay3(d,e){this.a=d
this.b=e},
bUj(){return new B.K2("Connection Closed")},
ue:function ue(){},
JA:function JA(d){this.a=d},
F6:function F6(d){this.a=d},
Fx:function Fx(d,e){this.a=d
this.b=e},
K3:function K3(d){this.a=d},
K2:function K2(d){this.a=d},
cc8(d){var x=null,w=$.aB,v=new B.adY(y.Z),u=y.X,t=A.hH(x,x,x,!0,u),s=A.hH(x,x,x,!0,u)
v.a=B.c_f(new A.cK(s,A.y(s).i("cK<1>")),new A.LO(t),!0,u)
v.b=B.c_f(new A.cK(t,A.y(t).i("cK<1>")),new A.LO(s),!1,u)
v=new B.aut(new A.b6(new A.au(w,y.d4),y.w),v)
v.aFI(d)
return v},
aut:function aut(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aux:function aux(d){this.a=d},
auu:function auu(d){this.a=d},
auv:function auv(d){this.a=d},
auw:function auw(d,e){this.a=d
this.b=e},
auy:function auy(d){this.a=d},
ari:function ari(d,e){this.b=d
this.a=e},
aft:function aft(d){this.a=d},
ctX(d){switch(d){case"new":return D.aCv
case"checking":return D.aCw
case"connected":return D.aCy
case"completed":return D.aCx
case"failed":return D.Ov
case"disconnected":return D.aCA
case"closed":return D.Ow
case"count":return D.aCz}return D.Ow},
ctY(d){switch(d){case"new":return D.Ox
case"gathering":return D.aCB
case"complete":return D.aCC}return D.Ox},
cw6(d){switch(d){case"stable":return D.aCD
case"have-local-offer":return D.aCE
case"have-local-pranswer":return D.aCG
case"have-remote-offer":return D.aCF
case"have-remote-pranswer":return D.aCH
case"closed":return D.OG}return D.OG},
cvG(d){switch(d){case"new":return D.OA
case"connecting":return D.OB
case"connected":return D.OC
case"closed":return D.uw
case"disconnected":return D.Oz
case"failed":return D.Oy}return D.uw},
c7c(d){if(d==null)return null
return $.cwt.h(0,d)},
x0:function x0(d,e){this.a=d
this.b=e},
SI:function SI(d,e){this.a=d
this.b=e},
wZ:function wZ(d,e){this.a=d
this.b=e},
nb:function nb(d,e){this.a=d
this.b=e},
abs:function abs(d,e){this.a=d
this.b=e},
x_:function x_(d,e){this.a=d
this.b=e},
aSu:function aSu(){},
QR:function QR(){},
Ho:function Ho(){},
aNt:function aNt(){},
In:function In(d,e,f){this.a=d
this.b=e
this.c=f},
SJ:function SJ(){},
bTD:function bTD(){},
abq:function abq(){},
Io:function Io(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Im:function Im(){},
aSG:function aSG(d){this.d=d},
SK:function SK(){},
aSL:function aSL(){},
Cb:function Cb(d,e){this.a=d
this.b=e},
UL:function UL(d,e){this.b=d
this.d=e},
SL:function SL(d,e){this.b=d
this.c=e},
SN:function SN(d,e,f){this.a=d
this.b=e
this.c=f},
bVw(){var x=0,w=A.i(y.H),v
var $async$bVw=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bVw,w)},
bSJ(d){var x=0,w=A.i(y.y)
var $async$bSJ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bSJ,w)},
a9E(d){var x=0,w=A.i(y.H),v
var $async$a9E=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b2u("enableSpeakerphone",A.N(["enable",d],y.N,v),v,v),$async$a9E)
case 2:return A.f(null,w)}})
return A.h($async$a9E,w)},
aPz(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aPz=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mk(y.f.a(A.Ev(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.UP(0,u),$async$aPz)
case 5:case 4:v=A.dl(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aPz,w)},
b2u(d,e,f,g){return B.cmE(d,e,f,g,f.i("0?"))},
cmE(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b2u=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b2t(),$async$b2u)
case 3:v=D.K5.c6(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b2u,w)},
b2t(){var x=0,w=A.i(y.H),v,u
var $async$b2t=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c38?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.K5.c6("initialize",A.N(["options",A.z(v,u)],v,u),!1,y.H),$async$b2t)
case 4:$.c38=!0
case 3:return A.f(null,w)}})
return A.h($async$b2t,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G8.prototype={
E(d,e){this.a.E(0,e)},
dL(d,e){this.a.dL(d,e)},
ar(d){return this.a.ar(0)},
$ied:1}
B.Um.prototype={
hQ(d){var x=A.cr("subscription"),w=A.hH(new B.aYQ(x),null,null,!0,this.$ti.y[1])
x.b=d.i_(new B.aYR(this,w),w.goD(w),w.grn())
return new A.cK(w,A.y(w).i("cK<1>"))}}
B.avS.prototype={}
B.J7.prototype={}
B.a5l.prototype={}
B.vA.prototype={
O(){return new B.Xs(A.b7(y.N),C.R)}}
B.Xs.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXF(B.c1h(),B.c1h())
o.d!==$&&A.aM()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a51(new A.cY(n,n,y.g),new A.cY(n,n,y.n))
o.e!==$&&A.aM()
o.e=v
x.ch=new B.b9W(o)
o.fx=!0
u=new B.a8N()
o.fr!==$&&A.aM()
o.fr=u
t=w.x
if(t!=null){s=$.ju()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.ju()
s=o.r
r=w.e
p=w.d
t.bgT(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Ty()
return}if(x.f)u.t1("assets/audio/tonalite-appel.wav")
o.qU()},
m(){var x=this,w=x.cx
if(w!=null)w.Z(0)
w=x.cy
if(w!=null)w.Z(0)
w=x.db
if(w!=null)w.Z(0)
w=x.dx
if(w!=null)w.Z(0)
w=x.dy
if(w!=null)w.Z(0)
w=x.fr
w===$&&A.c()
w.e4()
if(x.fx)w.hj()
w=$.ju()
if(!(w.r&&w.a===x.r&&!x.y)){B.bO2()
w=x.d
w===$&&A.c()
w.hj()
w=x.e
w===$&&A.c()
w.Lo()}x.a7()},
Ty(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ty=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aX()
s.w=o.gMT()
o=$.ju()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aL(o,0,!1).eK(n)}B.c5Z(s.r)
u=4
s.a.toString
o=$.aX()
x=7
return A.b(o.c_("/messagerie/appels/"+s.r+"/signaux"),$async$Ty)
case 7:r=e
for(o=J.a5(r),n=s.f;o.t();){q=o.gH(o)
p=B.bTQ(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lN(A.v("Appel termin\xe9"))
x=1
break $async$outer}}u=2
x=6
break
case 4:u=3
l=t
x=6
break
case 3:x=2
break
case 6:o=s.c!=null
if(!o||s.y){x=1
break}n=s.d
n===$&&A.c()
n.f=new B.b9I(s)
n.r=new B.b9J(s)
n.w=new B.b9K(s)
s.z=!0
if(o)s.p(new B.b9L())
s.db=A.jP(C.ct,new B.b9M(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bH(n,A.y(n).i("bH<1>")).dd(s.ganU())
o=o.w
s.dy=new A.bH(o,A.y(o).i("bH<1>")).dd(new B.b9N())
s.cx=A.jP(C.ev,new B.b9O(s))
s.wI()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Ty,w)},
aNh(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.di(C.dG,new B.b9l(this))},
qU(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qU=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qU)
case 10:r=a0
j=s.r=B.avT(r).a
x=8
break
case 9:i=$.aX()
x=11
return A.b(i.Dd(j.c),$async$qU)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.ju()
i.bgB(j)
B.c5Z(s.r)
if(s.a.f)i.We()
q=B.avT(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lN(A.v("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aX()
s.w=j.gMT()
f="ice"
s.a.toString
j=$.aX()
p=j.X8()
o=s.HV()
x=12
return A.b(p,$async$qU)
case 12:n=a0
m=B.cdK(n)
x=15
return A.b(o,$async$qU)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b9o(s))
x=16
return A.b(A.it(C.jR,null,y.z),$async$qU)
case 16:if(s.c==null){x=1
break}s.lN(null)
x=1
break
case 14:s.aNh()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vw(A.N(["iceServers",m.a],y.N,y.z),h),$async$qU)
case 17:j.f=new B.b9p(s)
j.r=new B.b9q(s)
j.w=new B.b9r(s)
if(s.c==null){x=1
break}s.p(new B.b9s(s))
i.bny()
s.db=A.jP(C.ct,new B.b9t(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bH(i,A.y(i).i("bH<1>")).dd(s.ganU())
i=j.w
s.dy=new A.bH(i,A.y(i).i("bH<1>")).dd(new B.b9u())
s.a.toString
i=$.aX()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.aX()
j.VG(C.c.tf("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jP(C.ev,new B.b9v(s))
s.wI()
u=2
x=6
break
case 4:u=3
e=t
k=A.af(e)
if(s.c==null){x=1
break}A.nG().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ay7(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eA?k.a:s.aXC(f)
j.C(y.q).f.N(A.a7(null,null,null,null,null,C.h,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lN(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qU,w)},
aXC(d){if(d==="ice")return A.v("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.v("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.v("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HV(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$HV=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a1H(),$async$HV)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.E6(s.a.d==="video"||s.at),$async$HV)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$HV,w)},
a1H(){var x=0,w=A.i(y.y),v,u=this
var $async$a1H=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.atk(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a1H,w)},
wI(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wI=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aX()
x=7
return A.b(p.c_("/messagerie/appels/"+s.r+"/signaux"),$async$wI)
case 7:r=e
for(p=J.a5(r);p.t();){q=p.gH(p)
s.anV(B.bTQ(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$wI,w)},
anV(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IS(d)
break
case"reponse":if(!t.a.f)return
v=B.c6P(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.UO(A.N(["sdp",v.a,"type",v.b],y.N,y.z)).bb(0,new B.b9Q(t),y.a).fF(new B.b9R(t))
break
case"candidat_ice":u=B.csb(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.UH(A.N(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.CI().bb(0,new B.b9S(t),y.a).fF(new B.b9T(t))
break
case"refuse":t.lN(A.v("Appel refus\xe9"))
break
case"annule":t.lN(A.v("Appel annul\xe9"))
break
case"termine":t.lN(A.v("Appel termin\xe9"))
break}},
IS(d){return this.b49(d)},
b49(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IS=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c6P(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.ro(),$async$IS)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9F(s))
$.ju().atN("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.CJ(A.N(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IS)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.T4()
s.a2N("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lN(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$IS,w)},
T4(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$T4=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e4()
u.p(new B.b9C(u,!1))
t=$.ju()
t.bpK()
s=u.Q
t.a9F(u.as,s)
B.bVw()
case 1:return A.f(v,w)}})
return A.h($async$T4,w)},
wC(d,e,f){return this.aOW(d,e,f)},
a2N(d,e){return this.wC(d,e,!0)},
aOW(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wC=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aX()
x=6
return A.b(s.arO(t.r,e,d),$async$wC)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lN(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wC,w)},
II(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$II=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Z(0)
r=s.fr
r===$&&A.c()
r.e4()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aX()
x=9
return A.b(q.LM(r,"termine"),$async$II)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bO2()
$.ju().O1()
r=s.c
if(r!=null)A.U(r,!1).c4()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$II,w)},
alH(){var x=this
if(!x.x||x.y)return
$.ju().bri()
x.p(new B.b9D(x))
$.aQ.aU$.push(new B.b9E(x))},
lN(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Z(0)
x=v.fr
x===$&&A.c()
x.e4()
x=v.r
if(x.length!==0){v.a.toString
w=$.aX()
w.LM(x,"termine").fF(new B.b9P())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.a7(u,u,u,u,u,C.h,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bO2()
$.ju().O1()
x=v.c
if(x!=null)A.U(x,!1).c4()},
Qe(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qe=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0K(u),$async$Qe)
case 2:if(v.c!=null)v.p(new B.b9h(v,u))
$.ju().a9F(v.as,u)
return A.f(null,w)}})
return A.h($async$Qe,w)},
Qd(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qd=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Q7(!v.as),$async$Qd)
case 2:u=$.ju()
t=v.Q
u.a9F(v.as,t)
return A.f(null,w)}})
return A.h($async$Qd,w)},
Q7(d){return this.aI0(d)},
aI0(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Q7=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.Fi(d),$async$Q7)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.nG().$1("Appel : haut-parleur impossible : "+A.ay7(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b9f(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Q7,w)},
Qb(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qb=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0G(u),$async$Qb)
case 2:if(v.c!=null)v.p(new B.b9g(v,u))
$.ju().bnJ(u)
return A.f(null,w)}})
return A.h($async$Qb,w)},
G8(){var x=0,w=A.i(y.H),v=this,u
var $async$G8=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.UY(),$async$G8)
case 2:return A.f(null,w)}})
return A.h($async$G8,w)},
anf(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.ju()
if(w.x){u=A.v(v)
x=C.d.aB(w.CW.a,1e6)
return u+" "+(C.c.bS(C.d.k(C.d.aB(x,60)),2,"0")+":"+C.c.bS(C.d.k(C.d.av(x,60)),2,"0"))}if(w.z)return w.a.f?A.v("\xc7a sonne\u2026"):A.v(v)
return A.v("Connexion\u2026")},
Qf(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Qf=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.v("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.a7(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.JU(),$async$Qf)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.v("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.a7(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b9k(u))
$.ju().atN("video")
u.a2N("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Qf,w)},
FR(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$FR=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Px(),$async$FR)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cA(s)?A.v("Statistiques indisponibles pour cet appel."):B.c68(s)
t=u.c
t.toString
x=4
return A.b(A.c7(null,null,!0,null,new B.b9e(r),t,null,!0,y.H),$async$FR)
case 4:case 1:return A.f(v,w)}})
return A.h($async$FR,w)},
Gb(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Gb=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.C7(),$async$Gb)
case 5:if(u.c!=null)u.p(new B.b9i())
x=1
break
case 4:x=6
return A.b(t.yU(),$async$Gb)
case 6:if(!e){t=u.c
if(t!=null){s=A.v("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.a7(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b9j())
case 1:return A.f(v,w)}})
return A.h($async$Gb,w)},
b_p(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aaH,u,new B.b9x(v),!1,u,u,u,u,u,A.k(A.v("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.c3(x?D.a7T:D.a7P,C.f,u,u)
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9y(v),!1,u,u,u,u,u,A.k(x?A.v("Arr\xeater le partage"):A.v("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aaE,u,new B.b9z(v),!1,u,u,u,u,u,A.k(A.v("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aaw,u,new B.b9A(v),!1,u,u,u,u,u,A.k(A.v("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.f2(D.q4,new B.b9B(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qE(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eg(p,B.bTF(o.e,!1,D.OH),C.q,!1,p,q.gaeK(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aN)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cB(A.P(A.a([new B.Lk(x,v,u,56,p),C.K,B.c53(x,22),C.p,A.k(q.anf(),p,p,p,p,p,D.vV,p,p,p)],y.p),C.m,C.i,C.H),p,p)}o=A.a([A.aaN(0,x),A.fX(p,A.mw(A.a6(12),B.bTF(o.d,!0,D.OH),C.bb),160,p,p,16,16,110),A.fX(p,new A.ax(36,36,A.aU(!1,D.aaG,C.j,p,C.n,p,p,p,p,q.gaeK(),p,A.cR(C.a11,p,p,p,p,C.N,C.d7,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fX(p,new B.Ww(q.galG(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fX(24,B.c3j(q.ay,!0,v,x,q.gaeN(),q.gaeJ(),q.gaeL(),q.gaeM(),q.gakt(),q.galj(),!0),p,p,0,0,p,p))
o=A.eQ(C.bq,o,C.h,C.bl,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fX(p,A.tm(B.bTF(o.e,!1,D.uy),0),1,p,0,p,0,1))
if(q.x)v.push(A.fX(p,new B.Ww(q.galG(),p),p,p,16,p,16,p))
o=B.c53(q.a.e,24)
u=A.k(q.anf(),p,p,p,p,p,D.vV,C.ak,p,p)
t=q.a
s=t.e
t=t.r
t=A.ay(A.cB(new B.Lk(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.P(A.a([C.K,o,C.p,new A.a_(C.mo,u,p),t,B.c3j(q.ay,!1,r,s,q.gaeN(),q.gaeJ(),q.gaeL(),q.gaeM(),q.gakt(),q.galj(),q.x),C.K],x),C.m,C.i,C.l))
v=A.eQ(C.bq,v,C.h,C.bl,p)
o=v}return A.aRL(w,A.dK(p,C.k,A.fM(!0,o,C.N,!0),p,p,p),new B.b9U(q),y.K)}}
B.ahv.prototype={
v(d){var x,w,v=this,u=null,t=A.a6(28),s=A.ay(new B.xR(C.rn,v.e,A.v("Haut-parleur"),v.x,u,u),1),r=v.f?D.a7W:D.a7X,q=A.v("Appel vid\xe9o")
r=A.ay(new B.xR(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7I:D.a7H
w=y.p
q=A.an(A.a([s,r,A.ay(new B.xR(x,q,A.v("Muet"),v.w,u,u),1)],w),C.m,C.i,C.l)
x=A.v("Plus")
return A.ah(u,A.P(A.a([q,C.K,A.an(A.a([A.ay(new B.xR(C.Bl,!1,x,v.r?v.Q:u,u,u),1),A.ay(new B.xR(D.Bd,!1,A.v("Terminer"),v.as,C.es,u),1),D.a64],w),C.m,C.i,C.l)],w),C.m,C.i,C.H),C.j,u,u,new A.as(D.q4,u,u,t,u,u,C.B),u,u,u,C.qP,D.a5K,u,u,u)}}
B.Ww.prototype={
v(d){var x=null
return A.P(A.a([new A.ax(48,48,A.aU(!1,D.aav,C.j,x,C.n,x,x,x,x,this.c,x,A.cR(C.lV,x,x,x,x,C.N,C.d7,x)),x),C.a4,A.k(A.v("R\xe9duire"),x,x,x,x,x,C.Qz,x,x,x)],y.p),C.m,C.i,C.H)}}
B.xR.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lV
if(!r)x=C.f
else x=u.d?C.k:C.f
r=u.f
w=r==null?0.4:1
v=A.cR(s,t,t,t,t,C.N,C.d7,t)
return A.tm(A.P(A.a([new A.ax(72,72,A.aU(!1,A.c3(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aMn,C.ak,t,t)],y.p),C.m,C.i,C.H),w)}}
B.Lk.prototype={
O(){return new B.am8(null,null)}}
B.am8.prototype={
U(){var x,w=this
w.X()
x=A.bW(null,A.cs(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NL(0,!0)
w.d!==$&&A.aM()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cs(0,0,x?1100:2400,0)
w.NL(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aEZ()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mt(v,x,v,t):A.mt(C.t,v,A.k(B.c6n(u.c),v,v,v,v,v,A.bC(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.ax(r,r,A.hU(q,new B.bCw(w,s),u),v)}}
B.a2h.prototype={
m(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.geU())
x.bd$=null
x.a7()},
bH(){this.cA()
this.cr()
this.eV()}}
B.aXF.prototype={
E6(d){return this.bpr(d)},
bpr(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$E6=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jj(0),$async$E6)
case 3:$.atR()
s=y.N
r=A.N(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.N(["facingMode","user","width",A.N(["ideal",640],s,q),"height",A.N(["ideal",480],s,q),"frameRate",A.N(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.QQ().zq(0,A.N(["audio",r,"video",q],s,y.z)),$async$E6)
case 4:p=f
u.b=p
t.szE(0,p)
case 1:return A.f(v,w)}})
return A.h($async$E6,w)},
vw(d,e){return this.bqg(d,e)},
bqg(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vw=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jj(0),$async$vw)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.E6(e),$async$vw)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atR().a7B(d,A.z(y.N,y.z)),$async$vw)
case 6:t=v.a=g
s=u.F7(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.UE(0,p,u),$async$vw)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.Bc(),$async$vw)
case 11:t.e=new B.aXH(v)
t.Q=new B.aXI(v)
t.d=new B.aXJ(v)
return A.f(null,w)}})
return A.h($async$vw,w)},
aN5(d){var x,w,v,u=this
u.c=d
x=d.qE(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szE(0,d)
u.G3()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szE(0,d)
v=u.r
if(v!=null)v.$0()}}},
G3(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$G3=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OG(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aPz(n,s),$async$G3)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.nG().$1("Appel : volume distant impossible : "+A.ay7(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$G3,w)},
Bc(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bc=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.N(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cje(o)
m=B.cjd(o)
B.cjc(o)
r=new B.aSG(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.Fm(r),$async$Bc)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Bc,w)},
CI(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CI=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.VS(0),$async$CI)
case 3:t=e
x=4
return A.b(s.Fk(0,t),$async$CI)
case 4:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CI,w)},
CJ(d){return this.bg1(d)},
bg1(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CJ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Fn(0,new B.Cb(d.h(0,"sdp"),d.h(0,"type"))),$async$CJ)
case 3:x=4
return A.b(s.VP(0),$async$CJ)
case 4:t=f
x=5
return A.b(s.Fk(0,t),$async$CJ)
case 5:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CJ,w)},
UO(d){return this.bbL(d)},
bbL(d){var x=0,w=A.i(y.H),v=this,u
var $async$UO=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.Fn(0,new B.Cb(d.h(0,"sdp"),d.h(0,"type"))),$async$UO)
case 2:return A.f(null,w)}})
return A.h($async$UO,w)},
UH(d){return this.bbq(d)},
bbq(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$UH=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Uy(new B.In(A.a2(d.h(0,"candidate")),A.a2(d.h(0,"sdpMid")),A.dN(d.h(0,"sdpMLineIndex")))),$async$UH)
case 3:case 1:return A.f(v,w)}})
return A.h($async$UH,w)},
a0K(d){return this.azg(d)},
azg(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a0K=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OG(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].sl6(0,t)
return A.f(null,w)}})
return A.h($async$a0K,w)},
Fi(d){return this.az5(d)},
az5(d){var x=0,w=A.i(y.H),v=this
var $async$Fi=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9E(d),$async$Fi)
case 2:v.CW=d
x=3
return A.b(v.G3(),$async$Fi)
case 3:return A.f(null,w)}})
return A.h($async$Fi,w)},
a0G(d){return this.ayY(d)},
ayY(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a0G=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qE(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].sl6(0,d)
return A.f(null,w)}})
return A.h($async$a0G,w)},
UY(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$UY=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qE(0)
if(s==null)s=D.Eo
if(s.length===0){x=1
break}x=3
return A.b(B.bSJ(C.b.gS(s)),$async$UY)
case 3:case 1:return A.f(v,w)}})
return A.h($async$UY,w)},
ro(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ro=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qE(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atR()
m=y.N
l=y.S
x=7
return A.b(new B.QQ().zq(0,A.N(["audio",!1,"video",A.N(["facingMode","user","width",A.N(["ideal",640],m,l),"height",A.N(["ideal",480],m,l),"frameRate",A.N(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ro)
case 7:r=a2
q=J.bXy(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.h4(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dl(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cN(m,y.H),$async$ro)
case 8:s.d.szE(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cbk(e,p,m),$async$ro)
case 9:o=a2
s.as=o
x=10
return A.b(s.Bc(),$async$ro)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bXx(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3o(n)
if(!i.b(g)){f=new A.au($.aB,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$ro)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.H)(m),++h
x=11
break
case 13:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$ro,w)},
JU(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$JU=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.ro(),$async$JU)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.CI(),$async$JU)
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
case 7:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$JU,w)},
yU(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yU=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bN()===C.aF){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atR()
x=7
return A.b(new B.QQ().EW(A.N(["video",!0,"audio",!1],y.N,y.z)),$async$yU)
case 7:q=a3
p=J.bXy(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.h4(p)
l=s.b
k=l==null?null:l.qE(0)
n=k==null?D.Eo:k
s.ax=J.aw(n)!==0?J.h4(n):null
x=8
return A.b(r.a_c(o),$async$yU)
case 8:s.at=q
s.ay=!0
s.d.szE(0,q)
x=9
return A.b(s.Bc(),$async$yU)
case 9:o.c=new B.aXG(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bXx(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3o(m)
if(!g.b(e)){d=new A.au($.aB,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yU)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.H)(l),++f
x=10
break
case 12:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$yU,w)},
C7(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$C7=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.a_c(q),$async$C7)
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
o=o==null?null:o.F7(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3o(p)
if(!k.b(i)){h=new A.au($.aB,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$C7)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.H)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szE(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$C7,w)},
Px(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Px=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.b(J.cbI(o),$async$Px)
case 7:r=e
q=B.cvR(r,s.Q)
s.Q=q
A.nG().$1("Appel : statistiques : "+B.c68(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aB
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Px,w)},
hj(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hj=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.F7(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3o(r)
if(!m.b(k)){j=new A.au($.aB,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hj)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.b(B.a9E(!1),$async$hj)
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
p=p==null?null:p.ar(0)
x=20
return A.b(y.x.b(p)?p:A.cN(p,y.H),$async$hj)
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
p=p==null?null:p.F7(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3o(q)
if(!m.b(k)){j=new A.au($.aB,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hj)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.H)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.b(s.d.m(),$async$hj)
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
return A.b(s.e.m(),$async$hj)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$hj,w)}}
B.a51.prototype={
gbe8(){return this.b!=null&&!this.e},
VG(d,e){return this.be9(d,e)},
be9(d,e){var x=0,w=A.i(y.H),v=this
var $async$VG=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.G1(),$async$VG)
case 2:return A.f(null,w)}})
return A.h($async$VG,w)},
G1(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$G1=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cc8(B.bRO(A.c9(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$G1)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkg().a.E(0,C.a1.f9(A.N(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cK(o,A.y(o).i("cK<1>")).bg(s.gb3m(),!0,s.gb1I(),new B.az7(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4D()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$G1,w)},
b3n(d){var x,w,v,u
try{x=C.a1.d2(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bTQ(w))}catch(u){}},
a4D(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.alG[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.di(A.cs(0,0,0,x),new B.az8(w))},
Lo(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Lo=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$Lo)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkg().ar(0)
x=7
return A.b(y._.b(s)?s:A.cN(s,y.z),$async$Lo)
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
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Lo,w)}}
B.a8N.prototype={
t1(d){return this.bmG(d)},
bmG(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$t1=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.N6():r).aQ(0),$async$t1)
case 6:x=7
return A.b(t.a.acj(d),$async$t1)
case 7:x=8
return A.b(t.a.iL(C.JP),$async$t1)
case 8:x=9
return A.b(t.a.i4(1),$async$t1)
case 9:x=10
return A.b(t.a.e1(0),$async$t1)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.af(p)
A.nG().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$t1,w)},
e4(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e4=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$e4)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$e4,w)},
hj(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hj=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$hj)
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
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$hj,w)}}
B.aSv.prototype={
a7B(d,e){return this.bfE(d,e)},
bfE(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a7B=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.N(["mandatory",A.z(r,r),"optional",A.a([A.N(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iw(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bE(t)))
t=J.o(s)
v=B.cjb(C.dm.goM().bo(new A.eU(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a7B,w)}}
B.oi.prototype={
OG(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a1(w).i("d_<1,aq>"))
J.fx(w,new B.aNJ(x))
return x},
qE(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a1(w).i("d_<1,aq>"))
J.fx(w,new B.aNK(x))
return x},
F7(d){var x=A.G(this.OG(0),!0,y.G)
C.b.B(x,this.qE(0))
return x}}
B.a9j.prototype={
aGf(d){var x=this,w=x.d
w.addEventListener("ended",A.bD(new B.aNG(x)))
w.addEventListener("mute",A.bD(new B.aNH(x)))
w.addEventListener("unmute",A.bD(new B.aNI(x)))},
sl6(d,e){this.d.enabled=e},
UP(d,e){return this.bbO(0,e)},
bbO(d,e){var x=0,w=A.i(y.H),v=this
var $async$UP=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dj(v.d.applyConstraints(y.m.a(A.bE(e))),y.X),$async$UP)
case 2:return A.f(null,w)}})
return A.h($async$UP,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.QQ.prototype={
zq(d,e){return this.ay8(0,e)},
ay8(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zq=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cum())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ik(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aNv())
e.cb(0,"audio",new B.aNw())}catch(a0){A.ph("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fK(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fx(s,new B.aNx(r))
J.ik(e.h(0,"audio"),"optional")
J.nI(e.h(0,"audio"),r)}}catch(a0){q=A.af(a0)
p=A.bb(a0)
A.ph("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bE(e)
x=10
return A.b(A.dj(o.getUserMedia(h.a(n)),h),$async$zq)
case 10:m=a2
v=new B.oi(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dj(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zq)
case 11:l=a2
v=new B.oi(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zq,w)},
EW(d){return this.axv(d)},
axv(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EW=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bE(d)
n=y.m
x=10
return A.b(A.dj(s.getDisplayMedia(n.a(r)),n),$async$EW)
case 10:q=f
v=new B.oi(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bE(A.N(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dj(n.getUserMedia({video:m,audio:l}),y.m),$async$EW)
case 11:p=f
v=new B.oi(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.af(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$EW,w)}}
B.abp.prototype={
aGp(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bD(new B.aSx(x)))
w.addEventListener("icecandidate",A.bD(new B.aSy(x)))
w.addEventListener("iceconnectionstatechange",A.bD(new B.aSz(x)))
w.onicegatheringstatechange=A.bD(new B.aSA(x))
w.addEventListener("signalingstatechange",A.bD(new B.aSB(x)))
if(!$.bWi())w.addEventListener("connectionstatechange",A.bD(new B.aSC(x)))
w.addEventListener("negotiationneeded",A.bD(new B.aSD(x)))
w.addEventListener("track",A.bD(new B.aSE(x)))},
VS(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VS=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dj(s.createOffer(y.m.a(A.bE(A.z(y.N,y.z)))),y.A),$async$VS)
case 3:t=f
v=new B.Cb(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VS,w)},
VP(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dj(s.createAnswer(y.m.a(A.bE(A.z(y.N,y.z)))),y.A),$async$VP)
case 3:t=f
v=new B.Cb(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VP,w)},
Fk(d,e){return this.aza(0,e)},
aza(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fk=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dj(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fk)
case 2:return A.f(null,w)}})
return A.h($async$Fk,w)},
Fn(d,e){return this.azr(0,e)},
azr(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fn=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dj(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fn)
case 2:return A.f(null,w)}})
return A.h($async$Fn,w)},
Uy(d){return this.baZ(d)},
baZ(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Uy=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dj(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Uy)
case 2:return A.f(null,w)}})
return A.h($async$Uy,w)},
OT(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$OT=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dj(r.getStats(),y.m),$async$OT)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2C(new B.aSF(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$OT,w)},
ar(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$ar=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dl(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$ar,w)},
UE(d,e,f){return this.bbl(0,e,f)},
bbl(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$UE=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abr(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UE,w)}}
B.abr.prototype={
a_c(d){return this.brM(d)},
brM(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_c=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$a_c,w)},
Fm(d){return this.azi(d)},
azi(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fm=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a1(o).i("ae<1,al<m,@>>")
n=A.bE(A.G(new A.ae(o,new B.aSK(),n),!0,n.i("av.E")))
o=n==null?A.bE([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dj(p.setParameters(r),y.X),$async$Fm)
case 7:x=8
return A.b(A.dl(!0,y.y),$async$Fm)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.af(l)
if(y.L.b(p)){q=p
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fm,w)}}
B.bTE.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.SM.prototype={
sau_(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Dq()
if(x!=null)x.style.objectFit=e},
ao2(){var x=this,w=x.Dq(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqU(u,x.z!=null,0,t))},
szE(d,e){var x,w,v,u,t=this
if(e==null){x=t.Dq()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qE(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a1(x).i("d_<1,aq>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OG(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a1(x).i("d_<1,aq>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aOR()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Dq()
if(u!=null){u.srcObject=t.x
x=t.Dq()
x.toString
t.aes(x)}t.sl(0,t.a.beD(t.z!=null))},
aOR(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Dq(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.Dq()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eC()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jj(d){var x=0,w=A.i(y.H),v=this
var $async$jj=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.Mu()
$.r7().vB("RTCVideoRenderer-"+v.Q,new B.aSQ(v),!0)
return A.f(null,w)}})
return A.h($async$jj,w)},
aes(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SO.prototype={
O(){return new B.SP()}}
B.SP.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a9(0,v.gaZb())
x=v.a
w=x.c
w.as=x.e
w.sau_(0,x.d===D.uy?"contain":"cover")},
aZc(){if(this.c!=null)this.p(new B.aSR())},
m(){if(this.c!=null)this.a7()},
aY(d){var x,w
this.ba(d)
A.di(A.cs(0,0,10,0),new B.aST(this))
x=this.a
w=x.c
w.sau_(0,x.d===D.uy?"contain":"cover")},
v(d){return new A.mS(new B.aSS(this),null)}}
B.a7v.prototype={
aFY(d,e,f,g){var x=this,w=$.aB
x.a!==$&&A.aM()
x.a=new B.Y8(d,x,new A.b6(new A.au(w,y.c),y.u),e)
if(f.a.giF())f.a=new B.Um(g.i("@<0>").aR(g).i("Um<1,2>")).hQ(f.a)
w=A.hH(null,new B.aGO(f,x),null,!0,g)
x.b!==$&&A.aM()
x.b=w},
akk(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.ar(0)}}
B.Y8.prototype={
E(d,e){if(this.e)throw A.j(A.ad("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dL(d,e){if(this.e)throw A.j(A.ad("Cannot add event after closing."))
if(this.d)return
this.aRu(d,e)},
fW(d){return this.dL(d,null)},
aRu(d,e){var x=this
if(x.w){x.a.a.dL(d,e)
return}x.c.jL(d,e)
x.akl()
x.b.akk()
x.a.a.ar(0).fF(new B.bdd())},
ar(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akk()
x.c.cX(0,x.a.a.ar(0))}return x.c.a},
akl(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dc(0)
return},
$ied:1}
B.adY.prototype={}
B.adZ.prototype={}
B.yQ.prototype={
afG(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fx(d,e))
x.ar(0)},
aci(d){var x
if((this.b.b&4)!==0)throw A.j(B.bUj())
x=A.bE(d)
x.toString
this.a.send(x)},
xQ(d,e,f){return this.bdN(0,e,f)},
bdN(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xQ=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bUj())
u.ar(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xQ,w)},
$ibUi:1}
B.ue.prototype={}
B.JA.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.JA&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.F6.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F6&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fY(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fx.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fx&&e.a===this.a&&e.b===this.b},
gD(d){return A.fY([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.K3.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibA:1}
B.K2.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aut.prototype={
gkg(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aI()
v=w.w=new B.ari(w,x)}return v},
aFI(d){d.iq(0,new B.aux(this),new B.auy(this),y.a)}}
B.ari.prototype={
ar(d){var x=this.b
x.e=x.d=null
return this.aBf(0)}}
B.aft.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.x0.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SI.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wZ.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nb.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abs.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.x_.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSu.prototype={}
B.QR.prototype={}
B.Ho.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNt.prototype={}
B.In.prototype={}
B.SJ.prototype={}
B.bTD.prototype={}
B.abq.prototype={}
B.Io.prototype={}
B.Im.prototype={}
B.aSG.prototype={}
B.SK.prototype={}
B.aSL.prototype={}
B.Cb.prototype={}
B.UL.prototype={}
B.SL.prototype={}
B.SN.prototype={
aqU(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SN(x,w,v)},
beD(d){return this.aqU(null,d,null,null)},
k(d){var x=this
return A.Z(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["am<~>()","~()","~(J7)","bo(In)","bo(SL)","bo(nb)","~(@)","oi(@)","Im(aq)","al<m,@>(Io)","bo(bUi)","~(ue)"])
B.aYQ.prototype={
$0(){return J.cbn(this.a.bc())},
$S:1}
B.aYR.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.bb(v)
this.b.dL(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bOH.prototype={
$1(d){var x,w,v,u=$.aX().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a1.f9(A.N(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:16}
B.bOG.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avU.prototype={
$1(d){if(d==null)return null
return A.bI(J.o(d))},
$S:151}
B.b9W.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9V())},
$S:0}
B.b9V.prototype={
$0(){},
$S:0}
B.b9I.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:132}
B.b9J.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9H(x))},
$S:0}
B.b9H.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9K.prototype={
$0(){this.a.lN(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9L.prototype={
$0(){},
$S:0}
B.b9M.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9G(x,w))},
$S:41}
B.b9G.prototype={
$0(){return this.a.CW=new A.aL(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9N.prototype={
$1(d){},
$S:212}
B.b9O.prototype={
$1(d){this.a.wI()},
$S:41}
B.b9l.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wC("annule",C.aB,!1)
x.lN(A.v("Pas de r\xe9ponse"))}},
$S:0}
B.b9o.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.v("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.v("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b9p.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:132}
B.b9q.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9n(x))},
$S:0}
B.b9n.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9r.prototype={
$0(){this.a.lN(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9s.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b9t.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9m(x,w))},
$S:41}
B.b9m.prototype={
$0(){return this.a.CW=new A.aL(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9u.prototype={
$1(d){},
$S:212}
B.b9v.prototype={
$1(d){this.a.wI()},
$S:41}
B.b9Q.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.T4()},
$S:33}
B.b9R.prototype={
$1(d){this.a.lN(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9S.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2N("offre",d)},
$S:1092}
B.b9T.prototype={
$1(d){this.a.lN(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9F.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9C.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aL(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b9D.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9E.prototype={
$1(d){var x=this.a.c
if(x!=null)A.U(x,!1).c4()},
$S:5}
B.b9P.prototype={
$1(d){return A.z(y.N,y.z)},
$S:200}
B.b9h.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b9f.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b9g.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b9k.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9e.prototype={
$1(d){var x=null,w=A.k(A.v("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.eb(A.k(v,x,x,x,x,x,C.d2,x,x,x),x,C.q,x,x,C.x)
return A.cb(A.a([A.aZ(!1,A.k(A.v("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b9c(d),x,x),A.aZ(!1,A.k(A.v("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b9d(v,d),x,x)],y.p),D.q4,u,x,w)},
$S:7}
B.b9c.prototype={
$0(){return A.U(this.a,!1).c4()},
$S:0}
B.b9d.prototype={
$0(){var x,w,v=null
A.z0(new A.rq(this.a))
x=this.b
A.U(x,!1).c4()
w=A.v("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.a7(v,v,v,v,v,C.h,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b9i.prototype={
$0(){},
$S:0}
B.b9j.prototype={
$0(){},
$S:0}
B.b9x.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.G8()},
$S:0}
B.b9y.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.Gb()},
$S:0}
B.b9z.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.FR()},
$S:0}
B.b9A.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).YF().bb(0,new B.b9w(x),y.H)},
$S:0}
B.b9w.prototype={
$1(d){return this.a.alH()},
$S:11}
B.b9B.prototype={
$1(d){return A.fM(!0,A.P(this.a,C.m,C.i,C.H),C.N,!0)},
$S:260}
B.b9U.prototype={
$2(d,e){if(!d)this.a.II()},
$S:367}
B.bCw.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c2G(A.ah(u,u,C.j,u,u,new A.as(u,u,A.d4(C.t.bG(t*(1-s)),3),u,u,u,C.bx),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.j,u,u,new A.as(u,u,A.d4(C.t,2),u,u,u,C.bx),u,w,u,u,u,u,u,w)
e.toString
return A.eQ(C.U,A.a([s,w,e],y.p),C.h,C.bl,u)},
$S:1093}
B.bP6.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1094}
B.aXH.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.N(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXI.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aN5(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXJ.prototype={
$1(d){var x
if(d===D.Ov){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXG.prototype={
$0(){var x=this.a
if(x.ay){x.C7()
x=x.ch
if(x!=null)x.$0()}},
$S:21}
B.az7.prototype={
$1(d){return this.a.a4D()},
$S:19}
B.az8.prototype={
$0(){var x=this.a
if(!x.e)x.G1()},
$S:0}
B.bPz.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNJ.prototype={
$1(d){return this.a.push(B.bT4(d))},
$S:19}
B.aNK.prototype={
$1(d){return this.a.push(B.bT4(d))},
$S:19}
B.aNG.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aNH.prototype={
$1(d){},
$S:22}
B.aNI.prototype={
$1(d){},
$S:22}
B.aNv.prototype={
$0(){return!1},
$S:50}
B.aNw.prototype={
$0(){return!1},
$S:50}
B.aNx.prototype={
$1(d){J.fx(d,new B.aNu(this.a))},
$S:132}
B.aNu.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aSx.prototype={
$1(d){},
$S:22}
B.aSy.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.In(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aSz.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.ctX(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bWi())switch(w.cx.a){case 0:w.cy=D.OA
break
case 1:w.cy=D.OB
break
case 3:w.cy=D.OC
break
case 5:w.cy=D.Oy
break
case 6:w.cy=D.Oz
break
case 7:w.cy=D.uw
break
default:break}},
$S:30}
B.aSA.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.ctY(w.iceGatheringState)},
$S:30}
B.aSB.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cw6(w.signalingState)},
$S:30}
B.aSC.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cvG(w.connectionState)},
$S:30}
B.aSD.prototype={
$1(d){},
$S:30}
B.aSE.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bT4(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a1(w).i("d_<1,aq>"))
v=J.cF(w,new B.aSw(v),y.h)
u.$1(new B.SL(A.G(v,!0,v.$ti.i("av.E")),x))}},
$S:22}
B.aSw.prototype={
$1(d){return new B.oi(d,this.a.as)},
$S:z+7}
B.aSF.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ev(d)),u=A.z(y.N,y.z)
for(x=v.gea(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.UL(d.type,u))},
$S:1095}
B.aSJ.prototype={
$1(d){var x="id",w=y.f.a(A.Ev(d)),v=J.d6(w)
if(v.ai(w,x))v.j(w,x,C.e.u(A.iI(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Im()},
$S:z+8}
B.aSI.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ev(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.ba(j)
x=d.maxFramerate
x=x==null?o:A.ba(x)
w=d.minBitrate
w=w==null?o:A.ba(w)
v=d.numTemporalLayers
v=v==null?o:A.ba(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.ba(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.N(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c7c(p.h(0,"priority"))
l=k==null?D.ux:k
this.a.push(new B.Io(q,r,s,u,t,v,w,x,j,l,B.c7c(p.h(0,"networkPriority"))))},
$S:19}
B.aSH.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.ba(v)
u=d.parameters
u=u==null?s:A.Ev(u)
t=y.z
t=A.N(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abq())},
$S:19}
B.aSK.prototype={
$1(d){var x,w,v=A.z(y.N,y.z)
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
x=$.cbb()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bPH.prototype={
$1(d){return J.jv(self.window.navigator.userAgent,A.bO(d,!1,!1))},
$S:12}
B.aSQ.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.ad(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aes(t)
v=y.bU.c
w.push(A.hv(t,"canplay",new B.aSM(x),!1,v))
w.push(A.hv(t,"resize",new B.aSN(x),!1,v))
w.push(A.hv(t,"error",new B.aSO(t),!1,v))
w.push(A.hv(t,"ended",new B.aSP(),!1,v))
return t},
$S:147}
B.aSM.prototype={
$1(d){this.a.ao2()},
$S:19}
B.aSN.prototype={
$1(d){this.a.ao2()},
$S:19}
B.aSO.prototype={
$1(d){var x,w,v=this.a.error
A.ph("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.JT.h(0,A.ak(v,"code"))
x.toString
w=!J.p(A.ak(v,"message"),"")?A.ak(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.n4(x,C.JS.h(0,A.ak(v,"code")),w,null))},
$S:16}
B.aSP.prototype={
$1(d){},
$S:19}
B.aSR.prototype={
$0(){},
$S:0}
B.aST.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSS.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHC("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cB(A.ah(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1096}
B.aGO.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.i_(w.gl0(w),new B.aGN(v),w.grn())},
$S:0}
B.aGN.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.akl()
x=x.b
x===$&&A.c()
x.ar(0)},
$S:0}
B.bdd.prototype={
$1(d){},
$S:18}
B.ay0.prototype={
$1(d){this.a.cX(0,this.b)},
$S:22}
B.ay1.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hE(new B.K3("Failed to connect WebSocket"))
else this.b.afG(1006,"error")},
$S:22}
B.ay2.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cr("data")
if(typeof x==="string")w.b=new B.JA(A.bh(x))
else if(typeof x==="object"&&A.c_O(y.m.a(x),"ArrayBuffer"))w.b=new B.F6(A.Hy(y.R.a(x),0,null))
else throw A.j(A.ad("unexpected message type: "+J.az(x).k(0)))
v.E(0,w.bc())},
$S:16}
B.ay3.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cX(0,this.b)
this.b.afG(d.code,d.reason)},
$S:22}
B.aux.prototype={
$1(d){var x=d.b,w=this.a
new A.cK(x,A.y(x).i("cK<1>")).dd(new B.auu(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cK(x,A.y(x).i("cK<1>")).bn_(new B.auv(d),new B.auw(w,d))
w.f.dc(0)},
$S:z+10}
B.auu.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JA
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,w)
break $label0$0}x=d instanceof B.F6
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,v)
break $label0$0}if(d instanceof B.Fx){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.ar(0)}}},
$S:z+11}
B.auv.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.at(B.bUj())
s=A.bE(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aci(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aci(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aW("Cannot send "+J.az(d).k(0))
throw A.j(t)}}catch(r){if(!(A.af(r) instanceof B.K2))throw r}},
$S:14}
B.auw.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xQ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.af(q) instanceof B.K2))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auy.prototype={
$1(d){var x,w=d instanceof A.Vr?d:new B.aft(J.o(d)),v=this.a
v.f.hE(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.fW(w)
v=v.a
v===$&&A.c()
v.ar(0)},
$S:30};(function aliases(){var x=B.G8.prototype
x.aBf=x.ar
x=B.a2h.prototype
x.aEZ=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xs.prototype,"ganU","anV",2)
w(v,"galj","II",0)
w(v,"galG","alH",1)
w(v,"gaeM","Qe",0)
w(v,"gaeL","Qd",0)
w(v,"gaeJ","Qb",0)
w(v,"gaeK","G8",0)
w(v,"gaeN","Qf",0)
w(v,"gakt","b_p",1)
x(v=B.a51.prototype,"gb3m","b3n",6)
w(v,"gb1I","a4D",1)
w(B.SM.prototype,"gdZ","m",0)
w(B.SP.prototype,"gaZb","aZc",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.W,[B.G8,B.avS,B.J7,B.a5l,B.aXF,B.a51,B.a8N,B.aSu,B.QR,B.Ho,B.aNt,B.SJ,B.SK,B.aSL,B.adZ,B.Y8,B.adY,B.yQ,B.ue,B.K3,B.aft,B.In,B.bTD,B.abq,B.Io,B.Im,B.aSG,B.Cb,B.UL,B.SL,B.SN])
v(B.Um,A.fB)
w(A.z1,[B.aYQ,B.bOG,B.b9W,B.b9V,B.b9J,B.b9H,B.b9K,B.b9L,B.b9G,B.b9l,B.b9o,B.b9q,B.b9n,B.b9r,B.b9s,B.b9m,B.b9F,B.b9C,B.b9D,B.b9h,B.b9f,B.b9g,B.b9k,B.b9c,B.b9d,B.b9i,B.b9j,B.b9x,B.b9y,B.b9z,B.b9A,B.aXG,B.az8,B.aNv,B.aNw,B.aSR,B.aST,B.aGO,B.aGN,B.auw])
w(A.pz,[B.aYR,B.bOH,B.avU,B.b9I,B.b9M,B.b9N,B.b9O,B.b9p,B.b9t,B.b9u,B.b9v,B.b9Q,B.b9R,B.b9S,B.b9T,B.b9E,B.b9P,B.b9e,B.b9w,B.b9B,B.bP6,B.aXH,B.aXI,B.aXJ,B.az7,B.bPz,B.aNJ,B.aNK,B.aNG,B.aNH,B.aNI,B.aNx,B.aSx,B.aSy,B.aSz,B.aSA,B.aSB,B.aSC,B.aSD,B.aSE,B.aSw,B.aSJ,B.aSI,B.aSH,B.aSK,B.bPH,B.aSQ,B.aSM,B.aSN,B.aSO,B.aSP,B.bdd,B.ay0,B.ay1,B.ay2,B.ay3,B.aux,B.auu,B.auv,B.auy])
w(A.O,[B.vA,B.Lk,B.SO])
w(A.T,[B.Xs,B.a2h,B.SP])
w(A.NZ,[B.b9U,B.bCw,B.aNu,B.aSF,B.aSS])
w(A.a3,[B.ahv,B.Ww,B.xR])
v(B.am8,B.a2h)
v(B.aSv,B.aSu)
v(B.oi,B.QR)
v(B.a9j,B.Ho)
v(B.QQ,B.aNt)
v(B.abp,B.SJ)
v(B.abr,B.SK)
v(B.bTE,B.aSL)
v(B.SM,A.dv)
w(B.adZ,[B.a7v,B.aut])
w(B.ue,[B.JA,B.F6,B.Fx])
v(B.K2,B.K3)
v(B.ari,B.G8)
w(A.aj6,[B.x0,B.SI,B.wZ,B.nb,B.abs,B.x_])
x(B.a2h,A.eP)})()
A.aqV(b.typeUniverse,JSON.parse('{"G8":{"ed":["1"]},"Um":{"fB":["1","2"],"fB.S":"1","fB.T":"2"},"Lk":{"O":[],"l":[]},"vA":{"O":[],"l":[]},"Xs":{"T":["vA"]},"ahv":{"a3":[],"l":[]},"Ww":{"a3":[],"l":[]},"xR":{"a3":[],"l":[]},"am8":{"T":["Lk"]},"oi":{"QR":[]},"a9j":{"Ho":[]},"abp":{"SJ":[]},"abr":{"SK":[]},"SM":{"dv":["SN"],"aS":[]},"SO":{"O":[],"l":[]},"SP":{"T":["SO"]},"Y8":{"ed":["1"]},"yQ":{"bUi":[]},"JA":{"ue":[]},"F6":{"ue":[]},"Fx":{"ue":[]},"K3":{"bA":[]},"K2":{"bA":[]},"ari":{"ed":["@"]},"aft":{"bA":[]}}'))
A.c3X(b.typeUniverse,JSON.parse('{"G8":1,"Y8":1,"adZ":1}'))
var y=(function rtii(){var x=A.ap
return{b:x("yQ"),L:x("bA"),_:x("am<@>"),x:x("am<~>"),T:x("C<al<m,J>>"),t:x("C<al<m,@>>"),Q:x("C<Ho>"),B:x("C<abq>"),O:x("C<Io>"),o:x("C<UL>"),d:x("C<jk<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<W?>"),m:x("aq"),M:x("Qy<W?,W?>"),l:x("E<aq>"),F:x("E<al<m,@>>"),J:x("E<UL>"),j:x("E<@>"),I:x("E<u>"),P:x("al<m,@>"),f:x("al<@,@>"),E:x("QR"),G:x("Ho"),h:x("oi"),R:x("q6"),a:x("bo"),K:x("W"),W:x("Im"),Y:x("SJ"),e:x("SK"),v:x("Cb"),Z:x("adY<W?>"),N:x("m"),i:x("qG"),k:x("fw"),D:x("ue"),U:x("aj<m>"),g:x("cY<J7>"),n:x("cY<~>"),V:x("b6<yQ>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("Xz<aq>"),C:x("p3<aq>"),cF:x("au<yQ>"),c:x("au<@>"),d4:x("au<~>"),q:x("E6"),y:x("J"),z:x("@"),S:x("u"),A:x("aq?"),cO:x("al<m,@>?"),X:x("W?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.q4=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a1G=new B.a5l(C.bR)
D.a5K=new A.X(8,20,8,20)
D.a64=new A.ex(1,C.b3,C.vm,null)
D.Bd=new A.a4(57639,"MaterialIcons",null,!1)
D.a7H=new A.a4(58337,"MaterialIcons",null,!1)
D.a7I=new A.a4(58341,"MaterialIcons",null,!1)
D.a7P=new A.a4(58721,"MaterialIcons",null,!0)
D.a7T=new A.a4(58888,"MaterialIcons",null,!1)
D.a7W=new A.a4(59048,"MaterialIcons",null,!1)
D.a7X=new A.a4(59049,"MaterialIcons",null,!1)
D.aaw=new A.aa(C.rl,null,C.f,null,null)
D.aav=new A.aa(C.rl,28,C.f,null,null)
D.a8_=new A.a4(61044,"MaterialIcons",null,!1)
D.aaE=new A.aa(D.a8_,null,C.f,null,null)
D.Bt=new A.a4(58923,"MaterialIcons",null,!1)
D.aaH=new A.aa(D.Bt,null,C.f,null,null)
D.aaG=new A.aa(D.Bt,20,C.f,null,null)
D.alG=A.a(x([1,2,4,8,16]),A.ap("C<u>"))
D.Eo=A.a(x([]),y.Q)
D.K5=new A.fq("FlutterWebRTC.Method",C.b2,null)
D.aCv=new B.nb(0,"RTCIceConnectionStateNew")
D.aCw=new B.nb(1,"RTCIceConnectionStateChecking")
D.aCx=new B.nb(2,"RTCIceConnectionStateCompleted")
D.aCy=new B.nb(3,"RTCIceConnectionStateConnected")
D.aCz=new B.nb(4,"RTCIceConnectionStateCount")
D.Ov=new B.nb(5,"RTCIceConnectionStateFailed")
D.aCA=new B.nb(6,"RTCIceConnectionStateDisconnected")
D.Ow=new B.nb(7,"RTCIceConnectionStateClosed")
D.Ox=new B.SI(0,"RTCIceGatheringStateNew")
D.aCB=new B.SI(1,"RTCIceGatheringStateGathering")
D.aCC=new B.SI(2,"RTCIceGatheringStateComplete")
D.uw=new B.wZ(0,"RTCPeerConnectionStateClosed")
D.Oy=new B.wZ(1,"RTCPeerConnectionStateFailed")
D.Oz=new B.wZ(2,"RTCPeerConnectionStateDisconnected")
D.OA=new B.wZ(3,"RTCPeerConnectionStateNew")
D.OB=new B.wZ(4,"RTCPeerConnectionStateConnecting")
D.OC=new B.wZ(5,"RTCPeerConnectionStateConnected")
D.OD=new B.x_(0,"veryLow")
D.ux=new B.x_(1,"low")
D.OE=new B.x_(2,"medium")
D.OF=new B.x_(3,"high")
D.aCD=new B.x0(0,"RTCSignalingStateStable")
D.aCE=new B.x0(1,"RTCSignalingStateHaveLocalOffer")
D.aCF=new B.x0(2,"RTCSignalingStateHaveRemoteOffer")
D.aCG=new B.x0(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCH=new B.x0(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OG=new B.x0(5,"RTCSignalingStateClosed")
D.aCI=new B.SN(0,0,0)
D.uy=new B.abs(0,"RTCVideoViewObjectFitContain")
D.OH=new B.abs(1,"RTCVideoViewObjectFitCover")
D.vV=new A.B(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aMn=new A.B(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bVc=null
$.c38=!1
$.c1i=1
$.cwt=A.N(["very-low",D.OD,"low",D.ux,"medium",D.OE,"high",D.OF],y.N,A.ap("x_"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cA7","atR",()=>new B.aSv())
x($,"cyb","bWi",()=>C.c.q(A.ak(A.ak(A.ak(A.bVZ(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cEY","cbb",()=>A.N([D.OD,"very-low",D.ux,"low",D.OE,"medium",D.OF,"high"],A.ap("x_"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"PGt7GN4vCyHGbtz0s4SFfmlf2zY=");