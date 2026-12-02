((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FW:function FW(){},U2:function U2(d){this.$ti=d},aXN:function aXN(d){this.a=d},aXO:function aXO(d,e){this.a=d
this.b=e},
c4q(d){var x
B.bMB()
if(d.length===0)return
x=A.bI(new B.bNd(d))
self.window.addEventListener("beforeunload",x)
$.bTK=new B.bNc(x)},
bMB(){var x=$.bTK
if(x!=null)x.$0()
$.bTK=null},
bNd:function bNd(d){this.a=d},
bNc:function bNc(d){this.a=d},
avW(d){var x,w,v=new B.avX(),u=J.V(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.ay(u.h(d,"appele_id"))
A.ay(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avV(t,x,w)},
bSn(d){var x,w,v,u=J.V(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mn(t,y.N,y.z):C.aE
if(u.h(d,"cree_le")!=null)A.bZ(J.p(u.h(d,"cree_le")))
return new B.IO(s,x,w,v)},
cc7(d){var x,w,v,u,t,s,r=J.V(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a_T
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mn(s,u,t))}return new B.a5j(x)},
c5f(d){var x=J.V(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nC(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anr(w,v)},
cqm(d){var x,w,v=J.V(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anu(u,A.jn(w)?w:null,v)},
avV:function avV(d,e,f){this.a=d
this.c=e
this.w=f},
avX:function avX(){},
IO:function IO(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5j:function a5j(d){this.a=d},
ats(d){return B.cre(d)},
cre(d){var x=0,w=A.k(y.y),v
var $async$ats=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ats,w)},
bY2(d,e,f,g,h,i,j,k,l,m){return new B.vw(f,m,h,l,i,d,j,k,e,g,null)},
c1F(d,e,f,g,h,i,j,k,l,m,n){return new B.aho(e,g,f,d,n,k,j,i,h,l,m,null)},
c3s(d,e){var x=null
return new A.N(C.mD,A.e(d.toUpperCase(),x,2,C.T,x,x,A.a6(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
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
Xi:function Xi(d,e){var _=this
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
b8P:function b8P(d){this.a=d},
b8O:function b8O(){},
b8B:function b8B(d){this.a=d},
b8C:function b8C(d){this.a=d},
b8A:function b8A(d){this.a=d},
b8D:function b8D(d){this.a=d},
b8E:function b8E(){},
b8F:function b8F(d){this.a=d},
b8z:function b8z(d,e){this.a=d
this.b=e},
b8G:function b8G(){},
b8H:function b8H(d){this.a=d},
b8e:function b8e(d){this.a=d},
b8h:function b8h(d){this.a=d},
b8i:function b8i(d){this.a=d},
b8j:function b8j(d){this.a=d},
b8g:function b8g(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8m:function b8m(d){this.a=d},
b8f:function b8f(d,e){this.a=d
this.b=e},
b8n:function b8n(){},
b8o:function b8o(d){this.a=d},
b8J:function b8J(d){this.a=d},
b8K:function b8K(d){this.a=d},
b8L:function b8L(d){this.a=d},
b8M:function b8M(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8v:function b8v(d,e){this.a=d
this.b=e},
b8w:function b8w(d){this.a=d},
b8x:function b8x(d){this.a=d},
b8I:function b8I(){},
b8a:function b8a(d,e){this.a=d
this.b=e},
b88:function b88(d,e){this.a=d
this.b=e},
b89:function b89(d,e){this.a=d
this.b=e},
b8d:function b8d(d){this.a=d},
b87:function b87(d){this.a=d},
b85:function b85(d){this.a=d},
b86:function b86(d,e){this.a=d
this.b=e},
b8b:function b8b(){},
b8c:function b8c(){},
b8q:function b8q(d){this.a=d},
b8r:function b8r(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8t:function b8t(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8u:function b8u(d){this.a=d},
b8N:function b8N(d){this.a=d},
aho:function aho(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
We:function We(d,e){this.c=d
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
amd:function amd(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAn:function bAn(d,e){this.a=d
this.b=e},
a2j:function a2j(){},
ctZ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gI(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bm(j,"video/"))m=C.c.c1(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bi(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bi(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bi(k.h(0,"jitter"))
if(r==null)r=d
i=A.bi(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bi(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bi(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bi(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bi(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4z(d){var x=new B.bND(),w=J.V(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bND:function bND(){},
aWF:function aWF(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWH:function aWH(d){this.a=d},
aWI:function aWI(d){this.a=d},
aWJ:function aWJ(d){this.a=d},
aWG:function aWG(d){this.a=d},
a5_:function a5_(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
az7:function az7(d){this.a=d},
az8:function az8(d){this.a=d},
c4P(d){var x=y.U,w=A.G(new A.al(A.a(d.split(" "),y.s),new B.bO4(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bO4:function bO4(){},
a8H:function a8H(){this.a=null},
aRz:function aRz(){},
ol:function ol(d,e){this.e=d
this.b=e},
aMX:function aMX(d){this.a=d},
aMY:function aMY(d){this.a=d},
bRD(d){var x=new B.a9f(d)
x.aFj(d)
return x},
a9f:function a9f(d){this.d=d
this.c=null},
aMU:function aMU(d){this.a=d},
aMV:function aMV(d){this.a=d},
aMW:function aMW(d){this.a=d},
Qi:function Qi(){},
aMJ:function aMJ(){},
aMK:function aMK(){},
aML:function aML(d){this.a=d},
aMI:function aMI(d){this.a=d},
cho(d,e){var x=y.N
x=new B.abf(d,e,A.B(x,y.E),A.B(x,y.z))
x.aFt(d,e)
return x},
abf:function abf(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRB:function aRB(d){this.a=d},
aRC:function aRC(d){this.a=d},
aRD:function aRD(d){this.a=d},
aRE:function aRE(d){this.a=d},
aRF:function aRF(d){this.a=d},
aRG:function aRG(d){this.a=d},
aRH:function aRH(d){this.a=d},
aRI:function aRI(d){this.a=d},
aRA:function aRA(d){this.a=d},
aRJ:function aRJ(d){this.a=d},
chr(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>"))
x=J.dv(x,new B.aRN(),y.W)
return A.G(x,!0,x.$ti.i("aD.E"))},
chq(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRM(w))
return w},
chp(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRL(w))
return w},
aRN:function aRN(){},
aRM:function aRM(d){this.a=d},
aRL:function aRL(d){this.a=d},
abh:function abh(d){this.a=d},
aRO:function aRO(){},
bSd:function bSd(d){this.a=d},
css(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOc())!==-1},
bOc:function bOc(){},
c_F(){var x=A.a([],y.d),w=$.c_G
$.c_G=w+1
return new B.Sr(w,x,D.awi,$.ad())},
Sr:function Sr(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRU:function aRU(d){this.a=d},
aRQ:function aRQ(d){this.a=d},
aRR:function aRR(d){this.a=d},
aRS:function aRS(d){this.a=d},
aRT:function aRT(){},
bSe(d,e,f){return new B.St(d,f,e,null)},
St:function St(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Su:function Su(){this.c=this.a=null},
aRV:function aRV(){},
aRX:function aRX(d){this.a=d},
aRW:function aRW(d){this.a=d},
bYG(d,e,f,g){var x,w={}
w.a=d
x=new B.a7o(g.i("a7o<0>"))
x.aF1(e,f,w,g)
return x},
a7o:function a7o(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGb:function aGb(d,e){this.a=d
this.b=e},
aGa:function aGa(d){this.a=d},
XY:function XY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbY:function bbY(){},
adM:function adM(d){this.b=this.a=$
this.$ti=d},
adN:function adN(){},
bQm(d,e){return B.cbb(d,e)},
cbb(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bQm=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Xw("ws")&&!d.Xw("wss"))throw A.l(A.fs(d,"url","only ws: and wss: schemes are supported"))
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
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hA(new B.JJ("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p5(r,"open",!1,y.C).gT(0).bh(0,new B.ay3(p,q),y.H)
t=y.C
s=y.H
new A.p5(r,"error",!1,t).gT(0).bh(0,new B.ay4(p,q),s)
A.hp(r,"message",new B.ay5(q),!1,y.m)
new A.p5(r,"close",!1,t).gT(0).bh(0,new B.ay6(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bQm,w)},
yY:function yY(d,e){this.a=d
this.b=e},
ay3:function ay3(d,e){this.a=d
this.b=e},
ay4:function ay4(d,e){this.a=d
this.b=e},
ay5:function ay5(d){this.a=d},
ay6:function ay6(d,e){this.a=d
this.b=e},
bSR(){return new B.JI("Connection Closed")},
u4:function u4(){},
Je:function Je(d){this.a=d},
EX:function EX(d){this.a=d},
Fm:function Fm(d,e){this.a=d
this.b=e},
JJ:function JJ(d){this.a=d},
JI:function JI(d){this.a=d},
caA(d){var x=null,w=$.aE,v=new B.adM(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.bYG(new A.cW(s,A.u(s).i("cW<1>")),new A.Lw(t),!0,u)
v.b=B.bYG(new A.cW(t,A.u(t).i("cW<1>")),new A.Lw(s),!1,u)
v=new B.auB(new A.b9(new A.az(w,y.d4),y.w),v)
v.aEM(d)
return v},
auB:function auB(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auF:function auF(d){this.a=d},
auC:function auC(d){this.a=d},
auD:function auD(d){this.a=d},
auE:function auE(d,e){this.a=d
this.b=e},
auG:function auG(d){this.a=d},
arp:function arp(d,e){this.b=d
this.a=e},
afj:function afj(d){this.a=d},
cs3(d){switch(d){case"new":return D.aw5
case"checking":return D.aw6
case"connected":return D.aw8
case"completed":return D.aw7
case"failed":return D.NZ
case"disconnected":return D.awa
case"closed":return D.O_
case"count":return D.aw9}return D.O_},
cs4(d){switch(d){case"new":return D.O0
case"gathering":return D.awb
case"complete":return D.awc}return D.O0},
cud(d){switch(d){case"stable":return D.awd
case"have-local-offer":return D.awe
case"have-local-pranswer":return D.awg
case"have-remote-offer":return D.awf
case"have-remote-pranswer":return D.awh
case"closed":return D.O9}return D.O9},
ctN(d){switch(d){case"new":return D.O3
case"connecting":return D.O4
case"connected":return D.O5
case"closed":return D.uu
case"disconnected":return D.O2
case"failed":return D.O1}return D.uu},
c5D(d){if(d==null)return null
return $.cuB.h(0,d)},
wZ:function wZ(d,e){this.a=d
this.b=e},
Sn:function Sn(d,e){this.a=d
this.b=e},
wX:function wX(d,e){this.a=d
this.b=e},
n6:function n6(d,e){this.a=d
this.b=e},
abi:function abi(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
aRy:function aRy(){},
Qj:function Qj(){},
Hb:function Hb(){},
aMH:function aMH(){},
I5:function I5(d,e,f){this.a=d
this.b=e
this.c=f},
So:function So(){},
bSc:function bSc(){},
abg:function abg(){},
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
aRK:function aRK(d){this.d=d},
Sp:function Sp(){},
aRP:function aRP(){},
C1:function C1(d,e){this.a=d
this.b=e},
Ur:function Ur(d,e){this.b=d
this.d=e},
Sq:function Sq(d,e){this.b=d
this.c=e},
Ss:function Ss(d,e,f){this.a=d
this.b=e
this.c=f},
bU2(){var x=0,w=A.k(y.H),v
var $async$bU2=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bU2,w)},
bRg(d){var x=0,w=A.k(y.y)
var $async$bRg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bRg,w)},
a9z(d){var x=0,w=A.k(y.H),v
var $async$a9z=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1e("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$a9z)
case 2:return A.i(null,w)}})
return A.j($async$a9z,w)},
aOK(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aOK=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mn(y.f.a(A.Ek(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Ub(0,u),$async$aOK)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aOK,w)},
b1e(d,e,f,g){return B.ckQ(d,e,f,g,f.i("0?"))},
ckQ(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1e=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1d(),$async$b1e)
case 3:v=D.Jy.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1e,w)},
b1d(){var x=0,w=A.k(y.H),v,u
var $async$b1d=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c1u?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Jy.ca("initialize",A.T(["options",A.B(v,u)],v,u),!1,y.H),$async$b1d)
case 4:$.c1u=!0
case 3:return A.i(null,w)}})
return A.j($async$b1d,w)}},D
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
B.U2.prototype={
ko(d){var x=A.ct("subscription"),w=A.iu(new B.aXN(x),null,null,!0,this.$ti.y[1])
x.b=d.hW(new B.aXO(this,w),w.gpM(w),w.grh())
return new A.cW(w,A.u(w).i("cW<1>"))}}
B.avV.prototype={}
B.IO.prototype={}
B.a5j.prototype={}
B.vw.prototype={
P(){return new B.Xi(A.b4(y.N),C.R)}}
B.Xi.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWF(B.c_F(),B.c_F())
o.d!==$&&A.aP()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5_(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aP()
o.e=v
x.ch=new B.b8P(o)
o.fx=!0
u=new B.a8H()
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
t.bfZ(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Pr()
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
if(x.fx)w.h2()
w=$.jr()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMB()
w=x.d
w===$&&A.d()
w.h2()
w=x.e
w===$&&A.d()
w.KG()}x.a5()},
Pr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Pr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aU()
s.w=o.gMg()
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
s.CW=new A.aR(o,0,!1).eJ(n)}B.c4q(s.r)
u=4
s.a.toString
o=$.aU()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Pr)
case 7:r=e
for(o=J.ab(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSn(q)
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
n.f=new B.b8B(s)
n.r=new B.b8C(s)
n.w=new B.b8D(s)
s.z=!0
if(o)s.p(new B.b8E())
s.db=A.jP(C.cu,new B.b8F(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.c9(n,A.u(n).i("c9<1>")).dd(s.gan6())
o=o.w
s.dy=new A.c9(o,A.u(o).i("c9<1>")).dd(new B.b8G())
s.cx=A.jP(C.eF,new B.b8H(s))
s.wD()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Pr,w)},
aMe(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d5(C.dL,new B.b8e(this))},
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
j=s.r=B.avW(r).a
x=8
break
case 9:i=$.aU()
x=11
return A.c(i.CU(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jr()
i.bfJ(j)
B.c4q(s.r)
if(s.a.f)i.Vw()
q=B.avW(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lC(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aU()
s.w=j.gMg()
f="ice"
s.a.toString
j=$.aU()
p=j.Wm()
o=s.Hq()
x=12
return A.c(p,$async$qR)
case 12:n=a0
m=B.cc7(n)
x=15
return A.c(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8h(s))
x=16
return A.c(A.iL(C.k4,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lC(null)
x=1
break
case 14:s.aMe()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vv(A.T(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b8i(s)
j.r=new B.b8j(s)
j.w=new B.b8k(s)
if(s.c==null){x=1
break}s.p(new B.b8l(s))
i.bmt()
s.db=A.jP(C.cu,new B.b8m(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.c9(i,A.u(i).i("c9<1>")).dd(s.gan6())
i=j.w
s.dy=new A.c9(i,A.u(i).i("c9<1>")).dd(new B.b8n())
s.a.toString
i=$.aU()
l=i.b
if(l!=null&&J.aB(l)!==0){s.a.toString
$.aU()
j.V0(C.c.tb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jP(C.eF,new B.b8o(s))
s.wD()
u=2
x=6
break
case 4:u=3
e=t
k=A.aj(e)
if(s.c==null){x=1
break}A.ph().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.aya(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aWQ(f)
j.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lC(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qR,w)},
aWQ(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Hq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a0Q(),$async$Hq)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.DJ(s.a.d==="video"||s.at),$async$Hq)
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
return A.j($async$Hq,w)},
a0Q(){var x=0,w=A.k(y.y),v,u=this
var $async$a0Q=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ats(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0Q,w)},
wD(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wD=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aU()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$wD)
case 7:r=e
for(p=J.ab(r);p.u();){q=p.gI(p)
s.an7(B.bSn(q))}u=2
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
return A.j($async$wD,w)},
an7(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ig(d)
break
case"reponse":if(!t.a.f)return
v=B.c5f(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Ua(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8J(t),y.a).hf(new B.b8K(t))
break
case"candidat_ice":u=B.cqm(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.U3(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.Cn().bh(0,new B.b8L(t),y.a).hf(new B.b8M(t))
break
case"refuse":t.lC(A.b("Appel refus\xe9"))
break
case"annule":t.lC(A.b("Appel annul\xe9"))
break
case"termine":t.lC(A.b("Appel termin\xe9"))
break}},
Ig(d){return this.b36(d)},
b36(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ig=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5f(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.ri(),$async$Ig)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8y(s))
$.jr().asZ("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.Co(A.T(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Ig)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sp()
s.a1T("reponse",r)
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
return A.j($async$Ig,w)},
Sp(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Sp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.dZ()
u.p(new B.b8v(u,!1))
t=$.jr()
t.boC()
s=u.Q
t.a8S(u.as,s)
B.bU2()
case 1:return A.i(v,w)}})
return A.j($async$Sp,w)},
wx(d,e,f){return this.aNP(d,e,f)},
a1T(d,e){return this.wx(d,e,!0)},
aNP(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wx=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aU()
x=6
return A.c(s.ar0(t.r,e,d),$async$wx)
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
return A.j($async$wx,w)},
I5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I5=A.f(function(d,e){if(d===1){t=e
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
q=$.aU()
x=9
return A.c(q.L4(r,"termine"),$async$I5)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMB()
$.jr().Nr()
r=s.c
if(r!=null)A.Z(r,!1).bZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I5,w)},
akP(){var x=this
if(!x.x||x.y)return
$.jr().bq4()
x.p(new B.b8w(x))
$.aO.aQ$.push(new B.b8x(x))},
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
w=$.aU()
w.L4(x,"termine").hf(new B.b8I())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.Y(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMB()
$.jr().Nr()
x=v.c
if(x!=null)A.Z(x,!1).bZ()},
Pz(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Pz=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_V(u),$async$Pz)
case 2:if(v.c!=null)v.p(new B.b8a(v,u))
$.jr().a8S(v.as,u)
return A.i(null,w)}})
return A.j($async$Pz,w)},
Py(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Py=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Ps(!v.as),$async$Py)
case 2:u=$.jr()
t=v.Q
u.a8S(v.as,t)
return A.i(null,w)}})
return A.j($async$Py,w)},
Ps(d){return this.aH_(d)},
aH_(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ps=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.ET(d),$async$Ps)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.aj(o)
A.ph().$1("Appel : haut-parleur impossible : "+A.aya(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b88(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ps,w)},
Pw(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Pw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_R(u),$async$Pw)
case 2:if(v.c!=null)v.p(new B.b89(v,u))
$.jr().bmE(u)
return A.i(null,w)}})
return A.j($async$Pw,w)},
FF(){var x=0,w=A.k(y.H),v=this,u
var $async$FF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Uh(),$async$FF)
case 2:return A.i(null,w)}})
return A.j($async$FF,w)},
amo(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jr()
if(w.x){u=A.b(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bN(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bN(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PA(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Jh(),$async$PA)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8d(u))
$.jr().asZ("video")
u.a1T("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PA,w)},
Fn(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Fn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.OX(),$async$Fn)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.b("Statistiques indisponibles pour cet appel."):B.c4z(s)
t=u.c
t.toString
x=4
return A.c(A.ck(null,null,!0,null,new B.b87(r),t,null,!0,y.H),$async$Fn)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Fn,w)},
FI(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$FI=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.BR(),$async$FI)
case 5:if(u.c!=null)u.p(new B.b8b())
x=1
break
case 4:x=6
return A.c(t.yK(),$async$FI)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8c())
case 1:return A.i(v,w)}})
return A.j($async$FI,w)},
aZt(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7X,u,new B.b8q(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e0,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.bv(x?D.a5b:D.a57,C.h,u,u)
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8r(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(v.x){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7U,u,new B.b8s(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e0,u,u,u),u,u))
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7H,u,new B.b8t(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e4(D.qd,new B.b8u(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e6(p,B.bSe(o.e,!1,D.Oa),C.r,!1,p,q.gadQ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aJ)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.K(A.a([new B.L2(x,v,u,56,p),C.Q,B.c3s(x,22),C.q,A.e(q.amo(),p,p,p,p,p,D.vO,p,p,p)],y.p),C.m,C.f,C.D),p,p)}o=A.a([A.aaG(0,x),A.fL(p,A.rl(A.P(12),B.bSe(o.d,!0,D.Oa),C.aT),160,p,p,16,16,110),A.fL(p,new A.au(36,36,A.aY(!1,D.a7W,C.j,p,C.n,p,p,p,p,q.gadQ(),p,A.cM(C.a_Q,p,p,p,p,C.M,C.cS,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fL(p,new B.We(q.gakO(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fL(24,B.c1F(q.ay,!0,v,x,q.gadT(),q.gadP(),q.gadR(),q.gadS(),q.gajE(),q.gaku(),!0),p,p,0,0,p,p))
o=A.ey(C.br,o,C.i,C.bh,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fL(p,A.te(B.bSe(o.e,!1,D.uw),0),1,p,0,p,0,1))
if(q.x)v.push(A.fL(p,new B.We(q.gakO(),p),p,p,16,p,16,p))
o=B.c3s(q.a.e,24)
u=A.e(q.amo(),p,p,p,p,p,D.vO,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ai(A.bC(new B.L2(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.K(A.a([C.Q,o,C.q,new A.N(C.mD,u,p),t,B.c1F(q.ay,!1,r,s,q.gadT(),q.gadP(),q.gadR(),q.gadS(),q.gajE(),q.gaku(),q.x),C.Q],x),C.m,C.f,C.k))
v=A.ey(C.br,v,C.i,C.bh,p)
o=v}return A.aQO(w,A.dL(p,C.l,A.eX(!0,o,C.M,!0),p,p,p),new B.b8N(q),y.K)}}
B.aho.prototype={
t(d){var x,w,v=this,u=null,t=A.P(28),s=A.ai(new B.xV(C.ru,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a5f:D.a5g,q=A.b("Appel vid\xe9o")
r=A.ai(new B.xV(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a50:D.a5_
w=y.p
q=A.a9(A.a([s,r,A.ai(new B.xV(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.k,u)
x=A.b("Plus")
return A.a_(u,A.K(A.a([q,C.Q,A.a9(A.a([A.ai(new B.xV(C.B3,!1,x,v.r?v.Q:u,u,u),1),A.ai(new B.xV(D.AY,!1,A.b("Terminer"),v.as,C.eB,u),1),D.a3E],w),C.m,C.f,C.k,u)],w),C.m,C.f,C.D),C.j,u,u,new A.aa(D.qd,u,u,t,u,u,C.u),u,u,u,C.Ab,D.a3j,u,u,u)}}
B.We.prototype={
t(d){var x=null
return A.K(A.a([new A.au(48,48,A.aY(!1,D.a7G,C.j,x,C.n,x,x,x,x,this.c,x,A.cM(C.m9,x,x,x,x,C.M,C.cS,x)),x),C.a4,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Q6,x,x,x)],y.p),C.m,C.f,C.D)}}
B.xV.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.m9
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cM(s,t,t,t,t,C.M,C.cS,t)
return A.te(A.K(A.a([new A.au(72,72,A.aY(!1,A.bv(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.q,A.e(u.e,t,t,t,t,t,D.aEo,C.a9,t,t)],y.p),C.m,C.f,C.D),w)}}
B.L2.prototype={
P(){return new B.amd(null,null)}}
B.amd.prototype={
U(){var x,w=this
w.Z()
x=A.cc(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Na(0,!0)
w.d!==$&&A.aP()
w.d=x},
aT(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cx(0,0,x?1100:2400,0)
w.Na(0,!0)}},
m(){var x=this.d
x===$&&A.d()
x.m()
this.aE0()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.mx(v,x,v,t):A.mx(C.w,v,A.e(B.c4P(u.c),v,v,v,v,v,A.a6(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hN(q,new B.bAn(w,s),u),v)}}
B.a2j.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bG(){this.cB()
this.ct()
this.eB()}}
B.aWF.prototype={
DJ(d){return this.boj(d)},
boj(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$DJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jc(0),$async$DJ)
case 3:$.atZ()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.T(["facingMode","user","width",A.T(["ideal",640],s,q),"height",A.T(["ideal",480],s,q),"frameRate",A.T(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qi().zh(0,A.T(["audio",r,"video",q],s,y.z)),$async$DJ)
case 4:p=f
u.b=p
t.szu(0,p)
case 1:return A.i(v,w)}})
return A.j($async$DJ,w)},
vv(d,e){return this.bp6(d,e)},
bp6(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jc(0),$async$vv)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.DJ(e),$async$vv)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.atZ().a6L(d,A.B(y.N,y.z)),$async$vv)
case 6:t=v.a=g
s=u.EH(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.U0(0,p,u),$async$vv)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.c(v.AY(),$async$vv)
case 11:t.e=new B.aWH(v)
t.Q=new B.aWI(v)
t.d=new B.aWJ(v)
return A.i(null,w)}})
return A.j($async$vv,w)},
aM5(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szu(0,d)
u.Fz()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szu(0,d)
v=u.r
if(v!=null)v.$0()}}},
Fz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Fz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.O5(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aOK(n,s),$async$Fz)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.aj(l)
A.ph().$1("Appel : volume distant impossible : "+A.aya(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Fz,w)},
AY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.chr(o)
m=B.chq(o)
B.chp(o)
r=new B.aRK(m)
q=r.d
if(q==null||J.aB(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.EX(r),$async$AY)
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
return A.j($async$AY,w)},
Cn(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vb(0),$async$Cn)
case 3:t=e
x=4
return A.c(s.EV(0,t),$async$Cn)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cn,w)},
Co(d){return this.bf6(d)},
bf6(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Co=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.EY(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Co)
case 3:x=4
return A.c(s.V8(0),$async$Co)
case 4:t=f
x=5
return A.c(s.EV(0,t),$async$Co)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Co,w)},
Ua(d){return this.baV(d)},
baV(d){var x=0,w=A.k(y.H),v=this,u
var $async$Ua=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.EY(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Ua)
case 2:return A.i(null,w)}})
return A.j($async$Ua,w)},
U3(d){return this.baC(d)},
baC(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$U3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.TW(new B.I5(A.ay(d.h(0,"candidate")),A.ay(d.h(0,"sdpMid")),A.eA(d.h(0,"sdpMLineIndex")))),$async$U3)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U3,w)},
a_V(d){return this.aym(d)},
aym(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_V=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.O5(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].skZ(0,t)
return A.i(null,w)}})
return A.j($async$a_V,w)},
ET(d){return this.ayb(d)},
ayb(d){var x=0,w=A.k(y.H),v=this
var $async$ET=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9z(d),$async$ET)
case 2:v.CW=d
x=3
return A.c(v.Fz(),$async$ET)
case 3:return A.i(null,w)}})
return A.j($async$ET,w)},
a_R(d){return this.ay3(d)},
ay3(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a_R=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].skZ(0,d)
return A.i(null,w)}})
return A.j($async$a_R,w)},
Uh(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Uh=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.DN
if(s.length===0){x=1
break}x=3
return A.c(B.bRg(C.b.gT(s)),$async$Uh)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uh,w)},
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
$.atZ()
m=y.N
l=y.S
x=7
return A.c(new B.Qi().zh(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ri)
case 7:r=a2
q=J.bW5(r)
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
case 8:s.d.szu(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.c9N(e,p,m),$async$ri)
case 9:o=a2
s.as=o
x=10
return A.c(s.AY(),$async$ri)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bW4(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3l(n)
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
case 17:case 12:m.length===l||(0,A.F)(m),++h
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
Jh(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.ri(),$async$Jh)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Cn(),$async$Jh)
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
return A.j($async$Jh,w)},
yK(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yK=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bS()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atZ()
x=7
return A.c(new B.Qi().Ew(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$yK)
case 7:q=a3
p=J.bW5(q)
if(J.aB(p)===0){v=!1
x=1
break}o=J.iE(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.DN:k
s.ax=J.aB(n)!==0?J.iE(n):null
x=8
return A.c(r.Zk(o),$async$yK)
case 8:s.at=q
s.ay=!0
s.d.szu(0,q)
x=9
return A.c(s.AY(),$async$yK)
case 9:o.c=new B.aWG(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bW4(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3l(m)
if(!g.b(e)){d=new A.az($.aE,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$yK)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.F)(l),++f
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
return A.j($async$yK,w)},
BR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zk(q),$async$BR)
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
o=o==null?null:o.EH(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3l(p)
if(!k.b(i)){h=new A.az($.aE,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$BR)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.F)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szu(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$BR,w)},
OX(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aE
x=1
break}u=4
x=7
return A.c(J.ca9(o),$async$OX)
case 7:r=e
q=B.ctZ(r,s.Q)
s.Q=q
A.ph().$1("Appel : statistiques : "+B.c4z(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aE
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$OX,w)},
h2(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h2=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EH(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3l(r)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h2)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.F)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.a9z(!1),$async$h2)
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
return A.c(y.x.b(p)?p:A.cK(p,y.H),$async$h2)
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
p=p==null?null:p.EH(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3l(q)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h2)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.F)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$h2)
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
return A.c(s.e.m(),$async$h2)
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
return A.j($async$h2,w)}}
B.a5_.prototype={
gbde(){return this.b!=null&&!this.e},
V0(d,e){return this.bdf(d,e)},
bdf(d,e){var x=0,w=A.k(y.H),v=this
var $async$V0=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Fy(),$async$V0)
case 2:return A.i(null,w)}})
return A.j($async$V0,w)},
Fy(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fy=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aB(r)===0){x=1
break}u=4
q=B.caA(B.bQm(A.cd(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Fy)
case 7:s.f=0
p=s.y
if(p!=null&&J.aB(p)!==0)try{o=y.N
q.gk6().a.E(0,C.a7.fn(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.cW(o,A.u(o).i("cW<1>")).bC(s.gb2f(),!0,s.gb0H(),new B.az7(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3O()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fy,w)},
b2g(d){var x,w,v,u
try{x=C.a7.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSn(w))}catch(u){}},
a3O(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.ah2[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d5(A.cx(0,0,0,x),new B.az8(w))},
KG(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$KG=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$KG)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk6().az(0)
x=7
return A.c(y._.b(s)?s:A.cK(s,y.z),$async$KG)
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
return A.j($async$KG,w)}}
B.a8H.prototype={
rW(d){return this.blD(d)},
blD(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$rW=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3S():r).aR(0),$async$rW)
case 6:r=t.a
r.toString
x=7
return A.c(r.vU(A.v_(A.cd("asset:///"+d,0,null),null,null),null,!0),$async$rW)
case 7:x=8
return A.c(t.a.j0(C.Je),$async$rW)
case 8:x=9
return A.c(t.a.im(1),$async$rW)
case 9:x=10
return A.c(t.a.e6(0),$async$rW)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.aj(p)
A.ph().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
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
h2(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h2=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$h2)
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
return A.j($async$h2,w)}}
B.aRz.prototype={
a6L(d,e){return this.beL(d,e)},
beL(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a6L=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.B(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.p(s)
v=B.cho(C.ew.gpR().c5(new A.f1(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6L,w)}}
B.ol.prototype={
O5(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
J.fr(w,new B.aMX(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
J.fr(w,new B.aMY(x))
return x},
EH(d){var x=A.G(this.O5(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a9f.prototype={
aFj(d){var x=this,w=x.d
w.addEventListener("ended",A.bI(new B.aMU(x)))
w.addEventListener("mute",A.bI(new B.aMV(x)))
w.addEventListener("unmute",A.bI(new B.aMW(x)))},
skZ(d,e){this.d.enabled=e},
Ub(d,e){return this.baY(0,e)},
baY(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ub=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dh(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Ub)
case 2:return A.i(null,w)}})
return A.j($async$Ub,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Qi.prototype={
zh(d,e){return this.axe(0,e)},
axe(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zh=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.css())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fE(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMJ())
e.ce(0,"audio",new B.aMK())}catch(a0){A.pg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h5(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fr(s,new B.aML(r))
J.fE(e.h(0,"audio"),"optional")
J.nG(e.h(0,"audio"),r)}}catch(a0){q=A.aj(a0)
p=A.bc(a0)
A.pg("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dh(o.getUserMedia(h.a(n)),h),$async$zh)
case 10:m=a2
v=new B.ol(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zh)
case 11:l=a2
v=new B.ol(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.aj(f)
i=J.p(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zh,w)},
Ew(d){return this.awD(d)},
awD(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ew=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bF(d)
n=y.m
x=10
return A.c(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Ew)
case 10:q=f
v=new B.ol(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bF(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Ew)
case 11:p=f
v=new B.ol(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.aj(j)
n=J.p(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ew,w)}}
B.abf.prototype={
aFt(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bI(new B.aRB(x)))
w.addEventListener("icecandidate",A.bI(new B.aRC(x)))
w.addEventListener("iceconnectionstatechange",A.bI(new B.aRD(x)))
w.onicegatheringstatechange=A.bI(new B.aRE(x))
w.addEventListener("signalingstatechange",A.bI(new B.aRF(x)))
if(!$.bUP())w.addEventListener("connectionstatechange",A.bI(new B.aRG(x)))
w.addEventListener("negotiationneeded",A.bI(new B.aRH(x)))
w.addEventListener("track",A.bI(new B.aRI(x)))},
Vb(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createOffer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$Vb)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vb,w)},
V8(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$V8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createAnswer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$V8)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$V8,w)},
EV(d,e){return this.ayg(0,e)},
ayg(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$EV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$EV)
case 2:return A.i(null,w)}})
return A.j($async$EV,w)},
EY(d,e){return this.ayx(0,e)},
ayx(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$EY=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EY)
case 2:return A.i(null,w)}})
return A.j($async$EY,w)},
TW(d){return this.baa(d)},
baa(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$TW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TW)
case 2:return A.i(null,w)}})
return A.j($async$TW,w)},
Oi(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Oi=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dh(r.getStats(),y.m),$async$Oi)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2H(new B.aRJ(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Oi,w)},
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
U0(d,e,f){return this.bax(0,e,f)},
bax(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$U0=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abh(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$U0,w)}}
B.abh.prototype={
Zk(d){return this.bqy(d)},
bqy(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.aj(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zk,w)},
EX(d){return this.ayo(d)},
ayo(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EX=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a4(o).i("ak<1,aq<n,@>>")
n=A.bF(A.G(new A.ak(o,new B.aRO(),n),!0,n.i("aD.E")))
o=n==null?A.bF([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dh(p.setParameters(r),y.X),$async$EX)
case 7:x=8
return A.c(A.dm(!0,y.y),$async$EX)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.aj(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EX,w)}}
B.bSd.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.aj(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Sr.prototype={
satb(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D7()
if(x!=null)x.style.objectFit=e},
anf(){var x=this,w=x.D7(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aq9(u,x.z!=null,0,t))},
szu(d,e){var x,w,v,u,t=this
if(e==null){x=t.D7()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.O5(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNK()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D7()
if(u!=null){u.srcObject=t.x
x=t.D7()
x.toString
t.ady(x)}t.sl(0,t.a.bdK(t.z!=null))},
aNK(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D7(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].X(0)
q=u.D7()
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
$.r4().vz("RTCVideoRenderer-"+v.Q,new B.aRU(v),!0)
return A.i(null,w)}})
return A.j($async$jc,w)},
ady(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.St.prototype={
P(){return new B.Su()}}
B.Su.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYj())
x=v.a
w=x.c
w.as=x.e
w.satb(0,x.d===D.uw?"contain":"cover")},
aYk(){if(this.c!=null)this.p(new B.aRV())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b6(d)
A.d5(A.cx(0,0,10,0),new B.aRX(this))
x=this.a
w=x.c
w.satb(0,x.d===D.uw?"contain":"cover")},
t(d){return new A.mP(new B.aRW(this),null)}}
B.a7o.prototype={
aF1(d,e,f,g){var x=this,w=$.aE
x.a!==$&&A.aP()
x.a=new B.XY(d,x,new A.b9(new A.az(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.U2(g.i("@<0>").aS(g).i("U2<1,2>")).ko(f.a)
w=A.iu(null,new B.aGb(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
ajv(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.XY.prototype={
E(d,e){if(this.e)throw A.l(A.ag("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.l(A.ag("Cannot add event after closing."))
if(this.d)return
this.aQj(d,e)},
iK(d){return this.dR(d,null)},
aQj(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jB(d,e)
x.ajw()
x.b.ajv()
x.a.a.az(0).hf(new B.bbY())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajv()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajw(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$ie8:1}
B.adM.prototype={}
B.adN.prototype={}
B.yY.prototype={
aeS(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fm(d,e))
x.az(0)},
abn(d){var x
if((this.b.b&4)!==0)throw A.l(B.bSR())
x=A.bF(d)
x.toString
this.a.send(x)},
xI(d,e,f){return this.bcT(0,e,f)},
bcT(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xI=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bSR())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xI,w)},
$ibSQ:1}
B.u4.prototype={}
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
B.auB.prototype={
gk6(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aJ()
v=w.w=new B.arp(w,x)}return v},
aEM(d){d.ii(0,new B.auF(this),new B.auG(this),y.a)}}
B.arp.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAf(0)}}
B.afj.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.wZ.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sn.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wX.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n6.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abi.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wY.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRy.prototype={}
B.Qj.prototype={}
B.Hb.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMH.prototype={}
B.I5.prototype={}
B.So.prototype={}
B.bSc.prototype={}
B.abg.prototype={}
B.I6.prototype={}
B.I4.prototype={}
B.aRK.prototype={}
B.Sp.prototype={}
B.aRP.prototype={}
B.C1.prototype={}
B.Ur.prototype={}
B.Sq.prototype={}
B.Ss.prototype={
aq9(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Ss(x,w,v)},
bdK(d){return this.aq9(null,d,null,null)},
j(d){var x=this
return A.a1(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["at<~>()","~()","~(IO)","bk(I5)","bk(Sq)","bk(n6)","~(@)","ol(@)","I4(av)","aq<n,@>(I6)","bk(bSQ)","~(u4)"])
B.aXN.prototype={
$0(){return J.c9Q(this.a.bd())},
$S:1}
B.aXO.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.aj(v)
if(y.i.b(u)){x=u
w=A.bc(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNd.prototype={
$1(d){var x,w,v,u=$.aU().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.fn(A.T(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bNc.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avX.prototype={
$1(d){if(d==null)return null
return A.bZ(J.p(d))},
$S:152}
B.b8P.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8O())},
$S:0}
B.b8O.prototype={
$0(){},
$S:0}
B.b8B.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:142}
B.b8C.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8A(x))},
$S:0}
B.b8A.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8D.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8E.prototype={
$0(){},
$S:0}
B.b8F.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8z(x,w))},
$S:43}
B.b8z.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8G.prototype={
$1(d){},
$S:204}
B.b8H.prototype={
$1(d){this.a.wD()},
$S:43}
B.b8e.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wx("annule",C.aE,!1)
x.lC(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b8h.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8i.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:142}
B.b8j.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8g(x))},
$S:0}
B.b8g.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8k.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8l.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8m.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8f(x,w))},
$S:43}
B.b8f.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8n.prototype={
$1(d){},
$S:204}
B.b8o.prototype={
$1(d){this.a.wD()},
$S:43}
B.b8J.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sp()},
$S:34}
B.b8K.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:21}
B.b8L.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1T("offre",d)},
$S:1063}
B.b8M.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:21}
B.b8y.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8v.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aR(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b8w.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8x.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bZ()},
$S:6}
B.b8I.prototype={
$1(d){return A.B(y.N,y.z)},
$S:194}
B.b8a.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b88.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b89.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8d.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b87.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e0,x,x,x),v=this.a,u=A.dS(A.e(v,x,x,x,x,x,C.e0,x,x,x),x,C.r,x,x,x,C.z)
return A.cu(A.a([A.b0(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b85(d),x,x),A.b0(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b86(v,d),x,x)],y.p),D.qd,u,x,w)},
$S:13}
B.b85.prototype={
$0(){return A.Z(this.a,!1).bZ()},
$S:0}
B.b86.prototype={
$0(){var x,w,v=null
A.z9(new A.rm(this.a))
x=this.b
A.Z(x,!1).bZ()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.Y(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8b.prototype={
$0(){},
$S:0}
B.b8c.prototype={
$0(){},
$S:0}
B.b8q.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FF()},
$S:0}
B.b8r.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FI()},
$S:0}
B.b8s.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.Fn()},
$S:0}
B.b8t.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).Md().bh(0,new B.b8p(x),y.H)},
$S:0}
B.b8p.prototype={
$1(d){return this.a.akP()},
$S:10}
B.b8u.prototype={
$1(d){return A.eX(!0,A.K(this.a,C.m,C.f,C.D),C.M,!0)},
$S:98}
B.b8N.prototype={
$2(d,e){if(!d)this.a.I5()},
$S:299}
B.bAn.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c11(A.a_(u,u,C.j,u,u,new A.aa(u,u,A.bQ(C.w.bJ(t*(1-s)),3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a_(u,u,C.j,u,u,new A.aa(u,u,A.bQ(C.w,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.Y,A.a([s,w,e],y.p),C.i,C.bh,u)},
$S:1064}
B.bND.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1065}
B.aWH.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWI.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aM5(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWJ.prototype={
$1(d){var x
if(d===D.NZ){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWG.prototype={
$0(){var x=this.a
if(x.ay){x.BR()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.az7.prototype={
$1(d){return this.a.a3O()},
$S:17}
B.az8.prototype={
$0(){var x=this.a
if(!x.e)x.Fy()},
$S:0}
B.bO4.prototype={
$1(d){return d.length!==0},
$S:11}
B.aMX.prototype={
$1(d){return this.a.push(B.bRD(d))},
$S:17}
B.aMY.prototype={
$1(d){return this.a.push(B.bRD(d))},
$S:17}
B.aMU.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:19}
B.aMV.prototype={
$1(d){},
$S:19}
B.aMW.prototype={
$1(d){},
$S:19}
B.aMJ.prototype={
$0(){return!1},
$S:52}
B.aMK.prototype={
$0(){return!1},
$S:52}
B.aML.prototype={
$1(d){J.fr(d,new B.aMI(this.a))},
$S:142}
B.aMI.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:44}
B.aRB.prototype={
$1(d){},
$S:19}
B.aRC.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I5(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:19}
B.aRD.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.cs3(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bUP())switch(w.cx.a){case 0:w.cy=D.O3
break
case 1:w.cy=D.O4
break
case 3:w.cy=D.O5
break
case 5:w.cy=D.O1
break
case 6:w.cy=D.O2
break
case 7:w.cy=D.uu
break
default:break}},
$S:33}
B.aRE.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.cs4(w.iceGatheringState)},
$S:33}
B.aRF.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cud(w.signalingState)},
$S:33}
B.aRG.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ctN(w.connectionState)},
$S:33}
B.aRH.prototype={
$1(d){},
$S:33}
B.aRI.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRD(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
v=J.dv(w,new B.aRA(v),y.h)
u.$1(new B.Sq(A.G(v,!0,v.$ti.i("aD.E")),x))}},
$S:19}
B.aRA.prototype={
$1(d){return new B.ol(d,this.a.as)},
$S:z+7}
B.aRJ.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ek(d)),u=A.B(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Ur(d.type,u))},
$S:1066}
B.aRN.prototype={
$1(d){var x="id",w=y.f.a(A.Ek(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I4()},
$S:z+8}
B.aRM.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ek(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bb(j)
x=d.maxFramerate
x=x==null?o:A.bb(x)
w=d.minBitrate
w=w==null?o:A.bb(w)
v=d.numTemporalLayers
v=v==null?o:A.bb(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bb(t)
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
k=B.c5D(p.h(0,"priority"))
l=k==null?D.uv:k
this.a.push(new B.I6(q,r,s,u,t,v,w,x,j,l,B.c5D(p.h(0,"networkPriority"))))},
$S:17}
B.aRL.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bb(v)
u=d.parameters
u=u==null?s:A.Ek(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abg())},
$S:17}
B.aRO.prototype={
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
x=$.c9E()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOc.prototype={
$1(d){return J.js(self.window.navigator.userAgent,A.c1(d,!1,!1))},
$S:11}
B.aRU.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].X(0)
C.b.ac(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ady(t)
v=y.bU.c
w.push(A.hp(t,"canplay",new B.aRQ(x),!1,v))
w.push(A.hp(t,"resize",new B.aRR(x),!1,v))
w.push(A.hp(t,"error",new B.aRS(t),!1,v))
w.push(A.hp(t,"ended",new B.aRT(),!1,v))
return t},
$S:135}
B.aRQ.prototype={
$1(d){this.a.anf()},
$S:17}
B.aRR.prototype={
$1(d){this.a.anf()},
$S:17}
B.aRS.prototype={
$1(d){var x,w,v=this.a.error
A.pg("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Ji.h(0,A.an(v,"code"))
x.toString
w=!J.o(A.an(v,"message"),"")?A.an(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ov(x,C.Jh.h(0,A.an(v,"code")),w,null))},
$S:30}
B.aRT.prototype={
$1(d){},
$S:17}
B.aRV.prototype={
$0(){},
$S:0}
B.aRX.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRW.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGZ("RTCVideoRenderer-"+w.Q)
else w=A.a_(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.bC(A.a_(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1067}
B.aGb.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hW(w.glD(w),new B.aGa(v),w.grh())},
$S:0}
B.aGa.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ajw()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bbY.prototype={
$1(d){},
$S:21}
B.ay3.prototype={
$1(d){this.a.d1(0,this.b)},
$S:19}
B.ay4.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hA(new B.JJ("Failed to connect WebSocket"))
else this.b.aeS(1006,"error")},
$S:19}
B.ay5.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.Je(A.bH(x))
else if(typeof x==="object"&&A.bZe(y.m.a(x),"ArrayBuffer"))w.b=new B.EX(A.QG(y.R.a(x),0,null))
else throw A.l(A.ag("unexpected message type: "+J.aA(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.ay6.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeS(d.code,d.reason)},
$S:19}
B.auF.prototype={
$1(d){var x=d.b,w=this.a
new A.cW(x,A.u(x).i("cW<1>")).dd(new B.auC(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.cW(x,A.u(x).i("cW<1>")).blV(new B.auD(d),new B.auE(w,d))
w.f.dh(0)},
$S:z+10}
B.auC.prototype={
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
B.auD.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aw(B.bSR())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abn(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abn(new Uint8Array(A.bD(u)))
break $label1$1}t=A.aV("Cannot send "+J.aA(d).j(0))
throw A.l(t)}}catch(r){if(!(A.aj(r) instanceof B.JI))throw r}},
$S:14}
B.auE.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xI(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.aj(q) instanceof B.JI))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.auG.prototype={
$1(d){var x,w=d instanceof A.Vc?d:new B.afj(J.p(d)),v=this.a
v.f.hA(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iK(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:33};(function aliases(){var x=B.FW.prototype
x.aAf=x.az
x=B.a2j.prototype
x.aE0=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xi.prototype,"gan6","an7",2)
w(v,"gaku","I5",0)
w(v,"gakO","akP",1)
w(v,"gadS","Pz",0)
w(v,"gadR","Py",0)
w(v,"gadP","Pw",0)
w(v,"gadQ","FF",0)
w(v,"gadT","PA",0)
w(v,"gajE","aZt",1)
x(v=B.a5_.prototype,"gb2f","b2g",6)
w(v,"gb0H","a3O",1)
w(B.Sr.prototype,"ge_","m",0)
w(B.Su.prototype,"gaYj","aYk",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a0,[B.FW,B.avV,B.IO,B.a5j,B.aWF,B.a5_,B.a8H,B.aRy,B.Qj,B.Hb,B.aMH,B.So,B.Sp,B.aRP,B.adN,B.XY,B.adM,B.yY,B.u4,B.JJ,B.afj,B.I5,B.bSc,B.abg,B.I6,B.I4,B.aRK,B.C1,B.Ur,B.Sq,B.Ss])
v(B.U2,A.fy)
w(A.za,[B.aXN,B.bNc,B.b8P,B.b8O,B.b8C,B.b8A,B.b8D,B.b8E,B.b8z,B.b8e,B.b8h,B.b8j,B.b8g,B.b8k,B.b8l,B.b8f,B.b8y,B.b8v,B.b8w,B.b8a,B.b88,B.b89,B.b8d,B.b85,B.b86,B.b8b,B.b8c,B.b8q,B.b8r,B.b8s,B.b8t,B.aWG,B.az8,B.aMJ,B.aMK,B.aRV,B.aRX,B.aGb,B.aGa,B.auE])
w(A.pu,[B.aXO,B.bNd,B.avX,B.b8B,B.b8F,B.b8G,B.b8H,B.b8i,B.b8m,B.b8n,B.b8o,B.b8J,B.b8K,B.b8L,B.b8M,B.b8x,B.b8I,B.b87,B.b8p,B.b8u,B.bND,B.aWH,B.aWI,B.aWJ,B.az7,B.bO4,B.aMX,B.aMY,B.aMU,B.aMV,B.aMW,B.aML,B.aRB,B.aRC,B.aRD,B.aRE,B.aRF,B.aRG,B.aRH,B.aRI,B.aRA,B.aRN,B.aRM,B.aRL,B.aRO,B.bOc,B.aRU,B.aRQ,B.aRR,B.aRS,B.aRT,B.bbY,B.ay3,B.ay4,B.ay5,B.ay6,B.auF,B.auC,B.auD,B.auG])
w(A.R,[B.vw,B.L2,B.St])
w(A.X,[B.Xi,B.a2j,B.Su])
w(A.Nr,[B.b8N,B.bAn,B.aMI,B.aRJ,B.aRW])
w(A.U,[B.aho,B.We,B.xV])
v(B.amd,B.a2j)
v(B.aRz,B.aRy)
v(B.ol,B.Qj)
v(B.a9f,B.Hb)
v(B.Qi,B.aMH)
v(B.abf,B.So)
v(B.abh,B.Sp)
v(B.bSd,B.aRP)
v(B.Sr,A.ds)
w(B.adN,[B.a7o,B.auB])
w(B.u4,[B.Je,B.EX,B.Fm])
v(B.JI,B.JJ)
v(B.arp,B.FW)
w(A.aj3,[B.wZ,B.Sn,B.wX,B.n6,B.abi,B.wY])
x(B.a2j,A.ex)})()
A.ar_(b.typeUniverse,JSON.parse('{"FW":{"e8":["1"]},"U2":{"fy":["1","2"],"fy.S":"1","fy.T":"2"},"L2":{"R":[],"m":[]},"vw":{"R":[],"m":[]},"Xi":{"X":["vw"]},"aho":{"U":[],"m":[]},"We":{"U":[],"m":[]},"xV":{"U":[],"m":[]},"amd":{"X":["L2"]},"ol":{"Qj":[]},"a9f":{"Hb":[]},"abf":{"So":[]},"abh":{"Sp":[]},"Sr":{"ds":["Ss"],"aQ":[]},"St":{"R":[],"m":[]},"Su":{"X":["St"]},"XY":{"e8":["1"]},"yY":{"bSQ":[]},"Je":{"u4":[]},"EX":{"u4":[]},"Fm":{"u4":[]},"JJ":{"bB":[]},"JI":{"bB":[]},"arp":{"e8":["@"]},"afj":{"bB":[]}}'))
A.c2m(b.typeUniverse,JSON.parse('{"FW":1,"XY":1,"adN":1}'))
var y=(function rtii(){var x=A.as
return{b:x("yY"),L:x("bB"),_:x("at<@>"),x:x("at<~>"),T:x("A<aq<n,J>>"),t:x("A<aq<n,@>>"),Q:x("A<Hb>"),B:x("A<abg>"),O:x("A<I6>"),o:x("A<Ur>"),d:x("A<jf<@>>"),s:x("A<n>"),p:x("A<m>"),r:x("A<a0?>"),m:x("av"),M:x("Q1<a0?,a0?>"),l:x("E<av>"),F:x("E<aq<n,@>>"),J:x("E<Ur>"),j:x("E<@>"),I:x("E<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Qj"),G:x("Hb"),h:x("ol"),R:x("pZ"),a:x("bk"),K:x("a0"),W:x("I4"),Y:x("So"),e:x("Sp"),v:x("C1"),Z:x("adM<a0?>"),N:x("n"),i:x("qB"),k:x("fO"),D:x("u4"),U:x("al<n>"),g:x("di<IO>"),n:x("di<~>"),V:x("b9<yY>"),u:x("b9<@>"),w:x("b9<~>"),bU:x("Xp<av>"),C:x("p5<av>"),cF:x("az<yY>"),c:x("az<@>"),d4:x("az<~>"),q:x("DW"),y:x("J"),z:x("@"),S:x("w"),A:x("av?"),cO:x("aq<n,@>?"),X:x("a0?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qd=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a_T=new B.a5j(C.bQ)
D.a3j=new A.M(8,20,8,20)
D.a3E=new A.f4(1,C.bt,C.vh,null)
D.AY=new A.a7(57639,"MaterialIcons",null,!1)
D.a5_=new A.a7(58337,"MaterialIcons",null,!1)
D.a50=new A.a7(58341,"MaterialIcons",null,!1)
D.a57=new A.a7(58721,"MaterialIcons",null,!0)
D.a5b=new A.a7(58888,"MaterialIcons",null,!1)
D.a5f=new A.a7(59048,"MaterialIcons",null,!1)
D.a5g=new A.a7(59049,"MaterialIcons",null,!1)
D.a7H=new A.af(C.n0,null,C.h,null,null)
D.a7G=new A.af(C.n0,28,C.h,null,null)
D.a5l=new A.a7(61044,"MaterialIcons",null,!1)
D.a7U=new A.af(D.a5l,null,C.h,null,null)
D.B8=new A.a7(58923,"MaterialIcons",null,!1)
D.a7X=new A.af(D.B8,null,C.h,null,null)
D.a7W=new A.af(D.B8,20,C.h,null,null)
D.ah2=A.a(x([1,2,4,8,16]),A.as("A<w>"))
D.DN=A.a(x([]),y.Q)
D.Jy=new A.fv("FlutterWebRTC.Method",C.be,null)
D.aw5=new B.n6(0,"RTCIceConnectionStateNew")
D.aw6=new B.n6(1,"RTCIceConnectionStateChecking")
D.aw7=new B.n6(2,"RTCIceConnectionStateCompleted")
D.aw8=new B.n6(3,"RTCIceConnectionStateConnected")
D.aw9=new B.n6(4,"RTCIceConnectionStateCount")
D.NZ=new B.n6(5,"RTCIceConnectionStateFailed")
D.awa=new B.n6(6,"RTCIceConnectionStateDisconnected")
D.O_=new B.n6(7,"RTCIceConnectionStateClosed")
D.O0=new B.Sn(0,"RTCIceGatheringStateNew")
D.awb=new B.Sn(1,"RTCIceGatheringStateGathering")
D.awc=new B.Sn(2,"RTCIceGatheringStateComplete")
D.uu=new B.wX(0,"RTCPeerConnectionStateClosed")
D.O1=new B.wX(1,"RTCPeerConnectionStateFailed")
D.O2=new B.wX(2,"RTCPeerConnectionStateDisconnected")
D.O3=new B.wX(3,"RTCPeerConnectionStateNew")
D.O4=new B.wX(4,"RTCPeerConnectionStateConnecting")
D.O5=new B.wX(5,"RTCPeerConnectionStateConnected")
D.O6=new B.wY(0,"veryLow")
D.uv=new B.wY(1,"low")
D.O7=new B.wY(2,"medium")
D.O8=new B.wY(3,"high")
D.awd=new B.wZ(0,"RTCSignalingStateStable")
D.awe=new B.wZ(1,"RTCSignalingStateHaveLocalOffer")
D.awf=new B.wZ(2,"RTCSignalingStateHaveRemoteOffer")
D.awg=new B.wZ(3,"RTCSignalingStateHaveLocalPrAnswer")
D.awh=new B.wZ(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O9=new B.wZ(5,"RTCSignalingStateClosed")
D.awi=new B.Ss(0,0,0)
D.uw=new B.abi(0,"RTCVideoViewObjectFitContain")
D.Oa=new B.abi(1,"RTCVideoViewObjectFitCover")
D.vO=new A.y(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aEo=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bTK=null
$.c1u=!1
$.c_G=1
$.cuB=A.T(["very-low",D.O6,"low",D.uv,"medium",D.O7,"high",D.O8],y.N,A.as("wY"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cye","atZ",()=>new B.aRz())
x($,"cwi","bUP",()=>C.c.q(A.an(A.an(A.an(A.bUu(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDa","c9E",()=>A.T([D.O6,"very-low",D.uv,"low",D.O7,"medium",D.O8,"high"],A.as("wY"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"3Y8CoMM5K10K2QVRLxDbhE6UtCo=");