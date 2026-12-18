((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Iy:function Iy(){},Y6:function Y6(d){this.$ti=d},b5I:function b5I(d){this.a=d},b5J:function b5J(d,e){this.a=d
this.b=e},
cxE(d){var x
A.azF()
if(d.length===0)return
x=A.ca(new B.cd1(d))
self.window.addEventListener("beforeunload",x)
$.ckX=new B.cd0(x)},
cd1:function cd1(d){this.a=d},
cd0:function cd0(d){this.a=d},
aCy(d){var x,w,v=new B.aCz(),u=J.R(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.ac(u.h(d,"appele_id"))
A.ac(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCx(t,x,w)},
cje(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hA(t,y.N,y.z):C.az
if(u.h(d,"cree_le")!=null)A.bp(J.n(u.h(d,"cree_le")))
return new B.LM(s,x,w,v)},
cFM(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.agR
x=A.a([],y.t)
for(r=J.a7(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hA(s,u,t))}return new B.aas(x)},
cyA(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o5(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.atv(w,v)},
cUQ(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atA(u,A.hv(w)?w:null,v)},
aCx:function aCx(d,e,f){this.a=d
this.c=e
this.w=f},
aCz:function aCz(){},
LM:function LM(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aas:function aas(d){this.a=d},
azM(d){return B.cVT(d)},
cVT(d){var x=0,w=A.k(y.y),v
var $async$azM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azM,w)},
chD(d,e,f,g,h,i,j,k,l,m){return new B.rz(f,m,h,l,i,d,j,k,e,g,null)},
cuy(d,e,f,g,h,i,j,k,l,m,n){return new B.amU(e,g,f,d,n,k,j,i,h,l,m,null)},
cwy(d,e){var x=null
return new A.I(C.p_,A.d(d.toUpperCase(),x,2,C.Q,x,x,A.t(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a0,x,x),x)},
rz:function rz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0x:function a0x(d,e){var _=this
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
bjs:function bjs(d){this.a=d},
bjr:function bjr(){},
bjg:function bjg(d){this.a=d},
bjh:function bjh(d){this.a=d},
bjf:function bjf(d){this.a=d},
bji:function bji(d){this.a=d},
bjj:function bjj(){},
bjk:function bjk(d){this.a=d},
bje:function bje(d,e){this.a=d
this.b=e},
bjl:function bjl(){},
bjm:function bjm(d){this.a=d},
biT:function biT(d){this.a=d},
biW:function biW(d){this.a=d},
biX:function biX(d){this.a=d},
biY:function biY(d){this.a=d},
biV:function biV(d){this.a=d},
biZ:function biZ(d){this.a=d},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
biU:function biU(d,e){this.a=d
this.b=e},
bj1:function bj1(){},
bj2:function bj2(d){this.a=d},
bjo:function bjo(d){this.a=d},
bjp:function bjp(d){this.a=d},
biS:function biS(d){this.a=d},
bjc:function bjc(d){this.a=d},
bjd:function bjd(d){this.a=d},
bj9:function bj9(d,e){this.a=d
this.b=e},
bja:function bja(d){this.a=d},
bjb:function bjb(d){this.a=d},
bjn:function bjn(){},
biO:function biO(d,e){this.a=d
this.b=e},
biL:function biL(d,e){this.a=d
this.b=e},
biM:function biM(d){this.a=d},
biN:function biN(d,e){this.a=d
this.b=e},
biR:function biR(d){this.a=d},
biK:function biK(d){this.a=d},
biI:function biI(d){this.a=d},
biJ:function biJ(d,e){this.a=d
this.b=e},
biP:function biP(){},
biQ:function biQ(){},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
bj6:function bj6(d){this.a=d},
bj7:function bj7(d){this.a=d},
bj3:function bj3(d){this.a=d},
bj8:function bj8(d){this.a=d},
bjq:function bjq(d){this.a=d},
amU:function amU(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_i:function a_i(d,e){this.c=d
this.a=e},
A3:function A3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Od:function Od(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
as9:function as9(d,e){var _=this
_.d=$
_.di$=d
_.aZ$=e
_.c=_.a=null},
bY5:function bY5(d,e){this.a=d
this.b=e},
a7d:function a7d(){},
cZi(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a7(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bh(j,"video/"))m=C.c.bI(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,"bytesSent"))
n=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"packetsSent"))
o=l==null?d:C.f.B(l)
u=A.bg(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bg(k.h(0,"frameWidth"))
v=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"frameHeight"))
w=l==null?d:C.f.B(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
p=l==null?d:C.f.B(l)
r=A.bg(k.h(0,"jitter"))
if(r==null)r=d
i=A.bg(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
q=l==null?d:C.f.B(l)
s=A.bg(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bg(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bg(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.f.B(l)
l=A.bg(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.f.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Z(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cxO(d){var x=new B.cdt(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.au(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cdt:function cdt(){},
b4m:function b4m(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4o:function b4o(d){this.a=d},
b4p:function b4p(d){this.a=d},
b4q:function b4q(d){this.a=d},
b4n:function b4n(d){this.a=d},
aa8:function aa8(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFT:function aFT(d){this.a=d},
aFU:function aFU(d){this.a=d},
cy5(d){var x=y.U,w=A.G(new A.ae(A.a(d.split(" "),y.s),new B.ced(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaL(w),0)).toUpperCase()},
ced:function ced(){},
ae0:function ae0(){this.a=null},
aRo:function aRo(d){this.a=d},
aZW:function aZW(){},
q8:function q8(d,e){this.e=d
this.b=e},
aUS:function aUS(d){this.a=d},
aUT:function aUT(d){this.a=d},
cip(d){var x=new B.aet(d)
x.aQ7(d)
return x},
aet:function aet(d){this.d=d
this.c=null},
aUP:function aUP(d){this.a=d},
aUQ:function aUQ(d){this.a=d},
aUR:function aUR(d){this.a=d},
TY:function TY(){},
aUD:function aUD(){},
aUE:function aUE(){},
aUF:function aUF(d){this.a=d},
aUC:function aUC(d){this.a=d},
cLn(d,e){var x=y.N
x=new B.agx(d,e,A.B(x,y.E),A.B(x,y.z))
x.aQh(d,e)
return x},
agx:function agx(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZY:function aZY(d){this.a=d},
aZZ:function aZZ(d){this.a=d},
b__:function b__(d){this.a=d},
b_0:function b_0(d){this.a=d},
b_1:function b_1(d){this.a=d},
b_2:function b_2(d){this.a=d},
b_3:function b_3(d){this.a=d},
b_4:function b_4(d){this.a=d},
aZX:function aZX(d){this.a=d},
b_5:function b_5(d){this.a=d},
cLq(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dx(x,A.a5(x).i("dx<1,aK>"))
x=J.cN(x,new B.b_9(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cLp(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aM(x,new B.b_8(w))
return w},
cLo(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aM(x,new B.b_7(w))
return w},
b_9:function b_9(){},
b_8:function b_8(d){this.a=d},
b_7:function b_7(d){this.a=d},
agz:function agz(d){this.a=d},
b_a:function b_a(){},
cj2:function cj2(d){this.a=d},
cXf(){return C.b.ot(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cen())!==-1},
cen:function cen(){},
csy(){var x=A.a([],y.d),w=$.csz
$.csz=w+1
return new B.Wg(w,x,D.baH,$.ad())},
Wg:function Wg(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
b_g:function b_g(d){this.a=d},
b_c:function b_c(d){this.a=d},
b_d:function b_d(d){this.a=d},
b_e:function b_e(d){this.a=d},
b_f:function b_f(){},
cql(d,e,f,g){var x,w={}
w.a=d
x=new B.acE(g.i("acE<0>"))
x.aPQ(e,f,w,g)
return x},
acE:function acE(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNR:function aNR(d,e){this.a=d
this.b=e},
aNQ:function aNQ(d){this.a=d},
a1g:function a1g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnA:function bnA(){},
aj5:function aj5(d){this.b=this.a=$
this.$ti=d},
aj6:function aj6(){},
ch3(d,e){return B.cEM(d,e)},
cEM(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$ch3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a3u("ws")&&!d.a3u("wss"))throw A.p(A.fO(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B8(r,A.iG(null,null,null,!1,y.D))
u=new A.aL($.aQ,y.cF)
p=new A.bv(u,y.V)
if(J.r(r.readyState,1))p.d8(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i2(new B.MQ("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qX(r,"open",!1,y.C).gP(0).bi(0,new B.aEM(p,q),y.H)
t=y.C
s=y.H
new A.qX(r,"error",!1,t).gP(0).bi(0,new B.aEN(p,q),s)
A.il(r,"message",new B.aEO(q),!1,y.m)
new A.qX(r,"close",!1,t).gP(0).bi(0,new B.aEP(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ch3,w)},
B8:function B8(d,e){this.a=d
this.b=e},
aEM:function aEM(d,e){this.a=d
this.b=e},
aEN:function aEN(d,e){this.a=d
this.b=e},
aEO:function aEO(d){this.a=d},
aEP:function aEP(d,e){this.a=d
this.b=e},
cjL(){return new B.MP("Connection Closed")},
w7:function w7(){},
Mg:function Mg(d){this.a=d},
Hx:function Hx(d){this.a=d},
HY:function HY(d,e){this.a=d
this.b=e},
MQ:function MQ(d){this.a=d},
MP:function MP(d){this.a=d},
cEa(d){var x=null,w=$.aQ,v=new B.aj5(y.Z),u=y.X,t=A.iG(x,x,x,!0,u),s=A.iG(x,x,x,!0,u)
v.a=B.cql(new A.dd(s,A.x(s).i("dd<1>")),new A.OI(t),!0,u)
v.b=B.cql(new A.dd(t,A.x(t).i("dd<1>")),new A.OI(s),!1,u)
v=new B.aB1(new A.bv(new A.aL(w,y.d4),y.w),v)
v.aPA(d)
return v},
aB1:function aB1(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aB5:function aB5(d){this.a=d},
aB2:function aB2(d){this.a=d},
aB3:function aB3(d){this.a=d},
aB4:function aB4(d,e){this.a=d
this.b=e},
aB6:function aB6(d){this.a=d},
axz:function axz(d,e){this.b=d
this.a=e},
akI:function akI(d){this.a=d},
cWQ(d){switch(d){case"new":return D.bau
case"checking":return D.bav
case"connected":return D.bax
case"completed":return D.baw
case"failed":return D.Sa
case"disconnected":return D.baz
case"closed":return D.Sb
case"count":return D.bay}return D.Sb},
cWR(d){switch(d){case"new":return D.Sc
case"gathering":return D.baA
case"complete":return D.baB}return D.Sc},
cZA(d){switch(d){case"stable":return D.baC
case"have-local-offer":return D.baD
case"have-local-pranswer":return D.baF
case"have-remote-offer":return D.baE
case"have-remote-pranswer":return D.baG
case"closed":return D.Sl}return D.Sl},
cYV(d){switch(d){case"new":return D.Sf
case"connecting":return D.Sg
case"connected":return D.Sh
case"closed":return D.xJ
case"disconnected":return D.Se
case"failed":return D.Sd}return D.xJ},
cz2(d){if(d==null)return null
return $.d_1.h(0,d)},
z5:function z5(d,e){this.a=d
this.b=e},
Wc:function Wc(d,e){this.a=d
this.b=e},
z3:function z3(d,e){this.a=d
this.b=e},
oV:function oV(d,e){this.a=d
this.b=e},
z4:function z4(d,e){this.a=d
this.b=e},
aZV:function aZV(){},
U_:function U_(){},
K0:function K0(){},
aUB:function aUB(){},
L3:function L3(d,e,f){this.a=d
this.b=e
this.c=f},
Wd:function Wd(){},
cj1:function cj1(){},
agy:function agy(){},
L4:function L4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
L2:function L2(){},
b_6:function b_6(d){this.d=d},
We:function We(){},
b_b:function b_b(){},
Ev:function Ev(d,e){this.a=d
this.b=e},
Yw:function Yw(d,e){this.b=d
this.d=e},
Wf:function Wf(d,e){this.b=d
this.c=e},
Wh:function Wh(d,e,f){this.a=d
this.b=e
this.c=f},
cln(){var x=0,w=A.k(y.H),v
var $async$cln=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cln,w)},
ci3(d){var x=0,w=A.k(y.y)
var $async$ci3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.p("The is not a video track => "+d.l(0))
throw A.p("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$ci3,w)},
aeP(d){var x=0,w=A.k(y.H),v
var $async$aeP=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bap("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$aeP)
case 2:return A.i(null,w)}})
return A.j($async$aeP,w)},
aWL(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hA(y.f.a(A.GT(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a_o(0,u),$async$aWL)
case 5:case 4:v=A.dV(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWL,w)},
bap(d,e,f,g){return B.cOS(d,e,f,g,f.i("0?"))},
cOS(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$bap=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bao(),$async$bap)
case 3:v=D.NK.cb(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bap,w)},
bao(){var x=0,w=A.k(y.H),v,u
var $async$bao=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cui?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NK.cb("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$bao)
case 4:$.cui=!0
case 3:return A.i(null,w)}})
return A.j($async$bao,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Iy.prototype={
F(d,e){this.a.F(0,e)},
e3(d,e){this.a.e3(d,e)},
aw(d){return this.a.aw(0)},
$ieS:1}
B.Y6.prototype={
ie(d){var x=A.cI("subscription"),w=A.iG(new B.b5I(x),null,null,!0,this.$ti.y[1])
x.b=d.ip(new B.b5J(this,w),w.gtZ(w),w.gtL())
return new A.dd(w,A.x(w).i("dd<1>"))}}
B.aCx.prototype={}
B.LM.prototype={}
B.aas.prototype={}
B.rz.prototype={
O(){return new B.a0x(A.b3(y.N),C.X)}}
B.a0x.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b4m(B.csy(),B.csy())
o.d!==$&&A.b1()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.aa8(new A.dr(n,n,y.g),new A.dr(n,n,y.n))
o.e!==$&&A.b1()
o.e=v
x.ch=new B.bjs(o)
o.fy=!0
o.fx!==$&&A.b1()
o.fx=new B.ae0()
u=w.x
if(u!=null){t=$.i2()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.i2()
t=o.r
s=w.e
q=w.d
p=w.f
u.bxN(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.UM()
return}if(x.f)o.W5()
o.tb()},
W5(){var x=0,w=A.k(y.H),v,u=this,t
var $async$W5=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wP("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$W5)
case 3:case 1:return A.i(v,w)}})
return A.j($async$W5,w)},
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
w=$.i2()
if(!(w.w&&w.a===x.r&&!x.y)){A.azF()
w=x.d
w===$&&A.e()
w.h8()
w=x.e
w===$&&A.e()
w.Fy()}x.a4()},
UM(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$UM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grl()
o=$.i2()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.oO(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aE(o,0,!1).e4(m)}B.cxE(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.bV("/messagerie/appels/"+s.r+"/signaux"),$async$UM)
case 7:r=e
for(o=J.a7(r),m=s.f;o.u();){q=o.gE(o)
p=B.cje(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mj(A.b("Appel termin\xe9"))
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
break}n.f=new B.bjg(s)
n.r=new B.bjh(s)
n.w=new B.bji(s)
s.z=!0
if(o)s.k(new B.bjj())
s.dx=A.hj(C.c8,new B.bjk(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c8(n,A.x(n).i("c8<1>")).d3(s.gawP())
o=o.w
s.fr=new A.c8(o,A.x(o).i("c8<1>")).d3(new B.bjl())
s.cy=A.hj(C.em,new B.bjm(s))
s.yu()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$UM,w)},
aZl(){var x=this.db
if(x!=null)x.W(0)
this.db=A.df(C.en,new B.biT(this))},
tb(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tb=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tb)
case 10:r=e
j=s.r=B.aCy(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.G3(j.c),$async$tb)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.i2()
i.bxr(j)
B.cxE(s.r)
if(s.a.f)i.a11()
q=B.aCy(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mj(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.grl()
g="ice"
s.a.toString
j=$.ak()
p=j.a21()
o=s.Lt()
x=12
return A.c(p,$async$tb)
case 12:n=e
m=B.cFM(n)
x=15
return A.c(o,$async$tb)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.biW(s))
x=16
return A.c(A.fq(C.oL,null,y.z),$async$tb)
case 16:if(s.c==null){x=1
break}s.mj(null)
x=1
break
case 14:s.aZl()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.x4(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$tb)
case 17:j.f=new B.biX(s)
j.r=new B.biY(s)
j.w=new B.biZ(s)
if(s.c==null){x=1
break}s.k(new B.bj_(s))
i.bEZ()
s.dx=A.hj(C.c8,new B.bj0(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c8(i,A.x(i).i("c8<1>")).d3(s.gawP())
i=j.w
s.fr=new A.c8(i,A.x(i).i("c8<1>")).d3(new B.bj1())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.aD(l)!==0){s.a.toString
$.ak()
j.a0o(C.c.js("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hj(C.em,new B.bj2(s))
s.yu()
u=2
x=6
break
case 4:u=3
f=t
k=A.an(f)
if(s.c==null){x=1
break}A.pr().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aET(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cS?k.a:s.ba0(g)
j.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mj(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$tb,w)},
ba0(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Lt(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Lt=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a8j(),$async$Lt)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.H3(!1),$async$Lt)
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
return A.j($async$Lt,w)},
a8j(){var x=0,w=A.k(y.y),v,u=this
var $async$a8j=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azM(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a8j,w)},
yu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.bV("/messagerie/appels/"+s.r+"/signaux"),$async$yu)
case 7:r=e
for(p=J.a7(r);p.u();){q=p.gE(p)
s.awQ(B.cje(q))}u=2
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
return A.j($async$yu,w)},
awQ(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.MD(d)
break
case"reponse":if(!t.a.f)return
v=B.cyA(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_n(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.bjo(t),y.a).fO(new B.bjp(t))
break
case"candidat_ice":u=B.cUQ(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a_d(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.K_()
break
case"refuse":t.mj(A.b("Appel refus\xe9"))
break
case"annule":t.mj(A.b("Appel annul\xe9"))
break
case"termine":t.mj(A.b("Appel termin\xe9"))
break}},
K_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$K_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qI(),$async$K_)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.biS(s))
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
return A.c(q.Ft(),$async$K_)
case 14:r=e
if(s.c!=null&&!s.y)s.Wo("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mj(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$K_,w)},
MD(d){return this.bj1(d)},
bj1(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$MD=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cyA(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qI(),$async$MD)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bjc(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bjd(s))
$.i2().aCX("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fu(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$MD)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Yx()
s.Wo("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mj(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$MD,w)},
Yx(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.W(0)
t=u.fx
t===$&&A.e()
t.d7()
u.k(new B.bj9(u,!1))
t=$.i2()
t.bHo()
s=u.Q
t.agY(u.as,s)
B.cln()
case 1:return A.i(v,w)}})
return A.j($async$Yx,w)},
yn(d,e,f){return this.b0f(d,e,f)},
Wo(d,e){return this.yn(d,e,!0)},
b0f(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$yn=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aAO(t.r,e,d),$async$yn)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mj(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$yn,w)},
Mr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Mr=A.f(function(d,e){if(d===1){t=e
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
q=$.ak()
x=9
return A.c(q.Q0(r,"termine"),$async$Mr)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.azF()
$.i2().Hq()
r=s.c
if(r!=null)A.K(r,!1).bs()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Mr,w)},
aug(){var x=this
if(!x.x||x.y)return
$.i2().bJ7()
x.k(new B.bja(x))
$.aS.aJ$.push(new B.bjb(x))},
mj(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.W(0)
x=v.fx
x===$&&A.e()
x.d7()
x=v.r
if(x.length!==0){v.a.toString
w=$.ak()
w.Q0(x,"termine").fO(new B.bjn())}if(d!=null&&v.c!=null)v.c.C(y.q).f.H(A.S(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.azF()
$.i2().Hq()
x=v.c
if(x!=null)A.K(x,!1).bs()},
UW(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a7l(u),$async$UW)
case 2:if(v.c!=null)v.k(new B.biO(v,u))
$.i2().agY(v.as,u)
return A.i(null,w)}})
return A.j($async$UW,w)},
UV(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.UN(!v.as),$async$UV)
case 2:u=$.i2()
t=v.Q
u.agY(v.as,t)
return A.i(null,w)}})
return A.j($async$UV,w)},
UN(d){return this.aSh(d)},
aSh(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$UN=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Il(d),$async$UN)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.an(o)
A.pr().$1("Appel : haut-parleur impossible : "+A.aET(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.biL(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$UN,w)},
Cc(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Cc=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.EK(),$async$Cc)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.TL(!0),$async$Cc)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.biM(u))
$.i2().aCW(!0)
u.Wo("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.TL(q),$async$Cc)
case 7:if(u.c!=null)u.k(new B.biN(u,q))
$.i2().aCW(q)
case 1:return A.i(v,w)}})
return A.j($async$Cc,w)},
Je(){var x=0,w=A.k(y.H),v=this,u
var $async$Je=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a_x(),$async$Je)
case 2:return A.i(null,w)}})
return A.j($async$Je,w)},
avW(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.i2()
if(w.x){u=A.b(v)
x=C.d.ar(w.cx.a,1e6)
return u+" "+(C.c.b7(C.d.l(C.d.ar(x,60)),2,"0")+":"+C.c.b7(C.d.l(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UX(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$UX=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.EK(),$async$UX)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.biR(u))
$.i2().aCX("video")
u.Wo("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$UX,w)},
IV(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$IV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.U5(),$async$IV)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c2(s)?A.b("Statistiques indisponibles pour cet appel."):B.cxO(s)
t=u.c
t.toString
x=4
return A.c(A.bL(null,null,!0,null,new B.biK(r),t,null,!0,y.H),$async$IV)
case 4:case 1:return A.i(v,w)}})
return A.j($async$IV,w)},
Jh(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Jh=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.EQ(),$async$Jh)
case 5:if(u.c!=null)u.k(new B.biP())
x=1
break
case 4:x=6
return A.c(t.AM(),$async$Jh)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.biQ())
case 1:return A.i(v,w)}})
return A.j($async$Jh,w)},
bds(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayx,u,u,new B.bj4(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d1,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.aw0:D.avW,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bj5(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayv,u,u,new B.bj6(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d1,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayg,u,u,new B.bj7(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dQ(D.tT,new B.bj8(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oO(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ed(p,A.agA(o.e,!1,C.xL),C.z,!1,p,q.gamj(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b_)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bf(A.z(A.a([new B.Od(x,v,u,56,p),C.V,B.cwy(x,22),C.u,A.d(q.avW(),p,p,p,p,p,D.zd,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.Em(0,x)],y.p)
if(q.ch)x.push(A.e3(p,A.iR(A.P(12),A.agA(o.d,!0,C.xL),C.aD),160,p,p,16,16,110))
if(q.ch)x.push(A.e3(p,new A.ag(36,36,A.aI(!1,D.ayw,C.l,p,C.p,p,p,p,p,q.gamj(),p,A.cA(C.agO,p,p,p,p,C.P,C.co,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.e3(p,new B.a_i(q.gauf(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.e3(24,B.cuy(q.ay,!0,v,o,q.gamn(),q.gami(),q.gamk(),q.gaml(),q.gasL(),q.gatV(),!0),p,p,0,0,p,p))
x=A.ef(C.bh,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.e3(p,A.oL(A.agA(o.e,!1,C.qn),0),1,p,0,p,0,1))
if(q.x)v.push(A.e3(p,new B.a_i(q.gauf(),p),p,p,16,p,16,p))
o=B.cwy(q.a.e,24)
u=A.d(q.avW(),p,p,p,p,p,D.zd,C.a0,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bf(new B.Od(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.V,o,C.u,new A.I(C.p_,u,p),t,B.cuy(q.ay,!1,r,s,q.gamn(),q.gami(),q.gamk(),q.gaml(),q.gasL(),q.gatV(),q.x),C.V],x),C.n,C.h,C.k))
v=A.ef(C.bh,v,C.m,C.bk,p)
o=v}return A.KN(w,A.dk(p,C.j,A.ee(!0,o,C.P,!0),p,p),new B.bjq(q),y.K)}}
B.amU.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.a_(new B.A3(C.vm,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aw2:D.aw3,q=A.b("Appel vid\xe9o")
r=A.a_(new B.A3(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.avM:D.avL
w=y.p
q=A.U(A.a([s,r,A.a_(new B.A3(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.z(A.a([q,C.V,A.U(A.a([A.a_(new B.A3(C.Ep,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.A3(C.vf,!1,A.b("Terminer"),v.as,C.bJ,u),1),D.asv],w),C.n,u,C.h,C.k,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.X(D.tT,u,u,t,u,u,C.w),u,u,u,C.oZ,D.amw,u,u,u)}}
B.a_i.prototype={
v(d){var x=null
return A.z(A.a([new A.ag(48,48,A.aI(!1,D.ayf,C.l,x,C.p,x,x,x,x,this.c,x,A.cA(C.i8,x,x,x,x,C.P,C.co,x,x)),x),C.Y,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Wa,x,x,x)],y.p),C.n,C.h,C.G)}}
B.A3.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.i8
if(!r)x=C.i
else x=u.d?C.j:C.i
r=u.f
w=r==null?0.4:1
v=A.cA(s,t,t,t,t,C.P,C.co,t,t)
return A.oL(A.z(A.a([new A.ag(72,72,A.aI(!1,A.ax(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bjA,C.a0,t,t)],y.p),C.n,C.h,C.G),w)}}
B.Od.prototype={
O(){return new B.as9(null,null)}}
B.as9.prototype={
V(){var x,w=this
w.Z()
x=A.cB(null,A.cO(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Sm(0,!0)
w.d!==$&&A.b1()
w.d=x},
aU(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cO(0,0,x?1100:2400,0)
w.Sm(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aOF()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jh(v,x,v,v,t):A.jh(C.t,v,A.d(B.cy5(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ag(r,r,A.hO(q,new B.bY5(w,s),u),v)}}
B.a7d.prototype={
m(){var x=this,w=x.aZ$
if(w!=null)w.R(0,x.gej())
x.aZ$=null
x.a4()},
bN(){this.co()
this.cc()
this.ek()}}
B.b4m.prototype={
gaEu(){return this.e},
gaBn(){return this.c},
H3(d){return this.bH4(!1)},
bH4(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$H3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jN(0),$async$H3)
case 3:$.aAp()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.TY().Bl(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$H3)
case 4:q=f
u.b=q
t.sBz(0,q)
case 1:return A.i(v,w)}})
return A.j($async$H3,w)},
x4(d,e){return this.bHX(d,!1)},
bHX(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$x4=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jN(0),$async$x4)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.H3(!1),$async$x4)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aAp().aeV(d,A.B(y.N,y.z)),$async$x4)
case 6:t=v.a=g
s=u.I8(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a_a(0,p,u),$async$x4)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.DH(),$async$x4)
case 11:t.e=new B.b4o(v)
t.Q=new B.b4p(v)
t.d=new B.b4q(v)
return A.i(null,w)}})
return A.j($async$x4,w)},
aZ5(d){var x,w,v,u=this
u.c=d
x=d.oO(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBz(0,d)
u.J6()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBz(0,d)
v=u.r
if(v!=null)v.$0()}}},
J6(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$J6=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Tg(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aWL(n,s),$async$J6)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.an(l)
A.pr().$1("Appel : volume distant impossible : "+A.aET(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$J6,w)},
DH(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$DH=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Z(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cLq(o)
m=B.cLp(o)
B.cLo(o)
r=new B.b_6(m)
q=r.d
if(q==null||J.aD(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Io(r),$async$DH)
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
return A.j($async$DH,w)},
Ft(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Ft=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.ap("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a0D(0),$async$Ft)
case 3:t=e
x=4
return A.c(s.Im(0,t),$async$Ft)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ft,w)},
Fu(d){return this.bwN(d)},
bwN(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.ap("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Ip(0,new B.Ev(d.h(0,"sdp"),d.h(0,"type"))),$async$Fu)
case 3:x=4
return A.c(s.a0A(0),$async$Fu)
case 4:t=f
x=5
return A.c(s.Im(0,t),$async$Fu)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fu,w)},
a_n(d){return this.bsd(d)},
bsd(d){var x=0,w=A.k(y.H),v=this,u
var $async$a_n=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.ap("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Ip(0,new B.Ev(d.h(0,"sdp"),d.h(0,"type"))),$async$a_n)
case 2:return A.i(null,w)}})
return A.j($async$a_n,w)},
a_d(d){return this.brU(d)},
brU(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$a_d=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a_4(new B.L3(A.ac(d.h(0,"candidate")),A.ac(d.h(0,"sdpMid")),A.ea(d.h(0,"sdpMLineIndex")))),$async$a_d)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_d,w)},
a7l(d){return this.aIJ(d)},
aIJ(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a7l=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Tg(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slA(0,t)
return A.i(null,w)}})
return A.j($async$a7l,w)},
Il(d){return this.aIw(d)},
aIw(d){var x=0,w=A.k(y.H),v=this
var $async$Il=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aeP(d),$async$Il)
case 2:v.CW=d
x=3
return A.c(v.J6(),$async$Il)
case 3:return A.i(null,w)}})
return A.j($async$Il,w)},
TL(d){return this.aIn(d)},
aIn(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$TL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oO(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slA(0,d)
return A.i(null,w)}})
return A.j($async$TL,w)},
a_x(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$a_x=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oO(0)
if(s==null)s=D.HM
if(s.length===0){x=1
break}x=3
return A.c(B.ci3(C.b.gP(s)),$async$a_x)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_x,w)},
qI(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qI=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.oO(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAp()
m=y.N
l=y.S
x=7
return A.c(new B.TY().Bl(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qI)
case 7:r=a2
q=J.cnC(r)
if(J.aD(q)===0){v=!1
x=1
break}p=J.fD(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dV(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cF(m,y.H),$async$qI)
case 8:s.d.sBz(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cDq(e,p,m),$async$qI)
case 9:o=a2
s.as=o
x=10
return A.c(s.DH(),$async$qI)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cnB(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8v(n)
if(!i.b(g)){f=new A.aL($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qI)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qI,w)},
EK(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$EK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qI(),$async$EK)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Ft(),$async$EK)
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
return A.j($async$EK,w)},
AM(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AM=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.co()===C.b6){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAp()
x=7
return A.c(new B.TY().HW(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$AM)
case 7:q=a3
p=J.cnC(q)
if(J.aD(p)===0){v=!1
x=1
break}o=J.fD(p)
l=s.b
k=l==null?null:l.oO(0)
n=k==null?D.HM:k
s.ax=J.aD(n)!==0?J.fD(n):null
x=8
return A.c(r.a5A(o),$async$AM)
case 8:s.at=q
s.ay=!0
s.d.sBz(0,q)
x=9
return A.c(s.DH(),$async$AM)
case 9:o.c=new B.b4n(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cnB(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8v(m)
if(!g.b(e)){d=new A.aL($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$AM)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$AM,w)},
EQ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a5A(q),$async$EQ)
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
o=o==null?null:o.I8(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8v(p)
if(!k.b(i)){h=new A.aL($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$EQ)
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
s.d.sBz(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EQ,w)},
U5(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$U5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.az
x=1
break}u=4
x=7
return A.c(J.cDN(o),$async$U5)
case 7:r=e
q=B.cZi(r,s.Q)
s.Q=q
A.pr().$1("Appel : statistiques : "+B.cxO(q))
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$U5,w)},
h8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.I8(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8v(r)
if(!m.b(k)){j=new A.aL($.aQ,n)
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
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.aeP(!1),$async$h8)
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
p=p==null?null:p.aw(0)
x=20
return A.c(y.x.b(p)?p:A.cF(p,y.H),$async$h8)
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
p=p==null?null:p.I8(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8v(q)
if(!m.b(k)){j=new A.aL($.aQ,n)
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
case 27:case 22:p.length===o||(0,A.H)(p),++l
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
B.aa8.prototype={
gbuN(){return this.b!=null&&!this.e},
a0o(d,e){return this.buO(d,e)},
buO(d,e){var x=0,w=A.k(y.H),v=this
var $async$a0o=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.J5(),$async$a0o)
case 2:return A.i(null,w)}})
return A.j($async$a0o,w)},
J5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$J5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aD(r)===0){x=1
break}u=4
q=B.cEa(B.ch3(A.cv(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$J5)
case 7:s.f=0
p=s.y
if(p!=null&&J.aD(p)!==0)try{o=y.N
q.gkz().a.F(0,C.a7.ez(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dd(o,A.x(o).i("dd<1>")).bw(s.gbi6(),!0,s.gbgo(),new B.aFT(s))
u=2
x=6
break
case 4:u=3
m=t
s.abF()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J5,w)},
bi7(d){var x,w,v,u
try{x=C.a7.cL(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cje(w))}catch(u){}},
abF(){var x,w=this,v=w.c
if(v!=null)v.W(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNi[v]
w.f=v+1
v=w.d
if(v!=null)v.W(0)
w.d=A.df(A.cO(0,0,0,x),new B.aFU(w))},
Fy(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Fy=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.W(0)
s=t.c
s=s==null?null:s.W(0)
x=2
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$Fy)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkz().aw(0)
x=7
return A.c(y._.b(s)?s:A.cF(s,y.z),$async$Fy)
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
return A.j($async$Fy,w)}}
B.ae0.prototype={
wP(d){return this.bE4(d)},
bE4(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wP=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.Q8(!1,!1):r).aV(0),$async$wP)
case 6:r=t.a
r.toString
x=7
return A.c(r.uW(A.x3(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$wP)
case 7:x=8
return A.c(t.a.jx(C.Nk),$async$wP)
case 8:x=9
return A.c(t.a.iP(1),$async$wP)
case 9:t.a.eo(0).fO(new B.aRo(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.an(p)
A.pr().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wP,w)},
d7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$d7)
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
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$h8)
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
B.aZW.prototype={
aeV(d,e){return this.bwp(d,e)},
bwp(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$aeV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.B(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.ic(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.n(s)
v=B.cLn(C.dw.gol().bf(new A.fx(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aeV,w)}}
B.q8.prototype={
Tg(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dx(w,A.a5(w).i("dx<1,aK>"))
J.hb(w,new B.aUS(x))
return x},
oO(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dx(w,A.a5(w).i("dx<1,aK>"))
J.hb(w,new B.aUT(x))
return x},
I8(d){var x=A.G(this.Tg(0),!0,y.G)
C.b.t(x,this.oO(0))
return x}}
B.aet.prototype={
aQ7(d){var x=this,w=x.d
w.addEventListener("ended",A.ca(new B.aUP(x)))
w.addEventListener("mute",A.ca(new B.aUQ(x)))
w.addEventListener("unmute",A.ca(new B.aUR(x)))},
slA(d,e){this.d.enabled=e},
a_o(d,e){return this.bsg(0,e)},
bsg(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_o=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dT(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a_o)
case 2:return A.i(null,w)}})
return A.j($async$a_o,w)},
aV(d){var x=0,w=A.k(y.H),v=this
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aV,w)}}
B.TY.prototype={
Bl(d,e){return this.aHw(0,e)},
aHw(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bl=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cXf())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fN(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aUD())
e.ce(0,"audio",new B.aUE())}catch(a0){A.r8("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.ff(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.hb(s,new B.aUF(r))
J.fN(e.h(0,"audio"),"optional")
J.n6(e.h(0,"audio"),r)}}catch(a0){q=A.an(a0)
p=A.bD(a0)
A.r8("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dT(o.getUserMedia(h.a(n)),h),$async$Bl)
case 10:m=a2
v=new B.q8(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dT(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bl)
case 11:l=a2
v=new B.q8(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.an(f)
i=J.n(k)
throw A.p("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Bl,w)},
HW(d){return this.aGV(d)},
aGV(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HW=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dT(s.getDisplayMedia(n.a(r)),n),$async$HW)
case 10:q=f
v=new B.q8(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.ce(A.Z(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dT(n.getUserMedia({video:m,audio:l}),y.m),$async$HW)
case 11:p=f
v=new B.q8(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.an(j)
n=J.n(o)
throw A.p("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HW,w)}}
B.agx.prototype={
aQh(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.ca(new B.aZY(x)))
w.addEventListener("icecandidate",A.ca(new B.aZZ(x)))
w.addEventListener("iceconnectionstatechange",A.ca(new B.b__(x)))
w.onicegatheringstatechange=A.ca(new B.b_0(x))
w.addEventListener("signalingstatechange",A.ca(new B.b_1(x)))
if(!$.cmk())w.addEventListener("connectionstatechange",A.ca(new B.b_2(x)))
w.addEventListener("negotiationneeded",A.ca(new B.b_3(x)))
w.addEventListener("track",A.ca(new B.b_4(x)))},
a0D(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0D=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dT(s.createOffer(y.m.a(A.ce(A.B(y.N,y.z)))),y.A),$async$a0D)
case 3:t=f
v=new B.Ev(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0D,w)},
a0A(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0A=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dT(s.createAnswer(y.m.a(A.ce(A.B(y.N,y.z)))),y.A),$async$a0A)
case 3:t=f
v=new B.Ev(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0A,w)},
Im(d,e){return this.aID(0,e)},
aID(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Im=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dT(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Im)
case 2:return A.i(null,w)}})
return A.j($async$Im,w)},
Ip(d,e){return this.aIT(0,e)},
aIT(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ip=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dT(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ip)
case 2:return A.i(null,w)}})
return A.j($async$Ip,w)},
a_4(d){return this.brq(d)},
brq(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$a_4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dT(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_4)
case 2:return A.i(null,w)}})
return A.j($async$a_4,w)},
Ts(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Ts=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dT(r.getStats(),y.m),$async$Ts)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7D(new B.b_5(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ts,w)},
aw(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dV(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aw,w)},
a_a(d,e,f){return this.brN(0,e,f)},
brN(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$a_a=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agz(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_a,w)}}
B.agz.prototype={
a5A(d){return this.bJB(d)},
bJB(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5A=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.an(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a5A,w)},
Io(d){return this.aIL(d)},
aIL(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Io=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("aj<1,as<o,@>>")
n=A.ce(A.G(new A.aj(o,new B.b_a(),n),!0,n.i("aC.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dT(p.setParameters(r),y.X),$async$Io)
case 7:x=8
return A.c(A.dV(!0,y.y),$async$Io)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.an(l)
if(y.L.b(p)){q=p
throw A.p("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Io,w)}}
B.cj2.prototype={
aV(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.an(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.p("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.i(null,w)}})
return A.j($async$aV,w)}}
B.Wg.prototype={
saDa(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Gh()
if(x!=null)x.style.objectFit=e},
gbJw(){return this.z!=null},
gbLR(){return"RTCVideoRenderer-"+this.Q},
awX(){var x=this,w=x.Gh(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azT(u,x.z!=null,0,t))},
sBz(d,e){var x,w,v,u,t=this
if(e==null){x=t.Gh()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.oO(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a7(y.l.b(x)?x:new A.dx(x,A.a5(x).i("dx<1,aK>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.Tg(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a7(y.l.b(x)?x:new A.dx(x,A.a5(x).i("dx<1,aK>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b05()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Gh()
if(u!=null){u.srcObject=t.x
x=t.Gh()
x.toString
t.am0(x)}t.sp(0,t.a.bvk(t.z!=null))},
b05(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Gh(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].W(0)
q=u.Gh()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eR()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jN(d){var x=0,w=A.k(y.H),v=this
var $async$jN=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Hc()
$.rb().uy("RTCVideoRenderer-"+v.Q,new B.b_g(v),!0)
return A.i(null,w)}})
return A.j($async$jN,w)},
am0(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.acE.prototype={
aPQ(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.b1()
x.a=new B.a1g(d,x,new A.bv(new A.aL(w,y.c),y.u),e)
if(f.a.giZ())f.a=new B.Y6(g.i("@<0>").aX(g).i("Y6<1,2>")).ie(f.a)
w=A.iG(null,new B.aNR(f,x),null,!0,g)
x.b!==$&&A.b1()
x.b=w},
asB(){var x,w
this.d=!0
x=this.c
if(x!=null)x.W(0)
w=this.b
w===$&&A.e()
w.aw(0)}}
B.a1g.prototype={
F(d,e){if(this.e)throw A.p(A.ap("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
e3(d,e){if(this.e)throw A.p(A.ap("Cannot add event after closing."))
if(this.d)return
this.b35(d,e)},
hm(d){return this.e3(d,null)},
b35(d,e){var x=this
if(x.w){x.a.a.e3(d,e)
return}x.c.ki(d,e)
x.asC()
x.b.asB()
x.a.a.aw(0).fO(new B.bnA())},
aw(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.asB()
x.c.d8(0,x.a.a.aw(0))}return x.c.a},
asC(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dt(0)
return},
$ieS:1}
B.aj5.prototype={}
B.aj6.prototype={}
B.B8.prototype={
anB(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.HY(d,e))
x.aw(0)},
ajD(d){var x
if((this.b.b&4)!==0)throw A.p(B.cjL())
x=A.ce(d)
x.toString
this.a.send(x)},
zH(d,e,f){return this.buq(0,e,f)},
buq(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zH=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.cjL())
u.aw(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zH,w)},
$icjK:1}
B.w7.prototype={}
B.Mg.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Mg&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hx.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hx&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hI(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HY.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HY&&e.a===this.a&&e.b===this.b},
gG(d){return A.hI([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.MQ.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ic0:1}
B.MP.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aB1.prototype={
gkz(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aW()
v=w.w=new B.axz(w,x)}return v},
aPA(d){d.iL(0,new B.aB5(this),new B.aB6(this),y.a)}}
B.axz.prototype={
aw(d){var x=this.b
x.e=x.d=null
return this.aKL(0)}}
B.akI.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ic0:1}
B.z5.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Wc.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.z3.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oV.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.z4.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZV.prototype={}
B.U_.prototype={}
B.K0.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aUB.prototype={}
B.L3.prototype={}
B.Wd.prototype={}
B.cj1.prototype={}
B.agy.prototype={}
B.L4.prototype={}
B.L2.prototype={}
B.b_6.prototype={}
B.We.prototype={}
B.b_b.prototype={}
B.Ev.prototype={}
B.Yw.prototype={}
B.Wf.prototype={}
B.Wh.prototype={
azT(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Wh(x,w,v)},
bvk(d){return this.azT(null,d,null,null)},
l(d){var x=this
return A.ai(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(LM)","bU(L3)","bU(Wf)","bU(oV)","~(@)","q8(@)","L2(aK)","as<o,@>(L4)","bU(cjK)","~(w7)"])
B.b5I.prototype={
$0(){return J.cDt(this.a.bm())},
$S:1}
B.b5J.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.an(v)
if(y.i.b(u)){x=u
w=A.bD(v)
this.b.e3(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cd1.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.ez(A.Z(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cd0.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCz.prototype={
$1(d){if(d==null)return null
return A.bp(J.n(d))},
$S:93}
B.bjs.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjr())},
$S:0}
B.bjr.prototype={
$0(){},
$S:0}
B.bjg.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:150}
B.bjh.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjf(x))},
$S:0}
B.bjf.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bji.prototype={
$0(){this.a.mj(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjj.prototype={
$0(){},
$S:0}
B.bjk.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bje(x,w))},
$S:27}
B.bje.prototype={
$0(){return this.a.cx=new A.aE(Date.now(),0,!1).e4(this.b)},
$S:0}
B.bjl.prototype={
$1(d){},
$S:243}
B.bjm.prototype={
$1(d){this.a.yu()},
$S:27}
B.biT.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yn("annule",C.az,!1)
x.mj(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.biW.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.biX.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:150}
B.biY.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.biV(x))},
$S:0}
B.biV.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biZ.prototype={
$0(){this.a.mj(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bj_.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bj0.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.biU(x,w))},
$S:27}
B.biU.prototype={
$0(){return this.a.cx=new A.aE(Date.now(),0,!1).e4(this.b)},
$S:0}
B.bj1.prototype={
$1(d){},
$S:243}
B.bj2.prototype={
$1(d){this.a.yu()},
$S:27}
B.bjo.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Yx()},
$S:36}
B.bjp.prototype={
$1(d){this.a.mj(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.biS.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjc.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjd.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bj9.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aE(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bja.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bjb.prototype={
$1(d){var x=this.a.c
if(x!=null)A.K(x,!1).bs()},
$S:7}
B.bjn.prototype={
$1(d){return A.B(y.N,y.z)},
$S:229}
B.biO.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.biL.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.biM.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.biN.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.biR.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.biK.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d1,x,x,x),v=this.a,u=A.d4(A.d(v,x,x,x,x,x,C.d1,x,x,x),x,C.z,x,x,x,C.F)
return A.bZ(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biI(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biJ(v,d),x,x)],y.p),D.tT,u,x,w)},
$S:9}
B.biI.prototype={
$0(){return A.K(this.a,!1).bs()},
$S:0}
B.biJ.prototype={
$0(){var x,w,v=null
A.rp(new A.oj(this.a))
x=this.b
A.K(x,!1).bs()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.H(A.S(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.biP.prototype={
$0(){},
$S:0}
B.biQ.prototype={
$0(){},
$S:0}
B.bj4.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.Je()},
$S:0}
B.bj5.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.Jh()},
$S:0}
B.bj6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.IV()},
$S:0}
B.bj7.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).dv().bi(0,new B.bj3(x),y.H)},
$S:0}
B.bj3.prototype={
$1(d){return this.a.aug()},
$S:5}
B.bj8.prototype={
$1(d){return A.ee(!0,A.z(this.a,C.n,C.h,C.G),C.P,!0)},
$S:66}
B.bjq.prototype={
$2(d,e){if(!d)this.a.Mr()},
$S:266}
B.bY5.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.ctR(A.T(u,u,C.l,u,u,new A.X(u,u,A.b9(C.t.aG(t*(1-s)),C.v,3),u,u,u,C.b1),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.X(u,u,A.b9(C.t,C.v,2),u,u,u,C.b1),u,w,u,u,u,u,u,w)
e.toString
return A.ef(C.Z,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1241}
B.cdt.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aI(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1242}
B.b4o.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4p.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aZ5(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4q.prototype={
$1(d){var x
if(d===D.Sa){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4n.prototype={
$0(){var x=this.a
if(x.ay){x.EQ()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aFT.prototype={
$1(d){return this.a.abF()},
$S:24}
B.aFU.prototype={
$0(){var x=this.a
if(!x.e)x.J5()},
$S:0}
B.ced.prototype={
$1(d){return d.length!==0},
$S:6}
B.aRo.prototype={
$1(d){A.pr().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aUS.prototype={
$1(d){return this.a.push(B.cip(d))},
$S:24}
B.aUT.prototype={
$1(d){return this.a.push(B.cip(d))},
$S:24}
B.aUP.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aUQ.prototype={
$1(d){},
$S:28}
B.aUR.prototype={
$1(d){},
$S:28}
B.aUD.prototype={
$0(){return!1},
$S:51}
B.aUE.prototype={
$0(){return!1},
$S:51}
B.aUF.prototype={
$1(d){J.hb(d,new B.aUC(this.a))},
$S:150}
B.aUC.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.aZY.prototype={
$1(d){},
$S:28}
B.aZZ.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.L3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b__.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cWQ(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cmk())switch(w.cx.a){case 0:w.cy=D.Sf
break
case 1:w.cy=D.Sg
break
case 3:w.cy=D.Sh
break
case 5:w.cy=D.Sd
break
case 6:w.cy=D.Se
break
case 7:w.cy=D.xJ
break
default:break}},
$S:33}
B.b_0.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cWR(w.iceGatheringState)},
$S:33}
B.b_1.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cZA(w.signalingState)},
$S:33}
B.b_2.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cYV(w.connectionState)},
$S:33}
B.b_3.prototype={
$1(d){},
$S:33}
B.b_4.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cip(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dx(w,A.a5(w).i("dx<1,aK>"))
v=J.cN(w,new B.aZX(v),y.h)
u.$1(new B.Wf(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aZX.prototype={
$1(d){return new B.q8(d,this.a.as)},
$S:z+7}
B.b_5.prototype={
$2(d,e){var x,w,v=y.M.a(A.GT(d)),u=A.B(y.N,y.z)
for(x=v.ge5(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Yw(d.type,u))},
$S:1243}
B.b_9.prototype={
$1(d){var x="id",w=y.f.a(A.GT(d)),v=J.dD(w)
if(v.ag(w,x))v.j(w,x,C.f.B(A.im(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.L2()},
$S:z+8}
B.b_8.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GT(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bz(j)
x=d.maxFramerate
x=x==null?o:A.bz(x)
w=d.minBitrate
w=w==null?o:A.bz(w)
v=d.numTemporalLayers
v=v==null?o:A.bz(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bz(t)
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
k=B.cz2(p.h(0,"priority"))
l=k==null?D.xK:k
this.a.push(new B.L4(q,r,s,u,t,v,w,x,j,l,B.cz2(p.h(0,"networkPriority"))))},
$S:24}
B.b_7.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bz(v)
u=d.parameters
u=u==null?s:A.GT(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agy())},
$S:24}
B.b_a.prototype={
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
x=$.cDh()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cen.prototype={
$1(d){return J.is(self.window.navigator.userAgent,A.by(d,!1,!1))},
$S:6}
B.b_g.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].W(0)
C.b.af(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.am0(t)
v=y.bU.c
w.push(A.il(t,"canplay",new B.b_c(x),!1,v))
w.push(A.il(t,"resize",new B.b_d(x),!1,v))
w.push(A.il(t,"error",new B.b_e(t),!1,v))
w.push(A.il(t,"ended",new B.b_f(),!1,v))
return t},
$S:173}
B.b_c.prototype={
$1(d){this.a.awX()},
$S:24}
B.b_d.prototype={
$1(d){this.a.awX()},
$S:24}
B.b_e.prototype={
$1(d){var x,w,v=this.a.error
A.r8("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.No.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oO(x,C.Nn.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.b_f.prototype={
$1(d){},
$S:24}
B.aNR.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ip(w.glq(w),new B.aNQ(v),w.gtL())},
$S:0}
B.aNQ.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.asC()
x=x.b
x===$&&A.e()
x.aw(0)},
$S:0}
B.bnA.prototype={
$1(d){},
$S:25}
B.aEM.prototype={
$1(d){this.a.d8(0,this.b)},
$S:28}
B.aEN.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i2(new B.MQ("Failed to connect WebSocket"))
else this.b.anB(1006,"error")},
$S:28}
B.aEO.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.Mg(A.bH(x))
else if(typeof x==="object"&&A.cqV(y.m.a(x),"ArrayBuffer"))w.b=new B.Hx(A.Kb(y.R.a(x),0,null))
else throw A.p(A.ap("unexpected message type: "+J.aP(x).l(0)))
v.F(0,w.bm())},
$S:23}
B.aEP.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.anB(d.code,d.reason)},
$S:28}
B.aB5.prototype={
$1(d){var x=d.b,w=this.a
new A.dd(x,A.x(x).i("dd<1>")).d3(new B.aB2(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dd(x,A.x(x).i("dd<1>")).bEp(new B.aB3(d),new B.aB4(w,d))
w.f.dt(0)},
$S:z+10}
B.aB2.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Mg
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.Hx
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.HY){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aw(0)}}},
$S:z+11}
B.aB3.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aF(B.cjL())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ajD(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ajD(new Uint8Array(A.bN(u)))
break $label1$1}t=A.be("Cannot send "+J.aP(d).l(0))
throw A.p(t)}}catch(r){if(!(A.an(r) instanceof B.MP))throw r}},
$S:20}
B.aB4.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zH(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.an(q) instanceof B.MP))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aB6.prototype={
$1(d){var x,w=d instanceof A.Zh?d:new B.akI(J.n(d)),v=this.a
v.f.i2(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hm(w)
v=v.a
v===$&&A.e()
v.aw(0)},
$S:33};(function aliases(){var x=B.Iy.prototype
x.aKL=x.aw
x=B.a7d.prototype
x.aOF=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0x.prototype,"gawP","awQ",2)
w(v,"gatV","Mr",0)
w(v,"gauf","aug",1)
w(v,"gaml","UW",0)
w(v,"gamk","UV",0)
w(v,"gami","Cc",0)
w(v,"gamj","Je",0)
w(v,"gamn","UX",0)
w(v,"gasL","bds",1)
x(v=B.aa8.prototype,"gbi6","bi7",6)
w(v,"gbgo","abF",1)
w(B.Wg.prototype,"gdC","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Iy,B.aCx,B.LM,B.aas,B.b4m,B.aa8,B.ae0,B.aZV,B.U_,B.K0,B.aUB,B.Wd,B.We,B.b_b,B.aj6,B.a1g,B.aj5,B.B8,B.w7,B.MQ,B.akI,B.L3,B.cj1,B.agy,B.L4,B.L2,B.b_6,B.Ev,B.Yw,B.Wf,B.Wh])
v(B.Y6,A.hh)
w(A.Bk,[B.b5I,B.cd0,B.bjs,B.bjr,B.bjh,B.bjf,B.bji,B.bjj,B.bje,B.biT,B.biW,B.biY,B.biV,B.biZ,B.bj_,B.biU,B.biS,B.bjc,B.bjd,B.bj9,B.bja,B.biO,B.biL,B.biM,B.biN,B.biR,B.biI,B.biJ,B.biP,B.biQ,B.bj4,B.bj5,B.bj6,B.bj7,B.b4n,B.aFU,B.aUD,B.aUE,B.aNR,B.aNQ,B.aB4])
w(A.rq,[B.b5J,B.cd1,B.aCz,B.bjg,B.bjk,B.bjl,B.bjm,B.biX,B.bj0,B.bj1,B.bj2,B.bjo,B.bjp,B.bjb,B.bjn,B.biK,B.bj3,B.bj8,B.cdt,B.b4o,B.b4p,B.b4q,B.aFT,B.ced,B.aRo,B.aUS,B.aUT,B.aUP,B.aUQ,B.aUR,B.aUF,B.aZY,B.aZZ,B.b__,B.b_0,B.b_1,B.b_2,B.b_3,B.b_4,B.aZX,B.b_9,B.b_8,B.b_7,B.b_a,B.cen,B.b_g,B.b_c,B.b_d,B.b_e,B.b_f,B.bnA,B.aEM,B.aEN,B.aEO,B.aEP,B.aB5,B.aB2,B.aB3,B.aB6])
w(A.a0,[B.rz,B.Od])
w(A.a1,[B.a0x,B.a7d])
w(A.R0,[B.bjq,B.bY5,B.aUC,B.b_5])
w(A.a4,[B.amU,B.a_i,B.A3])
v(B.as9,B.a7d)
v(B.aZW,B.aZV)
v(B.q8,B.U_)
v(B.aet,B.K0)
v(B.TY,B.aUB)
v(B.agx,B.Wd)
v(B.agz,B.We)
v(B.cj2,B.b_b)
v(B.Wg,A.dP)
w(B.aj6,[B.acE,B.aB1])
w(B.w7,[B.Mg,B.Hx,B.HY])
v(B.MP,B.MQ)
v(B.axz,B.Iy)
w(A.aoE,[B.z5,B.Wc,B.z3,B.oV,B.z4])
x(B.a7d,A.ey)})()
A.ax8(b.typeUniverse,JSON.parse('{"Iy":{"eS":["1"]},"Y6":{"hh":["1","2"],"hh.S":"1","hh.T":"2"},"Od":{"a0":[],"m":[]},"rz":{"a0":[],"m":[]},"a0x":{"a1":["rz"]},"amU":{"a4":[],"m":[]},"a_i":{"a4":[],"m":[]},"A3":{"a4":[],"m":[]},"as9":{"a1":["Od"]},"q8":{"U_":[]},"aet":{"K0":[]},"agx":{"Wd":[]},"agz":{"We":[]},"Wg":{"dP":["Wh"],"b0":[]},"a1g":{"eS":["1"]},"B8":{"cjK":[]},"Mg":{"w7":[]},"Hx":{"w7":[]},"HY":{"w7":[]},"MQ":{"c0":[]},"MP":{"c0":[]},"axz":{"eS":["@"]},"akI":{"c0":[]}}'))
A.cvj(b.typeUniverse,JSON.parse('{"Iy":1,"a1g":1,"aj6":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("B8"),L:x("c0"),_:x("av<@>"),x:x("av<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<K0>"),B:x("C<agy>"),O:x("C<L4>"),o:x("C<Yw>"),d:x("C<kl<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<af?>"),m:x("aK"),M:x("TG<af?,af?>"),l:x("J<aK>"),F:x("J<as<o,@>>"),J:x("J<Yw>"),j:x("J<@>"),I:x("J<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("U_"),G:x("K0"),h:x("q8"),R:x("rP"),a:x("bU"),K:x("af"),W:x("L2"),Y:x("Wd"),e:x("We"),v:x("Ev"),Z:x("aj5<af?>"),N:x("o"),i:x("tx"),k:x("h8"),D:x("w7"),U:x("ae<o>"),g:x("dr<LM>"),n:x("dr<~>"),V:x("bv<B8>"),u:x("bv<@>"),w:x("bv<~>"),bU:x("a0E<aK>"),C:x("qX<aK>"),cF:x("aL<B8>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Gv"),y:x("L"),z:x("@"),S:x("w"),A:x("aK?"),cO:x("as<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tT=new A.W(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.agR=new B.aas(C.bn)
D.amw=new A.Q(8,20,8,20)
D.asv=new A.dw(1,C.aM,C.yD,null)
D.avL=new A.a6(58337,"MaterialIcons",null,!1)
D.avM=new A.a6(58341,"MaterialIcons",null,!1)
D.avW=new A.a6(58721,"MaterialIcons",null,!0)
D.aw0=new A.a6(58888,"MaterialIcons",null,!1)
D.aw2=new A.a6(59048,"MaterialIcons",null,!1)
D.aw3=new A.a6(59049,"MaterialIcons",null,!1)
D.ayg=new A.aw(C.vj,null,C.i,null,null)
D.ayf=new A.aw(C.vj,28,C.i,null,null)
D.awc=new A.a6(61044,"MaterialIcons",null,!1)
D.ayv=new A.aw(D.awc,null,C.i,null,null)
D.Ey=new A.a6(58923,"MaterialIcons",null,!1)
D.ayx=new A.aw(D.Ey,null,C.i,null,null)
D.ayw=new A.aw(D.Ey,20,C.i,null,null)
D.aNi=A.a(x([1,2,4,8,16]),A.aA("C<w>"))
D.HM=A.a(x([]),y.Q)
D.NK=new A.fU("FlutterWebRTC.Method",C.bB,null)
D.bau=new B.oV(0,"RTCIceConnectionStateNew")
D.bav=new B.oV(1,"RTCIceConnectionStateChecking")
D.baw=new B.oV(2,"RTCIceConnectionStateCompleted")
D.bax=new B.oV(3,"RTCIceConnectionStateConnected")
D.bay=new B.oV(4,"RTCIceConnectionStateCount")
D.Sa=new B.oV(5,"RTCIceConnectionStateFailed")
D.baz=new B.oV(6,"RTCIceConnectionStateDisconnected")
D.Sb=new B.oV(7,"RTCIceConnectionStateClosed")
D.Sc=new B.Wc(0,"RTCIceGatheringStateNew")
D.baA=new B.Wc(1,"RTCIceGatheringStateGathering")
D.baB=new B.Wc(2,"RTCIceGatheringStateComplete")
D.xJ=new B.z3(0,"RTCPeerConnectionStateClosed")
D.Sd=new B.z3(1,"RTCPeerConnectionStateFailed")
D.Se=new B.z3(2,"RTCPeerConnectionStateDisconnected")
D.Sf=new B.z3(3,"RTCPeerConnectionStateNew")
D.Sg=new B.z3(4,"RTCPeerConnectionStateConnecting")
D.Sh=new B.z3(5,"RTCPeerConnectionStateConnected")
D.Si=new B.z4(0,"veryLow")
D.xK=new B.z4(1,"low")
D.Sj=new B.z4(2,"medium")
D.Sk=new B.z4(3,"high")
D.baC=new B.z5(0,"RTCSignalingStateStable")
D.baD=new B.z5(1,"RTCSignalingStateHaveLocalOffer")
D.baE=new B.z5(2,"RTCSignalingStateHaveRemoteOffer")
D.baF=new B.z5(3,"RTCSignalingStateHaveLocalPrAnswer")
D.baG=new B.z5(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sl=new B.z5(5,"RTCSignalingStateClosed")
D.baH=new B.Wh(0,0,0)
D.zd=new A.A(!0,C.aZ,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bjA=new A.A(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cui=!1
$.csz=1
$.d_1=A.Z(["very-low",D.Si,"low",D.xK,"medium",D.Sj,"high",D.Sk],y.N,A.aA("z4"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d2N","aAp",()=>new B.aZW())
x($,"d0P","cmk",()=>C.c.q(A.aB(A.aB(A.aB(A.clZ(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d82","cDh",()=>A.Z([D.Si,"very-low",D.xK,"low",D.Sj,"medium",D.Sk,"high"],A.aA("z4"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"VfXoX1Hq/XocNu/F1IPGfwM+c54=");