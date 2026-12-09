((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Id:function Id(){},Xo:function Xo(d){this.$ti=d},b4Q:function b4Q(d){this.a=d},b4R:function b4R(d,e){this.a=d
this.b=e},
cvk(d){var x
B.caa()
if(d.length===0)return
x=A.c4(new B.caZ(d))
self.window.addEventListener("beforeunload",x)
$.cis=new B.caY(x)},
caa(){var x=$.cis
if(x!=null)x.$0()
$.cis=null},
caZ:function caZ(d){this.a=d},
caY:function caY(d){this.a=d},
aCd(d){var x,w,v=new B.aCe(),u=J.P(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.ak(u.h(d,"appele_id"))
A.ak(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCc(t,x,w)},
cgM(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kP(t,y.N,y.z):C.aY
if(u.h(d,"cree_le")!=null)A.bN(J.n(u.h(d,"cree_le")))
return new B.Li(s,x,w,v)},
cDG(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahi
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kP(s,u,t))}return new B.a9K(x)},
cwe(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.p0(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.asX(w,v)},
cTF(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.at1(u,A.ja(w)?w:null,v)},
aCc:function aCc(d,e,f){this.a=d
this.c=e
this.w=f},
aCe:function aCe(){},
Li:function Li(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9K:function a9K(d){this.a=d},
azr(d){return B.cUF(d)},
cUF(d){var x=0,w=A.k(y.y),v
var $async$azr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azr,w)},
cne(d,e,f,g,h,i,j,k,l,m){return new B.xk(f,m,h,l,i,d,j,k,e,g,null)},
csf(d,e,f,g,h,i,j,k,l,m,n){return new B.amt(e,g,f,d,n,k,j,i,h,l,m,null)},
cud(d,e){var x=null
return new A.I(C.ou,A.c(d.toUpperCase(),x,2,C.Z,x,x,A.A(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xk:function xk(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a03:function a03(d,e){var _=this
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
biK:function biK(d){this.a=d},
biJ:function biJ(){},
biy:function biy(d){this.a=d},
biz:function biz(d){this.a=d},
bix:function bix(d){this.a=d},
biA:function biA(d){this.a=d},
biB:function biB(){},
biC:function biC(d){this.a=d},
biw:function biw(d,e){this.a=d
this.b=e},
biD:function biD(){},
biE:function biE(d){this.a=d},
bia:function bia(d){this.a=d},
bid:function bid(d){this.a=d},
bie:function bie(d){this.a=d},
bif:function bif(d){this.a=d},
bic:function bic(d){this.a=d},
big:function big(d){this.a=d},
bih:function bih(d){this.a=d},
bii:function bii(d){this.a=d},
bib:function bib(d,e){this.a=d
this.b=e},
bij:function bij(){},
bik:function bik(d){this.a=d},
biG:function biG(d){this.a=d},
biH:function biH(d){this.a=d},
bi9:function bi9(d){this.a=d},
biu:function biu(d){this.a=d},
biv:function biv(d){this.a=d},
bir:function bir(d,e){this.a=d
this.b=e},
bis:function bis(d){this.a=d},
bit:function bit(d){this.a=d},
biF:function biF(){},
bi5:function bi5(d,e){this.a=d
this.b=e},
bi2:function bi2(d,e){this.a=d
this.b=e},
bi3:function bi3(d){this.a=d},
bi4:function bi4(d,e){this.a=d
this.b=e},
bi8:function bi8(d){this.a=d},
bi1:function bi1(d){this.a=d},
bi_:function bi_(d){this.a=d},
bi0:function bi0(d,e){this.a=d
this.b=e},
bi6:function bi6(){},
bi7:function bi7(){},
bim:function bim(d){this.a=d},
bin:function bin(d){this.a=d},
bio:function bio(d){this.a=d},
bip:function bip(d){this.a=d},
bil:function bil(d){this.a=d},
biq:function biq(d){this.a=d},
biI:function biI(d){this.a=d},
amt:function amt(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ZO:function ZO(d,e){this.c=d
this.a=e},
zU:function zU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NL:function NL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
arD:function arD(d,e){var _=this
_.d=$
_.dj$=d
_.b1$=e
_.c=_.a=null},
bX9:function bX9(d,e){this.a=d
this.b=e},
a6A:function a6A(){},
cXP(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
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
cvu(d){var x=new B.cbr(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cbr:function cbr(){},
b3w:function b3w(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b3y:function b3y(d){this.a=d},
b3z:function b3z(d){this.a=d},
b3A:function b3A(d){this.a=d},
b3x:function b3x(d){this.a=d},
a9q:function a9q(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFw:function aFw(d){this.a=d},
aFx:function aFx(d){this.a=d},
cvJ(d){var x=y.U,w=A.G(new A.ac(A.a(d.split(" "),y.s),new B.cc7(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
cc7:function cc7(){},
adn:function adn(){this.a=null},
aZg:function aZg(){},
pH:function pH(d,e,f){this.e=d
this.a=e
this.b=f},
aUv:function aUv(d){this.a=d},
aUw:function aUw(d){this.a=d},
cg5(d){var x=new B.adS(d)
x.aOo(d)
return x},
adS:function adS(d){this.d=d
this.c=null},
aUs:function aUs(d){this.a=d},
aUt:function aUt(d){this.a=d},
aUu:function aUu(d){this.a=d},
Tv:function Tv(){},
aUh:function aUh(){},
aUi:function aUi(){},
aUj:function aUj(d){this.a=d},
aUg:function aUg(d){this.a=d},
cJc(d,e){var x=y.N
x=new B.afT(d,e,A.z(x,y.E),A.z(x,y.z))
x.aOy(d,e)
return x},
afT:function afT(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZi:function aZi(d){this.a=d},
aZj:function aZj(d){this.a=d},
aZk:function aZk(d){this.a=d},
aZl:function aZl(d){this.a=d},
aZm:function aZm(d){this.a=d},
aZn:function aZn(d){this.a=d},
aZo:function aZo(d){this.a=d},
aZp:function aZp(d){this.a=d},
aZh:function aZh(d){this.a=d},
aZq:function aZq(d){this.a=d},
cJf(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>"))
x=J.cw(x,new B.aZu(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cJe(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aZt(w))
return w},
cJd(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aZs(w))
return w},
aZu:function aZu(){},
aZt:function aZt(d){this.a=d},
aZs:function aZs(d){this.a=d},
afV:function afV(d){this.a=d},
aZv:function aZv(){},
cgD:function cgD(d){this.a=d},
cW6(){return C.b.lg(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ccf())!==-1},
ccf:function ccf(){},
cq3(){var x=A.a([],y.d),w=$.cq4
$.cq4=w+1
return new B.VH(w,x,D.b8S,$.aa())},
VH:function VH(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aZB:function aZB(d){this.a=d},
aZx:function aZx(d){this.a=d},
aZy:function aZy(d){this.a=d},
aZz:function aZz(d){this.a=d},
aZA:function aZA(){},
cgE(d,e,f){return new B.VJ(d,f,e,null)},
VJ:function VJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VK:function VK(){this.c=this.a=null},
aZC:function aZC(){},
aZE:function aZE(d){this.a=d},
aZD:function aZD(d){this.a=d},
cnU(d,e,f,g){var x,w={}
w.a=d
x=new B.ac2(g.i("ac2<0>"))
x.aO4(e,f,w,g)
return x},
ac2:function ac2(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNs:function aNs(d,e){this.a=d
this.b=e},
aNr:function aNr(d){this.a=d},
a0P:function a0P(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bmt:function bmt(){},
ais:function ais(d){this.b=this.a=$
this.$ti=d},
ait:function ait(){},
ceL(d,e){return B.cCF(d,e)},
cCF(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$ceL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a1K("ws")&&!d.a1K("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B1(r,A.ih(null,null,null,!1,y.D))
u=new A.aJ($.aN,y.cF)
p=new A.bp(u,y.V)
if(J.r(r.readyState,1))p.da(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i3(new B.Mg("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qp(r,"open",!1,y.C).gP(0).bp(0,new B.aEq(p,q),y.H)
t=y.C
s=y.H
new A.qp(r,"error",!1,t).gP(0).bp(0,new B.aEr(p,q),s)
A.i0(r,"message",new B.aEs(q),!1,y.m)
new A.qp(r,"close",!1,t).gP(0).bp(0,new B.aEt(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ceL,w)},
B1:function B1(d,e){this.a=d
this.b=e},
aEq:function aEq(d,e){this.a=d
this.b=e},
aEr:function aEr(d,e){this.a=d
this.b=e},
aEs:function aEs(d){this.a=d},
aEt:function aEt(d,e){this.a=d
this.b=e},
chg(){return new B.Mf("Connection Closed")},
vL:function vL(){},
LJ:function LJ(d){this.a=d},
Hd:function Hd(d){this.a=d},
HC:function HC(d,e){this.a=d
this.b=e},
Mg:function Mg(d){this.a=d},
Mf:function Mf(d){this.a=d},
cBZ(d){var x=null,w=$.aN,v=new B.ais(y.Z),u=y.X,t=A.ih(x,x,x,!0,u),s=A.ih(x,x,x,!0,u)
v.a=B.cnU(new A.d9(s,A.x(s).i("d9<1>")),new A.Og(t),!0,u)
v.b=B.cnU(new A.d9(t,A.x(t).i("d9<1>")),new A.Og(s),!1,u)
v=new B.aAH(new A.bp(new A.aJ(w,y.d4),y.w),v)
v.aNP(d)
return v},
aAH:function aAH(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aAL:function aAL(d){this.a=d},
aAI:function aAI(d){this.a=d},
aAJ:function aAJ(d){this.a=d},
aAK:function aAK(d,e){this.a=d
this.b=e},
aAM:function aAM(d){this.a=d},
awY:function awY(d,e){this.b=d
this.a=e},
ak1:function ak1(d){this.a=d},
cVC(d){switch(d){case"new":return D.b8F
case"checking":return D.b8G
case"connected":return D.b8I
case"completed":return D.b8H
case"failed":return D.S_
case"disconnected":return D.b8K
case"closed":return D.S0
case"count":return D.b8J}return D.S0},
cVD(d){switch(d){case"new":return D.S1
case"gathering":return D.b8L
case"complete":return D.b8M}return D.S1},
cY7(d){switch(d){case"stable":return D.b8N
case"have-local-offer":return D.b8O
case"have-local-pranswer":return D.b8Q
case"have-remote-offer":return D.b8P
case"have-remote-pranswer":return D.b8R
case"closed":return D.Sa}return D.Sa},
cXy(d){switch(d){case"new":return D.S4
case"connecting":return D.S5
case"connected":return D.S6
case"closed":return D.x8
case"disconnected":return D.S3
case"failed":return D.S2}return D.x8},
cwF(d){if(d==null)return null
return $.cYx.h(0,d)},
yU:function yU(d,e){this.a=d
this.b=e},
VD:function VD(d,e){this.a=d
this.b=e},
yS:function yS(d,e){this.a=d
this.b=e},
ox:function ox(d,e){this.a=d
this.b=e},
afW:function afW(d,e){this.a=d
this.b=e},
yT:function yT(d,e){this.a=d
this.b=e},
aZf:function aZf(){},
Tw:function Tw(){},
JB:function JB(){},
aUf:function aUf(){},
Kz:function Kz(d,e,f){this.a=d
this.b=e
this.c=f},
VE:function VE(){},
cgC:function cgC(){},
afU:function afU(){},
KA:function KA(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ky:function Ky(d){this.b=d},
aZr:function aZr(d){this.d=d},
VF:function VF(){},
aZw:function aZw(){},
El:function El(d,e){this.a=d
this.b=e},
XN:function XN(d,e,f){this.a=d
this.b=e
this.d=f},
VG:function VG(d,e){this.b=d
this.c=e},
VI:function VI(d,e,f){this.a=d
this.b=e
this.c=f},
ciO(){var x=0,w=A.k(y.H),v
var $async$ciO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ciO,w)},
cfI(d){var x=0,w=A.k(y.y)
var $async$cfI=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.k(0))
throw A.m("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cfI,w)},
aeb(d){var x=0,w=A.k(y.H),v
var $async$aeb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9s("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aeb)
case 2:return A.i(null,w)}})
return A.j($async$aeb,w)},
aWn(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWn=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kP(y.f.a(A.GC(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.Z2(0,u),$async$aWn)
case 5:case 4:v=A.dN(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWn,w)},
b9s(d,e,f,g){return B.cMJ(d,e,f,g,f.i("0?"))},
cMJ(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9s=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9r(),$async$b9s)
case 3:v=D.Nx.cg(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9s,w)},
b9r(){var x=0,w=A.k(y.H),v,u
var $async$b9r=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.crV?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.Nx.cg("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$b9r)
case 4:$.crV=!0
case 3:return A.i(null,w)}})
return A.j($async$b9r,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Id.prototype={
E(d,e){this.a.E(0,e)},
e7(d,e){this.a.e7(d,e)},
am(d){return this.a.am(0)},
$ieF:1}
B.Xo.prototype={
ie(d){var x=A.cM("subscription"),w=A.ih(new B.b4Q(x),null,null,!0,this.$ti.y[1])
x.b=d.is(new B.b4R(this,w),w.gpy(w),w.gtH())
return new A.d9(w,A.x(w).i("d9<1>"))}}
B.aCc.prototype={}
B.Li.prototype={}
B.a9K.prototype={}
B.xk.prototype={
R(){return new B.a03(A.ba(y.N),C.W)}}
B.a03.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b3w(B.cq3(),B.cq3())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9q(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.biK(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.adn()
u=w.x
if(u!=null){t=$.jA()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jA()
t=p.r
s=w.e
q=w.d
u.bvJ(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TK()
return}if(x.f)p.UZ()
p.t8()},
UZ(){var x=0,w=A.k(y.H),v,u=this,t
var $async$UZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uh("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$UZ)
case 3:case 1:return A.i(v,w)}})
return A.j($async$UZ,w)},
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
if(x.fy)w.hz()
w=$.jA()
if(!(w.r&&w.a===x.r&&!x.y)){B.caa()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Oz()}x.a6()},
TK(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.goL()
o=$.jA()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q7(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).es(m)}B.cvk(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.d(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$TK)
case 7:r=e
for(o=J.ae(r),m=s.f;o.u();){q=o.gG(o)
p=B.cgM(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mx(A.b("Appel termin\xe9"))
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
break}n.f=new B.biy(s)
n.r=new B.biz(s)
n.w=new B.biA(s)
s.z=!0
if(o)s.l(new B.biB())
s.dx=A.ij(C.cl,new B.biC(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cd(n,A.x(n).i("cd<1>")).df(s.gauW())
o=o.w
s.fr=new A.cd(o,A.x(o).i("cd<1>")).df(new B.biD())
s.cy=A.ij(C.em,new B.biE(s))
s.yc()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TK,w)},
aXG(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dh(C.en,new B.bia(this))},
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
j=s.r=B.aCd(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.d(i.FF(j.c),$async$t8)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jA()
i.bvr(j)
B.cvk(s.r)
if(s.a.f)i.a_w()
q=B.aCd(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mx(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.goL()
g="ice"
s.a.toString
j=$.ao()
p=j.a0p()
o=s.KO()
x=12
return A.d(p,$async$t8)
case 12:n=e
m=B.cDG(n)
x=15
return A.d(o,$async$t8)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bid(s))
x=16
return A.d(A.fW(C.oh,null,y.z),$async$t8)
case 16:if(s.c==null){x=1
break}s.mx(null)
x=1
break
case 14:s.aXG()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wU(A.X(["iceServers",m.a],y.N,y.z),!1),$async$t8)
case 17:j.f=new B.bie(s)
j.r=new B.bif(s)
j.w=new B.big(s)
if(s.c==null){x=1
break}s.l(new B.bih(s))
i.bCI()
s.dx=A.ij(C.cl,new B.bii(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cd(i,A.x(i).i("cd<1>")).df(s.gauW())
i=j.w
s.fr=new A.cd(i,A.x(i).i("cd<1>")).df(new B.bij())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.ao()
j.a__(C.c.kE("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ij(C.em,new B.bik(s))
s.yc()
u=2
x=6
break
case 4:u=3
f=t
k=A.ad(f)
if(s.c==null){x=1
break}A.qC().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEx(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ce?k.a:s.b8j(g)
j.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mx(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t8,w)},
b8j(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KO(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a6s(),$async$KO)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.GC(!1),$async$KO)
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
return A.j($async$KO,w)},
a6s(){var x=0,w=A.k(y.y),v,u=this
var $async$a6s=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azr(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6s,w)},
yc(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yc=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.d(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$yc)
case 7:r=e
for(p=J.ae(r);p.u();){q=p.gG(p)
s.auX(B.cgM(q))}u=2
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
return A.j($async$yc,w)},
auX(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.LO(d)
break
case"reponse":if(!t.a.f)return
v=B.cwe(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Z1(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bp(0,new B.biG(t),y.a).hp(new B.biH(t))
break
case"candidat_ice":u=B.cTF(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.YU(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jo()
break
case"refuse":t.mx(A.b("Appel refus\xe9"))
break
case"annule":t.mx(A.b("Appel annul\xe9"))
break
case"termine":t.mx(A.b("Appel termin\xe9"))
break}},
Jo(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jo=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qO(),$async$Jo)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bi9(s))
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
return A.d(q.F5(),$async$Jo)
case 14:r=e
if(s.c!=null&&!s.y)s.Vh("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Jo,w)},
LO(d){return this.bha(d)},
bha(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$LO=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cwe(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qO(),$async$LO)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.biu(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.biv(s))
$.jA().aB9("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.F6(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$LO)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Xd()
s.Vh("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LO,w)},
Xd(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xd=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d6()
u.l(new B.bir(u,!1))
t=$.jA()
t.bEY()
s=u.Q
t.af8(u.as,s)
B.ciO()
case 1:return A.i(v,w)}})
return A.j($async$Xd,w)},
y6(d,e,f){return this.aZz(d,e,f)},
Vh(d,e){return this.y6(d,e,!0)},
aZz(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y6=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.d(s.az3(t.r,e,d),$async$y6)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$y6,w)},
LD(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LD=A.f(function(d,e){if(d===1){t=e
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
return A.d(q.P3(r,"termine"),$async$LD)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.caa()
$.jA().RA()
r=s.c
if(r!=null)A.N(r,!1).bB()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LD,w)},
asw(){var x=this
if(!x.x||x.y)return
$.jA().bGL()
x.l(new B.bis(x))
$.aX.aZ$.push(new B.bit(x))},
mx(d){var x,w,v=this,u=null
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
w.P3(x,"termine").hp(new B.biF())}if(d!=null&&v.c!=null)v.c.v(y.q).f.F(A.K(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.caa()
$.jA().RA()
x=v.c
if(x!=null)A.N(x,!1).bB()},
TT(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TT=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a5q(u),$async$TT)
case 2:if(v.c!=null)v.l(new B.bi5(v,u))
$.jA().af8(v.as,u)
return A.i(null,w)}})
return A.j($async$TT,w)},
TS(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.TL(!v.as),$async$TS)
case 2:u=$.jA()
t=v.Q
u.af8(v.as,t)
return A.i(null,w)}})
return A.j($async$TS,w)},
TL(d){return this.aQC(d)},
aQC(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$TL=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.HU(d),$async$TL)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ad(o)
A.qC().$1("Appel : haut-parleur impossible : "+A.aEx(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bi2(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$TL,w)},
C1(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.Er(),$async$C1)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.SM(!0),$async$C1)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bi3(u))
$.jA().aB8(!0)
u.Vh("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.SM(q),$async$C1)
case 7:if(u.c!=null)u.l(new B.bi4(u,q))
$.jA().aB8(q)
case 1:return A.i(v,w)}})
return A.j($async$C1,w)},
IL(){var x=0,w=A.k(y.H),v=this,u
var $async$IL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.Za(),$async$IL)
case 2:return A.i(null,w)}})
return A.j($async$IL,w)},
au5(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jA()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bd(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bd(C.d.k(C.d.a3(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
TU(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$TU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Er(),$async$TU)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bi8(u))
$.jA().aB9("video")
u.Vh("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$TU,w)},
Ip(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Ip=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.T8(),$async$Ip)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bW(s)?A.b("Statistiques indisponibles pour cet appel."):B.cvu(s)
t=u.c
t.toString
x=4
return A.d(A.bm(null,null,!0,null,new B.bi1(r),t,null,!0,y.H),$async$Ip)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Ip,w)},
IO(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.Ex(),$async$IO)
case 5:if(u.c!=null)u.l(new B.bi6())
x=1
break
case 4:x=6
return A.d(t.AE(),$async$IO)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bi7())
case 1:return A.i(v,w)}})
return A.j($async$IO,w)},
bbx(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.ax0,u,u,new B.bim(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eH,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.au8:D.au3,C.h,u,u)
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bin(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eH,u,u,u),u,u))}if(v.x){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.awY,u,u,new B.bio(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eH,u,u,u),u,u))
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.awG,u,u,new B.bip(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eH,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e9(D.td,new B.biq(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q7(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e6(p,B.cgE(o.e,!1,D.Sb),C.u,!1,p,q.gakz(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bu(A.C(A.a([new B.NL(x,v,u,56,p),C.V,B.cud(x,22),C.v,A.c(q.au5(),p,p,p,p,p,D.yv,p,p,p)],y.p),C.n,C.i,C.K),p,p)}x=A.a([A.Kn(0,x)],y.p)
if(q.ch)x.push(A.fh(p,A.kc(A.S(12),B.cgE(o.d,!0,D.Sb),C.aQ),160,p,p,16,16,110))
if(q.ch)x.push(A.fh(p,new A.aj(36,36,A.aG(!1,D.ax_,C.l,p,C.o,p,p,p,p,q.gakz(),p,A.cg(C.ahe,p,p,p,p,C.Q,C.cD,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.fh(p,new B.ZO(q.gasv(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.fh(24,B.csf(q.ay,!0,v,o,q.gakD(),q.gaky(),q.gakA(),q.gakB(),q.gar8(),q.gas9(),!0),p,p,0,0,p,p))
x=A.er(C.bq,x,C.j,C.bg,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.fh(p,A.oo(B.cgE(o.e,!1,D.xa),0),1,p,0,p,0,1))
if(q.x)v.push(A.fh(p,new B.ZO(q.gasv(),p),p,p,16,p,16,p))
o=B.cud(q.a.e,24)
u=A.c(q.au5(),p,p,p,p,p,D.yv,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.a2(A.bu(new B.NL(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.C(A.a([C.V,o,C.v,new A.I(C.ou,u,p),t,B.csf(q.ay,!1,r,s,q.gakD(),q.gaky(),q.gakA(),q.gakB(),q.gar8(),q.gas9(),q.x),C.V],x),C.n,C.i,C.k))
v=A.er(C.bq,v,C.j,C.bg,p)
o=v}return A.aff(w,A.dD(p,C.m,A.f5(!0,o,C.Q,!0),p,p,p),new B.biI(q),y.K)}}
B.amt.prototype={
A(d){var x,w,v=this,u=null,t=A.S(28),s=A.a2(new B.zU(C.uH,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.au9:D.aua,q=A.b("Appel vid\xe9o")
r=A.a2(new B.zU(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.atX:D.atW
w=y.p
q=A.W(A.a([s,r,A.a2(new B.zU(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.i,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.C(A.a([q,C.V,A.W(A.a([A.a2(new B.zU(C.Ee,!1,x,v.r?v.Q:u,u,u),1),A.a2(new B.zU(D.Ea,!1,A.b("Terminer"),v.as,C.dJ,u),1),D.aqN],w),C.n,C.i,C.k,u,u)],w),C.n,C.i,C.K),C.l,u,u,new A.a0(D.td,u,u,t,u,u,C.x),u,u,u,C.Dm,D.al1,u,u,u)}}
B.ZO.prototype={
A(d){var x=null
return A.C(A.a([new A.aj(48,48,A.aG(!1,D.awF,C.l,x,C.o,x,x,x,x,this.c,x,A.cg(C.lr,x,x,x,x,C.Q,C.cD,x,x)),x),C.a0,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.W0,x,x,x)],y.p),C.n,C.i,C.K)}}
B.zU.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lr
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.Q,C.cD,t,t)
return A.oo(A.C(A.a([new A.aj(72,72,A.aG(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bhH,C.a5,t,t)],y.p),C.n,C.i,C.K),w)}}
B.NL.prototype={
R(){return new B.arD(null,null)}}
B.arD.prototype={
X(){var x,w=this
w.a0()
x=A.cl(null,A.cJ(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Rh(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cJ(0,0,x?1100:2400,0)
w.Rh(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aMZ()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.ka(v,x,v,v,t):A.ka(C.t,v,A.c(B.cvJ(u.c),v,v,v,v,v,A.A(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.aj(r,r,A.hM(q,new B.bX9(w,s),u),v)}}
B.a6A.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.geo())
x.b1$=null
x.a6()},
bK(){this.ck()
this.ca()
this.ep()}}
B.b3w.prototype={
GC(d){return this.bEF(!1)},
bEF(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iH(0),$async$GC)
case 3:$.aA3()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.Tv().Bc(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GC)
case 4:q=f
u.b=q
t.sBp(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GC,w)},
wU(d,e){return this.bFv(d,!1)},
bFv(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wU=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iH(0),$async$wU)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.GC(!1),$async$wU)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aA3().ad4(d,A.z(y.N,y.z)),$async$wU)
case 6:t=v.a=g
s=u.HH(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.YR(0,p,u),$async$wU)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.Dv(),$async$wU)
case 11:t.e=new B.b3y(v)
t.Q=new B.b3z(v)
t.d=new B.b3A(v)
return A.i(null,w)}})
return A.j($async$wU,w)},
aXt(d){var x,w,v,u=this
u.c=d
x=d.q7(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBp(0,d)
u.IE()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBp(0,d)
v=u.r
if(v!=null)v.$0()}}},
IE(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$IE=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Sg(0)
if(m==null)m=C.a7
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aWn(n,s),$async$IE)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ad(l)
A.qC().$1("Appel : volume distant impossible : "+A.aEx(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$IE,w)},
Dv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cJf(o)
m=B.cJe(o)
B.cJd(o)
r=new B.aZr(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.HY(r),$async$Dv)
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
return A.j($async$Dv,w)},
F5(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F5=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a_c(0),$async$F5)
case 3:t=e
x=4
return A.d(s.HW(0,t),$async$F5)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F5,w)},
F6(d){return this.buC(d)},
buC(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F6=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.HZ(0,new B.El(d.h(0,"sdp"),d.h(0,"type"))),$async$F6)
case 3:x=4
return A.d(s.a_9(0),$async$F6)
case 4:t=f
x=5
return A.d(s.HW(0,t),$async$F6)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F6,w)},
Z1(d){return this.bqc(d)},
bqc(d){var x=0,w=A.k(y.H),v=this,u
var $async$Z1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.HZ(0,new B.El(d.h(0,"sdp"),d.h(0,"type"))),$async$Z1)
case 2:return A.i(null,w)}})
return A.j($async$Z1,w)},
YU(d){return this.bpT(d)},
bpT(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$YU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.YL(new B.Kz(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ee(d.h(0,"sdpMLineIndex")))),$async$YU)
case 3:case 1:return A.i(v,w)}})
return A.j($async$YU,w)},
a5q(d){return this.aGQ(d)},
aGQ(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5q=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Sg(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slP(0,t)
return A.i(null,w)}})
return A.j($async$a5q,w)},
HU(d){return this.aGF(d)},
aGF(d){var x=0,w=A.k(y.H),v=this
var $async$HU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aeb(d),$async$HU)
case 2:v.CW=d
x=3
return A.d(v.IE(),$async$HU)
case 3:return A.i(null,w)}})
return A.j($async$HU,w)},
SM(d){return this.aGw(d)},
aGw(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$SM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q7(0)
if(s==null)s=C.a7
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slP(0,d)
return A.i(null,w)}})
return A.j($async$SM,w)},
Za(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Za=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q7(0)
if(s==null)s=D.Hx
if(s.length===0){x=1
break}x=3
return A.d(B.cfI(C.b.gP(s)),$async$Za)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Za,w)},
qO(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qO=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q7(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aA3()
m=y.N
l=y.S
x=7
return A.d(new B.Tv().Bc(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qO)
case 7:r=a2
q=J.cl7(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f8(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dN(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.cY(m,y.H),$async$qO)
case 8:s.d.sBp(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cB9(e,p,m),$async$qO)
case 9:o=a2
s.as=o
x=10
return A.d(s.Dv(),$async$qO)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cl6(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a7M(n)
if(!i.b(g)){f=new A.aJ($.aN,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qO)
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
return A.j($async$qO,w)},
Er(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Er=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qO(),$async$Er)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.F5(),$async$Er)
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
return A.j($async$Er,w)},
AE(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AE=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cj()===C.b3){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aA3()
x=7
return A.d(new B.Tv().Hu(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AE)
case 7:q=a3
p=J.cl7(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f8(p)
l=s.b
k=l==null?null:l.q7(0)
n=k==null?D.Hx:k
s.ax=J.aw(n)!==0?J.f8(n):null
x=8
return A.d(r.a3G(o),$async$AE)
case 8:s.at=q
s.ay=!0
s.d.sBp(0,q)
x=9
return A.d(s.Dv(),$async$AE)
case 9:o.c=new B.b3x(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cl6(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a7M(m)
if(!g.b(e)){d=new A.aJ($.aN,h)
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
Ex(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ex=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a3G(q),$async$Ex)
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
o=o==null?null:o.HH(0)
if(o==null)o=C.a7
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a7M(p)
if(!k.b(i)){h=new A.aJ($.aN,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$Ex)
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
return A.j($async$Ex,w)},
T8(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$T8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aY
x=1
break}u=4
x=7
return A.d(J.cBy(o),$async$T8)
case 7:r=e
q=B.cXP(r,s.Q)
s.Q=q
A.qC().$1("Appel : statistiques : "+B.cvu(q))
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
return A.j($async$T8,w)},
hz(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.HH(0)
if(p==null)p=C.a7
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a7M(r)
if(!m.b(k)){j=new A.aJ($.aN,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hz)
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
return A.d(B.aeb(!1),$async$hz)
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
p=p==null?null:p.am(0)
x=20
return A.d(y.x.b(p)?p:A.cY(p,y.H),$async$hz)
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
p=p==null?null:p.HH(0)
if(p==null)p=C.a7
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a7M(q)
if(!m.b(k)){j=new A.aJ($.aN,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hz)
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
return A.d(s.d.m(),$async$hz)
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
return A.d(s.e.m(),$async$hz)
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
return A.j($async$hz,w)}}
B.a9q.prototype={
gbsE(){return this.b!=null&&!this.e},
a__(d,e){return this.bsF(d,e)},
bsF(d,e){var x=0,w=A.k(y.H),v=this
var $async$a__=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.ID(),$async$a__)
case 2:return A.i(null,w)}})
return A.j($async$a__,w)},
ID(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$ID=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cBZ(B.ceL(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$ID)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkN().a.E(0,C.ae.fa(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d9(o,A.x(o).i("d9<1>")).bu(s.gbge(),!0,s.gbeg(),new B.aFw(s))
u=2
x=6
break
case 4:u=3
m=t
s.a9M()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$ID,w)},
bgf(d){var x,w,v,u
try{x=C.ae.d2(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cgM(w))}catch(u){}},
a9M(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aLQ[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dh(A.cJ(0,0,0,x),new B.aFx(w))},
Oz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Oz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.cY(s,y.H),$async$Oz)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkN().am(0)
x=7
return A.d(y._.b(s)?s:A.cY(s,y.z),$async$Oz)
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
return A.j($async$Oz,w)}}
B.adn.prototype={
uh(d){return this.bBO(d)},
bBO(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$uh=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PH():r).aT(0),$async$uh)
case 6:r=t.a
r.toString
x=7
return A.d(r.xs(A.wK(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uh)
case 7:x=8
return A.d(t.a.jE(C.N2),$async$uh)
case 8:x=9
return A.d(t.a.iU(1),$async$uh)
case 9:x=10
return A.d(t.a.el(0),$async$uh)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ad(p)
A.qC().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$uh,w)},
d6(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d6=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aT(0)
x=6
return A.d(y.x.b(s)?s:A.cY(s,y.H),$async$d6)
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
hz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.cY(s,y.H),$async$hz)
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
return A.j($async$hz,w)}}
B.aZg.prototype={
ad4(d,e){return this.buc(d,e)},
buc(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$ad4=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hU(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c8(t)))
t=J.n(s)
v=B.cJc(C.di.gnB().bv(new A.fv(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ad4,w)}}
B.pH.prototype={
Sg(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fU(w,new B.aUv(x))
return x},
q7(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fU(w,new B.aUw(x))
return x},
HH(d){var x=A.G(this.Sg(0),!0,y.G)
C.b.t(x,this.q7(0))
return x}}
B.adS.prototype={
aOo(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aUs(x)))
w.addEventListener("mute",A.c4(new B.aUt(x)))
w.addEventListener("unmute",A.c4(new B.aUu(x)))},
slP(d,e){this.d.enabled=e},
Z2(d,e){return this.bqf(0,e)},
bqf(d,e){var x=0,w=A.k(y.H),v=this
var $async$Z2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dH(v.d.applyConstraints(y.m.a(A.c8(e))),y.X),$async$Z2)
case 2:return A.i(null,w)}})
return A.j($async$Z2,w)},
aT(d){var x=0,w=A.k(y.H),v=this
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aT,w)}}
B.Tv.prototype={
Bc(d,e){return this.aFH(0,e)},
aFH(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bc=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cW6())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hf(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aUh())
e.cd(0,"audio",new B.aUi())}catch(a0){A.qB("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fc(e.h(0,"audio"),i,i).ae(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fU(s,new B.aUj(r))
J.hf(e.h(0,"audio"),"optional")
J.nH(e.h(0,"audio"),r)}}catch(a0){q=A.ad(a0)
p=A.bz(a0)
A.qB("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c8(e)
x=10
return A.d(A.dH(o.getUserMedia(h.a(n)),h),$async$Bc)
case 10:m=a2
i=m
h=i.id
v=new B.pH(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dH(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bc)
case 11:l=a2
h=l
g=h.id
v=new B.pH(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ad(f)
i=J.n(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Bc,w)},
Hu(d){return this.aF5(d)},
aF5(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hu=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c8(d)
n=y.m
x=10
return A.d(A.dH(s.getDisplayMedia(n.a(r)),n),$async$Hu)
case 10:q=f
n=q
m=n.id
v=new B.pH(n,m,"local")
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
return A.d(A.dH(n.getUserMedia({video:m,audio:l}),y.m),$async$Hu)
case 11:p=f
l=p
m=l.id
v=new B.pH(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ad(j)
n=J.n(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hu,w)}}
B.afT.prototype={
aOy(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aZi(x)))
w.addEventListener("icecandidate",A.c4(new B.aZj(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aZk(x)))
w.onicegatheringstatechange=A.c4(new B.aZl(x))
w.addEventListener("signalingstatechange",A.c4(new B.aZm(x)))
if(!$.cjE())w.addEventListener("connectionstatechange",A.c4(new B.aZn(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aZo(x)))
w.addEventListener("track",A.c4(new B.aZp(x)))},
a_c(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_c=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dH(s.createOffer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_c)
case 3:t=f
v=new B.El(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_c,w)},
a_9(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a_9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dH(s.createAnswer(y.m.a(A.c8(A.z(y.N,y.z)))),y.A),$async$a_9)
case 3:t=f
v=new B.El(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a_9,w)},
HW(d,e){return this.aGK(0,e)},
aGK(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HW=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HW)
case 2:return A.i(null,w)}})
return A.j($async$HW,w)},
HZ(d,e){return this.aH_(0,e)},
aH_(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HZ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HZ)
case 2:return A.i(null,w)}})
return A.j($async$HZ,w)},
YL(d){return this.bpr(d)},
bpr(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$YL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dH(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$YL)
case 2:return A.i(null,w)}})
return A.j($async$YL,w)},
Ss(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Ss=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dH(r.getStats(),y.m),$async$Ss)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a6Y(new B.aZq(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ss,w)},
am(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$am=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dN(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$am,w)},
YR(d,e,f){return this.bpO(0,e,f)},
bpO(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$YR=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.afV(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YR,w)}}
B.afV.prototype={
a3G(d){return this.bHe(d)},
bHe(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3G=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ad(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a3G,w)},
HY(d){return this.aGS(d)},
aGS(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HY=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a9<1,at<o,@>>")
n=A.c8(A.G(new A.a9(o,new B.aZv(),n),!0,n.i("aC.E")))
o=n==null?A.c8([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dH(p.setParameters(r),y.X),$async$HY)
case 7:x=8
return A.d(A.dN(!0,y.y),$async$HY)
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
throw A.m("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HY,w)}}
B.cgD.prototype={
aT(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ad(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aT,w)}}
B.VH.prototype={
saBm(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FU()
if(x!=null)x.style.objectFit=e},
av4(){var x=this,w=x.FU(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.ay2(u,x.z!=null,0,t))},
sBp(d,e){var x,w,v,u,t=this
if(e==null){x=t.FU()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q7(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.Sg(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aZt()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FU()
if(u!=null){u.srcObject=t.x
x=t.FU()
x.toString
t.akh(x)}t.sn(0,t.a.bta(t.z!=null))},
aZt(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FU(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.FU()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eX()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iH(d){var x=0,w=A.k(y.H),v=this
var $async$iH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.P2()
$.tC().wZ("RTCVideoRenderer-"+v.Q,new B.aZB(v),!0)
return A.i(null,w)}})
return A.j($async$iH,w)},
akh(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VJ.prototype={
R(){return new B.VK()}}
B.VK.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.ab(0,v.gba3())
x=v.a
w=x.c
w.as=x.e
w.saBm(0,x.d===D.xa?"contain":"cover")},
ba4(){if(this.c!=null)this.l(new B.aZC())},
m(){if(this.c!=null)this.a6()},
aY(d){var x,w
this.ba(d)
A.dh(A.cJ(0,0,10,0),new B.aZE(this))
x=this.a
w=x.c
w.saBm(0,x.d===D.xa?"contain":"cover")},
A(d){return new A.iX(new B.aZD(this),null)}}
B.ac2.prototype={
aO4(d,e,f,g){var x=this,w=$.aN
x.a!==$&&A.aQ()
x.a=new B.a0P(d,x,new A.bp(new A.aJ(w,y.c),y.u),e)
if(f.a.gj4())f.a=new B.Xo(g.i("@<0>").aV(g).i("Xo<1,2>")).ie(f.a)
w=A.ih(null,new B.aNs(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
aqZ(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a0P.prototype={
E(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e7(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b1n(d,e)},
hm(d){return this.e7(d,null)},
b1n(d,e){var x=this
if(x.w){x.a.a.e7(d,e)
return}x.c.kp(d,e)
x.ar_()
x.b.aqZ()
x.a.a.am(0).hp(new B.bmt())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aqZ()
x.c.da(0,x.a.a.am(0))}return x.c.a},
ar_(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieF:1}
B.ais.prototype={}
B.ait.prototype={}
B.B1.prototype={
alG(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HC(d,e))
x.am(0)},
ai1(d){var x
if((this.b.b&4)!==0)throw A.m(B.chg())
x=A.c8(d)
x.toString
this.a.send(x)},
zt(d,e,f){return this.bsh(0,e,f)},
bsh(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zt=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.chg())
u.am(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zt,w)},
$ichf:1}
B.vL.prototype={}
B.LJ.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.LJ&&e.a===this.a},
gH(d){return C.c.gH(this.a)}}
B.Hd.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hd&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hu(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.HC.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.HC&&e.a===this.a&&e.b===this.b},
gH(d){return A.hu([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Mg.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibE:1}
B.Mf.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aAH.prototype={
gkN(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.awY(w,x)}return v},
aNP(d){d.iO(0,new B.aAL(this),new B.aAM(this),y.a)}}
B.awY.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aJ_(0)}}
B.ak1.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibE:1}
B.yU.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VD.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yS.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.ox.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.afW.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yT.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZf.prototype={}
B.Tw.prototype={}
B.JB.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aUf.prototype={}
B.Kz.prototype={}
B.VE.prototype={}
B.cgC.prototype={}
B.afU.prototype={}
B.KA.prototype={}
B.Ky.prototype={}
B.aZr.prototype={}
B.VF.prototype={}
B.aZw.prototype={}
B.El.prototype={}
B.XN.prototype={}
B.VG.prototype={}
B.VI.prototype={
ay2(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VI(x,w,v)},
bta(d){return this.ay2(null,d,null,null)},
k(d){var x=this
return A.ah(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aA<~>()","~()","~(Li)","bU(Kz)","bU(VG)","bU(ox)","~(@)","pH(@)","Ky(aH)","at<o,@>(KA)","bU(chf)","~(vL)"])
B.b4Q.prototype={
$0(){return J.cBc(this.a.bg())},
$S:1}
B.b4R.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ad(v)
if(y.i.b(u)){x=u
w=A.bz(v)
this.b.e7(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.caZ.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ae.fa(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.caY.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCe.prototype={
$1(d){if(d==null)return null
return A.bN(J.n(d))},
$S:137}
B.biK.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biJ())},
$S:0}
B.biJ.prototype={
$0(){},
$S:0}
B.biy.prototype={
$1(d){this.a.y6("candidat_ice",d,!1)},
$S:151}
B.biz.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bix(x))},
$S:0}
B.bix.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biA.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biB.prototype={
$0(){},
$S:0}
B.biC.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.biw(x,w))},
$S:34}
B.biw.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.biD.prototype={
$1(d){},
$S:203}
B.biE.prototype={
$1(d){this.a.yc()},
$S:34}
B.bia.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y6("annule",C.aY,!1)
x.mx(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bid.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bie.prototype={
$1(d){this.a.y6("candidat_ice",d,!1)},
$S:151}
B.bif.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bic(x))},
$S:0}
B.bic.prototype={
$0(){return this.a.id=!0},
$S:0}
B.big.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bih.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bii.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bib(x,w))},
$S:34}
B.bib.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.bij.prototype={
$1(d){},
$S:203}
B.bik.prototype={
$1(d){this.a.yc()},
$S:34}
B.biG.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Xd()},
$S:39}
B.biH.prototype={
$1(d){this.a.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bi9.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.biu.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.biv.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bir.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bis.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bit.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bB()},
$S:9}
B.biF.prototype={
$1(d){return A.z(y.N,y.z)},
$S:235}
B.bi5.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bi2.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bi3.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bi4.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bi8.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bi1.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eH,x,x,x),v=this.a,u=A.cV(A.c(v,x,x,x,x,x,C.eH,x,x,x),x,C.u,x,x,x,C.F)
return A.by(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bi_(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bi0(v,d),x,x)],y.p),D.td,u,x,w)},
$S:5}
B.bi_.prototype={
$0(){return A.N(this.a,!1).bB()},
$S:0}
B.bi0.prototype={
$0(){var x,w,v=null
A.x4(new A.qS(this.a))
x=this.b
A.N(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.F(A.K(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bi6.prototype={
$0(){},
$S:0}
B.bi7.prototype={
$0(){},
$S:0}
B.bim.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.IL()},
$S:0}
B.bin.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.IO()},
$S:0}
B.bio.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bB()
x.Ip()},
$S:0}
B.bip.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Qf().bp(0,new B.bil(x),y.H)},
$S:0}
B.bil.prototype={
$1(d){return this.a.asw()},
$S:8}
B.biq.prototype={
$1(d){return A.f5(!0,A.C(this.a,C.n,C.i,C.K),C.Q,!0)},
$S:93}
B.biI.prototype={
$2(d,e){if(!d)this.a.LD()},
$S:187}
B.bX9.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.crr(A.V(u,u,C.l,u,u,new A.a0(u,u,A.bn(C.t.aO(t*(1-s)),C.y,3),u,u,u,C.aP),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.a0(u,u,A.bn(C.t,C.y,2),u,u,u,C.aP),u,w,u,u,u,u,u,w)
e.toString
return A.er(C.a_,A.a([s,w,e],y.p),C.j,C.bg,u)},
$S:1201}
B.cbr.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aD(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1202}
B.b3y.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b3z.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aXt(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b3A.prototype={
$1(d){var x
if(d===D.S_){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b3x.prototype={
$0(){var x=this.a
if(x.ay){x.Ex()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aFw.prototype={
$1(d){return this.a.a9M()},
$S:24}
B.aFx.prototype={
$0(){var x=this.a
if(!x.e)x.ID()},
$S:0}
B.cc7.prototype={
$1(d){return d.length!==0},
$S:6}
B.aUv.prototype={
$1(d){return this.a.push(B.cg5(d))},
$S:24}
B.aUw.prototype={
$1(d){return this.a.push(B.cg5(d))},
$S:24}
B.aUs.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aUt.prototype={
$1(d){},
$S:27}
B.aUu.prototype={
$1(d){},
$S:27}
B.aUh.prototype={
$0(){return!1},
$S:37}
B.aUi.prototype={
$0(){return!1},
$S:37}
B.aUj.prototype={
$1(d){J.fU(d,new B.aUg(this.a))},
$S:151}
B.aUg.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.aZi.prototype={
$1(d){},
$S:27}
B.aZj.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Kz(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.aZk.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cVC(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cjE())switch(w.cx.a){case 0:w.cy=D.S4
break
case 1:w.cy=D.S5
break
case 3:w.cy=D.S6
break
case 5:w.cy=D.S2
break
case 6:w.cy=D.S3
break
case 7:w.cy=D.x8
break
default:break}},
$S:33}
B.aZl.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cVD(w.iceGatheringState)},
$S:33}
B.aZm.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cY7(w.signalingState)},
$S:33}
B.aZn.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cXy(w.connectionState)},
$S:33}
B.aZo.prototype={
$1(d){},
$S:33}
B.aZp.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cg5(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
v=J.cw(w,new B.aZh(v),y.h)
u.$1(new B.VG(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:27}
B.aZh.prototype={
$1(d){return new B.pH(d,d.id,this.a.as)},
$S:z+7}
B.aZq.prototype={
$2(d,e){var x,w,v=y.M.a(A.GC(d)),u=A.z(y.N,y.z)
for(x=v.gdv(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.XN(d.id,d.type,u))},
$S:1203}
B.aZu.prototype={
$1(d){var x,w="id",v=y.f.a(A.GC(d)),u=J.dq(v)
if(u.ae(v,w))u.j(v,w,C.e.C(A.i2(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ky(x)},
$S:z+8}
B.aZt.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GC(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bv(j)
x=d.maxFramerate
x=x==null?o:A.bv(x)
w=d.minBitrate
w=w==null?o:A.bv(w)
v=d.numTemporalLayers
v=v==null?o:A.bv(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bv(t)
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
k=B.cwF(p.h(0,"priority"))
l=k==null?D.x9:k
this.a.push(new B.KA(q,r,s,u,t,v,w,x,j,l,B.cwF(p.h(0,"networkPriority"))))},
$S:24}
B.aZs.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bv(v)
u=d.parameters
u=u==null?s:A.GC(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.afU())},
$S:24}
B.aZv.prototype={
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
x=$.cAR()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ccf.prototype={
$1(d){return J.i5(self.window.navigator.userAgent,A.bP(d,!1,!1))},
$S:6}
B.aZB.prototype={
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
x.akh(t)
v=y.bU.c
w.push(A.i0(t,"canplay",new B.aZx(x),!1,v))
w.push(A.i0(t,"resize",new B.aZy(x),!1,v))
w.push(A.i0(t,"error",new B.aZz(t),!1,v))
w.push(A.i0(t,"ended",new B.aZA(),!1,v))
return t},
$S:156}
B.aZx.prototype={
$1(d){this.a.av4()},
$S:24}
B.aZy.prototype={
$1(d){this.a.av4()},
$S:24}
B.aZz.prototype={
$1(d){var x,w,v=this.a.error
A.qB("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.N6.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.or(x,C.N5.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.aZA.prototype={
$1(d){},
$S:24}
B.aZC.prototype={
$0(){},
$S:0}
B.aZE.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aZD.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aOj("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bu(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1204}
B.aNs.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.is(w.glH(w),new B.aNr(v),w.gtH())},
$S:0}
B.aNr.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.ar_()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bmt.prototype={
$1(d){},
$S:25}
B.aEq.prototype={
$1(d){this.a.da(0,this.b)},
$S:27}
B.aEr.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i3(new B.Mg("Failed to connect WebSocket"))
else this.b.alG(1006,"error")},
$S:27}
B.aEs.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cM("data")
if(typeof x==="string")w.b=new B.LJ(A.bJ(x))
else if(typeof x==="object"&&A.cot(y.m.a(x),"ArrayBuffer"))w.b=new B.Hd(A.JL(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aM(x).k(0)))
v.E(0,w.bg())},
$S:23}
B.aEt.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.alG(d.code,d.reason)},
$S:27}
B.aAL.prototype={
$1(d){var x=d.b,w=this.a
new A.d9(x,A.x(x).i("d9<1>")).df(new B.aAI(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d9(x,A.x(x).i("d9<1>")).bC9(new B.aAJ(d),new B.aAK(w,d))
w.f.du(0)},
$S:z+10}
B.aAI.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LJ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hd
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HC){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aAJ.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.chg())
s=A.c8(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ai1(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ai1(new Uint8Array(A.bC(u)))
break $label1$1}t=A.b4("Cannot send "+J.aM(d).k(0))
throw A.m(t)}}catch(r){if(!(A.ad(r) instanceof B.Mf))throw r}},
$S:18}
B.aAK.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zt(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ad(q) instanceof B.Mf))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aAM.prototype={
$1(d){var x,w=d instanceof A.YA?d:new B.ak1(J.n(d)),v=this.a
v.f.i3(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hm(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:33};(function aliases(){var x=B.Id.prototype
x.aJ_=x.am
x=B.a6A.prototype
x.aMZ=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a03.prototype,"gauW","auX",2)
w(v,"gas9","LD",0)
w(v,"gasv","asw",1)
w(v,"gakB","TT",0)
w(v,"gakA","TS",0)
w(v,"gaky","C1",0)
w(v,"gakz","IL",0)
w(v,"gakD","TU",0)
w(v,"gar8","bbx",1)
x(v=B.a9q.prototype,"gbge","bgf",6)
w(v,"gbeg","a9M",1)
w(B.VH.prototype,"gdJ","m",0)
w(B.VK.prototype,"gba3","ba4",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Id,B.aCc,B.Li,B.a9K,B.b3w,B.a9q,B.adn,B.aZf,B.Tw,B.JB,B.aUf,B.VE,B.VF,B.aZw,B.ait,B.a0P,B.ais,B.B1,B.vL,B.Mg,B.ak1,B.Kz,B.cgC,B.afU,B.KA,B.Ky,B.aZr,B.El,B.XN,B.VG,B.VI])
v(B.Xo,A.h9)
w(A.Bc,[B.b4Q,B.caY,B.biK,B.biJ,B.biz,B.bix,B.biA,B.biB,B.biw,B.bia,B.bid,B.bif,B.bic,B.big,B.bih,B.bib,B.bi9,B.biu,B.biv,B.bir,B.bis,B.bi5,B.bi2,B.bi3,B.bi4,B.bi8,B.bi_,B.bi0,B.bi6,B.bi7,B.bim,B.bin,B.bio,B.bip,B.b3x,B.aFx,B.aUh,B.aUi,B.aZC,B.aZE,B.aNs,B.aNr,B.aAK])
w(A.qT,[B.b4R,B.caZ,B.aCe,B.biy,B.biC,B.biD,B.biE,B.bie,B.bii,B.bij,B.bik,B.biG,B.biH,B.bit,B.biF,B.bi1,B.bil,B.biq,B.cbr,B.b3y,B.b3z,B.b3A,B.aFw,B.cc7,B.aUv,B.aUw,B.aUs,B.aUt,B.aUu,B.aUj,B.aZi,B.aZj,B.aZk,B.aZl,B.aZm,B.aZn,B.aZo,B.aZp,B.aZh,B.aZu,B.aZt,B.aZs,B.aZv,B.ccf,B.aZB,B.aZx,B.aZy,B.aZz,B.aZA,B.bmt,B.aEq,B.aEr,B.aEs,B.aEt,B.aAL,B.aAI,B.aAJ,B.aAM])
w(A.a_,[B.xk,B.NL,B.VJ])
w(A.a4,[B.a03,B.a6A,B.VK])
w(A.Qx,[B.biI,B.bX9,B.aUg,B.aZq,B.aZD])
w(A.Z,[B.amt,B.ZO,B.zU])
v(B.arD,B.a6A)
v(B.aZg,B.aZf)
v(B.pH,B.Tw)
v(B.adS,B.JB)
v(B.Tv,B.aUf)
v(B.afT,B.VE)
v(B.afV,B.VF)
v(B.cgD,B.aZw)
v(B.VH,A.dL)
w(B.ait,[B.ac2,B.aAH])
w(B.vL,[B.LJ,B.Hd,B.HC])
v(B.Mf,B.Mg)
v(B.awY,B.Id)
w(A.aob,[B.yU,B.VD,B.yS,B.ox,B.afW,B.yT])
x(B.a6A,A.ey)})()
A.awB(b.typeUniverse,JSON.parse('{"Id":{"eF":["1"]},"Xo":{"h9":["1","2"],"h9.S":"1","h9.T":"2"},"NL":{"a_":[],"p":[]},"xk":{"a_":[],"p":[]},"a03":{"a4":["xk"]},"amt":{"Z":[],"p":[]},"ZO":{"Z":[],"p":[]},"zU":{"Z":[],"p":[]},"arD":{"a4":["NL"]},"pH":{"Tw":[]},"adS":{"JB":[]},"afT":{"VE":[]},"afV":{"VF":[]},"VH":{"dL":["VI"],"b_":[]},"VJ":{"a_":[],"p":[]},"VK":{"a4":["VJ"]},"a0P":{"eF":["1"]},"B1":{"chf":[]},"LJ":{"vL":[]},"Hd":{"vL":[]},"HC":{"vL":[]},"Mg":{"bE":[]},"Mf":{"bE":[]},"awY":{"eF":["@"]},"ak1":{"bE":[]}}'))
A.ct_(b.typeUniverse,JSON.parse('{"Id":1,"a0P":1,"ait":1}'))
var y=(function rtii(){var x=A.ay
return{b:x("B1"),L:x("bE"),_:x("aA<@>"),x:x("aA<~>"),T:x("B<at<o,Q>>"),t:x("B<at<o,@>>"),Q:x("B<JB>"),B:x("B<afU>"),O:x("B<KA>"),o:x("B<XN>"),d:x("B<jV<@>>"),s:x("B<o>"),p:x("B<p>"),r:x("B<af?>"),m:x("aH"),M:x("Tb<af?,af?>"),l:x("J<aH>"),F:x("J<at<o,@>>"),J:x("J<XN>"),j:x("J<@>"),I:x("J<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Tw"),G:x("JB"),h:x("pH"),R:x("ro"),a:x("bU"),K:x("af"),W:x("Ky"),Y:x("VE"),e:x("VF"),v:x("El"),Z:x("ais<af?>"),N:x("o"),i:x("t5"),k:x("fT"),D:x("vL"),U:x("ac<o>"),g:x("dl<Li>"),n:x("dl<~>"),V:x("bp<B1>"),u:x("bp<@>"),w:x("bp<~>"),bU:x("a0a<aH>"),C:x("qp<aH>"),cF:x("aJ<B1>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("Gd"),y:x("Q"),z:x("@"),S:x("w"),A:x("aH?"),cO:x("at<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.td=new A.O(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.ahi=new B.a9K(C.c9)
D.al1=new A.U(8,20,8,20)
D.aqN=new A.dI(1,C.aV,C.y0,null)
D.Ea=new A.ab(57639,"MaterialIcons",null,!1)
D.atW=new A.ab(58337,"MaterialIcons",null,!1)
D.atX=new A.ab(58341,"MaterialIcons",null,!1)
D.au3=new A.ab(58721,"MaterialIcons",null,!0)
D.au8=new A.ab(58888,"MaterialIcons",null,!1)
D.au9=new A.ab(59048,"MaterialIcons",null,!1)
D.aua=new A.ab(59049,"MaterialIcons",null,!1)
D.awG=new A.ap(C.uD,null,C.h,null,null)
D.awF=new A.ap(C.uD,28,C.h,null,null)
D.auf=new A.ab(61044,"MaterialIcons",null,!1)
D.awY=new A.ap(D.auf,null,C.h,null,null)
D.Em=new A.ab(58923,"MaterialIcons",null,!1)
D.ax0=new A.ap(D.Em,null,C.h,null,null)
D.ax_=new A.ap(D.Em,20,C.h,null,null)
D.aLQ=A.a(x([1,2,4,8,16]),A.ay("B<w>"))
D.Hx=A.a(x([]),y.Q)
D.Nx=new A.fR("FlutterWebRTC.Method",C.bx,null)
D.b8F=new B.ox(0,"RTCIceConnectionStateNew")
D.b8G=new B.ox(1,"RTCIceConnectionStateChecking")
D.b8H=new B.ox(2,"RTCIceConnectionStateCompleted")
D.b8I=new B.ox(3,"RTCIceConnectionStateConnected")
D.b8J=new B.ox(4,"RTCIceConnectionStateCount")
D.S_=new B.ox(5,"RTCIceConnectionStateFailed")
D.b8K=new B.ox(6,"RTCIceConnectionStateDisconnected")
D.S0=new B.ox(7,"RTCIceConnectionStateClosed")
D.S1=new B.VD(0,"RTCIceGatheringStateNew")
D.b8L=new B.VD(1,"RTCIceGatheringStateGathering")
D.b8M=new B.VD(2,"RTCIceGatheringStateComplete")
D.x8=new B.yS(0,"RTCPeerConnectionStateClosed")
D.S2=new B.yS(1,"RTCPeerConnectionStateFailed")
D.S3=new B.yS(2,"RTCPeerConnectionStateDisconnected")
D.S4=new B.yS(3,"RTCPeerConnectionStateNew")
D.S5=new B.yS(4,"RTCPeerConnectionStateConnecting")
D.S6=new B.yS(5,"RTCPeerConnectionStateConnected")
D.S7=new B.yT(0,"veryLow")
D.x9=new B.yT(1,"low")
D.S8=new B.yT(2,"medium")
D.S9=new B.yT(3,"high")
D.b8N=new B.yU(0,"RTCSignalingStateStable")
D.b8O=new B.yU(1,"RTCSignalingStateHaveLocalOffer")
D.b8P=new B.yU(2,"RTCSignalingStateHaveRemoteOffer")
D.b8Q=new B.yU(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b8R=new B.yU(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sa=new B.yU(5,"RTCSignalingStateClosed")
D.b8S=new B.VI(0,0,0)
D.xa=new B.afW(0,"RTCVideoViewObjectFitContain")
D.Sb=new B.afW(1,"RTCVideoViewObjectFitCover")
D.yv=new A.y(!0,C.aU,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bhH=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cis=null
$.crV=!1
$.cq4=1
$.cYx=A.X(["very-low",D.S7,"low",D.x9,"medium",D.S8,"high",D.S9],y.N,A.ay("yT"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d1n","aA3",()=>new B.aZg())
x($,"d_q","cjE",()=>C.c.q(A.aB(A.aB(A.aB(A.cji(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d6y","cAR",()=>A.X([D.S7,"very-low",D.x9,"low",D.S8,"medium",D.S9,"high"],A.ay("yT"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"mXxMuSqbY+q16Z1CM+mx5KaiQys=");