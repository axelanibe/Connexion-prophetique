((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HE:function HE(){},WB:function WB(d){this.$ti=d},b35:function b35(d){this.a=d},b36:function b36(d,e){this.a=d
this.b=e},
cpQ(d){var x
B.c4V()
if(d.length===0)return
x=A.c3(new B.c5F(d))
self.window.addEventListener("beforeunload",x)
$.cd6=new B.c5E(x)},
c4V(){var x=$.cd6
if(x!=null)x.$0()
$.cd6=null},
c5F:function c5F(d){this.a=d},
c5E:function c5E(d){this.a=d},
aAJ(d){var x,w,v=new B.aAK(),u=J.K(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aAI(t,x,w)},
cbs(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kB(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c0(J.m(u.h(d,"cree_le")))
return new B.KJ(s,x,w,v)},
cy9(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.af3
x=A.a([],y.t)
for(r=J.ah(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kB(s,u,t))}return new B.a8w(x)},
cqL(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oG(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.arw(w,v)},
cNW(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.arB(u,A.jo(w)?w:null,v)},
aAI:function aAI(d,e,f){this.a=d
this.c=e
this.w=f},
aAK:function aAK(){},
KJ:function KJ(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a8w:function a8w(d){this.a=d},
ay_(d){return B.cOU(d)},
cOU(d){var x=0,w=A.k(y.y),v
var $async$ay_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ay_,w)},
chR(d,e,f,g,h,i,j,k,l,m){return new B.wT(f,m,h,l,i,d,j,k,e,g,null)},
cmR(d,e,f,g,h,i,j,k,l,m,n){return new B.alc(e,g,f,d,n,k,j,i,h,l,m,null)},
coK(d,e){var x=null
return new A.M(C.nN,A.d(d.toUpperCase(),x,2,C.Z,x,x,A.I(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
wT:function wT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_7:function a_7(d,e){var _=this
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
bgF:function bgF(d){this.a=d},
bgE:function bgE(){},
bgt:function bgt(d){this.a=d},
bgu:function bgu(d){this.a=d},
bgs:function bgs(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgw:function bgw(){},
bgx:function bgx(d){this.a=d},
bgr:function bgr(d,e){this.a=d
this.b=e},
bgy:function bgy(){},
bgz:function bgz(d){this.a=d},
bg5:function bg5(d){this.a=d},
bg8:function bg8(d){this.a=d},
bg9:function bg9(d){this.a=d},
bga:function bga(d){this.a=d},
bg7:function bg7(d){this.a=d},
bgb:function bgb(d){this.a=d},
bgc:function bgc(d){this.a=d},
bgd:function bgd(d){this.a=d},
bg6:function bg6(d,e){this.a=d
this.b=e},
bge:function bge(){},
bgf:function bgf(d){this.a=d},
bgB:function bgB(d){this.a=d},
bgC:function bgC(d){this.a=d},
bg4:function bg4(d){this.a=d},
bgp:function bgp(d){this.a=d},
bgq:function bgq(d){this.a=d},
bgm:function bgm(d,e){this.a=d
this.b=e},
bgn:function bgn(d){this.a=d},
bgo:function bgo(d){this.a=d},
bgA:function bgA(){},
bg0:function bg0(d,e){this.a=d
this.b=e},
bfY:function bfY(d,e){this.a=d
this.b=e},
bfZ:function bfZ(d){this.a=d},
bg_:function bg_(d,e){this.a=d
this.b=e},
bg3:function bg3(d){this.a=d},
bfX:function bfX(d){this.a=d},
bfV:function bfV(d){this.a=d},
bfW:function bfW(d,e){this.a=d
this.b=e},
bg1:function bg1(){},
bg2:function bg2(){},
bgh:function bgh(d){this.a=d},
bgi:function bgi(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgk:function bgk(d){this.a=d},
bgg:function bgg(d){this.a=d},
bgl:function bgl(d){this.a=d},
bgD:function bgD(d){this.a=d},
alc:function alc(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Z_:function Z_(d,e){this.c=d
this.a=e},
zt:function zt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
N9:function N9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqd:function aqd(d,e){var _=this
_.d=$
_.dT$=d
_.ba$=e
_.c=_.a=null},
bT8:function bT8(d,e){this.a=d
this.b=e},
a5r:function a5r(){},
cS2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ah(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bt(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bd(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.bd(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cq_(d){var x=new B.c67(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c67:function c67(){},
b1O:function b1O(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b1Q:function b1Q(d){this.a=d},
b1R:function b1R(d){this.a=d},
b1S:function b1S(d){this.a=d},
b1P:function b1P(d){this.a=d},
a8c:function a8c(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aE2:function aE2(d){this.a=d},
aE3:function aE3(d){this.a=d},
cqe(d){var x=y.U,w=A.E(new A.ai(A.a(d.split(" "),y.s),new B.c6N(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c6N:function c6N(){},
ac7:function ac7(){this.a=null},
aXE:function aXE(){},
pm:function pm(d,e,f){this.e=d
this.a=e
this.b=f},
aSQ:function aSQ(d){this.a=d},
aSR:function aSR(d){this.a=d},
caJ(d){var x=new B.acG(d)
x.aMn(d)
return x},
acG:function acG(d){this.d=d
this.c=null},
aSN:function aSN(d){this.a=d},
aSO:function aSO(d){this.a=d},
aSP:function aSP(d){this.a=d},
SL:function SL(){},
aSC:function aSC(){},
aSD:function aSD(){},
aSE:function aSE(d){this.a=d},
aSB:function aSB(d){this.a=d},
cDC(d,e){var x=y.N
x=new B.aeH(d,e,A.y(x,y.E),A.y(x,y.z))
x.aMx(d,e)
return x},
aeH:function aeH(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aXG:function aXG(d){this.a=d},
aXH:function aXH(d){this.a=d},
aXI:function aXI(d){this.a=d},
aXJ:function aXJ(d){this.a=d},
aXK:function aXK(d){this.a=d},
aXL:function aXL(d){this.a=d},
aXM:function aXM(d){this.a=d},
aXN:function aXN(d){this.a=d},
aXF:function aXF(d){this.a=d},
aXO:function aXO(d){this.a=d},
cDF(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>"))
x=J.cu(x,new B.aXS(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cDE(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aXR(w))
return w},
cDD(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aXQ(w))
return w},
aXS:function aXS(){},
aXR:function aXR(d){this.a=d},
aXQ:function aXQ(d){this.a=d},
aeJ:function aeJ(d){this.a=d},
aXT:function aXT(){},
cbg:function cbg(d){this.a=d},
cQl(){return C.b.my(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c6V())!==-1},
c6V:function c6V(){},
ckF(){var x=A.a([],y.d),w=$.ckG
$.ckG=w+1
return new B.UW(w,x,D.b5m,$.ad())},
UW:function UW(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXZ:function aXZ(d){this.a=d},
aXV:function aXV(d){this.a=d},
aXW:function aXW(d){this.a=d},
aXX:function aXX(d){this.a=d},
aXY:function aXY(){},
cbh(d,e,f){return new B.UY(d,f,e,null)},
UY:function UY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UZ:function UZ(){this.c=this.a=null},
aY_:function aY_(){},
aY1:function aY1(d){this.a=d},
aY0:function aY0(d){this.a=d},
ciw(d,e,f,g){var x,w={}
w.a=d
x=new B.aaM(g.i("aaM<0>"))
x.aM3(e,f,w,g)
return x},
aaM:function aaM(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLR:function aLR(d,e){this.a=d
this.b=e},
aLQ:function aLQ(d){this.a=d},
a_Q:function a_Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bke:function bke(){},
ahd:function ahd(d){this.b=this.a=$
this.$ti=d},
ahe:function ahe(){},
c9p(d,e){return B.cx8(d,e)},
cx8(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c9p=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a0F("ws")&&!d.a0F("wss"))throw A.l(A.fm(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Ay(r,A.i8(null,null,null,!1,y.D))
u=new A.aG($.aM,y.cF)
p=new A.bl(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.LH("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.q4(r,"open",!1,y.C).gT(0).bl(0,new B.aCX(p,q),y.H)
t=y.C
s=y.H
new A.q4(r,"error",!1,t).gT(0).bl(0,new B.aCY(p,q),s)
A.hR(r,"message",new B.aCZ(q),!1,y.m)
new A.q4(r,"close",!1,t).gT(0).bl(0,new B.aD_(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c9p,w)},
Ay:function Ay(d,e){this.a=d
this.b=e},
aCX:function aCX(d,e){this.a=d
this.b=e},
aCY:function aCY(d,e){this.a=d
this.b=e},
aCZ:function aCZ(d){this.a=d},
aD_:function aD_(d,e){this.a=d
this.b=e},
cbX(){return new B.LG("Connection Closed")},
vk:function vk(){},
Lb:function Lb(d){this.a=d},
GC:function GC(d){this.a=d},
H1:function H1(d,e){this.a=d
this.b=e},
LH:function LH(d){this.a=d},
LG:function LG(d){this.a=d},
cwr(d){var x=null,w=$.aM,v=new B.ahd(y.Z),u=y.X,t=A.i8(x,x,x,!0,u),s=A.i8(x,x,x,!0,u)
v.a=B.ciw(new A.d3(s,A.x(s).i("d3<1>")),new A.NF(t),!0,u)
v.b=B.ciw(new A.d3(t,A.x(t).i("d3<1>")),new A.NF(s),!1,u)
v=new B.azg(new A.bl(new A.aG(w,y.d4),y.w),v)
v.aLO(d)
return v},
azg:function azg(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azk:function azk(d){this.a=d},
azh:function azh(d){this.a=d},
azi:function azi(d){this.a=d},
azj:function azj(d,e){this.a=d
this.b=e},
azl:function azl(d){this.a=d},
avx:function avx(d,e){this.b=d
this.a=e},
aiM:function aiM(d){this.a=d},
cPR(d){switch(d){case"new":return D.b59
case"checking":return D.b5a
case"connected":return D.b5c
case"completed":return D.b5b
case"failed":return D.Qt
case"disconnected":return D.b5e
case"closed":return D.Qu
case"count":return D.b5d}return D.Qu},
cPS(d){switch(d){case"new":return D.Qv
case"gathering":return D.b5f
case"complete":return D.b5g}return D.Qv},
cSl(d){switch(d){case"stable":return D.b5h
case"have-local-offer":return D.b5i
case"have-local-pranswer":return D.b5k
case"have-remote-offer":return D.b5j
case"have-remote-pranswer":return D.b5l
case"closed":return D.QE}return D.QE},
cRN(d){switch(d){case"new":return D.Qy
case"connecting":return D.Qz
case"connected":return D.QA
case"closed":return D.w4
case"disconnected":return D.Qx
case"failed":return D.Qw}return D.w4},
crb(d){if(d==null)return null
return $.cSL.h(0,d)},
yu:function yu(d,e){this.a=d
this.b=e},
US:function US(d,e){this.a=d
this.b=e},
ys:function ys(d,e){this.a=d
this.b=e},
oa:function oa(d,e){this.a=d
this.b=e},
aeK:function aeK(d,e){this.a=d
this.b=e},
yt:function yt(d,e){this.a=d
this.b=e},
aXD:function aXD(){},
SM:function SM(){},
J0:function J0(){},
aSA:function aSA(){},
K_:function K_(d,e,f){this.a=d
this.b=e
this.c=f},
UT:function UT(){},
cbf:function cbf(){},
aeI:function aeI(){},
K0:function K0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JZ:function JZ(d){this.b=d},
aXP:function aXP(d){this.d=d},
UU:function UU(){},
aXU:function aXU(){},
DK:function DK(d,e){this.a=d
this.b=e},
X_:function X_(d,e,f){this.a=d
this.b=e
this.d=f},
UV:function UV(d,e){this.b=d
this.c=e},
UX:function UX(d,e,f){this.a=d
this.b=e
this.c=f},
cdr(){var x=0,w=A.k(y.H),v
var $async$cdr=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdr,w)},
cak(d){var x=0,w=A.k(y.y)
var $async$cak=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cak,w)},
ad0(d){var x=0,w=A.k(y.H),v
var $async$ad0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b7D("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$ad0)
case 2:return A.i(null,w)}})
return A.j($async$ad0,w)},
aUI(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUI=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kB(y.f.a(A.FZ(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Y2(0,u),$async$aUI)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUI,w)},
b7D(d,e,f,g){return B.cH5(d,e,f,g,f.i("0?"))},
cH5(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b7D=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7C(),$async$b7D)
case 3:v=D.M1.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b7D,w)},
b7C(){var x=0,w=A.k(y.H),v,u
var $async$b7C=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cmw?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.M1.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7C)
case 4:$.cmw=!0
case 3:return A.i(null,w)}})
return A.j($async$b7C,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HE.prototype={
E(d,e){this.a.E(0,e)},
e1(d,e){this.a.e1(d,e)},
ak(d){return this.a.ak(0)},
$iex:1}
B.WB.prototype={
i8(d){var x=A.cI("subscription"),w=A.i8(new B.b35(x),null,null,!0,this.$ti.y[1])
x.b=d.im(new B.b36(this,w),w.gpo(w),w.gts())
return new A.d3(w,A.x(w).i("d3<1>"))}}
B.aAI.prototype={}
B.KJ.prototype={}
B.a8w.prototype={}
B.wT.prototype={
P(){return new B.a_7(A.b7(y.N),C.X)}}
B.a_7.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b1O(B.ckF(),B.ckF())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a8c(new A.dg(o,o,y.g),new A.dg(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bgF(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.ac7()
u=w.x
if(u!=null){t=$.jr()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jr()
t=p.r
s=w.e
q=w.d
u.brM(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.WF()
return}if(x.f)p.TZ()
p.rW()},
TZ(){var x=0,w=A.k(y.H),v,u=this,t
var $async$TZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u2("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$TZ)
case 3:case 1:return A.i(v,w)}})
return A.j($async$TZ,w)},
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
w.d8()
if(x.fy)w.hw()
w=$.jr()
if(!(w.r&&w.a===x.r&&!x.y)){B.c4V()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.NM()}x.a7()},
WF(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$WF=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.goB()
o=$.jr()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pZ(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).eJ(m)}B.cpQ(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$WF)
case 7:r=e
for(o=J.ah(r),m=s.f;o.t();){q=o.gH(o)
p=B.cbs(q)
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
break}n.f=new B.bgt(s)
n.r=new B.bgu(s)
n.w=new B.bgv(s)
s.z=!0
if(o)s.l(new B.bgw())
s.dx=A.j_(C.cx,new B.bgx(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c9(n,A.x(n).i("c9<1>")).df(s.gat8())
o=o.w
s.fr=new A.c9(o,A.x(o).i("c9<1>")).df(new B.bgy())
s.cy=A.j_(C.eE,new B.bgz(s))
s.xZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$WF,w)},
aV8(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dl(C.e5,new B.bg5(this))},
rW(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rW)
case 10:r=e
j=s.r=B.aAJ(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Fm(j.c),$async$rW)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jr()
i.bru(j)
B.cpQ(s.r)
if(s.a.f)i.Zt()
q=B.aAJ(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mk(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.goB()
g="ice"
s.a.toString
j=$.al()
p=j.a_m()
o=s.Kd()
x=12
return A.c(p,$async$rW)
case 12:n=e
m=B.cy9(n)
x=15
return A.c(o,$async$rW)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bg8(s))
x=16
return A.c(A.i2(C.nC,null,y.z),$async$rW)
case 16:if(s.c==null){x=1
break}s.mk(null)
x=1
break
case 14:s.aV8()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wG(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rW)
case 17:j.f=new B.bg9(s)
j.r=new B.bga(s)
j.w=new B.bgb(s)
if(s.c==null){x=1
break}s.l(new B.bgc(s))
i.byD()
s.dx=A.j_(C.cx,new B.bgd(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c9(i,A.x(i).i("c9<1>")).df(s.gat8())
i=j.w
s.fr=new A.c9(i,A.x(i).i("c9<1>")).df(new B.bge())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.al()
j.YZ(C.c.pU("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j_(C.eE,new B.bgf(s))
s.xZ()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.qh().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aD3(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ca?k.a:s.b5q(g)
j.B(y.q).f.G(A.L(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mk(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rW,w)},
b5q(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Kd(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Kd=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a5e(),$async$Kd)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gf(!1),$async$Kd)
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
return A.j($async$Kd,w)},
a5e(){var x=0,w=A.k(y.y),v,u=this
var $async$a5e=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.ay_(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5e,w)},
xZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$xZ)
case 7:r=e
for(p=J.ah(r);p.t();){q=p.gH(p)
s.at9(B.cbs(q))}u=2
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
return A.j($async$xZ,w)},
at9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Lc(d)
break
case"reponse":if(!t.a.f)return
v=B.cqL(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Y1(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bl(0,new B.bgB(t),y.a).hm(new B.bgC(t))
break
case"candidat_ice":u=B.cNW(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.XV(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IU()
break
case"refuse":t.mk(A.b("Appel refus\xe9"))
break
case"annule":t.mk(A.b("Appel annul\xe9"))
break
case"termine":t.mk(A.b("Appel termin\xe9"))
break}},
IU(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IU=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$IU)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bg4(s))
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
return A.c(q.EN(),$async$IU)
case 14:r=e
if(s.c!=null&&!s.y)s.Ug("offre",r)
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
return A.j($async$IU,w)},
Lc(d){return this.bdR(d)},
bdR(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Lc=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cqL(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$Lc)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bgp(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bgq(s))
$.jr().azj("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.EO(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Lc)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Wa()
s.Ug("reponse",r)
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
return A.j($async$Lc,w)},
Wa(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Wa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d8()
u.l(new B.bgm(u,!1))
t=$.jr()
t.bAO()
s=u.Q
t.adO(u.as,s)
B.cdr()
case 1:return A.i(v,w)}})
return A.j($async$Wa,w)},
xT(d,e,f){return this.aWU(d,e,f)},
Ug(d,e){return this.xT(d,e,!0)},
aWU(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xT=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.axd(t.r,e,d),$async$xT)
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
return A.j($async$xT,w)},
L1(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$L1=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d8()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.Oe(r,"termine"),$async$L1)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c4V()
$.jr().QF()
r=s.c
if(r!=null)A.O(r,!1).bP()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L1,w)},
aqL(){var x=this
if(!x.x||x.y)return
$.jr().bCu()
x.l(new B.bgn(x))
$.aW.aY$.push(new B.bgo(x))},
mk(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d8()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.Oe(x,"termine").hm(new B.bgA())}if(d!=null&&v.c!=null)v.c.B(y.q).f.G(A.L(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c4V()
$.jr().QF()
x=v.c
if(x!=null)A.O(x,!1).bP()},
SW(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a4c(u),$async$SW)
case 2:if(v.c!=null)v.l(new B.bg0(v,u))
$.jr().adO(v.as,u)
return A.i(null,w)}})
return A.j($async$SW,w)},
SV(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.SQ(!v.as),$async$SV)
case 2:u=$.jr()
t=v.Q
u.adO(v.as,t)
return A.i(null,w)}})
return A.j($async$SV,w)},
SQ(d){return this.aOu(d)},
aOu(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$SQ=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Hv(d),$async$SQ)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.qh().$1("Appel : haut-parleur impossible : "+A.aD3(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bfY(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$SQ,w)},
BP(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.E8(),$async$BP)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.L(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.RS(!0),$async$BP)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bfZ(u))
$.jr().azi(!0)
u.Ug("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.RS(q),$async$BP)
case 7:if(u.c!=null)u.l(new B.bg_(u,q))
$.jr().azi(q)
case 1:return A.i(v,w)}})
return A.j($async$BP,w)},
Ij(){var x=0,w=A.k(y.H),v=this,u
var $async$Ij=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Ya(),$async$Ij)
case 2:return A.i(null,w)}})
return A.j($async$Ij,w)},
asl(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jr()
if(w.x){u=A.b(v)
x=C.d.ap(w.cx.a,1e6)
return u+" "+(C.c.bd(C.d.k(C.d.ap(x,60)),2,"0")+":"+C.c.bd(C.d.k(C.d.a6(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
SX(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$SX=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.G(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.E8(),$async$SX)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bg3(u))
$.jr().azj("video")
u.Ug("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$SX,w)},
I_(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$I_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Se(),$async$I_)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bV(s)?A.b("Statistiques indisponibles pour cet appel."):B.cq_(s)
t=u.c
t.toString
x=4
return A.c(A.bq(null,null,!0,null,new B.bfX(r),t,null,!0,y.H),$async$I_)
case 4:case 1:return A.i(v,w)}})
return A.j($async$I_,w)},
Il(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Il=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ef(),$async$Il)
case 5:if(u.c!=null)u.l(new B.bg1())
x=1
break
case 4:x=6
return A.c(t.Aq(),$async$Il)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.G(A.L(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bg2())
case 1:return A.i(v,w)}})
return A.j($async$Il,w)},
b8p(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.aui,u,new B.bgh(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.ep,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aV(x?D.arx:D.ars,C.f,u,u)
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bgi(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.ep,u,u,u),u,u))}if(v.x){t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.auf,u,new B.bgj(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.ep,u,u,u),u,u))
t.push(A.aS(!1,u,u,u,!0,u,u,!0,!1,D.au5,u,new B.bgk(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.ep,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dY(D.rt,new B.bgl(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pZ(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ei(p,B.cbh(o.e,!1,D.QF),C.t,!1,p,q.gaj9(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bv(A.F(A.a([new B.N9(x,v,u,56,p),C.T,B.coK(x,22),C.u,A.d(q.asl(),p,p,p,p,p,D.xq,p,p,p)],y.p),C.n,C.h,C.J),p,p)}x=A.a([A.UD(0,x)],y.p)
if(q.ch)x.push(A.hl(p,A.kL(A.T(12),B.cbh(o.d,!0,D.QF),C.aY),160,p,p,16,16,110))
if(q.ch)x.push(A.hl(p,new A.ao(36,36,A.aI(!1,D.auh,C.m,p,C.o,p,p,p,p,q.gaj9(),p,A.cn(C.af0,p,p,p,p,C.Q,C.cN,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hl(p,new B.Z_(q.gaqK(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hl(24,B.cmR(q.ay,!0,v,o,q.gajd(),q.gaj8(),q.gaja(),q.gajb(),q.gaps(),q.gaqo(),!0),p,p,0,0,p,p))
x=A.eF(C.bD,x,C.i,C.br,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hl(p,A.o2(B.cbh(o.e,!1,D.w6),0),1,p,0,p,0,1))
if(q.x)v.push(A.hl(p,new B.Z_(q.gaqK(),p),p,p,16,p,16,p))
o=B.coK(q.a.e,24)
u=A.d(q.asl(),p,p,p,p,p,D.xq,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.aa(A.bv(new B.N9(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.T,o,C.u,new A.M(C.nN,u,p),t,B.cmR(q.ay,!1,r,s,q.gajd(),q.gaj8(),q.gaja(),q.gajb(),q.gaps(),q.gaqo(),q.x),C.T],x),C.n,C.h,C.k))
v=A.eF(C.bD,v,C.i,C.br,p)
o=v}return A.ae4(w,A.dG(p,C.l,A.f0(!0,o,C.Q,!0),p,p,p),new B.bgD(q),y.K)}}
B.alc.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.aa(new B.zt(C.tS,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ary:D.arz,q=A.b("Appel vid\xe9o")
r=A.aa(new B.zt(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.arl:D.ark
w=y.p
q=A.a1(A.a([s,r,A.aa(new B.zt(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u,u)
x=A.b("Plus")
return A.a0(u,A.F(A.a([q,C.T,A.a1(A.a([A.aa(new B.zt(C.D2,!1,x,v.r?v.Q:u,u,u),1),A.aa(new B.zt(D.CZ,!1,A.b("Terminer"),v.as,C.dv,u),1),D.aoe],w),C.n,C.h,C.k,u,u)],w),C.n,C.h,C.J),C.m,u,u,new A.ae(D.rt,u,u,t,u,u,C.y),u,u,u,C.C9,D.aiw,u,u,u)}}
B.Z_.prototype={
v(d){var x=null
return A.F(A.a([new A.ao(48,48,A.aI(!1,D.au4,C.m,x,C.o,x,x,x,x,this.c,x,A.cn(C.kZ,x,x,x,x,C.Q,C.cN,x,x)),x),C.a6,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Up,x,x,x)],y.p),C.n,C.h,C.J)}}
B.zt.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.kZ
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cn(s,t,t,t,t,C.Q,C.cN,t,t)
return A.o2(A.F(A.a([new A.ao(72,72,A.aI(!1,A.aV(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bdj,C.ab,t,t)],y.p),C.n,C.h,C.J),w)}}
B.N9.prototype={
P(){return new B.aqd(null,null)}}
B.aqd.prototype={
W(){var x,w=this
w.a_()
x=A.cl(null,A.cQ(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Qm(0,!0)
w.d!==$&&A.aN()
w.d=x},
aX(d){var x,w
this.b9(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cQ(0,0,x?1100:2400,0)
w.Qm(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aKZ()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kK(v,x,v,v,t):A.kK(C.r,v,A.d(B.cqe(u.c),v,v,v,v,v,A.I(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ao(r,r,A.hY(q,new B.bT8(w,s),u),v)}}
B.a5r.prototype={
m(){var x=this,w=x.ba$
if(w!=null)w.R(0,x.geP())
x.ba$=null
x.a7()},
bN(){this.cB()
this.cl()
this.eQ()}}
B.b1O.prototype={
Gf(d){return this.bAv(!1)},
bAv(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iF(0),$async$Gf)
case 3:$.ayD()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SL().B_(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gf)
case 4:q=f
u.b=q
t.sBd(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gf,w)},
wG(d,e){return this.bBk(d,!1)},
bBk(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wG=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iF(0),$async$wG)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gf(!1),$async$wG)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ayD().abJ(d,A.y(y.N,y.z)),$async$wG)
case 6:t=v.a=g
s=u.Hj(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.XS(0,p,u),$async$wG)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.De(),$async$wG)
case 11:t.e=new B.b1Q(v)
t.Q=new B.b1R(v)
t.d=new B.b1S(v)
return A.i(null,w)}})
return A.j($async$wG,w)},
aUY(d){var x,w,v,u=this
u.c=d
x=d.pZ(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBd(0,d)
u.Ic()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBd(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ic(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ic=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Rj(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUI(n,s),$async$Ic)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.qh().$1("Appel : volume distant impossible : "+A.aD3(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ic,w)},
De(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$De=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cDF(o)
m=B.cDE(o)
B.cDD(o)
r=new B.aXP(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Hz(r),$async$De)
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
return A.j($async$De,w)},
EN(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Za(0),$async$EN)
case 3:t=e
x=4
return A.c(s.Hx(0,t),$async$EN)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EN,w)},
EO(d){return this.bqH(d)},
bqH(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EO=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HA(0,new B.DK(d.h(0,"sdp"),d.h(0,"type"))),$async$EO)
case 3:x=4
return A.c(s.Z7(0),$async$EO)
case 4:t=f
x=5
return A.c(s.Hx(0,t),$async$EO)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EO,w)},
Y1(d){return this.bmo(d)},
bmo(d){var x=0,w=A.k(y.H),v=this,u
var $async$Y1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HA(0,new B.DK(d.h(0,"sdp"),d.h(0,"type"))),$async$Y1)
case 2:return A.i(null,w)}})
return A.j($async$Y1,w)},
XV(d){return this.bm6(d)},
bm6(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$XV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.XM(new B.K_(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$XV)
case 3:case 1:return A.i(v,w)}})
return A.j($async$XV,w)},
a4c(d){return this.aF_(d)},
aF_(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4c=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Rj(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slD(0,t)
return A.i(null,w)}})
return A.j($async$a4c,w)},
Hv(d){return this.aEP(d)},
aEP(d){var x=0,w=A.k(y.H),v=this
var $async$Hv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ad0(d),$async$Hv)
case 2:v.CW=d
x=3
return A.c(v.Ic(),$async$Hv)
case 3:return A.i(null,w)}})
return A.j($async$Hv,w)},
RS(d){return this.aEH(d)},
aEH(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$RS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pZ(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slD(0,d)
return A.i(null,w)}})
return A.j($async$RS,w)},
Ya(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ya=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pZ(0)
if(s==null)s=D.G8
if(s.length===0){x=1
break}x=3
return A.c(B.cak(C.b.gT(s)),$async$Ya)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ya,w)},
qF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qF=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pZ(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ayD()
m=y.N
l=y.S
x=7
return A.c(new B.SL().B_(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qF)
case 7:r=a2
q=J.cfJ(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f3(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cX(m,y.H),$async$qF)
case 8:s.d.sBd(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cvC(e,p,m),$async$qF)
case 9:o=a2
s.as=o
x=10
return A.c(s.De(),$async$qF)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cfI(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6y(n)
if(!i.b(g)){f=new A.aG($.aM,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qF)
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
return A.j($async$qF,w)},
E8(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$E8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qF(),$async$E8)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.EN(),$async$E8)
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
return A.j($async$E8,w)},
Aq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Aq=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ch()===C.b1){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.ayD()
x=7
return A.c(new B.SL().H7(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Aq)
case 7:q=a3
p=J.cfJ(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f3(p)
l=s.b
k=l==null?null:l.pZ(0)
n=k==null?D.G8:k
s.ax=J.aw(n)!==0?J.f3(n):null
x=8
return A.c(r.a2y(o),$async$Aq)
case 8:s.at=q
s.ay=!0
s.d.sBd(0,q)
x=9
return A.c(s.De(),$async$Aq)
case 9:o.c=new B.b1P(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cfI(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6y(m)
if(!g.b(e)){d=new A.aG($.aM,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Aq)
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
return A.j($async$Aq,w)},
Ef(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ef=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2y(q),$async$Ef)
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
o=o==null?null:o.Hj(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6y(p)
if(!k.b(i)){h=new A.aG($.aM,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ef)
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
s.d.sBd(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ef,w)},
Se(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Se=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.cw0(o),$async$Se)
case 7:r=e
q=B.cS2(r,s.Q)
s.Q=q
A.qh().$1("Appel : statistiques : "+B.cq_(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Se,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hj(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6y(r)
if(!m.b(k)){j=new A.aG($.aM,n)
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
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.ad0(!1),$async$hw)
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
p=p==null?null:p.ak(0)
x=20
return A.c(y.x.b(p)?p:A.cX(p,y.H),$async$hw)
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
p=p==null?null:p.Hj(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6y(q)
if(!m.b(k)){j=new A.aG($.aM,n)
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
case 27:case 22:p.length===o||(0,A.H)(p),++l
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
B.a8c.prototype={
gboK(){return this.b!=null&&!this.e},
YZ(d,e){return this.boL(d,e)},
boL(d,e){var x=0,w=A.k(y.H),v=this
var $async$YZ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Ib(),$async$YZ)
case 2:return A.i(null,w)}})
return A.j($async$YZ,w)},
Ib(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Ib=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cwr(B.c9p(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Ib)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkH().a.E(0,C.ac.f7(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d3(o,A.x(o).i("d3<1>")).bp(s.gbcX(),!0,s.gbb0(),new B.aE2(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8t()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ib,w)},
bcY(d){var x,w,v,u
try{x=C.ac.d5(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cbs(w))}catch(u){}},
a8t(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aIS[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dl(A.cQ(0,0,0,x),new B.aE3(w))},
NM(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$NM=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$NM)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkH().ak(0)
x=7
return A.c(y._.b(s)?s:A.cX(s,y.z),$async$NM)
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
return A.j($async$NM,w)}}
B.ac7.prototype={
u2(d){return this.bxJ(d)},
bxJ(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u2=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.P1():r).aU(0),$async$u2)
case 6:r=t.a
r.toString
x=7
return A.c(r.xc(A.wi(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u2)
case 7:x=8
return A.c(t.a.jw(C.LF),$async$u2)
case 8:x=9
return A.c(t.a.iS(1),$async$u2)
case 9:x=10
return A.c(t.a.ei(0),$async$u2)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.qh().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$u2,w)},
d8(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d8=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aU(0)
x=6
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$d8)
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
return A.j($async$d8,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$hw)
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
B.aXE.prototype={
abJ(d,e){return this.bqj(d,e)},
bqj(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$abJ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hL(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c6(t)))
t=J.m(s)
v=B.cDC(C.da.gnl().br(new A.fn(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$abJ,w)}}
B.pm.prototype={
Rj(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fP(w,new B.aSQ(x))
return x},
pZ(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fP(w,new B.aSR(x))
return x},
Hj(d){var x=A.E(this.Rj(0),!0,y.G)
C.b.u(x,this.pZ(0))
return x}}
B.acG.prototype={
aMn(d){var x=this,w=x.d
w.addEventListener("ended",A.c3(new B.aSN(x)))
w.addEventListener("mute",A.c3(new B.aSO(x)))
w.addEventListener("unmute",A.c3(new B.aSP(x)))},
slD(d,e){this.d.enabled=e},
Y2(d,e){return this.bmr(0,e)},
bmr(d,e){var x=0,w=A.k(y.H),v=this
var $async$Y2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dD(v.d.applyConstraints(y.m.a(A.c6(e))),y.X),$async$Y2)
case 2:return A.i(null,w)}})
return A.j($async$Y2,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.SL.prototype={
B_(d,e){return this.aDS(0,e)},
aDS(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B_=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cQl())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.h7(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aSC())
e.cc(0,"audio",new B.aSD())}catch(a0){A.qg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f6(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fP(s,new B.aSE(r))
J.h7(e.h(0,"audio"),"optional")
J.nm(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.bp(a0)
A.qg("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c6(e)
x=10
return A.c(A.dD(o.getUserMedia(h.a(n)),h),$async$B_)
case 10:m=a2
i=m
h=i.id
v=new B.pm(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dD(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B_)
case 11:l=a2
h=l
g=h.id
v=new B.pm(h,g,"local")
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
return A.j($async$B_,w)},
H7(d){return this.aDe(d)},
aDe(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$H7=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c6(d)
n=y.m
x=10
return A.c(A.dD(s.getDisplayMedia(n.a(r)),n),$async$H7)
case 10:q=f
n=q
m=n.id
v=new B.pm(n,m,"local")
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
return A.c(A.dD(n.getUserMedia({video:m,audio:l}),y.m),$async$H7)
case 11:p=f
l=p
m=l.id
v=new B.pm(l,m,"local")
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
return A.j($async$H7,w)}}
B.aeH.prototype={
aMx(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c3(new B.aXG(x)))
w.addEventListener("icecandidate",A.c3(new B.aXH(x)))
w.addEventListener("iceconnectionstatechange",A.c3(new B.aXI(x)))
w.onicegatheringstatechange=A.c3(new B.aXJ(x))
w.addEventListener("signalingstatechange",A.c3(new B.aXK(x)))
if(!$.cef())w.addEventListener("connectionstatechange",A.c3(new B.aXL(x)))
w.addEventListener("negotiationneeded",A.c3(new B.aXM(x)))
w.addEventListener("track",A.c3(new B.aXN(x)))},
Za(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Za=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createOffer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Za)
case 3:t=f
v=new B.DK(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Za,w)},
Z7(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Z7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createAnswer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Z7)
case 3:t=f
v=new B.DK(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Z7,w)},
Hx(d,e){return this.aEU(0,e)},
aEU(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hx=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Hx)
case 2:return A.i(null,w)}})
return A.j($async$Hx,w)},
HA(d,e){return this.aF9(0,e)},
aF9(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HA=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HA)
case 2:return A.i(null,w)}})
return A.j($async$HA,w)},
XM(d){return this.blF(d)},
blF(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$XM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dD(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$XM)
case 2:return A.i(null,w)}})
return A.j($async$XM,w)},
Rw(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Rw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dD(r.getStats(),y.m),$async$Rw)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5P(new B.aXO(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Rw,w)},
ak(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ak=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ak,w)},
XS(d,e,f){return this.bm1(0,e,f)},
bm1(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$XS=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeJ(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$XS,w)}}
B.aeJ.prototype={
a2y(d){return this.bCY(d)},
bCY(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2y=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2y,w)},
Hz(d){return this.aF1(d)},
aF1(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Hz=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("a9<1,at<o,@>>")
n=A.c6(A.E(new A.a9(o,new B.aXT(),n),!0,n.i("aC.E")))
o=n==null?A.c6([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dD(p.setParameters(r),y.X),$async$Hz)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$Hz)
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
return A.j($async$Hz,w)}}
B.cbg.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.UW.prototype={
sazw(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FB()
if(x!=null)x.style.objectFit=e},
atg(){var x=this,w=x.FB(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.awd(u,x.z!=null,0,t))},
sBd(d,e){var x,w,v,u,t=this
if(e==null){x=t.FB()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pZ(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Rj(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aWP()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FB()
if(u!=null){u.srcObject=t.x
x=t.FB()
x.toString
t.aiS(x)}t.sp(0,t.a.bpg(t.z!=null))},
aWP(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FB(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.FB()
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
while(true)switch(x){case 0:$.Oo()
$.tf().wL("RTCVideoRenderer-"+v.Q,new B.aXZ(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
aiS(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.UY.prototype={
P(){return new B.UZ()}}
B.UZ.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb76())
x=v.a
w=x.c
w.as=x.e
w.sazw(0,x.d===D.w6?"contain":"cover")},
b77(){if(this.c!=null)this.l(new B.aY_())},
m(){if(this.c!=null)this.a7()},
aX(d){var x,w
this.b9(d)
A.dl(A.cQ(0,0,10,0),new B.aY1(this))
x=this.a
w=x.c
w.sazw(0,x.d===D.w6?"contain":"cover")},
v(d){return new A.je(new B.aY0(this),null)}}
B.aaM.prototype={
aM3(d,e,f,g){var x=this,w=$.aM
x.a!==$&&A.aN()
x.a=new B.a_Q(d,x,new A.bl(new A.aG(w,y.c),y.u),e)
if(f.a.gj0())f.a=new B.WB(g.i("@<0>").aR(g).i("WB<1,2>")).i8(f.a)
w=A.i8(null,new B.aLR(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aph(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.ak(0)}}
B.a_Q.prototype={
E(d,e){if(this.e)throw A.l(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e1(d,e){if(this.e)throw A.l(A.aq("Cannot add event after closing."))
if(this.d)return
this.aZz(d,e)},
hk(d){return this.e1(d,null)},
aZz(d,e){var x=this
if(x.w){x.a.a.e1(d,e)
return}x.c.kj(d,e)
x.api()
x.b.aph()
x.a.a.ak(0).hm(new B.bke())},
ak(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aph()
x.c.d9(0,x.a.a.ak(0))}return x.c.a},
api(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dn(0)
return},
$iex:1}
B.ahd.prototype={}
B.ahe.prototype={}
B.Ay.prototype={
akd(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H1(d,e))
x.ak(0)},
agC(d){var x
if((this.b.b&4)!==0)throw A.l(B.cbX())
x=A.c6(d)
x.toString
this.a.send(x)},
zf(d,e,f){return this.bop(0,e,f)},
bop(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zf=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.cbX())
u.ak(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zf,w)},
$icbW:1}
B.vk.prototype={}
B.Lb.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Lb&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.GC.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.GC&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hm(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.H1.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.H1&&e.a===this.a&&e.b===this.b},
gF(d){return A.hm([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.LH.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$iby:1}
B.LG.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.azg.prototype={
gkH(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.avx(w,x)}return v},
aLO(d){d.iM(0,new B.azk(this),new B.azl(this),y.a)}}
B.avx.prototype={
ak(d){var x=this.b
x.e=x.d=null
return this.aH4(0)}}
B.aiM.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$iby:1}
B.yu.prototype={
K(){return"RTCSignalingState."+this.b}}
B.US.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.ys.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oa.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeK.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yt.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aXD.prototype={}
B.SM.prototype={}
B.J0.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aSA.prototype={}
B.K_.prototype={}
B.UT.prototype={}
B.cbf.prototype={}
B.aeI.prototype={}
B.K0.prototype={}
B.JZ.prototype={}
B.aXP.prototype={}
B.UU.prototype={}
B.aXU.prototype={}
B.DK.prototype={}
B.X_.prototype={}
B.UV.prototype={}
B.UX.prototype={
awd(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.UX(x,w,v)},
bpg(d){return this.awd(null,d,null,null)},
k(d){var x=this
return A.ag(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KJ)","bO(K_)","bO(UV)","bO(oa)","~(@)","pm(@)","JZ(aE)","at<o,@>(K0)","bO(cbW)","~(vk)"])
B.b35.prototype={
$0(){return J.cvF(this.a.bf())},
$S:1}
B.b36.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.bp(v)
this.b.e1(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c5F.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.f7(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c5E.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAK.prototype={
$1(d){if(d==null)return null
return A.c0(J.m(d))},
$S:129}
B.bgF.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgE())},
$S:0}
B.bgE.prototype={
$0(){},
$S:0}
B.bgt.prototype={
$1(d){this.a.xT("candidat_ice",d,!1)},
$S:166}
B.bgu.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bgs(x))},
$S:0}
B.bgs.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgv.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgw.prototype={
$0(){},
$S:0}
B.bgx.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bgr(x,w))},
$S:37}
B.bgr.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.bgy.prototype={
$1(d){},
$S:223}
B.bgz.prototype={
$1(d){this.a.xZ()},
$S:37}
B.bg5.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xT("annule",C.aT,!1)
x.mk(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bg8.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bg9.prototype={
$1(d){this.a.xT("candidat_ice",d,!1)},
$S:166}
B.bga.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bg7(x))},
$S:0}
B.bg7.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgb.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgc.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bgd.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bg6(x,w))},
$S:37}
B.bg6.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.bge.prototype={
$1(d){},
$S:223}
B.bgf.prototype={
$1(d){this.a.xZ()},
$S:37}
B.bgB.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Wa()},
$S:39}
B.bgC.prototype={
$1(d){this.a.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bg4.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgp.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgq.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bgm.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bgn.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bgo.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bP()},
$S:7}
B.bgA.prototype={
$1(d){return A.y(y.N,y.z)},
$S:194}
B.bg0.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bfY.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bfZ.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bg_.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bg3.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bfX.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.ep,x,x,x),v=this.a,u=A.dt(A.d(v,x,x,x,x,x,C.ep,x,x,x),x,C.t,x,x,x,C.D)
return A.bu(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bfV(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bfW(v,d),x,x)],y.p),D.rt,u,x,w)},
$S:6}
B.bfV.prototype={
$0(){return A.O(this.a,!1).bP()},
$S:0}
B.bfW.prototype={
$0(){var x,w,v=null
A.wE(new A.qx(this.a))
x=this.b
A.O(x,!1).bP()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.G(A.L(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bg1.prototype={
$0(){},
$S:0}
B.bg2.prototype={
$0(){},
$S:0}
B.bgh.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bP()
x.Ij()},
$S:0}
B.bgi.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bP()
x.Il()},
$S:0}
B.bgj.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bP()
x.I_()},
$S:0}
B.bgk.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).Po().bl(0,new B.bgg(x),y.H)},
$S:0}
B.bgg.prototype={
$1(d){return this.a.aqL()},
$S:10}
B.bgl.prototype={
$1(d){return A.f0(!0,A.F(this.a,C.n,C.h,C.J),C.Q,!0)},
$S:80}
B.bgD.prototype={
$2(d,e){if(!d)this.a.L1()},
$S:212}
B.bT8.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cm2(A.a0(u,u,C.m,u,u,new A.ae(u,u,A.bQ(C.r.b0(t*(1-s)),C.A,3),u,u,u,C.aS),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.m,u,u,new A.ae(u,u,A.bQ(C.r,C.A,2),u,u,u,C.aS),u,w,u,u,u,u,u,w)
e.toString
return A.eF(C.a_,A.a([s,w,e],y.p),C.i,C.br,u)},
$S:1167}
B.c67.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1168}
B.b1Q.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b1R.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aUY(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b1S.prototype={
$1(d){var x
if(d===D.Qt){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b1P.prototype={
$0(){var x=this.a
if(x.ay){x.Ef()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aE2.prototype={
$1(d){return this.a.a8t()},
$S:24}
B.aE3.prototype={
$0(){var x=this.a
if(!x.e)x.Ib()},
$S:0}
B.c6N.prototype={
$1(d){return d.length!==0},
$S:8}
B.aSQ.prototype={
$1(d){return this.a.push(B.caJ(d))},
$S:24}
B.aSR.prototype={
$1(d){return this.a.push(B.caJ(d))},
$S:24}
B.aSN.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aSO.prototype={
$1(d){},
$S:28}
B.aSP.prototype={
$1(d){},
$S:28}
B.aSC.prototype={
$0(){return!1},
$S:35}
B.aSD.prototype={
$0(){return!1},
$S:35}
B.aSE.prototype={
$1(d){J.fP(d,new B.aSB(this.a))},
$S:166}
B.aSB.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:49}
B.aXG.prototype={
$1(d){},
$S:28}
B.aXH.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.K_(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.aXI.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cPR(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cef())switch(w.cx.a){case 0:w.cy=D.Qy
break
case 1:w.cy=D.Qz
break
case 3:w.cy=D.QA
break
case 5:w.cy=D.Qw
break
case 6:w.cy=D.Qx
break
case 7:w.cy=D.w4
break
default:break}},
$S:33}
B.aXJ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cPS(w.iceGatheringState)},
$S:33}
B.aXK.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cSl(w.signalingState)},
$S:33}
B.aXL.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cRN(w.connectionState)},
$S:33}
B.aXM.prototype={
$1(d){},
$S:33}
B.aXN.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.caJ(d.track)
w=d.streams
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
v=J.cu(w,new B.aXF(v),y.h)
u.$1(new B.UV(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aXF.prototype={
$1(d){return new B.pm(d,d.id,this.a.as)},
$S:z+7}
B.aXO.prototype={
$2(d,e){var x,w,v=y.M.a(A.FZ(d)),u=A.y(y.N,y.z)
for(x=v.gdH(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.X_(d.id,d.type,u))},
$S:1169}
B.aXS.prototype={
$1(d){var x,w="id",v=y.f.a(A.FZ(d)),u=J.dm(v)
if(u.ai(v,w))u.j(v,w,C.e.C(A.ih(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JZ(x)},
$S:z+8}
B.aXR.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FZ(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bo(j)
x=d.maxFramerate
x=x==null?o:A.bo(x)
w=d.minBitrate
w=w==null?o:A.bo(w)
v=d.numTemporalLayers
v=v==null?o:A.bo(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bo(t)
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
k=B.crb(p.h(0,"priority"))
l=k==null?D.w5:k
this.a.push(new B.K0(q,r,s,u,t,v,w,x,j,l,B.crb(p.h(0,"networkPriority"))))},
$S:24}
B.aXQ.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bo(v)
u=d.parameters
u=u==null?s:A.FZ(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aeI())},
$S:24}
B.aXT.prototype={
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
x=$.cvj()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c6V.prototype={
$1(d){return J.iI(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:8}
B.aXZ.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aiS(t)
v=y.bU.c
w.push(A.hR(t,"canplay",new B.aXV(x),!1,v))
w.push(A.hR(t,"resize",new B.aXW(x),!1,v))
w.push(A.hR(t,"error",new B.aXX(t),!1,v))
w.push(A.hR(t,"ended",new B.aXY(),!1,v))
return t},
$S:163}
B.aXV.prototype={
$1(d){this.a.atg()},
$S:24}
B.aXW.prototype={
$1(d){this.a.atg()},
$S:24}
B.aXX.prototype={
$1(d){var x,w,v=this.a.error
A.qg("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.LJ.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.o4(x,C.LI.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aXY.prototype={
$1(d){},
$S:24}
B.aY_.prototype={
$0(){},
$S:0}
B.aY1.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aY0.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aMI("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bv(A.a0(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1170}
B.aLR.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.im(w.glx(w),new B.aLQ(v),w.gts())},
$S:0}
B.aLQ.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.api()
x=x.b
x===$&&A.e()
x.ak(0)},
$S:0}
B.bke.prototype={
$1(d){},
$S:25}
B.aCX.prototype={
$1(d){this.a.d9(0,this.b)},
$S:28}
B.aCY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LH("Failed to connect WebSocket"))
else this.b.akd(1006,"error")},
$S:28}
B.aCZ.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.Lb(A.bD(x))
else if(typeof x==="object"&&A.cj5(y.m.a(x),"ArrayBuffer"))w.b=new B.GC(A.Ja(y.R.a(x),0,null))
else throw A.l(A.aq("unexpected message type: "+J.aL(x).k(0)))
v.E(0,w.bf())},
$S:22}
B.aD_.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.akd(d.code,d.reason)},
$S:28}
B.azk.prototype={
$1(d){var x=d.b,w=this.a
new A.d3(x,A.x(x).i("d3<1>")).df(new B.azh(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d3(x,A.x(x).i("d3<1>")).by4(new B.azi(d),new B.azj(w,d))
w.f.dn(0)},
$S:z+10}
B.azh.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Lb
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.GC
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.H1){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ak(0)}}},
$S:z+11}
B.azi.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cbX())
s=A.c6(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.agC(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.agC(new Uint8Array(A.bx(u)))
break $label1$1}t=A.b3("Cannot send "+J.aL(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.LG))throw r}},
$S:18}
B.azj.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zf(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.LG))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azl.prototype={
$1(d){var x,w=d instanceof A.XL?d:new B.aiM(J.m(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.ak(0)},
$S:33};(function aliases(){var x=B.HE.prototype
x.aH4=x.ak
x=B.a5r.prototype
x.aKZ=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_7.prototype,"gat8","at9",2)
w(v,"gaqo","L1",0)
w(v,"gaqK","aqL",1)
w(v,"gajb","SW",0)
w(v,"gaja","SV",0)
w(v,"gaj8","BP",0)
w(v,"gaj9","Ij",0)
w(v,"gajd","SX",0)
w(v,"gaps","b8p",1)
x(v=B.a8c.prototype,"gbcX","bcY",6)
w(v,"gbb0","a8t",1)
w(B.UW.prototype,"ge7","m",0)
w(B.UZ.prototype,"gb76","b77",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a8,[B.HE,B.aAI,B.KJ,B.a8w,B.b1O,B.a8c,B.ac7,B.aXD,B.SM,B.J0,B.aSA,B.UT,B.UU,B.aXU,B.ahe,B.a_Q,B.ahd,B.Ay,B.vk,B.LH,B.aiM,B.K_,B.cbf,B.aeI,B.K0,B.JZ,B.aXP,B.DK,B.X_,B.UV,B.UX])
v(B.WB,A.h2)
w(A.AJ,[B.b35,B.c5E,B.bgF,B.bgE,B.bgu,B.bgs,B.bgv,B.bgw,B.bgr,B.bg5,B.bg8,B.bga,B.bg7,B.bgb,B.bgc,B.bg6,B.bg4,B.bgp,B.bgq,B.bgm,B.bgn,B.bg0,B.bfY,B.bfZ,B.bg_,B.bg3,B.bfV,B.bfW,B.bg1,B.bg2,B.bgh,B.bgi,B.bgj,B.bgk,B.b1P,B.aE3,B.aSC,B.aSD,B.aY_,B.aY1,B.aLR,B.aLQ,B.azj])
w(A.qy,[B.b36,B.c5F,B.aAK,B.bgt,B.bgx,B.bgy,B.bgz,B.bg9,B.bgd,B.bge,B.bgf,B.bgB,B.bgC,B.bgo,B.bgA,B.bfX,B.bgg,B.bgl,B.c67,B.b1Q,B.b1R,B.b1S,B.aE2,B.c6N,B.aSQ,B.aSR,B.aSN,B.aSO,B.aSP,B.aSE,B.aXG,B.aXH,B.aXI,B.aXJ,B.aXK,B.aXL,B.aXM,B.aXN,B.aXF,B.aXS,B.aXR,B.aXQ,B.aXT,B.c6V,B.aXZ,B.aXV,B.aXW,B.aXX,B.aXY,B.bke,B.aCX,B.aCY,B.aCZ,B.aD_,B.azk,B.azh,B.azi,B.azl])
w(A.a_,[B.wT,B.N9,B.UY])
w(A.a2,[B.a_7,B.a5r,B.UZ])
w(A.PS,[B.bgD,B.bT8,B.aSB,B.aXO,B.aY0])
w(A.Z,[B.alc,B.Z_,B.zt])
v(B.aqd,B.a5r)
v(B.aXE,B.aXD)
v(B.pm,B.SM)
v(B.acG,B.J0)
v(B.SL,B.aSA)
v(B.aeH,B.UT)
v(B.aeJ,B.UU)
v(B.cbg,B.aXU)
v(B.UW,A.dH)
w(B.ahe,[B.aaM,B.azg])
w(B.vk,[B.Lb,B.GC,B.H1])
v(B.LG,B.LH)
v(B.avx,B.HE)
w(A.amU,[B.yu,B.US,B.ys,B.oa,B.aeK,B.yt])
x(B.a5r,A.eQ)})()
A.av8(b.typeUniverse,JSON.parse('{"HE":{"ex":["1"]},"WB":{"h2":["1","2"],"h2.S":"1","h2.T":"2"},"N9":{"a_":[],"n":[]},"wT":{"a_":[],"n":[]},"a_7":{"a2":["wT"]},"alc":{"Z":[],"n":[]},"Z_":{"Z":[],"n":[]},"zt":{"Z":[],"n":[]},"aqd":{"a2":["N9"]},"pm":{"SM":[]},"acG":{"J0":[]},"aeH":{"UT":[]},"aeJ":{"UU":[]},"UW":{"dH":["UX"],"b_":[]},"UY":{"a_":[],"n":[]},"UZ":{"a2":["UY"]},"a_Q":{"ex":["1"]},"Ay":{"cbW":[]},"Lb":{"vk":[]},"GC":{"vk":[]},"H1":{"vk":[]},"LH":{"by":[]},"LG":{"by":[]},"avx":{"ex":["@"]},"aiM":{"by":[]}}'))
A.cnA(b.typeUniverse,JSON.parse('{"HE":1,"a_Q":1,"ahe":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("Ay"),L:x("by"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<at<o,Q>>"),t:x("B<at<o,@>>"),Q:x("B<J0>"),B:x("B<aeI>"),O:x("B<K0>"),o:x("B<X_>"),d:x("B<jL<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<a8?>"),m:x("aE"),M:x("St<a8?,a8?>"),l:x("G<aE>"),F:x("G<at<o,@>>"),J:x("G<X_>"),j:x("G<@>"),I:x("G<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("SM"),G:x("J0"),h:x("pm"),R:x("r5"),a:x("bO"),K:x("a8"),W:x("JZ"),Y:x("UT"),e:x("UU"),v:x("DK"),Z:x("ahd<a8?>"),N:x("o"),i:x("rJ"),k:x("fO"),D:x("vk"),U:x("ai<o>"),g:x("dg<KJ>"),n:x("dg<~>"),V:x("bl<Ay>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_e<aE>"),C:x("q4<aE>"),cF:x("aG<Ay>"),c:x("aG<@>"),d4:x("aG<~>"),q:x("FA"),y:x("Q"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("at<o,@>?"),X:x("a8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rt=new A.S(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.af3=new B.a8w(C.c5)
D.aiw=new A.R(8,20,8,20)
D.aoe=new A.ec(1,C.b2,C.wW,null)
D.CZ=new A.ab(57639,"MaterialIcons",null,!1)
D.ark=new A.ab(58337,"MaterialIcons",null,!1)
D.arl=new A.ab(58341,"MaterialIcons",null,!1)
D.ars=new A.ab(58721,"MaterialIcons",null,!0)
D.arx=new A.ab(58888,"MaterialIcons",null,!1)
D.ary=new A.ab(59048,"MaterialIcons",null,!1)
D.arz=new A.ab(59049,"MaterialIcons",null,!1)
D.au5=new A.ar(C.od,null,C.f,null,null)
D.au4=new A.ar(C.od,28,C.f,null,null)
D.arE=new A.ab(61044,"MaterialIcons",null,!1)
D.auf=new A.ar(D.arE,null,C.f,null,null)
D.Da=new A.ab(58923,"MaterialIcons",null,!1)
D.aui=new A.ar(D.Da,null,C.f,null,null)
D.auh=new A.ar(D.Da,20,C.f,null,null)
D.aIS=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.G8=A.a(x([]),y.Q)
D.M1=new A.fM("FlutterWebRTC.Method",C.bn,null)
D.b59=new B.oa(0,"RTCIceConnectionStateNew")
D.b5a=new B.oa(1,"RTCIceConnectionStateChecking")
D.b5b=new B.oa(2,"RTCIceConnectionStateCompleted")
D.b5c=new B.oa(3,"RTCIceConnectionStateConnected")
D.b5d=new B.oa(4,"RTCIceConnectionStateCount")
D.Qt=new B.oa(5,"RTCIceConnectionStateFailed")
D.b5e=new B.oa(6,"RTCIceConnectionStateDisconnected")
D.Qu=new B.oa(7,"RTCIceConnectionStateClosed")
D.Qv=new B.US(0,"RTCIceGatheringStateNew")
D.b5f=new B.US(1,"RTCIceGatheringStateGathering")
D.b5g=new B.US(2,"RTCIceGatheringStateComplete")
D.w4=new B.ys(0,"RTCPeerConnectionStateClosed")
D.Qw=new B.ys(1,"RTCPeerConnectionStateFailed")
D.Qx=new B.ys(2,"RTCPeerConnectionStateDisconnected")
D.Qy=new B.ys(3,"RTCPeerConnectionStateNew")
D.Qz=new B.ys(4,"RTCPeerConnectionStateConnecting")
D.QA=new B.ys(5,"RTCPeerConnectionStateConnected")
D.QB=new B.yt(0,"veryLow")
D.w5=new B.yt(1,"low")
D.QC=new B.yt(2,"medium")
D.QD=new B.yt(3,"high")
D.b5h=new B.yu(0,"RTCSignalingStateStable")
D.b5i=new B.yu(1,"RTCSignalingStateHaveLocalOffer")
D.b5j=new B.yu(2,"RTCSignalingStateHaveRemoteOffer")
D.b5k=new B.yu(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b5l=new B.yu(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QE=new B.yu(5,"RTCSignalingStateClosed")
D.b5m=new B.UX(0,0,0)
D.w6=new B.aeK(0,"RTCVideoViewObjectFitContain")
D.QF=new B.aeK(1,"RTCVideoViewObjectFitCover")
D.xq=new A.A(!0,C.aK,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bdj=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cd6=null
$.cmw=!1
$.ckG=1
$.cSL=A.V(["very-low",D.QB,"low",D.w5,"medium",D.QC,"high",D.QD],y.N,A.aA("yt"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cWA","ayD",()=>new B.aXE())
x($,"cUD","cef",()=>C.c.q(A.az(A.az(A.az(A.cdU(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d0I","cvj",()=>A.V([D.QB,"very-low",D.w5,"low",D.QC,"medium",D.QD,"high"],A.aA("yt"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"ZcgiZJJ6pkeLppuz+b1Xly6Pfxw=");