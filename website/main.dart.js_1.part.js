((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ix:function Ix(){},Y6:function Y6(d){this.$ti=d},b5M:function b5M(d){this.a=d},b5N:function b5N(d,e){this.a=d
this.b=e},
cy4(d){var x
A.azJ()
if(d.length===0)return
x=A.ca(new B.cdt(d))
self.window.addEventListener("beforeunload",x)
$.clo=new B.cds(x)},
cdt:function cdt(d){this.a=d},
cds:function cds(d){this.a=d},
aCC(d){var x,w,v=new B.aCD(),u=J.R(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.ad(u.h(d,"appele_id"))
A.ad(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCB(t,x,w)},
cjG(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hB(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bp(J.n(u.h(d,"cree_le")))
return new B.LM(s,x,w,v)},
cGc(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ah2
x=A.a([],y.t)
for(r=J.a7(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hB(s,u,t))}return new B.aaw(x)},
cz0(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o4(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.atz(w,v)},
cVg(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atE(u,A.hw(w)?w:null,v)},
aCB:function aCB(d,e,f){this.a=d
this.c=e
this.w=f},
aCD:function aCD(){},
LM:function LM(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aaw:function aaw(d){this.a=d},
azQ(d){return B.cWj(d)},
cWj(d){var x=0,w=A.k(y.y),v
var $async$azQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azQ,w)},
ci4(d,e,f,g,h,i,j,k,l,m){return new B.rz(f,m,h,l,i,d,j,k,e,g,null)},
cuY(d,e,f,g,h,i,j,k,l,m,n){return new B.amV(e,g,f,d,n,k,j,i,h,l,m,null)},
cwZ(d,e){var x=null
return new A.I(C.p3,A.d(d.toUpperCase(),x,2,C.Q,x,x,A.r(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a_,x,x),x)},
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
a0z:function a0z(d,e){var _=this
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
bjA:function bjA(d){this.a=d},
bjz:function bjz(){},
bjo:function bjo(d){this.a=d},
bjp:function bjp(d){this.a=d},
bjn:function bjn(d){this.a=d},
bjq:function bjq(d){this.a=d},
bjr:function bjr(){},
bjs:function bjs(d){this.a=d},
bjm:function bjm(d,e){this.a=d
this.b=e},
bjt:function bjt(){},
bju:function bju(d){this.a=d},
bj0:function bj0(d){this.a=d},
bj3:function bj3(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj6:function bj6(d){this.a=d},
bj7:function bj7(d){this.a=d},
bj8:function bj8(d){this.a=d},
bj1:function bj1(d,e){this.a=d
this.b=e},
bj9:function bj9(){},
bja:function bja(d){this.a=d},
bjw:function bjw(d){this.a=d},
bjx:function bjx(d){this.a=d},
bj_:function bj_(d){this.a=d},
bjk:function bjk(d){this.a=d},
bjl:function bjl(d){this.a=d},
bjh:function bjh(d,e){this.a=d
this.b=e},
bji:function bji(d){this.a=d},
bjj:function bjj(d){this.a=d},
bjv:function bjv(){},
biW:function biW(d,e){this.a=d
this.b=e},
biT:function biT(d,e){this.a=d
this.b=e},
biU:function biU(d){this.a=d},
biV:function biV(d,e){this.a=d
this.b=e},
biZ:function biZ(d){this.a=d},
biS:function biS(d){this.a=d},
biQ:function biQ(d){this.a=d},
biR:function biR(d,e){this.a=d
this.b=e},
biX:function biX(){},
biY:function biY(){},
bjc:function bjc(d){this.a=d},
bjd:function bjd(d){this.a=d},
bje:function bje(d){this.a=d},
bjf:function bjf(d){this.a=d},
bjb:function bjb(d){this.a=d},
bjg:function bjg(d){this.a=d},
bjy:function bjy(d){this.a=d},
amV:function amV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_h:function a_h(d,e){this.c=d
this.a=e},
A4:function A4(d,e,f,g,h,i){var _=this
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
asd:function asd(d,e){var _=this
_.d=$
_.di$=d
_.aZ$=e
_.c=_.a=null},
bYx:function bYx(d,e){this.a=d
this.b=e},
a7f:function a7f(){},
cZJ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a7(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bh(j,"video/"))m=C.c.bI(j,6)}else if(l==="outbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bg(k.h(0,"bytesSent"))
n=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"packetsSent"))
o=l==null?d:C.f.B(l)
u=A.bg(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bg(k.h(0,"frameWidth"))
v=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"frameHeight"))
w=l==null?d:C.f.B(l)}else if(l==="remote-inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
p=l==null?d:C.f.B(l)
r=A.bg(k.h(0,"jitter"))
if(r==null)r=d
i=A.bg(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
q=l==null?d:C.f.B(l)
s=A.bg(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.t(k.h(0,"state"),"succeeded")){i=A.bg(k.h(0,"currentRoundTripTime"))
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
cye(d){var x=new B.cdV(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.ar(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cdV:function cdV(){},
b4q:function b4q(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4s:function b4s(d){this.a=d},
b4t:function b4t(d){this.a=d},
b4u:function b4u(d){this.a=d},
b4r:function b4r(d){this.a=d},
aac:function aac(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFX:function aFX(d){this.a=d},
aFY:function aFY(d){this.a=d},
cyw(d){var x=y.U,w=A.F(new A.ae(A.a(d.split(" "),y.s),new B.ceF(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaL(w),0)).toUpperCase()},
ceF:function ceF(){},
ae3:function ae3(){this.a=null},
aRt:function aRt(d){this.a=d},
b__:function b__(){},
q8:function q8(d,e){this.e=d
this.b=e},
aUX:function aUX(d){this.a=d},
aUY:function aUY(d){this.a=d},
ciR(d){var x=new B.aew(d)
x.aQg(d)
return x},
aew:function aew(d){this.d=d
this.c=null},
aUU:function aUU(d){this.a=d},
aUV:function aUV(d){this.a=d},
aUW:function aUW(d){this.a=d},
TZ:function TZ(){},
aUI:function aUI(){},
aUJ:function aUJ(){},
aUK:function aUK(d){this.a=d},
aUH:function aUH(d){this.a=d},
cLO(d,e){var x=y.N
x=new B.agA(d,e,A.B(x,y.E),A.B(x,y.z))
x.aQq(d,e)
return x},
agA:function agA(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b_1:function b_1(d){this.a=d},
b_2:function b_2(d){this.a=d},
b_3:function b_3(d){this.a=d},
b_4:function b_4(d){this.a=d},
b_5:function b_5(d){this.a=d},
b_6:function b_6(d){this.a=d},
b_7:function b_7(d){this.a=d},
b_8:function b_8(d){this.a=d},
b_0:function b_0(d){this.a=d},
b_9:function b_9(d){this.a=d},
cLR(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dz(x,A.a6(x).i("dz<1,aK>"))
x=J.cN(x,new B.b_d(),y.W)
return A.F(x,!0,x.$ti.i("aC.E"))},
cLQ(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aM(x,new B.b_c(w))
return w},
cLP(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aM(x,new B.b_b(w))
return w},
b_d:function b_d(){},
b_c:function b_c(d){this.a=d},
b_b:function b_b(d){this.a=d},
agC:function agC(d){this.a=d},
b_e:function b_e(){},
cju:function cju(d){this.a=d},
cXG(){return C.b.ot(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ceP())!==-1},
ceP:function ceP(){},
csZ(){var x=A.a([],y.d),w=$.ct_
$.ct_=w+1
return new B.Wg(w,x,D.bb9,$.af())},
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
b_k:function b_k(d){this.a=d},
b_g:function b_g(d){this.a=d},
b_h:function b_h(d){this.a=d},
b_i:function b_i(d){this.a=d},
b_j:function b_j(){},
cqM(d,e,f,g){var x,w={}
w.a=d
x=new B.acI(g.i("acI<0>"))
x.aPZ(e,f,w,g)
return x},
acI:function acI(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNV:function aNV(d,e){this.a=d
this.b=e},
aNU:function aNU(d){this.a=d},
a1i:function a1i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnI:function bnI(){},
aj8:function aj8(d){this.b=this.a=$
this.$ti=d},
aj9:function aj9(){},
chw(d,e){return B.cFc(d,e)},
cFc(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$chw=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a3z("ws")&&!d.a3z("wss"))throw A.p(A.fP(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B9(r,A.iE(null,null,null,!1,y.D))
u=new A.aL($.aR,y.cF)
p=new A.bv(u,y.V)
if(J.t(r.readyState,1))p.d8(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i2(new B.MQ("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qX(r,"open",!1,y.C).gP(0).bi(0,new B.aEQ(p,q),y.H)
t=y.C
s=y.H
new A.qX(r,"error",!1,t).gP(0).bi(0,new B.aER(p,q),s)
A.ij(r,"message",new B.aES(q),!1,y.m)
new A.qX(r,"close",!1,t).gP(0).bi(0,new B.aET(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$chw,w)},
B9:function B9(d,e){this.a=d
this.b=e},
aEQ:function aEQ(d,e){this.a=d
this.b=e},
aER:function aER(d,e){this.a=d
this.b=e},
aES:function aES(d){this.a=d},
aET:function aET(d,e){this.a=d
this.b=e},
ckc(){return new B.MP("Connection Closed")},
w7:function w7(){},
Mg:function Mg(d){this.a=d},
Hw:function Hw(d){this.a=d},
HX:function HX(d,e){this.a=d
this.b=e},
MQ:function MQ(d){this.a=d},
MP:function MP(d){this.a=d},
cEB(d){var x=null,w=$.aR,v=new B.aj8(y.Z),u=y.X,t=A.iE(x,x,x,!0,u),s=A.iE(x,x,x,!0,u)
v.a=B.cqM(new A.df(s,A.x(s).i("df<1>")),new A.OI(t),!0,u)
v.b=B.cqM(new A.df(t,A.x(t).i("df<1>")),new A.OI(s),!1,u)
v=new B.aB5(new A.bv(new A.aL(w,y.d4),y.w),v)
v.aPJ(d)
return v},
aB5:function aB5(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aB9:function aB9(d){this.a=d},
aB6:function aB6(d){this.a=d},
aB7:function aB7(d){this.a=d},
aB8:function aB8(d,e){this.a=d
this.b=e},
aBa:function aBa(d){this.a=d},
axD:function axD(d,e){this.b=d
this.a=e},
akM:function akM(d){this.a=d},
cXg(d){switch(d){case"new":return D.baX
case"checking":return D.baY
case"connected":return D.bb_
case"completed":return D.baZ
case"failed":return D.Sd
case"disconnected":return D.bb1
case"closed":return D.Se
case"count":return D.bb0}return D.Se},
cXh(d){switch(d){case"new":return D.Sf
case"gathering":return D.bb2
case"complete":return D.bb3}return D.Sf},
d_0(d){switch(d){case"stable":return D.bb4
case"have-local-offer":return D.bb5
case"have-local-pranswer":return D.bb7
case"have-remote-offer":return D.bb6
case"have-remote-pranswer":return D.bb8
case"closed":return D.So}return D.So},
cZl(d){switch(d){case"new":return D.Si
case"connecting":return D.Sj
case"connected":return D.Sk
case"closed":return D.xJ
case"disconnected":return D.Sh
case"failed":return D.Sg}return D.xJ},
czt(d){if(d==null)return null
return $.d_s.h(0,d)},
z7:function z7(d,e){this.a=d
this.b=e},
Wc:function Wc(d,e){this.a=d
this.b=e},
z5:function z5(d,e){this.a=d
this.b=e},
oU:function oU(d,e){this.a=d
this.b=e},
z6:function z6(d,e){this.a=d
this.b=e},
aZZ:function aZZ(){},
U0:function U0(){},
JZ:function JZ(){},
aUG:function aUG(){},
L3:function L3(d,e,f){this.a=d
this.b=e
this.c=f},
Wd:function Wd(){},
cjt:function cjt(){},
agB:function agB(){},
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
b_a:function b_a(d){this.d=d},
We:function We(){},
b_f:function b_f(){},
Eu:function Eu(d,e){this.a=d
this.b=e},
Yw:function Yw(d,e){this.b=d
this.d=e},
Wf:function Wf(d,e){this.b=d
this.c=e},
Wh:function Wh(d,e,f){this.a=d
this.b=e
this.c=f},
clP(){var x=0,w=A.k(y.H),v
var $async$clP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$clP,w)},
civ(d){var x=0,w=A.k(y.y)
var $async$civ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.p("The is not a video track => "+d.l(0))
throw A.p("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$civ,w)},
aeS(d){var x=0,w=A.k(y.H),v
var $async$aeS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bat("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$aeS)
case 2:return A.i(null,w)}})
return A.j($async$aeS,w)},
aWQ(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hB(y.f.a(A.GU(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a_s(0,u),$async$aWQ)
case 5:case 4:v=A.dU(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWQ,w)},
bat(d,e,f,g){return B.cPi(d,e,f,g,f.i("0?"))},
cPi(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$bat=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bas(),$async$bat)
case 3:v=D.NN.cb(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bat,w)},
bas(){var x=0,w=A.k(y.H),v,u
var $async$bas=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cuI?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NN.cb("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$bas)
case 4:$.cuI=!0
case 3:return A.i(null,w)}})
return A.j($async$bas,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Ix.prototype={
F(d,e){this.a.F(0,e)},
e4(d,e){this.a.e4(d,e)},
aw(d){return this.a.aw(0)},
$ieT:1}
B.Y6.prototype={
ig(d){var x=A.cJ("subscription"),w=A.iE(new B.b5M(x),null,null,!0,this.$ti.y[1])
x.b=d.iq(new B.b5N(this,w),w.gu_(w),w.gtM())
return new A.df(w,A.x(w).i("df<1>"))}}
B.aCB.prototype={}
B.LM.prototype={}
B.aaw.prototype={}
B.rz.prototype={
O(){return new B.a0z(A.b3(y.N),C.Y)}}
B.a0z.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b4q(B.csZ(),B.csZ())
o.d!==$&&A.b1()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.aac(new A.ds(n,n,y.g),new A.ds(n,n,y.n))
o.e!==$&&A.b1()
o.e=v
x.ch=new B.bjA(o)
o.fy=!0
o.fx!==$&&A.b1()
o.fx=new B.ae3()
u=w.x
if(u!=null){t=$.i3()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.i3()
t=o.r
s=w.e
q=w.d
p=w.f
u.by2(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.UR()
return}if(x.f)o.Wa()
o.tc()},
Wa(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Wa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wP("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Wa)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Wa,w)},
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
w=$.i3()
if(!(w.w&&w.a===x.r&&!x.y)){A.azJ()
w=x.d
w===$&&A.e()
w.h8()
w=x.e
w===$&&A.e()
w.Fz()}x.a3()},
UR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$UR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grl()
o=$.i3()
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
s.cx=new A.aD(o,0,!1).dS(m)}B.cy4(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.bV("/messagerie/appels/"+s.r+"/signaux"),$async$UR)
case 7:r=e
for(o=J.a7(r),m=s.f;o.u();){q=o.gE(o)
p=B.cjG(q)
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
break}n.f=new B.bjo(s)
n.r=new B.bjp(s)
n.w=new B.bjq(s)
s.z=!0
if(o)s.k(new B.bjr())
s.dx=A.h8(C.c4,new B.bjs(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c8(n,A.x(n).i("c8<1>")).d3(s.gawY())
o=o.w
s.fr=new A.c8(o,A.x(o).i("c8<1>")).d3(new B.bjt())
s.cy=A.h8(C.er,new B.bju(s))
s.yu()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$UR,w)},
aZv(){var x=this.db
if(x!=null)x.W(0)
this.db=A.dh(C.es,new B.bj0(this))},
tc(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tc=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tc)
case 10:r=e
j=s.r=B.aCC(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.G4(j.c),$async$tc)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.i3()
i.bxH(j)
B.cy4(s.r)
if(s.a.f)i.a15()
q=B.aCC(r)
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
p=j.a26()
o=s.Lv()
x=12
return A.c(p,$async$tc)
case 12:n=e
m=B.cGc(n)
x=15
return A.c(o,$async$tc)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bj3(s))
x=16
return A.c(A.fq(C.oQ,null,y.z),$async$tc)
case 16:if(s.c==null){x=1
break}s.mj(null)
x=1
break
case 14:s.aZv()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.x4(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$tc)
case 17:j.f=new B.bj4(s)
j.r=new B.bj5(s)
j.w=new B.bj6(s)
if(s.c==null){x=1
break}s.k(new B.bj7(s))
i.bFe()
s.dx=A.h8(C.c4,new B.bj8(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c8(i,A.x(i).i("c8<1>")).d3(s.gawY())
i=j.w
s.fr=new A.c8(i,A.x(i).i("c8<1>")).d3(new B.bj9())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.aE(l)!==0){s.a.toString
$.ak()
j.a0s(C.c.js("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.h8(C.er,new B.bja(s))
s.yu()
u=2
x=6
break
case 4:u=3
f=t
k=A.an(f)
if(s.c==null){x=1
break}A.pr().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aEX(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cS?k.a:s.bae(g)
j.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mj(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$tc,w)},
bae(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Lv(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Lv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a8p(),$async$Lv)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.H4(!1),$async$Lv)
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
return A.j($async$Lv,w)},
a8p(){var x=0,w=A.k(y.y),v,u=this
var $async$a8p=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azQ(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a8p,w)},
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
s.awZ(B.cjG(q))}u=2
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
awZ(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.MG(d)
break
case"reponse":if(!t.a.f)return
v=B.cz0(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_r(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.bjw(t),y.a).fO(new B.bjx(t))
break
case"candidat_ice":u=B.cVg(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a_h(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.K0()
break
case"refuse":t.mj(A.b("Appel refus\xe9"))
break
case"annule":t.mj(A.b("Appel annul\xe9"))
break
case"termine":t.mj(A.b("Appel termin\xe9"))
break}},
K0(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$K0=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qJ(),$async$K0)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bj_(s))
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
return A.c(q.Fu(),$async$K0)
case 14:r=e
if(s.c!=null&&!s.y)s.Wt("offre",r)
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
return A.j($async$K0,w)},
MG(d){return this.bje(d)},
bje(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$MG=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cz0(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qJ(),$async$MG)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bjk(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bjl(s))
$.i3().aD5("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fv(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$MG)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.YB()
s.Wt("reponse",r)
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
return A.j($async$MG,w)},
YB(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$YB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.W(0)
t=u.fx
t===$&&A.e()
t.d7()
u.k(new B.bjh(u,!1))
t=$.i3()
t.bHE()
s=u.Q
t.ah4(u.as,s)
B.clP()
case 1:return A.i(v,w)}})
return A.j($async$YB,w)},
yn(d,e,f){return this.b0r(d,e,f)},
Wt(d,e){return this.yn(d,e,!0)},
b0r(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$yn=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aAX(t.r,e,d),$async$yn)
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
Mu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Mu=A.f(function(d,e){if(d===1){t=e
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
return A.c(q.Q3(r,"termine"),$async$Mu)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.azJ()
$.i3().Hr()
r=s.c
if(r!=null)A.K(r,!1).bs()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Mu,w)},
aup(){var x=this
if(!x.x||x.y)return
$.i3().bJn()
x.k(new B.bji(x))
$.aT.aJ$.push(new B.bjj(x))},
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
w.Q3(x,"termine").fO(new B.bjv())}if(d!=null&&v.c!=null)v.c.C(y.q).f.H(A.S(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.azJ()
$.i3().Hr()
x=v.c
if(x!=null)A.K(x,!1).bs()},
V0(){var x=0,w=A.k(y.H),v=this,u,t
var $async$V0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a7r(u),$async$V0)
case 2:if(v.c!=null)v.k(new B.biW(v,u))
$.i3().ah4(v.as,u)
return A.i(null,w)}})
return A.j($async$V0,w)},
V_(){var x=0,w=A.k(y.H),v=this,u,t
var $async$V_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.US(!v.as),$async$V_)
case 2:u=$.i3()
t=v.Q
u.ah4(v.as,t)
return A.i(null,w)}})
return A.j($async$V_,w)},
US(d){return this.aSr(d)},
aSr(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$US=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Im(d),$async$US)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.an(o)
A.pr().$1("Appel : haut-parleur impossible : "+A.aEX(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.biT(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$US,w)},
Cc(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Cc=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.EL(),$async$Cc)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.TO(!0),$async$Cc)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.biU(u))
$.i3().aD4(!0)
u.Wt("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.TO(q),$async$Cc)
case 7:if(u.c!=null)u.k(new B.biV(u,q))
$.i3().aD4(q)
case 1:return A.i(v,w)}})
return A.j($async$Cc,w)},
Jf(){var x=0,w=A.k(y.H),v=this,u
var $async$Jf=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a_B(),$async$Jf)
case 2:return A.i(null,w)}})
return A.j($async$Jf,w)},
aw4(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.i3()
if(w.x){u=A.b(v)
x=C.d.ak(w.cx.a,1e6)
return u+" "+(C.c.b4(C.d.l(C.d.ak(x,60)),2,"0")+":"+C.c.b4(C.d.l(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
V1(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$V1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.EL(),$async$V1)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.biZ(u))
$.i3().aD5("video")
u.Wt("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$V1,w)},
IW(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$IW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.U8(),$async$IW)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c2(s)?A.b("Statistiques indisponibles pour cet appel."):B.cye(s)
t=u.c
t.toString
x=4
return A.c(A.bL(null,null,!0,null,new B.biS(r),t,null,!0,y.H),$async$IW)
case 4:case 1:return A.i(v,w)}})
return A.j($async$IW,w)},
Ji(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ji=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.ER(),$async$Ji)
case 5:if(u.c!=null)u.k(new B.biX())
x=1
break
case 4:x=6
return A.c(t.AM(),$async$Ji)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.H(A.S(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.biY())
case 1:return A.i(v,w)}})
return A.j($async$Ji,w)},
bdF(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az4,u,u,new B.bjc(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d6,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awf:D.awa,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bjd(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d6,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az2,u,u,new B.bje(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d6,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayM,u,u,new B.bjf(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d6,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dQ(D.tW,new B.bjg(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oO(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ee(p,A.agD(o.e,!1,C.xL),C.y,!1,p,q.gamp(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b1)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bi(A.y(A.a([new B.Od(x,v,u,56,p),C.U,B.cwZ(x,22),C.w,A.d(q.aw4(),p,p,p,p,p,D.ze,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.El(0,x)],y.p)
if(q.ch)x.push(A.e5(p,A.iR(A.O(12),A.agD(o.d,!0,C.xL),C.aH),160,p,p,16,16,110))
if(q.ch)x.push(A.e5(p,new A.ac(36,36,A.aI(!1,D.az3,C.l,p,C.p,p,p,p,p,q.gamp(),p,A.cv(C.ah_,p,p,p,p,C.R,C.cr,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.e5(p,new B.a_h(q.gauo(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.e5(24,B.cuY(q.ay,!0,v,o,q.gamt(),q.gamo(),q.gamq(),q.gamr(),q.gasU(),q.gau3(),!0),p,p,0,0,p,p))
x=A.ef(C.bi,x,C.m,C.bm,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.e5(p,A.oK(A.agD(o.e,!1,C.qs),0),1,p,0,p,0,1))
if(q.x)v.push(A.e5(p,new B.a_h(q.gauo(),p),p,p,16,p,16,p))
o=B.cwZ(q.a.e,24)
u=A.d(q.aw4(),p,p,p,p,p,D.ze,C.a_,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bi(new B.Od(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.y(A.a([C.U,o,C.w,new A.I(C.p3,u,p),t,B.cuY(q.ay,!1,r,s,q.gamt(),q.gamo(),q.gamq(),q.gamr(),q.gasU(),q.gau3(),q.x),C.U],x),C.n,C.h,C.j))
v=A.ef(C.bi,v,C.m,C.bm,p)
o=v}return A.KM(w,A.dk(p,C.k,A.e9(!0,o,C.R,!0),p,p),new B.bjy(q),y.K)}}
B.amV.prototype={
v(d){var x,w,v=this,u=null,t=A.O(28),s=A.a_(new B.A4(C.vo,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awh:D.awi,q=A.b("Appel vid\xe9o")
r=A.a_(new B.A4(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aw0:D.aw_
w=y.p
q=A.U(A.a([s,r,A.a_(new B.A4(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.j,u,u)
x=A.b("Plus")
return A.T(u,A.y(A.a([q,C.U,A.U(A.a([A.a_(new B.A4(C.Es,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.A4(C.vh,!1,A.b("Terminer"),v.as,C.bL,u),1),D.asK],w),C.n,u,C.h,C.j,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.X(D.tW,u,u,t,u,u,C.u),u,u,u,C.m3,D.amL,u,u,u)}}
B.a_h.prototype={
v(d){var x=null
return A.y(A.a([new A.ac(48,48,A.aI(!1,D.ayL,C.l,x,C.p,x,x,x,x,this.c,x,A.cv(C.ic,x,x,x,x,C.R,C.cr,x,x)),x),C.X,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.We,x,x,x)],y.p),C.n,C.h,C.G)}}
B.A4.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.ic
if(!r)x=C.i
else x=u.d?C.k:C.i
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.R,C.cr,t,t)
return A.oK(A.y(A.a([new A.ac(72,72,A.aI(!1,A.ax(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.w,A.d(u.e,t,t,t,t,t,D.bjY,C.a_,t,t)],y.p),C.n,C.h,C.G),w)}}
B.Od.prototype={
O(){return new B.asd(null,null)}}
B.asd.prototype={
V(){var x,w=this
w.Z()
x=A.cB(null,A.cO(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Sp(0,!0)
w.d!==$&&A.b1()
w.d=x},
aS(d){var x,w
this.b8(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cO(0,0,x?1100:2400,0)
w.Sp(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aOO()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jh(v,x,v,v,t):A.jh(C.z,v,A.d(B.cyw(u.c),v,v,v,v,v,A.r(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.hP(q,new B.bYx(w,s),u),v)}}
B.a7f.prototype={
m(){var x=this,w=x.aZ$
if(w!=null)w.R(0,x.gek())
x.aZ$=null
x.a3()},
bN(){this.cp()
this.cc()
this.el()}}
B.b4q.prototype={
gaED(){return this.e},
gaBw(){return this.c},
H4(d){return this.bHk(!1)},
bHk(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$H4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jN(0),$async$H4)
case 3:$.aAt()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.TZ().Bl(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$H4)
case 4:q=f
u.b=q
t.sBz(0,q)
case 1:return A.i(v,w)}})
return A.j($async$H4,w)},
x4(d,e){return this.bIc(d,!1)},
bIc(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$x4=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jN(0),$async$x4)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.H4(!1),$async$x4)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aAt().af2(d,A.B(y.N,y.z)),$async$x4)
case 6:t=v.a=g
s=u.I9(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a_e(0,p,u),$async$x4)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.DH(),$async$x4)
case 11:t.e=new B.b4s(v)
t.Q=new B.b4t(v)
t.d=new B.b4u(v)
return A.i(null,w)}})
return A.j($async$x4,w)},
aZf(d){var x,w,v,u=this
u.c=d
x=d.oO(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBz(0,d)
u.J7()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBz(0,d)
v=u.r
if(v!=null)v.$0()}}},
J7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$J7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Tj(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aWQ(n,s),$async$J7)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.an(l)
A.pr().$1("Appel : volume distant impossible : "+A.aEX(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$J7,w)},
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
l.h(0,"reducedSize")}B.cLR(o)
m=B.cLQ(o)
B.cLP(o)
r=new B.b_a(m)
q=r.d
if(q==null||J.aE(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Ip(r),$async$DH)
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
Fu(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fu=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a0H(0),$async$Fu)
case 3:t=e
x=4
return A.c(s.In(0,t),$async$Fu)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fu,w)},
Fv(d){return this.bx1(d)},
bx1(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Iq(0,new B.Eu(d.h(0,"sdp"),d.h(0,"type"))),$async$Fv)
case 3:x=4
return A.c(s.a0E(0),$async$Fv)
case 4:t=f
x=5
return A.c(s.In(0,t),$async$Fv)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fv,w)},
a_r(d){return this.bsr(d)},
bsr(d){var x=0,w=A.k(y.H),v=this,u
var $async$a_r=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Iq(0,new B.Eu(d.h(0,"sdp"),d.h(0,"type"))),$async$a_r)
case 2:return A.i(null,w)}})
return A.j($async$a_r,w)},
a_h(d){return this.bs8(d)},
bs8(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$a_h=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a_8(new B.L3(A.ad(d.h(0,"candidate")),A.ad(d.h(0,"sdpMid")),A.ec(d.h(0,"sdpMLineIndex")))),$async$a_h)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_h,w)},
a7r(d){return this.aIS(d)},
aIS(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a7r=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Tj(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slA(0,t)
return A.i(null,w)}})
return A.j($async$a7r,w)},
Im(d){return this.aIF(d)},
aIF(d){var x=0,w=A.k(y.H),v=this
var $async$Im=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aeS(d),$async$Im)
case 2:v.CW=d
x=3
return A.c(v.J7(),$async$Im)
case 3:return A.i(null,w)}})
return A.j($async$Im,w)},
TO(d){return this.aIw(d)},
aIw(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$TO=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oO(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slA(0,d)
return A.i(null,w)}})
return A.j($async$TO,w)},
a_B(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$a_B=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oO(0)
if(s==null)s=D.HP
if(s.length===0){x=1
break}x=3
return A.c(B.civ(C.b.gP(s)),$async$a_B)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_B,w)},
qJ(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qJ=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.oO(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAt()
m=y.N
l=y.S
x=7
return A.c(new B.TZ().Bl(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qJ)
case 7:r=a2
q=J.co3(r)
if(J.aE(q)===0){v=!1
x=1
break}p=J.fE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dU(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cF(m,y.H),$async$qJ)
case 8:s.d.sBz(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cDR(e,p,m),$async$qJ)
case 9:o=a2
s.as=o
x=10
return A.c(s.DH(),$async$qJ)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.co2(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8y(n)
if(!i.b(g)){f=new A.aL($.aR,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qJ)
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
return A.j($async$qJ,w)},
EL(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$EL=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qJ(),$async$EL)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Fu(),$async$EL)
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
return A.j($async$EL,w)},
AM(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AM=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.co()===C.b7){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAt()
x=7
return A.c(new B.TZ().HX(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$AM)
case 7:q=a3
p=J.co3(q)
if(J.aE(p)===0){v=!1
x=1
break}o=J.fE(p)
l=s.b
k=l==null?null:l.oO(0)
n=k==null?D.HP:k
s.ax=J.aE(n)!==0?J.fE(n):null
x=8
return A.c(r.a5F(o),$async$AM)
case 8:s.at=q
s.ay=!0
s.d.sBz(0,q)
x=9
return A.c(s.DH(),$async$AM)
case 9:o.c=new B.b4r(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.co2(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8y(m)
if(!g.b(e)){d=new A.aL($.aR,h)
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
ER(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$ER=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a5F(q),$async$ER)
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
o=o==null?null:o.I9(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8y(p)
if(!k.b(i)){h=new A.aL($.aR,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$ER)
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
return A.j($async$ER,w)},
U8(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$U8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.c(J.cEd(o),$async$U8)
case 7:r=e
q=B.cZJ(r,s.Q)
s.Q=q
A.pr().$1("Appel : statistiques : "+B.cye(q))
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$U8,w)},
h8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.I9(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8y(r)
if(!m.b(k)){j=new A.aL($.aR,n)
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
return A.c(B.aeS(!1),$async$h8)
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
p=p==null?null:p.I9(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8y(q)
if(!m.b(k)){j=new A.aL($.aR,n)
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
B.aac.prototype={
gbv0(){return this.b!=null&&!this.e},
a0s(d,e){return this.bv1(d,e)},
bv1(d,e){var x=0,w=A.k(y.H),v=this
var $async$a0s=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.J6(),$async$a0s)
case 2:return A.i(null,w)}})
return A.j($async$a0s,w)},
J6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$J6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aE(r)===0){x=1
break}u=4
q=B.cEB(B.chw(A.cw(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$J6)
case 7:s.f=0
p=s.y
if(p!=null&&J.aE(p)!==0)try{o=y.N
q.gkz().a.F(0,C.a7.ez(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.df(o,A.x(o).i("df<1>")).bw(s.gbik(),!0,s.gbgB(),new B.aFX(s))
u=2
x=6
break
case 4:u=3
m=t
s.abN()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J6,w)},
bil(d){var x,w,v,u
try{x=C.a7.cM(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cjG(w))}catch(u){}},
abN(){var x,w=this,v=w.c
if(v!=null)v.W(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNL[v]
w.f=v+1
v=w.d
if(v!=null)v.W(0)
w.d=A.dh(A.cO(0,0,0,x),new B.aFY(w))},
Fz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Fz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.W(0)
s=t.c
s=s==null?null:s.W(0)
x=2
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$Fz)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkz().aw(0)
x=7
return A.c(y._.b(s)?s:A.cF(s,y.z),$async$Fz)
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
return A.j($async$Fz,w)}}
B.ae3.prototype={
wP(d){return this.bEk(d)},
bEk(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wP=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.Q8(!1,!1):r).aV(0),$async$wP)
case 6:r=t.a
r.toString
x=7
return A.c(r.uX(A.x3(A.cw("asset:///"+d,0,null),null,null),null,!0),$async$wP)
case 7:x=8
return A.c(t.a.jw(C.Nn),$async$wP)
case 8:x=9
return A.c(t.a.iP(1),$async$wP)
case 9:t.a.eo(0).fO(new B.aRt(d))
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
B.b__.prototype={
af2(d,e){return this.bwE(d,e)},
bwE(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$af2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.B(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.ib(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.n(s)
v=B.cLO(C.dx.gol().bf(new A.fy(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$af2,w)}}
B.q8.prototype={
Tj(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dz(w,A.a6(w).i("dz<1,aK>"))
J.hc(w,new B.aUX(x))
return x},
oO(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dz(w,A.a6(w).i("dz<1,aK>"))
J.hc(w,new B.aUY(x))
return x},
I9(d){var x=A.F(this.Tj(0),!0,y.G)
C.b.t(x,this.oO(0))
return x}}
B.aew.prototype={
aQg(d){var x=this,w=x.d
w.addEventListener("ended",A.ca(new B.aUU(x)))
w.addEventListener("mute",A.ca(new B.aUV(x)))
w.addEventListener("unmute",A.ca(new B.aUW(x)))},
slA(d,e){this.d.enabled=e},
a_s(d,e){return this.bsu(0,e)},
bsu(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_s=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dS(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a_s)
case 2:return A.i(null,w)}})
return A.j($async$a_s,w)},
aV(d){var x=0,w=A.k(y.H),v=this
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aV,w)}}
B.TZ.prototype={
Bl(d,e){return this.aHF(0,e)},
aHF(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bl=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cXG())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fO(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aUI())
e.ce(0,"audio",new B.aUJ())}catch(a0){A.r8("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.ff(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.hc(s,new B.aUK(r))
J.fO(e.h(0,"audio"),"optional")
J.n5(e.h(0,"audio"),r)}}catch(a0){q=A.an(a0)
p=A.bD(a0)
A.r8("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dS(o.getUserMedia(h.a(n)),h),$async$Bl)
case 10:m=a2
v=new B.q8(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dS(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bl)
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
HX(d){return this.aH3(d)},
aH3(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HX=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dS(s.getDisplayMedia(n.a(r)),n),$async$HX)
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
return A.c(A.dS(n.getUserMedia({video:m,audio:l}),y.m),$async$HX)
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
return A.j($async$HX,w)}}
B.agA.prototype={
aQq(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.ca(new B.b_1(x)))
w.addEventListener("icecandidate",A.ca(new B.b_2(x)))
w.addEventListener("iceconnectionstatechange",A.ca(new B.b_3(x)))
w.onicegatheringstatechange=A.ca(new B.b_4(x))
w.addEventListener("signalingstatechange",A.ca(new B.b_5(x)))
if(!$.cmM())w.addEventListener("connectionstatechange",A.ca(new B.b_6(x)))
w.addEventListener("negotiationneeded",A.ca(new B.b_7(x)))
w.addEventListener("track",A.ca(new B.b_8(x)))},
a0H(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0H=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dS(s.createOffer(y.m.a(A.ce(A.B(y.N,y.z)))),y.A),$async$a0H)
case 3:t=f
v=new B.Eu(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0H,w)},
a0E(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0E=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dS(s.createAnswer(y.m.a(A.ce(A.B(y.N,y.z)))),y.A),$async$a0E)
case 3:t=f
v=new B.Eu(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0E,w)},
In(d,e){return this.aIM(0,e)},
aIM(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$In=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dS(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$In)
case 2:return A.i(null,w)}})
return A.j($async$In,w)},
Iq(d,e){return this.aJ1(0,e)},
aJ1(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Iq=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dS(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Iq)
case 2:return A.i(null,w)}})
return A.j($async$Iq,w)},
a_8(d){return this.brF(d)},
brF(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$a_8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dS(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_8)
case 2:return A.i(null,w)}})
return A.j($async$a_8,w)},
Tv(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Tv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dS(r.getStats(),y.m),$async$Tv)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7F(new B.b_9(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Tv,w)},
aw(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dU(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aw,w)},
a_e(d,e,f){return this.bs1(0,e,f)},
bs1(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$a_e=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agC(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_e,w)}}
B.agC.prototype={
a5F(d){return this.bJR(d)},
bJR(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5F=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.an(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a5F,w)},
Ip(d){return this.aIU(d)},
aIU(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ip=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a6(o).i("aj<1,as<o,@>>")
n=A.ce(A.F(new A.aj(o,new B.b_e(),n),!0,n.i("aC.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dS(p.setParameters(r),y.X),$async$Ip)
case 7:x=8
return A.c(A.dU(!0,y.y),$async$Ip)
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
return A.j($async$Ip,w)}}
B.cju.prototype={
aV(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.an(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.p("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.i(null,w)}})
return A.j($async$aV,w)}}
B.Wg.prototype={
saDj(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Gi()
if(x!=null)x.style.objectFit=e},
gbJM(){return this.z!=null},
gbM6(){return"RTCVideoRenderer-"+this.Q},
ax5(){var x=this,w=x.Gi(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aA2(u,x.z!=null,0,t))},
sBz(d,e){var x,w,v,u,t=this
if(e==null){x=t.Gi()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.oO(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a7(y.l.b(x)?x:new A.dz(x,A.a6(x).i("dz<1,aK>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.Tj(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a7(y.l.b(x)?x:new A.dz(x,A.a6(x).i("dz<1,aK>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b0h()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Gi()
if(u!=null){u.srcObject=t.x
x=t.Gi()
x.toString
t.am6(x)}t.sp(0,t.a.bvy(t.z!=null))},
b0h(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Gi(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].W(0)
q=u.Gi()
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
while(true)switch(x){case 0:$.Hd()
$.rb().uz("RTCVideoRenderer-"+v.Q,new B.b_k(v),!0)
return A.i(null,w)}})
return A.j($async$jN,w)},
am6(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.acI.prototype={
aPZ(d,e,f,g){var x=this,w=$.aR
x.a!==$&&A.b1()
x.a=new B.a1i(d,x,new A.bv(new A.aL(w,y.c),y.u),e)
if(f.a.giZ())f.a=new B.Y6(g.i("@<0>").aX(g).i("Y6<1,2>")).ig(f.a)
w=A.iE(null,new B.aNV(f,x),null,!0,g)
x.b!==$&&A.b1()
x.b=w},
asJ(){var x,w
this.d=!0
x=this.c
if(x!=null)x.W(0)
w=this.b
w===$&&A.e()
w.aw(0)}}
B.a1i.prototype={
F(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
e4(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.b3h(d,e)},
hm(d){return this.e4(d,null)},
b3h(d,e){var x=this
if(x.w){x.a.a.e4(d,e)
return}x.c.ki(d,e)
x.asK()
x.b.asJ()
x.a.a.aw(0).fO(new B.bnI())},
aw(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.asJ()
x.c.d8(0,x.a.a.aw(0))}return x.c.a},
asK(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieT:1}
B.aj8.prototype={}
B.aj9.prototype={}
B.B9.prototype={
anI(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.HX(d,e))
x.aw(0)},
ajJ(d){var x
if((this.b.b&4)!==0)throw A.p(B.ckc())
x=A.ce(d)
x.toString
this.a.send(x)},
zH(d,e,f){return this.buE(0,e,f)},
buE(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zH=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.ckc())
u.aw(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zH,w)},
$ickb:1}
B.w7.prototype={}
B.Mg.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Mg&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hw.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hw&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hI(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HX.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HX&&e.a===this.a&&e.b===this.b},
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
B.aB5.prototype={
gkz(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aW()
v=w.w=new B.axD(w,x)}return v},
aPJ(d){d.iL(0,new B.aB9(this),new B.aBa(this),y.a)}}
B.axD.prototype={
aw(d){var x=this.b
x.e=x.d=null
return this.aKU(0)}}
B.akM.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ic0:1}
B.z7.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Wc.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.z5.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oU.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.z6.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZZ.prototype={}
B.U0.prototype={}
B.JZ.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aUG.prototype={}
B.L3.prototype={}
B.Wd.prototype={}
B.cjt.prototype={}
B.agB.prototype={}
B.L4.prototype={}
B.L2.prototype={}
B.b_a.prototype={}
B.We.prototype={}
B.b_f.prototype={}
B.Eu.prototype={}
B.Yw.prototype={}
B.Wf.prototype={}
B.Wh.prototype={
aA2(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Wh(x,w,v)},
bvy(d){return this.aA2(null,d,null,null)},
l(d){var x=this
return A.ai(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(LM)","bU(L3)","bU(Wf)","bU(oU)","~(@)","q8(@)","L2(aK)","as<o,@>(L4)","bU(ckb)","~(w7)"])
B.b5M.prototype={
$0(){return J.cDU(this.a.bm())},
$S:1}
B.b5N.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.an(v)
if(y.i.b(u)){x=u
w=A.bD(v)
this.b.e4(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cdt.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.ez(A.Z(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cds.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCD.prototype={
$1(d){if(d==null)return null
return A.bp(J.n(d))},
$S:92}
B.bjA.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjz())},
$S:0}
B.bjz.prototype={
$0(){},
$S:0}
B.bjo.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:150}
B.bjp.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjn(x))},
$S:0}
B.bjn.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjq.prototype={
$0(){this.a.mj(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjr.prototype={
$0(){},
$S:0}
B.bjs.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjm(x,w))},
$S:25}
B.bjm.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).dS(this.b)},
$S:0}
B.bjt.prototype={
$1(d){},
$S:254}
B.bju.prototype={
$1(d){this.a.yu()},
$S:25}
B.bj0.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yn("annule",C.aB,!1)
x.mj(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bj3.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bj4.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:150}
B.bj5.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bj2(x))},
$S:0}
B.bj2.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bj6.prototype={
$0(){this.a.mj(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bj7.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bj8.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bj1(x,w))},
$S:25}
B.bj1.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).dS(this.b)},
$S:0}
B.bj9.prototype={
$1(d){},
$S:254}
B.bja.prototype={
$1(d){this.a.yu()},
$S:25}
B.bjw.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.YB()},
$S:36}
B.bjx.prototype={
$1(d){this.a.mj(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:27}
B.bj_.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjk.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjl.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bjh.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aD(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bji.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bjj.prototype={
$1(d){var x=this.a.c
if(x!=null)A.K(x,!1).bs()},
$S:7}
B.bjv.prototype={
$1(d){return A.B(y.N,y.z)},
$S:189}
B.biW.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.biT.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.biU.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.biV.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.biZ.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.biS.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d6,x,x,x),v=this.a,u=A.d2(A.d(v,x,x,x,x,x,C.d6,x,x,x),x,C.y,x,x,x,C.F)
return A.bZ(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biQ(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biR(v,d),x,x)],y.p),D.tW,u,x,w)},
$S:9}
B.biQ.prototype={
$0(){return A.K(this.a,!1).bs()},
$S:0}
B.biR.prototype={
$0(){var x,w,v=null
A.rp(new A.oi(this.a))
x=this.b
A.K(x,!1).bs()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.H(A.S(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.biX.prototype={
$0(){},
$S:0}
B.biY.prototype={
$0(){},
$S:0}
B.bjc.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.Jf()},
$S:0}
B.bjd.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.Ji()},
$S:0}
B.bje.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bs()
x.IW()},
$S:0}
B.bjf.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).dq().bi(0,new B.bjb(x),y.H)},
$S:0}
B.bjb.prototype={
$1(d){return this.a.aup()},
$S:5}
B.bjg.prototype={
$1(d){return A.e9(!0,A.y(this.a,C.n,C.h,C.G),C.R,!0)},
$S:70}
B.bjy.prototype={
$2(d,e){if(!d)this.a.Mu()},
$S:373}
B.bYx.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cuh(A.T(u,u,C.l,u,u,new A.X(u,u,A.b5(C.z.aF(t*(1-s)),C.t,3),u,u,u,C.aY),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.X(u,u,A.b5(C.z,C.t,2),u,u,u,C.aY),u,w,u,u,u,u,u,w)
e.toString
return A.ef(C.Z,A.a([s,w,e],y.p),C.m,C.bm,u)},
$S:1244}
B.cdV.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aI(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1245}
B.b4s.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4t.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aZf(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4u.prototype={
$1(d){var x
if(d===D.Sd){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4r.prototype={
$0(){var x=this.a
if(x.ay){x.ER()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aFX.prototype={
$1(d){return this.a.abN()},
$S:24}
B.aFY.prototype={
$0(){var x=this.a
if(!x.e)x.J6()},
$S:0}
B.ceF.prototype={
$1(d){return d.length!==0},
$S:6}
B.aRt.prototype={
$1(d){A.pr().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aUX.prototype={
$1(d){return this.a.push(B.ciR(d))},
$S:24}
B.aUY.prototype={
$1(d){return this.a.push(B.ciR(d))},
$S:24}
B.aUU.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:29}
B.aUV.prototype={
$1(d){},
$S:29}
B.aUW.prototype={
$1(d){},
$S:29}
B.aUI.prototype={
$0(){return!1},
$S:53}
B.aUJ.prototype={
$0(){return!1},
$S:53}
B.aUK.prototype={
$1(d){J.hc(d,new B.aUH(this.a))},
$S:150}
B.aUH.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.b_1.prototype={
$1(d){},
$S:29}
B.b_2.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.L3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:29}
B.b_3.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cXg(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cmM())switch(w.cx.a){case 0:w.cy=D.Si
break
case 1:w.cy=D.Sj
break
case 3:w.cy=D.Sk
break
case 5:w.cy=D.Sg
break
case 6:w.cy=D.Sh
break
case 7:w.cy=D.xJ
break
default:break}},
$S:33}
B.b_4.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cXh(w.iceGatheringState)},
$S:33}
B.b_5.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d_0(w.signalingState)},
$S:33}
B.b_6.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cZl(w.connectionState)},
$S:33}
B.b_7.prototype={
$1(d){},
$S:33}
B.b_8.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ciR(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dz(w,A.a6(w).i("dz<1,aK>"))
v=J.cN(w,new B.b_0(v),y.h)
u.$1(new B.Wf(A.F(v,!0,v.$ti.i("aC.E")),x))}},
$S:29}
B.b_0.prototype={
$1(d){return new B.q8(d,this.a.as)},
$S:z+7}
B.b_9.prototype={
$2(d,e){var x,w,v=y.M.a(A.GU(d)),u=A.B(y.N,y.z)
for(x=v.ge5(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Yw(d.type,u))},
$S:1246}
B.b_d.prototype={
$1(d){var x="id",w=y.f.a(A.GU(d)),v=J.dF(w)
if(v.ag(w,x))v.j(w,x,C.f.B(A.ik(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.L2()},
$S:z+8}
B.b_c.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GU(d.rid),k=d.active,j=d.maxBitrate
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
k=B.czt(p.h(0,"priority"))
l=k==null?D.xK:k
this.a.push(new B.L4(q,r,s,u,t,v,w,x,j,l,B.czt(p.h(0,"networkPriority"))))},
$S:24}
B.b_b.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bz(v)
u=d.parameters
u=u==null?s:A.GU(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agB())},
$S:24}
B.b_e.prototype={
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
x=$.cDI()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ceP.prototype={
$1(d){return J.iq(self.window.navigator.userAgent,A.by(d,!1,!1))},
$S:6}
B.b_k.prototype={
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
x.am6(t)
v=y.bU.c
w.push(A.ij(t,"canplay",new B.b_g(x),!1,v))
w.push(A.ij(t,"resize",new B.b_h(x),!1,v))
w.push(A.ij(t,"error",new B.b_i(t),!1,v))
w.push(A.ij(t,"ended",new B.b_j(),!1,v))
return t},
$S:161}
B.b_g.prototype={
$1(d){this.a.ax5()},
$S:24}
B.b_h.prototype={
$1(d){this.a.ax5()},
$S:24}
B.b_i.prototype={
$1(d){var x,w,v=this.a.error
A.r8("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.Nr.h(0,A.aB(v,"code"))
x.toString
w=!J.t(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oN(x,C.Nq.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.b_j.prototype={
$1(d){},
$S:24}
B.aNV.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iq(w.glq(w),new B.aNU(v),w.gtM())},
$S:0}
B.aNU.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.asK()
x=x.b
x===$&&A.e()
x.aw(0)},
$S:0}
B.bnI.prototype={
$1(d){},
$S:27}
B.aEQ.prototype={
$1(d){this.a.d8(0,this.b)},
$S:29}
B.aER.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i2(new B.MQ("Failed to connect WebSocket"))
else this.b.anI(1006,"error")},
$S:29}
B.aES.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.Mg(A.bH(x))
else if(typeof x==="object"&&A.crl(y.m.a(x),"ArrayBuffer"))w.b=new B.Hw(A.K9(y.R.a(x),0,null))
else throw A.p(A.aq("unexpected message type: "+J.aP(x).l(0)))
v.F(0,w.bm())},
$S:23}
B.aET.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.anI(d.code,d.reason)},
$S:29}
B.aB9.prototype={
$1(d){var x=d.b,w=this.a
new A.df(x,A.x(x).i("df<1>")).d3(new B.aB6(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.df(x,A.x(x).i("df<1>")).bEF(new B.aB7(d),new B.aB8(w,d))
w.f.du(0)},
$S:z+10}
B.aB6.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Mg
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.Hw
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.HX){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aw(0)}}},
$S:z+11}
B.aB7.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aG(B.ckc())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ajJ(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ajJ(new Uint8Array(A.bN(u)))
break $label1$1}t=A.be("Cannot send "+J.aP(d).l(0))
throw A.p(t)}}catch(r){if(!(A.an(r) instanceof B.MP))throw r}},
$S:19}
B.aB8.prototype={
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
B.aBa.prototype={
$1(d){var x,w=d instanceof A.Zh?d:new B.akM(J.n(d)),v=this.a
v.f.i2(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hm(w)
v=v.a
v===$&&A.e()
v.aw(0)},
$S:33};(function aliases(){var x=B.Ix.prototype
x.aKU=x.aw
x=B.a7f.prototype
x.aOO=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0z.prototype,"gawY","awZ",2)
w(v,"gau3","Mu",0)
w(v,"gauo","aup",1)
w(v,"gamr","V0",0)
w(v,"gamq","V_",0)
w(v,"gamo","Cc",0)
w(v,"gamp","Jf",0)
w(v,"gamt","V1",0)
w(v,"gasU","bdF",1)
x(v=B.aac.prototype,"gbik","bil",6)
w(v,"gbgB","abN",1)
w(B.Wg.prototype,"gdC","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ag,[B.Ix,B.aCB,B.LM,B.aaw,B.b4q,B.aac,B.ae3,B.aZZ,B.U0,B.JZ,B.aUG,B.Wd,B.We,B.b_f,B.aj9,B.a1i,B.aj8,B.B9,B.w7,B.MQ,B.akM,B.L3,B.cjt,B.agB,B.L4,B.L2,B.b_a,B.Eu,B.Yw,B.Wf,B.Wh])
v(B.Y6,A.hi)
w(A.Bl,[B.b5M,B.cds,B.bjA,B.bjz,B.bjp,B.bjn,B.bjq,B.bjr,B.bjm,B.bj0,B.bj3,B.bj5,B.bj2,B.bj6,B.bj7,B.bj1,B.bj_,B.bjk,B.bjl,B.bjh,B.bji,B.biW,B.biT,B.biU,B.biV,B.biZ,B.biQ,B.biR,B.biX,B.biY,B.bjc,B.bjd,B.bje,B.bjf,B.b4r,B.aFY,B.aUI,B.aUJ,B.aNV,B.aNU,B.aB8])
w(A.rq,[B.b5N,B.cdt,B.aCD,B.bjo,B.bjs,B.bjt,B.bju,B.bj4,B.bj8,B.bj9,B.bja,B.bjw,B.bjx,B.bjj,B.bjv,B.biS,B.bjb,B.bjg,B.cdV,B.b4s,B.b4t,B.b4u,B.aFX,B.ceF,B.aRt,B.aUX,B.aUY,B.aUU,B.aUV,B.aUW,B.aUK,B.b_1,B.b_2,B.b_3,B.b_4,B.b_5,B.b_6,B.b_7,B.b_8,B.b_0,B.b_d,B.b_c,B.b_b,B.b_e,B.ceP,B.b_k,B.b_g,B.b_h,B.b_i,B.b_j,B.bnI,B.aEQ,B.aER,B.aES,B.aET,B.aB9,B.aB6,B.aB7,B.aBa])
w(A.a0,[B.rz,B.Od])
w(A.a1,[B.a0z,B.a7f])
w(A.R1,[B.bjy,B.bYx,B.aUH,B.b_9])
w(A.a5,[B.amV,B.a_h,B.A4])
v(B.asd,B.a7f)
v(B.b__,B.aZZ)
v(B.q8,B.U0)
v(B.aew,B.JZ)
v(B.TZ,B.aUG)
v(B.agA,B.Wd)
v(B.agC,B.We)
v(B.cju,B.b_f)
v(B.Wg,A.dP)
w(B.aj9,[B.acI,B.aB5])
w(B.w7,[B.Mg,B.Hw,B.HX])
v(B.MP,B.MQ)
v(B.axD,B.Ix)
w(A.aoG,[B.z7,B.Wc,B.z5,B.oU,B.z6])
x(B.a7f,A.ez)})()
A.axc(b.typeUniverse,JSON.parse('{"Ix":{"eT":["1"]},"Y6":{"hi":["1","2"],"hi.S":"1","hi.T":"2"},"Od":{"a0":[],"m":[]},"rz":{"a0":[],"m":[]},"a0z":{"a1":["rz"]},"amV":{"a5":[],"m":[]},"a_h":{"a5":[],"m":[]},"A4":{"a5":[],"m":[]},"asd":{"a1":["Od"]},"q8":{"U0":[]},"aew":{"JZ":[]},"agA":{"Wd":[]},"agC":{"We":[]},"Wg":{"dP":["Wh"],"b0":[]},"a1i":{"eT":["1"]},"B9":{"ckb":[]},"Mg":{"w7":[]},"Hw":{"w7":[]},"HX":{"w7":[]},"MQ":{"c0":[]},"MP":{"c0":[]},"axD":{"eT":["@"]},"akM":{"c0":[]}}'))
A.cvJ(b.typeUniverse,JSON.parse('{"Ix":1,"a1i":1,"aj9":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("B9"),L:x("c0"),_:x("av<@>"),x:x("av<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<JZ>"),B:x("C<agB>"),O:x("C<L4>"),o:x("C<Yw>"),d:x("C<kj<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<ag?>"),m:x("aK"),M:x("TH<ag?,ag?>"),l:x("J<aK>"),F:x("J<as<o,@>>"),J:x("J<Yw>"),j:x("J<@>"),I:x("J<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("U0"),G:x("JZ"),h:x("q8"),R:x("rO"),a:x("bU"),K:x("ag"),W:x("L2"),Y:x("Wd"),e:x("We"),v:x("Eu"),Z:x("aj8<ag?>"),N:x("o"),i:x("tx"),k:x("h9"),D:x("w7"),U:x("ae<o>"),g:x("ds<LM>"),n:x("ds<~>"),V:x("bv<B9>"),u:x("bv<@>"),w:x("bv<~>"),bU:x("a0G<aK>"),C:x("qX<aK>"),cF:x("aL<B9>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Gv"),y:x("L"),z:x("@"),S:x("w"),A:x("aK?"),cO:x("as<o,@>?"),X:x("ag?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tW=new A.W(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.ah2=new B.aaw(C.bp)
D.amL=new A.Q(8,20,8,20)
D.asK=new A.dr(1,C.aJ,C.yF,null)
D.aw_=new A.a3(58337,"MaterialIcons",null,!1)
D.aw0=new A.a3(58341,"MaterialIcons",null,!1)
D.awa=new A.a3(58721,"MaterialIcons",null,!0)
D.awf=new A.a3(58888,"MaterialIcons",null,!1)
D.awh=new A.a3(59048,"MaterialIcons",null,!1)
D.awi=new A.a3(59049,"MaterialIcons",null,!1)
D.ayM=new A.aw(C.vl,null,C.i,null,null)
D.ayL=new A.aw(C.vl,28,C.i,null,null)
D.awr=new A.a3(61044,"MaterialIcons",null,!1)
D.az2=new A.aw(D.awr,null,C.i,null,null)
D.EB=new A.a3(58923,"MaterialIcons",null,!1)
D.az4=new A.aw(D.EB,null,C.i,null,null)
D.az3=new A.aw(D.EB,20,C.i,null,null)
D.aNL=A.a(x([1,2,4,8,16]),A.aA("C<w>"))
D.HP=A.a(x([]),y.Q)
D.NN=new A.fV("FlutterWebRTC.Method",C.bB,null)
D.baX=new B.oU(0,"RTCIceConnectionStateNew")
D.baY=new B.oU(1,"RTCIceConnectionStateChecking")
D.baZ=new B.oU(2,"RTCIceConnectionStateCompleted")
D.bb_=new B.oU(3,"RTCIceConnectionStateConnected")
D.bb0=new B.oU(4,"RTCIceConnectionStateCount")
D.Sd=new B.oU(5,"RTCIceConnectionStateFailed")
D.bb1=new B.oU(6,"RTCIceConnectionStateDisconnected")
D.Se=new B.oU(7,"RTCIceConnectionStateClosed")
D.Sf=new B.Wc(0,"RTCIceGatheringStateNew")
D.bb2=new B.Wc(1,"RTCIceGatheringStateGathering")
D.bb3=new B.Wc(2,"RTCIceGatheringStateComplete")
D.xJ=new B.z5(0,"RTCPeerConnectionStateClosed")
D.Sg=new B.z5(1,"RTCPeerConnectionStateFailed")
D.Sh=new B.z5(2,"RTCPeerConnectionStateDisconnected")
D.Si=new B.z5(3,"RTCPeerConnectionStateNew")
D.Sj=new B.z5(4,"RTCPeerConnectionStateConnecting")
D.Sk=new B.z5(5,"RTCPeerConnectionStateConnected")
D.Sl=new B.z6(0,"veryLow")
D.xK=new B.z6(1,"low")
D.Sm=new B.z6(2,"medium")
D.Sn=new B.z6(3,"high")
D.bb4=new B.z7(0,"RTCSignalingStateStable")
D.bb5=new B.z7(1,"RTCSignalingStateHaveLocalOffer")
D.bb6=new B.z7(2,"RTCSignalingStateHaveRemoteOffer")
D.bb7=new B.z7(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bb8=new B.z7(4,"RTCSignalingStateHaveRemotePrAnswer")
D.So=new B.z7(5,"RTCSignalingStateClosed")
D.bb9=new B.Wh(0,0,0)
D.ze=new A.z(!0,C.b0,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bjY=new A.z(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cuI=!1
$.ct_=1
$.d_s=A.Z(["very-low",D.Sl,"low",D.xK,"medium",D.Sm,"high",D.Sn],y.N,A.aA("z6"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d3d","aAt",()=>new B.b__())
x($,"d1f","cmM",()=>C.c.q(A.aB(A.aB(A.aB(A.cmq(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d8t","cDI",()=>A.Z([D.Sl,"very-low",D.xK,"low",D.Sm,"medium",D.Sn,"high"],A.aA("z6"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"u2xOW00qcbkil3fCCrgL6FUoAsM=");