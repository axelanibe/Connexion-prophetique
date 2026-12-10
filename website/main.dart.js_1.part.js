((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ij:function Ij(){},Xy:function Xy(d){this.$ti=d},b5h:function b5h(d){this.a=d},b5i:function b5i(d,e){this.a=d
this.b=e},
cwm(d){var x
B.cb3()
if(d.length===0)return
x=A.c6(new B.cbS(d))
self.window.addEventListener("beforeunload",x)
$.cjq=new B.cbR(x)},
cb3(){var x=$.cjq
if(x!=null)x.$0()
$.cjq=null},
cbS:function cbS(d){this.a=d},
cbR:function cbR(d){this.a=d},
aCB(d){var x,w,v=new B.aCC(),u=J.P(d),t=u.h(d,"id")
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
return new B.aCA(t,x,w)},
chK(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kS(t,y.N,y.z):C.aY
if(u.h(d,"cree_le")!=null)A.bI(J.m(u.h(d,"cree_le")))
return new B.Ln(s,x,w,v)},
cEI(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahA
x=A.a([],y.t)
for(r=J.ac(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kS(s,u,t))}return new B.aa0(x)},
cxg(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.p4(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ati(w,v)},
cUI(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atn(u,A.ja(w)?w:null,v)},
aCA:function aCA(d,e,f){this.a=d
this.c=e
this.w=f},
aCC:function aCC(){},
Ln:function Ln(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aa0:function aa0(d){this.a=d},
azQ(d){return B.cVJ(d)},
cVJ(d){var x=0,w=A.k(y.y),v
var $async$azQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azQ,w)},
cod(d,e,f,g,h,i,j,k,l,m){return new B.xl(f,m,h,l,i,d,j,k,e,g,null)},
cte(d,e,f,g,h,i,j,k,l,m,n){return new B.amJ(e,g,f,d,n,k,j,i,h,l,m,null)},
cvf(d,e){var x=null
return new A.I(C.ov,A.c(d.toUpperCase(),x,2,C.X,x,x,A.A(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.z,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xl:function xl(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0e:function a0e(d,e){var _=this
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
bjh:function bjh(d){this.a=d},
bjg:function bjg(){},
bj5:function bj5(d){this.a=d},
bj6:function bj6(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj7:function bj7(d){this.a=d},
bj8:function bj8(){},
bj9:function bj9(d){this.a=d},
bj3:function bj3(d,e){this.a=d
this.b=e},
bja:function bja(){},
bjb:function bjb(d){this.a=d},
biI:function biI(d){this.a=d},
biL:function biL(d){this.a=d},
biM:function biM(d){this.a=d},
biN:function biN(d){this.a=d},
biK:function biK(d){this.a=d},
biO:function biO(d){this.a=d},
biP:function biP(d){this.a=d},
biQ:function biQ(d){this.a=d},
biJ:function biJ(d,e){this.a=d
this.b=e},
biR:function biR(){},
biS:function biS(d){this.a=d},
bjd:function bjd(d){this.a=d},
bje:function bje(d){this.a=d},
biH:function biH(d){this.a=d},
bj1:function bj1(d){this.a=d},
bj2:function bj2(d){this.a=d},
biZ:function biZ(d,e){this.a=d
this.b=e},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
bjc:function bjc(){},
biD:function biD(d,e){this.a=d
this.b=e},
biA:function biA(d,e){this.a=d
this.b=e},
biB:function biB(d){this.a=d},
biC:function biC(d,e){this.a=d
this.b=e},
biG:function biG(d){this.a=d},
biz:function biz(d){this.a=d},
bix:function bix(d){this.a=d},
biy:function biy(d,e){this.a=d
this.b=e},
biE:function biE(){},
biF:function biF(){},
biU:function biU(d){this.a=d},
biV:function biV(d){this.a=d},
biW:function biW(d){this.a=d},
biX:function biX(d){this.a=d},
biT:function biT(d){this.a=d},
biY:function biY(d){this.a=d},
bjf:function bjf(d){this.a=d},
amJ:function amJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ZZ:function ZZ(d,e){this.c=d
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
arZ:function arZ(d,e){var _=this
_.d=$
_.dj$=d
_.b1$=e
_.c=_.a=null},
bXU:function bXU(d,e){this.a=d
this.b=e},
a6R:function a6R(){},
cYT(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ac(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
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
cww(d){var x=new B.ccl(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.au(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ccl:function ccl(){},
b3X:function b3X(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b3Z:function b3Z(d){this.a=d},
b4_:function b4_(d){this.a=d},
b40:function b40(d){this.a=d},
b3Y:function b3Y(d){this.a=d},
a9H:function a9H(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFV:function aFV(d){this.a=d},
aFW:function aFW(d){this.a=d},
cwL(d){var x=y.U,w=A.G(new A.ab(A.a(d.split(" "),y.s),new B.cd4(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
cd4:function cd4(){},
adF:function adF(){this.a=null},
aZE:function aZE(){},
pI:function pI(d,e,f){this.e=d
this.a=e
this.b=f},
aUT:function aUT(d){this.a=d},
aUU:function aUU(d){this.a=d},
ch1(d){var x=new B.ae8(d)
x.aOM(d)
return x},
ae8:function ae8(d){this.d=d
this.c=null},
aUQ:function aUQ(d){this.a=d},
aUR:function aUR(d){this.a=d},
aUS:function aUS(d){this.a=d},
TG:function TG(){},
aUF:function aUF(){},
aUG:function aUG(){},
aUH:function aUH(d){this.a=d},
aUE:function aUE(d){this.a=d},
cKe(d,e){var x=y.N
x=new B.ag9(d,e,A.z(x,y.E),A.z(x,y.z))
x.aOW(d,e)
return x},
ag9:function ag9(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZG:function aZG(d){this.a=d},
aZH:function aZH(d){this.a=d},
aZI:function aZI(d){this.a=d},
aZJ:function aZJ(d){this.a=d},
aZK:function aZK(d){this.a=d},
aZL:function aZL(d){this.a=d},
aZM:function aZM(d){this.a=d},
aZN:function aZN(d){this.a=d},
aZF:function aZF(d){this.a=d},
aZO:function aZO(d){this.a=d},
cKh(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>"))
x=J.cw(x,new B.aZS(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cKg(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aI(x,new B.aZR(w))
return w},
cKf(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aI(x,new B.aZQ(w))
return w},
aZS:function aZS(){},
aZR:function aZR(d){this.a=d},
aZQ:function aZQ(d){this.a=d},
agb:function agb(d){this.a=d},
aZT:function aZT(){},
chA:function chA(d){this.a=d},
cXa(){return C.b.lg(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cdc())!==-1},
cdc:function cdc(){},
cr3(){var x=A.a([],y.d),w=$.cr4
$.cr4=w+1
return new B.VR(w,x,D.b9e,$.a9())},
VR:function VR(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aZZ:function aZZ(d){this.a=d},
aZV:function aZV(d){this.a=d},
aZW:function aZW(d){this.a=d},
aZX:function aZX(d){this.a=d},
aZY:function aZY(){},
chB(d,e,f){return new B.VT(d,f,e,null)},
VT:function VT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VU:function VU(){this.c=this.a=null},
b__:function b__(){},
b_1:function b_1(d){this.a=d},
b_0:function b_0(d){this.a=d},
coV(d,e,f,g){var x,w={}
w.a=d
x=new B.ack(g.i("ack<0>"))
x.aOs(e,f,w,g)
return x},
ack:function ack(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNQ:function aNQ(d,e){this.a=d
this.b=e},
aNP:function aNP(d){this.a=d},
a10:function a10(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bn7:function bn7(){},
aiH:function aiH(d){this.b=this.a=$
this.$ti=d},
aiI:function aiI(){},
cfH(d,e){return B.cDH(d,e)},
cDH(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cfH=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a25("ws")&&!d.a25("wss"))throw A.n(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B2(r,A.ih(null,null,null,!1,y.D))
u=new A.aJ($.aO,y.cF)
p=new A.bq(u,y.V)
if(J.r(r.readyState,1))p.da(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i3(new B.Mn("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qr(r,"open",!1,y.C).gP(0).bp(0,new B.aEP(p,q),y.H)
t=y.C
s=y.H
new A.qr(r,"error",!1,t).gP(0).bp(0,new B.aEQ(p,q),s)
A.i2(r,"message",new B.aER(q),!1,y.m)
new A.qr(r,"close",!1,t).gP(0).bp(0,new B.aES(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cfH,w)},
B2:function B2(d,e){this.a=d
this.b=e},
aEP:function aEP(d,e){this.a=d
this.b=e},
aEQ:function aEQ(d,e){this.a=d
this.b=e},
aER:function aER(d){this.a=d},
aES:function aES(d,e){this.a=d
this.b=e},
cid(){return new B.Mm("Connection Closed")},
vP:function vP(){},
LQ:function LQ(d){this.a=d},
Hi:function Hi(d){this.a=d},
HI:function HI(d,e){this.a=d
this.b=e},
Mn:function Mn(d){this.a=d},
Mm:function Mm(d){this.a=d},
cD0(d){var x=null,w=$.aO,v=new B.aiH(y.Z),u=y.X,t=A.ih(x,x,x,!0,u),s=A.ih(x,x,x,!0,u)
v.a=B.coV(new A.da(s,A.x(s).i("da<1>")),new A.Oo(t),!0,u)
v.b=B.coV(new A.da(t,A.x(t).i("da<1>")),new A.Oo(s),!1,u)
v=new B.aB4(new A.bq(new A.aJ(w,y.d4),y.w),v)
v.aOc(d)
return v},
aB4:function aB4(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aB8:function aB8(d){this.a=d},
aB5:function aB5(d){this.a=d},
aB6:function aB6(d){this.a=d},
aB7:function aB7(d,e){this.a=d
this.b=e},
aB9:function aB9(d){this.a=d},
axl:function axl(d,e){this.b=d
this.a=e},
akh:function akh(d){this.a=d},
cWG(d){switch(d){case"new":return D.b91
case"checking":return D.b92
case"connected":return D.b94
case"completed":return D.b93
case"failed":return D.S7
case"disconnected":return D.b96
case"closed":return D.S8
case"count":return D.b95}return D.S8},
cWH(d){switch(d){case"new":return D.S9
case"gathering":return D.b97
case"complete":return D.b98}return D.S9},
cZb(d){switch(d){case"stable":return D.b99
case"have-local-offer":return D.b9a
case"have-local-pranswer":return D.b9c
case"have-remote-offer":return D.b9b
case"have-remote-pranswer":return D.b9d
case"closed":return D.Si}return D.Si},
cYC(d){switch(d){case"new":return D.Sc
case"connecting":return D.Sd
case"connected":return D.Se
case"closed":return D.xg
case"disconnected":return D.Sb
case"failed":return D.Sa}return D.xg},
cxI(d){if(d==null)return null
return $.cZB.h(0,d)},
yV:function yV(d,e){this.a=d
this.b=e},
VN:function VN(d,e){this.a=d
this.b=e},
yT:function yT(d,e){this.a=d
this.b=e},
oA:function oA(d,e){this.a=d
this.b=e},
agc:function agc(d,e){this.a=d
this.b=e},
yU:function yU(d,e){this.a=d
this.b=e},
aZD:function aZD(){},
TH:function TH(){},
JH:function JH(){},
aUD:function aUD(){},
KE:function KE(d,e,f){this.a=d
this.b=e
this.c=f},
VO:function VO(){},
chz:function chz(){},
aga:function aga(){},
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
aZP:function aZP(d){this.d=d},
VP:function VP(){},
aZU:function aZU(){},
En:function En(d,e){this.a=d
this.b=e},
XY:function XY(d,e,f){this.a=d
this.b=e
this.d=f},
VQ:function VQ(d,e){this.b=d
this.c=e},
VS:function VS(d,e,f){this.a=d
this.b=e
this.c=f},
cjM(){var x=0,w=A.k(y.H),v
var $async$cjM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cjM,w)},
cgE(d){var x=0,w=A.k(y.y)
var $async$cgE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.k(0))
throw A.n("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cgE,w)},
aes(d){var x=0,w=A.k(y.H),v
var $async$aes=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9T("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aes)
case 2:return A.i(null,w)}})
return A.j($async$aes,w)},
aWL(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kS(y.f.a(A.GH(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.Zm(0,u),$async$aWL)
case 5:case 4:v=A.dP(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWL,w)},
b9T(d,e,f,g){return B.cNM(d,e,f,g,f.i("0?"))},
cNM(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9T=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9S(),$async$b9T)
case 3:v=D.NF.ci(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9T,w)},
b9S(){var x=0,w=A.k(y.H),v,u
var $async$b9S=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.csU?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.NF.ci("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$b9S)
case 4:$.csU=!0
case 3:return A.i(null,w)}})
return A.j($async$b9S,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Ij.prototype={
E(d,e){this.a.E(0,e)},
e8(d,e){this.a.e8(d,e)},
an(d){return this.a.an(0)},
$ieG:1}
B.Xy.prototype={
ie(d){var x=A.cN("subscription"),w=A.ih(new B.b5h(x),null,null,!0,this.$ti.y[1])
x.b=d.is(new B.b5i(this,w),w.gpy(w),w.gtI())
return new A.da(w,A.x(w).i("da<1>"))}}
B.aCA.prototype={}
B.Ln.prototype={}
B.aa0.prototype={}
B.xl.prototype={
R(){return new B.a0e(A.ba(y.N),C.W)}}
B.a0e.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b3X(B.cr3(),B.cr3())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9H(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.bjh(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.adF()
u=w.x
if(u!=null){t=$.jD()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jD()
t=p.r
s=w.e
q=w.d
u.bwl(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TY()
return}if(x.f)p.Ve()
p.t8()},
Ve(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Ve=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uk("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Ve)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ve,w)},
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
if(x.fy)w.hB()
w=$.jD()
if(!(w.r&&w.a===x.r&&!x.y)){B.cb3()
w=x.d
w===$&&A.e()
w.hB()
w=x.e
w===$&&A.e()
w.OL()}x.a5()},
TY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.goL()
o=$.jD()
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
s.cx=new A.aK(o,0,!1).es(m)}B.cwm(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.d(o.bb("/messagerie/appels/"+s.r+"/signaux"),$async$TY)
case 7:r=e
for(o=J.ac(r),m=s.f;o.u();){q=o.gG(o)
p=B.chK(q)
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
break}n.f=new B.bj5(s)
n.r=new B.bj6(s)
n.w=new B.bj7(s)
s.z=!0
if(o)s.l(new B.bj8())
s.dx=A.ij(C.cn,new B.bj9(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cd(n,A.x(n).i("cd<1>")).df(s.gavj())
o=o.w
s.fr=new A.cd(o,A.x(o).i("cd<1>")).df(new B.bja())
s.cy=A.ij(C.el,new B.bjb(s))
s.yg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TY,w)},
aYc(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dh(C.em,new B.biI(this))},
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
j=s.r=B.aCB(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.d(i.FL(j.c),$async$t8)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jD()
i.bw3(j)
B.cwm(s.r)
if(s.a.f)i.a_S()
q=B.aCB(r)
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
p=j.a0L()
o=s.KY()
x=12
return A.d(p,$async$t8)
case 12:n=e
m=B.cEI(n)
x=15
return A.d(o,$async$t8)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.biL(s))
x=16
return A.d(A.fR(C.ok,null,y.z),$async$t8)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.aYc()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wW(A.X(["iceServers",m.a],y.N,y.z),!1),$async$t8)
case 17:j.f=new B.biM(s)
j.r=new B.biN(s)
j.w=new B.biO(s)
if(s.c==null){x=1
break}s.l(new B.biP(s))
i.bDj()
s.dx=A.ij(C.cn,new B.biQ(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cd(i,A.x(i).i("cd<1>")).df(s.gavj())
i=j.w
s.fr=new A.cd(i,A.x(i).i("cd<1>")).df(new B.biR())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.ao()
j.a_k(C.c.kF("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ij(C.el,new B.biS(s))
s.yg()
u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
if(s.c==null){x=1
break}A.qE().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEW(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ce?k.a:s.b8R(g)
j.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t8,w)},
b8R(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KY(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a6O(),$async$KY)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.GJ(!1),$async$KY)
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
return A.j($async$KY,w)},
a6O(){var x=0,w=A.k(y.y),v,u=this
var $async$a6O=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azQ(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6O,w)},
yg(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yg=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.d(p.bb("/messagerie/appels/"+s.r+"/signaux"),$async$yg)
case 7:r=e
for(p=J.ac(r);p.u();){q=p.gG(p)
s.avk(B.chK(q))}u=2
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
return A.j($async$yg,w)},
avk(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.LX(d)
break
case"reponse":if(!t.a.f)return
v=B.cxg(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Zl(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bp(0,new B.bjd(t),y.a).hq(new B.bje(t))
break
case"candidat_ice":u=B.cUI(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Zd(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jx()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
Jx(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jx=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qQ(),$async$Jx)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.biH(s))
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
return A.d(q.Fa(),$async$Jx)
case 14:r=e
if(s.c!=null&&!s.y)s.Vx("offre",r)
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
return A.j($async$Jx,w)},
LX(d){return this.bhI(d)},
bhI(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$LX=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cxg(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qQ(),$async$LX)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bj1(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bj2(s))
$.jD().aBy("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.Fb(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$LX)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Xv()
s.Vx("reponse",r)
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
return A.j($async$LX,w)},
Xv(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d6()
u.l(new B.biZ(u,!1))
t=$.jD()
t.bFB()
s=u.Q
t.afr(u.as,s)
B.cjM()
case 1:return A.i(v,w)}})
return A.j($async$Xv,w)},
ya(d,e,f){return this.b_5(d,e,f)},
Vx(d,e){return this.ya(d,e,!0)},
b_5(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$ya=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.d(s.azs(t.r,e,d),$async$ya)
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
return A.j($async$ya,w)},
LM(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LM=A.f(function(d,e){if(d===1){t=e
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
return A.d(q.Pf(r,"termine"),$async$LM)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cb3()
$.jD().RO()
r=s.c
if(r!=null)A.O(r,!1).bB()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LM,w)},
asR(){var x=this
if(!x.x||x.y)return
$.jD().bHo()
x.l(new B.bj_(x))
$.aZ.aZ$.push(new B.bj0(x))},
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
w.Pf(x,"termine").hq(new B.bjc())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.K(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.cb3()
$.jD().RO()
x=v.c
if(x!=null)A.O(x,!1).bB()},
U6(){var x=0,w=A.k(y.H),v=this,u,t
var $async$U6=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a5N(u),$async$U6)
case 2:if(v.c!=null)v.l(new B.biD(v,u))
$.jD().afr(v.as,u)
return A.i(null,w)}})
return A.j($async$U6,w)},
U5(){var x=0,w=A.k(y.H),v=this,u,t
var $async$U5=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.TZ(!v.as),$async$U5)
case 2:u=$.jD()
t=v.Q
u.afr(v.as,t)
return A.i(null,w)}})
return A.j($async$U5,w)},
TZ(d){return this.aR1(d)},
aR1(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$TZ=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.I0(d),$async$TZ)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.qE().$1("Appel : haut-parleur impossible : "+A.aEW(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.biA(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$TZ,w)},
C2(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C2=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.Eu(),$async$C2)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.SZ(!0),$async$C2)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.biB(u))
$.jD().aBx(!0)
u.Vx("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.SZ(q),$async$C2)
case 7:if(u.c!=null)u.l(new B.biC(u,q))
$.jD().aBx(q)
case 1:return A.i(v,w)}})
return A.j($async$C2,w)},
IU(){var x=0,w=A.k(y.H),v=this,u
var $async$IU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.Zu(),$async$IU)
case 2:return A.i(null,w)}})
return A.j($async$IU,w)},
aur(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jD()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bd(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bd(C.d.k(C.d.a4(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
U7(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$U7=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Eu(),$async$U7)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.biG(u))
$.jD().aBy("video")
u.Vx("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$U7,w)},
Iy(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Iy=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Tl(),$async$Iy)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bW(s)?A.b("Statistiques indisponibles pour cet appel."):B.cww(s)
t=u.c
t.toString
x=4
return A.d(A.bn(null,null,!0,null,new B.biz(r),t,null,!0,y.H),$async$Iy)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Iy,w)},
IX(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IX=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.EA(),$async$IX)
case 5:if(u.c!=null)u.l(new B.biE())
x=1
break
case 4:x=6
return A.d(t.AF(),$async$IX)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.biF())
case 1:return A.i(v,w)}})
return A.j($async$IX,w)},
bc3(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.axn,u,u,new B.biU(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eH,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.aut:D.auo,C.h,u,u)
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.biV(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eH,u,u,u),u,u))}if(v.x){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.axk,u,u,new B.biW(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eH,u,u,u),u,u))
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.ax2,u,u,new B.biX(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eH,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dY(D.tf,new B.biY(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q8(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e2(p,B.chB(o.e,!1,D.Sj),C.u,!1,p,q.gakT(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bt(A.B(A.a([new B.NS(x,v,u,56,p),C.V,B.cvf(x,22),C.v,A.c(q.aur(),p,p,p,p,p,D.yF,p,p,p)],y.p),C.n,C.f,C.J),p,p)}x=A.a([A.yO(0,x)],y.p)
if(q.ch)x.push(A.eP(p,A.jj(A.Q(12),B.chB(o.d,!0,D.Sj),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eP(p,new A.aj(36,36,A.aF(!1,D.axm,C.l,p,C.o,p,p,p,p,q.gakT(),p,A.cg(C.ahw,p,p,p,p,C.Q,C.cE,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eP(p,new B.ZZ(q.gasQ(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eP(24,B.cte(q.ay,!0,v,o,q.gakX(),q.gakS(),q.gakU(),q.gakV(),q.garu(),q.gasu(),!0),p,p,0,0,p,p))
x=A.ek(C.bl,x,C.j,C.bg,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eP(p,A.or(B.chB(o.e,!1,D.xi),0),1,p,0,p,0,1))
if(q.x)v.push(A.eP(p,new B.ZZ(q.gasQ(),p),p,p,16,p,16,p))
o=B.cvf(q.a.e,24)
u=A.c(q.aur(),p,p,p,p,p,D.yF,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.a0(A.bt(new B.NS(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.B(A.a([C.V,o,C.v,new A.I(C.ov,u,p),t,B.cte(q.ay,!1,r,s,q.gakX(),q.gakS(),q.gakU(),q.gakV(),q.garu(),q.gasu(),q.x),C.V],x),C.n,C.f,C.k))
v=A.ek(C.bl,v,C.j,C.bg,p)
o=v}return A.afw(w,A.dG(p,C.m,A.eJ(!0,o,C.Q,!0),p,p,p),new B.bjf(q),y.K)}}
B.amJ.prototype={
v(d){var x,w,v=this,u=null,t=A.Q(28),s=A.a0(new B.zV(C.uO,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.auu:D.auv,q=A.b("Appel vid\xe9o")
r=A.a0(new B.zV(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aug:D.auf
w=y.p
q=A.W(A.a([s,r,A.a0(new B.zV(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.B(A.a([q,C.V,A.W(A.a([A.a0(new B.zV(C.Eo,!1,x,v.r?v.Q:u,u,u),1),A.a0(new B.zV(D.Ek,!1,A.b("Terminer"),v.as,C.dI,u),1),D.ar7],w),C.n,C.f,C.k,u,u)],w),C.n,C.f,C.J),C.l,u,u,new A.Z(D.tf,u,u,t,u,u,C.x),u,u,u,C.Dv,D.alo,u,u,u)}}
B.ZZ.prototype={
v(d){var x=null
return A.B(A.a([new A.aj(48,48,A.aF(!1,D.ax1,C.l,x,C.o,x,x,x,x,this.c,x,A.cg(C.lu,x,x,x,x,C.Q,C.cE,x,x)),x),C.a_,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.W6,x,x,x)],y.p),C.n,C.f,C.J)}}
B.zV.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lu
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.Q,C.cE,t,t)
return A.or(A.B(A.a([new A.aj(72,72,A.aF(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bi1,C.a5,t,t)],y.p),C.n,C.f,C.J),w)}}
B.NS.prototype={
R(){return new B.arZ(null,null)}}
B.arZ.prototype={
W(){var x,w=this
w.a0()
x=A.cm(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Ru(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.Ru(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aNm()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.ji(v,x,v,v,t):A.ji(C.t,v,A.c(B.cwL(u.c),v,v,v,v,v,A.A(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.z,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.aj(r,r,A.hO(q,new B.bXU(w,s),u),v)}}
B.a6R.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.geo())
x.b1$=null
x.a5()},
bK(){this.cm()
this.cb()
this.ep()}}
B.b3X.prototype={
GJ(d){return this.bFi(!1)},
bFi(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iH(0),$async$GJ)
case 3:$.aAr()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.TG().Bc(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GJ)
case 4:q=f
u.b=q
t.sBp(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GJ,w)},
wW(d,e){return this.bG8(d,!1)},
bG8(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wW=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iH(0),$async$wW)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.GJ(!1),$async$wW)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aAr().adq(d,A.z(y.N,y.z)),$async$wW)
case 6:t=v.a=g
s=u.HO(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.Za(0,p,u),$async$wW)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.Dy(),$async$wW)
case 11:t.e=new B.b3Z(v)
t.Q=new B.b4_(v)
t.d=new B.b40(v)
return A.i(null,w)}})
return A.j($async$wW,w)},
aY_(d){var x,w,v,u=this
u.c=d
x=d.q8(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBp(0,d)
u.IN()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBp(0,d)
v=u.r
if(v!=null)v.$0()}}},
IN(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$IN=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.St(0)
if(m==null)m=C.a7
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aWL(n,s),$async$IN)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.qE().$1("Appel : volume distant impossible : "+A.aEW(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$IN,w)},
Dy(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dy=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cKh(o)
m=B.cKg(o)
B.cKf(o)
r=new B.aZP(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.I4(r),$async$Dy)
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
return A.j($async$Dy,w)},
Fa(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a_x(0),$async$Fa)
case 3:t=e
x=4
return A.d(s.I2(0,t),$async$Fa)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fa,w)},
Fb(d){return this.bve(d)},
bve(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.I5(0,new B.En(d.h(0,"sdp"),d.h(0,"type"))),$async$Fb)
case 3:x=4
return A.d(s.a_u(0),$async$Fb)
case 4:t=f
x=5
return A.d(s.I2(0,t),$async$Fb)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fb,w)},
Zl(d){return this.bqO(d)},
bqO(d){var x=0,w=A.k(y.H),v=this,u
var $async$Zl=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.I5(0,new B.En(d.h(0,"sdp"),d.h(0,"type"))),$async$Zl)
case 2:return A.i(null,w)}})
return A.j($async$Zl,w)},
Zd(d){return this.bqu(d)},
bqu(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Zd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.Z4(new B.KE(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ed(d.h(0,"sdpMLineIndex")))),$async$Zd)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Zd,w)},
a5N(d){return this.aHe(d)},
aHe(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5N=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.St(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slR(0,t)
return A.i(null,w)}})
return A.j($async$a5N,w)},
I0(d){return this.aH3(d)},
aH3(d){var x=0,w=A.k(y.H),v=this
var $async$I0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aes(d),$async$I0)
case 2:v.CW=d
x=3
return A.d(v.IN(),$async$I0)
case 3:return A.i(null,w)}})
return A.j($async$I0,w)},
SZ(d){return this.aGV(d)},
aGV(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$SZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q8(0)
if(s==null)s=C.a7
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slR(0,d)
return A.i(null,w)}})
return A.j($async$SZ,w)},
Zu(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Zu=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q8(0)
if(s==null)s=D.HF
if(s.length===0){x=1
break}x=3
return A.d(B.cgE(C.b.gP(s)),$async$Zu)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Zu,w)},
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
$.aAr()
m=y.N
l=y.S
x=7
return A.d(new B.TG().Bc(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qQ)
case 7:r=a2
q=J.cm6(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f9(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dP(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d_(m,y.H),$async$qQ)
case 8:s.d.sBp(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cCc(e,p,m),$async$qQ)
case 9:o=a2
s.as=o
x=10
return A.d(s.Dy(),$async$qQ)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cm5(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a82(n)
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
Eu(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Eu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qQ(),$async$Eu)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.Fa(),$async$Eu)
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
return A.j($async$Eu,w)},
AF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AF=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ck()===C.b4){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAr()
x=7
return A.d(new B.TG().HB(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AF)
case 7:q=a3
p=J.cm6(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f9(p)
l=s.b
k=l==null?null:l.q8(0)
n=k==null?D.HF:k
s.ax=J.aw(n)!==0?J.f9(n):null
x=8
return A.d(r.a41(o),$async$AF)
case 8:s.at=q
s.ay=!0
s.d.sBp(0,q)
x=9
return A.d(s.Dy(),$async$AF)
case 9:o.c=new B.b3Y(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cm5(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a82(m)
if(!g.b(e)){d=new A.aJ($.aO,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AF)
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
return A.j($async$AF,w)},
EA(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EA=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a41(q),$async$EA)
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
o=o==null?null:o.HO(0)
if(o==null)o=C.a7
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a82(p)
if(!k.b(i)){h=new A.aJ($.aO,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$EA)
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
s.d.sBp(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EA,w)},
Tl(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Tl=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aY
x=1
break}u=4
x=7
return A.d(J.cCB(o),$async$Tl)
case 7:r=e
q=B.cYT(r,s.Q)
s.Q=q
A.qE().$1("Appel : statistiques : "+B.cww(q))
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
return A.j($async$Tl,w)},
hB(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hB=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.HO(0)
if(p==null)p=C.a7
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a82(r)
if(!m.b(k)){j=new A.aJ($.aO,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hB)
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
return A.d(B.aes(!1),$async$hB)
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
return A.d(y.x.b(p)?p:A.d_(p,y.H),$async$hB)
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
p=p==null?null:p.HO(0)
if(p==null)p=C.a7
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a82(q)
if(!m.b(k)){j=new A.aJ($.aO,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hB)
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
return A.d(s.d.m(),$async$hB)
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
return A.d(s.e.m(),$async$hB)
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
return A.j($async$hB,w)}}
B.a9H.prototype={
gbtg(){return this.b!=null&&!this.e},
a_k(d,e){return this.bth(d,e)},
bth(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_k=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.IM(),$async$a_k)
case 2:return A.i(null,w)}})
return A.j($async$a_k,w)},
IM(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$IM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cD0(B.cfH(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$IM)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkO().a.E(0,C.ae.fc(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.da(o,A.x(o).i("da<1>")).bu(s.gbgM(),!0,s.gbeO(),new B.aFV(s))
u=2
x=6
break
case 4:u=3
m=t
s.aa4()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IM,w)},
bgN(d){var x,w,v,u
try{x=C.ae.d2(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.chK(w))}catch(u){}},
aa4(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aMd[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dh(A.cK(0,0,0,x),new B.aFW(w))},
OL(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$OL=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$OL)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkO().an(0)
x=7
return A.d(y._.b(s)?s:A.d_(s,y.z),$async$OL)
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
return A.j($async$OL,w)}}
B.adF.prototype={
uk(d){return this.bCp(d)},
bCp(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$uk=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PP():r).aU(0),$async$uk)
case 6:r=t.a
r.toString
x=7
return A.d(r.xv(A.wM(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uk)
case 7:x=8
return A.d(t.a.jF(C.Na),$async$uk)
case 8:x=9
return A.d(t.a.iU(1),$async$uk)
case 9:x=10
return A.d(t.a.el(0),$async$uk)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.qE().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$uk,w)},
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
hB(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hB=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$hB)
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
return A.j($async$hB,w)}}
B.aZE.prototype={
adq(d,e){return this.buP(d,e)},
buP(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$adq=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hW(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c8(t)))
t=J.m(s)
v=B.cKe(C.di.gnA().bv(new A.fv(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$adq,w)}}
B.pI.prototype={
St(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fW(w,new B.aUT(x))
return x},
q8(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fW(w,new B.aUU(x))
return x},
HO(d){var x=A.G(this.St(0),!0,y.G)
C.b.t(x,this.q8(0))
return x}}
B.ae8.prototype={
aOM(d){var x=this,w=x.d
w.addEventListener("ended",A.c6(new B.aUQ(x)))
w.addEventListener("mute",A.c6(new B.aUR(x)))
w.addEventListener("unmute",A.c6(new B.aUS(x)))},
slR(d,e){this.d.enabled=e},
Zm(d,e){return this.bqR(0,e)},
bqR(d,e){var x=0,w=A.k(y.H),v=this
var $async$Zm=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dJ(v.d.applyConstraints(y.m.a(A.c8(e))),y.X),$async$Zm)
case 2:return A.i(null,w)}})
return A.j($async$Zm,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.TG.prototype={
Bc(d,e){return this.aG5(0,e)},
aG5(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bc=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cXa())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hf(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aUF())
e.ce(0,"audio",new B.aUG())}catch(a0){A.qD("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fd(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fW(s,new B.aUH(r))
J.hf(e.h(0,"audio"),"optional")
J.nK(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bA(a0)
A.qD("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c8(e)
x=10
return A.d(A.dJ(o.getUserMedia(h.a(n)),h),$async$Bc)
case 10:m=a2
i=m
h=i.id
v=new B.pI(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dJ(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bc)
case 11:l=a2
h=l
g=h.id
v=new B.pI(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
i=J.m(k)
throw A.n("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Bc,w)},
HB(d){return this.aFu(d)},
aFu(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HB=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c8(d)
n=y.m
x=10
return A.d(A.dJ(s.getDisplayMedia(n.a(r)),n),$async$HB)
case 10:q=f
n=q
m=n.id
v=new B.pI(n,m,"local")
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
return A.d(A.dJ(n.getUserMedia({video:m,audio:l}),y.m),$async$HB)
case 11:p=f
l=p
m=l.id
v=new B.pI(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ae(j)
n=J.m(o)
throw A.n("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HB,w)}}
B.ag9.prototype={
aOW(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c6(new B.aZG(x)))
w.addEventListener("icecandidate",A.c6(new B.aZH(x)))
w.addEventListener("iceconnectionstatechange",A.c6(new B.aZI(x)))
w.onicegatheringstatechange=A.c6(new B.aZJ(x))
w.addEventListener("signalingstatechange",A.c6(new B.aZK(x)))
if(!$.ckD())w.addEventListener("connectionstatechange",A.c6(new B.aZL(x)))
w.addEventListener("negotiationneeded",A.c6(new B.aZM(x)))
w.addEventListener("track",A.c6(new B.aZN(x)))},
a_x(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_x=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dJ(s.createOffer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_x)
case 3:t=f
v=new B.En(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_x,w)},
a_u(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_u=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dJ(s.createAnswer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_u)
case 3:t=f
v=new B.En(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_u,w)},
I2(d,e){return this.aH8(0,e)},
aH8(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dJ(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$I2)
case 2:return A.i(null,w)}})
return A.j($async$I2,w)},
I5(d,e){return this.aHo(0,e)},
aHo(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$I5=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dJ(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$I5)
case 2:return A.i(null,w)}})
return A.j($async$I5,w)},
Z4(d){return this.bq1(d)},
bq1(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Z4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dJ(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Z4)
case 2:return A.i(null,w)}})
return A.j($async$Z4,w)},
SF(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$SF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dJ(r.getStats(),y.m),$async$SF)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7e(new B.aZO(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$SF,w)},
an(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$an=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dP(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$an,w)},
Za(d,e,f){return this.bqo(0,e,f)},
bqo(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Za=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agb(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Za,w)}}
B.agb.prototype={
a41(d){return this.bHS(d)},
bHS(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a41=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a41,w)},
I4(d){return this.aHg(d)},
aHg(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$I4=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("aa<1,av<o,@>>")
n=A.c8(A.G(new A.aa(o,new B.aZT(),n),!0,n.i("aC.E")))
o=n==null?A.c8([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dJ(p.setParameters(r),y.X),$async$I4)
case 7:x=8
return A.d(A.dP(!0,y.y),$async$I4)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ae(l)
if(y.L.b(p)){q=p
throw A.n("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I4,w)}}
B.chA.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.VR.prototype={
saBL(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.G_()
if(x!=null)x.style.objectFit=e},
avr(){var x=this,w=x.G_(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.ayq(u,x.z!=null,0,t))},
sBp(d,e){var x,w,v,u,t=this
if(e==null){x=t.G_()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q8(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ac(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.St(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ac(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b__()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.G_()
if(u!=null){u.srcObject=t.x
x=t.G_()
x.toString
t.akB(x)}t.sp(0,t.a.btM(t.z!=null))},
b__(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
G_(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.G_()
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
iH(d){var x=0,w=A.k(y.H),v=this
var $async$iH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Pa()
$.tE().x0("RTCVideoRenderer-"+v.Q,new B.aZZ(v),!0)
return A.i(null,w)}})
return A.j($async$iH,w)},
akB(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VT.prototype={
R(){return new B.VU()}}
B.VU.prototype={
W(){var x,w,v=this
v.a0()
v.a.c.ab(0,v.gbaD())
x=v.a
w=x.c
w.as=x.e
w.saBL(0,x.d===D.xi?"contain":"cover")},
baE(){if(this.c!=null)this.l(new B.b__())},
m(){if(this.c!=null)this.a5()},
aY(d){var x,w
this.ba(d)
A.dh(A.cK(0,0,10,0),new B.b_1(this))
x=this.a
w=x.c
w.saBL(0,x.d===D.xi?"contain":"cover")},
v(d){return new A.iX(new B.b_0(this),null)}}
B.ack.prototype={
aOs(d,e,f,g){var x=this,w=$.aO
x.a!==$&&A.aQ()
x.a=new B.a10(d,x,new A.bq(new A.aJ(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.Xy(g.i("@<0>").aW(g).i("Xy<1,2>")).ie(f.a)
w=A.ih(null,new B.aNQ(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
ark(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a10.prototype={
E(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e8(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.b1U(d,e)},
hn(d){return this.e8(d,null)},
b1U(d,e){var x=this
if(x.w){x.a.a.e8(d,e)
return}x.c.kq(d,e)
x.arl()
x.b.ark()
x.a.a.an(0).hq(new B.bn7())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ark()
x.c.da(0,x.a.a.an(0))}return x.c.a},
arl(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieG:1}
B.aiH.prototype={}
B.aiI.prototype={}
B.B2.prototype={
am0(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HI(d,e))
x.an(0)},
aik(d){var x
if((this.b.b&4)!==0)throw A.n(B.cid())
x=A.c8(d)
x.toString
this.a.send(x)},
zv(d,e,f){return this.bsU(0,e,f)},
bsU(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zv=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.cid())
u.an(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zv,w)},
$icic:1}
B.vP.prototype={}
B.LQ.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.LQ&&e.a===this.a},
gH(d){return C.c.gH(this.a)}}
B.Hi.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hi&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hv(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.HI.prototype={
n(d,e){if(e==null)return!1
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
B.aB4.prototype={
gkO(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.axl(w,x)}return v},
aOc(d){d.iO(0,new B.aB8(this),new B.aB9(this),y.a)}}
B.axl.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aJo(0)}}
B.akh.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibF:1}
B.yV.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VN.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yT.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oA.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.agc.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yU.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZD.prototype={}
B.TH.prototype={}
B.JH.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aUD.prototype={}
B.KE.prototype={}
B.VO.prototype={}
B.chz.prototype={}
B.aga.prototype={}
B.KF.prototype={}
B.KD.prototype={}
B.aZP.prototype={}
B.VP.prototype={}
B.aZU.prototype={}
B.En.prototype={}
B.XY.prototype={}
B.VQ.prototype={}
B.VS.prototype={
ayq(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VS(x,w,v)},
btM(d){return this.ayq(null,d,null,null)},
k(d){var x=this
return A.ah(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ay<~>()","~()","~(Ln)","bU(KE)","bU(VQ)","bU(oA)","~(@)","pI(@)","KD(aH)","av<o,@>(KF)","bU(cic)","~(vP)"])
B.b5h.prototype={
$0(){return J.cCf(this.a.bg())},
$S:1}
B.b5i.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bA(v)
this.b.e8(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cbS.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ae.fc(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cbR.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCC.prototype={
$1(d){if(d==null)return null
return A.bI(J.m(d))},
$S:132}
B.bjh.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bjg())},
$S:0}
B.bjg.prototype={
$0(){},
$S:0}
B.bj5.prototype={
$1(d){this.a.ya("candidat_ice",d,!1)},
$S:151}
B.bj6.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bj4(x))},
$S:0}
B.bj4.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bj7.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bj8.prototype={
$0(){},
$S:0}
B.bj9.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bj3(x,w))},
$S:34}
B.bj3.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.bja.prototype={
$1(d){},
$S:218}
B.bjb.prototype={
$1(d){this.a.yg()},
$S:34}
B.biI.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.ya("annule",C.aY,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.biL.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.biM.prototype={
$1(d){this.a.ya("candidat_ice",d,!1)},
$S:151}
B.biN.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biK(x))},
$S:0}
B.biK.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biO.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biP.prototype={
$0(){return this.a.z=!0},
$S:0}
B.biQ.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.biJ(x,w))},
$S:34}
B.biJ.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.biR.prototype={
$1(d){},
$S:218}
B.biS.prototype={
$1(d){this.a.yg()},
$S:34}
B.bjd.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Xv()},
$S:39}
B.bje.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.biH.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj1.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj2.prototype={
$0(){return this.a.at=!0},
$S:0}
B.biZ.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bj_.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bj0.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bB()},
$S:9}
B.bjc.prototype={
$1(d){return A.z(y.N,y.z)},
$S:172}
B.biD.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.biA.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.biB.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.biC.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.biG.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.biz.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eH,x,x,x),v=this.a,u=A.cV(A.c(v,x,x,x,x,x,C.eH,x,x,x),x,C.u,x,x,x,C.F)
return A.bz(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bix(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.biy(v,d),x,x)],y.p),D.tf,u,x,w)},
$S:7}
B.bix.prototype={
$0(){return A.O(this.a,!1).bB()},
$S:0}
B.biy.prototype={
$0(){var x,w,v=null
A.x5(new A.qU(this.a))
x=this.b
A.O(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.K(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.biE.prototype={
$0(){},
$S:0}
B.biF.prototype={
$0(){},
$S:0}
B.biU.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.IU()},
$S:0}
B.biV.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.IX()},
$S:0}
B.biW.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.Iy()},
$S:0}
B.biX.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).Qs().bp(0,new B.biT(x),y.H)},
$S:0}
B.biT.prototype={
$1(d){return this.a.asR()},
$S:8}
B.biY.prototype={
$1(d){return A.eJ(!0,A.B(this.a,C.n,C.f,C.J),C.Q,!0)},
$S:77}
B.bjf.prototype={
$2(d,e){if(!d)this.a.LM()},
$S:211}
B.bXU.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.csq(A.V(u,u,C.l,u,u,new A.Z(u,u,A.bf(C.t.aF(t*(1-s)),C.y,3),u,u,u,C.aO),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.Z(u,u,A.bf(C.t,C.y,2),u,u,u,C.aO),u,w,u,u,u,u,u,w)
e.toString
return A.ek(C.a0,A.a([s,w,e],y.p),C.j,C.bg,u)},
$S:1208}
B.ccl.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aE(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1209}
B.b3Z.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4_.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aY_(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b40.prototype={
$1(d){var x
if(d===D.S7){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b3Y.prototype={
$0(){var x=this.a
if(x.ay){x.EA()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aFV.prototype={
$1(d){return this.a.aa4()},
$S:24}
B.aFW.prototype={
$0(){var x=this.a
if(!x.e)x.IM()},
$S:0}
B.cd4.prototype={
$1(d){return d.length!==0},
$S:5}
B.aUT.prototype={
$1(d){return this.a.push(B.ch1(d))},
$S:24}
B.aUU.prototype={
$1(d){return this.a.push(B.ch1(d))},
$S:24}
B.aUQ.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aUR.prototype={
$1(d){},
$S:26}
B.aUS.prototype={
$1(d){},
$S:26}
B.aUF.prototype={
$0(){return!1},
$S:37}
B.aUG.prototype={
$0(){return!1},
$S:37}
B.aUH.prototype={
$1(d){J.fW(d,new B.aUE(this.a))},
$S:151}
B.aUE.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:51}
B.aZG.prototype={
$1(d){},
$S:26}
B.aZH.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KE(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.aZI.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cWG(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ckD())switch(w.cx.a){case 0:w.cy=D.Sc
break
case 1:w.cy=D.Sd
break
case 3:w.cy=D.Se
break
case 5:w.cy=D.Sa
break
case 6:w.cy=D.Sb
break
case 7:w.cy=D.xg
break
default:break}},
$S:33}
B.aZJ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cWH(w.iceGatheringState)},
$S:33}
B.aZK.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cZb(w.signalingState)},
$S:33}
B.aZL.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cYC(w.connectionState)},
$S:33}
B.aZM.prototype={
$1(d){},
$S:33}
B.aZN.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ch1(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
v=J.cw(w,new B.aZF(v),y.h)
u.$1(new B.VQ(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:26}
B.aZF.prototype={
$1(d){return new B.pI(d,d.id,this.a.as)},
$S:z+7}
B.aZO.prototype={
$2(d,e){var x,w,v=y.M.a(A.GH(d)),u=A.z(y.N,y.z)
for(x=v.gdv(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.XY(d.id,d.type,u))},
$S:1210}
B.aZS.prototype={
$1(d){var x,w="id",v=y.f.a(A.GH(d)),u=J.dq(v)
if(u.af(v,w))u.j(v,w,C.e.C(A.i4(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.KD(x)},
$S:z+8}
B.aZR.prototype={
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
k=B.cxI(p.h(0,"priority"))
l=k==null?D.xh:k
this.a.push(new B.KF(q,r,s,u,t,v,w,x,j,l,B.cxI(p.h(0,"networkPriority"))))},
$S:24}
B.aZQ.prototype={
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
this.a.push(new B.aga())},
$S:24}
B.aZT.prototype={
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
x=$.cBU()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cdc.prototype={
$1(d){return J.i7(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:5}
B.aZZ.prototype={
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
x.akB(t)
v=y.bU.c
w.push(A.i2(t,"canplay",new B.aZV(x),!1,v))
w.push(A.i2(t,"resize",new B.aZW(x),!1,v))
w.push(A.i2(t,"error",new B.aZX(t),!1,v))
w.push(A.i2(t,"ended",new B.aZY(),!1,v))
return t},
$S:161}
B.aZV.prototype={
$1(d){this.a.avr()},
$S:24}
B.aZW.prototype={
$1(d){this.a.avr()},
$S:24}
B.aZX.prototype={
$1(d){var x,w,v=this.a.error
A.qD("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Ne.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.ou(x,C.Nd.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.aZY.prototype={
$1(d){},
$S:24}
B.b__.prototype={
$0(){},
$S:0}
B.b_1.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b_0.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aOH("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bt(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1211}
B.aNQ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.is(w.glI(w),new B.aNP(v),w.gtI())},
$S:0}
B.aNP.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.arl()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bn7.prototype={
$1(d){},
$S:25}
B.aEP.prototype={
$1(d){this.a.da(0,this.b)},
$S:26}
B.aEQ.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i3(new B.Mn("Failed to connect WebSocket"))
else this.b.am0(1006,"error")},
$S:26}
B.aER.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cN("data")
if(typeof x==="string")w.b=new B.LQ(A.bK(x))
else if(typeof x==="object"&&A.cpu(y.m.a(x),"ArrayBuffer"))w.b=new B.Hi(A.JR(y.R.a(x),0,null))
else throw A.n(A.aq("unexpected message type: "+J.aN(x).k(0)))
v.E(0,w.bg())},
$S:23}
B.aES.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.am0(d.code,d.reason)},
$S:26}
B.aB8.prototype={
$1(d){var x=d.b,w=this.a
new A.da(x,A.x(x).i("da<1>")).df(new B.aB5(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.da(x,A.x(x).i("da<1>")).bCL(new B.aB6(d),new B.aB7(w,d))
w.f.du(0)},
$S:z+10}
B.aB5.prototype={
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
B.aB6.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cid())
s=A.c8(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aik(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aik(new Uint8Array(A.bD(u)))
break $label1$1}t=A.b5("Cannot send "+J.aN(d).k(0))
throw A.n(t)}}catch(r){if(!(A.ae(r) instanceof B.Mm))throw r}},
$S:18}
B.aB7.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zv(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.Mm))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aB9.prototype={
$1(d){var x,w=d instanceof A.YK?d:new B.akh(J.m(d)),v=this.a
v.f.i3(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hn(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:33};(function aliases(){var x=B.Ij.prototype
x.aJo=x.an
x=B.a6R.prototype
x.aNm=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0e.prototype,"gavj","avk",2)
w(v,"gasu","LM",0)
w(v,"gasQ","asR",1)
w(v,"gakV","U6",0)
w(v,"gakU","U5",0)
w(v,"gakS","C2",0)
w(v,"gakT","IU",0)
w(v,"gakX","U7",0)
w(v,"garu","bc3",1)
x(v=B.a9H.prototype,"gbgM","bgN",6)
w(v,"gbeO","aa4",1)
w(B.VR.prototype,"gdK","m",0)
w(B.VU.prototype,"gbaD","baE",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Ij,B.aCA,B.Ln,B.aa0,B.b3X,B.a9H,B.adF,B.aZD,B.TH,B.JH,B.aUD,B.VO,B.VP,B.aZU,B.aiI,B.a10,B.aiH,B.B2,B.vP,B.Mn,B.akh,B.KE,B.chz,B.aga,B.KF,B.KD,B.aZP,B.En,B.XY,B.VQ,B.VS])
v(B.Xy,A.h9)
w(A.Bd,[B.b5h,B.cbR,B.bjh,B.bjg,B.bj6,B.bj4,B.bj7,B.bj8,B.bj3,B.biI,B.biL,B.biN,B.biK,B.biO,B.biP,B.biJ,B.biH,B.bj1,B.bj2,B.biZ,B.bj_,B.biD,B.biA,B.biB,B.biC,B.biG,B.bix,B.biy,B.biE,B.biF,B.biU,B.biV,B.biW,B.biX,B.b3Y,B.aFW,B.aUF,B.aUG,B.b__,B.b_1,B.aNQ,B.aNP,B.aB7])
w(A.qV,[B.b5i,B.cbS,B.aCC,B.bj5,B.bj9,B.bja,B.bjb,B.biM,B.biQ,B.biR,B.biS,B.bjd,B.bje,B.bj0,B.bjc,B.biz,B.biT,B.biY,B.ccl,B.b3Z,B.b4_,B.b40,B.aFV,B.cd4,B.aUT,B.aUU,B.aUQ,B.aUR,B.aUS,B.aUH,B.aZG,B.aZH,B.aZI,B.aZJ,B.aZK,B.aZL,B.aZM,B.aZN,B.aZF,B.aZS,B.aZR,B.aZQ,B.aZT,B.cdc,B.aZZ,B.aZV,B.aZW,B.aZX,B.aZY,B.bn7,B.aEP,B.aEQ,B.aER,B.aES,B.aB8,B.aB5,B.aB6,B.aB9])
w(A.a1,[B.xl,B.NS,B.VT])
w(A.a3,[B.a0e,B.a6R,B.VU])
w(A.QH,[B.bjf,B.bXU,B.aUE,B.aZO,B.b_0])
w(A.a_,[B.amJ,B.ZZ,B.zV])
v(B.arZ,B.a6R)
v(B.aZE,B.aZD)
v(B.pI,B.TH)
v(B.ae8,B.JH)
v(B.TG,B.aUD)
v(B.ag9,B.VO)
v(B.agb,B.VP)
v(B.chA,B.aZU)
v(B.VR,A.dH)
w(B.aiI,[B.ack,B.aB4])
w(B.vP,[B.LQ,B.Hi,B.HI])
v(B.Mm,B.Mn)
v(B.axl,B.Ij)
w(A.aos,[B.yV,B.VN,B.yT,B.oA,B.agc,B.yU])
x(B.a6R,A.ey)})()
A.awW(b.typeUniverse,JSON.parse('{"Ij":{"eG":["1"]},"Xy":{"h9":["1","2"],"h9.S":"1","h9.T":"2"},"NS":{"a1":[],"p":[]},"xl":{"a1":[],"p":[]},"a0e":{"a3":["xl"]},"amJ":{"a_":[],"p":[]},"ZZ":{"a_":[],"p":[]},"zV":{"a_":[],"p":[]},"arZ":{"a3":["NS"]},"pI":{"TH":[]},"ae8":{"JH":[]},"ag9":{"VO":[]},"agb":{"VP":[]},"VR":{"dH":["VS"],"aY":[]},"VT":{"a1":[],"p":[]},"VU":{"a3":["VT"]},"a10":{"eG":["1"]},"B2":{"cic":[]},"LQ":{"vP":[]},"Hi":{"vP":[]},"HI":{"vP":[]},"Mn":{"bF":[]},"Mm":{"bF":[]},"axl":{"eG":["@"]},"akh":{"bF":[]}}'))
A.ctZ(b.typeUniverse,JSON.parse('{"Ij":1,"a10":1,"aiI":1}'))
var y=(function rtii(){var x=A.az
return{b:x("B2"),L:x("bF"),_:x("ay<@>"),x:x("ay<~>"),T:x("C<av<o,S>>"),t:x("C<av<o,@>>"),Q:x("C<JH>"),B:x("C<aga>"),O:x("C<KF>"),o:x("C<XY>"),d:x("C<jZ<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<af?>"),m:x("aH"),M:x("Tl<af?,af?>"),l:x("J<aH>"),F:x("J<av<o,@>>"),J:x("J<XY>"),j:x("J<@>"),I:x("J<w>"),P:x("av<o,@>"),f:x("av<@,@>"),E:x("TH"),G:x("JH"),h:x("pI"),R:x("rq"),a:x("bU"),K:x("af"),W:x("KD"),Y:x("VO"),e:x("VP"),v:x("En"),Z:x("aiH<af?>"),N:x("o"),i:x("t8"),k:x("fV"),D:x("vP"),U:x("ab<o>"),g:x("dl<Ln>"),n:x("dl<~>"),V:x("bq<B2>"),u:x("bq<@>"),w:x("bq<~>"),bU:x("a0l<aH>"),C:x("qr<aH>"),cF:x("aJ<B2>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("Gi"),y:x("S"),z:x("@"),S:x("w"),A:x("aH?"),cO:x("av<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tf=new A.N(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.ahA=new B.aa0(C.cb)
D.alo=new A.U(8,20,8,20)
D.ar7=new A.dD(1,C.aR,C.y8,null)
D.Ek=new A.ad(57639,"MaterialIcons",null,!1)
D.auf=new A.ad(58337,"MaterialIcons",null,!1)
D.aug=new A.ad(58341,"MaterialIcons",null,!1)
D.auo=new A.ad(58721,"MaterialIcons",null,!0)
D.aut=new A.ad(58888,"MaterialIcons",null,!1)
D.auu=new A.ad(59048,"MaterialIcons",null,!1)
D.auv=new A.ad(59049,"MaterialIcons",null,!1)
D.ax2=new A.ap(C.uK,null,C.h,null,null)
D.ax1=new A.ap(C.uK,28,C.h,null,null)
D.auB=new A.ad(61044,"MaterialIcons",null,!1)
D.axk=new A.ap(D.auB,null,C.h,null,null)
D.Ev=new A.ad(58923,"MaterialIcons",null,!1)
D.axn=new A.ap(D.Ev,null,C.h,null,null)
D.axm=new A.ap(D.Ev,20,C.h,null,null)
D.aMd=A.a(x([1,2,4,8,16]),A.az("C<w>"))
D.HF=A.a(x([]),y.Q)
D.NF=new A.fT("FlutterWebRTC.Method",C.bz,null)
D.b91=new B.oA(0,"RTCIceConnectionStateNew")
D.b92=new B.oA(1,"RTCIceConnectionStateChecking")
D.b93=new B.oA(2,"RTCIceConnectionStateCompleted")
D.b94=new B.oA(3,"RTCIceConnectionStateConnected")
D.b95=new B.oA(4,"RTCIceConnectionStateCount")
D.S7=new B.oA(5,"RTCIceConnectionStateFailed")
D.b96=new B.oA(6,"RTCIceConnectionStateDisconnected")
D.S8=new B.oA(7,"RTCIceConnectionStateClosed")
D.S9=new B.VN(0,"RTCIceGatheringStateNew")
D.b97=new B.VN(1,"RTCIceGatheringStateGathering")
D.b98=new B.VN(2,"RTCIceGatheringStateComplete")
D.xg=new B.yT(0,"RTCPeerConnectionStateClosed")
D.Sa=new B.yT(1,"RTCPeerConnectionStateFailed")
D.Sb=new B.yT(2,"RTCPeerConnectionStateDisconnected")
D.Sc=new B.yT(3,"RTCPeerConnectionStateNew")
D.Sd=new B.yT(4,"RTCPeerConnectionStateConnecting")
D.Se=new B.yT(5,"RTCPeerConnectionStateConnected")
D.Sf=new B.yU(0,"veryLow")
D.xh=new B.yU(1,"low")
D.Sg=new B.yU(2,"medium")
D.Sh=new B.yU(3,"high")
D.b99=new B.yV(0,"RTCSignalingStateStable")
D.b9a=new B.yV(1,"RTCSignalingStateHaveLocalOffer")
D.b9b=new B.yV(2,"RTCSignalingStateHaveRemoteOffer")
D.b9c=new B.yV(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b9d=new B.yV(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Si=new B.yV(5,"RTCSignalingStateClosed")
D.b9e=new B.VS(0,0,0)
D.xi=new B.agc(0,"RTCVideoViewObjectFitContain")
D.Sj=new B.agc(1,"RTCVideoViewObjectFitCover")
D.yF=new A.y(!0,C.aV,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bi1=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cjq=null
$.csU=!1
$.cr4=1
$.cZB=A.X(["very-low",D.Sf,"low",D.xh,"medium",D.Sg,"high",D.Sh],y.N,A.az("yU"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d2r","aAr",()=>new B.aZE())
x($,"d0u","ckD",()=>C.c.q(A.aB(A.aB(A.aB(A.ckh(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d7C","cBU",()=>A.X([D.Sf,"very-low",D.xh,"low",D.Sg,"medium",D.Sh,"high"],A.az("yU"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"mbnBsPC/lxFwCRtSo2G4OYjwz0c=");