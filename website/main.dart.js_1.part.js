((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HC:function HC(){},Ww:function Ww(d){this.$ti=d},b2Z:function b2Z(d){this.a=d},b3_:function b3_(d,e){this.a=d
this.b=e},
cpg(d){var x
B.c4i()
if(d.length===0)return
x=A.c3(new B.c52(d))
self.window.addEventListener("beforeunload",x)
$.ccs=new B.c51(x)},
c4i(){var x=$.ccs
if(x!=null)x.$0()
$.ccs=null},
c52:function c52(d){this.a=d},
c51:function c51(d){this.a=d},
aAD(d){var x,w,v=new B.aAE(),u=J.K(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ac(u.h(d,"appele_id"))
A.ac(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aAC(t,x,w)},
caN(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kx(t,y.N,y.z):C.aU
if(u.h(d,"cree_le")!=null)A.c0(J.m(u.h(d,"cree_le")))
return new B.KG(s,x,w,v)},
cxA(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.aeP
x=A.a([],y.t)
for(r=J.af(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kx(s,u,t))}return new B.a8q(x)},
cqb(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oE(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.arp(w,v)},
cNi(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aru(u,A.jn(w)?w:null,v)},
aAC:function aAC(d,e,f){this.a=d
this.c=e
this.w=f},
aAE:function aAE(){},
KG:function KG(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a8q:function a8q(d){this.a=d},
axS(d){return B.cOg(d)},
cOg(d){var x=0,w=A.k(y.y),v
var $async$axS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$axS,w)},
chc(d,e,f,g,h,i,j,k,l,m){return new B.wS(f,m,h,l,i,d,j,k,e,g,null)},
cmf(d,e,f,g,h,i,j,k,l,m,n){return new B.al5(e,g,f,d,n,k,j,i,h,l,m,null)},
coa(d,e){var x=null
return new A.Q(C.nH,A.d(d.toUpperCase(),x,2,C.Y,x,x,A.L(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.ac,x,x),x)},
wS:function wS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_3:function a_3(d,e){var _=this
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
bgz:function bgz(d){this.a=d},
bgy:function bgy(){},
bgn:function bgn(d){this.a=d},
bgo:function bgo(d){this.a=d},
bgm:function bgm(d){this.a=d},
bgp:function bgp(d){this.a=d},
bgq:function bgq(){},
bgr:function bgr(d){this.a=d},
bgl:function bgl(d,e){this.a=d
this.b=e},
bgs:function bgs(){},
bgt:function bgt(d){this.a=d},
bg_:function bg_(d){this.a=d},
bg2:function bg2(d){this.a=d},
bg3:function bg3(d){this.a=d},
bg4:function bg4(d){this.a=d},
bg1:function bg1(d){this.a=d},
bg5:function bg5(d){this.a=d},
bg6:function bg6(d){this.a=d},
bg7:function bg7(d){this.a=d},
bg0:function bg0(d,e){this.a=d
this.b=e},
bg8:function bg8(){},
bg9:function bg9(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgw:function bgw(d){this.a=d},
bfZ:function bfZ(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgk:function bgk(d){this.a=d},
bgg:function bgg(d,e){this.a=d
this.b=e},
bgh:function bgh(d){this.a=d},
bgi:function bgi(d){this.a=d},
bgu:function bgu(){},
bfV:function bfV(d,e){this.a=d
this.b=e},
bfS:function bfS(d,e){this.a=d
this.b=e},
bfT:function bfT(d){this.a=d},
bfU:function bfU(d,e){this.a=d
this.b=e},
bfY:function bfY(d){this.a=d},
bfR:function bfR(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfQ:function bfQ(d,e){this.a=d
this.b=e},
bfW:function bfW(){},
bfX:function bfX(){},
bgb:function bgb(d){this.a=d},
bgc:function bgc(d){this.a=d},
bgd:function bgd(d){this.a=d},
bge:function bge(d){this.a=d},
bga:function bga(d){this.a=d},
bgf:function bgf(d){this.a=d},
bgx:function bgx(d){this.a=d},
al5:function al5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
YV:function YV(d,e){this.c=d
this.a=e},
zs:function zs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
N7:function N7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aq6:function aq6(d,e){var _=this
_.d=$
_.e0$=d
_.bc$=e
_.c=_.a=null},
bSz:function bSz(d,e){this.a=d
this.b=e},
a5l:function a5l(){},
cRp(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.af(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bs(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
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
cpq(d){var x=new B.c5v(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c5v:function c5v(){},
b1H:function b1H(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b1J:function b1J(d){this.a=d},
b1K:function b1K(d){this.a=d},
b1L:function b1L(d){this.a=d},
b1I:function b1I(d){this.a=d},
a86:function a86(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aDW:function aDW(d){this.a=d},
aDX:function aDX(d){this.a=d},
cpF(d){var x=y.U,w=A.E(new A.ah(A.a(d.split(" "),y.s),new B.c6a(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c6a:function c6a(){},
ac2:function ac2(){this.a=null},
aXv:function aXv(){},
ph:function ph(d,e,f){this.e=d
this.a=e
this.b=f},
aSH:function aSH(d){this.a=d},
aSI:function aSI(d){this.a=d},
ca3(d){var x=new B.acB(d)
x.aM2(d)
return x},
acB:function acB(d){this.d=d
this.c=null},
aSE:function aSE(d){this.a=d},
aSF:function aSF(d){this.a=d},
aSG:function aSG(d){this.a=d},
SJ:function SJ(){},
aSt:function aSt(){},
aSu:function aSu(){},
aSv:function aSv(d){this.a=d},
aSs:function aSs(d){this.a=d},
cD0(d,e){var x=y.N
x=new B.aeB(d,e,A.y(x,y.E),A.y(x,y.z))
x.aMc(d,e)
return x},
aeB:function aeB(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aXx:function aXx(d){this.a=d},
aXy:function aXy(d){this.a=d},
aXz:function aXz(d){this.a=d},
aXA:function aXA(d){this.a=d},
aXB:function aXB(d){this.a=d},
aXC:function aXC(d){this.a=d},
aXD:function aXD(d){this.a=d},
aXE:function aXE(d){this.a=d},
aXw:function aXw(d){this.a=d},
aXF:function aXF(d){this.a=d},
cD3(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>"))
x=J.cu(x,new B.aXJ(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cD2(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aXI(w))
return w},
cD1(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aXH(w))
return w},
aXJ:function aXJ(){},
aXI:function aXI(d){this.a=d},
aXH:function aXH(d){this.a=d},
aeD:function aeD(d){this.a=d},
aXK:function aXK(){},
caC:function caC(d){this.a=d},
cPI(){return C.b.my(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c6i())!==-1},
c6i:function c6i(){},
ck1(){var x=A.a([],y.d),w=$.ck2
$.ck2=w+1
return new B.UT(w,x,D.b4Y,$.ae())},
UT:function UT(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXQ:function aXQ(d){this.a=d},
aXM:function aXM(d){this.a=d},
aXN:function aXN(d){this.a=d},
aXO:function aXO(d){this.a=d},
aXP:function aXP(){},
caD(d,e,f){return new B.UV(d,f,e,null)},
UV:function UV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UW:function UW(){this.c=this.a=null},
aXR:function aXR(){},
aXT:function aXT(d){this.a=d},
aXS:function aXS(d){this.a=d},
chT(d,e,f,g){var x,w={}
w.a=d
x=new B.aaH(g.i("aaH<0>"))
x.aLJ(e,f,w,g)
return x},
aaH:function aaH(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLJ:function aLJ(d,e){this.a=d
this.b=e},
aLI:function aLI(d){this.a=d},
a_M:function a_M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bk8:function bk8(){},
ah7:function ah7(d){this.b=this.a=$
this.$ti=d},
ah8:function ah8(){},
c8K(d,e){return B.cwz(d,e)},
cwz(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c8K=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a0r("ws")&&!d.a0r("wss"))throw A.l(A.fm(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Av(r,A.i7(null,null,null,!1,y.D))
u=new A.aF($.aL,y.cF)
p=new A.bl(u,y.V)
if(J.r(r.readyState,1))p.d8(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.LE("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pY(r,"open",!1,y.C).gT(0).bk(0,new B.aCR(p,q),y.H)
t=y.C
s=y.H
new A.pY(r,"error",!1,t).gT(0).bk(0,new B.aCS(p,q),s)
A.hQ(r,"message",new B.aCT(q),!1,y.m)
new A.pY(r,"close",!1,t).gT(0).bk(0,new B.aCU(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c8K,w)},
Av:function Av(d,e){this.a=d
this.b=e},
aCR:function aCR(d,e){this.a=d
this.b=e},
aCS:function aCS(d,e){this.a=d
this.b=e},
aCT:function aCT(d){this.a=d},
aCU:function aCU(d,e){this.a=d
this.b=e},
cbi(){return new B.LD("Connection Closed")},
vl:function vl(){},
L8:function L8(d){this.a=d},
GA:function GA(d){this.a=d},
H_:function H_(d,e){this.a=d
this.b=e},
LE:function LE(d){this.a=d},
LD:function LD(d){this.a=d},
cvS(d){var x=null,w=$.aL,v=new B.ah7(y.Z),u=y.X,t=A.i7(x,x,x,!0,u),s=A.i7(x,x,x,!0,u)
v.a=B.chT(new A.d3(s,A.x(s).i("d3<1>")),new A.NC(t),!0,u)
v.b=B.chT(new A.d3(t,A.x(t).i("d3<1>")),new A.NC(s),!1,u)
v=new B.az7(new A.bl(new A.aF(w,y.d4),y.w),v)
v.aLt(d)
return v},
az7:function az7(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azb:function azb(d){this.a=d},
az8:function az8(d){this.a=d},
az9:function az9(d){this.a=d},
aza:function aza(d,e){this.a=d
this.b=e},
azc:function azc(d){this.a=d},
avp:function avp(d,e){this.b=d
this.a=e},
aiG:function aiG(d){this.a=d},
cPd(d){switch(d){case"new":return D.b4L
case"checking":return D.b4M
case"connected":return D.b4O
case"completed":return D.b4N
case"failed":return D.Qr
case"disconnected":return D.b4Q
case"closed":return D.Qs
case"count":return D.b4P}return D.Qs},
cPe(d){switch(d){case"new":return D.Qt
case"gathering":return D.b4R
case"complete":return D.b4S}return D.Qt},
cRI(d){switch(d){case"stable":return D.b4T
case"have-local-offer":return D.b4U
case"have-local-pranswer":return D.b4W
case"have-remote-offer":return D.b4V
case"have-remote-pranswer":return D.b4X
case"closed":return D.QC}return D.QC},
cR9(d){switch(d){case"new":return D.Qw
case"connecting":return D.Qx
case"connected":return D.Qy
case"closed":return D.vY
case"disconnected":return D.Qv
case"failed":return D.Qu}return D.vY},
cqC(d){if(d==null)return null
return $.cS6.h(0,d)},
yt:function yt(d,e){this.a=d
this.b=e},
UP:function UP(d,e){this.a=d
this.b=e},
yr:function yr(d,e){this.a=d
this.b=e},
o8:function o8(d,e){this.a=d
this.b=e},
aeE:function aeE(d,e){this.a=d
this.b=e},
ys:function ys(d,e){this.a=d
this.b=e},
aXu:function aXu(){},
SK:function SK(){},
IX:function IX(){},
aSr:function aSr(){},
JW:function JW(d,e,f){this.a=d
this.b=e
this.c=f},
UQ:function UQ(){},
caB:function caB(){},
aeC:function aeC(){},
JX:function JX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JV:function JV(d){this.b=d},
aXG:function aXG(d){this.d=d},
UR:function UR(){},
aXL:function aXL(){},
DF:function DF(d,e){this.a=d
this.b=e},
WV:function WV(d,e,f){this.a=d
this.b=e
this.d=f},
US:function US(d,e){this.b=d
this.c=e},
UU:function UU(d,e,f){this.a=d
this.b=e
this.c=f},
ccN(){var x=0,w=A.k(y.H),v
var $async$ccN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ccN,w)},
c9F(d){var x=0,w=A.k(y.y)
var $async$c9F=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c9F,w)},
acV(d){var x=0,w=A.k(y.H),v
var $async$acV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b7v("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$acV)
case 2:return A.i(null,w)}})
return A.j($async$acV,w)},
aUz(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUz=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kx(y.f.a(A.FW(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.XQ(0,u),$async$aUz)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUz,w)},
b7v(d,e,f,g){return B.cGu(d,e,f,g,f.i("0?"))},
cGu(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b7v=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7u(),$async$b7v)
case 3:v=D.M_.ce(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b7v,w)},
b7u(){var x=0,w=A.k(y.H),v,u
var $async$b7u=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.clV?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.M_.ce("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7u)
case 4:$.clV=!0
case 3:return A.i(null,w)}})
return A.j($async$b7u,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HC.prototype={
E(d,e){this.a.E(0,e)},
dZ(d,e){this.a.dZ(d,e)},
aj(d){return this.a.aj(0)},
$iey:1}
B.Ww.prototype={
i8(d){var x=A.cI("subscription"),w=A.i7(new B.b2Z(x),null,null,!0,this.$ti.y[1])
x.b=d.im(new B.b3_(this,w),w.gpn(w),w.gtp())
return new A.d3(w,A.x(w).i("d3<1>"))}}
B.aAC.prototype={}
B.KG.prototype={}
B.a8q.prototype={}
B.wS.prototype={
P(){return new B.a_3(A.b7(y.N),C.X)}}
B.a_3.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b1H(B.ck1(),B.ck1())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a86(new A.df(o,o,y.g),new A.df(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bgz(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.ac2()
u=w.x
if(u!=null){t=$.jq()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jq()
t=p.r
s=w.e
q=w.d
u.bre(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Wu()
return}if(x.f)p.TO()
p.rU()},
TO(){var x=0,w=A.k(y.H),v,u=this,t
var $async$TO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u_("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$TO)
case 3:case 1:return A.i(v,w)}})
return A.j($async$TO,w)},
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
w.da()
if(x.fy)w.hx()
w=$.jq()
if(!(w.r&&w.a===x.r&&!x.y)){B.c4i()
w=x.d
w===$&&A.e()
w.hx()
w=x.e
w===$&&A.e()
w.ND()}x.a7()},
Wu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Wu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.goA()
o=$.jq()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pY(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aM(o,0,!1).eI(m)}B.cpg(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bb("/messagerie/appels/"+s.r+"/signaux"),$async$Wu)
case 7:r=e
for(o=J.af(r),m=s.f;o.t();){q=o.gG(o)
p=B.caN(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mk(A.b("Appel termin\xe9"))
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
break}n.f=new B.bgn(s)
n.r=new B.bgo(s)
n.w=new B.bgp(s)
s.z=!0
if(o)s.l(new B.bgq())
s.dx=A.jj(C.cB,new B.bgr(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c8(n,A.x(n).i("c8<1>")).dj(s.gasX())
o=o.w
s.fr=new A.c8(o,A.x(o).i("c8<1>")).dj(new B.bgs())
s.cy=A.jj(C.eC,new B.bgt(s))
s.xY()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Wu,w)},
aUD(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dj(C.e4,new B.bg_(this))},
rU(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rU=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rU)
case 10:r=e
j=s.r=B.aAD(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Fi(j.c),$async$rU)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jq()
i.bqX(j)
B.cpg(s.r)
if(s.a.f)i.Zh()
q=B.aAD(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mk(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.goA()
g="ice"
s.a.toString
j=$.al()
p=j.a_9()
o=s.K7()
x=12
return A.c(p,$async$rU)
case 12:n=e
m=B.cxA(n)
x=15
return A.c(o,$async$rU)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bg2(s))
x=16
return A.c(A.i1(C.nx,null,y.z),$async$rU)
case 16:if(s.c==null){x=1
break}s.mk(null)
x=1
break
case 14:s.aUD()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wF(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rU)
case 17:j.f=new B.bg3(s)
j.r=new B.bg4(s)
j.w=new B.bg5(s)
if(s.c==null){x=1
break}s.l(new B.bg6(s))
i.by5()
s.dx=A.jj(C.cB,new B.bg7(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c8(i,A.x(i).i("c8<1>")).dj(s.gasX())
i=j.w
s.fr=new A.c8(i,A.x(i).i("c8<1>")).dj(new B.bg8())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.al()
j.YM(C.c.pT("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.jj(C.eC,new B.bg9(s))
s.xY()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.qa().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aCY(A.t(k)))
j=s.c
j.toString
i=k instanceof A.c9?k.a:s.b4W(g)
j.B(y.q).f.H(A.M(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mk(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rU,w)},
b4W(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
K7(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$K7=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a50(),$async$K7)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gb(!1),$async$K7)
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
return A.j($async$K7,w)},
a50(){var x=0,w=A.k(y.y),v,u=this
var $async$a50=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.axS(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a50,w)},
xY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bb("/messagerie/appels/"+s.r+"/signaux"),$async$xY)
case 7:r=e
for(p=J.af(r);p.t();){q=p.gG(p)
s.asY(B.caN(q))}u=2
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
return A.j($async$xY,w)},
asY(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.L3(d)
break
case"reponse":if(!t.a.f)return
v=B.cqb(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.XP(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.bgv(t),y.a).hm(new B.bgw(t))
break
case"candidat_ice":u=B.cNi(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.XI(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IO()
break
case"refuse":t.mk(A.b("Appel refus\xe9"))
break
case"annule":t.mk(A.b("Appel annul\xe9"))
break
case"termine":t.mk(A.b("Appel termin\xe9"))
break}},
IO(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qD(),$async$IO)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bfZ(s))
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
return A.c(q.EJ(),$async$IO)
case 14:r=e
if(s.c!=null&&!s.y)s.U5("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IO,w)},
L3(d){return this.bdi(d)},
bdi(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$L3=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cqb(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qD(),$async$L3)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bgj(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bgk(s))
$.jq().az5("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.EK(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$L3)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.W_()
s.U5("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L3,w)},
W_(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$W_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.da()
u.l(new B.bgg(u,!1))
t=$.jq()
t.bAg()
s=u.Q
t.adB(u.as,s)
B.ccN()
case 1:return A.i(v,w)}})
return A.j($async$W_,w)},
xS(d,e,f){return this.aWo(d,e,f)},
U5(d,e){return this.xS(d,e,!0)},
aWo(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xS=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.ax1(t.r,e,d),$async$xS)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xS,w)},
KT(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$KT=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.da()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.O5(r,"termine"),$async$KT)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c4i()
$.jq().Qu()
r=s.c
if(r!=null)A.N(r,!1).bT()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$KT,w)},
aqA(){var x=this
if(!x.x||x.y)return
$.jq().bBU()
x.l(new B.bgh(x))
$.aY.aY$.push(new B.bgi(x))},
mk(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.da()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.O5(x,"termine").hm(new B.bgu())}if(d!=null&&v.c!=null)v.c.B(y.q).f.H(A.M(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c4i()
$.jq().Qu()
x=v.c
if(x!=null)A.N(x,!1).bT()},
SL(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SL=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a3Y(u),$async$SL)
case 2:if(v.c!=null)v.l(new B.bfV(v,u))
$.jq().adB(v.as,u)
return A.i(null,w)}})
return A.j($async$SL,w)},
SK(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SK=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.SF(!v.as),$async$SK)
case 2:u=$.jq()
t=v.Q
u.adB(v.as,t)
return A.i(null,w)}})
return A.j($async$SK,w)},
SF(d){return this.aO5(d)},
aO5(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$SF=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Hq(d),$async$SF)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.qa().$1("Appel : haut-parleur impossible : "+A.aCY(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bfS(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$SF,w)},
BN(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.E3(),$async$BN)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.H(A.M(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.RH(!0),$async$BN)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bfT(u))
$.jq().az4(!0)
u.U5("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.RH(q),$async$BN)
case 7:if(u.c!=null)u.l(new B.bfU(u,q))
$.jq().az4(q)
case 1:return A.i(v,w)}})
return A.j($async$BN,w)},
Id(){var x=0,w=A.k(y.H),v=this,u
var $async$Id=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.XY(),$async$Id)
case 2:return A.i(null,w)}})
return A.j($async$Id,w)},
asb(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jq()
if(w.x){u=A.b(v)
x=C.d.av(w.cx.a,1e6)
return u+" "+(C.c.bt(C.d.k(C.d.av(x,60)),2,"0")+":"+C.c.bt(C.d.k(C.d.ac(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
SM(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$SM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.H(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.E3(),$async$SM)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.H(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bfY(u))
$.jq().az5("video")
u.U5("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$SM,w)},
HU(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$HU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.S3(),$async$HU)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bV(s)?A.b("Statistiques indisponibles pour cet appel."):B.cpq(s)
t=u.c
t.toString
x=4
return A.c(A.bq(null,null,!0,null,new B.bfR(r),t,null,!0,y.H),$async$HU)
case 4:case 1:return A.i(v,w)}})
return A.j($async$HU,w)},
If(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$If=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ea(),$async$If)
case 5:if(u.c!=null)u.l(new B.bfW())
x=1
break
case 4:x=6
return A.c(t.An(),$async$If)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.H(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bfX())
case 1:return A.i(v,w)}})
return A.j($async$If,w)},
b7U(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.atY,u,new B.bgb(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.em,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aT(x?D.ard:D.ar8,C.f,u,u)
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bgc(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.em,u,u,u),u,u))}if(v.x){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.atV,u,new B.bgd(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.em,u,u,u),u,u))
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.atL,u,new B.bge(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.em,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e3(D.rn,new B.bgf(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pY(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eh(p,B.caD(o.e,!1,D.QD),C.q,!1,p,q.gaiZ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aY)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bA(A.F(A.a([new B.N7(x,v,u,56,p),C.S,B.coa(x,22),C.r,A.d(q.asb(),p,p,p,p,p,D.xj,p,p,p)],y.p),C.n,C.h,C.H),p,p)}x=A.a([A.ae0(0,x)],y.p)
if(q.ch)x.push(A.hd(p,A.nv(A.T(12),B.caD(o.d,!0,D.QD),C.b1),160,p,p,16,16,110))
if(q.ch)x.push(A.hd(p,new A.au(36,36,A.aI(!1,D.atX,C.l,p,C.o,p,p,p,p,q.gaiZ(),p,A.cl(C.aeM,p,p,p,p,C.P,C.cN,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hd(p,new B.YV(q.gaqz(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hd(24,B.cmf(q.ay,!0,v,o,q.gaj2(),q.gaiY(),q.gaj_(),q.gaj0(),q.gaph(),q.gaqd(),!0),p,p,0,0,p,p))
x=A.eQ(C.bG,x,C.i,C.bx,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hd(p,A.o0(B.caD(o.e,!1,D.w_),0),1,p,0,p,0,1))
if(q.x)v.push(A.hd(p,new B.YV(q.gaqz(),p),p,p,16,p,16,p))
o=B.coa(q.a.e,24)
u=A.d(q.asb(),p,p,p,p,p,D.xj,C.ac,p,p)
t=q.a
s=t.e
t=t.r
t=A.ag(A.bA(new B.N7(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.S,o,C.r,new A.Q(C.nH,u,p),t,B.cmf(q.ay,!1,r,s,q.gaj2(),q.gaiY(),q.gaj_(),q.gaj0(),q.gaph(),q.gaqd(),q.x),C.S],x),C.n,C.h,C.k))
v=A.eQ(C.bG,v,C.i,C.bx,p)
o=v}return A.adZ(w,A.dF(p,C.m,A.f_(!0,o,C.P,!0),p,p,p),new B.bgx(q),y.K)}}
B.al5.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.ag(new B.zs(C.tN,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.arf:D.arg,q=A.b("Appel vid\xe9o")
r=A.ag(new B.zs(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.ar1:D.ar0
w=y.p
q=A.a6(A.a([s,r,A.ag(new B.zs(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u)
x=A.b("Plus")
return A.a0(u,A.F(A.a([q,C.S,A.a6(A.a([A.ag(new B.zs(C.CZ,!1,x,v.r?v.Q:u,u,u),1),A.ag(new B.zs(D.CT,!1,A.b("Terminer"),v.as,C.eu,u),1),D.anX],w),C.n,C.h,C.k,u)],w),C.n,C.h,C.H),C.l,u,u,new A.ai(D.rn,u,u,t,u,u,C.y),u,u,u,C.C4,D.aif,u,u,u)}}
B.YV.prototype={
v(d){var x=null
return A.F(A.a([new A.au(48,48,A.aI(!1,D.atK,C.l,x,C.o,x,x,x,x,this.c,x,A.cl(C.kM,x,x,x,x,C.P,C.cN,x,x)),x),C.ab,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Um,x,x,x)],y.p),C.n,C.h,C.H)}}
B.zs.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.kM
if(!r)x=C.f
else x=u.d?C.m:C.f
r=u.f
w=r==null?0.4:1
v=A.cl(s,t,t,t,t,C.P,C.cN,t,t)
return A.o0(A.F(A.a([new A.au(72,72,A.aI(!1,A.aT(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.r,A.d(u.e,t,t,t,t,t,D.bcT,C.ac,t,t)],y.p),C.n,C.h,C.H),w)}}
B.N7.prototype={
P(){return new B.aq6(null,null)}}
B.aq6.prototype={
W(){var x,w=this
w.a0()
x=A.ck(null,A.cQ(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Qb(0,!0)
w.d!==$&&A.aN()
w.d=x},
aX(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cQ(0,0,x?1100:2400,0)
w.Qb(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aKF()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lv(v,x,v,v,t):A.lv(C.v,v,A.d(B.cpF(u.c),v,v,v,v,v,A.L(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.au(r,r,A.il(q,new B.bSz(w,s),u),v)}}
B.a5l.prototype={
m(){var x=this,w=x.bc$
if(w!=null)w.R(0,x.geT())
x.bc$=null
x.a7()},
bP(){this.cE()
this.cp()
this.eU()}}
B.b1H.prototype={
Gb(d){return this.bzY(!1)},
bzY(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iD(0),$async$Gb)
case 3:$.ayu()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SJ().AX(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gb)
case 4:q=f
u.b=q
t.sBa(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gb,w)},
wF(d,e){return this.bAN(d,!1)},
bAN(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wF=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iD(0),$async$wF)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gb(!1),$async$wF)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ayu().abv(d,A.y(y.N,y.z)),$async$wF)
case 6:t=v.a=g
s=u.He(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.XF(0,p,u),$async$wF)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.Da(),$async$wF)
case 11:t.e=new B.b1J(v)
t.Q=new B.b1K(v)
t.d=new B.b1L(v)
return A.i(null,w)}})
return A.j($async$wF,w)},
aUs(d){var x,w,v,u=this
u.c=d
x=d.pY(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBa(0,d)
u.I6()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBa(0,d)
v=u.r
if(v!=null)v.$0()}}},
I6(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$I6=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.R7(0)
if(m==null)m=C.a3
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUz(n,s),$async$I6)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.qa().$1("Appel : volume distant impossible : "+A.aCY(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$I6,w)},
Da(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Da=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cD3(o)
m=B.cD2(o)
B.cD1(o)
r=new B.aXG(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Hu(r),$async$Da)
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
return A.j($async$Da,w)},
EJ(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EJ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ap("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.YY(0),$async$EJ)
case 3:t=e
x=4
return A.c(s.Hs(0,t),$async$EJ)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EJ,w)},
EK(d){return this.bq9(d)},
bq9(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EK=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ap("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Hv(0,new B.DF(d.h(0,"sdp"),d.h(0,"type"))),$async$EK)
case 3:x=4
return A.c(s.YV(0),$async$EK)
case 4:t=f
x=5
return A.c(s.Hs(0,t),$async$EK)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EK,w)},
XP(d){return this.blQ(d)},
blQ(d){var x=0,w=A.k(y.H),v=this,u
var $async$XP=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ap("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Hv(0,new B.DF(d.h(0,"sdp"),d.h(0,"type"))),$async$XP)
case 2:return A.i(null,w)}})
return A.j($async$XP,w)},
XI(d){return this.bly(d)},
bly(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$XI=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Xz(new B.JW(A.ac(d.h(0,"candidate")),A.ac(d.h(0,"sdpMid")),A.e1(d.h(0,"sdpMLineIndex")))),$async$XI)
case 3:case 1:return A.i(v,w)}})
return A.j($async$XI,w)},
a3Y(d){return this.aEJ(d)},
aEJ(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3Y=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.R7(0)
if(r==null)r=C.a3
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slE(0,t)
return A.i(null,w)}})
return A.j($async$a3Y,w)},
Hq(d){return this.aEy(d)},
aEy(d){var x=0,w=A.k(y.H),v=this
var $async$Hq=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.acV(d),$async$Hq)
case 2:v.CW=d
x=3
return A.c(v.I6(),$async$Hq)
case 3:return A.i(null,w)}})
return A.j($async$Hq,w)},
RH(d){return this.aEq(d)},
aEq(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$RH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pY(0)
if(s==null)s=C.a3
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slE(0,d)
return A.i(null,w)}})
return A.j($async$RH,w)},
XY(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$XY=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pY(0)
if(s==null)s=D.G5
if(s.length===0){x=1
break}x=3
return A.c(B.c9F(C.b.gT(s)),$async$XY)
case 3:case 1:return A.i(v,w)}})
return A.j($async$XY,w)},
qD(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qD=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pY(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ayu()
m=y.N
l=y.S
x=7
return A.c(new B.SJ().AX(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qD)
case 7:r=a2
q=J.cf5(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f3(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.d0(m,y.H),$async$qD)
case 8:s.d.sBa(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cv2(e,p,m),$async$qD)
case 9:o=a2
s.as=o
x=10
return A.c(s.Da(),$async$qD)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cf4(m)
if(m==null)m=C.a3
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6s(n)
if(!i.b(g)){f=new A.aF($.aL,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qD)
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
return A.j($async$qD,w)},
E3(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$E3=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qD(),$async$E3)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.EJ(),$async$E3)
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
return A.j($async$E3,w)},
An(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$An=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cg()===C.b0){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.ayu()
x=7
return A.c(new B.SJ().H2(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$An)
case 7:q=a3
p=J.cf5(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f3(p)
l=s.b
k=l==null?null:l.pY(0)
n=k==null?D.G5:k
s.ax=J.aw(n)!==0?J.f3(n):null
x=8
return A.c(r.a2j(o),$async$An)
case 8:s.at=q
s.ay=!0
s.d.sBa(0,q)
x=9
return A.c(s.Da(),$async$An)
case 9:o.c=new B.b1I(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cf4(l)
if(l==null)l=C.a3
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6s(m)
if(!g.b(e)){d=new A.aF($.aL,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$An)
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
return A.j($async$An,w)},
Ea(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ea=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2j(q),$async$Ea)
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
o=o==null?null:o.He(0)
if(o==null)o=C.a3
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6s(p)
if(!k.b(i)){h=new A.aF($.aL,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ea)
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
s.d.sBa(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ea,w)},
S3(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$S3=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aU
x=1
break}u=4
x=7
return A.c(J.cvr(o),$async$S3)
case 7:r=e
q=B.cRp(r,s.Q)
s.Q=q
A.qa().$1("Appel : statistiques : "+B.cpq(q))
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
return A.j($async$S3,w)},
hx(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hx=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.He(0)
if(p==null)p=C.a3
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6s(r)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hx)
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
return A.c(B.acV(!1),$async$hx)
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
p=p==null?null:p.aj(0)
x=20
return A.c(y.x.b(p)?p:A.d0(p,y.H),$async$hx)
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
p=p==null?null:p.He(0)
if(p==null)p=C.a3
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6s(q)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hx)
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
return A.c(s.d.m(),$async$hx)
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
return A.c(s.e.m(),$async$hx)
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
return A.j($async$hx,w)}}
B.a86.prototype={
gboc(){return this.b!=null&&!this.e},
YM(d,e){return this.bod(d,e)},
bod(d,e){var x=0,w=A.k(y.H),v=this
var $async$YM=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.I5(),$async$YM)
case 2:return A.i(null,w)}})
return A.j($async$YM,w)},
I5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$I5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cvS(B.c8K(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$I5)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkG().a.E(0,C.aa.f6(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d3(o,A.x(o).i("d3<1>")).bo(s.gbco(),!0,s.gbat(),new B.aDW(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8f()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I5,w)},
bcp(d){var x,w,v,u
try{x=C.aa.d4(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.caN(w))}catch(u){}},
a8f(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aIu[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.cQ(0,0,0,x),new B.aDX(w))},
ND(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$ND=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$ND)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkG().aj(0)
x=7
return A.c(y._.b(s)?s:A.d0(s,y.z),$async$ND)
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
return A.j($async$ND,w)}}
B.ac2.prototype={
u_(d){return this.bxc(d)},
bxc(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u_=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.OZ():r).aT(0),$async$u_)
case 6:r=t.a
r.toString
x=7
return A.c(r.xc(A.wi(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u_)
case 7:x=8
return A.c(t.a.jv(C.LD),$async$u_)
case 8:x=9
return A.c(t.a.iP(1),$async$u_)
case 9:x=10
return A.c(t.a.eg(0),$async$u_)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.qa().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$u_,w)},
da(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$da=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aT(0)
x=6
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$da)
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
return A.j($async$da,w)},
hx(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hx=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$hx)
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
return A.j($async$hx,w)}}
B.aXv.prototype={
abv(d,e){return this.bpM(d,e)},
bpM(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$abv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hK(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c5(t)))
t=J.m(s)
v=B.cD0(C.db.gnl().bq(new A.fn(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$abv,w)}}
B.ph.prototype={
R7(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
J.fP(w,new B.aSH(x))
return x},
pY(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
J.fP(w,new B.aSI(x))
return x},
He(d){var x=A.E(this.R7(0),!0,y.G)
C.b.u(x,this.pY(0))
return x}}
B.acB.prototype={
aM2(d){var x=this,w=x.d
w.addEventListener("ended",A.c3(new B.aSE(x)))
w.addEventListener("mute",A.c3(new B.aSF(x)))
w.addEventListener("unmute",A.c3(new B.aSG(x)))},
slE(d,e){this.d.enabled=e},
XQ(d,e){return this.blT(0,e)},
blT(d,e){var x=0,w=A.k(y.H),v=this
var $async$XQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dC(v.d.applyConstraints(y.m.a(A.c5(e))),y.X),$async$XQ)
case 2:return A.i(null,w)}})
return A.j($async$XQ,w)},
aT(d){var x=0,w=A.k(y.H),v=this
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aT,w)}}
B.SJ.prototype={
AX(d,e){return this.aDB(0,e)},
aDB(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AX=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cPI())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ci(0,"video",new B.aSt())
e.ci(0,"audio",new B.aSu())}catch(a0){A.q9("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f6(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fP(s,new B.aSv(r))
J.fQ(e.h(0,"audio"),"optional")
J.nj(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.bo(a0)
A.q9("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c5(e)
x=10
return A.c(A.dC(o.getUserMedia(h.a(n)),h),$async$AX)
case 10:m=a2
i=m
h=i.id
v=new B.ph(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dC(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$AX)
case 11:l=a2
h=l
g=h.id
v=new B.ph(h,g,"local")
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
return A.j($async$AX,w)},
H2(d){return this.aCY(d)},
aCY(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$H2=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c5(d)
n=y.m
x=10
return A.c(A.dC(s.getDisplayMedia(n.a(r)),n),$async$H2)
case 10:q=f
n=q
m=n.id
v=new B.ph(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c5(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dC(n.getUserMedia({video:m,audio:l}),y.m),$async$H2)
case 11:p=f
l=p
m=l.id
v=new B.ph(l,m,"local")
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
return A.j($async$H2,w)}}
B.aeB.prototype={
aMc(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c3(new B.aXx(x)))
w.addEventListener("icecandidate",A.c3(new B.aXy(x)))
w.addEventListener("iceconnectionstatechange",A.c3(new B.aXz(x)))
w.onicegatheringstatechange=A.c3(new B.aXA(x))
w.addEventListener("signalingstatechange",A.c3(new B.aXB(x)))
if(!$.cdC())w.addEventListener("connectionstatechange",A.c3(new B.aXC(x)))
w.addEventListener("negotiationneeded",A.c3(new B.aXD(x)))
w.addEventListener("track",A.c3(new B.aXE(x)))},
YY(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dC(s.createOffer(y.m.a(A.c5(A.y(y.N,y.z)))),y.A),$async$YY)
case 3:t=f
v=new B.DF(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YY,w)},
YV(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dC(s.createAnswer(y.m.a(A.c5(A.y(y.N,y.z)))),y.A),$async$YV)
case 3:t=f
v=new B.DF(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YV,w)},
Hs(d,e){return this.aED(0,e)},
aED(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hs=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dC(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Hs)
case 2:return A.i(null,w)}})
return A.j($async$Hs,w)},
Hv(d,e){return this.aET(0,e)},
aET(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dC(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Hv)
case 2:return A.i(null,w)}})
return A.j($async$Hv,w)},
Xz(d){return this.bl6(d)},
bl6(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Xz=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dC(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Xz)
case 2:return A.i(null,w)}})
return A.j($async$Xz,w)},
Rl(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Rl=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dC(r.getStats(),y.m),$async$Rl)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5J(new B.aXF(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Rl,w)},
aj(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aj,w)},
XF(d,e,f){return this.blt(0,e,f)},
blt(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$XF=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeD(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$XF,w)}}
B.aeD.prototype={
a2j(d){return this.bCn(d)},
bCn(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2j=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2j,w)},
Hu(d){return this.aEL(d)},
aEL(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Hu=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("aa<1,as<n,@>>")
n=A.c5(A.E(new A.aa(o,new B.aXK(),n),!0,n.i("aC.E")))
o=n==null?A.c5([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dC(p.setParameters(r),y.X),$async$Hu)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$Hu)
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
return A.j($async$Hu,w)}}
B.caC.prototype={
aT(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aT,w)}}
B.UT.prototype={
sazi(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Fx()
if(x!=null)x.style.objectFit=e},
at4(){var x=this,w=x.Fx(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aw1(u,x.z!=null,0,t))},
sBa(d,e){var x,w,v,u,t=this
if(e==null){x=t.Fx()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pY(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.af(y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.R7(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.af(y.l.b(x)?x:new A.da(x,A.W(x).i("da<1,aE>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aWj()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Fx()
if(u!=null){u.srcObject=t.x
x=t.Fx()
x.toString
t.aiG(x)}t.sp(0,t.a.boJ(t.z!=null))},
aWj(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Fx(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.Fx()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eS()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iD(d){var x=0,w=A.k(y.H),v=this
var $async$iD=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Ol()
$.ta().wL("RTCVideoRenderer-"+v.Q,new B.aXQ(v),!0)
return A.i(null,w)}})
return A.j($async$iD,w)},
aiG(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.UV.prototype={
P(){return new B.UW()}}
B.UW.prototype={
W(){var x,w,v=this
v.a0()
v.a.c.aa(0,v.gb6C())
x=v.a
w=x.c
w.as=x.e
w.sazi(0,x.d===D.w_?"contain":"cover")},
b6D(){if(this.c!=null)this.l(new B.aXR())},
m(){if(this.c!=null)this.a7()},
aX(d){var x,w
this.ba(d)
A.dj(A.cQ(0,0,10,0),new B.aXT(this))
x=this.a
w=x.c
w.sazi(0,x.d===D.w_?"contain":"cover")},
v(d){return new A.ka(new B.aXS(this),null)}}
B.aaH.prototype={
aLJ(d,e,f,g){var x=this,w=$.aL
x.a!==$&&A.aN()
x.a=new B.a_M(d,x,new A.bl(new A.aF(w,y.c),y.u),e)
if(f.a.gj_())f.a=new B.Ww(g.i("@<0>").aR(g).i("Ww<1,2>")).i8(f.a)
w=A.i7(null,new B.aLJ(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
ap7(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.aj(0)}}
B.a_M.prototype={
E(d,e){if(this.e)throw A.l(A.ap("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dZ(d,e){if(this.e)throw A.l(A.ap("Cannot add event after closing."))
if(this.d)return
this.aZ4(d,e)},
hk(d){return this.dZ(d,null)},
aZ4(d,e){var x=this
if(x.w){x.a.a.dZ(d,e)
return}x.c.ki(d,e)
x.ap8()
x.b.ap7()
x.a.a.aj(0).hm(new B.bk8())},
aj(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ap7()
x.c.d8(0,x.a.a.aj(0))}return x.c.a},
ap8(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dn(0)
return},
$iey:1}
B.ah7.prototype={}
B.ah8.prototype={}
B.Av.prototype={
ak3(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H_(d,e))
x.aj(0)},
agr(d){var x
if((this.b.b&4)!==0)throw A.l(B.cbi())
x=A.c5(d)
x.toString
this.a.send(x)},
zd(d,e,f){return this.bnS(0,e,f)},
bnS(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zd=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.cbi())
u.aj(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zd,w)},
$icbh:1}
B.vl.prototype={}
B.L8.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.L8&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.GA.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.GA&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hl(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.H_.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.H_&&e.a===this.a&&e.b===this.b},
gF(d){return A.hl([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.LE.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibx:1}
B.LD.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.az7.prototype={
gkG(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aO()
v=w.w=new B.avp(w,x)}return v},
aLt(d){d.iJ(0,new B.azb(this),new B.azc(this),y.a)}}
B.avp.prototype={
aj(d){var x=this.b
x.e=x.d=null
return this.aGM(0)}}
B.aiG.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibx:1}
B.yt.prototype={
K(){return"RTCSignalingState."+this.b}}
B.UP.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yr.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.o8.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeE.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.ys.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aXu.prototype={}
B.SK.prototype={}
B.IX.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aSr.prototype={}
B.JW.prototype={}
B.UQ.prototype={}
B.caB.prototype={}
B.aeC.prototype={}
B.JX.prototype={}
B.JV.prototype={}
B.aXG.prototype={}
B.UR.prototype={}
B.aXL.prototype={}
B.DF.prototype={}
B.WV.prototype={}
B.US.prototype={}
B.UU.prototype={
aw1(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.UU(x,w,v)},
boJ(d){return this.aw1(null,d,null,null)},
k(d){var x=this
return A.ad(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KG)","bO(JW)","bO(US)","bO(o8)","~(@)","ph(@)","JV(aE)","as<n,@>(JX)","bO(cbh)","~(vl)"])
B.b2Z.prototype={
$0(){return J.cv5(this.a.be())},
$S:1}
B.b3_.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.bo(v)
this.b.dZ(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c52.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.f6(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c51.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAE.prototype={
$1(d){if(d==null)return null
return A.c0(J.m(d))},
$S:126}
B.bgz.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgy())},
$S:0}
B.bgy.prototype={
$0(){},
$S:0}
B.bgn.prototype={
$1(d){this.a.xS("candidat_ice",d,!1)},
$S:147}
B.bgo.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgm(x))},
$S:0}
B.bgm.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgp.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgq.prototype={
$0(){},
$S:0}
B.bgr.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bgl(x,w))},
$S:37}
B.bgl.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).eI(this.b)},
$S:0}
B.bgs.prototype={
$1(d){},
$S:219}
B.bgt.prototype={
$1(d){this.a.xY()},
$S:37}
B.bg_.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xS("annule",C.aU,!1)
x.mk(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bg2.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bg3.prototype={
$1(d){this.a.xS("candidat_ice",d,!1)},
$S:147}
B.bg4.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bg1(x))},
$S:0}
B.bg1.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bg5.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bg6.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bg7.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bg0(x,w))},
$S:37}
B.bg0.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).eI(this.b)},
$S:0}
B.bg8.prototype={
$1(d){},
$S:219}
B.bg9.prototype={
$1(d){this.a.xY()},
$S:37}
B.bgv.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.W_()},
$S:40}
B.bgw.prototype={
$1(d){this.a.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bfZ.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgj.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgk.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bgg.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aM(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bgh.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bgi.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bT()},
$S:7}
B.bgu.prototype={
$1(d){return A.y(y.N,y.z)},
$S:204}
B.bfV.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bfS.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bfT.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bfU.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bfY.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bfR.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.em,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.em,x,x,x),x,C.q,x,x,x,C.B)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bfP(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bfQ(v,d),x,x)],y.p),D.rn,u,x,w)},
$S:6}
B.bfP.prototype={
$0(){return A.N(this.a,!1).bT()},
$S:0}
B.bfQ.prototype={
$0(){var x,w,v=null
A.wE(new A.qs(this.a))
x=this.b
A.N(x,!1).bT()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.H(A.M(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bfW.prototype={
$0(){},
$S:0}
B.bfX.prototype={
$0(){},
$S:0}
B.bgb.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bT()
x.Id()},
$S:0}
B.bgc.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bT()
x.If()},
$S:0}
B.bgd.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bT()
x.HU()},
$S:0}
B.bge.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Pe().bk(0,new B.bga(x),y.H)},
$S:0}
B.bga.prototype={
$1(d){return this.a.aqA()},
$S:10}
B.bgf.prototype={
$1(d){return A.f_(!0,A.F(this.a,C.n,C.h,C.H),C.P,!0)},
$S:84}
B.bgx.prototype={
$2(d,e){if(!d)this.a.KT()},
$S:180}
B.bSz.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.clr(A.a0(u,u,C.l,u,u,new A.ai(u,u,A.bW(C.v.b2(t*(1-s)),3),u,u,u,C.aT),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.l,u,u,new A.ai(u,u,A.bW(C.v,2),u,u,u,C.aT),u,w,u,u,u,u,u,w)
e.toString
return A.eQ(C.a1,A.a([s,w,e],y.p),C.i,C.bx,u)},
$S:1167}
B.c5v.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1168}
B.b1J.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b1K.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aUs(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b1L.prototype={
$1(d){var x
if(d===D.Qr){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b1I.prototype={
$0(){var x=this.a
if(x.ay){x.Ea()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aDW.prototype={
$1(d){return this.a.a8f()},
$S:23}
B.aDX.prototype={
$0(){var x=this.a
if(!x.e)x.I5()},
$S:0}
B.c6a.prototype={
$1(d){return d.length!==0},
$S:8}
B.aSH.prototype={
$1(d){return this.a.push(B.ca3(d))},
$S:23}
B.aSI.prototype={
$1(d){return this.a.push(B.ca3(d))},
$S:23}
B.aSE.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aSF.prototype={
$1(d){},
$S:27}
B.aSG.prototype={
$1(d){},
$S:27}
B.aSt.prototype={
$0(){return!1},
$S:35}
B.aSu.prototype={
$0(){return!1},
$S:35}
B.aSv.prototype={
$1(d){J.fP(d,new B.aSs(this.a))},
$S:147}
B.aSs.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:47}
B.aXx.prototype={
$1(d){},
$S:27}
B.aXy.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.JW(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.aXz.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cPd(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cdC())switch(w.cx.a){case 0:w.cy=D.Qw
break
case 1:w.cy=D.Qx
break
case 3:w.cy=D.Qy
break
case 5:w.cy=D.Qu
break
case 6:w.cy=D.Qv
break
case 7:w.cy=D.vY
break
default:break}},
$S:33}
B.aXA.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cPe(w.iceGatheringState)},
$S:33}
B.aXB.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cRI(w.signalingState)},
$S:33}
B.aXC.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cR9(w.connectionState)},
$S:33}
B.aXD.prototype={
$1(d){},
$S:33}
B.aXE.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ca3(d.track)
w=d.streams
w=y.l.b(w)?w:new A.da(w,A.W(w).i("da<1,aE>"))
v=J.cu(w,new B.aXw(v),y.h)
u.$1(new B.US(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:27}
B.aXw.prototype={
$1(d){return new B.ph(d,d.id,this.a.as)},
$S:z+7}
B.aXF.prototype={
$2(d,e){var x,w,v=y.M.a(A.FW(d)),u=A.y(y.N,y.z)
for(x=v.gdH(v),x=x.ga2(x);x.t();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.WV(d.id,d.type,u))},
$S:1169}
B.aXJ.prototype={
$1(d){var x,w="id",v=y.f.a(A.FW(d)),u=J.dk(v)
if(u.ah(v,w))u.j(v,w,C.e.C(A.ig(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JV(x)},
$S:z+8}
B.aXI.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FW(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bn(j)
x=d.maxFramerate
x=x==null?o:A.bn(x)
w=d.minBitrate
w=w==null?o:A.bn(w)
v=d.numTemporalLayers
v=v==null?o:A.bn(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bn(t)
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
k=B.cqC(p.h(0,"priority"))
l=k==null?D.vZ:k
this.a.push(new B.JX(q,r,s,u,t,v,w,x,j,l,B.cqC(p.h(0,"networkPriority"))))},
$S:23}
B.aXH.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bn(v)
u=d.parameters
u=u==null?s:A.FW(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aeC())},
$S:23}
B.aXK.prototype={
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
x=$.cuK()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c6i.prototype={
$1(d){return J.iH(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:8}
B.aXQ.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.a8(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aiG(t)
v=y.bU.c
w.push(A.hQ(t,"canplay",new B.aXM(x),!1,v))
w.push(A.hQ(t,"resize",new B.aXN(x),!1,v))
w.push(A.hQ(t,"error",new B.aXO(t),!1,v))
w.push(A.hQ(t,"ended",new B.aXP(),!1,v))
return t},
$S:149}
B.aXM.prototype={
$1(d){this.a.at4()},
$S:23}
B.aXN.prototype={
$1(d){this.a.at4()},
$S:23}
B.aXO.prototype={
$1(d){var x,w,v=this.a.error
A.q9("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.LH.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.o2(x,C.LG.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aXP.prototype={
$1(d){},
$S:23}
B.aXR.prototype={
$0(){},
$S:0}
B.aXT.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aXS.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aMA("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bA(A.a0(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1170}
B.aLJ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.im(w.gly(w),new B.aLI(v),w.gtp())},
$S:0}
B.aLI.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.ap8()
x=x.b
x===$&&A.e()
x.aj(0)},
$S:0}
B.bk8.prototype={
$1(d){},
$S:24}
B.aCR.prototype={
$1(d){this.a.d8(0,this.b)},
$S:27}
B.aCS.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LE("Failed to connect WebSocket"))
else this.b.ak3(1006,"error")},
$S:27}
B.aCT.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.L8(A.bD(x))
else if(typeof x==="object"&&A.cis(y.m.a(x),"ArrayBuffer"))w.b=new B.GA(A.J6(y.R.a(x),0,null))
else throw A.l(A.ap("unexpected message type: "+J.aK(x).k(0)))
v.E(0,w.be())},
$S:22}
B.aCU.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.ak3(d.code,d.reason)},
$S:27}
B.azb.prototype={
$1(d){var x=d.b,w=this.a
new A.d3(x,A.x(x).i("d3<1>")).dj(new B.az8(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d3(x,A.x(x).i("d3<1>")).bxx(new B.az9(d),new B.aza(w,d))
w.f.dn(0)},
$S:z+10}
B.az8.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.L8
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.GA
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.H_){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aj(0)}}},
$S:z+11}
B.az9.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cbi())
s=A.c5(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.agr(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.agr(new Uint8Array(A.bv(u)))
break $label1$1}t=A.b3("Cannot send "+J.aK(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.LD))throw r}},
$S:17}
B.aza.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zd(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.LD))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azc.prototype={
$1(d){var x,w=d instanceof A.XG?d:new B.aiG(J.m(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.aj(0)},
$S:33};(function aliases(){var x=B.HC.prototype
x.aGM=x.aj
x=B.a5l.prototype
x.aKF=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_3.prototype,"gasX","asY",2)
w(v,"gaqd","KT",0)
w(v,"gaqz","aqA",1)
w(v,"gaj0","SL",0)
w(v,"gaj_","SK",0)
w(v,"gaiY","BN",0)
w(v,"gaiZ","Id",0)
w(v,"gaj2","SM",0)
w(v,"gaph","b7U",1)
x(v=B.a86.prototype,"gbco","bcp",6)
w(v,"gbat","a8f",1)
w(B.UT.prototype,"ge5","m",0)
w(B.UW.prototype,"gb6C","b6D",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a8,[B.HC,B.aAC,B.KG,B.a8q,B.b1H,B.a86,B.ac2,B.aXu,B.SK,B.IX,B.aSr,B.UQ,B.UR,B.aXL,B.ah8,B.a_M,B.ah7,B.Av,B.vl,B.LE,B.aiG,B.JW,B.caB,B.aeC,B.JX,B.JV,B.aXG,B.DF,B.WV,B.US,B.UU])
v(B.Ww,A.h2)
w(A.AG,[B.b2Z,B.c51,B.bgz,B.bgy,B.bgo,B.bgm,B.bgp,B.bgq,B.bgl,B.bg_,B.bg2,B.bg4,B.bg1,B.bg5,B.bg6,B.bg0,B.bfZ,B.bgj,B.bgk,B.bgg,B.bgh,B.bfV,B.bfS,B.bfT,B.bfU,B.bfY,B.bfP,B.bfQ,B.bfW,B.bfX,B.bgb,B.bgc,B.bgd,B.bge,B.b1I,B.aDX,B.aSt,B.aSu,B.aXR,B.aXT,B.aLJ,B.aLI,B.aza])
w(A.qt,[B.b3_,B.c52,B.aAE,B.bgn,B.bgr,B.bgs,B.bgt,B.bg3,B.bg7,B.bg8,B.bg9,B.bgv,B.bgw,B.bgi,B.bgu,B.bfR,B.bga,B.bgf,B.c5v,B.b1J,B.b1K,B.b1L,B.aDW,B.c6a,B.aSH,B.aSI,B.aSE,B.aSF,B.aSG,B.aSv,B.aXx,B.aXy,B.aXz,B.aXA,B.aXB,B.aXC,B.aXD,B.aXE,B.aXw,B.aXJ,B.aXI,B.aXH,B.aXK,B.c6i,B.aXQ,B.aXM,B.aXN,B.aXO,B.aXP,B.bk8,B.aCR,B.aCS,B.aCT,B.aCU,B.azb,B.az8,B.az9,B.azc])
w(A.a_,[B.wS,B.N7,B.UV])
w(A.a3,[B.a_3,B.a5l,B.UW])
w(A.PP,[B.bgx,B.bSz,B.aSs,B.aXF,B.aXS])
w(A.Z,[B.al5,B.YV,B.zs])
v(B.aq6,B.a5l)
v(B.aXv,B.aXu)
v(B.ph,B.SK)
v(B.acB,B.IX)
v(B.SJ,B.aSr)
v(B.aeB,B.UQ)
v(B.aeD,B.UR)
v(B.caC,B.aXL)
v(B.UT,A.dG)
w(B.ah8,[B.aaH,B.az7])
w(B.vl,[B.L8,B.GA,B.H_])
v(B.LD,B.LE)
v(B.avp,B.HC)
w(A.amN,[B.yt,B.UP,B.yr,B.o8,B.aeE,B.ys])
x(B.a5l,A.f0)})()
A.av1(b.typeUniverse,JSON.parse('{"HC":{"ey":["1"]},"Ww":{"h2":["1","2"],"h2.S":"1","h2.T":"2"},"N7":{"a_":[],"o":[]},"wS":{"a_":[],"o":[]},"a_3":{"a3":["wS"]},"al5":{"Z":[],"o":[]},"YV":{"Z":[],"o":[]},"zs":{"Z":[],"o":[]},"aq6":{"a3":["N7"]},"ph":{"SK":[]},"acB":{"IX":[]},"aeB":{"UQ":[]},"aeD":{"UR":[]},"UT":{"dG":["UU"],"b_":[]},"UV":{"a_":[],"o":[]},"UW":{"a3":["UV"]},"a_M":{"ey":["1"]},"Av":{"cbh":[]},"L8":{"vl":[]},"GA":{"vl":[]},"H_":{"vl":[]},"LE":{"bx":[]},"LD":{"bx":[]},"avp":{"ey":["@"]},"aiG":{"bx":[]}}'))
A.cmZ(b.typeUniverse,JSON.parse('{"HC":1,"a_M":1,"ah8":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("Av"),L:x("bx"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<as<n,P>>"),t:x("B<as<n,@>>"),Q:x("B<IX>"),B:x("B<aeC>"),O:x("B<JX>"),o:x("B<WV>"),d:x("B<jK<@>>"),s:x("B<n>"),p:x("B<o>"),r:x("B<a8?>"),m:x("aE"),M:x("Sr<a8?,a8?>"),l:x("G<aE>"),F:x("G<as<n,@>>"),J:x("G<WV>"),j:x("G<@>"),I:x("G<w>"),P:x("as<n,@>"),f:x("as<@,@>"),E:x("SK"),G:x("IX"),h:x("ph"),R:x("r2"),a:x("bO"),K:x("a8"),W:x("JV"),Y:x("UQ"),e:x("UR"),v:x("DF"),Z:x("ah7<a8?>"),N:x("n"),i:x("rE"),k:x("fO"),D:x("vl"),U:x("ah<n>"),g:x("df<KG>"),n:x("df<~>"),V:x("bl<Av>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_a<aE>"),C:x("pY<aE>"),cF:x("aF<Av>"),c:x("aF<@>"),d4:x("aF<~>"),q:x("Fx"),y:x("P"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("as<n,@>?"),X:x("a8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rn=new A.R(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.aeP=new B.a8q(C.c3)
D.aif=new A.S(8,20,8,20)
D.anX=new A.ev(1,C.ba,C.wQ,null)
D.CT=new A.a9(57639,"MaterialIcons",null,!1)
D.ar0=new A.a9(58337,"MaterialIcons",null,!1)
D.ar1=new A.a9(58341,"MaterialIcons",null,!1)
D.ar8=new A.a9(58721,"MaterialIcons",null,!0)
D.ard=new A.a9(58888,"MaterialIcons",null,!1)
D.arf=new A.a9(59048,"MaterialIcons",null,!1)
D.arg=new A.a9(59049,"MaterialIcons",null,!1)
D.atL=new A.ar(C.o6,null,C.f,null,null)
D.atK=new A.ar(C.o6,28,C.f,null,null)
D.arl=new A.a9(61044,"MaterialIcons",null,!1)
D.atV=new A.ar(D.arl,null,C.f,null,null)
D.D7=new A.a9(58923,"MaterialIcons",null,!1)
D.atY=new A.ar(D.D7,null,C.f,null,null)
D.atX=new A.ar(D.D7,20,C.f,null,null)
D.aIu=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.G5=A.a(x([]),y.Q)
D.M_=new A.fM("FlutterWebRTC.Method",C.bm,null)
D.b4L=new B.o8(0,"RTCIceConnectionStateNew")
D.b4M=new B.o8(1,"RTCIceConnectionStateChecking")
D.b4N=new B.o8(2,"RTCIceConnectionStateCompleted")
D.b4O=new B.o8(3,"RTCIceConnectionStateConnected")
D.b4P=new B.o8(4,"RTCIceConnectionStateCount")
D.Qr=new B.o8(5,"RTCIceConnectionStateFailed")
D.b4Q=new B.o8(6,"RTCIceConnectionStateDisconnected")
D.Qs=new B.o8(7,"RTCIceConnectionStateClosed")
D.Qt=new B.UP(0,"RTCIceGatheringStateNew")
D.b4R=new B.UP(1,"RTCIceGatheringStateGathering")
D.b4S=new B.UP(2,"RTCIceGatheringStateComplete")
D.vY=new B.yr(0,"RTCPeerConnectionStateClosed")
D.Qu=new B.yr(1,"RTCPeerConnectionStateFailed")
D.Qv=new B.yr(2,"RTCPeerConnectionStateDisconnected")
D.Qw=new B.yr(3,"RTCPeerConnectionStateNew")
D.Qx=new B.yr(4,"RTCPeerConnectionStateConnecting")
D.Qy=new B.yr(5,"RTCPeerConnectionStateConnected")
D.Qz=new B.ys(0,"veryLow")
D.vZ=new B.ys(1,"low")
D.QA=new B.ys(2,"medium")
D.QB=new B.ys(3,"high")
D.b4T=new B.yt(0,"RTCSignalingStateStable")
D.b4U=new B.yt(1,"RTCSignalingStateHaveLocalOffer")
D.b4V=new B.yt(2,"RTCSignalingStateHaveRemoteOffer")
D.b4W=new B.yt(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b4X=new B.yt(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QC=new B.yt(5,"RTCSignalingStateClosed")
D.b4Y=new B.UU(0,0,0)
D.w_=new B.aeE(0,"RTCVideoViewObjectFitContain")
D.QD=new B.aeE(1,"RTCVideoViewObjectFitCover")
D.xj=new A.A(!0,C.aI,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bcT=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ccs=null
$.clV=!1
$.ck2=1
$.cS6=A.V(["very-low",D.Qz,"low",D.vZ,"medium",D.QA,"high",D.QB],y.N,A.aA("ys"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cVV","ayu",()=>new B.aXv())
x($,"cTY","cdC",()=>C.c.q(A.az(A.az(A.az(A.cdg(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d03","cuK",()=>A.V([D.Qz,"very-low",D.vZ,"low",D.QA,"medium",D.QB,"high"],A.aA("ys"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"LGlkcSyTXVlQ0KTEXBiJx1tq0so=");