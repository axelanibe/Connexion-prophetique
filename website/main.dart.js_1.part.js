((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Ip:function Ip(){},XZ:function XZ(d){this.$ti=d},b5u:function b5u(d){this.a=d},b5v:function b5v(d,e){this.a=d
this.b=e},
cwJ(d){var x
A.azp()
if(d.length===0)return
x=A.cb(new B.cc5(d))
self.window.addEventListener("beforeunload",x)
$.ck1=new B.cc4(x)},
cc5:function cc5(d){this.a=d},
cc4:function cc4(d){this.a=d},
aCi(d){var x,w,v=new B.aCj(),u=J.S(d),t=u.h(d,"id")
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
cij(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hx(t,y.N,y.z):C.aK
if(u.h(d,"cree_le")!=null)A.bu(J.n(u.h(d,"cree_le")))
return new B.LE(s,x,w,v)},
cES(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ah1
x=A.a([],y.t)
for(r=J.a8(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gF(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hx(s,u,t))}return new B.aah(x)},
cxG(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o_(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ate(w,v)},
cTX(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atj(u,A.hs(w)?w:null,v)},
aCh:function aCh(d,e,f){this.a=d
this.c=e
this.w=f},
aCj:function aCj(){},
LE:function LE(d,e,f,g){var _=this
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
ctD(d,e,f,g,h,i,j,k,l,m,n){return new B.amD(e,g,f,d,n,k,j,i,h,l,m,null)},
cvD(d,e){var x=null
return new A.I(C.oV,A.d(d.toUpperCase(),x,2,C.Q,x,x,A.t(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a0,x,x),x)},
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
O7:function O7(d,e,f,g,h){var _=this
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
if(C.c.bh(j,"video/"))m=C.c.bI(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,"bytesSent"))
n=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"packetsSent"))
o=l==null?d:C.f.B(l)
u=A.bg(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bg(k.h(0,"frameWidth"))
v=l==null?d:C.f.B(l)
l=A.bg(k.h(0,"frameHeight"))
w=l==null?d:C.f.B(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
p=l==null?d:C.f.B(l)
r=A.bg(k.h(0,"jitter"))
if(r==null)r=d
i=A.bg(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bg(k.h(0,a2))
q=l==null?d:C.f.B(l)
s=A.bg(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bg(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bg(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.f.B(l)
l=A.bg(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.f.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Z(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cwT(d){var x=new B.ccx(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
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
q1:function q1(d,e){this.e=d
this.b=e},
aUD:function aUD(d){this.a=d},
aUE:function aUE(d){this.a=d},
cht(d){var x=new B.aeg(d)
x.aPA(d)
return x},
aeg:function aeg(d){this.d=d
this.c=null},
aUA:function aUA(d){this.a=d},
aUB:function aUB(d){this.a=d},
aUC:function aUC(d){this.a=d},
TU:function TU(){},
aUo:function aUo(){},
aUp:function aUp(){},
aUq:function aUq(d){this.a=d},
aUn:function aUn(d){this.a=d},
cKr(d,e){var x=y.N
x=new B.agk(d,e,A.B(x,y.E),A.B(x,y.z))
x.aPK(d,e)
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
return new B.W9(w,x,D.bbI,$.ae())},
W9:function W9(d,e,f,g){var _=this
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
x.aPh(e,f,w,g)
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
while(true)switch(x){case 0:if(!d.a38("ws")&&!d.a38("wss"))throw A.p(A.fY(d,"url","only ws: and wss: schemes are supported"))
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
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.MK("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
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
ciQ(){return new B.MJ("Connection Closed")},
vW:function vW(){},
M8:function M8(d){this.a=d},
Hn:function Hn(d){this.a=d},
HP:function HP(d,e){this.a=d
this.b=e},
MK:function MK(d){this.a=d},
MJ:function MJ(d){this.a=d},
cDh(d){var x=null,w=$.aR,v=new B.aiT(y.Z),u=y.X,t=A.iB(x,x,x,!0,u),s=A.iB(x,x,x,!0,u)
v.a=B.cpn(new A.df(s,A.x(s).i("df<1>")),new A.OC(t),!0,u)
v.b=B.cpn(new A.df(t,A.x(t).i("df<1>")),new A.OC(s),!1,u)
v=new B.aAO(new A.bw(new A.aL(w,y.d4),y.w),v)
v.aP1(d)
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
cVZ(d){switch(d){case"new":return D.bbv
case"checking":return D.bbw
case"connected":return D.bby
case"completed":return D.bbx
case"failed":return D.RW
case"disconnected":return D.bbA
case"closed":return D.RX
case"count":return D.bbz}return D.RX},
cW_(d){switch(d){case"new":return D.RY
case"gathering":return D.bbB
case"complete":return D.bbC}return D.RY},
cYN(d){switch(d){case"stable":return D.bbD
case"have-local-offer":return D.bbE
case"have-local-pranswer":return D.bbG
case"have-remote-offer":return D.bbF
case"have-remote-pranswer":return D.bbH
case"closed":return D.S6}return D.S6},
cY4(d){switch(d){case"new":return D.S0
case"connecting":return D.S1
case"connected":return D.S2
case"closed":return D.xr
case"disconnected":return D.S_
case"failed":return D.RZ}return D.xr},
cy8(d){if(d==null)return null
return $.cZe.h(0,d)},
yX:function yX(d,e){this.a=d
this.b=e},
W5:function W5(d,e){this.a=d
this.b=e},
yV:function yV(d,e){this.a=d
this.b=e},
oQ:function oQ(d,e){this.a=d
this.b=e},
yW:function yW(d,e){this.a=d
this.b=e},
aZN:function aZN(){},
TW:function TW(){},
JQ:function JQ(){},
aUm:function aUm(){},
KV:function KV(d,e,f){this.a=d
this.b=e
this.c=f},
W6:function W6(){},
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
W7:function W7(){},
b_3:function b_3(){},
Ep:function Ep(d,e){this.a=d
this.b=e},
Yo:function Yo(d,e){this.b=d
this.d=e},
W8:function W8(d,e){this.b=d
this.c=e},
Wa:function Wa(d,e,f){this.a=d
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
case 3:u=J.hx(y.f.a(A.GO(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a_3(0,u),$async$aWv)
case 5:case 4:v=A.dU(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWv,w)},
bab(d,e,f,g){return B.cNX(d,e,f,g,f.i("0?"))},
cNX(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$bab=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.baa(),$async$bab)
case 3:v=D.Nv.ck(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bab,w)},
baa(){var x=0,w=A.k(y.H),v,u
var $async$baa=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.ctn?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Nv.ck("initialize",A.Z(["options",A.B(v,u)],v,u),!1,y.H),$async$baa)
case 4:$.ctn=!0
case 3:return A.i(null,w)}})
return A.j($async$baa,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.Ip.prototype={
E(d,e){this.a.E(0,e)},
e4(d,e){this.a.e4(d,e)},
aw(d){return this.a.aw(0)},
$ieQ:1}
B.XZ.prototype={
ic(d){var x=A.cJ("subscription"),w=A.iB(new B.b5u(x),null,null,!0,this.$ti.y[1])
x.b=d.ip(new B.b5v(this,w),w.gtX(w),w.gtJ())
return new A.df(w,A.x(w).i("df<1>"))}}
B.aCh.prototype={}
B.LE.prototype={}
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
if(u!=null){t=$.i1()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.i1()
t=o.r
s=w.e
q=w.d
p=w.f
u.bwZ(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.Ux()
return}if(x.f)o.VQ()
o.t9()},
VQ(){var x=0,w=A.k(y.H),v,u=this,t
var $async$VQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.wO("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$VQ)
case 3:case 1:return A.i(v,w)}})
return A.j($async$VQ,w)},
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
w=$.i1()
if(!(w.w&&w.a===x.r&&!x.y)){A.azp()
w=x.d
w===$&&A.e()
w.h9()
w=x.e
w===$&&A.e()
w.Ft()}x.a4()},
Ux(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Ux=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ai()
s.w=o.gno()
o=$.i1()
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
return A.c(o.c6("/messagerie/appels/"+s.r+"/signaux"),$async$Ux)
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
s.dx=A.fC(C.c5,new B.bj7(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c7(n,A.x(n).i("c7<1>")).d3(s.gawk())
o=o.w
s.fr=new A.c7(o,A.x(o).i("c7<1>")).d3(new B.bj8())
s.cy=A.fC(C.eu,new B.bj9(s))
s.yr()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ux,w)},
aYD(){var x=this.db
if(x!=null)x.V(0)
this.db=A.dg(C.ev,new B.biG(this))},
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
case 8:i=$.i1()
i.bwD(j)
B.cwJ(s.r)
if(s.a.f)i.a0I()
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
p=j.a1J()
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
return A.c(A.fp(C.oE,null,y.z),$async$t9)
case 16:if(s.c==null){x=1
break}s.mi(null)
x=1
break
case 14:s.aYD()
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
i.bE6()
s.dx=A.fC(C.c5,new B.biO(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c7(i,A.x(i).i("c7<1>")).d3(s.gawk())
i=j.w
s.fr=new A.c7(i,A.x(i).i("c7<1>")).d3(new B.biP())
s.a.toString
i=$.ai()
l=i.b
if(l!=null&&J.aD(l)!==0){s.a.toString
$.ai()
j.a03(C.c.jr("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.fC(C.eu,new B.biQ(s))
s.yr()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.pk().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aED(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cR?k.a:s.b9m(g)
j.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mi(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t9,w)},
b9m(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Ln(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Ln=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a7P(),$async$Ln)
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
a7P(){var x=0,w=A.k(y.y),v,u=this
var $async$a7P=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azw(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7P,w)},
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
s.awl(B.cij(q))}u=2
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
awl(d){var x,w,v,u,t=this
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
x.a_2(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.bjb(t),y.a).fP(new B.bjc(t))
break
case"candidat_ice":u=B.cTX(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.ZT(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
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
if(s.c!=null&&!s.y)s.W8("offre",r)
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
Mp(d){return this.bic(d)},
bic(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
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
$.i1().aCp("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Fp(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Mp)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Yc()
s.W8("reponse",r)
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
Yc(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yc=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.V(0)
t=u.fx
t===$&&A.e()
t.d7()
u.l(new B.biX(u,!1))
t=$.i1()
t.bGv()
s=u.Q
t.agu(u.as,s)
B.cks()
case 1:return A.i(v,w)}})
return A.j($async$Yc,w)},
yk(d,e,f){return this.b_z(d,e,f)},
W8(d,e){return this.yk(d,e,!0)},
b_z(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$yk=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ai()
x=6
return A.c(s.aAi(t.r,e,d),$async$yk)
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
return A.c(q.PK(r,"termine"),$async$Me)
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
$.i1().Hk()
r=s.c
if(r!=null)A.K(r,!1).bn()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Me,w)},
atK(){var x=this
if(!x.x||x.y)return
$.i1().bI7()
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
w.PK(x,"termine").fP(new B.bja())}if(d!=null&&v.c!=null)v.c.C(y.q).f.H(A.R(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
A.azp()
$.i1().Hk()
x=v.c
if(x!=null)A.K(x,!1).bn()},
UH(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a6S(u),$async$UH)
case 2:if(v.c!=null)v.l(new B.biB(v,u))
$.i1().agu(v.as,u)
return A.i(null,w)}})
return A.j($async$UH,w)},
UG(){var x=0,w=A.k(y.H),v=this,u,t
var $async$UG=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Uy(!v.as),$async$UG)
case 2:u=$.i1()
t=v.Q
u.agu(v.as,t)
return A.i(null,w)}})
return A.j($async$UG,w)},
Uy(d){return this.aRK(d)},
aRK(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Uy=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.If(d),$async$Uy)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.pk().$1("Appel : haut-parleur impossible : "+A.aED(A.u(s)))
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
return A.j($async$Uy,w)},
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
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Tu(!0),$async$C7)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.biz(u))
$.i1().aCo(!0)
u.W8("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Tu(q),$async$C7)
case 7:if(u.c!=null)u.l(new B.biA(u,q))
$.i1().aCo(q)
case 1:return A.i(v,w)}})
return A.j($async$C7,w)},
J7(){var x=0,w=A.k(y.H),v=this,u
var $async$J7=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a_c(),$async$J7)
case 2:return A.i(null,w)}})
return A.j($async$J7,w)},
avp(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.i1()
if(w.x){u=A.b(v)
x=C.d.ak(w.cx.a,1e6)
return u+" "+(C.c.b4(C.d.k(C.d.ak(x,60)),2,"0")+":"+C.c.b4(C.d.k(C.d.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UI(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$UI=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.EE(),$async$UI)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.biE(u))
$.i1().aCp("video")
u.W8("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$UI,w)},
IO(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$IO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.TP(),$async$IO)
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
t.C(y.q).f.H(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.biD())
case 1:return A.i(v,w)}})
return A.j($async$Ja,w)},
bcI(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az9,u,u,new B.biS(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d5,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ay(x?D.awd:D.aw8,C.i,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.biT(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d5,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az6,u,u,new B.biU(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d5,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayS,u,u,new B.biV(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d5,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dP(D.tR,new B.biW(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.oP(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ee(p,A.agn(o.e,!1,C.xt),C.z,!1,p,q.galM(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b2)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bl(A.y(A.a([new B.O7(x,v,u,56,p),C.U,B.cvD(x,22),C.u,A.d(q.avp(),p,p,p,p,p,D.yP,p,p,p)],y.p),C.n,C.h,C.G),p,p)}x=A.a([A.Ei(0,x)],y.p)
if(q.ch)x.push(A.e5(p,A.ir(A.O(12),A.agn(o.d,!0,C.xt),C.aH),160,p,p,16,16,110))
if(q.ch)x.push(A.e5(p,new A.ac(36,36,A.aI(!1,D.az8,C.l,p,C.p,p,p,p,p,q.galM(),p,A.cx(C.agZ,p,p,p,p,C.P,C.co,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.e5(p,new B.a_8(q.gatJ(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.e5(24,B.ctD(q.ay,!0,v,o,q.galQ(),q.galL(),q.galN(),q.galO(),q.gash(),q.gatp(),!0),p,p,0,0,p,p))
x=A.ef(C.bh,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.e5(p,A.oG(A.agn(o.e,!1,C.ql),0),1,p,0,p,0,1))
if(q.x)v.push(A.e5(p,new B.a_8(q.gatJ(),p),p,p,16,p,16,p))
o=B.cvD(q.a.e,24)
u=A.d(q.avp(),p,p,p,p,p,D.yP,C.a0,p,p)
t=q.a
s=t.e
t=t.r
t=A.a_(A.bl(new B.O7(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.y(A.a([C.U,o,C.u,new A.I(C.oV,u,p),t,B.ctD(q.ay,!1,r,s,q.galQ(),q.galL(),q.galN(),q.galO(),q.gash(),q.gatp(),q.x),C.U],x),C.n,C.h,C.j))
v=A.ef(C.bh,v,C.m,C.bk,p)
o=v}return A.KC(w,A.dl(p,C.k,A.e6(!0,o,C.P,!0),p,p),new B.bjd(q),y.K)}}
B.amD.prototype={
v(d){var x,w,v=this,u=null,t=A.O(28),s=A.a_(new B.zW(C.vd,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awf:D.awg,q=A.b("Appel vid\xe9o")
r=A.a_(new B.zW(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.avZ:D.avY
w=y.p
q=A.U(A.a([s,r,A.a_(new B.zW(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.h,C.j,u,u)
x=A.b("Plus")
return A.T(u,A.y(A.a([q,C.U,A.U(A.a([A.a_(new B.zW(C.Ej,!1,x,v.r?v.Q:u,u,u),1),A.a_(new B.zW(C.v5,!1,A.b("Terminer"),v.as,C.bD,u),1),D.asH],w),C.n,u,C.h,C.j,u,u)],w),C.n,C.h,C.G),C.l,u,u,new A.X(D.tR,u,u,t,u,u,C.w),u,u,u,C.oU,D.amE,u,u,u)}}
B.a_8.prototype={
v(d){var x=null
return A.y(A.a([new A.ac(48,48,A.aI(!1,D.ayR,C.l,x,C.p,x,x,x,x,this.c,x,A.cx(C.ie,x,x,x,x,C.P,C.co,x,x)),x),C.X,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.W7,x,x,x)],y.p),C.n,C.h,C.G)}}
B.zW.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.ie
if(!r)x=C.i
else x=u.d?C.k:C.i
r=u.f
w=r==null?0.4:1
v=A.cx(s,t,t,t,t,C.P,C.co,t,t)
return A.oG(A.y(A.a([new A.ac(72,72,A.aI(!1,A.ay(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bkR,C.a0,t,t)],y.p),C.n,C.h,C.G),w)}}
B.O7.prototype={
O(){return new B.arT(null,null)}}
B.arT.prototype={
W(){var x,w=this
w.Z()
x=A.cB(null,A.cN(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.S4(0,!0)
w.d!==$&&A.b1()
w.d=x},
aS(d){var x,w
this.b8(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cN(0,0,x?1100:2400,0)
w.S4(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aO7()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jb(v,x,v,v,t):A.jb(C.t,v,A.d(B.cxa(u.c),v,v,v,v,v,A.t(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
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
gaDY(){return this.e},
gaAS(){return this.c},
GZ(d){return this.bGb(!1)},
bGb(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$GZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jM(0),$async$GZ)
case 3:$.aAb()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.TU().Bg(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$GZ)
case 4:q=f
u.b=q
t.sBu(0,q)
case 1:return A.i(v,w)}})
return A.j($async$GZ,w)},
x3(d,e){return this.bH2(d,!1)},
bH2(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$x3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jM(0),$async$x3)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.GZ(!1),$async$x3)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aAb().aeq(d,A.B(y.N,y.z)),$async$x3)
case 6:t=v.a=g
s=u.I2(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.ZQ(0,p,u),$async$x3)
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
aYn(d){var x,w,v,u=this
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
m=m==null?null:m.T_(0)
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
A.pk().$1("Appel : volume distant impossible : "+A.aED(A.u(r)))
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
return A.c(s.a0j(0),$async$Fo)
case 3:t=e
x=4
return A.c(s.Ig(0,t),$async$Fo)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fo,w)},
Fp(d){return this.bvY(d)},
bvY(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Fp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Ij(0,new B.Ep(d.h(0,"sdp"),d.h(0,"type"))),$async$Fp)
case 3:x=4
return A.c(s.a0g(0),$async$Fp)
case 4:t=f
x=5
return A.c(s.Ig(0,t),$async$Fp)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Fp,w)},
a_2(d){return this.brr(d)},
brr(d){var x=0,w=A.k(y.H),v=this,u
var $async$a_2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.p(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Ij(0,new B.Ep(d.h(0,"sdp"),d.h(0,"type"))),$async$a_2)
case 2:return A.i(null,w)}})
return A.j($async$a_2,w)},
ZT(d){return this.br7(d)},
br7(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ZT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.ZK(new B.KV(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.eb(d.h(0,"sdpMLineIndex")))),$async$ZT)
case 3:case 1:return A.i(v,w)}})
return A.j($async$ZT,w)},
a6S(d){return this.aI8(d)},
aI8(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a6S=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.T_(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slz(0,t)
return A.i(null,w)}})
return A.j($async$a6S,w)},
If(d){return this.aHW(d)},
aHW(d){var x=0,w=A.k(y.H),v=this
var $async$If=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aeB(d),$async$If)
case 2:v.CW=d
x=3
return A.c(v.J_(),$async$If)
case 3:return A.i(null,w)}})
return A.j($async$If,w)},
Tu(d){return this.aHN(d)},
aHN(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Tu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.oP(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slz(0,d)
return A.i(null,w)}})
return A.j($async$Tu,w)},
a_c(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$a_c=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.oP(0)
if(s==null)s=D.Hy
if(s.length===0){x=1
break}x=3
return A.c(B.ch8(C.b.gP(s)),$async$a_c)
case 3:case 1:return A.i(v,w)}})
return A.j($async$a_c,w)},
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
return A.c(new B.TU().Bg(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qK)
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
m=A.dU(null,y.H)}x=8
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
return A.c(new B.TU().HQ(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$AI)
case 7:q=a3
p=J.cmH(q)
if(J.aD(p)===0){v=!1
x=1
break}o=J.fE(p)
l=s.b
k=l==null?null:l.oP(0)
n=k==null?D.Hy:k
s.ax=J.aD(n)!==0?J.fE(n):null
x=8
return A.c(r.a58(o),$async$AI)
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
return A.c(r.a58(q),$async$EK)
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
TP(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$TP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aK
x=1
break}u=4
x=7
return A.c(J.cCU(o),$async$TP)
case 7:r=e
q=B.cYu(r,s.Q)
s.Q=q
A.pk().$1("Appel : statistiques : "+B.cwT(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aK
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TP,w)},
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
gbtV(){return this.b!=null&&!this.e},
a03(d,e){return this.btW(d,e)},
btW(d,e){var x=0,w=A.k(y.H),v=this
var $async$a03=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.IZ(),$async$a03)
case 2:return A.i(null,w)}})
return A.j($async$a03,w)},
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
s.c=new A.df(o,A.x(o).i("df<1>")).bw(s.gbhj(),!0,s.gbfE(),new B.aFC(s))
u=2
x=6
break
case 4:u=3
m=t
s.aba()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IZ,w)},
bhk(d){var x,w,v,u
try{x=C.a7.cO(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cij(w))}catch(u){}},
aba(){var x,w=this,v=w.c
if(v!=null)v.V(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aO0[v]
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
wO(d){return this.bDc(d)},
bDc(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$wO=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.Q2(!1,!1):r).aV(0),$async$wO)
case 6:r=t.a
r.toString
x=7
return A.c(r.uU(A.B_(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$wO)
case 7:x=8
return A.c(t.a.jv(C.N5),$async$wO)
case 8:x=9
return A.c(t.a.iO(1),$async$wO)
case 9:t.a.eo(0).fP(new B.aR9(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.pk().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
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
aeq(d,e){return this.bvA(d,e)},
bvA(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$aeq=A.f(function(f,g){if(f===1)return A.h(g,w)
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
return A.j($async$aeq,w)}}
B.q1.prototype={
T_(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dw(w,A.a6(w).i("dw<1,aK>"))
J.ha(w,new B.aUD(x))
return x},
oP(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dw(w,A.a6(w).i("dw<1,aK>"))
J.ha(w,new B.aUE(x))
return x},
I2(d){var x=A.H(this.T_(0),!0,y.G)
C.b.t(x,this.oP(0))
return x}}
B.aeg.prototype={
aPA(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aUA(x)))
w.addEventListener("mute",A.cb(new B.aUB(x)))
w.addEventListener("unmute",A.cb(new B.aUC(x)))},
slz(d,e){this.d.enabled=e},
a_3(d,e){return this.bru(0,e)},
bru(d,e){var x=0,w=A.k(y.H),v=this
var $async$a_3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dS(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$a_3)
case 2:return A.i(null,w)}})
return A.j($async$a_3,w)},
aV(d){var x=0,w=A.k(y.H),v=this
var $async$aV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aV,w)}}
B.TU.prototype={
Bg(d,e){return this.aGY(0,e)},
aGY(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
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
return A.c(A.dS(o.getUserMedia(h.a(n)),h),$async$Bg)
case 10:m=a2
v=new B.q1(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dS(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bg)
case 11:l=a2
v=new B.q1(l,"local")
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
HQ(d){return this.aGn(d)},
aGn(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HQ=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.c(A.dS(s.getDisplayMedia(n.a(r)),n),$async$HQ)
case 10:q=f
v=new B.q1(q,"local")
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
return A.c(A.dS(n.getUserMedia({video:m,audio:l}),y.m),$async$HQ)
case 11:p=f
v=new B.q1(p,"local")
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
aPK(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.aZQ(x)))
w.addEventListener("icecandidate",A.cb(new B.aZR(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.aZS(x)))
w.onicegatheringstatechange=A.cb(new B.aZT(x))
w.addEventListener("signalingstatechange",A.cb(new B.aZU(x)))
if(!$.clo())w.addEventListener("connectionstatechange",A.cb(new B.aZV(x)))
w.addEventListener("negotiationneeded",A.cb(new B.aZW(x)))
w.addEventListener("track",A.cb(new B.aZX(x)))},
a0j(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0j=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dS(s.createOffer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0j)
case 3:t=f
v=new B.Ep(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0j,w)},
a0g(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$a0g=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dS(s.createAnswer(y.m.a(A.cd(A.B(y.N,y.z)))),y.A),$async$a0g)
case 3:t=f
v=new B.Ep(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0g,w)},
Ig(d,e){return this.aI2(0,e)},
aI2(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ig=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dS(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Ig)
case 2:return A.i(null,w)}})
return A.j($async$Ig,w)},
Ij(d,e){return this.aIi(0,e)},
aIi(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ij=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dS(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ij)
case 2:return A.i(null,w)}})
return A.j($async$Ij,w)},
ZK(d){return this.bqE(d)},
bqE(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$ZK=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dS(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$ZK)
case 2:return A.i(null,w)}})
return A.j($async$ZK,w)},
Tb(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Tb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dS(r.getStats(),y.m),$async$Tb)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7r(new B.aZY(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Tb,w)},
aw(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dU(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aw,w)},
ZQ(d,e,f){return this.br0(0,e,f)},
br0(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$ZQ=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agm(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZQ,w)}}
B.agm.prototype={
a58(d){return this.bIB(d)},
bIB(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a58=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.p("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a58,w)},
Ii(d){return this.aIa(d)},
aIa(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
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
return A.c(A.dS(p.setParameters(r),y.X),$async$Ii)
case 7:x=8
return A.c(A.dU(!0,y.y),$async$Ii)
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
B.W9.prototype={
saCD(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Gc()
if(x!=null)x.style.objectFit=e},
gbIw(){return this.z!=null},
gbKO(){return"RTCVideoRenderer-"+this.Q},
aws(){var x=this,w=x.Gc(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azo(u,x.z!=null,0,t))},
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
t.x.addTrack(w)}}if(e.T_(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a8(y.l.b(x)?x:new A.dw(x,A.a6(x).i("dw<1,aK>")))
for(;x.u();){w=x.gF(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b_p()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Gc()
if(u!=null){u.srcObject=t.x
x=t.Gc()
x.toString
t.als(x)}t.sp(0,t.a.bus(t.z!=null))},
b_p(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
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
jM(d){var x=0,w=A.k(y.H),v=this
var $async$jM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.H6()
$.r5().uy("RTCVideoRenderer-"+v.Q,new B.b_8(v),!0)
return A.i(null,w)}})
return A.j($async$jM,w)},
als(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.act.prototype={
aPh(d,e,f,g){var x=this,w=$.aR
x.a!==$&&A.b1()
x.a=new B.a18(d,x,new A.bw(new A.aL(w,y.c),y.u),e)
if(f.a.giW())f.a=new B.XZ(g.i("@<0>").aX(g).i("XZ<1,2>")).ic(f.a)
w=A.iB(null,new B.aNA(f,x),null,!0,g)
x.b!==$&&A.b1()
x.b=w},
as7(){var x,w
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
this.b2p(d,e)},
hn(d){return this.e4(d,null)},
b2p(d,e){var x=this
if(x.w){x.a.a.e4(d,e)
return}x.c.kh(d,e)
x.as8()
x.b.as7()
x.a.a.aw(0).fP(new B.bnh())},
aw(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.as7()
x.c.d8(0,x.a.a.aw(0))}return x.c.a},
as8(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dt(0)
return},
$ieQ:1}
B.aiT.prototype={}
B.aiU.prototype={}
B.B3.prototype={
an4(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.HP(d,e))
x.aw(0)},
aj6(d){var x
if((this.b.b&4)!==0)throw A.p(B.ciQ())
x=A.cd(d)
x.toString
this.a.send(x)},
zD(d,e,f){return this.btx(0,e,f)},
btx(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zD=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.p(B.ciQ())
u.aw(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zD,w)},
$iciP:1}
B.vW.prototype={}
B.M8.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.M8&&e.a===this.a},
gG(d){return C.c.gG(this.a)}}
B.Hn.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hn&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gG(d){return A.hF(this.a)},
k(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HP.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HP&&e.a===this.a&&e.b===this.b},
gG(d){return A.hF([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.MK.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ic0:1}
B.MJ.prototype={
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
aP1(d){d.iK(0,new B.aAS(this),new B.aAT(this),y.a)}}
B.axi.prototype={
aw(d){var x=this.b
x.e=x.d=null
return this.aKd(0)}}
B.akw.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ic0:1}
B.yX.prototype={
K(){return"RTCSignalingState."+this.b}}
B.W5.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yV.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oQ.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.yW.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZN.prototype={}
B.TW.prototype={}
B.JQ.prototype={
k(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aUm.prototype={}
B.KV.prototype={}
B.W6.prototype={}
B.ci6.prototype={}
B.agl.prototype={}
B.KW.prototype={}
B.KU.prototype={}
B.aZZ.prototype={}
B.W7.prototype={}
B.b_3.prototype={}
B.Ep.prototype={}
B.Yo.prototype={}
B.W8.prototype={}
B.Wa.prototype={
azo(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Wa(x,w,v)},
bus(d){return this.azo(null,d,null,null)},
k(d){var x=this
return A.ah(x).k(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ax<~>()","~()","~(LE)","bV(KV)","bV(W8)","bV(oQ)","~(@)","q1(@)","KU(aK)","as<o,@>(KW)","bV(ciP)","~(vW)"])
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
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yk("annule",C.aK,!1)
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
if(x.c!=null&&!x.y)x.Yc()},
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
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d5,x,x,x),v=this.a,u=A.d5(A.d(v,x,x,x,x,x,C.d5,x,x,x),x,C.z,x,x,x,C.E)
return A.bZ(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biv(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.biw(v,d),x,x)],y.p),D.tR,u,x,w)},
$S:9}
B.biv.prototype={
$0(){return A.K(this.a,!1).bn()},
$S:0}
B.biw.prototype={
$0(){var x,w,v=null
A.rj(new A.oe(this.a))
x=this.b
A.K(x,!1).bn()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.H(A.R(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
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
$1(d){return this.a.atK()},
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
s=A.csX(A.T(u,u,C.l,u,u,new A.X(u,u,A.bc(C.t.aI(t*(1-s)),C.v,3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.X(u,u,A.bc(C.t,C.v,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.ef(C.Z,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1224}
B.ccx.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aH(e,1)+f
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
if(w!=null)this.a.aYn(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4i.prototype={
$1(d){var x
if(d===D.RW){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4f.prototype={
$0(){var x=this.a
if(x.ay){x.EK()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aFC.prototype={
$1(d){return this.a.aba()},
$S:25}
B.aFD.prototype={
$0(){var x=this.a
if(!x.e)x.IZ()},
$S:0}
B.cdh.prototype={
$1(d){return d.length!==0},
$S:7}
B.aR9.prototype={
$1(d){A.pk().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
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
if($.clo())switch(w.cx.a){case 0:w.cy=D.S0
break
case 1:w.cy=D.S1
break
case 3:w.cy=D.S2
break
case 5:w.cy=D.RZ
break
case 6:w.cy=D.S_
break
case 7:w.cy=D.xr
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
u.$1(new B.W8(A.H(v,!0,v.$ti.i("aF.E")),x))}},
$S:29}
B.aZP.prototype={
$1(d){return new B.q1(d,this.a.as)},
$S:z+7}
B.aZY.prototype={
$2(d,e){var x,w,v=y.M.a(A.GO(d)),u=A.B(y.N,y.z)
for(x=v.ge5(v),x=x.ga2(x);x.u();){w=x.gF(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Yo(d.type,u))},
$S:1226}
B.b_1.prototype={
$1(d){var x="id",w=y.f.a(A.GO(d)),v=J.dC(w)
if(v.ah(w,x))v.j(w,x,C.f.B(A.ij(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.KU()},
$S:z+8}
B.b_0.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GO(d.rid),k=d.active,j=d.maxBitrate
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
l=k==null?D.xs:k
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
u=u==null?s:A.GO(u)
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
x.als(t)
v=y.bU.c
w.push(A.ii(t,"canplay",new B.b_4(x),!1,v))
w.push(A.ii(t,"resize",new B.b_5(x),!1,v))
w.push(A.ii(t,"error",new B.b_6(t),!1,v))
w.push(A.ii(t,"ended",new B.b_7(),!1,v))
return t},
$S:165}
B.b_4.prototype={
$1(d){this.a.aws()},
$S:25}
B.b_5.prototype={
$1(d){this.a.aws()},
$S:25}
B.b_6.prototype={
$1(d){var x,w,v=this.a.error
A.r2("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.N9.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.p(A.oJ(x,C.N8.h(0,A.aA(v,"code")),w,null))},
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
v.c=x.ip(w.glp(w),new B.aNz(v),w.gtJ())},
$S:0}
B.aNz.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.as8()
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
if((x.a.a&30)===0)x.i0(new B.MK("Failed to connect WebSocket"))
else this.b.an4(1006,"error")},
$S:29}
B.aEy.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.M8(A.bJ(x))
else if(typeof x==="object"&&A.cpW(y.m.a(x),"ArrayBuffer"))w.b=new B.Hn(A.K0(y.R.a(x),0,null))
else throw A.p(A.aq("unexpected message type: "+J.aQ(x).k(0)))
v.E(0,w.bl())},
$S:24}
B.aEz.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.an4(d.code,d.reason)},
$S:29}
B.aAS.prototype={
$1(d){var x=d.b,w=this.a
new A.df(x,A.x(x).i("df<1>")).d3(new B.aAP(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.df(x,A.x(x).i("df<1>")).bDx(new B.aAQ(d),new B.aAR(w,d))
w.f.dt(0)},
$S:z+10}
B.aAP.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.M8
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Hn
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.HP){x=this.a.r.a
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
if(t){this.a.aj6(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aj6(new Uint8Array(A.bN(u)))
break $label1$1}t=A.be("Cannot send "+J.aQ(d).k(0))
throw A.p(t)}}catch(r){if(!(A.al(r) instanceof B.MJ))throw r}},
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
if(!(A.al(q) instanceof B.MJ))throw q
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
$S:33};(function aliases(){var x=B.Ip.prototype
x.aKd=x.aw
x=B.a71.prototype
x.aO7=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0q.prototype,"gawk","awl",2)
w(v,"gatp","Me",0)
w(v,"gatJ","atK",1)
w(v,"galO","UH",0)
w(v,"galN","UG",0)
w(v,"galL","C7",0)
w(v,"galM","J7",0)
w(v,"galQ","UI",0)
w(v,"gash","bcI",1)
x(v=B.aa_.prototype,"gbhj","bhk",6)
w(v,"gbfE","aba",1)
w(B.W9.prototype,"gdC","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Ip,B.aCh,B.LE,B.aah,B.b4e,B.aa_,B.adO,B.aZN,B.TW,B.JQ,B.aUm,B.W6,B.W7,B.b_3,B.aiU,B.a18,B.aiT,B.B3,B.vW,B.MK,B.akw,B.KV,B.ci6,B.agl,B.KW,B.KU,B.aZZ,B.Ep,B.Yo,B.W8,B.Wa])
v(B.XZ,A.hg)
w(A.Bf,[B.b5u,B.cc4,B.bjf,B.bje,B.bj4,B.bj2,B.bj5,B.bj6,B.bj1,B.biG,B.biJ,B.biL,B.biI,B.biM,B.biN,B.biH,B.biF,B.bj_,B.bj0,B.biX,B.biY,B.biB,B.biy,B.biz,B.biA,B.biE,B.biv,B.biw,B.biC,B.biD,B.biS,B.biT,B.biU,B.biV,B.b4f,B.aFD,B.aUo,B.aUp,B.aNA,B.aNz,B.aAR])
w(A.rk,[B.b5v,B.cc5,B.aCj,B.bj3,B.bj7,B.bj8,B.bj9,B.biK,B.biO,B.biP,B.biQ,B.bjb,B.bjc,B.biZ,B.bja,B.bix,B.biR,B.biW,B.ccx,B.b4g,B.b4h,B.b4i,B.aFC,B.cdh,B.aR9,B.aUD,B.aUE,B.aUA,B.aUB,B.aUC,B.aUq,B.aZQ,B.aZR,B.aZS,B.aZT,B.aZU,B.aZV,B.aZW,B.aZX,B.aZP,B.b_1,B.b_0,B.b__,B.b_2,B.cdr,B.b_8,B.b_4,B.b_5,B.b_6,B.b_7,B.bnh,B.aEw,B.aEx,B.aEy,B.aEz,B.aAS,B.aAP,B.aAQ,B.aAT])
w(A.a0,[B.rt,B.O7])
w(A.a2,[B.a0q,B.a71])
w(A.QW,[B.bjd,B.bX0,B.aUn,B.aZY])
w(A.a5,[B.amD,B.a_8,B.zW])
v(B.arT,B.a71)
v(B.aZO,B.aZN)
v(B.q1,B.TW)
v(B.aeg,B.JQ)
v(B.TU,B.aUm)
v(B.agk,B.W6)
v(B.agm,B.W7)
v(B.ci7,B.b_3)
v(B.W9,A.dO)
w(B.aiU,[B.act,B.aAO])
w(B.vW,[B.M8,B.Hn,B.HP])
v(B.MJ,B.MK)
v(B.axi,B.Ip)
w(A.aom,[B.yX,B.W5,B.yV,B.oQ,B.yW])
x(B.a71,A.ez)})()
A.awS(b.typeUniverse,JSON.parse('{"Ip":{"eQ":["1"]},"XZ":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"O7":{"a0":[],"m":[]},"rt":{"a0":[],"m":[]},"a0q":{"a2":["rt"]},"amD":{"a5":[],"m":[]},"a_8":{"a5":[],"m":[]},"zW":{"a5":[],"m":[]},"arT":{"a2":["O7"]},"q1":{"TW":[]},"aeg":{"JQ":[]},"agk":{"W6":[]},"agm":{"W7":[]},"W9":{"dO":["Wa"],"b0":[]},"a18":{"eQ":["1"]},"B3":{"ciP":[]},"M8":{"vW":[]},"Hn":{"vW":[]},"HP":{"vW":[]},"MK":{"c0":[]},"MJ":{"c0":[]},"axi":{"eQ":["@"]},"akw":{"c0":[]}}'))
A.cuo(b.typeUniverse,JSON.parse('{"Ip":1,"a18":1,"aiU":1}'))
var y=(function rtii(){var x=A.aC
return{b:x("B3"),L:x("c0"),_:x("ax<@>"),x:x("ax<~>"),T:x("C<as<o,L>>"),t:x("C<as<o,@>>"),Q:x("C<JQ>"),B:x("C<agl>"),O:x("C<KW>"),o:x("C<Yo>"),d:x("C<kh<@>>"),s:x("C<o>"),p:x("C<m>"),r:x("C<af?>"),m:x("aK"),M:x("TC<af?,af?>"),l:x("J<aK>"),F:x("J<as<o,@>>"),J:x("J<Yo>"),j:x("J<@>"),I:x("J<w>"),P:x("as<o,@>"),f:x("as<@,@>"),E:x("TW"),G:x("JQ"),h:x("q1"),R:x("rI"),a:x("bV"),K:x("af"),W:x("KU"),Y:x("W6"),e:x("W7"),v:x("Ep"),Z:x("aiT<af?>"),N:x("o"),i:x("to"),k:x("h7"),D:x("vW"),U:x("ad<o>"),g:x("dr<LE>"),n:x("dr<~>"),V:x("bw<B3>"),u:x("bw<@>"),w:x("bw<~>"),bU:x("a0x<aK>"),C:x("qS<aK>"),cF:x("aL<B3>"),c:x("aL<@>"),d4:x("aL<~>"),q:x("Go"),y:x("L"),z:x("@"),S:x("w"),A:x("aK?"),cO:x("as<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tR=new A.V(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.A)
D.ah1=new B.aah(C.bo)
D.amE=new A.Q(8,20,8,20)
D.asH=new A.dt(1,C.aM,C.yj,null)
D.avY=new A.a4(58337,"MaterialIcons",null,!1)
D.avZ=new A.a4(58341,"MaterialIcons",null,!1)
D.aw8=new A.a4(58721,"MaterialIcons",null,!0)
D.awd=new A.a4(58888,"MaterialIcons",null,!1)
D.awf=new A.a4(59048,"MaterialIcons",null,!1)
D.awg=new A.a4(59049,"MaterialIcons",null,!1)
D.ayS=new A.at(C.v9,null,C.i,null,null)
D.ayR=new A.at(C.v9,28,C.i,null,null)
D.awp=new A.a4(61044,"MaterialIcons",null,!1)
D.az6=new A.at(D.awp,null,C.i,null,null)
D.Es=new A.a4(58923,"MaterialIcons",null,!1)
D.az9=new A.at(D.Es,null,C.i,null,null)
D.az8=new A.at(D.Es,20,C.i,null,null)
D.aO0=A.a(x([1,2,4,8,16]),A.aC("C<w>"))
D.Hy=A.a(x([]),y.Q)
D.Nv=new A.fU("FlutterWebRTC.Method",C.bC,null)
D.bbv=new B.oQ(0,"RTCIceConnectionStateNew")
D.bbw=new B.oQ(1,"RTCIceConnectionStateChecking")
D.bbx=new B.oQ(2,"RTCIceConnectionStateCompleted")
D.bby=new B.oQ(3,"RTCIceConnectionStateConnected")
D.bbz=new B.oQ(4,"RTCIceConnectionStateCount")
D.RW=new B.oQ(5,"RTCIceConnectionStateFailed")
D.bbA=new B.oQ(6,"RTCIceConnectionStateDisconnected")
D.RX=new B.oQ(7,"RTCIceConnectionStateClosed")
D.RY=new B.W5(0,"RTCIceGatheringStateNew")
D.bbB=new B.W5(1,"RTCIceGatheringStateGathering")
D.bbC=new B.W5(2,"RTCIceGatheringStateComplete")
D.xr=new B.yV(0,"RTCPeerConnectionStateClosed")
D.RZ=new B.yV(1,"RTCPeerConnectionStateFailed")
D.S_=new B.yV(2,"RTCPeerConnectionStateDisconnected")
D.S0=new B.yV(3,"RTCPeerConnectionStateNew")
D.S1=new B.yV(4,"RTCPeerConnectionStateConnecting")
D.S2=new B.yV(5,"RTCPeerConnectionStateConnected")
D.S3=new B.yW(0,"veryLow")
D.xs=new B.yW(1,"low")
D.S4=new B.yW(2,"medium")
D.S5=new B.yW(3,"high")
D.bbD=new B.yX(0,"RTCSignalingStateStable")
D.bbE=new B.yX(1,"RTCSignalingStateHaveLocalOffer")
D.bbF=new B.yX(2,"RTCSignalingStateHaveRemoteOffer")
D.bbG=new B.yX(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbH=new B.yX(4,"RTCSignalingStateHaveRemotePrAnswer")
D.S6=new B.yX(5,"RTCSignalingStateClosed")
D.bbI=new B.Wa(0,0,0)
D.yP=new A.A(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkR=new A.A(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ctn=!1
$.crD=1
$.cZe=A.Z(["very-low",D.S3,"low",D.xs,"medium",D.S4,"high",D.S5],y.N,A.aC("yW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d2_","aAb",()=>new B.aZO())
x($,"d01","clo",()=>C.c.q(A.aA(A.aA(A.aA(A.cl2(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d7f","cCo",()=>A.Z([D.S3,"very-low",D.xs,"low",D.S4,"medium",D.S5,"high"],A.aC("yW"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"q3/zZM1TVidzUlczUfv8Sx8CquA=");