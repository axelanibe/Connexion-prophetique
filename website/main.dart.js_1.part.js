((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HL:function HL(){},WM:function WM(d){this.$ti=d},b3F:function b3F(d){this.a=d},b3G:function b3G(d,e){this.a=d
this.b=e},
cru(d){var x
B.c6x()
if(d.length===0)return
x=A.c4(new B.c7h(d))
self.window.addEventListener("beforeunload",x)
$.ceJ=new B.c7g(x)},
c6x(){var x=$.ceJ
if(x!=null)x.$0()
$.ceJ=null},
c7h:function c7h(d){this.a=d},
c7g:function c7g(d){this.a=d},
aBg(d){var x,w,v=new B.aBh(),u=J.M(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ag(u.h(d,"appele_id"))
A.ag(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aBf(t,x,w)},
cd4(d){var x,w,v,u=J.M(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kF(t,y.N,y.z):C.aU
if(u.h(d,"cree_le")!=null)A.bY(J.m(u.h(d,"cree_le")))
return new B.KQ(s,x,w,v)},
czP(d){var x,w,v,u,t,s,r=J.M(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.afi
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kF(s,u,t))}return new B.a8W(x)},
cso(d){var x=J.M(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oO(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.as3(w,v)},
cPC(d){var x,w,v=J.M(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.as8(u,A.jr(w)?w:null,v)},
aBf:function aBf(d,e,f){this.a=d
this.c=e
this.w=f},
aBh:function aBh(){},
KQ:function KQ(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a8W:function a8W(d){this.a=d},
ayx(d){return B.cQA(d)},
cQA(d){var x=0,w=A.k(y.y),v
var $async$ayx=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ayx,w)},
cjv(d,e,f,g,h,i,j,k,l,m){return new B.wZ(f,m,h,l,i,d,j,k,e,g,null)},
cov(d,e,f,g,h,i,j,k,l,m,n){return new B.alG(e,g,f,d,n,k,j,i,h,l,m,null)},
cqp(d,e){var x=null
return new A.K(C.nR,A.d(d.toUpperCase(),x,2,C.Z,x,x,A.G(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.ac,x,x),x)},
wZ:function wZ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_n:function a_n(d,e){var _=this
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
bhu:function bhu(d){this.a=d},
bht:function bht(){},
bhi:function bhi(d){this.a=d},
bhj:function bhj(d){this.a=d},
bhh:function bhh(d){this.a=d},
bhk:function bhk(d){this.a=d},
bhl:function bhl(){},
bhm:function bhm(d){this.a=d},
bhg:function bhg(d,e){this.a=d
this.b=e},
bhn:function bhn(){},
bho:function bho(d){this.a=d},
bgV:function bgV(d){this.a=d},
bgY:function bgY(d){this.a=d},
bgZ:function bgZ(d){this.a=d},
bh_:function bh_(d){this.a=d},
bgX:function bgX(d){this.a=d},
bh0:function bh0(d){this.a=d},
bh1:function bh1(d){this.a=d},
bh2:function bh2(d){this.a=d},
bgW:function bgW(d,e){this.a=d
this.b=e},
bh3:function bh3(){},
bh4:function bh4(d){this.a=d},
bhq:function bhq(d){this.a=d},
bhr:function bhr(d){this.a=d},
bgU:function bgU(d){this.a=d},
bhe:function bhe(d){this.a=d},
bhf:function bhf(d){this.a=d},
bhb:function bhb(d,e){this.a=d
this.b=e},
bhc:function bhc(d){this.a=d},
bhd:function bhd(d){this.a=d},
bhp:function bhp(){},
bgQ:function bgQ(d,e){this.a=d
this.b=e},
bgN:function bgN(d,e){this.a=d
this.b=e},
bgO:function bgO(d){this.a=d},
bgP:function bgP(d,e){this.a=d
this.b=e},
bgT:function bgT(d){this.a=d},
bgM:function bgM(d){this.a=d},
bgK:function bgK(d){this.a=d},
bgL:function bgL(d,e){this.a=d
this.b=e},
bgR:function bgR(){},
bgS:function bgS(){},
bh6:function bh6(d){this.a=d},
bh7:function bh7(d){this.a=d},
bh8:function bh8(d){this.a=d},
bh9:function bh9(d){this.a=d},
bh5:function bh5(d){this.a=d},
bha:function bha(d){this.a=d},
bhs:function bhs(d){this.a=d},
alG:function alG(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Z9:function Z9(d,e){this.c=d
this.a=e},
zA:function zA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Nh:function Nh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqL:function aqL(d,e){var _=this
_.d=$
_.dD$=d
_.b7$=e
_.c=_.a=null},
bUs:function bUs(d,e){this.a=d
this.b=e},
a5N:function a5N(){},
cTK(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bu(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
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
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
crE(d){var x=new B.c7K(),w=J.M(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c7K:function c7K(){},
b2n:function b2n(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b2p:function b2p(d){this.a=d},
b2q:function b2q(d){this.a=d},
b2r:function b2r(d){this.a=d},
b2o:function b2o(d){this.a=d},
a8C:function a8C(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aEA:function aEA(d){this.a=d},
aEB:function aEB(d){this.a=d},
crT(d){var x=y.U,w=A.F(new A.ai(A.a(d.split(" "),y.s),new B.c8p(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gU(w),0).toUpperCase()
return(J.p(C.b.gU(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c8p:function c8p(){},
acz:function acz(){this.a=null},
aYd:function aYd(){},
ps:function ps(d,e,f){this.e=d
this.a=e
this.b=f},
aTr:function aTr(d){this.a=d},
aTs:function aTs(d){this.a=d},
ccn(d){var x=new B.ad5(d)
x.aN0(d)
return x},
ad5:function ad5(d){this.d=d
this.c=null},
aTo:function aTo(d){this.a=d},
aTp:function aTp(d){this.a=d},
aTq:function aTq(d){this.a=d},
SU:function SU(){},
aTd:function aTd(){},
aTe:function aTe(){},
aTf:function aTf(d){this.a=d},
aTc:function aTc(d){this.a=d},
cFg(d,e){var x=y.N
x=new B.af7(d,e,A.y(x,y.E),A.y(x,y.z))
x.aNa(d,e)
return x},
af7:function af7(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aYf:function aYf(d){this.a=d},
aYg:function aYg(d){this.a=d},
aYh:function aYh(d){this.a=d},
aYi:function aYi(d){this.a=d},
aYj:function aYj(d){this.a=d},
aYk:function aYk(d){this.a=d},
aYl:function aYl(d){this.a=d},
aYm:function aYm(d){this.a=d},
aYe:function aYe(d){this.a=d},
aYn:function aYn(d){this.a=d},
cFj(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>"))
x=J.cu(x,new B.aYr(),y.W)
return A.F(x,!0,x.$ti.i("aC.E"))},
cFi(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aYq(w))
return w},
cFh(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aYp(w))
return w},
aYr:function aYr(){},
aYq:function aYq(d){this.a=d},
aYp:function aYp(d){this.a=d},
af9:function af9(d){this.a=d},
aYs:function aYs(){},
ccV:function ccV(d){this.a=d},
cS1(){return C.b.mA(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c8x())!==-1},
c8x:function c8x(){},
cmj(){var x=A.a([],y.d),w=$.cmk
$.cmk=w+1
return new B.V5(w,x,D.b5P,$.ab())},
V5:function V5(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aYy:function aYy(d){this.a=d},
aYu:function aYu(d){this.a=d},
aYv:function aYv(d){this.a=d},
aYw:function aYw(d){this.a=d},
aYx:function aYx(){},
ccW(d,e,f){return new B.V7(d,f,e,null)},
V7:function V7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V8:function V8(){this.c=this.a=null},
aYz:function aYz(){},
aYB:function aYB(d){this.a=d},
aYA:function aYA(d){this.a=d},
ckb(d,e,f,g){var x,w={}
w.a=d
x=new B.abd(g.i("abd<0>"))
x.aMH(e,f,w,g)
return x},
abd:function abd(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aMp:function aMp(d,e){this.a=d
this.b=e},
aMo:function aMo(d){this.a=d},
a06:function a06(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bl8:function bl8(){},
ahH:function ahH(d){this.b=this.a=$
this.$ti=d},
ahI:function ahI(){},
cb2(d,e){return B.cyO(d,e)},
cyO(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cb2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a12("ws")&&!d.a12("wss"))throw A.l(A.fq(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AF(r,A.i9(null,null,null,!1,y.D))
u=new A.aI($.aM,y.cF)
p=new A.bl(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.LO("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qc(r,"open",!1,y.C).gU(0).bk(0,new B.aDu(p,q),y.H)
t=y.C
s=y.H
new A.qc(r,"error",!1,t).gU(0).bk(0,new B.aDv(p,q),s)
A.hW(r,"message",new B.aDw(q),!1,y.m)
new A.qc(r,"close",!1,t).gU(0).bk(0,new B.aDx(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cb2,w)},
AF:function AF(d,e){this.a=d
this.b=e},
aDu:function aDu(d,e){this.a=d
this.b=e},
aDv:function aDv(d,e){this.a=d
this.b=e},
aDw:function aDw(d){this.a=d},
aDx:function aDx(d,e){this.a=d
this.b=e},
cdz(){return new B.LN("Connection Closed")},
vp:function vp(){},
Lh:function Lh(d){this.a=d},
GL:function GL(d){this.a=d},
H9:function H9(d,e){this.a=d
this.b=e},
LO:function LO(d){this.a=d},
LN:function LN(d){this.a=d},
cy7(d){var x=null,w=$.aM,v=new B.ahH(y.Z),u=y.X,t=A.i9(x,x,x,!0,u),s=A.i9(x,x,x,!0,u)
v.a=B.ckb(new A.d5(s,A.x(s).i("d5<1>")),new A.NN(t),!0,u)
v.b=B.ckb(new A.d5(t,A.x(t).i("d5<1>")),new A.NN(s),!1,u)
v=new B.azN(new A.bl(new A.aI(w,y.d4),y.w),v)
v.aMr(d)
return v},
azN:function azN(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azR:function azR(d){this.a=d},
azO:function azO(d){this.a=d},
azP:function azP(d){this.a=d},
azQ:function azQ(d,e){this.a=d
this.b=e},
azS:function azS(d){this.a=d},
aw5:function aw5(d,e){this.b=d
this.a=e},
ajf:function ajf(d){this.a=d},
cRx(d){switch(d){case"new":return D.b5C
case"checking":return D.b5D
case"connected":return D.b5F
case"completed":return D.b5E
case"failed":return D.QK
case"disconnected":return D.b5H
case"closed":return D.QL
case"count":return D.b5G}return D.QL},
cRy(d){switch(d){case"new":return D.QM
case"gathering":return D.b5I
case"complete":return D.b5J}return D.QM},
cU2(d){switch(d){case"stable":return D.b5K
case"have-local-offer":return D.b5L
case"have-local-pranswer":return D.b5N
case"have-remote-offer":return D.b5M
case"have-remote-pranswer":return D.b5O
case"closed":return D.QV}return D.QV},
cTt(d){switch(d){case"new":return D.QP
case"connecting":return D.QQ
case"connected":return D.QR
case"closed":return D.wb
case"disconnected":return D.QO
case"failed":return D.QN}return D.wb},
csP(d){if(d==null)return null
return $.cUs.h(0,d)},
yz:function yz(d,e){this.a=d
this.b=e},
V1:function V1(d,e){this.a=d
this.b=e},
yx:function yx(d,e){this.a=d
this.b=e},
oh:function oh(d,e){this.a=d
this.b=e},
afa:function afa(d,e){this.a=d
this.b=e},
yy:function yy(d,e){this.a=d
this.b=e},
aYc:function aYc(){},
SV:function SV(){},
J7:function J7(){},
aTb:function aTb(){},
K6:function K6(d,e,f){this.a=d
this.b=e
this.c=f},
V2:function V2(){},
ccU:function ccU(){},
af8:function af8(){},
K7:function K7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
K5:function K5(d){this.b=d},
aYo:function aYo(d){this.d=d},
V3:function V3(){},
aYt:function aYt(){},
DW:function DW(d,e){this.a=d
this.b=e},
Xa:function Xa(d,e,f){this.a=d
this.b=e
this.d=f},
V4:function V4(d,e){this.b=d
this.c=e},
V6:function V6(d,e,f){this.a=d
this.b=e
this.c=f},
cf3(){var x=0,w=A.k(y.H),v
var $async$cf3=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cf3,w)},
cbY(d){var x=0,w=A.k(y.y)
var $async$cbY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cbY,w)},
adq(d){var x=0,w=A.k(y.H),v
var $async$adq=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b8e("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$adq)
case 2:return A.i(null,w)}})
return A.j($async$adq,w)},
aVj(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aVj=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kF(y.f.a(A.G8(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Yp(0,u),$async$aVj)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aVj,w)},
b8e(d,e,f,g){return B.cIJ(d,e,f,g,f.i("0?"))},
cIJ(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b8e=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b8d(),$async$b8e)
case 3:v=D.Mh.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b8e,w)},
b8d(){var x=0,w=A.k(y.H),v,u
var $async$b8d=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.coa?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Mh.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b8d)
case 4:$.coa=!0
case 3:return A.i(null,w)}})
return A.j($async$b8d,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HL.prototype={
E(d,e){this.a.E(0,e)},
e1(d,e){this.a.e1(d,e)},
am(d){return this.a.am(0)},
$ieB:1}
B.WM.prototype={
i9(d){var x=A.cJ("subscription"),w=A.i9(new B.b3F(x),null,null,!0,this.$ti.y[1])
x.b=d.io(new B.b3G(this,w),w.gpt(w),w.gtA())
return new A.d5(w,A.x(w).i("d5<1>"))}}
B.aBf.prototype={}
B.KQ.prototype={}
B.a8W.prototype={}
B.wZ.prototype={
P(){return new B.a_n(A.ba(y.N),C.U)}}
B.a_n.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b2n(B.cmj(),B.cmj())
p.d!==$&&A.aP()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a8C(new A.dj(o,o,y.g),new A.dj(o,o,y.n))
p.e!==$&&A.aP()
p.e=v
x.ch=new B.bhu(p)
p.fy=!0
p.fx!==$&&A.aP()
p.fx=new B.acz()
u=w.x
if(u!=null){t=$.jw()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jw()
t=p.r
s=w.e
q=w.d
u.bsZ(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.X2()
return}if(x.f)p.Ul()
p.t1()},
Ul(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Ul=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u9("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Ul)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ul,w)},
m(){var x=this,w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
if(w!=null)w.Y(0)
w=x.fx
w===$&&A.e()
w.d5()
if(x.fy)w.hw()
w=$.jw()
if(!(w.r&&w.a===x.r&&!x.y)){B.c6x()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.O5()}x.a4()},
X2(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$X2=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.an()
s.w=o.goE()
o=$.jw()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q2(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).el(m)}B.cru(s.r)
u=4
s.a.toString
o=$.an()
x=7
return A.c(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$X2)
case 7:r=e
for(o=J.ae(r),m=s.f;o.t();){q=o.gH(o)
p=B.cd4(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mm(A.b("Appel termin\xe9"))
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
break}n.f=new B.bhi(s)
n.r=new B.bhj(s)
n.w=new B.bhk(s)
s.z=!0
if(o)s.l(new B.bhl())
s.dx=A.ib(C.ch,new B.bhm(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c9(n,A.x(n).i("c9<1>")).de(s.gatE())
o=o.w
s.fr=new A.c9(o,A.x(o).i("c9<1>")).de(new B.bhn())
s.cy=A.ib(C.e7,new B.bho(s))
s.y7()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$X2,w)},
aVW(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.di(C.e8,new B.bgV(this))},
t1(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t1=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$t1)
case 10:r=e
j=s.r=B.aBg(r).a
x=8
break
case 9:i=$.an()
x=11
return A.c(i.Fu(j.c),$async$t1)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jw()
i.bsH(j)
B.cru(s.r)
if(s.a.f)i.ZR()
q=B.aBg(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mm(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.an()
s.w=j.goE()
g="ice"
s.a.toString
j=$.an()
p=j.a_K()
o=s.Kr()
x=12
return A.c(p,$async$t1)
case 12:n=e
m=B.czP(n)
x=15
return A.c(o,$async$t1)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bgY(s))
x=16
return A.c(A.hv(C.nH,null,y.z),$async$t1)
case 16:if(s.c==null){x=1
break}s.mm(null)
x=1
break
case 14:s.aVW()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wN(A.V(["iceServers",m.a],y.N,y.z),!1),$async$t1)
case 17:j.f=new B.bgZ(s)
j.r=new B.bh_(s)
j.w=new B.bh0(s)
if(s.c==null){x=1
break}s.l(new B.bh1(s))
i.bzS()
s.dx=A.ib(C.ch,new B.bh2(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c9(i,A.x(i).i("c9<1>")).de(s.gatE())
i=j.w
s.fr=new A.c9(i,A.x(i).i("c9<1>")).de(new B.bh3())
s.a.toString
i=$.an()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.an()
j.Zl(C.c.pZ("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ib(C.e7,new B.bh4(s))
s.y7()
u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
if(s.c==null){x=1
break}A.qo().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aDB(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ca?k.a:s.b6m(g)
j.A(y.q).f.F(A.L(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.mm(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t1,w)},
b6m(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Kr(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Kr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a5C(),$async$Kr)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gn(!1),$async$Kr)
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
return A.j($async$Kr,w)},
a5C(){var x=0,w=A.k(y.y),v,u=this
var $async$a5C=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ayx(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5C,w)},
y7(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$y7=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.an()
x=7
return A.c(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$y7)
case 7:r=e
for(p=J.ae(r);p.t();){q=p.gH(p)
s.atF(B.cd4(q))}u=2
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
return A.j($async$y7,w)},
atF(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Lq(d)
break
case"reponse":if(!t.a.f)return
v=B.cso(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Yo(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.bhq(t),y.a).hm(new B.bhr(t))
break
case"candidat_ice":u=B.cPC(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Yg(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.J5()
break
case"refuse":t.mm(A.b("Appel refus\xe9"))
break
case"annule":t.mm(A.b("Appel annul\xe9"))
break
case"termine":t.mm(A.b("Appel termin\xe9"))
break}},
J5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$J5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qI(),$async$J5)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bgU(s))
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
return A.c(q.EW(),$async$J5)
case 14:r=e
if(s.c!=null&&!s.y)s.UD("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J5,w)},
Lq(d){return this.beQ(d)},
beQ(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Lq=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cso(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qI(),$async$Lq)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bhe(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bhf(s))
$.jw().azR("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.EX(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Lq)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Wy()
s.UD("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Lq,w)},
Wy(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Wy=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.d5()
u.l(new B.bhb(u,!1))
t=$.jw()
t.bC3()
s=u.Q
t.aeb(u.as,s)
B.cf3()
case 1:return A.i(v,w)}})
return A.j($async$Wy,w)},
xZ(d,e,f){return this.aXJ(d,e,f)},
UD(d,e){return this.xZ(d,e,!0)},
aXJ(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xZ=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.an()
x=6
return A.c(s.axL(t.r,e,d),$async$xZ)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xZ,w)},
Lf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Lf=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.d5()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.an()
x=9
return A.c(q.Oy(r,"termine"),$async$Lf)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c6x()
$.jw().R0()
r=s.c
if(r!=null)A.N(r,!1).bO()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Lf,w)},
are(){var x=this
if(!x.x||x.y)return
$.jw().bDL()
x.l(new B.bhc(x))
$.aV.aX$.push(new B.bhd(x))},
mm(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.d5()
x=v.r
if(x.length!==0){v.a.toString
w=$.an()
w.Oy(x,"termine").hm(new B.bhp())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.L(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.c6x()
$.jw().R0()
x=v.c
if(x!=null)A.N(x,!1).bO()},
Ti(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ti=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a4A(u),$async$Ti)
case 2:if(v.c!=null)v.l(new B.bgQ(v,u))
$.jw().aeb(v.as,u)
return A.i(null,w)}})
return A.j($async$Ti,w)},
Th(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Th=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Tc(!v.as),$async$Th)
case 2:u=$.jw()
t=v.Q
u.aeb(v.as,t)
return A.i(null,w)}})
return A.j($async$Th,w)},
Tc(d){return this.aP9(d)},
aP9(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Tc=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.HE(d),$async$Tc)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.qo().$1("Appel : haut-parleur impossible : "+A.aDB(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bgN(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Tc,w)},
BV(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Eg(),$async$BV)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Sd(!0),$async$BV)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bgO(u))
$.jw().azQ(!0)
u.UD("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Sd(q),$async$BV)
case 7:if(u.c!=null)u.l(new B.bgP(u,q))
$.jw().azQ(q)
case 1:return A.i(v,w)}})
return A.j($async$BV,w)},
Iu(){var x=0,w=A.k(y.H),v=this,u
var $async$Iu=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Yx(),$async$Iu)
case 2:return A.i(null,w)}})
return A.j($async$Iu,w)},
asO(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jw()
if(w.x){u=A.b(v)
x=C.d.ao(w.cx.a,1e6)
return u+" "+(C.c.bf(C.d.k(C.d.ao(x,60)),2,"0")+":"+C.c.bf(C.d.k(C.d.a7(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Tj(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Tj=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Eg(),$async$Tj)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bgT(u))
$.jw().azR("video")
u.UD("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Tj,w)},
I8(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$I8=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.SA(),$async$I8)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bX(s)?A.b("Statistiques indisponibles pour cet appel."):B.crE(s)
t=u.c
t.toString
x=4
return A.c(A.bm(null,null,!0,null,new B.bgM(r),t,null,!0,y.H),$async$I8)
case 4:case 1:return A.i(v,w)}})
return A.j($async$I8,w)},
Ix(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ix=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.En(),$async$Ix)
case 5:if(u.c!=null)u.l(new B.bgR())
x=1
break
case 4:x=6
return A.c(t.Aw(),$async$Ix)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bgS())
case 1:return A.i(v,w)}})
return A.j($async$Ix,w)},
b9l(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.auL,u,u,new B.bh6(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.es,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aS(x?D.arU:D.arP,C.h,u,u)
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bh7(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.es,u,u,u),u,u))}if(v.x){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.auI,u,u,new B.bh8(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.es,u,u,u),u,u))
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.aur,u,u,new B.bh9(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.es,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e5(D.rw,new B.bha(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q2(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eg(p,B.ccW(o.e,!1,D.QW),C.r,!1,p,q.gajy(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bx(A.D(A.a([new B.Nh(x,v,u,56,p),C.T,B.cqp(x,22),C.u,A.d(q.asO(),p,p,p,p,p,D.xy,p,p,p)],y.p),C.n,C.f,C.K),p,p)}x=A.a([A.UO(0,x)],y.p)
if(q.ch)x.push(A.hf(p,A.k5(A.S(12),B.ccW(o.d,!0,D.QW),C.aR),160,p,p,16,16,110))
if(q.ch)x.push(A.hf(p,new A.al(36,36,A.aH(!1,D.auK,C.m,p,C.p,p,p,p,p,q.gajy(),p,A.cl(C.aff,p,p,p,p,C.Q,C.cP,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hf(p,new B.Z9(q.gard(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hf(24,B.cov(q.ay,!0,v,o,q.gajC(),q.gajx(),q.gajz(),q.gajA(),q.gapV(),q.gaqR(),!0),p,p,0,0,p,p))
x=A.ey(C.by,x,C.i,C.bj,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hf(p,A.o8(B.ccW(o.e,!1,D.wd),0),1,p,0,p,0,1))
if(q.x)v.push(A.hf(p,new B.Z9(q.gard(),p),p,p,16,p,16,p))
o=B.cqp(q.a.e,24)
u=A.d(q.asO(),p,p,p,p,p,D.xy,C.ac,p,p)
t=q.a
s=t.e
t=t.r
t=A.a7(A.bx(new B.Nh(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.D(A.a([C.T,o,C.u,new A.K(C.nR,u,p),t,B.cov(q.ay,!1,r,s,q.gajC(),q.gajx(),q.gajz(),q.gajA(),q.gapV(),q.gaqR(),q.x),C.T],x),C.n,C.f,C.k))
v=A.ey(C.by,v,C.i,C.bj,p)
o=v}return A.aeu(w,A.dz(p,C.l,A.fc(!0,o,C.Q,!0),p,p,p),new B.bhs(q),y.K)}}
B.alG.prototype={
v(d){var x,w,v=this,u=null,t=A.S(28),s=A.a7(new B.zA(C.tY,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.arV:D.arW,q=A.b("Appel vid\xe9o")
r=A.a7(new B.zA(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.arI:D.arH
w=y.p
q=A.a_(A.a([s,r,A.a7(new B.zA(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.k,u,u)
x=A.b("Plus")
return A.Z(u,A.D(A.a([q,C.T,A.a_(A.a([A.a7(new B.zA(C.Da,!1,x,v.r?v.Q:u,u,u),1),A.a7(new B.zA(D.D6,!1,A.b("Terminer"),v.as,C.dw,u),1),D.aoy],w),C.n,C.f,C.k,u,u)],w),C.n,C.f,C.K),C.m,u,u,new A.ac(D.rw,u,u,t,u,u,C.y),u,u,u,C.Ch,D.aiQ,u,u,u)}}
B.Z9.prototype={
v(d){var x=null
return A.D(A.a([new A.al(48,48,A.aH(!1,D.auq,C.m,x,C.p,x,x,x,x,this.c,x,A.cl(C.l1,x,x,x,x,C.Q,C.cP,x,x)),x),C.a5,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.UH,x,x,x)],y.p),C.n,C.f,C.K)}}
B.zA.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.l1
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cl(s,t,t,t,t,C.Q,C.cP,t,t)
return A.o8(A.D(A.a([new A.al(72,72,A.aH(!1,A.aS(u.c,x,t,30),C.m,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bdS,C.ac,t,t)],y.p),C.n,C.f,C.K),w)}}
B.Nh.prototype={
P(){return new B.aqL(null,null)}}
B.aqL.prototype={
W(){var x,w=this
w.a_()
x=A.cj(null,A.cH(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.QI(0,!0)
w.d!==$&&A.aP()
w.d=x},
aW(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cH(0,0,x?1100:2400,0)
w.QI(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aLB()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kO(v,x,v,v,t):A.kO(C.q,v,A.d(B.crT(u.c),v,v,v,v,v,A.G(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.al(r,r,A.hJ(q,new B.bUs(w,s),u),v)}}
B.a5N.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.R(0,x.geD())
x.b7$=null
x.a4()},
bL(){this.cp()
this.cg()
this.eE()}}
B.b2n.prototype={
Gn(d){return this.bBL(!1)},
bBL(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gn=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iF(0),$async$Gn)
case 3:$.az9()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SU().B4(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gn)
case 4:q=f
u.b=q
t.sBi(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gn,w)},
wN(d,e){return this.bCB(d,!1)},
bCB(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wN=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iF(0),$async$wN)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gn(!1),$async$wN)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.az9().ac6(d,A.y(y.N,y.z)),$async$wN)
case 6:t=v.a=g
s=u.Hr(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Yd(0,p,u),$async$wN)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.Dk(),$async$wN)
case 11:t.e=new B.b2p(v)
t.Q=new B.b2q(v)
t.d=new B.b2r(v)
return A.i(null,w)}})
return A.j($async$wN,w)},
aVJ(d){var x,w,v,u=this
u.c=d
x=d.q2(0)
w=x.length!==0?C.b.gU(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBi(0,d)
u.In()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBi(0,d)
v=u.r
if(v!=null)v.$0()}}},
In(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$In=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.RH(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aVj(n,s),$async$In)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.qo().$1("Appel : volume distant impossible : "+A.aDB(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$In,w)},
Dk(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dk=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cFj(o)
m=B.cFi(o)
B.cFh(o)
r=new B.aYo(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.HI(r),$async$Dk)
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
return A.j($async$Dk,w)},
EW(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Zx(0),$async$EW)
case 3:t=e
x=4
return A.c(s.HG(0,t),$async$EW)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EW,w)},
EX(d){return this.brU(d)},
brU(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EX=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HJ(0,new B.DW(d.h(0,"sdp"),d.h(0,"type"))),$async$EX)
case 3:x=4
return A.c(s.Zu(0),$async$EX)
case 4:t=f
x=5
return A.c(s.HG(0,t),$async$EX)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EX,w)},
Yo(d){return this.bnz(d)},
bnz(d){var x=0,w=A.k(y.H),v=this,u
var $async$Yo=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HJ(0,new B.DW(d.h(0,"sdp"),d.h(0,"type"))),$async$Yo)
case 2:return A.i(null,w)}})
return A.j($async$Yo,w)},
Yg(d){return this.bnf(d)},
bnf(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Yg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Y7(new B.K6(A.ag(d.h(0,"candidate")),A.ag(d.h(0,"sdpMid")),A.ea(d.h(0,"sdpMLineIndex")))),$async$Yg)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yg,w)},
a4A(d){return this.aFv(d)},
aFv(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4A=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.RH(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slD(0,t)
return A.i(null,w)}})
return A.j($async$a4A,w)},
HE(d){return this.aFk(d)},
aFk(d){var x=0,w=A.k(y.H),v=this
var $async$HE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.adq(d),$async$HE)
case 2:v.CW=d
x=3
return A.c(v.In(),$async$HE)
case 3:return A.i(null,w)}})
return A.j($async$HE,w)},
Sd(d){return this.aFc(d)},
aFc(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Sd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q2(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slD(0,d)
return A.i(null,w)}})
return A.j($async$Sd,w)},
Yx(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q2(0)
if(s==null)s=D.Go
if(s.length===0){x=1
break}x=3
return A.c(B.cbY(C.b.gU(s)),$async$Yx)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yx,w)},
qI(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qI=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q2(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.az9()
m=y.N
l=y.S
x=7
return A.c(new B.SU().B4(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qI)
case 7:r=a2
q=J.chl(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f5(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cV(m,y.H),$async$qI)
case 8:s.d.sBi(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cxi(e,p,m),$async$qI)
case 9:o=a2
s.as=o
x=10
return A.c(s.Dk(),$async$qI)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.chk(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6X(n)
if(!i.b(g)){f=new A.aI($.aM,j)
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
case 17:case 12:m.length===l||(0,A.I)(m),++h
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
Eg(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Eg=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qI(),$async$Eg)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.EW(),$async$Eg)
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
return A.j($async$Eg,w)},
Aw(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Aw=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cf()===C.b0){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.az9()
x=7
return A.c(new B.SU().Hf(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Aw)
case 7:q=a3
p=J.chl(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f5(p)
l=s.b
k=l==null?null:l.q2(0)
n=k==null?D.Go:k
s.ax=J.av(n)!==0?J.f5(n):null
x=8
return A.c(r.a2X(o),$async$Aw)
case 8:s.at=q
s.ay=!0
s.d.sBi(0,q)
x=9
return A.c(s.Dk(),$async$Aw)
case 9:o.c=new B.b2o(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.chk(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6X(m)
if(!g.b(e)){d=new A.aI($.aM,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Aw)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.I)(l),++f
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
return A.j($async$Aw,w)},
En(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$En=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2X(q),$async$En)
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
o=o==null?null:o.Hr(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6X(p)
if(!k.b(i)){h=new A.aI($.aM,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$En)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.I)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBi(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$En,w)},
SA(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$SA=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aU
x=1
break}u=4
x=7
return A.c(J.cxH(o),$async$SA)
case 7:r=e
q=B.cTK(r,s.Q)
s.Q=q
A.qo().$1("Appel : statistiques : "+B.crE(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aU
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$SA,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hr(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6X(r)
if(!m.b(k)){j=new A.aI($.aM,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hw)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.I)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.adq(!1),$async$hw)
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
return A.c(y.x.b(p)?p:A.cV(p,y.H),$async$hw)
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
p=p==null?null:p.Hr(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6X(q)
if(!m.b(k)){j=new A.aI($.aM,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hw)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.I)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$hw)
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
return A.c(s.e.m(),$async$hw)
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
return A.j($async$hw,w)}}
B.a8C.prototype={
gbpW(){return this.b!=null&&!this.e},
Zl(d,e){return this.bpX(d,e)},
bpX(d,e){var x=0,w=A.k(y.H),v=this
var $async$Zl=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Il(),$async$Zl)
case 2:return A.i(null,w)}})
return A.j($async$Zl,w)},
Il(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Il=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cy7(B.cb2(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Il)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkH().a.E(0,C.ad.f7(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d5(o,A.x(o).i("d5<1>")).bq(s.gbdW(),!0,s.gbc_(),new B.aEA(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8R()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Il,w)},
bdX(d){var x,w,v,u
try{x=C.ad.d6(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cd4(w))}catch(u){}},
a8R(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aJf[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.di(A.cH(0,0,0,x),new B.aEB(w))},
O5(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$O5=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$O5)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkH().am(0)
x=7
return A.c(y._.b(s)?s:A.cV(s,y.z),$async$O5)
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
return A.j($async$O5,w)}}
B.acz.prototype={
u9(d){return this.byY(d)},
byY(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u9=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.P8():r).aR(0),$async$u9)
case 6:r=t.a
r.toString
x=7
return A.c(r.xj(A.wo(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u9)
case 7:x=8
return A.c(t.a.jx(C.LW),$async$u9)
case 8:x=9
return A.c(t.a.iS(1),$async$u9)
case 9:x=10
return A.c(t.a.ei(0),$async$u9)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.qo().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$u9,w)},
d5(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d5=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$d5)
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
return A.j($async$d5,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cV(s,y.H),$async$hw)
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
return A.j($async$hw,w)}}
B.aYd.prototype={
ac6(d,e){return this.bru(d,e)},
bru(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$ac6=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hQ(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c6(t)))
t=J.m(s)
v=B.cFg(C.dd.gnp().br(new A.fr(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ac6,w)}}
B.ps.prototype={
RH(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
J.fR(w,new B.aTr(x))
return x},
q2(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
J.fR(w,new B.aTs(x))
return x},
Hr(d){var x=A.F(this.RH(0),!0,y.G)
C.b.u(x,this.q2(0))
return x}}
B.ad5.prototype={
aN0(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aTo(x)))
w.addEventListener("mute",A.c4(new B.aTp(x)))
w.addEventListener("unmute",A.c4(new B.aTq(x)))},
slD(d,e){this.d.enabled=e},
Yp(d,e){return this.bnC(0,e)},
bnC(d,e){var x=0,w=A.k(y.H),v=this
var $async$Yp=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dE(v.d.applyConstraints(y.m.a(A.c6(e))),y.X),$async$Yp)
case 2:return A.i(null,w)}})
return A.j($async$Yp,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.SU.prototype={
B4(d,e){return this.aEn(0,e)},
aEn(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B4=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cS1())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.h8(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aTd())
e.cc(0,"audio",new B.aTe())}catch(a0){A.qn("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f8(e.h(0,"audio"),i,i).aj(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fR(s,new B.aTf(r))
J.h8(e.h(0,"audio"),"optional")
J.nq(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bv(a0)
A.qn("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c6(e)
x=10
return A.c(A.dE(o.getUserMedia(h.a(n)),h),$async$B4)
case 10:m=a2
i=m
h=i.id
v=new B.ps(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dE(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B4)
case 11:l=a2
h=l
g=h.id
v=new B.ps(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B4,w)},
Hf(d){return this.aDK(d)},
aDK(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hf=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c6(d)
n=y.m
x=10
return A.c(A.dE(s.getDisplayMedia(n.a(r)),n),$async$Hf)
case 10:q=f
n=q
m=n.id
v=new B.ps(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c6(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dE(n.getUserMedia({video:m,audio:l}),y.m),$async$Hf)
case 11:p=f
l=p
m=l.id
v=new B.ps(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a8(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hf,w)}}
B.af7.prototype={
aNa(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aYf(x)))
w.addEventListener("icecandidate",A.c4(new B.aYg(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aYh(x)))
w.onicegatheringstatechange=A.c4(new B.aYi(x))
w.addEventListener("signalingstatechange",A.c4(new B.aYj(x)))
if(!$.cfS())w.addEventListener("connectionstatechange",A.c4(new B.aYk(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aYl(x)))
w.addEventListener("track",A.c4(new B.aYm(x)))},
Zx(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zx=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dE(s.createOffer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zx)
case 3:t=f
v=new B.DW(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zx,w)},
Zu(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dE(s.createAnswer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zu)
case 3:t=f
v=new B.DW(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zu,w)},
HG(d,e){return this.aFp(0,e)},
aFp(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HG=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dE(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HG)
case 2:return A.i(null,w)}})
return A.j($async$HG,w)},
HJ(d,e){return this.aFF(0,e)},
aFF(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HJ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dE(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HJ)
case 2:return A.i(null,w)}})
return A.j($async$HJ,w)},
Y7(d){return this.bmO(d)},
bmO(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Y7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dE(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Y7)
case 2:return A.i(null,w)}})
return A.j($async$Y7,w)},
RU(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$RU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dE(r.getStats(),y.m),$async$RU)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a6a(new B.aYn(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$RU,w)},
am(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$am=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$am,w)},
Yd(d,e,f){return this.bna(0,e,f)},
bna(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Yd=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.af9(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Yd,w)}}
B.af9.prototype={
a2X(d){return this.bEe(d)},
bEe(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2X=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2X,w)},
HI(d){return this.aFx(d)},
aFx(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HI=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("ad<1,au<o,@>>")
n=A.c6(A.F(new A.ad(o,new B.aYs(),n),!0,n.i("aC.E")))
o=n==null?A.c6([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dE(p.setParameters(r),y.X),$async$HI)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$HI)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a8(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HI,w)}}
B.ccV.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.V5.prototype={
saA3(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FJ()
if(x!=null)x.style.objectFit=e},
atM(){var x=this,w=x.FJ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.awK(u,x.z!=null,0,t))},
sBi(d,e){var x,w,v,u,t=this
if(e==null){x=t.FJ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q2(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.RH(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aXE()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FJ()
if(u!=null){u.srcObject=t.x
x=t.FJ()
x.toString
t.ajg(x)}t.sn(0,t.a.bqs(t.z!=null))},
aXE(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FJ(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].Y(0)
q=u.FJ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eU()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iF(d){var x=0,w=A.k(y.H),v=this
var $async$iF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Ow()
$.tl().wS("RTCVideoRenderer-"+v.Q,new B.aYy(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
ajg(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.V7.prototype={
P(){return new B.V8()}}
B.V8.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb82())
x=v.a
w=x.c
w.as=x.e
w.saA3(0,x.d===D.wd?"contain":"cover")},
b83(){if(this.c!=null)this.l(new B.aYz())},
m(){if(this.c!=null)this.a4()},
aW(d){var x,w
this.ba(d)
A.di(A.cH(0,0,10,0),new B.aYB(this))
x=this.a
w=x.c
w.saA3(0,x.d===D.wd?"contain":"cover")},
v(d){return new A.jj(new B.aYA(this),null)}}
B.abd.prototype={
aMH(d,e,f,g){var x=this,w=$.aM
x.a!==$&&A.aP()
x.a=new B.a06(d,x,new A.bl(new A.aI(w,y.c),y.u),e)
if(f.a.gj0())f.a=new B.WM(g.i("@<0>").aT(g).i("WM<1,2>")).i9(f.a)
w=A.i9(null,new B.aMp(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
apK(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a06.prototype={
E(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e1(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.b_v(d,e)},
hk(d){return this.e1(d,null)},
b_v(d,e){var x=this
if(x.w){x.a.a.e1(d,e)
return}x.c.kj(d,e)
x.apL()
x.b.apK()
x.a.a.am(0).hm(new B.bl8())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.apK()
x.c.d9(0,x.a.a.am(0))}return x.c.a},
apL(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dr(0)
return},
$ieB:1}
B.ahH.prototype={}
B.ahI.prototype={}
B.AF.prototype={
akC(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H9(d,e))
x.am(0)},
ah1(d){var x
if((this.b.b&4)!==0)throw A.l(B.cdz())
x=A.c6(d)
x.toString
this.a.send(x)},
zm(d,e,f){return this.bpB(0,e,f)},
bpB(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zm=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.cdz())
u.am(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zm,w)},
$icdy:1}
B.vp.prototype={}
B.Lh.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.Lh&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.GL.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.GL&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.ho(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.H9.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.H9&&e.a===this.a&&e.b===this.b},
gG(d){return A.ho([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.LO.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.LN.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.azN.prototype={
gkH(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aN()
v=w.w=new B.aw5(w,x)}return v},
aMr(d){d.iM(0,new B.azR(this),new B.azS(this),y.a)}}
B.aw5.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aHF(0)}}
B.ajf.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.yz.prototype={
K(){return"RTCSignalingState."+this.b}}
B.V1.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yx.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oh.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.afa.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yy.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aYc.prototype={}
B.SV.prototype={}
B.J7.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aTb.prototype={}
B.K6.prototype={}
B.V2.prototype={}
B.ccU.prototype={}
B.af8.prototype={}
B.K7.prototype={}
B.K5.prototype={}
B.aYo.prototype={}
B.V3.prototype={}
B.aYt.prototype={}
B.DW.prototype={}
B.Xa.prototype={}
B.V4.prototype={}
B.V6.prototype={
awK(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.V6(x,w,v)},
bqs(d){return this.awK(null,d,null,null)},
k(d){var x=this
return A.ah(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KQ)","bP(K6)","bP(V4)","bP(oh)","~(@)","ps(@)","K5(aE)","au<o,@>(K7)","bP(cdy)","~(vp)"])
B.b3F.prototype={
$0(){return J.cxl(this.a.bg())},
$S:1}
B.b3G.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bv(v)
this.b.e1(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c7h.prototype={
$1(d){var x,w,v,u=$.an().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ad.f7(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c7g.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aBh.prototype={
$1(d){if(d==null)return null
return A.bY(J.m(d))},
$S:130}
B.bhu.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bht())},
$S:0}
B.bht.prototype={
$0(){},
$S:0}
B.bhi.prototype={
$1(d){this.a.xZ("candidat_ice",d,!1)},
$S:154}
B.bhj.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bhh(x))},
$S:0}
B.bhh.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bhk.prototype={
$0(){this.a.mm(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bhl.prototype={
$0(){},
$S:0}
B.bhm.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bhg(x,w))},
$S:34}
B.bhg.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).el(this.b)},
$S:0}
B.bhn.prototype={
$1(d){},
$S:192}
B.bho.prototype={
$1(d){this.a.y7()},
$S:34}
B.bgV.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xZ("annule",C.aU,!1)
x.mm(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgY.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgZ.prototype={
$1(d){this.a.xZ("candidat_ice",d,!1)},
$S:154}
B.bh_.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgX(x))},
$S:0}
B.bgX.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bh0.prototype={
$0(){this.a.mm(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bh1.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bh2.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bgW(x,w))},
$S:34}
B.bgW.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).el(this.b)},
$S:0}
B.bh3.prototype={
$1(d){},
$S:192}
B.bh4.prototype={
$1(d){this.a.y7()},
$S:34}
B.bhq.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Wy()},
$S:38}
B.bhr.prototype={
$1(d){this.a.mm(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bgU.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bhe.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bhf.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bhb.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.bhc.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bhd.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bO()},
$S:7}
B.bhp.prototype={
$1(d){return A.y(y.N,y.z)},
$S:185}
B.bgQ.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bgN.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bgO.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bgP.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bgT.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bgM.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.es,x,x,x),v=this.a,u=A.dm(A.d(v,x,x,x,x,x,C.es,x,x,x),x,C.r,x,x,x,C.D)
return A.bt(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bgK(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bgL(v,d),x,x)],y.p),D.rw,u,x,w)},
$S:5}
B.bgK.prototype={
$0(){return A.N(this.a,!1).bO()},
$S:0}
B.bgL.prototype={
$0(){var x,w,v=null
A.wK(new A.qF(this.a))
x=this.b
A.N(x,!1).bO()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.L(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bgR.prototype={
$0(){},
$S:0}
B.bgS.prototype={
$0(){},
$S:0}
B.bh6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bO()
x.Iu()},
$S:0}
B.bh7.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bO()
x.Ix()},
$S:0}
B.bh8.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bO()
x.I8()},
$S:0}
B.bh9.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).PK().bk(0,new B.bh5(x),y.H)},
$S:0}
B.bh5.prototype={
$1(d){return this.a.are()},
$S:10}
B.bha.prototype={
$1(d){return A.fc(!0,A.D(this.a,C.n,C.f,C.K),C.Q,!0)},
$S:86}
B.bhs.prototype={
$2(d,e){if(!d)this.a.Lf()},
$S:237}
B.bUs.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cnH(A.Z(u,u,C.m,u,u,new A.ac(u,u,A.bK(C.q.b_(t*(1-s)),C.z,3),u,u,u,C.aQ),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.Z(u,u,C.m,u,u,new A.ac(u,u,A.bK(C.q,C.z,2),u,u,u,C.aQ),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.a0,A.a([s,w,e],y.p),C.i,C.bj,u)},
$S:1170}
B.c7K.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1171}
B.b2p.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b2q.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gU(x):null
if(w!=null)this.a.aVJ(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b2r.prototype={
$1(d){var x
if(d===D.QK){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b2o.prototype={
$0(){var x=this.a
if(x.ay){x.En()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aEA.prototype={
$1(d){return this.a.a8R()},
$S:23}
B.aEB.prototype={
$0(){var x=this.a
if(!x.e)x.Il()},
$S:0}
B.c8p.prototype={
$1(d){return d.length!==0},
$S:8}
B.aTr.prototype={
$1(d){return this.a.push(B.ccn(d))},
$S:23}
B.aTs.prototype={
$1(d){return this.a.push(B.ccn(d))},
$S:23}
B.aTo.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aTp.prototype={
$1(d){},
$S:25}
B.aTq.prototype={
$1(d){},
$S:25}
B.aTd.prototype={
$0(){return!1},
$S:36}
B.aTe.prototype={
$0(){return!1},
$S:36}
B.aTf.prototype={
$1(d){J.fR(d,new B.aTc(this.a))},
$S:154}
B.aTc.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aYf.prototype={
$1(d){},
$S:25}
B.aYg.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.K6(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aYh.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cRx(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cfS())switch(w.cx.a){case 0:w.cy=D.QP
break
case 1:w.cy=D.QQ
break
case 3:w.cy=D.QR
break
case 5:w.cy=D.QN
break
case 6:w.cy=D.QO
break
case 7:w.cy=D.wb
break
default:break}},
$S:33}
B.aYi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cRy(w.iceGatheringState)},
$S:33}
B.aYj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cU2(w.signalingState)},
$S:33}
B.aYk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cTt(w.connectionState)},
$S:33}
B.aYl.prototype={
$1(d){},
$S:33}
B.aYm.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ccn(d.track)
w=d.streams
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
v=J.cu(w,new B.aYe(v),y.h)
u.$1(new B.V4(A.F(v,!0,v.$ti.i("aC.E")),x))}},
$S:25}
B.aYe.prototype={
$1(d){return new B.ps(d,d.id,this.a.as)},
$S:z+7}
B.aYn.prototype={
$2(d,e){var x,w,v=y.M.a(A.G8(d)),u=A.y(y.N,y.z)
for(x=v.gdA(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Xa(d.id,d.type,u))},
$S:1172}
B.aYr.prototype={
$1(d){var x,w="id",v=y.f.a(A.G8(d)),u=J.dp(v)
if(u.aj(v,w))u.j(v,w,C.e.C(A.ii(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.K5(x)},
$S:z+8}
B.aYq.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.G8(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bs(j)
x=d.maxFramerate
x=x==null?o:A.bs(x)
w=d.minBitrate
w=w==null?o:A.bs(w)
v=d.numTemporalLayers
v=v==null?o:A.bs(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bs(t)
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
k=B.csP(p.h(0,"priority"))
l=k==null?D.wc:k
this.a.push(new B.K7(q,r,s,u,t,v,w,x,j,l,B.csP(p.h(0,"networkPriority"))))},
$S:23}
B.aYp.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bs(v)
u=d.parameters
u=u==null?s:A.G8(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.af8())},
$S:23}
B.aYs.prototype={
$1(d){var x,w,v=A.y(y.N,y.z)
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
x=$.cx_()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c8x.prototype={
$1(d){return J.il(self.window.navigator.userAgent,A.bW(d,!1,!1))},
$S:8}
B.aYy.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ajg(t)
v=y.bU.c
w.push(A.hW(t,"canplay",new B.aYu(x),!1,v))
w.push(A.hW(t,"resize",new B.aYv(x),!1,v))
w.push(A.hW(t,"error",new B.aYw(t),!1,v))
w.push(A.hW(t,"ended",new B.aYx(),!1,v))
return t},
$S:158}
B.aYu.prototype={
$1(d){this.a.atM()},
$S:23}
B.aYv.prototype={
$1(d){this.a.atM()},
$S:23}
B.aYw.prototype={
$1(d){var x,w,v=this.a.error
A.qn("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.M_.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ob(x,C.LZ.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aYx.prototype={
$1(d){},
$S:23}
B.aYz.prototype={
$0(){},
$S:0}
B.aYB.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aYA.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aNg("RTCVideoRenderer-"+w.Q)
else w=A.Z(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bx(A.Z(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1173}
B.aMp.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.io(w.glx(w),new B.aMo(v),w.gtA())},
$S:0}
B.aMo.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.apL()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bl8.prototype={
$1(d){},
$S:24}
B.aDu.prototype={
$1(d){this.a.d9(0,this.b)},
$S:25}
B.aDv.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LO("Failed to connect WebSocket"))
else this.b.akC(1006,"error")},
$S:25}
B.aDw.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.Lh(A.bF(x))
else if(typeof x==="object"&&A.ckL(y.m.a(x),"ArrayBuffer"))w.b=new B.GL(A.Jh(y.R.a(x),0,null))
else throw A.l(A.ar("unexpected message type: "+J.aL(x).k(0)))
v.E(0,w.bg())},
$S:22}
B.aDx.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.akC(d.code,d.reason)},
$S:25}
B.azR.prototype={
$1(d){var x=d.b,w=this.a
new A.d5(x,A.x(x).i("d5<1>")).de(new B.azO(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d5(x,A.x(x).i("d5<1>")).bzj(new B.azP(d),new B.azQ(w,d))
w.f.dr(0)},
$S:z+10}
B.azO.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Lh
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.GL
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.H9){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.azP.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ao(B.cdz())
s=A.c6(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ah1(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ah1(new Uint8Array(A.bA(u)))
break $label1$1}t=A.b3("Cannot send "+J.aL(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a8(r) instanceof B.LN))throw r}},
$S:18}
B.azQ.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zm(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.LN))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azS.prototype={
$1(d){var x,w=d instanceof A.XW?d:new B.ajf(J.m(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:33};(function aliases(){var x=B.HL.prototype
x.aHF=x.am
x=B.a5N.prototype
x.aLB=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_n.prototype,"gatE","atF",2)
w(v,"gaqR","Lf",0)
w(v,"gard","are",1)
w(v,"gajA","Ti",0)
w(v,"gajz","Th",0)
w(v,"gajx","BV",0)
w(v,"gajy","Iu",0)
w(v,"gajC","Tj",0)
w(v,"gapV","b9l",1)
x(v=B.a8C.prototype,"gbdW","bdX",6)
w(v,"gbc_","a8R",1)
w(B.V5.prototype,"ge7","m",0)
w(B.V8.prototype,"gb82","b83",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.aa,[B.HL,B.aBf,B.KQ,B.a8W,B.b2n,B.a8C,B.acz,B.aYc,B.SV,B.J7,B.aTb,B.V2,B.V3,B.aYt,B.ahI,B.a06,B.ahH,B.AF,B.vp,B.LO,B.ajf,B.K6,B.ccU,B.af8,B.K7,B.K5,B.aYo,B.DW,B.Xa,B.V4,B.V6])
v(B.WM,A.h3)
w(A.AR,[B.b3F,B.c7g,B.bhu,B.bht,B.bhj,B.bhh,B.bhk,B.bhl,B.bhg,B.bgV,B.bgY,B.bh_,B.bgX,B.bh0,B.bh1,B.bgW,B.bgU,B.bhe,B.bhf,B.bhb,B.bhc,B.bgQ,B.bgN,B.bgO,B.bgP,B.bgT,B.bgK,B.bgL,B.bgR,B.bgS,B.bh6,B.bh7,B.bh8,B.bh9,B.b2o,B.aEB,B.aTd,B.aTe,B.aYz,B.aYB,B.aMp,B.aMo,B.azQ])
w(A.qG,[B.b3G,B.c7h,B.aBh,B.bhi,B.bhm,B.bhn,B.bho,B.bgZ,B.bh2,B.bh3,B.bh4,B.bhq,B.bhr,B.bhd,B.bhp,B.bgM,B.bh5,B.bha,B.c7K,B.b2p,B.b2q,B.b2r,B.aEA,B.c8p,B.aTr,B.aTs,B.aTo,B.aTp,B.aTq,B.aTf,B.aYf,B.aYg,B.aYh,B.aYi,B.aYj,B.aYk,B.aYl,B.aYm,B.aYe,B.aYr,B.aYq,B.aYp,B.aYs,B.c8x,B.aYy,B.aYu,B.aYv,B.aYw,B.aYx,B.bl8,B.aDu,B.aDv,B.aDw,B.aDx,B.azR,B.azO,B.azP,B.azS])
w(A.X,[B.wZ,B.Nh,B.V7])
w(A.a2,[B.a_n,B.a5N,B.V8])
w(A.PZ,[B.bhs,B.bUs,B.aTc,B.aYn,B.aYA])
w(A.Y,[B.alG,B.Z9,B.zA])
v(B.aqL,B.a5N)
v(B.aYd,B.aYc)
v(B.ps,B.SV)
v(B.ad5,B.J7)
v(B.SU,B.aTb)
v(B.af7,B.V2)
v(B.af9,B.V3)
v(B.ccV,B.aYt)
v(B.V5,A.dH)
w(B.ahI,[B.abd,B.azN])
w(B.vp,[B.Lh,B.GL,B.H9])
v(B.LN,B.LO)
v(B.aw5,B.HL)
w(A.ann,[B.yz,B.V1,B.yx,B.oh,B.afa,B.yy])
x(B.a5N,A.eE)})()
A.avH(b.typeUniverse,JSON.parse('{"HL":{"eB":["1"]},"WM":{"h3":["1","2"],"h3.S":"1","h3.T":"2"},"Nh":{"X":[],"n":[]},"wZ":{"X":[],"n":[]},"a_n":{"a2":["wZ"]},"alG":{"Y":[],"n":[]},"Z9":{"Y":[],"n":[]},"zA":{"Y":[],"n":[]},"aqL":{"a2":["Nh"]},"ps":{"SV":[]},"ad5":{"J7":[]},"af7":{"V2":[]},"af9":{"V3":[]},"V5":{"dH":["V6"],"b0":[]},"V7":{"X":[],"n":[]},"V8":{"a2":["V7"]},"a06":{"eB":["1"]},"AF":{"cdy":[]},"Lh":{"vp":[]},"GL":{"vp":[]},"H9":{"vp":[]},"LO":{"bB":[]},"LN":{"bB":[]},"aw5":{"eB":["@"]},"ajf":{"bB":[]}}'))
A.cpf(b.typeUniverse,JSON.parse('{"HL":1,"a06":1,"ahI":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("AF"),L:x("bB"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<au<o,Q>>"),t:x("B<au<o,@>>"),Q:x("B<J7>"),B:x("B<af8>"),O:x("B<K7>"),o:x("B<Xa>"),d:x("B<jR<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<aa?>"),m:x("aE"),M:x("SA<aa?,aa?>"),l:x("H<aE>"),F:x("H<au<o,@>>"),J:x("H<Xa>"),j:x("H<@>"),I:x("H<w>"),P:x("au<o,@>"),f:x("au<@,@>"),E:x("SV"),G:x("J7"),h:x("ps"),R:x("rc"),a:x("bP"),K:x("aa"),W:x("K5"),Y:x("V2"),e:x("V3"),v:x("DW"),Z:x("ahH<aa?>"),N:x("o"),i:x("rO"),k:x("fQ"),D:x("vp"),U:x("ai<o>"),g:x("dj<KQ>"),n:x("dj<~>"),V:x("bl<AF>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_u<aE>"),C:x("qc<aE>"),cF:x("aI<AF>"),c:x("aI<@>"),d4:x("aI<~>"),q:x("FK"),y:x("Q"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("au<o,@>?"),X:x("aa?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rw=new A.T(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.afi=new B.a8W(C.c6)
D.aiQ=new A.R(8,20,8,20)
D.aoy=new A.e0(1,C.b_,C.x4,null)
D.D6=new A.a9(57639,"MaterialIcons",null,!1)
D.arH=new A.a9(58337,"MaterialIcons",null,!1)
D.arI=new A.a9(58341,"MaterialIcons",null,!1)
D.arP=new A.a9(58721,"MaterialIcons",null,!0)
D.arU=new A.a9(58888,"MaterialIcons",null,!1)
D.arV=new A.a9(59048,"MaterialIcons",null,!1)
D.arW=new A.a9(59049,"MaterialIcons",null,!1)
D.aur=new A.aq(C.tU,null,C.h,null,null)
D.auq=new A.aq(C.tU,28,C.h,null,null)
D.as0=new A.a9(61044,"MaterialIcons",null,!1)
D.auI=new A.aq(D.as0,null,C.h,null,null)
D.Di=new A.a9(58923,"MaterialIcons",null,!1)
D.auL=new A.aq(D.Di,null,C.h,null,null)
D.auK=new A.aq(D.Di,20,C.h,null,null)
D.aJf=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.Go=A.a(x([]),y.Q)
D.Mh=new A.fO("FlutterWebRTC.Method",C.br,null)
D.b5C=new B.oh(0,"RTCIceConnectionStateNew")
D.b5D=new B.oh(1,"RTCIceConnectionStateChecking")
D.b5E=new B.oh(2,"RTCIceConnectionStateCompleted")
D.b5F=new B.oh(3,"RTCIceConnectionStateConnected")
D.b5G=new B.oh(4,"RTCIceConnectionStateCount")
D.QK=new B.oh(5,"RTCIceConnectionStateFailed")
D.b5H=new B.oh(6,"RTCIceConnectionStateDisconnected")
D.QL=new B.oh(7,"RTCIceConnectionStateClosed")
D.QM=new B.V1(0,"RTCIceGatheringStateNew")
D.b5I=new B.V1(1,"RTCIceGatheringStateGathering")
D.b5J=new B.V1(2,"RTCIceGatheringStateComplete")
D.wb=new B.yx(0,"RTCPeerConnectionStateClosed")
D.QN=new B.yx(1,"RTCPeerConnectionStateFailed")
D.QO=new B.yx(2,"RTCPeerConnectionStateDisconnected")
D.QP=new B.yx(3,"RTCPeerConnectionStateNew")
D.QQ=new B.yx(4,"RTCPeerConnectionStateConnecting")
D.QR=new B.yx(5,"RTCPeerConnectionStateConnected")
D.QS=new B.yy(0,"veryLow")
D.wc=new B.yy(1,"low")
D.QT=new B.yy(2,"medium")
D.QU=new B.yy(3,"high")
D.b5K=new B.yz(0,"RTCSignalingStateStable")
D.b5L=new B.yz(1,"RTCSignalingStateHaveLocalOffer")
D.b5M=new B.yz(2,"RTCSignalingStateHaveRemoteOffer")
D.b5N=new B.yz(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b5O=new B.yz(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QV=new B.yz(5,"RTCSignalingStateClosed")
D.b5P=new B.V6(0,0,0)
D.wd=new B.afa(0,"RTCVideoViewObjectFitContain")
D.QW=new B.afa(1,"RTCVideoViewObjectFitCover")
D.xy=new A.z(!0,C.aO,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bdS=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ceJ=null
$.coa=!1
$.cmk=1
$.cUs=A.V(["very-low",D.QS,"low",D.wc,"medium",D.QT,"high",D.QU],y.N,A.aA("yy"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cYh","az9",()=>new B.aYd())
x($,"cWk","cfS",()=>C.c.q(A.az(A.az(A.az(A.cfw(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d2s","cx_",()=>A.V([D.QS,"very-low",D.wc,"low",D.QT,"medium",D.QU,"high"],A.aA("yy"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"gyz0q8C6LB4jGyQX+dpKLT/x6fo=");