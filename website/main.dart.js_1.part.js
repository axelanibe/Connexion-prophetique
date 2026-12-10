((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ij:function Ij(){},XB:function XB(d){this.$ti=d},b5k:function b5k(d){this.a=d},b5l:function b5l(d,e){this.a=d
this.b=e},
cwg(d){var x
B.cb0()
if(d.length===0)return
x=A.c6(new B.cbP(d))
self.window.addEventListener("beforeunload",x)
$.cjp=new B.cbO(x)},
cb0(){var x=$.cjp
if(x!=null)x.$0()
$.cjp=null},
cbP:function cbP(d){this.a=d},
cbO:function cbO(d){this.a=d},
aCE(d){var x,w,v=new B.aCF(),u=J.P(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ak(u.h(d,"appele_id"))
A.ak(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCD(t,x,w)},
chI(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kR(t,y.N,y.z):C.aY
if(u.h(d,"cree_le")!=null)A.bI(J.m(u.h(d,"cree_le")))
return new B.Ln(s,x,w,v)},
cEC(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahw
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kR(s,u,t))}return new B.aa5(x)},
cxa(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.p4(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.atl(w,v)},
cUE(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atq(u,A.jc(w)?w:null,v)},
aCD:function aCD(d,e,f){this.a=d
this.c=e
this.w=f},
aCF:function aCF(){},
Ln:function Ln(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aa5:function aa5(d){this.a=d},
azT(d){return B.cVF(d)},
cVF(d){var x=0,w=A.k(y.y),v
var $async$azT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azT,w)},
cob(d,e,f,g,h,i,j,k,l,m){return new B.xm(f,m,h,l,i,d,j,k,e,g,null)},
ct9(d,e,f,g,h,i,j,k,l,m,n){return new B.amL(e,g,f,d,n,k,j,i,h,l,m,null)},
cv9(d,e){var x=null
return new A.I(C.os,A.c(d.toUpperCase(),x,2,C.X,x,x,A.A(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.z,x,x,!0,x,1.2,x,x,x,x,x,x),C.a4,x,x),x)},
xm:function xm(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0i:function a0i(d,e){var _=this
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
bjk:function bjk(d){this.a=d},
bjj:function bjj(){},
bj8:function bj8(d){this.a=d},
bj9:function bj9(d){this.a=d},
bj7:function bj7(d){this.a=d},
bja:function bja(d){this.a=d},
bjb:function bjb(){},
bjc:function bjc(d){this.a=d},
bj6:function bj6(d,e){this.a=d
this.b=e},
bjd:function bjd(){},
bje:function bje(d){this.a=d},
biL:function biL(d){this.a=d},
biO:function biO(d){this.a=d},
biP:function biP(d){this.a=d},
biQ:function biQ(d){this.a=d},
biN:function biN(d){this.a=d},
biR:function biR(d){this.a=d},
biS:function biS(d){this.a=d},
biT:function biT(d){this.a=d},
biM:function biM(d,e){this.a=d
this.b=e},
biU:function biU(){},
biV:function biV(d){this.a=d},
bjg:function bjg(d){this.a=d},
bjh:function bjh(d){this.a=d},
biK:function biK(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
bj1:function bj1(d,e){this.a=d
this.b=e},
bj2:function bj2(d){this.a=d},
bj3:function bj3(d){this.a=d},
bjf:function bjf(){},
biG:function biG(d,e){this.a=d
this.b=e},
biD:function biD(d,e){this.a=d
this.b=e},
biE:function biE(d){this.a=d},
biF:function biF(d,e){this.a=d
this.b=e},
biJ:function biJ(d){this.a=d},
biC:function biC(d){this.a=d},
biA:function biA(d){this.a=d},
biB:function biB(d,e){this.a=d
this.b=e},
biH:function biH(){},
biI:function biI(){},
biX:function biX(d){this.a=d},
biY:function biY(d){this.a=d},
biZ:function biZ(d){this.a=d},
bj_:function bj_(d){this.a=d},
biW:function biW(d){this.a=d},
bj0:function bj0(d){this.a=d},
bji:function bji(d){this.a=d},
amL:function amL(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_1:function a_1(d,e){this.c=d
this.a=e},
zV:function zV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NS:function NS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
as1:function as1(d,e){var _=this
_.d=$
_.dj$=d
_.b1$=e
_.c=_.a=null},
bXR:function bXR(d,e){this.a=d
this.b=e},
a6U:function a6U(){},
cYP(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.bL(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cwq(d){var x=new B.cci(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.av(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cci:function cci(){},
b4_:function b4_(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b41:function b41(d){this.a=d},
b42:function b42(d){this.a=d},
b43:function b43(d){this.a=d},
b40:function b40(d){this.a=d},
a9M:function a9M(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFZ:function aFZ(d){this.a=d},
aG_:function aG_(d){this.a=d},
cwF(d){var x=y.U,w=A.G(new A.ac(A.a(d.split(" "),y.s),new B.cd1(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
cd1:function cd1(){},
adJ:function adJ(){this.a=null},
aZJ:function aZJ(){},
pJ:function pJ(d,e,f){this.e=d
this.a=e
this.b=f},
aUY:function aUY(d){this.a=d},
aUZ:function aUZ(d){this.a=d},
ch_(d){var x=new B.aec(d)
x.aOB(d)
return x},
aec:function aec(d){this.d=d
this.c=null},
aUV:function aUV(d){this.a=d},
aUW:function aUW(d){this.a=d},
aUX:function aUX(d){this.a=d},
TH:function TH(){},
aUK:function aUK(){},
aUL:function aUL(){},
aUM:function aUM(d){this.a=d},
aUJ:function aUJ(d){this.a=d},
cK9(d,e){var x=y.N
x=new B.agc(d,e,A.z(x,y.E),A.z(x,y.z))
x.aOL(d,e)
return x},
agc:function agc(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZL:function aZL(d){this.a=d},
aZM:function aZM(d){this.a=d},
aZN:function aZN(d){this.a=d},
aZO:function aZO(d){this.a=d},
aZP:function aZP(d){this.a=d},
aZQ:function aZQ(d){this.a=d},
aZR:function aZR(d){this.a=d},
aZS:function aZS(d){this.a=d},
aZK:function aZK(d){this.a=d},
aZT:function aZT(d){this.a=d},
cKc(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Z(x).i("df<1,aH>"))
x=J.cw(x,new B.aZX(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cKb(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aZW(w))
return w},
cKa(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aZV(w))
return w},
aZX:function aZX(){},
aZW:function aZW(d){this.a=d},
aZV:function aZV(d){this.a=d},
age:function age(d){this.a=d},
aZY:function aZY(){},
chy:function chy(d){this.a=d},
cX6(){return C.b.lg(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cd9())!==-1},
cd9:function cd9(){},
cr_(){var x=A.a([],y.d),w=$.cr0
$.cr0=w+1
return new B.VT(w,x,D.b9a,$.a9())},
VT:function VT(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b_3:function b_3(d){this.a=d},
b__:function b__(d){this.a=d},
b_0:function b_0(d){this.a=d},
b_1:function b_1(d){this.a=d},
b_2:function b_2(){},
chz(d,e,f){return new B.VV(d,f,e,null)},
VV:function VV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VW:function VW(){this.c=this.a=null},
b_4:function b_4(){},
b_6:function b_6(d){this.a=d},
b_5:function b_5(d){this.a=d},
coR(d,e,f,g){var x,w={}
w.a=d
x=new B.aco(g.i("aco<0>"))
x.aOh(e,f,w,g)
return x},
aco:function aco(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNV:function aNV(d,e){this.a=d
this.b=e},
aNU:function aNU(d){this.a=d},
a14:function a14(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bna:function bna(){},
aiK:function aiK(d){this.b=this.a=$
this.$ti=d},
aiL:function aiL(){},
cfF(d,e){return B.cDB(d,e)},
cDB(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cfF=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a2_("ws")&&!d.a2_("wss"))throw A.n(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B3(r,A.ih(null,null,null,!1,y.D))
u=new A.aJ($.aO,y.cF)
p=new A.bq(u,y.V)
if(J.r(r.readyState,1))p.da(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i3(new B.Mn("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qr(r,"open",!1,y.C).gP(0).bp(0,new B.aES(p,q),y.H)
t=y.C
s=y.H
new A.qr(r,"error",!1,t).gP(0).bp(0,new B.aET(p,q),s)
A.i1(r,"message",new B.aEU(q),!1,y.m)
new A.qr(r,"close",!1,t).gP(0).bp(0,new B.aEV(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cfF,w)},
B3:function B3(d,e){this.a=d
this.b=e},
aES:function aES(d,e){this.a=d
this.b=e},
aET:function aET(d,e){this.a=d
this.b=e},
aEU:function aEU(d){this.a=d},
aEV:function aEV(d,e){this.a=d
this.b=e},
cic(){return new B.Mm("Connection Closed")},
vO:function vO(){},
LQ:function LQ(d){this.a=d},
Hi:function Hi(d){this.a=d},
HI:function HI(d,e){this.a=d
this.b=e},
Mn:function Mn(d){this.a=d},
Mm:function Mm(d){this.a=d},
cCV(d){var x=null,w=$.aO,v=new B.aiK(y.Z),u=y.X,t=A.ih(x,x,x,!0,u),s=A.ih(x,x,x,!0,u)
v.a=B.coR(new A.da(s,A.x(s).i("da<1>")),new A.Oo(t),!0,u)
v.b=B.coR(new A.da(t,A.x(t).i("da<1>")),new A.Oo(s),!1,u)
v=new B.aB7(new A.bq(new A.aJ(w,y.d4),y.w),v)
v.aO1(d)
return v},
aB7:function aB7(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aBb:function aBb(d){this.a=d},
aB8:function aB8(d){this.a=d},
aB9:function aB9(d){this.a=d},
aBa:function aBa(d,e){this.a=d
this.b=e},
aBc:function aBc(d){this.a=d},
axo:function axo(d,e){this.b=d
this.a=e},
akj:function akj(d){this.a=d},
cWC(d){switch(d){case"new":return D.b8Y
case"checking":return D.b8Z
case"connected":return D.b90
case"completed":return D.b9_
case"failed":return D.S6
case"disconnected":return D.b92
case"closed":return D.S7
case"count":return D.b91}return D.S7},
cWD(d){switch(d){case"new":return D.S8
case"gathering":return D.b93
case"complete":return D.b94}return D.S8},
cZ7(d){switch(d){case"stable":return D.b95
case"have-local-offer":return D.b96
case"have-local-pranswer":return D.b98
case"have-remote-offer":return D.b97
case"have-remote-pranswer":return D.b99
case"closed":return D.Sh}return D.Sh},
cYy(d){switch(d){case"new":return D.Sb
case"connecting":return D.Sc
case"connected":return D.Sd
case"closed":return D.xf
case"disconnected":return D.Sa
case"failed":return D.S9}return D.xf},
cxC(d){if(d==null)return null
return $.cZx.h(0,d)},
yV:function yV(d,e){this.a=d
this.b=e},
VP:function VP(d,e){this.a=d
this.b=e},
yT:function yT(d,e){this.a=d
this.b=e},
oA:function oA(d,e){this.a=d
this.b=e},
agf:function agf(d,e){this.a=d
this.b=e},
yU:function yU(d,e){this.a=d
this.b=e},
aZI:function aZI(){},
TI:function TI(){},
JH:function JH(){},
aUI:function aUI(){},
KE:function KE(d,e,f){this.a=d
this.b=e
this.c=f},
VQ:function VQ(){},
chx:function chx(){},
agd:function agd(){},
KF:function KF(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
KD:function KD(d){this.b=d},
aZU:function aZU(d){this.d=d},
VR:function VR(){},
aZZ:function aZZ(){},
Ep:function Ep(d,e){this.a=d
this.b=e},
Y0:function Y0(d,e,f){this.a=d
this.b=e
this.d=f},
VS:function VS(d,e){this.b=d
this.c=e},
VU:function VU(d,e,f){this.a=d
this.b=e
this.c=f},
cjL(){var x=0,w=A.k(y.H),v
var $async$cjL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cjL,w)},
cgC(d){var x=0,w=A.k(y.y)
var $async$cgC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.k(0))
throw A.n("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cgC,w)},
aew(d){var x=0,w=A.k(y.H),v
var $async$aew=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9W("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aew)
case 2:return A.i(null,w)}})
return A.j($async$aew,w)},
aWQ(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kR(y.f.a(A.GH(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.Zh(0,u),$async$aWQ)
case 5:case 4:v=A.dN(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWQ,w)},
b9W(d,e,f,g){return B.cNH(d,e,f,g,f.i("0?"))},
cNH(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9W=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9V(),$async$b9W)
case 3:v=D.NF.cg(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9W,w)},
b9V(){var x=0,w=A.k(y.H),v,u
var $async$b9V=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.csP?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.NF.cg("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$b9V)
case 4:$.csP=!0
case 3:return A.i(null,w)}})
return A.j($async$b9V,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Ij.prototype={
E(d,e){this.a.E(0,e)},
e8(d,e){this.a.e8(d,e)},
an(d){return this.a.an(0)},
$ieF:1}
B.XB.prototype={
ie(d){var x=A.cO("subscription"),w=A.ih(new B.b5k(x),null,null,!0,this.$ti.y[1])
x.b=d.is(new B.b5l(this,w),w.gpy(w),w.gtH())
return new A.da(w,A.x(w).i("da<1>"))}}
B.aCD.prototype={}
B.Ln.prototype={}
B.aa5.prototype={}
B.xm.prototype={
R(){return new B.a0i(A.ba(y.N),C.W)}}
B.a0i.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b4_(B.cr_(),B.cr_())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9M(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.bjk(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.adJ()
u=w.x
if(u!=null){t=$.jC()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jC()
t=p.r
s=w.e
q=w.d
u.bw7(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TW()
return}if(x.f)p.Va()
p.t8()},
Va(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Va=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uj("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Va)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Va,w)},
m(){var x=this,w=x.cy
if(w!=null)w.Z(0)
w=x.db
if(w!=null)w.Z(0)
w=x.dx
if(w!=null)w.Z(0)
w=x.dy
if(w!=null)w.Z(0)
w=x.fr
if(w!=null)w.Z(0)
w=x.fx
w===$&&A.e()
w.d6()
if(x.fy)w.hA()
w=$.jC()
if(!(w.r&&w.a===x.r&&!x.y)){B.cb0()
w=x.d
w===$&&A.e()
w.hA()
w=x.e
w===$&&A.e()
w.OJ()}x.a5()},
TW(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.goL()
o=$.jC()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q8(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).es(m)}B.cwg(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.d(o.bb("/messagerie/appels/"+s.r+"/signaux"),$async$TW)
case 7:r=e
for(o=J.ae(r),m=s.f;o.u();){q=o.gG(o)
p=B.chI(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mz(A.b("Appel termin\xe9"))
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
break}n.f=new B.bj8(s)
n.r=new B.bj9(s)
n.w=new B.bja(s)
s.z=!0
if(o)s.l(new B.bjb())
s.dx=A.ij(C.cn,new B.bjc(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cd(n,A.x(n).i("cd<1>")).df(s.gav8())
o=o.w
s.fr=new A.cd(o,A.x(o).i("cd<1>")).df(new B.bjd())
s.cy=A.ij(C.em,new B.bje(s))
s.yf()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TW,w)},
aY_(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dh(C.en,new B.biL(this))},
t8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$t8)
case 10:r=e
j=s.r=B.aCE(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.d(i.FJ(j.c),$async$t8)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jC()
i.bvQ(j)
B.cwg(s.r)
if(s.a.f)i.a_M()
q=B.aCE(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mz(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.goL()
g="ice"
s.a.toString
j=$.ao()
p=j.a0F()
o=s.KW()
x=12
return A.d(p,$async$t8)
case 12:n=e
m=B.cEC(n)
x=15
return A.d(o,$async$t8)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.biO(s))
x=16
return A.d(A.fR(C.og,null,y.z),$async$t8)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.aY_()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wV(A.X(["iceServers",m.a],y.N,y.z),!1),$async$t8)
case 17:j.f=new B.biP(s)
j.r=new B.biQ(s)
j.w=new B.biR(s)
if(s.c==null){x=1
break}s.l(new B.biS(s))
i.bD5()
s.dx=A.ij(C.cn,new B.biT(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cd(i,A.x(i).i("cd<1>")).df(s.gav8())
i=j.w
s.fr=new A.cd(i,A.x(i).i("cd<1>")).df(new B.biU())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.ao()
j.a_f(C.c.kF("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ij(C.em,new B.biV(s))
s.yf()
u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
if(s.c==null){x=1
break}A.qE().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEZ(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ce?k.a:s.b8E(g)
j.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t8,w)},
b8E(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KW(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a6G(),$async$KW)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.GH(!1),$async$KW)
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
return A.j($async$KW,w)},
a6G(){var x=0,w=A.k(y.y),v,u=this
var $async$a6G=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azT(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6G,w)},
yf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yf=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.d(p.bb("/messagerie/appels/"+s.r+"/signaux"),$async$yf)
case 7:r=e
for(p=J.ae(r);p.u();){q=p.gG(p)
s.av9(B.chI(q))}u=2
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
return A.j($async$yf,w)},
av9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.LV(d)
break
case"reponse":if(!t.a.f)return
v=B.cxa(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Zg(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bp(0,new B.bjg(t),y.a).hp(new B.bjh(t))
break
case"candidat_ice":u=B.cUE(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Z8(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jv()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
Jv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qQ(),$async$Jv)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.biK(s))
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
return A.d(q.F8(),$async$Jv)
case 14:r=e
if(s.c!=null&&!s.y)s.Vt("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Jv,w)},
LV(d){return this.bhv(d)},
bhv(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$LV=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cxa(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qQ(),$async$LV)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bj4(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bj5(s))
$.jC().aBn("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.F9(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$LV)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Xr()
s.Vt("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LV,w)},
Xr(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xr=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d6()
u.l(new B.bj1(u,!1))
t=$.jC()
t.bFn()
s=u.Q
t.afk(u.as,s)
B.cjL()
case 1:return A.i(v,w)}})
return A.j($async$Xr,w)},
y9(d,e,f){return this.aZT(d,e,f)},
Vt(d,e){return this.y9(d,e,!0)},
aZT(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y9=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.d(s.azh(t.r,e,d),$async$y9)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$y9,w)},
LK(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d6()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ao()
x=9
return A.d(q.Pd(r,"termine"),$async$LK)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cb0()
$.jC().RM()
r=s.c
if(r!=null)A.N(r,!1).bB()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LK,w)},
asI(){var x=this
if(!x.x||x.y)return
$.jC().bHa()
x.l(new B.bj2(x))
$.aY.b_$.push(new B.bj3(x))},
mz(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d6()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.Pd(x,"termine").hp(new B.bjf())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.K(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.cb0()
$.jC().RM()
x=v.c
if(x!=null)A.N(x,!1).bB()},
U4(){var x=0,w=A.k(y.H),v=this,u,t
var $async$U4=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a5G(u),$async$U4)
case 2:if(v.c!=null)v.l(new B.biG(v,u))
$.jC().afk(v.as,u)
return A.i(null,w)}})
return A.j($async$U4,w)},
U3(){var x=0,w=A.k(y.H),v=this,u,t
var $async$U3=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.TX(!v.as),$async$U3)
case 2:u=$.jC()
t=v.Q
u.afk(v.as,t)
return A.i(null,w)}})
return A.j($async$U3,w)},
TX(d){return this.aQR(d)},
aQR(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$TX=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.HZ(d),$async$TX)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.qE().$1("Appel : haut-parleur impossible : "+A.aEZ(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.biD(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$TX,w)},
C1(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.Es(),$async$C1)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.SX(!0),$async$C1)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.biE(u))
$.jC().aBm(!0)
u.Vt("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.SX(q),$async$C1)
case 7:if(u.c!=null)u.l(new B.biF(u,q))
$.jC().aBm(q)
case 1:return A.i(v,w)}})
return A.j($async$C1,w)},
IS(){var x=0,w=A.k(y.H),v=this,u
var $async$IS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.Zp(),$async$IS)
case 2:return A.i(null,w)}})
return A.j($async$IS,w)},
auh(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jC()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bd(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bd(C.d.k(C.d.a3(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
U5(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$U5=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Es(),$async$U5)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.biJ(u))
$.jC().aBn("video")
u.Vt("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$U5,w)},
Iw(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Iw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Tj(),$async$Iw)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bW(s)?A.b("Statistiques indisponibles pour cet appel."):B.cwq(s)
t=u.c
t.toString
x=4
return A.d(A.bn(null,null,!0,null,new B.biC(r),t,null,!0,y.H),$async$Iw)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Iw,w)},
IV(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.Ey(),$async$IV)
case 5:if(u.c!=null)u.l(new B.biH())
x=1
break
case 4:x=6
return A.d(t.AE(),$async$IV)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.biI())
case 1:return A.i(v,w)}})
return A.j($async$IV,w)},
bbR(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.axk,u,u,new B.biX(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eG,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.auq:D.aul,C.h,u,u)
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.biY(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eG,u,u,u),u,u))}if(v.x){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.axh,u,u,new B.biZ(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eG,u,u,u),u,u))
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.ax_,u,u,new B.bj_(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eG,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e0(D.tc,new B.bj0(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q8(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e2(p,B.chz(o.e,!1,D.Si),C.u,!1,p,q.gakM(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bv(A.B(A.a([new B.NS(x,v,u,56,p),C.U,B.cv9(x,22),C.v,A.c(q.auh(),p,p,p,p,p,D.yE,p,p,p)],y.p),C.n,C.f,C.I),p,p)}x=A.a([A.Eg(0,x)],y.p)
if(q.ch)x.push(A.eO(p,A.iT(A.S(12),B.chz(o.d,!0,D.Si),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eO(p,new A.ab(36,36,A.aF(!1,D.axj,C.l,p,C.o,p,p,p,p,q.gakM(),p,A.cg(C.ahs,p,p,p,p,C.Q,C.cF,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eO(p,new B.a_1(q.gasH(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eO(24,B.ct9(q.ay,!0,v,o,q.gakQ(),q.gakL(),q.gakN(),q.gakO(),q.garl(),q.gasl(),!0),p,p,0,0,p,p))
x=A.ed(C.bi,x,C.j,C.be,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eO(p,A.or(B.chz(o.e,!1,D.xh),0),1,p,0,p,0,1))
if(q.x)v.push(A.eO(p,new B.a_1(q.gasH(),p),p,p,16,p,16,p))
o=B.cv9(q.a.e,24)
u=A.c(q.auh(),p,p,p,p,p,D.yE,C.a4,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bv(new B.NS(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.B(A.a([C.U,o,C.v,new A.I(C.os,u,p),t,B.ct9(q.ay,!1,r,s,q.gakQ(),q.gakL(),q.gakN(),q.gakO(),q.garl(),q.gasl(),q.x),C.U],x),C.n,C.f,C.k))
v=A.ed(C.bi,v,C.j,C.be,p)
o=v}return A.afA(w,A.dG(p,C.m,A.eW(!0,o,C.Q,!0),p,p,p),new B.bji(q),y.K)}}
B.amL.prototype={
v(d){var x,w,v=this,u=null,t=A.S(28),s=A.a_(new B.zV(C.uM,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aur:D.aus,q=A.b("Appel vid\xe9o")
r=A.a_(new B.zV(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aud:D.auc
w=y.p
q=A.W(A.a([s,r,A.a_(new B.zV(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.B(A.a([q,C.U,A.W(A.a([A.a_(new B.zV(C.Eo,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.zV(D.Ek,!1,A.b("Terminer"),v.as,C.dI,u),1),D.ar4],w),C.n,C.f,C.k,u,u)],w),C.n,C.f,C.I),C.l,u,u,new A.a0(D.tc,u,u,t,u,u,C.y),u,u,u,C.Dv,D.alk,u,u,u)}}
B.a_1.prototype={
v(d){var x=null
return A.B(A.a([new A.ab(48,48,A.aF(!1,D.awZ,C.l,x,C.o,x,x,x,x,this.c,x,A.cg(C.lr,x,x,x,x,C.Q,C.cF,x,x)),x),C.a_,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.W5,x,x,x)],y.p),C.n,C.f,C.I)}}
B.zV.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lr
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.Q,C.cF,t,t)
return A.or(A.B(A.a([new A.ab(72,72,A.aF(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bi4,C.a4,t,t)],y.p),C.n,C.f,C.I),w)}}
B.NS.prototype={
R(){return new B.as1(null,null)}}
B.as1.prototype={
W(){var x,w=this
w.a0()
x=A.cm(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Rs(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aZ(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.Rs(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aNb()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jj(v,x,v,v,t):A.jj(C.t,v,A.c(B.cwF(u.c),v,v,v,v,v,A.A(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.z,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ab(r,r,A.hN(q,new B.bXR(w,s),u),v)}}
B.a6U.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.geo())
x.b1$=null
x.a5()},
bK(){this.cl()
this.ca()
this.ep()}}
B.b4_.prototype={
GH(d){return this.bF4(!1)},
bF4(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iI(0),$async$GH)
case 3:$.aAu()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.TH().Bb(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GH)
case 4:q=f
u.b=q
t.sBo(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GH,w)},
wV(d,e){return this.bFV(d,!1)},
bFV(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iI(0),$async$wV)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.GH(!1),$async$wV)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aAu().adi(d,A.z(y.N,y.z)),$async$wV)
case 6:t=v.a=g
s=u.HM(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.Z5(0,p,u),$async$wV)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.Dw(),$async$wV)
case 11:t.e=new B.b41(v)
t.Q=new B.b42(v)
t.d=new B.b43(v)
return A.i(null,w)}})
return A.j($async$wV,w)},
aXN(d){var x,w,v,u=this
u.c=d
x=d.q8(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBo(0,d)
u.IL()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBo(0,d)
v=u.r
if(v!=null)v.$0()}}},
IL(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$IL=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Sr(0)
if(m==null)m=C.a7
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aWQ(n,s),$async$IL)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.qE().$1("Appel : volume distant impossible : "+A.aEZ(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$IL,w)},
Dw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dw=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cKc(o)
m=B.cKb(o)
B.cKa(o)
r=new B.aZU(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.I2(r),$async$Dw)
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
return A.j($async$Dw,w)},
F8(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F8=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a_s(0),$async$F8)
case 3:t=e
x=4
return A.d(s.I0(0,t),$async$F8)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F8,w)},
F9(d){return this.bv0(d)},
bv0(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.I3(0,new B.Ep(d.h(0,"sdp"),d.h(0,"type"))),$async$F9)
case 3:x=4
return A.d(s.a_p(0),$async$F9)
case 4:t=f
x=5
return A.d(s.I0(0,t),$async$F9)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F9,w)},
Zg(d){return this.bqA(d)},
bqA(d){var x=0,w=A.k(y.H),v=this,u
var $async$Zg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.I3(0,new B.Ep(d.h(0,"sdp"),d.h(0,"type"))),$async$Zg)
case 2:return A.i(null,w)}})
return A.j($async$Zg,w)},
Z8(d){return this.bqg(d)},
bqg(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Z8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.Z_(new B.KE(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ee(d.h(0,"sdpMLineIndex")))),$async$Z8)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Z8,w)},
a5G(d){return this.aH3(d)},
aH3(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5G=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Sr(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slR(0,t)
return A.i(null,w)}})
return A.j($async$a5G,w)},
HZ(d){return this.aGT(d)},
aGT(d){var x=0,w=A.k(y.H),v=this
var $async$HZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aew(d),$async$HZ)
case 2:v.CW=d
x=3
return A.d(v.IL(),$async$HZ)
case 3:return A.i(null,w)}})
return A.j($async$HZ,w)},
SX(d){return this.aGK(d)},
aGK(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$SX=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q8(0)
if(s==null)s=C.a7
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slR(0,d)
return A.i(null,w)}})
return A.j($async$SX,w)},
Zp(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Zp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q8(0)
if(s==null)s=D.HF
if(s.length===0){x=1
break}x=3
return A.d(B.cgC(C.b.gP(s)),$async$Zp)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Zp,w)},
qQ(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qQ=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q8(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAu()
m=y.N
l=y.S
x=7
return A.d(new B.TH().Bb(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qQ)
case 7:r=a2
q=J.cm4(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f9(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dN(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d_(m,y.H),$async$qQ)
case 8:s.d.sBo(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cC6(e,p,m),$async$qQ)
case 9:o=a2
s.as=o
x=10
return A.d(s.Dw(),$async$qQ)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cm3(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a85(n)
if(!i.b(g)){f=new A.aJ($.aO,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qQ)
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
return A.j($async$qQ,w)},
Es(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Es=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qQ(),$async$Es)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.F8(),$async$Es)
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
return A.j($async$Es,w)},
AE(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AE=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ck()===C.b3){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAu()
x=7
return A.d(new B.TH().Hz(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AE)
case 7:q=a3
p=J.cm4(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f9(p)
l=s.b
k=l==null?null:l.q8(0)
n=k==null?D.HF:k
s.ax=J.aw(n)!==0?J.f9(n):null
x=8
return A.d(r.a3W(o),$async$AE)
case 8:s.at=q
s.ay=!0
s.d.sBo(0,q)
x=9
return A.d(s.Dw(),$async$AE)
case 9:o.c=new B.b40(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cm3(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a85(m)
if(!g.b(e)){d=new A.aJ($.aO,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AE)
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
return A.j($async$AE,w)},
Ey(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ey=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a3W(q),$async$Ey)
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
o=o==null?null:o.HM(0)
if(o==null)o=C.a7
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a85(p)
if(!k.b(i)){h=new A.aJ($.aO,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$Ey)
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
s.d.sBo(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ey,w)},
Tj(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Tj=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aY
x=1
break}u=4
x=7
return A.d(J.cCv(o),$async$Tj)
case 7:r=e
q=B.cYP(r,s.Q)
s.Q=q
A.qE().$1("Appel : statistiques : "+B.cwq(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aY
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Tj,w)},
hA(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hA=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.HM(0)
if(p==null)p=C.a7
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a85(r)
if(!m.b(k)){j=new A.aJ($.aO,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hA)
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
return A.d(B.aew(!1),$async$hA)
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
p=p==null?null:p.an(0)
x=20
return A.d(y.x.b(p)?p:A.d_(p,y.H),$async$hA)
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
p=p==null?null:p.HM(0)
if(p==null)p=C.a7
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a85(q)
if(!m.b(k)){j=new A.aJ($.aO,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hA)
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
return A.d(s.d.m(),$async$hA)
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
return A.d(s.e.m(),$async$hA)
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
return A.j($async$hA,w)}}
B.a9M.prototype={
gbt2(){return this.b!=null&&!this.e},
a_f(d,e){return this.bt3(d,e)},
bt3(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_f=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.IK(),$async$a_f)
case 2:return A.i(null,w)}})
return A.j($async$a_f,w)},
IK(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$IK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cCV(B.cfF(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$IK)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkO().a.E(0,C.af.fa(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.da(o,A.x(o).i("da<1>")).bu(s.gbgz(),!0,s.gbeB(),new B.aFZ(s))
u=2
x=6
break
case 4:u=3
m=t
s.a9Y()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IK,w)},
bgA(d){var x,w,v,u
try{x=C.af.d2(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.chI(w))}catch(u){}},
a9Y(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aM7[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dh(A.cK(0,0,0,x),new B.aG_(w))},
OJ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$OJ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$OJ)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkO().an(0)
x=7
return A.d(y._.b(s)?s:A.d_(s,y.z),$async$OJ)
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
return A.j($async$OJ,w)}}
B.adJ.prototype={
uj(d){return this.bCb(d)},
bCb(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$uj=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PQ():r).aU(0),$async$uj)
case 6:r=t.a
r.toString
x=7
return A.d(r.xu(A.wN(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uj)
case 7:x=8
return A.d(t.a.jF(C.Na),$async$uj)
case 8:x=9
return A.d(t.a.iV(1),$async$uj)
case 9:x=10
return A.d(t.a.el(0),$async$uj)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.af(p)
A.qE().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$uj,w)},
d6(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d6=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aU(0)
x=6
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$d6)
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
return A.j($async$d6,w)},
hA(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hA=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$hA)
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
return A.j($async$hA,w)}}
B.aZJ.prototype={
adi(d,e){return this.buB(d,e)},
buB(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$adi=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hV(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c8(t)))
t=J.m(s)
v=B.cK9(C.di.gnB().bv(new A.fv(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$adi,w)}}
B.pJ.prototype={
Sr(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Z(w).i("df<1,aH>"))
J.fW(w,new B.aUY(x))
return x},
q8(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Z(w).i("df<1,aH>"))
J.fW(w,new B.aUZ(x))
return x},
HM(d){var x=A.G(this.Sr(0),!0,y.G)
C.b.t(x,this.q8(0))
return x}}
B.aec.prototype={
aOB(d){var x=this,w=x.d
w.addEventListener("ended",A.c6(new B.aUV(x)))
w.addEventListener("mute",A.c6(new B.aUW(x)))
w.addEventListener("unmute",A.c6(new B.aUX(x)))},
slR(d,e){this.d.enabled=e},
Zh(d,e){return this.bqD(0,e)},
bqD(d,e){var x=0,w=A.k(y.H),v=this
var $async$Zh=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dJ(v.d.applyConstraints(y.m.a(A.c8(e))),y.X),$async$Zh)
case 2:return A.i(null,w)}})
return A.j($async$Zh,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.TH.prototype={
Bb(d,e){return this.aFV(0,e)},
aFV(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bb=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cX6())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hf(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aUK())
e.cd(0,"audio",new B.aUL())}catch(a0){A.qD("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fd(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fW(s,new B.aUM(r))
J.hf(e.h(0,"audio"),"optional")
J.nK(e.h(0,"audio"),r)}}catch(a0){q=A.af(a0)
p=A.bz(a0)
A.qD("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c8(e)
x=10
return A.d(A.dJ(o.getUserMedia(h.a(n)),h),$async$Bb)
case 10:m=a2
i=m
h=i.id
v=new B.pJ(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dJ(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bb)
case 11:l=a2
h=l
g=h.id
v=new B.pJ(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
i=J.m(k)
throw A.n("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Bb,w)},
Hz(d){return this.aFj(d)},
aFj(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hz=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c8(d)
n=y.m
x=10
return A.d(A.dJ(s.getDisplayMedia(n.a(r)),n),$async$Hz)
case 10:q=f
n=q
m=n.id
v=new B.pJ(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c8(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dJ(n.getUserMedia({video:m,audio:l}),y.m),$async$Hz)
case 11:p=f
l=p
m=l.id
v=new B.pJ(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.af(j)
n=J.m(o)
throw A.n("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hz,w)}}
B.agc.prototype={
aOL(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c6(new B.aZL(x)))
w.addEventListener("icecandidate",A.c6(new B.aZM(x)))
w.addEventListener("iceconnectionstatechange",A.c6(new B.aZN(x)))
w.onicegatheringstatechange=A.c6(new B.aZO(x))
w.addEventListener("signalingstatechange",A.c6(new B.aZP(x)))
if(!$.ckB())w.addEventListener("connectionstatechange",A.c6(new B.aZQ(x)))
w.addEventListener("negotiationneeded",A.c6(new B.aZR(x)))
w.addEventListener("track",A.c6(new B.aZS(x)))},
a_s(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_s=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dJ(s.createOffer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_s)
case 3:t=f
v=new B.Ep(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_s,w)},
a_p(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_p=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dJ(s.createAnswer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_p)
case 3:t=f
v=new B.Ep(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_p,w)},
I0(d,e){return this.aGY(0,e)},
aGY(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I0=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dJ(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$I0)
case 2:return A.i(null,w)}})
return A.j($async$I0,w)},
I3(d,e){return this.aHd(0,e)},
aHd(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dJ(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$I3)
case 2:return A.i(null,w)}})
return A.j($async$I3,w)},
Z_(d){return this.bpO(d)},
bpO(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Z_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dJ(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Z_)
case 2:return A.i(null,w)}})
return A.j($async$Z_,w)},
SD(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$SD=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dJ(r.getStats(),y.m),$async$SD)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7h(new B.aZT(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$SD,w)},
an(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$an=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dN(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$an,w)},
Z5(d,e,f){return this.bqa(0,e,f)},
bqa(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Z5=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.age(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Z5,w)}}
B.age.prototype={
a3W(d){return this.bHE(d)},
bHE(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3W=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a3W,w)},
I2(d){return this.aH5(d)},
aH5(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$I2=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Z(o).i("aa<1,at<p,@>>")
n=A.c8(A.G(new A.aa(o,new B.aZY(),n),!0,n.i("aC.E")))
o=n==null?A.c8([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dJ(p.setParameters(r),y.X),$async$I2)
case 7:x=8
return A.d(A.dN(!0,y.y),$async$I2)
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
throw A.n("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I2,w)}}
B.chy.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.VT.prototype={
saBA(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FY()
if(x!=null)x.style.objectFit=e},
avh(){var x=this,w=x.FY(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.ayf(u,x.z!=null,0,t))},
sBo(d,e){var x,w,v,u,t=this
if(e==null){x=t.FY()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q8(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.df(x,A.Z(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.Sr(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.df(x,A.Z(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aZN()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FY()
if(u!=null){u.srcObject=t.x
x=t.FY()
x.toString
t.aku(x)}t.sn(0,t.a.bty(t.z!=null))},
aZN(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FY(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.FY()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eV()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iI(d){var x=0,w=A.k(y.H),v=this
var $async$iI=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Pb()
$.tE().x_("RTCVideoRenderer-"+v.Q,new B.b_3(v),!0)
return A.i(null,w)}})
return A.j($async$iI,w)},
aku(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VV.prototype={
R(){return new B.VW()}}
B.VW.prototype={
W(){var x,w,v=this
v.a0()
v.a.c.ab(0,v.gbaq())
x=v.a
w=x.c
w.as=x.e
w.saBA(0,x.d===D.xh?"contain":"cover")},
bar(){if(this.c!=null)this.l(new B.b_4())},
m(){if(this.c!=null)this.a5()},
aZ(d){var x,w
this.ba(d)
A.dh(A.cK(0,0,10,0),new B.b_6(this))
x=this.a
w=x.c
w.saBA(0,x.d===D.xh?"contain":"cover")},
v(d){return new A.iA(new B.b_5(this),null)}}
B.aco.prototype={
aOh(d,e,f,g){var x=this,w=$.aO
x.a!==$&&A.aQ()
x.a=new B.a14(d,x,new A.bq(new A.aJ(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.XB(g.i("@<0>").aW(g).i("XB<1,2>")).ie(f.a)
w=A.ih(null,new B.aNV(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
ara(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a14.prototype={
E(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e8(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.b1H(d,e)},
hm(d){return this.e8(d,null)},
b1H(d,e){var x=this
if(x.w){x.a.a.e8(d,e)
return}x.c.kq(d,e)
x.arb()
x.b.ara()
x.a.a.an(0).hp(new B.bna())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ara()
x.c.da(0,x.a.a.an(0))}return x.c.a},
arb(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieF:1}
B.aiK.prototype={}
B.aiL.prototype={}
B.B3.prototype={
alS(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HI(d,e))
x.an(0)},
aid(d){var x
if((this.b.b&4)!==0)throw A.n(B.cic())
x=A.c8(d)
x.toString
this.a.send(x)},
zu(d,e,f){return this.bsG(0,e,f)},
bsG(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zu=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.cic())
u.an(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zu,w)},
$icib:1}
B.vO.prototype={}
B.LQ.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.LQ&&e.a===this.a},
gH(d){return C.c.gH(this.a)}}
B.Hi.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hi&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hv(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.HI.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.HI&&e.a===this.a&&e.b===this.b},
gH(d){return A.hv([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Mn.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibF:1}
B.Mm.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aB7.prototype={
gkO(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.axo(w,x)}return v},
aO1(d){d.iP(0,new B.aBb(this),new B.aBc(this),y.a)}}
B.axo.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aJd(0)}}
B.akj.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibF:1}
B.yV.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VP.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yT.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oA.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.agf.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yU.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZI.prototype={}
B.TI.prototype={}
B.JH.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aUI.prototype={}
B.KE.prototype={}
B.VQ.prototype={}
B.chx.prototype={}
B.agd.prototype={}
B.KF.prototype={}
B.KD.prototype={}
B.aZU.prototype={}
B.VR.prototype={}
B.aZZ.prototype={}
B.Ep.prototype={}
B.Y0.prototype={}
B.VS.prototype={}
B.VU.prototype={
ayf(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VU(x,w,v)},
bty(d){return this.ayf(null,d,null,null)},
k(d){var x=this
return A.ai(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ay<~>()","~()","~(Ln)","bU(KE)","bU(VS)","bU(oA)","~(@)","pJ(@)","KD(aH)","at<p,@>(KF)","bU(cib)","~(vO)"])
B.b5k.prototype={
$0(){return J.cC9(this.a.bg())},
$S:1}
B.b5l.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.bz(v)
this.b.e8(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cbP.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.af.fa(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cbO.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCF.prototype={
$1(d){if(d==null)return null
return A.bI(J.m(d))},
$S:130}
B.bjk.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bjj())},
$S:0}
B.bjj.prototype={
$0(){},
$S:0}
B.bj8.prototype={
$1(d){this.a.y9("candidat_ice",d,!1)},
$S:149}
B.bj9.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bj7(x))},
$S:0}
B.bj7.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bja.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjb.prototype={
$0(){},
$S:0}
B.bjc.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bj6(x,w))},
$S:34}
B.bj6.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjd.prototype={
$1(d){},
$S:173}
B.bje.prototype={
$1(d){this.a.yf()},
$S:34}
B.biL.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y9("annule",C.aY,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.biO.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.biP.prototype={
$1(d){this.a.y9("candidat_ice",d,!1)},
$S:149}
B.biQ.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biN(x))},
$S:0}
B.biN.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biR.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biS.prototype={
$0(){return this.a.z=!0},
$S:0}
B.biT.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.biM(x,w))},
$S:34}
B.biM.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.biU.prototype={
$1(d){},
$S:173}
B.biV.prototype={
$1(d){this.a.yf()},
$S:34}
B.bjg.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Xr()},
$S:39}
B.bjh.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.biK.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj4.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj5.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bj1.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bj2.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bj3.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bB()},
$S:9}
B.bjf.prototype={
$1(d){return A.z(y.N,y.z)},
$S:189}
B.biG.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.biD.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.biE.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.biF.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.biJ.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.biC.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eG,x,x,x),v=this.a,u=A.cW(A.c(v,x,x,x,x,x,C.eG,x,x,x),x,C.u,x,x,x,C.F)
return A.by(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.biA(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.biB(v,d),x,x)],y.p),D.tc,u,x,w)},
$S:7}
B.biA.prototype={
$0(){return A.N(this.a,!1).bB()},
$S:0}
B.biB.prototype={
$0(){var x,w,v=null
A.x6(new A.qU(this.a))
x=this.b
A.N(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.K(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.biH.prototype={
$0(){},
$S:0}
B.biI.prototype={
$0(){},
$S:0}
B.biX.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.IS()},
$S:0}
B.biY.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.IV()},
$S:0}
B.biZ.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.Iw()},
$S:0}
B.bj_.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Qq().bp(0,new B.biW(x),y.H)},
$S:0}
B.biW.prototype={
$1(d){return this.a.asI()},
$S:8}
B.bj0.prototype={
$1(d){return A.eW(!0,A.B(this.a,C.n,C.f,C.I),C.Q,!0)},
$S:91}
B.bji.prototype={
$2(d,e){if(!d)this.a.LK()},
$S:205}
B.bXR.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.csl(A.V(u,u,C.l,u,u,new A.a0(u,u,A.bf(C.t.aM(t*(1-s)),C.x,3),u,u,u,C.aO),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.a0(u,u,A.bf(C.t,C.x,2),u,u,u,C.aO),u,w,u,u,u,u,u,w)
e.toString
return A.ed(C.Y,A.a([s,w,e],y.p),C.j,C.be,u)},
$S:1209}
B.cci.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aE(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1210}
B.b41.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b42.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aXN(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b43.prototype={
$1(d){var x
if(d===D.S6){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b40.prototype={
$0(){var x=this.a
if(x.ay){x.Ey()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aFZ.prototype={
$1(d){return this.a.a9Y()},
$S:24}
B.aG_.prototype={
$0(){var x=this.a
if(!x.e)x.IK()},
$S:0}
B.cd1.prototype={
$1(d){return d.length!==0},
$S:5}
B.aUY.prototype={
$1(d){return this.a.push(B.ch_(d))},
$S:24}
B.aUZ.prototype={
$1(d){return this.a.push(B.ch_(d))},
$S:24}
B.aUV.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aUW.prototype={
$1(d){},
$S:26}
B.aUX.prototype={
$1(d){},
$S:26}
B.aUK.prototype={
$0(){return!1},
$S:37}
B.aUL.prototype={
$0(){return!1},
$S:37}
B.aUM.prototype={
$1(d){J.fW(d,new B.aUJ(this.a))},
$S:149}
B.aUJ.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:51}
B.aZL.prototype={
$1(d){},
$S:26}
B.aZM.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KE(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.aZN.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cWC(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ckB())switch(w.cx.a){case 0:w.cy=D.Sb
break
case 1:w.cy=D.Sc
break
case 3:w.cy=D.Sd
break
case 5:w.cy=D.S9
break
case 6:w.cy=D.Sa
break
case 7:w.cy=D.xf
break
default:break}},
$S:33}
B.aZO.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cWD(w.iceGatheringState)},
$S:33}
B.aZP.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cZ7(w.signalingState)},
$S:33}
B.aZQ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cYy(w.connectionState)},
$S:33}
B.aZR.prototype={
$1(d){},
$S:33}
B.aZS.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ch_(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Z(w).i("df<1,aH>"))
v=J.cw(w,new B.aZK(v),y.h)
u.$1(new B.VS(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:26}
B.aZK.prototype={
$1(d){return new B.pJ(d,d.id,this.a.as)},
$S:z+7}
B.aZT.prototype={
$2(d,e){var x,w,v=y.M.a(A.GH(d)),u=A.z(y.N,y.z)
for(x=v.gdv(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Y0(d.id,d.type,u))},
$S:1211}
B.aZX.prototype={
$1(d){var x,w="id",v=y.f.a(A.GH(d)),u=J.dq(v)
if(u.af(v,w))u.j(v,w,C.e.C(A.i3(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.KD(x)},
$S:z+8}
B.aZW.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GH(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bw(j)
x=d.maxFramerate
x=x==null?o:A.bw(x)
w=d.minBitrate
w=w==null?o:A.bw(w)
v=d.numTemporalLayers
v=v==null?o:A.bw(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bw(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.X(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cxC(p.h(0,"priority"))
l=k==null?D.xg:k
this.a.push(new B.KF(q,r,s,u,t,v,w,x,j,l,B.cxC(p.h(0,"networkPriority"))))},
$S:24}
B.aZV.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bw(v)
u=d.parameters
u=u==null?s:A.GH(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agd())},
$S:24}
B.aZY.prototype={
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
x=$.cBO()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cd9.prototype={
$1(d){return J.i6(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:5}
B.b_3.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].Z(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aku(t)
v=y.bU.c
w.push(A.i1(t,"canplay",new B.b__(x),!1,v))
w.push(A.i1(t,"resize",new B.b_0(x),!1,v))
w.push(A.i1(t,"error",new B.b_1(t),!1,v))
w.push(A.i1(t,"ended",new B.b_2(),!1,v))
return t},
$S:159}
B.b__.prototype={
$1(d){this.a.avh()},
$S:24}
B.b_0.prototype={
$1(d){this.a.avh()},
$S:24}
B.b_1.prototype={
$1(d){var x,w,v=this.a.error
A.qD("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Ne.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.ou(x,C.Nd.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.b_2.prototype={
$1(d){},
$S:24}
B.b_4.prototype={
$0(){},
$S:0}
B.b_6.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b_5.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aOM("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bv(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1212}
B.aNV.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.is(w.glI(w),new B.aNU(v),w.gtH())},
$S:0}
B.aNU.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.arb()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bna.prototype={
$1(d){},
$S:25}
B.aES.prototype={
$1(d){this.a.da(0,this.b)},
$S:26}
B.aET.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i3(new B.Mn("Failed to connect WebSocket"))
else this.b.alS(1006,"error")},
$S:26}
B.aEU.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cO("data")
if(typeof x==="string")w.b=new B.LQ(A.bK(x))
else if(typeof x==="object"&&A.cpq(y.m.a(x),"ArrayBuffer"))w.b=new B.Hi(A.JR(y.R.a(x),0,null))
else throw A.n(A.aq("unexpected message type: "+J.aN(x).k(0)))
v.E(0,w.bg())},
$S:23}
B.aEV.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.alS(d.code,d.reason)},
$S:26}
B.aBb.prototype={
$1(d){var x=d.b,w=this.a
new A.da(x,A.x(x).i("da<1>")).df(new B.aB8(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.da(x,A.x(x).i("da<1>")).bCx(new B.aB9(d),new B.aBa(w,d))
w.f.du(0)},
$S:z+10}
B.aB8.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LQ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hi
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HI){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aB9.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cic())
s=A.c8(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aid(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aid(new Uint8Array(A.bD(u)))
break $label1$1}t=A.b5("Cannot send "+J.aN(d).k(0))
throw A.n(t)}}catch(r){if(!(A.af(r) instanceof B.Mm))throw r}},
$S:18}
B.aBa.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zu(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.af(q) instanceof B.Mm))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aBc.prototype={
$1(d){var x,w=d instanceof A.YN?d:new B.akj(J.m(d)),v=this.a
v.f.i3(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hm(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:33};(function aliases(){var x=B.Ij.prototype
x.aJd=x.an
x=B.a6U.prototype
x.aNb=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0i.prototype,"gav8","av9",2)
w(v,"gasl","LK",0)
w(v,"gasH","asI",1)
w(v,"gakO","U4",0)
w(v,"gakN","U3",0)
w(v,"gakL","C1",0)
w(v,"gakM","IS",0)
w(v,"gakQ","U5",0)
w(v,"garl","bbR",1)
x(v=B.a9M.prototype,"gbgz","bgA",6)
w(v,"gbeB","a9Y",1)
w(B.VT.prototype,"gdL","m",0)
w(B.VW.prototype,"gbaq","bar",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ag,[B.Ij,B.aCD,B.Ln,B.aa5,B.b4_,B.a9M,B.adJ,B.aZI,B.TI,B.JH,B.aUI,B.VQ,B.VR,B.aZZ,B.aiL,B.a14,B.aiK,B.B3,B.vO,B.Mn,B.akj,B.KE,B.chx,B.agd,B.KF,B.KD,B.aZU,B.Ep,B.Y0,B.VS,B.VU])
v(B.XB,A.h9)
w(A.Be,[B.b5k,B.cbO,B.bjk,B.bjj,B.bj9,B.bj7,B.bja,B.bjb,B.bj6,B.biL,B.biO,B.biQ,B.biN,B.biR,B.biS,B.biM,B.biK,B.bj4,B.bj5,B.bj1,B.bj2,B.biG,B.biD,B.biE,B.biF,B.biJ,B.biA,B.biB,B.biH,B.biI,B.biX,B.biY,B.biZ,B.bj_,B.b40,B.aG_,B.aUK,B.aUL,B.b_4,B.b_6,B.aNV,B.aNU,B.aBa])
w(A.qV,[B.b5l,B.cbP,B.aCF,B.bj8,B.bjc,B.bjd,B.bje,B.biP,B.biT,B.biU,B.biV,B.bjg,B.bjh,B.bj3,B.bjf,B.biC,B.biW,B.bj0,B.cci,B.b41,B.b42,B.b43,B.aFZ,B.cd1,B.aUY,B.aUZ,B.aUV,B.aUW,B.aUX,B.aUM,B.aZL,B.aZM,B.aZN,B.aZO,B.aZP,B.aZQ,B.aZR,B.aZS,B.aZK,B.aZX,B.aZW,B.aZV,B.aZY,B.cd9,B.b_3,B.b__,B.b_0,B.b_1,B.b_2,B.bna,B.aES,B.aET,B.aEU,B.aEV,B.aBb,B.aB8,B.aB9,B.aBc])
w(A.a1,[B.xm,B.NS,B.VV])
w(A.a3,[B.a0i,B.a6U,B.VW])
w(A.QI,[B.bji,B.bXR,B.aUJ,B.aZT,B.b_5])
w(A.Y,[B.amL,B.a_1,B.zV])
v(B.as1,B.a6U)
v(B.aZJ,B.aZI)
v(B.pJ,B.TI)
v(B.aec,B.JH)
v(B.TH,B.aUI)
v(B.agc,B.VQ)
v(B.age,B.VR)
v(B.chy,B.aZZ)
v(B.VT,A.dH)
w(B.aiL,[B.aco,B.aB7])
w(B.vO,[B.LQ,B.Hi,B.HI])
v(B.Mm,B.Mn)
v(B.axo,B.Ij)
w(A.aou,[B.yV,B.VP,B.yT,B.oA,B.agf,B.yU])
x(B.a6U,A.ez)})()
A.awZ(b.typeUniverse,JSON.parse('{"Ij":{"eF":["1"]},"XB":{"h9":["1","2"],"h9.S":"1","h9.T":"2"},"NS":{"a1":[],"o":[]},"xm":{"a1":[],"o":[]},"a0i":{"a3":["xm"]},"amL":{"Y":[],"o":[]},"a_1":{"Y":[],"o":[]},"zV":{"Y":[],"o":[]},"as1":{"a3":["NS"]},"pJ":{"TI":[]},"aec":{"JH":[]},"agc":{"VQ":[]},"age":{"VR":[]},"VT":{"dH":["VU"],"aX":[]},"VV":{"a1":[],"o":[]},"VW":{"a3":["VV"]},"a14":{"eF":["1"]},"B3":{"cib":[]},"LQ":{"vO":[]},"Hi":{"vO":[]},"HI":{"vO":[]},"Mn":{"bF":[]},"Mm":{"bF":[]},"axo":{"eF":["@"]},"akj":{"bF":[]}}'))
A.ctU(b.typeUniverse,JSON.parse('{"Ij":1,"a14":1,"aiL":1}'))
var y=(function rtii(){var x=A.az
return{b:x("B3"),L:x("bF"),_:x("ay<@>"),x:x("ay<~>"),T:x("C<at<p,R>>"),t:x("C<at<p,@>>"),Q:x("C<JH>"),B:x("C<agd>"),O:x("C<KF>"),o:x("C<Y0>"),d:x("C<jZ<@>>"),s:x("C<p>"),p:x("C<o>"),r:x("C<ag?>"),m:x("aH"),M:x("Tm<ag?,ag?>"),l:x("J<aH>"),F:x("J<at<p,@>>"),J:x("J<Y0>"),j:x("J<@>"),I:x("J<w>"),P:x("at<p,@>"),f:x("at<@,@>"),E:x("TI"),G:x("JH"),h:x("pJ"),R:x("rq"),a:x("bU"),K:x("ag"),W:x("KD"),Y:x("VQ"),e:x("VR"),v:x("Ep"),Z:x("aiK<ag?>"),N:x("p"),i:x("t8"),k:x("fV"),D:x("vO"),U:x("ac<p>"),g:x("dl<Ln>"),n:x("dl<~>"),V:x("bq<B3>"),u:x("bq<@>"),w:x("bq<~>"),bU:x("a0p<aH>"),C:x("qr<aH>"),cF:x("aJ<B3>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("Gi"),y:x("R"),z:x("@"),S:x("w"),A:x("aH?"),cO:x("at<p,@>?"),X:x("ag?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tc=new A.O(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.ahw=new B.aa5(C.cb)
D.alk=new A.U(8,20,8,20)
D.ar4=new A.dD(1,C.aR,C.y7,null)
D.Ek=new A.ad(57639,"MaterialIcons",null,!1)
D.auc=new A.ad(58337,"MaterialIcons",null,!1)
D.aud=new A.ad(58341,"MaterialIcons",null,!1)
D.aul=new A.ad(58721,"MaterialIcons",null,!0)
D.auq=new A.ad(58888,"MaterialIcons",null,!1)
D.aur=new A.ad(59048,"MaterialIcons",null,!1)
D.aus=new A.ad(59049,"MaterialIcons",null,!1)
D.ax_=new A.ap(C.uI,null,C.h,null,null)
D.awZ=new A.ap(C.uI,28,C.h,null,null)
D.auy=new A.ad(61044,"MaterialIcons",null,!1)
D.axh=new A.ap(D.auy,null,C.h,null,null)
D.Ev=new A.ad(58923,"MaterialIcons",null,!1)
D.axk=new A.ap(D.Ev,null,C.h,null,null)
D.axj=new A.ap(D.Ev,20,C.h,null,null)
D.aM7=A.a(x([1,2,4,8,16]),A.az("C<w>"))
D.HF=A.a(x([]),y.Q)
D.NF=new A.fT("FlutterWebRTC.Method",C.by,null)
D.b8Y=new B.oA(0,"RTCIceConnectionStateNew")
D.b8Z=new B.oA(1,"RTCIceConnectionStateChecking")
D.b9_=new B.oA(2,"RTCIceConnectionStateCompleted")
D.b90=new B.oA(3,"RTCIceConnectionStateConnected")
D.b91=new B.oA(4,"RTCIceConnectionStateCount")
D.S6=new B.oA(5,"RTCIceConnectionStateFailed")
D.b92=new B.oA(6,"RTCIceConnectionStateDisconnected")
D.S7=new B.oA(7,"RTCIceConnectionStateClosed")
D.S8=new B.VP(0,"RTCIceGatheringStateNew")
D.b93=new B.VP(1,"RTCIceGatheringStateGathering")
D.b94=new B.VP(2,"RTCIceGatheringStateComplete")
D.xf=new B.yT(0,"RTCPeerConnectionStateClosed")
D.S9=new B.yT(1,"RTCPeerConnectionStateFailed")
D.Sa=new B.yT(2,"RTCPeerConnectionStateDisconnected")
D.Sb=new B.yT(3,"RTCPeerConnectionStateNew")
D.Sc=new B.yT(4,"RTCPeerConnectionStateConnecting")
D.Sd=new B.yT(5,"RTCPeerConnectionStateConnected")
D.Se=new B.yU(0,"veryLow")
D.xg=new B.yU(1,"low")
D.Sf=new B.yU(2,"medium")
D.Sg=new B.yU(3,"high")
D.b95=new B.yV(0,"RTCSignalingStateStable")
D.b96=new B.yV(1,"RTCSignalingStateHaveLocalOffer")
D.b97=new B.yV(2,"RTCSignalingStateHaveRemoteOffer")
D.b98=new B.yV(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b99=new B.yV(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sh=new B.yV(5,"RTCSignalingStateClosed")
D.b9a=new B.VU(0,0,0)
D.xh=new B.agf(0,"RTCVideoViewObjectFitContain")
D.Si=new B.agf(1,"RTCVideoViewObjectFitCover")
D.yE=new A.y(!0,C.aV,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bi4=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cjp=null
$.csP=!1
$.cr0=1
$.cZx=A.X(["very-low",D.Se,"low",D.xg,"medium",D.Sf,"high",D.Sg],y.N,A.az("yU"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d2n","aAu",()=>new B.aZJ())
x($,"d0q","ckB",()=>C.c.q(A.aB(A.aB(A.aB(A.ckf(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d7y","cBO",()=>A.X([D.Se,"very-low",D.xg,"low",D.Sf,"medium",D.Sg,"high"],A.az("yU"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"cUMl0Sw73c2blaWroeq0pkkque8=");