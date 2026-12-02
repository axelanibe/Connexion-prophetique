((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FW:function FW(){},U5:function U5(d){this.$ti=d},aXW:function aXW(d){this.a=d},aXX:function aXX(d,e){this.a=d
this.b=e},
c4O(d){var x
B.bMJ()
if(d.length===0)return
x=A.bI(new B.bNl(d))
self.window.addEventListener("beforeunload",x)
$.bU4=new B.bNk(x)},
bMJ(){var x=$.bU4
if(x!=null)x.$0()
$.bU4=null},
bNl:function bNl(d){this.a=d},
bNk:function bNk(d){this.a=d},
aw3(d){var x,w,v=new B.aw4(),u=J.V(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.aw(u.h(d,"appele_id"))
A.aw(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aw2(t,x,w)},
bSH(d){var x,w,v,u=J.V(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mp(t,y.N,y.z):C.aF
if(u.h(d,"cree_le")!=null)A.bS(J.p(u.h(d,"cree_le")))
return new B.IP(s,x,w,v)},
ccv(d){var x,w,v,u,t,s,r=J.V(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a_P
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mp(s,u,t))}return new B.a5n(x)},
c5D(d){var x=J.V(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nF(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anx(w,v)},
cqL(d){var x,w,v=J.V(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anA(u,A.jo(w)?w:null,v)},
aw2:function aw2(d,e,f){this.a=d
this.c=e
this.w=f},
aw4:function aw4(){},
IP:function IP(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5n:function a5n(d){this.a=d},
atz(d){return B.crD(d)},
crD(d){var x=0,w=A.k(y.y),v
var $async$atz=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atz,w)},
bYp(d,e,f,g,h,i,j,k,l,m){return new B.vx(f,m,h,l,i,d,j,k,e,g,null)},
c22(d,e,f,g,h,i,j,k,l,m,n){return new B.ahs(e,g,f,d,n,k,j,i,h,l,m,null)},
c3Q(d,e){var x=null
return new A.N(C.mG,A.e(d.toUpperCase(),x,2,C.T,x,x,A.a_(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.D,x,x,!0,x,1.2,x,x,x,x,x,x),C.aa,x,x),x)},
vx:function vx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xl:function Xl(d,e){var _=this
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
b91:function b91(d){this.a=d},
b90:function b90(){},
b8O:function b8O(d){this.a=d},
b8P:function b8P(d){this.a=d},
b8N:function b8N(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8R:function b8R(){},
b8S:function b8S(d){this.a=d},
b8M:function b8M(d,e){this.a=d
this.b=e},
b8T:function b8T(){},
b8U:function b8U(d){this.a=d},
b8r:function b8r(d){this.a=d},
b8u:function b8u(d){this.a=d},
b8v:function b8v(d){this.a=d},
b8w:function b8w(d){this.a=d},
b8t:function b8t(d){this.a=d},
b8x:function b8x(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8z:function b8z(d){this.a=d},
b8s:function b8s(d,e){this.a=d
this.b=e},
b8A:function b8A(){},
b8B:function b8B(d){this.a=d},
b8W:function b8W(d){this.a=d},
b8X:function b8X(d){this.a=d},
b8Y:function b8Y(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b8L:function b8L(d){this.a=d},
b8I:function b8I(d,e){this.a=d
this.b=e},
b8J:function b8J(d){this.a=d},
b8K:function b8K(d){this.a=d},
b8V:function b8V(){},
b8n:function b8n(d,e){this.a=d
this.b=e},
b8l:function b8l(d,e){this.a=d
this.b=e},
b8m:function b8m(d,e){this.a=d
this.b=e},
b8q:function b8q(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8i:function b8i(d){this.a=d},
b8j:function b8j(d,e){this.a=d
this.b=e},
b8o:function b8o(){},
b8p:function b8p(){},
b8D:function b8D(d){this.a=d},
b8E:function b8E(d){this.a=d},
b8F:function b8F(d){this.a=d},
b8G:function b8G(d){this.a=d},
b8C:function b8C(d){this.a=d},
b8H:function b8H(d){this.a=d},
b9_:function b9_(d){this.a=d},
ahs:function ahs(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wh:function Wh(d,e){this.c=d
this.a=e},
xV:function xV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
L3:function L3(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amh:function amh(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAD:function bAD(d,e){this.a=d
this.b=e},
a2m:function a2m(){},
cuq(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gI(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bm(j,"video/"))m=C.c.c2(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bj(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bj(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bj(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bj(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bj(k.h(0,"jitter"))
if(r==null)r=d
i=A.bj(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bj(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bj(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bj(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bj(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.U(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4X(d){var x=new B.bNL(),w=J.V(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aI(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNL:function bNL(){},
aWO:function aWO(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWQ:function aWQ(d){this.a=d},
aWR:function aWR(d){this.a=d},
aWS:function aWS(d){this.a=d},
aWP:function aWP(d){this.a=d},
a53:function a53(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azf:function azf(d){this.a=d},
azg:function azg(d){this.a=d},
c5c(d){var x=y.U,w=A.H(new A.al(A.a(d.split(" "),y.s),new B.bOp(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bOp:function bOp(){},
a8M:function a8M(){this.a=null},
aRH:function aRH(){},
on:function on(d,e){this.e=d
this.b=e},
aN4:function aN4(d){this.a=d},
aN5:function aN5(d){this.a=d},
bRY(d){var x=new B.a9k(d)
x.aFr(d)
return x},
a9k:function a9k(d){this.d=d
this.c=null},
aN1:function aN1(d){this.a=d},
aN2:function aN2(d){this.a=d},
aN3:function aN3(d){this.a=d},
Qk:function Qk(){},
aMR:function aMR(){},
aMS:function aMS(){},
aMT:function aMT(d){this.a=d},
aMQ:function aMQ(d){this.a=d},
chM(d,e){var x=y.N
x=new B.abk(d,e,A.C(x,y.E),A.C(x,y.z))
x.aFB(d,e)
return x},
abk:function abk(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRJ:function aRJ(d){this.a=d},
aRK:function aRK(d){this.a=d},
aRL:function aRL(d){this.a=d},
aRM:function aRM(d){this.a=d},
aRN:function aRN(d){this.a=d},
aRO:function aRO(d){this.a=d},
aRP:function aRP(d){this.a=d},
aRQ:function aRQ(d){this.a=d},
aRI:function aRI(d){this.a=d},
aRR:function aRR(d){this.a=d},
chP(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>"))
x=J.du(x,new B.aRV(),y.W)
return A.H(x,!0,x.$ti.i("aD.E"))},
chO(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRU(w))
return w},
chN(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRT(w))
return w},
aRV:function aRV(){},
aRU:function aRU(d){this.a=d},
aRT:function aRT(d){this.a=d},
abm:function abm(d){this.a=d},
aRW:function aRW(){},
bSy:function bSy(d){this.a=d},
csT(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOx())!==-1},
bOx:function bOx(){},
c02(){var x=A.a([],y.d),w=$.c03
$.c03=w+1
return new B.St(w,x,D.aw9,$.ad())},
St:function St(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aS1:function aS1(d){this.a=d},
aRY:function aRY(d){this.a=d},
aRZ:function aRZ(d){this.a=d},
aS_:function aS_(d){this.a=d},
aS0:function aS0(){},
bSz(d,e,f){return new B.Sv(d,f,e,null)},
Sv:function Sv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Sw:function Sw(){this.c=this.a=null},
aS2:function aS2(){},
aS4:function aS4(d){this.a=d},
aS3:function aS3(d){this.a=d},
bZ2(d,e,f,g){var x,w={}
w.a=d
x=new B.a7s(g.i("a7s<0>"))
x.aF9(e,f,w,g)
return x},
a7s:function a7s(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGk:function aGk(d,e){this.a=d
this.b=e},
aGj:function aGj(d){this.a=d},
Y0:function Y0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bcc:function bcc(){},
adQ:function adQ(d){this.b=this.a=$
this.$ti=d},
adR:function adR(){},
bQH(d,e){return B.cbz(d,e)},
cbz(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bQH=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.XB("ws")&&!d.XB("wss"))throw A.l(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yY(r,A.iu(null,null,null,!1,y.D))
u=new A.az($.aE,y.cF)
p=new A.b9(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hC(new B.JK("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p6(r,"open",!1,y.C).gT(0).bh(0,new B.ayb(p,q),y.H)
t=y.C
s=y.H
new A.p6(r,"error",!1,t).gT(0).bh(0,new B.ayc(p,q),s)
A.hp(r,"message",new B.ayd(q),!1,y.m)
new A.p6(r,"close",!1,t).gT(0).bh(0,new B.aye(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bQH,w)},
yY:function yY(d,e){this.a=d
this.b=e},
ayb:function ayb(d,e){this.a=d
this.b=e},
ayc:function ayc(d,e){this.a=d
this.b=e},
ayd:function ayd(d){this.a=d},
aye:function aye(d,e){this.a=d
this.b=e},
bTa(){return new B.JJ("Connection Closed")},
u6:function u6(){},
Jf:function Jf(d){this.a=d},
EX:function EX(d){this.a=d},
Fm:function Fm(d,e){this.a=d
this.b=e},
JK:function JK(d){this.a=d},
JJ:function JJ(d){this.a=d},
caY(d){var x=null,w=$.aE,v=new B.adQ(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.bZ2(new A.cX(s,A.u(s).i("cX<1>")),new A.Lx(t),!0,u)
v.b=B.bZ2(new A.cX(t,A.u(t).i("cX<1>")),new A.Lx(s),!1,u)
v=new B.auI(new A.b9(new A.az(w,y.d4),y.w),v)
v.aEU(d)
return v},
auI:function auI(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auM:function auM(d){this.a=d},
auJ:function auJ(d){this.a=d},
auK:function auK(d){this.a=d},
auL:function auL(d,e){this.a=d
this.b=e},
auN:function auN(d){this.a=d},
arw:function arw(d,e){this.b=d
this.a=e},
afn:function afn(d){this.a=d},
csu(d){switch(d){case"new":return D.avX
case"checking":return D.avY
case"connected":return D.aw_
case"completed":return D.avZ
case"failed":return D.NS
case"disconnected":return D.aw1
case"closed":return D.NT
case"count":return D.aw0}return D.NT},
csv(d){switch(d){case"new":return D.NU
case"gathering":return D.aw2
case"complete":return D.aw3}return D.NU},
cuF(d){switch(d){case"stable":return D.aw4
case"have-local-offer":return D.aw5
case"have-local-pranswer":return D.aw7
case"have-remote-offer":return D.aw6
case"have-remote-pranswer":return D.aw8
case"closed":return D.O2}return D.O2},
cue(d){switch(d){case"new":return D.NX
case"connecting":return D.NY
case"connected":return D.NZ
case"closed":return D.uz
case"disconnected":return D.NW
case"failed":return D.NV}return D.uz},
c60(d){if(d==null)return null
return $.cv2.h(0,d)},
wZ:function wZ(d,e){this.a=d
this.b=e},
Sp:function Sp(d,e){this.a=d
this.b=e},
wX:function wX(d,e){this.a=d
this.b=e},
n9:function n9(d,e){this.a=d
this.b=e},
abn:function abn(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
aRG:function aRG(){},
Ql:function Ql(){},
Hc:function Hc(){},
aMP:function aMP(){},
I6:function I6(d,e,f){this.a=d
this.b=e
this.c=f},
Sq:function Sq(){},
bSx:function bSx(){},
abl:function abl(){},
I7:function I7(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I5:function I5(){},
aRS:function aRS(d){this.d=d},
Sr:function Sr(){},
aRX:function aRX(){},
C1:function C1(d,e){this.a=d
this.b=e},
Uu:function Uu(d,e){this.b=d
this.d=e},
Ss:function Ss(d,e){this.b=d
this.c=e},
Su:function Su(d,e,f){this.a=d
this.b=e
this.c=f},
bUn(){var x=0,w=A.k(y.H),v
var $async$bUn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bUn,w)},
bRB(d){var x=0,w=A.k(y.y)
var $async$bRB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bRB,w)},
a9E(d){var x=0,w=A.k(y.H),v
var $async$a9E=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1n("enableSpeakerphone",A.U(["enable",d],y.N,v),v,v),$async$a9E)
case 2:return A.i(null,w)}})
return A.j($async$a9E,w)},
aOS(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aOS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mp(y.f.a(A.Ek(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Ug(0,u),$async$aOS)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aOS,w)},
b1n(d,e,f,g){return B.cld(d,e,f,g,f.i("0?"))},
cld(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1n=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1m(),$async$b1n)
case 3:v=D.Jr.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1n,w)},
b1m(){var x=0,w=A.k(y.H),v,u
var $async$b1m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c1S?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Jr.ca("initialize",A.U(["options",A.C(v,u)],v,u),!1,y.H),$async$b1m)
case 4:$.c1S=!0
case 3:return A.i(null,w)}})
return A.j($async$b1m,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FW.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$iea:1}
B.U5.prototype={
ko(d){var x=A.cs("subscription"),w=A.iu(new B.aXW(x),null,null,!0,this.$ti.y[1])
x.b=d.hX(new B.aXX(this,w),w.gpM(w),w.grj())
return new A.cX(w,A.u(w).i("cX<1>"))}}
B.aw2.prototype={}
B.IP.prototype={}
B.a5n.prototype={}
B.vx.prototype={
P(){return new B.Xl(A.b4(y.N),C.R)}}
B.Xl.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWO(B.c02(),B.c02())
o.d!==$&&A.aQ()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a53(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aQ()
o.e=v
x.ch=new B.b91(o)
o.fx=!0
u=new B.a8M()
o.fr!==$&&A.aQ()
o.fr=u
t=w.x
if(t!=null){s=$.js()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.js()
s=o.r
r=w.e
p=w.d
t.bgc(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.SY()
return}if(x.f)u.rY("assets/audio/tonalite-appel.wav")
o.qS()},
m(){var x=this,w=x.cx
if(w!=null)w.X(0)
w=x.cy
if(w!=null)w.X(0)
w=x.db
if(w!=null)w.X(0)
w=x.dx
if(w!=null)w.X(0)
w=x.dy
if(w!=null)w.X(0)
w=x.fr
w===$&&A.d()
w.dZ()
if(x.fx)w.h4()
w=$.js()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMJ()
w=x.d
w===$&&A.d()
w.h4()
w=x.e
w===$&&A.d()
w.KN()}x.a5()},
SY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$SY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aL()
s.w=o.gDF()
o=$.js()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aS(o,0,!1).eJ(n)}B.c4O(s.r)
u=4
s.a.toString
o=$.aL()
x=7
return A.c(o.c3("/messagerie/appels/"+s.r+"/signaux"),$async$SY)
case 7:r=e
for(o=J.ab(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSH(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lC(A.b("Appel termin\xe9"))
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
n===$&&A.d()
n.f=new B.b8O(s)
n.r=new B.b8P(s)
n.w=new B.b8Q(s)
s.z=!0
if(o)s.p(new B.b8R())
s.db=A.ji(C.cu,new B.b8S(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.c9(n,A.u(n).i("c9<1>")).dd(s.ganc())
o=o.w
s.dy=new A.c9(o,A.u(o).i("c9<1>")).dd(new B.b8T())
s.cx=A.ji(C.eK,new B.b8U(s))
s.wI()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$SY,w)},
aMn(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d5(C.dM,new B.b8r(this))},
qS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qS=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$qS)
case 10:r=a0
j=s.r=B.aw3(r).a
x=8
break
case 9:i=$.aL()
x=11
return A.c(i.D1(j.c),$async$qS)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.js()
i.bfX(j)
B.c4O(s.r)
if(s.a.f)i.VB()
q=B.aw3(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lC(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aL()
s.w=j.gDF()
f="ice"
s.a.toString
j=$.aL()
p=j.Wr()
o=s.Hy()
x=12
return A.c(p,$async$qS)
case 12:n=a0
m=B.ccv(n)
x=15
return A.c(o,$async$qS)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8u(s))
x=16
return A.c(A.iL(C.k6,null,y.z),$async$qS)
case 16:if(s.c==null){x=1
break}s.lC(null)
x=1
break
case 14:s.aMn()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vz(A.U(["iceServers",m.a],y.N,y.z),h),$async$qS)
case 17:j.f=new B.b8v(s)
j.r=new B.b8w(s)
j.w=new B.b8x(s)
if(s.c==null){x=1
break}s.p(new B.b8y(s))
i.bmH()
s.db=A.ji(C.cu,new B.b8z(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.c9(i,A.u(i).i("c9<1>")).dd(s.ganc())
i=j.w
s.dy=new A.c9(i,A.u(i).i("c9<1>")).dd(new B.b8A())
s.a.toString
i=$.aL()
l=i.b
if(l!=null&&J.aB(l)!==0){s.a.toString
$.aL()
j.V5(C.c.td("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.ji(C.eK,new B.b8B(s))
s.wI()
u=2
x=6
break
case 4:u=3
e=t
k=A.ai(e)
if(s.c==null){x=1
break}A.pj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayi(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aX0(f)
j.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lC(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qS,w)},
aX0(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hy(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Hy=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a0V(),$async$Hy)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.DS(s.a.d==="video"||s.at),$async$Hy)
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
return A.j($async$Hy,w)},
a0V(){var x=0,w=A.k(y.y),v,u=this
var $async$a0V=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atz(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0V,w)},
wI(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wI=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aL()
x=7
return A.c(p.c3("/messagerie/appels/"+s.r+"/signaux"),$async$wI)
case 7:r=e
for(p=J.ab(r);p.u();){q=p.gI(p)
s.and(B.bSH(q))}u=2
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
return A.j($async$wI,w)},
and(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.In(d)
break
case"reponse":if(!t.a.f)return
v=B.c5D(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Uf(A.U(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8W(t),y.a).hh(new B.b8X(t))
break
case"candidat_ice":u=B.cqL(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.U8(A.U(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.Cv().bh(0,new B.b8Y(t),y.a).hh(new B.b8Z(t))
break
case"refuse":t.lC(A.b("Appel refus\xe9"))
break
case"annule":t.lC(A.b("Appel annul\xe9"))
break
case"termine":t.lC(A.b("Appel termin\xe9"))
break}},
In(d){return this.b3m(d)},
b3m(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$In=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5D(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.rk(),$async$In)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8L(s))
$.js().at4("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.Cw(A.U(["sdp",o.a,"type",o.b],y.N,y.z)),$async$In)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.St()
s.a1Y("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$In,w)},
St(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$St=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.dZ()
u.p(new B.b8I(u,!1))
t=$.js()
t.boR()
s=u.Q
t.a8X(u.as,s)
B.bUn()
case 1:return A.i(v,w)}})
return A.j($async$St,w)},
wC(d,e,f){return this.aNY(d,e,f)},
a1Y(d,e){return this.wC(d,e,!0)},
aNY(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wC=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aL()
x=6
return A.c(s.ar6(t.r,e,d),$async$wC)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wC,w)},
Ic(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Ic=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.d()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aL()
x=9
return A.c(q.Lb(r,"termine"),$async$Ic)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMJ()
$.js().Nx()
r=s.c
if(r!=null)A.Z(r,!1).bZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ic,w)},
akU(){var x=this
if(!x.x||x.y)return
$.js().bqj()
x.p(new B.b8J(x))
$.aP.aQ$.push(new B.b8K(x))},
lC(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.d()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aL()
w.Lb(x,"termine").hh(new B.b8V())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.Y(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMJ()
$.js().Nx()
x=v.c
if(x!=null)A.Z(x,!1).bZ()},
PE(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PE=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a0_(u),$async$PE)
case 2:if(v.c!=null)v.p(new B.b8n(v,u))
$.js().a8X(v.as,u)
return A.i(null,w)}})
return A.j($async$PE,w)},
PD(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PD=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Px(!v.as),$async$PD)
case 2:u=$.js()
t=v.Q
u.a8X(v.as,t)
return A.i(null,w)}})
return A.j($async$PD,w)},
Px(d){return this.aH8(d)},
aH8(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Px=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.F0(d),$async$Px)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ai(o)
A.pj().$1("Appel : haut-parleur impossible : "+A.ayi(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8l(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Px,w)},
PB(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_W(u),$async$PB)
case 2:if(v.c!=null)v.p(new B.b8m(v,u))
$.js().bmS(u)
return A.i(null,w)}})
return A.j($async$PB,w)},
FM(){var x=0,w=A.k(y.H),v=this,u
var $async$FM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Um(),$async$FM)
case 2:return A.i(null,w)}})
return A.j($async$FM,w)},
amu(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.js()
if(w.x){u=A.b(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bM(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bM(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PF(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Jo(),$async$PF)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8q(u))
$.js().at4("video")
u.a1Y("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PF,w)},
Fv(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Fv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.P2(),$async$Fv)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.b("Statistiques indisponibles pour cet appel."):B.c4X(s)
t=u.c
t.toString
x=4
return A.c(A.ck(null,null,!0,null,new B.b8k(r),t,null,!0,y.H),$async$Fv)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Fv,w)},
FP(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$FP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.BZ(),$async$FP)
case 5:if(u.c!=null)u.p(new B.b8o())
x=1
break
case 4:x=6
return A.c(t.yP(),$async$FP)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8p())
case 1:return A.i(v,w)}})
return A.j($async$FP,w)},
aZG(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7R,u,new B.b8D(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e2,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.ba(x?D.a57:D.a53,C.h,u,u)
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8E(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(v.x){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7O,u,new B.b8F(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e2,u,u,u),u,u))
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7B,u,new B.b8G(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e5(D.qj,new B.b8H(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e8(p,B.bSz(o.e,!1,D.O3),C.q,!1,p,q.gadV(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aK)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.K(A.a([new B.L3(x,v,u,56,p),C.S,B.c3Q(x,22),C.r,A.e(q.amu(),p,p,p,p,p,D.vS,p,p,p)],y.p),C.m,C.f,C.E),p,p)}o=A.a([A.aaL(0,x),A.fL(p,A.nU(A.P(12),B.bSz(o.d,!0,D.O3),C.aP),160,p,p,16,16,110),A.fL(p,new A.au(36,36,A.aY(!1,D.a7Q,C.k,p,C.n,p,p,p,p,q.gadV(),p,A.cN(C.a_M,p,p,p,p,C.N,C.cK,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fL(p,new B.Wh(q.gakT(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fL(24,B.c22(q.ay,!0,v,x,q.gadY(),q.gadU(),q.gadW(),q.gadX(),q.gajI(),q.gaky(),!0),p,p,0,0,p,p))
o=A.ey(C.bt,o,C.i,C.bi,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fL(p,A.tg(B.bSz(o.e,!1,D.uB),0),1,p,0,p,0,1))
if(q.x)v.push(A.fL(p,new B.Wh(q.gakT(),p),p,p,16,p,16,p))
o=B.c3Q(q.a.e,24)
u=A.e(q.amu(),p,p,p,p,p,D.vS,C.aa,p,p)
t=q.a
s=t.e
t=t.r
t=A.ag(A.bC(new B.L3(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.K(A.a([C.S,o,C.r,new A.N(C.mG,u,p),t,B.c22(q.ay,!1,r,s,q.gadY(),q.gadU(),q.gadW(),q.gadX(),q.gajI(),q.gaky(),q.x),C.S],x),C.m,C.f,C.l))
v=A.ey(C.bt,v,C.i,C.bi,p)
o=v}return A.aQW(w,A.dL(p,C.j,A.eX(!0,o,C.N,!0),p,p,p),new B.b9_(q),y.K)}}
B.ahs.prototype={
t(d){var x,w,v=this,u=null,t=A.P(28),s=A.ag(new B.xV(C.rA,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a5b:D.a5c,q=A.b("Appel vid\xe9o")
r=A.ag(new B.xV(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a4X:D.a4W
w=y.p
q=A.a9(A.a([s,r,A.ag(new B.xV(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.l,u)
x=A.b("Plus")
return A.a0(u,A.K(A.a([q,C.S,A.a9(A.a([A.ag(new B.xV(C.B_,!1,x,v.r?v.Q:u,u,u),1),A.ag(new B.xV(D.AU,!1,A.b("Terminer"),v.as,C.eG,u),1),D.a3B],w),C.m,C.f,C.l,u)],w),C.m,C.f,C.E),C.k,u,u,new A.aa(D.qj,u,u,t,u,u,C.w),u,u,u,C.A8,D.a3g,u,u,u)}}
B.Wh.prototype={
t(d){var x=null
return A.K(A.a([new A.au(48,48,A.aY(!1,D.a7A,C.k,x,C.n,x,x,x,x,this.c,x,A.cN(C.mc,x,x,x,x,C.N,C.cK,x)),x),C.a5,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Q1,x,x,x)],y.p),C.m,C.f,C.E)}}
B.xV.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mc
if(!r)x=C.h
else x=u.d?C.j:C.h
r=u.f
w=r==null?0.4:1
v=A.cN(s,t,t,t,t,C.N,C.cK,t)
return A.tg(A.K(A.a([new A.au(72,72,A.aY(!1,A.ba(u.c,x,t,30),C.k,t,C.n,t,t,t,t,r,t,v),t),C.r,A.e(u.e,t,t,t,t,t,D.aEd,C.aa,t,t)],y.p),C.m,C.f,C.E),w)}}
B.L3.prototype={
P(){return new B.amh(null,null)}}
B.amh.prototype={
U(){var x,w=this
w.Z()
x=A.cc(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Ng(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aT(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cx(0,0,x?1100:2400,0)
w.Ng(0,!0)}},
m(){var x=this.d
x===$&&A.d()
x.m()
this.aE8()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.mz(v,x,v,t):A.mz(C.u,v,A.e(B.c5c(u.c),v,v,v,v,v,A.a_(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.D,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hN(q,new B.bAD(w,s),u),v)}}
B.a2m.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bH(){this.cB()
this.ct()
this.eB()}}
B.aWO.prototype={
DS(d){return this.boy(d)},
boy(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$DS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jd(0),$async$DS)
case 3:$.au5()
s=y.N
r=A.U(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.U(["facingMode","user","width",A.U(["ideal",640],s,q),"height",A.U(["ideal",480],s,q),"frameRate",A.U(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qk().zn(0,A.U(["audio",r,"video",q],s,y.z)),$async$DS)
case 4:p=f
u.b=p
t.szz(0,p)
case 1:return A.i(v,w)}})
return A.j($async$DS,w)},
vz(d,e){return this.bpl(d,e)},
bpl(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vz=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jd(0),$async$vz)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.DS(e),$async$vz)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.au5().a6Q(d,A.C(y.N,y.z)),$async$vz)
case 6:t=v.a=g
s=u.EP(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.U5(0,p,u),$async$vz)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.B4(),$async$vz)
case 11:t.e=new B.aWQ(v)
t.Q=new B.aWR(v)
t.d=new B.aWS(v)
return A.i(null,w)}})
return A.j($async$vz,w)},
aMe(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szz(0,d)
u.FG()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szz(0,d)
v=u.r
if(v!=null)v.$0()}}},
FG(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FG=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Ob(0)
if(m==null)m=C.X
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aOS(n,s),$async$FG)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ai(l)
A.pj().$1("Appel : volume distant impossible : "+A.ayi(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$FG,w)},
B4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$B4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.U(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.chP(o)
m=B.chO(o)
B.chN(o)
r=new B.aRS(m)
q=r.d
if(q==null||J.aB(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.F4(r),$async$B4)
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
return A.j($async$B4,w)},
Cv(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vg(0),$async$Cv)
case 3:t=e
x=4
return A.c(s.F2(0,t),$async$Cv)
case 4:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cv,w)},
Cw(d){return this.bfk(d)},
bfk(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.F5(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Cw)
case 3:x=4
return A.c(s.Vd(0),$async$Cw)
case 4:t=f
x=5
return A.c(s.F2(0,t),$async$Cw)
case 5:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cw,w)},
Uf(d){return this.bb8(d)},
bb8(d){var x=0,w=A.k(y.H),v=this,u
var $async$Uf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.F5(0,new B.C1(d.h(0,"sdp"),d.h(0,"type"))),$async$Uf)
case 2:return A.i(null,w)}})
return A.j($async$Uf,w)},
U8(d){return this.baQ(d)},
baQ(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$U8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.U0(new B.I6(A.aw(d.h(0,"candidate")),A.aw(d.h(0,"sdpMid")),A.eA(d.h(0,"sdpMLineIndex")))),$async$U8)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U8,w)},
a0_(d){return this.ayu(d)},
ayu(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a0_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Ob(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skZ(0,t)
return A.i(null,w)}})
return A.j($async$a0_,w)},
F0(d){return this.ayj(d)},
ayj(d){var x=0,w=A.k(y.H),v=this
var $async$F0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9E(d),$async$F0)
case 2:v.CW=d
x=3
return A.c(v.FG(),$async$F0)
case 3:return A.i(null,w)}})
return A.j($async$F0,w)},
a_W(d){return this.ayb(d)},
ayb(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a_W=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skZ(0,d)
return A.i(null,w)}})
return A.j($async$a_W,w)},
Um(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Um=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.DD
if(s.length===0){x=1
break}x=3
return A.c(B.bRB(C.b.gT(s)),$async$Um)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Um,w)},
rk(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rk=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qB(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.au5()
m=y.N
l=y.S
x=7
return A.c(new B.Qk().zn(0,A.U(["audio",!1,"video",A.U(["facingMode","user","width",A.U(["ideal",640],m,l),"height",A.U(["ideal",480],m,l),"frameRate",A.U(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rk)
case 7:r=a2
q=J.bWq(r)
if(J.aB(q)===0){v=!1
x=1
break}p=J.iE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cL(m,y.H),$async$rk)
case 8:s.d.szz(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.caa(e,p,m),$async$rk)
case 9:o=a2
s.as=o
x=10
return A.c(s.B4(),$async$rk)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bWp(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3o(n)
if(!i.b(g)){f=new A.az($.aE,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$rk)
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
return A.j($async$rk,w)},
Jo(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jo=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rk(),$async$Jo)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Cv(),$async$Jo)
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
return A.j($async$Jo,w)},
yP(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yP=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bU()===C.aI){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.au5()
x=7
return A.c(new B.Qk().EE(A.U(["video",!0,"audio",!1],y.N,y.z)),$async$yP)
case 7:q=a3
p=J.bWq(q)
if(J.aB(p)===0){v=!1
x=1
break}o=J.iE(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.DD:k
s.ax=J.aB(n)!==0?J.iE(n):null
x=8
return A.c(r.Zp(o),$async$yP)
case 8:s.at=q
s.ay=!0
s.d.szz(0,q)
x=9
return A.c(s.B4(),$async$yP)
case 9:o.c=new B.aWP(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bWp(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3o(m)
if(!g.b(e)){d=new A.az($.aE,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$yP)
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
return A.j($async$yP,w)},
BZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zp(q),$async$BZ)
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
o=o==null?null:o.EP(0)
if(o==null)o=C.X
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3o(p)
if(!k.b(i)){h=new A.az($.aE,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$BZ)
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
s.d.szz(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$BZ,w)},
P2(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$P2=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aF
x=1
break}u=4
x=7
return A.c(J.cax(o),$async$P2)
case 7:r=e
q=B.cuq(r,s.Q)
s.Q=q
A.pj().$1("Appel : statistiques : "+B.c4X(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aF
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$P2,w)},
h4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h4=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EP(0)
if(p==null)p=C.X
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3o(r)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h4)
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
return A.c(B.a9E(!1),$async$h4)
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
p=p==null?null:p.az(0)
x=20
return A.c(y.x.b(p)?p:A.cL(p,y.H),$async$h4)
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
p=p==null?null:p.EP(0)
if(p==null)p=C.X
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3o(q)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h4)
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
return A.c(s.d.m(),$async$h4)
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
return A.c(s.e.m(),$async$h4)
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
return A.j($async$h4,w)}}
B.a53.prototype={
gbds(){return this.b!=null&&!this.e},
V5(d,e){return this.bdt(d,e)},
bdt(d,e){var x=0,w=A.k(y.H),v=this
var $async$V5=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.FF(),$async$V5)
case 2:return A.i(null,w)}})
return A.j($async$V5,w)},
FF(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FF=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aB(r)===0){x=1
break}u=4
q=B.caY(B.bQH(A.cd(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$FF)
case 7:s.f=0
p=s.y
if(p!=null&&J.aB(p)!==0)try{o=y.N
q.gk6().a.E(0,C.a8.fo(A.U(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.cX(o,A.u(o).i("cX<1>")).bD(s.gb2u(),!0,s.gb0V(),new B.azf(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3T()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FF,w)},
b2v(d){var x,w,v,u
try{x=C.a8.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSH(w))}catch(u){}},
a3T(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.agR[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d5(A.cx(0,0,0,x),new B.azg(w))},
KN(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$KN=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$KN)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk6().az(0)
x=7
return A.c(y._.b(s)?s:A.cL(s,y.z),$async$KN)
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
return A.j($async$KN,w)}}
B.a8M.prototype={
rY(d){return this.blR(d)},
blR(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$rY=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3W():r).aR(0),$async$rY)
case 6:r=t.a
r.toString
x=7
return A.c(r.vZ(A.v0(A.cd("asset:///"+d,0,null),null,null),null,!0),$async$rY)
case 7:x=8
return A.c(t.a.j0(C.J7),$async$rY)
case 8:x=9
return A.c(t.a.im(1),$async$rY)
case 9:x=10
return A.c(t.a.e6(0),$async$rY)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ai(p)
A.pj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$rY,w)},
dZ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$dZ)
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
return A.j($async$dZ,w)},
h4(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h4=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$h4)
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
return A.j($async$h4,w)}}
B.aRH.prototype={
a6Q(d,e){return this.beZ(d,e)},
beZ(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a6Q=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.U(["mandatory",A.C(r,r),"optional",A.a([A.U(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.p(s)
v=B.chM(C.eB.gpR().c5(new A.f1(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6Q,w)}}
B.on.prototype={
Ob(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN4(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN5(x))
return x},
EP(d){var x=A.H(this.Ob(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a9k.prototype={
aFr(d){var x=this,w=x.d
w.addEventListener("ended",A.bI(new B.aN1(x)))
w.addEventListener("mute",A.bI(new B.aN2(x)))
w.addEventListener("unmute",A.bI(new B.aN3(x)))},
skZ(d,e){this.d.enabled=e},
Ug(d,e){return this.bbb(0,e)},
bbb(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ug=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dh(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Ug)
case 2:return A.i(null,w)}})
return A.j($async$Ug,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Qk.prototype={
zn(d,e){return this.axm(0,e)},
axm(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zn=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.csT())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fE(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMR())
e.ce(0,"audio",new B.aMS())}catch(a0){A.pi("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h5(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.C(y.N,y.z)
J.fs(s,new B.aMT(r))
J.fE(e.h(0,"audio"),"optional")
J.nJ(e.h(0,"audio"),r)}}catch(a0){q=A.ai(a0)
p=A.be(a0)
A.pi("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dh(o.getUserMedia(h.a(n)),h),$async$zn)
case 10:m=a2
v=new B.on(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zn)
case 11:l=a2
v=new B.on(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ai(f)
i=J.p(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zn,w)},
EE(d){return this.awL(d)},
awL(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EE=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bF(d)
n=y.m
x=10
return A.c(A.dh(s.getDisplayMedia(n.a(r)),n),$async$EE)
case 10:q=f
v=new B.on(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bF(A.U(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$EE)
case 11:p=f
v=new B.on(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ai(j)
n=J.p(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EE,w)}}
B.abk.prototype={
aFB(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bI(new B.aRJ(x)))
w.addEventListener("icecandidate",A.bI(new B.aRK(x)))
w.addEventListener("iceconnectionstatechange",A.bI(new B.aRL(x)))
w.onicegatheringstatechange=A.bI(new B.aRM(x))
w.addEventListener("signalingstatechange",A.bI(new B.aRN(x)))
if(!$.bV9())w.addEventListener("connectionstatechange",A.bI(new B.aRO(x)))
w.addEventListener("negotiationneeded",A.bI(new B.aRP(x)))
w.addEventListener("track",A.bI(new B.aRQ(x)))},
Vg(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createOffer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Vg)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vg,w)},
Vd(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createAnswer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Vd)
case 3:t=f
v=new B.C1(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vd,w)},
F2(d,e){return this.ayo(0,e)},
ayo(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$F2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$F2)
case 2:return A.i(null,w)}})
return A.j($async$F2,w)},
F5(d,e){return this.ayF(0,e)},
ayF(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$F5=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$F5)
case 2:return A.i(null,w)}})
return A.j($async$F5,w)},
U0(d){return this.bao(d)},
bao(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$U0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$U0)
case 2:return A.i(null,w)}})
return A.j($async$U0,w)},
Oo(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Oo=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dh(r.getStats(),y.m),$async$Oo)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2K(new B.aRR(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Oo,w)},
az(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$az=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$az,w)},
U5(d,e,f){return this.baL(0,e,f)},
baL(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$U5=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abm(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$U5,w)}}
B.abm.prototype={
Zp(d){return this.bqN(d)},
bqN(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ai(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zp,w)},
F4(d){return this.ayw(d)},
ayw(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$F4=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("aj<1,aq<n,@>>")
n=A.bF(A.H(new A.aj(o,new B.aRW(),n),!0,n.i("aD.E")))
o=n==null?A.bF([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dh(p.setParameters(r),y.X),$async$F4)
case 7:x=8
return A.c(A.dm(!0,y.y),$async$F4)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ai(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$F4,w)}}
B.bSy.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ai(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.St.prototype={
sath(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.De()
if(x!=null)x.style.objectFit=e},
anl(){var x=this,w=x.De(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqf(u,x.z!=null,0,t))},
szz(d,e){var x,w,v,u,t=this
if(e==null){x=t.De()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.Ob(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNT()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.De()
if(u!=null){u.srcObject=t.x
x=t.De()
x.toString
t.adD(x)}t.sl(0,t.a.bdY(t.z!=null))},
aNT(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
De(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.De()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ez()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jd(d){var x=0,w=A.k(y.H),v=this
var $async$jd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.M8()
$.r7().vD("RTCVideoRenderer-"+v.Q,new B.aS1(v),!0)
return A.i(null,w)}})
return A.j($async$jd,w)},
adD(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Sv.prototype={
P(){return new B.Sw()}}
B.Sw.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYv())
x=v.a
w=x.c
w.as=x.e
w.sath(0,x.d===D.uB?"contain":"cover")},
aYw(){if(this.c!=null)this.p(new B.aS2())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b6(d)
A.d5(A.cx(0,0,10,0),new B.aS4(this))
x=this.a
w=x.c
w.sath(0,x.d===D.uB?"contain":"cover")},
t(d){return new A.mS(new B.aS3(this),null)}}
B.a7s.prototype={
aF9(d,e,f,g){var x=this,w=$.aE
x.a!==$&&A.aQ()
x.a=new B.Y0(d,x,new A.b9(new A.az(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.U5(g.i("@<0>").aS(g).i("U5<1,2>")).ko(f.a)
w=A.iu(null,new B.aGk(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
ajz(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.Y0.prototype={
E(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.aQs(d,e)},
iK(d){return this.dR(d,null)},
aQs(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jC(d,e)
x.ajA()
x.b.ajz()
x.a.a.az(0).hh(new B.bcc())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajz()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajA(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iea:1}
B.adQ.prototype={}
B.adR.prototype={}
B.yY.prototype={
aeX(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fm(d,e))
x.az(0)},
abs(d){var x
if((this.b.b&4)!==0)throw A.l(B.bTa())
x=A.bF(d)
x.toString
this.a.send(x)},
xN(d,e,f){return this.bd6(0,e,f)},
bd6(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xN=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bTa())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xN,w)},
$ibT9:1}
B.u6.prototype={}
B.Jf.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Jf&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EX.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EX&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fU(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fm.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fm&&e.a===this.a&&e.b===this.b},
gD(d){return A.fU([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JK.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.JJ.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auI.prototype={
gk6(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aH()
v=w.w=new B.arw(w,x)}return v},
aEU(d){d.ii(0,new B.auM(this),new B.auN(this),y.a)}}
B.arw.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAn(0)}}
B.afn.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.wZ.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sp.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wX.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n9.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abn.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wY.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRG.prototype={}
B.Ql.prototype={}
B.Hc.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMP.prototype={}
B.I6.prototype={}
B.Sq.prototype={}
B.bSx.prototype={}
B.abl.prototype={}
B.I7.prototype={}
B.I5.prototype={}
B.aRS.prototype={}
B.Sr.prototype={}
B.aRX.prototype={}
B.C1.prototype={}
B.Uu.prototype={}
B.Ss.prototype={}
B.Su.prototype={
aqf(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Su(x,w,v)},
bdY(d){return this.aqf(null,d,null,null)},
j(d){var x=this
return A.a2(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["at<~>()","~()","~(IP)","bl(I6)","bl(Ss)","bl(n9)","~(@)","on(@)","I5(av)","aq<n,@>(I7)","bl(bT9)","~(u6)"])
B.aXW.prototype={
$0(){return J.cad(this.a.bd())},
$S:1}
B.aXX.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ai(v)
if(y.i.b(u)){x=u
w=A.be(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNl.prototype={
$1(d){var x,w,v,u=$.aL().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fo(A.U(["type","termine","contenu",A.C(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bNk.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aw4.prototype={
$1(d){if(d==null)return null
return A.bS(J.p(d))},
$S:132}
B.b91.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b90())},
$S:0}
B.b90.prototype={
$0(){},
$S:0}
B.b8O.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:139}
B.b8P.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8N(x))},
$S:0}
B.b8N.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8Q.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8R.prototype={
$0(){},
$S:0}
B.b8S.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8M(x,w))},
$S:37}
B.b8M.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8T.prototype={
$1(d){},
$S:216}
B.b8U.prototype={
$1(d){this.a.wI()},
$S:37}
B.b8r.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wC("annule",C.aF,!1)
x.lC(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b8u.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8v.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:139}
B.b8w.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8t(x))},
$S:0}
B.b8t.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8x.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8y.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8z.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8s(x,w))},
$S:37}
B.b8s.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8A.prototype={
$1(d){},
$S:216}
B.b8B.prototype={
$1(d){this.a.wI()},
$S:37}
B.b8W.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.St()},
$S:35}
B.b8X.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8Y.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1Y("offre",d)},
$S:1064}
B.b8Z.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8L.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8I.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aS(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b8J.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8K.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bZ()},
$S:6}
B.b8V.prototype={
$1(d){return A.C(y.N,y.z)},
$S:197}
B.b8n.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8l.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8m.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8q.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8k.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e2,x,x,x),v=this.a,u=A.dP(A.e(v,x,x,x,x,x,C.e2,x,x,x),x,C.q,x,x,x,C.A)
return A.ct(A.a([A.b0(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8i(d),x,x),A.b0(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8j(v,d),x,x)],y.p),D.qj,u,x,w)},
$S:13}
B.b8i.prototype={
$0(){return A.Z(this.a,!1).bZ()},
$S:0}
B.b8j.prototype={
$0(){var x,w,v=null
A.z9(new A.rn(this.a))
x=this.b
A.Z(x,!1).bZ()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.Y(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8o.prototype={
$0(){},
$S:0}
B.b8p.prototype={
$0(){},
$S:0}
B.b8D.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FM()},
$S:0}
B.b8E.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FP()},
$S:0}
B.b8F.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.Fv()},
$S:0}
B.b8G.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).Mj().bh(0,new B.b8C(x),y.H)},
$S:0}
B.b8C.prototype={
$1(d){return this.a.akU()},
$S:10}
B.b8H.prototype={
$1(d){return A.eX(!0,A.K(this.a,C.m,C.f,C.E),C.N,!0)},
$S:109}
B.b9_.prototype={
$2(d,e){if(!d)this.a.Ic()},
$S:352}
B.bAD.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c1p(A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bV(C.u.bN(t*(1-s)),3),u,u,u,C.aX),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bV(C.u,2),u,u,u,C.aX),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.Y,A.a([s,w,e],y.p),C.i,C.bi,u)},
$S:1065}
B.bNL.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1066}
B.aWQ.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.U(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWR.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aMe(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWS.prototype={
$1(d){var x
if(d===D.NS){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWP.prototype={
$0(){var x=this.a
if(x.ay){x.BZ()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.azf.prototype={
$1(d){return this.a.a3T()},
$S:18}
B.azg.prototype={
$0(){var x=this.a
if(!x.e)x.FF()},
$S:0}
B.bOp.prototype={
$1(d){return d.length!==0},
$S:11}
B.aN4.prototype={
$1(d){return this.a.push(B.bRY(d))},
$S:18}
B.aN5.prototype={
$1(d){return this.a.push(B.bRY(d))},
$S:18}
B.aN1.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aN2.prototype={
$1(d){},
$S:22}
B.aN3.prototype={
$1(d){},
$S:22}
B.aMR.prototype={
$0(){return!1},
$S:49}
B.aMS.prototype={
$0(){return!1},
$S:49}
B.aMT.prototype={
$1(d){J.fs(d,new B.aMQ(this.a))},
$S:139}
B.aMQ.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:44}
B.aRJ.prototype={
$1(d){},
$S:22}
B.aRK.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I6(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aRL.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.csu(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bV9())switch(w.cx.a){case 0:w.cy=D.NX
break
case 1:w.cy=D.NY
break
case 3:w.cy=D.NZ
break
case 5:w.cy=D.NV
break
case 6:w.cy=D.NW
break
case 7:w.cy=D.uz
break
default:break}},
$S:33}
B.aRM.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.csv(w.iceGatheringState)},
$S:33}
B.aRN.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cuF(w.signalingState)},
$S:33}
B.aRO.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.cue(w.connectionState)},
$S:33}
B.aRP.prototype={
$1(d){},
$S:33}
B.aRQ.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRY(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
v=J.du(w,new B.aRI(v),y.h)
u.$1(new B.Ss(A.H(v,!0,v.$ti.i("aD.E")),x))}},
$S:22}
B.aRI.prototype={
$1(d){return new B.on(d,this.a.as)},
$S:z+7}
B.aRR.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ek(d)),u=A.C(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Uu(d.type,u))},
$S:1067}
B.aRV.prototype={
$1(d){var x="id",w=y.f.a(A.Ek(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I5()},
$S:z+8}
B.aRU.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ek(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bd(j)
x=d.maxFramerate
x=x==null?o:A.bd(x)
w=d.minBitrate
w=w==null?o:A.bd(w)
v=d.numTemporalLayers
v=v==null?o:A.bd(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bd(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.U(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c60(p.h(0,"priority"))
l=k==null?D.uA:k
this.a.push(new B.I7(q,r,s,u,t,v,w,x,j,l,B.c60(p.h(0,"networkPriority"))))},
$S:18}
B.aRT.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bd(v)
u=d.parameters
u=u==null?s:A.Ek(u)
t=y.z
t=A.U(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abl())},
$S:18}
B.aRW.prototype={
$1(d){var x,w,v=A.C(y.N,y.z)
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
x=$.ca1()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOx.prototype={
$1(d){return J.jt(self.window.navigator.userAgent,A.bZ(d,!1,!1))},
$S:11}
B.aS1.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].X(0)
C.b.ac(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.adD(t)
v=y.bU.c
w.push(A.hp(t,"canplay",new B.aRY(x),!1,v))
w.push(A.hp(t,"resize",new B.aRZ(x),!1,v))
w.push(A.hp(t,"error",new B.aS_(t),!1,v))
w.push(A.hp(t,"ended",new B.aS0(),!1,v))
return t},
$S:142}
B.aRY.prototype={
$1(d){this.a.anl()},
$S:18}
B.aRZ.prototype={
$1(d){this.a.anl()},
$S:18}
B.aS_.prototype={
$1(d){var x,w,v=this.a.error
A.pi("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Jb.h(0,A.an(v,"code"))
x.toString
w=!J.o(A.an(v,"message"),"")?A.an(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ox(x,C.Ja.h(0,A.an(v,"code")),w,null))},
$S:30}
B.aS0.prototype={
$1(d){},
$S:18}
B.aS2.prototype={
$0(){},
$S:0}
B.aS4.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aS3.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aH7("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bC(A.a0(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1068}
B.aGk.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hX(w.glD(w),new B.aGj(v),w.grj())},
$S:0}
B.aGj.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ajA()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bcc.prototype={
$1(d){},
$S:20}
B.ayb.prototype={
$1(d){this.a.d1(0,this.b)},
$S:22}
B.ayc.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hC(new B.JK("Failed to connect WebSocket"))
else this.b.aeX(1006,"error")},
$S:22}
B.ayd.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cs("data")
if(typeof x==="string")w.b=new B.Jf(A.bH(x))
else if(typeof x==="object"&&A.bZB(y.m.a(x),"ArrayBuffer"))w.b=new B.EX(A.QI(y.R.a(x),0,null))
else throw A.l(A.af("unexpected message type: "+J.aA(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.aye.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeX(d.code,d.reason)},
$S:22}
B.auM.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.u(x).i("cX<1>")).dd(new B.auJ(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.cX(x,A.u(x).i("cX<1>")).bm8(new B.auK(d),new B.auL(w,d))
w.f.dh(0)},
$S:z+10}
B.auJ.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jf
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,w)
break $label0$0}x=d instanceof B.EX
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,v)
break $label0$0}if(d instanceof B.Fm){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.az(0)}}},
$S:z+11}
B.auK.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ax(B.bTa())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abs(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abs(new Uint8Array(A.bD(u)))
break $label1$1}t=A.aV("Cannot send "+J.aA(d).j(0))
throw A.l(t)}}catch(r){if(!(A.ai(r) instanceof B.JJ))throw r}},
$S:14}
B.auL.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xN(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ai(q) instanceof B.JJ))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.auN.prototype={
$1(d){var x,w=d instanceof A.Vf?d:new B.afn(J.p(d)),v=this.a
v.f.hC(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iK(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:33};(function aliases(){var x=B.FW.prototype
x.aAn=x.az
x=B.a2m.prototype
x.aE8=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xl.prototype,"ganc","and",2)
w(v,"gaky","Ic",0)
w(v,"gakT","akU",1)
w(v,"gadX","PE",0)
w(v,"gadW","PD",0)
w(v,"gadU","PB",0)
w(v,"gadV","FM",0)
w(v,"gadY","PF",0)
w(v,"gajI","aZG",1)
x(v=B.a53.prototype,"gb2u","b2v",6)
w(v,"gb0V","a3T",1)
w(B.St.prototype,"ge_","m",0)
w(B.Sw.prototype,"gaYv","aYw",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.FW,B.aw2,B.IP,B.a5n,B.aWO,B.a53,B.a8M,B.aRG,B.Ql,B.Hc,B.aMP,B.Sq,B.Sr,B.aRX,B.adR,B.Y0,B.adQ,B.yY,B.u6,B.JK,B.afn,B.I6,B.bSx,B.abl,B.I7,B.I5,B.aRS,B.C1,B.Uu,B.Ss,B.Su])
v(B.U5,A.fz)
w(A.za,[B.aXW,B.bNk,B.b91,B.b90,B.b8P,B.b8N,B.b8Q,B.b8R,B.b8M,B.b8r,B.b8u,B.b8w,B.b8t,B.b8x,B.b8y,B.b8s,B.b8L,B.b8I,B.b8J,B.b8n,B.b8l,B.b8m,B.b8q,B.b8i,B.b8j,B.b8o,B.b8p,B.b8D,B.b8E,B.b8F,B.b8G,B.aWP,B.azg,B.aMR,B.aMS,B.aS2,B.aS4,B.aGk,B.aGj,B.auL])
w(A.px,[B.aXX,B.bNl,B.aw4,B.b8O,B.b8S,B.b8T,B.b8U,B.b8v,B.b8z,B.b8A,B.b8B,B.b8W,B.b8X,B.b8Y,B.b8Z,B.b8K,B.b8V,B.b8k,B.b8C,B.b8H,B.bNL,B.aWQ,B.aWR,B.aWS,B.azf,B.bOp,B.aN4,B.aN5,B.aN1,B.aN2,B.aN3,B.aMT,B.aRJ,B.aRK,B.aRL,B.aRM,B.aRN,B.aRO,B.aRP,B.aRQ,B.aRI,B.aRV,B.aRU,B.aRT,B.aRW,B.bOx,B.aS1,B.aRY,B.aRZ,B.aS_,B.aS0,B.bcc,B.ayb,B.ayc,B.ayd,B.aye,B.auM,B.auJ,B.auK,B.auN])
w(A.R,[B.vx,B.L3,B.Sv])
w(A.X,[B.Xl,B.a2m,B.Sw])
w(A.Nt,[B.b9_,B.bAD,B.aMQ,B.aRR,B.aS3])
w(A.S,[B.ahs,B.Wh,B.xV])
v(B.amh,B.a2m)
v(B.aRH,B.aRG)
v(B.on,B.Ql)
v(B.a9k,B.Hc)
v(B.Qk,B.aMP)
v(B.abk,B.Sq)
v(B.abm,B.Sr)
v(B.bSy,B.aRX)
v(B.St,A.ds)
w(B.adR,[B.a7s,B.auI])
w(B.u6,[B.Jf,B.EX,B.Fm])
v(B.JJ,B.JK)
v(B.arw,B.FW)
w(A.aj7,[B.wZ,B.Sp,B.wX,B.n9,B.abn,B.wY])
x(B.a2m,A.ex)})()
A.ar6(b.typeUniverse,JSON.parse('{"FW":{"ea":["1"]},"U5":{"fz":["1","2"],"fz.S":"1","fz.T":"2"},"L3":{"R":[],"m":[]},"vx":{"R":[],"m":[]},"Xl":{"X":["vx"]},"ahs":{"S":[],"m":[]},"Wh":{"S":[],"m":[]},"xV":{"S":[],"m":[]},"amh":{"X":["L3"]},"on":{"Ql":[]},"a9k":{"Hc":[]},"abk":{"Sq":[]},"abm":{"Sr":[]},"St":{"ds":["Su"],"aR":[]},"Sv":{"R":[],"m":[]},"Sw":{"X":["Sv"]},"Y0":{"ea":["1"]},"yY":{"bT9":[]},"Jf":{"u6":[]},"EX":{"u6":[]},"Fm":{"u6":[]},"JK":{"bB":[]},"JJ":{"bB":[]},"arw":{"ea":["@"]},"afn":{"bB":[]}}'))
A.c2K(b.typeUniverse,JSON.parse('{"FW":1,"Y0":1,"adR":1}'))
var y=(function rtii(){var x=A.as
return{b:x("yY"),L:x("bB"),_:x("at<@>"),x:x("at<~>"),T:x("B<aq<n,J>>"),t:x("B<aq<n,@>>"),Q:x("B<Hc>"),B:x("B<abl>"),O:x("B<I7>"),o:x("B<Uu>"),d:x("B<jf<@>>"),s:x("B<n>"),p:x("B<m>"),r:x("B<a1?>"),m:x("av"),M:x("Q3<a1?,a1?>"),l:x("F<av>"),F:x("F<aq<n,@>>"),J:x("F<Uu>"),j:x("F<@>"),I:x("F<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Ql"),G:x("Hc"),h:x("on"),R:x("q1"),a:x("bl"),K:x("a1"),W:x("I5"),Y:x("Sq"),e:x("Sr"),v:x("C1"),Z:x("adQ<a1?>"),N:x("n"),i:x("qE"),k:x("fO"),D:x("u6"),U:x("al<n>"),g:x("di<IP>"),n:x("di<~>"),V:x("b9<yY>"),u:x("b9<@>"),w:x("b9<~>"),bU:x("Xs<av>"),C:x("p6<av>"),cF:x("az<yY>"),c:x("az<@>"),d4:x("az<~>"),q:x("DW"),y:x("J"),z:x("@"),S:x("w"),A:x("av?"),cO:x("aq<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qj=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a_P=new B.a5n(C.bU)
D.a3g=new A.M(8,20,8,20)
D.a3B=new A.fd(1,C.bz,C.vm,null)
D.AU=new A.a7(57639,"MaterialIcons",null,!1)
D.a4W=new A.a7(58337,"MaterialIcons",null,!1)
D.a4X=new A.a7(58341,"MaterialIcons",null,!1)
D.a53=new A.a7(58721,"MaterialIcons",null,!0)
D.a57=new A.a7(58888,"MaterialIcons",null,!1)
D.a5b=new A.a7(59048,"MaterialIcons",null,!1)
D.a5c=new A.a7(59049,"MaterialIcons",null,!1)
D.a7B=new A.ak(C.n4,null,C.h,null,null)
D.a7A=new A.ak(C.n4,28,C.h,null,null)
D.a5h=new A.a7(61044,"MaterialIcons",null,!1)
D.a7O=new A.ak(D.a5h,null,C.h,null,null)
D.B4=new A.a7(58923,"MaterialIcons",null,!1)
D.a7R=new A.ak(D.B4,null,C.h,null,null)
D.a7Q=new A.ak(D.B4,20,C.h,null,null)
D.agR=A.a(x([1,2,4,8,16]),A.as("B<w>"))
D.DD=A.a(x([]),y.Q)
D.Jr=new A.fw("FlutterWebRTC.Method",C.bf,null)
D.avX=new B.n9(0,"RTCIceConnectionStateNew")
D.avY=new B.n9(1,"RTCIceConnectionStateChecking")
D.avZ=new B.n9(2,"RTCIceConnectionStateCompleted")
D.aw_=new B.n9(3,"RTCIceConnectionStateConnected")
D.aw0=new B.n9(4,"RTCIceConnectionStateCount")
D.NS=new B.n9(5,"RTCIceConnectionStateFailed")
D.aw1=new B.n9(6,"RTCIceConnectionStateDisconnected")
D.NT=new B.n9(7,"RTCIceConnectionStateClosed")
D.NU=new B.Sp(0,"RTCIceGatheringStateNew")
D.aw2=new B.Sp(1,"RTCIceGatheringStateGathering")
D.aw3=new B.Sp(2,"RTCIceGatheringStateComplete")
D.uz=new B.wX(0,"RTCPeerConnectionStateClosed")
D.NV=new B.wX(1,"RTCPeerConnectionStateFailed")
D.NW=new B.wX(2,"RTCPeerConnectionStateDisconnected")
D.NX=new B.wX(3,"RTCPeerConnectionStateNew")
D.NY=new B.wX(4,"RTCPeerConnectionStateConnecting")
D.NZ=new B.wX(5,"RTCPeerConnectionStateConnected")
D.O_=new B.wY(0,"veryLow")
D.uA=new B.wY(1,"low")
D.O0=new B.wY(2,"medium")
D.O1=new B.wY(3,"high")
D.aw4=new B.wZ(0,"RTCSignalingStateStable")
D.aw5=new B.wZ(1,"RTCSignalingStateHaveLocalOffer")
D.aw6=new B.wZ(2,"RTCSignalingStateHaveRemoteOffer")
D.aw7=new B.wZ(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aw8=new B.wZ(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O2=new B.wZ(5,"RTCSignalingStateClosed")
D.aw9=new B.Su(0,0,0)
D.uB=new B.abn(0,"RTCVideoViewObjectFitContain")
D.O3=new B.abn(1,"RTCVideoViewObjectFitCover")
D.vS=new A.A(!0,C.av,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aEd=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bU4=null
$.c1S=!1
$.c03=1
$.cv2=A.U(["very-low",D.O_,"low",D.uA,"medium",D.O0,"high",D.O1],y.N,A.as("wY"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyG","au5",()=>new B.aRH())
x($,"cwK","bV9",()=>C.c.q(A.an(A.an(A.an(A.bUP(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDC","ca1",()=>A.U([D.O_,"very-low",D.uA,"low",D.O0,"medium",D.O1,"high"],A.as("wY"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"WfETjxsmQ49+g3dI3FwKjsk4P2g=");