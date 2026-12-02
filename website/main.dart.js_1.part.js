((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FW:function FW(){},U3:function U3(d){this.$ti=d},aXQ:function aXQ(d){this.a=d},aXR:function aXR(d,e){this.a=d
this.b=e},
c4y(d){var x
B.bMw()
if(d.length===0)return
x=A.bI(new B.bN8(d))
self.window.addEventListener("beforeunload",x)
$.bTS=new B.bN7(x)},
bMw(){var x=$.bTS
if(x!=null)x.$0()
$.bTS=null},
bN8:function bN8(d){this.a=d},
bN7:function bN7(d){this.a=d},
aw_(d){var x,w,v=new B.aw0(),u=J.V(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.ax(u.h(d,"appele_id"))
A.ax(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avZ(t,x,w)},
bSv(d){var x,w,v,u=J.V(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mo(t,y.N,y.z):C.aF
if(u.h(d,"cree_le")!=null)A.bT(J.p(u.h(d,"cree_le")))
return new B.IO(s,x,w,v)},
ccf(d){var x,w,v,u,t,s,r=J.V(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a_O
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mo(s,u,t))}return new B.a5k(x)},
c5n(d){var x=J.V(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nE(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anu(w,v)},
cqu(d){var x,w,v=J.V(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anx(u,A.jn(w)?w:null,v)},
avZ:function avZ(d,e,f){this.a=d
this.c=e
this.w=f},
aw0:function aw0(){},
IO:function IO(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5k:function a5k(d){this.a=d},
atv(d){return B.crm(d)},
crm(d){var x=0,w=A.k(y.y),v
var $async$atv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atv,w)},
bYa(d,e,f,g,h,i,j,k,l,m){return new B.vw(f,m,h,l,i,d,j,k,e,g,null)},
c1N(d,e,f,g,h,i,j,k,l,m,n){return new B.ahq(e,g,f,d,n,k,j,i,h,l,m,null)},
c3A(d,e){var x=null
return new A.N(C.mE,A.e(d.toUpperCase(),x,2,C.T,x,x,A.a_(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.D,x,x,!0,x,1.2,x,x,x,x,x,x),C.aa,x,x),x)},
vw:function vw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xj:function Xj(d,e){var _=this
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
b8T:function b8T(d){this.a=d},
b8S:function b8S(){},
b8F:function b8F(d){this.a=d},
b8G:function b8G(d){this.a=d},
b8E:function b8E(d){this.a=d},
b8H:function b8H(d){this.a=d},
b8I:function b8I(){},
b8J:function b8J(d){this.a=d},
b8D:function b8D(d,e){this.a=d
this.b=e},
b8K:function b8K(){},
b8L:function b8L(d){this.a=d},
b8i:function b8i(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8m:function b8m(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8j:function b8j(d,e){this.a=d
this.b=e},
b8r:function b8r(){},
b8s:function b8s(d){this.a=d},
b8N:function b8N(d){this.a=d},
b8O:function b8O(d){this.a=d},
b8P:function b8P(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8C:function b8C(d){this.a=d},
b8z:function b8z(d,e){this.a=d
this.b=e},
b8A:function b8A(d){this.a=d},
b8B:function b8B(d){this.a=d},
b8M:function b8M(){},
b8e:function b8e(d,e){this.a=d
this.b=e},
b8c:function b8c(d,e){this.a=d
this.b=e},
b8d:function b8d(d,e){this.a=d
this.b=e},
b8h:function b8h(d){this.a=d},
b8b:function b8b(d){this.a=d},
b89:function b89(d){this.a=d},
b8a:function b8a(d,e){this.a=d
this.b=e},
b8f:function b8f(){},
b8g:function b8g(){},
b8u:function b8u(d){this.a=d},
b8v:function b8v(d){this.a=d},
b8w:function b8w(d){this.a=d},
b8x:function b8x(d){this.a=d},
b8t:function b8t(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8R:function b8R(d){this.a=d},
ahq:function ahq(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wf:function Wf(d,e){this.c=d
this.a=e},
xV:function xV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
L2:function L2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amf:function amf(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAr:function bAr(d,e){this.a=d
this.b=e},
a2k:function a2k(){},
cu7(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gI(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bm(j,"video/"))m=C.c.c1(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bj(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bj(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bj(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bj(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bj(k.h(0,"jitter"))
if(r==null)r=d
i=A.bj(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bj(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bj(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bj(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bj(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.U(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4H(d){var x=new B.bNy(),w=J.V(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNy:function bNy(){},
aWI:function aWI(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWK:function aWK(d){this.a=d},
aWL:function aWL(d){this.a=d},
aWM:function aWM(d){this.a=d},
aWJ:function aWJ(d){this.a=d},
a50:function a50(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azb:function azb(d){this.a=d},
azc:function azc(d){this.a=d},
c4X(d){var x=y.U,w=A.H(new A.al(A.a(d.split(" "),y.s),new B.bOc(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bOc:function bOc(){},
a8J:function a8J(){this.a=null},
aRC:function aRC(){},
om:function om(d,e){this.e=d
this.b=e},
aN_:function aN_(d){this.a=d},
aN0:function aN0(d){this.a=d},
bRL(d){var x=new B.a9h(d)
x.aFl(d)
return x},
a9h:function a9h(d){this.d=d
this.c=null},
aMX:function aMX(d){this.a=d},
aMY:function aMY(d){this.a=d},
aMZ:function aMZ(d){this.a=d},
Qj:function Qj(){},
aMM:function aMM(){},
aMN:function aMN(){},
aMO:function aMO(d){this.a=d},
aML:function aML(d){this.a=d},
chw(d,e){var x=y.N
x=new B.abh(d,e,A.C(x,y.E),A.C(x,y.z))
x.aFv(d,e)
return x},
abh:function abh(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRE:function aRE(d){this.a=d},
aRF:function aRF(d){this.a=d},
aRG:function aRG(d){this.a=d},
aRH:function aRH(d){this.a=d},
aRI:function aRI(d){this.a=d},
aRJ:function aRJ(d){this.a=d},
aRK:function aRK(d){this.a=d},
aRL:function aRL(d){this.a=d},
aRD:function aRD(d){this.a=d},
aRM:function aRM(d){this.a=d},
chz(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>"))
x=J.dv(x,new B.aRQ(),y.W)
return A.H(x,!0,x.$ti.i("aD.E"))},
chy(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRP(w))
return w},
chx(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRO(w))
return w},
aRQ:function aRQ(){},
aRP:function aRP(d){this.a=d},
aRO:function aRO(d){this.a=d},
abj:function abj(d){this.a=d},
aRR:function aRR(){},
bSl:function bSl(d){this.a=d},
csB(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOk())!==-1},
bOk:function bOk(){},
c_N(){var x=A.a([],y.d),w=$.c_O
$.c_O=w+1
return new B.Ss(w,x,D.aw6,$.ad())},
Ss:function Ss(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRX:function aRX(d){this.a=d},
aRT:function aRT(d){this.a=d},
aRU:function aRU(d){this.a=d},
aRV:function aRV(d){this.a=d},
aRW:function aRW(){},
bSm(d,e,f){return new B.Su(d,f,e,null)},
Su:function Su(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Sv:function Sv(){this.c=this.a=null},
aRY:function aRY(){},
aS_:function aS_(d){this.a=d},
aRZ:function aRZ(d){this.a=d},
bYO(d,e,f,g){var x,w={}
w.a=d
x=new B.a7p(g.i("a7p<0>"))
x.aF3(e,f,w,g)
return x},
a7p:function a7p(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGf:function aGf(d,e){this.a=d
this.b=e},
aGe:function aGe(d){this.a=d},
XZ:function XZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bc1:function bc1(){},
adO:function adO(d){this.b=this.a=$
this.$ti=d},
adP:function adP(){},
bQu(d,e){return B.cbj(d,e)},
cbj(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bQu=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Xy("ws")&&!d.Xy("wss"))throw A.l(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yY(r,A.iu(null,null,null,!1,y.D))
u=new A.az($.aE,y.cF)
p=new A.b9(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hB(new B.JJ("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p6(r,"open",!1,y.C).gT(0).bh(0,new B.ay7(p,q),y.H)
t=y.C
s=y.H
new A.p6(r,"error",!1,t).gT(0).bh(0,new B.ay8(p,q),s)
A.hp(r,"message",new B.ay9(q),!1,y.m)
new A.p6(r,"close",!1,t).gT(0).bh(0,new B.aya(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bQu,w)},
yY:function yY(d,e){this.a=d
this.b=e},
ay7:function ay7(d,e){this.a=d
this.b=e},
ay8:function ay8(d,e){this.a=d
this.b=e},
ay9:function ay9(d){this.a=d},
aya:function aya(d,e){this.a=d
this.b=e},
bSZ(){return new B.JI("Connection Closed")},
u5:function u5(){},
Je:function Je(d){this.a=d},
EX:function EX(d){this.a=d},
Fm:function Fm(d,e){this.a=d
this.b=e},
JJ:function JJ(d){this.a=d},
JI:function JI(d){this.a=d},
caI(d){var x=null,w=$.aE,v=new B.adO(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.bYO(new A.cX(s,A.u(s).i("cX<1>")),new A.Lw(t),!0,u)
v.b=B.bYO(new A.cX(t,A.u(t).i("cX<1>")),new A.Lw(s),!1,u)
v=new B.auE(new A.b9(new A.az(w,y.d4),y.w),v)
v.aEO(d)
return v},
auE:function auE(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auI:function auI(d){this.a=d},
auF:function auF(d){this.a=d},
auG:function auG(d){this.a=d},
auH:function auH(d,e){this.a=d
this.b=e},
auJ:function auJ(d){this.a=d},
ars:function ars(d,e){this.b=d
this.a=e},
afl:function afl(d){this.a=d},
csc(d){switch(d){case"new":return D.avU
case"checking":return D.avV
case"connected":return D.avX
case"completed":return D.avW
case"failed":return D.NQ
case"disconnected":return D.avZ
case"closed":return D.NR
case"count":return D.avY}return D.NR},
csd(d){switch(d){case"new":return D.NS
case"gathering":return D.aw_
case"complete":return D.aw0}return D.NS},
cum(d){switch(d){case"stable":return D.aw1
case"have-local-offer":return D.aw2
case"have-local-pranswer":return D.aw4
case"have-remote-offer":return D.aw3
case"have-remote-pranswer":return D.aw5
case"closed":return D.O0}return D.O0},
ctW(d){switch(d){case"new":return D.NV
case"connecting":return D.NW
case"connected":return D.NX
case"closed":return D.ut
case"disconnected":return D.NU
case"failed":return D.NT}return D.ut},
c5L(d){if(d==null)return null
return $.cuK.h(0,d)},
wZ:function wZ(d,e){this.a=d
this.b=e},
So:function So(d,e){this.a=d
this.b=e},
wX:function wX(d,e){this.a=d
this.b=e},
n8:function n8(d,e){this.a=d
this.b=e},
abk:function abk(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
aRB:function aRB(){},
Qk:function Qk(){},
Hb:function Hb(){},
aMK:function aMK(){},
I5:function I5(d,e,f){this.a=d
this.b=e
this.c=f},
Sp:function Sp(){},
bSk:function bSk(){},
abi:function abi(){},
I6:function I6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I4:function I4(){},
aRN:function aRN(d){this.d=d},
Sq:function Sq(){},
aRS:function aRS(){},
C1:function C1(d,e){this.a=d
this.b=e},
Us:function Us(d,e){this.b=d
this.d=e},
Sr:function Sr(d,e){this.b=d
this.c=e},
St:function St(d,e,f){this.a=d
this.b=e
this.c=f},
bUa(){var x=0,w=A.k(y.H),v
var $async$bUa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bUa,w)},
bRo(d){var x=0,w=A.k(y.y)
var $async$bRo=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bRo,w)},
a9B(d){var x=0,w=A.k(y.H),v
var $async$a9B=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1h("enableSpeakerphone",A.U(["enable",d],y.N,v),v,v),$async$a9B)
case 2:return A.i(null,w)}})
return A.j($async$a9B,w)},
aON(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aON=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mo(y.f.a(A.Ek(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Ud(0,u),$async$aON)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aON,w)},
b1h(d,e,f,g){return B.ckY(d,e,f,g,f.i("0?"))},
ckY(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1h=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1g(),$async$b1h)
case 3:v=D.Jp.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1h,w)},
b1g(){var x=0,w=A.k(y.H),v,u
var $async$b1g=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c1C?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Jp.ca("initialize",A.U(["options",A.C(v,u)],v,u),!1,y.H),$async$b1g)
case 4:$.c1C=!0
case 3:return A.i(null,w)}})
return A.j($async$b1g,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FW.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$ie8:1}
B.U3.prototype={
ko(d){var x=A.ct("subscription"),w=A.iu(new B.aXQ(x),null,null,!0,this.$ti.y[1])
x.b=d.hX(new B.aXR(this,w),w.gpM(w),w.grh())
return new A.cX(w,A.u(w).i("cX<1>"))}}
B.avZ.prototype={}
B.IO.prototype={}
B.a5k.prototype={}
B.vw.prototype={
P(){return new B.Xj(A.b4(y.N),C.S)}}
B.Xj.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWI(B.c_N(),B.c_N())
o.d!==$&&A.aP()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a50(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aP()
o.e=v
x.ch=new B.b8T(o)
o.fx=!0
u=new B.a8J()
o.fr!==$&&A.aP()
o.fr=u
t=w.x
if(t!=null){s=$.jr()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jr()
s=o.r
r=w.e
p=w.d
t.bg3(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Pt()
return}if(x.f)u.rW("assets/audio/tonalite-appel.wav")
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
w===$&&A.d()
w.dZ()
if(x.fx)w.h3()
w=$.jr()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMw()
w=x.d
w===$&&A.d()
w.h3()
w=x.e
w===$&&A.d()
w.KJ()}x.a5()},
Pt(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Pt=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aQ()
s.w=o.gMi()
o=$.jr()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aS(o,0,!1).eJ(n)}B.c4y(s.r)
u=4
s.a.toString
o=$.aQ()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Pt)
case 7:r=e
for(o=J.ab(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSv(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lC(A.b("Appel termin\xe9"))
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
n.f=new B.b8F(s)
n.r=new B.b8G(s)
n.w=new B.b8H(s)
s.z=!0
if(o)s.p(new B.b8I())
s.db=A.jP(C.cu,new B.b8J(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.c9(n,A.u(n).i("c9<1>")).dd(s.gan8())
o=o.w
s.dy=new A.c9(o,A.u(o).i("c9<1>")).dd(new B.b8K())
s.cx=A.jP(C.eJ,new B.b8L(s))
s.wE()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Pt,w)},
aMi(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d5(C.dM,new B.b8i(this))},
qR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qR=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$qR)
case 10:r=a0
j=s.r=B.aw_(r).a
x=8
break
case 9:i=$.aQ()
x=11
return A.c(i.CV(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jr()
i.bfO(j)
B.c4y(s.r)
if(s.a.f)i.Vy()
q=B.aw_(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lC(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aQ()
s.w=j.gMi()
f="ice"
s.a.toString
j=$.aQ()
p=j.Wo()
o=s.Ht()
x=12
return A.c(p,$async$qR)
case 12:n=a0
m=B.ccf(n)
x=15
return A.c(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8l(s))
x=16
return A.c(A.iL(C.k3,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lC(null)
x=1
break
case 14:s.aMi()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vw(A.U(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b8m(s)
j.r=new B.b8n(s)
j.w=new B.b8o(s)
if(s.c==null){x=1
break}s.p(new B.b8p(s))
i.bmy()
s.db=A.jP(C.cu,new B.b8q(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.c9(i,A.u(i).i("c9<1>")).dd(s.gan8())
i=j.w
s.dy=new A.c9(i,A.u(i).i("c9<1>")).dd(new B.b8r())
s.a.toString
i=$.aQ()
l=i.b
if(l!=null&&J.aB(l)!==0){s.a.toString
$.aQ()
j.V2(C.c.tb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jP(C.eJ,new B.b8s(s))
s.wE()
u=2
x=6
break
case 4:u=3
e=t
k=A.ai(e)
if(s.c==null){x=1
break}A.pj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.aye(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aWU(f)
j.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lC(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qR,w)},
aWU(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Ht(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Ht=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a0S(),$async$Ht)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.DL(s.a.d==="video"||s.at),$async$Ht)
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
return A.j($async$Ht,w)},
a0S(){var x=0,w=A.k(y.y),v,u=this
var $async$a0S=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atv(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0S,w)},
wE(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wE=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aQ()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$wE)
case 7:r=e
for(p=J.ab(r);p.u();){q=p.gI(p)
s.an9(B.bSv(q))}u=2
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
return A.j($async$wE,w)},
an9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ij(d)
break
case"reponse":if(!t.a.f)return
v=B.c5n(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Uc(A.U(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8N(t),y.a).hg(new B.b8O(t))
break
case"candidat_ice":u=B.cqu(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.U5(A.U(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.Co().bh(0,new B.b8P(t),y.a).hg(new B.b8Q(t))
break
case"refuse":t.lC(A.b("Appel refus\xe9"))
break
case"annule":t.lC(A.b("Appel annul\xe9"))
break
case"termine":t.lC(A.b("Appel termin\xe9"))
break}},
Ij(d){return this.b3b(d)},
b3b(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ij=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5n(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.ri(),$async$Ij)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8C(s))
$.jr().at0("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.Cp(A.U(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Ij)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sr()
s.a1V("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ij,w)},
Sr(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Sr=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.dZ()
u.p(new B.b8z(u,!1))
t=$.jr()
t.boH()
s=u.Q
t.a8U(u.as,s)
B.bUa()
case 1:return A.i(v,w)}})
return A.j($async$Sr,w)},
wy(d,e,f){return this.aNT(d,e,f)},
a1V(d,e){return this.wy(d,e,!0)},
aNT(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wy=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aQ()
x=6
return A.c(s.ar2(t.r,e,d),$async$wy)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wy,w)},
I8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.d()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aQ()
x=9
return A.c(q.L7(r,"termine"),$async$I8)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMw()
$.jr().Nt()
r=s.c
if(r!=null)A.Z(r,!1).bZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I8,w)},
akR(){var x=this
if(!x.x||x.y)return
$.jr().bq9()
x.p(new B.b8A(x))
$.aO.aQ$.push(new B.b8B(x))},
lC(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.d()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aQ()
w.L7(x,"termine").hg(new B.b8M())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.Y(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMw()
$.jr().Nt()
x=v.c
if(x!=null)A.Z(x,!1).bZ()},
PB(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_X(u),$async$PB)
case 2:if(v.c!=null)v.p(new B.b8e(v,u))
$.jr().a8U(v.as,u)
return A.i(null,w)}})
return A.j($async$PB,w)},
PA(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Pu(!v.as),$async$PA)
case 2:u=$.jr()
t=v.Q
u.a8U(v.as,t)
return A.i(null,w)}})
return A.j($async$PA,w)},
Pu(d){return this.aH3(d)},
aH3(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Pu=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.EV(d),$async$Pu)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ai(o)
A.pj().$1("Appel : haut-parleur impossible : "+A.aye(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8c(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Pu,w)},
Py(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Py=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_T(u),$async$Py)
case 2:if(v.c!=null)v.p(new B.b8d(v,u))
$.jr().bmJ(u)
return A.i(null,w)}})
return A.j($async$Py,w)},
FI(){var x=0,w=A.k(y.H),v=this,u
var $async$FI=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Uj(),$async$FI)
case 2:return A.i(null,w)}})
return A.j($async$FI,w)},
amq(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jr()
if(w.x){u=A.b(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bN(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bN(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PC(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PC=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Jk(),$async$PC)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8h(u))
$.jr().at0("video")
u.a1V("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PC,w)},
Fp(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Fp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.OZ(),$async$Fp)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.b("Statistiques indisponibles pour cet appel."):B.c4H(s)
t=u.c
t.toString
x=4
return A.c(A.ck(null,null,!0,null,new B.b8b(r),t,null,!0,y.H),$async$Fp)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Fp,w)},
FL(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$FL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.BS(),$async$FL)
case 5:if(u.c!=null)u.p(new B.b8f())
x=1
break
case 4:x=6
return A.c(t.yL(),$async$FL)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8g())
case 1:return A.i(v,w)}})
return A.j($async$FL,w)},
aZy(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7P,u,new B.b8u(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e2,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.ba(x?D.a55:D.a51,C.h,u,u)
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8v(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(v.x){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7M,u,new B.b8w(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e2,u,u,u),u,u))
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7z,u,new B.b8x(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e4(D.qe,new B.b8y(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e6(p,B.bSm(o.e,!1,D.O1),C.r,!1,p,q.gadS(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aK)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.K(A.a([new B.L2(x,v,u,56,p),C.R,B.c3A(x,22),C.q,A.e(q.amq(),p,p,p,p,p,D.vM,p,p,p)],y.p),C.m,C.f,C.E),p,p)}o=A.a([A.aaI(0,x),A.fL(p,A.nT(A.P(12),B.bSm(o.d,!0,D.O1),C.aN),160,p,p,16,16,110),A.fL(p,new A.au(36,36,A.aY(!1,D.a7O,C.k,p,C.n,p,p,p,p,q.gadS(),p,A.cM(C.a_L,p,p,p,p,C.N,C.cT,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fL(p,new B.Wf(q.gakQ(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fL(24,B.c1N(q.ay,!0,v,x,q.gadV(),q.gadR(),q.gadT(),q.gadU(),q.gajG(),q.gakw(),!0),p,p,0,0,p,p))
o=A.ey(C.bu,o,C.i,C.bi,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fL(p,A.tf(B.bSm(o.e,!1,D.uv),0),1,p,0,p,0,1))
if(q.x)v.push(A.fL(p,new B.Wf(q.gakQ(),p),p,p,16,p,16,p))
o=B.c3A(q.a.e,24)
u=A.e(q.amq(),p,p,p,p,p,D.vM,C.aa,p,p)
t=q.a
s=t.e
t=t.r
t=A.ag(A.bC(new B.L2(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.K(A.a([C.R,o,C.q,new A.N(C.mE,u,p),t,B.c1N(q.ay,!1,r,s,q.gadV(),q.gadR(),q.gadT(),q.gadU(),q.gajG(),q.gakw(),q.x),C.R],x),C.m,C.f,C.l))
v=A.ey(C.bu,v,C.i,C.bi,p)
o=v}return A.aQR(w,A.dL(p,C.j,A.eX(!0,o,C.N,!0),p,p,p),new B.b8R(q),y.K)}}
B.ahq.prototype={
t(d){var x,w,v=this,u=null,t=A.P(28),s=A.ag(new B.xV(C.ru,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a59:D.a5a,q=A.b("Appel vid\xe9o")
r=A.ag(new B.xV(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a4V:D.a4U
w=y.p
q=A.a9(A.a([s,r,A.ag(new B.xV(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.l,u)
x=A.b("Plus")
return A.a0(u,A.K(A.a([q,C.R,A.a9(A.a([A.ag(new B.xV(C.AY,!1,x,v.r?v.Q:u,u,u),1),A.ag(new B.xV(D.AS,!1,A.b("Terminer"),v.as,C.eE,u),1),D.a3z],w),C.m,C.f,C.l,u)],w),C.m,C.f,C.E),C.k,u,u,new A.aa(D.qe,u,u,t,u,u,C.w),u,u,u,C.A6,D.a3e,u,u,u)}}
B.Wf.prototype={
t(d){var x=null
return A.K(A.a([new A.au(48,48,A.aY(!1,D.a7y,C.k,x,C.n,x,x,x,x,this.c,x,A.cM(C.m9,x,x,x,x,C.N,C.cT,x)),x),C.a5,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.PZ,x,x,x)],y.p),C.m,C.f,C.E)}}
B.xV.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.m9
if(!r)x=C.h
else x=u.d?C.j:C.h
r=u.f
w=r==null?0.4:1
v=A.cM(s,t,t,t,t,C.N,C.cT,t)
return A.tf(A.K(A.a([new A.au(72,72,A.aY(!1,A.ba(u.c,x,t,30),C.k,t,C.n,t,t,t,t,r,t,v),t),C.q,A.e(u.e,t,t,t,t,t,D.aEb,C.aa,t,t)],y.p),C.m,C.f,C.E),w)}}
B.L2.prototype={
P(){return new B.amf(null,null)}}
B.amf.prototype={
U(){var x,w=this
w.Z()
x=A.cc(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Nc(0,!0)
w.d!==$&&A.aP()
w.d=x},
aT(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cx(0,0,x?1100:2400,0)
w.Nc(0,!0)}},
m(){var x=this.d
x===$&&A.d()
x.m()
this.aE2()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.my(v,x,v,t):A.my(C.u,v,A.e(B.c4X(u.c),v,v,v,v,v,A.a_(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.D,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hN(q,new B.bAr(w,s),u),v)}}
B.a2k.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bG(){this.cB()
this.ct()
this.eB()}}
B.aWI.prototype={
DL(d){return this.boo(d)},
boo(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$DL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jc(0),$async$DL)
case 3:$.au1()
s=y.N
r=A.U(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.U(["facingMode","user","width",A.U(["ideal",640],s,q),"height",A.U(["ideal",480],s,q),"frameRate",A.U(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qj().zi(0,A.U(["audio",r,"video",q],s,y.z)),$async$DL)
case 4:p=f
u.b=p
t.szv(0,p)
case 1:return A.i(v,w)}})
return A.j($async$DL,w)},
vw(d,e){return this.bpb(d,e)},
bpb(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vw=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jc(0),$async$vw)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.DL(e),$async$vw)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.au1().a6N(d,A.C(y.N,y.z)),$async$vw)
case 6:t=v.a=g
s=u.EJ(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.U2(0,p,u),$async$vw)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.AZ(),$async$vw)
case 11:t.e=new B.aWK(v)
t.Q=new B.aWL(v)
t.d=new B.aWM(v)
return A.i(null,w)}})
return A.j($async$vw,w)},
aM9(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szv(0,d)
u.FC()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szv(0,d)
v=u.r
if(v!=null)v.$0()}}},
FC(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FC=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.O7(0)
if(m==null)m=C.X
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aON(n,s),$async$FC)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ai(l)
A.pj().$1("Appel : volume distant impossible : "+A.aye(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$FC,w)},
AZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.U(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.chz(o)
m=B.chy(o)
B.chx(o)
r=new B.aRN(m)
q=r.d
if(q==null||J.aB(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.EZ(r),$async$AZ)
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
return A.j($async$AZ,w)},
Co(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Co=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vd(0),$async$Co)
case 3:t=e
x=4
return A.c(s.EX(0,t),$async$Co)
case 4:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Co,w)},
Cp(d){return this.bfb(d)},
bfb(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.F_(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Cp)
case 3:x=4
return A.c(s.Va(0),$async$Cp)
case 4:t=f
x=5
return A.c(s.EX(0,t),$async$Cp)
case 5:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cp,w)},
Uc(d){return this.bb_(d)},
bb_(d){var x=0,w=A.k(y.H),v=this,u
var $async$Uc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.F_(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Uc)
case 2:return A.i(null,w)}})
return A.j($async$Uc,w)},
U5(d){return this.baH(d)},
baH(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$U5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.TY(new B.I5(A.ax(d.h(0,"candidate")),A.ax(d.h(0,"sdpMid")),A.eA(d.h(0,"sdpMLineIndex")))),$async$U5)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U5,w)},
a_X(d){return this.ayo(d)},
ayo(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_X=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.O7(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skZ(0,t)
return A.i(null,w)}})
return A.j($async$a_X,w)},
EV(d){return this.ayd(d)},
ayd(d){var x=0,w=A.k(y.H),v=this
var $async$EV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9B(d),$async$EV)
case 2:v.CW=d
x=3
return A.c(v.FC(),$async$EV)
case 3:return A.i(null,w)}})
return A.j($async$EV,w)},
a_T(d){return this.ay5(d)},
ay5(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a_T=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skZ(0,d)
return A.i(null,w)}})
return A.j($async$a_T,w)},
Uj(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Uj=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.DE
if(s.length===0){x=1
break}x=3
return A.c(B.bRo(C.b.gT(s)),$async$Uj)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uj,w)},
ri(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ri=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qB(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.au1()
m=y.N
l=y.S
x=7
return A.c(new B.Qj().zi(0,A.U(["audio",!1,"video",A.U(["facingMode","user","width",A.U(["ideal",640],m,l),"height",A.U(["ideal",480],m,l),"frameRate",A.U(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ri)
case 7:r=a2
q=J.bWd(r)
if(J.aB(q)===0){v=!1
x=1
break}p=J.iE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cK(m,y.H),$async$ri)
case 8:s.d.szv(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.c9V(e,p,m),$async$ri)
case 9:o=a2
s.as=o
x=10
return A.c(s.AZ(),$async$ri)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bWc(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3m(n)
if(!i.b(g)){f=new A.az($.aE,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$ri)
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
return A.j($async$ri,w)},
Jk(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jk=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.ri(),$async$Jk)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Co(),$async$Jk)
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
return A.j($async$Jk,w)},
yL(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yL=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bS()===C.aI){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.au1()
x=7
return A.c(new B.Qj().Ey(A.U(["video",!0,"audio",!1],y.N,y.z)),$async$yL)
case 7:q=a3
p=J.bWd(q)
if(J.aB(p)===0){v=!1
x=1
break}o=J.iE(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.DE:k
s.ax=J.aB(n)!==0?J.iE(n):null
x=8
return A.c(r.Zm(o),$async$yL)
case 8:s.at=q
s.ay=!0
s.d.szv(0,q)
x=9
return A.c(s.AZ(),$async$yL)
case 9:o.c=new B.aWJ(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bWc(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3m(m)
if(!g.b(e)){d=new A.az($.aE,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$yL)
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
return A.j($async$yL,w)},
BS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zm(q),$async$BS)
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
o=o==null?null:o.EJ(0)
if(o==null)o=C.X
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3m(p)
if(!k.b(i)){h=new A.az($.aE,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$BS)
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
s.d.szv(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$BS,w)},
OZ(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aF
x=1
break}u=4
x=7
return A.c(J.cah(o),$async$OZ)
case 7:r=e
q=B.cu7(r,s.Q)
s.Q=q
A.pj().$1("Appel : statistiques : "+B.c4H(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aF
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$OZ,w)},
h3(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h3=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EJ(0)
if(p==null)p=C.X
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3m(r)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h3)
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
return A.c(B.a9B(!1),$async$h3)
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
return A.c(y.x.b(p)?p:A.cK(p,y.H),$async$h3)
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
p=p==null?null:p.EJ(0)
if(p==null)p=C.X
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3m(q)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h3)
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
return A.c(s.d.m(),$async$h3)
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
return A.c(s.e.m(),$async$h3)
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
return A.j($async$h3,w)}}
B.a50.prototype={
gbdj(){return this.b!=null&&!this.e},
V2(d,e){return this.bdk(d,e)},
bdk(d,e){var x=0,w=A.k(y.H),v=this
var $async$V2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.FB(),$async$V2)
case 2:return A.i(null,w)}})
return A.j($async$V2,w)},
FB(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FB=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aB(r)===0){x=1
break}u=4
q=B.caI(B.bQu(A.cd(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$FB)
case 7:s.f=0
p=s.y
if(p!=null&&J.aB(p)!==0)try{o=y.N
q.gk6().a.E(0,C.a8.fn(A.U(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.cX(o,A.u(o).i("cX<1>")).bC(s.gb2k(),!0,s.gb0M(),new B.azb(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3Q()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FB,w)},
b2l(d){var x,w,v,u
try{x=C.a8.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSv(w))}catch(u){}},
a3Q(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.agP[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d5(A.cx(0,0,0,x),new B.azc(w))},
KJ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$KJ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$KJ)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk6().az(0)
x=7
return A.c(y._.b(s)?s:A.cK(s,y.z),$async$KJ)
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
return A.j($async$KJ,w)}}
B.a8J.prototype={
rW(d){return this.blI(d)},
blI(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$rW=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3T():r).aR(0),$async$rW)
case 6:r=t.a
r.toString
x=7
return A.c(r.vV(A.v_(A.cd("asset:///"+d,0,null),null,null),null,!0),$async$rW)
case 7:x=8
return A.c(t.a.j0(C.J5),$async$rW)
case 8:x=9
return A.c(t.a.im(1),$async$rW)
case 9:x=10
return A.c(t.a.e6(0),$async$rW)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ai(p)
A.pj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$rW,w)},
dZ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$dZ)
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
return A.j($async$dZ,w)},
h3(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h3=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$h3)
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
return A.j($async$h3,w)}}
B.aRC.prototype={
a6N(d,e){return this.beQ(d,e)},
beQ(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a6N=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.U(["mandatory",A.C(r,r),"optional",A.a([A.U(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.p(s)
v=B.chw(C.ez.gpR().c5(new A.f1(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6N,w)}}
B.om.prototype={
O7(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN_(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN0(x))
return x},
EJ(d){var x=A.H(this.O7(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a9h.prototype={
aFl(d){var x=this,w=x.d
w.addEventListener("ended",A.bI(new B.aMX(x)))
w.addEventListener("mute",A.bI(new B.aMY(x)))
w.addEventListener("unmute",A.bI(new B.aMZ(x)))},
skZ(d,e){this.d.enabled=e},
Ud(d,e){return this.bb2(0,e)},
bb2(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ud=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dh(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Ud)
case 2:return A.i(null,w)}})
return A.j($async$Ud,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Qj.prototype={
zi(d,e){return this.axg(0,e)},
axg(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zi=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.csB())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fE(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMM())
e.ce(0,"audio",new B.aMN())}catch(a0){A.pi("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h5(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.C(y.N,y.z)
J.fs(s,new B.aMO(r))
J.fE(e.h(0,"audio"),"optional")
J.nI(e.h(0,"audio"),r)}}catch(a0){q=A.ai(a0)
p=A.bd(a0)
A.pi("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dh(o.getUserMedia(h.a(n)),h),$async$zi)
case 10:m=a2
v=new B.om(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zi)
case 11:l=a2
v=new B.om(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ai(f)
i=J.p(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zi,w)},
Ey(d){return this.awF(d)},
awF(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ey=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bF(d)
n=y.m
x=10
return A.c(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Ey)
case 10:q=f
v=new B.om(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bF(A.U(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Ey)
case 11:p=f
v=new B.om(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ai(j)
n=J.p(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ey,w)}}
B.abh.prototype={
aFv(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bI(new B.aRE(x)))
w.addEventListener("icecandidate",A.bI(new B.aRF(x)))
w.addEventListener("iceconnectionstatechange",A.bI(new B.aRG(x)))
w.onicegatheringstatechange=A.bI(new B.aRH(x))
w.addEventListener("signalingstatechange",A.bI(new B.aRI(x)))
if(!$.bUX())w.addEventListener("connectionstatechange",A.bI(new B.aRJ(x)))
w.addEventListener("negotiationneeded",A.bI(new B.aRK(x)))
w.addEventListener("track",A.bI(new B.aRL(x)))},
Vd(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createOffer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Vd)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vd,w)},
Va(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Va=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createAnswer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Va)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Va,w)},
EX(d,e){return this.ayi(0,e)},
ayi(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$EX=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$EX)
case 2:return A.i(null,w)}})
return A.j($async$EX,w)},
F_(d,e){return this.ayz(0,e)},
ayz(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$F_=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$F_)
case 2:return A.i(null,w)}})
return A.j($async$F_,w)},
TY(d){return this.baf(d)},
baf(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$TY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TY)
case 2:return A.i(null,w)}})
return A.j($async$TY,w)},
Ok(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Ok=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dh(r.getStats(),y.m),$async$Ok)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2I(new B.aRM(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ok,w)},
az(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$az=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$az,w)},
U2(d,e,f){return this.baC(0,e,f)},
baC(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$U2=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abj(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$U2,w)}}
B.abj.prototype={
Zm(d){return this.bqD(d)},
bqD(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zm=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ai(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zm,w)},
EZ(d){return this.ayq(d)},
ayq(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EZ=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("aj<1,aq<n,@>>")
n=A.bF(A.H(new A.aj(o,new B.aRR(),n),!0,n.i("aD.E")))
o=n==null?A.bF([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dh(p.setParameters(r),y.X),$async$EZ)
case 7:x=8
return A.c(A.dm(!0,y.y),$async$EZ)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ai(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EZ,w)}}
B.bSl.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ai(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Ss.prototype={
satd(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D8()
if(x!=null)x.style.objectFit=e},
anh(){var x=this,w=x.D8(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqb(u,x.z!=null,0,t))},
szv(d,e){var x,w,v,u,t=this
if(e==null){x=t.D8()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.O7(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNO()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D8()
if(u!=null){u.srcObject=t.x
x=t.D8()
x.toString
t.adA(x)}t.sl(0,t.a.bdP(t.z!=null))},
aNO(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D8(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.D8()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ez()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jc(d){var x=0,w=A.k(y.H),v=this
var $async$jc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.M7()
$.r7().vA("RTCVideoRenderer-"+v.Q,new B.aRX(v),!0)
return A.i(null,w)}})
return A.j($async$jc,w)},
adA(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Su.prototype={
P(){return new B.Sv()}}
B.Sv.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYo())
x=v.a
w=x.c
w.as=x.e
w.satd(0,x.d===D.uv?"contain":"cover")},
aYp(){if(this.c!=null)this.p(new B.aRY())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b6(d)
A.d5(A.cx(0,0,10,0),new B.aS_(this))
x=this.a
w=x.c
w.satd(0,x.d===D.uv?"contain":"cover")},
t(d){return new A.mR(new B.aRZ(this),null)}}
B.a7p.prototype={
aF3(d,e,f,g){var x=this,w=$.aE
x.a!==$&&A.aP()
x.a=new B.XZ(d,x,new A.b9(new A.az(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.U3(g.i("@<0>").aS(g).i("U3<1,2>")).ko(f.a)
w=A.iu(null,new B.aGf(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
ajx(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.XZ.prototype={
E(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.aQn(d,e)},
iK(d){return this.dR(d,null)},
aQn(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jB(d,e)
x.ajy()
x.b.ajx()
x.a.a.az(0).hg(new B.bc1())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajx()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajy(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$ie8:1}
B.adO.prototype={}
B.adP.prototype={}
B.yY.prototype={
aeU(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fm(d,e))
x.az(0)},
abp(d){var x
if((this.b.b&4)!==0)throw A.l(B.bSZ())
x=A.bF(d)
x.toString
this.a.send(x)},
xJ(d,e,f){return this.bcY(0,e,f)},
bcY(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xJ=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bSZ())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xJ,w)},
$ibSY:1}
B.u5.prototype={}
B.Je.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Je&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EX.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EX&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fU(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fm.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fm&&e.a===this.a&&e.b===this.b},
gD(d){return A.fU([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JJ.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.JI.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auE.prototype={
gk6(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aJ()
v=w.w=new B.ars(w,x)}return v},
aEO(d){d.ii(0,new B.auI(this),new B.auJ(this),y.a)}}
B.ars.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAh(0)}}
B.afl.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.wZ.prototype={
J(){return"RTCSignalingState."+this.b}}
B.So.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wX.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n8.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abk.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wY.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRB.prototype={}
B.Qk.prototype={}
B.Hb.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMK.prototype={}
B.I5.prototype={}
B.Sp.prototype={}
B.bSk.prototype={}
B.abi.prototype={}
B.I6.prototype={}
B.I4.prototype={}
B.aRN.prototype={}
B.Sq.prototype={}
B.aRS.prototype={}
B.C1.prototype={}
B.Us.prototype={}
B.Sr.prototype={}
B.St.prototype={
aqb(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.St(x,w,v)},
bdP(d){return this.aqb(null,d,null,null)},
j(d){var x=this
return A.a2(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["at<~>()","~()","~(IO)","bl(I5)","bl(Sr)","bl(n8)","~(@)","om(@)","I4(av)","aq<n,@>(I6)","bl(bSY)","~(u5)"])
B.aXQ.prototype={
$0(){return J.c9Y(this.a.bd())},
$S:1}
B.aXR.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ai(v)
if(y.i.b(u)){x=u
w=A.bd(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bN8.prototype={
$1(d){var x,w,v,u=$.aQ().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fn(A.U(["type","termine","contenu",A.C(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bN7.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aw0.prototype={
$1(d){if(d==null)return null
return A.bT(J.p(d))},
$S:144}
B.b8T.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8S())},
$S:0}
B.b8S.prototype={
$0(){},
$S:0}
B.b8F.prototype={
$1(d){this.a.wy("candidat_ice",d,!1)},
$S:150}
B.b8G.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8E(x))},
$S:0}
B.b8E.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8H.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8I.prototype={
$0(){},
$S:0}
B.b8J.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8D(x,w))},
$S:43}
B.b8D.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8K.prototype={
$1(d){},
$S:208}
B.b8L.prototype={
$1(d){this.a.wE()},
$S:43}
B.b8i.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wy("annule",C.aF,!1)
x.lC(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b8l.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8m.prototype={
$1(d){this.a.wy("candidat_ice",d,!1)},
$S:150}
B.b8n.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8k(x))},
$S:0}
B.b8k.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8o.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8p.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8q.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8j(x,w))},
$S:43}
B.b8j.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8r.prototype={
$1(d){},
$S:208}
B.b8s.prototype={
$1(d){this.a.wE()},
$S:43}
B.b8N.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sr()},
$S:37}
B.b8O.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b8P.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1V("offre",d)},
$S:1064}
B.b8Q.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b8C.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8z.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aS(Date.now(),0,!1)
x.CW=C.S},
$S:0}
B.b8A.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8B.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bZ()},
$S:6}
B.b8M.prototype={
$1(d){return A.C(y.N,y.z)},
$S:171}
B.b8e.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8c.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8d.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8h.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8b.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e2,x,x,x),v=this.a,u=A.dS(A.e(v,x,x,x,x,x,C.e2,x,x,x),x,C.r,x,x,x,C.A)
return A.cu(A.a([A.b0(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b89(d),x,x),A.b0(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8a(v,d),x,x)],y.p),D.qe,u,x,w)},
$S:13}
B.b89.prototype={
$0(){return A.Z(this.a,!1).bZ()},
$S:0}
B.b8a.prototype={
$0(){var x,w,v=null
A.z9(new A.rn(this.a))
x=this.b
A.Z(x,!1).bZ()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.Y(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8f.prototype={
$0(){},
$S:0}
B.b8g.prototype={
$0(){},
$S:0}
B.b8u.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FI()},
$S:0}
B.b8v.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FL()},
$S:0}
B.b8w.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.Fp()},
$S:0}
B.b8x.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).Mf().bh(0,new B.b8t(x),y.H)},
$S:0}
B.b8t.prototype={
$1(d){return this.a.akR()},
$S:10}
B.b8y.prototype={
$1(d){return A.eX(!0,A.K(this.a,C.m,C.f,C.E),C.N,!0)},
$S:92}
B.b8R.prototype={
$2(d,e){if(!d)this.a.I8()},
$S:233}
B.bAr.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c19(A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bQ(C.u.bJ(t*(1-s)),3),u,u,u,C.b_),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bQ(C.u,2),u,u,u,C.b_),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.Y,A.a([s,w,e],y.p),C.i,C.bi,u)},
$S:1065}
B.bNy.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1066}
B.aWK.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.U(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWL.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aM9(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWM.prototype={
$1(d){var x
if(d===D.NQ){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWJ.prototype={
$0(){var x=this.a
if(x.ay){x.BS()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.azb.prototype={
$1(d){return this.a.a3Q()},
$S:17}
B.azc.prototype={
$0(){var x=this.a
if(!x.e)x.FB()},
$S:0}
B.bOc.prototype={
$1(d){return d.length!==0},
$S:11}
B.aN_.prototype={
$1(d){return this.a.push(B.bRL(d))},
$S:17}
B.aN0.prototype={
$1(d){return this.a.push(B.bRL(d))},
$S:17}
B.aMX.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:23}
B.aMY.prototype={
$1(d){},
$S:23}
B.aMZ.prototype={
$1(d){},
$S:23}
B.aMM.prototype={
$0(){return!1},
$S:50}
B.aMN.prototype={
$0(){return!1},
$S:50}
B.aMO.prototype={
$1(d){J.fs(d,new B.aML(this.a))},
$S:150}
B.aML.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:45}
B.aRE.prototype={
$1(d){},
$S:23}
B.aRF.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I5(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:23}
B.aRG.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.csc(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bUX())switch(w.cx.a){case 0:w.cy=D.NV
break
case 1:w.cy=D.NW
break
case 3:w.cy=D.NX
break
case 5:w.cy=D.NT
break
case 6:w.cy=D.NU
break
case 7:w.cy=D.ut
break
default:break}},
$S:33}
B.aRH.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.csd(w.iceGatheringState)},
$S:33}
B.aRI.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cum(w.signalingState)},
$S:33}
B.aRJ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ctW(w.connectionState)},
$S:33}
B.aRK.prototype={
$1(d){},
$S:33}
B.aRL.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRL(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
v=J.dv(w,new B.aRD(v),y.h)
u.$1(new B.Sr(A.H(v,!0,v.$ti.i("aD.E")),x))}},
$S:23}
B.aRD.prototype={
$1(d){return new B.om(d,this.a.as)},
$S:z+7}
B.aRM.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ek(d)),u=A.C(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Us(d.type,u))},
$S:1067}
B.aRQ.prototype={
$1(d){var x="id",w=y.f.a(A.Ek(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I4()},
$S:z+8}
B.aRP.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ek(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bc(j)
x=d.maxFramerate
x=x==null?o:A.bc(x)
w=d.minBitrate
w=w==null?o:A.bc(w)
v=d.numTemporalLayers
v=v==null?o:A.bc(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bc(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.U(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c5L(p.h(0,"priority"))
l=k==null?D.uu:k
this.a.push(new B.I6(q,r,s,u,t,v,w,x,j,l,B.c5L(p.h(0,"networkPriority"))))},
$S:17}
B.aRO.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bc(v)
u=d.parameters
u=u==null?s:A.Ek(u)
t=y.z
t=A.U(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abi())},
$S:17}
B.aRR.prototype={
$1(d){var x,w,v=A.C(y.N,y.z)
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
x=$.c9M()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOk.prototype={
$1(d){return J.js(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:11}
B.aRX.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].X(0)
C.b.ac(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.adA(t)
v=y.bU.c
w.push(A.hp(t,"canplay",new B.aRT(x),!1,v))
w.push(A.hp(t,"resize",new B.aRU(x),!1,v))
w.push(A.hp(t,"error",new B.aRV(t),!1,v))
w.push(A.hp(t,"ended",new B.aRW(),!1,v))
return t},
$S:153}
B.aRT.prototype={
$1(d){this.a.anh()},
$S:17}
B.aRU.prototype={
$1(d){this.a.anh()},
$S:17}
B.aRV.prototype={
$1(d){var x,w,v=this.a.error
A.pi("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.J9.h(0,A.an(v,"code"))
x.toString
w=!J.o(A.an(v,"message"),"")?A.an(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ow(x,C.J8.h(0,A.an(v,"code")),w,null))},
$S:30}
B.aRW.prototype={
$1(d){},
$S:17}
B.aRY.prototype={
$0(){},
$S:0}
B.aS_.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRZ.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aH2("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bC(A.a0(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1068}
B.aGf.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hX(w.glD(w),new B.aGe(v),w.grh())},
$S:0}
B.aGe.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ajy()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bc1.prototype={
$1(d){},
$S:19}
B.ay7.prototype={
$1(d){this.a.d1(0,this.b)},
$S:23}
B.ay8.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hB(new B.JJ("Failed to connect WebSocket"))
else this.b.aeU(1006,"error")},
$S:23}
B.ay9.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.Je(A.bH(x))
else if(typeof x==="object"&&A.bZm(y.m.a(x),"ArrayBuffer"))w.b=new B.EX(A.QH(y.R.a(x),0,null))
else throw A.l(A.af("unexpected message type: "+J.aA(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.aya.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeU(d.code,d.reason)},
$S:23}
B.auI.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.u(x).i("cX<1>")).dd(new B.auF(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.cX(x,A.u(x).i("cX<1>")).bm_(new B.auG(d),new B.auH(w,d))
w.f.dh(0)},
$S:z+10}
B.auF.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Je
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,w)
break $label0$0}x=d instanceof B.EX
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,v)
break $label0$0}if(d instanceof B.Fm){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.az(0)}}},
$S:z+11}
B.auG.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aw(B.bSZ())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abp(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abp(new Uint8Array(A.bD(u)))
break $label1$1}t=A.aV("Cannot send "+J.aA(d).j(0))
throw A.l(t)}}catch(r){if(!(A.ai(r) instanceof B.JI))throw r}},
$S:14}
B.auH.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xJ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ai(q) instanceof B.JI))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.auJ.prototype={
$1(d){var x,w=d instanceof A.Vd?d:new B.afl(J.p(d)),v=this.a
v.f.hB(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iK(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:33};(function aliases(){var x=B.FW.prototype
x.aAh=x.az
x=B.a2k.prototype
x.aE2=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xj.prototype,"gan8","an9",2)
w(v,"gakw","I8",0)
w(v,"gakQ","akR",1)
w(v,"gadU","PB",0)
w(v,"gadT","PA",0)
w(v,"gadR","Py",0)
w(v,"gadS","FI",0)
w(v,"gadV","PC",0)
w(v,"gajG","aZy",1)
x(v=B.a50.prototype,"gb2k","b2l",6)
w(v,"gb0M","a3Q",1)
w(B.Ss.prototype,"ge_","m",0)
w(B.Sv.prototype,"gaYo","aYp",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.FW,B.avZ,B.IO,B.a5k,B.aWI,B.a50,B.a8J,B.aRB,B.Qk,B.Hb,B.aMK,B.Sp,B.Sq,B.aRS,B.adP,B.XZ,B.adO,B.yY,B.u5,B.JJ,B.afl,B.I5,B.bSk,B.abi,B.I6,B.I4,B.aRN,B.C1,B.Us,B.Sr,B.St])
v(B.U3,A.fz)
w(A.za,[B.aXQ,B.bN7,B.b8T,B.b8S,B.b8G,B.b8E,B.b8H,B.b8I,B.b8D,B.b8i,B.b8l,B.b8n,B.b8k,B.b8o,B.b8p,B.b8j,B.b8C,B.b8z,B.b8A,B.b8e,B.b8c,B.b8d,B.b8h,B.b89,B.b8a,B.b8f,B.b8g,B.b8u,B.b8v,B.b8w,B.b8x,B.aWJ,B.azc,B.aMM,B.aMN,B.aRY,B.aS_,B.aGf,B.aGe,B.auH])
w(A.px,[B.aXR,B.bN8,B.aw0,B.b8F,B.b8J,B.b8K,B.b8L,B.b8m,B.b8q,B.b8r,B.b8s,B.b8N,B.b8O,B.b8P,B.b8Q,B.b8B,B.b8M,B.b8b,B.b8t,B.b8y,B.bNy,B.aWK,B.aWL,B.aWM,B.azb,B.bOc,B.aN_,B.aN0,B.aMX,B.aMY,B.aMZ,B.aMO,B.aRE,B.aRF,B.aRG,B.aRH,B.aRI,B.aRJ,B.aRK,B.aRL,B.aRD,B.aRQ,B.aRP,B.aRO,B.aRR,B.bOk,B.aRX,B.aRT,B.aRU,B.aRV,B.aRW,B.bc1,B.ay7,B.ay8,B.ay9,B.aya,B.auI,B.auF,B.auG,B.auJ])
w(A.R,[B.vw,B.L2,B.Su])
w(A.X,[B.Xj,B.a2k,B.Sv])
w(A.Ns,[B.b8R,B.bAr,B.aML,B.aRM,B.aRZ])
w(A.T,[B.ahq,B.Wf,B.xV])
v(B.amf,B.a2k)
v(B.aRC,B.aRB)
v(B.om,B.Qk)
v(B.a9h,B.Hb)
v(B.Qj,B.aMK)
v(B.abh,B.Sp)
v(B.abj,B.Sq)
v(B.bSl,B.aRS)
v(B.Ss,A.ds)
w(B.adP,[B.a7p,B.auE])
w(B.u5,[B.Je,B.EX,B.Fm])
v(B.JI,B.JJ)
v(B.ars,B.FW)
w(A.aj5,[B.wZ,B.So,B.wX,B.n8,B.abk,B.wY])
x(B.a2k,A.ex)})()
A.ar2(b.typeUniverse,JSON.parse('{"FW":{"e8":["1"]},"U3":{"fz":["1","2"],"fz.S":"1","fz.T":"2"},"L2":{"R":[],"m":[]},"vw":{"R":[],"m":[]},"Xj":{"X":["vw"]},"ahq":{"T":[],"m":[]},"Wf":{"T":[],"m":[]},"xV":{"T":[],"m":[]},"amf":{"X":["L2"]},"om":{"Qk":[]},"a9h":{"Hb":[]},"abh":{"Sp":[]},"abj":{"Sq":[]},"Ss":{"ds":["St"],"aR":[]},"Su":{"R":[],"m":[]},"Sv":{"X":["Su"]},"XZ":{"e8":["1"]},"yY":{"bSY":[]},"Je":{"u5":[]},"EX":{"u5":[]},"Fm":{"u5":[]},"JJ":{"bB":[]},"JI":{"bB":[]},"ars":{"e8":["@"]},"afl":{"bB":[]}}'))
A.c2u(b.typeUniverse,JSON.parse('{"FW":1,"XZ":1,"adP":1}'))
var y=(function rtii(){var x=A.as
return{b:x("yY"),L:x("bB"),_:x("at<@>"),x:x("at<~>"),T:x("B<aq<n,J>>"),t:x("B<aq<n,@>>"),Q:x("B<Hb>"),B:x("B<abi>"),O:x("B<I6>"),o:x("B<Us>"),d:x("B<jf<@>>"),s:x("B<n>"),p:x("B<m>"),r:x("B<a1?>"),m:x("av"),M:x("Q2<a1?,a1?>"),l:x("F<av>"),F:x("F<aq<n,@>>"),J:x("F<Us>"),j:x("F<@>"),I:x("F<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Qk"),G:x("Hb"),h:x("om"),R:x("q1"),a:x("bl"),K:x("a1"),W:x("I4"),Y:x("Sp"),e:x("Sq"),v:x("C1"),Z:x("adO<a1?>"),N:x("n"),i:x("qE"),k:x("fO"),D:x("u5"),U:x("al<n>"),g:x("di<IO>"),n:x("di<~>"),V:x("b9<yY>"),u:x("b9<@>"),w:x("b9<~>"),bU:x("Xq<av>"),C:x("p6<av>"),cF:x("az<yY>"),c:x("az<@>"),d4:x("az<~>"),q:x("DW"),y:x("J"),z:x("@"),S:x("w"),A:x("av?"),cO:x("aq<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qe=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a_O=new B.a5k(C.bU)
D.a3e=new A.M(8,20,8,20)
D.a3z=new A.fd(1,C.bz,C.vg,null)
D.AS=new A.a7(57639,"MaterialIcons",null,!1)
D.a4U=new A.a7(58337,"MaterialIcons",null,!1)
D.a4V=new A.a7(58341,"MaterialIcons",null,!1)
D.a51=new A.a7(58721,"MaterialIcons",null,!0)
D.a55=new A.a7(58888,"MaterialIcons",null,!1)
D.a59=new A.a7(59048,"MaterialIcons",null,!1)
D.a5a=new A.a7(59049,"MaterialIcons",null,!1)
D.a7z=new A.ak(C.n2,null,C.h,null,null)
D.a7y=new A.ak(C.n2,28,C.h,null,null)
D.a5f=new A.a7(61044,"MaterialIcons",null,!1)
D.a7M=new A.ak(D.a5f,null,C.h,null,null)
D.B2=new A.a7(58923,"MaterialIcons",null,!1)
D.a7P=new A.ak(D.B2,null,C.h,null,null)
D.a7O=new A.ak(D.B2,20,C.h,null,null)
D.agP=A.a(x([1,2,4,8,16]),A.as("B<w>"))
D.DE=A.a(x([]),y.Q)
D.Jp=new A.fw("FlutterWebRTC.Method",C.bf,null)
D.avU=new B.n8(0,"RTCIceConnectionStateNew")
D.avV=new B.n8(1,"RTCIceConnectionStateChecking")
D.avW=new B.n8(2,"RTCIceConnectionStateCompleted")
D.avX=new B.n8(3,"RTCIceConnectionStateConnected")
D.avY=new B.n8(4,"RTCIceConnectionStateCount")
D.NQ=new B.n8(5,"RTCIceConnectionStateFailed")
D.avZ=new B.n8(6,"RTCIceConnectionStateDisconnected")
D.NR=new B.n8(7,"RTCIceConnectionStateClosed")
D.NS=new B.So(0,"RTCIceGatheringStateNew")
D.aw_=new B.So(1,"RTCIceGatheringStateGathering")
D.aw0=new B.So(2,"RTCIceGatheringStateComplete")
D.ut=new B.wX(0,"RTCPeerConnectionStateClosed")
D.NT=new B.wX(1,"RTCPeerConnectionStateFailed")
D.NU=new B.wX(2,"RTCPeerConnectionStateDisconnected")
D.NV=new B.wX(3,"RTCPeerConnectionStateNew")
D.NW=new B.wX(4,"RTCPeerConnectionStateConnecting")
D.NX=new B.wX(5,"RTCPeerConnectionStateConnected")
D.NY=new B.wY(0,"veryLow")
D.uu=new B.wY(1,"low")
D.NZ=new B.wY(2,"medium")
D.O_=new B.wY(3,"high")
D.aw1=new B.wZ(0,"RTCSignalingStateStable")
D.aw2=new B.wZ(1,"RTCSignalingStateHaveLocalOffer")
D.aw3=new B.wZ(2,"RTCSignalingStateHaveRemoteOffer")
D.aw4=new B.wZ(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aw5=new B.wZ(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O0=new B.wZ(5,"RTCSignalingStateClosed")
D.aw6=new B.St(0,0,0)
D.uv=new B.abk(0,"RTCVideoViewObjectFitContain")
D.O1=new B.abk(1,"RTCVideoViewObjectFitCover")
D.vM=new A.A(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aEb=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bTS=null
$.c1C=!1
$.c_O=1
$.cuK=A.U(["very-low",D.NY,"low",D.uu,"medium",D.NZ,"high",D.O_],y.N,A.as("wY"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyn","au1",()=>new B.aRC())
x($,"cwr","bUX",()=>C.c.q(A.an(A.an(A.an(A.bUC(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDj","c9M",()=>A.U([D.NY,"very-low",D.uu,"low",D.NZ,"medium",D.O_,"high"],A.as("wY"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"/elLXI8JWhpA4y3rnP0nZcEzKI0=");