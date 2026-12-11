((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ix:function Ix(){},XO:function XO(d){this.$ti=d},b5W:function b5W(d){this.a=d},b5X:function b5X(d,e){this.a=d
this.b=e},
cz4(d){var x
B.cdv()
if(d.length===0)return
x=A.c9(new B.cel(d))
self.window.addEventListener("beforeunload",x)
$.cm5=new B.cek(x)},
cdv(){var x=$.cm5
if(x!=null)x.$0()
$.cm5=null},
cel:function cel(d){this.a=d},
cek:function cek(d){this.a=d},
aD9(d){var x,w,v=new B.aDa(),u=J.O(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ak(u.h(d,"appele_id"))
A.ak(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aD8(t,x,w)},
ckp(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kZ(t,y.N,y.z):C.aX
if(u.h(d,"cree_le")!=null)A.bC(J.m(u.h(d,"cree_le")))
return new B.Lz(s,x,w,v)},
cHs(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.aht
x=A.a([],y.t)
for(r=J.a6(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kZ(s,u,t))}return new B.aap(x)},
cA1(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nP(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.atL(w,v)},
cXv(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atQ(u,A.ia(w)?w:null,v)},
aD8:function aD8(d,e,f){this.a=d
this.c=e
this.w=f},
aDa:function aDa(){},
Lz:function Lz(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aap:function aap(d){this.a=d},
aAl(d){return B.cYy(d)},
cYy(d){var x=0,w=A.l(y.y),v
var $async$aAl=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aAl,w)},
cqU(d,e,f,g,h,i,j,k,l,m){return new B.xx(f,m,h,l,i,d,j,k,e,g,null)},
cvX(d,e,f,g,h,i,j,k,l,m,n){return new B.an9(e,g,f,d,n,k,j,i,h,l,m,null)},
cxY(d,e){var x=null
return new A.I(C.op,A.c(d.toUpperCase(),x,2,C.U,x,x,A.t(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a4,x,x),x)},
xx:function xx(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0x:function a0x(d,e){var _=this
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
bk7:function bk7(d){this.a=d},
bk6:function bk6(){},
bjW:function bjW(d){this.a=d},
bjX:function bjX(d){this.a=d},
bjV:function bjV(d){this.a=d},
bjY:function bjY(d){this.a=d},
bjZ:function bjZ(){},
bk_:function bk_(d){this.a=d},
bjU:function bjU(d,e){this.a=d
this.b=e},
bk0:function bk0(){},
bk1:function bk1(d){this.a=d},
bjy:function bjy(d){this.a=d},
bjB:function bjB(d){this.a=d},
bjC:function bjC(d){this.a=d},
bjD:function bjD(d){this.a=d},
bjA:function bjA(d){this.a=d},
bjE:function bjE(d){this.a=d},
bjF:function bjF(d){this.a=d},
bjG:function bjG(d){this.a=d},
bjz:function bjz(d,e){this.a=d
this.b=e},
bjH:function bjH(){},
bjI:function bjI(d){this.a=d},
bk3:function bk3(d){this.a=d},
bk4:function bk4(d){this.a=d},
bjx:function bjx(d){this.a=d},
bjS:function bjS(d){this.a=d},
bjT:function bjT(d){this.a=d},
bjP:function bjP(d,e){this.a=d
this.b=e},
bjQ:function bjQ(d){this.a=d},
bjR:function bjR(d){this.a=d},
bk2:function bk2(){},
bjt:function bjt(d,e){this.a=d
this.b=e},
bjq:function bjq(d,e){this.a=d
this.b=e},
bjr:function bjr(d){this.a=d},
bjs:function bjs(d,e){this.a=d
this.b=e},
bjw:function bjw(d){this.a=d},
bjp:function bjp(d){this.a=d},
bjn:function bjn(d){this.a=d},
bjo:function bjo(d,e){this.a=d
this.b=e},
bju:function bju(){},
bjv:function bjv(){},
bjK:function bjK(d){this.a=d},
bjL:function bjL(d){this.a=d},
bjM:function bjM(d){this.a=d},
bjN:function bjN(d){this.a=d},
bjJ:function bjJ(d){this.a=d},
bjO:function bjO(d){this.a=d},
bk5:function bk5(d){this.a=d},
an9:function an9(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_g:function a_g(d,e){this.c=d
this.a=e},
A5:function A5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
O1:function O1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
asp:function asp(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
c_5:function c_5(d,e){this.a=d
this.b=e},
a7a:function a7a(){},
d0Q(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a6(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bj(j,"video/"))m=C.d.bL(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bb(k.h(0,"bytesSent"))
n=l==null?d:C.h.D(l)
l=A.bb(k.h(0,"packetsSent"))
o=l==null?d:C.h.D(l)
u=A.bb(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bb(k.h(0,"frameWidth"))
v=l==null?d:C.h.D(l)
l=A.bb(k.h(0,"frameHeight"))
w=l==null?d:C.h.D(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bb(k.h(0,a2))
p=l==null?d:C.h.D(l)
r=A.bb(k.h(0,"jitter"))
if(r==null)r=d
i=A.bb(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bb(k.h(0,a2))
q=l==null?d:C.h.D(l)
s=A.bb(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bb(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bb(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.h.D(l)
l=A.bb(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.h.D(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
czf(d){var x=new B.ceP(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ap(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ceP:function ceP(){},
b4A:function b4A(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4C:function b4C(d){this.a=d},
b4D:function b4D(d){this.a=d},
b4E:function b4E(d){this.a=d},
b4B:function b4B(d){this.a=d},
aa5:function aa5(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aGv:function aGv(d){this.a=d},
aGw:function aGw(d){this.a=d},
czu(d){var x=y.U,w=A.G(new A.ad(A.a(d.split(" "),y.s),new B.cfz(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gO(w),0).toUpperCase()
return(J.q(C.c.gO(w),0)+J.q(C.c.gaB(w),0)).toUpperCase()},
cfz:function cfz(){},
ae3:function ae3(){this.a=null},
b_g:function b_g(){},
pS:function pS(d,e,f){this.e=d
this.a=e
this.b=f},
aVs:function aVs(d){this.a=d},
aVt:function aVt(d){this.a=d},
cjE(d){var x=new B.aex(d)
x.aQt(d)
return x},
aex:function aex(d){this.d=d
this.c=null},
aVp:function aVp(d){this.a=d},
aVq:function aVq(d){this.a=d},
aVr:function aVr(d){this.a=d},
TS:function TS(){},
aVe:function aVe(){},
aVf:function aVf(){},
aVg:function aVg(d){this.a=d},
aVd:function aVd(d){this.a=d},
cN0(d,e){var x=y.N
x=new B.agy(d,e,A.z(x,y.E),A.z(x,y.z))
x.aQD(d,e)
return x},
agy:function agy(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b_i:function b_i(d){this.a=d},
b_j:function b_j(d){this.a=d},
b_k:function b_k(d){this.a=d},
b_l:function b_l(d){this.a=d},
b_m:function b_m(d){this.a=d},
b_n:function b_n(d){this.a=d},
b_o:function b_o(d){this.a=d},
b_p:function b_p(d){this.a=d},
b_h:function b_h(d){this.a=d},
b_q:function b_q(d){this.a=d},
cN3(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aK>"))
x=J.cy(x,new B.b_u(),y.W)
return A.G(x,!0,x.$ti.i("aD.E"))},
cN2(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aI(x,new B.b_t(w))
return w},
cN1(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aI(x,new B.b_s(w))
return w},
b_u:function b_u(){},
b_t:function b_t(d){this.a=d},
b_s:function b_s(d){this.a=d},
agA:function agA(d){this.a=d},
b_v:function b_v(){},
cke:function cke(d){this.a=d},
d_3(){return C.c.lh(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cfJ())!==-1},
cfJ:function cfJ(){},
ctN(){var x=A.a([],y.d),w=$.ctO
$.ctO=w+1
return new B.W5(w,x,D.bbh,$.aa())},
W5:function W5(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b_B:function b_B(d){this.a=d},
b_x:function b_x(d){this.a=d},
b_y:function b_y(d){this.a=d},
b_z:function b_z(d){this.a=d},
b_A:function b_A(){},
ckf(d,e,f){return new B.W7(d,f,e,null)},
W7:function W7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W8:function W8(){this.c=this.a=null},
b_C:function b_C(){},
b_E:function b_E(d){this.a=d},
b_D:function b_D(d){this.a=d},
crC(d,e,f,g){var x,w={}
w.a=d
x=new B.acJ(g.i("acJ<0>"))
x.aQ9(e,f,w,g)
return x},
acJ:function acJ(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aOp:function aOp(d,e){this.a=d
this.b=e},
aOo:function aOo(d){this.a=d},
a1j:function a1j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnY:function bnY(){},
aj6:function aj6(d){this.b=this.a=$
this.$ti=d},
aj7:function aj7(){},
cij(d,e){return B.cGs(d,e)},
cGs(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cij=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a3a("ws")&&!d.a3a("wss"))throw A.n(A.fw(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Bc(r,A.ip(null,null,null,!1,y.D))
u=new A.aM($.aR,y.cF)
p=new A.bw(u,y.V)
if(J.r(r.readyState,1))p.de(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i5(new B.My("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qE(r,"open",!1,y.C).gO(0).br(0,new B.aFn(p,q),y.H)
t=y.C
s=y.H
new A.qE(r,"error",!1,t).gO(0).br(0,new B.aFo(p,q),s)
A.i7(r,"message",new B.aFp(q),!1,y.m)
new A.qE(r,"close",!1,t).gO(0).br(0,new B.aFq(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cij,w)},
Bc:function Bc(d,e){this.a=d
this.b=e},
aFn:function aFn(d,e){this.a=d
this.b=e},
aFo:function aFo(d,e){this.a=d
this.b=e},
aFp:function aFp(d){this.a=d},
aFq:function aFq(d,e){this.a=d
this.b=e},
ckT(){return new B.Mx("Connection Closed")},
vY:function vY(){},
M0:function M0(d){this.a=d},
Hv:function Hv(d){this.a=d},
HV:function HV(d,e){this.a=d
this.b=e},
My:function My(d){this.a=d},
Mx:function Mx(d){this.a=d},
cFM(d){var x=null,w=$.aR,v=new B.aj6(y.Z),u=y.X,t=A.ip(x,x,x,!0,u),s=A.ip(x,x,x,!0,u)
v.a=B.crC(new A.dd(s,A.y(s).i("dd<1>")),new A.Oy(t),!0,u)
v.b=B.crC(new A.dd(t,A.y(t).i("dd<1>")),new A.Oy(s),!1,u)
v=new B.aBB(new A.bw(new A.aM(w,y.d4),y.w),v)
v.aPU(d)
return v},
aBB:function aBB(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aBF:function aBF(d){this.a=d},
aBC:function aBC(d){this.a=d},
aBD:function aBD(d){this.a=d},
aBE:function aBE(d,e){this.a=d
this.b=e},
aBG:function aBG(d){this.a=d},
axN:function axN(d,e){this.b=d
this.a=e},
akH:function akH(d){this.a=d},
cZz(d){switch(d){case"new":return D.bb4
case"checking":return D.bb5
case"connected":return D.bb7
case"completed":return D.bb6
case"failed":return D.RS
case"disconnected":return D.bb9
case"closed":return D.RT
case"count":return D.bb8}return D.RT},
cZA(d){switch(d){case"new":return D.RU
case"gathering":return D.bba
case"complete":return D.bbb}return D.RU},
d18(d){switch(d){case"stable":return D.bbc
case"have-local-offer":return D.bbd
case"have-local-pranswer":return D.bbf
case"have-remote-offer":return D.bbe
case"have-remote-pranswer":return D.bbg
case"closed":return D.S2}return D.S2},
d0v(d){switch(d){case"new":return D.RX
case"connecting":return D.RY
case"connected":return D.RZ
case"closed":return D.xp
case"disconnected":return D.RW
case"failed":return D.RV}return D.xp},
cAt(d){if(d==null)return null
return $.d1z.h(0,d)},
z5:function z5(d,e){this.a=d
this.b=e},
W1:function W1(d,e){this.a=d
this.b=e},
z3:function z3(d,e){this.a=d
this.b=e},
oJ:function oJ(d,e){this.a=d
this.b=e},
agB:function agB(d,e){this.a=d
this.b=e},
z4:function z4(d,e){this.a=d
this.b=e},
b_f:function b_f(){},
TT:function TT(){},
JT:function JT(){},
aVc:function aVc(){},
KQ:function KQ(d,e,f){this.a=d
this.b=e
this.c=f},
W2:function W2(){},
ckd:function ckd(){},
agz:function agz(){},
KR:function KR(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
KP:function KP(d){this.b=d},
b_r:function b_r(d){this.d=d},
W3:function W3(){},
b_w:function b_w(){},
Ey:function Ey(d,e){this.a=d
this.b=e},
Yd:function Yd(d,e,f){this.a=d
this.b=e
this.d=f},
W4:function W4(d,e){this.b=d
this.c=e},
W6:function W6(d,e,f){this.a=d
this.b=e
this.c=f},
cms(){var x=0,w=A.l(y.H),v
var $async$cms=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cms,w)},
cjf(d){var x=0,w=A.l(y.y)
var $async$cjf=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.l(0))
throw A.n("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cjf,w)},
aeR(d){var x=0,w=A.l(y.H),v
var $async$aeR=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.bay("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aeR)
case 2:return A.j(null,w)}})
return A.k($async$aeR,w)},
aXl(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aXl=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kZ(y.f.a(A.GU(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.a_i(0,u),$async$aXl)
case 5:case 4:v=A.dR(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aXl,w)},
bay(d,e,f,g){return B.cQy(d,e,f,g,f.i("0?"))},
cQy(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bay=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.bax(),$async$bay)
case 3:v=D.Nq.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bay,w)},
bax(){var x=0,w=A.l(y.H),v,u
var $async$bax=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cvC?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.Nq.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bax)
case 4:$.cvC=!0
case 3:return A.j(null,w)}})
return A.k($async$bax,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Ix.prototype={
F(d,e){this.a.F(0,e)},
e9(d,e){this.a.e9(d,e)},
am(d){return this.a.am(0)},
$ieI:1}
B.XO.prototype={
ih(d){var x=A.cQ("subscription"),w=A.ip(new B.b5W(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b5X(this,w),w.gpI(w),w.gtT())
return new A.dd(w,A.y(w).i("dd<1>"))}}
B.aD8.prototype={}
B.Lz.prototype={}
B.aap.prototype={}
B.xx.prototype={
P(){return new B.a0x(A.b8(y.N),C.Y)}}
B.a0x.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b4A(B.ctN(),B.ctN())
p.d!==$&&A.aS()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.aa5(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aS()
p.e=v
x.ch=new B.bk7(p)
p.fy=!0
p.fx!==$&&A.aS()
p.fx=new B.ae3()
u=w.x
if(u!=null){t=$.jJ()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jJ()
t=p.r
s=w.e
q=w.d
u.byY(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.UM()
return}if(x.f)p.W4()
p.tj()},
W4(){var x=0,w=A.l(y.H),v,u=this,t
var $async$W4=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uu("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$W4)
case 3:case 1:return A.j(v,w)}})
return A.k($async$W4,w)},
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
w.d9()
if(x.fy)w.hE()
w=$.jJ()
if(!(w.r&&w.a===x.r&&!x.y)){B.cdv()
w=x.d
w===$&&A.e()
w.hE()
w=x.e
w===$&&A.e()
w.Pl()}x.a5()},
UM(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$UM=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.goQ()
o=$.jJ()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qh(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aL(o,0,!1).es(m)}B.cz4(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.d(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$UM)
case 7:r=e
for(o=J.a6(r),m=s.f;o.u();){q=o.gG(o)
p=B.ckp(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mE(A.b("Appel termin\xe9"))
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
break}n.f=new B.bjW(s)
n.r=new B.bjX(s)
n.w=new B.bjY(s)
s.z=!0
if(o)s.k(new B.bjZ())
s.dx=A.i5(C.cf,new B.bk_(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).di(s.gawJ())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).di(new B.bk0())
s.cy=A.i5(C.ef,new B.bk1(s))
s.yu()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UM,w)},
b_5(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dj(C.eg,new B.bjy(this))},
tj(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tj=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$tj)
case 10:r=e
j=s.r=B.aD9(r).a
x=8
break
case 9:i=$.al()
x=11
return A.d(i.G7(j.c),$async$tj)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jJ()
i.byG(j)
B.cz4(s.r)
if(s.a.f)i.a0S()
q=B.aD9(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mE(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.goQ()
g="ice"
s.a.toString
j=$.al()
p=j.a1N()
o=s.Lu()
x=12
return A.d(p,$async$tj)
case 12:n=e
m=B.cHs(n)
x=15
return A.d(o,$async$tj)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bjB(s))
x=16
return A.d(A.fI(C.o9,null,y.z),$async$tj)
case 16:if(s.c==null){x=1
break}s.mE(null)
x=1
break
case 14:s.b_5()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.x9(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tj)
case 17:j.f=new B.bjC(s)
j.r=new B.bjD(s)
j.w=new B.bjE(s)
if(s.c==null){x=1
break}s.k(new B.bjF(s))
i.bG1()
s.dx=A.i5(C.cf,new B.bjG(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).di(s.gawJ())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).di(new B.bjH())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.al()
j.a0i(C.d.kH("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.i5(C.ef,new B.bjI(s))
s.yu()
u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
if(s.c==null){x=1
break}A.qP().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aFu(A.u(k)))
j=s.c
j.toString
i=k instanceof A.ce?k.a:s.baT(g)
j.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mE(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tj,w)},
baT(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Lu(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Lu=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a7T(),$async$Lu)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.H6(!1),$async$Lu)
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
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Lu,w)},
a7T(){var x=0,w=A.l(y.y),v,u=this
var $async$a7T=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aAl(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7T,w)},
yu(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yu=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.d(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$yu)
case 7:r=e
for(p=J.a6(r);p.u();){q=p.gG(p)
s.awK(B.ckp(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$yu,w)},
awK(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Mv(d)
break
case"reponse":if(!t.a.f)return
v=B.cA1(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_h(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).br(0,new B.bk3(t),y.a).hu(new B.bk4(t))
break
case"candidat_ice":u=B.cXv(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a_9(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.K_()
break
case"refuse":t.mE(A.b("Appel refus\xe9"))
break
case"annule":t.mE(A.b("Appel annul\xe9"))
break
case"termine":t.mE(A.b("Appel termin\xe9"))
break}},
K_(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$K_=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qZ(),$async$K_)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bjx(s))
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
return A.d(q.Fx(),$async$K_)
case 14:r=e
if(s.c!=null&&!s.y)s.Wn("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$K_,w)},
Mv(d){return this.bk_(d)},
bk_(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Mv=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cA1(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qZ(),$async$Mv)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bjS(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bjT(s))
$.jJ().aD1("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.Fy(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Mv)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Yr()
s.Wn("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Mv,w)},
Yr(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Yr=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d9()
u.k(new B.bjP(u,!1))
t=$.jJ()
t.bIn()
s=u.Q
t.agB(u.as,s)
B.cms()
case 1:return A.j(v,w)}})
return A.k($async$Yr,w)},
yo(d,e,f){return this.b11(d,e,f)},
Wn(d,e){return this.yo(d,e,!0)},
b11(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yo=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.d(s.aAW(t.r,e,d),$async$yo)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yo,w)},
Mk(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Mk=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d9()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.d(q.PR(r,"termine"),$async$Mk)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cdv()
$.jJ().Sx()
r=s.c
if(r!=null)A.N(r,!1).bA()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Mk,w)},
aud(){var x=this
if(!x.x||x.y)return
$.jJ().bKc()
x.k(new B.bjQ(x))
$.aV.aU$.push(new B.bjR(x))},
mE(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d9()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.PR(x,"termine").hu(new B.bk2())}if(d!=null&&v.c!=null)v.c.v(y.q).f.E(A.K(u,u,u,u,u,C.k,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.cdv()
$.jJ().Sx()
x=v.c
if(x!=null)A.N(x,!1).bA()},
UV(){var x=0,w=A.l(y.H),v=this,u,t
var $async$UV=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a6T(u),$async$UV)
case 2:if(v.c!=null)v.k(new B.bjt(v,u))
$.jJ().agB(v.as,u)
return A.j(null,w)}})
return A.k($async$UV,w)},
UU(){var x=0,w=A.l(y.H),v=this,u,t
var $async$UU=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.UN(!v.as),$async$UU)
case 2:u=$.jJ()
t=v.Q
u.agB(v.as,t)
return A.j(null,w)}})
return A.k($async$UU,w)},
UN(d){return this.aSH(d)},
aSH(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$UN=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.Io(d),$async$UN)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.qP().$1("Appel : haut-parleur impossible : "+A.aFu(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bjq(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$UN,w)},
Cg(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Cg=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.EP(),$async$Cg)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.TJ(!0),$async$Cg)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bjr(u))
$.jJ().aD0(!0)
u.Wn("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.TJ(q),$async$Cg)
case 7:if(u.c!=null)u.k(new B.bjs(u,q))
$.jJ().aD0(q)
case 1:return A.j(v,w)}})
return A.k($async$Cg,w)},
Ji(){var x=0,w=A.l(y.H),v=this,u
var $async$Ji=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.a_r(),$async$Ji)
case 2:return A.j(null,w)}})
return A.k($async$Ji,w)},
avR(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jJ()
if(w.x){u=A.b(v)
x=C.e.au(w.cx.a,1e6)
return u+" "+(C.d.b7(C.e.l(C.e.au(x,60)),2,"0")+":"+C.d.b7(C.e.l(C.e.a4(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UW(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$UW=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.EP(),$async$UW)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bjw(u))
$.jJ().aD1("video")
u.Wn("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$UW,w)},
IX(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$IX=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.U5(),$async$IX)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bR(s)?A.b("Statistiques indisponibles pour cet appel."):B.czf(s)
t=u.c
t.toString
x=4
return A.d(A.bs(null,null,!0,null,new B.bjp(r),t,null,!0,y.H),$async$IX)
case 4:case 1:return A.j(v,w)}})
return A.k($async$IX,w)},
Jl(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Jl=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.EV(),$async$Jl)
case 5:if(u.c!=null)u.k(new B.bju())
x=1
break
case 4:x=6
return A.d(t.AS(),$async$Jl)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bjv())
case 1:return A.j(v,w)}})
return A.k($async$Jl,w)},
bed(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.azo,u,u,new B.bjK(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.dy,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aB(x?D.awJ:D.awE,C.f,u,u,u)
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bjL(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.dy,u,u,u),u,u))}if(v.x){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.azm,u,u,new B.bjM(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.dy,u,u,u),u,u))
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.az5,u,u,new B.bjN(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.dy,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dP(D.tj,new B.bjO(t),x,!1,u,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qh(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e2(p,B.ckf(o.e,!1,D.S3),C.w,!1,p,q.gam7(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bn(A.A(A.a([new B.O1(x,v,u,56,p),C.X,B.cxY(x,22),C.x,A.c(q.avR(),p,p,p,p,p,D.yH,p,p,p)],y.p),C.n,C.i,C.H),p,p)}x=A.a([A.yZ(0,x)],y.p)
if(q.ch)x.push(A.eZ(p,A.jl(A.Q(12),B.ckf(o.d,!0,D.S3),C.aO),160,p,p,16,16,110))
if(q.ch)x.push(A.eZ(p,new A.ah(36,36,A.aE(!1,D.azn,C.m,p,C.o,p,p,p,p,q.gam7(),p,A.cw(C.ahp,p,p,p,p,C.S,C.cA,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eZ(p,new B.a_g(q.gauc(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eZ(24,B.cvX(q.ay,!0,v,o,q.gamb(),q.gam6(),q.gam8(),q.gam9(),q.gasO(),q.gatR(),!0),p,p,0,0,p,p))
x=A.el(C.bn,x,C.k,C.bh,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eZ(p,A.oA(B.ckf(o.e,!1,D.xr),0),1,p,0,p,0,1))
if(q.x)v.push(A.eZ(p,new B.a_g(q.gauc(),p),p,p,16,p,16,p))
o=B.cxY(q.a.e,24)
u=A.c(q.avR(),p,p,p,p,p,D.yH,C.a4,p,p)
t=q.a
s=t.e
t=t.r
t=A.Y(A.bn(new B.O1(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.X,o,C.x,new A.I(C.op,u,p),t,B.cvX(q.ay,!1,r,s,q.gamb(),q.gam6(),q.gam8(),q.gam9(),q.gasO(),q.gatR(),q.x),C.X],x),C.n,C.i,C.l))
v=A.el(C.bn,v,C.k,C.bh,p)
o=v}return A.VK(w,A.dG(p,C.j,A.eA(!0,o,C.S,!0),p,p,p),new B.bk5(q),y.K)}}
B.an9.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.Y(new B.A5(C.uV,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awK:D.awL,q=A.b("Appel vid\xe9o")
r=A.Y(new B.A5(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aww:D.awv
w=y.p
q=A.W(A.a([s,r,A.Y(new B.A5(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.i,C.l,u,u)
x=A.b("Plus")
return A.V(u,A.A(A.a([q,C.X,A.W(A.a([A.Y(new B.A5(C.E9,!1,x,v.r?v.Q:u,u,u),1),A.Y(new B.A5(D.E5,!1,A.b("Terminer"),v.as,C.bT,u),1),D.ath],w),C.n,C.i,C.l,u,u)],w),C.n,C.i,C.H),C.m,u,u,new A.Z(D.tj,u,u,t,u,u,C.A),u,u,u,C.De,D.ani,u,u,u)}}
B.a_g.prototype={
A(d){var x=null
return A.A(A.a([new A.ah(48,48,A.aE(!1,D.az4,C.m,x,C.o,x,x,x,x,this.c,x,A.cw(C.lf,x,x,x,x,C.S,C.cA,x,x)),x),C.Z,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.VR,x,x,x)],y.p),C.n,C.i,C.H)}}
B.A5.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lf
if(!r)x=C.f
else x=u.d?C.j:C.f
r=u.f
w=r==null?0.4:1
v=A.cw(s,t,t,t,t,C.S,C.cA,t,t)
return A.oA(A.A(A.a([new A.ah(72,72,A.aE(!1,A.aB(u.c,x,t,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.x,A.c(u.e,t,t,t,t,t,D.bjV,C.a4,t,t)],y.p),C.n,C.i,C.H),w)}}
B.O1.prototype={
P(){return new B.asp(null,null)}}
B.asp.prototype={
W(){var x,w=this
w.a_()
x=A.cm(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Se(0,!0)
w.d!==$&&A.aS()
w.d=x},
aX(d){var x,w
this.bd(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.Se(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aOY()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iA(v,x,v,v,t):A.iA(C.r,v,A.c(B.czu(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ah(r,r,A.hS(q,new B.c_5(w,s),u),v)}}
B.a7a.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gep())
x.b1$=null
x.a5()},
bN(){this.cm()
this.cb()
this.eq()}}
B.b4A.prototype={
H6(d){return this.bI4(!1)},
bI4(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$H6=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iL(0),$async$H6)
case 3:$.aAY()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.TS().Bq(0,A.X(["audio",r,"video",!1],s,y.z)),$async$H6)
case 4:q=f
u.b=q
t.sBD(0,q)
case 1:return A.j(v,w)}})
return A.k($async$H6,w)},
x9(d,e){return this.bIV(d,!1)},
bIV(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$x9=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iL(0),$async$x9)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.H6(!1),$async$x9)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aAY().aeB(d,A.z(y.N,y.z)),$async$x9)
case 6:t=v.a=g
s=u.Ib(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.a_6(0,p,u),$async$x9)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.DQ(),$async$x9)
case 11:t.e=new B.b4C(v)
t.Q=new B.b4D(v)
t.d=new B.b4E(v)
return A.j(null,w)}})
return A.k($async$x9,w)},
aZT(d){var x,w,v,u=this
u.c=d
x=d.qh(0)
w=x.length!==0?C.c.gO(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBD(0,d)
u.Jb()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBD(0,d)
v=u.r
if(v!=null)v.$0()}}},
Jb(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Jb=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Td(0)
if(m==null)m=C.a8
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aXl(n,s),$async$Jb)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.qP().$1("Appel : volume distant impossible : "+A.aFu(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Jb,w)},
DQ(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$DQ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cN3(o)
m=B.cN2(o)
B.cN1(o)
r=new B.b_r(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.Is(r),$async$DQ)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$DQ,w)},
Fx(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fx=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a0w(0),$async$Fx)
case 3:t=e
x=4
return A.d(s.Iq(0,t),$async$Fx)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fx,w)},
Fy(d){return this.bxR(d)},
bxR(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fy=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.It(0,new B.Ey(d.h(0,"sdp"),d.h(0,"type"))),$async$Fy)
case 3:x=4
return A.d(s.a0t(0),$async$Fy)
case 4:t=f
x=5
return A.d(s.Iq(0,t),$async$Fy)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fy,w)},
a_h(d){return this.btn(d)},
btn(d){var x=0,w=A.l(y.H),v=this,u
var $async$a_h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.It(0,new B.Ey(d.h(0,"sdp"),d.h(0,"type"))),$async$a_h)
case 2:return A.j(null,w)}})
return A.k($async$a_h,w)},
a_9(d){return this.bt3(d)},
bt3(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a_9=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.a_0(new B.KQ(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ef(d.h(0,"sdpMLineIndex")))),$async$a_9)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_9,w)},
a6T(d){return this.aIQ(d)},
aIQ(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6T=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Td(0)
if(r==null)r=C.a8
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slT(0,t)
return A.j(null,w)}})
return A.k($async$a6T,w)},
Io(d){return this.aIF(d)},
aIF(d){var x=0,w=A.l(y.H),v=this
var $async$Io=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aeR(d),$async$Io)
case 2:v.CW=d
x=3
return A.d(v.Jb(),$async$Io)
case 3:return A.j(null,w)}})
return A.k($async$Io,w)},
TJ(d){return this.aIw(d)},
aIw(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$TJ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qh(0)
if(s==null)s=C.a8
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slT(0,d)
return A.j(null,w)}})
return A.k($async$TJ,w)},
a_r(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a_r=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qh(0)
if(s==null)s=D.Hp
if(s.length===0){x=1
break}x=3
return A.d(B.cjf(C.c.gO(s)),$async$a_r)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_r,w)},
qZ(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qZ=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qh(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAY()
m=y.N
l=y.S
x=7
return A.d(new B.TS().Bq(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qZ)
case 7:r=a2
q=J.coM(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.fc(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dR(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d0(m,y.H),$async$qZ)
case 8:s.d.sBD(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cEZ(e,p,m),$async$qZ)
case 9:o=a2
s.as=o
x=10
return A.d(s.DQ(),$async$qZ)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.coL(m)
if(m==null)m=C.a8
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8q(n)
if(!i.b(g)){f=new A.aM($.aR,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qZ)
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
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$qZ,w)},
EP(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$EP=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qZ(),$async$EP)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.Fx(),$async$EP)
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
case 7:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$EP,w)},
AS(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AS=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ck()===C.b6){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAY()
x=7
return A.d(new B.TS().HZ(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AS)
case 7:q=a3
p=J.coM(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.fc(p)
l=s.b
k=l==null?null:l.qh(0)
n=k==null?D.Hp:k
s.ax=J.av(n)!==0?J.fc(n):null
x=8
return A.d(r.a57(o),$async$AS)
case 8:s.at=q
s.ay=!0
s.d.sBD(0,q)
x=9
return A.d(s.DQ(),$async$AS)
case 9:o.c=new B.b4B(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.coL(l)
if(l==null)l=C.a8
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8q(m)
if(!g.b(e)){d=new A.aM($.aR,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AS)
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
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$AS,w)},
EV(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EV=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a57(q),$async$EV)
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
o=o==null?null:o.Ib(0)
if(o==null)o=C.a8
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8q(p)
if(!k.b(i)){h=new A.aM($.aR,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$EV)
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
s.d.sBD(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$EV,w)},
U5(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$U5=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aX
x=1
break}u=4
x=7
return A.d(J.cFn(o),$async$U5)
case 7:r=e
q=B.d0Q(r,s.Q)
s.Q=q
A.qP().$1("Appel : statistiques : "+B.czf(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aX
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$U5,w)},
hE(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hE=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Ib(0)
if(p==null)p=C.a8
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8q(r)
if(!m.b(k)){j=new A.aM($.aR,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hE)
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
return A.d(B.aeR(!1),$async$hE)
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
return A.d(y.x.b(p)?p:A.d0(p,y.H),$async$hE)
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
p=p==null?null:p.Ib(0)
if(p==null)p=C.a8
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8q(q)
if(!m.b(k)){j=new A.aM($.aR,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hE)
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
return A.d(s.d.m(),$async$hE)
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
return A.d(s.e.m(),$async$hE)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$hE,w)}}
B.aa5.prototype={
gbvS(){return this.b!=null&&!this.e},
a0i(d,e){return this.bvT(d,e)},
bvT(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0i=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.Ja(),$async$a0i)
case 2:return A.j(null,w)}})
return A.k($async$a0i,w)},
Ja(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Ja=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cFM(B.cij(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$Ja)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkQ().a.F(0,C.ae.eY(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dd(o,A.y(o).i("dd<1>")).bw(s.gbj4(),!0,s.gbh3(),new B.aGv(s))
u=2
x=6
break
case 4:u=3
m=t
s.abe()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ja,w)},
bj5(d){var x,w,v,u
try{x=C.ae.cX(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.ckp(w))}catch(u){}},
abe(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aO4[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.cK(0,0,0,x),new B.aGw(w))},
Pl(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Pl=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$Pl)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkQ().am(0)
x=7
return A.d(y._.b(s)?s:A.d0(s,y.z),$async$Pl)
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
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Pl,w)}}
B.ae3.prototype={
uu(d){return this.bF7(d)},
bF7(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uu=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.Q_():r).aW(0),$async$uu)
case 6:r=t.a
r.toString
x=7
return A.d(r.xI(A.wX(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uu)
case 7:x=8
return A.d(t.a.jI(C.MW),$async$uu)
case 8:x=9
return A.d(t.a.j_(1),$async$uu)
case 9:x=10
return A.d(t.a.en(0),$async$uu)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.qP().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uu,w)},
d9(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$d9=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$d9)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$d9,w)},
hE(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hE=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$hE)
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
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$hE,w)}}
B.b_g.prototype={
aeB(d,e){return this.bxq(d,e)},
bxq(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$aeB=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i_(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cd(t)))
t=J.m(s)
v=B.cN0(C.de.gnF().bx(new A.fy(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aeB,w)}}
B.pS.prototype={
Td(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aK>"))
J.fZ(w,new B.aVs(x))
return x},
qh(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aK>"))
J.fZ(w,new B.aVt(x))
return x},
Ib(d){var x=A.G(this.Td(0),!0,y.G)
C.c.t(x,this.qh(0))
return x}}
B.aex.prototype={
aQt(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aVp(x)))
w.addEventListener("mute",A.c9(new B.aVq(x)))
w.addEventListener("unmute",A.c9(new B.aVr(x)))},
slT(d,e){this.d.enabled=e},
a_i(d,e){return this.btq(0,e)},
btq(d,e){var x=0,w=A.l(y.H),v=this
var $async$a_i=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dK(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$a_i)
case 2:return A.j(null,w)}})
return A.k($async$a_i,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.TS.prototype={
Bq(d,e){return this.aHG(0,e)},
aHG(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bq=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d_3())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hk(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aVe())
e.ce(0,"audio",new B.aVf())}catch(a0){A.qO("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eQ(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aVg(r))
J.hk(e.h(0,"audio"),"optional")
J.nT(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bD(a0)
A.qO("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cd(e)
x=10
return A.d(A.dK(o.getUserMedia(h.a(n)),h),$async$Bq)
case 10:m=a2
i=m
h=i.id
v=new B.pS(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dK(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bq)
case 11:l=a2
h=l
g=h.id
v=new B.pS(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
i=J.m(k)
throw A.n("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Bq,w)},
HZ(d){return this.aH4(d)},
aH4(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HZ=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.d(A.dK(s.getDisplayMedia(n.a(r)),n),$async$HZ)
case 10:q=f
n=q
m=n.id
v=new B.pS(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cd(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dK(n.getUserMedia({video:m,audio:l}),y.m),$async$HZ)
case 11:p=f
l=p
m=l.id
v=new B.pS(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ae(j)
n=J.m(o)
throw A.n("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$HZ,w)}}
B.agy.prototype={
aQD(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b_i(x)))
w.addEventListener("icecandidate",A.c9(new B.b_j(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b_k(x)))
w.onicegatheringstatechange=A.c9(new B.b_l(x))
w.addEventListener("signalingstatechange",A.c9(new B.b_m(x)))
if(!$.cnl())w.addEventListener("connectionstatechange",A.c9(new B.b_n(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b_o(x)))
w.addEventListener("track",A.c9(new B.b_p(x)))},
a0w(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a0w=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createOffer(y.m.a(A.cd(A.z(y.N,y.z)))),y.A),$async$a0w)
case 3:t=f
v=new B.Ey(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0w,w)},
a0t(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a0t=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createAnswer(y.m.a(A.cd(A.z(y.N,y.z)))),y.A),$async$a0t)
case 3:t=f
v=new B.Ey(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0t,w)},
Iq(d,e){return this.aIK(0,e)},
aIK(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Iq=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Iq)
case 2:return A.j(null,w)}})
return A.k($async$Iq,w)},
It(d,e){return this.aJ_(0,e)},
aJ_(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$It=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$It)
case 2:return A.j(null,w)}})
return A.k($async$It,w)},
a_0(d){return this.bsB(d)},
bsB(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a_0=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dK(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_0)
case 2:return A.j(null,w)}})
return A.k($async$a_0,w)},
Tp(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Tp=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dK(r.getStats(),y.m),$async$Tp)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7z(new B.b_q(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Tp,w)},
am(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$am=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dR(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$am,w)},
a_6(d,e,f){return this.bsY(0,e,f)},
bsY(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a_6=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agA(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a_6,w)}}
B.agA.prototype={
a57(d){return this.bKG(d)},
bKG(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a57=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.j(null,w)}})
return A.k($async$a57,w)},
Is(d){return this.aIS(d)},
aIS(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Is=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ab<1,at<o,@>>")
n=A.cd(A.G(new A.ab(o,new B.b_v(),n),!0,n.i("aD.E")))
o=n==null?A.cd([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dK(p.setParameters(r),y.X),$async$Is)
case 7:x=8
return A.d(A.dR(!0,y.y),$async$Is)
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
throw A.n("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Is,w)}}
B.cke.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.W5.prototype={
saDf(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Gm()
if(x!=null)x.style.objectFit=e},
awR(){var x=this,w=x.Gm(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azS(u,x.z!=null,0,t))},
sBD(d,e){var x,w,v,u,t=this
if(e==null){x=t.Gm()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qh(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a6(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aK>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.Td(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a6(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aK>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b0W()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Gm()
if(u!=null){u.srcObject=t.x
x=t.Gm()
x.toString
t.alP(x)}t.sp(0,t.a.bwn(t.z!=null))},
b0W(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Gm(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.Gm()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eV()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iL(d){var x=0,w=A.l(y.H),v=this
var $async$iL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.Pl()
$.tN().xe("RTCVideoRenderer-"+v.Q,new B.b_B(v),!0)
return A.j(null,w)}})
return A.k($async$iL,w)},
alP(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.W7.prototype={
P(){return new B.W8()}}
B.W8.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ac(0,v.gbcH())
x=v.a
w=x.c
w.as=x.e
w.saDf(0,x.d===D.xr?"contain":"cover")},
bcI(){if(this.c!=null)this.k(new B.b_C())},
m(){if(this.c!=null)this.a5()},
aX(d){var x,w
this.bd(d)
A.dj(A.cK(0,0,10,0),new B.b_E(this))
x=this.a
w=x.c
w.saDf(0,x.d===D.xr?"contain":"cover")},
A(d){return new A.hq(new B.b_D(this),null)}}
B.acJ.prototype={
aQ9(d,e,f,g){var x=this,w=$.aR
x.a!==$&&A.aS()
x.a=new B.a1j(d,x,new A.bw(new A.aM(w,y.c),y.u),e)
if(f.a.gj8())f.a=new B.XO(g.i("@<0>").aY(g).i("XO<1,2>")).ih(f.a)
w=A.ip(null,new B.aOp(f,x),null,!0,g)
x.b!==$&&A.aS()
x.b=w},
asE(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a1j.prototype={
F(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
e9(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.b3U(d,e)},
hr(d){return this.e9(d,null)},
b3U(d,e){var x=this
if(x.w){x.a.a.e9(d,e)
return}x.c.ks(d,e)
x.asF()
x.b.asE()
x.a.a.am(0).hu(new B.bnY())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.asE()
x.c.de(0,x.a.a.am(0))}return x.c.a},
asF(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieI:1}
B.aj6.prototype={}
B.aj7.prototype={}
B.Bc.prototype={
ani(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.HV(d,e))
x.am(0)},
ajv(d){var x
if((this.b.b&4)!==0)throw A.n(B.ckT())
x=A.cd(d)
x.toString
this.a.send(x)},
zJ(d,e,f){return this.bvv(0,e,f)},
bvv(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$zJ=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.ckT())
u.am(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$zJ,w)},
$ickS:1}
B.vY.prototype={}
B.M0.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.M0&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.Hv.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hv&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hx(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HV.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HV&&e.a===this.a&&e.b===this.b},
gH(d){return A.hx([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.My.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibK:1}
B.Mx.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aBB.prototype={
gkQ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.axN(w,x)}return v},
aPU(d){d.iU(0,new B.aBF(this),new B.aBG(this),y.a)}}
B.axN.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aL_(0)}}
B.akH.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibK:1}
B.z5.prototype={
K(){return"RTCSignalingState."+this.b}}
B.W1.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.z3.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oJ.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.agB.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.z4.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b_f.prototype={}
B.TT.prototype={}
B.JT.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aVc.prototype={}
B.KQ.prototype={}
B.W2.prototype={}
B.ckd.prototype={}
B.agz.prototype={}
B.KR.prototype={}
B.KP.prototype={}
B.b_r.prototype={}
B.W3.prototype={}
B.b_w.prototype={}
B.Ey.prototype={}
B.Yd.prototype={}
B.W4.prototype={}
B.W6.prototype={
azS(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.W6(x,w,v)},
bwn(d){return this.azS(null,d,null,null)},
l(d){var x=this
return A.ai(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Lz)","bY(KQ)","bY(W4)","bY(oJ)","~(@)","pS(@)","KP(aK)","at<o,@>(KR)","bY(ckS)","~(vY)"])
B.b5W.prototype={
$0(){return J.cF1(this.a.bn())},
$S:1}
B.b5X.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bD(v)
this.b.e9(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cel.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ae.eY(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cek.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aDa.prototype={
$1(d){if(d==null)return null
return A.bC(J.m(d))},
$S:109}
B.bk7.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bk6())},
$S:0}
B.bk6.prototype={
$0(){},
$S:0}
B.bjW.prototype={
$1(d){this.a.yo("candidat_ice",d,!1)},
$S:170}
B.bjX.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjV(x))},
$S:0}
B.bjV.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjY.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjZ.prototype={
$0(){},
$S:0}
B.bk_.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjU(x,w))},
$S:33}
B.bjU.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bk0.prototype={
$1(d){},
$S:236}
B.bk1.prototype={
$1(d){this.a.yu()},
$S:33}
B.bjy.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yo("annule",C.aX,!1)
x.mE(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bjB.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bjC.prototype={
$1(d){this.a.yo("candidat_ice",d,!1)},
$S:170}
B.bjD.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjA(x))},
$S:0}
B.bjA.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjE.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjF.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bjG.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjz(x,w))},
$S:33}
B.bjz.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjH.prototype={
$1(d){},
$S:236}
B.bjI.prototype={
$1(d){this.a.yu()},
$S:33}
B.bk3.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Yr()},
$S:37}
B.bk4.prototype={
$1(d){this.a.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bjx.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjS.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjT.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bjP.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aL(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bjQ.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bjR.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bA()},
$S:9}
B.bk2.prototype={
$1(d){return A.z(y.N,y.z)},
$S:238}
B.bjt.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bjq.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bjr.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bjs.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bjw.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bjp.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.dy,x,x,x),v=this.a,u=A.cX(A.c(v,x,x,x,x,x,C.dy,x,x,x),x,C.w,x,x,x,C.I)
return A.bB(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bjn(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bjo(v,d),x,x)],y.p),D.tj,u,x,w)},
$S:8}
B.bjn.prototype={
$0(){return A.N(this.a,!1).bA()},
$S:0}
B.bjo.prototype={
$0(){var x,w,v=null
A.xg(new A.r4(this.a))
x=this.b
A.N(x,!1).bA()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.E(A.K(v,v,v,v,v,C.k,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bju.prototype={
$0(){},
$S:0}
B.bjv.prototype={
$0(){},
$S:0}
B.bjK.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.Ji()},
$S:0}
B.bjL.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.Jl()},
$S:0}
B.bjM.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.IX()},
$S:0}
B.bjN.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).R6().br(0,new B.bjJ(x),y.H)},
$S:0}
B.bjJ.prototype={
$1(d){return this.a.aud()},
$S:6}
B.bjO.prototype={
$1(d){return A.eA(!0,A.A(this.a,C.n,C.i,C.H),C.S,!0)},
$S:76}
B.bk5.prototype={
$2(d,e){if(!d)this.a.Mk()},
$S:206}
B.c_5.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cv8(A.V(u,u,C.m,u,u,new A.Z(u,u,A.bd(C.r.aK(t*(1-s)),C.z,3),u,u,u,C.aM),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.m,u,u,new A.Z(u,u,A.bd(C.r,C.z,2),u,u,u,C.aM),u,w,u,u,u,u,u,w)
e.toString
return A.el(C.a3,A.a([s,w,e],y.p),C.k,C.bh,u)},
$S:1225}
B.ceP.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aF(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1226}
B.b4C.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4D.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gO(x):null
if(w!=null)this.a.aZT(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4E.prototype={
$1(d){var x
if(d===D.RS){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4B.prototype={
$0(){var x=this.a
if(x.ay){x.EV()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aGv.prototype={
$1(d){return this.a.abe()},
$S:24}
B.aGw.prototype={
$0(){var x=this.a
if(!x.e)x.Ja()},
$S:0}
B.cfz.prototype={
$1(d){return d.length!==0},
$S:5}
B.aVs.prototype={
$1(d){return this.a.push(B.cjE(d))},
$S:24}
B.aVt.prototype={
$1(d){return this.a.push(B.cjE(d))},
$S:24}
B.aVp.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aVq.prototype={
$1(d){},
$S:26}
B.aVr.prototype={
$1(d){},
$S:26}
B.aVe.prototype={
$0(){return!1},
$S:39}
B.aVf.prototype={
$0(){return!1},
$S:39}
B.aVg.prototype={
$1(d){J.fZ(d,new B.aVd(this.a))},
$S:170}
B.aVd.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:51}
B.b_i.prototype={
$1(d){},
$S:26}
B.b_j.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KQ(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.b_k.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cZz(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cnl())switch(w.cx.a){case 0:w.cy=D.RX
break
case 1:w.cy=D.RY
break
case 3:w.cy=D.RZ
break
case 5:w.cy=D.RV
break
case 6:w.cy=D.RW
break
case 7:w.cy=D.xp
break
default:break}},
$S:34}
B.b_l.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cZA(w.iceGatheringState)},
$S:34}
B.b_m.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d18(w.signalingState)},
$S:34}
B.b_n.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d0v(w.connectionState)},
$S:34}
B.b_o.prototype={
$1(d){},
$S:34}
B.b_p.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cjE(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aK>"))
v=J.cy(w,new B.b_h(v),y.h)
u.$1(new B.W4(A.G(v,!0,v.$ti.i("aD.E")),x))}},
$S:26}
B.b_h.prototype={
$1(d){return new B.pS(d,d.id,this.a.as)},
$S:z+7}
B.b_q.prototype={
$2(d,e){var x,w,v=y.M.a(A.GU(d)),u=A.z(y.N,y.z)
for(x=v.gdA(v),x=x.ga1(x);x.u();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Yd(d.id,d.type,u))},
$S:1227}
B.b_u.prototype={
$1(d){var x,w="id",v=y.f.a(A.GU(d)),u=J.ds(v)
if(u.af(v,w))u.j(v,w,C.h.D(A.i9(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.KP(x)},
$S:z+8}
B.b_t.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GU(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bA(j)
x=d.maxFramerate
x=x==null?o:A.bA(x)
w=d.minBitrate
w=w==null?o:A.bA(w)
v=d.numTemporalLayers
v=v==null?o:A.bA(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bA(t)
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
k=B.cAt(p.h(0,"priority"))
l=k==null?D.xq:k
this.a.push(new B.KR(q,r,s,u,t,v,w,x,j,l,B.cAt(p.h(0,"networkPriority"))))},
$S:24}
B.b_s.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bA(v)
u=d.parameters
u=u==null?s:A.GU(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agz())},
$S:24}
B.b_v.prototype={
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
x=$.cEG()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cfJ.prototype={
$1(d){return J.id(self.window.navigator.userAgent,A.bG(d,!1,!1))},
$S:5}
B.b_B.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].Z(0)
C.c.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.alP(t)
v=y.bU.c
w.push(A.i7(t,"canplay",new B.b_x(x),!1,v))
w.push(A.i7(t,"resize",new B.b_y(x),!1,v))
w.push(A.i7(t,"error",new B.b_z(t),!1,v))
w.push(A.i7(t,"ended",new B.b_A(),!1,v))
return t},
$S:172}
B.b_x.prototype={
$1(d){this.a.awR()},
$S:24}
B.b_y.prototype={
$1(d){this.a.awR()},
$S:24}
B.b_z.prototype={
$1(d){var x,w,v=this.a.error
A.qO("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.N_.h(0,A.aC(v,"code"))
x.toString
w=!J.r(A.aC(v,"message"),"")?A.aC(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.oD(x,C.MZ.h(0,A.aC(v,"code")),w,null))},
$S:23}
B.b_A.prototype={
$1(d){},
$S:24}
B.b_C.prototype={
$0(){},
$S:0}
B.b_E.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b_D.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aPg("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bn(A.V(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1228}
B.aOp.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glJ(w),new B.aOo(v),w.gtT())},
$S:0}
B.aOo.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.asF()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bnY.prototype={
$1(d){},
$S:25}
B.aFn.prototype={
$1(d){this.a.de(0,this.b)},
$S:26}
B.aFo.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.My("Failed to connect WebSocket"))
else this.b.ani(1006,"error")},
$S:26}
B.aFp.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cQ("data")
if(typeof x==="string")w.b=new B.M0(A.bO(x))
else if(typeof x==="object"&&A.csb(y.m.a(x),"ArrayBuffer"))w.b=new B.Hv(A.K2(y.R.a(x),0,null))
else throw A.n(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bn())},
$S:23}
B.aFq.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.de(0,this.b)
this.b.ani(d.code,d.reason)},
$S:26}
B.aBF.prototype={
$1(d){var x=d.b,w=this.a
new A.dd(x,A.y(x).i("dd<1>")).di(new B.aBC(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dd(x,A.y(x).i("dd<1>")).bFt(new B.aBD(d),new B.aBE(w,d))
w.f.dz(0)},
$S:z+10}
B.aBC.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.M0
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.Hv
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.HV){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aBD.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.ckT())
s=A.cd(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ajv(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ajv(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b7("Cannot send "+J.aO(d).l(0))
throw A.n(t)}}catch(r){if(!(A.ae(r) instanceof B.Mx))throw r}},
$S:18}
B.aBE.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zJ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.Mx))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aBG.prototype={
$1(d){var x,w=d instanceof A.Z0?d:new B.akH(J.m(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hr(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:34};(function aliases(){var x=B.Ix.prototype
x.aL_=x.am
x=B.a7a.prototype
x.aOY=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0x.prototype,"gawJ","awK",2)
w(v,"gatR","Mk",0)
w(v,"gauc","aud",1)
w(v,"gam9","UV",0)
w(v,"gam8","UU",0)
w(v,"gam6","Cg",0)
w(v,"gam7","Ji",0)
w(v,"gamb","UW",0)
w(v,"gasO","bed",1)
x(v=B.aa5.prototype,"gbj4","bj5",6)
w(v,"gbh3","abe",1)
w(B.W5.prototype,"gdG","m",0)
w(B.W8.prototype,"gbcH","bcI",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Ix,B.aD8,B.Lz,B.aap,B.b4A,B.aa5,B.ae3,B.b_f,B.TT,B.JT,B.aVc,B.W2,B.W3,B.b_w,B.aj7,B.a1j,B.aj6,B.Bc,B.vY,B.My,B.akH,B.KQ,B.ckd,B.agz,B.KR,B.KP,B.b_r,B.Ey,B.Yd,B.W4,B.W6])
v(B.XO,A.hf)
w(A.Bn,[B.b5W,B.cek,B.bk7,B.bk6,B.bjX,B.bjV,B.bjY,B.bjZ,B.bjU,B.bjy,B.bjB,B.bjD,B.bjA,B.bjE,B.bjF,B.bjz,B.bjx,B.bjS,B.bjT,B.bjP,B.bjQ,B.bjt,B.bjq,B.bjr,B.bjs,B.bjw,B.bjn,B.bjo,B.bju,B.bjv,B.bjK,B.bjL,B.bjM,B.bjN,B.b4B,B.aGw,B.aVe,B.aVf,B.b_C,B.b_E,B.aOp,B.aOo,B.aBE])
w(A.r5,[B.b5X,B.cel,B.aDa,B.bjW,B.bk_,B.bk0,B.bk1,B.bjC,B.bjG,B.bjH,B.bjI,B.bk3,B.bk4,B.bjR,B.bk2,B.bjp,B.bjJ,B.bjO,B.ceP,B.b4C,B.b4D,B.b4E,B.aGv,B.cfz,B.aVs,B.aVt,B.aVp,B.aVq,B.aVr,B.aVg,B.b_i,B.b_j,B.b_k,B.b_l,B.b_m,B.b_n,B.b_o,B.b_p,B.b_h,B.b_u,B.b_t,B.b_s,B.b_v,B.cfJ,B.b_B,B.b_x,B.b_y,B.b_z,B.b_A,B.bnY,B.aFn,B.aFo,B.aFp,B.aFq,B.aBF,B.aBC,B.aBD,B.aBG])
w(A.a2,[B.xx,B.O1,B.W7])
w(A.a4,[B.a0x,B.a7a,B.W8])
w(A.QS,[B.bk5,B.c_5,B.aVd,B.b_q,B.b_D])
w(A.a1,[B.an9,B.a_g,B.A5])
v(B.asp,B.a7a)
v(B.b_g,B.b_f)
v(B.pS,B.TT)
v(B.aex,B.JT)
v(B.TS,B.aVc)
v(B.agy,B.W2)
v(B.agA,B.W3)
v(B.cke,B.b_w)
v(B.W5,A.dJ)
w(B.aj7,[B.acJ,B.aBB])
w(B.vY,[B.M0,B.Hv,B.HV])
v(B.Mx,B.My)
v(B.axN,B.Ix)
w(A.aoT,[B.z5,B.W1,B.z3,B.oJ,B.agB,B.z4])
x(B.a7a,A.eC)})()
A.axn(b.typeUniverse,JSON.parse('{"Ix":{"eI":["1"]},"XO":{"hf":["1","2"],"hf.S":"1","hf.T":"2"},"O1":{"a2":[],"p":[]},"xx":{"a2":[],"p":[]},"a0x":{"a4":["xx"]},"an9":{"a1":[],"p":[]},"a_g":{"a1":[],"p":[]},"A5":{"a1":[],"p":[]},"asp":{"a4":["O1"]},"pS":{"TT":[]},"aex":{"JT":[]},"agy":{"W2":[]},"agA":{"W3":[]},"W5":{"dJ":["W6"],"aZ":[]},"W7":{"a2":[],"p":[]},"W8":{"a4":["W7"]},"a1j":{"eI":["1"]},"Bc":{"ckS":[]},"M0":{"vY":[]},"Hv":{"vY":[]},"HV":{"vY":[]},"My":{"bK":[]},"Mx":{"bK":[]},"axN":{"eI":["@"]},"akH":{"bK":[]}}'))
A.cwH(b.typeUniverse,JSON.parse('{"Ix":1,"a1j":1,"aj7":1}'))
var y=(function rtii(){var x=A.az
return{b:x("Bc"),L:x("bK"),_:x("aw<@>"),x:x("aw<~>"),T:x("C<at<o,R>>"),t:x("C<at<o,@>>"),Q:x("C<JT>"),B:x("C<agz>"),O:x("C<KR>"),o:x("C<Yd>"),d:x("C<k5<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<af?>"),m:x("aK"),M:x("Tx<af?,af?>"),l:x("J<aK>"),F:x("J<at<o,@>>"),J:x("J<Yd>"),j:x("J<@>"),I:x("J<x>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("TT"),G:x("JT"),h:x("pS"),R:x("rB"),a:x("bY"),K:x("af"),W:x("KP"),Y:x("W2"),e:x("W3"),v:x("Ey"),Z:x("aj6<af?>"),N:x("o"),i:x("th"),k:x("fY"),D:x("vY"),U:x("ad<o>"),g:x("dl<Lz>"),n:x("dl<~>"),V:x("bw<Bc>"),u:x("bw<@>"),w:x("bw<~>"),bU:x("a0E<aK>"),C:x("qE<aK>"),cF:x("aM<Bc>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("Gt"),y:x("R"),z:x("@"),S:x("x"),A:x("aK?"),cO:x("at<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tj=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.aht=new B.aap(C.bZ)
D.ani=new A.T(8,20,8,20)
D.ath=new A.dz(1,C.aR,C.yf,null)
D.E5=new A.ac(57639,"MaterialIcons",null,!1)
D.awv=new A.ac(58337,"MaterialIcons",null,!1)
D.aww=new A.ac(58341,"MaterialIcons",null,!1)
D.awE=new A.ac(58721,"MaterialIcons",null,!0)
D.awJ=new A.ac(58888,"MaterialIcons",null,!1)
D.awK=new A.ac(59048,"MaterialIcons",null,!1)
D.awL=new A.ac(59049,"MaterialIcons",null,!1)
D.az5=new A.ay(C.uR,null,C.f,null,null)
D.az4=new A.ay(C.uR,28,C.f,null,null)
D.awR=new A.ac(61044,"MaterialIcons",null,!1)
D.azm=new A.ay(D.awR,null,C.f,null,null)
D.Eg=new A.ac(58923,"MaterialIcons",null,!1)
D.azo=new A.ay(D.Eg,null,C.f,null,null)
D.azn=new A.ay(D.Eg,20,C.f,null,null)
D.aO4=A.a(x([1,2,4,8,16]),A.az("C<x>"))
D.Hp=A.a(x([]),y.Q)
D.Nq=new A.fV("FlutterWebRTC.Method",C.bz,null)
D.bb4=new B.oJ(0,"RTCIceConnectionStateNew")
D.bb5=new B.oJ(1,"RTCIceConnectionStateChecking")
D.bb6=new B.oJ(2,"RTCIceConnectionStateCompleted")
D.bb7=new B.oJ(3,"RTCIceConnectionStateConnected")
D.bb8=new B.oJ(4,"RTCIceConnectionStateCount")
D.RS=new B.oJ(5,"RTCIceConnectionStateFailed")
D.bb9=new B.oJ(6,"RTCIceConnectionStateDisconnected")
D.RT=new B.oJ(7,"RTCIceConnectionStateClosed")
D.RU=new B.W1(0,"RTCIceGatheringStateNew")
D.bba=new B.W1(1,"RTCIceGatheringStateGathering")
D.bbb=new B.W1(2,"RTCIceGatheringStateComplete")
D.xp=new B.z3(0,"RTCPeerConnectionStateClosed")
D.RV=new B.z3(1,"RTCPeerConnectionStateFailed")
D.RW=new B.z3(2,"RTCPeerConnectionStateDisconnected")
D.RX=new B.z3(3,"RTCPeerConnectionStateNew")
D.RY=new B.z3(4,"RTCPeerConnectionStateConnecting")
D.RZ=new B.z3(5,"RTCPeerConnectionStateConnected")
D.S_=new B.z4(0,"veryLow")
D.xq=new B.z4(1,"low")
D.S0=new B.z4(2,"medium")
D.S1=new B.z4(3,"high")
D.bbc=new B.z5(0,"RTCSignalingStateStable")
D.bbd=new B.z5(1,"RTCSignalingStateHaveLocalOffer")
D.bbe=new B.z5(2,"RTCSignalingStateHaveRemoteOffer")
D.bbf=new B.z5(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbg=new B.z5(4,"RTCSignalingStateHaveRemotePrAnswer")
D.S2=new B.z5(5,"RTCSignalingStateClosed")
D.bbh=new B.W6(0,0,0)
D.xr=new B.agB(0,"RTCVideoViewObjectFitContain")
D.S3=new B.agB(1,"RTCVideoViewObjectFitCover")
D.yH=new A.B(!0,C.aW,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bjV=new A.B(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cm5=null
$.cvC=!1
$.ctO=1
$.d1z=A.X(["very-low",D.S_,"low",D.xq,"medium",D.S0,"high",D.S1],y.N,A.az("z4"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d5q","aAY",()=>new B.b_g())
x($,"d3s","cnl",()=>C.d.q(A.aC(A.aC(A.aC(A.cn_(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"daB","cEG",()=>A.X([D.S_,"very-low",D.xq,"low",D.S0,"medium",D.S1,"high"],A.az("z4"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"quApzZpY+voLJwHcOiiBEPoOAgo=");