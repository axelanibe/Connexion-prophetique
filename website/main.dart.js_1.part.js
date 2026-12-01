((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FT:function FT(){},TZ:function TZ(d){this.$ti=d},aXF:function aXF(d){this.a=d},aXG:function aXG(d,e){this.a=d
this.b=e},
c49(d){var x
B.bMq()
if(d.length===0)return
x=A.bG(new B.bN2(d))
self.window.addEventListener("beforeunload",x)
$.bTx=new B.bN1(x)},
bMq(){var x=$.bTx
if(x!=null)x.$0()
$.bTx=null},
bN2:function bN2(d){this.a=d},
bN1:function bN1(d){this.a=d},
avQ(d){var x,w,v=new B.avR(),u=J.W(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.aw(u.h(d,"appele_id"))
A.aw(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avP(t,x,w)},
bSa(d){var x,w,v,u=J.W(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mr(t,y.N,y.z):C.aD
if(u.h(d,"cree_le")!=null)A.bY(J.p(u.h(d,"cree_le")))
return new B.IJ(s,x,w,v)},
cbN(d){var x,w,v,u,t,s,r=J.W(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2j
x=A.a([],y.t)
for(r=J.aa(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mr(s,u,t))}return new B.a5d(x)},
c4Z(d){var x=J.W(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nH(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ank(w,v)},
cq1(d){var x,w,v=J.W(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ann(u,A.jo(w)?w:null,v)},
avP:function avP(d,e,f){this.a=d
this.c=e
this.w=f},
avR:function avR(){},
IJ:function IJ(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5d:function a5d(d){this.a=d},
atm(d){return B.cqU(d)},
cqU(d){var x=0,w=A.i(y.y),v
var $async$atm=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$atm,w)},
bXN(d,e,f,g,h,i,j,k,l,m){return new B.vz(f,m,h,l,i,d,j,k,e,g,null)},
c1o(d,e,f,g,h,i,j,k,l,m,n){return new B.ahi(e,g,f,d,n,k,j,i,h,l,m,null)},
c3b(d,e){var x=null
return new A.N(C.mZ,A.j(d.toUpperCase(),x,2,C.T,x,x,A.bc(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.L,x,x,!0,x,1.2,x,x,x,x,x,x),C.aa,x,x),x)},
vz:function vz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xc:function Xc(d,e){var _=this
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
b8H:function b8H(d){this.a=d},
b8G:function b8G(){},
b8t:function b8t(d){this.a=d},
b8u:function b8u(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8v:function b8v(d){this.a=d},
b8w:function b8w(){},
b8x:function b8x(d){this.a=d},
b8r:function b8r(d,e){this.a=d
this.b=e},
b8y:function b8y(){},
b8z:function b8z(d){this.a=d},
b86:function b86(d){this.a=d},
b89:function b89(d){this.a=d},
b8a:function b8a(d){this.a=d},
b8b:function b8b(d){this.a=d},
b88:function b88(d){this.a=d},
b8c:function b8c(d){this.a=d},
b8d:function b8d(d){this.a=d},
b8e:function b8e(d){this.a=d},
b87:function b87(d,e){this.a=d
this.b=e},
b8f:function b8f(){},
b8g:function b8g(d){this.a=d},
b8B:function b8B(d){this.a=d},
b8C:function b8C(d){this.a=d},
b8D:function b8D(d){this.a=d},
b8E:function b8E(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8n:function b8n(d,e){this.a=d
this.b=e},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8A:function b8A(){},
b82:function b82(d,e){this.a=d
this.b=e},
b80:function b80(d,e){this.a=d
this.b=e},
b81:function b81(d,e){this.a=d
this.b=e},
b85:function b85(d){this.a=d},
b8_:function b8_(d){this.a=d},
b7Y:function b7Y(d){this.a=d},
b7Z:function b7Z(d,e){this.a=d
this.b=e},
b83:function b83(){},
b84:function b84(){},
b8i:function b8i(d){this.a=d},
b8j:function b8j(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8h:function b8h(d){this.a=d},
b8m:function b8m(d){this.a=d},
b8F:function b8F(d){this.a=d},
ahi:function ahi(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
W8:function W8(d,e){this.c=d
this.a=e},
xU:function xU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
KX:function KX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
am6:function am6(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAc:function bAc(d,e){this.a=d
this.b=e},
a2d:function a2d(){},
ctE(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.aa(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gI(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.c1(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,"bytesSent"))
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
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4i(d){var x=new B.bNs(),w=J.W(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNs:function bNs(){},
aWx:function aWx(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWz:function aWz(d){this.a=d},
aWA:function aWA(d){this.a=d},
aWB:function aWB(d){this.a=d},
aWy:function aWy(d){this.a=d},
a4U:function a4U(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
az1:function az1(d){this.a=d},
az2:function az2(d){this.a=d},
c4y(d){var x=y.U,w=A.H(new A.aj(A.a(d.split(" "),y.s),new B.bNU(),x),!0,x.i("t.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bNU:function bNU(){},
a8B:function a8B(){this.a=null},
aRr:function aRr(){},
or:function or(d,e){this.e=d
this.b=e},
aMQ:function aMQ(d){this.a=d},
aMR:function aMR(d){this.a=d},
bRq(d){var x=new B.a99(d)
x.aFf(d)
return x},
a99:function a99(d){this.d=d
this.c=null},
aMN:function aMN(d){this.a=d},
aMO:function aMO(d){this.a=d},
aMP:function aMP(d){this.a=d},
Qe:function Qe(){},
aMC:function aMC(){},
aMD:function aMD(){},
aME:function aME(d){this.a=d},
aMB:function aMB(d){this.a=d},
ch3(d,e){var x=y.N
x=new B.ab9(d,e,A.C(x,y.E),A.C(x,y.z))
x.aFp(d,e)
return x},
ab9:function ab9(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRt:function aRt(d){this.a=d},
aRu:function aRu(d){this.a=d},
aRv:function aRv(d){this.a=d},
aRw:function aRw(d){this.a=d},
aRx:function aRx(d){this.a=d},
aRy:function aRy(d){this.a=d},
aRz:function aRz(d){this.a=d},
aRA:function aRA(d){this.a=d},
aRs:function aRs(d){this.a=d},
aRB:function aRB(d){this.a=d},
ch6(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>"))
x=J.dx(x,new B.aRF(),y.W)
return A.H(x,!0,x.$ti.i("aB.E"))},
ch5(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRE(w))
return w},
ch4(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRD(w))
return w},
aRF:function aRF(){},
aRE:function aRE(d){this.a=d},
aRD:function aRD(d){this.a=d},
abb:function abb(d){this.a=d},
aRG:function aRG(){},
bS0:function bS0(d){this.a=d},
cs7(){return C.b.lM(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bO1())!==-1},
bO1:function bO1(){},
c_o(){var x=A.a([],y.d),w=$.c_p
$.c_p=w+1
return new B.Sn(w,x,D.aCy,$.ad())},
Sn:function Sn(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRM:function aRM(d){this.a=d},
aRI:function aRI(d){this.a=d},
aRJ:function aRJ(d){this.a=d},
aRK:function aRK(d){this.a=d},
aRL:function aRL(){},
bS1(d,e,f){return new B.Sp(d,f,e,null)},
Sp:function Sp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Sq:function Sq(){this.c=this.a=null},
aRN:function aRN(){},
aRP:function aRP(d){this.a=d},
aRO:function aRO(d){this.a=d},
bYp(d,e,f,g){var x,w={}
w.a=d
x=new B.a7i(g.i("a7i<0>"))
x.aEY(e,f,w,g)
return x},
a7i:function a7i(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aG4:function aG4(d,e){this.a=d
this.b=e},
aG3:function aG3(d){this.a=d},
XS:function XS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbQ:function bbQ(){},
adG:function adG(d){this.b=this.a=$
this.$ti=d},
adH:function adH(){},
bQ8(d,e){return B.caR(d,e)},
caR(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bQ8=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Xt("ws")&&!d.Xt("wss"))throw A.k(A.fs(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yV(r,A.iu(null,null,null,!1,y.D))
u=new A.ax($.aC,y.cF)
p=new A.b7(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hz(new B.JD("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pa(r,"open",!1,y.C).gT(0).bh(0,new B.axY(p,q),y.H)
t=y.C
s=y.H
new A.pa(r,"error",!1,t).gT(0).bh(0,new B.axZ(p,q),s)
A.ho(r,"message",new B.ay_(q),!1,y.m)
new A.pa(r,"close",!1,t).gT(0).bh(0,new B.ay0(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bQ8,w)},
yV:function yV(d,e){this.a=d
this.b=e},
axY:function axY(d,e){this.a=d
this.b=e},
axZ:function axZ(d,e){this.a=d
this.b=e},
ay_:function ay_(d){this.a=d},
ay0:function ay0(d,e){this.a=d
this.b=e},
bSE(){return new B.JC("Connection Closed")},
u7:function u7(){},
J8:function J8(d){this.a=d},
EV:function EV(d){this.a=d},
Fj:function Fj(d,e){this.a=d
this.b=e},
JD:function JD(d){this.a=d},
JC:function JC(d){this.a=d},
caf(d){var x=null,w=$.aC,v=new B.adG(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.bYp(new A.cX(s,A.v(s).i("cX<1>")),new A.Lq(t),!0,u)
v.b=B.bYp(new A.cX(t,A.v(t).i("cX<1>")),new A.Lq(s),!1,u)
v=new B.auv(new A.b7(new A.ax(w,y.d4),y.w),v)
v.aEI(d)
return v},
auv:function auv(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auz:function auz(d){this.a=d},
auw:function auw(d){this.a=d},
aux:function aux(d){this.a=d},
auy:function auy(d,e){this.a=d
this.b=e},
auA:function auA(d){this.a=d},
ari:function ari(d,e){this.b=d
this.a=e},
afd:function afd(d){this.a=d},
crJ(d){switch(d){case"new":return D.aCl
case"checking":return D.aCm
case"connected":return D.aCo
case"completed":return D.aCn
case"failed":return D.P8
case"disconnected":return D.aCq
case"closed":return D.P9
case"count":return D.aCp}return D.P9},
crK(d){switch(d){case"new":return D.Pa
case"gathering":return D.aCr
case"complete":return D.aCs}return D.Pa},
ctT(d){switch(d){case"stable":return D.aCt
case"have-local-offer":return D.aCu
case"have-local-pranswer":return D.aCw
case"have-remote-offer":return D.aCv
case"have-remote-pranswer":return D.aCx
case"closed":return D.Pj}return D.Pj},
cts(d){switch(d){case"new":return D.Pd
case"connecting":return D.Pe
case"connected":return D.Pf
case"closed":return D.v7
case"disconnected":return D.Pc
case"failed":return D.Pb}return D.v7},
c5m(d){if(d==null)return null
return $.cug.h(0,d)},
x_:function x_(d,e){this.a=d
this.b=e},
Sj:function Sj(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
nb:function nb(d,e){this.a=d
this.b=e},
abc:function abc(d,e){this.a=d
this.b=e},
wZ:function wZ(d,e){this.a=d
this.b=e},
aRq:function aRq(){},
Qf:function Qf(){},
H6:function H6(){},
aMA:function aMA(){},
I0:function I0(d,e,f){this.a=d
this.b=e
this.c=f},
Sk:function Sk(){},
bS_:function bS_(){},
aba:function aba(){},
I1:function I1(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I_:function I_(){},
aRC:function aRC(d){this.d=d},
Sl:function Sl(){},
aRH:function aRH(){},
BZ:function BZ(d,e){this.a=d
this.b=e},
Un:function Un(d,e){this.b=d
this.d=e},
Sm:function Sm(d,e){this.b=d
this.c=e},
So:function So(d,e,f){this.a=d
this.b=e
this.c=f},
bTQ(){var x=0,w=A.i(y.H),v
var $async$bTQ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bTQ,w)},
bR3(d){var x=0,w=A.i(y.y)
var $async$bR3=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.k("The is not a video track => "+d.j(0))
throw A.k("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bR3,w)},
a9t(d){var x=0,w=A.i(y.H),v
var $async$a9t=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b16("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$a9t)
case 2:return A.f(null,w)}})
return A.h($async$a9t,w)},
aOC(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aOC=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mr(y.f.a(A.Ei(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.b(e.U7(0,u),$async$aOC)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aOC,w)},
b16(d,e,f,g){return B.ckv(d,e,f,g,f.i("0?"))},
ckv(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b16=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b15(),$async$b16)
case 3:v=D.KH.ca(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b16,w)},
b15(){var x=0,w=A.i(y.H),v,u
var $async$b15=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c1d?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.KH.ca("initialize",A.V(["options",A.C(v,u)],v,u),!1,y.H),$async$b15)
case 4:$.c1d=!0
case 3:return A.f(null,w)}})
return A.h($async$b15,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FT.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$ieb:1}
B.TZ.prototype={
kn(d){var x=A.ct("subscription"),w=A.iu(new B.aXF(x),null,null,!0,this.$ti.y[1])
x.b=d.hV(new B.aXG(this,w),w.gpL(w),w.grg())
return new A.cX(w,A.v(w).i("cX<1>"))}}
B.avP.prototype={}
B.IJ.prototype={}
B.a5d.prototype={}
B.vz.prototype={
P(){return new B.Xc(A.b2(y.N),C.S)}}
B.Xc.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWx(B.c_o(),B.c_o())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4U(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.b8H(o)
o.fx=!0
u=new B.a8B()
o.fr!==$&&A.aN()
o.fr=u
t=w.x
if(t!=null){s=$.js()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.js()
s=o.r
r=w.e
p=w.d
t.bfY(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Pn()
return}if(x.f)u.rU("assets/audio/tonalite-appel.wav")
o.qQ()},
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
if(x.fx)w.h1()
w=$.js()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMq()
w=x.d
w===$&&A.c()
w.h1()
w=x.e
w===$&&A.c()
w.KD()}x.a5()},
Pn(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Pn=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aR()
s.w=o.gMc()
o=$.js()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aS(o,0,!1).eI(n)}B.c49(s.r)
u=4
s.a.toString
o=$.aR()
x=7
return A.b(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Pn)
case 7:r=e
for(o=J.aa(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSa(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lB(A.m("Appel termin\xe9"))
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
n.f=new B.b8t(s)
n.r=new B.b8u(s)
n.w=new B.b8v(s)
s.z=!0
if(o)s.p(new B.b8w())
s.db=A.jQ(C.cx,new B.b8x(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.c8(n,A.v(n).i("c8<1>")).dd(s.gan2())
o=o.w
s.dy=new A.c8(o,A.v(o).i("c8<1>")).dd(new B.b8y())
s.cx=A.jQ(C.eL,new B.b8z(s))
s.wA()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Pn,w)},
aMa(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d5(C.dT,new B.b86(this))},
qQ(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qQ=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qQ)
case 10:r=a0
j=s.r=B.avQ(r).a
x=8
break
case 9:i=$.aR()
x=11
return A.b(i.CS(j.c),$async$qQ)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.js()
i.bfI(j)
B.c49(s.r)
if(s.a.f)i.Vs()
q=B.avQ(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lB(A.m("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aR()
s.w=j.gMc()
f="ice"
s.a.toString
j=$.aR()
p=j.Wi()
o=s.Hn()
x=12
return A.b(p,$async$qQ)
case 12:n=a0
m=B.cbN(n)
x=15
return A.b(o,$async$qQ)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b89(s))
x=16
return A.b(A.iL(C.ko,null,y.z),$async$qQ)
case 16:if(s.c==null){x=1
break}s.lB(null)
x=1
break
case 14:s.aMa()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vs(A.V(["iceServers",m.a],y.N,y.z),h),$async$qQ)
case 17:j.f=new B.b8a(s)
j.r=new B.b8b(s)
j.w=new B.b8c(s)
if(s.c==null){x=1
break}s.p(new B.b8d(s))
i.bms()
s.db=A.jQ(C.cx,new B.b8e(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.c8(i,A.v(i).i("c8<1>")).dd(s.gan2())
i=j.w
s.dy=new A.c8(i,A.v(i).i("c8<1>")).dd(new B.b8f())
s.a.toString
i=$.aR()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aR()
j.UX(C.c.t9("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jQ(C.eL,new B.b8g(s))
s.wA()
u=2
x=6
break
case 4:u=3
e=t
k=A.ah(e)
if(s.c==null){x=1
break}A.pm().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(f)+" : "+A.ay4(A.u(k)))
j=s.c
j.toString
i=k instanceof A.eO?k.a:s.aWM(f)
j.C(y.q).f.N(A.a8(null,null,null,null,null,C.j,null,A.j(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lB(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qQ,w)},
aWM(d){if(d==="ice")return A.m("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.m("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.m("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hn(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Hn=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a0N(),$async$Hn)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.DH(s.a.d==="video"||s.at),$async$Hn)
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
return A.h($async$Hn,w)},
a0N(){var x=0,w=A.i(y.y),v,u=this
var $async$a0N=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.atm(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a0N,w)},
wA(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wA=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aR()
x=7
return A.b(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$wA)
case 7:r=e
for(p=J.aa(r);p.u();){q=p.gI(p)
s.an3(B.bSa(q))}u=2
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
return A.h($async$wA,w)},
an3(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Id(d)
break
case"reponse":if(!t.a.f)return
v=B.c4Z(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.U6(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8B(t),y.a).he(new B.b8C(t))
break
case"candidat_ice":u=B.cq1(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.U_(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Cl().bh(0,new B.b8D(t),y.a).he(new B.b8E(t))
break
case"refuse":t.lB(A.m("Appel refus\xe9"))
break
case"annule":t.lB(A.m("Appel annul\xe9"))
break
case"termine":t.lB(A.m("Appel termin\xe9"))
break}},
Id(d){return this.b35(d)},
b35(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Id=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c4Z(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rh(),$async$Id)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8q(s))
$.js().asV("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Cm(A.V(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Id)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sl()
s.a1Q("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lB(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Id,w)},
Sl(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Sl=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.c()
t.dZ()
u.p(new B.b8n(u,!1))
t=$.js()
t.boB()
s=u.Q
t.a8O(u.as,s)
B.bTQ()
case 1:return A.f(v,w)}})
return A.h($async$Sl,w)},
wu(d,e,f){return this.aNL(d,e,f)},
a1Q(d,e){return this.wu(d,e,!0)},
aNL(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wu=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aR()
x=6
return A.b(s.aqX(t.r,e,d),$async$wu)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lB(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wu,w)},
I2(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I2=A.d(function(d,e){if(d===1){t=e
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
q=$.aR()
x=9
return A.b(q.L1(r,"termine"),$async$I2)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMq()
$.js().Nn()
r=s.c
if(r!=null)A.Z(r,!1).bZ()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$I2,w)},
akK(){var x=this
if(!x.x||x.y)return
$.js().bq3()
x.p(new B.b8o(x))
$.aM.aQ$.push(new B.b8p(x))},
lB(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.c()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aR()
w.L1(x,"termine").he(new B.b8A())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.a8(u,u,u,u,u,C.j,u,A.j(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMq()
$.js().Nn()
x=v.c
if(x!=null)A.Z(x,!1).bZ()},
Pv(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pv=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_S(u),$async$Pv)
case 2:if(v.c!=null)v.p(new B.b82(v,u))
$.js().a8O(v.as,u)
return A.f(null,w)}})
return A.h($async$Pv,w)},
Pu(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pu=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Po(!v.as),$async$Pu)
case 2:u=$.js()
t=v.Q
u.a8O(v.as,t)
return A.f(null,w)}})
return A.h($async$Pu,w)},
Po(d){return this.aGW(d)},
aGW(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Po=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.ER(d),$async$Po)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ah(o)
A.pm().$1("Appel : haut-parleur impossible : "+A.ay4(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b80(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Po,w)},
Ps(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Ps=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_O(u),$async$Ps)
case 2:if(v.c!=null)v.p(new B.b81(v,u))
$.js().bmD(u)
return A.f(null,w)}})
return A.h($async$Ps,w)},
FC(){var x=0,w=A.i(y.H),v=this,u
var $async$FC=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.Ud(),$async$FC)
case 2:return A.f(null,w)}})
return A.h($async$FC,w)},
amk(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.js()
if(w.x){u=A.m(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bU(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bU(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.m("\xc7a sonne\u2026"):A.m(v)
return A.m("Connexion\u2026")},
Pw(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Pw=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.m("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.a8(null,null,null,null,null,C.j,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Je(),$async$Pw)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.m("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.a8(null,null,null,null,null,C.j,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b85(u))
$.js().asV("video")
u.a1Q("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Pw,w)},
Fl(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Fl=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.OT(),$async$Fl)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.m("Statistiques indisponibles pour cet appel."):B.c4i(s)
t=u.c
t.toString
x=4
return A.b(A.ck(null,null,!0,null,new B.b8_(r),t,null,!0,y.H),$async$Fl)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Fl,w)},
FF(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$FF=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BP(),$async$FF)
case 5:if(u.c!=null)u.p(new B.b83())
x=1
break
case 4:x=6
return A.b(t.yH(),$async$FF)
case 6:if(!e){t=u.c
if(t!=null){s=A.m("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.a8(null,null,null,null,null,C.j,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b84())
case 1:return A.f(v,w)}})
return A.h($async$FF,w)},
aZq(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.bb(!1,u,u,u,!0,u,u,!0,!1,D.abk,u,new B.b8i(v),!1,u,u,u,u,u,A.j(A.m("Basculer"),u,u,u,u,u,C.cU,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bI(x?D.a8u:D.a8q,C.h,u,u)
t.push(A.bb(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8j(v),!1,u,u,u,u,u,A.j(x?A.m("Arr\xeater le partage"):A.m("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(v.x){t.push(A.bb(!1,u,u,u,!0,u,u,!0,!1,D.abh,u,new B.b8k(v),!1,u,u,u,u,u,A.j(A.m("Statistiques"),u,u,u,u,u,C.cU,u,u,u),u,u))
t.push(A.bb(!1,u,u,u,!0,u,u,!0,!1,D.ab4,u,new B.b8l(v),!1,u,u,u,u,u,A.j(A.m("R\xe9duire"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e9(D.qC,new B.b8m(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e8(p,B.bS1(o.e,!1,D.Pk),C.r,!1,p,q.gadM(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aL)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.ce(A.L(A.a([new B.KX(x,v,u,56,p),C.R,B.c3b(x,22),C.q,A.j(q.amk(),p,p,p,p,p,D.wt,p,p,p)],y.p),C.m,C.f,C.C),p,p)}o=A.a([A.aaA(0,x),A.fL(p,A.rp(A.Q(12),B.bS1(o.d,!0,D.Pk),C.aV),160,p,p,16,16,110),A.fL(p,new A.at(36,36,A.aW(!1,D.abj,C.i,p,C.n,p,p,p,p,q.gadM(),p,A.cN(C.a1X,p,p,p,p,C.K,C.cX,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fL(p,new B.W8(q.gakJ(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fL(24,B.c1o(q.ay,!0,v,x,q.gadP(),q.gadL(),q.gadN(),q.gadO(),q.gajz(),q.gakp(),!0),p,p,0,0,p,p))
o=A.eB(C.bp,o,C.j,C.bf,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fL(p,A.th(B.bS1(o.e,!1,D.v9),0),1,p,0,p,0,1))
if(q.x)v.push(A.fL(p,new B.W8(q.gakJ(),p),p,p,16,p,16,p))
o=B.c3b(q.a.e,24)
u=A.j(q.amk(),p,p,p,p,p,D.wt,C.aa,p,p)
t=q.a
s=t.e
t=t.r
t=A.al(A.ce(new B.KX(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.L(A.a([C.R,o,C.q,new A.N(C.mZ,u,p),t,B.c1o(q.ay,!1,r,s,q.gadP(),q.gadL(),q.gadN(),q.gadO(),q.gajz(),q.gakp(),q.x),C.R],x),C.m,C.f,C.k))
v=A.eB(C.bp,v,C.j,C.bf,p)
o=v}return A.aQG(w,A.dN(p,C.l,A.f8(!0,o,C.K,!0),p,p,p),new B.b8F(q),y.K)}}
B.ahi.prototype={
t(d){var x,w,v=this,u=null,t=A.Q(28),s=A.al(new B.xU(C.rY,v.e,A.m("Haut-parleur"),v.x,u,u),1),r=v.f?D.a8y:D.a8z,q=A.m("Appel vid\xe9o")
r=A.al(new B.xU(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a8j:D.a8i
w=y.p
q=A.ac(A.a([s,r,A.al(new B.xU(x,q,A.m("Muet"),v.w,u,u),1)],w),C.m,C.f,C.k,u)
x=A.m("Plus")
return A.a_(u,A.L(A.a([q,C.R,A.ac(A.a([A.al(new B.xU(C.C_,!1,x,v.r?v.Q:u,u,u),1),A.al(new B.xU(D.BU,!1,A.m("Terminer"),v.as,C.eH,u),1),D.a6G],w),C.m,C.f,C.k,u)],w),C.m,C.f,C.C),C.i,u,u,new A.a7(D.qC,u,u,t,u,u,C.u),u,u,u,C.B6,D.a6i,u,u,u)}}
B.W8.prototype={
t(d){var x=null
return A.L(A.a([new A.at(48,48,A.aW(!1,D.ab3,C.i,x,C.n,x,x,x,x,this.c,x,A.cN(C.mv,x,x,x,x,C.K,C.cX,x)),x),C.a4,A.j(A.m("R\xe9duire"),x,x,x,x,x,C.Ri,x,x,x)],y.p),C.m,C.f,C.C)}}
B.xU.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mv
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cN(s,t,t,t,t,C.K,C.cX,t)
return A.th(A.L(A.a([new A.at(72,72,A.aW(!1,A.bI(u.c,x,t,30),C.i,t,C.n,t,t,t,t,r,t,v),t),C.q,A.j(u.e,t,t,t,t,t,D.aMr,C.aa,t,t)],y.p),C.m,C.f,C.C),w)}}
B.KX.prototype={
P(){return new B.am6(null,null)}}
B.am6.prototype={
U(){var x,w=this
w.Z()
x=A.cb(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.N6(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cx(0,0,x?1100:2400,0)
w.N6(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aDX()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mB(v,x,v,t):A.mB(C.w,v,A.j(B.c4y(u.c),v,v,v,v,v,A.bc(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.L,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.at(r,r,A.hM(q,new B.bAc(w,s),u),v)}}
B.a2d.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bG(){this.cB()
this.ct()
this.eB()}}
B.aWx.prototype={
DH(d){return this.boi(d)},
boi(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$DH=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jb(0),$async$DH)
case 3:$.atT()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.V(["facingMode","user","width",A.V(["ideal",640],s,q),"height",A.V(["ideal",480],s,q),"frameRate",A.V(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Qe().ze(0,A.V(["audio",r,"video",q],s,y.z)),$async$DH)
case 4:p=f
u.b=p
t.szr(0,p)
case 1:return A.f(v,w)}})
return A.h($async$DH,w)},
vs(d,e){return this.bp5(d,e)},
bp5(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vs=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jb(0),$async$vs)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.DH(e),$async$vs)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atT().a6H(d,A.C(y.N,y.z)),$async$vs)
case 6:t=v.a=g
s=u.EF(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.TX(0,p,u),$async$vs)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.b(v.AW(),$async$vs)
case 11:t.e=new B.aWz(v)
t.Q=new B.aWA(v)
t.d=new B.aWB(v)
return A.f(null,w)}})
return A.h($async$vs,w)},
aM1(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szr(0,d)
u.Fw()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szr(0,d)
v=u.r
if(v!=null)v.$0()}}},
Fw(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Fw=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.O1(0)
if(m==null)m=C.a_
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aOC(n,s),$async$Fw)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ah(l)
A.pm().$1("Appel : volume distant impossible : "+A.ay4(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Fw,w)},
AW(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AW=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.ch6(o)
m=B.ch5(o)
B.ch4(o)
r=new B.aRC(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.EV(r),$async$AW)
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
Cl(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cl=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.V7(0),$async$Cl)
case 3:t=e
x=4
return A.b(s.ET(0,t),$async$Cl)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cl,w)},
Cm(d){return this.bf5(d)},
bf5(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cm=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.EW(0,new B.BZ(d.h(0,"sdp"),d.h(0,"type"))),$async$Cm)
case 3:x=4
return A.b(s.V4(0),$async$Cm)
case 4:t=f
x=5
return A.b(s.ET(0,t),$async$Cm)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cm,w)},
U6(d){return this.baU(d)},
baU(d){var x=0,w=A.i(y.H),v=this,u
var $async$U6=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.EW(0,new B.BZ(d.h(0,"sdp"),d.h(0,"type"))),$async$U6)
case 2:return A.f(null,w)}})
return A.h($async$U6,w)},
U_(d){return this.baB(d)},
baB(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$U_=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.TS(new B.I0(A.aw(d.h(0,"candidate")),A.aw(d.h(0,"sdpMid")),A.eD(d.h(0,"sdpMLineIndex")))),$async$U_)
case 3:case 1:return A.f(v,w)}})
return A.h($async$U_,w)},
a_S(d){return this.ayi(d)},
ayi(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_S=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.O1(0)
if(r==null)r=C.a_
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skY(0,t)
return A.f(null,w)}})
return A.h($async$a_S,w)},
ER(d){return this.ay7(d)},
ay7(d){var x=0,w=A.i(y.H),v=this
var $async$ER=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9t(d),$async$ER)
case 2:v.CW=d
x=3
return A.b(v.Fw(),$async$ER)
case 3:return A.f(null,w)}})
return A.h($async$ER,w)},
a_O(d){return this.ay_(d)},
ay_(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a_O=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.a_
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skY(0,d)
return A.f(null,w)}})
return A.h($async$a_O,w)},
Ud(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Ud=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.EV
if(s.length===0){x=1
break}x=3
return A.b(B.bR3(C.b.gT(s)),$async$Ud)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Ud,w)},
rh(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rh=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qB(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atT()
m=y.N
l=y.S
x=7
return A.b(new B.Qe().ze(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rh)
case 7:r=a2
q=J.bVQ(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.iE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cM(m,y.H),$async$rh)
case 8:s.d.szr(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.c9s(e,p,m),$async$rh)
case 9:o=a2
s.as=o
x=10
return A.b(s.AW(),$async$rh)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bVP(m)
if(m==null)m=C.a_
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3f(n)
if(!i.b(g)){f=new A.ax($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rh)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$rh,w)},
Je(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$Je=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rh(),$async$Je)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Cl(),$async$Je)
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
return A.h($async$Je,w)},
yH(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yH=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bR()===C.aI){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atT()
x=7
return A.b(new B.Qe().Eu(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$yH)
case 7:q=a3
p=J.bVQ(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.iE(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.EV:k
s.ax=J.az(n)!==0?J.iE(n):null
x=8
return A.b(r.Zh(o),$async$yH)
case 8:s.at=q
s.ay=!0
s.d.szr(0,q)
x=9
return A.b(s.AW(),$async$yH)
case 9:o.c=new B.aWy(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bVP(l)
if(l==null)l=C.a_
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3f(m)
if(!g.b(e)){d=new A.ax($.aC,h)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$yH,w)},
BP(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BP=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.Zh(q),$async$BP)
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
o=o==null?null:o.EF(0)
if(o==null)o=C.a_
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3f(p)
if(!k.b(i)){h=new A.ax($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BP)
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
s.d.szr(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BP,w)},
OT(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OT=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aD
x=1
break}u=4
x=7
return A.b(J.c9P(o),$async$OT)
case 7:r=e
q=B.ctE(r,s.Q)
s.Q=q
A.pm().$1("Appel : statistiques : "+B.c4i(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aD
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$OT,w)},
h1(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h1=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EF(0)
if(p==null)p=C.a_
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3f(r)
if(!m.b(k)){j=new A.ax($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$h1)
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
return A.b(B.a9t(!1),$async$h1)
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
return A.b(y.x.b(p)?p:A.cM(p,y.H),$async$h1)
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
p=p==null?null:p.EF(0)
if(p==null)p=C.a_
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3f(q)
if(!m.b(k)){j=new A.ax($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$h1)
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
return A.b(s.d.m(),$async$h1)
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
return A.b(s.e.m(),$async$h1)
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
return A.h($async$h1,w)}}
B.a4U.prototype={
gbdd(){return this.b!=null&&!this.e},
UX(d,e){return this.bde(d,e)},
bde(d,e){var x=0,w=A.i(y.H),v=this
var $async$UX=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Fv(),$async$UX)
case 2:return A.f(null,w)}})
return A.h($async$UX,w)},
Fv(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fv=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.caf(B.bQ8(A.cc(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Fv)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gk5().a.E(0,C.a8.fm(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cX(o,A.v(o).i("cX<1>")).bC(s.gb2e(),!0,s.gb0G(),new B.az1(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3L()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fv,w)},
b2f(d){var x,w,v,u
try{x=C.a8.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSa(w))}catch(u){}},
a3L(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.am3[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d5(A.cx(0,0,0,x),new B.az2(w))},
KD(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$KD=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.b(y.x.b(s)?s:A.cM(s,y.H),$async$KD)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk5().az(0)
x=7
return A.b(y._.b(s)?s:A.cM(s,y.z),$async$KD)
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
return A.h($async$KD,w)}}
B.a8B.prototype={
rU(d){return this.blC(d)},
blC(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rU=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.a3M():r).aR(0),$async$rU)
case 6:r=t.a
r.toString
x=7
return A.b(r.vR(A.v2(A.cc("asset:///"+d,0,null),null,null),null,!0),$async$rU)
case 7:x=8
return A.b(t.a.j_(C.Kn),$async$rU)
case 8:x=9
return A.b(t.a.il(1),$async$rU)
case 9:x=10
return A.b(t.a.e6(0),$async$rU)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ah(p)
A.pm().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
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
s=s==null?null:s.aR(0)
x=6
return A.b(y.x.b(s)?s:A.cM(s,y.H),$async$dZ)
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
h1(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$h1=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cM(s,y.H),$async$h1)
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
return A.h($async$h1,w)}}
B.aRr.prototype={
a6H(d,e){return this.beK(d,e)},
beK(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a6H=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.C(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bD(t)))
t=J.p(s)
v=B.ch3(C.eC.gpQ().c5(new A.f3(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a6H,w)}}
B.or.prototype={
O1(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
J.fr(w,new B.aMQ(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
J.fr(w,new B.aMR(x))
return x},
EF(d){var x=A.H(this.O1(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a99.prototype={
aFf(d){var x=this,w=x.d
w.addEventListener("ended",A.bG(new B.aMN(x)))
w.addEventListener("mute",A.bG(new B.aMO(x)))
w.addEventListener("unmute",A.bG(new B.aMP(x)))},
skY(d,e){this.d.enabled=e},
U7(d,e){return this.baX(0,e)},
baX(d,e){var x=0,w=A.i(y.H),v=this
var $async$U7=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dh(v.d.applyConstraints(y.m.a(A.bD(e))),y.X),$async$U7)
case 2:return A.f(null,w)}})
return A.h($async$U7,w)},
aR(d){var x=0,w=A.i(y.H),v=this
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Qe.prototype={
ze(d,e){return this.axa(0,e)},
axa(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$ze=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cs7())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fE(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMC())
e.ce(0,"audio",new B.aMD())}catch(a0){A.pl("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h4(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.C(y.N,y.z)
J.fr(s,new B.aME(r))
J.fE(e.h(0,"audio"),"optional")
J.nL(e.h(0,"audio"),r)}}catch(a0){q=A.ah(a0)
p=A.ba(a0)
A.pl("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bD(e)
x=10
return A.b(A.dh(o.getUserMedia(h.a(n)),h),$async$ze)
case 10:m=a2
v=new B.or(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$ze)
case 11:l=a2
v=new B.or(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ah(f)
i=J.p(k)
throw A.k("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$ze,w)},
Eu(d){return this.awz(d)},
awz(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Eu=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bD(d)
n=y.m
x=10
return A.b(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Eu)
case 10:q=f
v=new B.or(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bD(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Eu)
case 11:p=f
v=new B.or(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ah(j)
n=J.p(o)
throw A.k("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Eu,w)}}
B.ab9.prototype={
aFp(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bG(new B.aRt(x)))
w.addEventListener("icecandidate",A.bG(new B.aRu(x)))
w.addEventListener("iceconnectionstatechange",A.bG(new B.aRv(x)))
w.onicegatheringstatechange=A.bG(new B.aRw(x))
w.addEventListener("signalingstatechange",A.bG(new B.aRx(x)))
if(!$.bUC())w.addEventListener("connectionstatechange",A.bG(new B.aRy(x)))
w.addEventListener("negotiationneeded",A.bG(new B.aRz(x)))
w.addEventListener("track",A.bG(new B.aRA(x)))},
V7(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$V7=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createOffer(y.m.a(A.bD(A.C(y.N,y.z)))),y.A),$async$V7)
case 3:t=f
v=new B.BZ(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$V7,w)},
V4(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$V4=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createAnswer(y.m.a(A.bD(A.C(y.N,y.z)))),y.A),$async$V4)
case 3:t=f
v=new B.BZ(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$V4,w)},
ET(d,e){return this.ayc(0,e)},
ayc(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$ET=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$ET)
case 2:return A.f(null,w)}})
return A.h($async$ET,w)},
EW(d,e){return this.ayt(0,e)},
ayt(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EW=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EW)
case 2:return A.f(null,w)}})
return A.h($async$EW,w)},
TS(d){return this.ba9(d)},
ba9(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$TS=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TS)
case 2:return A.f(null,w)}})
return A.h($async$TS,w)},
Oe(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$Oe=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dh(r.getStats(),y.m),$async$Oe)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2B(new B.aRB(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Oe,w)},
az(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$az=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dm(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$az,w)},
TX(d,e,f){return this.baw(0,e,f)},
baw(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$TX=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abb(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$TX,w)}}
B.abb.prototype={
Zh(d){return this.bqx(d)},
bqx(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$Zh=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ah(q)
if(y.L.b(s)){t=s
throw A.k("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.f(null,w)}})
return A.h($async$Zh,w)},
EV(d){return this.ayk(d)},
ayk(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EV=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a4(o).i("ai<1,ao<n,@>>")
n=A.bD(A.H(new A.ai(o,new B.aRG(),n),!0,n.i("aB.E")))
o=n==null?A.bD([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dh(p.setParameters(r),y.X),$async$EV)
case 7:x=8
return A.b(A.dm(!0,y.y),$async$EV)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ah(l)
if(y.L.b(p)){q=p
throw A.k("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$EV,w)}}
B.bS0.prototype={
aR(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ah(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.k("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Sn.prototype={
sat7(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D5()
if(x!=null)x.style.objectFit=e},
anb(){var x=this,w=x.D5(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aq5(u,x.z!=null,0,t))},
szr(d,e){var x,w,v,u,t=this
if(e==null){x=t.D5()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.aa(y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.O1(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.aa(y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNG()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D5()
if(u!=null){u.srcObject=t.x
x=t.D5()
x.toString
t.adu(x)}t.sl(0,t.a.bdJ(t.z!=null))},
aNG(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D5(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.D5()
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
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jb(d){var x=0,w=A.i(y.H),v=this
var $async$jb=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.M1()
$.r8().vw("RTCVideoRenderer-"+v.Q,new B.aRM(v),!0)
return A.f(null,w)}})
return A.h($async$jb,w)},
adu(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Sp.prototype={
P(){return new B.Sq()}}
B.Sq.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYf())
x=v.a
w=x.c
w.as=x.e
w.sat7(0,x.d===D.v9?"contain":"cover")},
aYg(){if(this.c!=null)this.p(new B.aRN())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b6(d)
A.d5(A.cx(0,0,10,0),new B.aRP(this))
x=this.a
w=x.c
w.sat7(0,x.d===D.v9?"contain":"cover")},
t(d){return new A.mU(new B.aRO(this),null)}}
B.a7i.prototype={
aEY(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aN()
x.a=new B.XS(d,x,new A.b7(new A.ax(w,y.c),y.u),e)
if(f.a.giw())f.a=new B.TZ(g.i("@<0>").aS(g).i("TZ<1,2>")).kn(f.a)
w=A.iu(null,new B.aG4(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
ajq(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.c()
w.az(0)}}
B.XS.prototype={
E(d,e){if(this.e)throw A.k(A.af("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.k(A.af("Cannot add event after closing."))
if(this.d)return
this.aQf(d,e)},
iJ(d){return this.dR(d,null)},
aQf(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jA(d,e)
x.ajr()
x.b.ajq()
x.a.a.az(0).he(new B.bbQ())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajq()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajr(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$ieb:1}
B.adG.prototype={}
B.adH.prototype={}
B.yV.prototype={
aeN(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fj(d,e))
x.az(0)},
abj(d){var x
if((this.b.b&4)!==0)throw A.k(B.bSE())
x=A.bD(d)
x.toString
this.a.send(x)},
xF(d,e,f){return this.bcS(0,e,f)},
bcS(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xF=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.k(B.bSE())
u.az(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xF,w)},
$ibSD:1}
B.u7.prototype={}
B.J8.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.J8&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EV.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EV&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fT(this.a)},
j(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Fj.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fj&&e.a===this.a&&e.b===this.b},
gD(d){return A.fT([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JD.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibA:1}
B.JC.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auv.prototype={
gk5(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aH()
v=w.w=new B.ari(w,x)}return v},
aEI(d){d.ih(0,new B.auz(this),new B.auA(this),y.a)}}
B.ari.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAb(0)}}
B.afd.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.x_.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sj.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wY.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nb.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abc.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wZ.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRq.prototype={}
B.Qf.prototype={}
B.H6.prototype={
j(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aMA.prototype={}
B.I0.prototype={}
B.Sk.prototype={}
B.bS_.prototype={}
B.aba.prototype={}
B.I1.prototype={}
B.I_.prototype={}
B.aRC.prototype={}
B.Sl.prototype={}
B.aRH.prototype={}
B.BZ.prototype={}
B.Un.prototype={}
B.Sm.prototype={}
B.So.prototype={
aq5(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.So(x,w,v)},
bdJ(d){return this.aq5(null,d,null,null)},
j(d){var x=this
return A.a1(x).j(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aq<~>()","~()","~(IJ)","bk(I0)","bk(Sm)","bk(nb)","~(@)","or(@)","I_(as)","ao<n,@>(I1)","bk(bSD)","~(u7)"])
B.aXF.prototype={
$0(){return J.c9v(this.a.bd())},
$S:1}
B.aXG.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ah(v)
if(y.i.b(u)){x=u
w=A.ba(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bN2.prototype={
$1(d){var x,w,v,u=$.aR().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fm(A.V(["type","termine","contenu",A.C(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bN1.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avR.prototype={
$1(d){if(d==null)return null
return A.bY(J.p(d))},
$S:139}
B.b8H.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8G())},
$S:0}
B.b8G.prototype={
$0(){},
$S:0}
B.b8t.prototype={
$1(d){this.a.wu("candidat_ice",d,!1)},
$S:148}
B.b8u.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8s(x))},
$S:0}
B.b8s.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8v.prototype={
$0(){this.a.lB(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8w.prototype={
$0(){},
$S:0}
B.b8x.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8r(x,w))},
$S:41}
B.b8r.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eI(this.b)},
$S:0}
B.b8y.prototype={
$1(d){},
$S:207}
B.b8z.prototype={
$1(d){this.a.wA()},
$S:41}
B.b86.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wu("annule",C.aD,!1)
x.lB(A.m("Pas de r\xe9ponse"))}},
$S:0}
B.b89.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.m("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.m("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8a.prototype={
$1(d){this.a.wu("candidat_ice",d,!1)},
$S:148}
B.b8b.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b88(x))},
$S:0}
B.b88.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8c.prototype={
$0(){this.a.lB(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8d.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8e.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b87(x,w))},
$S:41}
B.b87.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eI(this.b)},
$S:0}
B.b8f.prototype={
$1(d){},
$S:207}
B.b8g.prototype={
$1(d){this.a.wA()},
$S:41}
B.b8B.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sl()},
$S:37}
B.b8C.prototype={
$1(d){this.a.lB(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:23}
B.b8D.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1Q("offre",d)},
$S:1065}
B.b8E.prototype={
$1(d){this.a.lB(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:23}
B.b8q.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8n.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aS(Date.now(),0,!1)
x.CW=C.S},
$S:0}
B.b8o.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8p.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bZ()},
$S:5}
B.b8A.prototype={
$1(d){return A.C(y.N,y.z)},
$S:188}
B.b82.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b80.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b81.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b85.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8_.prototype={
$1(d){var x=null,w=A.j(A.m("Statistiques de l\u2019appel"),x,x,x,x,x,C.cU,x,x,x),v=this.a,u=A.dV(A.j(v,x,x,x,x,x,C.cU,x,x,x),x,C.r,x,x,x,C.z)
return A.cu(A.a([A.aZ(!1,A.j(A.m("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7Y(d),x,x),A.aZ(!1,A.j(A.m("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7Z(v,d),x,x)],y.p),D.qC,u,x,w)},
$S:13}
B.b7Y.prototype={
$0(){return A.Z(this.a,!1).bZ()},
$S:0}
B.b7Z.prototype={
$0(){var x,w,v=null
A.z6(new A.rq(this.a))
x=this.b
A.Z(x,!1).bZ()
w=A.m("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.a8(v,v,v,v,v,C.j,v,A.j(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b83.prototype={
$0(){},
$S:0}
B.b84.prototype={
$0(){},
$S:0}
B.b8i.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FC()},
$S:0}
B.b8j.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FF()},
$S:0}
B.b8k.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.Fl()},
$S:0}
B.b8l.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).M9().bh(0,new B.b8h(x),y.H)},
$S:0}
B.b8h.prototype={
$1(d){return this.a.akK()},
$S:10}
B.b8m.prototype={
$1(d){return A.f8(!0,A.L(this.a,C.m,C.f,C.C),C.K,!0)},
$S:119}
B.b8F.prototype={
$2(d,e){if(!d)this.a.I2()},
$S:232}
B.bAc.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c0L(A.a_(u,u,C.i,u,u,new A.a7(u,u,A.bO(C.w.bJ(t*(1-s)),3),u,u,u,C.aX),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a_(u,u,C.i,u,u,new A.a7(u,u,A.bO(C.w,2),u,u,u,C.aX),u,w,u,u,u,u,u,w)
e.toString
return A.eB(C.P,A.a([s,w,e],y.p),C.j,C.bf,u)},
$S:1066}
B.bNs.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1067}
B.aWz.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWA.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aM1(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWB.prototype={
$1(d){var x
if(d===D.P8){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWy.prototype={
$0(){var x=this.a
if(x.ay){x.BP()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.az1.prototype={
$1(d){return this.a.a3L()},
$S:16}
B.az2.prototype={
$0(){var x=this.a
if(!x.e)x.Fv()},
$S:0}
B.bNU.prototype={
$1(d){return d.length!==0},
$S:11}
B.aMQ.prototype={
$1(d){return this.a.push(B.bRq(d))},
$S:16}
B.aMR.prototype={
$1(d){return this.a.push(B.bRq(d))},
$S:16}
B.aMN.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aMO.prototype={
$1(d){},
$S:22}
B.aMP.prototype={
$1(d){},
$S:22}
B.aMC.prototype={
$0(){return!1},
$S:51}
B.aMD.prototype={
$0(){return!1},
$S:51}
B.aME.prototype={
$1(d){J.fr(d,new B.aMB(this.a))},
$S:148}
B.aMB.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:46}
B.aRt.prototype={
$1(d){},
$S:22}
B.aRu.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I0(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aRv.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.crJ(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bUC())switch(w.cx.a){case 0:w.cy=D.Pd
break
case 1:w.cy=D.Pe
break
case 3:w.cy=D.Pf
break
case 5:w.cy=D.Pb
break
case 6:w.cy=D.Pc
break
case 7:w.cy=D.v7
break
default:break}},
$S:33}
B.aRw.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.crK(w.iceGatheringState)},
$S:33}
B.aRx.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.ctT(w.signalingState)},
$S:33}
B.aRy.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cts(w.connectionState)},
$S:33}
B.aRz.prototype={
$1(d){},
$S:33}
B.aRA.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRq(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
v=J.dx(w,new B.aRs(v),y.h)
u.$1(new B.Sm(A.H(v,!0,v.$ti.i("aB.E")),x))}},
$S:22}
B.aRs.prototype={
$1(d){return new B.or(d,this.a.as)},
$S:z+7}
B.aRB.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ei(d)),u=A.C(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Un(d.type,u))},
$S:1068}
B.aRF.prototype={
$1(d){var x="id",w=y.f.a(A.Ei(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I_()},
$S:z+8}
B.aRE.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ei(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.b9(j)
x=d.maxFramerate
x=x==null?o:A.b9(x)
w=d.minBitrate
w=w==null?o:A.b9(w)
v=d.numTemporalLayers
v=v==null?o:A.b9(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.b9(t)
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
k=B.c5m(p.h(0,"priority"))
l=k==null?D.v8:k
this.a.push(new B.I1(q,r,s,u,t,v,w,x,j,l,B.c5m(p.h(0,"networkPriority"))))},
$S:16}
B.aRD.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b9(v)
u=d.parameters
u=u==null?s:A.Ei(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aba())},
$S:16}
B.aRG.prototype={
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
x=$.c9j()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bO1.prototype={
$1(d){return J.jt(self.window.navigator.userAgent,A.c_(d,!1,!1))},
$S:11}
B.aRM.prototype={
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
x.adu(t)
v=y.bU.c
w.push(A.ho(t,"canplay",new B.aRI(x),!1,v))
w.push(A.ho(t,"resize",new B.aRJ(x),!1,v))
w.push(A.ho(t,"error",new B.aRK(t),!1,v))
w.push(A.ho(t,"ended",new B.aRL(),!1,v))
return t},
$S:147}
B.aRI.prototype={
$1(d){this.a.anb()},
$S:16}
B.aRJ.prototype={
$1(d){this.a.anb()},
$S:16}
B.aRK.prototype={
$1(d){var x,w,v=this.a.error
A.pl("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Kr.h(0,A.am(v,"code"))
x.toString
w=!J.o(A.am(v,"message"),"")?A.am(v,"message"):"No further diagnostic information can be determined or provided."
throw A.k(A.oB(x,C.Kq.h(0,A.am(v,"code")),w,null))},
$S:30}
B.aRL.prototype={
$1(d){},
$S:16}
B.aRN.prototype={
$0(){},
$S:0}
B.aRP.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRO.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGS("RTCVideoRenderer-"+w.Q)
else w=A.a_(x,x,C.i,x,x,x,x,x,x,x,x,x,x,x)
return A.ce(A.a_(x,w,C.i,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1069}
B.aG4.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hV(w.glC(w),new B.aG3(v),w.grg())},
$S:0}
B.aG3.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.ajr()
x=x.b
x===$&&A.c()
x.az(0)},
$S:0}
B.bbQ.prototype={
$1(d){},
$S:23}
B.axY.prototype={
$1(d){this.a.d1(0,this.b)},
$S:22}
B.axZ.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hz(new B.JD("Failed to connect WebSocket"))
else this.b.aeN(1006,"error")},
$S:22}
B.ay_.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.J8(A.bF(x))
else if(typeof x==="object"&&A.bYY(y.m.a(x),"ArrayBuffer"))w.b=new B.EV(A.QC(y.R.a(x),0,null))
else throw A.k(A.af("unexpected message type: "+J.ay(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.ay0.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeN(d.code,d.reason)},
$S:22}
B.auz.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.v(x).i("cX<1>")).dd(new B.auw(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cX(x,A.v(x).i("cX<1>")).blU(new B.aux(d),new B.auy(w,d))
w.f.dh(0)},
$S:z+10}
B.auw.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.J8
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
break $label0$0}if(d instanceof B.Fj){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.az(0)}}},
$S:z+11}
B.aux.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.au(B.bSE())
s=A.bD(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abj(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abj(new Uint8Array(A.bB(u)))
break $label1$1}t=A.aT("Cannot send "+J.ay(d).j(0))
throw A.k(t)}}catch(r){if(!(A.ah(r) instanceof B.JC))throw r}},
$S:14}
B.auy.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xF(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ah(q) instanceof B.JC))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auA.prototype={
$1(d){var x,w=d instanceof A.V6?d:new B.afd(J.p(d)),v=this.a
v.f.hz(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.iJ(w)
v=v.a
v===$&&A.c()
v.az(0)},
$S:33};(function aliases(){var x=B.FT.prototype
x.aAb=x.az
x=B.a2d.prototype
x.aDX=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xc.prototype,"gan2","an3",2)
w(v,"gakp","I2",0)
w(v,"gakJ","akK",1)
w(v,"gadO","Pv",0)
w(v,"gadN","Pu",0)
w(v,"gadL","Ps",0)
w(v,"gadM","FC",0)
w(v,"gadP","Pw",0)
w(v,"gajz","aZq",1)
x(v=B.a4U.prototype,"gb2e","b2f",6)
w(v,"gb0G","a3L",1)
w(B.Sn.prototype,"ge_","m",0)
w(B.Sq.prototype,"gaYf","aYg",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a0,[B.FT,B.avP,B.IJ,B.a5d,B.aWx,B.a4U,B.a8B,B.aRq,B.Qf,B.H6,B.aMA,B.Sk,B.Sl,B.aRH,B.adH,B.XS,B.adG,B.yV,B.u7,B.JD,B.afd,B.I0,B.bS_,B.aba,B.I1,B.I_,B.aRC,B.BZ,B.Un,B.Sm,B.So])
v(B.TZ,A.fy)
w(A.z7,[B.aXF,B.bN1,B.b8H,B.b8G,B.b8u,B.b8s,B.b8v,B.b8w,B.b8r,B.b86,B.b89,B.b8b,B.b88,B.b8c,B.b8d,B.b87,B.b8q,B.b8n,B.b8o,B.b82,B.b80,B.b81,B.b85,B.b7Y,B.b7Z,B.b83,B.b84,B.b8i,B.b8j,B.b8k,B.b8l,B.aWy,B.az2,B.aMC,B.aMD,B.aRN,B.aRP,B.aG4,B.aG3,B.auy])
w(A.pz,[B.aXG,B.bN2,B.avR,B.b8t,B.b8x,B.b8y,B.b8z,B.b8a,B.b8e,B.b8f,B.b8g,B.b8B,B.b8C,B.b8D,B.b8E,B.b8p,B.b8A,B.b8_,B.b8h,B.b8m,B.bNs,B.aWz,B.aWA,B.aWB,B.az1,B.bNU,B.aMQ,B.aMR,B.aMN,B.aMO,B.aMP,B.aME,B.aRt,B.aRu,B.aRv,B.aRw,B.aRx,B.aRy,B.aRz,B.aRA,B.aRs,B.aRF,B.aRE,B.aRD,B.aRG,B.bO1,B.aRM,B.aRI,B.aRJ,B.aRK,B.aRL,B.bbQ,B.axY,B.axZ,B.ay_,B.ay0,B.auz,B.auw,B.aux,B.auA])
w(A.S,[B.vz,B.KX,B.Sp])
w(A.Y,[B.Xc,B.a2d,B.Sq])
w(A.Nm,[B.b8F,B.bAc,B.aMB,B.aRB,B.aRO])
w(A.U,[B.ahi,B.W8,B.xU])
v(B.am6,B.a2d)
v(B.aRr,B.aRq)
v(B.or,B.Qf)
v(B.a99,B.H6)
v(B.Qe,B.aMA)
v(B.ab9,B.Sk)
v(B.abb,B.Sl)
v(B.bS0,B.aRH)
v(B.Sn,A.dt)
w(B.adH,[B.a7i,B.auv])
w(B.u7,[B.J8,B.EV,B.Fj])
v(B.JC,B.JD)
v(B.ari,B.FT)
w(A.aiX,[B.x_,B.Sj,B.wY,B.nb,B.abc,B.wZ])
x(B.a2d,A.eA)})()
A.aqT(b.typeUniverse,JSON.parse('{"FT":{"eb":["1"]},"TZ":{"fy":["1","2"],"fy.S":"1","fy.T":"2"},"KX":{"S":[],"l":[]},"vz":{"S":[],"l":[]},"Xc":{"Y":["vz"]},"ahi":{"U":[],"l":[]},"W8":{"U":[],"l":[]},"xU":{"U":[],"l":[]},"am6":{"Y":["KX"]},"or":{"Qf":[]},"a99":{"H6":[]},"ab9":{"Sk":[]},"abb":{"Sl":[]},"Sn":{"dt":["So"],"aO":[]},"Sp":{"S":[],"l":[]},"Sq":{"Y":["Sp"]},"XS":{"eb":["1"]},"yV":{"bSD":[]},"J8":{"u7":[]},"EV":{"u7":[]},"Fj":{"u7":[]},"JD":{"bA":[]},"JC":{"bA":[]},"ari":{"eb":["@"]},"afd":{"bA":[]}}'))
A.c25(b.typeUniverse,JSON.parse('{"FT":1,"XS":1,"adH":1}'))
var y=(function rtii(){var x=A.ar
return{b:x("yV"),L:x("bA"),_:x("aq<@>"),x:x("aq<~>"),T:x("B<ao<n,K>>"),t:x("B<ao<n,@>>"),Q:x("B<H6>"),B:x("B<aba>"),O:x("B<I1>"),o:x("B<Un>"),d:x("B<jg<@>>"),s:x("B<n>"),p:x("B<l>"),r:x("B<a0?>"),m:x("as"),M:x("PY<a0?,a0?>"),l:x("F<as>"),F:x("F<ao<n,@>>"),J:x("F<Un>"),j:x("F<@>"),I:x("F<w>"),P:x("ao<n,@>"),f:x("ao<@,@>"),E:x("Qf"),G:x("H6"),h:x("or"),R:x("q2"),a:x("bk"),K:x("a0"),W:x("I_"),Y:x("Sk"),e:x("Sl"),v:x("BZ"),Z:x("adG<a0?>"),N:x("n"),i:x("qE"),k:x("fO"),D:x("u7"),U:x("aj<n>"),g:x("di<IJ>"),n:x("di<~>"),V:x("b7<yV>"),u:x("b7<@>"),w:x("b7<~>"),bU:x("Xj<as>"),C:x("pa<as>"),cF:x("ax<yV>"),c:x("ax<@>"),d4:x("ax<~>"),q:x("DT"),y:x("K"),z:x("@"),S:x("w"),A:x("as?"),cO:x("ao<n,@>?"),X:x("a0?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qC=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a2j=new B.a5d(C.bS)
D.a6i=new A.P(8,20,8,20)
D.a6G=new A.e1(1,C.aS,C.vV,null)
D.BU=new A.a5(57639,"MaterialIcons",null,!1)
D.a8i=new A.a5(58337,"MaterialIcons",null,!1)
D.a8j=new A.a5(58341,"MaterialIcons",null,!1)
D.a8q=new A.a5(58721,"MaterialIcons",null,!0)
D.a8u=new A.a5(58888,"MaterialIcons",null,!1)
D.a8y=new A.a5(59048,"MaterialIcons",null,!1)
D.a8z=new A.a5(59049,"MaterialIcons",null,!1)
D.ab4=new A.a9(C.nl,null,C.h,null,null)
D.ab3=new A.a9(C.nl,28,C.h,null,null)
D.a8E=new A.a5(61044,"MaterialIcons",null,!1)
D.abh=new A.a9(D.a8E,null,C.h,null,null)
D.C5=new A.a5(58923,"MaterialIcons",null,!1)
D.abk=new A.a9(D.C5,null,C.h,null,null)
D.abj=new A.a9(D.C5,20,C.h,null,null)
D.am3=A.a(x([1,2,4,8,16]),A.ar("B<w>"))
D.EV=A.a(x([]),y.Q)
D.KH=new A.fv("FlutterWebRTC.Method",C.bc,null)
D.aCl=new B.nb(0,"RTCIceConnectionStateNew")
D.aCm=new B.nb(1,"RTCIceConnectionStateChecking")
D.aCn=new B.nb(2,"RTCIceConnectionStateCompleted")
D.aCo=new B.nb(3,"RTCIceConnectionStateConnected")
D.aCp=new B.nb(4,"RTCIceConnectionStateCount")
D.P8=new B.nb(5,"RTCIceConnectionStateFailed")
D.aCq=new B.nb(6,"RTCIceConnectionStateDisconnected")
D.P9=new B.nb(7,"RTCIceConnectionStateClosed")
D.Pa=new B.Sj(0,"RTCIceGatheringStateNew")
D.aCr=new B.Sj(1,"RTCIceGatheringStateGathering")
D.aCs=new B.Sj(2,"RTCIceGatheringStateComplete")
D.v7=new B.wY(0,"RTCPeerConnectionStateClosed")
D.Pb=new B.wY(1,"RTCPeerConnectionStateFailed")
D.Pc=new B.wY(2,"RTCPeerConnectionStateDisconnected")
D.Pd=new B.wY(3,"RTCPeerConnectionStateNew")
D.Pe=new B.wY(4,"RTCPeerConnectionStateConnecting")
D.Pf=new B.wY(5,"RTCPeerConnectionStateConnected")
D.Pg=new B.wZ(0,"veryLow")
D.v8=new B.wZ(1,"low")
D.Ph=new B.wZ(2,"medium")
D.Pi=new B.wZ(3,"high")
D.aCt=new B.x_(0,"RTCSignalingStateStable")
D.aCu=new B.x_(1,"RTCSignalingStateHaveLocalOffer")
D.aCv=new B.x_(2,"RTCSignalingStateHaveRemoteOffer")
D.aCw=new B.x_(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCx=new B.x_(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Pj=new B.x_(5,"RTCSignalingStateClosed")
D.aCy=new B.So(0,0,0)
D.v9=new B.abc(0,"RTCVideoViewObjectFitContain")
D.Pk=new B.abc(1,"RTCVideoViewObjectFitCover")
D.wt=new A.z(!0,C.ax,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aMr=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bTx=null
$.c1d=!1
$.c_p=1
$.cug=A.V(["very-low",D.Pg,"low",D.v8,"medium",D.Ph,"high",D.Pi],y.N,A.ar("wZ"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cxU","atT",()=>new B.aRr())
x($,"cvY","bUC",()=>C.c.q(A.am(A.am(A.am(A.bUh(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cCG","c9j",()=>A.V([D.Pg,"very-low",D.v8,"low",D.Ph,"medium",D.Pi,"high"],A.ar("wZ"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"w1q+0oRc/6OGZ4/wvqAKJcnf8Tk=");