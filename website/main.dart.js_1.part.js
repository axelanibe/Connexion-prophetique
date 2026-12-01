((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gl:function Gl(){},UC:function UC(d){this.$ti=d},aZn:function aZn(d){this.a=d},aZo:function aZo(d,e){this.a=d
this.b=e},
c6e(d){var x
B.bOd()
if(d.length===0)return
x=A.bE(new B.bOR(d))
self.window.addEventListener("beforeunload",x)
$.bVs=new B.bOQ(x)},
bOd(){var x=$.bVs
if(x!=null)x.$0()
$.bVs=null},
bOR:function bOR(d){this.a=d},
bOQ:function bOQ(d){this.a=d},
awz(d){var x,w,v=new B.awA(),u=J.L(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a2(u.h(d,"appele_id"))
A.a2(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.awy(t,x,w)},
bU4(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mA(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bK(J.o(u.h(d,"cree_le")))
return new B.Jo(s,x,w,v)},
ce0(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2B
x=A.a([],y.t)
for(r=J.a8(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mA(s,u,t))}return new B.a5N(x)},
c75(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nZ(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ao3(w,v)},
cst(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ao6(u,A.jA(w)?w:null,v)},
awy:function awy(d,e,f){this.a=d
this.c=e
this.w=f},
awA:function awA(){},
Jo:function Jo(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5N:function a5N(d){this.a=d},
au2(d){return B.ctn(d)},
ctn(d){var x=0,w=A.i(y.y),v
var $async$au2=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$au2,w)},
bZQ(d,e,f,g,h,i,j,k,l,m){return new B.vQ(f,m,h,l,i,d,j,k,e,g,null)},
c3x(d,e,f,g,h,i,j,k,l,m,n){return new B.ai3(e,g,f,d,n,k,j,i,h,l,m,null)},
c5j(d,e){var x=null
return new A.Y(C.mM,A.k(d.toUpperCase(),x,2,C.T,x,x,A.bB(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.P,x,x,!0,x,1.2,x,x,x,x,x,x),C.aj,x,x),x)},
vQ:function vQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XP:function XP(d,e){var _=this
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
baN:function baN(d){this.a=d},
baM:function baM(){},
baz:function baz(d){this.a=d},
baA:function baA(d){this.a=d},
bay:function bay(d){this.a=d},
baB:function baB(d){this.a=d},
baC:function baC(){},
baD:function baD(d){this.a=d},
bax:function bax(d,e){this.a=d
this.b=e},
baE:function baE(){},
baF:function baF(d){this.a=d},
bac:function bac(d){this.a=d},
baf:function baf(d){this.a=d},
bag:function bag(d){this.a=d},
bah:function bah(d){this.a=d},
bae:function bae(d){this.a=d},
bai:function bai(d){this.a=d},
baj:function baj(d){this.a=d},
bak:function bak(d){this.a=d},
bad:function bad(d,e){this.a=d
this.b=e},
bal:function bal(){},
bam:function bam(d){this.a=d},
baH:function baH(d){this.a=d},
baI:function baI(d){this.a=d},
baJ:function baJ(d){this.a=d},
baK:function baK(d){this.a=d},
baw:function baw(d){this.a=d},
bat:function bat(d,e){this.a=d
this.b=e},
bau:function bau(d){this.a=d},
bav:function bav(d){this.a=d},
baG:function baG(){},
ba8:function ba8(d,e){this.a=d
this.b=e},
ba6:function ba6(d,e){this.a=d
this.b=e},
ba7:function ba7(d,e){this.a=d
this.b=e},
bab:function bab(d){this.a=d},
ba5:function ba5(d){this.a=d},
ba3:function ba3(d){this.a=d},
ba4:function ba4(d,e){this.a=d
this.b=e},
ba9:function ba9(){},
baa:function baa(){},
bao:function bao(d){this.a=d},
bap:function bap(d){this.a=d},
baq:function baq(d){this.a=d},
bar:function bar(d){this.a=d},
ban:function ban(d){this.a=d},
bas:function bas(d){this.a=d},
baL:function baL(d){this.a=d},
ai3:function ai3(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
WN:function WN(d,e){this.c=d
this.a=e},
y8:function y8(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
LD:function LD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amP:function amP(d,e){var _=this
_.d=$
_.dW$=d
_.b9$=e
_.c=_.a=null},
bCd:function bCd(d,e){this.a=d
this.b=e},
a2G:function a2G(){},
cwa(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a8(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bk(j,"video/"))m=C.c.c1(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.b8(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.b8(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.b8(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.b8(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.b8(k.h(0,"jitter"))
if(r==null)r=d
i=A.b8(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.b8(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.b8(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.b8(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.b8(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.R(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c6o(d){var x=new B.bPg(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aL(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bPg:function bPg(){},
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
a5u:function a5u(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azP:function azP(d){this.a=d},
azQ:function azQ(d){this.a=d},
c6E(d){var x=y.U,w=A.G(new A.am(A.a(d.split(" "),y.s),new B.bPJ(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaE(w),0)).toUpperCase()},
bPJ:function bPJ(){},
a9h:function a9h(){this.a=null},
aT5:function aT5(){},
oG:function oG(d,e){this.e=d
this.b=e},
aOr:function aOr(d){this.a=d},
aOs:function aOs(d){this.a=d},
bTi(d){var x=new B.a9Q(d)
x.aGv(d)
return x},
a9Q:function a9Q(d){this.d=d
this.c=null},
aOo:function aOo(d){this.a=d},
aOp:function aOp(d){this.a=d},
aOq:function aOq(d){this.a=d},
R5:function R5(){},
aOd:function aOd(){},
aOe:function aOe(){},
aOf:function aOf(d){this.a=d},
aOc:function aOc(d){this.a=d},
cjr(d,e){var x=y.N
x=new B.abV(d,e,A.B(x,y.E),A.B(x,y.z))
x.aGF(d,e)
return x},
abV:function abV(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aT7:function aT7(d){this.a=d},
aT8:function aT8(d){this.a=d},
aT9:function aT9(d){this.a=d},
aTa:function aTa(d){this.a=d},
aTb:function aTb(d){this.a=d},
aTc:function aTc(d){this.a=d},
aTd:function aTd(d){this.a=d},
aTe:function aTe(d){this.a=d},
aT6:function aT6(d){this.a=d},
aTf:function aTf(d){this.a=d},
cju(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d2(x,A.a3(x).i("d2<1,as>"))
x=J.cI(x,new B.aTj(),y.W)
return A.G(x,!0,x.$ti.i("aw.E"))},
cjt(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aD(x,new B.aTi(w))
return w},
cjs(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aD(x,new B.aTh(w))
return w},
aTj:function aTj(){},
aTi:function aTi(d){this.a=d},
aTh:function aTh(d){this.a=d},
abX:function abX(d){this.a=d},
aTk:function aTk(){},
bTU:function bTU(d){this.a=d},
cuE(){return C.b.m5(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bPR())!==-1},
bPR:function bPR(){},
c1v(){var x=A.a([],y.d),w=$.c1w
$.c1w=w+1
return new B.T0(w,x,D.aDe,$.af())},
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
aTq:function aTq(d){this.a=d},
aTm:function aTm(d){this.a=d},
aTn:function aTn(d){this.a=d},
aTo:function aTo(d){this.a=d},
aTp:function aTp(){},
bTV(d,e,f){return new B.T2(d,f,e,null)},
T2:function T2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
T3:function T3(){this.c=this.a=null},
aTr:function aTr(){},
aTt:function aTt(d){this.a=d},
aTs:function aTs(d){this.a=d},
c_w(d,e,f,g){var x,w={}
w.a=d
x=new B.a7Y(g.i("a7Y<0>"))
x.aGd(e,f,w,g)
return x},
a7Y:function a7Y(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHv:function aHv(d,e){this.a=d
this.b=e},
aHu:function aHu(d){this.a=d},
Yq:function Yq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bdE:function bdE(){},
aes:function aes(d){this.b=this.a=$
this.$ti=d},
aet:function aet(){},
bS0(d,e){return B.cd0(d,e)},
cd0(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bS0=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Yg("ws")&&!d.Yg("wss"))throw A.j(A.ff(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.z6(r,A.hM(null,null,null,!1,y.D))
u=new A.av($.aC,y.cF)
p=new A.b6(u,y.V)
if(J.p(r.readyState,1))p.cY(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hK(new B.Km("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.po(r,"open",!1,y.C).gS(0).bd(0,new B.ayI(p,q),y.H)
t=y.C
s=y.H
new A.po(r,"error",!1,t).gS(0).bd(0,new B.ayJ(p,q),s)
A.hx(r,"message",new B.ayK(q),!1,y.m)
new A.po(r,"close",!1,t).gS(0).bd(0,new B.ayL(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bS0,w)},
z6:function z6(d,e){this.a=d
this.b=e},
ayI:function ayI(d,e){this.a=d
this.b=e},
ayJ:function ayJ(d,e){this.a=d
this.b=e},
ayK:function ayK(d){this.a=d},
ayL:function ayL(d,e){this.a=d
this.b=e},
bUy(){return new B.Kl("Connection Closed")},
ut:function ut(){},
JR:function JR(d){this.a=d},
Fi:function Fi(d){this.a=d},
FJ:function FJ(d,e){this.a=d
this.b=e},
Km:function Km(d){this.a=d},
Kl:function Kl(d){this.a=d},
ccp(d){var x=null,w=$.aC,v=new B.aes(y.Z),u=y.X,t=A.hM(x,x,x,!0,u),s=A.hM(x,x,x,!0,u)
v.a=B.c_w(new A.cM(s,A.v(s).i("cM<1>")),new A.M6(t),!0,u)
v.b=B.c_w(new A.cM(t,A.v(t).i("cM<1>")),new A.M6(s),!1,u)
v=new B.ava(new A.b6(new A.av(w,y.d4),y.w),v)
v.aFY(d)
return v},
ava:function ava(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
ave:function ave(d){this.a=d},
avb:function avb(d){this.a=d},
avc:function avc(d){this.a=d},
avd:function avd(d,e){this.a=d
this.b=e},
avf:function avf(d){this.a=d},
as_:function as_(d,e){this.b=d
this.a=e},
ag1:function ag1(d){this.a=d},
cue(d){switch(d){case"new":return D.aD1
case"checking":return D.aD2
case"connected":return D.aD4
case"completed":return D.aD3
case"failed":return D.OZ
case"disconnected":return D.aD6
case"closed":return D.P_
case"count":return D.aD5}return D.P_},
cuf(d){switch(d){case"new":return D.P0
case"gathering":return D.aD7
case"complete":return D.aD8}return D.P0},
cwq(d){switch(d){case"stable":return D.aD9
case"have-local-offer":return D.aDa
case"have-local-pranswer":return D.aDc
case"have-remote-offer":return D.aDb
case"have-remote-pranswer":return D.aDd
case"closed":return D.P9}return D.P9},
cvZ(d){switch(d){case"new":return D.P3
case"connecting":return D.P4
case"connected":return D.P5
case"closed":return D.uR
case"disconnected":return D.P2
case"failed":return D.P1}return D.uR},
c7t(d){if(d==null)return null
return $.cwN.h(0,d)},
xg:function xg(d,e){this.a=d
this.b=e},
SX:function SX(d,e){this.a=d
this.b=e},
xe:function xe(d,e){this.a=d
this.b=e},
ns:function ns(d,e){this.a=d
this.b=e},
abY:function abY(d,e){this.a=d
this.b=e},
xf:function xf(d,e){this.a=d
this.b=e},
aT4:function aT4(){},
R6:function R6(){},
HE:function HE(){},
aOb:function aOb(){},
ID:function ID(d,e,f){this.a=d
this.b=e
this.c=f},
SY:function SY(){},
bTT:function bTT(){},
abW:function abW(){},
IE:function IE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
IC:function IC(){},
aTg:function aTg(d){this.d=d},
SZ:function SZ(){},
aTl:function aTl(){},
Cp:function Cp(d,e){this.a=d
this.b=e},
V0:function V0(d,e){this.b=d
this.d=e},
T_:function T_(d,e){this.b=d
this.c=e},
T1:function T1(d,e,f){this.a=d
this.b=e
this.c=f},
bVN(){var x=0,w=A.i(y.H),v
var $async$bVN=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bVN,w)},
bSY(d){var x=0,w=A.i(y.y)
var $async$bSY=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bSY,w)},
aaa(d){var x=0,w=A.i(y.H),v
var $async$aaa=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b3_("enableSpeakerphone",A.R(["enable",d],y.N,v),v,v),$async$aaa)
case 2:return A.f(null,w)}})
return A.h($async$aaa,w)},
aQg(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aQg=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mA(y.f.a(A.EH(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.UT(0,u),$async$aQg)
case 5:case 4:v=A.dq(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aQg,w)},
b3_(d,e,f,g){return B.cmV(d,e,f,g,f.i("0?"))},
cmV(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b3_=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b2Z(),$async$b3_)
case 3:v=D.Kx.c7(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b3_,w)},
b2Z(){var x=0,w=A.i(y.H),v,u
var $async$b2Z=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c3m?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.Kx.c7("initialize",A.R(["options",A.B(v,u)],v,u),!1,y.H),$async$b2Z)
case 4:$.c3m=!0
case 3:return A.f(null,w)}})
return A.h($async$b2Z,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gl.prototype={
C(d,e){this.a.C(0,e)},
dQ(d,e){this.a.dQ(d,e)},
au(d){return this.a.au(0)},
$ied:1}
B.UC.prototype={
hU(d){var x=A.ct("subscription"),w=A.hM(new B.aZn(x),null,null,!0,this.$ti.y[1])
x.b=d.i4(new B.aZo(this,w),w.goN(w),w.grA())
return new A.cM(w,A.v(w).i("cM<1>"))}}
B.awy.prototype={}
B.Jo.prototype={}
B.a5N.prototype={}
B.vQ.prototype={
R(){return new B.XP(A.b3(y.N),C.R)}}
B.XP.prototype={
W(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aYf(B.c1v(),B.c1v())
o.d!==$&&A.aK()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5u(new A.cY(n,n,y.g),new A.cY(n,n,y.n))
o.e!==$&&A.aK()
o.e=v
x.ch=new B.baN(o)
o.fx=!0
u=new B.a9h()
o.fr!==$&&A.aK()
o.fr=u
t=w.x
if(t!=null){s=$.jC()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jC()
s=o.r
r=w.e
p=w.d
t.bhB(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.TA()
return}if(x.f)u.ta("assets/audio/tonalite-appel.wav")
o.r6()},
m(){var x=this,w=x.cx
if(w!=null)w.Y(0)
w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
w===$&&A.c()
w.e2()
if(x.fx)w.hb()
w=$.jC()
if(!(w.r&&w.a===x.r&&!x.y)){B.bOd()
w=x.d
w===$&&A.c()
w.hb()
w=x.e
w===$&&A.c()
w.Lf()}x.a9()},
TA(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$TA=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aT()
s.w=o.gMP()
o=$.jC()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aP(o,0,!1).eN(n)}B.c6e(s.r)
u=4
s.a.toString
o=$.aT()
x=7
return A.b(o.cg("/messagerie/appels/"+s.r+"/signaux"),$async$TA)
case 7:r=e
for(o=J.a8(r),n=s.f;o.t();){q=o.gH(o)
p=B.bU4(q)
n.C(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lT(A.w("Appel termin\xe9"))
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
n.f=new B.baz(s)
n.r=new B.baA(s)
n.w=new B.baB(s)
s.z=!0
if(o)s.p(new B.baC())
s.db=A.jZ(C.cy,new B.baD(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bH(n,A.v(n).i("bH<1>")).de(s.ganZ())
o=o.w
s.dy=new A.bH(o,A.v(o).i("bH<1>")).de(new B.baE())
s.cx=A.jZ(C.eD,new B.baF(s))
s.wU()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$TA,w)},
aNv(){var x=this.cy
if(x!=null)x.Y(0)
this.cy=A.d8(C.e9,new B.bac(this))},
r6(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r6=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$r6)
case 10:r=a0
j=s.r=B.awz(r).a
x=8
break
case 9:i=$.aT()
x=11
return A.b(i.Dn(j.c),$async$r6)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jC()
i.bhk(j)
B.c6e(s.r)
if(s.a.f)i.Wg()
q=B.awz(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lT(A.w("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aT()
s.w=j.gMP()
f="ice"
s.a.toString
j=$.aT()
p=j.X7()
o=s.HY()
x=12
return A.b(p,$async$r6)
case 12:n=a0
m=B.ce0(n)
x=15
return A.b(o,$async$r6)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.baf(s))
x=16
return A.b(A.iw(C.kd,null,y.z),$async$r6)
case 16:if(s.c==null){x=1
break}s.lT(null)
x=1
break
case 14:s.aNv()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vJ(A.R(["iceServers",m.a],y.N,y.z),h),$async$r6)
case 17:j.f=new B.bag(s)
j.r=new B.bah(s)
j.w=new B.bai(s)
if(s.c==null){x=1
break}s.p(new B.baj(s))
i.bof()
s.db=A.jZ(C.cy,new B.bak(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bH(i,A.v(i).i("bH<1>")).de(s.ganZ())
i=j.w
s.dy=new A.bH(i,A.v(i).i("bH<1>")).de(new B.bal())
s.a.toString
i=$.aT()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aT()
j.VI(C.c.tq("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jZ(C.eD,new B.bam(s))
s.wU()
u=2
x=6
break
case 4:u=3
e=t
k=A.ae(e)
if(s.c==null){x=1
break}A.o1().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayP(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eN?k.a:s.aYa(f)
j.D(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lT(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$r6,w)},
aYa(d){if(d==="ice")return A.w("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.w("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.w("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HY(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$HY=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a1D(),$async$HY)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.Ec(s.a.d==="video"||s.at),$async$HY)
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
return A.h($async$HY,w)},
a1D(){var x=0,w=A.i(y.y),v,u=this
var $async$a1D=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.au2(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a1D,w)},
wU(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wU=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aT()
x=7
return A.b(p.cg("/messagerie/appels/"+s.r+"/signaux"),$async$wU)
case 7:r=e
for(p=J.a8(r);p.t();){q=p.gH(p)
s.ao_(B.bU4(q))}u=2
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
return A.h($async$wU,w)},
ao_(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.C(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IS(d)
break
case"reponse":if(!t.a.f)return
v=B.c75(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.US(A.R(["sdp",v.a,"type",v.b],y.N,y.z)).bd(0,new B.baH(t),y.a).fN(new B.baI(t))
break
case"candidat_ice":u=B.cst(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.UM(A.R(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.CS().bd(0,new B.baJ(t),y.a).fN(new B.baK(t))
break
case"refuse":t.lT(A.w("Appel refus\xe9"))
break
case"annule":t.lT(A.w("Appel annul\xe9"))
break
case"termine":t.lT(A.w("Appel termin\xe9"))
break}},
IS(d){return this.b4I(d)},
b4I(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IS=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c75(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rB(),$async$IS)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.baw(s))
$.jC().atR("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.CT(A.R(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IS)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.T6()
s.a2G("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lT(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$IS,w)},
T6(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$T6=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Y(0)
t=u.fr
t===$&&A.c()
t.e2()
u.p(new B.bat(u,!1))
t=$.jC()
t.bqp()
s=u.Q
t.a9C(u.as,s)
B.bVN()
case 1:return A.f(v,w)}})
return A.h($async$T6,w)},
wO(d,e,f){return this.aPa(d,e,f)},
a2G(d,e){return this.wO(d,e,!0)},
aPa(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wO=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aT()
x=6
return A.b(s.arT(t.r,e,d),$async$wO)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lT(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wO,w)},
II(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$II=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Y(0)
r=s.fr
r===$&&A.c()
r.e2()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aT()
x=9
return A.b(q.LG(r,"termine"),$async$II)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bOd()
$.jC().NZ()
r=s.c
if(r!=null)A.V(r,!1).cd()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$II,w)},
alI(){var x=this
if(!x.x||x.y)return
$.jC().brX()
x.p(new B.bau(x))
$.aO.aS$.push(new B.bav(x))},
lT(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Y(0)
x=v.fr
x===$&&A.c()
x.e2()
x=v.r
if(x.length!==0){v.a.toString
w=$.aT()
w.LG(x,"termine").fN(new B.baG())}if(d!=null&&v.c!=null)v.c.D(y.q).f.N(A.ag(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bOd()
$.jC().NZ()
x=v.c
if(x!=null)A.V(x,!1).cd()},
Qd(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qd=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0H(u),$async$Qd)
case 2:if(v.c!=null)v.p(new B.ba8(v,u))
$.jC().a9C(v.as,u)
return A.f(null,w)}})
return A.h($async$Qd,w)},
Qc(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qc=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Q5(!v.as),$async$Qc)
case 2:u=$.jC()
t=v.Q
u.a9C(v.as,t)
return A.f(null,w)}})
return A.h($async$Qc,w)},
Q5(d){return this.aIf(d)},
aIf(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Q5=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.Fp(d),$async$Q5)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.o1().$1("Appel : haut-parleur impossible : "+A.ayP(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.ba6(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Q5,w)},
Qa(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qa=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0D(u),$async$Qa)
case 2:if(v.c!=null)v.p(new B.ba7(v,u))
$.jC().boq(u)
return A.f(null,w)}})
return A.h($async$Qa,w)},
Gc(){var x=0,w=A.i(y.H),v=this,u
var $async$Gc=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.V1(),$async$Gc)
case 2:return A.f(null,w)}})
return A.h($async$Gc,w)},
anh(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jC()
if(w.x){u=A.w(v)
x=C.d.az(w.CW.a,1e6)
return u+" "+(C.c.c5(C.d.k(C.d.az(x,60)),2,"0")+":"+C.c.c5(C.d.k(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.w("\xc7a sonne\u2026"):A.w(v)
return A.w("Connexion\u2026")},
Qe(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Qe=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.w("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.D(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.JR(),$async$Qe)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.w("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.D(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.bab(u))
$.jC().atR("video")
u.a2G("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Qe,w)},
FW(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$FW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Pw(),$async$FW)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cH(s)?A.w("Statistiques indisponibles pour cet appel."):B.c6o(s)
t=u.c
t.toString
x=4
return A.b(A.cf(null,null,!0,null,new B.ba5(r),t,null,!0,y.H),$async$FW)
case 4:case 1:return A.f(v,w)}})
return A.h($async$FW,w)},
Gf(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Gf=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.Cj(),$async$Gf)
case 5:if(u.c!=null)u.p(new B.ba9())
x=1
break
case 4:x=6
return A.b(t.z6(),$async$Gf)
case 6:if(!e){t=u.c
if(t!=null){s=A.w("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.D(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.baa())
case 1:return A.f(v,w)}})
return A.h($async$Gf,w)},
b_V(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b9(!1,u,u,u,!0,u,u,!0,!1,D.abz,u,new B.bao(v),!1,u,u,u,u,u,A.k(A.w("Basculer"),u,u,u,u,u,C.cS,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bP(x?D.a8J:D.a8F,C.f,u,u)
t.push(A.b9(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bap(v),!1,u,u,u,u,u,A.k(x?A.w("Arr\xeater le partage"):A.w("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cS,u,u,u),u,u))}if(v.x){t.push(A.b9(!1,u,u,u,!0,u,u,!0,!1,D.abw,u,new B.baq(v),!1,u,u,u,u,u,A.k(A.w("Statistiques"),u,u,u,u,u,C.cS,u,u,u),u,u))
t.push(A.b9(!1,u,u,u,!0,u,u,!0,!1,D.abn,u,new B.bar(v),!1,u,u,u,u,u,A.k(A.w("R\xe9duire"),u,u,u,u,u,C.cS,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.fe(D.qt,new B.bas(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qR(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ef(p,B.bTV(o.e,!1,D.Pa),C.r,!1,p,q.gaeD(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aM)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cn(A.N(A.a([new B.LD(x,v,u,56,p),C.I,B.c5j(x,22),C.p,A.k(q.anh(),p,p,p,p,p,D.wd,p,p,p)],y.p),C.m,C.h,C.D),p,p)}o=A.a([A.abj(0,x),A.fR(p,A.pP(A.a5(12),B.bTV(o.d,!0,D.Pa),C.b7),160,p,p,16,16,110),A.fR(p,new A.ax(36,36,A.b0(!1,D.aby,C.j,p,C.n,p,p,p,p,q.gaeD(),p,A.cU(C.a1W,p,p,p,p,C.M,C.cX,p,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fR(p,new B.WN(q.galH(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fR(24,B.c3x(q.ay,!0,v,x,q.gaeG(),q.gaeC(),q.gaeE(),q.gaeF(),q.gaku(),q.galk(),!0),p,p,0,0,p,p))
o=A.eC(C.bn,o,C.i,C.bg,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fR(p,A.tB(B.bTV(o.e,!1,D.uT),0),1,p,0,p,0,1))
if(q.x)v.push(A.fR(p,new B.WN(q.galH(),p),p,p,16,p,16,p))
o=B.c5j(q.a.e,24)
u=A.k(q.anh(),p,p,p,p,p,D.wd,C.aj,p,p)
t=q.a
s=t.e
t=t.r
t=A.at(A.cn(new B.LD(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.N(A.a([C.I,o,C.p,new A.Y(C.mM,u,p),t,B.c3x(q.ay,!1,r,s,q.gaeG(),q.gaeC(),q.gaeE(),q.gaeF(),q.gaku(),q.galk(),q.x),C.I],x),C.m,C.h,C.k))
v=A.eC(C.bn,v,C.i,C.bg,p)
o=v}return A.aSl(w,A.dF(p,C.l,A.fD(!0,o,C.M,!0),p,p,p),new B.baL(q),y.K)}}
B.ai3.prototype={
u(d){var x,w,v=this,u=null,t=A.a5(28),s=A.at(new B.y8(C.rN,v.e,A.w("Haut-parleur"),v.x,u,u),1),r=v.f?D.a8M:D.a8N,q=A.w("Appel vid\xe9o")
r=A.at(new B.y8(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a8y:D.a8x
w=y.p
q=A.al(A.a([s,r,A.at(new B.y8(x,q,A.w("Muet"),v.w,u,u),1)],w),C.m,C.h,C.k,u)
x=A.w("Plus")
return A.ac(u,A.N(A.a([q,C.I,A.al(A.a([A.at(new B.y8(C.BP,!1,x,v.r?v.Q:u,u,u),1),A.at(new B.y8(D.BH,!1,A.w("Terminer"),v.as,C.eB,u),1),D.a6Q],w),C.m,C.h,C.k,u)],w),C.m,C.h,C.D),C.j,u,u,new A.ap(D.qt,u,u,t,u,u,C.z),u,u,u,C.rd,D.a6u,u,u,u)}}
B.WN.prototype={
u(d){var x=null
return A.N(A.a([new A.ax(48,48,A.b0(!1,D.abm,C.j,x,C.n,x,x,x,x,this.c,x,A.cU(C.mj,x,x,x,x,C.M,C.cX,x,x)),x),C.a6,A.k(A.w("R\xe9duire"),x,x,x,x,x,C.R6,x,x,x)],y.p),C.m,C.h,C.D)}}
B.y8.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.mj
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cU(s,t,t,t,t,C.M,C.cX,t,t)
return A.tB(A.N(A.a([new A.ax(72,72,A.b0(!1,A.bP(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aNg,C.aj,t,t)],y.p),C.m,C.h,C.D),w)}}
B.LD.prototype={
R(){return new B.amP(null,null)}}
B.amP.prototype={
W(){var x,w=this
w.Z()
x=A.bT(null,A.cp(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NI(0,!0)
w.d!==$&&A.aK()
w.d=x},
aU(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cp(0,0,x?1100:2400,0)
w.NI(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aF9()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mJ(v,x,v,t):A.mJ(C.t,v,A.k(B.c6E(u.c),v,v,v,v,v,A.bB(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.P,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.ax(r,r,A.hX(q,new B.bCd(w,s),u),v)}}
B.a2G.prototype={
m(){var x=this,w=x.b9$
if(w!=null)w.O(0,x.geJ())
x.b9$=null
x.a9()},
bJ(){this.cB()
this.co()
this.eK()}}
B.aYf.prototype={
Ec(d){return this.bq6(d)},
bq6(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$Ec=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jn(0),$async$Ec)
case 3:$.auy()
s=y.N
r=A.R(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.R(["facingMode","user","width",A.R(["ideal",640],s,q),"height",A.R(["ideal",480],s,q),"frameRate",A.R(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.R5().zE(0,A.R(["audio",r,"video",q],s,y.z)),$async$Ec)
case 4:p=f
u.b=p
t.szS(0,p)
case 1:return A.f(v,w)}})
return A.h($async$Ec,w)},
vJ(d,e){return this.bqV(d,e)},
bqV(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vJ=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jn(0),$async$vJ)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.Ec(e),$async$vJ)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.auy().a7w(d,A.B(y.N,y.z)),$async$vJ)
case 6:t=v.a=g
s=u.Fe(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.UJ(0,p,u),$async$vJ)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.b(v.Bn(),$async$vJ)
case 11:t.e=new B.aYh(v)
t.Q=new B.aYi(v)
t.d=new B.aYj(v)
return A.f(null,w)}})
return A.h($async$vJ,w)},
aNm(d){var x,w,v,u=this
u.c=d
x=d.qR(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szS(0,d)
u.G7()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szS(0,d)
v=u.r
if(v!=null)v.$0()}}},
G7(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$G7=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OF(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aQg(n,s),$async$G7)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.o1().$1("Appel : volume distant impossible : "+A.ayP(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$G7,w)},
Bn(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bn=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.R(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cju(o)
m=B.cjt(o)
B.cjs(o)
r=new B.aTg(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.Ft(r),$async$Bn)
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
return A.h($async$Bn,w)},
CS(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CS=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ab("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.VU(0),$async$CS)
case 3:t=e
x=4
return A.b(s.Fr(0,t),$async$CS)
case 4:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CS,w)},
CT(d){return this.bgJ(d)},
bgJ(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CT=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ab("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Fu(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$CT)
case 3:x=4
return A.b(s.VR(0),$async$CT)
case 4:t=f
x=5
return A.b(s.Fr(0,t),$async$CT)
case 5:v=A.R(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CT,w)},
US(d){return this.bcx(d)},
bcx(d){var x=0,w=A.i(y.H),v=this,u
var $async$US=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ab("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.Fu(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$US)
case 2:return A.f(null,w)}})
return A.h($async$US,w)},
UM(d){return this.bce(d)},
bce(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$UM=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.UD(new B.ID(A.a2(d.h(0,"candidate")),A.a2(d.h(0,"sdpMid")),A.dO(d.h(0,"sdpMLineIndex")))),$async$UM)
case 3:case 1:return A.f(v,w)}})
return A.h($async$UM,w)},
a0H(d){return this.azo(d)},
azo(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a0H=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OF(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slc(0,t)
return A.f(null,w)}})
return A.h($async$a0H,w)},
Fp(d){return this.azd(d)},
azd(d){var x=0,w=A.i(y.H),v=this
var $async$Fp=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.aaa(d),$async$Fp)
case 2:v.CW=d
x=3
return A.b(v.G7(),$async$Fp)
case 3:return A.f(null,w)}})
return A.h($async$Fp,w)},
a0D(d){return this.az5(d)},
az5(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a0D=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qR(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slc(0,d)
return A.f(null,w)}})
return A.h($async$a0D,w)},
V1(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$V1=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qR(0)
if(s==null)s=D.ER
if(s.length===0){x=1
break}x=3
return A.b(B.bSY(C.b.gS(s)),$async$V1)
case 3:case 1:return A.f(v,w)}})
return A.h($async$V1,w)},
rB(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rB=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qR(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auy()
m=y.N
l=y.S
x=7
return A.b(new B.R5().zE(0,A.R(["audio",!1,"video",A.R(["facingMode","user","width",A.R(["ideal",640],m,l),"height",A.R(["ideal",480],m,l),"frameRate",A.R(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rB)
case 7:r=a2
q=J.bXP(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.h7(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dq(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cF(m,y.H),$async$rB)
case 8:s.d.szS(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cbB(e,p,m),$async$rB)
case 9:o=a2
s.as=o
x=10
return A.b(s.Bn(),$async$rB)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bXO(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3R(n)
if(!i.b(g)){f=new A.av($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rB)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$rB,w)},
JR(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$JR=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rB(),$async$JR)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.CS(),$async$JR)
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
return A.h($async$JR,w)},
z6(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$z6=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bO()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.auy()
x=7
return A.b(new B.R5().F2(A.R(["video",!0,"audio",!1],y.N,y.z)),$async$z6)
case 7:q=a3
p=J.bXP(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.h7(p)
l=s.b
k=l==null?null:l.qR(0)
n=k==null?D.ER:k
s.ax=J.az(n)!==0?J.h7(n):null
x=8
return A.b(r.a_9(o),$async$z6)
case 8:s.at=q
s.ay=!0
s.d.szS(0,q)
x=9
return A.b(s.Bn(),$async$z6)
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
l=l==null?null:J.bXO(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3R(m)
if(!g.b(e)){d=new A.av($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$z6)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$z6,w)},
Cj(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cj=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.a_9(q),$async$Cj)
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
o=o==null?null:o.Fe(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3R(p)
if(!k.b(i)){h=new A.av($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$Cj)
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
s.d.szS(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Cj,w)},
Pw(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Pw=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.b(J.cbZ(o),$async$Pw)
case 7:r=e
q=B.cwa(r,s.Q)
s.Q=q
A.o1().$1("Appel : statistiques : "+B.c6o(q))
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Pw,w)},
hb(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hb=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Fe(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3R(r)
if(!m.b(k)){j=new A.av($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hb)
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
return A.b(B.aaa(!1),$async$hb)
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
p=p==null?null:p.au(0)
x=20
return A.b(y.x.b(p)?p:A.cF(p,y.H),$async$hb)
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
p=p==null?null:p.Fe(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3R(q)
if(!m.b(k)){j=new A.av($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hb)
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
return A.b(s.d.m(),$async$hb)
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
return A.b(s.e.m(),$async$hb)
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
return A.h($async$hb,w)}}
B.a5u.prototype={
gbeR(){return this.b!=null&&!this.e},
VI(d,e){return this.beS(d,e)},
beS(d,e){var x=0,w=A.i(y.H),v=this
var $async$VI=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.G5(),$async$VI)
case 2:return A.f(null,w)}})
return A.h($async$VI,w)},
G5(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$G5=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.ccp(B.bS0(A.c9(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$G5)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkg().a.C(0,C.a3.fP(A.R(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cM(o,A.v(o).i("cM<1>")).bh(s.gb3T(),!0,s.gb2c(),new B.azP(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4A()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$G5,w)},
b3U(d){var x,w,v,u
try{x=C.a3.d5(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.C(0,B.bU4(w))}catch(u){}},
a4A(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.C(0,null)
return}x=D.amj[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.d8(A.cp(0,0,0,x),new B.azQ(w))},
Lf(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Lf=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.b(y.x.b(s)?s:A.cF(s,y.H),$async$Lf)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkg().au(0)
x=7
return A.b(y._.b(s)?s:A.cF(s,y.z),$async$Lf)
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
return A.h($async$Lf,w)}}
B.a9h.prototype={
ta(d){return this.bnm(d)},
bnm(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$ta=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.Nq():r).aP(0),$async$ta)
case 6:x=7
return A.b(t.a.acc(d),$async$ta)
case 7:x=8
return A.b(t.a.iM(C.Kf),$async$ta)
case 8:x=9
return A.b(t.a.ia(1),$async$ta)
case 9:x=10
return A.b(t.a.e5(0),$async$ta)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.o1().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$ta,w)},
e2(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e2=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aP(0)
x=6
return A.b(y.x.b(s)?s:A.cF(s,y.H),$async$e2)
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
return A.h($async$e2,w)},
hb(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hb=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cF(s,y.H),$async$hb)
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
return A.h($async$hb,w)}}
B.aT5.prototype={
a7w(d,e){return this.bgm(d,e)},
bgm(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a7w=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.R(["mandatory",A.B(r,r),"optional",A.a([A.R(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iz(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bG(t)))
t=J.o(s)
v=B.cjr(C.dm.goY().bo(new A.eZ(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a7w,w)}}
B.oG.prototype={
OF(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d2(w,A.a3(w).i("d2<1,as>"))
J.fy(w,new B.aOr(x))
return x},
qR(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d2(w,A.a3(w).i("d2<1,as>"))
J.fy(w,new B.aOs(x))
return x},
Fe(d){var x=A.G(this.OF(0),!0,y.G)
C.b.B(x,this.qR(0))
return x}}
B.a9Q.prototype={
aGv(d){var x=this,w=x.d
w.addEventListener("ended",A.bE(new B.aOo(x)))
w.addEventListener("mute",A.bE(new B.aOp(x)))
w.addEventListener("unmute",A.bE(new B.aOq(x)))},
slc(d,e){this.d.enabled=e},
UT(d,e){return this.bcA(0,e)},
bcA(d,e){var x=0,w=A.i(y.H),v=this
var $async$UT=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dm(v.d.applyConstraints(y.m.a(A.bG(e))),y.X),$async$UT)
case 2:return A.f(null,w)}})
return A.h($async$UT,w)},
aP(d){var x=0,w=A.i(y.H),v=this
var $async$aP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aP,w)}}
B.R5.prototype={
zE(d,e){return this.ayg(0,e)},
ayg(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zE=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cuE())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.im(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aOd())
e.ce(0,"audio",new B.aOe())}catch(a0){A.py("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fP(e.h(0,"audio"),i,i).am(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fy(s,new B.aOf(r))
J.im(e.h(0,"audio"),"optional")
J.o4(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bb(a0)
A.py("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bG(e)
x=10
return A.b(A.dm(o.getUserMedia(h.a(n)),h),$async$zE)
case 10:m=a2
v=new B.oG(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dm(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zE)
case 11:l=a2
v=new B.oG(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zE,w)},
F2(d){return this.axD(d)},
axD(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$F2=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bG(d)
n=y.m
x=10
return A.b(A.dm(s.getDisplayMedia(n.a(r)),n),$async$F2)
case 10:q=f
v=new B.oG(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bG(A.R(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dm(n.getUserMedia({video:m,audio:l}),y.m),$async$F2)
case 11:p=f
v=new B.oG(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ae(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$F2,w)}}
B.abV.prototype={
aGF(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bE(new B.aT7(x)))
w.addEventListener("icecandidate",A.bE(new B.aT8(x)))
w.addEventListener("iceconnectionstatechange",A.bE(new B.aT9(x)))
w.onicegatheringstatechange=A.bE(new B.aTa(x))
w.addEventListener("signalingstatechange",A.bE(new B.aTb(x)))
if(!$.bWA())w.addEventListener("connectionstatechange",A.bE(new B.aTc(x)))
w.addEventListener("negotiationneeded",A.bE(new B.aTd(x)))
w.addEventListener("track",A.bE(new B.aTe(x)))},
VU(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VU=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dm(s.createOffer(y.m.a(A.bG(A.B(y.N,y.z)))),y.A),$async$VU)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VU,w)},
VR(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dm(s.createAnswer(y.m.a(A.bG(A.B(y.N,y.z)))),y.A),$async$VR)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VR,w)},
Fr(d,e){return this.azi(0,e)},
azi(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fr=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dm(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fr)
case 2:return A.f(null,w)}})
return A.h($async$Fr,w)},
Fu(d,e){return this.azz(0,e)},
azz(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fu=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dm(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fu)
case 2:return A.f(null,w)}})
return A.h($async$Fu,w)},
UD(d){return this.bbN(d)},
bbN(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$UD=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dm(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UD)
case 2:return A.f(null,w)}})
return A.h($async$UD,w)},
OS(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$OS=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dm(r.getStats(),y.m),$async$OS)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a33(new B.aTf(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$OS,w)},
au(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$au=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dq(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$au,w)},
UJ(d,e,f){return this.bc9(0,e,f)},
bc9(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$UJ=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abX(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UJ,w)}}
B.abX.prototype={
a_9(d){return this.bsq(d)},
bsq(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$a_9,w)},
Ft(d){return this.azq(d)},
azq(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ft=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a3(o).i("ad<1,ak<m,@>>")
n=A.bG(A.G(new A.ad(o,new B.aTk(),n),!0,n.i("aw.E")))
o=n==null?A.bG([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dm(p.setParameters(r),y.X),$async$Ft)
case 7:x=8
return A.b(A.dq(!0,y.y),$async$Ft)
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
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Ft,w)}}
B.bTU.prototype={
aP(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aP,w)}}
B.T0.prototype={
sau4(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DA()
if(x!=null)x.style.objectFit=e},
ao7(){var x=this,w=x.DA(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqZ(u,x.z!=null,0,t))},
szS(d,e){var x,w,v,u,t=this
if(e==null){x=t.DA()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qR(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a8(y.l.b(x)?x:new A.d2(x,A.a3(x).i("d2<1,as>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OF(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a8(y.l.b(x)?x:new A.d2(x,A.a3(x).i("d2<1,as>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aP5()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DA()
if(u!=null){u.srcObject=t.x
x=t.DA()
x.toString
t.aem(x)}t.sl(0,t.a.bfl(t.z!=null))},
aP5(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DA(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].Y(0)
q=u.DA()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eD()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jn(d){var x=0,w=A.i(y.H),v=this
var $async$jn=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.MP()
$.rn().vO("RTCVideoRenderer-"+v.Q,new B.aTq(v),!0)
return A.f(null,w)}})
return A.h($async$jn,w)},
aem(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.T2.prototype={
R(){return new B.T3()}}
B.T3.prototype={
W(){var x,w,v=this
v.Z()
v.a.c.a7(0,v.gaZL())
x=v.a
w=x.c
w.as=x.e
w.sau4(0,x.d===D.uT?"contain":"cover")},
aZM(){if(this.c!=null)this.p(new B.aTr())},
m(){if(this.c!=null)this.a9()},
aU(d){var x,w
this.b6(d)
A.d8(A.cp(0,0,10,0),new B.aTt(this))
x=this.a
w=x.c
w.sau4(0,x.d===D.uT?"contain":"cover")},
u(d){return new A.m4(new B.aTs(this),null)}}
B.a7Y.prototype={
aGd(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aK()
x.a=new B.Yq(d,x,new A.b6(new A.av(w,y.c),y.u),e)
if(f.a.giG())f.a=new B.UC(g.i("@<0>").aQ(g).i("UC<1,2>")).hU(f.a)
w=A.hM(null,new B.aHv(f,x),null,!0,g)
x.b!==$&&A.aK()
x.b=w},
akl(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.c()
w.au(0)}}
B.Yq.prototype={
C(d,e){if(this.e)throw A.j(A.ab("Cannot add event after closing."))
if(this.d)return
this.a.a.C(0,e)},
dQ(d,e){if(this.e)throw A.j(A.ab("Cannot add event after closing."))
if(this.d)return
this.aRH(d,e)},
h3(d){return this.dQ(d,null)},
aRH(d,e){var x=this
if(x.w){x.a.a.dQ(d,e)
return}x.c.jM(d,e)
x.akm()
x.b.akl()
x.a.a.au(0).fN(new B.bdE())},
au(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akl()
x.c.cY(0,x.a.a.au(0))}return x.c.a},
akm(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dc(0)
return},
$ied:1}
B.aes.prototype={}
B.aet.prototype={}
B.z6.prototype={
afD(d,e){var x=this.b
if((x.b&4)!==0)return
x.C(0,new B.FJ(d,e))
x.au(0)},
acb(d){var x
if((this.b.b&4)!==0)throw A.j(B.bUy())
x=A.bG(d)
x.toString
this.a.send(x)},
xZ(d,e,f){return this.bev(0,e,f)},
bev(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xZ=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bUy())
u.au(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xZ,w)},
$ibUx:1}
B.ut.prototype={}
B.JR.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.JR&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fi.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fi&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h0(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FJ.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.FJ&&e.a===this.a&&e.b===this.b},
gE(d){return A.h0([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Km.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$iby:1}
B.Kl.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.ava.prototype={
gkg(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aG()
v=w.w=new B.as_(w,x)}return v},
aFY(d){d.iv(0,new B.ave(this),new B.avf(this),y.a)}}
B.as_.prototype={
au(d){var x=this.b
x.e=x.d=null
return this.aBn(0)}}
B.ag1.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$iby:1}
B.xg.prototype={
K(){return"RTCSignalingState."+this.b}}
B.SX.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.xe.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.ns.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.abY.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.xf.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aT4.prototype={}
B.R6.prototype={}
B.HE.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aOb.prototype={}
B.ID.prototype={}
B.SY.prototype={}
B.bTT.prototype={}
B.abW.prototype={}
B.IE.prototype={}
B.IC.prototype={}
B.aTg.prototype={}
B.SZ.prototype={}
B.aTl.prototype={}
B.Cp.prototype={}
B.V0.prototype={}
B.T_.prototype={}
B.T1.prototype={
aqZ(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.T1(x,w,v)},
bfl(d){return this.aqZ(null,d,null,null)},
k(d){var x=this
return A.a0(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["an<~>()","~()","~(Jo)","bp(ID)","bp(T_)","bp(ns)","~(@)","oG(@)","IC(as)","ak<m,@>(IE)","bp(bUx)","~(ut)"])
B.aZn.prototype={
$0(){return J.cbE(this.a.bc())},
$S:1}
B.aZo.prototype={
$1(d){var x,w,v,u
try{this.b.C(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bb(v)
this.b.dQ(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bOR.prototype={
$1(d){var x,w,v,u=$.aT().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a3.fP(A.R(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:17}
B.bOQ.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awA.prototype={
$1(d){if(d==null)return null
return A.bK(J.o(d))},
$S:149}
B.baN.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baM())},
$S:0}
B.baM.prototype={
$0(){},
$S:0}
B.baz.prototype={
$1(d){this.a.wO("candidat_ice",d,!1)},
$S:115}
B.baA.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bay(x))},
$S:0}
B.bay.prototype={
$0(){return this.a.go=!0},
$S:0}
B.baB.prototype={
$0(){this.a.lT(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baC.prototype={
$0(){},
$S:0}
B.baD.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.bax(x,w))},
$S:40}
B.bax.prototype={
$0(){return this.a.CW=new A.aP(Date.now(),0,!1).eN(this.b)},
$S:0}
B.baE.prototype={
$1(d){},
$S:209}
B.baF.prototype={
$1(d){this.a.wU()},
$S:40}
B.bac.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wO("annule",C.aB,!1)
x.lT(A.w("Pas de r\xe9ponse"))}},
$S:0}
B.baf.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.w("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.w("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bag.prototype={
$1(d){this.a.wO("candidat_ice",d,!1)},
$S:115}
B.bah.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bae(x))},
$S:0}
B.bae.prototype={
$0(){return this.a.go=!0},
$S:0}
B.bai.prototype={
$0(){this.a.lT(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baj.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bak.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.bad(x,w))},
$S:40}
B.bad.prototype={
$0(){return this.a.CW=new A.aP(Date.now(),0,!1).eN(this.b)},
$S:0}
B.bal.prototype={
$1(d){},
$S:209}
B.bam.prototype={
$1(d){this.a.wU()},
$S:40}
B.baH.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.T6()},
$S:34}
B.baI.prototype={
$1(d){this.a.lT(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.baJ.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2G("offre",d)},
$S:1103}
B.baK.prototype={
$1(d){this.a.lT(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.baw.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bat.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aP(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.bau.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bav.prototype={
$1(d){var x=this.a.c
if(x!=null)A.V(x,!1).cd()},
$S:6}
B.baG.prototype={
$1(d){return A.B(y.N,y.z)},
$S:170}
B.ba8.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.ba6.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.ba7.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bab.prototype={
$0(){return this.a.at=!0},
$S:0}
B.ba5.prototype={
$1(d){var x=null,w=A.k(A.w("Statistiques de l\u2019appel"),x,x,x,x,x,C.cS,x,x,x),v=this.a,u=A.e8(A.k(v,x,x,x,x,x,C.cS,x,x,x),x,C.r,x,x,x,C.A)
return A.ck(A.a([A.aU(!1,A.k(A.w("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.ba3(d),x,x),A.aU(!1,A.k(A.w("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.ba4(v,d),x,x)],y.p),D.qt,u,x,w)},
$S:13}
B.ba3.prototype={
$0(){return A.V(this.a,!1).cd()},
$S:0}
B.ba4.prototype={
$0(){var x,w,v=null
A.zh(new A.rG(this.a))
x=this.b
A.V(x,!1).cd()
w=A.w("Statistiques copi\xe9es.")
x.D(y.q).f.N(A.ag(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.ba9.prototype={
$0(){},
$S:0}
B.baa.prototype={
$0(){},
$S:0}
B.bao.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).cd()
x.Gc()},
$S:0}
B.bap.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).cd()
x.Gf()},
$S:0}
B.baq.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).cd()
x.FW()},
$S:0}
B.bar.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).YE().bd(0,new B.ban(x),y.H)},
$S:0}
B.ban.prototype={
$1(d){return this.a.alI()},
$S:10}
B.bas.prototype={
$1(d){return A.fD(!0,A.N(this.a,C.m,C.h,C.D),C.M,!0)},
$S:195}
B.baL.prototype={
$2(d,e){if(!d)this.a.II()},
$S:234}
B.bCd.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c2U(A.ac(u,u,C.j,u,u,new A.ap(u,u,A.cS(C.t.bK(t*(1-s)),3),u,u,u,C.bq),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ac(u,u,C.j,u,u,new A.ap(u,u,A.cS(C.t,2),u,u,u,C.bq),u,w,u,u,u,u,u,w)
e.toString
return A.eC(C.U,A.a([s,w,e],y.p),C.i,C.bg,u)},
$S:1104}
B.bPg.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1105}
B.aYh.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.R(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYi.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aNm(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYj.prototype={
$1(d){var x
if(d===D.OZ){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYg.prototype={
$0(){var x=this.a
if(x.ay){x.Cj()
x=x.ch
if(x!=null)x.$0()}},
$S:24}
B.azP.prototype={
$1(d){return this.a.a4A()},
$S:18}
B.azQ.prototype={
$0(){var x=this.a
if(!x.e)x.G5()},
$S:0}
B.bPJ.prototype={
$1(d){return d.length!==0},
$S:11}
B.aOr.prototype={
$1(d){return this.a.push(B.bTi(d))},
$S:18}
B.aOs.prototype={
$1(d){return this.a.push(B.bTi(d))},
$S:18}
B.aOo.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:23}
B.aOp.prototype={
$1(d){},
$S:23}
B.aOq.prototype={
$1(d){},
$S:23}
B.aOd.prototype={
$0(){return!1},
$S:49}
B.aOe.prototype={
$0(){return!1},
$S:49}
B.aOf.prototype={
$1(d){J.fy(d,new B.aOc(this.a))},
$S:115}
B.aOc.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aT7.prototype={
$1(d){},
$S:23}
B.aT8.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.ID(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:23}
B.aT9.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cue(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bWA())switch(w.cx.a){case 0:w.cy=D.P3
break
case 1:w.cy=D.P4
break
case 3:w.cy=D.P5
break
case 5:w.cy=D.P1
break
case 6:w.cy=D.P2
break
case 7:w.cy=D.uR
break
default:break}},
$S:31}
B.aTa.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cuf(w.iceGatheringState)},
$S:31}
B.aTb.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cwq(w.signalingState)},
$S:31}
B.aTc.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cvZ(w.connectionState)},
$S:31}
B.aTd.prototype={
$1(d){},
$S:31}
B.aTe.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bTi(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d2(w,A.a3(w).i("d2<1,as>"))
v=J.cI(w,new B.aT6(v),y.h)
u.$1(new B.T_(A.G(v,!0,v.$ti.i("aw.E")),x))}},
$S:23}
B.aT6.prototype={
$1(d){return new B.oG(d,this.a.as)},
$S:z+7}
B.aTf.prototype={
$2(d,e){var x,w,v=y.M.a(A.EH(d)),u=A.B(y.N,y.z)
for(x=v.geA(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.V0(d.type,u))},
$S:1106}
B.aTj.prototype={
$1(d){var x="id",w=y.f.a(A.EH(d)),v=J.d9(w)
if(v.am(w,x))v.j(w,x,C.e.v(A.iL(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.IC()},
$S:z+8}
B.aTi.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EH(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.ba(j)
x=d.maxFramerate
x=x==null?o:A.ba(x)
w=d.minBitrate
w=w==null?o:A.ba(w)
v=d.numTemporalLayers
v=v==null?o:A.ba(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.ba(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.R(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c7t(p.h(0,"priority"))
l=k==null?D.uS:k
this.a.push(new B.IE(q,r,s,u,t,v,w,x,j,l,B.c7t(p.h(0,"networkPriority"))))},
$S:18}
B.aTh.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.ba(v)
u=d.parameters
u=u==null?s:A.EH(u)
t=y.z
t=A.R(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abW())},
$S:18}
B.aTk.prototype={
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
x=$.cbs()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bPR.prototype={
$1(d){return J.jD(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:11}
B.aTq.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].Y(0)
C.b.ae(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aem(t)
v=y.bU.c
w.push(A.hx(t,"canplay",new B.aTm(x),!1,v))
w.push(A.hx(t,"resize",new B.aTn(x),!1,v))
w.push(A.hx(t,"error",new B.aTo(t),!1,v))
w.push(A.hx(t,"ended",new B.aTp(),!1,v))
return t},
$S:150}
B.aTm.prototype={
$1(d){this.a.ao7()},
$S:18}
B.aTn.prototype={
$1(d){this.a.ao7()},
$S:18}
B.aTo.prototype={
$1(d){var x,w,v=this.a.error
A.py("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Kj.h(0,A.aj(v,"code"))
x.toString
w=!J.p(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.nl(x,C.Ki.h(0,A.aj(v,"code")),w,null))},
$S:17}
B.aTp.prototype={
$1(d){},
$S:18}
B.aTr.prototype={
$0(){},
$S:0}
B.aTt.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTs.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIj("RTCVideoRenderer-"+w.Q)
else w=A.ac(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cn(A.ac(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1107}
B.aHv.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.i4(w.gl6(w),new B.aHu(v),w.grA())},
$S:0}
B.aHu.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.akm()
x=x.b
x===$&&A.c()
x.au(0)},
$S:0}
B.bdE.prototype={
$1(d){},
$S:19}
B.ayI.prototype={
$1(d){this.a.cY(0,this.b)},
$S:23}
B.ayJ.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hK(new B.Km("Failed to connect WebSocket"))
else this.b.afD(1006,"error")},
$S:23}
B.ayK.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.JR(A.bi(x))
else if(typeof x==="object"&&A.c04(y.m.a(x),"ArrayBuffer"))w.b=new B.Fi(A.HO(y.R.a(x),0,null))
else throw A.j(A.ab("unexpected message type: "+J.aB(x).k(0)))
v.C(0,w.bc())},
$S:17}
B.ayL.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cY(0,this.b)
this.b.afD(d.code,d.reason)},
$S:23}
B.ave.prototype={
$1(d){var x=d.b,w=this.a
new A.cM(x,A.v(x).i("cM<1>")).de(new B.avb(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cM(x,A.v(x).i("cM<1>")).bnH(new B.avc(d),new B.avd(w,d))
w.f.dc(0)},
$S:z+10}
B.avb.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JR
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.C(0,w)
break $label0$0}x=d instanceof B.Fi
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.C(0,v)
break $label0$0}if(d instanceof B.FJ){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.au(0)}}},
$S:z+11}
B.avc.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.au(B.bUy())
s=A.bG(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acb(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acb(new Uint8Array(A.bv(u)))
break $label1$1}t=A.aS("Cannot send "+J.aB(d).k(0))
throw A.j(t)}}catch(r){if(!(A.ae(r) instanceof B.Kl))throw r}},
$S:14}
B.avd.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xZ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.Kl))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.avf.prototype={
$1(d){var x,w=d instanceof A.VI?d:new B.ag1(J.o(d)),v=this.a
v.f.hK(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.h3(w)
v=v.a
v===$&&A.c()
v.au(0)},
$S:31};(function aliases(){var x=B.Gl.prototype
x.aBn=x.au
x=B.a2G.prototype
x.aF9=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XP.prototype,"ganZ","ao_",2)
w(v,"galk","II",0)
w(v,"galH","alI",1)
w(v,"gaeF","Qd",0)
w(v,"gaeE","Qc",0)
w(v,"gaeC","Qa",0)
w(v,"gaeD","Gc",0)
w(v,"gaeG","Qe",0)
w(v,"gaku","b_V",1)
x(v=B.a5u.prototype,"gb3T","b3U",6)
w(v,"gb2c","a4A",1)
w(B.T0.prototype,"ge3","m",0)
w(B.T3.prototype,"gaZL","aZM",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.X,[B.Gl,B.awy,B.Jo,B.a5N,B.aYf,B.a5u,B.a9h,B.aT4,B.R6,B.HE,B.aOb,B.SY,B.SZ,B.aTl,B.aet,B.Yq,B.aes,B.z6,B.ut,B.Km,B.ag1,B.ID,B.bTT,B.abW,B.IE,B.IC,B.aTg,B.Cp,B.V0,B.T_,B.T1])
v(B.UC,A.fE)
w(A.zi,[B.aZn,B.bOQ,B.baN,B.baM,B.baA,B.bay,B.baB,B.baC,B.bax,B.bac,B.baf,B.bah,B.bae,B.bai,B.baj,B.bad,B.baw,B.bat,B.bau,B.ba8,B.ba6,B.ba7,B.bab,B.ba3,B.ba4,B.ba9,B.baa,B.bao,B.bap,B.baq,B.bar,B.aYg,B.azQ,B.aOd,B.aOe,B.aTr,B.aTt,B.aHv,B.aHu,B.avd])
w(A.pQ,[B.aZo,B.bOR,B.awA,B.baz,B.baD,B.baE,B.baF,B.bag,B.bak,B.bal,B.bam,B.baH,B.baI,B.baJ,B.baK,B.bav,B.baG,B.ba5,B.ban,B.bas,B.bPg,B.aYh,B.aYi,B.aYj,B.azP,B.bPJ,B.aOr,B.aOs,B.aOo,B.aOp,B.aOq,B.aOf,B.aT7,B.aT8,B.aT9,B.aTa,B.aTb,B.aTc,B.aTd,B.aTe,B.aT6,B.aTj,B.aTi,B.aTh,B.aTk,B.bPR,B.aTq,B.aTm,B.aTn,B.aTo,B.aTp,B.bdE,B.ayI,B.ayJ,B.ayK,B.ayL,B.ave,B.avb,B.avc,B.avf])
w(A.Q,[B.vQ,B.LD,B.T2])
w(A.U,[B.XP,B.a2G,B.T3])
w(A.Oh,[B.baL,B.bCd,B.aOc,B.aTf,B.aTs])
w(A.a_,[B.ai3,B.WN,B.y8])
v(B.amP,B.a2G)
v(B.aT5,B.aT4)
v(B.oG,B.R6)
v(B.a9Q,B.HE)
v(B.R5,B.aOb)
v(B.abV,B.SY)
v(B.abX,B.SZ)
v(B.bTU,B.aTl)
v(B.T0,A.dx)
w(B.aet,[B.a7Y,B.ava])
w(B.ut,[B.JR,B.Fi,B.FJ])
v(B.Kl,B.Km)
v(B.as_,B.Gl)
w(A.ajG,[B.xg,B.SX,B.xe,B.ns,B.abY,B.xf])
x(B.a2G,A.eI)})()
A.arC(b.typeUniverse,JSON.parse('{"Gl":{"ed":["1"]},"UC":{"fE":["1","2"],"fE.S":"1","fE.T":"2"},"LD":{"Q":[],"l":[]},"vQ":{"Q":[],"l":[]},"XP":{"U":["vQ"]},"ai3":{"a_":[],"l":[]},"WN":{"a_":[],"l":[]},"y8":{"a_":[],"l":[]},"amP":{"U":["LD"]},"oG":{"R6":[]},"a9Q":{"HE":[]},"abV":{"SY":[]},"abX":{"SZ":[]},"T0":{"dx":["T1"],"aM":[]},"T2":{"Q":[],"l":[]},"T3":{"U":["T2"]},"Yq":{"ed":["1"]},"z6":{"bUx":[]},"JR":{"ut":[]},"Fi":{"ut":[]},"FJ":{"ut":[]},"Km":{"by":[]},"Kl":{"by":[]},"as_":{"ed":["@"]},"ag1":{"by":[]}}'))
A.c4c(b.typeUniverse,JSON.parse('{"Gl":1,"Yq":1,"aet":1}'))
var y=(function rtii(){var x=A.ar
return{b:x("z6"),L:x("by"),_:x("an<@>"),x:x("an<~>"),T:x("C<ak<m,J>>"),t:x("C<ak<m,@>>"),Q:x("C<HE>"),B:x("C<abW>"),O:x("C<IE>"),o:x("C<V0>"),d:x("C<jr<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<X?>"),m:x("as"),M:x("QP<X?,X?>"),l:x("E<as>"),F:x("E<ak<m,@>>"),J:x("E<V0>"),j:x("E<@>"),I:x("E<u>"),P:x("ak<m,@>"),f:x("ak<@,@>"),E:x("R6"),G:x("HE"),h:x("oG"),R:x("qh"),a:x("bp"),K:x("X"),W:x("IC"),Y:x("SY"),e:x("SZ"),v:x("Cp"),Z:x("aes<X?>"),N:x("m"),i:x("qT"),k:x("fx"),D:x("ut"),U:x("am<m>"),g:x("cY<Jo>"),n:x("cY<~>"),V:x("b6<z6>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("XW<as>"),C:x("po<as>"),cF:x("av<z6>"),c:x("av<@>"),d4:x("av<~>"),q:x("Ef"),y:x("J"),z:x("@"),S:x("u"),A:x("as?"),cO:x("ak<m,@>?"),X:x("X?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qt=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a2B=new B.a5N(C.bS)
D.a6u=new A.W(8,20,8,20)
D.a6Q=new A.ei(1,C.aY,C.vE,null)
D.BH=new A.a4(57639,"MaterialIcons",null,!1)
D.a8x=new A.a4(58337,"MaterialIcons",null,!1)
D.a8y=new A.a4(58341,"MaterialIcons",null,!1)
D.a8F=new A.a4(58721,"MaterialIcons",null,!0)
D.a8J=new A.a4(58888,"MaterialIcons",null,!1)
D.a8M=new A.a4(59048,"MaterialIcons",null,!1)
D.a8N=new A.a4(59049,"MaterialIcons",null,!1)
D.abn=new A.aa(C.n9,null,C.f,null,null)
D.abm=new A.aa(C.n9,28,C.f,null,null)
D.a8Q=new A.a4(61044,"MaterialIcons",null,!1)
D.abw=new A.aa(D.a8Q,null,C.f,null,null)
D.BW=new A.a4(58923,"MaterialIcons",null,!1)
D.abz=new A.aa(D.BW,null,C.f,null,null)
D.aby=new A.aa(D.BW,20,C.f,null,null)
D.amj=A.a(x([1,2,4,8,16]),A.ar("C<u>"))
D.ER=A.a(x([]),y.Q)
D.Kx=new A.fs("FlutterWebRTC.Method",C.b6,null)
D.aD1=new B.ns(0,"RTCIceConnectionStateNew")
D.aD2=new B.ns(1,"RTCIceConnectionStateChecking")
D.aD3=new B.ns(2,"RTCIceConnectionStateCompleted")
D.aD4=new B.ns(3,"RTCIceConnectionStateConnected")
D.aD5=new B.ns(4,"RTCIceConnectionStateCount")
D.OZ=new B.ns(5,"RTCIceConnectionStateFailed")
D.aD6=new B.ns(6,"RTCIceConnectionStateDisconnected")
D.P_=new B.ns(7,"RTCIceConnectionStateClosed")
D.P0=new B.SX(0,"RTCIceGatheringStateNew")
D.aD7=new B.SX(1,"RTCIceGatheringStateGathering")
D.aD8=new B.SX(2,"RTCIceGatheringStateComplete")
D.uR=new B.xe(0,"RTCPeerConnectionStateClosed")
D.P1=new B.xe(1,"RTCPeerConnectionStateFailed")
D.P2=new B.xe(2,"RTCPeerConnectionStateDisconnected")
D.P3=new B.xe(3,"RTCPeerConnectionStateNew")
D.P4=new B.xe(4,"RTCPeerConnectionStateConnecting")
D.P5=new B.xe(5,"RTCPeerConnectionStateConnected")
D.P6=new B.xf(0,"veryLow")
D.uS=new B.xf(1,"low")
D.P7=new B.xf(2,"medium")
D.P8=new B.xf(3,"high")
D.aD9=new B.xg(0,"RTCSignalingStateStable")
D.aDa=new B.xg(1,"RTCSignalingStateHaveLocalOffer")
D.aDb=new B.xg(2,"RTCSignalingStateHaveRemoteOffer")
D.aDc=new B.xg(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aDd=new B.xg(4,"RTCSignalingStateHaveRemotePrAnswer")
D.P9=new B.xg(5,"RTCSignalingStateClosed")
D.aDe=new B.T1(0,0,0)
D.uT=new B.abY(0,"RTCVideoViewObjectFitContain")
D.Pa=new B.abY(1,"RTCVideoViewObjectFitCover")
D.wd=new A.A(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNg=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bVs=null
$.c3m=!1
$.c1w=1
$.cwN=A.R(["very-low",D.P6,"low",D.uS,"medium",D.P7,"high",D.P8],y.N,A.ar("xf"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cAr","auy",()=>new B.aT5())
x($,"cyv","bWA",()=>C.c.q(A.aj(A.aj(A.aj(A.bWg(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cFh","cbs",()=>A.R([D.P6,"very-low",D.uS,"low",D.P7,"medium",D.P8,"high"],A.ar("xf"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"q1M79CS1wq6qtOEfHMCpvnkkkO4=");