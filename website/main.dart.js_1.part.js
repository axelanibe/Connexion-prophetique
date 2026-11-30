((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gp:function Gp(){},UQ:function UQ(d){this.$ti=d},aZL:function aZL(d){this.a=d},aZM:function aZM(d,e){this.a=d
this.b=e},
c8B(d){var x
B.bQx()
if(d.length===0)return
x=A.bE(new B.bRb(d))
self.window.addEventListener("beforeunload",x)
$.bXK=new B.bRa(x)},
bQx(){var x=$.bXK
if(x!=null)x.$0()
$.bXK=null},
bRb:function bRb(d){this.a=d},
bRa:function bRa(d){this.a=d},
awP(d){var x,w,v=new B.awQ(),u=J.L(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a0(u.h(d,"appele_id"))
A.a0(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.awO(t,x,w)},
bWn(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mw(t,y.N,y.z):C.aC
if(u.h(d,"cree_le")!=null)A.bH(J.o(u.h(d,"cree_le")))
return new B.Js(s,x,w,v)},
cgo(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2O
x=A.a([],y.t)
for(r=J.a7(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mw(s,u,t))}return new B.a65(x)},
c9t(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nT(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aoe(w,v)},
cuR(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aoh(u,A.jz(w)?w:null,v)},
awO:function awO(d,e,f){this.a=d
this.c=e
this.w=f},
awQ:function awQ(){},
Js:function Js(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a65:function a65(d){this.a=d},
aud(d){return B.cvL(d)},
cvL(d){var x=0,w=A.i(y.y),v
var $async$aud=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aud,w)},
c1a(d,e,f,g,h,i,j,k,l,m){return new B.vM(f,m,h,l,i,d,j,k,e,g,null)},
c5U(d,e,f,g,h,i,j,k,l,m,n){return new B.aif(e,g,f,d,n,k,j,i,h,l,m,null)},
c7G(d,e){var x=null
return new A.X(C.mK,A.k(d.toUpperCase(),x,2,C.W,x,x,A.bD(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.al,x,x),x)},
vM:function vM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Y1:function Y1(d,e){var _=this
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
bbp:function bbp(d){this.a=d},
bbo:function bbo(){},
bbb:function bbb(d){this.a=d},
bbc:function bbc(d){this.a=d},
bba:function bba(d){this.a=d},
bbd:function bbd(d){this.a=d},
bbe:function bbe(){},
bbf:function bbf(d){this.a=d},
bb9:function bb9(d,e){this.a=d
this.b=e},
bbg:function bbg(){},
bbh:function bbh(d){this.a=d},
baP:function baP(d){this.a=d},
baS:function baS(d){this.a=d},
baT:function baT(d){this.a=d},
baU:function baU(d){this.a=d},
baR:function baR(d){this.a=d},
baV:function baV(d){this.a=d},
baW:function baW(d){this.a=d},
baX:function baX(d){this.a=d},
baQ:function baQ(d,e){this.a=d
this.b=e},
baY:function baY(){},
baZ:function baZ(d){this.a=d},
bbj:function bbj(d){this.a=d},
bbk:function bbk(d){this.a=d},
bbl:function bbl(d){this.a=d},
bbm:function bbm(d){this.a=d},
bb8:function bb8(d){this.a=d},
bb5:function bb5(d,e){this.a=d
this.b=e},
bb6:function bb6(d){this.a=d},
bb7:function bb7(d){this.a=d},
bbi:function bbi(){},
baL:function baL(d,e){this.a=d
this.b=e},
baJ:function baJ(d,e){this.a=d
this.b=e},
baK:function baK(d,e){this.a=d
this.b=e},
baO:function baO(d){this.a=d},
baI:function baI(d){this.a=d},
baG:function baG(d){this.a=d},
baH:function baH(d,e){this.a=d
this.b=e},
baM:function baM(){},
baN:function baN(){},
bb0:function bb0(d){this.a=d},
bb1:function bb1(d){this.a=d},
bb2:function bb2(d){this.a=d},
bb3:function bb3(d){this.a=d},
bb_:function bb_(d){this.a=d},
bb4:function bb4(d){this.a=d},
bbn:function bbn(d){this.a=d},
aif:function aif(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
X0:function X0(d,e){this.c=d
this.a=e},
y6:function y6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
LK:function LK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
an0:function an0(d,e){var _=this
_.d=$
_.dV$=d
_.b9$=e
_.c=_.a=null},
bEA:function bEA(d,e){this.a=d
this.b=e},
a3_:function a3_(){},
cyz(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a7(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.bQ(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.b9(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.b9(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.b9(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.b9(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.b9(k.h(0,"jitter"))
if(r==null)r=d
i=A.b9(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.b9(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.b9(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.b9(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.b9(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Q(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c8L(d){var x=new B.bRB(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aC(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bRB:function bRB(){},
aYz:function aYz(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aYB:function aYB(d){this.a=d},
aYC:function aYC(d){this.a=d},
aYD:function aYD(d){this.a=d},
aYA:function aYA(d){this.a=d},
a5N:function a5N(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aA3:function aA3(d){this.a=d},
aA4:function aA4(d){this.a=d},
c90(d){var x=y.U,w=A.G(new A.ai(A.a(d.split(" "),y.s),new B.bS3(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaG(w),0)).toUpperCase()},
bS3:function bS3(){},
a9x:function a9x(){this.a=null},
aTp:function aTp(){},
oz:function oz(d,e){this.e=d
this.b=e},
aOE:function aOE(d){this.a=d},
aOF:function aOF(d){this.a=d},
bVC(d){var x=new B.aa4(d)
x.aHx(d)
return x},
aa4:function aa4(d){this.d=d
this.c=null},
aOB:function aOB(d){this.a=d},
aOC:function aOC(d){this.a=d},
aOD:function aOD(d){this.a=d},
Rj:function Rj(){},
aOq:function aOq(){},
aOr:function aOr(){},
aOs:function aOs(d){this.a=d},
aOp:function aOp(d){this.a=d},
clN(d,e){var x=y.N
x=new B.aca(d,e,A.z(x,y.E),A.z(x,y.z))
x.aHH(d,e)
return x},
aca:function aca(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aTr:function aTr(d){this.a=d},
aTs:function aTs(d){this.a=d},
aTt:function aTt(d){this.a=d},
aTu:function aTu(d){this.a=d},
aTv:function aTv(d){this.a=d},
aTw:function aTw(d){this.a=d},
aTx:function aTx(d){this.a=d},
aTy:function aTy(d){this.a=d},
aTq:function aTq(d){this.a=d},
aTz:function aTz(d){this.a=d},
clQ(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>"))
x=J.cP(x,new B.aTD(),y.W)
return A.G(x,!0,x.$ti.i("ay.E"))},
clP(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aTC(w))
return w},
clO(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aTB(w))
return w},
aTD:function aTD(){},
aTC:function aTC(d){this.a=d},
aTB:function aTB(d){this.a=d},
acc:function acc(d){this.a=d},
aTE:function aTE(){},
bWc:function bWc(d){this.a=d},
cx2(){return C.b.m9(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bSb())!==-1},
bSb:function bSb(){},
c3R(){var x=A.a([],y.d),w=$.c3S
$.c3S=w+1
return new B.Td(w,x,D.aEf,$.a8())},
Td:function Td(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aTK:function aTK(d){this.a=d},
aTG:function aTG(d){this.a=d},
aTH:function aTH(d){this.a=d},
aTI:function aTI(d){this.a=d},
aTJ:function aTJ(){},
bWd(d,e,f){return new B.Tf(d,f,e,null)},
Tf:function Tf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Tg:function Tg(){this.c=this.a=null},
aTL:function aTL(){},
aTN:function aTN(d){this.a=d},
aTM:function aTM(d){this.a=d},
c1P(d,e,f,g){var x,w={}
w.a=d
x=new B.a8g(g.i("a8g<0>"))
x.aHf(e,f,w,g)
return x},
a8g:function a8g(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHJ:function aHJ(d,e){this.a=d
this.b=e},
aHI:function aHI(d){this.a=d},
YH:function YH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
beI:function beI(){},
aeI:function aeI(d){this.b=this.a=$
this.$ti=d},
aeJ:function aeJ(){},
bUl(d,e){return B.cfo(d,e)},
cfo(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bUl=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Z8("ws")&&!d.Z8("wss"))throw A.j(A.fh(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.z3(r,A.hM(null,null,null,!1,y.D))
u=new A.aw($.aC,y.cF)
p=new A.b8(u,y.V)
if(J.p(r.readyState,1))p.cY(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hN(new B.Kr("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pj(r,"open",!1,y.C).gS(0).bd(0,new B.ayX(p,q),y.H)
t=y.C
s=y.H
new A.pj(r,"error",!1,t).gS(0).bd(0,new B.ayY(p,q),s)
A.hz(r,"message",new B.ayZ(q),!1,y.m)
new A.pj(r,"close",!1,t).gS(0).bd(0,new B.az_(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bUl,w)},
z3:function z3(d,e){this.a=d
this.b=e},
ayX:function ayX(d,e){this.a=d
this.b=e},
ayY:function ayY(d,e){this.a=d
this.b=e},
ayZ:function ayZ(d){this.a=d},
az_:function az_(d,e){this.a=d
this.b=e},
bWR(){return new B.Kq("Connection Closed")},
up:function up(){},
JW:function JW(d){this.a=d},
Fm:function Fm(d){this.a=d},
FN:function FN(d,e){this.a=d
this.b=e},
Kr:function Kr(d){this.a=d},
Kq:function Kq(d){this.a=d},
ceN(d){var x=null,w=$.aC,v=new B.aeI(y.Z),u=y.X,t=A.hM(x,x,x,!0,u),s=A.hM(x,x,x,!0,u)
v.a=B.c1P(new A.cN(s,A.u(s).i("cN<1>")),new A.Md(t),!0,u)
v.b=B.c1P(new A.cN(t,A.u(t).i("cN<1>")),new A.Md(s),!1,u)
v=new B.avl(new A.b8(new A.aw(w,y.d4),y.w),v)
v.aH_(d)
return v},
avl:function avl(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avp:function avp(d){this.a=d},
avm:function avm(d){this.a=d},
avn:function avn(d){this.a=d},
avo:function avo(d,e){this.a=d
this.b=e},
avq:function avq(d){this.a=d},
asb:function asb(d,e){this.b=d
this.a=e},
age:function age(d){this.a=d},
cwD(d){switch(d){case"new":return D.aE2
case"checking":return D.aE3
case"connected":return D.aE5
case"completed":return D.aE4
case"failed":return D.Ph
case"disconnected":return D.aE7
case"closed":return D.Pi
case"count":return D.aE6}return D.Pi},
cwE(d){switch(d){case"new":return D.Pj
case"gathering":return D.aE8
case"complete":return D.aE9}return D.Pj},
cyP(d){switch(d){case"stable":return D.aEa
case"have-local-offer":return D.aEb
case"have-local-pranswer":return D.aEd
case"have-remote-offer":return D.aEc
case"have-remote-pranswer":return D.aEe
case"closed":return D.Ps}return D.Ps},
cym(d){switch(d){case"new":return D.Pm
case"connecting":return D.Pn
case"connected":return D.Po
case"closed":return D.uX
case"disconnected":return D.Pl
case"failed":return D.Pk}return D.uX},
c9R(d){if(d==null)return null
return $.czb.h(0,d)},
xg:function xg(d,e){this.a=d
this.b=e},
T9:function T9(d,e){this.a=d
this.b=e},
xe:function xe(d,e){this.a=d
this.b=e},
nn:function nn(d,e){this.a=d
this.b=e},
acd:function acd(d,e){this.a=d
this.b=e},
xf:function xf(d,e){this.a=d
this.b=e},
aTo:function aTo(){},
Rk:function Rk(){},
HH:function HH(){},
aOo:function aOo(){},
IH:function IH(d,e,f){this.a=d
this.b=e
this.c=f},
Ta:function Ta(){},
bWb:function bWb(){},
acb:function acb(){},
II:function II(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
IG:function IG(){},
aTA:function aTA(d){this.d=d},
Tb:function Tb(){},
aTF:function aTF(){},
Cr:function Cr(d,e){this.a=d
this.b=e},
Ve:function Ve(d,e){this.b=d
this.d=e},
Tc:function Tc(d,e){this.b=d
this.c=e},
Te:function Te(d,e,f){this.a=d
this.b=e
this.c=f},
bY3(){var x=0,w=A.i(y.H),v
var $async$bY3=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bY3,w)},
bVh(d){var x=0,w=A.i(y.y)
var $async$bVh=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bVh,w)},
aap(d){var x=0,w=A.i(y.H),v
var $async$aap=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b3q("enableSpeakerphone",A.Q(["enable",d],y.N,v),v,v),$async$aap)
case 2:return A.f(null,w)}})
return A.h($async$aap,w)},
aQu(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aQu=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mw(y.f.a(A.EL(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.VG(0,u),$async$aQu)
case 5:case 4:v=A.ds(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aQu,w)},
b3q(d,e,f,g){return B.cph(d,e,f,g,f.i("0?"))},
cph(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b3q=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b3p(),$async$b3q)
case 3:v=D.KP.c9(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b3q,w)},
b3p(){var x=0,w=A.i(y.H),v,u
var $async$b3p=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c5J?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.KP.c9("initialize",A.Q(["options",A.z(v,u)],v,u),!1,y.H),$async$b3p)
case 4:$.c5J=!0
case 3:return A.f(null,w)}})
return A.h($async$b3p,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gp.prototype={
D(d,e){this.a.D(0,e)},
dP(d,e){this.a.dP(d,e)},
av(d){return this.a.av(0)},
$ieg:1}
B.UQ.prototype={
hY(d){var x=A.cu("subscription"),w=A.hM(new B.aZL(x),null,null,!0,this.$ti.y[1])
x.b=d.i7(new B.aZM(this,w),w.goQ(w),w.grC())
return new A.cN(w,A.u(w).i("cN<1>"))}}
B.awO.prototype={}
B.Js.prototype={}
B.a65.prototype={}
B.vM.prototype={
O(){return new B.Y1(A.b5(y.N),C.R)}}
B.Y1.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aYz(B.c3R(),B.c3R())
o.d!==$&&A.aP()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5N(new A.cW(n,n,y.g),new A.cW(n,n,y.n))
o.e!==$&&A.aP()
o.e=v
x.ch=new B.bbp(o)
o.fx=!0
u=new B.a9x()
o.fr!==$&&A.aP()
o.fr=u
t=w.x
if(t!=null){s=$.jA()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jA()
s=o.r
r=w.e
p=w.d
t.bje(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Um()
return}if(x.f)u.tc("assets/audio/tonalite-appel.wav")
o.r7()},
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
w.e1()
if(x.fx)w.hf()
w=$.jA()
if(!(w.r&&w.a===x.r&&!x.y)){B.bQx()
w=x.d
w===$&&A.c()
w.hf()
w=x.e
w===$&&A.c()
w.LQ()}x.a6()},
Um(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Um=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aM()
s.w=o.gNt()
o=$.jA()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aK(o,0,!1).eQ(n)}B.c8B(s.r)
u=4
s.a.toString
o=$.aM()
x=7
return A.b(o.c3("/messagerie/appels/"+s.r+"/signaux"),$async$Um)
case 7:r=e
for(o=J.a7(r),n=s.f;o.t();){q=o.gH(o)
p=B.bWn(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lY(A.w("Appel termin\xe9"))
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
n.f=new B.bbb(s)
n.r=new B.bbc(s)
n.w=new B.bbd(s)
s.z=!0
if(o)s.p(new B.bbe())
s.db=A.jV(C.cw,new B.bbf(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bJ(n,A.u(n).i("bJ<1>")).df(s.gap_())
o=o.w
s.dy=new A.bJ(o,A.u(o).i("bJ<1>")).df(new B.bbg())
s.cx=A.jV(C.eG,new B.bbh(s))
s.x_()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Um,w)},
aOD(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.db(C.de,new B.baP(this))},
r7(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r7=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$r7)
case 10:r=a0
j=s.r=B.awP(r).a
x=8
break
case 9:i=$.aM()
x=11
return A.b(i.DM(j.c),$async$r7)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jA()
i.biV(j)
B.c8B(s.r)
if(s.a.f)i.X5()
q=B.awP(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lY(A.w("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aM()
s.w=j.gNt()
f="ice"
s.a.toString
j=$.aM()
p=j.Y_()
o=s.Is()
x=12
return A.b(p,$async$r7)
case 12:n=a0
m=B.cgo(n)
x=15
return A.b(o,$async$r7)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.baS(s))
x=16
return A.b(A.iy(C.k9,null,y.z),$async$r7)
case 16:if(s.c==null){x=1
break}s.lY(null)
x=1
break
case 14:s.aOD()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vN(A.Q(["iceServers",m.a],y.N,y.z),h),$async$r7)
case 17:j.f=new B.baT(s)
j.r=new B.baU(s)
j.w=new B.baV(s)
if(s.c==null){x=1
break}s.p(new B.baW(s))
i.bq_()
s.db=A.jV(C.cw,new B.baX(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bJ(i,A.u(i).i("bJ<1>")).df(s.gap_())
i=j.w
s.dy=new A.bJ(i,A.u(i).i("bJ<1>")).df(new B.baY())
s.a.toString
i=$.aM()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aM()
j.Wx(C.c.ts("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jV(C.eG,new B.baZ(s))
s.x_()
u=2
x=6
break
case 4:u=3
e=t
k=A.ad(e)
if(s.c==null){x=1
break}A.nW().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.az3(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ef?k.a:s.aZo(f)
j.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lY(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$r7,w)},
aZo(d){if(d==="ice")return A.w("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.w("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.w("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Is(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Is=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a2z(),$async$Is)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.EC(s.a.d==="video"||s.at),$async$Is)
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
return A.h($async$Is,w)},
a2z(){var x=0,w=A.i(y.y),v,u=this
var $async$a2z=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.aud(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a2z,w)},
x_(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$x_=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aM()
x=7
return A.b(p.c3("/messagerie/appels/"+s.r+"/signaux"),$async$x_)
case 7:r=e
for(p=J.a7(r);p.t();){q=p.gH(p)
s.ap0(B.bWn(q))}u=2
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
return A.h($async$x_,w)},
ap0(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Jn(d)
break
case"reponse":if(!t.a.f)return
v=B.c9t(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.VF(A.Q(["sdp",v.a,"type",v.b],y.N,y.z)).bd(0,new B.bbj(t),y.a).fP(new B.bbk(t))
break
case"candidat_ice":u=B.cuR(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.Vy(A.Q(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Dg().bd(0,new B.bbl(t),y.a).fP(new B.bbm(t))
break
case"refuse":t.lY(A.w("Appel refus\xe9"))
break
case"annule":t.lY(A.w("Appel annul\xe9"))
break
case"termine":t.lY(A.w("Appel termin\xe9"))
break}},
Jn(d){return this.b63(d)},
b63(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jn=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c9t(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rD(),$async$Jn)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.bb8(s))
$.jA().auV("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Dh(A.Q(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Jn)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.TS()
s.a3E("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lY(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Jn,w)},
TS(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$TS=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e1()
u.p(new B.bb5(u,!1))
t=$.jA()
t.bsc()
s=u.Q
t.aaD(u.as,s)
B.bY3()
case 1:return A.f(v,w)}})
return A.h($async$TS,w)},
wT(d,e,f){return this.aQi(d,e,f)},
a3E(d,e){return this.wT(d,e,!0)},
aQi(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wT=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aM()
x=6
return A.b(s.asW(t.r,e,d),$async$wT)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lY(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wT,w)},
Jd(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Jd=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Z(0)
r=s.fr
r===$&&A.c()
r.e1()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aM()
x=9
return A.b(q.Mj(r,"termine"),$async$Jd)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bQx()
$.jA().OE()
r=s.c
if(r!=null)A.R(r,!1).c7()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Jd,w)},
amI(){var x=this
if(!x.x||x.y)return
$.jA().btL()
x.p(new B.bb6(x))
$.aU.aT$.push(new B.bb7(x))},
lY(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Z(0)
x=v.fr
x===$&&A.c()
x.e1()
x=v.r
if(x.length!==0){v.a.toString
w=$.aM()
w.Mj(x,"termine").fP(new B.bbi())}if(d!=null&&v.c!=null)v.c.C(y.q).f.M(A.a5(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bQx()
$.jA().OE()
x=v.c
if(x!=null)A.R(x,!1).c7()},
QV(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QV=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a1E(u),$async$QV)
case 2:if(v.c!=null)v.p(new B.baL(v,u))
$.jA().aaD(v.as,u)
return A.f(null,w)}})
return A.h($async$QV,w)},
QU(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QU=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.QN(!v.as),$async$QU)
case 2:u=$.jA()
t=v.Q
u.aaD(v.as,t)
return A.f(null,w)}})
return A.h($async$QU,w)},
QN(d){return this.aJj(d)},
aJj(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$QN=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.FP(d),$async$QN)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ad(o)
A.nW().$1("Appel : haut-parleur impossible : "+A.az3(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.baJ(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$QN,w)},
QS(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QS=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a1A(u),$async$QS)
case 2:if(v.c!=null)v.p(new B.baK(v,u))
$.jA().bqa(u)
return A.f(null,w)}})
return A.h($async$QS,w)},
GE(){var x=0,w=A.i(y.H),v=this,u
var $async$GE=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.VP(),$async$GE)
case 2:return A.f(null,w)}})
return A.h($async$GE,w)},
aoi(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jA()
if(w.x){u=A.w(v)
x=C.d.aA(w.CW.a,1e6)
return u+" "+(C.c.bG(C.d.k(C.d.aA(x,60)),2,"0")+":"+C.c.bG(C.d.k(C.d.af(x,60)),2,"0"))}if(w.z)return w.a.f?A.w("\xc7a sonne\u2026"):A.w(v)
return A.w("Connexion\u2026")},
QW(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$QW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.w("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Kn(),$async$QW)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.w("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.baO(u))
$.jA().auV("video")
u.a3E("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$QW,w)},
Gm(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Gm=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Qc(),$async$Gm)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cy(s)?A.w("Statistiques indisponibles pour cet appel."):B.c8L(s)
t=u.c
t.toString
x=4
return A.b(A.c4(null,null,!0,null,new B.baI(r),t,null,!0,y.H),$async$Gm)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Gm,w)},
GH(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$GH=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.CF(),$async$GH)
case 5:if(u.c!=null)u.p(new B.baM())
x=1
break
case 4:x=6
return A.b(t.zh(),$async$GH)
case 6:if(!e){t=u.c
if(t!=null){s=A.w("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.baN())
case 1:return A.f(v,w)}})
return A.h($async$GH,w)},
b1f(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abW,u,new B.bb0(v),!1,u,u,u,u,u,A.k(A.w("Basculer"),u,u,u,u,u,C.cU,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bR(x?D.a96:D.a92,C.h,u,u)
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bb1(v),!1,u,u,u,u,u,A.k(x?A.w("Arr\xeater le partage"):A.w("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(v.x){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abT,u,new B.bb2(v),!1,u,u,u,u,u,A.k(A.w("Statistiques"),u,u,u,u,u,C.cU,u,u,u),u,u))
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abL,u,new B.bb3(v),!1,u,u,u,u,u,A.k(A.w("R\xe9duire"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.eZ(D.qr,new B.bb4(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qS(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eh(p,B.bWd(o.e,!1,D.Pt),C.q,!1,p,q.gafF(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aN)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cv(A.M(A.a([new B.LK(x,v,u,56,p),C.K,B.c7G(x,22),C.p,A.k(q.aoi(),p,p,p,p,p,D.wl,p,p,p)],y.p),C.m,C.f,C.H),p,p)}o=A.a([A.abA(0,x),A.h1(p,A.mI(A.a9(12),B.bWd(o.d,!0,D.Pt),C.aY),160,p,p,16,16,110),A.h1(p,new A.ax(36,36,A.aX(!1,D.abV,C.k,p,C.n,p,p,p,p,q.gafF(),p,A.cU(C.a28,p,p,p,p,C.M,C.dc,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.h1(p,new B.X0(q.gamH(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.h1(24,B.c5U(q.ay,!0,v,x,q.gafI(),q.gafE(),q.gafG(),q.gafH(),q.galv(),q.gamm(),!0),p,p,0,0,p,p))
o=A.eL(C.bp,o,C.i,C.bm,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.h1(p,A.tx(B.bWd(o.e,!1,D.uZ),0),1,p,0,p,0,1))
if(q.x)v.push(A.h1(p,new B.X0(q.gamH(),p),p,p,16,p,16,p))
o=B.c7G(q.a.e,24)
u=A.k(q.aoi(),p,p,p,p,p,D.wl,C.al,p,p)
t=q.a
s=t.e
t=t.r
t=A.aq(A.cv(new B.LK(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.M(A.a([C.K,o,C.p,new A.X(C.mK,u,p),t,B.c5U(q.ay,!1,r,s,q.gafI(),q.gafE(),q.gafG(),q.gafH(),q.galv(),q.gamm(),q.x),C.K],x),C.m,C.f,C.j))
v=A.eL(C.bp,v,C.i,C.bm,p)
o=v}return A.aSF(w,A.dH(p,C.l,A.fF(!0,o,C.M,!0),p,p,p),new B.bbn(q),y.K)}}
B.aif.prototype={
u(d){var x,w,v=this,u=null,t=A.a9(28),s=A.aq(new B.y6(C.rN,v.e,A.w("Haut-parleur"),v.x,u,u),1),r=v.f?D.a99:D.a9a,q=A.w("Appel vid\xe9o")
r=A.aq(new B.y6(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a8W:D.a8V
w=y.p
q=A.aj(A.a([s,r,A.aq(new B.y6(x,q,A.w("Muet"),v.w,u,u),1)],w),C.m,C.f,C.j,u)
x=A.w("Plus")
return A.ah(u,A.M(A.a([q,C.K,A.aj(A.a([A.aq(new B.y6(C.BW,!1,x,v.r?v.Q:u,u,u),1),A.aq(new B.y6(D.BO,!1,A.w("Terminer"),v.as,C.eD,u),1),D.a7f],w),C.m,C.f,C.j,u)],w),C.m,C.f,C.H),C.k,u,u,new A.au(D.qr,u,u,t,u,u,C.B),u,u,u,C.rb,D.a6V,u,u,u)}}
B.X0.prototype={
u(d){var x=null
return A.M(A.a([new A.ax(48,48,A.aX(!1,D.abK,C.k,x,C.n,x,x,x,x,this.c,x,A.cU(C.mh,x,x,x,x,C.M,C.dc,x)),x),C.a3,A.k(A.w("R\xe9duire"),x,x,x,x,x,C.Rm,x,x,x)],y.p),C.m,C.f,C.H)}}
B.y6.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mh
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cU(s,t,t,t,t,C.M,C.dc,t)
return A.tx(A.M(A.a([new A.ax(72,72,A.aX(!1,A.bR(u.c,x,t,30),C.k,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aO3,C.al,t,t)],y.p),C.m,C.f,C.H),w)}}
B.LK.prototype={
O(){return new B.an0(null,null)}}
B.an0.prototype={
U(){var x,w=this
w.X()
x=A.bX(null,A.cq(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.On(0,!0)
w.d!==$&&A.aP()
w.d=x},
aV(d){var x,w
this.b7(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cq(0,0,x?1100:2400,0)
w.On(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aGb()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mF(v,x,v,t):A.mF(C.t,v,A.k(B.c90(u.c),v,v,v,v,v,A.bD(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.ax(r,r,A.hY(q,new B.bEA(w,s),u),v)}}
B.a3_.prototype={
m(){var x=this,w=x.b9$
if(w!=null)w.P(0,x.geM())
x.b9$=null
x.a6()},
bL(){this.cB()
this.co()
this.eN()}}
B.aYz.prototype={
EC(d){return this.brU(d)},
brU(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$EC=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jr(0),$async$EC)
case 3:$.auJ()
s=y.N
r=A.Q(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.Q(["facingMode","user","width",A.Q(["ideal",640],s,q),"height",A.Q(["ideal",480],s,q),"frameRate",A.Q(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Rj().zP(0,A.Q(["audio",r,"video",q],s,y.z)),$async$EC)
case 4:p=f
u.b=p
t.sA2(0,p)
case 1:return A.f(v,w)}})
return A.h($async$EC,w)},
vN(d,e){return this.bsJ(d,e)},
bsJ(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vN=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jr(0),$async$vN)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.EC(e),$async$vN)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.auJ().a8y(d,A.z(y.N,y.z)),$async$vN)
case 6:t=v.a=g
s=u.FE(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.Vv(0,p,u),$async$vN)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.b(v.BF(),$async$vN)
case 11:t.e=new B.aYB(v)
t.Q=new B.aYC(v)
t.d=new B.aYD(v)
return A.f(null,w)}})
return A.h($async$vN,w)},
aOr(d){var x,w,v,u=this
u.c=d
x=d.qS(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sA2(0,d)
u.Gz()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sA2(0,d)
v=u.r
if(v!=null)v.$0()}}},
Gz(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Gz=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Pl(0)
if(m==null)m=C.X
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aQu(n,s),$async$Gz)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ad(l)
A.nW().$1("Appel : volume distant impossible : "+A.az3(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Gz,w)},
BF(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$BF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Q(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.clQ(o)
m=B.clP(o)
B.clO(o)
r=new B.aTA(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.FT(r),$async$BF)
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
return A.h($async$BF,w)},
Dg(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Dg=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.WJ(0),$async$Dg)
case 3:t=e
x=4
return A.b(s.FR(0,t),$async$Dg)
case 4:v=A.Q(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Dg,w)},
Dh(d){return this.bii(d)},
bii(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Dh=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.FU(0,new B.Cr(d.h(0,"sdp"),d.h(0,"type"))),$async$Dh)
case 3:x=4
return A.b(s.WG(0),$async$Dh)
case 4:t=f
x=5
return A.b(s.FR(0,t),$async$Dh)
case 5:v=A.Q(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Dh,w)},
VF(d){return this.bdZ(d)},
bdZ(d){var x=0,w=A.i(y.H),v=this,u
var $async$VF=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.FU(0,new B.Cr(d.h(0,"sdp"),d.h(0,"type"))),$async$VF)
case 2:return A.f(null,w)}})
return A.h($async$VF,w)},
Vy(d){return this.bdE(d)},
bdE(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$Vy=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Vp(new B.IH(A.a0(d.h(0,"candidate")),A.a0(d.h(0,"sdpMid")),A.dS(d.h(0,"sdpMLineIndex")))),$async$Vy)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Vy,w)},
a1E(d){return this.aAq(d)},
aAq(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a1E=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Pl(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slh(0,t)
return A.f(null,w)}})
return A.h($async$a1E,w)},
FP(d){return this.aAf(d)},
aAf(d){var x=0,w=A.i(y.H),v=this
var $async$FP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.aap(d),$async$FP)
case 2:v.CW=d
x=3
return A.b(v.Gz(),$async$FP)
case 3:return A.f(null,w)}})
return A.h($async$FP,w)},
a1A(d){return this.aA7(d)},
aA7(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a1A=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qS(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slh(0,d)
return A.f(null,w)}})
return A.h($async$a1A,w)},
VP(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$VP=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qS(0)
if(s==null)s=D.F5
if(s.length===0){x=1
break}x=3
return A.b(B.bVh(C.b.gS(s)),$async$VP)
case 3:case 1:return A.f(v,w)}})
return A.h($async$VP,w)},
rD(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rD=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qS(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auJ()
m=y.N
l=y.S
x=7
return A.b(new B.Rj().zP(0,A.Q(["audio",!1,"video",A.Q(["facingMode","user","width",A.Q(["ideal",640],m,l),"height",A.Q(["ideal",480],m,l),"frameRate",A.Q(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rD)
case 7:r=a2
q=J.c_4(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.ha(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.ds(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cI(m,y.H),$async$rD)
case 8:s.d.sA2(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cdZ(e,p,m),$async$rD)
case 9:o=a2
s.as=o
x=10
return A.b(s.BF(),$async$rD)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c_3(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a48(n)
if(!i.b(g)){f=new A.aw($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rD)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$rD,w)},
Kn(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$Kn=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rD(),$async$Kn)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Dg(),$async$Kn)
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
return A.h($async$Kn,w)},
zh(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$zh=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bP()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.auJ()
x=7
return A.b(new B.Rj().Fs(A.Q(["video",!0,"audio",!1],y.N,y.z)),$async$zh)
case 7:q=a3
p=J.c_4(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.ha(p)
l=s.b
k=l==null?null:l.qS(0)
n=k==null?D.F5:k
s.ax=J.az(n)!==0?J.ha(n):null
x=8
return A.b(r.a01(o),$async$zh)
case 8:s.at=q
s.ay=!0
s.d.sA2(0,q)
x=9
return A.b(s.BF(),$async$zh)
case 9:o.c=new B.aYA(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c_3(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a48(m)
if(!g.b(e)){d=new A.aw($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$zh)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zh,w)},
CF(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$CF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.a01(q),$async$CF)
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
o=o==null?null:o.FE(0)
if(o==null)o=C.X
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a48(p)
if(!k.b(i)){h=new A.aw($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$CF)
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
s.d.sA2(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$CF,w)},
Qc(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Qc=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aC
x=1
break}u=4
x=7
return A.b(J.cem(o),$async$Qc)
case 7:r=e
q=B.cyz(r,s.Q)
s.Q=q
A.nW().$1("Appel : statistiques : "+B.c8L(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aC
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Qc,w)},
hf(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hf=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.FE(0)
if(p==null)p=C.X
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a48(r)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hf)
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
return A.b(B.aap(!1),$async$hf)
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
return A.b(y.x.b(p)?p:A.cI(p,y.H),$async$hf)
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
p=p==null?null:p.FE(0)
if(p==null)p=C.X
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a48(q)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hf)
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
return A.b(s.d.m(),$async$hf)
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
return A.b(s.e.m(),$async$hf)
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
return A.h($async$hf,w)}}
B.a5N.prototype={
gbgn(){return this.b!=null&&!this.e},
Wx(d,e){return this.bgo(d,e)},
bgo(d,e){var x=0,w=A.i(y.H),v=this
var $async$Wx=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Gx(),$async$Wx)
case 2:return A.f(null,w)}})
return A.h($async$Wx,w)},
Gx(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Gx=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.ceN(B.bUl(A.c8(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Gx)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkm().a.D(0,C.a2.ff(A.Q(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cN(o,A.u(o).i("cN<1>")).bk(s.gb5g(),!0,s.gb3C(),new B.aA3(s))
u=2
x=6
break
case 4:u=3
m=t
s.a5A()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Gx,w)},
b5h(d){var x,w,v,u
try{x=C.a2.d0(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bWn(w))}catch(u){}},
a5A(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.an0[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.db(A.cq(0,0,0,x),new B.aA4(w))},
LQ(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$LQ=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$LQ)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkm().av(0)
x=7
return A.b(y._.b(s)?s:A.cI(s,y.z),$async$LQ)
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
return A.h($async$LQ,w)}}
B.a9x.prototype={
tc(d){return this.bp6(d)},
bp6(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$tc=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.Ny():r).aQ(0),$async$tc)
case 6:x=7
return A.b(t.a.adf(d),$async$tc)
case 7:x=8
return A.b(t.a.iQ(C.Kw),$async$tc)
case 8:x=9
return A.b(t.a.ic(1),$async$tc)
case 9:x=10
return A.b(t.a.e4(0),$async$tc)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ad(p)
A.nW().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$tc,w)},
e1(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e1=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$e1)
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
return A.h($async$e1,w)},
hf(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hf=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$hf)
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
return A.h($async$hf,w)}}
B.aTp.prototype={
a8y(d,e){return this.bhU(d,e)},
bhU(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a8y=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Q(["mandatory",A.z(r,r),"optional",A.a([A.Q(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bG(t)))
t=J.o(s)
v=B.clN(C.ds.gp0().bo(new A.f0(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a8y,w)}}
B.oz.prototype={
Pl(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
J.fA(w,new B.aOE(x))
return x},
qS(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
J.fA(w,new B.aOF(x))
return x},
FE(d){var x=A.G(this.Pl(0),!0,y.G)
C.b.B(x,this.qS(0))
return x}}
B.aa4.prototype={
aHx(d){var x=this,w=x.d
w.addEventListener("ended",A.bE(new B.aOB(x)))
w.addEventListener("mute",A.bE(new B.aOC(x)))
w.addEventListener("unmute",A.bE(new B.aOD(x)))},
slh(d,e){this.d.enabled=e},
VG(d,e){return this.be1(0,e)},
be1(d,e){var x=0,w=A.i(y.H),v=this
var $async$VG=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dn(v.d.applyConstraints(y.m.a(A.bG(e))),y.X),$async$VG)
case 2:return A.f(null,w)}})
return A.h($async$VG,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Rj.prototype={
zP(d,e){return this.azi(0,e)},
azi(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zP=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cx2())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.io(e.h(0,"video"),"facingMode")
e.cf(0,"video",new B.aOq())
e.cf(0,"audio",new B.aOr())}catch(a0){A.pw("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fR(e.h(0,"audio"),i,i).am(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fA(s,new B.aOs(r))
J.io(e.h(0,"audio"),"optional")
J.nZ(e.h(0,"audio"),r)}}catch(a0){q=A.ad(a0)
p=A.bc(a0)
A.pw("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bG(e)
x=10
return A.b(A.dn(o.getUserMedia(h.a(n)),h),$async$zP)
case 10:m=a2
v=new B.oz(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dn(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zP)
case 11:l=a2
v=new B.oz(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ad(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zP,w)},
Fs(d){return this.ayF(d)},
ayF(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Fs=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bG(d)
n=y.m
x=10
return A.b(A.dn(s.getDisplayMedia(n.a(r)),n),$async$Fs)
case 10:q=f
v=new B.oz(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bG(A.Q(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dn(n.getUserMedia({video:m,audio:l}),y.m),$async$Fs)
case 11:p=f
v=new B.oz(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ad(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fs,w)}}
B.aca.prototype={
aHH(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bE(new B.aTr(x)))
w.addEventListener("icecandidate",A.bE(new B.aTs(x)))
w.addEventListener("iceconnectionstatechange",A.bE(new B.aTt(x)))
w.onicegatheringstatechange=A.bE(new B.aTu(x))
w.addEventListener("signalingstatechange",A.bE(new B.aTv(x)))
if(!$.bYQ())w.addEventListener("connectionstatechange",A.bE(new B.aTw(x)))
w.addEventListener("negotiationneeded",A.bE(new B.aTx(x)))
w.addEventListener("track",A.bE(new B.aTy(x)))},
WJ(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$WJ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dn(s.createOffer(y.m.a(A.bG(A.z(y.N,y.z)))),y.A),$async$WJ)
case 3:t=f
v=new B.Cr(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$WJ,w)},
WG(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$WG=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dn(s.createAnswer(y.m.a(A.bG(A.z(y.N,y.z)))),y.A),$async$WG)
case 3:t=f
v=new B.Cr(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$WG,w)},
FR(d,e){return this.aAk(0,e)},
aAk(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$FR=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dn(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$FR)
case 2:return A.f(null,w)}})
return A.h($async$FR,w)},
FU(d,e){return this.aAB(0,e)},
aAB(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$FU=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dn(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$FU)
case 2:return A.f(null,w)}})
return A.h($async$FU,w)},
Vp(d){return this.bdc(d)},
bdc(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Vp=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dn(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Vp)
case 2:return A.f(null,w)}})
return A.h($async$Vp,w)},
Py(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$Py=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dn(r.getStats(),y.m),$async$Py)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a3n(new B.aTz(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Py,w)},
av(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$av=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.ds(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$av,w)},
Vv(d,e,f){return this.bdz(0,e,f)},
bdz(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$Vv=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.acc(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vv,w)}}
B.acc.prototype={
a01(d){return this.bue(d)},
bue(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a01=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ad(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$a01,w)},
FT(d){return this.aAs(d)},
aAs(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$FT=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a2(o).i("af<1,an<m,@>>")
n=A.bG(A.G(new A.af(o,new B.aTE(),n),!0,n.i("ay.E")))
o=n==null?A.bG([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dn(p.setParameters(r),y.X),$async$FT)
case 7:x=8
return A.b(A.ds(!0,y.y),$async$FT)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ad(l)
if(y.L.b(p)){q=p
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$FT,w)}}
B.bWc.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ad(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Td.prototype={
sav7(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DZ()
if(x!=null)x.style.objectFit=e},
ap8(){var x=this,w=x.DZ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.as2(u,x.z!=null,0,t))},
sA2(d,e){var x,w,v,u,t=this
if(e==null){x=t.DZ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qS(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a7(y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Pl(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a7(y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aQd()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DZ()
if(u!=null){u.srcObject=t.x
x=t.DZ()
x.toString
t.afo(x)}t.sl(0,t.a.bgS(t.z!=null))},
aQd(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DZ(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.DZ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eF()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jr(d){var x=0,w=A.i(y.H),v=this
var $async$jr=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.MW()
$.rj().vS("RTCVideoRenderer-"+v.Q,new B.aTK(v),!0)
return A.f(null,w)}})
return A.h($async$jr,w)},
afo(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Tf.prototype={
O(){return new B.Tg()}}
B.Tg.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a9(0,v.gb_Z())
x=v.a
w=x.c
w.as=x.e
w.sav7(0,x.d===D.uZ?"contain":"cover")},
b0_(){if(this.c!=null)this.p(new B.aTL())},
m(){if(this.c!=null)this.a6()},
aV(d){var x,w
this.b7(d)
A.db(A.cq(0,0,10,0),new B.aTN(this))
x=this.a
w=x.c
w.sav7(0,x.d===D.uZ?"contain":"cover")},
u(d){return new A.m2(new B.aTM(this),null)}}
B.a8g.prototype={
aHf(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aP()
x.a=new B.YH(d,x,new A.b8(new A.aw(w,y.c),y.u),e)
if(f.a.giJ())f.a=new B.UQ(g.i("@<0>").aR(g).i("UQ<1,2>")).hY(f.a)
w=A.hM(null,new B.aHJ(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
alk(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.av(0)}}
B.YH.prototype={
D(d,e){if(this.e)throw A.j(A.ae("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dP(d,e){if(this.e)throw A.j(A.ae("Cannot add event after closing."))
if(this.d)return
this.aST(d,e)},
h6(d){return this.dP(d,null)},
aST(d,e){var x=this
if(x.w){x.a.a.dP(d,e)
return}x.c.jR(d,e)
x.alm()
x.b.alk()
x.a.a.av(0).fP(new B.beI())},
av(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.alk()
x.c.cY(0,x.a.a.av(0))}return x.c.a},
alm(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.de(0)
return},
$ieg:1}
B.aeI.prototype={}
B.aeJ.prototype={}
B.z3.prototype={
agE(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.FN(d,e))
x.av(0)},
ade(d){var x
if((this.b.b&4)!==0)throw A.j(B.bWR())
x=A.bG(d)
x.toString
this.a.send(x)},
yb(d,e,f){return this.bg1(0,e,f)},
bg1(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$yb=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bWR())
u.av(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$yb,w)},
$ibWQ:1}
B.up.prototype={}
B.JW.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.JW&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fm.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fm&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h2(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FN.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.FN&&e.a===this.a&&e.b===this.b},
gE(d){return A.h2([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Kr.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.Kq.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.avl.prototype={
gkm(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aE()
v=w.w=new B.asb(w,x)}return v},
aH_(d){d.ix(0,new B.avp(this),new B.avq(this),y.a)}}
B.asb.prototype={
av(d){var x=this.b
x.e=x.d=null
return this.aCp(0)}}
B.age.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.xg.prototype={
K(){return"RTCSignalingState."+this.b}}
B.T9.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.xe.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.nn.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.acd.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.xf.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aTo.prototype={}
B.Rk.prototype={}
B.HH.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aOo.prototype={}
B.IH.prototype={}
B.Ta.prototype={}
B.bWb.prototype={}
B.acb.prototype={}
B.II.prototype={}
B.IG.prototype={}
B.aTA.prototype={}
B.Tb.prototype={}
B.aTF.prototype={}
B.Cr.prototype={}
B.Ve.prototype={}
B.Tc.prototype={}
B.Te.prototype={
as2(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Te(x,w,v)},
bgS(d){return this.as2(null,d,null,null)},
k(d){var x=this
return A.a_(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ao<~>()","~()","~(Js)","bq(IH)","bq(Tc)","bq(nn)","~(@)","oz(@)","IG(ar)","an<m,@>(II)","bq(bWQ)","~(up)"])
B.aZL.prototype={
$0(){return J.ce1(this.a.be())},
$S:1}
B.aZM.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ad(v)
if(y.i.b(u)){x=u
w=A.bc(v)
this.b.dP(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bRb.prototype={
$1(d){var x,w,v,u=$.aM().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a2.ff(A.Q(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:17}
B.bRa.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awQ.prototype={
$1(d){if(d==null)return null
return A.bH(J.o(d))},
$S:136}
B.bbp.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bbo())},
$S:0}
B.bbo.prototype={
$0(){},
$S:0}
B.bbb.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:126}
B.bbc.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bba(x))},
$S:0}
B.bba.prototype={
$0(){return this.a.go=!0},
$S:0}
B.bbd.prototype={
$0(){this.a.lY(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bbe.prototype={
$0(){},
$S:0}
B.bbf.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.bb9(x,w))},
$S:43}
B.bb9.prototype={
$0(){return this.a.CW=new A.aK(Date.now(),0,!1).eQ(this.b)},
$S:0}
B.bbg.prototype={
$1(d){},
$S:156}
B.bbh.prototype={
$1(d){this.a.x_()},
$S:43}
B.baP.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wT("annule",C.aC,!1)
x.lY(A.w("Pas de r\xe9ponse"))}},
$S:0}
B.baS.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.w("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.w("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.baT.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:126}
B.baU.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baR(x))},
$S:0}
B.baR.prototype={
$0(){return this.a.go=!0},
$S:0}
B.baV.prototype={
$0(){this.a.lY(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baW.prototype={
$0(){return this.a.z=!0},
$S:0}
B.baX.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.baQ(x,w))},
$S:43}
B.baQ.prototype={
$0(){return this.a.CW=new A.aK(Date.now(),0,!1).eQ(this.b)},
$S:0}
B.baY.prototype={
$1(d){},
$S:156}
B.baZ.prototype={
$1(d){this.a.x_()},
$S:43}
B.bbj.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.TS()},
$S:36}
B.bbk.prototype={
$1(d){this.a.lY(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.bbl.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a3E("offre",d)},
$S:1103}
B.bbm.prototype={
$1(d){this.a.lY(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.bb8.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bb5.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aK(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.bb6.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bb7.prototype={
$1(d){var x=this.a.c
if(x!=null)A.R(x,!1).c7()},
$S:7}
B.bbi.prototype={
$1(d){return A.z(y.N,y.z)},
$S:199}
B.baL.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.baJ.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.baK.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.baO.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baI.prototype={
$1(d){var x=null,w=A.k(A.w("Statistiques de l\u2019appel"),x,x,x,x,x,C.cU,x,x,x),v=this.a,u=A.e2(A.k(v,x,x,x,x,x,C.cU,x,x,x),x,C.q,x,x,x,C.z)
return A.cb(A.a([A.aT(!1,A.k(A.w("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.baG(d),x,x),A.aT(!1,A.k(A.w("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.baH(v,d),x,x)],y.p),D.qr,u,x,w)},
$S:6}
B.baG.prototype={
$0(){return A.R(this.a,!1).c7()},
$S:0}
B.baH.prototype={
$0(){var x,w,v=null
A.zf(new A.rB(this.a))
x=this.b
A.R(x,!1).c7()
w=A.w("Statistiques copi\xe9es.")
x.C(y.q).f.M(A.a5(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.baM.prototype={
$0(){},
$S:0}
B.baN.prototype={
$0(){},
$S:0}
B.bb0.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.GE()},
$S:0}
B.bb1.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.GH()},
$S:0}
B.bb2.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.Gm()},
$S:0}
B.bb3.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).Zw().bd(0,new B.bb_(x),y.H)},
$S:0}
B.bb_.prototype={
$1(d){return this.a.amI()},
$S:10}
B.bb4.prototype={
$1(d){return A.fF(!0,A.M(this.a,C.m,C.f,C.H),C.M,!0)},
$S:214}
B.bbn.prototype={
$2(d,e){if(!d)this.a.Jd()},
$S:245}
B.bEA.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c5g(A.ah(u,u,C.k,u,u,new A.au(u,u,A.d9(C.t.bK(t*(1-s)),3),u,u,u,C.bz),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.k,u,u,new A.au(u,u,A.d9(C.t,2),u,u,u,C.bz),u,w,u,u,u,u,u,w)
e.toString
return A.eL(C.V,A.a([s,w,e],y.p),C.i,C.bm,u)},
$S:1104}
B.bRB.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1105}
B.aYB.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Q(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYC.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aOr(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYD.prototype={
$1(d){var x
if(d===D.Ph){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYA.prototype={
$0(){var x=this.a
if(x.ay){x.CF()
x=x.ch
if(x!=null)x.$0()}},
$S:22}
B.aA3.prototype={
$1(d){return this.a.a5A()},
$S:19}
B.aA4.prototype={
$0(){var x=this.a
if(!x.e)x.Gx()},
$S:0}
B.bS3.prototype={
$1(d){return d.length!==0},
$S:12}
B.aOE.prototype={
$1(d){return this.a.push(B.bVC(d))},
$S:19}
B.aOF.prototype={
$1(d){return this.a.push(B.bVC(d))},
$S:19}
B.aOB.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aOC.prototype={
$1(d){},
$S:24}
B.aOD.prototype={
$1(d){},
$S:24}
B.aOq.prototype={
$0(){return!1},
$S:52}
B.aOr.prototype={
$0(){return!1},
$S:52}
B.aOs.prototype={
$1(d){J.fA(d,new B.aOp(this.a))},
$S:126}
B.aOp.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
B.aTr.prototype={
$1(d){},
$S:24}
B.aTs.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.IH(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aTt.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cwD(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bYQ())switch(w.cx.a){case 0:w.cy=D.Pm
break
case 1:w.cy=D.Pn
break
case 3:w.cy=D.Po
break
case 5:w.cy=D.Pk
break
case 6:w.cy=D.Pl
break
case 7:w.cy=D.uX
break
default:break}},
$S:31}
B.aTu.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cwE(w.iceGatheringState)},
$S:31}
B.aTv.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cyP(w.signalingState)},
$S:31}
B.aTw.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cym(w.connectionState)},
$S:31}
B.aTx.prototype={
$1(d){},
$S:31}
B.aTy.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bVC(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
v=J.cP(w,new B.aTq(v),y.h)
u.$1(new B.Tc(A.G(v,!0,v.$ti.i("ay.E")),x))}},
$S:24}
B.aTq.prototype={
$1(d){return new B.oz(d,this.a.as)},
$S:z+7}
B.aTz.prototype={
$2(d,e){var x,w,v=y.M.a(A.EL(d)),u=A.z(y.N,y.z)
for(x=v.gee(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Ve(d.type,u))},
$S:1106}
B.aTD.prototype={
$1(d){var x="id",w=y.f.a(A.EL(d)),v=J.dc(w)
if(v.am(w,x))v.j(w,x,C.e.v(A.iL(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.IG()},
$S:z+8}
B.aTC.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EL(d.rid),k=d.active,j=d.maxBitrate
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
p=A.Q(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c9R(p.h(0,"priority"))
l=k==null?D.uY:k
this.a.push(new B.II(q,r,s,u,t,v,w,x,j,l,B.c9R(p.h(0,"networkPriority"))))},
$S:19}
B.aTB.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bb(v)
u=d.parameters
u=u==null?s:A.EL(u)
t=y.z
t=A.Q(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.acb())},
$S:19}
B.aTE.prototype={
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
x=$.cdQ()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bSb.prototype={
$1(d){return J.jB(self.window.navigator.userAgent,A.bS(d,!1,!1))},
$S:12}
B.aTK.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].Z(0)
C.b.ae(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.afo(t)
v=y.bU.c
w.push(A.hz(t,"canplay",new B.aTG(x),!1,v))
w.push(A.hz(t,"resize",new B.aTH(x),!1,v))
w.push(A.hz(t,"error",new B.aTI(t),!1,v))
w.push(A.hz(t,"ended",new B.aTJ(),!1,v))
return t},
$S:152}
B.aTG.prototype={
$1(d){this.a.ap8()},
$S:19}
B.aTH.prototype={
$1(d){this.a.ap8()},
$S:19}
B.aTI.prototype={
$1(d){var x,w,v=this.a.error
A.pw("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.KA.h(0,A.al(v,"code"))
x.toString
w=!J.p(A.al(v,"message"),"")?A.al(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.ng(x,C.Kz.h(0,A.al(v,"code")),w,null))},
$S:17}
B.aTJ.prototype={
$1(d){},
$S:19}
B.aTL.prototype={
$0(){},
$S:0}
B.aTN.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTM.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIx("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.cv(A.ah(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1107}
B.aHJ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.i7(w.glb(w),new B.aHI(v),w.grC())},
$S:0}
B.aHI.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.alm()
x=x.b
x===$&&A.c()
x.av(0)},
$S:0}
B.beI.prototype={
$1(d){},
$S:18}
B.ayX.prototype={
$1(d){this.a.cY(0,this.b)},
$S:24}
B.ayY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hN(new B.Kr("Failed to connect WebSocket"))
else this.b.agE(1006,"error")},
$S:24}
B.ayZ.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cu("data")
if(typeof x==="string")w.b=new B.JW(A.bj(x))
else if(typeof x==="object"&&A.c2n(y.m.a(x),"ArrayBuffer"))w.b=new B.Fm(A.HR(y.R.a(x),0,null))
else throw A.j(A.ae("unexpected message type: "+J.aB(x).k(0)))
v.D(0,w.be())},
$S:17}
B.az_.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cY(0,this.b)
this.b.agE(d.code,d.reason)},
$S:24}
B.avp.prototype={
$1(d){var x=d.b,w=this.a
new A.cN(x,A.u(x).i("cN<1>")).df(new B.avm(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cN(x,A.u(x).i("cN<1>")).bpr(new B.avn(d),new B.avo(w,d))
w.f.de(0)},
$S:z+10}
B.avm.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JW
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.Fm
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.FN){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.av(0)}}},
$S:z+11}
B.avn.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.av(B.bWR())
s=A.bG(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ade(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ade(new Uint8Array(A.bx(u)))
break $label1$1}t=A.aY("Cannot send "+J.aB(d).k(0))
throw A.j(t)}}catch(r){if(!(A.ad(r) instanceof B.Kq))throw r}},
$S:14}
B.avo.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.yb(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ad(q) instanceof B.Kq))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.avq.prototype={
$1(d){var x,w=d instanceof A.VV?d:new B.age(J.o(d)),v=this.a
v.f.hN(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.h6(w)
v=v.a
v===$&&A.c()
v.av(0)},
$S:31};(function aliases(){var x=B.Gp.prototype
x.aCp=x.av
x=B.a3_.prototype
x.aGb=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Y1.prototype,"gap_","ap0",2)
w(v,"gamm","Jd",0)
w(v,"gamH","amI",1)
w(v,"gafH","QV",0)
w(v,"gafG","QU",0)
w(v,"gafE","QS",0)
w(v,"gafF","GE",0)
w(v,"gafI","QW",0)
w(v,"galv","b1f",1)
x(v=B.a5N.prototype,"gb5g","b5h",6)
w(v,"gb3C","a5A",1)
w(B.Td.prototype,"ge2","m",0)
w(B.Tg.prototype,"gb_Z","b0_",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Y,[B.Gp,B.awO,B.Js,B.a65,B.aYz,B.a5N,B.a9x,B.aTo,B.Rk,B.HH,B.aOo,B.Ta,B.Tb,B.aTF,B.aeJ,B.YH,B.aeI,B.z3,B.up,B.Kr,B.age,B.IH,B.bWb,B.acb,B.II,B.IG,B.aTA,B.Cr,B.Ve,B.Tc,B.Te])
v(B.UQ,A.fG)
w(A.zg,[B.aZL,B.bRa,B.bbp,B.bbo,B.bbc,B.bba,B.bbd,B.bbe,B.bb9,B.baP,B.baS,B.baU,B.baR,B.baV,B.baW,B.baQ,B.bb8,B.bb5,B.bb6,B.baL,B.baJ,B.baK,B.baO,B.baG,B.baH,B.baM,B.baN,B.bb0,B.bb1,B.bb2,B.bb3,B.aYA,B.aA4,B.aOq,B.aOr,B.aTL,B.aTN,B.aHJ,B.aHI,B.avo])
w(A.pO,[B.aZM,B.bRb,B.awQ,B.bbb,B.bbf,B.bbg,B.bbh,B.baT,B.baX,B.baY,B.baZ,B.bbj,B.bbk,B.bbl,B.bbm,B.bb7,B.bbi,B.baI,B.bb_,B.bb4,B.bRB,B.aYB,B.aYC,B.aYD,B.aA3,B.bS3,B.aOE,B.aOF,B.aOB,B.aOC,B.aOD,B.aOs,B.aTr,B.aTs,B.aTt,B.aTu,B.aTv,B.aTw,B.aTx,B.aTy,B.aTq,B.aTD,B.aTC,B.aTB,B.aTE,B.bSb,B.aTK,B.aTG,B.aTH,B.aTI,B.aTJ,B.beI,B.ayX,B.ayY,B.ayZ,B.az_,B.avp,B.avm,B.avn,B.avq])
w(A.P,[B.vM,B.LK,B.Tf])
w(A.T,[B.Y1,B.a3_,B.Tg])
w(A.Op,[B.bbn,B.bEA,B.aOp,B.aTz,B.aTM])
w(A.a1,[B.aif,B.X0,B.y6])
v(B.an0,B.a3_)
v(B.aTp,B.aTo)
v(B.oz,B.Rk)
v(B.aa4,B.HH)
v(B.Rj,B.aOo)
v(B.aca,B.Ta)
v(B.acc,B.Tb)
v(B.bWc,B.aTF)
v(B.Td,A.dy)
w(B.aeJ,[B.a8g,B.avl])
w(B.up,[B.JW,B.Fm,B.FN])
v(B.Kq,B.Kr)
v(B.asb,B.Gp)
w(A.ajS,[B.xg,B.T9,B.xe,B.nn,B.acd,B.xf])
x(B.a3_,A.eK)})()
A.arO(b.typeUniverse,JSON.parse('{"Gp":{"eg":["1"]},"UQ":{"fG":["1","2"],"fG.S":"1","fG.T":"2"},"LK":{"P":[],"l":[]},"vM":{"P":[],"l":[]},"Y1":{"T":["vM"]},"aif":{"a1":[],"l":[]},"X0":{"a1":[],"l":[]},"y6":{"a1":[],"l":[]},"an0":{"T":["LK"]},"oz":{"Rk":[]},"aa4":{"HH":[]},"aca":{"Ta":[]},"acc":{"Tb":[]},"Td":{"dy":["Te"],"aR":[]},"Tf":{"P":[],"l":[]},"Tg":{"T":["Tf"]},"YH":{"eg":["1"]},"z3":{"bWQ":[]},"JW":{"up":[]},"Fm":{"up":[]},"FN":{"up":[]},"Kr":{"bB":[]},"Kq":{"bB":[]},"asb":{"eg":["@"]},"age":{"bB":[]}}'))
A.c6z(b.typeUniverse,JSON.parse('{"Gp":1,"YH":1,"aeJ":1}'))
var y=(function rtii(){var x=A.as
return{b:x("z3"),L:x("bB"),_:x("ao<@>"),x:x("ao<~>"),T:x("C<an<m,J>>"),t:x("C<an<m,@>>"),Q:x("C<HH>"),B:x("C<acb>"),O:x("C<II>"),o:x("C<Ve>"),d:x("C<jp<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<Y?>"),m:x("ar"),M:x("R0<Y?,Y?>"),l:x("E<ar>"),F:x("E<an<m,@>>"),J:x("E<Ve>"),j:x("E<@>"),I:x("E<v>"),P:x("an<m,@>"),f:x("an<@,@>"),E:x("Rk"),G:x("HH"),h:x("oz"),R:x("qf"),a:x("bq"),K:x("Y"),W:x("IG"),Y:x("Ta"),e:x("Tb"),v:x("Cr"),Z:x("aeI<Y?>"),N:x("m"),i:x("qR"),k:x("fz"),D:x("up"),U:x("ai<m>"),g:x("cW<Js>"),n:x("cW<~>"),V:x("b8<z3>"),u:x("b8<@>"),w:x("b8<~>"),bU:x("Y8<ar>"),C:x("pj<ar>"),cF:x("aw<z3>"),c:x("aw<@>"),d4:x("aw<~>"),q:x("Em"),y:x("J"),z:x("@"),S:x("v"),A:x("ar?"),cO:x("an<m,@>?"),X:x("Y?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qr=new A.N(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a2O=new B.a65(C.bS)
D.a6V=new A.W(8,20,8,20)
D.a7f=new A.ek(1,C.b_,C.vL,null)
D.BO=new A.a4(57639,"MaterialIcons",null,!1)
D.a8V=new A.a4(58337,"MaterialIcons",null,!1)
D.a8W=new A.a4(58341,"MaterialIcons",null,!1)
D.a92=new A.a4(58721,"MaterialIcons",null,!0)
D.a96=new A.a4(58888,"MaterialIcons",null,!1)
D.a99=new A.a4(59048,"MaterialIcons",null,!1)
D.a9a=new A.a4(59049,"MaterialIcons",null,!1)
D.abL=new A.aa(C.n6,null,C.h,null,null)
D.abK=new A.aa(C.n6,28,C.h,null,null)
D.a9d=new A.a4(61044,"MaterialIcons",null,!1)
D.abT=new A.aa(D.a9d,null,C.h,null,null)
D.C2=new A.a4(58923,"MaterialIcons",null,!1)
D.abW=new A.aa(D.C2,null,C.h,null,null)
D.abV=new A.aa(D.C2,20,C.h,null,null)
D.an0=A.a(x([1,2,4,8,16]),A.as("C<v>"))
D.F5=A.a(x([]),y.Q)
D.KP=new A.fv("FlutterWebRTC.Method",C.b6,null)
D.aE2=new B.nn(0,"RTCIceConnectionStateNew")
D.aE3=new B.nn(1,"RTCIceConnectionStateChecking")
D.aE4=new B.nn(2,"RTCIceConnectionStateCompleted")
D.aE5=new B.nn(3,"RTCIceConnectionStateConnected")
D.aE6=new B.nn(4,"RTCIceConnectionStateCount")
D.Ph=new B.nn(5,"RTCIceConnectionStateFailed")
D.aE7=new B.nn(6,"RTCIceConnectionStateDisconnected")
D.Pi=new B.nn(7,"RTCIceConnectionStateClosed")
D.Pj=new B.T9(0,"RTCIceGatheringStateNew")
D.aE8=new B.T9(1,"RTCIceGatheringStateGathering")
D.aE9=new B.T9(2,"RTCIceGatheringStateComplete")
D.uX=new B.xe(0,"RTCPeerConnectionStateClosed")
D.Pk=new B.xe(1,"RTCPeerConnectionStateFailed")
D.Pl=new B.xe(2,"RTCPeerConnectionStateDisconnected")
D.Pm=new B.xe(3,"RTCPeerConnectionStateNew")
D.Pn=new B.xe(4,"RTCPeerConnectionStateConnecting")
D.Po=new B.xe(5,"RTCPeerConnectionStateConnected")
D.Pp=new B.xf(0,"veryLow")
D.uY=new B.xf(1,"low")
D.Pq=new B.xf(2,"medium")
D.Pr=new B.xf(3,"high")
D.aEa=new B.xg(0,"RTCSignalingStateStable")
D.aEb=new B.xg(1,"RTCSignalingStateHaveLocalOffer")
D.aEc=new B.xg(2,"RTCSignalingStateHaveRemoteOffer")
D.aEd=new B.xg(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aEe=new B.xg(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Ps=new B.xg(5,"RTCSignalingStateClosed")
D.aEf=new B.Te(0,0,0)
D.uZ=new B.acd(0,"RTCVideoViewObjectFitContain")
D.Pt=new B.acd(1,"RTCVideoViewObjectFitCover")
D.wl=new A.B(!0,C.aA,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aO3=new A.B(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bXK=null
$.c5J=!1
$.c3S=1
$.czb=A.Q(["very-low",D.Pp,"low",D.uY,"medium",D.Pq,"high",D.Pr],y.N,A.as("xf"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cCQ","auJ",()=>new B.aTp())
x($,"cAU","bYQ",()=>C.c.q(A.al(A.al(A.al(A.bYw(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cHG","cdQ",()=>A.Q([D.Pp,"very-low",D.uY,"low",D.Pq,"medium",D.Pr,"high"],A.as("xf"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"2Qo9V/5kV8QlOiKqv+iCe/2wE9w=");