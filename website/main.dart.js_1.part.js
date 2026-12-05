((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G3:function G3(){},Ui:function Ui(d){this.$ti=d},aYq:function aYq(d){this.a=d},aYr:function aYr(d,e){this.a=d
this.b=e},
c9D(d){var x
B.bQw()
if(d.length===0)return
x=A.bO(new B.bRc(d))
self.window.addEventListener("beforeunload",x)
$.bYh=new B.bRb(x)},
bQw(){var x=$.bYh
if(x!=null)x.$0()
$.bYh=null},
bRc:function bRc(d){this.a=d},
bRb:function bRb(d){this.a=d},
awk(d){var x,w,v=new B.awl(),u=J.N(d),t=u.h(d,"id")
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
return new B.awj(t,x,w)},
bWM(d){var x,w,v,u=J.N(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.jX(t,y.N,y.z):C.aN
if(u.h(d,"cree_le")!=null)A.cg(J.m(u.h(d,"cree_le")))
return new B.IX(s,x,w,v)},
chN(d){var x,w,v,u,t,s,r=J.N(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a0z
x=A.a([],y.t)
for(r=J.aa(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.jX(s,u,t))}return new B.a5s(x)},
cav(d){var x=J.N(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pd(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.any(w,v)},
cx1(d){var x,w,v=J.N(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anC(u,A.jo(w)?w:null,v)},
awj:function awj(d,e,f){this.a=d
this.c=e
this.w=f},
awl:function awl(){},
IX:function IX(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5s:function a5s(d){this.a=d},
atV(d){return B.cxX(d)},
cxX(d){var x=0,w=A.k(y.y),v
var $async$atV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atV,w)},
c1O(d,e,f,g,h,i,j,k,l,m){return new B.vL(f,m,h,l,i,d,j,k,e,g,null)},
c6F(d,e,f,g,h,i,j,k,l,m,n){return new B.ahz(e,g,f,d,n,k,j,i,h,l,m,null)},
c8v(d,e){var x=null
return new A.O(C.mA,A.e(d.toUpperCase(),x,2,C.a_,x,x,A.Q(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
vL:function vL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XF:function XF(d,e){var _=this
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
b9T:function b9T(d){this.a=d},
b9S:function b9S(){},
b9F:function b9F(d){this.a=d},
b9G:function b9G(d){this.a=d},
b9E:function b9E(d){this.a=d},
b9H:function b9H(d){this.a=d},
b9I:function b9I(){},
b9J:function b9J(d){this.a=d},
b9D:function b9D(d,e){this.a=d
this.b=e},
b9K:function b9K(){},
b9L:function b9L(d){this.a=d},
b9i:function b9i(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9m:function b9m(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9o:function b9o(d){this.a=d},
b9p:function b9p(d){this.a=d},
b9q:function b9q(d){this.a=d},
b9j:function b9j(d,e){this.a=d
this.b=e},
b9r:function b9r(){},
b9s:function b9s(d){this.a=d},
b9N:function b9N(d){this.a=d},
b9O:function b9O(d){this.a=d},
b9P:function b9P(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9C:function b9C(d){this.a=d},
b9z:function b9z(d,e){this.a=d
this.b=e},
b9A:function b9A(d){this.a=d},
b9B:function b9B(d){this.a=d},
b9M:function b9M(){},
b9e:function b9e(d,e){this.a=d
this.b=e},
b9c:function b9c(d,e){this.a=d
this.b=e},
b9d:function b9d(d,e){this.a=d
this.b=e},
b9h:function b9h(d){this.a=d},
b9b:function b9b(d){this.a=d},
b99:function b99(d){this.a=d},
b9a:function b9a(d,e){this.a=d
this.b=e},
b9f:function b9f(){},
b9g:function b9g(){},
b9u:function b9u(d){this.a=d},
b9v:function b9v(d){this.a=d},
b9w:function b9w(d){this.a=d},
b9x:function b9x(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9y:function b9y(d){this.a=d},
b9R:function b9R(d){this.a=d},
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
WG:function WG(d,e){this.c=d
this.a=e},
y2:function y2(d,e,f,g,h,i){var _=this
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
amh:function amh(d,e){var _=this
_.d=$
_.e2$=d
_.be$=e
_.c=_.a=null},
bF2:function bF2(d,e){this.a=d
this.b=e},
a2k:function a2k(){},
cAR(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.aa(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bq(j,"video/"))m=C.d.bZ(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bI(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bI(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bI(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bI(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bI(k.h(0,"jitter"))
if(r==null)r=d
i=A.bI(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bI(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bI(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bI(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bI(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.R(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c9N(d){var x=new B.bRF(),w=J.N(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aO(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bRF:function bRF(){},
aXk:function aXk(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXm:function aXm(d){this.a=d},
aXn:function aXn(d){this.a=d},
aXo:function aXo(d){this.a=d},
aXl:function aXl(d){this.a=d},
a57:function a57(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azD:function azD(d){this.a=d},
azE:function azE(d){this.a=d},
ca2(d){var x=y.U,w=A.F(new A.aj(A.a(d.split(" "),y.s),new B.bSj(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gS(w),0).toUpperCase()
return(J.p(C.b.gS(w),0)+J.p(C.b.gaw(w),0)).toUpperCase()},
bSj:function bSj(){},
a8L:function a8L(){this.a=null},
aSc:function aSc(){},
ol:function ol(d,e){this.e=d
this.b=e},
aNt:function aNt(d){this.a=d},
aNu:function aNu(d){this.a=d},
bW1(d){var x=new B.a9h(d)
x.aGo(d)
return x},
a9h:function a9h(d){this.d=d
this.c=null},
aNq:function aNq(d){this.a=d},
aNr:function aNr(d){this.a=d},
aNs:function aNs(d){this.a=d},
QH:function QH(){},
aNf:function aNf(){},
aNg:function aNg(){},
aNh:function aNh(d){this.a=d},
aNe:function aNe(d){this.a=d},
cn3(d,e){var x=y.N
x=new B.abc(d,e,A.B(x,y.E),A.B(x,y.z))
x.aGy(d,e)
return x},
abc:function abc(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSe:function aSe(d){this.a=d},
aSf:function aSf(d){this.a=d},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
aSi:function aSi(d){this.a=d},
aSj:function aSj(d){this.a=d},
aSk:function aSk(d){this.a=d},
aSl:function aSl(d){this.a=d},
aSd:function aSd(d){this.a=d},
aSm:function aSm(d){this.a=d},
cn6(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>"))
x=J.cO(x,new B.aSq(),y.W)
return A.F(x,!0,x.$ti.i("aA.E"))},
cn5(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aSp(w))
return w},
cn4(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aSo(w))
return w},
aSq:function aSq(){},
aSp:function aSp(d){this.a=d},
aSo:function aSo(d){this.a=d},
abe:function abe(d){this.a=d},
aSr:function aSr(){},
bWB:function bWB(d){this.a=d},
cze(){return C.b.mY(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bSr())!==-1},
bSr:function bSr(){},
c4u(){var x=A.a([],y.d),w=$.c4v
$.c4v=w+1
return new B.SI(w,x,D.axW,$.af())},
SI:function SI(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aSx:function aSx(d){this.a=d},
aSt:function aSt(d){this.a=d},
aSu:function aSu(d){this.a=d},
aSv:function aSv(d){this.a=d},
aSw:function aSw(){},
bWC(d,e,f){return new B.SK(d,f,e,null)},
SK:function SK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SL:function SL(){this.c=this.a=null},
aSy:function aSy(){},
aSA:function aSA(d){this.a=d},
aSz:function aSz(d){this.a=d},
c2q(d,e,f,g){var x,w={}
w.a=d
x=new B.a7v(g.i("a7v<0>"))
x.aG4(e,f,w,g)
return x},
a7v:function a7v(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGH:function aGH(d,e){this.a=d
this.b=e},
aGG:function aGG(d){this.a=d},
Ym:function Ym(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bdc:function bdc(){},
adJ:function adJ(d){this.b=this.a=$
this.$ti=d},
adK:function adK(){},
bUK(d,e){return B.cgQ(d,e)},
cgQ(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bUK=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.XF("ws")&&!d.XF("wss"))throw A.l(A.fn(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.z8(r,A.ix(null,null,null,!1,y.D))
u=new A.aB($.aG,y.cF)
p=new A.bc(u,y.V)
if(J.q(r.readyState,1))p.da(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hB(new B.JS("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p4(r,"open",!1,y.C).gS(0).bi(0,new B.ayx(p,q),y.H)
t=y.C
s=y.H
new A.p4(r,"error",!1,t).gS(0).bi(0,new B.ayy(p,q),s)
A.hw(r,"message",new B.ayz(q),!1,y.m)
new A.p4(r,"close",!1,t).gS(0).bi(0,new B.ayA(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bUK,w)},
z8:function z8(d,e){this.a=d
this.b=e},
ayx:function ayx(d,e){this.a=d
this.b=e},
ayy:function ayy(d,e){this.a=d
this.b=e},
ayz:function ayz(d){this.a=d},
ayA:function ayA(d,e){this.a=d
this.b=e},
bXg(){return new B.JR("Connection Closed")},
uj:function uj(){},
Jp:function Jp(d){this.a=d},
F3:function F3(d){this.a=d},
Ft:function Ft(d,e){this.a=d
this.b=e},
JS:function JS(d){this.a=d},
JR:function JR(d){this.a=d},
cg9(d){var x=null,w=$.aG,v=new B.adJ(y.Z),u=y.X,t=A.ix(x,x,x,!0,u),s=A.ix(x,x,x,!0,u)
v.a=B.c2q(new A.d0(s,A.x(s).i("d0<1>")),new A.LO(t),!0,u)
v.b=B.c2q(new A.d0(t,A.x(t).i("d0<1>")),new A.LO(s),!1,u)
v=new B.av_(new A.bc(new A.aB(w,y.d4),y.w),v)
v.aFP(d)
return v},
av_:function av_(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
av3:function av3(d){this.a=d},
av0:function av0(d){this.a=d},
av1:function av1(d){this.a=d},
av2:function av2(d,e){this.a=d
this.b=e},
av4:function av4(d){this.a=d},
arw:function arw(d,e){this.b=d
this.a=e},
afg:function afg(d){this.a=d},
cyP(d){switch(d){case"new":return D.axJ
case"checking":return D.axK
case"connected":return D.axM
case"completed":return D.axL
case"failed":return D.O2
case"disconnected":return D.axO
case"closed":return D.O3
case"count":return D.axN}return D.O3},
cyQ(d){switch(d){case"new":return D.O4
case"gathering":return D.axP
case"complete":return D.axQ}return D.O4},
cB6(d){switch(d){case"stable":return D.axR
case"have-local-offer":return D.axS
case"have-local-pranswer":return D.axU
case"have-remote-offer":return D.axT
case"have-remote-pranswer":return D.axV
case"closed":return D.Od}return D.Od},
cAD(d){switch(d){case"new":return D.O7
case"connecting":return D.O8
case"connected":return D.O9
case"closed":return D.uB
case"disconnected":return D.O6
case"failed":return D.O5}return D.uB},
caV(d){if(d==null)return null
return $.cBx.h(0,d)},
x4:function x4(d,e){this.a=d
this.b=e},
SE:function SE(d,e){this.a=d
this.b=e},
x2:function x2(d,e){this.a=d
this.b=e},
nj:function nj(d,e){this.a=d
this.b=e},
abf:function abf(d,e){this.a=d
this.b=e},
x3:function x3(d,e){this.a=d
this.b=e},
aSb:function aSb(){},
QI:function QI(){},
Hj:function Hj(){},
aNd:function aNd(){},
Ib:function Ib(d,e,f){this.a=d
this.b=e
this.c=f},
SF:function SF(){},
bWA:function bWA(){},
abd:function abd(){},
Ic:function Ic(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ia:function Ia(){},
aSn:function aSn(d){this.d=d},
SG:function SG(){},
aSs:function aSs(){},
C8:function C8(d,e){this.a=d
this.b=e},
UH:function UH(d,e){this.b=d
this.d=e},
SH:function SH(d,e){this.b=d
this.c=e},
SJ:function SJ(d,e,f){this.a=d
this.b=e
this.c=f},
bYA(){var x=0,w=A.k(y.H),v
var $async$bYA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bYA,w)},
bVE(d){var x=0,w=A.k(y.y)
var $async$bVE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bVE,w)},
a9y(d){var x=0,w=A.k(y.H),v
var $async$a9y=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1O("enableSpeakerphone",A.R(["enable",d],y.N,v),v,v),$async$a9y)
case 2:return A.i(null,w)}})
return A.j($async$a9y,w)},
aPg(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aPg=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.jX(y.f.a(A.Es(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Uq(0,u),$async$aPg)
case 5:case 4:v=A.dl(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aPg,w)},
b1O(d,e,f,g){return B.cqt(d,e,f,g,f.i("0?"))},
cqt(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1O=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1N(),$async$b1O)
case 3:v=D.JC.cb(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1O,w)},
b1N(){var x=0,w=A.k(y.H),v,u
var $async$b1N=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c6k?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.JC.cb("initialize",A.R(["options",A.B(v,u)],v,u),!1,y.H),$async$b1N)
case 4:$.c6k=!0
case 3:return A.i(null,w)}})
return A.j($async$b1N,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G3.prototype={
D(d,e){this.a.D(0,e)},
dS(d,e){this.a.dS(d,e)},
az(d){return this.a.az(0)},
$ieb:1}
B.Ui.prototype={
kG(d){var x=A.cw("subscription"),w=A.ix(new B.aYq(x),null,null,!0,this.$ti.y[1])
x.b=d.hZ(new B.aYr(this,w),w.gq_(w),w.gru())
return new A.d0(w,A.x(w).i("d0<1>"))}}
B.awj.prototype={}
B.IX.prototype={}
B.a5s.prototype={}
B.vL.prototype={
T(){return new B.XF(A.b8(y.N),C.U)}}
B.XF.prototype={
Y(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a5()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXk(B.c4u(),B.c4u())
o.d!==$&&A.aD()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a57(new A.dp(n,n,y.g),new A.dp(n,n,y.n))
o.e!==$&&A.aD()
o.e=v
x.ch=new B.b9T(o)
o.fx=!0
u=new B.a8L()
o.fr!==$&&A.aD()
o.fr=u
t=w.x
if(t!=null){s=$.jp()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jp()
s=o.r
r=w.e
p=w.d
t.bhE(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.T9()
return}if(x.f)u.t7("assets/audio/tonalite-appel.wav")
o.r4()},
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
if(x.fx)w.hm()
w=$.jp()
if(!(w.r&&w.a===x.r&&!x.y)){B.bQw()
w=x.d
w===$&&A.d()
w.hm()
w=x.e
w===$&&A.d()
w.L7()}x.ab()},
T9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$T9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.gta()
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
s.CW=new A.aT(o,0,!1).eB(n)}B.c9D(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bk("/messagerie/appels/"+s.r+"/signaux"),$async$T9)
case 7:r=e
for(o=J.aa(r),n=s.f;o.t();){q=o.gH(o)
p=B.bWM(q)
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
n.f=new B.b9F(s)
n.r=new B.b9G(s)
n.w=new B.b9H(s)
s.z=!0
if(o)s.p(new B.b9I())
s.db=A.iV(C.co,new B.b9J(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.cc(n,A.x(n).i("cc<1>")).dl(s.gao0())
o=o.w
s.dy=new A.cc(o,A.x(o).i("cc<1>")).dl(new B.b9K())
s.cx=A.iV(C.eJ,new B.b9L(s))
s.wJ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$T9,w)},
aO7(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.da(C.ed,new B.b9i(this))},
r4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r4=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$r4)
case 10:r=a0
j=s.r=B.awk(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Df(j.c),$async$r4)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jp()
i.bhr(j)
B.c9D(s.r)
if(s.a.f)i.VE()
q=B.awk(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lY(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.gta()
f="ice"
s.a.toString
j=$.al()
p=j.Wu()
o=s.HR()
x=12
return A.c(p,$async$r4)
case 12:n=a0
m=B.chN(n)
x=15
return A.c(o,$async$r4)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b9l(s))
x=16
return A.c(A.iO(C.k1,null,y.z),$async$r4)
case 16:if(s.c==null){x=1
break}s.lY(null)
x=1
break
case 14:s.aO7()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vA(A.R(["iceServers",m.a],y.N,y.z),h),$async$r4)
case 17:j.f=new B.b9m(s)
j.r=new B.b9n(s)
j.w=new B.b9o(s)
if(s.c==null){x=1
break}s.p(new B.b9p(s))
i.bo3()
s.db=A.iV(C.co,new B.b9q(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.cc(i,A.x(i).i("cc<1>")).dl(s.gao0())
i=j.w
s.dy=new A.cc(i,A.x(i).i("cc<1>")).dl(new B.b9r())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.ap(l)!==0){s.a.toString
$.al()
j.Vb(C.d.pf("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.iV(C.eJ,new B.b9s(s))
s.wJ()
u=2
x=6
break
case 4:u=3
e=t
k=A.a6(e)
if(s.c==null){x=1
break}A.pf().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayE(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cj?k.a:s.aYy(f)
j.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lY(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$r4,w)},
aYy(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HR(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$HR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a11(),$async$HR)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.E4(s.a.d==="video"||s.at),$async$HR)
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
return A.j($async$HR,w)},
a11(){var x=0,w=A.k(y.y),v,u=this
var $async$a11=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atV(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a11,w)},
wJ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wJ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bk("/messagerie/appels/"+s.r+"/signaux"),$async$wJ)
case 7:r=e
for(p=J.aa(r);p.t();){q=p.gH(p)
s.ao1(B.bWM(q))}u=2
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
return A.j($async$wJ,w)},
ao1(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.II(d)
break
case"reponse":if(!t.a.f)return
v=B.cav(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Up(A.R(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.b9N(t),y.a).hh(new B.b9O(t))
break
case"candidat_ice":u=B.cx1(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.Uk(A.R(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.CK().bi(0,new B.b9P(t),y.a).hh(new B.b9Q(t))
break
case"refuse":t.lY(A.b("Appel refus\xe9"))
break
case"annule":t.lY(A.b("Appel annul\xe9"))
break
case"termine":t.lY(A.b("Appel termin\xe9"))
break}},
II(d){return this.b57(d)},
b57(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$II=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.cav(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.d.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.rv(),$async$II)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9C(s))
$.jp().atZ("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.CL(A.R(["sdp",o.a,"type",o.b],y.N,y.z)),$async$II)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.SE()
s.a24("reponse",r)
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
return A.j($async$II,w)},
SE(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$SE=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.e7()
u.p(new B.b9z(u,!1))
t=$.jp()
t.bq9()
s=u.Q
t.a98(u.as,s)
B.bYA()
case 1:return A.i(v,w)}})
return A.j($async$SE,w)},
wE(d,e,f){return this.aPK(d,e,f)},
a24(d,e){return this.wE(d,e,!0)},
aPK(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wE=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.arZ(t.r,e,d),$async$wE)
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
return A.j($async$wE,w)},
Iw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Iw=A.f(function(d,e){if(d===1){t=e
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
return A.c(q.Lu(r,"termine"),$async$Iw)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bQw()
$.jp().NG()
r=s.c
if(r!=null)A.U(r,!1).cl()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Iw,w)},
alK(){var x=this
if(!x.x||x.y)return
$.jp().brG()
x.p(new B.b9A(x))
$.aQ.aR$.push(new B.b9B(x))},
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
w.Lu(x,"termine").hh(new B.b9M())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.P(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bQw()
$.jp().NG()
x=v.c
if(x!=null)A.U(x,!1).cl()},
PQ(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a04(u),$async$PQ)
case 2:if(v.c!=null)v.p(new B.b9e(v,u))
$.jp().a98(v.as,u)
return A.i(null,w)}})
return A.j($async$PQ,w)},
PP(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.PJ(!v.as),$async$PP)
case 2:u=$.jp()
t=v.Q
u.a98(v.as,t)
return A.i(null,w)}})
return A.j($async$PP,w)},
PJ(d){return this.aIf(d)},
aIf(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$PJ=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.Fb(d),$async$PJ)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a6(o)
A.pf().$1("Appel : haut-parleur impossible : "+A.ayE(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b9c(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$PJ,w)},
PN(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a00(u),$async$PN)
case 2:if(v.c!=null)v.p(new B.b9d(v,u))
$.jp().boe(u)
return A.i(null,w)}})
return A.j($async$PN,w)},
FY(){var x=0,w=A.k(y.H),v=this,u
var $async$FY=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Uw(),$async$FY)
case 2:return A.i(null,w)}})
return A.j($async$FY,w)},
anj(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jp()
if(w.x){u=A.b(v)
x=C.c.ar(w.CW.a,1e6)
return u+" "+(C.d.bC(C.c.j(C.c.ar(x,60)),2,"0")+":"+C.d.bC(C.c.j(C.c.ak(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PR(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PR=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.JL(),$async$PR)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b9h(u))
$.jp().atZ("video")
u.a24("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PR,w)},
FH(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$FH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Pc(),$async$FH)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bS(s)?A.b("Statistiques indisponibles pour cet appel."):B.c9N(s)
t=u.c
t.toString
x=4
return A.c(A.bD(null,null,!0,null,new B.b9b(r),t,null,!0,y.H),$async$FH)
case 4:case 1:return A.i(v,w)}})
return A.j($async$FH,w)},
G0(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$G0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ce(),$async$G0)
case 5:if(u.c!=null)u.p(new B.b9f())
x=1
break
case 4:x=6
return A.c(t.z_(),$async$G0)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b9g())
case 1:return A.i(v,w)}})
return A.j($async$G0,w)},
b0d(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8N,u,new B.b9u(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e2,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.b3(x?D.a60:D.a5W,C.h,u,u)
t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9v(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(v.x){t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8K,u,new B.b9w(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e2,u,u,u),u,u))
t.push(A.b5(!1,u,u,u,!0,u,u,!0,!1,D.a8z,u,new B.b9x(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.ek(D.qj,new B.b9y(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qM(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e8(p,B.bWC(o.e,!1,D.Oe),C.r,!1,p,q.gaeo(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aR)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bF(A.I(A.a([new B.Lj(x,v,u,56,p),C.T,B.c8v(x,22),C.u,A.e(q.anj(),p,p,p,p,p,D.vV,p,p,p)],y.p),C.m,C.f,C.I),p,p)}o=A.a([A.aaE(0,x),A.fX(p,A.mL(A.S(12),B.bWC(o.d,!0,D.Oe),C.b_),160,p,p,16,16,110),A.fX(p,new A.as(36,36,A.aO(!1,D.a8M,C.k,p,C.p,p,p,p,p,q.gaeo(),p,A.cr(C.a0w,p,p,p,p,C.O,C.cy,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fX(p,new B.WG(q.galJ(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fX(24,B.c6F(q.ay,!0,v,x,q.gaer(),q.gaen(),q.gaep(),q.gaeq(),q.gakq(),q.galm(),!0),p,p,0,0,p,p))
o=A.eN(C.bu,o,C.i,C.bq,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fX(p,A.tr(B.bWC(o.e,!1,D.uD),0),1,p,0,p,0,1))
if(q.x)v.push(A.fX(p,new B.WG(q.galJ(),p),p,p,16,p,16,p))
o=B.c8v(q.a.e,24)
u=A.e(q.anj(),p,p,p,p,p,D.vV,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ar(A.bF(new B.Lj(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.I(A.a([C.T,o,C.u,new A.O(C.mA,u,p),t,B.c6F(q.ay,!1,r,s,q.gaer(),q.gaen(),q.gaep(),q.gaeq(),q.gakq(),q.galm(),q.x),C.T],x),C.m,C.f,C.j))
v=A.eN(C.bu,v,C.i,C.bq,p)
o=v}return A.aRq(w,A.dZ(p,C.l,A.fu(!0,o,C.O,!0),p,p,p),new B.b9R(q),y.K)}}
B.ahz.prototype={
A(d){var x,w,v=this,u=null,t=A.S(28),s=A.ar(new B.y2(C.rH,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a62:D.a63,q=A.b("Appel vid\xe9o")
r=A.ar(new B.y2(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a5P:D.a5O
w=y.p
q=A.ab(A.a([s,r,A.ar(new B.y2(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.j)
x=A.b("Plus")
return A.a4(u,A.I(A.a([q,C.T,A.ab(A.a([A.ar(new B.y2(C.B3,!1,x,v.r?v.Q:u,u,u),1),A.ar(new B.y2(D.AZ,!1,A.b("Terminer"),v.as,C.eE,u),1),D.a4r],w),C.m,C.f,C.j)],w),C.m,C.f,C.I),C.k,u,u,new A.ag(D.qj,u,u,t,u,u,C.x),u,u,u,C.Ag,D.a47,u,u,u)}}
B.WG.prototype={
A(d){var x=null
return A.I(A.a([new A.as(48,48,A.aO(!1,D.a8y,C.k,x,C.p,x,x,x,x,this.c,x,A.cr(C.jR,x,x,x,x,C.O,C.cy,x)),x),C.a8,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Qi,x,x,x)],y.p),C.m,C.f,C.I)}}
B.y2.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.jR
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cr(s,t,t,t,t,C.O,C.cy,t)
return A.tr(A.I(A.a([new A.as(72,72,A.aO(!1,A.b3(u.c,x,t,30),C.k,t,C.p,t,t,t,t,r,t,v),t),C.u,A.e(u.e,t,t,t,t,t,D.aFt,C.a9,t,t)],y.p),C.m,C.f,C.I),w)}}
B.Lj.prototype={
T(){return new B.amh(null,null)}}
B.amh.prototype={
Y(){var x,w=this
w.a5()
x=A.c1(null,A.cF(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Np(0,!0)
w.d!==$&&A.aD()
w.d=x},
aY(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cF(0,0,x?1100:2400,0)
w.Np(0,!0)}},
l(){var x=this.d
x===$&&A.d()
x.l()
this.aF9()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.lH(v,x,v,t):A.lH(C.t,v,A.e(B.ca2(u.c),v,v,v,v,v,A.Q(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.as(r,r,A.hT(q,new B.bF2(w,s),u),v)}}
B.a2k.prototype={
l(){var x=this,w=x.be$
if(w!=null)w.R(0,x.gf3())
x.be$=null
x.ab()},
bH(){this.cC()
this.ct()
this.f4()}}
B.aXk.prototype={
E4(d){return this.bpR(d)},
bpR(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$E4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.ii(0),$async$E4)
case 3:$.auq()
s=y.N
r=A.R(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.R(["facingMode","user","width",A.R(["ideal",640],s,q),"height",A.R(["ideal",480],s,q),"frameRate",A.R(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.QH().zz(0,A.R(["audio",r,"video",q],s,y.z)),$async$E4)
case 4:p=f
u.b=p
t.szL(0,p)
case 1:return A.i(v,w)}})
return A.j($async$E4,w)},
vA(d,e){return this.bqF(d,e)},
bqF(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vA=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.ii(0),$async$vA)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.E4(e),$async$vA)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.auq().a75(d,A.B(y.N,y.z)),$async$vA)
case 6:t=v.a=g
s=u.F0(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Uh(0,p,u),$async$vA)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.Br(),$async$vA)
case 11:t.e=new B.aXm(v)
t.Q=new B.aXn(v)
t.d=new B.aXo(v)
return A.i(null,w)}})
return A.j($async$vA,w)},
aO_(d){var x,w,v,u=this
u.c=d
x=d.qM(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szL(0,d)
u.FS()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szL(0,d)
v=u.r
if(v!=null)v.$0()}}},
FS(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FS=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Oj(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aPg(n,s),$async$FS)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a6(l)
A.pf().$1("Appel : volume distant impossible : "+A.ayE(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$FS,w)},
Br(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Br=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.R(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cn6(o)
m=B.cn5(o)
B.cn4(o)
r=new B.aSn(m)
q=r.d
if(q==null||J.ap(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Ff(r),$async$Br)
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
return A.j($async$Br,w)},
CK(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$CK=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vm(0),$async$CK)
case 3:t=e
x=4
return A.c(s.Fd(0,t),$async$CK)
case 4:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$CK,w)},
CL(d){return this.bgH(d)},
bgH(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$CL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Fg(0,new B.C8(d.h(0,"sdp"),d.h(0,"type"))),$async$CL)
case 3:x=4
return A.c(s.Vj(0),$async$CL)
case 4:t=f
x=5
return A.c(s.Fd(0,t),$async$CL)
case 5:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$CL,w)},
Up(d){return this.bcG(d)},
bcG(d){var x=0,w=A.k(y.H),v=this,u
var $async$Up=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Fg(0,new B.C8(d.h(0,"sdp"),d.h(0,"type"))),$async$Up)
case 2:return A.i(null,w)}})
return A.j($async$Up,w)},
Uk(d){return this.bcp(d)},
bcp(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Uk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Uc(new B.Ib(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eF(d.h(0,"sdpMLineIndex")))),$async$Uk)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uk,w)},
a04(d){return this.azp(d)},
azp(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a04=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Oj(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slg(0,t)
return A.i(null,w)}})
return A.j($async$a04,w)},
Fb(d){return this.aze(d)},
aze(d){var x=0,w=A.k(y.H),v=this
var $async$Fb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9y(d),$async$Fb)
case 2:v.CW=d
x=3
return A.c(v.FS(),$async$Fb)
case 3:return A.i(null,w)}})
return A.j($async$Fb,w)},
a00(d){return this.az6(d)},
az6(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a00=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qM(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slg(0,d)
return A.i(null,w)}})
return A.j($async$a00,w)},
Uw(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Uw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qM(0)
if(s==null)s=D.DN
if(s.length===0){x=1
break}x=3
return A.c(B.bVE(C.b.gS(s)),$async$Uw)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uw,w)},
rv(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rv=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qM(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auq()
m=y.N
l=y.S
x=7
return A.c(new B.QH().zz(0,A.R(["audio",!1,"video",A.R(["facingMode","user","width",A.R(["ideal",640],m,l),"height",A.R(["ideal",480],m,l),"frameRate",A.R(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rv)
case 7:r=a2
q=J.c_N(r)
if(J.ap(q)===0){v=!1
x=1
break}p=J.fx(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dl(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cT(m,y.H),$async$rv)
case 8:s.d.szL(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cfi(e,p,m),$async$rv)
case 9:o=a2
s.as=o
x=10
return A.c(s.Br(),$async$rv)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c_M(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3o(n)
if(!i.b(g)){f=new A.aB($.aG,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$rv)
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
return A.j($async$rv,w)},
JL(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$JL=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rv(),$async$JL)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.CK(),$async$JL)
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
return A.j($async$JL,w)},
z_(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$z_=A.f(function(a2,a3){if(a2===1){t=a3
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
$.auq()
x=7
return A.c(new B.QH().EQ(A.R(["video",!0,"audio",!1],y.N,y.z)),$async$z_)
case 7:q=a3
p=J.c_N(q)
if(J.ap(p)===0){v=!1
x=1
break}o=J.fx(p)
l=s.b
k=l==null?null:l.qM(0)
n=k==null?D.DN:k
s.ax=J.ap(n)!==0?J.fx(n):null
x=8
return A.c(r.Zx(o),$async$z_)
case 8:s.at=q
s.ay=!0
s.d.szL(0,q)
x=9
return A.c(s.Br(),$async$z_)
case 9:o.c=new B.aXl(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c_M(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3o(m)
if(!g.b(e)){d=new A.aB($.aG,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$z_)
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
return A.j($async$z_,w)},
Ce(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ce=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zx(q),$async$Ce)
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
o=o==null?null:o.F0(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3o(p)
if(!k.b(i)){h=new A.aB($.aG,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ce)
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
s.d.szL(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ce,w)},
Pc(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Pc=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aN
x=1
break}u=4
x=7
return A.c(J.cfI(o),$async$Pc)
case 7:r=e
q=B.cAR(r,s.Q)
s.Q=q
A.pf().$1("Appel : statistiques : "+B.c9N(q))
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
return A.j($async$Pc,w)},
hm(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hm=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.F0(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3o(r)
if(!m.b(k)){j=new A.aB($.aG,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hm)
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
return A.c(B.a9y(!1),$async$hm)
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
return A.c(y.x.b(p)?p:A.cT(p,y.H),$async$hm)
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
p=p==null?null:p.F0(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3o(q)
if(!m.b(k)){j=new A.aB($.aG,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hm)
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
return A.c(s.d.l(),$async$hm)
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
return A.c(s.e.l(),$async$hm)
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
return A.j($async$hm,w)}}
B.a57.prototype={
gbeW(){return this.b!=null&&!this.e},
Vb(d,e){return this.beX(d,e)},
beX(d,e){var x=0,w=A.k(y.H),v=this
var $async$Vb=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.FR(),$async$Vb)
case 2:return A.i(null,w)}})
return A.j($async$Vb,w)},
FR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ap(r)===0){x=1
break}u=4
q=B.cg9(B.bUK(A.cv(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$FR)
case 7:s.f=0
p=s.y
if(p!=null&&J.ap(p)!==0)try{o=y.N
q.gkm().a.D(0,C.a6.fl(A.R(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.d0(o,A.x(o).i("d0<1>")).bF(s.gb4f(),!0,s.gb2s(),new B.azD(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3U()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FR,w)},
b4g(d){var x,w,v,u
try{x=C.a6.de(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bWM(w))}catch(u){}},
a3U(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.aip[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.da(A.cF(0,0,0,x),new B.azE(w))},
L7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$L7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cT(s,y.H),$async$L7)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkm().az(0)
x=7
return A.c(y._.b(s)?s:A.cT(s,y.z),$async$L7)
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
return A.j($async$L7,w)}}
B.a8L.prototype={
t7(d){return this.bnd(d)},
bnd(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$t7=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3Y():r).aS(0),$async$t7)
case 6:r=t.a
r.toString
x=7
return A.c(r.w3(A.vg(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$t7)
case 7:x=8
return A.c(t.a.ja(C.Je),$async$t7)
case 8:x=9
return A.c(t.a.it(1),$async$t7)
case 9:x=10
return A.c(t.a.ea(0),$async$t7)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a6(p)
A.pf().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$t7,w)},
e7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$e7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cT(s,y.H),$async$e7)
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
hm(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hm=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cT(s,y.H),$async$hm)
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
return A.j($async$hm,w)}}
B.aSc.prototype={
a75(d,e){return this.bgm(d,e)},
bgm(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a75=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.R(["mandatory",A.B(r,r),"optional",A.a([A.R(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iq(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bG(t)))
t=J.m(s)
v=B.cn3(C.ey.gq5().c5(new A.fa(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a75,w)}}
B.ol.prototype={
Oj(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
J.fw(w,new B.aNt(x))
return x},
qM(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
J.fw(w,new B.aNu(x))
return x},
F0(d){var x=A.F(this.Oj(0),!0,y.G)
C.b.v(x,this.qM(0))
return x}}
B.a9h.prototype={
aGo(d){var x=this,w=x.d
w.addEventListener("ended",A.bO(new B.aNq(x)))
w.addEventListener("mute",A.bO(new B.aNr(x)))
w.addEventListener("unmute",A.bO(new B.aNs(x)))},
slg(d,e){this.d.enabled=e},
Uq(d,e){return this.bcJ(0,e)},
bcJ(d,e){var x=0,w=A.k(y.H),v=this
var $async$Uq=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dk(v.d.applyConstraints(y.m.a(A.bG(e))),y.X),$async$Uq)
case 2:return A.i(null,w)}})
return A.j($async$Uq,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.QH.prototype={
zz(d,e){return this.ayi(0,e)},
ayi(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zz=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cze())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fH(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aNf())
e.ce(0,"audio",new B.aNg())}catch(a0){A.pe("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eK(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fw(s,new B.aNh(r))
J.fH(e.h(0,"audio"),"optional")
J.mx(e.h(0,"audio"),r)}}catch(a0){q=A.a6(a0)
p=A.be(a0)
A.pe("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bG(e)
x=10
return A.c(A.dk(o.getUserMedia(h.a(n)),h),$async$zz)
case 10:m=a2
v=new B.ol(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dk(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zz)
case 11:l=a2
v=new B.ol(l,"local")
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
return A.j($async$zz,w)},
EQ(d){return this.axH(d)},
axH(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EQ=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bG(d)
n=y.m
x=10
return A.c(A.dk(s.getDisplayMedia(n.a(r)),n),$async$EQ)
case 10:q=f
v=new B.ol(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bG(A.R(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dk(n.getUserMedia({video:m,audio:l}),y.m),$async$EQ)
case 11:p=f
v=new B.ol(p,"local")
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
return A.j($async$EQ,w)}}
B.abc.prototype={
aGy(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bO(new B.aSe(x)))
w.addEventListener("icecandidate",A.bO(new B.aSf(x)))
w.addEventListener("iceconnectionstatechange",A.bO(new B.aSg(x)))
w.onicegatheringstatechange=A.bO(new B.aSh(x))
w.addEventListener("signalingstatechange",A.bO(new B.aSi(x)))
if(!$.bZm())w.addEventListener("connectionstatechange",A.bO(new B.aSj(x)))
w.addEventListener("negotiationneeded",A.bO(new B.aSk(x)))
w.addEventListener("track",A.bO(new B.aSl(x)))},
Vm(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vm=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dk(s.createOffer(y.m.a(A.bG(A.B(y.N,y.z)))),y.A),$async$Vm)
case 3:t=f
v=new B.C8(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vm,w)},
Vj(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dk(s.createAnswer(y.m.a(A.bG(A.B(y.N,y.z)))),y.A),$async$Vj)
case 3:t=f
v=new B.C8(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vj,w)},
Fd(d,e){return this.azj(0,e)},
azj(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fd=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dk(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fd)
case 2:return A.i(null,w)}})
return A.j($async$Fd,w)},
Fg(d,e){return this.azz(0,e)},
azz(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fg=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dk(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fg)
case 2:return A.i(null,w)}})
return A.j($async$Fg,w)},
Uc(d){return this.bbY(d)},
bbY(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Uc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dk(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Uc)
case 2:return A.i(null,w)}})
return A.j($async$Uc,w)},
Ow(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Ow=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dk(r.getStats(),y.m),$async$Ow)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2F(new B.aSm(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ow,w)},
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
Uh(d,e,f){return this.bck(0,e,f)},
bck(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Uh=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abe(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Uh,w)}}
B.abe.prototype={
Zx(d){return this.bs8(d)},
bs8(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zx=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a6(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zx,w)},
Ff(d){return this.azr(d)},
azr(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ff=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a9<1,ai<o,@>>")
n=A.bG(A.F(new A.a9(o,new B.aSr(),n),!0,n.i("aA.E")))
o=n==null?A.bG([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dk(p.setParameters(r),y.X),$async$Ff)
case 7:x=8
return A.c(A.dl(!0,y.y),$async$Ff)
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
return A.j($async$Ff,w)}}
B.bWB.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a6(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.SI.prototype={
saub(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Dt()
if(x!=null)x.style.objectFit=e},
ao9(){var x=this,w=x.Dt(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.aqX(u,x.z!=null,0,t))},
szL(d,e){var x,w,v,u,t=this
if(e==null){x=t.Dt()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qM(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.aa(y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Oj(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.aa(y.l.b(x)?x:new A.cV(x,A.Y(x).i("cV<1,ay>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aPE()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Dt()
if(u!=null){u.srcObject=t.x
x=t.Dt()
x.toString
t.ae5(x)}t.sn(0,t.a.bfo(t.z!=null))},
aPE(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Dt(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.Dt()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eG()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
ii(d){var x=0,w=A.k(y.H),v=this
var $async$ii=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Mv()
$.rd().vF("RTCVideoRenderer-"+v.Q,new B.aSx(v),!0)
return A.i(null,w)}})
return A.j($async$ii,w)},
ae5(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SK.prototype={
T(){return new B.SL()}}
B.SL.prototype={
Y(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb_2())
x=v.a
w=x.c
w.as=x.e
w.saub(0,x.d===D.uD?"contain":"cover")},
b_3(){if(this.c!=null)this.p(new B.aSy())},
l(){if(this.c!=null)this.ab()},
aY(d){var x,w
this.bb(d)
A.da(A.cF(0,0,10,0),new B.aSA(this))
x=this.a
w=x.c
w.saub(0,x.d===D.uD?"contain":"cover")},
A(d){return new A.pW(new B.aSz(this),null)}}
B.a7v.prototype={
aG4(d,e,f,g){var x=this,w=$.aG
x.a!==$&&A.aD()
x.a=new B.Ym(d,x,new A.bc(new A.aB(w,y.c),y.u),e)
if(f.a.giF())f.a=new B.Ui(g.i("@<0>").aP(g).i("Ui<1,2>")).kG(f.a)
w=A.ix(null,new B.aGH(f,x),null,!0,g)
x.b!==$&&A.aD()
x.b=w},
akf(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.Ym.prototype={
D(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dS(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.aSf(d,e)},
iT(d){return this.dS(d,null)},
aSf(d,e){var x=this
if(x.w){x.a.a.dS(d,e)
return}x.c.jR(d,e)
x.akg()
x.b.akf()
x.a.a.az(0).hh(new B.bdc())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akf()
x.c.da(0,x.a.a.az(0))}return x.c.a},
akg(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dn(0)
return},
$ieb:1}
B.adJ.prototype={}
B.adK.prototype={}
B.z8.prototype={
afk(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.Ft(d,e))
x.az(0)},
abU(d){var x
if((this.b.b&4)!==0)throw A.l(B.bXg())
x=A.bG(d)
x.toString
this.a.send(x)},
xU(d,e,f){return this.beA(0,e,f)},
beA(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xU=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bXg())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xU,w)},
$ibXf:1}
B.uj.prototype={}
B.Jp.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jp&&e.a===this.a},
gE(d){return C.d.gE(this.a)}}
B.F3.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F3&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h2(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Ft.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Ft&&e.a===this.a&&e.b===this.b},
gE(d){return A.h2([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JS.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibj:1}
B.JR.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.av_.prototype={
gkm(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aN()
v=w.w=new B.arw(w,x)}return v},
aFP(d){d.io(0,new B.av3(this),new B.av4(this),y.a)}}
B.arw.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aBq(0)}}
B.afg.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibj:1}
B.x4.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SE.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.x2.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nj.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abf.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.x3.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSb.prototype={}
B.QI.prototype={}
B.Hj.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNd.prototype={}
B.Ib.prototype={}
B.SF.prototype={}
B.bWA.prototype={}
B.abd.prototype={}
B.Ic.prototype={}
B.Ia.prototype={}
B.aSn.prototype={}
B.SG.prototype={}
B.aSs.prototype={}
B.C8.prototype={}
B.UH.prototype={}
B.SH.prototype={}
B.SJ.prototype={
aqX(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SJ(x,w,v)},
bfo(d){return this.aqX(null,d,null,null)},
j(d){var x=this
return A.a3(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["au<~>()","~()","~(IX)","bn(Ib)","bn(SH)","bn(nj)","~(@)","ol(@)","Ia(ay)","ai<o,@>(Ic)","bn(bXf)","~(uj)"])
B.aYq.prototype={
$0(){return J.cfl(this.a.bd())},
$S:1}
B.aYr.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a6(v)
if(y.i.b(u)){x=u
w=A.be(v)
this.b.dS(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bRc.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a6.fl(A.R(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:32}
B.bRb.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awl.prototype={
$1(d){if(d==null)return null
return A.cg(J.m(d))},
$S:127}
B.b9T.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9S())},
$S:0}
B.b9S.prototype={
$0(){},
$S:0}
B.b9F.prototype={
$1(d){this.a.wE("candidat_ice",d,!1)},
$S:142}
B.b9G.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9E(x))},
$S:0}
B.b9E.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9H.prototype={
$0(){this.a.lY(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9I.prototype={
$0(){},
$S:0}
B.b9J.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9D(x,w))},
$S:36}
B.b9D.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eB(this.b)},
$S:0}
B.b9K.prototype={
$1(d){},
$S:208}
B.b9L.prototype={
$1(d){this.a.wJ()},
$S:36}
B.b9i.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wE("annule",C.aN,!1)
x.lY(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b9l.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b9m.prototype={
$1(d){this.a.wE("candidat_ice",d,!1)},
$S:142}
B.b9n.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9k(x))},
$S:0}
B.b9k.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9o.prototype={
$0(){this.a.lY(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9p.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b9q.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9j(x,w))},
$S:36}
B.b9j.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eB(this.b)},
$S:0}
B.b9r.prototype={
$1(d){},
$S:208}
B.b9s.prototype={
$1(d){this.a.wJ()},
$S:36}
B.b9N.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.SE()},
$S:40}
B.b9O.prototype={
$1(d){this.a.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.b9P.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a24("offre",d)},
$S:1078}
B.b9Q.prototype={
$1(d){this.a.lY(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.b9C.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9z.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aT(Date.now(),0,!1)
x.CW=C.U},
$S:0}
B.b9A.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9B.prototype={
$1(d){var x=this.a.c
if(x!=null)A.U(x,!1).cl()},
$S:6}
B.b9M.prototype={
$1(d){return A.B(y.N,y.z)},
$S:165}
B.b9e.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b9c.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b9d.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b9h.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9b.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e2,x,x,x),v=this.a,u=A.dy(A.e(v,x,x,x,x,x,C.e2,x,x,x),x,C.r,x,x,C.H)
return A.bE(A.a([A.b_(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b99(d),x,x),A.b_(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b9a(v,d),x,x)],y.p),D.qj,u,x,w)},
$S:7}
B.b99.prototype={
$0(){return A.U(this.a,!1).cl()},
$S:0}
B.b9a.prototype={
$0(){var x,w,v=null
A.zk(new A.rt(this.a))
x=this.b
A.U(x,!1).cl()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.P(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b9f.prototype={
$0(){},
$S:0}
B.b9g.prototype={
$0(){},
$S:0}
B.b9u.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).cl()
x.FY()},
$S:0}
B.b9v.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).cl()
x.G0()},
$S:0}
B.b9w.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).cl()
x.FH()},
$S:0}
B.b9x.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).Mw().bi(0,new B.b9t(x),y.H)},
$S:0}
B.b9t.prototype={
$1(d){return this.a.alK()},
$S:12}
B.b9y.prototype={
$1(d){return A.fu(!0,A.I(this.a,C.m,C.f,C.I),C.O,!0)},
$S:161}
B.b9R.prototype={
$2(d,e){if(!d)this.a.Iw()},
$S:232}
B.bF2.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c5R(A.a4(u,u,C.k,u,u,new A.ag(u,u,A.c5(C.t.b5(t*(1-s)),3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a4(u,u,C.k,u,u,new A.ag(u,u,A.c5(C.t,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eN(C.W,A.a([s,w,e],y.p),C.i,C.bq,u)},
$S:1079}
B.bRF.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aK(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1080}
B.aXm.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.R(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXn.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aO_(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXo.prototype={
$1(d){var x
if(d===D.O2){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXl.prototype={
$0(){var x=this.a
if(x.ay){x.Ce()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.azD.prototype={
$1(d){return this.a.a3U()},
$S:19}
B.azE.prototype={
$0(){var x=this.a
if(!x.e)x.FR()},
$S:0}
B.bSj.prototype={
$1(d){return d.length!==0},
$S:11}
B.aNt.prototype={
$1(d){return this.a.push(B.bW1(d))},
$S:19}
B.aNu.prototype={
$1(d){return this.a.push(B.bW1(d))},
$S:19}
B.aNq.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aNr.prototype={
$1(d){},
$S:22}
B.aNs.prototype={
$1(d){},
$S:22}
B.aNf.prototype={
$0(){return!1},
$S:34}
B.aNg.prototype={
$0(){return!1},
$S:34}
B.aNh.prototype={
$1(d){J.fw(d,new B.aNe(this.a))},
$S:142}
B.aNe.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:45}
B.aSe.prototype={
$1(d){},
$S:22}
B.aSf.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ib(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aSg.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.cyP(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bZm())switch(w.cx.a){case 0:w.cy=D.O7
break
case 1:w.cy=D.O8
break
case 3:w.cy=D.O9
break
case 5:w.cy=D.O5
break
case 6:w.cy=D.O6
break
case 7:w.cy=D.uB
break
default:break}},
$S:37}
B.aSh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.cyQ(w.iceGatheringState)},
$S:37}
B.aSi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cB6(w.signalingState)},
$S:37}
B.aSj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.cAD(w.connectionState)},
$S:37}
B.aSk.prototype={
$1(d){},
$S:37}
B.aSl.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bW1(d.track)
w=d.streams
w=y.l.b(w)?w:new A.cV(w,A.Y(w).i("cV<1,ay>"))
v=J.cO(w,new B.aSd(v),y.h)
u.$1(new B.SH(A.F(v,!0,v.$ti.i("aA.E")),x))}},
$S:22}
B.aSd.prototype={
$1(d){return new B.ol(d,this.a.as)},
$S:z+7}
B.aSm.prototype={
$2(d,e){var x,w,v=y.M.a(A.Es(d)),u=A.B(y.N,y.z)
for(x=v.ged(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.k(0,J.m(w.a),w.b)}this.a.push(new B.UH(d.type,u))},
$S:1081}
B.aSq.prototype={
$1(d){var x="id",w=y.f.a(A.Es(d)),v=J.dg(w)
if(v.av(w,x))v.k(w,x,C.e.B(A.iD(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Ia()},
$S:z+8}
B.aSp.prototype={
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
k=B.caV(p.h(0,"priority"))
l=k==null?D.uC:k
this.a.push(new B.Ic(q,r,s,u,t,v,w,x,j,l,B.caV(p.h(0,"networkPriority"))))},
$S:19}
B.aSo.prototype={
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
this.a.push(new B.abd())},
$S:19}
B.aSr.prototype={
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
x=$.cf_()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bSr.prototype={
$1(d){return J.iH(self.window.navigator.userAgent,A.bR(d,!1,!1))},
$S:11}
B.aSx.prototype={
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
x.ae5(t)
v=y.bU.c
w.push(A.hw(t,"canplay",new B.aSt(x),!1,v))
w.push(A.hw(t,"resize",new B.aSu(x),!1,v))
w.push(A.hw(t,"error",new B.aSv(t),!1,v))
w.push(A.hw(t,"ended",new B.aSw(),!1,v))
return t},
$S:158}
B.aSt.prototype={
$1(d){this.a.ao9()},
$S:19}
B.aSu.prototype={
$1(d){this.a.ao9()},
$S:19}
B.aSv.prototype={
$1(d){var x,w,v=this.a.error
A.pe("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Ji.h(0,A.ao(v,"code"))
x.toString
w=!J.q(A.ao(v,"message"),"")?A.ao(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ow(x,C.Jh.h(0,A.ao(v,"code")),w,null))},
$S:32}
B.aSw.prototype={
$1(d){},
$S:19}
B.aSy.prototype={
$0(){},
$S:0}
B.aSA.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSz.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHw("RTCVideoRenderer-"+w.Q)
else w=A.a4(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bF(A.a4(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1082}
B.aGH.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hZ(w.glZ(w),new B.aGG(v),w.gru())},
$S:0}
B.aGG.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.akg()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bdc.prototype={
$1(d){},
$S:25}
B.ayx.prototype={
$1(d){this.a.da(0,this.b)},
$S:22}
B.ayy.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hB(new B.JS("Failed to connect WebSocket"))
else this.b.afk(1006,"error")},
$S:22}
B.ayz.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cw("data")
if(typeof x==="string")w.b=new B.Jp(A.bN(x))
else if(typeof x==="object"&&A.c30(y.m.a(x),"ArrayBuffer"))w.b=new B.F3(A.R4(y.R.a(x),0,null))
else throw A.l(A.ak("unexpected message type: "+J.aC(x).j(0)))
v.D(0,w.bd())},
$S:32}
B.ayA.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.afk(d.code,d.reason)},
$S:22}
B.av3.prototype={
$1(d){var x=d.b,w=this.a
new A.d0(x,A.x(x).i("d0<1>")).dl(new B.av0(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.d0(x,A.x(x).i("d0<1>")).bnv(new B.av1(d),new B.av2(w,d))
w.f.dn(0)},
$S:z+10}
B.av0.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jp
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
B.av1.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ad(B.bXg())
s=A.bG(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abU(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abU(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aV("Cannot send "+J.aC(d).j(0))
throw A.l(t)}}catch(r){if(!(A.a6(r) instanceof B.JR))throw r}},
$S:16}
B.av2.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xU(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a6(q) instanceof B.JR))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.av4.prototype={
$1(d){var x,w=d instanceof A.Vr?d:new B.afg(J.m(d)),v=this.a
v.f.hB(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iT(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:37};(function aliases(){var x=B.G3.prototype
x.aBq=x.az
x=B.a2k.prototype
x.aF9=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XF.prototype,"gao0","ao1",2)
w(v,"galm","Iw",0)
w(v,"galJ","alK",1)
w(v,"gaeq","PQ",0)
w(v,"gaep","PP",0)
w(v,"gaen","PN",0)
w(v,"gaeo","FY",0)
w(v,"gaer","PR",0)
w(v,"gakq","b0d",1)
x(v=B.a57.prototype,"gb4f","b4g",6)
w(v,"gb2s","a3U",1)
w(B.SI.prototype,"ge1","l",0)
w(B.SL.prototype,"gb_2","b_3",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.G3,B.awj,B.IX,B.a5s,B.aXk,B.a57,B.a8L,B.aSb,B.QI,B.Hj,B.aNd,B.SF,B.SG,B.aSs,B.adK,B.Ym,B.adJ,B.z8,B.uj,B.JS,B.afg,B.Ib,B.bWA,B.abd,B.Ic,B.Ia,B.aSn,B.C8,B.UH,B.SH,B.SJ])
v(B.Ui,A.fN)
w(A.zl,[B.aYq,B.bRb,B.b9T,B.b9S,B.b9G,B.b9E,B.b9H,B.b9I,B.b9D,B.b9i,B.b9l,B.b9n,B.b9k,B.b9o,B.b9p,B.b9j,B.b9C,B.b9z,B.b9A,B.b9e,B.b9c,B.b9d,B.b9h,B.b99,B.b9a,B.b9f,B.b9g,B.b9u,B.b9v,B.b9w,B.b9x,B.aXl,B.azE,B.aNf,B.aNg,B.aSy,B.aSA,B.aGH,B.aGG,B.av2])
w(A.pv,[B.aYr,B.bRc,B.awl,B.b9F,B.b9J,B.b9K,B.b9L,B.b9m,B.b9q,B.b9r,B.b9s,B.b9N,B.b9O,B.b9P,B.b9Q,B.b9B,B.b9M,B.b9b,B.b9t,B.b9y,B.bRF,B.aXm,B.aXn,B.aXo,B.azD,B.bSj,B.aNt,B.aNu,B.aNq,B.aNr,B.aNs,B.aNh,B.aSe,B.aSf,B.aSg,B.aSh,B.aSi,B.aSj,B.aSk,B.aSl,B.aSd,B.aSq,B.aSp,B.aSo,B.aSr,B.bSr,B.aSx,B.aSt,B.aSu,B.aSv,B.aSw,B.bdc,B.ayx,B.ayy,B.ayz,B.ayA,B.av3,B.av0,B.av1,B.av4])
w(A.a0,[B.vL,B.Lj,B.SK])
w(A.a5,[B.XF,B.a2k,B.SL])
w(A.NO,[B.b9R,B.bF2,B.aNe,B.aSm,B.aSz])
w(A.Z,[B.ahz,B.WG,B.y2])
v(B.amh,B.a2k)
v(B.aSc,B.aSb)
v(B.ol,B.QI)
v(B.a9h,B.Hj)
v(B.QH,B.aNd)
v(B.abc,B.SF)
v(B.abe,B.SG)
v(B.bWB,B.aSs)
v(B.SI,A.du)
w(B.adK,[B.a7v,B.av_])
w(B.uj,[B.Jp,B.F3,B.Ft])
v(B.JR,B.JS)
v(B.arw,B.G3)
w(A.ajd,[B.x4,B.SE,B.x2,B.nj,B.abf,B.x3])
x(B.a2k,A.eX)})()
A.ar6(b.typeUniverse,JSON.parse('{"G3":{"eb":["1"]},"Ui":{"fN":["1","2"],"fN.S":"1","fN.T":"2"},"Lj":{"a0":[],"n":[]},"vL":{"a0":[],"n":[]},"XF":{"a5":["vL"]},"ahz":{"Z":[],"n":[]},"WG":{"Z":[],"n":[]},"y2":{"Z":[],"n":[]},"amh":{"a5":["Lj"]},"ol":{"QI":[]},"a9h":{"Hj":[]},"abc":{"SF":[]},"abe":{"SG":[]},"SI":{"du":["SJ"],"aZ":[]},"SK":{"a0":[],"n":[]},"SL":{"a5":["SK"]},"Ym":{"eb":["1"]},"z8":{"bXf":[]},"Jp":{"uj":[]},"F3":{"uj":[]},"Ft":{"uj":[]},"JS":{"bj":[]},"JR":{"bj":[]},"arw":{"eb":["@"]},"afg":{"bj":[]}}'))
A.c7k(b.typeUniverse,JSON.parse('{"G3":1,"Ym":1,"adK":1}'))
var y=(function rtii(){var x=A.av
return{b:x("z8"),L:x("bj"),_:x("au<@>"),x:x("au<~>"),T:x("C<ai<o,K>>"),t:x("C<ai<o,@>>"),Q:x("C<Hj>"),B:x("C<abd>"),O:x("C<Ic>"),o:x("C<UH>"),d:x("C<jf<@>>"),s:x("C<o>"),p:x("C<n>"),r:x("C<a1?>"),m:x("ay"),M:x("Qp<a1?,a1?>"),l:x("E<ay>"),F:x("E<ai<o,@>>"),J:x("E<UH>"),j:x("E<@>"),I:x("E<w>"),P:x("ai<o,@>"),f:x("ai<@,@>"),E:x("QI"),G:x("Hj"),h:x("ol"),R:x("q6"),a:x("bn"),K:x("a1"),W:x("Ia"),Y:x("SF"),e:x("SG"),v:x("C8"),Z:x("adJ<a1?>"),N:x("o"),i:x("qH"),k:x("fO"),D:x("uj"),U:x("aj<o>"),g:x("dp<IX>"),n:x("dp<~>"),V:x("bc<z8>"),u:x("bc<@>"),w:x("bc<~>"),bU:x("XM<ay>"),C:x("p4<ay>"),cF:x("aB<z8>"),c:x("aB<@>"),d4:x("aB<~>"),q:x("E4"),y:x("K"),z:x("@"),S:x("w"),A:x("ay?"),cO:x("ai<o,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qj=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a0z=new B.a5s(C.bK)
D.a47=new A.T(8,20,8,20)
D.a4r=new A.fd(1,C.by,C.vs,null)
D.AZ=new A.a8(57639,"MaterialIcons",null,!1)
D.a5O=new A.a8(58337,"MaterialIcons",null,!1)
D.a5P=new A.a8(58341,"MaterialIcons",null,!1)
D.a5W=new A.a8(58721,"MaterialIcons",null,!0)
D.a60=new A.a8(58888,"MaterialIcons",null,!1)
D.a62=new A.a8(59048,"MaterialIcons",null,!1)
D.a63=new A.a8(59049,"MaterialIcons",null,!1)
D.a8z=new A.an(C.rE,null,C.h,null,null)
D.a8y=new A.an(C.rE,28,C.h,null,null)
D.a68=new A.a8(61044,"MaterialIcons",null,!1)
D.a8K=new A.an(D.a68,null,C.h,null,null)
D.Bb=new A.a8(58923,"MaterialIcons",null,!1)
D.a8N=new A.an(D.Bb,null,C.h,null,null)
D.a8M=new A.an(D.Bb,20,C.h,null,null)
D.aip=A.a(x([1,2,4,8,16]),A.av("C<w>"))
D.DN=A.a(x([]),y.Q)
D.JC=new A.fM("FlutterWebRTC.Method",C.bi,null)
D.axJ=new B.nj(0,"RTCIceConnectionStateNew")
D.axK=new B.nj(1,"RTCIceConnectionStateChecking")
D.axL=new B.nj(2,"RTCIceConnectionStateCompleted")
D.axM=new B.nj(3,"RTCIceConnectionStateConnected")
D.axN=new B.nj(4,"RTCIceConnectionStateCount")
D.O2=new B.nj(5,"RTCIceConnectionStateFailed")
D.axO=new B.nj(6,"RTCIceConnectionStateDisconnected")
D.O3=new B.nj(7,"RTCIceConnectionStateClosed")
D.O4=new B.SE(0,"RTCIceGatheringStateNew")
D.axP=new B.SE(1,"RTCIceGatheringStateGathering")
D.axQ=new B.SE(2,"RTCIceGatheringStateComplete")
D.uB=new B.x2(0,"RTCPeerConnectionStateClosed")
D.O5=new B.x2(1,"RTCPeerConnectionStateFailed")
D.O6=new B.x2(2,"RTCPeerConnectionStateDisconnected")
D.O7=new B.x2(3,"RTCPeerConnectionStateNew")
D.O8=new B.x2(4,"RTCPeerConnectionStateConnecting")
D.O9=new B.x2(5,"RTCPeerConnectionStateConnected")
D.Oa=new B.x3(0,"veryLow")
D.uC=new B.x3(1,"low")
D.Ob=new B.x3(2,"medium")
D.Oc=new B.x3(3,"high")
D.axR=new B.x4(0,"RTCSignalingStateStable")
D.axS=new B.x4(1,"RTCSignalingStateHaveLocalOffer")
D.axT=new B.x4(2,"RTCSignalingStateHaveRemoteOffer")
D.axU=new B.x4(3,"RTCSignalingStateHaveLocalPrAnswer")
D.axV=new B.x4(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Od=new B.x4(5,"RTCSignalingStateClosed")
D.axW=new B.SJ(0,0,0)
D.uD=new B.abf(0,"RTCVideoViewObjectFitContain")
D.Oe=new B.abf(1,"RTCVideoViewObjectFitCover")
D.vV=new A.z(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aFt=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bYh=null
$.c6k=!1
$.c4v=1
$.cBx=A.R(["very-low",D.Oa,"low",D.uC,"medium",D.Ob,"high",D.Oc],y.N,A.av("x3"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cFm","auq",()=>new B.aSc())
x($,"cDn","bZm",()=>C.d.q(A.ao(A.ao(A.ao(A.bZ0(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cKo","cf_",()=>A.R([D.Oa,"very-low",D.uC,"low",D.Ob,"medium",D.Oc,"high"],A.av("x3"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"0BWp1j4CtBV1bYa8kxeZAyLDAuI=");