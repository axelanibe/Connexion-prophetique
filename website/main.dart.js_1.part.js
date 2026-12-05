((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gj:function Gj(){},Uy:function Uy(d){this.$ti=d},aZk:function aZk(d){this.a=d},aZl:function aZl(d,e){this.a=d
this.b=e},
ccT(d){var x
B.bTv()
if(d.length===0)return
x=A.bL(new B.bUc(d))
self.window.addEventListener("beforeunload",x)
$.c0p=new B.bUb(x)},
bTv(){var x=$.c0p
if(x!=null)x.$0()
$.c0p=null},
bUc:function bUc(d){this.a=d},
bUb:function bUb(d){this.a=d},
awY(d){var x,w,v=new B.awZ(),u=J.N(d),t=u.h(d,"id")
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
return new B.awX(t,x,w)},
bZO(d){var x,w,v,u=J.N(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.k4(t,y.N,y.z):C.aQ
if(u.h(d,"cree_le")!=null)A.ci(J.m(u.h(d,"cree_le")))
return new B.Je(s,x,w,v)},
cl5(d){var x,w,v,u,t,s,r=J.N(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a5n
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.k4(s,u,t))}return new B.a5P(x)},
cdM(d){var x=J.N(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pv(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.ao8(w,v)},
cAu(d){var x,w,v=J.N(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aoc(u,A.jy(w)?w:null,v)},
awX:function awX(d,e,f){this.a=d
this.c=e
this.w=f},
awZ:function awZ(){},
Je:function Je(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5P:function a5P(d){this.a=d},
aut(d){return B.cBr(d)},
cBr(d){var x=0,w=A.k(y.y),v
var $async$aut=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aut,w)},
c52(d,e,f,g,h,i,j,k,l,m){return new B.w3(f,m,h,l,i,d,j,k,e,g,null)},
ca_(d,e,f,g,h,i,j,k,l,m,n){return new B.ai5(e,g,f,d,n,k,j,i,h,l,m,null)},
cbO(d,e){var x=null
return new A.P(C.mP,A.e(d.toUpperCase(),x,2,C.Y,x,x,A.O(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
w3:function w3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XX:function XX(d,e){var _=this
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
baT:function baT(d){this.a=d},
baS:function baS(){},
baH:function baH(d){this.a=d},
baI:function baI(d){this.a=d},
baG:function baG(d){this.a=d},
baJ:function baJ(d){this.a=d},
baK:function baK(){},
baL:function baL(d){this.a=d},
baF:function baF(d,e){this.a=d
this.b=e},
baM:function baM(){},
baN:function baN(d){this.a=d},
baj:function baj(d){this.a=d},
bam:function bam(d){this.a=d},
ban:function ban(d){this.a=d},
bao:function bao(d){this.a=d},
bal:function bal(d){this.a=d},
bap:function bap(d){this.a=d},
baq:function baq(d){this.a=d},
bar:function bar(d){this.a=d},
bak:function bak(d,e){this.a=d
this.b=e},
bas:function bas(){},
bat:function bat(d){this.a=d},
baP:function baP(d){this.a=d},
baQ:function baQ(d){this.a=d},
bai:function bai(d){this.a=d},
baD:function baD(d){this.a=d},
baE:function baE(d){this.a=d},
baA:function baA(d,e){this.a=d
this.b=e},
baB:function baB(d){this.a=d},
baC:function baC(d){this.a=d},
baO:function baO(){},
bae:function bae(d,e){this.a=d
this.b=e},
bab:function bab(d,e){this.a=d
this.b=e},
bac:function bac(d){this.a=d},
bad:function bad(d,e){this.a=d
this.b=e},
bah:function bah(d){this.a=d},
baa:function baa(d){this.a=d},
ba8:function ba8(d){this.a=d},
ba9:function ba9(d,e){this.a=d
this.b=e},
baf:function baf(){},
bag:function bag(){},
bav:function bav(d){this.a=d},
baw:function baw(d){this.a=d},
bax:function bax(d){this.a=d},
bay:function bay(d){this.a=d},
bau:function bau(d){this.a=d},
baz:function baz(d){this.a=d},
baR:function baR(d){this.a=d},
ai5:function ai5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
WX:function WX(d,e){this.c=d
this.a=e},
yn:function yn(d,e,f,g,h,i){var _=this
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
amS:function amS(d,e){var _=this
_.d=$
_.e5$=d
_.bd$=e
_.c=_.a=null},
bHD:function bHD(d,e){this.a=d
this.b=e},
a2F:function a2F(){},
cEs(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
cd2(d){var x=new B.bUF(),w=J.N(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aI(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bUF:function bUF(){},
aYc:function aYc(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aYe:function aYe(d){this.a=d},
aYf:function aYf(d){this.a=d},
aYg:function aYg(d){this.a=d},
aYd:function aYd(d){this.a=d},
a5u:function a5u(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aAf:function aAf(d){this.a=d},
aAg:function aAg(d){this.a=d},
cdi(d){var x=y.U,w=A.F(new A.ae(A.a(d.split(" "),y.s),new B.bVj(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gS(w),0).toUpperCase()
return(J.p(C.b.gS(w),0)+J.p(C.b.gaw(w),0)).toUpperCase()},
bVj:function bVj(){},
a9d:function a9d(){this.a=null},
aT4:function aT4(){},
oB:function oB(d,e,f){this.e=d
this.a=e
this.b=f},
aOk:function aOk(d){this.a=d},
aOl:function aOl(d){this.a=d},
bZ4(d){var x=new B.a9K(d)
x.aHn(d)
return x},
a9K:function a9K(d){this.d=d
this.c=null},
aOh:function aOh(d){this.a=d},
aOi:function aOi(d){this.a=d},
aOj:function aOj(d){this.a=d},
QX:function QX(){},
aO6:function aO6(){},
aO7:function aO7(){},
aO8:function aO8(d){this.a=d},
aO5:function aO5(d){this.a=d},
cqo(d,e){var x=y.N
x=new B.abG(d,e,A.B(x,y.E),A.B(x,y.z))
x.aHx(d,e)
return x},
abG:function abG(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aT6:function aT6(d){this.a=d},
aT7:function aT7(d){this.a=d},
aT8:function aT8(d){this.a=d},
aT9:function aT9(d){this.a=d},
aTa:function aTa(d){this.a=d},
aTb:function aTb(d){this.a=d},
aTc:function aTc(d){this.a=d},
aTd:function aTd(d){this.a=d},
aT5:function aT5(d){this.a=d},
aTe:function aTe(d){this.a=d},
cqr(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.X(x).i("d_<1,aA>"))
x=J.cS(x,new B.aTi(),y.W)
return A.F(x,!0,x.$ti.i("aB.E"))},
cqq(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aTh(w))
return w},
cqp(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aTg(w))
return w},
aTi:function aTi(){},
aTh:function aTh(d){this.a=d},
aTg:function aTg(d){this.a=d},
abI:function abI(d){this.a=d},
aTj:function aTj(){},
bZE:function bZE(d){this.a=d},
cCO(){return C.b.n2(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bVr())!==-1},
bVr:function bVr(){},
c7L(){var x=A.a([],y.d),w=$.c7M
$.c7M=w+1
return new B.SY(w,x,D.aKb,$.ag())},
SY:function SY(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aTp:function aTp(d){this.a=d},
aTl:function aTl(d){this.a=d},
aTm:function aTm(d){this.a=d},
aTn:function aTn(d){this.a=d},
aTo:function aTo(){},
bZF(d,e,f){return new B.T_(d,f,e,null)},
T_:function T_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
T0:function T0(){this.c=this.a=null},
aTq:function aTq(){},
aTs:function aTs(d){this.a=d},
aTr:function aTr(d){this.a=d},
c5H(d,e,f,g){var x,w={}
w.a=d
x=new B.a7X(g.i("a7X<0>"))
x.aH3(e,f,w,g)
return x},
a7X:function a7X(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHz:function aHz(d,e){this.a=d
this.b=e},
aHy:function aHy(d){this.a=d},
YF:function YF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bes:function bes(){},
aed:function aed(d){this.b=this.a=$
this.$ti=d},
aee:function aee(){},
bXN(d,e){return B.ck8(d,e)},
ck8(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bXN=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Yo("ws")&&!d.Yo("wss"))throw A.l(A.fh(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zs(r,A.iG(null,null,null,!1,y.D))
u=new A.aD($.aI,y.cF)
p=new A.be(u,y.V)
if(J.q(r.readyState,1))p.d8(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hJ(new B.K8("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pj(r,"open",!1,y.C).gS(0).bg(0,new B.aza(p,q),y.H)
t=y.C
s=y.H
new A.pj(r,"error",!1,t).gS(0).bg(0,new B.azb(p,q),s)
A.hF(r,"message",new B.azc(q),!1,y.m)
new A.pj(r,"close",!1,t).gS(0).bg(0,new B.azd(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bXN,w)},
zs:function zs(d,e){this.a=d
this.b=e},
aza:function aza(d,e){this.a=d
this.b=e},
azb:function azb(d,e){this.a=d
this.b=e},
azc:function azc(d){this.a=d},
azd:function azd(d,e){this.a=d
this.b=e},
c_h(){return new B.K7("Connection Closed")},
uz:function uz(){},
JG:function JG(d){this.a=d},
Fj:function Fj(d){this.a=d},
FJ:function FJ(d,e){this.a=d
this.b=e},
K8:function K8(d){this.a=d},
K7:function K7(d){this.a=d},
cjs(d){var x=null,w=$.aI,v=new B.aed(y.Z),u=y.X,t=A.iG(x,x,x,!0,u),s=A.iG(x,x,x,!0,u)
v.a=B.c5H(new A.d4(s,A.x(s).i("d4<1>")),new A.M2(t),!0,u)
v.b=B.c5H(new A.d4(t,A.x(t).i("d4<1>")),new A.M2(s),!1,u)
v=new B.avD(new A.be(new A.aD(w,y.d4),y.w),v)
v.aGO(d)
return v},
avD:function avD(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avH:function avH(d){this.a=d},
avE:function avE(d){this.a=d},
avF:function avF(d){this.a=d},
avG:function avG(d,e){this.a=d
this.b=e},
avI:function avI(d){this.a=d},
as4:function as4(d,e){this.b=d
this.a=e},
afL:function afL(d){this.a=d},
cCn(d){switch(d){case"new":return D.aJZ
case"checking":return D.aK_
case"connected":return D.aK1
case"completed":return D.aK0
case"failed":return D.Ou
case"disconnected":return D.aK3
case"closed":return D.Ov
case"count":return D.aK2}return D.Ov},
cCo(d){switch(d){case"new":return D.Ow
case"gathering":return D.aK4
case"complete":return D.aK5}return D.Ow},
cEJ(d){switch(d){case"stable":return D.aK6
case"have-local-offer":return D.aK7
case"have-local-pranswer":return D.aK9
case"have-remote-offer":return D.aK8
case"have-remote-pranswer":return D.aKa
case"closed":return D.OF}return D.OF},
cEd(d){switch(d){case"new":return D.Oz
case"connecting":return D.OA
case"connected":return D.OB
case"closed":return D.uU
case"disconnected":return D.Oy
case"failed":return D.Ox}return D.uU},
ceb(d){if(d==null)return null
return $.cF8.h(0,d)},
xq:function xq(d,e){this.a=d
this.b=e},
SU:function SU(d,e){this.a=d
this.b=e},
xo:function xo(d,e){this.a=d
this.b=e},
nv:function nv(d,e){this.a=d
this.b=e},
abJ:function abJ(d,e){this.a=d
this.b=e},
xp:function xp(d,e){this.a=d
this.b=e},
aT3:function aT3(){},
QY:function QY(){},
HB:function HB(){},
aO4:function aO4(){},
It:function It(d,e,f){this.a=d
this.b=e
this.c=f},
SV:function SV(){},
bZD:function bZD(){},
abH:function abH(){},
Iu:function Iu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Is:function Is(d){this.b=d},
aTf:function aTf(d){this.d=d},
SW:function SW(){},
aTk:function aTk(){},
Cn:function Cn(d,e){this.a=d
this.b=e},
UX:function UX(d,e,f){this.a=d
this.b=e
this.d=f},
SX:function SX(d,e){this.b=d
this.c=e},
SZ:function SZ(d,e,f){this.a=d
this.b=e
this.c=f},
c0K(){var x=0,w=A.k(y.H),v
var $async$c0K=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c0K,w)},
bYH(d){var x=0,w=A.k(y.y)
var $async$bYH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bYH,w)},
aa1(d){var x=0,w=A.k(y.H),v
var $async$aa1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b2M("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$aa1)
case 2:return A.i(null,w)}})
return A.j($async$aa1,w)},
aQ8(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aQ8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.k4(y.f.a(A.EG(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.V6(0,u),$async$aQ8)
case 5:case 4:v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aQ8,w)},
b2M(d,e,f,g){return B.ctP(d,e,f,g,f.i("0?"))},
ctP(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b2M=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b2L(),$async$b2M)
case 3:v=D.K5.c9(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2M,w)},
b2L(){var x=0,w=A.k(y.H),v,u
var $async$b2L=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c9F?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.K5.c9("initialize",A.T(["options",A.B(v,u)],v,u),!1,y.H),$async$b2L)
case 4:$.c9F=!0
case 3:return A.i(null,w)}})
return A.j($async$b2L,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gj.prototype={
D(d,e){this.a.D(0,e)},
dU(d,e){this.a.dU(d,e)},
ar(d){return this.a.ar(0)},
$iej:1}
B.Uy.prototype={
kI(d){var x=A.cz("subscription"),w=A.iG(new B.aZk(x),null,null,!0,this.$ti.y[1])
x.b=d.i2(new B.aZl(this,w),w.gq7(w),w.grI())
return new A.d4(w,A.x(w).i("d4<1>"))}}
B.awX.prototype={}
B.Je.prototype={}
B.a5P.prototype={}
B.w3.prototype={
T(){return new B.XX(A.b9(y.N),C.U)}}
B.XX.prototype={
a_(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a5()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.aYc(B.c7L(),B.c7L())
p.d!==$&&A.aH()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a5u(new A.d6(o,o,y.g),new A.d6(o,o,y.n))
p.e!==$&&A.aH()
p.e=v
x.ch=new B.baT(p)
p.fy=!0
p.fx!==$&&A.aH()
p.fx=new B.a9d()
u=w.x
if(u!=null){t=$.j8()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.j8()
t=p.r
s=w.e
q=w.d
u.bjv(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TQ()
return}if(x.f)p.Rf()
p.rf()},
Rf(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Rf=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.d()
x=3
return A.c(t.ti("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Rf)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Rf,w)},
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
w===$&&A.d()
w.ea()
if(x.fy)w.hs()
w=$.j8()
if(!(w.r&&w.a===x.r&&!x.y)){B.bTv()
w=x.d
w===$&&A.d()
w.hs()
w=x.e
w===$&&A.d()
w.LH()}x.ab()},
TQ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.gtl()
o=$.j8()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.d()
m=n.b
m=m==null?null:m.po(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aT(o,0,!1).ez(m)}B.ccT(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bi("/messagerie/appels/"+s.r+"/signaux"),$async$TQ)
case 7:r=e
for(o=J.ab(r),m=s.f;o.t();){q=o.gH(o)
p=B.bZO(q)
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
break}n.f=new B.baH(s)
n.r=new B.baI(s)
n.w=new B.baJ(s)
s.z=!0
if(o)s.p(new B.baK())
s.dx=A.j2(C.cp,new B.baL(s))
o=s.e
o===$&&A.d()
n=o.r
s.dy=new A.bS(n,A.x(n).i("bS<1>")).dj(s.gaoV())
o=o.w
s.fr=new A.bS(o,A.x(o).i("bS<1>")).dj(new B.baM())
s.cy=A.j2(C.eg,new B.baN(s))
s.wY()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TQ,w)},
aPl(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.de(C.eh,new B.baj(this))},
rf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rf=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rf)
case 10:r=e
j=s.r=B.awY(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.DL(j.c),$async$rf)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.j8()
i.bji(j)
B.ccT(s.r)
if(s.a.f)i.Wn()
q=B.awY(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.m_(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.gtl()
g="ice"
s.a.toString
j=$.al()
p=j.Xe()
o=s.Iq()
x=12
return A.c(p,$async$rf)
case 12:n=e
m=B.cl5(n)
x=15
return A.c(o,$async$rf)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.bam(s))
x=16
return A.c(A.i6(C.k8,null,y.z),$async$rf)
case 16:if(s.c==null){x=1
break}s.m_(null)
x=1
break
case 14:s.aPl()
g="webrtc"
j=s.d
j===$&&A.d()
x=17
return A.c(j.vM(A.T(["iceServers",m.a],y.N,y.z),!1),$async$rf)
case 17:j.f=new B.ban(s)
j.r=new B.bao(s)
j.w=new B.bap(s)
if(s.c==null){x=1
break}s.p(new B.baq(s))
i.bpU()
s.dx=A.j2(C.cp,new B.bar(s))
j=s.e
j===$&&A.d()
i=j.r
s.dy=new A.bS(i,A.x(i).i("bS<1>")).dj(s.gaoV())
i=j.w
s.fr=new A.bS(i,A.x(i).i("bS<1>")).dj(new B.bas())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.ar(l)!==0){s.a.toString
$.al()
j.VV(C.c.pk("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j2(C.eg,new B.bat(s))
s.wY()
u=2
x=6
break
case 4:u=3
f=t
k=A.a6(f)
if(s.c==null){x=1
break}A.px().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.azh(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ch?k.a:s.aZX(g)
j.C(y.q).f.K(A.Q(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.m_(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rf,w)},
aZX(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Iq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Iq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1J(),$async$Iq)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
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
a1J(){var x=0,w=A.k(y.y),v,u=this
var $async$a1J=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.aut(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1J,w)},
wY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bi("/messagerie/appels/"+s.r+"/signaux"),$async$wY)
case 7:r=e
for(p=J.ab(r);p.t();){q=p.gH(p)
s.aoW(B.bZO(q))}u=2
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
return A.j($async$wY,w)},
aoW(d){var x,w,v,u,t=this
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
v=B.cdM(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.V5(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bg(0,new B.baP(t),y.a).h4(new B.baQ(t))
break
case"candidat_ice":u=B.cAu(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.V0(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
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
q===$&&A.d()
x=9
return A.c(q.q0(),$async$H9)
case 9:if(e)if(s.c!=null&&!s.y)s.p(new B.bai(s))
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
q===$&&A.d()
x=14
return A.c(q.Df(),$async$H9)
case 14:r=e
if(s.c!=null&&!s.y)s.Ru("offre",r)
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
Ji(d){return this.b6O(d)},
b6O(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ji=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cdM(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.d()
x=9
return A.c(q.q0(),$async$Ji)
case 9:if(f)if(s.c!=null&&!s.y)s.p(new B.baD(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.p(new B.baE(s))
$.j8().auW("video")}u=11
q=s.d
q===$&&A.d()
x=14
return A.c(q.Dg(A.T(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ji)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Tk()
s.Ru("reponse",r)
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
Tk(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Tk=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.d()
t.ea()
u.p(new B.baA(u,!1))
t=$.j8()
t.bs_()
s=u.Q
t.a9T(u.as,s)
B.c0K()
case 1:return A.i(v,w)}})
return A.j($async$Tk,w)},
wT(d,e,f){return this.aR0(d,e,f)},
Ru(d,e){return this.wT(d,e,!0)},
aR0(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wT=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.asV(t.r,e,d),$async$wT)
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
return A.j($async$wT,w)},
J6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$J6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.d()
r.ea()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.M2(r,"termine"),$async$J6)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bTv()
$.j8().Oe()
r=s.c
if(r!=null)A.S(r,!1).cg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J6,w)},
amD(){var x=this
if(!x.x||x.y)return
$.j8().btw()
x.p(new B.baB(x))
$.aV.aZ$.push(new B.baC(x))},
m_(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.d()
x.ea()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.M2(x,"termine").h4(new B.baO())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.Q(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bTv()
$.j8().Oe()
x=v.c
if(x!=null)A.S(x,!1).cg()},
Qm(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qm=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a0M(u),$async$Qm)
case 2:if(v.c!=null)v.p(new B.bae(v,u))
$.j8().a9T(v.as,u)
return A.i(null,w)}})
return A.j($async$Qm,w)},
Ql(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ql=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Qg(!v.as),$async$Ql)
case 2:u=$.j8()
t=v.Q
u.a9T(v.as,t)
return A.i(null,w)}})
return A.j($async$Ql,w)},
Qg(d){return this.aJk(d)},
aJk(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Qg=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.FN(d),$async$Qg)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a6(o)
A.px().$1("Appel : haut-parleur impossible : "+A.azh(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.bab(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Qg,w)},
Az(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Az=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.d()
x=5
return A.c(t.CD(),$async$Az)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.Q(null,null,null,null,null,C.i,null,A.e(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Po(!0),$async$Az)
case 6:if(u.c==null||u.y){x=1
break}u.p(new B.bac(u))
$.j8().auV(!0)
u.Ru("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.d()
x=7
return A.c(t.Po(q),$async$Az)
case 7:if(u.c!=null)u.p(new B.bad(u,q))
$.j8().auV(q)
case 1:return A.i(v,w)}})
return A.j($async$Az,w)},
Gx(){var x=0,w=A.k(y.H),v=this,u
var $async$Gx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Ve(),$async$Gx)
case 2:return A.i(null,w)}})
return A.j($async$Gx,w)},
aod(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.j8()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bF(C.d.j(C.d.aq(x,60)),2,"0")+":"+C.c.bF(C.d.j(C.d.ak(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Qn(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Qn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.Q(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.CD(),$async$Qn)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.Q(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.bah(u))
$.j8().auW("video")
u.Ru("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Qn,w)},
Gg(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Gg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.PL(),$async$Gg)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bY(s)?A.b("Statistiques indisponibles pour cet appel."):B.cd2(s)
t=u.c
t.toString
x=4
return A.c(A.bD(null,null,!0,null,new B.baa(r),t,null,!0,y.H),$async$Gg)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Gg,w)},
GA(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$GA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.CJ(),$async$GA)
case 5:if(u.c!=null)u.p(new B.baf())
x=1
break
case 4:x=6
return A.c(t.zd(),$async$GA)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.Q(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.bag())
case 1:return A.i(v,w)}})
return A.j($async$GA,w)},
b1O(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.agM,u,new B.bav(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e4,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.b3(x?D.ae3:D.adZ,C.f,u,u)
t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.baw(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e4,u,u,u),u,u))}if(v.x){t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.agJ,u,new B.bax(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e4,u,u,u),u,u))
t.push(A.b6(!1,u,u,u,!0,u,u,!0,!1,D.agy,u,new B.bay(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e4,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.eh(D.qy,new B.baz(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.po(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ek(p,B.bZF(o.e,!1,D.OG),C.t,!1,p,q.gaff(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aV)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bK(A.H(A.a([new B.Ly(x,v,u,56,p),C.Q,B.cbO(x,22),C.u,A.e(q.aod(),p,p,p,p,p,D.wf,p,p,p)],y.p),C.n,C.h,C.I),p,p)}x=A.a([A.ab7(0,x)],y.p)
if(q.ch)x.push(A.h1(p,A.mV(A.R(12),B.bZF(o.d,!0,D.OG),C.b1),160,p,p,16,16,110))
if(q.ch)x.push(A.h1(p,new A.au(36,36,A.aM(!1,D.agL,C.k,p,C.o,p,p,p,p,q.gaff(),p,A.cp(C.a5k,p,p,p,p,C.P,C.cC,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.h1(p,new B.WX(q.gamC(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.h1(24,B.ca_(q.ay,!0,v,o,q.gafi(),q.gafe(),q.gafg(),q.gafh(),q.galk(),q.gamg(),!0),p,p,0,0,p,p))
x=A.eS(C.bx,x,C.i,C.bs,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.h1(p,A.oF(B.bZF(o.e,!1,D.uW),0),1,p,0,p,0,1))
if(q.x)v.push(A.h1(p,new B.WX(q.gamC(),p),p,p,16,p,16,p))
o=B.cbO(q.a.e,24)
u=A.e(q.aod(),p,p,p,p,p,D.wf,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ap(A.bK(new B.Ly(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.Q,o,C.u,new A.P(C.mP,u,p),t,B.ca_(q.ay,!1,r,s,q.gafi(),q.gafe(),q.gafg(),q.gafh(),q.galk(),q.gamg(),q.x),C.Q],x),C.n,C.h,C.j))
v=A.eS(C.bx,v,C.i,C.bs,p)
o=v}return A.aSi(w,A.e3(p,C.l,A.fo(!0,o,C.P,!0),p,p,p),new B.baR(q),y.K)}}
B.ai5.prototype={
A(d){var x,w,v=this,u=null,t=A.R(28),s=A.ap(new B.yn(C.rX,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ae5:D.ae6,q=A.b("Appel vid\xe9o")
r=A.ap(new B.yn(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.adR:D.adQ
w=y.p
q=A.aa(A.a([s,r,A.ap(new B.yn(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.j)
x=A.b("Plus")
return A.a0(u,A.H(A.a([q,C.Q,A.aa(A.a([A.ap(new B.yn(C.Bs,!1,x,v.r?v.Q:u,u,u),1),A.ap(new B.yn(D.Bn,!1,A.b("Terminer"),v.as,C.eb,u),1),D.ac5],w),C.n,C.h,C.j)],w),C.n,C.h,C.I),C.k,u,u,new A.ad(D.qy,u,u,t,u,u,C.x),u,u,u,C.AD,D.a8V,u,u,u)}}
B.WX.prototype={
A(d){var x=null
return A.H(A.a([new A.au(48,48,A.aM(!1,D.agx,C.k,x,C.o,x,x,x,x,this.c,x,A.cp(C.jX,x,x,x,x,C.P,C.cC,x,x)),x),C.ag,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.QI,x,x,x)],y.p),C.n,C.h,C.I)}}
B.yn.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.jX
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cp(s,t,t,t,t,C.P,C.cC,t,t)
return A.oF(A.H(A.a([new A.au(72,72,A.aM(!1,A.b3(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.u,A.e(u.e,t,t,t,t,t,D.aRN,C.a9,t,t)],y.p),C.n,C.h,C.I),w)}}
B.Ly.prototype={
T(){return new B.amS(null,null)}}
B.amS.prototype={
a_(){var x,w=this
w.a5()
x=A.c6(null,A.cJ(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NY(0,!0)
w.d!==$&&A.aH()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cJ(0,0,x?1100:2400,0)
w.NY(0,!0)}},
l(){var x=this.d
x===$&&A.d()
x.l()
this.aG8()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.kc(v,x,v,v,t):A.kc(C.r,v,A.e(B.cdi(u.c),v,v,v,v,v,A.O(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.au(r,r,A.i0(q,new B.bHD(w,s),u),v)}}
B.a2F.prototype={
l(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.gf5())
x.bd$=null
x.ab()},
bK(){this.cD()
this.cu()
this.f6()}}
B.aYc.prototype={
ED(d){return this.brH(!1)},
brH(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$ED=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.io(0),$async$ED)
case 3:$.av3()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.QX().zN(0,A.T(["audio",r,"video",!1],s,y.z)),$async$ED)
case 4:q=f
u.b=q
t.sA0(0,q)
case 1:return A.i(v,w)}})
return A.j($async$ED,w)},
vM(d,e){return this.bsv(d,!1)},
bsv(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vM=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.io(0),$async$vM)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.ED(!1),$async$vM)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.av3().a7T(d,A.B(y.N,y.z)),$async$vM)
case 6:t=v.a=g
s=u.FC(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.UY(0,p,u),$async$vM)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.BS(),$async$vM)
case 11:t.e=new B.aYe(v)
t.Q=new B.aYf(v)
t.d=new B.aYg(v)
return A.i(null,w)}})
return A.j($async$vM,w)},
aPc(d){var x,w,v,u=this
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
m=m==null?null:m.OR(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aQ8(n,s),$async$Gr)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a6(l)
A.px().$1("Appel : volume distant impossible : "+A.azh(A.t(r)))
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
l.h(0,"reducedSize")}B.cqr(o)
m=B.cqq(o)
B.cqp(o)
r=new B.aTf(m)
q=r.d
if(q==null||J.ar(q)===0){x=1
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
return A.c(s.W5(0),$async$Df)
case 3:t=e
x=4
return A.c(s.FP(0,t),$async$Df)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Df,w)},
Dg(d){return this.biy(d)},
biy(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Dg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.FS(0,new B.Cn(d.h(0,"sdp"),d.h(0,"type"))),$async$Dg)
case 3:x=4
return A.c(s.W2(0),$async$Dg)
case 4:t=f
x=5
return A.c(s.FP(0,t),$async$Dg)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Dg,w)},
V5(d){return this.bet(d)},
bet(d){var x=0,w=A.k(y.H),v=this,u
var $async$V5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.FS(0,new B.Cn(d.h(0,"sdp"),d.h(0,"type"))),$async$V5)
case 2:return A.i(null,w)}})
return A.j($async$V5,w)},
V0(d){return this.bed(d)},
bed(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$V0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.UT(new B.It(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eK(d.h(0,"sdpMLineIndex")))),$async$V0)
case 3:case 1:return A.i(v,w)}})
return A.j($async$V0,w)},
a0M(d){return this.aAp(d)},
aAp(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a0M=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OR(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slk(0,t)
return A.i(null,w)}})
return A.j($async$a0M,w)},
FN(d){return this.aAe(d)},
aAe(d){var x=0,w=A.k(y.H),v=this
var $async$FN=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aa1(d),$async$FN)
case 2:v.CW=d
x=3
return A.c(v.Gr(),$async$FN)
case 3:return A.i(null,w)}})
return A.j($async$FN,w)},
Po(d){return this.aA6(d)},
aA6(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Po=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.po(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slk(0,d)
return A.i(null,w)}})
return A.j($async$Po,w)},
Ve(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ve=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.po(0)
if(s==null)s=D.Eg
if(s.length===0){x=1
break}x=3
return A.c(B.bYH(C.b.gS(s)),$async$Ve)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ve,w)},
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
$.av3()
m=y.N
l=y.S
x=7
return A.c(new B.QX().zN(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$q0)
case 7:r=a2
q=J.c3_(r)
if(J.ar(q)===0){v=!1
x=1
break}p=J.fD(q)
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
return A.c(J.ciA(e,p,m),$async$q0)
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
m=m==null?null:J.c2Z(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3L(n)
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
$.av3()
x=7
return A.c(new B.QX().Fq(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$zd)
case 7:q=a3
p=J.c3_(q)
if(J.ar(p)===0){v=!1
x=1
break}o=J.fD(p)
l=s.b
k=l==null?null:l.po(0)
n=k==null?D.Eg:k
s.ax=J.ar(n)!==0?J.fD(n):null
x=8
return A.c(r.a_g(o),$async$zd)
case 8:s.at=q
s.ay=!0
s.d.sA0(0,q)
x=9
return A.c(s.BS(),$async$zd)
case 9:o.c=new B.aYd(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c2Z(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3L(m)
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
return A.c(r.a_g(q),$async$CJ)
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
i=J.a3L(p)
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
PL(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PL=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aQ
x=1
break}u=4
x=7
return A.c(J.cj0(o),$async$PL)
case 7:r=e
q=B.cEs(r,s.Q)
s.Q=q
A.px().$1("Appel : statistiques : "+B.cd2(q))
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
return A.j($async$PL,w)},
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
k=J.a3L(r)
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
return A.c(B.aa1(!1),$async$hs)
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
k=J.a3L(q)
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
B.a5u.prototype={
gbgI(){return this.b!=null&&!this.e},
VV(d,e){return this.bgJ(d,e)},
bgJ(d,e){var x=0,w=A.k(y.H),v=this
var $async$VV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Gq(),$async$VV)
case 2:return A.i(null,w)}})
return A.j($async$VV,w)},
Gq(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Gq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ar(r)===0){x=1
break}u=4
q=B.cjs(B.bXN(A.cq(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Gq)
case 7:s.f=0
p=s.y
if(p!=null&&J.ar(p)!==0)try{o=y.N
q.gkp().a.D(0,C.a8.fw(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.d4(o,A.x(o).i("d4<1>")).bE(s.gb5V(),!0,s.gb45(),new B.aAf(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4F()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Gq,w)},
b5W(d){var x,w,v,u
try{x=C.a8.di(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bZO(w))}catch(u){}},
a4F(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.atc[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.de(A.cJ(0,0,0,x),new B.aAg(w))},
LH(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$LH=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cY(s,y.H),$async$LH)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkp().ar(0)
x=7
return A.c(y._.b(s)?s:A.cY(s,y.z),$async$LH)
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
return A.j($async$LH,w)}}
B.a9d.prototype={
ti(d){return this.bp3(d)},
bp3(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$ti=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a4k():r).aS(0),$async$ti)
case 6:r=t.a
r.toString
x=7
return A.c(r.wg(A.vx(A.cq("asset:///"+d,0,null),null,null),null,!0),$async$ti)
case 7:x=8
return A.c(t.a.jd(C.JJ),$async$ti)
case 8:x=9
return A.c(t.a.iy(1),$async$ti)
case 9:x=10
return A.c(t.a.ed(0),$async$ti)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a6(p)
A.px().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$ti,w)},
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
B.aT4.prototype={
a7T(d,e){return this.bib(d,e)},
bib(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7T=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.B(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iz(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bN(t)))
t=J.m(s)
v=B.cqo(C.dN.gqe().bI(new A.f8(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7T,w)}}
B.oB.prototype={
OR(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.X(w).i("d_<1,aA>"))
J.fC(w,new B.aOk(x))
return x},
po(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.X(w).i("d_<1,aA>"))
J.fC(w,new B.aOl(x))
return x},
FC(d){var x=A.F(this.OR(0),!0,y.G)
C.b.v(x,this.po(0))
return x}}
B.a9K.prototype={
aHn(d){var x=this,w=x.d
w.addEventListener("ended",A.bL(new B.aOh(x)))
w.addEventListener("mute",A.bL(new B.aOi(x)))
w.addEventListener("unmute",A.bL(new B.aOj(x)))},
slk(d,e){this.d.enabled=e},
V6(d,e){return this.bew(0,e)},
bew(d,e){var x=0,w=A.k(y.H),v=this
var $async$V6=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dp(v.d.applyConstraints(y.m.a(A.bN(e))),y.X),$async$V6)
case 2:return A.i(null,w)}})
return A.j($async$V6,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.QX.prototype={
zN(d,e){return this.azi(0,e)},
azi(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zN=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cCO())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fE(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aO6())
e.ce(0,"audio",new B.aO7())}catch(a0){A.pw("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eP(e.h(0,"audio"),i,i).az(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fC(s,new B.aO8(r))
J.fE(e.h(0,"audio"),"optional")
J.mJ(e.h(0,"audio"),r)}}catch(a0){q=A.a6(a0)
p=A.bi(a0)
A.pw("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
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
v=new B.oB(i,h,"local")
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
v=new B.oB(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a6(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zN,w)},
Fq(d){return this.ayG(d)},
ayG(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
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
v=new B.oB(n,m,"local")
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
v=new B.oB(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a6(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fq,w)}}
B.abG.prototype={
aHx(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bL(new B.aT6(x)))
w.addEventListener("icecandidate",A.bL(new B.aT7(x)))
w.addEventListener("iceconnectionstatechange",A.bL(new B.aT8(x)))
w.onicegatheringstatechange=A.bL(new B.aT9(x))
w.addEventListener("signalingstatechange",A.bL(new B.aTa(x)))
if(!$.c1y())w.addEventListener("connectionstatechange",A.bL(new B.aTb(x)))
w.addEventListener("negotiationneeded",A.bL(new B.aTc(x)))
w.addEventListener("track",A.bL(new B.aTd(x)))},
W5(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dp(s.createOffer(y.m.a(A.bN(A.B(y.N,y.z)))),y.A),$async$W5)
case 3:t=f
v=new B.Cn(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W5,w)},
W2(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dp(s.createAnswer(y.m.a(A.bN(A.B(y.N,y.z)))),y.A),$async$W2)
case 3:t=f
v=new B.Cn(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W2,w)},
FP(d,e){return this.aAj(0,e)},
aAj(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FP=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dp(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$FP)
case 2:return A.i(null,w)}})
return A.j($async$FP,w)},
FS(d,e){return this.aAz(0,e)},
aAz(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dp(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$FS)
case 2:return A.i(null,w)}})
return A.j($async$FS,w)},
UT(d){return this.bdM(d)},
bdM(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$UT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dp(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UT)
case 2:return A.i(null,w)}})
return A.j($async$UT,w)},
P3(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$P3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dp(r.getStats(),y.m),$async$P3)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a3_(new B.aTe(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$P3,w)},
ar(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ar=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ar,w)},
UY(d,e,f){return this.be8(0,e,f)},
be8(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$UY=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abI(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$UY,w)}}
B.abI.prototype={
a_g(d){return this.btZ(d)},
btZ(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_g=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a6(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_g,w)},
FR(d){return this.aAr(d)},
aAr(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$FR=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.X(o).i("a7<1,ak<n,@>>")
n=A.bN(A.F(new A.a7(o,new B.aTj(),n),!0,n.i("aB.E")))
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
p=A.a6(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FR,w)}}
B.bZE.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a6(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.SY.prototype={
sav8(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DZ()
if(x!=null)x.style.objectFit=e},
ap2(){var x=this,w=x.DZ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.arU(u,x.z!=null,0,t))},
sA0(d,e){var x,w,v,u,t=this
if(e==null){x=t.DZ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.po(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.X(x).i("d_<1,aA>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OR(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.X(x).i("d_<1,aA>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aQV()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DZ()
if(u!=null){u.srcObject=t.x
x=t.DZ()
x.toString
t.aeX(x)}t.sn(0,t.a.bhc(t.z!=null))},
aQV(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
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
$.ru().vR("RTCVideoRenderer-"+v.Q,new B.aTp(v),!0)
return A.i(null,w)}})
return A.j($async$io,w)},
aeX(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.T_.prototype={
T(){return new B.T0()}}
B.T0.prototype={
a_(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb0x())
x=v.a
w=x.c
w.as=x.e
w.sav8(0,x.d===D.uW?"contain":"cover")},
b0y(){if(this.c!=null)this.p(new B.aTq())},
l(){if(this.c!=null)this.ab()},
aY(d){var x,w
this.ba(d)
A.de(A.cJ(0,0,10,0),new B.aTs(this))
x=this.a
w=x.c
w.sav8(0,x.d===D.uW?"contain":"cover")},
A(d){return new A.qf(new B.aTr(this),null)}}
B.a7X.prototype={
aH3(d,e,f,g){var x=this,w=$.aI
x.a!==$&&A.aH()
x.a=new B.YF(d,x,new A.be(new A.aD(w,y.c),y.u),e)
if(f.a.giI())f.a=new B.Uy(g.i("@<0>").aO(g).i("Uy<1,2>")).kI(f.a)
w=A.iG(null,new B.aHz(f,x),null,!0,g)
x.b!==$&&A.aH()
x.b=w},
al9(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.d()
w.ar(0)}}
B.YF.prototype={
D(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dU(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.aTA(d,e)},
hl(d){return this.dU(d,null)},
aTA(d,e){var x=this
if(x.w){x.a.a.dU(d,e)
return}x.c.jV(d,e)
x.ala()
x.b.al9()
x.a.a.ar(0).h4(new B.bes())},
ar(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.al9()
x.c.d8(0,x.a.a.ar(0))}return x.c.a},
ala(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iej:1}
B.aed.prototype={}
B.aee.prototype={}
B.zs.prototype={
agc(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.FJ(d,e))
x.ar(0)},
acG(d){var x
if((this.b.b&4)!==0)throw A.l(B.c_h())
x=A.bN(d)
x.toString
this.a.send(x)},
y9(d,e,f){return this.bgn(0,e,f)},
bgn(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$y9=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c_h())
u.ar(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$y9,w)},
$ic_g:1}
B.uz.prototype={}
B.JG.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.JG&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fj.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fj&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h9(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FJ.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.FJ&&e.a===this.a&&e.b===this.b},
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
B.avD.prototype={
gkp(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aQ()
v=w.w=new B.as4(w,x)}return v},
aGO(d){d.it(0,new B.avH(this),new B.avI(this),y.a)}}
B.as4.prototype={
ar(d){var x=this.b
x.e=x.d=null
return this.aCp(0)}}
B.afL.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibk:1}
B.xq.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SU.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.xo.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nv.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abJ.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.xp.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aT3.prototype={}
B.QY.prototype={}
B.HB.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aO4.prototype={}
B.It.prototype={}
B.SV.prototype={}
B.bZD.prototype={}
B.abH.prototype={}
B.Iu.prototype={}
B.Is.prototype={}
B.aTf.prototype={}
B.SW.prototype={}
B.aTk.prototype={}
B.Cn.prototype={}
B.UX.prototype={}
B.SX.prototype={}
B.SZ.prototype={
arU(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SZ(x,w,v)},
bhc(d){return this.arU(null,d,null,null)},
j(d){var x=this
return A.a4(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(Je)","bv(It)","bv(SX)","bv(nv)","~(@)","oB(@)","Is(aA)","ak<n,@>(Iu)","bv(c_g)","~(uz)"])
B.aZk.prototype={
$0(){return J.ciD(this.a.bc())},
$S:1}
B.aZl.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a6(v)
if(y.i.b(u)){x=u
w=A.bi(v)
this.b.dU(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bUc.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fw(A.T(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.bUb.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awZ.prototype={
$1(d){if(d==null)return null
return A.ci(J.m(d))},
$S:129}
B.baT.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baS())},
$S:0}
B.baS.prototype={
$0(){},
$S:0}
B.baH.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:141}
B.baI.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baG(x))},
$S:0}
B.baG.prototype={
$0(){return this.a.id=!0},
$S:0}
B.baJ.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baK.prototype={
$0(){},
$S:0}
B.baL.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.baF(x,w))},
$S:38}
B.baF.prototype={
$0(){return this.a.cx=new A.aT(Date.now(),0,!1).ez(this.b)},
$S:0}
B.baM.prototype={
$1(d){},
$S:210}
B.baN.prototype={
$1(d){this.a.wY()},
$S:38}
B.baj.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wT("annule",C.aQ,!1)
x.m_(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bam.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.ban.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:141}
B.bao.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bal(x))},
$S:0}
B.bal.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bap.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baq.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bar.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.bak(x,w))},
$S:38}
B.bak.prototype={
$0(){return this.a.cx=new A.aT(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bas.prototype={
$1(d){},
$S:210}
B.bat.prototype={
$1(d){this.a.wY()},
$S:38}
B.baP.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Tk()},
$S:37}
B.baQ.prototype={
$1(d){this.a.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bai.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baD.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baE.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baA.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aT(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.baB.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.baC.prototype={
$1(d){var x=this.a.c
if(x!=null)A.S(x,!1).cg()},
$S:7}
B.baO.prototype={
$1(d){return A.B(y.N,y.z)},
$S:203}
B.bae.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bab.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bac.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bad.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bah.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.baa.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e4,x,x,x),v=this.a,u=A.dy(A.e(v,x,x,x,x,x,C.e4,x,x,x),x,C.t,x,x,C.J)
return A.bG(A.a([A.aR(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.ba8(d),x,x),A.aR(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.ba9(v,d),x,x)],y.p),D.qy,u,x,w)},
$S:6}
B.ba8.prototype={
$0(){return A.S(this.a,!1).cg()},
$S:0}
B.ba9.prototype={
$0(){var x,w,v=null
A.vQ(new A.pO(this.a))
x=this.b
A.S(x,!1).cg()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.Q(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.baf.prototype={
$0(){},
$S:0}
B.bag.prototype={
$0(){},
$S:0}
B.bav.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).cg()
x.Gx()},
$S:0}
B.baw.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).cg()
x.GA()},
$S:0}
B.bax.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).cg()
x.Gg()},
$S:0}
B.bay.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).N4().bg(0,new B.bau(x),y.H)},
$S:0}
B.bau.prototype={
$1(d){return this.a.amD()},
$S:12}
B.baz.prototype={
$1(d){return A.fo(!0,A.H(this.a,C.n,C.h,C.I),C.P,!0)},
$S:152}
B.baR.prototype={
$2(d,e){if(!d)this.a.J6()},
$S:233}
B.bHD.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c9b(A.a0(u,u,C.k,u,u,new A.ad(u,u,A.c1(C.r.b5(t*(1-s)),3),u,u,u,C.aX),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.ad(u,u,A.c1(C.r,2),u,u,u,C.aX),u,w,u,u,u,u,u,w)
e.toString
return A.eS(C.W,A.a([s,w,e],y.p),C.i,C.bs,u)},
$S:1101}
B.bUF.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aK(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1102}
B.aYe.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYf.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aPc(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYg.prototype={
$1(d){var x
if(d===D.Ou){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYd.prototype={
$0(){var x=this.a
if(x.ay){x.CJ()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aAf.prototype={
$1(d){return this.a.a4F()},
$S:21}
B.aAg.prototype={
$0(){var x=this.a
if(!x.e)x.Gq()},
$S:0}
B.bVj.prototype={
$1(d){return d.length!==0},
$S:8}
B.aOk.prototype={
$1(d){return this.a.push(B.bZ4(d))},
$S:21}
B.aOl.prototype={
$1(d){return this.a.push(B.bZ4(d))},
$S:21}
B.aOh.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aOi.prototype={
$1(d){},
$S:25}
B.aOj.prototype={
$1(d){},
$S:25}
B.aO6.prototype={
$0(){return!1},
$S:34}
B.aO7.prototype={
$0(){return!1},
$S:34}
B.aO8.prototype={
$1(d){J.fC(d,new B.aO5(this.a))},
$S:141}
B.aO5.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:44}
B.aT6.prototype={
$1(d){},
$S:25}
B.aT7.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.It(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aT8.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.cCn(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c1y())switch(w.cx.a){case 0:w.cy=D.Oz
break
case 1:w.cy=D.OA
break
case 3:w.cy=D.OB
break
case 5:w.cy=D.Ox
break
case 6:w.cy=D.Oy
break
case 7:w.cy=D.uU
break
default:break}},
$S:33}
B.aT9.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.cCo(w.iceGatheringState)},
$S:33}
B.aTa.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cEJ(w.signalingState)},
$S:33}
B.aTb.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.cEd(w.connectionState)},
$S:33}
B.aTc.prototype={
$1(d){},
$S:33}
B.aTd.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bZ4(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.X(w).i("d_<1,aA>"))
v=J.cS(w,new B.aT5(v),y.h)
u.$1(new B.SX(A.F(v,!0,v.$ti.i("aB.E")),x))}},
$S:25}
B.aT5.prototype={
$1(d){return new B.oB(d,d.id,this.a.as)},
$S:z+7}
B.aTe.prototype={
$2(d,e){var x,w,v=y.M.a(A.EG(d)),u=A.B(y.N,y.z)
for(x=v.ge4(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.k(0,J.m(w.a),w.b)}this.a.push(new B.UX(d.id,d.type,u))},
$S:1103}
B.aTi.prototype={
$1(d){var x,w="id",v=y.f.a(A.EG(d)),u=J.dk(v)
if(u.az(v,w))u.k(v,w,C.e.B(A.iL(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Is(x)},
$S:z+8}
B.aTh.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EG(d.rid),k=d.active,j=d.maxBitrate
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
k=B.ceb(p.h(0,"priority"))
l=k==null?D.uV:k
this.a.push(new B.Iu(q,r,s,u,t,v,w,x,j,l,B.ceb(p.h(0,"networkPriority"))))},
$S:21}
B.aTg.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bh(v)
u=d.parameters
u=u==null?s:A.EG(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abH())},
$S:21}
B.aTj.prototype={
$1(d){var x,w,v=A.B(y.N,y.z)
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
x=$.cih()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bVr.prototype={
$1(d){return J.im(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:8}
B.aTp.prototype={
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
x.aeX(t)
v=y.bU.c
w.push(A.hF(t,"canplay",new B.aTl(x),!1,v))
w.push(A.hF(t,"resize",new B.aTm(x),!1,v))
w.push(A.hF(t,"error",new B.aTn(t),!1,v))
w.push(A.hF(t,"ended",new B.aTo(),!1,v))
return t},
$S:150}
B.aTl.prototype={
$1(d){this.a.ap2()},
$S:21}
B.aTm.prototype={
$1(d){this.a.ap2()},
$S:21}
B.aTn.prototype={
$1(d){var x,w,v=this.a.error
A.pw("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.JN.h(0,A.at(v,"code"))
x.toString
w=!J.q(A.at(v,"message"),"")?A.at(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.np(x,C.JM.h(0,A.at(v,"code")),w,null))},
$S:22}
B.aTo.prototype={
$1(d){},
$S:21}
B.aTq.prototype={
$0(){},
$S:0}
B.aTs.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTr.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIo("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bK(A.a0(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1104}
B.aHz.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.i2(w.gld(w),new B.aHy(v),w.grI())},
$S:0}
B.aHy.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ala()
x=x.b
x===$&&A.d()
x.ar(0)},
$S:0}
B.bes.prototype={
$1(d){},
$S:24}
B.aza.prototype={
$1(d){this.a.d8(0,this.b)},
$S:25}
B.azb.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hJ(new B.K8("Failed to connect WebSocket"))
else this.b.agc(1006,"error")},
$S:25}
B.azc.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cz("data")
if(typeof x==="string")w.b=new B.JG(A.bJ(x))
else if(typeof x==="object"&&A.c6h(y.m.a(x),"ArrayBuffer"))w.b=new B.Fj(A.Rk(y.R.a(x),0,null))
else throw A.l(A.am("unexpected message type: "+J.aE(x).j(0)))
v.D(0,w.bc())},
$S:22}
B.azd.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.agc(d.code,d.reason)},
$S:25}
B.avH.prototype={
$1(d){var x=d.b,w=this.a
new A.d4(x,A.x(x).i("d4<1>")).dj(new B.avE(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.d4(x,A.x(x).i("d4<1>")).bpl(new B.avF(d),new B.avG(w,d))
w.f.dh(0)},
$S:z+10}
B.avE.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JG
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.D(0,w)
break $label0$0}x=d instanceof B.Fj
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.D(0,v)
break $label0$0}if(d instanceof B.FJ){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.ar(0)}}},
$S:z+11}
B.avF.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.af(B.c_h())
s=A.bN(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acG(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acG(new Uint8Array(A.bz(u)))
break $label1$1}t=A.aY("Cannot send "+J.aE(d).j(0))
throw A.l(t)}}catch(r){if(!(A.a6(r) instanceof B.K7))throw r}},
$S:16}
B.avG.prototype={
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
if(!(A.a6(q) instanceof B.K7))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.avI.prototype={
$1(d){var x,w=d instanceof A.VH?d:new B.afL(J.m(d)),v=this.a
v.f.hJ(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.hl(w)
v=v.a
v===$&&A.d()
v.ar(0)},
$S:33};(function aliases(){var x=B.Gj.prototype
x.aCp=x.ar
x=B.a2F.prototype
x.aG8=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XX.prototype,"gaoV","aoW",2)
w(v,"gamg","J6",0)
w(v,"gamC","amD",1)
w(v,"gafh","Qm",0)
w(v,"gafg","Ql",0)
w(v,"gafe","Az",0)
w(v,"gaff","Gx",0)
w(v,"gafi","Qn",0)
w(v,"galk","b1O",1)
x(v=B.a5u.prototype,"gb5V","b5W",6)
w(v,"gb45","a4F",1)
w(B.SY.prototype,"ge3","l",0)
w(B.T0.prototype,"gb0x","b0y",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.Gj,B.awX,B.Je,B.a5P,B.aYc,B.a5u,B.a9d,B.aT3,B.QY,B.HB,B.aO4,B.SV,B.SW,B.aTk,B.aee,B.YF,B.aed,B.zs,B.uz,B.K8,B.afL,B.It,B.bZD,B.abH,B.Iu,B.Is,B.aTf,B.Cn,B.UX,B.SX,B.SZ])
v(B.Uy,A.fT)
w(A.zD,[B.aZk,B.bUb,B.baT,B.baS,B.baI,B.baG,B.baJ,B.baK,B.baF,B.baj,B.bam,B.bao,B.bal,B.bap,B.baq,B.bak,B.bai,B.baD,B.baE,B.baA,B.baB,B.bae,B.bab,B.bac,B.bad,B.bah,B.ba8,B.ba9,B.baf,B.bag,B.bav,B.baw,B.bax,B.bay,B.aYd,B.aAg,B.aO6,B.aO7,B.aTq,B.aTs,B.aHz,B.aHy,B.avG])
w(A.pP,[B.aZl,B.bUc,B.awZ,B.baH,B.baL,B.baM,B.baN,B.ban,B.bar,B.bas,B.bat,B.baP,B.baQ,B.baC,B.baO,B.baa,B.bau,B.baz,B.bUF,B.aYe,B.aYf,B.aYg,B.aAf,B.bVj,B.aOk,B.aOl,B.aOh,B.aOi,B.aOj,B.aO8,B.aT6,B.aT7,B.aT8,B.aT9,B.aTa,B.aTb,B.aTc,B.aTd,B.aT5,B.aTi,B.aTh,B.aTg,B.aTj,B.bVr,B.aTp,B.aTl,B.aTm,B.aTn,B.aTo,B.bes,B.aza,B.azb,B.azc,B.azd,B.avH,B.avE,B.avF,B.avI])
w(A.a2,[B.w3,B.Ly,B.T_])
w(A.a5,[B.XX,B.a2F,B.T0])
w(A.O3,[B.baR,B.bHD,B.aO5,B.aTe,B.aTr])
w(A.Z,[B.ai5,B.WX,B.yn])
v(B.amS,B.a2F)
v(B.aT4,B.aT3)
v(B.oB,B.QY)
v(B.a9K,B.HB)
v(B.QX,B.aO4)
v(B.abG,B.SV)
v(B.abI,B.SW)
v(B.bZE,B.aTk)
v(B.SY,A.dA)
w(B.aee,[B.a7X,B.avD])
w(B.uz,[B.JG,B.Fj,B.FJ])
v(B.K7,B.K8)
v(B.as4,B.Gj)
w(A.ajJ,[B.xq,B.SU,B.xo,B.nv,B.abJ,B.xp])
x(B.a2F,A.f3)})()
A.arH(b.typeUniverse,JSON.parse('{"Gj":{"ej":["1"]},"Uy":{"fT":["1","2"],"fT.S":"1","fT.T":"2"},"Ly":{"a2":[],"o":[]},"w3":{"a2":[],"o":[]},"XX":{"a5":["w3"]},"ai5":{"Z":[],"o":[]},"WX":{"Z":[],"o":[]},"yn":{"Z":[],"o":[]},"amS":{"a5":["Ly"]},"oB":{"QY":[]},"a9K":{"HB":[]},"abG":{"SV":[]},"abI":{"SW":[]},"SY":{"dA":["SZ"],"b2":[]},"T_":{"a2":[],"o":[]},"T0":{"a5":["T_"]},"YF":{"ej":["1"]},"zs":{"c_g":[]},"JG":{"uz":[]},"Fj":{"uz":[]},"FJ":{"uz":[]},"K8":{"bk":[]},"K7":{"bk":[]},"as4":{"ej":["@"]},"afL":{"bk":[]}}'))
A.caE(b.typeUniverse,JSON.parse('{"Gj":1,"YF":1,"aee":1}'))
var y=(function rtii(){var x=A.aw
return{b:x("zs"),L:x("bk"),_:x("av<@>"),x:x("av<~>"),T:x("C<ak<n,K>>"),t:x("C<ak<n,@>>"),Q:x("C<HB>"),B:x("C<abH>"),O:x("C<Iu>"),o:x("C<UX>"),d:x("C<jp<@>>"),s:x("C<n>"),p:x("C<o>"),r:x("C<a1?>"),m:x("aA"),M:x("QF<a1?,a1?>"),l:x("E<aA>"),F:x("E<ak<n,@>>"),J:x("E<UX>"),j:x("E<@>"),I:x("E<w>"),P:x("ak<n,@>"),f:x("ak<@,@>"),E:x("QY"),G:x("HB"),h:x("oB"),R:x("qq"),a:x("bv"),K:x("a1"),W:x("Is"),Y:x("SV"),e:x("SW"),v:x("Cn"),Z:x("aed<a1?>"),N:x("n"),i:x("r1"),k:x("fB"),D:x("uz"),U:x("ae<n>"),g:x("d6<Je>"),n:x("d6<~>"),V:x("be<zs>"),u:x("be<@>"),w:x("be<~>"),bU:x("Y3<aA>"),C:x("pj<aA>"),cF:x("aD<zs>"),c:x("aD<@>"),d4:x("aD<~>"),q:x("Ei"),y:x("K"),z:x("@"),S:x("w"),A:x("aA?"),cO:x("ak<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qy=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a5n=new B.a5P(C.bP)
D.a8V=new A.U(8,20,8,20)
D.ac5=new A.ew(1,C.bb,C.vN,null)
D.Bn=new A.a9(57639,"MaterialIcons",null,!1)
D.adQ=new A.a9(58337,"MaterialIcons",null,!1)
D.adR=new A.a9(58341,"MaterialIcons",null,!1)
D.adZ=new A.a9(58721,"MaterialIcons",null,!0)
D.ae3=new A.a9(58888,"MaterialIcons",null,!1)
D.ae5=new A.a9(59048,"MaterialIcons",null,!1)
D.ae6=new A.a9(59049,"MaterialIcons",null,!1)
D.agy=new A.ao(C.rU,null,C.f,null,null)
D.agx=new A.ao(C.rU,28,C.f,null,null)
D.aeb=new A.a9(61044,"MaterialIcons",null,!1)
D.agJ=new A.ao(D.aeb,null,C.f,null,null)
D.BA=new A.a9(58923,"MaterialIcons",null,!1)
D.agM=new A.ao(D.BA,null,C.f,null,null)
D.agL=new A.ao(D.BA,20,C.f,null,null)
D.atc=A.a(x([1,2,4,8,16]),A.aw("C<w>"))
D.Eg=A.a(x([]),y.Q)
D.K5=new A.fI("FlutterWebRTC.Method",C.bg,null)
D.aJZ=new B.nv(0,"RTCIceConnectionStateNew")
D.aK_=new B.nv(1,"RTCIceConnectionStateChecking")
D.aK0=new B.nv(2,"RTCIceConnectionStateCompleted")
D.aK1=new B.nv(3,"RTCIceConnectionStateConnected")
D.aK2=new B.nv(4,"RTCIceConnectionStateCount")
D.Ou=new B.nv(5,"RTCIceConnectionStateFailed")
D.aK3=new B.nv(6,"RTCIceConnectionStateDisconnected")
D.Ov=new B.nv(7,"RTCIceConnectionStateClosed")
D.Ow=new B.SU(0,"RTCIceGatheringStateNew")
D.aK4=new B.SU(1,"RTCIceGatheringStateGathering")
D.aK5=new B.SU(2,"RTCIceGatheringStateComplete")
D.uU=new B.xo(0,"RTCPeerConnectionStateClosed")
D.Ox=new B.xo(1,"RTCPeerConnectionStateFailed")
D.Oy=new B.xo(2,"RTCPeerConnectionStateDisconnected")
D.Oz=new B.xo(3,"RTCPeerConnectionStateNew")
D.OA=new B.xo(4,"RTCPeerConnectionStateConnecting")
D.OB=new B.xo(5,"RTCPeerConnectionStateConnected")
D.OC=new B.xp(0,"veryLow")
D.uV=new B.xp(1,"low")
D.OD=new B.xp(2,"medium")
D.OE=new B.xp(3,"high")
D.aK6=new B.xq(0,"RTCSignalingStateStable")
D.aK7=new B.xq(1,"RTCSignalingStateHaveLocalOffer")
D.aK8=new B.xq(2,"RTCSignalingStateHaveRemoteOffer")
D.aK9=new B.xq(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aKa=new B.xq(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OF=new B.xq(5,"RTCSignalingStateClosed")
D.aKb=new B.SZ(0,0,0)
D.uW=new B.abJ(0,"RTCVideoViewObjectFitContain")
D.OG=new B.abJ(1,"RTCVideoViewObjectFitCover")
D.wf=new A.z(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aRN=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c0p=null
$.c9F=!1
$.c7M=1
$.cF8=A.T(["very-low",D.OC,"low",D.uV,"medium",D.OD,"high",D.OE],y.N,A.aw("xp"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cJ_","av3",()=>new B.aT4())
x($,"cH0","c1y",()=>C.c.q(A.at(A.at(A.at(A.c1c(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cO3","cih",()=>A.T([D.OC,"very-low",D.uV,"low",D.OD,"medium",D.OE,"high"],A.aw("xp"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"GIji9cYW2IztgM4eBHbkGU0zn+c=");