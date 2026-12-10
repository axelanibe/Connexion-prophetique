((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Id:function Id(){},Xr:function Xr(d){this.$ti=d},b4W:function b4W(d){this.a=d},b4X:function b4X(d,e){this.a=d
this.b=e},
cvu(d){var x
B.cah()
if(d.length===0)return
x=A.c6(new B.cb5(d))
self.window.addEventListener("beforeunload",x)
$.ciB=new B.cb4(x)},
cah(){var x=$.ciB
if(x!=null)x.$0()
$.ciB=null},
cb5:function cb5(d){this.a=d},
cb4:function cb4(d){this.a=d},
aCh(d){var x,w,v=new B.aCi(),u=J.P(d),t=u.h(d,"id")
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
return new B.aCg(t,x,w)},
cgU(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kQ(t,y.N,y.z):C.b_
if(u.h(d,"cree_le")!=null)A.bO(J.n(u.h(d,"cree_le")))
return new B.Lh(s,x,w,v)},
cDQ(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahq
x=A.a([],y.t)
for(r=J.af(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kQ(s,u,t))}return new B.a9R(x)},
cwo(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.p2(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.at3(w,v)},
cTR(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.at8(u,A.jb(w)?w:null,v)},
aCg:function aCg(d,e,f){this.a=d
this.c=e
this.w=f},
aCi:function aCi(){},
Lh:function Lh(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9R:function a9R(d){this.a=d},
azw(d){return B.cUR(d)},
cUR(d){var x=0,w=A.k(y.y),v
var $async$azw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azw,w)},
cnn(d,e,f,g,h,i,j,k,l,m){return new B.xj(f,m,h,l,i,d,j,k,e,g,null)},
csn(d,e,f,g,h,i,j,k,l,m,n){return new B.amx(e,g,f,d,n,k,j,i,h,l,m,null)},
cun(d,e){var x=null
return new A.I(C.os,A.c(d.toUpperCase(),x,2,C.X,x,x,A.A(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.z,x,x,!0,x,1.2,x,x,x,x,x,x),C.a4,x,x),x)},
xj:function xj(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a08:function a08(d,e){var _=this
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
biX:function biX(d){this.a=d},
biW:function biW(){},
biL:function biL(d){this.a=d},
biM:function biM(d){this.a=d},
biK:function biK(d){this.a=d},
biN:function biN(d){this.a=d},
biO:function biO(){},
biP:function biP(d){this.a=d},
biJ:function biJ(d,e){this.a=d
this.b=e},
biQ:function biQ(){},
biR:function biR(d){this.a=d},
bin:function bin(d){this.a=d},
biq:function biq(d){this.a=d},
bir:function bir(d){this.a=d},
bis:function bis(d){this.a=d},
bip:function bip(d){this.a=d},
bit:function bit(d){this.a=d},
biu:function biu(d){this.a=d},
biv:function biv(d){this.a=d},
bio:function bio(d,e){this.a=d
this.b=e},
biw:function biw(){},
bix:function bix(d){this.a=d},
biT:function biT(d){this.a=d},
biU:function biU(d){this.a=d},
bim:function bim(d){this.a=d},
biH:function biH(d){this.a=d},
biI:function biI(d){this.a=d},
biE:function biE(d,e){this.a=d
this.b=e},
biF:function biF(d){this.a=d},
biG:function biG(d){this.a=d},
biS:function biS(){},
bii:function bii(d,e){this.a=d
this.b=e},
bif:function bif(d,e){this.a=d
this.b=e},
big:function big(d){this.a=d},
bih:function bih(d,e){this.a=d
this.b=e},
bil:function bil(d){this.a=d},
bie:function bie(d){this.a=d},
bic:function bic(d){this.a=d},
bid:function bid(d,e){this.a=d
this.b=e},
bij:function bij(){},
bik:function bik(){},
biz:function biz(d){this.a=d},
biA:function biA(d){this.a=d},
biB:function biB(d){this.a=d},
biC:function biC(d){this.a=d},
biy:function biy(d){this.a=d},
biD:function biD(d){this.a=d},
biV:function biV(d){this.a=d},
amx:function amx(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ZT:function ZT(d,e){this.c=d
this.a=e},
zS:function zS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NK:function NK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
arK:function arK(d,e){var _=this
_.d=$
_.dj$=d
_.b1$=e
_.c=_.a=null},
bXf:function bXf(d,e){this.a=d
this.b=e},
a6F:function a6F(){},
cY0(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.af(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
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
cvE(d){var x=new B.cbz(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.av(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cbz:function cbz(){},
b3C:function b3C(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b3E:function b3E(d){this.a=d},
b3F:function b3F(d){this.a=d},
b3G:function b3G(d){this.a=d},
b3D:function b3D(d){this.a=d},
a9x:function a9x(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFC:function aFC(d){this.a=d},
aFD:function aFD(d){this.a=d},
cvT(d){var x=y.U,w=A.G(new A.ag(A.a(d.split(" "),y.s),new B.ccf(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
ccf:function ccf(){},
adv:function adv(){this.a=null},
aZm:function aZm(){},
pH:function pH(d,e,f){this.e=d
this.a=e
this.b=f},
aUB:function aUB(d){this.a=d},
aUC:function aUC(d){this.a=d},
cgd(d){var x=new B.adZ(d)
x.aOk(d)
return x},
adZ:function adZ(d){this.d=d
this.c=null},
aUy:function aUy(d){this.a=d},
aUz:function aUz(d){this.a=d},
aUA:function aUA(d){this.a=d},
Tx:function Tx(){},
aUn:function aUn(){},
aUo:function aUo(){},
aUp:function aUp(d){this.a=d},
aUm:function aUm(d){this.a=d},
cJm(d,e){var x=y.N
x=new B.afZ(d,e,A.z(x,y.E),A.z(x,y.z))
x.aOu(d,e)
return x},
afZ:function afZ(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZo:function aZo(d){this.a=d},
aZp:function aZp(d){this.a=d},
aZq:function aZq(d){this.a=d},
aZr:function aZr(d){this.a=d},
aZs:function aZs(d){this.a=d},
aZt:function aZt(d){this.a=d},
aZu:function aZu(d){this.a=d},
aZv:function aZv(d){this.a=d},
aZn:function aZn(d){this.a=d},
aZw:function aZw(d){this.a=d},
cJp(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>"))
x=J.cw(x,new B.aZA(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cJo(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aZz(w))
return w},
cJn(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aZy(w))
return w},
aZA:function aZA(){},
aZz:function aZz(d){this.a=d},
aZy:function aZy(d){this.a=d},
ag0:function ag0(d){this.a=d},
aZB:function aZB(){},
cgL:function cgL(d){this.a=d},
cWi(){return C.b.lg(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ccn())!==-1},
ccn:function ccn(){},
cqc(){var x=A.a([],y.d),w=$.cqd
$.cqd=w+1
return new B.VJ(w,x,D.b93,$.ab())},
VJ:function VJ(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aZH:function aZH(d){this.a=d},
aZD:function aZD(d){this.a=d},
aZE:function aZE(d){this.a=d},
aZF:function aZF(d){this.a=d},
aZG:function aZG(){},
cgM(d,e,f){return new B.VL(d,f,e,null)},
VL:function VL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VM:function VM(){this.c=this.a=null},
aZI:function aZI(){},
aZK:function aZK(d){this.a=d},
aZJ:function aZJ(d){this.a=d},
co2(d,e,f,g){var x,w={}
w.a=d
x=new B.aca(g.i("aca<0>"))
x.aO0(e,f,w,g)
return x},
aca:function aca(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNy:function aNy(d,e){this.a=d
this.b=e},
aNx:function aNx(d){this.a=d},
a0V:function a0V(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bmG:function bmG(){},
aiw:function aiw(d){this.b=this.a=$
this.$ti=d},
aix:function aix(){},
ceT(d,e){return B.cCP(d,e)},
cCP(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$ceT=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a1J("ws")&&!d.a1J("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B0(r,A.ih(null,null,null,!1,y.D))
u=new A.aJ($.aO,y.cF)
p=new A.bq(u,y.V)
if(J.r(r.readyState,1))p.da(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i3(new B.Mf("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qq(r,"open",!1,y.C).gP(0).bp(0,new B.aEv(p,q),y.H)
t=y.C
s=y.H
new A.qq(r,"error",!1,t).gP(0).bp(0,new B.aEw(p,q),s)
A.i1(r,"message",new B.aEx(q),!1,y.m)
new A.qq(r,"close",!1,t).gP(0).bp(0,new B.aEy(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ceT,w)},
B0:function B0(d,e){this.a=d
this.b=e},
aEv:function aEv(d,e){this.a=d
this.b=e},
aEw:function aEw(d,e){this.a=d
this.b=e},
aEx:function aEx(d){this.a=d},
aEy:function aEy(d,e){this.a=d
this.b=e},
cho(){return new B.Me("Connection Closed")},
vK:function vK(){},
LI:function LI(d){this.a=d},
Hd:function Hd(d){this.a=d},
HC:function HC(d,e){this.a=d
this.b=e},
Mf:function Mf(d){this.a=d},
Me:function Me(d){this.a=d},
cC8(d){var x=null,w=$.aO,v=new B.aiw(y.Z),u=y.X,t=A.ih(x,x,x,!0,u),s=A.ih(x,x,x,!0,u)
v.a=B.co2(new A.da(s,A.x(s).i("da<1>")),new A.Of(t),!0,u)
v.b=B.co2(new A.da(t,A.x(t).i("da<1>")),new A.Of(s),!1,u)
v=new B.aAL(new A.bq(new A.aJ(w,y.d4),y.w),v)
v.aNL(d)
return v},
aAL:function aAL(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aAP:function aAP(d){this.a=d},
aAM:function aAM(d){this.a=d},
aAN:function aAN(d){this.a=d},
aAO:function aAO(d,e){this.a=d
this.b=e},
aAQ:function aAQ(d){this.a=d},
ax2:function ax2(d,e){this.b=d
this.a=e},
ak5:function ak5(d){this.a=d},
cVO(d){switch(d){case"new":return D.b8R
case"checking":return D.b8S
case"connected":return D.b8U
case"completed":return D.b8T
case"failed":return D.S0
case"disconnected":return D.b8W
case"closed":return D.S1
case"count":return D.b8V}return D.S1},
cVP(d){switch(d){case"new":return D.S2
case"gathering":return D.b8X
case"complete":return D.b8Y}return D.S2},
cYj(d){switch(d){case"stable":return D.b8Z
case"have-local-offer":return D.b9_
case"have-local-pranswer":return D.b91
case"have-remote-offer":return D.b90
case"have-remote-pranswer":return D.b92
case"closed":return D.Sb}return D.Sb},
cXK(d){switch(d){case"new":return D.S5
case"connecting":return D.S6
case"connected":return D.S7
case"closed":return D.xc
case"disconnected":return D.S4
case"failed":return D.S3}return D.xc},
cwQ(d){if(d==null)return null
return $.cYJ.h(0,d)},
yS:function yS(d,e){this.a=d
this.b=e},
VF:function VF(d,e){this.a=d
this.b=e},
yQ:function yQ(d,e){this.a=d
this.b=e},
oz:function oz(d,e){this.a=d
this.b=e},
ag1:function ag1(d,e){this.a=d
this.b=e},
yR:function yR(d,e){this.a=d
this.b=e},
aZl:function aZl(){},
Ty:function Ty(){},
JB:function JB(){},
aUl:function aUl(){},
Ky:function Ky(d,e,f){this.a=d
this.b=e
this.c=f},
VG:function VG(){},
cgK:function cgK(){},
ag_:function ag_(){},
Kz:function Kz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Kx:function Kx(d){this.b=d},
aZx:function aZx(d){this.d=d},
VH:function VH(){},
aZC:function aZC(){},
El:function El(d,e){this.a=d
this.b=e},
XR:function XR(d,e,f){this.a=d
this.b=e
this.d=f},
VI:function VI(d,e){this.b=d
this.c=e},
VK:function VK(d,e,f){this.a=d
this.b=e
this.c=f},
ciX(){var x=0,w=A.k(y.H),v
var $async$ciX=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ciX,w)},
cfQ(d){var x=0,w=A.k(y.y)
var $async$cfQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.k(0))
throw A.m("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cfQ,w)},
aei(d){var x=0,w=A.k(y.H),v
var $async$aei=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9y("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aei)
case 2:return A.i(null,w)}})
return A.j($async$aei,w)},
aWt(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWt=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kQ(y.f.a(A.GC(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.Z2(0,u),$async$aWt)
case 5:case 4:v=A.dN(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWt,w)},
b9y(d,e,f,g){return B.cMU(d,e,f,g,f.i("0?"))},
cMU(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9y=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9x(),$async$b9y)
case 3:v=D.Nz.cg(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9y,w)},
b9x(){var x=0,w=A.k(y.H),v,u
var $async$b9x=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cs2?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.Nz.cg("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$b9x)
case 4:$.cs2=!0
case 3:return A.i(null,w)}})
return A.j($async$b9x,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Id.prototype={
E(d,e){this.a.E(0,e)},
e8(d,e){this.a.e8(d,e)},
am(d){return this.a.am(0)},
$ieF:1}
B.Xr.prototype={
ie(d){var x=A.cN("subscription"),w=A.ih(new B.b4W(x),null,null,!0,this.$ti.y[1])
x.b=d.is(new B.b4X(this,w),w.gpy(w),w.gtG())
return new A.da(w,A.x(w).i("da<1>"))}}
B.aCg.prototype={}
B.Lh.prototype={}
B.a9R.prototype={}
B.xj.prototype={
R(){return new B.a08(A.b9(y.N),C.W)}}
B.a08.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b3C(B.cqc(),B.cqc())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9x(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.biX(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.adv()
u=w.x
if(u!=null){t=$.jA()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jA()
t=p.r
s=w.e
q=w.d
u.bvC(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TK()
return}if(x.f)p.UZ()
p.t7()},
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
if(!(w.r&&w.a===x.r&&!x.y)){B.cah()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Oy()}x.a6()},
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
s.cx=new A.aK(o,0,!1).es(m)}B.cvu(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.d(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$TK)
case 7:r=e
for(o=J.af(r),m=s.f;o.u();){q=o.gG(o)
p=B.cgU(q)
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
break}n.f=new B.biL(s)
n.r=new B.biM(s)
n.w=new B.biN(s)
s.z=!0
if(o)s.l(new B.biO())
s.dx=A.ij(C.cl,new B.biP(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cd(n,A.x(n).i("cd<1>")).df(s.gauS())
o=o.w
s.fr=new A.cd(o,A.x(o).i("cd<1>")).df(new B.biQ())
s.cy=A.ij(C.em,new B.biR(s))
s.yc()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TK,w)},
aXD(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dh(C.en,new B.bin(this))},
t7(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t7=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$t7)
case 10:r=e
j=s.r=B.aCh(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.d(i.FF(j.c),$async$t7)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jA()
i.bvk(j)
B.cvu(s.r)
if(s.a.f)i.a_w()
q=B.aCh(r)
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
return A.d(p,$async$t7)
case 12:n=e
m=B.cDQ(n)
x=15
return A.d(o,$async$t7)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.biq(s))
x=16
return A.d(A.fR(C.og,null,y.z),$async$t7)
case 16:if(s.c==null){x=1
break}s.mx(null)
x=1
break
case 14:s.aXD()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wU(A.X(["iceServers",m.a],y.N,y.z),!1),$async$t7)
case 17:j.f=new B.bir(s)
j.r=new B.bis(s)
j.w=new B.bit(s)
if(s.c==null){x=1
break}s.l(new B.biu(s))
i.bCA()
s.dx=A.ij(C.cl,new B.biv(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cd(i,A.x(i).i("cd<1>")).df(s.gauS())
i=j.w
s.fr=new A.cd(i,A.x(i).i("cd<1>")).df(new B.biw())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ao()
j.a__(C.c.kE("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ij(C.em,new B.bix(s))
s.yc()
u=2
x=6
break
case 4:u=3
f=t
k=A.ad(f)
if(s.c==null){x=1
break}A.qD().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEC(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ce?k.a:s.b8g(g)
j.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mx(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t7,w)},
b8g(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KO(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a6r(),$async$KO)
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
a6r(){var x=0,w=A.k(y.y),v,u=this
var $async$a6r=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azw(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6r,w)},
yc(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yc=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.d(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$yc)
case 7:r=e
for(p=J.af(r);p.u();){q=p.gG(p)
s.auT(B.cgU(q))}u=2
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
auT(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.LN(d)
break
case"reponse":if(!t.a.f)return
v=B.cwo(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Z1(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bp(0,new B.biT(t),y.a).hp(new B.biU(t))
break
case"candidat_ice":u=B.cTR(d.e)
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
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bim(s))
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
LN(d){return this.bh3(d)},
bh3(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$LN=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cwo(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qO(),$async$LN)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.biH(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.biI(s))
$.jA().aB5("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.F6(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$LN)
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
return A.j($async$LN,w)},
Xd(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xd=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d6()
u.l(new B.biE(u,!1))
t=$.jA()
t.bEQ()
s=u.Q
t.af5(u.as,s)
B.ciX()
case 1:return A.i(v,w)}})
return A.j($async$Xd,w)},
y6(d,e,f){return this.aZw(d,e,f)},
Vh(d,e){return this.y6(d,e,!0)},
aZw(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y6=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.d(s.az_(t.r,e,d),$async$y6)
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
LC(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$LC=A.f(function(d,e){if(d===1){t=e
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
return A.d(q.P2(r,"termine"),$async$LC)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cah()
$.jA().RA()
r=s.c
if(r!=null)A.O(r,!1).bB()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$LC,w)},
ass(){var x=this
if(!x.x||x.y)return
$.jA().bGD()
x.l(new B.biF(x))
$.aX.aZ$.push(new B.biG(x))},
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
w.P2(x,"termine").hp(new B.biS())}if(d!=null&&v.c!=null)v.c.v(y.q).f.F(A.K(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.cah()
$.jA().RA()
x=v.c
if(x!=null)A.O(x,!1).bB()},
TT(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TT=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a5p(u),$async$TT)
case 2:if(v.c!=null)v.l(new B.bii(v,u))
$.jA().af5(v.as,u)
return A.i(null,w)}})
return A.j($async$TT,w)},
TS(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.TL(!v.as),$async$TS)
case 2:u=$.jA()
t=v.Q
u.af5(v.as,t)
return A.i(null,w)}})
return A.j($async$TS,w)},
TL(d){return this.aQy(d)},
aQy(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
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
A.qD().$1("Appel : haut-parleur impossible : "+A.aEC(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bif(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$TL,w)},
C0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.Eq(),$async$C0)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.SM(!0),$async$C0)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.big(u))
$.jA().aB4(!0)
u.Vh("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.SM(q),$async$C0)
case 7:if(u.c!=null)u.l(new B.bih(u,q))
$.jA().aB4(q)
case 1:return A.i(v,w)}})
return A.j($async$C0,w)},
IL(){var x=0,w=A.k(y.H),v=this,u
var $async$IL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.Za(),$async$IL)
case 2:return A.i(null,w)}})
return A.j($async$IL,w)},
au1(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jA()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bf(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bf(C.d.k(C.d.a3(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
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
return A.d(t.Eq(),$async$TU)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bil(u))
$.jA().aB5("video")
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
break}r=J.bW(s)?A.b("Statistiques indisponibles pour cet appel."):B.cvE(s)
t=u.c
t.toString
x=4
return A.d(A.bn(null,null,!0,null,new B.bie(r),t,null,!0,y.H),$async$Ip)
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
return A.d(t.Ew(),$async$IO)
case 5:if(u.c!=null)u.l(new B.bij())
x=1
break
case 4:x=6
return A.d(t.AC(),$async$IO)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.F(A.K(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bik())
case 1:return A.i(v,w)}})
return A.j($async$IO,w)},
bbr(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.axd,u,u,new B.biz(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eG,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.auj:D.aue,C.h,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.biA(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eG,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.axa,u,u,new B.biB(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eG,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.awT,u,u,new B.biC(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eG,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e8(D.tb,new B.biD(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q7(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e1(p,B.cgM(o.e,!1,D.Sc),C.u,!1,p,q.gakw(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aX)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bw(A.B(A.a([new B.NK(x,v,u,56,p),C.U,B.cun(x,22),C.v,A.c(q.au1(),p,p,p,p,p,D.yz,p,p,p)],y.p),C.n,C.f,C.I),p,p)}x=A.a([A.Ec(0,x)],y.p)
if(q.ch)x.push(A.eO(p,A.iS(A.S(12),B.cgM(o.d,!0,D.Sc),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eO(p,new A.aa(36,36,A.aG(!1,D.axc,C.l,p,C.o,p,p,p,p,q.gakw(),p,A.cg(C.ahm,p,p,p,p,C.Q,C.cF,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eO(p,new B.ZT(q.gasr(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eO(24,B.csn(q.ay,!0,v,o,q.gakA(),q.gakv(),q.gakx(),q.gaky(),q.gar4(),q.gas5(),!0),p,p,0,0,p,p))
x=A.ed(C.bi,x,C.j,C.bd,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eO(p,A.oq(B.cgM(o.e,!1,D.xe),0),1,p,0,p,0,1))
if(q.x)v.push(A.eO(p,new B.ZT(q.gasr(),p),p,p,16,p,16,p))
o=B.cun(q.a.e,24)
u=A.c(q.au1(),p,p,p,p,p,D.yz,C.a4,p,p)
t=q.a
s=t.e
t=t.r
t=A.a0(A.bw(new B.NK(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.B(A.a([C.U,o,C.v,new A.I(C.os,u,p),t,B.csn(q.ay,!1,r,s,q.gakA(),q.gakv(),q.gakx(),q.gaky(),q.gar4(),q.gas5(),q.x),C.U],x),C.n,C.f,C.k))
v=A.ed(C.bi,v,C.j,C.bd,p)
o=v}return A.afm(w,A.dF(p,C.m,A.fh(!0,o,C.Q,!0),p,p,p),new B.biV(q),y.K)}}
B.amx.prototype={
A(d){var x,w,v=this,u=null,t=A.S(28),s=A.a0(new B.zS(C.uJ,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.auk:D.aul,q=A.b("Appel vid\xe9o")
r=A.a0(new B.zS(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.au6:D.au5
w=y.p
q=A.W(A.a([s,r,A.a0(new B.zS(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.B(A.a([q,C.U,A.W(A.a([A.a0(new B.zS(C.Ej,!1,x,v.r?v.Q:u,u,u),1),A.a0(new B.zS(D.Ef,!1,A.b("Terminer"),v.as,C.dI,u),1),D.aqY],w),C.n,C.f,C.k,u,u)],w),C.n,C.f,C.I),C.l,u,u,new A.Z(D.tb,u,u,t,u,u,C.y),u,u,u,C.Dr,D.alc,u,u,u)}}
B.ZT.prototype={
A(d){var x=null
return A.B(A.a([new A.aa(48,48,A.aG(!1,D.awS,C.l,x,C.o,x,x,x,x,this.c,x,A.cg(C.lq,x,x,x,x,C.Q,C.cF,x,x)),x),C.a_,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.W_,x,x,x)],y.p),C.n,C.f,C.I)}}
B.zS.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lq
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.Q,C.cF,t,t)
return A.oq(A.B(A.a([new A.aa(72,72,A.aG(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bhX,C.a4,t,t)],y.p),C.n,C.f,C.I),w)}}
B.NK.prototype={
R(){return new B.arK(null,null)}}
B.arK.prototype={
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
this.aMV()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kc(v,x,v,v,t):A.kc(C.t,v,A.c(B.cvT(u.c),v,v,v,v,v,A.A(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.z,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.aa(r,r,A.hN(q,new B.bXf(w,s),u),v)}}
B.a6F.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.geo())
x.b1$=null
x.a6()},
bK(){this.ck()
this.ca()
this.ep()}}
B.b3C.prototype={
GC(d){return this.bEx(!1)},
bEx(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iH(0),$async$GC)
case 3:$.aA7()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.Tx().Ba(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GC)
case 4:q=f
u.b=q
t.sBn(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GC,w)},
wU(d,e){return this.bFn(d,!1)},
bFn(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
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
return A.d($.aA7().ad1(d,A.z(y.N,y.z)),$async$wU)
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
return A.d(v.Du(),$async$wU)
case 11:t.e=new B.b3E(v)
t.Q=new B.b3F(v)
t.d=new B.b3G(v)
return A.i(null,w)}})
return A.j($async$wU,w)},
aXq(d){var x,w,v,u=this
u.c=d
x=d.q7(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBn(0,d)
u.IE()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBn(0,d)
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
return A.d(B.aWt(n,s),$async$IE)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ad(l)
A.qD().$1("Appel : volume distant impossible : "+A.aEC(A.t(r)))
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
Du(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Du=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cJp(o)
m=B.cJo(o)
B.cJn(o)
r=new B.aZx(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.HY(r),$async$Du)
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
return A.j($async$Du,w)},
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
F6(d){return this.buv(d)},
buv(d){var x=0,w=A.k(y.P),v,u=this,t,s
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
Z1(d){return this.bq5(d)},
bq5(d){var x=0,w=A.k(y.H),v=this,u
var $async$Z1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.HZ(0,new B.El(d.h(0,"sdp"),d.h(0,"type"))),$async$Z1)
case 2:return A.i(null,w)}})
return A.j($async$Z1,w)},
YU(d){return this.bpM(d)},
bpM(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$YU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.YL(new B.Ky(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ee(d.h(0,"sdpMLineIndex")))),$async$YU)
case 3:case 1:return A.i(v,w)}})
return A.j($async$YU,w)},
a5p(d){return this.aGM(d)},
aGM(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a5p=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Sg(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slP(0,t)
return A.i(null,w)}})
return A.j($async$a5p,w)},
HU(d){return this.aGB(d)},
aGB(d){var x=0,w=A.k(y.H),v=this
var $async$HU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aei(d),$async$HU)
case 2:v.CW=d
x=3
return A.d(v.IE(),$async$HU)
case 3:return A.i(null,w)}})
return A.j($async$HU,w)},
SM(d){return this.aGs(d)},
aGs(d){var x=0,w=A.k(y.H),v=this,u,t,s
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
if(s==null)s=D.Hz
if(s.length===0){x=1
break}x=3
return A.d(B.cfQ(C.b.gP(s)),$async$Za)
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
$.aA7()
m=y.N
l=y.S
x=7
return A.d(new B.Tx().Ba(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qO)
case 7:r=a2
q=J.clg(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f8(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dN(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d_(m,y.H),$async$qO)
case 8:s.d.sBn(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cBk(e,p,m),$async$qO)
case 9:o=a2
s.as=o
x=10
return A.d(s.Du(),$async$qO)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.clf(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a7R(n)
if(!i.b(g)){f=new A.aJ($.aO,j)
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
Eq(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Eq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qO(),$async$Eq)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.F5(),$async$Eq)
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
return A.j($async$Eq,w)},
AC(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AC=A.f(function(a2,a3){if(a2===1){t=a3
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
$.aA7()
x=7
return A.d(new B.Tx().Hu(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AC)
case 7:q=a3
p=J.clg(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f8(p)
l=s.b
k=l==null?null:l.q7(0)
n=k==null?D.Hz:k
s.ax=J.av(n)!==0?J.f8(n):null
x=8
return A.d(r.a3F(o),$async$AC)
case 8:s.at=q
s.ay=!0
s.d.sBn(0,q)
x=9
return A.d(s.Du(),$async$AC)
case 9:o.c=new B.b3D(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.clf(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a7R(m)
if(!g.b(e)){d=new A.aJ($.aO,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AC)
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
return A.j($async$AC,w)},
Ew(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ew=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a3F(q),$async$Ew)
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
i=J.a7R(p)
if(!k.b(i)){h=new A.aJ($.aO,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$Ew)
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
s.d.sBn(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ew,w)},
T8(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$T8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.b_
x=1
break}u=4
x=7
return A.d(J.cBJ(o),$async$T8)
case 7:r=e
q=B.cY0(r,s.Q)
s.Q=q
A.qD().$1("Appel : statistiques : "+B.cvE(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.b_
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
k=J.a7R(r)
if(!m.b(k)){j=new A.aJ($.aO,n)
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
return A.d(B.aei(!1),$async$hz)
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
return A.d(y.x.b(p)?p:A.d_(p,y.H),$async$hz)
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
k=J.a7R(q)
if(!m.b(k)){j=new A.aJ($.aO,n)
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
B.a9x.prototype={
gbsx(){return this.b!=null&&!this.e},
a__(d,e){return this.bsy(d,e)},
bsy(d,e){var x=0,w=A.k(y.H),v=this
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
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cC8(B.ceT(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$ID)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkN().a.E(0,C.af.fa(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.da(o,A.x(o).i("da<1>")).bu(s.gbg7(),!0,s.gbe9(),new B.aFC(s))
u=2
x=6
break
case 4:u=3
m=t
s.a9J()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$ID,w)},
bg8(d){var x,w,v,u
try{x=C.af.d2(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cgU(w))}catch(u){}},
a9J(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aM0[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dh(A.cJ(0,0,0,x),new B.aFD(w))},
Oy(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Oy=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$Oy)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkN().am(0)
x=7
return A.d(y._.b(s)?s:A.d_(s,y.z),$async$Oy)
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
return A.j($async$Oy,w)}}
B.adv.prototype={
uh(d){return this.bBG(d)},
bBG(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$uh=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PH():r).aU(0),$async$uh)
case 6:r=t.a
r.toString
x=7
return A.d(r.xs(A.wJ(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uh)
case 7:x=8
return A.d(t.a.jE(C.N4),$async$uh)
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
A.qD().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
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
hz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d_(s,y.H),$async$hz)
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
B.aZm.prototype={
ad1(d,e){return this.bu5(d,e)},
bu5(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$ad1=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hV(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c8(t)))
t=J.n(s)
v=B.cJm(C.di.gnB().bv(new A.fv(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ad1,w)}}
B.pH.prototype={
Sg(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fW(w,new B.aUB(x))
return x},
q7(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fW(w,new B.aUC(x))
return x},
HH(d){var x=A.G(this.Sg(0),!0,y.G)
C.b.t(x,this.q7(0))
return x}}
B.adZ.prototype={
aOk(d){var x=this,w=x.d
w.addEventListener("ended",A.c6(new B.aUy(x)))
w.addEventListener("mute",A.c6(new B.aUz(x)))
w.addEventListener("unmute",A.c6(new B.aUA(x)))},
slP(d,e){this.d.enabled=e},
Z2(d,e){return this.bq8(0,e)},
bq8(d,e){var x=0,w=A.k(y.H),v=this
var $async$Z2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dH(v.d.applyConstraints(y.m.a(A.c8(e))),y.X),$async$Z2)
case 2:return A.i(null,w)}})
return A.j($async$Z2,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Tx.prototype={
Ba(d,e){return this.aFD(0,e)},
aFD(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ba=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cWi())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hf(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aUn())
e.cd(0,"audio",new B.aUo())}catch(a0){A.qC("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fc(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fW(s,new B.aUp(r))
J.hf(e.h(0,"audio"),"optional")
J.nJ(e.h(0,"audio"),r)}}catch(a0){q=A.ad(a0)
p=A.bz(a0)
A.qC("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c8(e)
x=10
return A.d(A.dH(o.getUserMedia(h.a(n)),h),$async$Ba)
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
return A.d(A.dH(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Ba)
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
return A.j($async$Ba,w)},
Hu(d){return this.aF1(d)},
aF1(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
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
B.afZ.prototype={
aOu(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c6(new B.aZo(x)))
w.addEventListener("icecandidate",A.c6(new B.aZp(x)))
w.addEventListener("iceconnectionstatechange",A.c6(new B.aZq(x)))
w.onicegatheringstatechange=A.c6(new B.aZr(x))
w.addEventListener("signalingstatechange",A.c6(new B.aZs(x)))
if(!$.cjN())w.addEventListener("connectionstatechange",A.c6(new B.aZt(x)))
w.addEventListener("negotiationneeded",A.c6(new B.aZu(x)))
w.addEventListener("track",A.c6(new B.aZv(x)))},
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
HW(d,e){return this.aGG(0,e)},
aGG(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HW=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HW)
case 2:return A.i(null,w)}})
return A.j($async$HW,w)},
HZ(d,e){return this.aGW(0,e)},
aGW(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HZ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HZ)
case 2:return A.i(null,w)}})
return A.j($async$HZ,w)},
YL(d){return this.bpk(d)},
bpk(d){var x=0,w=A.k(y.H),v=this,u,t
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
t.forEach.apply(t,[A.a72(new B.aZw(s))])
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
YR(d,e,f){return this.bpH(0,e,f)},
bpH(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$YR=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ag0(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YR,w)}}
B.ag0.prototype={
a3F(d){return this.bH6(d)},
bH6(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3F=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ad(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a3F,w)},
HY(d){return this.aGO(d)},
aGO(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HY=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a9<1,at<o,@>>")
n=A.c8(A.G(new A.a9(o,new B.aZB(),n),!0,n.i("aC.E")))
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
B.cgL.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ad(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.VJ.prototype={
saBi(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FU()
if(x!=null)x.style.objectFit=e},
av_(){var x=this,w=x.FU(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.axY(u,x.z!=null,0,t))},
sBn(d,e){var x,w,v,u,t=this
if(e==null){x=t.FU()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q7(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.af(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.Sg(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.af(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aZq()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FU()
if(u!=null){u.srcObject=t.x
x=t.FU()
x.toString
t.ake(x)}t.sn(0,t.a.bt3(t.z!=null))},
aZq(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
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
v=u.eZ()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iH(d){var x=0,w=A.k(y.H),v=this
var $async$iH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.P2()
$.tC().wZ("RTCVideoRenderer-"+v.Q,new B.aZH(v),!0)
return A.i(null,w)}})
return A.j($async$iH,w)},
ake(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VL.prototype={
R(){return new B.VM()}}
B.VM.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.ab(0,v.gba0())
x=v.a
w=x.c
w.as=x.e
w.saBi(0,x.d===D.xe?"contain":"cover")},
ba1(){if(this.c!=null)this.l(new B.aZI())},
m(){if(this.c!=null)this.a6()},
aY(d){var x,w
this.ba(d)
A.dh(A.cJ(0,0,10,0),new B.aZK(this))
x=this.a
w=x.c
w.saBi(0,x.d===D.xe?"contain":"cover")},
A(d){return new A.iz(new B.aZJ(this),null)}}
B.aca.prototype={
aO0(d,e,f,g){var x=this,w=$.aO
x.a!==$&&A.aQ()
x.a=new B.a0V(d,x,new A.bq(new A.aJ(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.Xr(g.i("@<0>").aW(g).i("Xr<1,2>")).ie(f.a)
w=A.ih(null,new B.aNy(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
aqV(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a0V.prototype={
E(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e8(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b1k(d,e)},
hm(d){return this.e8(d,null)},
b1k(d,e){var x=this
if(x.w){x.a.a.e8(d,e)
return}x.c.kp(d,e)
x.aqW()
x.b.aqV()
x.a.a.am(0).hp(new B.bmG())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aqV()
x.c.da(0,x.a.a.am(0))}return x.c.a},
aqW(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieF:1}
B.aiw.prototype={}
B.aix.prototype={}
B.B0.prototype={
alC(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HC(d,e))
x.am(0)},
ahZ(d){var x
if((this.b.b&4)!==0)throw A.m(B.cho())
x=A.c8(d)
x.toString
this.a.send(x)},
zr(d,e,f){return this.bsa(0,e,f)},
bsa(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zr=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cho())
u.am(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zr,w)},
$ichn:1}
B.vK.prototype={}
B.LI.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.LI&&e.a===this.a},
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
B.Mf.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibF:1}
B.Me.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aAL.prototype={
gkN(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.ax2(w,x)}return v},
aNL(d){d.iO(0,new B.aAP(this),new B.aAQ(this),y.a)}}
B.ax2.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aIW(0)}}
B.ak5.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibF:1}
B.yS.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VF.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yQ.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oz.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ag1.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yR.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZl.prototype={}
B.Ty.prototype={}
B.JB.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aUl.prototype={}
B.Ky.prototype={}
B.VG.prototype={}
B.cgK.prototype={}
B.ag_.prototype={}
B.Kz.prototype={}
B.Kx.prototype={}
B.aZx.prototype={}
B.VH.prototype={}
B.aZC.prototype={}
B.El.prototype={}
B.XR.prototype={}
B.VI.prototype={}
B.VK.prototype={
axY(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VK(x,w,v)},
bt3(d){return this.axY(null,d,null,null)},
k(d){var x=this
return A.ai(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aA<~>()","~()","~(Lh)","bU(Ky)","bU(VI)","bU(oz)","~(@)","pH(@)","Kx(aH)","at<o,@>(Kz)","bU(chn)","~(vK)"])
B.b4W.prototype={
$0(){return J.cBn(this.a.bg())},
$S:1}
B.b4X.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ad(v)
if(y.i.b(u)){x=u
w=A.bz(v)
this.b.e8(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cb5.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.af.fa(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cb4.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCi.prototype={
$1(d){if(d==null)return null
return A.bO(J.n(d))},
$S:132}
B.biX.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biW())},
$S:0}
B.biW.prototype={
$0(){},
$S:0}
B.biL.prototype={
$1(d){this.a.y6("candidat_ice",d,!1)},
$S:170}
B.biM.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biK(x))},
$S:0}
B.biK.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biN.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biO.prototype={
$0(){},
$S:0}
B.biP.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.biJ(x,w))},
$S:34}
B.biJ.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.biQ.prototype={
$1(d){},
$S:228}
B.biR.prototype={
$1(d){this.a.yc()},
$S:34}
B.bin.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y6("annule",C.b_,!1)
x.mx(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.biq.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bir.prototype={
$1(d){this.a.y6("candidat_ice",d,!1)},
$S:170}
B.bis.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bip(x))},
$S:0}
B.bip.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bit.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biu.prototype={
$0(){return this.a.z=!0},
$S:0}
B.biv.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bio(x,w))},
$S:34}
B.bio.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).es(this.b)},
$S:0}
B.biw.prototype={
$1(d){},
$S:228}
B.bix.prototype={
$1(d){this.a.yc()},
$S:34}
B.biT.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Xd()},
$S:39}
B.biU.prototype={
$1(d){this.a.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bim.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.biH.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.biI.prototype={
$0(){return this.a.at=!0},
$S:0}
B.biE.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.biF.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.biG.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bB()},
$S:9}
B.biS.prototype={
$1(d){return A.z(y.N,y.z)},
$S:199}
B.bii.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bif.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.big.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bih.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bil.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bie.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eG,x,x,x),v=this.a,u=A.cX(A.c(v,x,x,x,x,x,C.eG,x,x,x),x,C.u,x,x,x,C.F)
return A.by(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bic(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bid(v,d),x,x)],y.p),D.tb,u,x,w)},
$S:5}
B.bic.prototype={
$0(){return A.O(this.a,!1).bB()},
$S:0}
B.bid.prototype={
$0(){var x,w,v=null
A.x3(new A.qT(this.a))
x=this.b
A.O(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.F(A.K(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bij.prototype={
$0(){},
$S:0}
B.bik.prototype={
$0(){},
$S:0}
B.biz.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.IL()},
$S:0}
B.biA.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.IO()},
$S:0}
B.biB.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bB()
x.Ip()},
$S:0}
B.biC.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).Qf().bp(0,new B.biy(x),y.H)},
$S:0}
B.biy.prototype={
$1(d){return this.a.ass()},
$S:8}
B.biD.prototype={
$1(d){return A.fh(!0,A.B(this.a,C.n,C.f,C.I),C.Q,!0)},
$S:92}
B.biV.prototype={
$2(d,e){if(!d)this.a.LC()},
$S:219}
B.bXf.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.crz(A.V(u,u,C.l,u,u,new A.Z(u,u,A.bf(C.t.aM(t*(1-s)),C.x,3),u,u,u,C.aO),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.Z(u,u,A.bf(C.t,C.x,2),u,u,u,C.aO),u,w,u,u,u,u,u,w)
e.toString
return A.ed(C.Z,A.a([s,w,e],y.p),C.j,C.bd,u)},
$S:1203}
B.cbz.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aD(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1204}
B.b3E.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b3F.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aXq(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b3G.prototype={
$1(d){var x
if(d===D.S0){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b3D.prototype={
$0(){var x=this.a
if(x.ay){x.Ew()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aFC.prototype={
$1(d){return this.a.a9J()},
$S:24}
B.aFD.prototype={
$0(){var x=this.a
if(!x.e)x.ID()},
$S:0}
B.ccf.prototype={
$1(d){return d.length!==0},
$S:6}
B.aUB.prototype={
$1(d){return this.a.push(B.cgd(d))},
$S:24}
B.aUC.prototype={
$1(d){return this.a.push(B.cgd(d))},
$S:24}
B.aUy.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aUz.prototype={
$1(d){},
$S:28}
B.aUA.prototype={
$1(d){},
$S:28}
B.aUn.prototype={
$0(){return!1},
$S:37}
B.aUo.prototype={
$0(){return!1},
$S:37}
B.aUp.prototype={
$1(d){J.fW(d,new B.aUm(this.a))},
$S:170}
B.aUm.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:47}
B.aZo.prototype={
$1(d){},
$S:28}
B.aZp.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ky(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.aZq.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cVO(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cjN())switch(w.cx.a){case 0:w.cy=D.S5
break
case 1:w.cy=D.S6
break
case 3:w.cy=D.S7
break
case 5:w.cy=D.S3
break
case 6:w.cy=D.S4
break
case 7:w.cy=D.xc
break
default:break}},
$S:33}
B.aZr.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cVP(w.iceGatheringState)},
$S:33}
B.aZs.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cYj(w.signalingState)},
$S:33}
B.aZt.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cXK(w.connectionState)},
$S:33}
B.aZu.prototype={
$1(d){},
$S:33}
B.aZv.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cgd(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
v=J.cw(w,new B.aZn(v),y.h)
u.$1(new B.VI(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aZn.prototype={
$1(d){return new B.pH(d,d.id,this.a.as)},
$S:z+7}
B.aZw.prototype={
$2(d,e){var x,w,v=y.M.a(A.GC(d)),u=A.z(y.N,y.z)
for(x=v.gdv(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.XR(d.id,d.type,u))},
$S:1205}
B.aZA.prototype={
$1(d){var x,w="id",v=y.f.a(A.GC(d)),u=J.dq(v)
if(u.af(v,w))u.j(v,w,C.e.C(A.i3(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Kx(x)},
$S:z+8}
B.aZz.prototype={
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
k=B.cwQ(p.h(0,"priority"))
l=k==null?D.xd:k
this.a.push(new B.Kz(q,r,s,u,t,v,w,x,j,l,B.cwQ(p.h(0,"networkPriority"))))},
$S:24}
B.aZy.prototype={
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
this.a.push(new B.ag_())},
$S:24}
B.aZB.prototype={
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
x=$.cB1()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ccn.prototype={
$1(d){return J.i6(self.window.navigator.userAgent,A.bN(d,!1,!1))},
$S:6}
B.aZH.prototype={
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
x.ake(t)
v=y.bU.c
w.push(A.i1(t,"canplay",new B.aZD(x),!1,v))
w.push(A.i1(t,"resize",new B.aZE(x),!1,v))
w.push(A.i1(t,"error",new B.aZF(t),!1,v))
w.push(A.i1(t,"ended",new B.aZG(),!1,v))
return t},
$S:157}
B.aZD.prototype={
$1(d){this.a.av_()},
$S:24}
B.aZE.prototype={
$1(d){this.a.av_()},
$S:24}
B.aZF.prototype={
$1(d){var x,w,v=this.a.error
A.qC("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.N8.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.ot(x,C.N7.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.aZG.prototype={
$1(d){},
$S:24}
B.aZI.prototype={
$0(){},
$S:0}
B.aZK.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aZJ.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aOp("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bw(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1206}
B.aNy.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.is(w.glH(w),new B.aNx(v),w.gtG())},
$S:0}
B.aNx.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aqW()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bmG.prototype={
$1(d){},
$S:25}
B.aEv.prototype={
$1(d){this.a.da(0,this.b)},
$S:28}
B.aEw.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i3(new B.Mf("Failed to connect WebSocket"))
else this.b.alC(1006,"error")},
$S:28}
B.aEx.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cN("data")
if(typeof x==="string")w.b=new B.LI(A.bJ(x))
else if(typeof x==="object"&&A.coC(y.m.a(x),"ArrayBuffer"))w.b=new B.Hd(A.JL(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aN(x).k(0)))
v.E(0,w.bg())},
$S:23}
B.aEy.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.alC(d.code,d.reason)},
$S:28}
B.aAP.prototype={
$1(d){var x=d.b,w=this.a
new A.da(x,A.x(x).i("da<1>")).df(new B.aAM(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.da(x,A.x(x).i("da<1>")).bC1(new B.aAN(d),new B.aAO(w,d))
w.f.du(0)},
$S:z+10}
B.aAM.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LI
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
B.aAN.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cho())
s=A.c8(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ahZ(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ahZ(new Uint8Array(A.bD(u)))
break $label1$1}t=A.b4("Cannot send "+J.aN(d).k(0))
throw A.m(t)}}catch(r){if(!(A.ad(r) instanceof B.Me))throw r}},
$S:18}
B.aAO.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zr(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ad(q) instanceof B.Me))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aAQ.prototype={
$1(d){var x,w=d instanceof A.YE?d:new B.ak5(J.n(d)),v=this.a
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
x.aIW=x.am
x=B.a6F.prototype
x.aMV=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a08.prototype,"gauS","auT",2)
w(v,"gas5","LC",0)
w(v,"gasr","ass",1)
w(v,"gaky","TT",0)
w(v,"gakx","TS",0)
w(v,"gakv","C0",0)
w(v,"gakw","IL",0)
w(v,"gakA","TU",0)
w(v,"gar4","bbr",1)
x(v=B.a9x.prototype,"gbg7","bg8",6)
w(v,"gbe9","a9J",1)
w(B.VJ.prototype,"gdJ","m",0)
w(B.VM.prototype,"gba0","ba1",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ae,[B.Id,B.aCg,B.Lh,B.a9R,B.b3C,B.a9x,B.adv,B.aZl,B.Ty,B.JB,B.aUl,B.VG,B.VH,B.aZC,B.aix,B.a0V,B.aiw,B.B0,B.vK,B.Mf,B.ak5,B.Ky,B.cgK,B.ag_,B.Kz,B.Kx,B.aZx,B.El,B.XR,B.VI,B.VK])
v(B.Xr,A.h9)
w(A.Bb,[B.b4W,B.cb4,B.biX,B.biW,B.biM,B.biK,B.biN,B.biO,B.biJ,B.bin,B.biq,B.bis,B.bip,B.bit,B.biu,B.bio,B.bim,B.biH,B.biI,B.biE,B.biF,B.bii,B.bif,B.big,B.bih,B.bil,B.bic,B.bid,B.bij,B.bik,B.biz,B.biA,B.biB,B.biC,B.b3D,B.aFD,B.aUn,B.aUo,B.aZI,B.aZK,B.aNy,B.aNx,B.aAO])
w(A.qU,[B.b4X,B.cb5,B.aCi,B.biL,B.biP,B.biQ,B.biR,B.bir,B.biv,B.biw,B.bix,B.biT,B.biU,B.biG,B.biS,B.bie,B.biy,B.biD,B.cbz,B.b3E,B.b3F,B.b3G,B.aFC,B.ccf,B.aUB,B.aUC,B.aUy,B.aUz,B.aUA,B.aUp,B.aZo,B.aZp,B.aZq,B.aZr,B.aZs,B.aZt,B.aZu,B.aZv,B.aZn,B.aZA,B.aZz,B.aZy,B.aZB,B.ccn,B.aZH,B.aZD,B.aZE,B.aZF,B.aZG,B.bmG,B.aEv,B.aEw,B.aEx,B.aEy,B.aAP,B.aAM,B.aAN,B.aAQ])
w(A.a1,[B.xj,B.NK,B.VL])
w(A.a4,[B.a08,B.a6F,B.VM])
w(A.Qz,[B.biV,B.bXf,B.aUm,B.aZw,B.aZJ])
w(A.a_,[B.amx,B.ZT,B.zS])
v(B.arK,B.a6F)
v(B.aZm,B.aZl)
v(B.pH,B.Ty)
v(B.adZ,B.JB)
v(B.Tx,B.aUl)
v(B.afZ,B.VG)
v(B.ag0,B.VH)
v(B.cgL,B.aZC)
v(B.VJ,A.dL)
w(B.aix,[B.aca,B.aAL])
w(B.vK,[B.LI,B.Hd,B.HC])
v(B.Me,B.Mf)
v(B.ax2,B.Id)
w(A.aof,[B.yS,B.VF,B.yQ,B.oz,B.ag1,B.yR])
x(B.a6F,A.ez)})()
A.awG(b.typeUniverse,JSON.parse('{"Id":{"eF":["1"]},"Xr":{"h9":["1","2"],"h9.S":"1","h9.T":"2"},"NK":{"a1":[],"p":[]},"xj":{"a1":[],"p":[]},"a08":{"a4":["xj"]},"amx":{"a_":[],"p":[]},"ZT":{"a_":[],"p":[]},"zS":{"a_":[],"p":[]},"arK":{"a4":["NK"]},"pH":{"Ty":[]},"adZ":{"JB":[]},"afZ":{"VG":[]},"ag0":{"VH":[]},"VJ":{"dL":["VK"],"aZ":[]},"VL":{"a1":[],"p":[]},"VM":{"a4":["VL"]},"a0V":{"eF":["1"]},"B0":{"chn":[]},"LI":{"vK":[]},"Hd":{"vK":[]},"HC":{"vK":[]},"Mf":{"bF":[]},"Me":{"bF":[]},"ax2":{"eF":["@"]},"ak5":{"bF":[]}}'))
A.ct7(b.typeUniverse,JSON.parse('{"Id":1,"a0V":1,"aix":1}'))
var y=(function rtii(){var x=A.ay
return{b:x("B0"),L:x("bF"),_:x("aA<@>"),x:x("aA<~>"),T:x("C<at<o,R>>"),t:x("C<at<o,@>>"),Q:x("C<JB>"),B:x("C<ag_>"),O:x("C<Kz>"),o:x("C<XR>"),d:x("C<jW<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<ae?>"),m:x("aH"),M:x("Tc<ae?,ae?>"),l:x("J<aH>"),F:x("J<at<o,@>>"),J:x("J<XR>"),j:x("J<@>"),I:x("J<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Ty"),G:x("JB"),h:x("pH"),R:x("rp"),a:x("bU"),K:x("ae"),W:x("Kx"),Y:x("VG"),e:x("VH"),v:x("El"),Z:x("aiw<ae?>"),N:x("o"),i:x("t6"),k:x("fV"),D:x("vK"),U:x("ag<o>"),g:x("dl<Lh>"),n:x("dl<~>"),V:x("bq<B0>"),u:x("bq<@>"),w:x("bq<~>"),bU:x("a0f<aH>"),C:x("qq<aH>"),cF:x("aJ<B0>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("Gd"),y:x("R"),z:x("@"),S:x("w"),A:x("aH?"),cO:x("at<o,@>?"),X:x("ae?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tb=new A.N(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.ahq=new B.a9R(C.c9)
D.alc=new A.T(8,20,8,20)
D.aqY=new A.dI(1,C.aU,C.y4,null)
D.Ef=new A.ac(57639,"MaterialIcons",null,!1)
D.au5=new A.ac(58337,"MaterialIcons",null,!1)
D.au6=new A.ac(58341,"MaterialIcons",null,!1)
D.aue=new A.ac(58721,"MaterialIcons",null,!0)
D.auj=new A.ac(58888,"MaterialIcons",null,!1)
D.auk=new A.ac(59048,"MaterialIcons",null,!1)
D.aul=new A.ac(59049,"MaterialIcons",null,!1)
D.awT=new A.ap(C.uF,null,C.h,null,null)
D.awS=new A.ap(C.uF,28,C.h,null,null)
D.aur=new A.ac(61044,"MaterialIcons",null,!1)
D.axa=new A.ap(D.aur,null,C.h,null,null)
D.Eq=new A.ac(58923,"MaterialIcons",null,!1)
D.axd=new A.ap(D.Eq,null,C.h,null,null)
D.axc=new A.ap(D.Eq,20,C.h,null,null)
D.aM0=A.a(x([1,2,4,8,16]),A.ay("C<w>"))
D.Hz=A.a(x([]),y.Q)
D.Nz=new A.fT("FlutterWebRTC.Method",C.by,null)
D.b8R=new B.oz(0,"RTCIceConnectionStateNew")
D.b8S=new B.oz(1,"RTCIceConnectionStateChecking")
D.b8T=new B.oz(2,"RTCIceConnectionStateCompleted")
D.b8U=new B.oz(3,"RTCIceConnectionStateConnected")
D.b8V=new B.oz(4,"RTCIceConnectionStateCount")
D.S0=new B.oz(5,"RTCIceConnectionStateFailed")
D.b8W=new B.oz(6,"RTCIceConnectionStateDisconnected")
D.S1=new B.oz(7,"RTCIceConnectionStateClosed")
D.S2=new B.VF(0,"RTCIceGatheringStateNew")
D.b8X=new B.VF(1,"RTCIceGatheringStateGathering")
D.b8Y=new B.VF(2,"RTCIceGatheringStateComplete")
D.xc=new B.yQ(0,"RTCPeerConnectionStateClosed")
D.S3=new B.yQ(1,"RTCPeerConnectionStateFailed")
D.S4=new B.yQ(2,"RTCPeerConnectionStateDisconnected")
D.S5=new B.yQ(3,"RTCPeerConnectionStateNew")
D.S6=new B.yQ(4,"RTCPeerConnectionStateConnecting")
D.S7=new B.yQ(5,"RTCPeerConnectionStateConnected")
D.S8=new B.yR(0,"veryLow")
D.xd=new B.yR(1,"low")
D.S9=new B.yR(2,"medium")
D.Sa=new B.yR(3,"high")
D.b8Z=new B.yS(0,"RTCSignalingStateStable")
D.b9_=new B.yS(1,"RTCSignalingStateHaveLocalOffer")
D.b90=new B.yS(2,"RTCSignalingStateHaveRemoteOffer")
D.b91=new B.yS(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b92=new B.yS(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sb=new B.yS(5,"RTCSignalingStateClosed")
D.b93=new B.VK(0,0,0)
D.xe=new B.ag1(0,"RTCVideoViewObjectFitContain")
D.Sc=new B.ag1(1,"RTCVideoViewObjectFitCover")
D.yz=new A.y(!0,C.aV,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bhX=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ciB=null
$.cs2=!1
$.cqd=1
$.cYJ=A.X(["very-low",D.S8,"low",D.xd,"medium",D.S9,"high",D.Sa],y.N,A.ay("yR"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d1z","aA7",()=>new B.aZm())
x($,"d_C","cjN",()=>C.c.q(A.aB(A.aB(A.aB(A.cjr(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d6K","cB1",()=>A.X([D.S8,"very-low",D.xd,"low",D.S9,"medium",D.Sa,"high"],A.ay("yR"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"cL1lz9moQUO2FZixK5StP/34wEw=");