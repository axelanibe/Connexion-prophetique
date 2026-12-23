((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Io:function Io(){},XZ:function XZ(d){this.$ti=d},b5u:function b5u(d){this.a=d},b5v:function b5v(d,e){this.a=d
this.b=e},
cwJ(d){var x
A.azp()
if(d.length===0)return
x=A.cb(new B.cc5(d))
self.window.addEventListener("beforeunload",x)
$.ck1=new B.cc4(x)},
cc5:function cc5(d){this.a=d},
cc4:function cc4(d){this.a=d},
aCi(d){var x,w,v=new B.aCj(),u=J.R(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.aj(u.h(d,"appele_id"))
A.aj(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCh(t,x,w)},
cij(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hx(t,y.N,y.z):C.aJ
if(u.h(d,"cree_le")!=null)A.bu(J.n(u.h(d,"cree_le")))
return new B.LD(s,x,w,v)},
cES(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.agO
x=A.a([],y.t)
for(r=J.a8(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gF(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hx(s,u,t))}return new B.aah(x)},
cxG(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nZ(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ate(w,v)},
cTX(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atj(u,A.hs(w)?w:null,v)},
aCh:function aCh(d,e,f){this.a=d
this.c=e
this.w=f},
aCj:function aCj(){},
LD:function LD(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aah:function aah(d){this.a=d},
azw(d){return B.cV0(d)},
cV0(d){var x=0,w=A.k(y.y),v
var $async$azw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azw,w)},
cgI(d,e,f,g,h,i,j,k,l,m){return new B.rt(f,m,h,l,i,d,j,k,e,g,null)},
ctC(d,e,f,g,h,i,j,k,l,m,n){return new B.amD(e,g,f,d,n,k,j,i,h,l,m,null)},
cvD(d,e){var x=null
return new A.I(C.oW,A.d(d.toUpperCase(),x,2,C.R,x,x,A.t(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a0,x,x),x)},
rt:function rt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0q:function a0q(d,e){var _=this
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
bjf:function bjf(d){this.a=d},
bje:function bje(){},
bj3:function bj3(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj5:function bj5(d){this.a=d},
bj6:function bj6(){},
bj7:function bj7(d){this.a=d},
bj1:function bj1(d,e){this.a=d
this.b=e},
bj8:function bj8(){},
bj9:function bj9(d){this.a=d},
biG:function biG(d){this.a=d},
biJ:function biJ(d){this.a=d},
biK:function biK(d){this.a=d},
biL:function biL(d){this.a=d},
biI:function biI(d){this.a=d},
biM:function biM(d){this.a=d},
biN:function biN(d){this.a=d},
biO:function biO(d){this.a=d},
biH:function biH(d,e){this.a=d
this.b=e},
biP:function biP(){},
biQ:function biQ(d){this.a=d},
bjb:function bjb(d){this.a=d},
bjc:function bjc(d){this.a=d},
biF:function biF(d){this.a=d},
bj_:function bj_(d){this.a=d},
bj0:function bj0(d){this.a=d},
biX:function biX(d,e){this.a=d
this.b=e},
biY:function biY(d){this.a=d},
biZ:function biZ(d){this.a=d},
bja:function bja(){},
biB:function biB(d,e){this.a=d
this.b=e},
biy:function biy(d,e){this.a=d
this.b=e},
biz:function biz(d){this.a=d},
biA:function biA(d,e){this.a=d
this.b=e},
biE:function biE(d){this.a=d},
bix:function bix(d){this.a=d},
biv:function biv(d){this.a=d},
biw:function biw(d,e){this.a=d
this.b=e},
biC:function biC(){},
biD:function biD(){},
biS:function biS(d){this.a=d},
biT:function biT(d){this.a=d},
biU:function biU(d){this.a=d},
biV:function biV(d){this.a=d},
biR:function biR(d){this.a=d},
biW:function biW(d){this.a=d},
bjd:function bjd(d){this.a=d},
amD:function amD(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_8:function a_8(d,e){this.c=d
this.a=e},
zW:function zW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
O6:function O6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
arT:function arT(d,e){var _=this
_.d=$
_.dd$=d
_.aZ$=e
_.c=_.a=null},
bX0:function bX0(d,e){this.a=d
this.b=e},
a71:function a71(){},
cYu(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a8(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gF(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bh(j,"video/"))m=C.c.bI(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bf(k.h(0,"bytesSent"))
n=l==null?d:C.f.B(l)
l=A.bf(k.h(0,"packetsSent"))
o=l==null?d:C.f.B(l)
u=A.bf(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bf(k.h(0,"frameWidth"))
v=l==null?d:C.f.B(l)
l=A.bf(k.h(0,"frameHeight"))
w=l==null?d:C.f.B(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bf(k.h(0,a2))
p=l==null?d:C.f.B(l)
r=A.bf(k.h(0,"jitter"))
if(r==null)r=d
i=A.bf(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bf(k.h(0,a2))
q=l==null?d:C.f.B(l)
s=A.bf(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bf(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bf(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.f.B(l)
l=A.bf(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.f.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Z(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cwT(d){var x=new B.ccx(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.au(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ccx:function ccx(){},
b4e:function b4e(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4g:function b4g(d){this.a=d},
b4h:function b4h(d){this.a=d},
b4i:function b4i(d){this.a=d},
b4f:function b4f(d){this.a=d},
aa_:function aa_(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFC:function aFC(d){this.a=d},
aFD:function aFD(d){this.a=d},
cxa(d){var x=y.U,w=A.H(new A.ad(A.a(d.split(" "),y.s),new B.cdh(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaL(w),0)).toUpperCase()},
cdh:function cdh(){},
adO:function adO(){this.a=null},
aR9:function aR9(d){this.a=d},
aZO:function aZO(){},
q0:function q0(d,e){this.e=d
this.b=e},
aUD:function aUD(d){this.a=d},
aUE:function aUE(d){this.a=d},
cht(d){var x=new B.aeg(d)
x.aPw(d)
return x},
aeg:function aeg(d){this.d=d
this.c=null},
aUA:function aUA(d){this.a=d},
aUB:function aUB(d){this.a=d},
aUC:function aUC(d){this.a=d},
TT:function TT(){},
aUo:function aUo(){},
aUp:function aUp(){},
aUq:function aUq(d){this.a=d},
aUn:function aUn(d){this.a=d},
cKr(d,e){var x=y.N
x=new B.agk(d,e,A.B(x,y.E),A.B(x,y.z))
x.aPG(d,e)
return x},
agk:function agk(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZQ:function aZQ(d){this.a=d},
aZR:function aZR(d){this.a=d},
aZS:function aZS(d){this.a=d},
aZT:function aZT(d){this.a=d},
aZU:function aZU(d){this.a=d},
aZV:function aZV(d){this.a=d},
aZW:function aZW(d){this.a=d},
aZX:function aZX(d){this.a=d},
aZP:function aZP(d){this.a=d},
aZY:function aZY(d){this.a=d},
cKu(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dw(x,A.a6(x).i("dw<1,aK>"))
x=J.d_(x,new B.b_1(),y.W)
return A.H(x,!0,x.$ti.i("aF.E"))},
cKt(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aM(x,new B.b_0(w))
return w},
cKs(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aM(x,new B.b__(w))
return w},
b_1:function b_1(){},
b_0:function b_0(d){this.a=d},
b__:function b__(d){this.a=d},
agm:function agm(d){this.a=d},
b_2:function b_2(){},
ci7:function ci7(d){this.a=d},
cWo(){return C.b.ou(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cdr())!==-1},
cdr:function cdr(){},
crC(){var x=A.a([],y.d),w=$.crD
$.crD=w+1
return new B.W8(w,x,D.bbx,$.ae())},
W8:function W8(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
b_8:function b_8(d){this.a=d},
b_4:function b_4(d){this.a=d},
b_5:function b_5(d){this.a=d},
b_6:function b_6(d){this.a=d},
b_7:function b_7(){},
cpn(d,e,f,g){var x,w={}
w.a=d
x=new B.act(g.i("act<0>"))
x.aPd(e,f,w,g)
return x},
act:function act(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNA:function aNA(d,e){this.a=d
this.b=e},
aNz:function aNz(d){this.a=d},
a18:function a18(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnh:function bnh(){},
aiT:function aiT(d){this.b=this.a=$
this.$ti=d},
aiU:function aiU(){},
cg8(d,e){return B.cDT(d,e)},
cDT(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cg8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a36("ws")&&!d.a36("wss"))throw A.p(A.fY(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B3(r,A.iB(null,null,null,!1,y.D))
u=new A.aL($.aR,y.cF)
p=new A.bw(u,y.V)
if(J.r(r.readyState,1))p.d8(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.MJ("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qS(r,"open",!1,y.C).gP(0).bi(0,new B.aEw(p,q),y.H)
t=y.C
s=y.H
new A.qS(r,"error",!1,t).gP(0).bi(0,new B.aEx(p,q),s)
A.ii(r,"message",new B.aEy(q),!1,y.m)
new A.qS(r,"close",!1,t).gP(0).bi(0,new B.aEz(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cg8,w)},
B3:function B3(d,e){this.a=d
this.b=e},
aEw:function aEw(d,e){this.a=d
this.b=e},
aEx:function aEx(d,e){this.a=d
this.b=e},
aEy:function aEy(d){this.a=d},
aEz:function aEz(d,e){this.a=d
this.b=e},
ciQ(){return new B.MI("Connection Closed")},
vW:function vW(){},
M7:function M7(d){this.a=d},
Hm:function Hm(d){this.a=d},
HO:function HO(d,e){this.a=d
this.b=e},
MJ:function MJ(d){this.a=d},
MI:function MI(d){this.a=d},
cDh(d){var x=null,w=$.aR,v=new B.aiT(y.Z),u=y.X,t=A.iB(x,x,x,!0,u),s=A.iB(x,x,x,!0,u)
v.a=B.cpn(new A.df(s,A.x(s).i("df<1>")),new A.OB(t),!0,u)
v.b=B.cpn(new A.df(t,A.x(t).i("df<1>")),new A.OB(s),!1,u)
v=new B.aAO(new A.bw(new A.aL(w,y.d4),y.w),v)
v.aOY(d)
return v},
aAO:function aAO(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aAS:function aAS(d){this.a=d},
aAP:function aAP(d){this.a=d},
aAQ:function aAQ(d){this.a=d},
aAR:function aAR(d,e){this.a=d
this.b=e},
aAT:function aAT(d){this.a=d},
axi:function axi(d,e){this.b=d
this.a=e},
akw:function akw(d){this.a=d},
cVZ(d){switch(d){case"new":return D.bbk
case"checking":return D.bbl
case"connected":return D.bbn
case"completed":return D.bbm
case"failed":return D.RT
case"disconnected":return D.bbp
case"closed":return D.RU
case"count":return D.bbo}return D.RU},
cW_(d){switch(d){case"new":return D.RV
case"gathering":return D.bbq
case"complete":return D.bbr}return D.RV},
cYN(d){switch(d){case"stable":return D.bbs
case"have-local-offer":return D.bbt
case"have-local-pranswer":return D.bbv
case"have-remote-offer":return D.bbu
case"have-remote-pranswer":return D.bbw
case"closed":return D.S3}return D.S3},
cY4(d){switch(d){case"new":return D.RY
case"connecting":return D.RZ
case"connected":return D.S_
case"closed":return D.xn
case"disconnected":return D.RX
case"failed":return D.RW}return D.xn},
cy8(d){if(d==null)return null
return $.cZe.h(0,d)},
yX:function yX(d,e){this.a=d
this.b=e},
W4:function W4(d,e){this.a=d
this.b=e},
yV:function yV(d,e){this.a=d
this.b=e},
oP:function oP(d,e){this.a=d
this.b=e},
yW:function yW(d,e){this.a=d
this.b=e},
aZN:function aZN(){},
TV:function TV(){},
JQ:function JQ(){},
aUm:function aUm(){},
KV:function KV(d,e,f){this.a=d
this.b=e
this.c=f},
W5:function W5(){},
ci6:function ci6(){},
agl:function agl(){},
KW:function KW(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
KU:function KU(){},
aZZ:function aZZ(d){this.d=d},
W6:function W6(){},
b_3:function b_3(){},
Eo:function Eo(d,e){this.a=d
this.b=e},
Yo:function Yo(d,e){this.b=d
this.d=e},
W7:function W7(d,e){this.b=d
this.c=e},
W9:function W9(d,e,f){this.a=d
this.b=e
this.c=f},
cks(){var x=0,w=A.k(y.H),v
var $async$cks=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cks,w)},
ch8(d){var x=0,w=A.k(y.y)
var $async$ch8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.p("The is not a video track => "+d.k(0))
throw A.p("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$ch8,w)},
aeB(d){var x=0,w=A.k(y.H),v
var $async$aeB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bab("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$aeB)
case 2:return A.i(null,w)}})
return A.j($async$aeB,w)},
aWv(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hx(y.f.a(A.GN(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a_2(0,u),$async$aWv)
case 5:case 4:v=A.dT(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWv,w)},
bab(d,e,f,g){return B.cNX(d,e,f,g,f.i("0?"))},
cNX(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$bab=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.baa(),$async$bab)
case 3:v=D.Ns.ck(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bab,w)},
baa(){var x=0,w=A.k(y.H),v,u
var $async$baa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.ctm?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Ns.ck("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$baa)
case 4:$.ctm=!0
case 3:return A.i(null,w)}})
return A.j($async$baa,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Io.prototype={
E(d,e){this.a.E(0,e)},
e4(d,e){this.a.e4(d,e)},
aw(d){return this.a.aw(0)},
$ieQ:1}
B.XZ.prototype={
ic(d){var x=A.cJ("subscription"),w=A.iB(new B.b5u(x),null,null,!0,this.$ti.y[1])
x.b=d.io(new B.b5v(this,w),w.gtX(w),w.gtJ())
return new A.df(w,A.x(w).i("df<1>"))}}
B.aCh.prototype={}
B.LD.prototype={}
B.aah.prototype={}
B.rt.prototype={
O(){return new B.a0q(A.b4(y.N),C.Y)}}
B.a0q.prototype={
W(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b4e(B.crC(),B.crC())
o.d!==$&&A.b1()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.aa_(new A.dr(n,n,y.g),new A.dr(n,n,y.n))
o.e!==$&&A.b1()
o.e=v
x.ch=new B.bjf(o)
o.fy=!0
o.fx!==$&&A.b1()
o.fx=new B.adO()
u=w.x
if(u!=null){t=$.i0()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.i0()
t=o.r
s=w.e
q=w.d
p=w.f
u.bwS(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.Uw()
return}if(x.f)o.VP()
o.t9()},
VP(){var x=0,w=A.k(y.H),v,u=this,t
var $async$VP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wO("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$VP)
case 3:case 1:return A.i(v,w)}})
return A.j($async$VP,w)},
m(){var x=this,w=x.cy
if(w!=null)w.V(0)
w=x.db
if(w!=null)w.V(0)
w=x.dx
if(w!=null)w.V(0)
w=x.dy
if(w!=null)w.V(0)
w=x.fr
if(w!=null)w.V(0)
w=x.fx
w===$&&A.e()
w.d7()
if(x.fy)w.h9()
w=$.i0()
if(!(w.w&&w.a===x.r&&!x.y)){A.azp()
w=x.d
w===$&&A.e()
w.h9()
w=x.e
w===$&&A.e()
w.Ft()}x.a4()},
Uw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Uw=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ai()
s.w=o.gno()
o=$.i0()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.oP(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aB(o,0,!1).dB(m)}B.cwJ(s.r)
u=4
s.a.toString
o=$.ai()
x=7
return A.c(o.c6("/messagerie/appels/"+s.r+"/signaux"),$async$Uw)
case 7:r=e
for(o=J.a8(r),m=s.f;o.u();){q=o.gF(o)
p=B.cij(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mi(A.b("Appel termin\xe9"))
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
break}n.f=new B.bj3(s)
n.r=new B.bj4(s)
n.w=new B.bj5(s)
s.z=!0
if(o)s.l(new B.bj6())
s.dx=A.fC(C.c6,new B.bj7(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c7(n,A.x(n).i("c7<1>")).d3(s.gawf())
o=o.w
s.fr=new A.c7(o,A.x(o).i("c7<1>")).d3(new B.bj8())
s.cy=A.fC(C.et,new B.bj9(s))
s.yr()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Uw,w)},
aYz(){var x=this.db
if(x!=null)x.V(0)
this.db=A.dg(C.eu,new B.biG(this))},
t9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$t9)
case 10:r=e
j=s.r=B.aCi(r).a
x=8
break
case 9:i=$.ai()
x=11
return A.c(i.FZ(j.c),$async$t9)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.i0()
i.bww(j)
B.cwJ(s.r)
if(s.a.f)i.a0G()
q=B.aCi(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mi(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ai()
s.w=j.gno()
g="ice"
s.a.toString
j=$.ai()
p=j.a1H()
o=s.Ln()
x=12
return A.c(p,$async$t9)
case 12:n=e
m=B.cES(n)
x=15
return A.c(o,$async$t9)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.biJ(s))
x=16
return A.c(A.fp(C.oF,null,y.z),$async$t9)
case 16:if(s.c==null){x=1
break}s.mi(null)
x=1
break
case 14:s.aYz()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.x3(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$t9)
case 17:j.f=new B.biK(s)
j.r=new B.biL(s)
j.w=new B.biM(s)
if(s.c==null){x=1
break}s.l(new B.biN(s))
i.bE_()
s.dx=A.fC(C.c6,new B.biO(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c7(i,A.x(i).i("c7<1>")).d3(s.gawf())
i=j.w
s.fr=new A.c7(i,A.x(i).i("c7<1>")).d3(new B.biP())
s.a.toString
i=$.ai()
l=i.b
if(l!=null&&J.aD(l)!==0){s.a.toString
$.ai()
j.a02(C.c.jr("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.fC(C.et,new B.biQ(s))
s.yr()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.pj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aED(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cR?k.a:s.b9i(g)
j.C(y.q).f.I(A.T(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mi(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t9,w)},
b9i(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Ln(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Ln=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a7N(),$async$Ln)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.GZ(!1),$async$Ln)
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
return A.j($async$Ln,w)},
a7N(){var x=0,w=A.k(y.y),v,u=this
var $async$a7N=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azw(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7N,w)},
yr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ai()
x=7
return A.c(p.c6("/messagerie/appels/"+s.r+"/signaux"),$async$yr)
case 7:r=e
for(p=J.a8(r);p.u();){q=p.gF(p)
s.awg(B.cij(q))}u=2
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
return A.j($async$yr,w)},
awg(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Mp(d)
break
case"reponse":if(!t.a.f)return
v=B.cxG(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_1(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.bjb(t),y.a).fP(new B.bjc(t))
break
case"candidat_ice":u=B.cTX(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.ZS(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.JS()
break
case"refuse":t.mi(A.b("Appel refus\xe9"))
break
case"annule":t.mi(A.b("Appel annul\xe9"))
break
case"termine":t.mi(A.b("Appel termin\xe9"))
break}},
JS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$JS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qK(),$async$JS)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.biF(s))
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
return A.c(q.Fo(),$async$JS)
case 14:r=e
if(s.c!=null&&!s.y)s.W7("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mi(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$JS,w)},
Mp(d){return this.bi7(d)},
bi7(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Mp=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cxG(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qK(),$async$Mp)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bj_(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bj0(s))
$.i0().aCm("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fp(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Mp)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Yb()
s.W7("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mi(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Mp,w)},
Yb(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yb=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.V(0)
t=u.fx
t===$&&A.e()
t.d7()
u.l(new B.biX(u,!1))
t=$.i0()
t.bGo()
s=u.Q
t.agr(u.as,s)
B.cks()
case 1:return A.i(v,w)}})
return A.j($async$Yb,w)},
yk(d,e,f){return this.b_v(d,e,f)},
W7(d,e){return this.yk(d,e,!0)},
b_v(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$yk=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ai()
x=6
return A.c(s.aAe(t.r,e,d),$async$yk)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mi(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$yk,w)},
Me(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Me=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.V(0)
r=s.fx
r===$&&A.e()
r.d7()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ai()
x=9
return A.c(q.PJ(r,"termine"),$async$Me)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.azp()
$.i0().Hk()
r=s.c
if(r!=null)A.K(r,!1).bn()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Me,w)},
atG(){var x=this
if(!x.x||x.y)return
$.i0().bI0()
x.l(new B.biY(x))
$.aT.aJ$.push(new B.biZ(x))},
mi(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.V(0)
x=v.fx
x===$&&A.e()
x.d7()
x=v.r
if(x.length!==0){v.a.toString
w=$.ai()
w.PJ(x,"termine").fP(new B.bja())}if(d!=null&&v.c!=null)v.c.C(y.q).f.I(A.T(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.azp()
$.i0().Hk()
x=v.c
if(x!=null)A.K(x,!1).bn()},
UG(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UG=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a6Q(u),$async$UG)
case 2:if(v.c!=null)v.l(new B.biB(v,u))
$.i0().agr(v.as,u)
return A.i(null,w)}})
return A.j($async$UG,w)},
UF(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Ux(!v.as),$async$UF)
case 2:u=$.i0()
t=v.Q
u.agr(v.as,t)
return A.i(null,w)}})
return A.j($async$UF,w)},
Ux(d){return this.aRG(d)},
aRG(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ux=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.If(d),$async$Ux)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.pj().$1("Appel : haut-parleur impossible : "+A.aED(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.biy(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ux,w)},
C7(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$C7=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.EE(),$async$C7)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.T(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Tt(!0),$async$C7)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.biz(u))
$.i0().aCl(!0)
u.W7("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Tt(q),$async$C7)
case 7:if(u.c!=null)u.l(new B.biA(u,q))
$.i0().aCl(q)
case 1:return A.i(v,w)}})
return A.j($async$C7,w)},
J7(){var x=0,w=A.k(y.H),v=this,u
var $async$J7=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a_b(),$async$J7)
case 2:return A.i(null,w)}})
return A.j($async$J7,w)},
avk(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.i0()
if(w.x){u=A.b(v)
x=C.d.ak(w.cx.a,1e6)
return u+" "+(C.c.b4(C.d.k(C.d.ak(x,60)),2,"0")+":"+C.c.b4(C.d.k(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UH(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$UH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.I(A.T(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.EE(),$async$UH)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.T(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.biE(u))
$.i0().aCm("video")
u.W7("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$UH,w)},
IO(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$IO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.TO(),$async$IO)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c9(s)?A.b("Statistiques indisponibles pour cet appel."):B.cwT(s)
t=u.c
t.toString
x=4
return A.c(A.bP(null,null,!0,null,new B.bix(r),t,null,!0,y.H),$async$IO)
case 4:case 1:return A.i(v,w)}})
return A.j($async$IO,w)},
Ja(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ja=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.EK(),$async$Ja)
case 5:if(u.c!=null)u.l(new B.biC())
x=1
break
case 4:x=6
return A.c(t.AI(),$async$Ja)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.I(A.T(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.biD())
case 1:return A.i(v,w)}})
return A.j($async$Ja,w)},
bcE(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az5,u,u,new B.biS(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d6,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ay(x?D.aw3:D.avZ,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.biT(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d6,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az3,u,u,new B.biU(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d6,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayN,u,u,new B.biV(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d6,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dO(D.tQ,new B.biW(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oP(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ee(p,A.agn(o.e,!1,C.xp),C.y,!1,p,q.galI(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b2)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bm(A.y(A.a([new B.O6(x,v,u,56,p),C.U,B.cvD(x,22),C.u,A.d(q.avk(),p,p,p,p,p,D.yO,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.Eh(0,x)],y.p)
if(q.ch)x.push(A.e5(p,A.ir(A.N(12),A.agn(o.d,!0,C.xp),C.aH),160,p,p,16,16,110))
if(q.ch)x.push(A.e5(p,new A.ac(36,36,A.aI(!1,D.az4,C.l,p,C.p,p,p,p,p,q.galI(),p,A.cx(C.agL,p,p,p,p,C.P,C.cp,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.e5(p,new B.a_8(q.gatF(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.e5(24,B.ctC(q.ay,!0,v,o,q.galM(),q.galH(),q.galJ(),q.galK(),q.gasd(),q.gatl(),!0),p,p,0,0,p,p))
x=A.ef(C.bi,x,C.m,C.bl,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.e5(p,A.oF(A.agn(o.e,!1,C.qm),0),1,p,0,p,0,1))
if(q.x)v.push(A.e5(p,new B.a_8(q.gatF(),p),p,p,16,p,16,p))
o=B.cvD(q.a.e,24)
u=A.d(q.avk(),p,p,p,p,p,D.yO,C.a0,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bm(new B.O6(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.y(A.a([C.U,o,C.u,new A.I(C.oW,u,p),t,B.ctC(q.ay,!1,r,s,q.galM(),q.galH(),q.galJ(),q.galK(),q.gasd(),q.gatl(),q.x),C.U],x),C.n,C.h,C.j))
v=A.ef(C.bi,v,C.m,C.bl,p)
o=v}return A.KC(w,A.dl(p,C.k,A.e6(!0,o,C.P,!0),p,p),new B.bjd(q),y.K)}}
B.amD.prototype={
v(d){var x,w,v=this,u=null,t=A.N(28),s=A.a_(new B.zW(C.va,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aw5:D.aw6,q=A.b("Appel vid\xe9o")
r=A.a_(new B.zW(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.avP:D.avO
w=y.p
q=A.U(A.a([s,r,A.a_(new B.zW(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.j,u,u)
x=A.b("Plus")
return A.S(u,A.y(A.a([q,C.U,A.U(A.a([A.a_(new B.zW(C.Eg,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.zW(C.v3,!1,A.b("Terminer"),v.as,C.bE,u),1),D.asx],w),C.n,u,C.h,C.j,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.X(D.tQ,u,u,t,u,u,C.v),u,u,u,C.oV,D.amu,u,u,u)}}
B.a_8.prototype={
v(d){var x=null
return A.y(A.a([new A.ac(48,48,A.aI(!1,D.ayM,C.l,x,C.p,x,x,x,x,this.c,x,A.cx(C.ih,x,x,x,x,C.P,C.cp,x,x)),x),C.X,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.VX,x,x,x)],y.p),C.n,C.h,C.G)}}
B.zW.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.ih
if(!r)x=C.i
else x=u.d?C.k:C.i
r=u.f
w=r==null?0.4:1
v=A.cx(s,t,t,t,t,C.P,C.cp,t,t)
return A.oF(A.y(A.a([new A.ac(72,72,A.aI(!1,A.ay(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bkr,C.a0,t,t)],y.p),C.n,C.h,C.G),w)}}
B.O6.prototype={
O(){return new B.arT(null,null)}}
B.arT.prototype={
W(){var x,w=this
w.Z()
x=A.cB(null,A.cN(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.S3(0,!0)
w.d!==$&&A.b1()
w.d=x},
aS(d){var x,w
this.b8(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cN(0,0,x?1100:2400,0)
w.S3(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aO3()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jb(v,x,v,v,t):A.jb(C.z,v,A.d(B.cxa(u.c),v,v,v,v,v,A.t(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.hN(q,new B.bX0(w,s),u),v)}}
B.a71.prototype={
m(){var x=this,w=x.aZ$
if(w!=null)w.R(0,x.gej())
x.aZ$=null
x.a4()},
bN(){this.co()
this.ca()
this.ek()}}
B.b4e.prototype={
gaDV(){return this.e},
gaAO(){return this.c},
GZ(d){return this.bG4(!1)},
bG4(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jL(0),$async$GZ)
case 3:$.aAb()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.TT().Bg(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$GZ)
case 4:q=f
u.b=q
t.sBu(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GZ,w)},
x3(d,e){return this.bGW(d,!1)},
bGW(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$x3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jL(0),$async$x3)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.GZ(!1),$async$x3)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aAb().aeo(d,A.B(y.N,y.z)),$async$x3)
case 6:t=v.a=g
s=u.I2(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.ZP(0,p,u),$async$x3)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.DA(),$async$x3)
case 11:t.e=new B.b4g(v)
t.Q=new B.b4h(v)
t.d=new B.b4i(v)
return A.i(null,w)}})
return A.j($async$x3,w)},
aYj(d){var x,w,v,u=this
u.c=d
x=d.oP(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBu(0,d)
u.J_()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBu(0,d)
v=u.r
if(v!=null)v.$0()}}},
J_(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$J_=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.SZ(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aWv(n,s),$async$J_)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.al(l)
A.pj().$1("Appel : volume distant impossible : "+A.aED(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$J_,w)},
DA(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$DA=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Z(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cKu(o)
m=B.cKt(o)
B.cKs(o)
r=new B.aZZ(m)
q=r.d
if(q==null||J.aD(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Ii(r),$async$DA)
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
return A.j($async$DA,w)},
Fo(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a0h(0),$async$Fo)
case 3:t=e
x=4
return A.c(s.Ig(0,t),$async$Fo)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fo,w)},
Fp(d){return this.bvR(d)},
bvR(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Ij(0,new B.Eo(d.h(0,"sdp"),d.h(0,"type"))),$async$Fp)
case 3:x=4
return A.c(s.a0e(0),$async$Fp)
case 4:t=f
x=5
return A.c(s.Ig(0,t),$async$Fp)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fp,w)},
a_1(d){return this.brk(d)},
brk(d){var x=0,w=A.k(y.H),v=this,u
var $async$a_1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Ij(0,new B.Eo(d.h(0,"sdp"),d.h(0,"type"))),$async$a_1)
case 2:return A.i(null,w)}})
return A.j($async$a_1,w)},
ZS(d){return this.br1(d)},
br1(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ZS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.ZJ(new B.KV(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.eb(d.h(0,"sdpMLineIndex")))),$async$ZS)
case 3:case 1:return A.i(v,w)}})
return A.j($async$ZS,w)},
a6Q(d){return this.aI5(d)},
aI5(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a6Q=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.SZ(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slz(0,t)
return A.i(null,w)}})
return A.j($async$a6Q,w)},
If(d){return this.aHT(d)},
aHT(d){var x=0,w=A.k(y.H),v=this
var $async$If=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aeB(d),$async$If)
case 2:v.CW=d
x=3
return A.c(v.J_(),$async$If)
case 3:return A.i(null,w)}})
return A.j($async$If,w)},
Tt(d){return this.aHK(d)},
aHK(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Tt=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oP(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slz(0,d)
return A.i(null,w)}})
return A.j($async$Tt,w)},
a_b(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$a_b=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oP(0)
if(s==null)s=D.Hv
if(s.length===0){x=1
break}x=3
return A.c(B.ch8(C.b.gP(s)),$async$a_b)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_b,w)},
qK(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qK=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.oP(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAb()
m=y.N
l=y.S
x=7
return A.c(new B.TT().Bg(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qK)
case 7:r=a2
q=J.cmH(r)
if(J.aD(q)===0){v=!1
x=1
break}p=J.fE(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dT(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cF(m,y.H),$async$qK)
case 8:s.d.sBu(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cCx(e,p,m),$async$qK)
case 9:o=a2
s.as=o
x=10
return A.c(s.DA(),$async$qK)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cmG(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8k(n)
if(!i.b(g)){f=new A.aL($.aR,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qK)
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
return A.j($async$qK,w)},
EE(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$EE=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qK(),$async$EE)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Fo(),$async$EE)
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
return A.j($async$EE,w)},
AI(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AI=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.co()===C.b8){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAb()
x=7
return A.c(new B.TT().HQ(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$AI)
case 7:q=a3
p=J.cmH(q)
if(J.aD(p)===0){v=!1
x=1
break}o=J.fE(p)
l=s.b
k=l==null?null:l.oP(0)
n=k==null?D.Hv:k
s.ax=J.aD(n)!==0?J.fE(n):null
x=8
return A.c(r.a56(o),$async$AI)
case 8:s.at=q
s.ay=!0
s.d.sBu(0,q)
x=9
return A.c(s.DA(),$async$AI)
case 9:o.c=new B.b4f(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cmG(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8k(m)
if(!g.b(e)){d=new A.aL($.aR,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$AI)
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
return A.j($async$AI,w)},
EK(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a56(q),$async$EK)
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
o=o==null?null:o.I2(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8k(p)
if(!k.b(i)){h=new A.aL($.aR,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$EK)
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
s.d.sBu(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EK,w)},
TO(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$TO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aJ
x=1
break}u=4
x=7
return A.c(J.cCU(o),$async$TO)
case 7:r=e
q=B.cYu(r,s.Q)
s.Q=q
A.pj().$1("Appel : statistiques : "+B.cwT(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aJ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TO,w)},
h9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h9=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.I2(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8k(r)
if(!m.b(k)){j=new A.aL($.aR,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h9)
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
return A.c(B.aeB(!1),$async$h9)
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
p=p==null?null:p.aw(0)
x=20
return A.c(y.x.b(p)?p:A.cF(p,y.H),$async$h9)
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
p=p==null?null:p.I2(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8k(q)
if(!m.b(k)){j=new A.aL($.aR,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h9)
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
return A.c(s.d.m(),$async$h9)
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
return A.c(s.e.m(),$async$h9)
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
return A.j($async$h9,w)}}
B.aa_.prototype={
gbtP(){return this.b!=null&&!this.e},
a02(d,e){return this.btQ(d,e)},
btQ(d,e){var x=0,w=A.k(y.H),v=this
var $async$a02=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.IZ(),$async$a02)
case 2:return A.i(null,w)}})
return A.j($async$a02,w)},
IZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$IZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aD(r)===0){x=1
break}u=4
q=B.cDh(B.cg8(A.cv(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$IZ)
case 7:s.f=0
p=s.y
if(p!=null&&J.aD(p)!==0)try{o=y.N
q.gky().a.E(0,C.a7.ey(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.df(o,A.x(o).i("df<1>")).bw(s.gbhe(),!0,s.gbfz(),new B.aFC(s))
u=2
x=6
break
case 4:u=3
m=t
s.ab8()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IZ,w)},
bhf(d){var x,w,v,u
try{x=C.a7.cO(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cij(w))}catch(u){}},
ab8(){var x,w=this,v=w.c
if(v!=null)v.V(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aNR[v]
w.f=v+1
v=w.d
if(v!=null)v.V(0)
w.d=A.dg(A.cN(0,0,0,x),new B.aFD(w))},
Ft(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Ft=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.V(0)
s=t.c
s=s==null?null:s.V(0)
x=2
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$Ft)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gky().aw(0)
x=7
return A.c(y._.b(s)?s:A.cF(s,y.z),$async$Ft)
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
return A.j($async$Ft,w)}}
B.adO.prototype={
wO(d){return this.bD5(d)},
bD5(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wO=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.Q1(!1,!1):r).aV(0),$async$wO)
case 6:r=t.a
r.toString
x=7
return A.c(r.uU(A.B_(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$wO)
case 7:x=8
return A.c(t.a.jv(C.N2),$async$wO)
case 8:x=9
return A.c(t.a.iO(1),$async$wO)
case 9:t.a.eo(0).fP(new B.aR9(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.pj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wO,w)},
d7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$d7)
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
return A.j($async$d7,w)},
h9(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h9=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$h9)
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
return A.j($async$h9,w)}}
B.aZO.prototype={
aeo(d,e){return this.bvt(d,e)},
bvt(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$aeo=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.B(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iU(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cd(t)))
t=J.n(s)
v=B.cKr(C.dS.gpJ().bf(new A.fy(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aeo,w)}}
B.q0.prototype={
SZ(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dw(w,A.a6(w).i("dw<1,aK>"))
J.ha(w,new B.aUD(x))
return x},
oP(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dw(w,A.a6(w).i("dw<1,aK>"))
J.ha(w,new B.aUE(x))
return x},
I2(d){var x=A.H(this.SZ(0),!0,y.G)
C.b.t(x,this.oP(0))
return x}}
B.aeg.prototype={
aPw(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aUA(x)))
w.addEventListener("mute",A.cb(new B.aUB(x)))
w.addEventListener("unmute",A.cb(new B.aUC(x)))},
slz(d,e){this.d.enabled=e},
a_2(d,e){return this.brn(0,e)},
brn(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dR(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$a_2)
case 2:return A.i(null,w)}})
return A.j($async$a_2,w)},
aV(d){var x=0,w=A.k(y.H),v=this
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aV,w)}}
B.TT.prototype={
Bg(d,e){return this.aGV(0,e)},
aGV(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bg=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cWo())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fO(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aUo())
e.cc(0,"audio",new B.aUp())}catch(a0){A.r2("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fe(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.ha(s,new B.aUq(r))
J.fO(e.h(0,"audio"),"optional")
J.tW(e.h(0,"audio"),r)}}catch(a0){q=A.al(a0)
p=A.bD(a0)
A.r2("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cd(e)
x=10
return A.c(A.dR(o.getUserMedia(h.a(n)),h),$async$Bg)
case 10:m=a2
v=new B.q0(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dR(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bg)
case 11:l=a2
v=new B.q0(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
i=J.n(k)
throw A.p("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Bg,w)},
HQ(d){return this.aGk(d)},
aGk(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HQ=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.c(A.dR(s.getDisplayMedia(n.a(r)),n),$async$HQ)
case 10:q=f
v=new B.q0(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cd(A.Z(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dR(n.getUserMedia({video:m,audio:l}),y.m),$async$HQ)
case 11:p=f
v=new B.q0(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.al(j)
n=J.n(o)
throw A.p("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HQ,w)}}
B.agk.prototype={
aPG(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.aZQ(x)))
w.addEventListener("icecandidate",A.cb(new B.aZR(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.aZS(x)))
w.onicegatheringstatechange=A.cb(new B.aZT(x))
w.addEventListener("signalingstatechange",A.cb(new B.aZU(x)))
if(!$.clo())w.addEventListener("connectionstatechange",A.cb(new B.aZV(x)))
w.addEventListener("negotiationneeded",A.cb(new B.aZW(x)))
w.addEventListener("track",A.cb(new B.aZX(x)))},
a0h(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0h=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createOffer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0h)
case 3:t=f
v=new B.Eo(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0h,w)},
a0e(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0e=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dR(s.createAnswer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0e)
case 3:t=f
v=new B.Eo(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0e,w)},
Ig(d,e){return this.aI_(0,e)},
aI_(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ig=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Ig)
case 2:return A.i(null,w)}})
return A.j($async$Ig,w)},
Ij(d,e){return this.aIf(0,e)},
aIf(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ij=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dR(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ij)
case 2:return A.i(null,w)}})
return A.j($async$Ij,w)},
ZJ(d){return this.bqy(d)},
bqy(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$ZJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dR(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$ZJ)
case 2:return A.i(null,w)}})
return A.j($async$ZJ,w)},
Ta(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Ta=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dR(r.getStats(),y.m),$async$Ta)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7r(new B.aZY(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ta,w)},
aw(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dT(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aw,w)},
ZP(d,e,f){return this.bqV(0,e,f)},
bqV(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$ZP=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agm(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZP,w)}}
B.agm.prototype={
a56(d){return this.bIu(d)},
bIu(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a56=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a56,w)},
Ii(d){return this.aI7(d)},
aI7(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ii=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a6(o).i("ao<1,as<o,@>>")
n=A.cd(A.H(new A.ao(o,new B.b_2(),n),!0,n.i("aF.E")))
o=n==null?A.cd([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dR(p.setParameters(r),y.X),$async$Ii)
case 7:x=8
return A.c(A.dT(!0,y.y),$async$Ii)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.al(l)
if(y.L.b(p)){q=p
throw A.p("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ii,w)}}
B.ci7.prototype={
aV(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.al(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.p("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.i(null,w)}})
return A.j($async$aV,w)}}
B.W8.prototype={
saCA(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Gc()
if(x!=null)x.style.objectFit=e},
gbIp(){return this.z!=null},
gbKH(){return"RTCVideoRenderer-"+this.Q},
awn(){var x=this,w=x.Gc(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azk(u,x.z!=null,0,t))},
sBu(d,e){var x,w,v,u,t=this
if(e==null){x=t.Gc()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.oP(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a8(y.l.b(x)?x:new A.dw(x,A.a6(x).i("dw<1,aK>")))
for(;x.u();){w=x.gF(x)
t.x.addTrack(w)}}if(e.SZ(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a8(y.l.b(x)?x:new A.dw(x,A.a6(x).i("dw<1,aK>")))
for(;x.u();){w=x.gF(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b_l()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Gc()
if(u!=null){u.srcObject=t.x
x=t.Gc()
x.toString
t.alo(x)}t.sp(0,t.a.bul(t.z!=null))},
b_l(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Gc(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].V(0)
q=u.Gc()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eR()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jL(d){var x=0,w=A.k(y.H),v=this
var $async$jL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.H5()
$.r5().uy("RTCVideoRenderer-"+v.Q,new B.b_8(v),!0)
return A.i(null,w)}})
return A.j($async$jL,w)},
alo(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.act.prototype={
aPd(d,e,f,g){var x=this,w=$.aR
x.a!==$&&A.b1()
x.a=new B.a18(d,x,new A.bw(new A.aL(w,y.c),y.u),e)
if(f.a.giW())f.a=new B.XZ(g.i("@<0>").aX(g).i("XZ<1,2>")).ic(f.a)
w=A.iB(null,new B.aNA(f,x),null,!0,g)
x.b!==$&&A.b1()
x.b=w},
as3(){var x,w
this.d=!0
x=this.c
if(x!=null)x.V(0)
w=this.b
w===$&&A.e()
w.aw(0)}}
B.a18.prototype={
E(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e4(d,e){if(this.e)throw A.p(A.aq("Cannot add event after closing."))
if(this.d)return
this.b2l(d,e)},
hn(d){return this.e4(d,null)},
b2l(d,e){var x=this
if(x.w){x.a.a.e4(d,e)
return}x.c.kh(d,e)
x.as4()
x.b.as3()
x.a.a.aw(0).fP(new B.bnh())},
aw(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.as3()
x.c.d8(0,x.a.a.aw(0))}return x.c.a},
as4(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dt(0)
return},
$ieQ:1}
B.aiT.prototype={}
B.aiU.prototype={}
B.B3.prototype={
an0(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HO(d,e))
x.aw(0)},
aj3(d){var x
if((this.b.b&4)!==0)throw A.p(B.ciQ())
x=A.cd(d)
x.toString
this.a.send(x)},
zD(d,e,f){return this.btr(0,e,f)},
btr(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zD=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.ciQ())
u.aw(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zD,w)},
$iciP:1}
B.vW.prototype={}
B.M7.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.M7&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hm.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hm&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hF(this.a)},
k(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HO.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HO&&e.a===this.a&&e.b===this.b},
gG(d){return A.hF([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.MJ.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ic0:1}
B.MI.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aAO.prototype={
gky(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aW()
v=w.w=new B.axi(w,x)}return v},
aOY(d){d.iK(0,new B.aAS(this),new B.aAT(this),y.a)}}
B.axi.prototype={
aw(d){var x=this.b
x.e=x.d=null
return this.aK9(0)}}
B.akw.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ic0:1}
B.yX.prototype={
K(){return"RTCSignalingState."+this.b}}
B.W4.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yV.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oP.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.yW.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZN.prototype={}
B.TV.prototype={}
B.JQ.prototype={
k(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aUm.prototype={}
B.KV.prototype={}
B.W5.prototype={}
B.ci6.prototype={}
B.agl.prototype={}
B.KW.prototype={}
B.KU.prototype={}
B.aZZ.prototype={}
B.W6.prototype={}
B.b_3.prototype={}
B.Eo.prototype={}
B.Yo.prototype={}
B.W7.prototype={}
B.W9.prototype={
azk(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.W9(x,w,v)},
bul(d){return this.azk(null,d,null,null)},
k(d){var x=this
return A.ah(x).k(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ax<~>()","~()","~(LD)","bV(KV)","bV(W7)","bV(oP)","~(@)","q0(@)","KU(aK)","as<o,@>(KW)","bV(ciP)","~(vW)"])
B.b5u.prototype={
$0(){return J.cCA(this.a.bl())},
$S:1}
B.b5v.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.al(v)
if(y.i.b(u)){x=u
w=A.bD(v)
this.b.e4(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cc5.prototype={
$1(d){var x,w,v,u=$.ai().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.ey(A.Z(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:24}
B.cc4.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCj.prototype={
$1(d){if(d==null)return null
return A.bu(J.n(d))},
$S:90}
B.bjf.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bje())},
$S:0}
B.bje.prototype={
$0(){},
$S:0}
B.bj3.prototype={
$1(d){this.a.yk("candidat_ice",d,!1)},
$S:158}
B.bj4.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bj2(x))},
$S:0}
B.bj2.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bj5.prototype={
$0(){this.a.mi(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bj6.prototype={
$0(){},
$S:0}
B.bj7.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bj1(x,w))},
$S:23}
B.bj1.prototype={
$0(){return this.a.cx=new A.aB(Date.now(),0,!1).dB(this.b)},
$S:0}
B.bj8.prototype={
$1(d){},
$S:189}
B.bj9.prototype={
$1(d){this.a.yr()},
$S:23}
B.biG.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yk("annule",C.aJ,!1)
x.mi(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.biJ.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.biK.prototype={
$1(d){this.a.yk("candidat_ice",d,!1)},
$S:158}
B.biL.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biI(x))},
$S:0}
B.biI.prototype={
$0(){return this.a.id=!0},
$S:0}
B.biM.prototype={
$0(){this.a.mi(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.biN.prototype={
$0(){return this.a.z=!0},
$S:0}
B.biO.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.biH(x,w))},
$S:23}
B.biH.prototype={
$0(){return this.a.cx=new A.aB(Date.now(),0,!1).dB(this.b)},
$S:0}
B.biP.prototype={
$1(d){},
$S:189}
B.biQ.prototype={
$1(d){this.a.yr()},
$S:23}
B.bjb.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Yb()},
$S:36}
B.bjc.prototype={
$1(d){this.a.mi(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.biF.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj_.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bj0.prototype={
$0(){return this.a.at=!0},
$S:0}
B.biX.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aB(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.biY.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.biZ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.K(x,!1).bn()},
$S:6}
B.bja.prototype={
$1(d){return A.B(y.N,y.z)},
$S:185}
B.biB.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.biy.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.biz.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.biA.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.biE.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bix.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d6,x,x,x),v=this.a,u=A.d5(A.d(v,x,x,x,x,x,C.d6,x,x,x),x,C.y,x,x,x,C.E)
return A.bZ(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biv(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biw(v,d),x,x)],y.p),D.tQ,u,x,w)},
$S:9}
B.biv.prototype={
$0(){return A.K(this.a,!1).bn()},
$S:0}
B.biw.prototype={
$0(){var x,w,v=null
A.rj(new A.od(this.a))
x=this.b
A.K(x,!1).bn()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.I(A.T(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.biC.prototype={
$0(){},
$S:0}
B.biD.prototype={
$0(){},
$S:0}
B.biS.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bn()
x.J7()},
$S:0}
B.biT.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bn()
x.Ja()},
$S:0}
B.biU.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).bn()
x.IO()},
$S:0}
B.biV.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.K(w,!1).dv().bi(0,new B.biR(x),y.H)},
$S:0}
B.biR.prototype={
$1(d){return this.a.atG()},
$S:5}
B.biW.prototype={
$1(d){return A.e6(!0,A.y(this.a,C.n,C.h,C.G),C.P,!0)},
$S:58}
B.bjd.prototype={
$2(d,e){if(!d)this.a.Me()},
$S:278}
B.bX0.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.csW(A.S(u,u,C.l,u,u,new A.X(u,u,A.b7(C.z.aG(t*(1-s)),C.t,3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.S(u,u,C.l,u,u,new A.X(u,u,A.b7(C.z,C.t,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.ef(C.Z,A.a([s,w,e],y.p),C.m,C.bl,u)},
$S:1224}
B.ccx.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aI(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1225}
B.b4g.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4h.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aYj(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4i.prototype={
$1(d){var x
if(d===D.RT){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4f.prototype={
$0(){var x=this.a
if(x.ay){x.EK()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aFC.prototype={
$1(d){return this.a.ab8()},
$S:25}
B.aFD.prototype={
$0(){var x=this.a
if(!x.e)x.IZ()},
$S:0}
B.cdh.prototype={
$1(d){return d.length!==0},
$S:7}
B.aR9.prototype={
$1(d){A.pj().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aUD.prototype={
$1(d){return this.a.push(B.cht(d))},
$S:25}
B.aUE.prototype={
$1(d){return this.a.push(B.cht(d))},
$S:25}
B.aUA.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:29}
B.aUB.prototype={
$1(d){},
$S:29}
B.aUC.prototype={
$1(d){},
$S:29}
B.aUo.prototype={
$0(){return!1},
$S:50}
B.aUp.prototype={
$0(){return!1},
$S:50}
B.aUq.prototype={
$1(d){J.ha(d,new B.aUn(this.a))},
$S:158}
B.aUn.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aZQ.prototype={
$1(d){},
$S:29}
B.aZR.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KV(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:29}
B.aZS.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cVZ(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.clo())switch(w.cx.a){case 0:w.cy=D.RY
break
case 1:w.cy=D.RZ
break
case 3:w.cy=D.S_
break
case 5:w.cy=D.RW
break
case 6:w.cy=D.RX
break
case 7:w.cy=D.xn
break
default:break}},
$S:33}
B.aZT.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cW_(w.iceGatheringState)},
$S:33}
B.aZU.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cYN(w.signalingState)},
$S:33}
B.aZV.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cY4(w.connectionState)},
$S:33}
B.aZW.prototype={
$1(d){},
$S:33}
B.aZX.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cht(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dw(w,A.a6(w).i("dw<1,aK>"))
v=J.d_(w,new B.aZP(v),y.h)
u.$1(new B.W7(A.H(v,!0,v.$ti.i("aF.E")),x))}},
$S:29}
B.aZP.prototype={
$1(d){return new B.q0(d,this.a.as)},
$S:z+7}
B.aZY.prototype={
$2(d,e){var x,w,v=y.M.a(A.GN(d)),u=A.B(y.N,y.z)
for(x=v.ge5(v),x=x.ga2(x);x.u();){w=x.gF(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Yo(d.type,u))},
$S:1226}
B.b_1.prototype={
$1(d){var x="id",w=y.f.a(A.GN(d)),v=J.dC(w)
if(v.ah(w,x))v.j(w,x,C.f.B(A.ij(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.KU()},
$S:z+8}
B.b_0.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GN(d.rid),k=d.active,j=d.maxBitrate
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
p=A.Z(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cy8(p.h(0,"priority"))
l=k==null?D.xo:k
this.a.push(new B.KW(q,r,s,u,t,v,w,x,j,l,B.cy8(p.h(0,"networkPriority"))))},
$S:25}
B.b__.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bA(v)
u=d.parameters
u=u==null?s:A.GN(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agl())},
$S:25}
B.b_2.prototype={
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
x=$.cCo()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cdr.prototype={
$1(d){return J.ip(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:7}
B.b_8.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].V(0)
C.b.aj(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.alo(t)
v=y.bU.c
w.push(A.ii(t,"canplay",new B.b_4(x),!1,v))
w.push(A.ii(t,"resize",new B.b_5(x),!1,v))
w.push(A.ii(t,"error",new B.b_6(t),!1,v))
w.push(A.ii(t,"ended",new B.b_7(),!1,v))
return t},
$S:165}
B.b_4.prototype={
$1(d){this.a.awn()},
$S:25}
B.b_5.prototype={
$1(d){this.a.awn()},
$S:25}
B.b_6.prototype={
$1(d){var x,w,v=this.a.error
A.r2("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.N6.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oI(x,C.N5.h(0,A.aA(v,"code")),w,null))},
$S:24}
B.b_7.prototype={
$1(d){},
$S:25}
B.aNA.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.io(w.glp(w),new B.aNz(v),w.gtJ())},
$S:0}
B.aNz.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.as4()
x=x.b
x===$&&A.e()
x.aw(0)},
$S:0}
B.bnh.prototype={
$1(d){},
$S:26}
B.aEw.prototype={
$1(d){this.a.d8(0,this.b)},
$S:29}
B.aEx.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.MJ("Failed to connect WebSocket"))
else this.b.an0(1006,"error")},
$S:29}
B.aEy.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.M7(A.bJ(x))
else if(typeof x==="object"&&A.cpW(y.m.a(x),"ArrayBuffer"))w.b=new B.Hm(A.K0(y.R.a(x),0,null))
else throw A.p(A.aq("unexpected message type: "+J.aQ(x).k(0)))
v.E(0,w.bl())},
$S:24}
B.aEz.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.an0(d.code,d.reason)},
$S:29}
B.aAS.prototype={
$1(d){var x=d.b,w=this.a
new A.df(x,A.x(x).i("df<1>")).d3(new B.aAP(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.df(x,A.x(x).i("df<1>")).bDq(new B.aAQ(d),new B.aAR(w,d))
w.f.dt(0)},
$S:z+10}
B.aAP.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.M7
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hm
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HO){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aw(0)}}},
$S:z+11}
B.aAQ.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aG(B.ciQ())
s=A.cd(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aj3(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aj3(new Uint8Array(A.bN(u)))
break $label1$1}t=A.be("Cannot send "+J.aQ(d).k(0))
throw A.p(t)}}catch(r){if(!(A.al(r) instanceof B.MI))throw r}},
$S:19}
B.aAR.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zD(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.al(q) instanceof B.MI))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aAT.prototype={
$1(d){var x,w=d instanceof A.Z9?d:new B.akw(J.n(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hn(w)
v=v.a
v===$&&A.e()
v.aw(0)},
$S:33};(function aliases(){var x=B.Io.prototype
x.aK9=x.aw
x=B.a71.prototype
x.aO3=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0q.prototype,"gawf","awg",2)
w(v,"gatl","Me",0)
w(v,"gatF","atG",1)
w(v,"galK","UG",0)
w(v,"galJ","UF",0)
w(v,"galH","C7",0)
w(v,"galI","J7",0)
w(v,"galM","UH",0)
w(v,"gasd","bcE",1)
x(v=B.aa_.prototype,"gbhe","bhf",6)
w(v,"gbfz","ab8",1)
w(B.W8.prototype,"gdC","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Io,B.aCh,B.LD,B.aah,B.b4e,B.aa_,B.adO,B.aZN,B.TV,B.JQ,B.aUm,B.W5,B.W6,B.b_3,B.aiU,B.a18,B.aiT,B.B3,B.vW,B.MJ,B.akw,B.KV,B.ci6,B.agl,B.KW,B.KU,B.aZZ,B.Eo,B.Yo,B.W7,B.W9])
v(B.XZ,A.hg)
w(A.Bf,[B.b5u,B.cc4,B.bjf,B.bje,B.bj4,B.bj2,B.bj5,B.bj6,B.bj1,B.biG,B.biJ,B.biL,B.biI,B.biM,B.biN,B.biH,B.biF,B.bj_,B.bj0,B.biX,B.biY,B.biB,B.biy,B.biz,B.biA,B.biE,B.biv,B.biw,B.biC,B.biD,B.biS,B.biT,B.biU,B.biV,B.b4f,B.aFD,B.aUo,B.aUp,B.aNA,B.aNz,B.aAR])
w(A.rk,[B.b5v,B.cc5,B.aCj,B.bj3,B.bj7,B.bj8,B.bj9,B.biK,B.biO,B.biP,B.biQ,B.bjb,B.bjc,B.biZ,B.bja,B.bix,B.biR,B.biW,B.ccx,B.b4g,B.b4h,B.b4i,B.aFC,B.cdh,B.aR9,B.aUD,B.aUE,B.aUA,B.aUB,B.aUC,B.aUq,B.aZQ,B.aZR,B.aZS,B.aZT,B.aZU,B.aZV,B.aZW,B.aZX,B.aZP,B.b_1,B.b_0,B.b__,B.b_2,B.cdr,B.b_8,B.b_4,B.b_5,B.b_6,B.b_7,B.bnh,B.aEw,B.aEx,B.aEy,B.aEz,B.aAS,B.aAP,B.aAQ,B.aAT])
w(A.a0,[B.rt,B.O6])
w(A.a2,[B.a0q,B.a71])
w(A.QV,[B.bjd,B.bX0,B.aUn,B.aZY])
w(A.a5,[B.amD,B.a_8,B.zW])
v(B.arT,B.a71)
v(B.aZO,B.aZN)
v(B.q0,B.TV)
v(B.aeg,B.JQ)
v(B.TT,B.aUm)
v(B.agk,B.W5)
v(B.agm,B.W6)
v(B.ci7,B.b_3)
v(B.W8,A.dN)
w(B.aiU,[B.act,B.aAO])
w(B.vW,[B.M7,B.Hm,B.HO])
v(B.MI,B.MJ)
v(B.axi,B.Io)
w(A.aom,[B.yX,B.W4,B.yV,B.oP,B.yW])
x(B.a71,A.ez)})()
A.awS(b.typeUniverse,JSON.parse('{"Io":{"eQ":["1"]},"XZ":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"O6":{"a0":[],"m":[]},"rt":{"a0":[],"m":[]},"a0q":{"a2":["rt"]},"amD":{"a5":[],"m":[]},"a_8":{"a5":[],"m":[]},"zW":{"a5":[],"m":[]},"arT":{"a2":["O6"]},"q0":{"TV":[]},"aeg":{"JQ":[]},"agk":{"W5":[]},"agm":{"W6":[]},"W8":{"dN":["W9"],"b0":[]},"a18":{"eQ":["1"]},"B3":{"ciP":[]},"M7":{"vW":[]},"Hm":{"vW":[]},"HO":{"vW":[]},"MJ":{"c0":[]},"MI":{"c0":[]},"axi":{"eQ":["@"]},"akw":{"c0":[]}}'))
A.cun(b.typeUniverse,JSON.parse('{"Io":1,"a18":1,"aiU":1}'))
var y=(function rtii(){var x=A.aC
return{b:x("B3"),L:x("c0"),_:x("ax<@>"),x:x("ax<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<JQ>"),B:x("C<agl>"),O:x("C<KW>"),o:x("C<Yo>"),d:x("C<kh<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<af?>"),m:x("aK"),M:x("TB<af?,af?>"),l:x("J<aK>"),F:x("J<as<o,@>>"),J:x("J<Yo>"),j:x("J<@>"),I:x("J<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("TV"),G:x("JQ"),h:x("q0"),R:x("rI"),a:x("bV"),K:x("af"),W:x("KU"),Y:x("W5"),e:x("W6"),v:x("Eo"),Z:x("aiT<af?>"),N:x("o"),i:x("to"),k:x("h7"),D:x("vW"),U:x("ad<o>"),g:x("dr<LD>"),n:x("dr<~>"),V:x("bw<B3>"),u:x("bw<@>"),w:x("bw<~>"),bU:x("a0x<aK>"),C:x("qS<aK>"),cF:x("aL<B3>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Gn"),y:x("L"),z:x("@"),S:x("w"),A:x("aK?"),cO:x("as<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tQ=new A.W(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.agO=new B.aah(C.bp)
D.amu=new A.Q(8,20,8,20)
D.asx=new A.dt(1,C.aL,C.yf,null)
D.avO=new A.a4(58337,"MaterialIcons",null,!1)
D.avP=new A.a4(58341,"MaterialIcons",null,!1)
D.avZ=new A.a4(58721,"MaterialIcons",null,!0)
D.aw3=new A.a4(58888,"MaterialIcons",null,!1)
D.aw5=new A.a4(59048,"MaterialIcons",null,!1)
D.aw6=new A.a4(59049,"MaterialIcons",null,!1)
D.ayN=new A.au(C.v7,null,C.i,null,null)
D.ayM=new A.au(C.v7,28,C.i,null,null)
D.awf=new A.a4(61044,"MaterialIcons",null,!1)
D.az3=new A.au(D.awf,null,C.i,null,null)
D.Ep=new A.a4(58923,"MaterialIcons",null,!1)
D.az5=new A.au(D.Ep,null,C.i,null,null)
D.az4=new A.au(D.Ep,20,C.i,null,null)
D.aNR=A.a(x([1,2,4,8,16]),A.aC("C<w>"))
D.Hv=A.a(x([]),y.Q)
D.Ns=new A.fU("FlutterWebRTC.Method",C.bD,null)
D.bbk=new B.oP(0,"RTCIceConnectionStateNew")
D.bbl=new B.oP(1,"RTCIceConnectionStateChecking")
D.bbm=new B.oP(2,"RTCIceConnectionStateCompleted")
D.bbn=new B.oP(3,"RTCIceConnectionStateConnected")
D.bbo=new B.oP(4,"RTCIceConnectionStateCount")
D.RT=new B.oP(5,"RTCIceConnectionStateFailed")
D.bbp=new B.oP(6,"RTCIceConnectionStateDisconnected")
D.RU=new B.oP(7,"RTCIceConnectionStateClosed")
D.RV=new B.W4(0,"RTCIceGatheringStateNew")
D.bbq=new B.W4(1,"RTCIceGatheringStateGathering")
D.bbr=new B.W4(2,"RTCIceGatheringStateComplete")
D.xn=new B.yV(0,"RTCPeerConnectionStateClosed")
D.RW=new B.yV(1,"RTCPeerConnectionStateFailed")
D.RX=new B.yV(2,"RTCPeerConnectionStateDisconnected")
D.RY=new B.yV(3,"RTCPeerConnectionStateNew")
D.RZ=new B.yV(4,"RTCPeerConnectionStateConnecting")
D.S_=new B.yV(5,"RTCPeerConnectionStateConnected")
D.S0=new B.yW(0,"veryLow")
D.xo=new B.yW(1,"low")
D.S1=new B.yW(2,"medium")
D.S2=new B.yW(3,"high")
D.bbs=new B.yX(0,"RTCSignalingStateStable")
D.bbt=new B.yX(1,"RTCSignalingStateHaveLocalOffer")
D.bbu=new B.yX(2,"RTCSignalingStateHaveRemoteOffer")
D.bbv=new B.yX(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbw=new B.yX(4,"RTCSignalingStateHaveRemotePrAnswer")
D.S3=new B.yX(5,"RTCSignalingStateClosed")
D.bbx=new B.W9(0,0,0)
D.yO=new A.A(!0,C.b1,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkr=new A.A(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ctm=!1
$.crD=1
$.cZe=A.Z(["very-low",D.S0,"low",D.xo,"medium",D.S1,"high",D.S2],y.N,A.aC("yW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d2_","aAb",()=>new B.aZO())
x($,"d01","clo",()=>C.c.q(A.aA(A.aA(A.aA(A.cl2(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d7f","cCo",()=>A.Z([D.S0,"very-low",D.xo,"low",D.S1,"medium",D.S2,"high"],A.aC("yW"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"tASLSKANuaTvdqhCSy63CmhOyD8=");