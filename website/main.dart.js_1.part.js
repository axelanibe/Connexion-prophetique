((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FV:function FV(){},TO:function TO(d){this.$ti=d},aXo:function aXo(d){this.a=d},aXp:function aXp(d,e){this.a=d
this.b=e},
c3e(d){var x
B.bLz()
if(d.length===0)return
x=A.bG(new B.bMa(d))
self.window.addEventListener("beforeunload",x)
$.bSC=new B.bM9(x)},
bLz(){var x=$.bSC
if(x!=null)x.$0()
$.bSC=null},
bMa:function bMa(d){this.a=d},
bM9:function bM9(d){this.a=d},
avz(d){var x,w,v=new B.avA(),u=J.P(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.av(u.h(d,"appele_id"))
A.av(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avy(t,x,w)},
bRj(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ms(t,y.N,y.z):C.az
if(u.h(d,"cree_le")!=null)A.bL(J.n(u.h(d,"cree_le")))
return new B.IN(s,x,w,v)},
caV(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2H
x=A.a([],y.t)
for(r=J.a9(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ms(s,u,t))}return new B.a52(x)},
c45(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nP(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.an8(w,v)},
cp4(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anb(u,A.jw(w)?w:null,v)},
avy:function avy(d,e,f){this.a=d
this.c=e
this.w=f},
avA:function avA(){},
IN:function IN(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a52:function a52(d){this.a=d},
at8(d){return B.cpX(d)},
cpX(d){var x=0,w=A.i(y.y),v
var $async$at8=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$at8,w)},
bWT(d,e,f,g,h,i,j,k,l,m){return new B.vA(f,m,h,l,i,d,j,k,e,g,null)},
c0t(d,e,f,g,h,i,j,k,l,m,n){return new B.aha(e,g,f,d,n,k,j,i,h,l,m,null)},
c2f(d,e){var x=null
return new A.Y(C.mE,A.k(d.toUpperCase(),x,2,C.U,x,x,A.bj(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.M,x,x,!0,x,1.2,x,x,x,x,x,x),C.aj,x,x),x)},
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
X2:function X2(d,e){var _=this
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
b8t:function b8t(d){this.a=d},
b8s:function b8s(){},
b8f:function b8f(d){this.a=d},
b8g:function b8g(d){this.a=d},
b8e:function b8e(d){this.a=d},
b8h:function b8h(d){this.a=d},
b8i:function b8i(){},
b8j:function b8j(d){this.a=d},
b8d:function b8d(d,e){this.a=d
this.b=e},
b8k:function b8k(){},
b8l:function b8l(d){this.a=d},
b7T:function b7T(d){this.a=d},
b7W:function b7W(d){this.a=d},
b7X:function b7X(d){this.a=d},
b7Y:function b7Y(d){this.a=d},
b7V:function b7V(d){this.a=d},
b7Z:function b7Z(d){this.a=d},
b8_:function b8_(d){this.a=d},
b80:function b80(d){this.a=d},
b7U:function b7U(d,e){this.a=d
this.b=e},
b81:function b81(){},
b82:function b82(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8c:function b8c(d){this.a=d},
b89:function b89(d,e){this.a=d
this.b=e},
b8a:function b8a(d){this.a=d},
b8b:function b8b(d){this.a=d},
b8m:function b8m(){},
b7P:function b7P(d,e){this.a=d
this.b=e},
b7N:function b7N(d,e){this.a=d
this.b=e},
b7O:function b7O(d,e){this.a=d
this.b=e},
b7S:function b7S(d){this.a=d},
b7M:function b7M(d){this.a=d},
b7K:function b7K(d){this.a=d},
b7L:function b7L(d,e){this.a=d
this.b=e},
b7Q:function b7Q(){},
b7R:function b7R(){},
b84:function b84(d){this.a=d},
b85:function b85(d){this.a=d},
b86:function b86(d){this.a=d},
b87:function b87(d){this.a=d},
b83:function b83(d){this.a=d},
b88:function b88(d){this.a=d},
b8r:function b8r(d){this.a=d},
aha:function aha(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
VZ:function VZ(d,e){this.c=d
this.a=e},
xO:function xO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
L1:function L1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alW:function alW(d,e){var _=this
_.d=$
_.dS$=d
_.b9$=e
_.c=_.a=null},
bzG:function bzG(d,e){this.a=d
this.b=e},
a1V:function a1V(){},
csF(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a9(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c3o(d){var x=new B.bMA(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aM(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bMA:function bMA(){},
aWi:function aWi(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWk:function aWk(d){this.a=d},
aWl:function aWl(d){this.a=d},
aWm:function aWm(d){this.a=d},
aWj:function aWj(d){this.a=d},
a4J:function a4J(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayO:function ayO(d){this.a=d},
ayP:function ayP(d){this.a=d},
c3E(d){var x=y.U,w=A.J(new A.al(A.a(d.split(" "),y.s),new B.bN1(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaE(w),0)).toUpperCase()},
bN1:function bN1(){},
a8q:function a8q(){this.a=null},
aRc:function aRc(){},
ow:function ow(d,e){this.e=d
this.b=e},
aME:function aME(d){this.a=d},
aMF:function aMF(d){this.a=d},
bQx(d){var x=new B.a8Z(d)
x.aF4(d)
return x},
a8Z:function a8Z(d){this.d=d
this.c=null},
aMB:function aMB(d){this.a=d},
aMC:function aMC(d){this.a=d},
aMD:function aMD(d){this.a=d},
Qh:function Qh(){},
aMq:function aMq(){},
aMr:function aMr(){},
aMs:function aMs(d){this.a=d},
aMp:function aMp(d){this.a=d},
cga(d,e){var x=y.N
x=new B.ab2(d,e,A.D(x,y.E),A.D(x,y.z))
x.aFe(d,e)
return x},
ab2:function ab2(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRe:function aRe(d){this.a=d},
aRf:function aRf(d){this.a=d},
aRg:function aRg(d){this.a=d},
aRh:function aRh(d){this.a=d},
aRi:function aRi(d){this.a=d},
aRj:function aRj(d){this.a=d},
aRk:function aRk(d){this.a=d},
aRl:function aRl(d){this.a=d},
aRd:function aRd(d){this.a=d},
aRm:function aRm(d){this.a=d},
cgd(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.cZ(x,A.a3(x).i("cZ<1,ar>"))
x=J.dz(x,new B.aRq(),y.W)
return A.J(x,!0,x.$ti.i("az.E"))},
cgc(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aG(x,new B.aRp(w))
return w},
cgb(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aG(x,new B.aRo(w))
return w},
aRq:function aRq(){},
aRp:function aRp(d){this.a=d},
aRo:function aRo(d){this.a=d},
ab4:function ab4(d){this.a=d},
aRr:function aRr(){},
bR9:function bR9(d){this.a=d},
cr9(){return C.b.lM(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bN9())!==-1},
bN9:function bN9(){},
bZt(){var x=A.a([],y.d),w=$.bZu
$.bZu=w+1
return new B.Sc(w,x,D.aCP,$.ab())},
Sc:function Sc(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRx:function aRx(d){this.a=d},
aRt:function aRt(d){this.a=d},
aRu:function aRu(d){this.a=d},
aRv:function aRv(d){this.a=d},
aRw:function aRw(){},
bRa(d,e,f){return new B.Se(d,f,e,null)},
Se:function Se(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Sf:function Sf(){this.c=this.a=null},
aRy:function aRy(){},
aRA:function aRA(d){this.a=d},
aRz:function aRz(d){this.a=d},
bXw(d,e,f,g){var x,w={}
w.a=d
x=new B.a77(g.i("a77<0>"))
x.aEN(e,f,w,g)
return x},
a77:function a77(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aFR:function aFR(d,e){this.a=d
this.b=e},
aFQ:function aFQ(d){this.a=d},
XE:function XE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbk:function bbk(){},
adz:function adz(d){this.b=this.a=$
this.$ti=d},
adA:function adA(){},
bPg(d,e){return B.c9Z(d,e)},
c9Z(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bPg=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Xk("ws")&&!d.Xk("wss"))throw A.j(A.fv(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yM(r,A.iy(null,null,null,!1,y.D))
u=new A.aw($.aC,y.cF)
p=new A.b6(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hx(new B.JK("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pf(r,"open",!1,y.C).gT(0).bg(0,new B.axH(p,q),y.H)
t=y.C
s=y.H
new A.pf(r,"error",!1,t).gT(0).bg(0,new B.axI(p,q),s)
A.ht(r,"message",new B.axJ(q),!1,y.m)
new A.pf(r,"close",!1,t).gT(0).bg(0,new B.axK(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bPg,w)},
yM:function yM(d,e){this.a=d
this.b=e},
axH:function axH(d,e){this.a=d
this.b=e},
axI:function axI(d,e){this.a=d
this.b=e},
axJ:function axJ(d){this.a=d},
axK:function axK(d,e){this.a=d
this.b=e},
bRM(){return new B.JJ("Connection Closed")},
u9:function u9(){},
Jf:function Jf(d){this.a=d},
EV:function EV(d){this.a=d},
Fk:function Fk(d,e){this.a=d
this.b=e},
JK:function JK(d){this.a=d},
JJ:function JJ(d){this.a=d},
c9n(d){var x=null,w=$.aC,v=new B.adz(y.Z),u=y.X,t=A.iy(x,x,x,!0,u),s=A.iy(x,x,x,!0,u)
v.a=B.bXw(new A.cW(s,A.u(s).i("cW<1>")),new A.Lv(t),!0,u)
v.b=B.bXw(new A.cW(t,A.u(t).i("cW<1>")),new A.Lv(s),!1,u)
v=new B.auf(new A.b6(new A.aw(w,y.d4),y.w),v)
v.aEx(d)
return v},
auf:function auf(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auj:function auj(d){this.a=d},
aug:function aug(d){this.a=d},
auh:function auh(d){this.a=d},
aui:function aui(d,e){this.a=d
this.b=e},
auk:function auk(d){this.a=d},
ar6:function ar6(d,e){this.b=d
this.a=e},
af8:function af8(d){this.a=d},
cqL(d){switch(d){case"new":return D.aCC
case"checking":return D.aCD
case"connected":return D.aCF
case"completed":return D.aCE
case"failed":return D.OQ
case"disconnected":return D.aCH
case"closed":return D.OR
case"count":return D.aCG}return D.OR},
cqM(d){switch(d){case"new":return D.OS
case"gathering":return D.aCI
case"complete":return D.aCJ}return D.OS},
csU(d){switch(d){case"stable":return D.aCK
case"have-local-offer":return D.aCL
case"have-local-pranswer":return D.aCN
case"have-remote-offer":return D.aCM
case"have-remote-pranswer":return D.aCO
case"closed":return D.P0}return D.P0},
cst(d){switch(d){case"new":return D.OV
case"connecting":return D.OW
case"connected":return D.OX
case"closed":return D.uK
case"disconnected":return D.OU
case"failed":return D.OT}return D.uK},
c4t(d){if(d==null)return null
return $.ctg.h(0,d)},
wW:function wW(d,e){this.a=d
this.b=e},
S8:function S8(d,e){this.a=d
this.b=e},
wU:function wU(d,e){this.a=d
this.b=e},
nj:function nj(d,e){this.a=d
this.b=e},
ab5:function ab5(d,e){this.a=d
this.b=e},
wV:function wV(d,e){this.a=d
this.b=e},
aRb:function aRb(){},
Qi:function Qi(){},
H9:function H9(){},
aMo:function aMo(){},
I3:function I3(d,e,f){this.a=d
this.b=e
this.c=f},
S9:function S9(){},
bR8:function bR8(){},
ab3:function ab3(){},
I4:function I4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I2:function I2(){},
aRn:function aRn(d){this.d=d},
Sa:function Sa(){},
aRs:function aRs(){},
C3:function C3(d,e){this.a=d
this.b=e},
Uc:function Uc(d,e){this.b=d
this.d=e},
Sb:function Sb(d,e){this.b=d
this.c=e},
Sd:function Sd(d,e,f){this.a=d
this.b=e
this.c=f},
bSW(){var x=0,w=A.i(y.H),v
var $async$bSW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bSW,w)},
bQc(d){var x=0,w=A.i(y.y)
var $async$bQc=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.j(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bQc,w)},
a9i(d){var x=0,w=A.i(y.H),v
var $async$a9i=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b0R("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$a9i)
case 2:return A.f(null,w)}})
return A.h($async$a9i,w)},
aOp(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aOp=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ms(y.f.a(A.El(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.b(e.U2(0,u),$async$aOp)
case 5:case 4:v=A.dn(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aOp,w)},
b0R(d,e,f,g){return B.cjC(d,e,f,g,f.i("0?"))},
cjC(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b0R=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b0Q(),$async$b0R)
case 3:v=D.Kp.c7(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b0R,w)},
b0Q(){var x=0,w=A.i(y.H),v,u
var $async$b0Q=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c0i?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.Kp.c7("initialize",A.T(["options",A.D(v,u)],v,u),!1,y.H),$async$b0Q)
case 4:$.c0i=!0
case 3:return A.f(null,w)}})
return A.h($async$b0Q,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FV.prototype={
E(d,e){this.a.E(0,e)},
dQ(d,e){this.a.dQ(d,e)},
av(d){return this.a.av(0)},
$iec:1}
B.TO.prototype={
kh(d){var x=A.co("subscription"),w=A.iy(new B.aXo(x),null,null,!0,this.$ti.y[1])
x.b=d.hT(new B.aXp(this,w),w.gpL(w),w.grh())
return new A.cW(w,A.u(w).i("cW<1>"))}}
B.avy.prototype={}
B.IN.prototype={}
B.a52.prototype={}
B.vA.prototype={
R(){return new B.X2(A.b1(y.N),C.R)}}
B.X2.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a_()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWi(B.bZt(),B.bZt())
o.d!==$&&A.aK()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4J(new A.dk(n,n,y.g),new A.dk(n,n,y.n))
o.e!==$&&A.aK()
o.e=v
x.ch=new B.b8t(o)
o.fx=!0
u=new B.a8q()
o.fr!==$&&A.aK()
o.fr=u
t=w.x
if(t!=null){s=$.jx()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jx()
s=o.r
r=w.e
p=w.d
t.bft(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.SK()
return}if(x.f)u.rU("assets/audio/tonalite-appel.wav")
o.qR()},
m(){var x=this,w=x.cx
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
w===$&&A.c()
w.dZ()
if(x.fx)w.h0()
w=$.jx()
if(!(w.r&&w.a===x.r&&!x.y)){B.bLz()
w=x.d
w===$&&A.c()
w.h0()
w=x.e
w===$&&A.c()
w.Ky()}x.a9()},
SK(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$SK=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aS()
s.w=o.gM6()
o=$.jx()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aT(o,0,!1).eJ(n)}B.c3e(s.r)
u=4
s.a.toString
o=$.aS()
x=7
return A.b(o.cd("/messagerie/appels/"+s.r+"/signaux"),$async$SK)
case 7:r=e
for(o=J.a9(r),n=s.f;o.t();){q=o.gH(o)
p=B.bRj(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lA(A.y("Appel termin\xe9"))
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
n.f=new B.b8f(s)
n.r=new B.b8g(s)
n.w=new B.b8h(s)
s.z=!0
if(o)s.p(new B.b8i())
s.db=A.jU(C.cv,new B.b8j(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.c3(n,A.u(n).i("c3<1>")).dd(s.gamR())
o=o.w
s.dy=new A.c3(o,A.u(o).i("c3<1>")).dd(new B.b8k())
s.cx=A.jU(C.eB,new B.b8l(s))
s.wz()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$SK,w)},
aLW(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d2(C.e6,new B.b7T(this))},
qR(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qR=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qR)
case 10:r=a0
j=s.r=B.avz(r).a
x=8
break
case 9:i=$.aS()
x=11
return A.b(i.CR(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jx()
i.bfd(j)
B.c3e(s.r)
if(s.a.f)i.Vl()
q=B.avz(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lA(A.y("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aS()
s.w=j.gM6()
f="ice"
s.a.toString
j=$.aS()
p=j.Wa()
o=s.Hl()
x=12
return A.b(p,$async$qR)
case 12:n=a0
m=B.caV(n)
x=15
return A.b(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b7W(s))
x=16
return A.b(A.iP(C.k8,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lA(null)
x=1
break
case 14:s.aLW()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vq(A.T(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b7X(s)
j.r=new B.b7Y(s)
j.w=new B.b7Z(s)
if(s.c==null){x=1
break}s.p(new B.b8_(s))
i.blZ()
s.db=A.jU(C.cv,new B.b80(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.c3(i,A.u(i).i("c3<1>")).dd(s.gamR())
i=j.w
s.dy=new A.c3(i,A.u(i).i("c3<1>")).dd(new B.b81())
s.a.toString
i=$.aS()
l=i.b
if(l!=null&&J.aA(l)!==0){s.a.toString
$.aS()
j.UP(C.c.t8("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jU(C.eB,new B.b82(s))
s.wz()
u=2
x=6
break
case 4:u=3
e=t
k=A.af(e)
if(s.c==null){x=1
break}A.ps().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.axO(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eM?k.a:s.aWs(f)
j.C(y.q).f.N(A.ad(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lA(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qR,w)},
aWs(d){if(d==="ice")return A.y("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.y("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.y("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hl(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Hl=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a0D(),$async$Hl)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.DG(s.a.d==="video"||s.at),$async$Hl)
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
return A.h($async$Hl,w)},
a0D(){var x=0,w=A.i(y.y),v,u=this
var $async$a0D=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.at8(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a0D,w)},
wz(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wz=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aS()
x=7
return A.b(p.cd("/messagerie/appels/"+s.r+"/signaux"),$async$wz)
case 7:r=e
for(p=J.a9(r);p.t();){q=p.gH(p)
s.amS(B.bRj(q))}u=2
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
return A.h($async$wz,w)},
amS(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ie(d)
break
case"reponse":if(!t.a.f)return
v=B.c45(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.U1(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bg(0,new B.b8n(t),y.a).hc(new B.b8o(t))
break
case"candidat_ice":u=B.cp4(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.TV(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Cm().bg(0,new B.b8p(t),y.a).hc(new B.b8q(t))
break
case"refuse":t.lA(A.y("Appel refus\xe9"))
break
case"annule":t.lA(A.y("Appel annul\xe9"))
break
case"termine":t.lA(A.y("Appel termin\xe9"))
break}},
Ie(d){return this.b2H(d)},
b2H(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ie=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c45(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.ri(),$async$Ie)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8c(s))
$.jx().asH("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Cn(A.T(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Ie)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sg()
s.a1G("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lA(A.y("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Ie,w)},
Sg(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Sg=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.c()
t.dZ()
u.p(new B.b89(u,!1))
t=$.jx()
t.bo5()
s=u.Q
t.a8E(u.as,s)
B.bSW()
case 1:return A.f(v,w)}})
return A.h($async$Sg,w)},
wt(d,e,f){return this.aNx(d,e,f)},
a1G(d,e){return this.wt(d,e,!0)},
aNx(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wt=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aS()
x=6
return A.b(s.aqJ(t.r,e,d),$async$wt)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lA(A.y("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wt,w)},
I4(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I4=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.c()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aS()
x=9
return A.b(q.KX(r,"termine"),$async$I4)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bLz()
$.jx().Nh()
r=s.c
if(r!=null)A.X(r,!1).ca()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$I4,w)},
aky(){var x=this
if(!x.x||x.y)return
$.jx().bpA()
x.p(new B.b8a(x))
$.aN.aP$.push(new B.b8b(x))},
lA(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.c()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aS()
w.KX(x,"termine").hc(new B.b8m())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.ad(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bLz()
$.jx().Nh()
x=v.c
if(x!=null)A.X(x,!1).ca()},
Pt(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pt=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_I(u),$async$Pt)
case 2:if(v.c!=null)v.p(new B.b7P(v,u))
$.jx().a8E(v.as,u)
return A.f(null,w)}})
return A.h($async$Pt,w)},
Ps(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Ps=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Pm(!v.as),$async$Ps)
case 2:u=$.jx()
t=v.Q
u.a8E(v.as,t)
return A.f(null,w)}})
return A.h($async$Ps,w)},
Pm(d){return this.aGK(d)},
aGK(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Pm=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.EP(d),$async$Pm)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.ps().$1("Appel : haut-parleur impossible : "+A.axO(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b7N(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Pm,w)},
Pq(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pq=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_E(u),$async$Pq)
case 2:if(v.c!=null)v.p(new B.b7O(v,u))
$.jx().bm9(u)
return A.f(null,w)}})
return A.h($async$Pq,w)},
FA(){var x=0,w=A.i(y.H),v=this,u
var $async$FA=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.U8(),$async$FA)
case 2:return A.f(null,w)}})
return A.h($async$FA,w)},
am8(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jx()
if(w.x){u=A.y(v)
x=C.d.aB(w.CW.a,1e6)
return u+" "+(C.c.cn(C.d.j(C.d.aB(x,60)),2,"0")+":"+C.c.cn(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.y("\xc7a sonne\u2026"):A.y(v)
return A.y("Connexion\u2026")},
Pu(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Pu=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.y("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.ad(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Jb(),$async$Pu)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.y("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.ad(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b7S(u))
$.jx().asH("video")
u.a1G("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Pu,w)},
Fj(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Fj=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.OQ(),$async$Fj)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cF(s)?A.y("Statistiques indisponibles pour cet appel."):B.c3o(s)
t=u.c
t.toString
x=4
return A.b(A.cd(null,null,!0,null,new B.b7M(r),t,null,!0,y.H),$async$Fj)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Fj,w)},
FD(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$FD=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BQ(),$async$FD)
case 5:if(u.c!=null)u.p(new B.b7Q())
x=1
break
case 4:x=6
return A.b(t.yH(),$async$FD)
case 6:if(!e){t=u.c
if(t!=null){s=A.y("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.ad(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b7R())
case 1:return A.f(v,w)}})
return A.h($async$FD,w)},
aZ0(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.ba(!1,u,u,u,!0,u,u,!0,!1,D.abA,u,new B.b84(v),!1,u,u,u,u,u,A.k(A.y("Basculer"),u,u,u,u,u,C.cP,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bH(x?D.a8P:D.a8L,C.f,u,u)
t.push(A.ba(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b85(v),!1,u,u,u,u,u,A.k(x?A.y("Arr\xeater le partage"):A.y("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cP,u,u,u),u,u))}if(v.x){t.push(A.ba(!1,u,u,u,!0,u,u,!0,!1,D.abx,u,new B.b86(v),!1,u,u,u,u,u,A.k(A.y("Statistiques"),u,u,u,u,u,C.cP,u,u,u),u,u))
t.push(A.ba(!1,u,u,u,!0,u,u,!0,!1,D.abm,u,new B.b87(v),!1,u,u,u,u,u,A.k(A.y("R\xe9duire"),u,u,u,u,u,C.cP,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.fe(D.ql,new B.b88(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qC(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ea(p,B.bRa(o.e,!1,D.P1),C.r,!1,p,q.gadB(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aH)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.ck(A.M(A.a([new B.L1(x,v,u,56,p),C.L,B.c2f(x,22),C.q,A.k(q.am8(),p,p,p,p,p,D.w6,p,p,p)],y.p),C.m,C.h,C.D),p,p)}o=A.a([A.aar(0,x),A.fQ(p,A.pG(A.a1(12),B.bRa(o.d,!0,D.P1),C.aV),160,p,p,16,16,110),A.fQ(p,new A.at(36,36,A.b3(!1,D.abz,C.j,p,C.n,p,p,p,p,q.gadB(),p,A.cU(C.a21,p,p,p,p,C.P,C.cT,p,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fQ(p,new B.VZ(q.gakx(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fQ(24,B.c0t(q.ay,!0,v,x,q.gadE(),q.gadA(),q.gadC(),q.gadD(),q.gajn(),q.gakd(),!0),p,p,0,0,p,p))
o=A.ez(C.bj,o,C.i,C.bb,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fQ(p,A.tj(B.bRa(o.e,!1,D.uM),0),1,p,0,p,0,1))
if(q.x)v.push(A.fQ(p,new B.VZ(q.gakx(),p),p,p,16,p,16,p))
o=B.c2f(q.a.e,24)
u=A.k(q.am8(),p,p,p,p,p,D.w6,C.aj,p,p)
t=q.a
s=t.e
t=t.r
t=A.as(A.ck(new B.L1(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.M(A.a([C.L,o,C.q,new A.Y(C.mE,u,p),t,B.c0t(q.ay,!1,r,s,q.gadE(),q.gadA(),q.gadC(),q.gadD(),q.gajn(),q.gakd(),q.x),C.L],x),C.m,C.h,C.k))
v=A.ez(C.bj,v,C.i,C.bb,p)
o=v}return A.aQs(w,A.dC(p,C.l,A.fA(!0,o,C.P,!0),p,p,p),new B.b8r(q),y.K)}}
B.aha.prototype={
u(d){var x,w,v=this,u=null,t=A.a1(28),s=A.as(new B.xO(C.rH,v.e,A.y("Haut-parleur"),v.x,u,u),1),r=v.f?D.a8S:D.a8T,q=A.y("Appel vid\xe9o")
r=A.as(new B.xO(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a8E:D.a8D
w=y.p
q=A.ak(A.a([s,r,A.as(new B.xO(x,q,A.y("Muet"),v.w,u,u),1)],w),C.m,C.h,C.k,u)
x=A.y("Plus")
return A.a6(u,A.M(A.a([q,C.L,A.ak(A.a([A.as(new B.xO(C.BD,!1,x,v.r?v.Q:u,u,u),1),A.as(new B.xO(D.Bv,!1,A.y("Terminer"),v.as,C.ez,u),1),D.a7_],w),C.m,C.h,C.k,u)],w),C.m,C.h,C.D),C.j,u,u,new A.ah(D.ql,u,u,t,u,u,C.v),u,u,u,C.r7,D.a6C,u,u,u)}}
B.VZ.prototype={
u(d){var x=null
return A.M(A.a([new A.at(48,48,A.b3(!1,D.abl,C.j,x,C.n,x,x,x,x,this.c,x,A.cU(C.mb,x,x,x,x,C.P,C.cT,x,x)),x),C.a4,A.k(A.y("R\xe9duire"),x,x,x,x,x,C.QZ,x,x,x)],y.p),C.m,C.h,C.D)}}
B.xO.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.mb
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cU(s,t,t,t,t,C.P,C.cT,t,t)
return A.tj(A.M(A.a([new A.at(72,72,A.b3(!1,A.bH(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.q,A.k(u.e,t,t,t,t,t,D.aMR,C.aj,t,t)],y.p),C.m,C.h,C.D),w)}}
B.L1.prototype={
R(){return new B.alW(null,null)}}
B.alW.prototype={
V(){var x,w=this
w.a_()
x=A.c6(null,A.cr(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.N0(0,!0)
w.d!==$&&A.aK()
w.d=x},
aT(d){var x,w
this.b5(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cr(0,0,x?1100:2400,0)
w.N0(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aDL()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mD(v,x,v,t):A.mD(C.t,v,A.k(B.c3E(u.c),v,v,v,v,v,A.bj(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.M,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.at(r,r,A.hS(q,new B.bzG(w,s),u),v)}}
B.a1V.prototype={
m(){var x=this,w=x.b9$
if(w!=null)w.O(0,x.geG())
x.b9$=null
x.a9()},
bJ(){this.cE()
this.cv()
this.eH()}}
B.aWi.prototype={
DG(d){return this.bnN(d)},
bnN(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$DG=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.ja(0),$async$DG)
case 3:$.atE()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.T(["facingMode","user","width",A.T(["ideal",640],s,q),"height",A.T(["ideal",480],s,q),"frameRate",A.T(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Qh().zf(0,A.T(["audio",r,"video",q],s,y.z)),$async$DG)
case 4:p=f
u.b=p
t.szs(0,p)
case 1:return A.f(v,w)}})
return A.h($async$DG,w)},
vq(d,e){return this.boA(d,e)},
boA(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vq=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.ja(0),$async$vq)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.DG(e),$async$vq)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atE().a6v(d,A.D(y.N,y.z)),$async$vq)
case 6:t=v.a=g
s=u.ED(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.TS(0,p,u),$async$vq)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.AW(),$async$vq)
case 11:t.e=new B.aWk(v)
t.Q=new B.aWl(v)
t.d=new B.aWm(v)
return A.f(null,w)}})
return A.h($async$vq,w)},
aLO(d){var x,w,v,u=this
u.c=d
x=d.qC(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szs(0,d)
u.Fu()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szs(0,d)
v=u.r
if(v!=null)v.$0()}}},
Fu(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Fu=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.NZ(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aOp(n,s),$async$Fu)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.ps().$1("Appel : volume distant impossible : "+A.axO(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Fu,w)},
AW(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AW=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cgd(o)
m=B.cgc(o)
B.cgb(o)
r=new B.aRn(m)
q=r.d
if(q==null||J.aA(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.ET(r),$async$AW)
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
return A.h($async$AW,w)},
Cm(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cm=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.V_(0),$async$Cm)
case 3:t=e
x=4
return A.b(s.ER(0,t),$async$Cm)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cm,w)},
Cn(d){return this.beC(d)},
beC(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cn=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.EU(0,new B.C3(d.h(0,"sdp"),d.h(0,"type"))),$async$Cn)
case 3:x=4
return A.b(s.UX(0),$async$Cn)
case 4:t=f
x=5
return A.b(s.ER(0,t),$async$Cn)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cn,w)},
U1(d){return this.bas(d)},
bas(d){var x=0,w=A.i(y.H),v=this,u
var $async$U1=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.EU(0,new B.C3(d.h(0,"sdp"),d.h(0,"type"))),$async$U1)
case 2:return A.f(null,w)}})
return A.h($async$U1,w)},
TV(d){return this.ba9(d)},
ba9(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$TV=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.TN(new B.I3(A.av(d.h(0,"candidate")),A.av(d.h(0,"sdpMid")),A.eB(d.h(0,"sdpMLineIndex")))),$async$TV)
case 3:case 1:return A.f(v,w)}})
return A.h($async$TV,w)},
a_I(d){return this.ay7(d)},
ay7(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_I=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.NZ(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].skV(0,t)
return A.f(null,w)}})
return A.h($async$a_I,w)},
EP(d){return this.axX(d)},
axX(d){var x=0,w=A.i(y.H),v=this
var $async$EP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9i(d),$async$EP)
case 2:v.CW=d
x=3
return A.b(v.Fu(),$async$EP)
case 3:return A.f(null,w)}})
return A.h($async$EP,w)},
a_E(d){return this.axP(d)},
axP(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a_E=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qC(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].skV(0,d)
return A.f(null,w)}})
return A.h($async$a_E,w)},
U8(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$U8=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qC(0)
if(s==null)s=D.EI
if(s.length===0){x=1
break}x=3
return A.b(B.bQc(C.b.gT(s)),$async$U8)
case 3:case 1:return A.f(v,w)}})
return A.h($async$U8,w)},
ri(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ri=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qC(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atE()
m=y.N
l=y.S
x=7
return A.b(new B.Qh().zf(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ri)
case 7:r=a2
q=J.bUX(r)
if(J.aA(q)===0){v=!1
x=1
break}p=J.iH(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dn(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cI(m,y.H),$async$ri)
case 8:s.d.szs(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.c8A(e,p,m),$async$ri)
case 9:o=a2
s.as=o
x=10
return A.b(s.AW(),$async$ri)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bUW(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a31(n)
if(!i.b(g)){f=new A.aw($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$ri)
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
return A.h($async$ri,w)},
Jb(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jb=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.ri(),$async$Jb)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Cm(),$async$Jb)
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
return A.h($async$Jb,w)},
yH(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yH=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bP()===C.aE){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atE()
x=7
return A.b(new B.Qh().Es(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$yH)
case 7:q=a3
p=J.bUX(q)
if(J.aA(p)===0){v=!1
x=1
break}o=J.iH(p)
l=s.b
k=l==null?null:l.qC(0)
n=k==null?D.EI:k
s.ax=J.aA(n)!==0?J.iH(n):null
x=8
return A.b(r.Zb(o),$async$yH)
case 8:s.at=q
s.ay=!0
s.d.szs(0,q)
x=9
return A.b(s.AW(),$async$yH)
case 9:o.c=new B.aWj(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bUW(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a31(m)
if(!g.b(e)){d=new A.aw($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yH)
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
return A.h($async$yH,w)},
BQ(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BQ=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.Zb(q),$async$BQ)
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
o=o==null?null:o.ED(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a31(p)
if(!k.b(i)){h=new A.aw($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BQ)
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
s.d.szs(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BQ,w)},
OQ(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OQ=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.az
x=1
break}u=4
x=7
return A.b(J.c8X(o),$async$OQ)
case 7:r=e
q=B.csF(r,s.Q)
s.Q=q
A.ps().$1("Appel : statistiques : "+B.c3o(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.az
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$OQ,w)},
h0(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h0=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.ED(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a31(r)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$h0)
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
return A.b(B.a9i(!1),$async$h0)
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
p=p==null?null:p.av(0)
x=20
return A.b(y.x.b(p)?p:A.cI(p,y.H),$async$h0)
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
p=p==null?null:p.ED(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a31(q)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$h0)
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
return A.b(s.d.m(),$async$h0)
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
return A.b(s.e.m(),$async$h0)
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
return A.h($async$h0,w)}}
B.a4J.prototype={
gbcJ(){return this.b!=null&&!this.e},
UP(d,e){return this.bcK(d,e)},
bcK(d,e){var x=0,w=A.i(y.H),v=this
var $async$UP=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Fs(),$async$UP)
case 2:return A.f(null,w)}})
return A.h($async$UP,w)},
Fs(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fs=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aA(r)===0){x=1
break}u=4
q=B.c9n(B.bPg(A.c8(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Fs)
case 7:s.f=0
p=s.y
if(p!=null&&J.aA(p)!==0)try{o=y.N
q.gjZ().a.E(0,C.a9.h_(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cW(o,A.u(o).i("cW<1>")).bC(s.gb1S(),!0,s.gb0g(),new B.ayO(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3y()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fs,w)},
b1T(d){var x,w,v,u
try{x=C.a9.dq(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bRj(w))}catch(u){}},
a3y(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.amg[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d2(A.cr(0,0,0,x),new B.ayP(w))},
Ky(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Ky=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$Ky)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gjZ().av(0)
x=7
return A.b(y._.b(s)?s:A.cI(s,y.z),$async$Ky)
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
return A.h($async$Ky,w)}}
B.a8q.prototype={
rU(d){return this.bl8(d)},
bl8(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rU=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.a3z():r).aQ(0),$async$rU)
case 6:r=t.a
r.toString
x=7
return A.b(r.vQ(A.v4(A.c8("asset:///"+d,0,null),null,null),null,!0),$async$rU)
case 7:x=8
return A.b(t.a.iZ(C.K6),$async$rU)
case 8:x=9
return A.b(t.a.il(1),$async$rU)
case 9:x=10
return A.b(t.a.e6(0),$async$rU)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.af(p)
A.ps().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$rU,w)},
dZ(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$dZ)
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
return A.h($async$dZ,w)},
h0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$h0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$h0)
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
return A.h($async$h0,w)}}
B.aRc.prototype={
a6v(d,e){return this.bee(d,e)},
bee(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a6v=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.D(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.jK(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bC(t)))
t=J.n(s)
v=B.cga(C.eu.gpQ().c3(new A.f6(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a6v,w)}}
B.ow.prototype={
NZ(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.cZ(w,A.a3(w).i("cZ<1,ar>"))
J.fu(w,new B.aME(x))
return x},
qC(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.cZ(w,A.a3(w).i("cZ<1,ar>"))
J.fu(w,new B.aMF(x))
return x},
ED(d){var x=A.J(this.NZ(0),!0,y.G)
C.b.B(x,this.qC(0))
return x}}
B.a8Z.prototype={
aF4(d){var x=this,w=x.d
w.addEventListener("ended",A.bG(new B.aMB(x)))
w.addEventListener("mute",A.bG(new B.aMC(x)))
w.addEventListener("unmute",A.bG(new B.aMD(x)))},
skV(d,e){this.d.enabled=e},
U2(d,e){return this.bav(0,e)},
bav(d,e){var x=0,w=A.i(y.H),v=this
var $async$U2=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dh(v.d.applyConstraints(y.m.a(A.bC(e))),y.X),$async$U2)
case 2:return A.f(null,w)}})
return A.h($async$U2,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Qh.prototype={
zf(d,e){return this.ax_(0,e)},
ax_(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zf=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cr9())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fG(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aMq())
e.cb(0,"audio",new B.aMr())}catch(a0){A.pr("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fN(e.h(0,"audio"),i,i).aD(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.D(y.N,y.z)
J.fu(s,new B.aMs(r))
J.fG(e.h(0,"audio"),"optional")
J.nU(e.h(0,"audio"),r)}}catch(a0){q=A.af(a0)
p=A.b8(a0)
A.pr("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bC(e)
x=10
return A.b(A.dh(o.getUserMedia(h.a(n)),h),$async$zf)
case 10:m=a2
v=new B.ow(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zf)
case 11:l=a2
v=new B.ow(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
i=J.n(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zf,w)},
Es(d){return this.awo(d)},
awo(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Es=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bC(d)
n=y.m
x=10
return A.b(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Es)
case 10:q=f
v=new B.ow(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bC(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Es)
case 11:p=f
v=new B.ow(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.af(j)
n=J.n(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Es,w)}}
B.ab2.prototype={
aFe(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bG(new B.aRe(x)))
w.addEventListener("icecandidate",A.bG(new B.aRf(x)))
w.addEventListener("iceconnectionstatechange",A.bG(new B.aRg(x)))
w.onicegatheringstatechange=A.bG(new B.aRh(x))
w.addEventListener("signalingstatechange",A.bG(new B.aRi(x)))
if(!$.bTJ())w.addEventListener("connectionstatechange",A.bG(new B.aRj(x)))
w.addEventListener("negotiationneeded",A.bG(new B.aRk(x)))
w.addEventListener("track",A.bG(new B.aRl(x)))},
V_(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$V_=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createOffer(y.m.a(A.bC(A.D(y.N,y.z)))),y.A),$async$V_)
case 3:t=f
v=new B.C3(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$V_,w)},
UX(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$UX=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createAnswer(y.m.a(A.bC(A.D(y.N,y.z)))),y.A),$async$UX)
case 3:t=f
v=new B.C3(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UX,w)},
ER(d,e){return this.ay1(0,e)},
ay1(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$ER=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$ER)
case 2:return A.f(null,w)}})
return A.h($async$ER,w)},
EU(d,e){return this.ayi(0,e)},
ayi(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EU=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EU)
case 2:return A.f(null,w)}})
return A.h($async$EU,w)},
TN(d){return this.b9I(d)},
b9I(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$TN=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TN)
case 2:return A.f(null,w)}})
return A.h($async$TN,w)},
Ob(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$Ob=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dh(r.getStats(),y.m),$async$Ob)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2i(new B.aRm(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Ob,w)},
av(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$av=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dn(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$av,w)},
TS(d,e,f){return this.ba4(0,e,f)},
ba4(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$TS=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.ab4(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$TS,w)}}
B.ab4.prototype={
Zb(d){return this.bq3(d)},
bq3(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$Zb=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.f(null,w)}})
return A.h($async$Zb,w)},
ET(d){return this.ay9(d)},
ay9(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$ET=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a3(o).i("ae<1,an<m,@>>")
n=A.bC(A.J(new A.ae(o,new B.aRr(),n),!0,n.i("az.E")))
o=n==null?A.bC([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dh(p.setParameters(r),y.X),$async$ET)
case 7:x=8
return A.b(A.dn(!0,y.y),$async$ET)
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
throw A.j("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$ET,w)}}
B.bR9.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Sc.prototype={
sasV(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D4()
if(x!=null)x.style.objectFit=e},
an_(){var x=this,w=x.D4(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.apS(u,x.z!=null,0,t))},
szs(d,e){var x,w,v,u,t=this
if(e==null){x=t.D4()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qC(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a9(y.l.b(x)?x:new A.cZ(x,A.a3(x).i("cZ<1,ar>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.NZ(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a9(y.l.b(x)?x:new A.cZ(x,A.a3(x).i("cZ<1,ar>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNs()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D4()
if(u!=null){u.srcObject=t.x
x=t.D4()
x.toString
t.adj(x)}t.sl(0,t.a.bdd(t.z!=null))},
aNs(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D4(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].X(0)
q=u.D4()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ey()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
ja(d){var x=0,w=A.i(y.H),v=this
var $async$ja=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.M8()
$.ra().vu("RTCVideoRenderer-"+v.Q,new B.aRx(v),!0)
return A.f(null,w)}})
return A.h($async$ja,w)},
adj(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Se.prototype={
R(){return new B.Sf()}}
B.Sf.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.a7(0,v.gaXW())
x=v.a
w=x.c
w.as=x.e
w.sasV(0,x.d===D.uM?"contain":"cover")},
aXX(){if(this.c!=null)this.p(new B.aRy())},
m(){if(this.c!=null)this.a9()},
aT(d){var x,w
this.b5(d)
A.d2(A.cr(0,0,10,0),new B.aRA(this))
x=this.a
w=x.c
w.sasV(0,x.d===D.uM?"contain":"cover")},
u(d){return new A.lY(new B.aRz(this),null)}}
B.a77.prototype={
aEN(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aK()
x.a=new B.XE(d,x,new A.b6(new A.aw(w,y.c),y.u),e)
if(f.a.giu())f.a=new B.TO(g.i("@<0>").aR(g).i("TO<1,2>")).kh(f.a)
w=A.iy(null,new B.aFR(f,x),null,!0,g)
x.b!==$&&A.aK()
x.b=w},
aje(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.c()
w.av(0)}}
B.XE.prototype={
E(d,e){if(this.e)throw A.j(A.ac("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dQ(d,e){if(this.e)throw A.j(A.ac("Cannot add event after closing."))
if(this.d)return
this.aQ0(d,e)},
iI(d){return this.dQ(d,null)},
aQ0(d,e){var x=this
if(x.w){x.a.a.dQ(d,e)
return}x.c.jy(d,e)
x.ajf()
x.b.aje()
x.a.a.av(0).hc(new B.bbk())},
av(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aje()
x.c.d1(0,x.a.a.av(0))}return x.c.a},
ajf(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iec:1}
B.adz.prototype={}
B.adA.prototype={}
B.yM.prototype={
aeA(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fk(d,e))
x.av(0)},
ab8(d){var x
if((this.b.b&4)!==0)throw A.j(B.bRM())
x=A.bC(d)
x.toString
this.a.send(x)},
xE(d,e,f){return this.bcm(0,e,f)},
bcm(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xE=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bRM())
u.av(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xE,w)},
$ibRL:1}
B.u9.prototype={}
B.Jf.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Jf&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EV.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EV&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fZ(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fk.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fk&&e.a===this.a&&e.b===this.b},
gD(d){return A.fZ([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JK.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibx:1}
B.JJ.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auf.prototype={
gjZ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aH()
v=w.w=new B.ar6(w,x)}return v},
aEx(d){d.ih(0,new B.auj(this),new B.auk(this),y.a)}}
B.ar6.prototype={
av(d){var x=this.b
x.e=x.d=null
return this.aA0(0)}}
B.af8.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibx:1}
B.wW.prototype={
J(){return"RTCSignalingState."+this.b}}
B.S8.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wU.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nj.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.ab5.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wV.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRb.prototype={}
B.Qi.prototype={}
B.H9.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMo.prototype={}
B.I3.prototype={}
B.S9.prototype={}
B.bR8.prototype={}
B.ab3.prototype={}
B.I4.prototype={}
B.I2.prototype={}
B.aRn.prototype={}
B.Sa.prototype={}
B.aRs.prototype={}
B.C3.prototype={}
B.Uc.prototype={}
B.Sb.prototype={}
B.Sd.prototype={
apS(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Sd(x,w,v)},
bdd(d){return this.apS(null,d,null,null)},
j(d){var x=this
return A.a_(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ao<~>()","~()","~(IN)","bn(I3)","bn(Sb)","bn(nj)","~(@)","ow(@)","I2(ar)","an<m,@>(I4)","bn(bRL)","~(u9)"])
B.aXo.prototype={
$0(){return J.c8D(this.a.bd())},
$S:1}
B.aXp.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.b8(v)
this.b.dQ(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bMa.prototype={
$1(d){var x,w,v,u=$.aS().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a9.h_(A.T(["type","termine","contenu",A.D(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bM9.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avA.prototype={
$1(d){if(d==null)return null
return A.bL(J.n(d))},
$S:153}
B.b8t.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8s())},
$S:0}
B.b8s.prototype={
$0(){},
$S:0}
B.b8f.prototype={
$1(d){this.a.wt("candidat_ice",d,!1)},
$S:118}
B.b8g.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8e(x))},
$S:0}
B.b8e.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8h.prototype={
$0(){this.a.lA(A.y("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8i.prototype={
$0(){},
$S:0}
B.b8j.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8d(x,w))},
$S:42}
B.b8d.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8k.prototype={
$1(d){},
$S:215}
B.b8l.prototype={
$1(d){this.a.wz()},
$S:42}
B.b7T.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wt("annule",C.az,!1)
x.lA(A.y("Pas de r\xe9ponse"))}},
$S:0}
B.b7W.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.y("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.y("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b7X.prototype={
$1(d){this.a.wt("candidat_ice",d,!1)},
$S:118}
B.b7Y.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b7V(x))},
$S:0}
B.b7V.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b7Z.prototype={
$0(){this.a.lA(A.y("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8_.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b80.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b7U(x,w))},
$S:42}
B.b7U.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b81.prototype={
$1(d){},
$S:215}
B.b82.prototype={
$1(d){this.a.wz()},
$S:42}
B.b8n.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sg()},
$S:36}
B.b8o.prototype={
$1(d){this.a.lA(A.y("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8p.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1G("offre",d)},
$S:1079}
B.b8q.prototype={
$1(d){this.a.lA(A.y("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8c.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b89.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aT(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b8a.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8b.prototype={
$1(d){var x=this.a.c
if(x!=null)A.X(x,!1).ca()},
$S:6}
B.b8m.prototype={
$1(d){return A.D(y.N,y.z)},
$S:218}
B.b7P.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b7N.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b7O.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b7S.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b7M.prototype={
$1(d){var x=null,w=A.k(A.y("Statistiques de l\u2019appel"),x,x,x,x,x,C.cP,x,x,x),v=this.a,u=A.dX(A.k(v,x,x,x,x,x,C.cP,x,x,x),x,C.r,x,x,x,C.z)
return A.cp(A.a([A.aW(!1,A.k(A.y("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7K(d),x,x),A.aW(!1,A.k(A.y("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7L(v,d),x,x)],y.p),D.ql,u,x,w)},
$S:13}
B.b7K.prototype={
$0(){return A.X(this.a,!1).ca()},
$S:0}
B.b7L.prototype={
$0(){var x,w,v=null
A.yY(new A.rr(this.a))
x=this.b
A.X(x,!1).ca()
w=A.y("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.ad(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b7Q.prototype={
$0(){},
$S:0}
B.b7R.prototype={
$0(){},
$S:0}
B.b84.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.X(w,!1).ca()
x.FA()},
$S:0}
B.b85.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.X(w,!1).ca()
x.FD()},
$S:0}
B.b86.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.X(w,!1).ca()
x.Fj()},
$S:0}
B.b87.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.X(w,!1).XG().bg(0,new B.b83(x),y.H)},
$S:0}
B.b83.prototype={
$1(d){return this.a.aky()},
$S:10}
B.b88.prototype={
$1(d){return A.fA(!0,A.M(this.a,C.m,C.h,C.D),C.P,!0)},
$S:160}
B.b8r.prototype={
$2(d,e){if(!d)this.a.I4()},
$S:256}
B.bzG.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c_Q(A.a6(u,u,C.j,u,u,new A.ah(u,u,A.cv(C.t.bF(t*(1-s)),3),u,u,u,C.b8),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a6(u,u,C.j,u,u,new A.ah(u,u,A.cv(C.t,2),u,u,u,C.b8),u,w,u,u,u,u,u,w)
e.toString
return A.ez(C.T,A.a([s,w,e],y.p),C.i,C.bb,u)},
$S:1080}
B.bMA.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1081}
B.aWk.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWl.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aLO(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWm.prototype={
$1(d){var x
if(d===D.OQ){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWj.prototype={
$0(){var x=this.a
if(x.ay){x.BQ()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.ayO.prototype={
$1(d){return this.a.a3y()},
$S:17}
B.ayP.prototype={
$0(){var x=this.a
if(!x.e)x.Fs()},
$S:0}
B.bN1.prototype={
$1(d){return d.length!==0},
$S:12}
B.aME.prototype={
$1(d){return this.a.push(B.bQx(d))},
$S:17}
B.aMF.prototype={
$1(d){return this.a.push(B.bQx(d))},
$S:17}
B.aMB.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:21}
B.aMC.prototype={
$1(d){},
$S:21}
B.aMD.prototype={
$1(d){},
$S:21}
B.aMq.prototype={
$0(){return!1},
$S:53}
B.aMr.prototype={
$0(){return!1},
$S:53}
B.aMs.prototype={
$1(d){J.fu(d,new B.aMp(this.a))},
$S:118}
B.aMp.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:47}
B.aRe.prototype={
$1(d){},
$S:21}
B.aRf.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:21}
B.aRg.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cqL(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bTJ())switch(w.cx.a){case 0:w.cy=D.OV
break
case 1:w.cy=D.OW
break
case 3:w.cy=D.OX
break
case 5:w.cy=D.OT
break
case 6:w.cy=D.OU
break
case 7:w.cy=D.uK
break
default:break}},
$S:33}
B.aRh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cqM(w.iceGatheringState)},
$S:33}
B.aRi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.csU(w.signalingState)},
$S:33}
B.aRj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cst(w.connectionState)},
$S:33}
B.aRk.prototype={
$1(d){},
$S:33}
B.aRl.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bQx(d.track)
w=d.streams
w=y.l.b(w)?w:new A.cZ(w,A.a3(w).i("cZ<1,ar>"))
v=J.dz(w,new B.aRd(v),y.h)
u.$1(new B.Sb(A.J(v,!0,v.$ti.i("az.E")),x))}},
$S:21}
B.aRd.prototype={
$1(d){return new B.ow(d,this.a.as)},
$S:z+7}
B.aRm.prototype={
$2(d,e){var x,w,v=y.M.a(A.El(d)),u=A.D(y.N,y.z)
for(x=v.geA(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.k(0,J.n(w.a),w.b)}this.a.push(new B.Uc(d.type,u))},
$S:1082}
B.aRq.prototype={
$1(d){var x="id",w=y.f.a(A.El(d)),v=J.dl(w)
if(v.aD(w,x))v.k(w,x,C.e.v(A.j0(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I2()},
$S:z+8}
B.aRp.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.El(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.b7(j)
x=d.maxFramerate
x=x==null?o:A.b7(x)
w=d.minBitrate
w=w==null?o:A.b7(w)
v=d.numTemporalLayers
v=v==null?o:A.b7(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.b7(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.T(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c4t(p.h(0,"priority"))
l=k==null?D.uL:k
this.a.push(new B.I4(q,r,s,u,t,v,w,x,j,l,B.c4t(p.h(0,"networkPriority"))))},
$S:17}
B.aRo.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b7(v)
u=d.parameters
u=u==null?s:A.El(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ab3())},
$S:17}
B.aRr.prototype={
$1(d){var x,w,v=A.D(y.N,y.z)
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
x=$.c8r()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bN9.prototype={
$1(d){return J.jy(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:12}
B.aRx.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].X(0)
C.b.ab(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.adj(t)
v=y.bU.c
w.push(A.ht(t,"canplay",new B.aRt(x),!1,v))
w.push(A.ht(t,"resize",new B.aRu(x),!1,v))
w.push(A.ht(t,"error",new B.aRv(t),!1,v))
w.push(A.ht(t,"ended",new B.aRw(),!1,v))
return t},
$S:141}
B.aRt.prototype={
$1(d){this.a.an_()},
$S:17}
B.aRu.prototype={
$1(d){this.a.an_()},
$S:17}
B.aRv.prototype={
$1(d){var x,w,v=this.a.error
A.pr("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.Ka.h(0,A.ai(v,"code"))
x.toString
w=!J.o(A.ai(v,"message"),"")?A.ai(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.oG(x,C.K9.h(0,A.ai(v,"code")),w,null))},
$S:30}
B.aRw.prototype={
$1(d){},
$S:17}
B.aRy.prototype={
$0(){},
$S:0}
B.aRA.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRz.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGE("RTCVideoRenderer-"+w.Q)
else w=A.a6(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.ck(A.a6(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1083}
B.aFR.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hT(w.glB(w),new B.aFQ(v),w.grh())},
$S:0}
B.aFQ.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.ajf()
x=x.b
x===$&&A.c()
x.av(0)},
$S:0}
B.bbk.prototype={
$1(d){},
$S:20}
B.axH.prototype={
$1(d){this.a.d1(0,this.b)},
$S:21}
B.axI.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hx(new B.JK("Failed to connect WebSocket"))
else this.b.aeA(1006,"error")},
$S:21}
B.axJ.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.co("data")
if(typeof x==="string")w.b=new B.Jf(A.bF(x))
else if(typeof x==="object"&&A.bY4(y.m.a(x),"ArrayBuffer"))w.b=new B.EV(A.QF(y.R.a(x),0,null))
else throw A.j(A.ac("unexpected message type: "+J.ay(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.axK.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeA(d.code,d.reason)},
$S:21}
B.auj.prototype={
$1(d){var x=d.b,w=this.a
new A.cW(x,A.u(x).i("cW<1>")).dd(new B.aug(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cW(x,A.u(x).i("cW<1>")).blq(new B.auh(d),new B.aui(w,d))
w.f.dh(0)},
$S:z+10}
B.aug.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jf
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,w)
break $label0$0}x=d instanceof B.EV
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,v)
break $label0$0}if(d instanceof B.Fk){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.av(0)}}},
$S:z+11}
B.auh.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.au(B.bRM())
s=A.bC(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ab8(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ab8(new Uint8Array(A.bA(u)))
break $label1$1}t=A.aR("Cannot send "+J.ay(d).j(0))
throw A.j(t)}}catch(r){if(!(A.af(r) instanceof B.JJ))throw r}},
$S:14}
B.aui.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xE(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.af(q) instanceof B.JJ))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auk.prototype={
$1(d){var x,w=d instanceof A.UW?d:new B.af8(J.n(d)),v=this.a
v.f.hx(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.iI(w)
v=v.a
v===$&&A.c()
v.av(0)},
$S:33};(function aliases(){var x=B.FV.prototype
x.aA0=x.av
x=B.a1V.prototype
x.aDL=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.X2.prototype,"gamR","amS",2)
w(v,"gakd","I4",0)
w(v,"gakx","aky",1)
w(v,"gadD","Pt",0)
w(v,"gadC","Ps",0)
w(v,"gadA","Pq",0)
w(v,"gadB","FA",0)
w(v,"gadE","Pu",0)
w(v,"gajn","aZ0",1)
x(v=B.a4J.prototype,"gb1S","b1T",6)
w(v,"gb0g","a3y",1)
w(B.Sc.prototype,"ge_","m",0)
w(B.Sf.prototype,"gaXW","aXX",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Z,[B.FV,B.avy,B.IN,B.a52,B.aWi,B.a4J,B.a8q,B.aRb,B.Qi,B.H9,B.aMo,B.S9,B.Sa,B.aRs,B.adA,B.XE,B.adz,B.yM,B.u9,B.JK,B.af8,B.I3,B.bR8,B.ab3,B.I4,B.I2,B.aRn,B.C3,B.Uc,B.Sb,B.Sd])
v(B.TO,A.fB)
w(A.yZ,[B.aXo,B.bM9,B.b8t,B.b8s,B.b8g,B.b8e,B.b8h,B.b8i,B.b8d,B.b7T,B.b7W,B.b7Y,B.b7V,B.b7Z,B.b8_,B.b7U,B.b8c,B.b89,B.b8a,B.b7P,B.b7N,B.b7O,B.b7S,B.b7K,B.b7L,B.b7Q,B.b7R,B.b84,B.b85,B.b86,B.b87,B.aWj,B.ayP,B.aMq,B.aMr,B.aRy,B.aRA,B.aFR,B.aFQ,B.aui])
w(A.pH,[B.aXp,B.bMa,B.avA,B.b8f,B.b8j,B.b8k,B.b8l,B.b7X,B.b80,B.b81,B.b82,B.b8n,B.b8o,B.b8p,B.b8q,B.b8b,B.b8m,B.b7M,B.b83,B.b88,B.bMA,B.aWk,B.aWl,B.aWm,B.ayO,B.bN1,B.aME,B.aMF,B.aMB,B.aMC,B.aMD,B.aMs,B.aRe,B.aRf,B.aRg,B.aRh,B.aRi,B.aRj,B.aRk,B.aRl,B.aRd,B.aRq,B.aRp,B.aRo,B.aRr,B.bN9,B.aRx,B.aRt,B.aRu,B.aRv,B.aRw,B.bbk,B.axH,B.axI,B.axJ,B.axK,B.auj,B.aug,B.auh,B.auk])
w(A.Q,[B.vA,B.L1,B.Se])
w(A.U,[B.X2,B.a1V,B.Sf])
w(A.Nr,[B.b8r,B.bzG,B.aMp,B.aRm,B.aRz])
w(A.W,[B.aha,B.VZ,B.xO])
v(B.alW,B.a1V)
v(B.aRc,B.aRb)
v(B.ow,B.Qi)
v(B.a8Z,B.H9)
v(B.Qh,B.aMo)
v(B.ab2,B.S9)
v(B.ab4,B.Sa)
v(B.bR9,B.aRs)
v(B.Sc,A.dv)
w(B.adA,[B.a77,B.auf])
w(B.u9,[B.Jf,B.EV,B.Fk])
v(B.JJ,B.JK)
v(B.ar6,B.FV)
w(A.aiP,[B.wW,B.S8,B.wU,B.nj,B.ab5,B.wV])
x(B.a1V,A.eH)})()
A.aqH(b.typeUniverse,JSON.parse('{"FV":{"ec":["1"]},"TO":{"fB":["1","2"],"fB.S":"1","fB.T":"2"},"L1":{"Q":[],"l":[]},"vA":{"Q":[],"l":[]},"X2":{"U":["vA"]},"aha":{"W":[],"l":[]},"VZ":{"W":[],"l":[]},"xO":{"W":[],"l":[]},"alW":{"U":["L1"]},"ow":{"Qi":[]},"a8Z":{"H9":[]},"ab2":{"S9":[]},"ab4":{"Sa":[]},"Sc":{"dv":["Sd"],"aO":[]},"Se":{"Q":[],"l":[]},"Sf":{"U":["Se"]},"XE":{"ec":["1"]},"yM":{"bRL":[]},"Jf":{"u9":[]},"EV":{"u9":[]},"Fk":{"u9":[]},"JK":{"bx":[]},"JJ":{"bx":[]},"ar6":{"ec":["@"]},"af8":{"bx":[]}}'))
A.c19(b.typeUniverse,JSON.parse('{"FV":1,"XE":1,"adA":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yM"),L:x("bx"),_:x("ao<@>"),x:x("ao<~>"),T:x("B<an<m,K>>"),t:x("B<an<m,@>>"),Q:x("B<H9>"),B:x("B<ab3>"),O:x("B<I4>"),o:x("B<Uc>"),d:x("B<jn<@>>"),s:x("B<m>"),p:x("B<l>"),r:x("B<Z?>"),m:x("ar"),M:x("Q0<Z?,Z?>"),l:x("E<ar>"),F:x("E<an<m,@>>"),J:x("E<Uc>"),j:x("E<@>"),I:x("E<v>"),P:x("an<m,@>"),f:x("an<@,@>"),E:x("Qi"),G:x("H9"),h:x("ow"),R:x("q7"),a:x("bn"),K:x("Z"),W:x("I2"),Y:x("S9"),e:x("Sa"),v:x("C3"),Z:x("adz<Z?>"),N:x("m"),i:x("qJ"),k:x("fU"),D:x("u9"),U:x("al<m>"),g:x("dk<IN>"),n:x("dk<~>"),V:x("b6<yM>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("X9<ar>"),C:x("pf<ar>"),cF:x("aw<yM>"),c:x("aw<@>"),d4:x("aw<~>"),q:x("DU"),y:x("K"),z:x("@"),S:x("v"),A:x("ar?"),cO:x("an<m,@>?"),X:x("Z?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ql=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a2H=new B.a52(C.bP)
D.a6C=new A.V(8,20,8,20)
D.a7_=new A.e9(1,C.aO,C.vw,null)
D.Bv=new A.a4(57639,"MaterialIcons",null,!1)
D.a8D=new A.a4(58337,"MaterialIcons",null,!1)
D.a8E=new A.a4(58341,"MaterialIcons",null,!1)
D.a8L=new A.a4(58721,"MaterialIcons",null,!0)
D.a8P=new A.a4(58888,"MaterialIcons",null,!1)
D.a8S=new A.a4(59048,"MaterialIcons",null,!1)
D.a8T=new A.a4(59049,"MaterialIcons",null,!1)
D.abm=new A.aa(C.n1,null,C.f,null,null)
D.abl=new A.aa(C.n1,28,C.f,null,null)
D.a8W=new A.a4(61044,"MaterialIcons",null,!1)
D.abx=new A.aa(D.a8W,null,C.f,null,null)
D.BK=new A.a4(58923,"MaterialIcons",null,!1)
D.abA=new A.aa(D.BK,null,C.f,null,null)
D.abz=new A.aa(D.BK,20,C.f,null,null)
D.amg=A.a(x([1,2,4,8,16]),A.aq("B<v>"))
D.EI=A.a(x([]),y.Q)
D.Kp=new A.fy("FlutterWebRTC.Method",C.b9,null)
D.aCC=new B.nj(0,"RTCIceConnectionStateNew")
D.aCD=new B.nj(1,"RTCIceConnectionStateChecking")
D.aCE=new B.nj(2,"RTCIceConnectionStateCompleted")
D.aCF=new B.nj(3,"RTCIceConnectionStateConnected")
D.aCG=new B.nj(4,"RTCIceConnectionStateCount")
D.OQ=new B.nj(5,"RTCIceConnectionStateFailed")
D.aCH=new B.nj(6,"RTCIceConnectionStateDisconnected")
D.OR=new B.nj(7,"RTCIceConnectionStateClosed")
D.OS=new B.S8(0,"RTCIceGatheringStateNew")
D.aCI=new B.S8(1,"RTCIceGatheringStateGathering")
D.aCJ=new B.S8(2,"RTCIceGatheringStateComplete")
D.uK=new B.wU(0,"RTCPeerConnectionStateClosed")
D.OT=new B.wU(1,"RTCPeerConnectionStateFailed")
D.OU=new B.wU(2,"RTCPeerConnectionStateDisconnected")
D.OV=new B.wU(3,"RTCPeerConnectionStateNew")
D.OW=new B.wU(4,"RTCPeerConnectionStateConnecting")
D.OX=new B.wU(5,"RTCPeerConnectionStateConnected")
D.OY=new B.wV(0,"veryLow")
D.uL=new B.wV(1,"low")
D.OZ=new B.wV(2,"medium")
D.P_=new B.wV(3,"high")
D.aCK=new B.wW(0,"RTCSignalingStateStable")
D.aCL=new B.wW(1,"RTCSignalingStateHaveLocalOffer")
D.aCM=new B.wW(2,"RTCSignalingStateHaveRemoteOffer")
D.aCN=new B.wW(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCO=new B.wW(4,"RTCSignalingStateHaveRemotePrAnswer")
D.P0=new B.wW(5,"RTCSignalingStateClosed")
D.aCP=new B.Sd(0,0,0)
D.uM=new B.ab5(0,"RTCVideoViewObjectFitContain")
D.P1=new B.ab5(1,"RTCVideoViewObjectFitCover")
D.w6=new A.z(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aMR=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bSC=null
$.c0i=!1
$.bZu=1
$.ctg=A.T(["very-low",D.OY,"low",D.uL,"medium",D.OZ,"high",D.P_],y.N,A.aq("wV"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cwU","atE",()=>new B.aRc())
x($,"cuY","bTJ",()=>C.c.q(A.ai(A.ai(A.ai(A.bTo(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cBG","c8r",()=>A.T([D.OY,"very-low",D.uL,"low",D.OZ,"medium",D.P_,"high"],A.aq("wV"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"+m6XecJttOhwhO6BJ91YfCYE1IM=");