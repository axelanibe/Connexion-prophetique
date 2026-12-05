((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G3:function G3(){},Uh:function Uh(d){this.$ti=d},aYs:function aYs(d){this.a=d},aYt:function aYt(d,e){this.a=d
this.b=e},
caf(d){var x
B.bR8()
if(d.length===0)return
x=A.bO(new B.bRP(d))
self.window.addEventListener("beforeunload",x)
$.bYS=new B.bRO(x)},
bR8(){var x=$.bYS
if(x!=null)x.$0()
$.bYS=null},
bRP:function bRP(d){this.a=d},
bRO:function bRO(d){this.a=d},
awl(d){var x,w,v=new B.awm(),u=J.N(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.az(u.h(d,"appele_id"))
A.az(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.awk(t,x,w)},
bXm(d){var x,w,v,u=J.N(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.jW(t,y.N,y.z):C.aN
if(u.h(d,"cree_le")!=null)A.cg(J.m(u.h(d,"cree_le")))
return new B.IY(s,x,w,v)},
cip(d){var x,w,v,u,t,s,r=J.N(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a0L
x=A.a([],y.t)
for(r=J.aa(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.jW(s,u,t))}return new B.a5s(x)},
cb7(d){var x=J.N(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pd(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.anz(w,v)},
cxE(d){var x,w,v=J.N(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anD(u,A.jo(w)?w:null,v)},
awk:function awk(d,e,f){this.a=d
this.c=e
this.w=f},
awm:function awm(){},
IY:function IY(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5s:function a5s(d){this.a=d},
atW(d){return B.cyz(d)},
cyz(d){var x=0,w=A.k(y.y),v
var $async$atW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atW,w)},
c2o(d,e,f,g,h,i,j,k,l,m){return new B.vN(f,m,h,l,i,d,j,k,e,g,null)},
c7h(d,e,f,g,h,i,j,k,l,m,n){return new B.ahz(e,g,f,d,n,k,j,i,h,l,m,null)},
c97(d,e){var x=null
return new A.O(C.mF,A.e(d.toUpperCase(),x,2,C.Y,x,x,A.Q(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a8,x,x),x)},
vN:function vN(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XE:function XE(d,e){var _=this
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
b9V:function b9V(d){this.a=d},
b9U:function b9U(){},
b9H:function b9H(d){this.a=d},
b9I:function b9I(d){this.a=d},
b9G:function b9G(d){this.a=d},
b9J:function b9J(d){this.a=d},
b9K:function b9K(){},
b9L:function b9L(d){this.a=d},
b9F:function b9F(d,e){this.a=d
this.b=e},
b9M:function b9M(){},
b9N:function b9N(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9o:function b9o(d){this.a=d},
b9p:function b9p(d){this.a=d},
b9m:function b9m(d){this.a=d},
b9q:function b9q(d){this.a=d},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9l:function b9l(d,e){this.a=d
this.b=e},
b9t:function b9t(){},
b9u:function b9u(d){this.a=d},
b9P:function b9P(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9R:function b9R(d){this.a=d},
b9S:function b9S(d){this.a=d},
b9E:function b9E(d){this.a=d},
b9B:function b9B(d,e){this.a=d
this.b=e},
b9C:function b9C(d){this.a=d},
b9D:function b9D(d){this.a=d},
b9O:function b9O(){},
b9g:function b9g(d,e){this.a=d
this.b=e},
b9e:function b9e(d,e){this.a=d
this.b=e},
b9f:function b9f(d,e){this.a=d
this.b=e},
b9j:function b9j(d){this.a=d},
b9d:function b9d(d){this.a=d},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d,e){this.a=d
this.b=e},
b9h:function b9h(){},
b9i:function b9i(){},
b9w:function b9w(d){this.a=d},
b9x:function b9x(d){this.a=d},
b9y:function b9y(d){this.a=d},
b9z:function b9z(d){this.a=d},
b9v:function b9v(d){this.a=d},
b9A:function b9A(d){this.a=d},
b9T:function b9T(d){this.a=d},
ahz:function ahz(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
WF:function WF(d,e){this.c=d
this.a=e},
y5:function y5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lj:function Lj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ami:function ami(d,e){var _=this
_.d=$
_.e2$=d
_.be$=e
_.c=_.a=null},
bFG:function bFG(d,e){this.a=d
this.b=e},
a2j:function a2j(){},
cBt(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.aa(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bq(j,"video/"))m=C.c.bZ(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bJ(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bJ(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bJ(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bJ(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bJ(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bJ(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bJ(k.h(0,"jitter"))
if(r==null)r=d
i=A.bJ(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bJ(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bJ(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bJ(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bJ(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bJ(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.R(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cap(d){var x=new B.bSh(),w=J.N(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aO(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bSh:function bSh(){},
aXm:function aXm(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXo:function aXo(d){this.a=d},
aXp:function aXp(d){this.a=d},
aXq:function aXq(d){this.a=d},
aXn:function aXn(d){this.a=d},
a57:function a57(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azE:function azE(d){this.a=d},
azF:function azF(d){this.a=d},
caF(d){var x=y.U,w=A.F(new A.aj(A.a(d.split(" "),y.s),new B.bSW(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gS(w),0).toUpperCase()
return(J.p(C.b.gS(w),0)+J.p(C.b.gaw(w),0)).toUpperCase()},
bSW:function bSW(){},
a8K:function a8K(){this.a=null},
aSe:function aSe(){},
ol:function ol(d,e,f){this.e=d
this.a=e
this.b=f},
aNv:function aNv(d){this.a=d},
aNw:function aNw(d){this.a=d},
bWD(d){var x=new B.a9g(d)
x.aGx(d)
return x},
a9g:function a9g(d){this.d=d
this.c=null},
aNs:function aNs(d){this.a=d},
aNt:function aNt(d){this.a=d},
aNu:function aNu(d){this.a=d},
QG:function QG(){},
aNh:function aNh(){},
aNi:function aNi(){},
aNj:function aNj(d){this.a=d},
aNg:function aNg(d){this.a=d},
cnG(d,e){var x=y.N
x=new B.abb(d,e,A.B(x,y.E),A.B(x,y.z))
x.aGH(d,e)
return x},
abb:function abb(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
aSi:function aSi(d){this.a=d},
aSj:function aSj(d){this.a=d},
aSk:function aSk(d){this.a=d},
aSl:function aSl(d){this.a=d},
aSm:function aSm(d){this.a=d},
aSn:function aSn(d){this.a=d},
aSf:function aSf(d){this.a=d},
aSo:function aSo(d){this.a=d},
cnJ(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>"))
x=J.cP(x,new B.aSs(),y.W)
return A.F(x,!0,x.$ti.i("aA.E"))},
cnI(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aSr(w))
return w},
cnH(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aSq(w))
return w},
aSs:function aSs(){},
aSr:function aSr(d){this.a=d},
aSq:function aSq(d){this.a=d},
abd:function abd(d){this.a=d},
aSt:function aSt(){},
bXc:function bXc(d){this.a=d},
czR(){return C.b.mY(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bT3())!==-1},
bT3:function bT3(){},
c54(){var x=A.a([],y.d),w=$.c55
$.c55=w+1
return new B.SH(w,x,D.ay7,$.af())},
SH:function SH(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aSz:function aSz(d){this.a=d},
aSv:function aSv(d){this.a=d},
aSw:function aSw(d){this.a=d},
aSx:function aSx(d){this.a=d},
aSy:function aSy(){},
bXd(d,e,f){return new B.SJ(d,f,e,null)},
SJ:function SJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SK:function SK(){this.c=this.a=null},
aSA:function aSA(){},
aSC:function aSC(d){this.a=d},
aSB:function aSB(d){this.a=d},
c30(d,e,f,g){var x,w={}
w.a=d
x=new B.a7u(g.i("a7u<0>"))
x.aGd(e,f,w,g)
return x},
a7u:function a7u(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGJ:function aGJ(d,e){this.a=d
this.b=e},
aGI:function aGI(d){this.a=d},
Yl:function Yl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bde:function bde(){},
adI:function adI(d){this.b=this.a=$
this.$ti=d},
adJ:function adJ(){},
bVm(d,e){return B.chs(d,e)},
chs(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bVm=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.XK("ws")&&!d.XK("wss"))throw A.l(A.fn(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zb(r,A.iy(null,null,null,!1,y.D))
u=new A.aB($.aH,y.cF)
p=new A.bb(u,y.V)
if(J.q(r.readyState,1))p.da(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hE(new B.JT("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p4(r,"open",!1,y.C).gS(0).bi(0,new B.ayy(p,q),y.H)
t=y.C
s=y.H
new A.p4(r,"error",!1,t).gS(0).bi(0,new B.ayz(p,q),s)
A.hv(r,"message",new B.ayA(q),!1,y.m)
new A.p4(r,"close",!1,t).gS(0).bi(0,new B.ayB(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bVm,w)},
zb:function zb(d,e){this.a=d
this.b=e},
ayy:function ayy(d,e){this.a=d
this.b=e},
ayz:function ayz(d,e){this.a=d
this.b=e},
ayA:function ayA(d){this.a=d},
ayB:function ayB(d,e){this.a=d
this.b=e},
bXQ(){return new B.JS("Connection Closed")},
ul:function ul(){},
Jq:function Jq(d){this.a=d},
F3:function F3(d){this.a=d},
Ft:function Ft(d,e){this.a=d
this.b=e},
JT:function JT(d){this.a=d},
JS:function JS(d){this.a=d},
cgM(d){var x=null,w=$.aH,v=new B.adI(y.Z),u=y.X,t=A.iy(x,x,x,!0,u),s=A.iy(x,x,x,!0,u)
v.a=B.c30(new A.d0(s,A.x(s).i("d0<1>")),new A.LO(t),!0,u)
v.b=B.c30(new A.d0(t,A.x(t).i("d0<1>")),new A.LO(s),!1,u)
v=new B.av0(new A.bb(new A.aB(w,y.d4),y.w),v)
v.aFY(d)
return v},
av0:function av0(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
av4:function av4(d){this.a=d},
av1:function av1(d){this.a=d},
av2:function av2(d){this.a=d},
av3:function av3(d,e){this.a=d
this.b=e},
av5:function av5(d){this.a=d},
arx:function arx(d,e){this.b=d
this.a=e},
aff:function aff(d){this.a=d},
czr(d){switch(d){case"new":return D.axV
case"checking":return D.axW
case"connected":return D.axY
case"completed":return D.axX
case"failed":return D.Ob
case"disconnected":return D.ay_
case"closed":return D.Oc
case"count":return D.axZ}return D.Oc},
czs(d){switch(d){case"new":return D.Od
case"gathering":return D.ay0
case"complete":return D.ay1}return D.Od},
cBJ(d){switch(d){case"stable":return D.ay2
case"have-local-offer":return D.ay3
case"have-local-pranswer":return D.ay5
case"have-remote-offer":return D.ay4
case"have-remote-pranswer":return D.ay6
case"closed":return D.Om}return D.Om},
cBf(d){switch(d){case"new":return D.Og
case"connecting":return D.Oh
case"connected":return D.Oi
case"closed":return D.uH
case"disconnected":return D.Of
case"failed":return D.Oe}return D.uH},
cbx(d){if(d==null)return null
return $.cC9.h(0,d)},
x7:function x7(d,e){this.a=d
this.b=e},
SD:function SD(d,e){this.a=d
this.b=e},
x5:function x5(d,e){this.a=d
this.b=e},
ni:function ni(d,e){this.a=d
this.b=e},
abe:function abe(d,e){this.a=d
this.b=e},
x6:function x6(d,e){this.a=d
this.b=e},
aSd:function aSd(){},
QH:function QH(){},
Hk:function Hk(){},
aNf:function aNf(){},
Ic:function Ic(d,e,f){this.a=d
this.b=e
this.c=f},
SE:function SE(){},
bXb:function bXb(){},
abc:function abc(){},
Id:function Id(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ib:function Ib(d){this.b=d},
aSp:function aSp(d){this.d=d},
SF:function SF(){},
aSu:function aSu(){},
C9:function C9(d,e){this.a=d
this.b=e},
UG:function UG(d,e,f){this.a=d
this.b=e
this.d=f},
SG:function SG(d,e){this.b=d
this.c=e},
SI:function SI(d,e,f){this.a=d
this.b=e
this.c=f},
bZa(){var x=0,w=A.k(y.H),v
var $async$bZa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bZa,w)},
bWf(d){var x=0,w=A.k(y.y)
var $async$bWf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bWf,w)},
a9x(d){var x=0,w=A.k(y.H),v
var $async$a9x=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1Q("enableSpeakerphone",A.R(["enable",d],y.N,v),v,v),$async$a9x)
case 2:return A.i(null,w)}})
return A.j($async$a9x,w)},
aPi(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aPi=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.jW(y.f.a(A.Es(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Uv(0,u),$async$aPi)
case 5:case 4:v=A.dl(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aPi,w)},
b1Q(d,e,f,g){return B.cr5(d,e,f,g,f.i("0?"))},
cr5(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1Q=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1P(),$async$b1Q)
case 3:v=D.JM.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1Q,w)},
b1P(){var x=0,w=A.k(y.H),v,u
var $async$b1P=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c6X?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.JM.ca("initialize",A.R(["options",A.B(v,u)],v,u),!1,y.H),$async$b1P)
case 4:$.c6X=!0
case 3:return A.i(null,w)}})
return A.j($async$b1P,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G3.prototype={
D(d,e){this.a.D(0,e)},
dS(d,e){this.a.dS(d,e)},
az(d){return this.a.az(0)},
$iea:1}
B.Uh.prototype={
kG(d){var x=A.cw("subscription"),w=A.iy(new B.aYs(x),null,null,!0,this.$ti.y[1])
x.b=d.i0(new B.aYt(this,w),w.gq_(w),w.grv())
return new A.d0(w,A.x(w).i("d0<1>"))}}
B.awk.prototype={}
B.IY.prototype={}
B.a5s.prototype={}
B.vN.prototype={
T(){return new B.XE(A.b8(y.N),C.U)}}
B.XE.prototype={
Y(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a5()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXm(B.c54(),B.c54())
o.d!==$&&A.aF()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a57(new A.dq(n,n,y.g),new A.dq(n,n,y.n))
o.e!==$&&A.aF()
o.e=v
x.ch=new B.b9V(o)
o.fx=!0
u=new B.a8K()
o.fr!==$&&A.aF()
o.fr=u
t=w.x
if(t!=null){s=$.jp()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jp()
s=o.r
r=w.e
p=w.d
t.bhW(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Te()
return}if(x.f)u.t8("assets/audio/tonalite-appel.wav")
o.r5()},
l(){var x=this,w=x.cx
if(w!=null)w.X(0)
w=x.cy
if(w!=null)w.X(0)
w=x.db
if(w!=null)w.X(0)
w=x.dx
if(w!=null)w.X(0)
w=x.dy
if(w!=null)w.X(0)
w=x.fr
w===$&&A.d()
w.e7()
if(x.fx)w.ho()
w=$.jp()
if(!(w.r&&w.a===x.r&&!x.y)){B.bR8()
w=x.d
w===$&&A.d()
w.ho()
w=x.e
w===$&&A.d()
w.Le()}x.ab()},
Te(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Te=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.gtb()
o=$.jp()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aT(o,0,!1).eC(n)}B.caf(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bk("/messagerie/appels/"+s.r+"/signaux"),$async$Te)
case 7:r=e
for(o=J.aa(r),n=s.f;o.t();){q=o.gH(o)
p=B.bXm(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lY(A.b("Appel termin\xe9"))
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
n===$&&A.d()
n.f=new B.b9H(s)
n.r=new B.b9I(s)
n.w=new B.b9J(s)
s.z=!0
if(o)s.p(new B.b9K())
s.db=A.iV(C.cn,new B.b9L(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.cc(n,A.x(n).i("cc<1>")).dk(s.gao8())
o=o.w
s.dy=new A.cc(o,A.x(o).i("cc<1>")).dk(new B.b9M())
s.cx=A.iV(C.eH,new B.b9N(s))
s.wK()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Te,w)},
aOe(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.da(C.eb,new B.b9k(this))},
r5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r5=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$r5)
case 10:r=a0
j=s.r=B.awl(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Dk(j.c),$async$r5)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jp()
i.bhJ(j)
B.caf(s.r)
if(s.a.f)i.VJ()
q=B.awl(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lY(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.gtb()
f="ice"
s.a.toString
j=$.al()
p=j.Wz()
o=s.HX()
x=12
return A.c(p,$async$r5)
case 12:n=a0
m=B.cip(n)
x=15
return A.c(o,$async$r5)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b9n(s))
x=16
return A.c(A.iO(C.k3,null,y.z),$async$r5)
case 16:if(s.c==null){x=1
break}s.lY(null)
x=1
break
case 14:s.aOe()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vA(A.R(["iceServers",m.a],y.N,y.z),h),$async$r5)
case 17:j.f=new B.b9o(s)
j.r=new B.b9p(s)
j.w=new B.b9q(s)
if(s.c==null){x=1
break}s.p(new B.b9r(s))
i.bol()
s.db=A.iV(C.cn,new B.b9s(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.cc(i,A.x(i).i("cc<1>")).dk(s.gao8())
i=j.w
s.dy=new A.cc(i,A.x(i).i("cc<1>")).dk(new B.b9t())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.ao(l)!==0){s.a.toString
$.al()
j.Vg(C.c.pe("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.iV(C.eH,new B.b9u(s))
s.wK()
u=2
x=6
break
case 4:u=3
e=t
k=A.a6(e)
if(s.c==null){x=1
break}A.pg().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayF(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cj?k.a:s.aYO(f)
j.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lY(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$r5,w)},
aYO(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HX(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$HX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a16(),$async$HX)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.Ea(s.a.d==="video"||s.at),$async$HX)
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
return A.j($async$HX,w)},
a16(){var x=0,w=A.k(y.y),v,u=this
var $async$a16=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atW(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a16,w)},
wK(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bk("/messagerie/appels/"+s.r+"/signaux"),$async$wK)
case 7:r=e
for(p=J.aa(r);p.t();){q=p.gH(p)
s.ao9(B.bXm(q))}u=2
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
return A.j($async$wK,w)},
ao9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IO(d)
break
case"reponse":if(!t.a.f)return
v=B.cb7(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Uu(A.R(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.b9P(t),y.a).hi(new B.b9Q(t))
break
case"candidat_ice":u=B.cxE(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.Up(A.R(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.CO().bi(0,new B.b9R(t),y.a).hi(new B.b9S(t))
break
case"refuse":t.lY(A.b("Appel refus\xe9"))
break
case"annule":t.lY(A.b("Appel annul\xe9"))
break
case"termine":t.lY(A.b("Appel termin\xe9"))
break}},
IO(d){return this.b5o(d)},
b5o(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IO=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.cb7(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.rw(),$async$IO)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9E(s))
$.jp().au7("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.CP(A.R(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IO)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.SJ()
s.a29("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IO,w)},
SJ(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$SJ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.e7()
u.p(new B.b9B(u,!1))
t=$.jp()
t.bqr()
s=u.Q
t.a9e(u.as,s)
B.bZa()
case 1:return A.i(v,w)}})
return A.j($async$SJ,w)},
wF(d,e,f){return this.aPU(d,e,f)},
a29(d,e){return this.wF(d,e,!0)},
aPU(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wF=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.as7(t.r,e,d),$async$wF)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wF,w)},
IC(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$IC=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.d()
r.e7()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.LA(r,"termine"),$async$IC)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bR8()
$.jp().NL()
r=s.c
if(r!=null)A.T(r,!1).cf()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IC,w)},
alS(){var x=this
if(!x.x||x.y)return
$.jp().brY()
x.p(new B.b9C(x))
$.aR.aR$.push(new B.b9D(x))},
lY(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.d()
x.e7()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.LA(x,"termine").hi(new B.b9O())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.P(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bR8()
$.jp().NL()
x=v.c
if(x!=null)A.T(x,!1).cf()},
PU(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a09(u),$async$PU)
case 2:if(v.c!=null)v.p(new B.b9g(v,u))
$.jp().a9e(v.as,u)
return A.i(null,w)}})
return A.j($async$PU,w)},
PT(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PT=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.PN(!v.as),$async$PT)
case 2:u=$.jp()
t=v.Q
u.a9e(v.as,t)
return A.i(null,w)}})
return A.j($async$PT,w)},
PN(d){return this.aIo(d)},
aIo(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$PN=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.Fh(d),$async$PN)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a6(o)
A.pg().$1("Appel : haut-parleur impossible : "+A.ayF(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b9e(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$PN,w)},
PR(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PR=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a05(u),$async$PR)
case 2:if(v.c!=null)v.p(new B.b9f(v,u))
$.jp().bow(u)
return A.i(null,w)}})
return A.j($async$PR,w)},
G3(){var x=0,w=A.k(y.H),v=this,u
var $async$G3=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.UB(),$async$G3)
case 2:return A.i(null,w)}})
return A.j($async$G3,w)},
anr(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jp()
if(w.x){u=A.b(v)
x=C.d.ar(w.CW.a,1e6)
return u+" "+(C.c.bC(C.d.j(C.d.ar(x,60)),2,"0")+":"+C.c.bC(C.d.j(C.d.ak(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PV(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.JR(),$async$PV)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b9j(u))
$.jp().au7("video")
u.a29("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PV,w)},
FN(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$FN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Ph(),$async$FN)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bS(s)?A.b("Statistiques indisponibles pour cet appel."):B.cap(s)
t=u.c
t.toString
x=4
return A.c(A.bB(null,null,!0,null,new B.b9d(r),t,null,!0,y.H),$async$FN)
case 4:case 1:return A.i(v,w)}})
return A.j($async$FN,w)},
G6(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$G6=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ch(),$async$G6)
case 5:if(u.c!=null)u.p(new B.b9h())
x=1
break
case 4:x=6
return A.c(t.z0(),$async$G6)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b9i())
case 1:return A.i(v,w)}})
return A.j($async$G6,w)},
b0t(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8U,u,new B.b9w(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e0,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.b3(x?D.a6a:D.a65,C.h,u,u)
t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9x(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(v.x){t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8R,u,new B.b9y(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e0,u,u,u),u,u))
t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8G,u,new B.b9z(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.em(D.qm,new B.b9A(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qM(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eb(p,B.bXd(o.e,!1,D.On),C.r,!1,p,q.gaeu(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aT)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bG(A.I(A.a([new B.Lj(x,v,u,56,p),C.R,B.c97(x,22),C.t,A.e(q.anr(),p,p,p,p,p,D.w1,p,p,p)],y.p),C.m,C.f,C.H),p,p)}o=A.a([A.aaD(0,x),A.fY(p,A.mK(A.S(12),B.bXd(o.d,!0,D.On),C.b_),160,p,p,16,16,110),A.fY(p,new A.at(36,36,A.aM(!1,D.a8T,C.j,p,C.p,p,p,p,p,q.gaeu(),p,A.ct(C.a0I,p,p,p,p,C.O,C.cx,p,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fY(p,new B.WF(q.galR(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fY(24,B.c7h(q.ay,!0,v,x,q.gaex(),q.gaet(),q.gaev(),q.gaew(),q.gaky(),q.galv(),!0),p,p,0,0,p,p))
o=A.eN(C.bv,o,C.i,C.br,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fY(p,A.tt(B.bXd(o.e,!1,D.uJ),0),1,p,0,p,0,1))
if(q.x)v.push(A.fY(p,new B.WF(q.galR(),p),p,p,16,p,16,p))
o=B.c97(q.a.e,24)
u=A.e(q.anr(),p,p,p,p,p,D.w1,C.a8,p,p)
t=q.a
s=t.e
t=t.r
t=A.as(A.bG(new B.Lj(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.I(A.a([C.R,o,C.t,new A.O(C.mF,u,p),t,B.c7h(q.ay,!1,r,s,q.gaex(),q.gaet(),q.gaev(),q.gaew(),q.gaky(),q.galv(),q.x),C.R],x),C.m,C.f,C.k))
v=A.eN(C.bv,v,C.i,C.br,p)
o=v}return A.aRs(w,A.e_(p,C.l,A.fu(!0,o,C.O,!0),p,p,p),new B.b9T(q),y.K)}}
B.ahz.prototype={
A(d){var x,w,v=this,u=null,t=A.S(28),s=A.as(new B.y5(C.rM,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a6c:D.a6d,q=A.b("Appel vid\xe9o")
r=A.as(new B.y5(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a5Y:D.a5X
w=y.p
q=A.ab(A.a([s,r,A.as(new B.y5(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.k)
x=A.b("Plus")
return A.a4(u,A.I(A.a([q,C.R,A.ab(A.a([A.as(new B.y5(C.B8,!1,x,v.r?v.Q:u,u,u),1),A.as(new B.y5(D.B3,!1,A.b("Terminer"),v.as,C.eD,u),1),D.a4B],w),C.m,C.f,C.k)],w),C.m,C.f,C.H),C.j,u,u,new A.ag(D.qm,u,u,t,u,u,C.x),u,u,u,C.Al,D.a4h,u,u,u)}}
B.WF.prototype={
A(d){var x=null
return A.I(A.a([new A.at(48,48,A.aM(!1,D.a8F,C.j,x,C.p,x,x,x,x,this.c,x,A.ct(C.jT,x,x,x,x,C.O,C.cx,x,x)),x),C.ad,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Qq,x,x,x)],y.p),C.m,C.f,C.H)}}
B.y5.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.jT
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.ct(s,t,t,t,t,C.O,C.cx,t,t)
return A.tt(A.I(A.a([new A.at(72,72,A.aM(!1,A.b3(u.c,x,t,30),C.j,t,C.p,t,t,t,t,r,t,v),t),C.t,A.e(u.e,t,t,t,t,t,D.aFF,C.a8,t,t)],y.p),C.m,C.f,C.H),w)}}
B.Lj.prototype={
T(){return new B.ami(null,null)}}
B.ami.prototype={
Y(){var x,w=this
w.a5()
x=A.c1(null,A.cF(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Nu(0,!0)
w.d!==$&&A.aF()
w.d=x},
aY(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cF(0,0,x?1100:2400,0)
w.Nu(0,!0)}},
l(){var x=this.d
x===$&&A.d()
x.l()
this.aFi()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.lG(v,x,v,t):A.lG(C.u,v,A.e(B.caF(u.c),v,v,v,v,v,A.Q(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.at(r,r,A.hT(q,new B.bFG(w,s),u),v)}}
B.a2j.prototype={
l(){var x=this,w=x.be$
if(w!=null)w.R(0,x.gf3())
x.be$=null
x.ab()},
bH(){this.cC()
this.ct()
this.f4()}}
B.aXm.prototype={
Ea(d){return this.bq8(d)},
bq8(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Ea=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.ij(0),$async$Ea)
case 3:$.aur()
s=y.N
r=A.R(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.R(["facingMode","user","width",A.R(["ideal",640],s,q),"height",A.R(["ideal",480],s,q),"frameRate",A.R(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.QG().zA(0,A.R(["audio",r,"video",q],s,y.z)),$async$Ea)
case 4:p=f
u.b=p
t.szM(0,p)
case 1:return A.i(v,w)}})
return A.j($async$Ea,w)},
vA(d,e){return this.bqX(d,e)},
bqX(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vA=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.ij(0),$async$vA)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Ea(e),$async$vA)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aur().a7b(d,A.B(y.N,y.z)),$async$vA)
case 6:t=v.a=g
s=u.F6(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Um(0,p,u),$async$vA)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.Bu(),$async$vA)
case 11:t.e=new B.aXo(v)
t.Q=new B.aXp(v)
t.d=new B.aXq(v)
return A.i(null,w)}})
return A.j($async$vA,w)},
aO6(d){var x,w,v,u=this
u.c=d
x=d.qM(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szM(0,d)
u.FY()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szM(0,d)
v=u.r
if(v!=null)v.$0()}}},
FY(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FY=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Oo(0)
if(m==null)m=C.a_
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aPi(n,s),$async$FY)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a6(l)
A.pg().$1("Appel : volume distant impossible : "+A.ayF(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$FY,w)},
Bu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.R(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cnJ(o)
m=B.cnI(o)
B.cnH(o)
r=new B.aSp(m)
q=r.d
if(q==null||J.ao(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Fl(r),$async$Bu)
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
return A.j($async$Bu,w)},
CO(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$CO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vr(0),$async$CO)
case 3:t=e
x=4
return A.c(s.Fj(0,t),$async$CO)
case 4:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$CO,w)},
CP(d){return this.bgZ(d)},
bgZ(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$CP=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Fm(0,new B.C9(d.h(0,"sdp"),d.h(0,"type"))),$async$CP)
case 3:x=4
return A.c(s.Vo(0),$async$CP)
case 4:t=f
x=5
return A.c(s.Fj(0,t),$async$CP)
case 5:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$CP,w)},
Uu(d){return this.bcW(d)},
bcW(d){var x=0,w=A.k(y.H),v=this,u
var $async$Uu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Fm(0,new B.C9(d.h(0,"sdp"),d.h(0,"type"))),$async$Uu)
case 2:return A.i(null,w)}})
return A.j($async$Uu,w)},
Up(d){return this.bcG(d)},
bcG(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Up=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Uh(new B.Ic(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eF(d.h(0,"sdpMLineIndex")))),$async$Up)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Up,w)},
a09(d){return this.azy(d)},
azy(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a09=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Oo(0)
if(r==null)r=C.a_
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slh(0,t)
return A.i(null,w)}})
return A.j($async$a09,w)},
Fh(d){return this.azn(d)},
azn(d){var x=0,w=A.k(y.H),v=this
var $async$Fh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9x(d),$async$Fh)
case 2:v.CW=d
x=3
return A.c(v.FY(),$async$Fh)
case 3:return A.i(null,w)}})
return A.j($async$Fh,w)},
a05(d){return this.azf(d)},
azf(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a05=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qM(0)
if(s==null)s=C.a_
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slh(0,d)
return A.i(null,w)}})
return A.j($async$a05,w)},
UB(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$UB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qM(0)
if(s==null)s=D.DW
if(s.length===0){x=1
break}x=3
return A.c(B.bWf(C.b.gS(s)),$async$UB)
case 3:case 1:return A.i(v,w)}})
return A.j($async$UB,w)},
rw(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qM(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aur()
m=y.N
l=y.S
x=7
return A.c(new B.QG().zA(0,A.R(["audio",!1,"video",A.R(["facingMode","user","width",A.R(["ideal",640],m,l),"height",A.R(["ideal",480],m,l),"frameRate",A.R(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rw)
case 7:r=a2
q=J.c0n(r)
if(J.ao(q)===0){v=!1
x=1
break}p=J.fx(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dl(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cU(m,y.H),$async$rw)
case 8:s.d.szM(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cfV(e,p,m),$async$rw)
case 9:o=a2
s.as=o
x=10
return A.c(s.Bu(),$async$rw)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c0m(m)
if(m==null)m=C.a_
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3o(n)
if(!i.b(g)){f=new A.aB($.aH,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$rw)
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
return A.j($async$rw,w)},
JR(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$JR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rw(),$async$JR)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.CO(),$async$JR)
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
return A.j($async$JR,w)},
z0(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$z0=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bW()===C.aQ){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aur()
x=7
return A.c(new B.QG().EW(A.R(["video",!0,"audio",!1],y.N,y.z)),$async$z0)
case 7:q=a3
p=J.c0n(q)
if(J.ao(p)===0){v=!1
x=1
break}o=J.fx(p)
l=s.b
k=l==null?null:l.qM(0)
n=k==null?D.DW:k
s.ax=J.ao(n)!==0?J.fx(n):null
x=8
return A.c(r.ZC(o),$async$z0)
case 8:s.at=q
s.ay=!0
s.d.szM(0,q)
x=9
return A.c(s.Bu(),$async$z0)
case 9:o.c=new B.aXn(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c0m(l)
if(l==null)l=C.a_
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3o(m)
if(!g.b(e)){d=new A.aB($.aH,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$z0)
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
return A.j($async$z0,w)},
Ch(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ch=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.ZC(q),$async$Ch)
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
o=o==null?null:o.F6(0)
if(o==null)o=C.a_
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3o(p)
if(!k.b(i)){h=new A.aB($.aH,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ch)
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
s.d.szM(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ch,w)},
Ph(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Ph=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aN
x=1
break}u=4
x=7
return A.c(J.cgk(o),$async$Ph)
case 7:r=e
q=B.cBt(r,s.Q)
s.Q=q
A.pg().$1("Appel : statistiques : "+B.cap(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aN
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ph,w)},
ho(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ho=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.F6(0)
if(p==null)p=C.a_
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3o(r)
if(!m.b(k)){j=new A.aB($.aH,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$ho)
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
return A.c(B.a9x(!1),$async$ho)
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
p=p==null?null:p.az(0)
x=20
return A.c(y.x.b(p)?p:A.cU(p,y.H),$async$ho)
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
p=p==null?null:p.F6(0)
if(p==null)p=C.a_
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3o(q)
if(!m.b(k)){j=new A.aB($.aH,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$ho)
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
return A.c(s.d.l(),$async$ho)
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
return A.c(s.e.l(),$async$ho)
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
return A.j($async$ho,w)}}
B.a57.prototype={
gbfb(){return this.b!=null&&!this.e},
Vg(d,e){return this.bfc(d,e)},
bfc(d,e){var x=0,w=A.k(y.H),v=this
var $async$Vg=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.FX(),$async$Vg)
case 2:return A.i(null,w)}})
return A.j($async$Vg,w)},
FX(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ao(r)===0){x=1
break}u=4
q=B.cgM(B.bVm(A.cq(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$FX)
case 7:s.f=0
p=s.y
if(p!=null&&J.ao(p)!==0)try{o=y.N
q.gkn().a.D(0,C.a6.fv(A.R(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.d0(o,A.x(o).i("d0<1>")).bF(s.gb4w(),!0,s.gb2J(),new B.azE(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4_()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FX,w)},
b4x(d){var x,w,v,u
try{x=C.a6.dn(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bXm(w))}catch(u){}},
a4_(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.aiC[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.da(A.cF(0,0,0,x),new B.azF(w))},
Le(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Le=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$Le)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkn().az(0)
x=7
return A.c(y._.b(s)?s:A.cU(s,y.z),$async$Le)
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
return A.j($async$Le,w)}}
B.a8K.prototype={
t8(d){return this.bnv(d)},
bnv(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$t8=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3Y():r).aS(0),$async$t8)
case 6:r=t.a
r.toString
x=7
return A.c(r.w3(A.vi(A.cq("asset:///"+d,0,null),null,null),null,!0),$async$t8)
case 7:x=8
return A.c(t.a.jb(C.Jo),$async$t8)
case 8:x=9
return A.c(t.a.iu(1),$async$t8)
case 9:x=10
return A.c(t.a.ea(0),$async$t8)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a6(p)
A.pg().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$t8,w)},
e7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$e7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$e7)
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
return A.j($async$e7,w)},
ho(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$ho=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$ho)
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
return A.j($async$ho,w)}}
B.aSe.prototype={
a7b(d,e){return this.bgD(d,e)},
bgD(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7b=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.R(["mandatory",A.B(r,r),"optional",A.a([A.R(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.ir(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.m(s)
v=B.cnG(C.ex.gq5().c5(new A.fa(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7b,w)}}
B.ol.prototype={
Oo(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
J.fw(w,new B.aNv(x))
return x},
qM(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
J.fw(w,new B.aNw(x))
return x},
F6(d){var x=A.F(this.Oo(0),!0,y.G)
C.b.v(x,this.qM(0))
return x}}
B.a9g.prototype={
aGx(d){var x=this,w=x.d
w.addEventListener("ended",A.bO(new B.aNs(x)))
w.addEventListener("mute",A.bO(new B.aNt(x)))
w.addEventListener("unmute",A.bO(new B.aNu(x)))},
slh(d,e){this.d.enabled=e},
Uv(d,e){return this.bcZ(0,e)},
bcZ(d,e){var x=0,w=A.k(y.H),v=this
var $async$Uv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dk(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Uv)
case 2:return A.i(null,w)}})
return A.j($async$Uv,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.QG.prototype={
zA(d,e){return this.ayr(0,e)},
ayr(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zA=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.czR())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fH(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aNh())
e.cd(0,"audio",new B.aNi())}catch(a0){A.pf("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eK(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fw(s,new B.aNj(r))
J.fH(e.h(0,"audio"),"optional")
J.mw(e.h(0,"audio"),r)}}catch(a0){q=A.a6(a0)
p=A.be(a0)
A.pf("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dk(o.getUserMedia(h.a(n)),h),$async$zA)
case 10:m=a2
i=m
h=i.id
v=new B.ol(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dk(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zA)
case 11:l=a2
h=l
g=h.id
v=new B.ol(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a6(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zA,w)},
EW(d){return this.axQ(d)},
axQ(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EW=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bF(d)
n=y.m
x=10
return A.c(A.dk(s.getDisplayMedia(n.a(r)),n),$async$EW)
case 10:q=f
n=q
m=n.id
v=new B.ol(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bF(A.R(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dk(n.getUserMedia({video:m,audio:l}),y.m),$async$EW)
case 11:p=f
l=p
m=l.id
v=new B.ol(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a6(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EW,w)}}
B.abb.prototype={
aGH(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bO(new B.aSg(x)))
w.addEventListener("icecandidate",A.bO(new B.aSh(x)))
w.addEventListener("iceconnectionstatechange",A.bO(new B.aSi(x)))
w.onicegatheringstatechange=A.bO(new B.aSj(x))
w.addEventListener("signalingstatechange",A.bO(new B.aSk(x)))
if(!$.bZX())w.addEventListener("connectionstatechange",A.bO(new B.aSl(x)))
w.addEventListener("negotiationneeded",A.bO(new B.aSm(x)))
w.addEventListener("track",A.bO(new B.aSn(x)))},
Vr(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dk(s.createOffer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$Vr)
case 3:t=f
v=new B.C9(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vr,w)},
Vo(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vo=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dk(s.createAnswer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$Vo)
case 3:t=f
v=new B.C9(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vo,w)},
Fj(d,e){return this.azs(0,e)},
azs(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fj=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dk(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fj)
case 2:return A.i(null,w)}})
return A.j($async$Fj,w)},
Fm(d,e){return this.azI(0,e)},
azI(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fm=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dk(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fm)
case 2:return A.i(null,w)}})
return A.j($async$Fm,w)},
Uh(d){return this.bce(d)},
bce(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Uh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dk(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Uh)
case 2:return A.i(null,w)}})
return A.j($async$Uh,w)},
OB(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$OB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dk(r.getStats(),y.m),$async$OB)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2E(new B.aSo(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$OB,w)},
az(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$az=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.dl(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$az,w)},
Um(d,e,f){return this.bcB(0,e,f)},
bcB(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Um=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abd(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Um,w)}}
B.abd.prototype={
ZC(d){return this.bsq(d)},
bsq(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$ZC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a6(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$ZC,w)},
Fl(d){return this.azA(d)},
azA(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fl=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a9<1,ai<o,@>>")
n=A.bF(A.F(new A.a9(o,new B.aSt(),n),!0,n.i("aA.E")))
o=n==null?A.bF([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dk(p.setParameters(r),y.X),$async$Fl)
case 7:x=8
return A.c(A.dl(!0,y.y),$async$Fl)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a6(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fl,w)}}
B.bXc.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a6(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.SH.prototype={
sauk(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Dy()
if(x!=null)x.style.objectFit=e},
aoh(){var x=this,w=x.Dy(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.ar5(u,x.z!=null,0,t))},
szM(d,e){var x,w,v,u,t=this
if(e==null){x=t.Dy()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qM(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.aa(y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Oo(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.aa(y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aPO()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Dy()
if(u!=null){u.srcObject=t.x
x=t.Dy()
x.toString
t.aeb(x)}t.sn(0,t.a.bfE(t.z!=null))},
aPO(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Dy(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.Dy()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eH()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
ij(d){var x=0,w=A.k(y.H),v=this
var $async$ij=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Mv()
$.rf().vF("RTCVideoRenderer-"+v.Q,new B.aSz(v),!0)
return A.i(null,w)}})
return A.j($async$ij,w)},
aeb(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SJ.prototype={
T(){return new B.SK()}}
B.SK.prototype={
Y(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb_i())
x=v.a
w=x.c
w.as=x.e
w.sauk(0,x.d===D.uJ?"contain":"cover")},
b_j(){if(this.c!=null)this.p(new B.aSA())},
l(){if(this.c!=null)this.ab()},
aY(d){var x,w
this.bb(d)
A.da(A.cF(0,0,10,0),new B.aSC(this))
x=this.a
w=x.c
w.sauk(0,x.d===D.uJ?"contain":"cover")},
A(d){return new A.pX(new B.aSB(this),null)}}
B.a7u.prototype={
aGd(d,e,f,g){var x=this,w=$.aH
x.a!==$&&A.aF()
x.a=new B.Yl(d,x,new A.bb(new A.aB(w,y.c),y.u),e)
if(f.a.giG())f.a=new B.Uh(g.i("@<0>").aP(g).i("Uh<1,2>")).kG(f.a)
w=A.iy(null,new B.aGJ(f,x),null,!0,g)
x.b!==$&&A.aF()
x.b=w},
akn(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.Yl.prototype={
D(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dS(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.aSs(d,e)},
iT(d){return this.dS(d,null)},
aSs(d,e){var x=this
if(x.w){x.a.a.dS(d,e)
return}x.c.jS(d,e)
x.ako()
x.b.akn()
x.a.a.az(0).hi(new B.bde())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akn()
x.c.da(0,x.a.a.az(0))}return x.c.a},
ako(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dm(0)
return},
$iea:1}
B.adI.prototype={}
B.adJ.prototype={}
B.zb.prototype={
afq(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.Ft(d,e))
x.az(0)},
ac_(d){var x
if((this.b.b&4)!==0)throw A.l(B.bXQ())
x=A.bF(d)
x.toString
this.a.send(x)},
xV(d,e,f){return this.beQ(0,e,f)},
beQ(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xV=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bXQ())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xV,w)},
$ibXP:1}
B.ul.prototype={}
B.Jq.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jq&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.F3.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F3&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h3(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Ft.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Ft&&e.a===this.a&&e.b===this.b},
gE(d){return A.h3([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JT.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibj:1}
B.JS.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.av0.prototype={
gkn(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aO()
v=w.w=new B.arx(w,x)}return v},
aFY(d){d.ip(0,new B.av4(this),new B.av5(this),y.a)}}
B.arx.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aBz(0)}}
B.aff.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibj:1}
B.x7.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SD.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.x5.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.ni.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abe.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.x6.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSd.prototype={}
B.QH.prototype={}
B.Hk.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNf.prototype={}
B.Ic.prototype={}
B.SE.prototype={}
B.bXb.prototype={}
B.abc.prototype={}
B.Id.prototype={}
B.Ib.prototype={}
B.aSp.prototype={}
B.SF.prototype={}
B.aSu.prototype={}
B.C9.prototype={}
B.UG.prototype={}
B.SG.prototype={}
B.SI.prototype={
ar5(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SI(x,w,v)},
bfE(d){return this.ar5(null,d,null,null)},
j(d){var x=this
return A.a3(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["au<~>()","~()","~(IY)","bn(Ic)","bn(SG)","bn(ni)","~(@)","ol(@)","Ib(ay)","ai<o,@>(Id)","bn(bXP)","~(ul)"])
B.aYs.prototype={
$0(){return J.cfY(this.a.bd())},
$S:1}
B.aYt.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a6(v)
if(y.i.b(u)){x=u
w=A.be(v)
this.b.dS(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bRP.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a6.fv(A.R(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:32}
B.bRO.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awm.prototype={
$1(d){if(d==null)return null
return A.cg(J.m(d))},
$S:112}
B.b9V.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9U())},
$S:0}
B.b9U.prototype={
$0(){},
$S:0}
B.b9H.prototype={
$1(d){this.a.wF("candidat_ice",d,!1)},
$S:137}
B.b9I.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9G(x))},
$S:0}
B.b9G.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9J.prototype={
$0(){this.a.lY(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9K.prototype={
$0(){},
$S:0}
B.b9L.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9F(x,w))},
$S:36}
B.b9F.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eC(this.b)},
$S:0}
B.b9M.prototype={
$1(d){},
$S:215}
B.b9N.prototype={
$1(d){this.a.wK()},
$S:36}
B.b9k.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wF("annule",C.aN,!1)
x.lY(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b9n.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b9o.prototype={
$1(d){this.a.wF("candidat_ice",d,!1)},
$S:137}
B.b9p.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9m(x))},
$S:0}
B.b9m.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9q.prototype={
$0(){this.a.lY(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9r.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b9s.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9l(x,w))},
$S:36}
B.b9l.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eC(this.b)},
$S:0}
B.b9t.prototype={
$1(d){},
$S:215}
B.b9u.prototype={
$1(d){this.a.wK()},
$S:36}
B.b9P.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.SJ()},
$S:40}
B.b9Q.prototype={
$1(d){this.a.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.b9R.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a29("offre",d)},
$S:1082}
B.b9S.prototype={
$1(d){this.a.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.b9E.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9B.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aT(Date.now(),0,!1)
x.CW=C.U},
$S:0}
B.b9C.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9D.prototype={
$1(d){var x=this.a.c
if(x!=null)A.T(x,!1).cf()},
$S:6}
B.b9O.prototype={
$1(d){return A.B(y.N,y.z)},
$S:213}
B.b9g.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b9e.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b9f.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b9j.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9d.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e0,x,x,x),v=this.a,u=A.du(A.e(v,x,x,x,x,x,C.e0,x,x,x),x,C.r,x,x,C.I)
return A.bD(A.a([A.aU(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b9b(d),x,x),A.aU(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b9c(v,d),x,x)],y.p),D.qm,u,x,w)},
$S:7}
B.b9b.prototype={
$0(){return A.T(this.a,!1).cf()},
$S:0}
B.b9c.prototype={
$0(){var x,w,v=null
A.zn(new A.rv(this.a))
x=this.b
A.T(x,!1).cf()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.P(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b9h.prototype={
$0(){},
$S:0}
B.b9i.prototype={
$0(){},
$S:0}
B.b9w.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.T(w,!1).cf()
x.G3()},
$S:0}
B.b9x.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.T(w,!1).cf()
x.G6()},
$S:0}
B.b9y.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.T(w,!1).cf()
x.FN()},
$S:0}
B.b9z.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.T(w,!1).MB().bi(0,new B.b9v(x),y.H)},
$S:0}
B.b9v.prototype={
$1(d){return this.a.alS()},
$S:12}
B.b9A.prototype={
$1(d){return A.fu(!0,A.I(this.a,C.m,C.f,C.H),C.O,!0)},
$S:169}
B.b9T.prototype={
$2(d,e){if(!d)this.a.IC()},
$S:367}
B.bFG.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c6t(A.a4(u,u,C.j,u,u,new A.ag(u,u,A.c6(C.u.b5(t*(1-s)),3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a4(u,u,C.j,u,u,new A.ag(u,u,A.c6(C.u,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eN(C.W,A.a([s,w,e],y.p),C.i,C.br,u)},
$S:1083}
B.bSh.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aJ(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1084}
B.aXo.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.R(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXp.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aO6(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXq.prototype={
$1(d){var x
if(d===D.Ob){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXn.prototype={
$0(){var x=this.a
if(x.ay){x.Ch()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.azE.prototype={
$1(d){return this.a.a4_()},
$S:21}
B.azF.prototype={
$0(){var x=this.a
if(!x.e)x.FX()},
$S:0}
B.bSW.prototype={
$1(d){return d.length!==0},
$S:9}
B.aNv.prototype={
$1(d){return this.a.push(B.bWD(d))},
$S:21}
B.aNw.prototype={
$1(d){return this.a.push(B.bWD(d))},
$S:21}
B.aNs.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aNt.prototype={
$1(d){},
$S:25}
B.aNu.prototype={
$1(d){},
$S:25}
B.aNh.prototype={
$0(){return!1},
$S:34}
B.aNi.prototype={
$0(){return!1},
$S:34}
B.aNj.prototype={
$1(d){J.fw(d,new B.aNg(this.a))},
$S:137}
B.aNg.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:45}
B.aSg.prototype={
$1(d){},
$S:25}
B.aSh.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ic(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aSi.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.czr(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bZX())switch(w.cx.a){case 0:w.cy=D.Og
break
case 1:w.cy=D.Oh
break
case 3:w.cy=D.Oi
break
case 5:w.cy=D.Oe
break
case 6:w.cy=D.Of
break
case 7:w.cy=D.uH
break
default:break}},
$S:37}
B.aSj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.czs(w.iceGatheringState)},
$S:37}
B.aSk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cBJ(w.signalingState)},
$S:37}
B.aSl.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.cBf(w.connectionState)},
$S:37}
B.aSm.prototype={
$1(d){},
$S:37}
B.aSn.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bWD(d.track)
w=d.streams
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
v=J.cP(w,new B.aSf(v),y.h)
u.$1(new B.SG(A.F(v,!0,v.$ti.i("aA.E")),x))}},
$S:25}
B.aSf.prototype={
$1(d){return new B.ol(d,d.id,this.a.as)},
$S:z+7}
B.aSo.prototype={
$2(d,e){var x,w,v=y.M.a(A.Es(d)),u=A.B(y.N,y.z)
for(x=v.ged(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.k(0,J.m(w.a),w.b)}this.a.push(new B.UG(d.id,d.type,u))},
$S:1085}
B.aSs.prototype={
$1(d){var x,w="id",v=y.f.a(A.Es(d)),u=J.dg(v)
if(u.av(v,w))u.k(v,w,C.e.B(A.iD(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ib(x)},
$S:z+8}
B.aSr.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Es(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bf(j)
x=d.maxFramerate
x=x==null?o:A.bf(x)
w=d.minBitrate
w=w==null?o:A.bf(w)
v=d.numTemporalLayers
v=v==null?o:A.bf(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bf(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.R(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cbx(p.h(0,"priority"))
l=k==null?D.uI:k
this.a.push(new B.Id(q,r,s,u,t,v,w,x,j,l,B.cbx(p.h(0,"networkPriority"))))},
$S:21}
B.aSq.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bf(v)
u=d.parameters
u=u==null?s:A.Es(u)
t=y.z
t=A.R(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abc())},
$S:21}
B.aSt.prototype={
$1(d){var x,w,v=A.B(y.N,y.z)
v.k(0,"active",d.b)
x=d.a
if(x!=null)v.k(0,"rid",x)
x=d.c
if(x!=null)v.k(0,"maxBitrate",x)
x=d.e
if(x!=null)v.k(0,"maxFramerate",x)
x=d.d
if(x!=null)v.k(0,"minBitrate",x)
x=d.f
if(x!=null)v.k(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.k(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.k(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.k(0,"ssrc",x)
x=$.cfC()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bT3.prototype={
$1(d){return J.iH(self.window.navigator.userAgent,A.bR(d,!1,!1))},
$S:9}
B.aSz.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].X(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aeb(t)
v=y.bU.c
w.push(A.hv(t,"canplay",new B.aSv(x),!1,v))
w.push(A.hv(t,"resize",new B.aSw(x),!1,v))
w.push(A.hv(t,"error",new B.aSx(t),!1,v))
w.push(A.hv(t,"ended",new B.aSy(),!1,v))
return t},
$S:152}
B.aSv.prototype={
$1(d){this.a.aoh()},
$S:21}
B.aSw.prototype={
$1(d){this.a.aoh()},
$S:21}
B.aSx.prototype={
$1(d){var x,w,v=this.a.error
A.pf("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Js.h(0,A.ap(v,"code"))
x.toString
w=!J.q(A.ap(v,"message"),"")?A.ap(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ow(x,C.Jr.h(0,A.ap(v,"code")),w,null))},
$S:32}
B.aSy.prototype={
$1(d){},
$S:21}
B.aSA.prototype={
$0(){},
$S:0}
B.aSC.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSB.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHy("RTCVideoRenderer-"+w.Q)
else w=A.a4(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.bG(A.a4(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1086}
B.aGJ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.i0(w.glZ(w),new B.aGI(v),w.grv())},
$S:0}
B.aGI.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ako()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bde.prototype={
$1(d){},
$S:24}
B.ayy.prototype={
$1(d){this.a.da(0,this.b)},
$S:25}
B.ayz.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hE(new B.JT("Failed to connect WebSocket"))
else this.b.afq(1006,"error")},
$S:25}
B.ayA.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cw("data")
if(typeof x==="string")w.b=new B.Jq(A.bN(x))
else if(typeof x==="object"&&A.c3B(y.m.a(x),"ArrayBuffer"))w.b=new B.F3(A.R3(y.R.a(x),0,null))
else throw A.l(A.ak("unexpected message type: "+J.aC(x).j(0)))
v.D(0,w.bd())},
$S:32}
B.ayB.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.afq(d.code,d.reason)},
$S:25}
B.av4.prototype={
$1(d){var x=d.b,w=this.a
new A.d0(x,A.x(x).i("d0<1>")).dk(new B.av1(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.d0(x,A.x(x).i("d0<1>")).bnN(new B.av2(d),new B.av3(w,d))
w.f.dm(0)},
$S:z+10}
B.av1.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jq
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.D(0,w)
break $label0$0}x=d instanceof B.F3
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.D(0,v)
break $label0$0}if(d instanceof B.Ft){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.az(0)}}},
$S:z+11}
B.av2.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ad(B.bXQ())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ac_(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ac_(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aW("Cannot send "+J.aC(d).j(0))
throw A.l(t)}}catch(r){if(!(A.a6(r) instanceof B.JS))throw r}},
$S:16}
B.av3.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xV(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a6(q) instanceof B.JS))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.av5.prototype={
$1(d){var x,w=d instanceof A.Vq?d:new B.aff(J.m(d)),v=this.a
v.f.hE(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iT(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:37};(function aliases(){var x=B.G3.prototype
x.aBz=x.az
x=B.a2j.prototype
x.aFi=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XE.prototype,"gao8","ao9",2)
w(v,"galv","IC",0)
w(v,"galR","alS",1)
w(v,"gaew","PU",0)
w(v,"gaev","PT",0)
w(v,"gaet","PR",0)
w(v,"gaeu","G3",0)
w(v,"gaex","PV",0)
w(v,"gaky","b0t",1)
x(v=B.a57.prototype,"gb4w","b4x",6)
w(v,"gb2J","a4_",1)
w(B.SH.prototype,"ge1","l",0)
w(B.SK.prototype,"gb_i","b_j",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.G3,B.awk,B.IY,B.a5s,B.aXm,B.a57,B.a8K,B.aSd,B.QH,B.Hk,B.aNf,B.SE,B.SF,B.aSu,B.adJ,B.Yl,B.adI,B.zb,B.ul,B.JT,B.aff,B.Ic,B.bXb,B.abc,B.Id,B.Ib,B.aSp,B.C9,B.UG,B.SG,B.SI])
v(B.Uh,A.fN)
w(A.zo,[B.aYs,B.bRO,B.b9V,B.b9U,B.b9I,B.b9G,B.b9J,B.b9K,B.b9F,B.b9k,B.b9n,B.b9p,B.b9m,B.b9q,B.b9r,B.b9l,B.b9E,B.b9B,B.b9C,B.b9g,B.b9e,B.b9f,B.b9j,B.b9b,B.b9c,B.b9h,B.b9i,B.b9w,B.b9x,B.b9y,B.b9z,B.aXn,B.azF,B.aNh,B.aNi,B.aSA,B.aSC,B.aGJ,B.aGI,B.av3])
w(A.pw,[B.aYt,B.bRP,B.awm,B.b9H,B.b9L,B.b9M,B.b9N,B.b9o,B.b9s,B.b9t,B.b9u,B.b9P,B.b9Q,B.b9R,B.b9S,B.b9D,B.b9O,B.b9d,B.b9v,B.b9A,B.bSh,B.aXo,B.aXp,B.aXq,B.azE,B.bSW,B.aNv,B.aNw,B.aNs,B.aNt,B.aNu,B.aNj,B.aSg,B.aSh,B.aSi,B.aSj,B.aSk,B.aSl,B.aSm,B.aSn,B.aSf,B.aSs,B.aSr,B.aSq,B.aSt,B.bT3,B.aSz,B.aSv,B.aSw,B.aSx,B.aSy,B.bde,B.ayy,B.ayz,B.ayA,B.ayB,B.av4,B.av1,B.av2,B.av5])
w(A.a0,[B.vN,B.Lj,B.SJ])
w(A.a5,[B.XE,B.a2j,B.SK])
w(A.NN,[B.b9T,B.bFG,B.aNg,B.aSo,B.aSB])
w(A.Z,[B.ahz,B.WF,B.y5])
v(B.ami,B.a2j)
v(B.aSe,B.aSd)
v(B.ol,B.QH)
v(B.a9g,B.Hk)
v(B.QG,B.aNf)
v(B.abb,B.SE)
v(B.abd,B.SF)
v(B.bXc,B.aSu)
v(B.SH,A.dw)
w(B.adJ,[B.a7u,B.av0])
w(B.ul,[B.Jq,B.F3,B.Ft])
v(B.JS,B.JT)
v(B.arx,B.G3)
w(A.ajd,[B.x7,B.SD,B.x5,B.ni,B.abe,B.x6])
x(B.a2j,A.eY)})()
A.ar7(b.typeUniverse,JSON.parse('{"G3":{"ea":["1"]},"Uh":{"fN":["1","2"],"fN.S":"1","fN.T":"2"},"Lj":{"a0":[],"n":[]},"vN":{"a0":[],"n":[]},"XE":{"a5":["vN"]},"ahz":{"Z":[],"n":[]},"WF":{"Z":[],"n":[]},"y5":{"Z":[],"n":[]},"ami":{"a5":["Lj"]},"ol":{"QH":[]},"a9g":{"Hk":[]},"abb":{"SE":[]},"abd":{"SF":[]},"SH":{"dw":["SI"],"b_":[]},"SJ":{"a0":[],"n":[]},"SK":{"a5":["SJ"]},"Yl":{"ea":["1"]},"zb":{"bXP":[]},"Jq":{"ul":[]},"F3":{"ul":[]},"Ft":{"ul":[]},"JT":{"bj":[]},"JS":{"bj":[]},"arx":{"ea":["@"]},"aff":{"bj":[]}}'))
A.c7X(b.typeUniverse,JSON.parse('{"G3":1,"Yl":1,"adJ":1}'))
var y=(function rtii(){var x=A.av
return{b:x("zb"),L:x("bj"),_:x("au<@>"),x:x("au<~>"),T:x("C<ai<o,K>>"),t:x("C<ai<o,@>>"),Q:x("C<Hk>"),B:x("C<abc>"),O:x("C<Id>"),o:x("C<UG>"),d:x("C<jf<@>>"),s:x("C<o>"),p:x("C<n>"),r:x("C<a1?>"),m:x("ay"),M:x("Qo<a1?,a1?>"),l:x("E<ay>"),F:x("E<ai<o,@>>"),J:x("E<UG>"),j:x("E<@>"),I:x("E<w>"),P:x("ai<o,@>"),f:x("ai<@,@>"),E:x("QH"),G:x("Hk"),h:x("ol"),R:x("q8"),a:x("bn"),K:x("a1"),W:x("Ib"),Y:x("SE"),e:x("SF"),v:x("C9"),Z:x("adI<a1?>"),N:x("o"),i:x("qJ"),k:x("fO"),D:x("ul"),U:x("aj<o>"),g:x("dq<IY>"),n:x("dq<~>"),V:x("bb<zb>"),u:x("bb<@>"),w:x("bb<~>"),bU:x("XL<ay>"),C:x("p4<ay>"),cF:x("aB<zb>"),c:x("aB<@>"),d4:x("aB<~>"),q:x("E4"),y:x("K"),z:x("@"),S:x("w"),A:x("ay?"),cO:x("ai<o,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qm=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a0L=new B.a5s(C.bK)
D.a4h=new A.U(8,20,8,20)
D.a4B=new A.fd(1,C.by,C.vy,null)
D.B3=new A.a8(57639,"MaterialIcons",null,!1)
D.a5X=new A.a8(58337,"MaterialIcons",null,!1)
D.a5Y=new A.a8(58341,"MaterialIcons",null,!1)
D.a65=new A.a8(58721,"MaterialIcons",null,!0)
D.a6a=new A.a8(58888,"MaterialIcons",null,!1)
D.a6c=new A.a8(59048,"MaterialIcons",null,!1)
D.a6d=new A.a8(59049,"MaterialIcons",null,!1)
D.a8G=new A.an(C.rJ,null,C.h,null,null)
D.a8F=new A.an(C.rJ,28,C.h,null,null)
D.a6i=new A.a8(61044,"MaterialIcons",null,!1)
D.a8R=new A.an(D.a6i,null,C.h,null,null)
D.Bg=new A.a8(58923,"MaterialIcons",null,!1)
D.a8U=new A.an(D.Bg,null,C.h,null,null)
D.a8T=new A.an(D.Bg,20,C.h,null,null)
D.aiC=A.a(x([1,2,4,8,16]),A.av("C<w>"))
D.DW=A.a(x([]),y.Q)
D.JM=new A.fM("FlutterWebRTC.Method",C.bi,null)
D.axV=new B.ni(0,"RTCIceConnectionStateNew")
D.axW=new B.ni(1,"RTCIceConnectionStateChecking")
D.axX=new B.ni(2,"RTCIceConnectionStateCompleted")
D.axY=new B.ni(3,"RTCIceConnectionStateConnected")
D.axZ=new B.ni(4,"RTCIceConnectionStateCount")
D.Ob=new B.ni(5,"RTCIceConnectionStateFailed")
D.ay_=new B.ni(6,"RTCIceConnectionStateDisconnected")
D.Oc=new B.ni(7,"RTCIceConnectionStateClosed")
D.Od=new B.SD(0,"RTCIceGatheringStateNew")
D.ay0=new B.SD(1,"RTCIceGatheringStateGathering")
D.ay1=new B.SD(2,"RTCIceGatheringStateComplete")
D.uH=new B.x5(0,"RTCPeerConnectionStateClosed")
D.Oe=new B.x5(1,"RTCPeerConnectionStateFailed")
D.Of=new B.x5(2,"RTCPeerConnectionStateDisconnected")
D.Og=new B.x5(3,"RTCPeerConnectionStateNew")
D.Oh=new B.x5(4,"RTCPeerConnectionStateConnecting")
D.Oi=new B.x5(5,"RTCPeerConnectionStateConnected")
D.Oj=new B.x6(0,"veryLow")
D.uI=new B.x6(1,"low")
D.Ok=new B.x6(2,"medium")
D.Ol=new B.x6(3,"high")
D.ay2=new B.x7(0,"RTCSignalingStateStable")
D.ay3=new B.x7(1,"RTCSignalingStateHaveLocalOffer")
D.ay4=new B.x7(2,"RTCSignalingStateHaveRemoteOffer")
D.ay5=new B.x7(3,"RTCSignalingStateHaveLocalPrAnswer")
D.ay6=new B.x7(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Om=new B.x7(5,"RTCSignalingStateClosed")
D.ay7=new B.SI(0,0,0)
D.uJ=new B.abe(0,"RTCVideoViewObjectFitContain")
D.On=new B.abe(1,"RTCVideoViewObjectFitCover")
D.w1=new A.z(!0,C.ax,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aFF=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bYS=null
$.c6X=!1
$.c55=1
$.cC9=A.R(["very-low",D.Oj,"low",D.uI,"medium",D.Ok,"high",D.Ol],y.N,A.av("x6"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cFZ","aur",()=>new B.aSe())
x($,"cE_","bZX",()=>C.c.q(A.ap(A.ap(A.ap(A.bZB(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cL0","cfC",()=>A.R([D.Oj,"very-low",D.uI,"low",D.Ok,"medium",D.Ol,"high"],A.av("x6"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"7GNpWF6v/k4paC+9uWZxzjTMLgk=");