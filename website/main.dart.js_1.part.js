((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FX:function FX(){},U6:function U6(d){this.$ti=d},aXW:function aXW(d){this.a=d},aXX:function aXX(d,e){this.a=d
this.b=e},
c4X(d){var x
B.bMQ()
if(d.length===0)return
x=A.bJ(new B.bNu(d))
self.window.addEventListener("beforeunload",x)
$.bUd=new B.bNt(x)},
bMQ(){var x=$.bUd
if(x!=null)x.$0()
$.bUd=null},
bNu:function bNu(d){this.a=d},
bNt:function bNt(d){this.a=d},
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
bSQ(d){var x,w,v,u=J.V(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ms(t,y.N,y.z):C.aF
if(u.h(d,"cree_le")!=null)A.bP(J.p(u.h(d,"cree_le")))
return new B.IQ(s,x,w,v)},
ccE(d){var x,w,v,u,t,s,r=J.V(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a_P
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ms(s,u,t))}return new B.a5p(x)},
c5M(d){var x=J.V(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nF(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anx(w,v)},
cqV(d){var x,w,v=J.V(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anB(u,A.jo(w)?w:null,v)},
aw2:function aw2(d,e,f){this.a=d
this.c=e
this.w=f},
aw4:function aw4(){},
IQ:function IQ(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5p:function a5p(d){this.a=d},
atz(d){return B.crP(d)},
crP(d){var x=0,w=A.k(y.y),v
var $async$atz=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atz,w)},
bYy(d,e,f,g,h,i,j,k,l,m){return new B.vy(f,m,h,l,i,d,j,k,e,g,null)},
c2b(d,e,f,g,h,i,j,k,l,m,n){return new B.aht(e,g,f,d,n,k,j,i,h,l,m,null)},
c3Z(d,e){var x=null
return new A.N(C.mG,A.e(d.toUpperCase(),x,2,C.T,x,x,A.a_(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.D,x,x,!0,x,1.2,x,x,x,x,x,x),C.aa,x,x),x)},
vy:function vy(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xm:function Xm(d,e){var _=this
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
b92:function b92(d){this.a=d},
b91:function b91(){},
b8P:function b8P(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8O:function b8O(d){this.a=d},
b8R:function b8R(d){this.a=d},
b8S:function b8S(){},
b8T:function b8T(d){this.a=d},
b8N:function b8N(d,e){this.a=d
this.b=e},
b8U:function b8U(){},
b8V:function b8V(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8v:function b8v(d){this.a=d},
b8w:function b8w(d){this.a=d},
b8x:function b8x(d){this.a=d},
b8u:function b8u(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8z:function b8z(d){this.a=d},
b8A:function b8A(d){this.a=d},
b8t:function b8t(d,e){this.a=d
this.b=e},
b8B:function b8B(){},
b8C:function b8C(d){this.a=d},
b8X:function b8X(d){this.a=d},
b8Y:function b8Y(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b9_:function b9_(d){this.a=d},
b8M:function b8M(d){this.a=d},
b8J:function b8J(d,e){this.a=d
this.b=e},
b8K:function b8K(d){this.a=d},
b8L:function b8L(d){this.a=d},
b8W:function b8W(){},
b8o:function b8o(d,e){this.a=d
this.b=e},
b8m:function b8m(d,e){this.a=d
this.b=e},
b8n:function b8n(d,e){this.a=d
this.b=e},
b8r:function b8r(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8j:function b8j(d){this.a=d},
b8k:function b8k(d,e){this.a=d
this.b=e},
b8p:function b8p(){},
b8q:function b8q(){},
b8E:function b8E(d){this.a=d},
b8F:function b8F(d){this.a=d},
b8G:function b8G(d){this.a=d},
b8H:function b8H(d){this.a=d},
b8D:function b8D(d){this.a=d},
b8I:function b8I(d){this.a=d},
b90:function b90(d){this.a=d},
aht:function aht(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wi:function Wi(d,e){this.c=d
this.a=e},
xW:function xW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
L4:function L4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ami:function ami(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAI:function bAI(d,e){this.a=d
this.b=e},
a2o:function a2o(){},
cuE(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c55(d){var x=new B.bNU(),w=J.V(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNU:function bNU(){},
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
a55:function a55(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azf:function azf(d){this.a=d},
azg:function azg(d){this.a=d},
c5l(d){var x=y.U,w=A.H(new A.aj(A.a(d.split(" "),y.s),new B.bOy(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bOy:function bOy(){},
a8O:function a8O(){this.a=null},
aRH:function aRH(){},
on:function on(d,e){this.e=d
this.b=e},
aN4:function aN4(d){this.a=d},
aN5:function aN5(d){this.a=d},
bS6(d){var x=new B.a9m(d)
x.aFz(d)
return x},
a9m:function a9m(d){this.d=d
this.c=null},
aN1:function aN1(d){this.a=d},
aN2:function aN2(d){this.a=d},
aN3:function aN3(d){this.a=d},
Ql:function Ql(){},
aMR:function aMR(){},
aMS:function aMS(){},
aMT:function aMT(d){this.a=d},
aMQ:function aMQ(d){this.a=d},
chW(d,e){var x=y.N
x=new B.abl(d,e,A.C(x,y.E),A.C(x,y.z))
x.aFJ(d,e)
return x},
abl:function abl(d,e,f,g){var _=this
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
chZ(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>"))
x=J.du(x,new B.aRV(),y.W)
return A.H(x,!0,x.$ti.i("aD.E"))},
chY(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRU(w))
return w},
chX(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRT(w))
return w},
aRV:function aRV(){},
aRU:function aRU(d){this.a=d},
aRT:function aRT(d){this.a=d},
abn:function abn(d){this.a=d},
aRW:function aRW(){},
bSH:function bSH(d){this.a=d},
ct5(){return C.b.lO(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOG())!==-1},
bOG:function bOG(){},
c0b(){var x=A.a([],y.d),w=$.c0c
$.c0c=w+1
return new B.Su(w,x,D.awb,$.ad())},
Su:function Su(d,e,f,g){var _=this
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
bSI(d,e,f){return new B.Sw(d,f,e,null)},
Sw:function Sw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Sx:function Sx(){this.c=this.a=null},
aS2:function aS2(){},
aS4:function aS4(d){this.a=d},
aS3:function aS3(d){this.a=d},
bZb(d,e,f,g){var x,w={}
w.a=d
x=new B.a7u(g.i("a7u<0>"))
x.aFh(e,f,w,g)
return x},
a7u:function a7u(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGk:function aGk(d,e){this.a=d
this.b=e},
aGj:function aGj(d){this.a=d},
Y1:function Y1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bch:function bch(){},
adR:function adR(d){this.b=this.a=$
this.$ti=d},
adS:function adS(){},
bQQ(d,e){return B.cbI(d,e)},
cbI(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bQQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.XF("ws")&&!d.XF("wss"))throw A.l(A.fu(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yZ(r,A.iu(null,null,null,!1,y.D))
u=new A.az($.aE,y.cF)
p=new A.b9(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hC(new B.JL("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p7(r,"open",!1,y.C).gT(0).bh(0,new B.ayb(p,q),y.H)
t=y.C
s=y.H
new A.p7(r,"error",!1,t).gT(0).bh(0,new B.ayc(p,q),s)
A.hp(r,"message",new B.ayd(q),!1,y.m)
new A.p7(r,"close",!1,t).gT(0).bh(0,new B.aye(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bQQ,w)},
yZ:function yZ(d,e){this.a=d
this.b=e},
ayb:function ayb(d,e){this.a=d
this.b=e},
ayc:function ayc(d,e){this.a=d
this.b=e},
ayd:function ayd(d){this.a=d},
aye:function aye(d,e){this.a=d
this.b=e},
bTj(){return new B.JK("Connection Closed")},
u7:function u7(){},
Jg:function Jg(d){this.a=d},
EY:function EY(d){this.a=d},
Fn:function Fn(d,e){this.a=d
this.b=e},
JL:function JL(d){this.a=d},
JK:function JK(d){this.a=d},
cb6(d){var x=null,w=$.aE,v=new B.adR(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.bZb(new A.cX(s,A.u(s).i("cX<1>")),new A.Ly(t),!0,u)
v.b=B.bZb(new A.cX(t,A.u(t).i("cX<1>")),new A.Ly(s),!1,u)
v=new B.auI(new A.b9(new A.az(w,y.d4),y.w),v)
v.aF1(d)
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
afo:function afo(d){this.a=d},
csH(d){switch(d){case"new":return D.avZ
case"checking":return D.aw_
case"connected":return D.aw1
case"completed":return D.aw0
case"failed":return D.NT
case"disconnected":return D.aw3
case"closed":return D.NU
case"count":return D.aw2}return D.NU},
csI(d){switch(d){case"new":return D.NV
case"gathering":return D.aw4
case"complete":return D.aw5}return D.NV},
cuT(d){switch(d){case"stable":return D.aw6
case"have-local-offer":return D.aw7
case"have-local-pranswer":return D.aw9
case"have-remote-offer":return D.aw8
case"have-remote-pranswer":return D.awa
case"closed":return D.O3}return D.O3},
cus(d){switch(d){case"new":return D.NY
case"connecting":return D.NZ
case"connected":return D.O_
case"closed":return D.uz
case"disconnected":return D.NX
case"failed":return D.NW}return D.uz},
c69(d){if(d==null)return null
return $.cvg.h(0,d)},
x_:function x_(d,e){this.a=d
this.b=e},
Sq:function Sq(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
nc:function nc(d,e){this.a=d
this.b=e},
abo:function abo(d,e){this.a=d
this.b=e},
wZ:function wZ(d,e){this.a=d
this.b=e},
aRG:function aRG(){},
Qm:function Qm(){},
Hd:function Hd(){},
aMP:function aMP(){},
I7:function I7(d,e,f){this.a=d
this.b=e
this.c=f},
Sr:function Sr(){},
bSG:function bSG(){},
abm:function abm(){},
I8:function I8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I6:function I6(){},
aRS:function aRS(d){this.d=d},
Ss:function Ss(){},
aRX:function aRX(){},
C2:function C2(d,e){this.a=d
this.b=e},
Uv:function Uv(d,e){this.b=d
this.d=e},
St:function St(d,e){this.b=d
this.c=e},
Sv:function Sv(d,e,f){this.a=d
this.b=e
this.c=f},
bUw(){var x=0,w=A.k(y.H),v
var $async$bUw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bUw,w)},
bRK(d){var x=0,w=A.k(y.y)
var $async$bRK=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bRK,w)},
a9F(d){var x=0,w=A.k(y.H),v
var $async$a9F=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1n("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$a9F)
case 2:return A.i(null,w)}})
return A.j($async$a9F,w)},
aOS(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aOS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ms(y.f.a(A.El(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Uk(0,u),$async$aOS)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aOS,w)},
b1n(d,e,f,g){return B.cln(d,e,f,g,f.i("0?"))},
cln(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1n=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1m(),$async$b1n)
case 3:v=D.Js.cb(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1n,w)},
b1m(){var x=0,w=A.k(y.H),v,u
var $async$b1m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c20?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Js.cb("initialize",A.T(["options",A.C(v,u)],v,u),!1,y.H),$async$b1m)
case 4:$.c20=!0
case 3:return A.i(null,w)}})
return A.j($async$b1m,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FX.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$ieb:1}
B.U6.prototype={
kq(d){var x=A.ct("subscription"),w=A.iu(new B.aXW(x),null,null,!0,this.$ti.y[1])
x.b=d.hX(new B.aXX(this,w),w.gpM(w),w.grj())
return new A.cX(w,A.u(w).i("cX<1>"))}}
B.aw2.prototype={}
B.IQ.prototype={}
B.a5p.prototype={}
B.vy.prototype={
P(){return new B.Xm(A.b4(y.N),C.R)}}
B.Xm.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWO(B.c0b(),B.c0b())
o.d!==$&&A.aQ()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a55(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aQ()
o.e=v
x.ch=new B.b92(o)
o.fx=!0
u=new B.a8O()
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
t.bgj(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.T1()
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
if(!(w.r&&w.a===x.r&&!x.y)){B.bMQ()
w=x.d
w===$&&A.d()
w.h4()
w=x.e
w===$&&A.d()
w.KO()}x.a5()},
T1(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$T1=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aL()
s.w=o.gyK()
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
s.CW=new A.aS(o,0,!1).eJ(n)}B.c4X(s.r)
u=4
s.a.toString
o=$.aL()
x=7
return A.c(o.c3("/messagerie/appels/"+s.r+"/signaux"),$async$T1)
case 7:r=e
for(o=J.ab(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSQ(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lD(A.b("Appel termin\xe9"))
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
n.f=new B.b8P(s)
n.r=new B.b8Q(s)
n.w=new B.b8R(s)
s.z=!0
if(o)s.p(new B.b8S())
s.db=A.ji(C.cv,new B.b8T(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.c9(n,A.u(n).i("c9<1>")).de(s.gank())
o=o.w
s.dy=new A.c9(o,A.u(o).i("c9<1>")).de(new B.b8U())
s.cx=A.ji(C.eK,new B.b8V(s))
s.wI()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$T1,w)},
aMv(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d5(C.dM,new B.b8s(this))},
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
return A.c(i.D2(j.c),$async$qS)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.js()
i.bg3(j)
B.c4X(s.r)
if(s.a.f)i.VF()
q=B.aw3(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lD(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aL()
s.w=j.gyK()
f="ice"
s.a.toString
j=$.aL()
p=j.Wv()
o=s.Hx()
x=12
return A.c(p,$async$qS)
case 12:n=a0
m=B.ccE(n)
x=15
return A.c(o,$async$qS)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8v(s))
x=16
return A.c(A.iL(C.k7,null,y.z),$async$qS)
case 16:if(s.c==null){x=1
break}s.lD(null)
x=1
break
case 14:s.aMv()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vz(A.T(["iceServers",m.a],y.N,y.z),h),$async$qS)
case 17:j.f=new B.b8w(s)
j.r=new B.b8x(s)
j.w=new B.b8y(s)
if(s.c==null){x=1
break}s.p(new B.b8z(s))
i.bmO()
s.db=A.ji(C.cv,new B.b8A(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.c9(i,A.u(i).i("c9<1>")).de(s.gank())
i=j.w
s.dy=new A.c9(i,A.u(i).i("c9<1>")).de(new B.b8B())
s.a.toString
i=$.aL()
l=i.b
if(l!=null&&J.aB(l)!==0){s.a.toString
$.aL()
j.V9(C.c.td("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.ji(C.eK,new B.b8C(s))
s.wI()
u=2
x=6
break
case 4:u=3
e=t
k=A.ak(e)
if(s.c==null){x=1
break}A.pk().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayi(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aX7(f)
j.C(y.q).f.N(A.Z(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lD(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qS,w)},
aX7(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hx(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Hx=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1_(),$async$Hx)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.DS(s.a.d==="video"||s.at),$async$Hx)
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
return A.j($async$Hx,w)},
a1_(){var x=0,w=A.k(y.y),v,u=this
var $async$a1_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atz(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1_,w)},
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
s.anl(B.bSQ(q))}u=2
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
anl(d){var x,w,v,u,t=this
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
v=B.c5M(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Uj(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8X(t),y.a).hh(new B.b8Y(t))
break
case"candidat_ice":u=B.cqV(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.Uc(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.Cw().bh(0,new B.b8Z(t),y.a).hh(new B.b9_(t))
break
case"refuse":t.lD(A.b("Appel refus\xe9"))
break
case"annule":t.lD(A.b("Appel annul\xe9"))
break
case"termine":t.lD(A.b("Appel termin\xe9"))
break}},
In(d){return this.b3t(d)},
b3t(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$In=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5M(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.rk(),$async$In)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8M(s))
$.js().atc("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.Cx(A.T(["sdp",o.a,"type",o.b],y.N,y.z)),$async$In)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sx()
s.a22("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lD(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$In,w)},
Sx(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Sx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.dZ()
u.p(new B.b8J(u,!1))
t=$.js()
t.boY()
s=u.Q
t.a91(u.as,s)
B.bUw()
case 1:return A.i(v,w)}})
return A.j($async$Sx,w)},
wC(d,e,f){return this.aO5(d,e,f)},
a22(d,e){return this.wC(d,e,!0)},
aO5(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wC=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aL()
x=6
return A.c(s.arf(t.r,e,d),$async$wC)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lD(A.b("L\u2019appel n\u2019a pas pu aboutir."))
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
return A.c(q.Lc(r,"termine"),$async$Ic)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMQ()
$.js().Ny()
r=s.c
if(r!=null)A.Y(r,!1).bV()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ic,w)},
al0(){var x=this
if(!x.x||x.y)return
$.js().bqq()
x.p(new B.b8K(x))
$.aP.aQ$.push(new B.b8L(x))},
lD(d){var x,w,v=this,u=null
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
w.Lc(x,"termine").hh(new B.b8W())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.Z(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMQ()
$.js().Ny()
x=v.c
if(x!=null)A.Y(x,!1).bV()},
PG(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PG=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a03(u),$async$PG)
case 2:if(v.c!=null)v.p(new B.b8o(v,u))
$.js().a91(v.as,u)
return A.i(null,w)}})
return A.j($async$PG,w)},
PF(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Pz(!v.as),$async$PF)
case 2:u=$.js()
t=v.Q
u.a91(v.as,t)
return A.i(null,w)}})
return A.j($async$PF,w)},
Pz(d){return this.aHg(d)},
aHg(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Pz=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.F0(d),$async$Pz)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.pk().$1("Appel : haut-parleur impossible : "+A.ayi(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8m(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Pz,w)},
PD(){var x=0,w=A.k(y.H),v=this,u,t
var $async$PD=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a0_(u),$async$PD)
case 2:if(v.c!=null)v.p(new B.b8n(v,u))
$.js().bmZ(u)
return A.i(null,w)}})
return A.j($async$PD,w)},
FM(){var x=0,w=A.k(y.H),v=this,u
var $async$FM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Uq(),$async$FM)
case 2:return A.i(null,w)}})
return A.j($async$FM,w)},
amC(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.js()
if(w.x){u=A.b(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bM(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bM(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PH(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.Z(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Jp(),$async$PH)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.Z(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8r(u))
$.js().atc("video")
u.a22("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PH,w)},
Fv(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Fv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.P3(),$async$Fv)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.b("Statistiques indisponibles pour cet appel."):B.c55(s)
t=u.c
t.toString
x=4
return A.c(A.ci(null,null,!0,null,new B.b8l(r),t,null,!0,y.H),$async$Fv)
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
return A.c(t.C_(),$async$FP)
case 5:if(u.c!=null)u.p(new B.b8p())
x=1
break
case 4:x=6
return A.c(t.yQ(),$async$FP)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.Z(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8q())
case 1:return A.i(v,w)}})
return A.j($async$FP,w)},
aZO(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7Q,u,new B.b8E(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e3,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.ba(x?D.a57:D.a53,C.h,u,u)
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8F(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e3,u,u,u),u,u))}if(v.x){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7N,u,new B.b8G(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e3,u,u,u),u,u))
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7A,u,new B.b8H(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e3,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e5(D.qj,new B.b8I(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e8(p,B.bSI(o.e,!1,D.O4),C.q,!1,p,q.gae_(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aK)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.K(A.a([new B.L4(x,v,u,56,p),C.S,B.c3Z(x,22),C.r,A.e(q.amC(),p,p,p,p,p,D.vS,p,p,p)],y.p),C.m,C.f,C.E),p,p)}o=A.a([A.aaM(0,x),A.fL(p,A.nU(A.P(12),B.bSI(o.d,!0,D.O4),C.aP),160,p,p,16,16,110),A.fL(p,new A.au(36,36,A.aY(!1,D.a7P,C.k,p,C.n,p,p,p,p,q.gae_(),p,A.cK(C.a_M,p,p,p,p,C.N,C.cK,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fL(p,new B.Wi(q.gal_(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fL(24,B.c2b(q.ay,!0,v,x,q.gae2(),q.gadZ(),q.gae0(),q.gae1(),q.gajO(),q.gakF(),!0),p,p,0,0,p,p))
o=A.ey(C.bt,o,C.i,C.bj,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fL(p,A.th(B.bSI(o.e,!1,D.uB),0),1,p,0,p,0,1))
if(q.x)v.push(A.fL(p,new B.Wi(q.gal_(),p),p,p,16,p,16,p))
o=B.c3Z(q.a.e,24)
u=A.e(q.amC(),p,p,p,p,p,D.vS,C.aa,p,p)
t=q.a
s=t.e
t=t.r
t=A.ag(A.bC(new B.L4(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.K(A.a([C.S,o,C.r,new A.N(C.mG,u,p),t,B.c2b(q.ay,!1,r,s,q.gae2(),q.gadZ(),q.gae0(),q.gae1(),q.gajO(),q.gakF(),q.x),C.S],x),C.m,C.f,C.l))
v=A.ey(C.bt,v,C.i,C.bj,p)
o=v}return A.aQW(w,A.dL(p,C.j,A.eX(!0,o,C.N,!0),p,p,p),new B.b90(q),y.K)}}
B.aht.prototype={
t(d){var x,w,v=this,u=null,t=A.P(28),s=A.ag(new B.xW(C.rA,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a5b:D.a5c,q=A.b("Appel vid\xe9o")
r=A.ag(new B.xW(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a4X:D.a4W
w=y.p
q=A.a9(A.a([s,r,A.ag(new B.xW(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.l,u)
x=A.b("Plus")
return A.a0(u,A.K(A.a([q,C.S,A.a9(A.a([A.ag(new B.xW(C.B0,!1,x,v.r?v.Q:u,u,u),1),A.ag(new B.xW(D.AV,!1,A.b("Terminer"),v.as,C.eG,u),1),D.a3B],w),C.m,C.f,C.l,u)],w),C.m,C.f,C.E),C.k,u,u,new A.aa(D.qj,u,u,t,u,u,C.w),u,u,u,C.A9,D.a3g,u,u,u)}}
B.Wi.prototype={
t(d){var x=null
return A.K(A.a([new A.au(48,48,A.aY(!1,D.a7z,C.k,x,C.n,x,x,x,x,this.c,x,A.cK(C.md,x,x,x,x,C.N,C.cK,x)),x),C.a5,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Q2,x,x,x)],y.p),C.m,C.f,C.E)}}
B.xW.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.md
if(!r)x=C.h
else x=u.d?C.j:C.h
r=u.f
w=r==null?0.4:1
v=A.cK(s,t,t,t,t,C.N,C.cK,t)
return A.th(A.K(A.a([new A.au(72,72,A.aY(!1,A.ba(u.c,x,t,30),C.k,t,C.n,t,t,t,t,r,t,v),t),C.r,A.e(u.e,t,t,t,t,t,D.aEg,C.aa,t,t)],y.p),C.m,C.f,C.E),w)}}
B.L4.prototype={
P(){return new B.ami(null,null)}}
B.ami.prototype={
U(){var x,w=this
w.Z()
x=A.cc(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Nh(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aT(d){var x,w
this.b4(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cx(0,0,x?1100:2400,0)
w.Nh(0,!0)}},
m(){var x=this.d
x===$&&A.d()
x.m()
this.aEg()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.mC(v,x,v,t):A.mC(C.u,v,A.e(B.c5l(u.c),v,v,v,v,v,A.a_(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.D,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hP(q,new B.bAI(w,s),u),v)}}
B.a2o.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bH(){this.cB()
this.ct()
this.eB()}}
B.aWO.prototype={
DS(d){return this.boF(d)},
boF(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$DS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jd(0),$async$DS)
case 3:$.au5()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.T(["facingMode","user","width",A.T(["ideal",640],s,q),"height",A.T(["ideal",480],s,q),"frameRate",A.T(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Ql().zo(0,A.T(["audio",r,"video",q],s,y.z)),$async$DS)
case 4:p=f
u.b=p
t.szA(0,p)
case 1:return A.i(v,w)}})
return A.j($async$DS,w)},
vz(d,e){return this.bps(d,e)},
bps(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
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
return A.c($.au5().a6V(d,A.C(y.N,y.z)),$async$vz)
case 6:t=v.a=g
s=u.EP(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.U9(0,p,u),$async$vz)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.B5(),$async$vz)
case 11:t.e=new B.aWQ(v)
t.Q=new B.aWR(v)
t.d=new B.aWS(v)
return A.i(null,w)}})
return A.j($async$vz,w)},
aMm(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szA(0,d)
u.FG()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szA(0,d)
v=u.r
if(v!=null)v.$0()}}},
FG(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FG=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Oc(0)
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
r=A.ak(l)
A.pk().$1("Appel : volume distant impossible : "+A.ayi(A.t(r)))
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
B5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$B5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.chZ(o)
m=B.chY(o)
B.chX(o)
r=new B.aRS(m)
q=r.d
if(q==null||J.aB(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.F4(r),$async$B5)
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
return A.j($async$B5,w)},
Cw(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vk(0),$async$Cw)
case 3:t=e
x=4
return A.c(s.F2(0,t),$async$Cw)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cw,w)},
Cx(d){return this.bfr(d)},
bfr(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cx=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.F5(0,new B.C2(d.h(0,"sdp"),d.h(0,"type"))),$async$Cx)
case 3:x=4
return A.c(s.Vh(0),$async$Cx)
case 4:t=f
x=5
return A.c(s.F2(0,t),$async$Cx)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cx,w)},
Uj(d){return this.bbf(d)},
bbf(d){var x=0,w=A.k(y.H),v=this,u
var $async$Uj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.af("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.F5(0,new B.C2(d.h(0,"sdp"),d.h(0,"type"))),$async$Uj)
case 2:return A.i(null,w)}})
return A.j($async$Uj,w)},
Uc(d){return this.baX(d)},
baX(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Uc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.U4(new B.I7(A.aw(d.h(0,"candidate")),A.aw(d.h(0,"sdpMid")),A.eA(d.h(0,"sdpMLineIndex")))),$async$Uc)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uc,w)},
a03(d){return this.ayC(d)},
ayC(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a03=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Oc(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skZ(0,t)
return A.i(null,w)}})
return A.j($async$a03,w)},
F0(d){return this.ayr(d)},
ayr(d){var x=0,w=A.k(y.H),v=this
var $async$F0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9F(d),$async$F0)
case 2:v.CW=d
x=3
return A.c(v.FG(),$async$F0)
case 3:return A.i(null,w)}})
return A.j($async$F0,w)},
a0_(d){return this.ayj(d)},
ayj(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a0_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skZ(0,d)
return A.i(null,w)}})
return A.j($async$a0_,w)},
Uq(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Uq=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.DE
if(s.length===0){x=1
break}x=3
return A.c(B.bRK(C.b.gT(s)),$async$Uq)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uq,w)},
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
return A.c(new B.Ql().zo(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rk)
case 7:r=a2
q=J.bWz(r)
if(J.aB(q)===0){v=!1
x=1
break}p=J.iE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cM(m,y.H),$async$rk)
case 8:s.d.szA(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.caj(e,p,m),$async$rk)
case 9:o=a2
s.as=o
x=10
return A.c(s.B5(),$async$rk)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bWy(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3q(n)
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
Jp(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jp=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rk(),$async$Jp)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Cw(),$async$Jp)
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
return A.j($async$Jp,w)},
yQ(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yQ=A.f(function(a2,a3){if(a2===1){t=a3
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
return A.c(new B.Ql().EE(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$yQ)
case 7:q=a3
p=J.bWz(q)
if(J.aB(p)===0){v=!1
x=1
break}o=J.iE(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.DE:k
s.ax=J.aB(n)!==0?J.iE(n):null
x=8
return A.c(r.Zt(o),$async$yQ)
case 8:s.at=q
s.ay=!0
s.d.szA(0,q)
x=9
return A.c(s.B5(),$async$yQ)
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
l=l==null?null:J.bWy(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3q(m)
if(!g.b(e)){d=new A.az($.aE,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$yQ)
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
return A.j($async$yQ,w)},
C_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$C_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zt(q),$async$C_)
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
i=J.a3q(p)
if(!k.b(i)){h=new A.az($.aE,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$C_)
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
s.d.szA(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$C_,w)},
P3(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$P3=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aF
x=1
break}u=4
x=7
return A.c(J.caG(o),$async$P3)
case 7:r=e
q=B.cuE(r,s.Q)
s.Q=q
A.pk().$1("Appel : statistiques : "+B.c55(q))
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
return A.j($async$P3,w)},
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
k=J.a3q(r)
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
return A.c(B.a9F(!1),$async$h4)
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
return A.c(y.x.b(p)?p:A.cM(p,y.H),$async$h4)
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
k=J.a3q(q)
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
B.a55.prototype={
gbdz(){return this.b!=null&&!this.e},
V9(d,e){return this.bdA(d,e)},
bdA(d,e){var x=0,w=A.k(y.H),v=this
var $async$V9=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.FF(),$async$V9)
case 2:return A.i(null,w)}})
return A.j($async$V9,w)},
FF(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FF=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aB(r)===0){x=1
break}u=4
q=B.cb6(B.bQQ(A.cd(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$FF)
case 7:s.f=0
p=s.y
if(p!=null&&J.aB(p)!==0)try{o=y.N
q.gk7().a.E(0,C.a8.fb(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.cX(o,A.u(o).i("cX<1>")).bD(s.gb2C(),!0,s.gb12(),new B.azf(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3Y()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FF,w)},
b2D(d){var x,w,v,u
try{x=C.a8.dc(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSQ(w))}catch(u){}},
a3Y(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.agS[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d5(A.cx(0,0,0,x),new B.azg(w))},
KO(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$KO=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cM(s,y.H),$async$KO)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk7().az(0)
x=7
return A.c(y._.b(s)?s:A.cM(s,y.z),$async$KO)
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
return A.j($async$KO,w)}}
B.a8O.prototype={
rY(d){return this.blY(d)},
blY(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$rY=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3Y():r).aR(0),$async$rY)
case 6:r=t.a
r.toString
x=7
return A.c(r.vZ(A.v1(A.cd("asset:///"+d,0,null),null,null),null,!0),$async$rY)
case 7:x=8
return A.c(t.a.j0(C.J8),$async$rY)
case 8:x=9
return A.c(t.a.im(1),$async$rY)
case 9:x=10
return A.c(t.a.e6(0),$async$rY)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ak(p)
A.pk().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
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
return A.c(y.x.b(s)?s:A.cM(s,y.H),$async$dZ)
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
return A.c(y.x.b(s)?s:A.cM(s,y.H),$async$h4)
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
a6V(d,e){return this.bf5(d,e)},
bf5(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a6V=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.C(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.p(s)
v=B.chW(C.eB.gpR().c5(new A.f1(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6V,w)}}
B.on.prototype={
Oc(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN4(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
J.fs(w,new B.aN5(x))
return x},
EP(d){var x=A.H(this.Oc(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a9m.prototype={
aFz(d){var x=this,w=x.d
w.addEventListener("ended",A.bJ(new B.aN1(x)))
w.addEventListener("mute",A.bJ(new B.aN2(x)))
w.addEventListener("unmute",A.bJ(new B.aN3(x)))},
skZ(d,e){this.d.enabled=e},
Uk(d,e){return this.bbi(0,e)},
bbi(d,e){var x=0,w=A.k(y.H),v=this
var $async$Uk=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dh(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Uk)
case 2:return A.i(null,w)}})
return A.j($async$Uk,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Ql.prototype={
zo(d,e){return this.axu(0,e)},
axu(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zo=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.ct5())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ft(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMR())
e.ce(0,"audio",new B.aMS())}catch(a0){A.pj("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h5(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.C(y.N,y.z)
J.fs(s,new B.aMT(r))
J.ft(e.h(0,"audio"),"optional")
J.nJ(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.be(a0)
A.pj("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dh(o.getUserMedia(h.a(n)),h),$async$zo)
case 10:m=a2
v=new B.on(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zo)
case 11:l=a2
v=new B.on(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
i=J.p(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zo,w)},
EE(d){return this.awT(d)},
awT(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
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
m=A.bF(A.T(["mediaSource","screen"],m,m))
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
o=A.ak(j)
n=J.p(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EE,w)}}
B.abl.prototype={
aFJ(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bJ(new B.aRJ(x)))
w.addEventListener("icecandidate",A.bJ(new B.aRK(x)))
w.addEventListener("iceconnectionstatechange",A.bJ(new B.aRL(x)))
w.onicegatheringstatechange=A.bJ(new B.aRM(x))
w.addEventListener("signalingstatechange",A.bJ(new B.aRN(x)))
if(!$.bVi())w.addEventListener("connectionstatechange",A.bJ(new B.aRO(x)))
w.addEventListener("negotiationneeded",A.bJ(new B.aRP(x)))
w.addEventListener("track",A.bJ(new B.aRQ(x)))},
Vk(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createOffer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Vk)
case 3:t=f
v=new B.C2(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vk,w)},
Vh(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createAnswer(y.m.a(A.bF(A.C(y.N,y.z)))),y.A),$async$Vh)
case 3:t=f
v=new B.C2(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vh,w)},
F2(d,e){return this.ayw(0,e)},
ayw(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$F2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$F2)
case 2:return A.i(null,w)}})
return A.j($async$F2,w)},
F5(d,e){return this.ayN(0,e)},
ayN(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$F5=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$F5)
case 2:return A.i(null,w)}})
return A.j($async$F5,w)},
U4(d){return this.bav(d)},
bav(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$U4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$U4)
case 2:return A.i(null,w)}})
return A.j($async$U4,w)},
Op(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Op=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dh(r.getStats(),y.m),$async$Op)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2M(new B.aRR(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Op,w)},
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
U9(d,e,f){return this.baS(0,e,f)},
baS(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$U9=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abn(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$U9,w)}}
B.abn.prototype={
Zt(d){return this.bqU(d)},
bqU(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zt=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zt,w)},
F4(d){return this.ayE(d)},
ayE(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$F4=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a5(o).i("ai<1,aq<n,@>>")
n=A.bF(A.H(new A.ai(o,new B.aRW(),n),!0,n.i("aD.E")))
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
p=A.ak(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$F4,w)}}
B.bSH.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Su.prototype={
satp(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Df()
if(x!=null)x.style.objectFit=e},
ant(){var x=this,w=x.Df(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqn(u,x.z!=null,0,t))},
szA(d,e){var x,w,v,u,t=this
if(e==null){x=t.Df()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.Oc(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a5(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aO0()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Df()
if(u!=null){u.srcObject=t.x
x=t.Df()
x.toString
t.adI(x)}t.sl(0,t.a.be4(t.z!=null))},
aO0(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Df(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].X(0)
q=u.Df()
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
while(true)switch(x){case 0:$.M9()
$.r8().vD("RTCVideoRenderer-"+v.Q,new B.aS1(v),!0)
return A.i(null,w)}})
return A.j($async$jd,w)},
adI(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Sw.prototype={
P(){return new B.Sx()}}
B.Sx.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYD())
x=v.a
w=x.c
w.as=x.e
w.satp(0,x.d===D.uB?"contain":"cover")},
aYE(){if(this.c!=null)this.p(new B.aS2())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b4(d)
A.d5(A.cx(0,0,10,0),new B.aS4(this))
x=this.a
w=x.c
w.satp(0,x.d===D.uB?"contain":"cover")},
t(d){return new A.mV(new B.aS3(this),null)}}
B.a7u.prototype={
aFh(d,e,f,g){var x=this,w=$.aE
x.a!==$&&A.aQ()
x.a=new B.Y1(d,x,new A.b9(new A.az(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.U6(g.i("@<0>").aS(g).i("U6<1,2>")).kq(f.a)
w=A.iu(null,new B.aGk(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
ajE(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.Y1.prototype={
E(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.l(A.af("Cannot add event after closing."))
if(this.d)return
this.aQA(d,e)},
iK(d){return this.dR(d,null)},
aQA(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jD(d,e)
x.ajF()
x.b.ajE()
x.a.a.az(0).hh(new B.bch())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajE()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajF(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.di(0)
return},
$ieb:1}
B.adR.prototype={}
B.adS.prototype={}
B.yZ.prototype={
af1(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fn(d,e))
x.az(0)},
abx(d){var x
if((this.b.b&4)!==0)throw A.l(B.bTj())
x=A.bF(d)
x.toString
this.a.send(x)},
xN(d,e,f){return this.bdd(0,e,f)},
bdd(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xN=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bTj())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xN,w)},
$ibTi:1}
B.u7.prototype={}
B.Jg.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Jg&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EY.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EY&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fU(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fn.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fn&&e.a===this.a&&e.b===this.b},
gD(d){return A.fU([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JL.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.JK.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auI.prototype={
gk7(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aH()
v=w.w=new B.arw(w,x)}return v},
aF1(d){d.ii(0,new B.auM(this),new B.auN(this),y.a)}}
B.arw.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAv(0)}}
B.afo.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.x_.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sq.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wY.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nc.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abo.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wZ.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRG.prototype={}
B.Qm.prototype={}
B.Hd.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMP.prototype={}
B.I7.prototype={}
B.Sr.prototype={}
B.bSG.prototype={}
B.abm.prototype={}
B.I8.prototype={}
B.I6.prototype={}
B.aRS.prototype={}
B.Ss.prototype={}
B.aRX.prototype={}
B.C2.prototype={}
B.Uv.prototype={}
B.St.prototype={}
B.Sv.prototype={
aqn(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Sv(x,w,v)},
be4(d){return this.aqn(null,d,null,null)},
j(d){var x=this
return A.a3(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["at<~>()","~()","~(IQ)","bl(I7)","bl(St)","bl(nc)","~(@)","on(@)","I6(av)","aq<n,@>(I8)","bl(bTi)","~(u7)"])
B.aXW.prototype={
$0(){return J.cam(this.a.bd())},
$S:1}
B.aXX.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.be(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNu.prototype={
$1(d){var x,w,v,u=$.aL().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fb(A.T(["type","termine","contenu",A.C(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bNt.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aw4.prototype={
$1(d){if(d==null)return null
return A.bP(J.p(d))},
$S:132}
B.b92.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b91())},
$S:0}
B.b91.prototype={
$0(){},
$S:0}
B.b8P.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:139}
B.b8Q.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8O(x))},
$S:0}
B.b8O.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8R.prototype={
$0(){this.a.lD(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8S.prototype={
$0(){},
$S:0}
B.b8T.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8N(x,w))},
$S:37}
B.b8N.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8U.prototype={
$1(d){},
$S:217}
B.b8V.prototype={
$1(d){this.a.wI()},
$S:37}
B.b8s.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wC("annule",C.aF,!1)
x.lD(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b8v.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8w.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:139}
B.b8x.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8u(x))},
$S:0}
B.b8u.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8y.prototype={
$0(){this.a.lD(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8z.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8A.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8t(x,w))},
$S:37}
B.b8t.prototype={
$0(){return this.a.CW=new A.aS(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8B.prototype={
$1(d){},
$S:217}
B.b8C.prototype={
$1(d){this.a.wI()},
$S:37}
B.b8X.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sx()},
$S:35}
B.b8Y.prototype={
$1(d){this.a.lD(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8Z.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a22("offre",d)},
$S:1066}
B.b9_.prototype={
$1(d){this.a.lD(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8M.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8J.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aS(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b8K.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8L.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Y(x,!1).bV()},
$S:6}
B.b8W.prototype={
$1(d){return A.C(y.N,y.z)},
$S:198}
B.b8o.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8m.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8n.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8r.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8l.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e3,x,x,x),v=this.a,u=A.dP(A.e(v,x,x,x,x,x,C.e3,x,x,x),x,C.q,x,x,x,C.A)
return A.cq(A.a([A.b_(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8j(d),x,x),A.b_(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8k(v,d),x,x)],y.p),D.qj,u,x,w)},
$S:13}
B.b8j.prototype={
$0(){return A.Y(this.a,!1).bV()},
$S:0}
B.b8k.prototype={
$0(){var x,w,v=null
A.za(new A.ro(this.a))
x=this.b
A.Y(x,!1).bV()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.Z(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8p.prototype={
$0(){},
$S:0}
B.b8q.prototype={
$0(){},
$S:0}
B.b8E.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Y(w,!1).bV()
x.FM()},
$S:0}
B.b8F.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Y(w,!1).bV()
x.FP()},
$S:0}
B.b8G.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Y(w,!1).bV()
x.Fv()},
$S:0}
B.b8H.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Y(w,!1).Mk().bh(0,new B.b8D(x),y.H)},
$S:0}
B.b8D.prototype={
$1(d){return this.a.al0()},
$S:10}
B.b8I.prototype={
$1(d){return A.eX(!0,A.K(this.a,C.m,C.f,C.E),C.N,!0)},
$S:109}
B.b90.prototype={
$2(d,e){if(!d)this.a.Ic()},
$S:352}
B.bAI.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c1y(A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bV(C.u.bN(t*(1-s)),3),u,u,u,C.aX),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.aa(u,u,A.bV(C.u,2),u,u,u,C.aX),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.Y,A.a([s,w,e],y.p),C.i,C.bj,u)},
$S:1067}
B.bNU.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1068}
B.aWQ.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWR.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aMm(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWS.prototype={
$1(d){var x
if(d===D.NT){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWP.prototype={
$0(){var x=this.a
if(x.ay){x.C_()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.azf.prototype={
$1(d){return this.a.a3Y()},
$S:18}
B.azg.prototype={
$0(){var x=this.a
if(!x.e)x.FF()},
$S:0}
B.bOy.prototype={
$1(d){return d.length!==0},
$S:11}
B.aN4.prototype={
$1(d){return this.a.push(B.bS6(d))},
$S:18}
B.aN5.prototype={
$1(d){return this.a.push(B.bS6(d))},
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
x.$1(new B.I7(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aRL.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.csH(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bVi())switch(w.cx.a){case 0:w.cy=D.NY
break
case 1:w.cy=D.NZ
break
case 3:w.cy=D.O_
break
case 5:w.cy=D.NW
break
case 6:w.cy=D.NX
break
case 7:w.cy=D.uz
break
default:break}},
$S:33}
B.aRM.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.csI(w.iceGatheringState)},
$S:33}
B.aRN.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cuT(w.signalingState)},
$S:33}
B.aRO.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.cus(w.connectionState)},
$S:33}
B.aRP.prototype={
$1(d){},
$S:33}
B.aRQ.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bS6(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a5(w).i("d_<1,av>"))
v=J.du(w,new B.aRI(v),y.h)
u.$1(new B.St(A.H(v,!0,v.$ti.i("aD.E")),x))}},
$S:22}
B.aRI.prototype={
$1(d){return new B.on(d,this.a.as)},
$S:z+7}
B.aRR.prototype={
$2(d,e){var x,w,v=y.M.a(A.El(d)),u=A.C(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Uv(d.type,u))},
$S:1069}
B.aRV.prototype={
$1(d){var x="id",w=y.f.a(A.El(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I6()},
$S:z+8}
B.aRU.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.El(d.rid),k=d.active,j=d.maxBitrate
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
k=B.c69(p.h(0,"priority"))
l=k==null?D.uA:k
this.a.push(new B.I8(q,r,s,u,t,v,w,x,j,l,B.c69(p.h(0,"networkPriority"))))},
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
u=u==null?s:A.El(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abm())},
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
x=$.caa()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOG.prototype={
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
x.adI(t)
v=y.bU.c
w.push(A.hp(t,"canplay",new B.aRY(x),!1,v))
w.push(A.hp(t,"resize",new B.aRZ(x),!1,v))
w.push(A.hp(t,"error",new B.aS_(t),!1,v))
w.push(A.hp(t,"ended",new B.aS0(),!1,v))
return t},
$S:142}
B.aRY.prototype={
$1(d){this.a.ant()},
$S:18}
B.aRZ.prototype={
$1(d){this.a.ant()},
$S:18}
B.aS_.prototype={
$1(d){var x,w,v=this.a.error
A.pj("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Jc.h(0,A.an(v,"code"))
x.toString
w=!J.o(A.an(v,"message"),"")?A.an(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ox(x,C.Jb.h(0,A.an(v,"code")),w,null))},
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
$S:1070}
B.aGk.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hX(w.glE(w),new B.aGj(v),w.grj())},
$S:0}
B.aGj.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ajF()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bch.prototype={
$1(d){},
$S:20}
B.ayb.prototype={
$1(d){this.a.d1(0,this.b)},
$S:22}
B.ayc.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hC(new B.JL("Failed to connect WebSocket"))
else this.b.af1(1006,"error")},
$S:22}
B.ayd.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.Jg(A.bI(x))
else if(typeof x==="object"&&A.bZK(y.m.a(x),"ArrayBuffer"))w.b=new B.EY(A.QJ(y.R.a(x),0,null))
else throw A.l(A.af("unexpected message type: "+J.aA(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.aye.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.af1(d.code,d.reason)},
$S:22}
B.auM.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.u(x).i("cX<1>")).de(new B.auJ(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.cX(x,A.u(x).i("cX<1>")).bmf(new B.auK(d),new B.auL(w,d))
w.f.di(0)},
$S:z+10}
B.auJ.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jg
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,w)
break $label0$0}x=d instanceof B.EY
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,v)
break $label0$0}if(d instanceof B.Fn){x=this.a.r.a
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
if((t.b.b&4)!==0)A.ax(B.bTj())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abx(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abx(new Uint8Array(A.bD(u)))
break $label1$1}t=A.aV("Cannot send "+J.aA(d).j(0))
throw A.l(t)}}catch(r){if(!(A.ak(r) instanceof B.JK))throw r}},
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
if(!(A.ak(q) instanceof B.JK))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.auN.prototype={
$1(d){var x,w=d instanceof A.Vg?d:new B.afo(J.p(d)),v=this.a
v.f.hC(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iK(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:33};(function aliases(){var x=B.FX.prototype
x.aAv=x.az
x=B.a2o.prototype
x.aEg=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xm.prototype,"gank","anl",2)
w(v,"gakF","Ic",0)
w(v,"gal_","al0",1)
w(v,"gae1","PG",0)
w(v,"gae0","PF",0)
w(v,"gadZ","PD",0)
w(v,"gae_","FM",0)
w(v,"gae2","PH",0)
w(v,"gajO","aZO",1)
x(v=B.a55.prototype,"gb2C","b2D",6)
w(v,"gb12","a3Y",1)
w(B.Su.prototype,"ge_","m",0)
w(B.Sx.prototype,"gaYD","aYE",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.FX,B.aw2,B.IQ,B.a5p,B.aWO,B.a55,B.a8O,B.aRG,B.Qm,B.Hd,B.aMP,B.Sr,B.Ss,B.aRX,B.adS,B.Y1,B.adR,B.yZ,B.u7,B.JL,B.afo,B.I7,B.bSG,B.abm,B.I8,B.I6,B.aRS,B.C2,B.Uv,B.St,B.Sv])
v(B.U6,A.fA)
w(A.zb,[B.aXW,B.bNt,B.b92,B.b91,B.b8Q,B.b8O,B.b8R,B.b8S,B.b8N,B.b8s,B.b8v,B.b8x,B.b8u,B.b8y,B.b8z,B.b8t,B.b8M,B.b8J,B.b8K,B.b8o,B.b8m,B.b8n,B.b8r,B.b8j,B.b8k,B.b8p,B.b8q,B.b8E,B.b8F,B.b8G,B.b8H,B.aWP,B.azg,B.aMR,B.aMS,B.aS2,B.aS4,B.aGk,B.aGj,B.auL])
w(A.py,[B.aXX,B.bNu,B.aw4,B.b8P,B.b8T,B.b8U,B.b8V,B.b8w,B.b8A,B.b8B,B.b8C,B.b8X,B.b8Y,B.b8Z,B.b9_,B.b8L,B.b8W,B.b8l,B.b8D,B.b8I,B.bNU,B.aWQ,B.aWR,B.aWS,B.azf,B.bOy,B.aN4,B.aN5,B.aN1,B.aN2,B.aN3,B.aMT,B.aRJ,B.aRK,B.aRL,B.aRM,B.aRN,B.aRO,B.aRP,B.aRQ,B.aRI,B.aRV,B.aRU,B.aRT,B.aRW,B.bOG,B.aS1,B.aRY,B.aRZ,B.aS_,B.aS0,B.bch,B.ayb,B.ayc,B.ayd,B.aye,B.auM,B.auJ,B.auK,B.auN])
w(A.R,[B.vy,B.L4,B.Sw])
w(A.X,[B.Xm,B.a2o,B.Sx])
w(A.Nu,[B.b90,B.bAI,B.aMQ,B.aRR,B.aS3])
w(A.S,[B.aht,B.Wi,B.xW])
v(B.ami,B.a2o)
v(B.aRH,B.aRG)
v(B.on,B.Qm)
v(B.a9m,B.Hd)
v(B.Ql,B.aMP)
v(B.abl,B.Sr)
v(B.abn,B.Ss)
v(B.bSH,B.aRX)
v(B.Su,A.ds)
w(B.adS,[B.a7u,B.auI])
w(B.u7,[B.Jg,B.EY,B.Fn])
v(B.JK,B.JL)
v(B.arw,B.FX)
w(A.aj8,[B.x_,B.Sq,B.wY,B.nc,B.abo,B.wZ])
x(B.a2o,A.ex)})()
A.ar6(b.typeUniverse,JSON.parse('{"FX":{"eb":["1"]},"U6":{"fA":["1","2"],"fA.S":"1","fA.T":"2"},"L4":{"R":[],"m":[]},"vy":{"R":[],"m":[]},"Xm":{"X":["vy"]},"aht":{"S":[],"m":[]},"Wi":{"S":[],"m":[]},"xW":{"S":[],"m":[]},"ami":{"X":["L4"]},"on":{"Qm":[]},"a9m":{"Hd":[]},"abl":{"Sr":[]},"abn":{"Ss":[]},"Su":{"ds":["Sv"],"aR":[]},"Sw":{"R":[],"m":[]},"Sx":{"X":["Sw"]},"Y1":{"eb":["1"]},"yZ":{"bTi":[]},"Jg":{"u7":[]},"EY":{"u7":[]},"Fn":{"u7":[]},"JL":{"bB":[]},"JK":{"bB":[]},"arw":{"eb":["@"]},"afo":{"bB":[]}}'))
A.c2T(b.typeUniverse,JSON.parse('{"FX":1,"Y1":1,"adS":1}'))
var y=(function rtii(){var x=A.as
return{b:x("yZ"),L:x("bB"),_:x("at<@>"),x:x("at<~>"),T:x("B<aq<n,J>>"),t:x("B<aq<n,@>>"),Q:x("B<Hd>"),B:x("B<abm>"),O:x("B<I8>"),o:x("B<Uv>"),d:x("B<jf<@>>"),s:x("B<n>"),p:x("B<m>"),r:x("B<a1?>"),m:x("av"),M:x("Q4<a1?,a1?>"),l:x("F<av>"),F:x("F<aq<n,@>>"),J:x("F<Uv>"),j:x("F<@>"),I:x("F<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Qm"),G:x("Hd"),h:x("on"),R:x("q2"),a:x("bl"),K:x("a1"),W:x("I6"),Y:x("Sr"),e:x("Ss"),v:x("C2"),Z:x("adR<a1?>"),N:x("n"),i:x("qF"),k:x("fO"),D:x("u7"),U:x("aj<n>"),g:x("di<IQ>"),n:x("di<~>"),V:x("b9<yZ>"),u:x("b9<@>"),w:x("b9<~>"),bU:x("Xt<av>"),C:x("p7<av>"),cF:x("az<yZ>"),c:x("az<@>"),d4:x("az<~>"),q:x("DX"),y:x("J"),z:x("@"),S:x("w"),A:x("av?"),cO:x("aq<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qj=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a_P=new B.a5p(C.bU)
D.a3g=new A.M(8,20,8,20)
D.a3B=new A.f4(1,C.bw,C.vm,null)
D.AV=new A.a7(57639,"MaterialIcons",null,!1)
D.a4W=new A.a7(58337,"MaterialIcons",null,!1)
D.a4X=new A.a7(58341,"MaterialIcons",null,!1)
D.a53=new A.a7(58721,"MaterialIcons",null,!0)
D.a57=new A.a7(58888,"MaterialIcons",null,!1)
D.a5b=new A.a7(59048,"MaterialIcons",null,!1)
D.a5c=new A.a7(59049,"MaterialIcons",null,!1)
D.a7A=new A.al(C.n4,null,C.h,null,null)
D.a7z=new A.al(C.n4,28,C.h,null,null)
D.a5h=new A.a7(61044,"MaterialIcons",null,!1)
D.a7N=new A.al(D.a5h,null,C.h,null,null)
D.B5=new A.a7(58923,"MaterialIcons",null,!1)
D.a7Q=new A.al(D.B5,null,C.h,null,null)
D.a7P=new A.al(D.B5,20,C.h,null,null)
D.agS=A.a(x([1,2,4,8,16]),A.as("B<w>"))
D.DE=A.a(x([]),y.Q)
D.Js=new A.fx("FlutterWebRTC.Method",C.bf,null)
D.avZ=new B.nc(0,"RTCIceConnectionStateNew")
D.aw_=new B.nc(1,"RTCIceConnectionStateChecking")
D.aw0=new B.nc(2,"RTCIceConnectionStateCompleted")
D.aw1=new B.nc(3,"RTCIceConnectionStateConnected")
D.aw2=new B.nc(4,"RTCIceConnectionStateCount")
D.NT=new B.nc(5,"RTCIceConnectionStateFailed")
D.aw3=new B.nc(6,"RTCIceConnectionStateDisconnected")
D.NU=new B.nc(7,"RTCIceConnectionStateClosed")
D.NV=new B.Sq(0,"RTCIceGatheringStateNew")
D.aw4=new B.Sq(1,"RTCIceGatheringStateGathering")
D.aw5=new B.Sq(2,"RTCIceGatheringStateComplete")
D.uz=new B.wY(0,"RTCPeerConnectionStateClosed")
D.NW=new B.wY(1,"RTCPeerConnectionStateFailed")
D.NX=new B.wY(2,"RTCPeerConnectionStateDisconnected")
D.NY=new B.wY(3,"RTCPeerConnectionStateNew")
D.NZ=new B.wY(4,"RTCPeerConnectionStateConnecting")
D.O_=new B.wY(5,"RTCPeerConnectionStateConnected")
D.O0=new B.wZ(0,"veryLow")
D.uA=new B.wZ(1,"low")
D.O1=new B.wZ(2,"medium")
D.O2=new B.wZ(3,"high")
D.aw6=new B.x_(0,"RTCSignalingStateStable")
D.aw7=new B.x_(1,"RTCSignalingStateHaveLocalOffer")
D.aw8=new B.x_(2,"RTCSignalingStateHaveRemoteOffer")
D.aw9=new B.x_(3,"RTCSignalingStateHaveLocalPrAnswer")
D.awa=new B.x_(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O3=new B.x_(5,"RTCSignalingStateClosed")
D.awb=new B.Sv(0,0,0)
D.uB=new B.abo(0,"RTCVideoViewObjectFitContain")
D.O4=new B.abo(1,"RTCVideoViewObjectFitCover")
D.vS=new A.y(!0,C.av,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aEg=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bUd=null
$.c20=!1
$.c0c=1
$.cvg=A.T(["very-low",D.O0,"low",D.uA,"medium",D.O1,"high",D.O2],y.N,A.as("wZ"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyU","au5",()=>new B.aRH())
x($,"cwY","bVi",()=>C.c.q(A.an(A.an(A.an(A.bUY(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDQ","caa",()=>A.T([D.O0,"very-low",D.uA,"low",D.O1,"medium",D.O2,"high"],A.as("wZ"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"g+05+kvZG/WkDjdtOealRmifPXE=");