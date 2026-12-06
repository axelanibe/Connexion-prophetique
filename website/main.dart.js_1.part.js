((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gi:function Gi(){},UB:function UB(d){this.$ti=d},aZq:function aZq(d){this.a=d},aZr:function aZr(d,e){this.a=d
this.b=e},
cd0(d){var x
B.bTB()
if(d.length===0)return
x=A.bL(new B.bUi(d))
self.window.addEventListener("beforeunload",x)
$.c0x=new B.bUh(x)},
bTB(){var x=$.c0x
if(x!=null)x.$0()
$.c0x=null},
bUi:function bUi(d){this.a=d},
bUh:function bUh(d){this.a=d},
ax2(d){var x,w,v=new B.ax3(),u=J.N(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.az(u.h(d,"appele_id"))
A.az(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.ax1(t,x,w)},
bZW(d){var x,w,v,u=J.N(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.k5(t,y.N,y.z):C.aQ
if(u.h(d,"cree_le")!=null)A.ci(J.m(u.h(d,"cree_le")))
return new B.Jd(s,x,w,v)},
cle(d){var x,w,v,u,t,s,r=J.N(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a54
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.k5(s,u,t))}return new B.a5S(x)},
cdT(d){var x=J.N(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.px(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.aod(w,v)},
cAD(d){var x,w,v=J.N(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aoh(u,A.jz(w)?w:null,v)},
ax1:function ax1(d,e,f){this.a=d
this.c=e
this.w=f},
ax3:function ax3(){},
Jd:function Jd(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5S:function a5S(d){this.a=d},
auy(d){return B.cBz(d)},
cBz(d){var x=0,w=A.k(y.y),v
var $async$auy=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$auy,w)},
c59(d,e,f,g,h,i,j,k,l,m){return new B.w5(f,m,h,l,i,d,j,k,e,g,null)},
ca6(d,e,f,g,h,i,j,k,l,m,n){return new B.aia(e,g,f,d,n,k,j,i,h,l,m,null)},
cbV(d,e){var x=null
return new A.O(C.mM,A.d(d.toUpperCase(),x,2,C.Y,x,x,A.K(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
w5:function w5(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Y_:function Y_(d,e){var _=this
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
baZ:function baZ(d){this.a=d},
baY:function baY(){},
baN:function baN(d){this.a=d},
baO:function baO(d){this.a=d},
baM:function baM(d){this.a=d},
baP:function baP(d){this.a=d},
baQ:function baQ(){},
baR:function baR(d){this.a=d},
baL:function baL(d,e){this.a=d
this.b=e},
baS:function baS(){},
baT:function baT(d){this.a=d},
bap:function bap(d){this.a=d},
bas:function bas(d){this.a=d},
bat:function bat(d){this.a=d},
bau:function bau(d){this.a=d},
bar:function bar(d){this.a=d},
bav:function bav(d){this.a=d},
baw:function baw(d){this.a=d},
bax:function bax(d){this.a=d},
baq:function baq(d,e){this.a=d
this.b=e},
bay:function bay(){},
baz:function baz(d){this.a=d},
baV:function baV(d){this.a=d},
baW:function baW(d){this.a=d},
bao:function bao(d){this.a=d},
baJ:function baJ(d){this.a=d},
baK:function baK(d){this.a=d},
baG:function baG(d,e){this.a=d
this.b=e},
baH:function baH(d){this.a=d},
baI:function baI(d){this.a=d},
baU:function baU(){},
bak:function bak(d,e){this.a=d
this.b=e},
bah:function bah(d,e){this.a=d
this.b=e},
bai:function bai(d){this.a=d},
baj:function baj(d,e){this.a=d
this.b=e},
ban:function ban(d){this.a=d},
bag:function bag(d){this.a=d},
bae:function bae(d){this.a=d},
baf:function baf(d,e){this.a=d
this.b=e},
bal:function bal(){},
bam:function bam(){},
baB:function baB(d){this.a=d},
baC:function baC(d){this.a=d},
baD:function baD(d){this.a=d},
baE:function baE(d){this.a=d},
baA:function baA(d){this.a=d},
baF:function baF(d){this.a=d},
baX:function baX(d){this.a=d},
aia:function aia(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
X_:function X_(d,e){this.c=d
this.a=e},
yo:function yo(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Ly:function Ly(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amX:function amX(d,e){var _=this
_.d=$
_.e5$=d
_.bd$=e
_.c=_.a=null},
bHJ:function bHJ(d,e){this.a=d
this.b=e},
a2I:function a2I(){},
cEB(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bQ(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bQ(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bQ(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bQ(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bQ(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bQ(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bQ(k.h(0,"jitter"))
if(r==null)r=d
i=A.bQ(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bQ(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bQ(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bQ(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bQ(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bQ(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cda(d){var x=new B.bUL(),w=J.N(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aG(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bUL:function bUL(){},
aYf:function aYf(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aYh:function aYh(d){this.a=d},
aYi:function aYi(d){this.a=d},
aYj:function aYj(d){this.a=d},
aYg:function aYg(d){this.a=d},
a5x:function a5x(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aAk:function aAk(d){this.a=d},
aAl:function aAl(d){this.a=d},
cdp(d){var x=y.U,w=A.E(new A.ae(A.a(d.split(" "),y.s),new B.bVp(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.o(C.b.gS(w),0).toUpperCase()
return(J.o(C.b.gS(w),0)+J.o(C.b.gaz(w),0)).toUpperCase()},
bVp:function bVp(){},
a9h:function a9h(){this.a=null},
aT7:function aT7(){},
oD:function oD(d,e,f){this.e=d
this.a=e
this.b=f},
aOo:function aOo(d){this.a=d},
aOp:function aOp(d){this.a=d},
bZc(d){var x=new B.a9O(d)
x.aHq(d)
return x},
a9O:function a9O(d){this.d=d
this.c=null},
aOl:function aOl(d){this.a=d},
aOm:function aOm(d){this.a=d},
aOn:function aOn(d){this.a=d},
QZ:function QZ(){},
aOa:function aOa(){},
aOb:function aOb(){},
aOc:function aOc(d){this.a=d},
aO9:function aO9(d){this.a=d},
cqx(d,e){var x=y.N
x=new B.abL(d,e,A.A(x,y.E),A.A(x,y.z))
x.aHA(d,e)
return x},
abL:function abL(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aT9:function aT9(d){this.a=d},
aTa:function aTa(d){this.a=d},
aTb:function aTb(d){this.a=d},
aTc:function aTc(d){this.a=d},
aTd:function aTd(d){this.a=d},
aTe:function aTe(d){this.a=d},
aTf:function aTf(d){this.a=d},
aTg:function aTg(d){this.a=d},
aT8:function aT8(d){this.a=d},
aTh:function aTh(d){this.a=d},
cqA(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.V(x).i("d_<1,aA>"))
x=J.cS(x,new B.aTl(),y.W)
return A.E(x,!0,x.$ti.i("aB.E"))},
cqz(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aTk(w))
return w},
cqy(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aTj(w))
return w},
aTl:function aTl(){},
aTk:function aTk(d){this.a=d},
aTj:function aTj(d){this.a=d},
abN:function abN(d){this.a=d},
aTm:function aTm(){},
bZM:function bZM(d){this.a=d},
cCX(){return C.b.n2(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bVx())!==-1},
bVx:function bVx(){},
c7S(){var x=A.a([],y.d),w=$.c7T
$.c7T=w+1
return new B.T0(w,x,D.aJA,$.ag())},
T0:function T0(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aTs:function aTs(d){this.a=d},
aTo:function aTo(d){this.a=d},
aTp:function aTp(d){this.a=d},
aTq:function aTq(d){this.a=d},
aTr:function aTr(){},
bZN(d,e,f){return new B.T2(d,f,e,null)},
T2:function T2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
T3:function T3(){this.c=this.a=null},
aTt:function aTt(){},
aTv:function aTv(d){this.a=d},
aTu:function aTu(d){this.a=d},
c5O(d,e,f,g){var x,w={}
w.a=d
x=new B.a8_(g.i("a8_<0>"))
x.aH6(e,f,w,g)
return x},
a8_:function a8_(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHE:function aHE(d,e){this.a=d
this.b=e},
aHD:function aHD(d){this.a=d},
YI:function YI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bey:function bey(){},
aei:function aei(d){this.b=this.a=$
this.$ti=d},
aej:function aej(){},
bXU(d,e){return B.ckh(d,e)},
ckh(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bXU=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Yq("ws")&&!d.Yq("wss"))throw A.l(A.fg(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zt(r,A.iG(null,null,null,!1,y.D))
u=new A.aD($.aI,y.cF)
p=new A.be(u,y.V)
if(J.q(r.readyState,1))p.d8(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hJ(new B.K8("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pl(r,"open",!1,y.C).gS(0).bg(0,new B.azf(p,q),y.H)
t=y.C
s=y.H
new A.pl(r,"error",!1,t).gS(0).bg(0,new B.azg(p,q),s)
A.hF(r,"message",new B.azh(q),!1,y.m)
new A.pl(r,"close",!1,t).gS(0).bg(0,new B.azi(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bXU,w)},
zt:function zt(d,e){this.a=d
this.b=e},
azf:function azf(d,e){this.a=d
this.b=e},
azg:function azg(d,e){this.a=d
this.b=e},
azh:function azh(d){this.a=d},
azi:function azi(d,e){this.a=d
this.b=e},
c_p(){return new B.K7("Connection Closed")},
uA:function uA(){},
JG:function JG(d){this.a=d},
Fi:function Fi(d){this.a=d},
FI:function FI(d,e){this.a=d
this.b=e},
K8:function K8(d){this.a=d},
K7:function K7(d){this.a=d},
cjA(d){var x=null,w=$.aI,v=new B.aei(y.Z),u=y.X,t=A.iG(x,x,x,!0,u),s=A.iG(x,x,x,!0,u)
v.a=B.c5O(new A.d4(s,A.x(s).i("d4<1>")),new A.M2(t),!0,u)
v.b=B.c5O(new A.d4(t,A.x(t).i("d4<1>")),new A.M2(s),!1,u)
v=new B.avI(new A.be(new A.aD(w,y.d4),y.w),v)
v.aGR(d)
return v},
avI:function avI(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avM:function avM(d){this.a=d},
avJ:function avJ(d){this.a=d},
avK:function avK(d){this.a=d},
avL:function avL(d,e){this.a=d
this.b=e},
avN:function avN(d){this.a=d},
as9:function as9(d,e){this.b=d
this.a=e},
afQ:function afQ(d){this.a=d},
cCv(d){switch(d){case"new":return D.aJn
case"checking":return D.aJo
case"connected":return D.aJq
case"completed":return D.aJp
case"failed":return D.Os
case"disconnected":return D.aJs
case"closed":return D.Ot
case"count":return D.aJr}return D.Ot},
cCw(d){switch(d){case"new":return D.Ou
case"gathering":return D.aJt
case"complete":return D.aJu}return D.Ou},
cES(d){switch(d){case"stable":return D.aJv
case"have-local-offer":return D.aJw
case"have-local-pranswer":return D.aJy
case"have-remote-offer":return D.aJx
case"have-remote-pranswer":return D.aJz
case"closed":return D.OD}return D.OD},
cEm(d){switch(d){case"new":return D.Ox
case"connecting":return D.Oy
case"connected":return D.Oz
case"closed":return D.uT
case"disconnected":return D.Ow
case"failed":return D.Ov}return D.uT},
cei(d){if(d==null)return null
return $.cFh.h(0,d)},
xt:function xt(d,e){this.a=d
this.b=e},
SX:function SX(d,e){this.a=d
this.b=e},
xr:function xr(d,e){this.a=d
this.b=e},
ny:function ny(d,e){this.a=d
this.b=e},
abO:function abO(d,e){this.a=d
this.b=e},
xs:function xs(d,e){this.a=d
this.b=e},
aT6:function aT6(){},
R_:function R_(){},
HA:function HA(){},
aO8:function aO8(){},
Is:function Is(d,e,f){this.a=d
this.b=e
this.c=f},
SY:function SY(){},
bZL:function bZL(){},
abM:function abM(){},
It:function It(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ir:function Ir(d){this.b=d},
aTi:function aTi(d){this.d=d},
SZ:function SZ(){},
aTn:function aTn(){},
Cm:function Cm(d,e){this.a=d
this.b=e},
V_:function V_(d,e,f){this.a=d
this.b=e
this.d=f},
T_:function T_(d,e){this.b=d
this.c=e},
T1:function T1(d,e,f){this.a=d
this.b=e
this.c=f},
c0S(){var x=0,w=A.k(y.H),v
var $async$c0S=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c0S,w)},
bYP(d){var x=0,w=A.k(y.y)
var $async$bYP=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bYP,w)},
aa5(d){var x=0,w=A.k(y.H),v
var $async$aa5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b2S("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$aa5)
case 2:return A.i(null,w)}})
return A.j($async$aa5,w)},
aQc(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aQc=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.k5(y.f.a(A.EF(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.V7(0,u),$async$aQc)
case 5:case 4:v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aQc,w)},
b2S(d,e,f,g){return B.ctY(d,e,f,g,f.i("0?"))},
ctY(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b2S=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b2R(),$async$b2S)
case 3:v=D.K4.c9(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2S,w)},
b2R(){var x=0,w=A.k(y.H),v,u
var $async$b2R=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c9M?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.K4.c9("initialize",A.T(["options",A.A(v,u)],v,u),!1,y.H),$async$b2R)
case 4:$.c9M=!0
case 3:return A.i(null,w)}})
return A.j($async$b2R,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gi.prototype={
D(d,e){this.a.D(0,e)},
dU(d,e){this.a.dU(d,e)},
ar(d){return this.a.ar(0)},
$iej:1}
B.UB.prototype={
kI(d){var x=A.cA("subscription"),w=A.iG(new B.aZq(x),null,null,!0,this.$ti.y[1])
x.b=d.i2(new B.aZr(this,w),w.gq7(w),w.grJ())
return new A.d4(w,A.x(w).i("d4<1>"))}}
B.ax1.prototype={}
B.Jd.prototype={}
B.a5S.prototype={}
B.w5.prototype={
T(){return new B.Y_(A.b9(y.N),C.U)}}
B.Y_.prototype={
a_(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a5()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.aYf(B.c7S(),B.c7S())
p.d!==$&&A.aH()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a5x(new A.d6(o,o,y.g),new A.d6(o,o,y.n))
p.e!==$&&A.aH()
p.e=v
x.ch=new B.baZ(p)
p.fy=!0
p.fx!==$&&A.aH()
p.fx=new B.a9h()
u=w.x
if(u!=null){t=$.j9()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.j9()
t=p.r
s=w.e
q=w.d
u.bjB(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TR()
return}if(x.f)p.Rg()
p.rg()},
Rg(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Rg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tj("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Rg)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Rg,w)},
l(){var x=this,w=x.cy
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
w.ea()
if(x.fy)w.hs()
w=$.j9()
if(!(w.r&&w.a===x.r&&!x.y)){B.bTB()
w=x.d
w===$&&A.e()
w.hs()
w=x.e
w===$&&A.e()
w.LI()}x.ab()},
TR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.gtm()
o=$.j9()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.po(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aT(o,0,!1).ez(m)}B.cd0(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bi("/messagerie/appels/"+s.r+"/signaux"),$async$TR)
case 7:r=e
for(o=J.ab(r),m=s.f;o.t();){q=o.gH(o)
p=B.bZW(q)
m.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.m_(A.b("Appel termin\xe9"))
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
break}n.f=new B.baN(s)
n.r=new B.baO(s)
n.w=new B.baP(s)
s.z=!0
if(o)s.p(new B.baQ())
s.dx=A.j3(C.cp,new B.baR(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.bS(n,A.x(n).i("bS<1>")).dj(s.gaoX())
o=o.w
s.fr=new A.bS(o,A.x(o).i("bS<1>")).dj(new B.baS())
s.cy=A.j3(C.ef,new B.baT(s))
s.wZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TR,w)},
aPo(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dd(C.eg,new B.bap(this))},
rg(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rg=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rg)
case 10:r=e
j=s.r=B.ax2(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.DL(j.c),$async$rg)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.j9()
i.bjo(j)
B.cd0(s.r)
if(s.a.f)i.Wo()
q=B.ax2(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.m_(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.gtm()
g="ice"
s.a.toString
j=$.al()
p=j.Xf()
o=s.Iq()
x=12
return A.c(p,$async$rg)
case 12:n=e
m=B.cle(n)
x=15
return A.c(o,$async$rg)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.bas(s))
x=16
return A.c(A.i6(C.mD,null,y.z),$async$rg)
case 16:if(s.c==null){x=1
break}s.m_(null)
x=1
break
case 14:s.aPo()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.vN(A.T(["iceServers",m.a],y.N,y.z),!1),$async$rg)
case 17:j.f=new B.bat(s)
j.r=new B.bau(s)
j.w=new B.bav(s)
if(s.c==null){x=1
break}s.p(new B.baw(s))
i.bq0()
s.dx=A.j3(C.cp,new B.bax(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.bS(i,A.x(i).i("bS<1>")).dj(s.gaoX())
i=j.w
s.fr=new A.bS(i,A.x(i).i("bS<1>")).dj(new B.bay())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.aq(l)!==0){s.a.toString
$.al()
j.VW(C.c.pk("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j3(C.ef,new B.baz(s))
s.wZ()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.pz().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.azm(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ch?k.a:s.b__(g)
j.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.m_(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rg,w)},
b__(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Iq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Iq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1L(),$async$Iq)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.ED(!1),$async$Iq)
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
return A.j($async$Iq,w)},
a1L(){var x=0,w=A.k(y.y),v,u=this
var $async$a1L=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.auy(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1L,w)},
wZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bi("/messagerie/appels/"+s.r+"/signaux"),$async$wZ)
case 7:r=e
for(p=J.ab(r);p.t();){q=p.gH(p)
s.aoY(B.bZW(q))}u=2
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
return A.j($async$wZ,w)},
aoY(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ji(d)
break
case"reponse":if(!t.a.f)return
v=B.cdT(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.V6(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bg(0,new B.baV(t),y.a).h4(new B.baW(t))
break
case"candidat_ice":u=B.cAD(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.V1(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.H9()
break
case"refuse":t.m_(A.b("Appel refus\xe9"))
break
case"annule":t.m_(A.b("Appel annul\xe9"))
break
case"termine":t.m_(A.b("Appel termin\xe9"))
break}},
H9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$H9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.q0(),$async$H9)
case 9:if(e)if(s.c!=null&&!s.y)s.p(new B.bao(s))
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
return A.c(q.Df(),$async$H9)
case 14:r=e
if(s.c!=null&&!s.y)s.Rv("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$H9,w)},
Ji(d){return this.b6R(d)},
b6R(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ji=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cdT(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.q0(),$async$Ji)
case 9:if(f)if(s.c!=null&&!s.y)s.p(new B.baJ(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.p(new B.baK(s))
$.j9().auZ("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Dg(A.T(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ji)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Tl()
s.Rv("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ji,w)},
Tl(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Tl=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.ea()
u.p(new B.baG(u,!1))
t=$.j9()
t.bs6()
s=u.Q
t.a9V(u.as,s)
B.c0S()
case 1:return A.i(v,w)}})
return A.j($async$Tl,w)},
wU(d,e,f){return this.aR3(d,e,f)},
Rv(d,e){return this.wU(d,e,!0)},
aR3(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wU=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.asY(t.r,e,d),$async$wU)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wU,w)},
J6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$J6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.ea()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.M3(r,"termine"),$async$J6)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bTB()
$.j9().Of()
r=s.c
if(r!=null)A.R(r,!1).cg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J6,w)},
amF(){var x=this
if(!x.x||x.y)return
$.j9().btD()
x.p(new B.baH(x))
$.aV.aZ$.push(new B.baI(x))},
m_(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.ea()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.M3(x,"termine").h4(new B.baU())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.P(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bTB()
$.j9().Of()
x=v.c
if(x!=null)A.R(x,!1).cg()},
Qn(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a0O(u),$async$Qn)
case 2:if(v.c!=null)v.p(new B.bak(v,u))
$.j9().a9V(v.as,u)
return A.i(null,w)}})
return A.j($async$Qn,w)},
Qm(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qm=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Qh(!v.as),$async$Qm)
case 2:u=$.j9()
t=v.Q
u.a9V(v.as,t)
return A.i(null,w)}})
return A.j($async$Qm,w)},
Qh(d){return this.aJn(d)},
aJn(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Qh=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.FN(d),$async$Qh)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.pz().$1("Appel : haut-parleur impossible : "+A.azm(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.bah(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Qh,w)},
Az(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Az=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.CD(),$async$Az)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Pp(!0),$async$Az)
case 6:if(u.c==null||u.y){x=1
break}u.p(new B.bai(u))
$.j9().auY(!0)
u.Rv("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Pp(q),$async$Az)
case 7:if(u.c!=null)u.p(new B.baj(u,q))
$.j9().auY(q)
case 1:return A.i(v,w)}})
return A.j($async$Az,w)},
Gx(){var x=0,w=A.k(y.H),v=this,u
var $async$Gx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Vf(),$async$Gx)
case 2:return A.i(null,w)}})
return A.j($async$Gx,w)},
aof(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.j9()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bF(C.d.j(C.d.aq(x,60)),2,"0")+":"+C.c.bF(C.d.j(C.d.ak(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Qo(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Qo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.CD(),$async$Qo)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.ban(u))
$.j9().auZ("video")
u.Rv("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Qo,w)},
Gg(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Gg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.PM(),$async$Gg)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bX(s)?A.b("Statistiques indisponibles pour cet appel."):B.cda(s)
t=u.c
t.toString
x=4
return A.c(A.bE(null,null,!0,null,new B.bag(r),t,null,!0,y.H),$async$Gg)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Gg,w)},
GA(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$GA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.CJ(),$async$GA)
case 5:if(u.c!=null)u.p(new B.bal())
x=1
break
case 4:x=6
return A.c(t.zd(),$async$GA)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.bam())
case 1:return A.i(v,w)}})
return A.j($async$GA,w)},
b1R(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.age,u,new B.baB(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.e3,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b3(x?D.adw:D.adr,C.f,u,u)
t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.baC(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e3,u,u,u),u,u))}if(v.x){t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.agb,u,new B.baD(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.e3,u,u,u),u,u))
t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.ag0,u,new B.baE(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.e3,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.eh(D.qy,new B.baF(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.po(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ek(p,B.bZN(o.e,!1,D.OE),C.r,!1,p,q.gafh(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aV)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bI(A.H(A.a([new B.Ly(x,v,u,56,p),C.Q,B.cbV(x,22),C.u,A.d(q.aof(),p,p,p,p,p,D.we,p,p,p)],y.p),C.n,C.h,C.H),p,p)}x=A.a([A.abb(0,x)],y.p)
if(q.ch)x.push(A.h1(p,A.mX(A.Q(12),B.bZN(o.d,!0,D.OE),C.b1),160,p,p,16,16,110))
if(q.ch)x.push(A.h1(p,new A.au(36,36,A.aM(!1,D.agd,C.k,p,C.o,p,p,p,p,q.gafh(),p,A.cp(C.a51,p,p,p,p,C.P,C.cQ,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.h1(p,new B.X_(q.gamE(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.h1(24,B.ca6(q.ay,!0,v,o,q.gafk(),q.gafg(),q.gafi(),q.gafj(),q.galn(),q.gami(),!0),p,p,0,0,p,p))
x=A.eS(C.bx,x,C.i,C.bs,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.h1(p,A.oH(B.bZN(o.e,!1,D.uV),0),1,p,0,p,0,1))
if(q.x)v.push(A.h1(p,new B.X_(q.gamE(),p),p,p,16,p,16,p))
o=B.cbV(q.a.e,24)
u=A.d(q.aof(),p,p,p,p,p,D.we,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ap(A.bI(new B.Ly(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.Q,o,C.u,new A.O(C.mM,u,p),t,B.ca6(q.ay,!1,r,s,q.gafk(),q.gafg(),q.gafi(),q.gafj(),q.galn(),q.gami(),q.x),C.Q],x),C.n,C.h,C.j))
v=A.eS(C.bx,v,C.i,C.bs,p)
o=v}return A.aSm(w,A.e3(p,C.l,A.fn(!0,o,C.P,!0),p,p,p),new B.baX(q),y.K)}}
B.aia.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.ap(new B.yo(C.rW,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ady:D.adz,q=A.b("Appel vid\xe9o")
r=A.ap(new B.yo(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.adj:D.adi
w=y.p
q=A.aa(A.a([s,r,A.ap(new B.yo(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.j)
x=A.b("Plus")
return A.a0(u,A.H(A.a([q,C.Q,A.aa(A.a([A.ap(new B.yo(C.Bu,!1,x,v.r?v.Q:u,u,u),1),A.ap(new B.yo(D.Bp,!1,A.b("Terminer"),v.as,C.ea,u),1),D.abz],w),C.n,C.h,C.j)],w),C.n,C.h,C.H),C.k,u,u,new A.ad(D.qy,u,u,t,u,u,C.x),u,u,u,C.AF,D.a8p,u,u,u)}}
B.X_.prototype={
A(d){var x=null
return A.H(A.a([new A.au(48,48,A.aM(!1,D.ag_,C.k,x,C.o,x,x,x,x,this.c,x,A.cp(C.jW,x,x,x,x,C.P,C.cQ,x,x)),x),C.ag,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.QG,x,x,x)],y.p),C.n,C.h,C.H)}}
B.yo.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.jW
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cp(s,t,t,t,t,C.P,C.cQ,t,t)
return A.oH(A.H(A.a([new A.au(72,72,A.aM(!1,A.b3(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.aR7,C.a9,t,t)],y.p),C.n,C.h,C.H),w)}}
B.Ly.prototype={
T(){return new B.amX(null,null)}}
B.amX.prototype={
a_(){var x,w=this
w.a5()
x=A.c6(null,A.cI(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NZ(0,!0)
w.d!==$&&A.aH()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cI(0,0,x?1100:2400,0)
w.NZ(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aGb()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.l3(v,x,v,v,t):A.l3(C.t,v,A.d(B.cdp(u.c),v,v,v,v,v,A.K(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.au(r,r,A.i0(q,new B.bHJ(w,s),u),v)}}
B.a2I.prototype={
l(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.gf5())
x.bd$=null
x.ab()},
bK(){this.cD()
this.cv()
this.f6()}}
B.aYf.prototype={
ED(d){return this.brO(!1)},
brO(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$ED=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.io(0),$async$ED)
case 3:$.av8()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.QZ().zN(0,A.T(["audio",r,"video",!1],s,y.z)),$async$ED)
case 4:q=f
u.b=q
t.sA0(0,q)
case 1:return A.i(v,w)}})
return A.j($async$ED,w)},
vN(d,e){return this.bsC(d,!1)},
bsC(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vN=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.io(0),$async$vN)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.ED(!1),$async$vN)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.av8().a7V(d,A.A(y.N,y.z)),$async$vN)
case 6:t=v.a=g
s=u.FC(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.UZ(0,p,u),$async$vN)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.BS(),$async$vN)
case 11:t.e=new B.aYh(v)
t.Q=new B.aYi(v)
t.d=new B.aYj(v)
return A.i(null,w)}})
return A.j($async$vN,w)},
aPf(d){var x,w,v,u=this
u.c=d
x=d.po(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sA0(0,d)
u.Gr()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sA0(0,d)
v=u.r
if(v!=null)v.$0()}}},
Gr(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Gr=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OS(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aQc(n,s),$async$Gr)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.pz().$1("Appel : volume distant impossible : "+A.azm(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Gr,w)},
BS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$BS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cqA(o)
m=B.cqz(o)
B.cqy(o)
r=new B.aTi(m)
q=r.d
if(q==null||J.aq(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.FR(r),$async$BS)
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
return A.j($async$BS,w)},
Df(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Df=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.W6(0),$async$Df)
case 3:t=e
x=4
return A.c(s.FP(0,t),$async$Df)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Df,w)},
Dg(d){return this.biE(d)},
biE(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Dg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.FS(0,new B.Cm(d.h(0,"sdp"),d.h(0,"type"))),$async$Dg)
case 3:x=4
return A.c(s.W3(0),$async$Dg)
case 4:t=f
x=5
return A.c(s.FP(0,t),$async$Dg)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Dg,w)},
V6(d){return this.bew(d)},
bew(d){var x=0,w=A.k(y.H),v=this,u
var $async$V6=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.FS(0,new B.Cm(d.h(0,"sdp"),d.h(0,"type"))),$async$V6)
case 2:return A.i(null,w)}})
return A.j($async$V6,w)},
V1(d){return this.beg(d)},
beg(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$V1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.UU(new B.Is(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eJ(d.h(0,"sdpMLineIndex")))),$async$V1)
case 3:case 1:return A.i(v,w)}})
return A.j($async$V1,w)},
a0O(d){return this.aAs(d)},
aAs(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a0O=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OS(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slk(0,t)
return A.i(null,w)}})
return A.j($async$a0O,w)},
FN(d){return this.aAh(d)},
aAh(d){var x=0,w=A.k(y.H),v=this
var $async$FN=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aa5(d),$async$FN)
case 2:v.CW=d
x=3
return A.c(v.Gr(),$async$FN)
case 3:return A.i(null,w)}})
return A.j($async$FN,w)},
Pp(d){return this.aA9(d)},
aA9(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Pp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.po(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slk(0,d)
return A.i(null,w)}})
return A.j($async$Pp,w)},
Vf(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Vf=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.po(0)
if(s==null)s=D.Eg
if(s.length===0){x=1
break}x=3
return A.c(B.bYP(C.b.gS(s)),$async$Vf)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Vf,w)},
q0(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$q0=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.po(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.av8()
m=y.N
l=y.S
x=7
return A.c(new B.QZ().zN(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$q0)
case 7:r=a2
q=J.c37(r)
if(J.aq(q)===0){v=!1
x=1
break}p=J.fC(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dr(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cY(m,y.H),$async$q0)
case 8:s.d.sA0(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.ciI(e,p,m),$async$q0)
case 9:o=a2
s.as=o
x=10
return A.c(s.BS(),$async$q0)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c36(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3O(n)
if(!i.b(g)){f=new A.aD($.aI,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$q0)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$q0,w)},
CD(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$CD=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.q0(),$async$CD)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Df(),$async$CD)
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
return A.j($async$CD,w)},
zd(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$zd=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.c0()===C.aS){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.av8()
x=7
return A.c(new B.QZ().Fq(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$zd)
case 7:q=a3
p=J.c37(q)
if(J.aq(p)===0){v=!1
x=1
break}o=J.fC(p)
l=s.b
k=l==null?null:l.po(0)
n=k==null?D.Eg:k
s.ax=J.aq(n)!==0?J.fC(n):null
x=8
return A.c(r.a_i(o),$async$zd)
case 8:s.at=q
s.ay=!0
s.d.sA0(0,q)
x=9
return A.c(s.BS(),$async$zd)
case 9:o.c=new B.aYg(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c36(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3O(m)
if(!g.b(e)){d=new A.aD($.aI,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$zd)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zd,w)},
CJ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$CJ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a_i(q),$async$CJ)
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
o=o==null?null:o.FC(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3O(p)
if(!k.b(i)){h=new A.aD($.aI,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$CJ)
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
s.d.sA0(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$CJ,w)},
PM(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aQ
x=1
break}u=4
x=7
return A.c(J.cj8(o),$async$PM)
case 7:r=e
q=B.cEB(r,s.Q)
s.Q=q
A.pz().$1("Appel : statistiques : "+B.cda(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aQ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$PM,w)},
hs(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hs=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.FC(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3O(r)
if(!m.b(k)){j=new A.aD($.aI,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hs)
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
return A.c(B.aa5(!1),$async$hs)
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
p=p==null?null:p.ar(0)
x=20
return A.c(y.x.b(p)?p:A.cY(p,y.H),$async$hs)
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
p=p==null?null:p.FC(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3O(q)
if(!m.b(k)){j=new A.aD($.aI,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hs)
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
return A.c(s.d.l(),$async$hs)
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
return A.c(s.e.l(),$async$hs)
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
return A.j($async$hs,w)}}
B.a5x.prototype={
gbgM(){return this.b!=null&&!this.e},
VW(d,e){return this.bgN(d,e)},
bgN(d,e){var x=0,w=A.k(y.H),v=this
var $async$VW=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Gq(),$async$VW)
case 2:return A.i(null,w)}})
return A.j($async$VW,w)},
Gq(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Gq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aq(r)===0){x=1
break}u=4
q=B.cjA(B.bXU(A.cq(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Gq)
case 7:s.f=0
p=s.y
if(p!=null&&J.aq(p)!==0)try{o=y.N
q.gkp().a.D(0,C.a8.fw(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d4(o,A.x(o).i("d4<1>")).bE(s.gb5Y(),!0,s.gb48(),new B.aAk(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4H()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Gq,w)},
b5Z(d){var x,w,v,u
try{x=C.a8.di(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.o(x,"type"),"signal_appel"))return
w=J.o(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bZW(w))}catch(u){}},
a4H(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.asJ[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dd(A.cI(0,0,0,x),new B.aAl(w))},
LI(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$LI=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cY(s,y.H),$async$LI)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkp().ar(0)
x=7
return A.c(y._.b(s)?s:A.cY(s,y.z),$async$LI)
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
return A.j($async$LI,w)}}
B.a9h.prototype={
tj(d){return this.bpa(d)},
bpa(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tj=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a4n():r).aS(0),$async$tj)
case 6:r=t.a
r.toString
x=7
return A.c(r.wh(A.vy(A.cq("asset:///"+d,0,null),null,null),null,!0),$async$tj)
case 7:x=8
return A.c(t.a.jd(C.JJ),$async$tj)
case 8:x=9
return A.c(t.a.iy(1),$async$tj)
case 9:x=10
return A.c(t.a.ed(0),$async$tj)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.pz().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tj,w)},
ea(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$ea=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cY(s,y.H),$async$ea)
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
return A.j($async$ea,w)},
hs(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hs=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cY(s,y.H),$async$hs)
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
return A.j($async$hs,w)}}
B.aT7.prototype={
a7V(d,e){return this.bii(d,e)},
bii(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7V=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.A(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iz(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bN(t)))
t=J.m(s)
v=B.cqx(C.dM.gqe().bI(new A.f8(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7V,w)}}
B.oD.prototype={
OS(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.V(w).i("d_<1,aA>"))
J.fB(w,new B.aOo(x))
return x},
po(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.V(w).i("d_<1,aA>"))
J.fB(w,new B.aOp(x))
return x},
FC(d){var x=A.E(this.OS(0),!0,y.G)
C.b.v(x,this.po(0))
return x}}
B.a9O.prototype={
aHq(d){var x=this,w=x.d
w.addEventListener("ended",A.bL(new B.aOl(x)))
w.addEventListener("mute",A.bL(new B.aOm(x)))
w.addEventListener("unmute",A.bL(new B.aOn(x)))},
slk(d,e){this.d.enabled=e},
V7(d,e){return this.bez(0,e)},
bez(d,e){var x=0,w=A.k(y.H),v=this
var $async$V7=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dp(v.d.applyConstraints(y.m.a(A.bN(e))),y.X),$async$V7)
case 2:return A.i(null,w)}})
return A.j($async$V7,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.QZ.prototype={
zN(d,e){return this.azl(0,e)},
azl(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zN=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cCX())if(y.f.b(e.h(0,"video"))&&J.o(e.h(0,"video"),"facingMode")!=null)J.fD(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aOa())
e.ce(0,"audio",new B.aOb())}catch(a0){A.py("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eP(e.h(0,"audio"),i,i).aw(0,"optional")&&y.F.b(J.o(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.o(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fB(s,new B.aOc(r))
J.fD(e.h(0,"audio"),"optional")
J.mK(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.bi(a0)
A.py("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bN(e)
x=10
return A.c(A.dp(o.getUserMedia(h.a(n)),h),$async$zN)
case 10:m=a2
i=m
h=i.id
v=new B.oD(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dp(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zN)
case 11:l=a2
h=l
g=h.id
v=new B.oD(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zN,w)},
Fq(d){return this.ayJ(d)},
ayJ(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Fq=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bN(d)
n=y.m
x=10
return A.c(A.dp(s.getDisplayMedia(n.a(r)),n),$async$Fq)
case 10:q=f
n=q
m=n.id
v=new B.oD(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bN(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dp(n.getUserMedia({video:m,audio:l}),y.m),$async$Fq)
case 11:p=f
l=p
m=l.id
v=new B.oD(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a7(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fq,w)}}
B.abL.prototype={
aHA(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bL(new B.aT9(x)))
w.addEventListener("icecandidate",A.bL(new B.aTa(x)))
w.addEventListener("iceconnectionstatechange",A.bL(new B.aTb(x)))
w.onicegatheringstatechange=A.bL(new B.aTc(x))
w.addEventListener("signalingstatechange",A.bL(new B.aTd(x)))
if(!$.c1G())w.addEventListener("connectionstatechange",A.bL(new B.aTe(x)))
w.addEventListener("negotiationneeded",A.bL(new B.aTf(x)))
w.addEventListener("track",A.bL(new B.aTg(x)))},
W6(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W6=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dp(s.createOffer(y.m.a(A.bN(A.A(y.N,y.z)))),y.A),$async$W6)
case 3:t=f
v=new B.Cm(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W6,w)},
W3(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dp(s.createAnswer(y.m.a(A.bN(A.A(y.N,y.z)))),y.A),$async$W3)
case 3:t=f
v=new B.Cm(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W3,w)},
FP(d,e){return this.aAm(0,e)},
aAm(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FP=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dp(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$FP)
case 2:return A.i(null,w)}})
return A.j($async$FP,w)},
FS(d,e){return this.aAC(0,e)},
aAC(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dp(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$FS)
case 2:return A.i(null,w)}})
return A.j($async$FS,w)},
UU(d){return this.bdP(d)},
bdP(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$UU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dp(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UU)
case 2:return A.i(null,w)}})
return A.j($async$UU,w)},
P4(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$P4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dp(r.getStats(),y.m),$async$P4)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a32(new B.aTh(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$P4,w)},
ar(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ar=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ar,w)},
UZ(d,e,f){return this.beb(0,e,f)},
beb(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$UZ=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.abN(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$UZ,w)}}
B.abN.prototype={
a_i(d){return this.bu5(d)},
bu5(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_i=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_i,w)},
FR(d){return this.aAu(d)},
aAu(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$FR=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.V(o).i("a4<1,ak<n,@>>")
n=A.bN(A.E(new A.a4(o,new B.aTm(),n),!0,n.i("aB.E")))
o=n==null?A.bN([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dp(p.setParameters(r),y.X),$async$FR)
case 7:x=8
return A.c(A.dr(!0,y.y),$async$FR)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a7(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FR,w)}}
B.bZM.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.T0.prototype={
savb(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DZ()
if(x!=null)x.style.objectFit=e},
ap4(){var x=this,w=x.DZ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.arX(u,x.z!=null,0,t))},
sA0(d,e){var x,w,v,u,t=this
if(e==null){x=t.DZ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.po(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.V(x).i("d_<1,aA>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OS(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.V(x).i("d_<1,aA>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aQY()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DZ()
if(u!=null){u.srcObject=t.x
x=t.DZ()
x.toString
t.aeZ(x)}t.sn(0,t.a.bhh(t.z!=null))},
aQY(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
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
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Y(0)
q=u.DZ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eI()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
io(d){var x=0,w=A.k(y.H),v=this
var $async$io=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.MJ()
$.ru().vS("RTCVideoRenderer-"+v.Q,new B.aTs(v),!0)
return A.i(null,w)}})
return A.j($async$io,w)},
aeZ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.T2.prototype={
T(){return new B.T3()}}
B.T3.prototype={
a_(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb0A())
x=v.a
w=x.c
w.as=x.e
w.savb(0,x.d===D.uV?"contain":"cover")},
b0B(){if(this.c!=null)this.p(new B.aTt())},
l(){if(this.c!=null)this.ab()},
aY(d){var x,w
this.ba(d)
A.dd(A.cI(0,0,10,0),new B.aTv(this))
x=this.a
w=x.c
w.savb(0,x.d===D.uV?"contain":"cover")},
A(d){return new A.qh(new B.aTu(this),null)}}
B.a8_.prototype={
aH6(d,e,f,g){var x=this,w=$.aI
x.a!==$&&A.aH()
x.a=new B.YI(d,x,new A.be(new A.aD(w,y.c),y.u),e)
if(f.a.giI())f.a=new B.UB(g.i("@<0>").aO(g).i("UB<1,2>")).kI(f.a)
w=A.iG(null,new B.aHE(f,x),null,!0,g)
x.b!==$&&A.aH()
x.b=w},
alb(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.ar(0)}}
B.YI.prototype={
D(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dU(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.aTD(d,e)},
hl(d){return this.dU(d,null)},
aTD(d,e){var x=this
if(x.w){x.a.a.dU(d,e)
return}x.c.jV(d,e)
x.alc()
x.b.alb()
x.a.a.ar(0).h4(new B.bey())},
ar(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.alb()
x.c.d8(0,x.a.a.ar(0))}return x.c.a},
alc(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iej:1}
B.aei.prototype={}
B.aej.prototype={}
B.zt.prototype={
age(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.FI(d,e))
x.ar(0)},
acI(d){var x
if((this.b.b&4)!==0)throw A.l(B.c_p())
x=A.bN(d)
x.toString
this.a.send(x)},
y9(d,e,f){return this.bgr(0,e,f)},
bgr(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$y9=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c_p())
u.ar(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$y9,w)},
$ic_o:1}
B.uA.prototype={}
B.JG.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.JG&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fi.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fi&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h9(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FI.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.FI&&e.a===this.a&&e.b===this.b},
gE(d){return A.h9([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.K8.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibk:1}
B.K7.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.avI.prototype={
gkp(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aQ()
v=w.w=new B.as9(w,x)}return v},
aGR(d){d.it(0,new B.avM(this),new B.avN(this),y.a)}}
B.as9.prototype={
ar(d){var x=this.b
x.e=x.d=null
return this.aCs(0)}}
B.afQ.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibk:1}
B.xt.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SX.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.xr.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.ny.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abO.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.xs.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aT6.prototype={}
B.R_.prototype={}
B.HA.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aO8.prototype={}
B.Is.prototype={}
B.SY.prototype={}
B.bZL.prototype={}
B.abM.prototype={}
B.It.prototype={}
B.Ir.prototype={}
B.aTi.prototype={}
B.SZ.prototype={}
B.aTn.prototype={}
B.Cm.prototype={}
B.V_.prototype={}
B.T_.prototype={}
B.T1.prototype={
arX(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.T1(x,w,v)},
bhh(d){return this.arX(null,d,null,null)},
j(d){var x=this
return A.a5(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(Jd)","bw(Is)","bw(T_)","bw(ny)","~(@)","oD(@)","Ir(aA)","ak<n,@>(It)","bw(c_o)","~(uA)"])
B.aZq.prototype={
$0(){return J.ciL(this.a.bc())},
$S:1}
B.aZr.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.bi(v)
this.b.dU(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bUi.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fw(A.T(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.bUh.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.ax3.prototype={
$1(d){if(d==null)return null
return A.ci(J.m(d))},
$S:129}
B.baZ.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baY())},
$S:0}
B.baY.prototype={
$0(){},
$S:0}
B.baN.prototype={
$1(d){this.a.wU("candidat_ice",d,!1)},
$S:164}
B.baO.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baM(x))},
$S:0}
B.baM.prototype={
$0(){return this.a.id=!0},
$S:0}
B.baP.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baQ.prototype={
$0(){},
$S:0}
B.baR.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.baL(x,w))},
$S:37}
B.baL.prototype={
$0(){return this.a.cx=new A.aT(Date.now(),0,!1).ez(this.b)},
$S:0}
B.baS.prototype={
$1(d){},
$S:210}
B.baT.prototype={
$1(d){this.a.wZ()},
$S:37}
B.bap.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wU("annule",C.aQ,!1)
x.m_(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bas.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bat.prototype={
$1(d){this.a.wU("candidat_ice",d,!1)},
$S:164}
B.bau.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bar(x))},
$S:0}
B.bar.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bav.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baw.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bax.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.baq(x,w))},
$S:37}
B.baq.prototype={
$0(){return this.a.cx=new A.aT(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bay.prototype={
$1(d){},
$S:210}
B.baz.prototype={
$1(d){this.a.wZ()},
$S:37}
B.baV.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Tl()},
$S:38}
B.baW.prototype={
$1(d){this.a.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:23}
B.bao.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baJ.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baK.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baG.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aT(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.baH.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.baI.prototype={
$1(d){var x=this.a.c
if(x!=null)A.R(x,!1).cg()},
$S:8}
B.baU.prototype={
$1(d){return A.A(y.N,y.z)},
$S:193}
B.bak.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bah.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bai.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.baj.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.ban.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bag.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e3,x,x,x),v=this.a,u=A.dy(A.d(v,x,x,x,x,x,C.e3,x,x,x),x,C.r,x,x,C.I)
return A.bG(A.a([A.aR(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bae(d),x,x),A.aR(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.baf(v,d),x,x)],y.p),D.qy,u,x,w)},
$S:6}
B.bae.prototype={
$0(){return A.R(this.a,!1).cg()},
$S:0}
B.baf.prototype={
$0(){var x,w,v=null
A.vS(new A.pQ(this.a))
x=this.b
A.R(x,!1).cg()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.P(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bal.prototype={
$0(){},
$S:0}
B.bam.prototype={
$0(){},
$S:0}
B.baB.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.Gx()},
$S:0}
B.baC.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.GA()},
$S:0}
B.baD.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.Gg()},
$S:0}
B.baE.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).N5().bg(0,new B.baA(x),y.H)},
$S:0}
B.baA.prototype={
$1(d){return this.a.amF()},
$S:12}
B.baF.prototype={
$1(d){return A.fn(!0,A.H(this.a,C.n,C.h,C.H),C.P,!0)},
$S:155}
B.baX.prototype={
$2(d,e){if(!d)this.a.J6()},
$S:232}
B.bHJ.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c9i(A.a0(u,u,C.k,u,u,new A.ad(u,u,A.c1(C.t.b5(t*(1-s)),3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.ad(u,u,A.c1(C.t,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.eS(C.X,A.a([s,w,e],y.p),C.i,C.bs,u)},
$S:1103}
B.bUL.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aK(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1104}
B.aYh.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYi.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aPf(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYj.prototype={
$1(d){var x
if(d===D.Os){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYg.prototype={
$0(){var x=this.a
if(x.ay){x.CJ()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aAk.prototype={
$1(d){return this.a.a4H()},
$S:21}
B.aAl.prototype={
$0(){var x=this.a
if(!x.e)x.Gq()},
$S:0}
B.bVp.prototype={
$1(d){return d.length!==0},
$S:7}
B.aOo.prototype={
$1(d){return this.a.push(B.bZc(d))},
$S:21}
B.aOp.prototype={
$1(d){return this.a.push(B.bZc(d))},
$S:21}
B.aOl.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aOm.prototype={
$1(d){},
$S:26}
B.aOn.prototype={
$1(d){},
$S:26}
B.aOa.prototype={
$0(){return!1},
$S:34}
B.aOb.prototype={
$0(){return!1},
$S:34}
B.aOc.prototype={
$1(d){J.fB(d,new B.aO9(this.a))},
$S:164}
B.aO9.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:46}
B.aT9.prototype={
$1(d){},
$S:26}
B.aTa.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Is(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.aTb.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cCv(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c1G())switch(w.cx.a){case 0:w.cy=D.Ox
break
case 1:w.cy=D.Oy
break
case 3:w.cy=D.Oz
break
case 5:w.cy=D.Ov
break
case 6:w.cy=D.Ow
break
case 7:w.cy=D.uT
break
default:break}},
$S:33}
B.aTc.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cCw(w.iceGatheringState)},
$S:33}
B.aTd.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cES(w.signalingState)},
$S:33}
B.aTe.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cEm(w.connectionState)},
$S:33}
B.aTf.prototype={
$1(d){},
$S:33}
B.aTg.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bZc(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.V(w).i("d_<1,aA>"))
v=J.cS(w,new B.aT8(v),y.h)
u.$1(new B.T_(A.E(v,!0,v.$ti.i("aB.E")),x))}},
$S:26}
B.aT8.prototype={
$1(d){return new B.oD(d,d.id,this.a.as)},
$S:z+7}
B.aTh.prototype={
$2(d,e){var x,w,v=y.M.a(A.EF(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.k(0,J.m(w.a),w.b)}this.a.push(new B.V_(d.id,d.type,u))},
$S:1105}
B.aTl.prototype={
$1(d){var x,w="id",v=y.f.a(A.EF(d)),u=J.de(v)
if(u.aw(v,w))u.k(v,w,C.e.B(A.iL(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ir(x)},
$S:z+8}
B.aTk.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EF(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bh(j)
x=d.maxFramerate
x=x==null?o:A.bh(x)
w=d.minBitrate
w=w==null?o:A.bh(w)
v=d.numTemporalLayers
v=v==null?o:A.bh(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bh(t)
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
k=B.cei(p.h(0,"priority"))
l=k==null?D.uU:k
this.a.push(new B.It(q,r,s,u,t,v,w,x,j,l,B.cei(p.h(0,"networkPriority"))))},
$S:21}
B.aTj.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bh(v)
u=d.parameters
u=u==null?s:A.EF(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abM())},
$S:21}
B.aTm.prototype={
$1(d){var x,w,v=A.A(y.N,y.z)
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
x=$.cip()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bVx.prototype={
$1(d){return J.im(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:7}
B.aTs.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aeZ(t)
v=y.bU.c
w.push(A.hF(t,"canplay",new B.aTo(x),!1,v))
w.push(A.hF(t,"resize",new B.aTp(x),!1,v))
w.push(A.hF(t,"error",new B.aTq(t),!1,v))
w.push(A.hF(t,"ended",new B.aTr(),!1,v))
return t},
$S:157}
B.aTo.prototype={
$1(d){this.a.ap4()},
$S:21}
B.aTp.prototype={
$1(d){this.a.ap4()},
$S:21}
B.aTq.prototype={
$1(d){var x,w,v=this.a.error
A.py("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.JN.h(0,A.at(v,"code"))
x.toString
w=!J.q(A.at(v,"message"),"")?A.at(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nr(x,C.JM.h(0,A.at(v,"code")),w,null))},
$S:22}
B.aTr.prototype={
$1(d){},
$S:21}
B.aTt.prototype={
$0(){},
$S:0}
B.aTv.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTu.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIt("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bI(A.a0(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1106}
B.aHE.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.i2(w.gld(w),new B.aHD(v),w.grJ())},
$S:0}
B.aHD.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.alc()
x=x.b
x===$&&A.e()
x.ar(0)},
$S:0}
B.bey.prototype={
$1(d){},
$S:23}
B.azf.prototype={
$1(d){this.a.d8(0,this.b)},
$S:26}
B.azg.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hJ(new B.K8("Failed to connect WebSocket"))
else this.b.age(1006,"error")},
$S:26}
B.azh.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cA("data")
if(typeof x==="string")w.b=new B.JG(A.bK(x))
else if(typeof x==="object"&&A.c6o(y.m.a(x),"ArrayBuffer"))w.b=new B.Fi(A.Rm(y.R.a(x),0,null))
else throw A.l(A.am("unexpected message type: "+J.aE(x).j(0)))
v.D(0,w.bc())},
$S:22}
B.azi.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.age(d.code,d.reason)},
$S:26}
B.avM.prototype={
$1(d){var x=d.b,w=this.a
new A.d4(x,A.x(x).i("d4<1>")).dj(new B.avJ(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d4(x,A.x(x).i("d4<1>")).bps(new B.avK(d),new B.avL(w,d))
w.f.dh(0)},
$S:z+10}
B.avJ.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JG
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,w)
break $label0$0}x=d instanceof B.Fi
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,v)
break $label0$0}if(d instanceof B.FI){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ar(0)}}},
$S:z+11}
B.avK.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.af(B.c_p())
s=A.bN(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acI(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acI(new Uint8Array(A.bA(u)))
break $label1$1}t=A.aY("Cannot send "+J.aE(d).j(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.K7))throw r}},
$S:16}
B.avL.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.y9(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.K7))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.avN.prototype={
$1(d){var x,w=d instanceof A.VK?d:new B.afQ(J.m(d)),v=this.a
v.f.hJ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hl(w)
v=v.a
v===$&&A.e()
v.ar(0)},
$S:33};(function aliases(){var x=B.Gi.prototype
x.aCs=x.ar
x=B.a2I.prototype
x.aGb=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Y_.prototype,"gaoX","aoY",2)
w(v,"gami","J6",0)
w(v,"gamE","amF",1)
w(v,"gafj","Qn",0)
w(v,"gafi","Qm",0)
w(v,"gafg","Az",0)
w(v,"gafh","Gx",0)
w(v,"gafk","Qo",0)
w(v,"galn","b1R",1)
x(v=B.a5x.prototype,"gb5Y","b5Z",6)
w(v,"gb48","a4H",1)
w(B.T0.prototype,"ge3","l",0)
w(B.T3.prototype,"gb0A","b0B",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.Gi,B.ax1,B.Jd,B.a5S,B.aYf,B.a5x,B.a9h,B.aT6,B.R_,B.HA,B.aO8,B.SY,B.SZ,B.aTn,B.aej,B.YI,B.aei,B.zt,B.uA,B.K8,B.afQ,B.Is,B.bZL,B.abM,B.It,B.Ir,B.aTi,B.Cm,B.V_,B.T_,B.T1])
v(B.UB,A.fT)
w(A.zE,[B.aZq,B.bUh,B.baZ,B.baY,B.baO,B.baM,B.baP,B.baQ,B.baL,B.bap,B.bas,B.bau,B.bar,B.bav,B.baw,B.baq,B.bao,B.baJ,B.baK,B.baG,B.baH,B.bak,B.bah,B.bai,B.baj,B.ban,B.bae,B.baf,B.bal,B.bam,B.baB,B.baC,B.baD,B.baE,B.aYg,B.aAl,B.aOa,B.aOb,B.aTt,B.aTv,B.aHE,B.aHD,B.avL])
w(A.pR,[B.aZr,B.bUi,B.ax3,B.baN,B.baR,B.baS,B.baT,B.bat,B.bax,B.bay,B.baz,B.baV,B.baW,B.baI,B.baU,B.bag,B.baA,B.baF,B.bUL,B.aYh,B.aYi,B.aYj,B.aAk,B.bVp,B.aOo,B.aOp,B.aOl,B.aOm,B.aOn,B.aOc,B.aT9,B.aTa,B.aTb,B.aTc,B.aTd,B.aTe,B.aTf,B.aTg,B.aT8,B.aTl,B.aTk,B.aTj,B.aTm,B.bVx,B.aTs,B.aTo,B.aTp,B.aTq,B.aTr,B.bey,B.azf,B.azg,B.azh,B.azi,B.avM,B.avJ,B.avK,B.avN])
w(A.a2,[B.w5,B.Ly,B.T2])
w(A.a6,[B.Y_,B.a2I,B.T3])
w(A.O3,[B.baX,B.bHJ,B.aO9,B.aTh,B.aTu])
w(A.Z,[B.aia,B.X_,B.yo])
v(B.amX,B.a2I)
v(B.aT7,B.aT6)
v(B.oD,B.R_)
v(B.a9O,B.HA)
v(B.QZ,B.aO8)
v(B.abL,B.SY)
v(B.abN,B.SZ)
v(B.bZM,B.aTn)
v(B.T0,A.dA)
w(B.aej,[B.a8_,B.avI])
w(B.uA,[B.JG,B.Fi,B.FI])
v(B.K7,B.K8)
v(B.as9,B.Gi)
w(A.ajO,[B.xt,B.SX,B.xr,B.ny,B.abO,B.xs])
x(B.a2I,A.f3)})()
A.arM(b.typeUniverse,JSON.parse('{"Gi":{"ej":["1"]},"UB":{"fT":["1","2"],"fT.S":"1","fT.T":"2"},"Ly":{"a2":[],"p":[]},"w5":{"a2":[],"p":[]},"Y_":{"a6":["w5"]},"aia":{"Z":[],"p":[]},"X_":{"Z":[],"p":[]},"yo":{"Z":[],"p":[]},"amX":{"a6":["Ly"]},"oD":{"R_":[]},"a9O":{"HA":[]},"abL":{"SY":[]},"abN":{"SZ":[]},"T0":{"dA":["T1"],"b2":[]},"T2":{"a2":[],"p":[]},"T3":{"a6":["T2"]},"YI":{"ej":["1"]},"zt":{"c_o":[]},"JG":{"uA":[]},"Fi":{"uA":[]},"FI":{"uA":[]},"K8":{"bk":[]},"K7":{"bk":[]},"as9":{"ej":["@"]},"afQ":{"bk":[]}}'))
A.caL(b.typeUniverse,JSON.parse('{"Gi":1,"YI":1,"aej":1}'))
var y=(function rtii(){var x=A.aw
return{b:x("zt"),L:x("bk"),_:x("av<@>"),x:x("av<~>"),T:x("C<ak<n,J>>"),t:x("C<ak<n,@>>"),Q:x("C<HA>"),B:x("C<abM>"),O:x("C<It>"),o:x("C<V_>"),d:x("C<jq<@>>"),s:x("C<n>"),p:x("C<p>"),r:x("C<a1?>"),m:x("aA"),M:x("QH<a1?,a1?>"),l:x("F<aA>"),F:x("F<ak<n,@>>"),J:x("F<V_>"),j:x("F<@>"),I:x("F<w>"),P:x("ak<n,@>"),f:x("ak<@,@>"),E:x("R_"),G:x("HA"),h:x("oD"),R:x("qr"),a:x("bw"),K:x("a1"),W:x("Ir"),Y:x("SY"),e:x("SZ"),v:x("Cm"),Z:x("aei<a1?>"),N:x("n"),i:x("r0"),k:x("fA"),D:x("uA"),U:x("ae<n>"),g:x("d6<Jd>"),n:x("d6<~>"),V:x("be<zt>"),u:x("be<@>"),w:x("be<~>"),bU:x("Y6<aA>"),C:x("pl<aA>"),cF:x("aD<zt>"),c:x("aD<@>"),d4:x("aD<~>"),q:x("Eh"),y:x("J"),z:x("@"),S:x("w"),A:x("aA?"),cO:x("ak<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qy=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a54=new B.a5S(C.bP)
D.a8p=new A.S(8,20,8,20)
D.abz=new A.eO(1,C.bk,C.vM,null)
D.Bp=new A.a9(57639,"MaterialIcons",null,!1)
D.adi=new A.a9(58337,"MaterialIcons",null,!1)
D.adj=new A.a9(58341,"MaterialIcons",null,!1)
D.adr=new A.a9(58721,"MaterialIcons",null,!0)
D.adw=new A.a9(58888,"MaterialIcons",null,!1)
D.ady=new A.a9(59048,"MaterialIcons",null,!1)
D.adz=new A.a9(59049,"MaterialIcons",null,!1)
D.ag0=new A.ao(C.rT,null,C.f,null,null)
D.ag_=new A.ao(C.rT,28,C.f,null,null)
D.adE=new A.a9(61044,"MaterialIcons",null,!1)
D.agb=new A.ao(D.adE,null,C.f,null,null)
D.BC=new A.a9(58923,"MaterialIcons",null,!1)
D.age=new A.ao(D.BC,null,C.f,null,null)
D.agd=new A.ao(D.BC,20,C.f,null,null)
D.asJ=A.a(x([1,2,4,8,16]),A.aw("C<w>"))
D.Eg=A.a(x([]),y.Q)
D.K4=new A.fI("FlutterWebRTC.Method",C.be,null)
D.aJn=new B.ny(0,"RTCIceConnectionStateNew")
D.aJo=new B.ny(1,"RTCIceConnectionStateChecking")
D.aJp=new B.ny(2,"RTCIceConnectionStateCompleted")
D.aJq=new B.ny(3,"RTCIceConnectionStateConnected")
D.aJr=new B.ny(4,"RTCIceConnectionStateCount")
D.Os=new B.ny(5,"RTCIceConnectionStateFailed")
D.aJs=new B.ny(6,"RTCIceConnectionStateDisconnected")
D.Ot=new B.ny(7,"RTCIceConnectionStateClosed")
D.Ou=new B.SX(0,"RTCIceGatheringStateNew")
D.aJt=new B.SX(1,"RTCIceGatheringStateGathering")
D.aJu=new B.SX(2,"RTCIceGatheringStateComplete")
D.uT=new B.xr(0,"RTCPeerConnectionStateClosed")
D.Ov=new B.xr(1,"RTCPeerConnectionStateFailed")
D.Ow=new B.xr(2,"RTCPeerConnectionStateDisconnected")
D.Ox=new B.xr(3,"RTCPeerConnectionStateNew")
D.Oy=new B.xr(4,"RTCPeerConnectionStateConnecting")
D.Oz=new B.xr(5,"RTCPeerConnectionStateConnected")
D.OA=new B.xs(0,"veryLow")
D.uU=new B.xs(1,"low")
D.OB=new B.xs(2,"medium")
D.OC=new B.xs(3,"high")
D.aJv=new B.xt(0,"RTCSignalingStateStable")
D.aJw=new B.xt(1,"RTCSignalingStateHaveLocalOffer")
D.aJx=new B.xt(2,"RTCSignalingStateHaveRemoteOffer")
D.aJy=new B.xt(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aJz=new B.xt(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OD=new B.xt(5,"RTCSignalingStateClosed")
D.aJA=new B.T1(0,0,0)
D.uV=new B.abO(0,"RTCVideoViewObjectFitContain")
D.OE=new B.abO(1,"RTCVideoViewObjectFitCover")
D.we=new A.z(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aR7=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c0x=null
$.c9M=!1
$.c7T=1
$.cFh=A.T(["very-low",D.OA,"low",D.uU,"medium",D.OB,"high",D.OC],y.N,A.aw("xs"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cJ8","av8",()=>new B.aT7())
x($,"cH9","c1G",()=>C.c.q(A.at(A.at(A.at(A.c1k(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cOd","cip",()=>A.T([D.OA,"very-low",D.uU,"low",D.OB,"medium",D.OC,"high"],A.aw("xs"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"0IKRMC0NiF4wu4Gne/uER+Lqe6o=");