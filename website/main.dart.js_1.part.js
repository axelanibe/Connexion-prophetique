((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={IP:function IP(){},Yi:function Yi(d){this.$ti=d},b6V:function b6V(d){this.a=d},b6W:function b6W(d,e){this.a=d
this.b=e},
cBK(d){var x
B.cfW()
if(d.length===0)return
x=A.cb(new B.cgO(d))
self.window.addEventListener("beforeunload",x)
$.coD=new B.cgN(x)},
cfW(){var x=$.coD
if(x!=null)x.$0()
$.coD=null},
cgO:function cgO(d){this.a=d},
cgN:function cgN(d){this.a=d},
aDU(d){var x,w,v=new B.aDV(),u=J.L(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.aj(u.h(d,"appele_id"))
A.aj(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aDT(t,x,w)},
cmV(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.l2(t,y.N,y.z):C.b_
if(u.h(d,"cree_le")!=null)A.bC(J.m(u.h(d,"cree_le")))
return new B.LW(s,x,w,v)},
cKb(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ai4
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.l2(s,u,t))}return new B.ab3(x)},
cCJ(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nZ(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.auo(w,v)},
d_d(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aut(u,A.hk(w)?w:null,v)},
aDT:function aDT(d,e,f){this.a=d
this.c=e
this.w=f},
aDV:function aDV(){},
LW:function LW(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
ab3:function ab3(d){this.a=d},
aB2(d){return B.d0h(d)},
d0h(d){var x=0,w=A.l(y.y),v
var $async$aB2=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aB2,w)},
ctw(d,e,f,g,h,i,j,k,l,m){return new B.xM(f,m,h,l,i,d,j,k,e,g,null)},
cyy(d,e,f,g,h,i,j,k,l,m,n){return new B.anN(e,g,f,d,n,k,j,i,h,l,m,null)},
cAA(d,e){var x=null
return new A.H(C.oz,A.c(d.toUpperCase(),x,2,C.U,x,x,A.t(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xM:function xM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a13:function a13(d,e){var _=this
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
bli:function bli(d){this.a=d},
blh:function blh(){},
bl6:function bl6(d){this.a=d},
bl7:function bl7(d){this.a=d},
bl5:function bl5(d){this.a=d},
bl8:function bl8(d){this.a=d},
bl9:function bl9(){},
bla:function bla(d){this.a=d},
bl4:function bl4(d,e){this.a=d
this.b=e},
blb:function blb(){},
blc:function blc(d){this.a=d},
bkJ:function bkJ(d){this.a=d},
bkM:function bkM(d){this.a=d},
bkN:function bkN(d){this.a=d},
bkO:function bkO(d){this.a=d},
bkL:function bkL(d){this.a=d},
bkP:function bkP(d){this.a=d},
bkQ:function bkQ(d){this.a=d},
bkR:function bkR(d){this.a=d},
bkK:function bkK(d,e){this.a=d
this.b=e},
bkS:function bkS(){},
bkT:function bkT(d){this.a=d},
ble:function ble(d){this.a=d},
blf:function blf(d){this.a=d},
bkI:function bkI(d){this.a=d},
bl2:function bl2(d){this.a=d},
bl3:function bl3(d){this.a=d},
bl_:function bl_(d,e){this.a=d
this.b=e},
bl0:function bl0(d){this.a=d},
bl1:function bl1(d){this.a=d},
bld:function bld(){},
bkE:function bkE(d,e){this.a=d
this.b=e},
bkB:function bkB(d,e){this.a=d
this.b=e},
bkC:function bkC(d){this.a=d},
bkD:function bkD(d,e){this.a=d
this.b=e},
bkH:function bkH(d){this.a=d},
bkA:function bkA(d){this.a=d},
bky:function bky(d){this.a=d},
bkz:function bkz(d,e){this.a=d
this.b=e},
bkF:function bkF(){},
bkG:function bkG(){},
bkV:function bkV(d){this.a=d},
bkW:function bkW(d){this.a=d},
bkX:function bkX(d){this.a=d},
bkY:function bkY(d){this.a=d},
bkU:function bkU(d){this.a=d},
bkZ:function bkZ(d){this.a=d},
blg:function blg(d){this.a=d},
anN:function anN(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_L:function a_L(d,e){this.c=d
this.a=e},
Al:function Al(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Op:function Op(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
at0:function at0(d,e){var _=this
_.d=$
_.di$=d
_.b2$=e
_.c=_.a=null},
c1g:function c1g(d,e){this.a=d
this.b=e},
a7M:function a7M(){},
d3C(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bg(j,"video/"))m=C.d.bK(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bb(k.h(0,"bytesSent"))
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
cBV(d){var x=new B.chh(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.am(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
chh:function chh(){},
b5y:function b5y(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b5A:function b5A(d){this.a=d},
b5B:function b5B(d){this.a=d},
b5C:function b5C(d){this.a=d},
b5z:function b5z(d){this.a=d},
aaK:function aaK(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aHm:function aHm(d){this.a=d},
aHn:function aHn(d){this.a=d},
cCa(d){var x=y.U,w=A.F(new A.ac(A.a(d.split(" "),y.s),new B.ci1(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaD(w),0)).toUpperCase()},
ci1:function ci1(){},
aeK:function aeK(){this.a=null},
b06:function b06(){},
q0:function q0(d,e,f){this.e=d
this.a=e
this.b=f},
aWh:function aWh(d){this.a=d},
aWi:function aWi(d){this.a=d},
cm8(d){var x=new B.afd(d)
x.aRs(d)
return x},
afd:function afd(d){this.d=d
this.c=null},
aWe:function aWe(d){this.a=d},
aWf:function aWf(d){this.a=d},
aWg:function aWg(d){this.a=d},
Uk:function Uk(){},
aW3:function aW3(){},
aW4:function aW4(){},
aW5:function aW5(d){this.a=d},
aW2:function aW2(d){this.a=d},
cPL(d,e){var x=y.N
x=new B.ahe(d,e,A.z(x,y.E),A.z(x,y.z))
x.aRC(d,e)
return x},
ahe:function ahe(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b08:function b08(d){this.a=d},
b09:function b09(d){this.a=d},
b0a:function b0a(d){this.a=d},
b0b:function b0b(d){this.a=d},
b0c:function b0c(d){this.a=d},
b0d:function b0d(d){this.a=d},
b0e:function b0e(d){this.a=d},
b0f:function b0f(d){this.a=d},
b07:function b07(d){this.a=d},
b0g:function b0g(d){this.a=d},
cPO(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dj(x,A.a_(x).i("dj<1,aL>"))
x=J.cy(x,new B.b0k(),y.W)
return A.F(x,!0,x.$ti.i("aE.E"))},
cPN(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aI(x,new B.b0j(w))
return w},
cPM(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aI(x,new B.b0i(w))
return w},
b0k:function b0k(){},
b0j:function b0j(d){this.a=d},
b0i:function b0i(d){this.a=d},
ahg:function ahg(d){this.a=d},
b0l:function b0l(){},
cmJ:function cmJ(d){this.a=d},
d1M(){return C.c.kG(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cib())!==-1},
cib:function cib(){},
cwp(){var x=A.a([],y.d),w=$.cwq
$.cwq=w+1
return new B.Ww(w,x,D.bcU,$.ad())},
Ww:function Ww(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b0r:function b0r(d){this.a=d},
b0n:function b0n(d){this.a=d},
b0o:function b0o(d){this.a=d},
b0p:function b0p(d){this.a=d},
b0q:function b0q(){},
cmK(d,e,f){return new B.Wy(d,f,e,null)},
Wy:function Wy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Wz:function Wz(){this.c=this.a=null},
b0s:function b0s(){},
b0u:function b0u(d){this.a=d},
b0t:function b0t(d){this.a=d},
cud(d,e,f,g){var x,w={}
w.a=d
x=new B.adn(g.i("adn<0>"))
x.aR8(e,f,w,g)
return x},
adn:function adn(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPf:function aPf(d,e){this.a=d
this.b=e},
aPe:function aPe(d){this.a=d},
a1Q:function a1Q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bpd:function bpd(){},
ajM:function ajM(d){this.b=this.a=$
this.$ti=d},
ajN:function ajN(){},
ckM(d,e){return B.cJb(d,e)},
cJb(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$ckM=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a3P("ws")&&!d.a3P("wss"))throw A.n(A.fx(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Bq(r,A.it(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bt(u,y.V)
if(J.r(r.readyState,1))p.da(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i5(new B.MW("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qQ(r,"open",!1,y.C).gP(0).bk(0,new B.aGe(p,q),y.H)
t=y.C
s=y.H
new A.qQ(r,"error",!1,t).gP(0).bk(0,new B.aGf(p,q),s)
A.ia(r,"message",new B.aGg(q),!1,y.m)
new A.qQ(r,"close",!1,t).gP(0).bk(0,new B.aGh(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ckM,w)},
Bq:function Bq(d,e){this.a=d
this.b=e},
aGe:function aGe(d,e){this.a=d
this.b=e},
aGf:function aGf(d,e){this.a=d
this.b=e},
aGg:function aGg(d){this.a=d},
aGh:function aGh(d,e){this.a=d
this.b=e},
cnp(){return new B.MV("Connection Closed")},
wc:function wc(){},
Mn:function Mn(d){this.a=d},
HN:function HN(d){this.a=d},
Ic:function Ic(d,e){this.a=d
this.b=e},
MW:function MW(d){this.a=d},
MV:function MV(d){this.a=d},
cIv(d){var x=null,w=$.aQ,v=new B.ajM(y.Z),u=y.X,t=A.it(x,x,x,!0,u),s=A.it(x,x,x,!0,u)
v.a=B.cud(new A.dd(s,A.y(s).i("dd<1>")),new A.OX(t),!0,u)
v.b=B.cud(new A.dd(t,A.y(t).i("dd<1>")),new A.OX(s),!1,u)
v=new B.aCk(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aQT(d)
return v},
aCk:function aCk(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aCo:function aCo(d){this.a=d},
aCl:function aCl(d){this.a=d},
aCm:function aCm(d){this.a=d},
aCn:function aCn(d,e){this.a=d
this.b=e},
aCp:function aCp(d){this.a=d},
ayt:function ayt(d,e){this.b=d
this.a=e},
all:function all(d){this.a=d},
d1i(d){switch(d){case"new":return D.bcH
case"checking":return D.bcI
case"connected":return D.bcK
case"completed":return D.bcJ
case"failed":return D.Sj
case"disconnected":return D.bcM
case"closed":return D.Sk
case"count":return D.bcL}return D.Sk},
d1j(d){switch(d){case"new":return D.Sl
case"gathering":return D.bcN
case"complete":return D.bcO}return D.Sl},
d3V(d){switch(d){case"stable":return D.bcP
case"have-local-offer":return D.bcQ
case"have-local-pranswer":return D.bcS
case"have-remote-offer":return D.bcR
case"have-remote-pranswer":return D.bcT
case"closed":return D.Su}return D.Su},
d3f(d){switch(d){case"new":return D.So
case"connecting":return D.Sp
case"connected":return D.Sq
case"closed":return D.xE
case"disconnected":return D.Sn
case"failed":return D.Sm}return D.xE},
cDc(d){if(d==null)return null
return $.d4l.h(0,d)},
zk:function zk(d,e){this.a=d
this.b=e},
Ws:function Ws(d,e){this.a=d
this.b=e},
zi:function zi(d,e){this.a=d
this.b=e},
oS:function oS(d,e){this.a=d
this.b=e},
ahh:function ahh(d,e){this.a=d
this.b=e},
zj:function zj(d,e){this.a=d
this.b=e},
b05:function b05(){},
Ul:function Ul(){},
Kb:function Kb(){},
aW1:function aW1(){},
La:function La(d,e,f){this.a=d
this.b=e
this.c=f},
Wt:function Wt(){},
cmI:function cmI(){},
ahf:function ahf(){},
Lb:function Lb(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
L9:function L9(d){this.b=d},
b0h:function b0h(d){this.d=d},
Wu:function Wu(){},
b0m:function b0m(){},
EP:function EP(d,e){this.a=d
this.b=e},
YJ:function YJ(d,e,f){this.a=d
this.b=e
this.d=f},
Wv:function Wv(d,e){this.b=d
this.c=e},
Wx:function Wx(d,e,f){this.a=d
this.b=e
this.c=f},
cp0(){var x=0,w=A.l(y.H),v
var $async$cp0=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cp0,w)},
clJ(d){var x=0,w=A.l(y.y)
var $async$clJ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.l(0))
throw A.n("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$clJ,w)},
afx(d){var x=0,w=A.l(y.H),v
var $async$afx=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.bbA("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$afx)
case 2:return A.j(null,w)}})
return A.k($async$afx,w)},
aYa(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYa=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.l2(y.f.a(A.H9(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.a_T(0,u),$async$aYa)
case 5:case 4:v=A.dT(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYa,w)},
bbA(d,e,f,g){return B.cTg(d,e,f,g,f.i("0?"))},
cTg(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bbA=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.bbz(),$async$bbA)
case 3:v=D.NR.cl(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bbA,w)},
bbz(){var x=0,w=A.l(y.H),v,u
var $async$bbz=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cye?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.NR.cl("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bbz)
case 4:$.cye=!0
case 3:return A.j(null,w)}})
return A.k($async$bbz,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.IP.prototype={
F(d,e){this.a.F(0,e)},
eb(d,e){this.a.eb(d,e)},
ao(d){return this.a.ao(0)},
$ieL:1}
B.Yi.prototype={
ik(d){var x=A.cP("subscription"),w=A.it(new B.b6V(x),null,null,!0,this.$ti.y[1])
x.b=d.iz(new B.b6W(this,w),w.gpO(w),w.gua())
return new A.dd(w,A.y(w).i("dd<1>"))}}
B.aDT.prototype={}
B.LW.prototype={}
B.ab3.prototype={}
B.xM.prototype={
O(){return new B.a13(A.b6(y.N),C.Z)}}
B.a13.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b5y(B.cwp(),B.cwp())
p.d!==$&&A.aS()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.aaK(new A.dm(o,o,y.g),new A.dm(o,o,y.n))
p.e!==$&&A.aS()
p.e=v
x.ch=new B.bli(p)
p.fy=!0
p.fx!==$&&A.aS()
p.fx=new B.aeK()
u=w.x
if(u!=null){t=$.jO()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jO()
t=p.r
s=w.e
q=w.d
u.bAu(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Vj()
return}if(x.f)p.WD()
p.tz()},
WD(){var x=0,w=A.l(y.H),v,u=this,t
var $async$WD=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uN("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$WD)
case 3:case 1:return A.j(v,w)}})
return A.k($async$WD,w)},
m(){var x=this,w=x.cy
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
w.d9()
if(x.fy)w.hF()
w=$.jO()
if(!(w.r&&w.a===x.r&&!x.y)){B.cfW()
w=x.d
w===$&&A.e()
w.hF()
w=x.e
w===$&&A.e()
w.PO()}x.a5()},
Vj(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Vj=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.gnR()
o=$.jO()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qp(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ep(m)}B.cBK(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.d(o.bu("/messagerie/appels/"+s.r+"/signaux"),$async$Vj)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.cmV(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mI(A.b("Appel termin\xe9"))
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
break}n.f=new B.bl6(s)
n.r=new B.bl7(s)
n.w=new B.bl8(s)
s.z=!0
if(o)s.k(new B.bl9())
s.dx=A.hN(C.ch,new B.bla(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.ci(n,A.y(n).i("ci<1>")).dj(s.gaxC())
o=o.w
s.fr=new A.ci(o,A.y(o).i("ci<1>")).dj(new B.blb())
s.cy=A.hN(C.ej,new B.blc(s))
s.yG()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Vj,w)},
b0e(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.de(C.ek,new B.bkJ(this))},
tz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tz=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$tz)
case 10:r=e
j=s.r=B.aDU(r).a
x=8
break
case 9:i=$.al()
x=11
return A.d(i.Gp(j.c),$async$tz)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jO()
i.bAc(j)
B.cBK(s.r)
if(s.a.f)i.a1s()
q=B.aDU(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mI(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.gnR()
g="ice"
s.a.toString
j=$.al()
p=j.a2p()
o=s.LR()
x=12
return A.d(p,$async$tz)
case 12:n=e
m=B.cKb(n)
x=15
return A.d(o,$async$tz)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bkM(s))
x=16
return A.d(A.fJ(C.oi,null,y.z),$async$tz)
case 16:if(s.c==null){x=1
break}s.mI(null)
x=1
break
case 14:s.b0e()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.xj(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tz)
case 17:j.f=new B.bkN(s)
j.r=new B.bkO(s)
j.w=new B.bkP(s)
if(s.c==null){x=1
break}s.k(new B.bkQ(s))
i.bHB()
s.dx=A.hN(C.ch,new B.bkR(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.ci(i,A.y(i).i("ci<1>")).dj(s.gaxC())
i=j.w
s.fr=new A.ci(i,A.y(i).i("ci<1>")).dj(new B.bkS())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.au(l)!==0){s.a.toString
$.al()
j.a0U(C.d.iD("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hN(C.ej,new B.bkT(s))
s.yG()
u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
if(s.c==null){x=1
break}A.r3().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aGl(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cc?k.a:s.bc8(g)
j.A(y.q).f.G(A.K(null,null,null,null,null,C.l,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mI(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tz,w)},
bc8(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
LR(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$LR=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a8A(),$async$LR)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.Hq(!1),$async$LR)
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
return A.k($async$LR,w)},
a8A(){var x=0,w=A.l(y.y),v,u=this
var $async$a8A=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aB2(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8A,w)},
yG(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yG=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.d(p.bu("/messagerie/appels/"+s.r+"/signaux"),$async$yG)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.axD(B.cmV(q))}u=2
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
return A.k($async$yG,w)},
axD(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.MW(d)
break
case"reponse":if(!t.a.f)return
v=B.cCJ(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_S(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.ble(t),y.a).ha(new B.blf(t))
break
case"candidat_ice":u=B.d_d(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a_K(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Kl()
break
case"refuse":t.mI(A.b("Appel refus\xe9"))
break
case"annule":t.mI(A.b("Appel annul\xe9"))
break
case"termine":t.mI(A.b("Appel termin\xe9"))
break}},
Kl(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Kl=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.r7(),$async$Kl)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bkI(s))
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
return A.d(q.FP(),$async$Kl)
case 14:r=e
if(s.c!=null&&!s.y)s.WW("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mI(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Kl,w)},
MW(d){return this.blm(d)},
blm(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$MW=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cCJ(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.r7(),$async$MW)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bl2(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bl3(s))
$.jO().aDX("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.FQ(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$MW)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Z1()
s.WW("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mI(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$MW,w)},
Z1(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Z1=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.d9()
u.k(new B.bl_(u,!1))
t=$.jO()
t.bK1()
s=u.Q
t.ahm(u.as,s)
B.cp0()
case 1:return A.j(v,w)}})
return A.k($async$Z1,w)},
yA(d,e,f){return this.b2b(d,e,f)},
WW(d,e){return this.yA(d,e,!0)},
b2b(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yA=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.d(s.aBN(t.r,e,d),$async$yA)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mI(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yA,w)},
MM(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$MM=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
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
return A.d(q.Ql(r,"termine"),$async$MM)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cfW()
$.jO().T3()
r=s.c
if(r!=null)A.M(r,!1).bB()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$MM,w)},
av6(){var x=this
if(!x.x||x.y)return
$.jO().bLS()
x.k(new B.bl0(x))
$.aV.aR$.push(new B.bl1(x))},
mI(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.d9()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.Ql(x,"termine").ha(new B.bld())}if(d!=null&&v.c!=null)v.c.A(y.q).f.G(A.K(u,u,u,u,u,C.l,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
B.cfW()
$.jO().T3()
x=v.c
if(x!=null)A.M(x,!1).bB()},
Vs(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Vs=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a7B(u),$async$Vs)
case 2:if(v.c!=null)v.k(new B.bkE(v,u))
$.jO().ahm(v.as,u)
return A.j(null,w)}})
return A.k($async$Vs,w)},
Vr(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Vr=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.Vk(!v.as),$async$Vr)
case 2:u=$.jO()
t=v.Q
u.ahm(v.as,t)
return A.j(null,w)}})
return A.k($async$Vr,w)},
Vk(d){return this.aTH(d)},
aTH(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Vk=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.II(d),$async$Vk)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.r3().$1("Appel : haut-parleur impossible : "+A.aGl(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bkB(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Vk,w)},
Cr(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Cr=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.F4(),$async$Cr)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.G(A.K(null,null,null,null,null,C.l,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.Uf(!0),$async$Cr)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bkC(u))
$.jO().aDW(!0)
u.WW("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.Uf(q),$async$Cr)
case 7:if(u.c!=null)u.k(new B.bkD(u,q))
$.jO().aDW(q)
case 1:return A.j(v,w)}})
return A.k($async$Cr,w)},
JD(){var x=0,w=A.l(y.H),v=this,u
var $async$JD=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.a01(),$async$JD)
case 2:return A.j(null,w)}})
return A.k($async$JD,w)},
awK(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jO()
if(w.x){u=A.b(v)
x=C.e.av(w.cx.a,1e6)
return u+" "+(C.d.b7(C.e.l(C.e.av(x,60)),2,"0")+":"+C.d.b7(C.e.l(C.e.a4(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Vt(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Vt=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.G(A.K(null,null,null,null,null,C.l,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.F4(),$async$Vt)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.G(A.K(null,null,null,null,null,C.l,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bkH(u))
$.jO().aDX("video")
u.WW("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$Vt,w)},
Jh(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Jh=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.UC(),$async$Jh)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bQ(s)?A.b("Statistiques indisponibles pour cet appel."):B.cBV(s)
t=u.c
t.toString
x=4
return A.d(A.br(null,null,!0,null,new B.bkA(r),t,null,!0,y.H),$async$Jh)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Jh,w)},
JG(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$JG=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.Fb(),$async$JG)
case 5:if(u.c!=null)u.k(new B.bkF())
x=1
break
case 4:x=6
return A.d(t.B2(),$async$JG)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.G(A.K(null,null,null,null,null,C.l,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bkG())
case 1:return A.j(v,w)}})
return A.k($async$JG,w)},
bfw(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.aA4,u,u,new B.bkV(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.df,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.axp:D.axj,C.f,u,u,u)
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bkW(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.df,u,u,u),u,u))}if(v.x){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.aA2,u,u,new B.bkX(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.df,u,u,u),u,u))
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.azM,u,u,new B.bkY(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.df,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dS(D.tz,new B.bkZ(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qp(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e3(p,B.cmK(o.e,!1,D.Sv),C.w,!1,p,q.gamW(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b3)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bq(A.A(A.a([new B.Op(x,v,u,56,p),C.X,B.cAA(x,22),C.v,A.c(q.awK(),p,p,p,p,p,D.yW,p,p,p)],y.p),C.n,C.i,C.I),p,p)}x=A.a([A.zd(0,x)],y.p)
if(q.ch)x.push(A.f_(p,A.jr(A.Q(12),B.cmK(o.d,!0,D.Sv),C.aS),160,p,p,16,16,110))
if(q.ch)x.push(A.f_(p,new A.ag(36,36,A.aC(!1,D.aA3,C.m,p,C.o,p,p,p,p,q.gamW(),p,A.cr(C.ai0,p,p,p,p,C.T,C.cF,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.f_(p,new B.a_L(q.gav5(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.f_(24,B.cyy(q.ay,!0,v,o,q.gan_(),q.gamV(),q.gamX(),q.gamY(),q.gatH(),q.gauL(),!0),p,p,0,0,p,p))
x=A.eh(C.bj,x,C.l,C.bi,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.f_(p,A.oJ(B.cmK(o.e,!1,D.xG),0),1,p,0,p,0,1))
if(q.x)v.push(A.f_(p,new B.a_L(q.gav5(),p),p,p,16,p,16,p))
o=B.cAA(q.a.e,24)
u=A.c(q.awK(),p,p,p,p,p,D.yW,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.Y(A.bq(new B.Op(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.X,o,C.v,new A.H(C.oz,u,p),t,B.cyy(q.ay,!1,r,s,q.gan_(),q.gamV(),q.gamX(),q.gamY(),q.gatH(),q.gauL(),q.x),C.X],x),C.n,C.i,C.k))
v=A.eh(C.bj,v,C.l,C.bi,p)
o=v}return A.Wa(w,A.dv(p,C.j,A.eC(!0,o,C.T,!0),p,p,p),new B.blg(q),y.K)}}
B.anN.prototype={
v(d){var x,w,v=this,u=null,t=A.Q(28),s=A.Y(new B.Al(C.va,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.axq:D.axr,q=A.b("Appel vid\xe9o")
r=A.Y(new B.Al(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.axa:D.ax9
w=y.p
q=A.V(A.a([s,r,A.Y(new B.Al(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.i,C.k,u,u)
x=A.b("Plus")
return A.W(u,A.A(A.a([q,C.X,A.V(A.a([A.Y(new B.Al(C.En,!1,x,v.r?v.Q:u,u,u),1),A.Y(new B.Al(D.Ej,!1,A.b("Terminer"),v.as,C.bO,u),1),D.atW],w),C.n,u,C.i,C.k,u,u)],w),C.n,C.i,C.I),C.m,u,u,new A.Z(D.tz,u,u,t,u,u,C.B),u,u,u,C.ox,D.anV,u,u,u)}}
B.a_L.prototype={
v(d){var x=null
return A.A(A.a([new A.ag(48,48,A.aC(!1,D.azL,C.m,x,C.o,x,x,x,x,this.c,x,A.cr(C.ln,x,x,x,x,C.T,C.cF,x,x)),x),C.Y,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.Wk,x,x,x)],y.p),C.n,C.i,C.I)}}
B.Al.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.ln
if(!r)x=C.f
else x=u.d?C.j:C.f
r=u.f
w=r==null?0.4:1
v=A.cr(s,t,t,t,t,C.T,C.cF,t,t)
return A.oJ(A.A(A.a([new A.ag(72,72,A.aC(!1,A.ax(u.c,x,t,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.blB,C.a5,t,t)],y.p),C.n,C.i,C.I),w)}}
B.Op.prototype={
O(){return new B.at0(null,null)}}
B.at0.prototype={
W(){var x,w=this
w.a_()
x=A.cn(null,A.cR(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.SK(0,!0)
w.d!==$&&A.aS()
w.d=x},
aV(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cR(0,0,x?1100:2400,0)
w.SK(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aPW()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iF(v,x,v,v,t):A.iF(C.r,v,A.c(B.cCa(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ag(r,r,A.hG(q,new B.c1g(w,s),u),v)}}
B.a7M.prototype={
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gel())
x.b2$=null
x.a5()},
bL(){this.cj()
this.cb()
this.em()}}
B.b5y.prototype={
Hq(d){return this.bJJ(!1)},
bJJ(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Hq=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iR(0),$async$Hq)
case 3:$.aBH()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.Uk().BA(0,A.X(["audio",r,"video",!1],s,y.z)),$async$Hq)
case 4:q=f
u.b=q
t.sBN(0,q)
case 1:return A.j(v,w)}})
return A.k($async$Hq,w)},
xj(d,e){return this.bKA(d,!1)},
bKA(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xj=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iR(0),$async$xj)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.Hq(!1),$async$xj)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aBH().afn(d,A.z(y.N,y.z)),$async$xj)
case 6:t=v.a=g
s=u.Iv(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.a_H(0,p,u),$async$xj)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.d(v.E2(),$async$xj)
case 11:t.e=new B.b5A(v)
t.Q=new B.b5B(v)
t.d=new B.b5C(v)
return A.j(null,w)}})
return A.k($async$xj,w)},
b01(d){var x,w,v,u=this
u.c=d
x=d.qp(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBN(0,d)
u.Jw()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBN(0,d)
v=u.r
if(v!=null)v.$0()}}},
Jw(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Jw=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.TK(0)
if(m==null)m=C.a9
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aYa(n,s),$async$Jw)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.r3().$1("Appel : volume distant impossible : "+A.aGl(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Jw,w)},
E2(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$E2=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cPO(o)
m=B.cPN(o)
B.cPM(o)
r=new B.b0h(m)
q=r.d
if(q==null||J.au(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.IM(r),$async$E2)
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
return A.k($async$E2,w)},
FP(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FP=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a16(0),$async$FP)
case 3:t=e
x=4
return A.d(s.IK(0,t),$async$FP)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FP,w)},
FQ(d){return this.bzn(d)},
bzn(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FQ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.IN(0,new B.EP(d.h(0,"sdp"),d.h(0,"type"))),$async$FQ)
case 3:x=4
return A.d(s.a13(0),$async$FQ)
case 4:t=f
x=5
return A.d(s.IK(0,t),$async$FQ)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FQ,w)},
a_S(d){return this.buR(d)},
buR(d){var x=0,w=A.l(y.H),v=this,u
var $async$a_S=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.IN(0,new B.EP(d.h(0,"sdp"),d.h(0,"type"))),$async$a_S)
case 2:return A.j(null,w)}})
return A.k($async$a_S,w)},
a_K(d){return this.buw(d)},
buw(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a_K=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.a_B(new B.La(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$a_K)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_K,w)},
a7B(d){return this.aJO(d)},
aJO(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a7B=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.TK(0)
if(r==null)r=C.a9
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slX(0,t)
return A.j(null,w)}})
return A.k($async$a7B,w)},
II(d){return this.aJC(d)},
aJC(d){var x=0,w=A.l(y.H),v=this
var $async$II=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.afx(d),$async$II)
case 2:v.CW=d
x=3
return A.d(v.Jw(),$async$II)
case 3:return A.j(null,w)}})
return A.k($async$II,w)},
Uf(d){return this.aJt(d)},
aJt(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Uf=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qp(0)
if(s==null)s=C.a9
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slX(0,d)
return A.j(null,w)}})
return A.k($async$Uf,w)},
a01(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a01=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qp(0)
if(s==null)s=D.HP
if(s.length===0){x=1
break}x=3
return A.d(B.clJ(C.c.gP(s)),$async$a01)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a01,w)},
r7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r7=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qp(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aBH()
m=y.N
l=y.S
x=7
return A.d(new B.Uk().BA(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r7)
case 7:r=a2
q=J.cro(r)
if(J.au(q)===0){v=!1
x=1
break}p=J.fd(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dT(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.cV(m,y.H),$async$r7)
case 8:s.d.sBN(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cHH(e,p,m),$async$r7)
case 9:o=a2
s.as=o
x=10
return A.d(s.E2(),$async$r7)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.crn(m)
if(m==null)m=C.a9
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a93(n)
if(!i.b(g)){f=new A.aM($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$r7)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.D)(m),++h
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
return A.k($async$r7,w)},
F4(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$F4=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.r7(),$async$F4)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.FP(),$async$F4)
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
return A.k($async$F4,w)},
B2(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$B2=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cm()===C.b8){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aBH()
x=7
return A.d(new B.Uk().Ii(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$B2)
case 7:q=a3
p=J.cro(q)
if(J.au(p)===0){v=!1
x=1
break}o=J.fd(p)
l=s.b
k=l==null?null:l.qp(0)
n=k==null?D.HP:k
s.ax=J.au(n)!==0?J.fd(n):null
x=8
return A.d(r.a5P(o),$async$B2)
case 8:s.at=q
s.ay=!0
s.d.sBN(0,q)
x=9
return A.d(s.E2(),$async$B2)
case 9:o.c=new B.b5z(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.crn(l)
if(l==null)l=C.a9
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a93(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$B2)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.D)(l),++f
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
return A.k($async$B2,w)},
Fb(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fb=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a5P(q),$async$Fb)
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
o=o==null?null:o.Iv(0)
if(o==null)o=C.a9
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a93(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$Fb)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.D)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBN(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fb,w)},
UC(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$UC=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.b_
x=1
break}u=4
x=7
return A.d(J.cI5(o),$async$UC)
case 7:r=e
q=B.d3C(r,s.Q)
s.Q=q
A.r3().$1("Appel : statistiques : "+B.cBV(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.b_
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UC,w)},
hF(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hF=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Iv(0)
if(p==null)p=C.a9
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a93(r)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hF)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.D)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.d(B.afx(!1),$async$hF)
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
p=p==null?null:p.ao(0)
x=20
return A.d(y.x.b(p)?p:A.cV(p,y.H),$async$hF)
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
p=p==null?null:p.Iv(0)
if(p==null)p=C.a9
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a93(q)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hF)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.D)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.d(s.d.m(),$async$hF)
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
return A.d(s.e.m(),$async$hF)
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
return A.k($async$hF,w)}}
B.aaK.prototype={
gbxn(){return this.b!=null&&!this.e},
a0U(d,e){return this.bxo(d,e)},
bxo(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0U=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.Jv(),$async$a0U)
case 2:return A.j(null,w)}})
return A.k($async$a0U,w)},
Jv(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Jv=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.au(r)===0){x=1
break}u=4
q=B.cIv(B.ckM(A.ct(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$Jv)
case 7:s.f=0
p=s.y
if(p!=null&&J.au(p)!==0)try{o=y.N
q.gkU().a.F(0,C.ac.eU(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dd(o,A.y(o).i("dd<1>")).by(s.gbkq(),!0,s.gbip(),new B.aHm(s))
u=2
x=6
break
case 4:u=3
m=t
s.abY()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Jv,w)},
bkr(d){var x,w,v,u
try{x=C.ac.cU(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cmV(w))}catch(u){}},
abY(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aOY[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.de(A.cR(0,0,0,x),new B.aHn(w))},
PO(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$PO=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.d(y.x.b(s)?s:A.cV(s,y.H),$async$PO)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkU().ao(0)
x=7
return A.d(y._.b(s)?s:A.cV(s,y.z),$async$PO)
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
return A.k($async$PO,w)}}
B.aeK.prototype={
uN(d){return this.bGH(d)},
bGH(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uN=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.Qq():r).aX(0),$async$uN)
case 6:r=t.a
r.toString
x=7
return A.d(r.vi(A.xc(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$uN)
case 7:x=8
return A.d(t.a.jK(C.Nm),$async$uN)
case 8:x=9
return A.d(t.a.j1(1),$async$uN)
case 9:x=10
return A.d(t.a.eq(0),$async$uN)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.r3().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uN,w)},
d9(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$d9=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aX(0)
x=6
return A.d(y.x.b(s)?s:A.cV(s,y.H),$async$d9)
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
hF(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hF=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.cV(s,y.H),$async$hF)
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
return A.k($async$hF,w)}}
B.b06.prototype={
afn(d,e){return this.byX(d,e)},
byX(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$afn=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i3(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.m(s)
v=B.cPL(C.di.gnH().bw(new A.fz(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$afn,w)}}
B.q0.prototype={
TK(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dj(w,A.a_(w).i("dj<1,aL>"))
J.fZ(w,new B.aWh(x))
return x},
qp(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dj(w,A.a_(w).i("dj<1,aL>"))
J.fZ(w,new B.aWi(x))
return x},
Iv(d){var x=A.F(this.TK(0),!0,y.G)
C.c.t(x,this.qp(0))
return x}}
B.afd.prototype={
aRs(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aWe(x)))
w.addEventListener("mute",A.cb(new B.aWf(x)))
w.addEventListener("unmute",A.cb(new B.aWg(x)))},
slX(d,e){this.d.enabled=e},
a_T(d,e){return this.buU(0,e)},
buU(d,e){var x=0,w=A.l(y.H),v=this
var $async$a_T=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dO(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a_T)
case 2:return A.j(null,w)}})
return A.k($async$a_T,w)},
aX(d){var x=0,w=A.l(y.H),v=this
var $async$aX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aX,w)}}
B.Uk.prototype={
BA(d,e){return this.aIC(0,e)},
aIC(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BA=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d1M())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.h_(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aW3())
e.ce(0,"audio",new B.aW4())}catch(a0){A.r2("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eB(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aW5(r))
J.h_(e.h(0,"audio"),"optional")
J.o2(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bE(a0)
A.r2("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.d(A.dO(o.getUserMedia(h.a(n)),h),$async$BA)
case 10:m=a2
i=m
h=i.id
v=new B.q0(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BA)
case 11:l=a2
h=l
g=h.id
v=new B.q0(h,g,"local")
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
return A.k($async$BA,w)},
Ii(d){return this.aI0(d)},
aI0(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ii=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.d(A.dO(s.getDisplayMedia(n.a(r)),n),$async$Ii)
case 10:q=f
n=q
m=n.id
v=new B.q0(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.ce(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$Ii)
case 11:p=f
l=p
m=l.id
v=new B.q0(l,m,"local")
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
return A.k($async$Ii,w)}}
B.ahe.prototype={
aRC(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.b08(x)))
w.addEventListener("icecandidate",A.cb(new B.b09(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.b0a(x)))
w.onicegatheringstatechange=A.cb(new B.b0b(x))
w.addEventListener("signalingstatechange",A.cb(new B.b0c(x)))
if(!$.cpY())w.addEventListener("connectionstatechange",A.cb(new B.b0d(x)))
w.addEventListener("negotiationneeded",A.cb(new B.b0e(x)))
w.addEventListener("track",A.cb(new B.b0f(x)))},
a16(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a16=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dO(s.createOffer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a16)
case 3:t=f
v=new B.EP(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a16,w)},
a13(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a13=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dO(s.createAnswer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a13)
case 3:t=f
v=new B.EP(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a13,w)},
IK(d,e){return this.aJI(0,e)},
aJI(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IK=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$IK)
case 2:return A.j(null,w)}})
return A.k($async$IK,w)},
IN(d,e){return this.aJY(0,e)},
aJY(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IN=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$IN)
case 2:return A.j(null,w)}})
return A.k($async$IN,w)},
a_B(d){return this.bu2(d)},
bu2(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a_B=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_B)
case 2:return A.j(null,w)}})
return A.k($async$a_B,w)},
TW(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$TW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dO(r.getStats(),y.m),$async$TW)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8b(new B.b0g(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$TW,w)},
ao(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ao=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dT(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ao,w)},
a_H(d,e,f){return this.buq(0,e,f)},
buq(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a_H=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahg(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a_H,w)}}
B.ahg.prototype={
a5P(d){return this.bMl(d)},
bMl(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a5P=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.j(null,w)}})
return A.k($async$a5P,w)},
IM(d){return this.aJQ(d)},
aJQ(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$IM=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ab<1,at<o,@>>")
n=A.ce(A.F(new A.ab(o,new B.b0l(),n),!0,n.i("aE.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dO(p.setParameters(r),y.X),$async$IM)
case 7:x=8
return A.d(A.dT(!0,y.y),$async$IM)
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
return A.k($async$IM,w)}}
B.cmJ.prototype={
aX(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aX,w)}}
B.Ww.prototype={
saEa(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GE()
if(x!=null)x.style.objectFit=e},
axK(){var x=this,w=x.GE(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aAK(u,x.z!=null,0,t))},
sBN(d,e){var x,w,v,u,t=this
if(e==null){x=t.GE()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qp(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dj(x,A.a_(x).i("dj<1,aL>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.TK(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dj(x,A.a_(x).i("dj<1,aL>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b24()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GE()
if(u!=null){u.srcObject=t.x
x=t.GE()
x.toString
t.amD(x)}t.sp(0,t.a.bxT(t.z!=null))},
b24(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GE(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GE()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eX()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iR(d){var x=0,w=A.l(y.H),v=this
var $async$iR=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.PL()
$.u1().xo("RTCVideoRenderer-"+v.Q,new B.b0r(v),!0)
return A.j(null,w)}})
return A.k($async$iR,w)},
amD(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Wy.prototype={
O(){return new B.Wz()}}
B.Wz.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ac(0,v.gbdY())
x=v.a
w=x.c
w.as=x.e
w.saEa(0,x.d===D.xG?"contain":"cover")},
bdZ(){if(this.c!=null)this.k(new B.b0s())},
m(){if(this.c!=null)this.a5()},
aV(d){var x,w
this.ba(d)
A.de(A.cR(0,0,10,0),new B.b0u(this))
x=this.a
w=x.c
w.saEa(0,x.d===D.xG?"contain":"cover")},
v(d){return new A.hq(new B.b0t(this),null)}}
B.adn.prototype={
aR8(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aS()
x.a=new B.a1Q(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gja())f.a=new B.Yi(g.i("@<0>").aY(g).i("Yi<1,2>")).ik(f.a)
w=A.it(null,new B.aPf(f,x),null,!0,g)
x.b!==$&&A.aS()
x.b=w},
atx(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.ao(0)}}
B.a1Q.prototype={
F(d,e){if(this.e)throw A.n(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
eb(d,e){if(this.e)throw A.n(A.ar("Cannot add event after closing."))
if(this.d)return
this.b54(d,e)},
hu(d){return this.eb(d,null)},
b54(d,e){var x=this
if(x.w){x.a.a.eb(d,e)
return}x.c.ky(d,e)
x.aty()
x.b.atx()
x.a.a.ao(0).ha(new B.bpd())},
ao(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.atx()
x.c.da(0,x.a.a.ao(0))}return x.c.a},
aty(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieL:1}
B.ajM.prototype={}
B.ajN.prototype={}
B.Bq.prototype={
ao7(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Ic(d,e))
x.ao(0)},
akh(d){var x
if((this.b.b&4)!==0)throw A.n(B.cnp())
x=A.ce(d)
x.toString
this.a.send(x)},
zU(d,e,f){return this.bx0(0,e,f)},
bx0(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$zU=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.cnp())
u.ao(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$zU,w)},
$icno:1}
B.wc.prototype={}
B.Mn.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Mn&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.HN.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.HN&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hA(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Ic.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Ic&&e.a===this.a&&e.b===this.b},
gH(d){return A.hA([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.MW.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibN:1}
B.MV.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aCk.prototype={
gkU(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.ayt(w,x)}return v},
aQT(d){d.iW(0,new B.aCo(this),new B.aCp(this),y.a)}}
B.ayt.prototype={
ao(d){var x=this.b
x.e=x.d=null
return this.aLY(0)}}
B.all.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibN:1}
B.zk.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Ws.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zi.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oS.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahh.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zj.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b05.prototype={}
B.Ul.prototype={}
B.Kb.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aW1.prototype={}
B.La.prototype={}
B.Wt.prototype={}
B.cmI.prototype={}
B.ahf.prototype={}
B.Lb.prototype={}
B.L9.prototype={}
B.b0h.prototype={}
B.Wu.prototype={}
B.b0m.prototype={}
B.EP.prototype={}
B.YJ.prototype={}
B.Wv.prototype={}
B.Wx.prototype={
aAK(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Wx(x,w,v)},
bxT(d){return this.aAK(null,d,null,null)},
l(d){var x=this
return A.ak(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(LW)","bZ(La)","bZ(Wv)","bZ(oS)","~(@)","q0(@)","L9(aL)","at<o,@>(Lb)","bZ(cno)","~(wc)"])
B.b6V.prototype={
$0(){return J.cHK(this.a.bl())},
$S:1}
B.b6W.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.eb(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cgO.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.eU(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.cgN.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aDV.prototype={
$1(d){if(d==null)return null
return A.bC(J.m(d))},
$S:108}
B.bli.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blh())},
$S:0}
B.blh.prototype={
$0(){},
$S:0}
B.bl6.prototype={
$1(d){this.a.yA("candidat_ice",d,!1)},
$S:170}
B.bl7.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bl5(x))},
$S:0}
B.bl5.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bl8.prototype={
$0(){this.a.mI(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bl9.prototype={
$0(){},
$S:0}
B.bla.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bl4(x,w))},
$S:32}
B.bl4.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ep(this.b)},
$S:0}
B.blb.prototype={
$1(d){},
$S:211}
B.blc.prototype={
$1(d){this.a.yG()},
$S:32}
B.bkJ.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yA("annule",C.b_,!1)
x.mI(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bkM.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bkN.prototype={
$1(d){this.a.yA("candidat_ice",d,!1)},
$S:170}
B.bkO.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bkL(x))},
$S:0}
B.bkL.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bkP.prototype={
$0(){this.a.mI(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bkQ.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bkR.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bkK(x,w))},
$S:32}
B.bkK.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ep(this.b)},
$S:0}
B.bkS.prototype={
$1(d){},
$S:211}
B.bkT.prototype={
$1(d){this.a.yG()},
$S:32}
B.ble.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Z1()},
$S:36}
B.blf.prototype={
$1(d){this.a.mI(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bkI.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bl2.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bl3.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bl_.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.Z},
$S:0}
B.bl0.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bl1.prototype={
$1(d){var x=this.a.c
if(x!=null)A.M(x,!1).bB()},
$S:9}
B.bld.prototype={
$1(d){return A.z(y.N,y.z)},
$S:204}
B.bkE.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bkB.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bkC.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bkD.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bkH.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bkA.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.df,x,x,x),v=this.a,u=A.cY(A.c(v,x,x,x,x,x,C.df,x,x,x),x,C.w,x,x,x,C.H)
return A.bA(A.a([A.aG(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bky(d),x,x),A.aG(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bkz(v,d),x,x)],y.p),D.tz,u,x,w)},
$S:7}
B.bky.prototype={
$0(){return A.M(this.a,!1).bB()},
$S:0}
B.bkz.prototype={
$0(){var x,w,v=null
A.xw(new A.rk(this.a))
x=this.b
A.M(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.G(A.K(v,v,v,v,v,C.l,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bkF.prototype={
$0(){},
$S:0}
B.bkG.prototype={
$0(){},
$S:0}
B.bkV.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.JD()},
$S:0}
B.bkW.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.JG()},
$S:0}
B.bkX.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.Jh()},
$S:0}
B.bkY.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).RC().bk(0,new B.bkU(x),y.H)},
$S:0}
B.bkU.prototype={
$1(d){return this.a.av6()},
$S:5}
B.bkZ.prototype={
$1(d){return A.eC(!0,A.A(this.a,C.n,C.i,C.I),C.T,!0)},
$S:79}
B.blg.prototype={
$2(d,e){if(!d)this.a.MM()},
$S:186}
B.c1g.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cxL(A.W(u,u,C.m,u,u,new A.Z(u,u,A.bc(C.r.aO(t*(1-s)),C.z,3),u,u,u,C.aP),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.W(u,u,C.m,u,u,new A.Z(u,u,A.bc(C.r,C.z,2),u,u,u,C.aP),u,w,u,u,u,u,u,w)
e.toString
return A.eh(C.a3,A.a([s,w,e],y.p),C.l,C.bi,u)},
$S:1243}
B.chh.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aF(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1244}
B.b5A.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b5B.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b01(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b5C.prototype={
$1(d){var x
if(d===D.Sj){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b5z.prototype={
$0(){var x=this.a
if(x.ay){x.Fb()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aHm.prototype={
$1(d){return this.a.abY()},
$S:24}
B.aHn.prototype={
$0(){var x=this.a
if(!x.e)x.Jv()},
$S:0}
B.ci1.prototype={
$1(d){return d.length!==0},
$S:6}
B.aWh.prototype={
$1(d){return this.a.push(B.cm8(d))},
$S:24}
B.aWi.prototype={
$1(d){return this.a.push(B.cm8(d))},
$S:24}
B.aWe.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aWf.prototype={
$1(d){},
$S:27}
B.aWg.prototype={
$1(d){},
$S:27}
B.aW3.prototype={
$0(){return!1},
$S:38}
B.aW4.prototype={
$0(){return!1},
$S:38}
B.aW5.prototype={
$1(d){J.fZ(d,new B.aW2(this.a))},
$S:170}
B.aW2.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.b08.prototype={
$1(d){},
$S:27}
B.b09.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.La(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.b0a.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d1i(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cpY())switch(w.cx.a){case 0:w.cy=D.So
break
case 1:w.cy=D.Sp
break
case 3:w.cy=D.Sq
break
case 5:w.cy=D.Sm
break
case 6:w.cy=D.Sn
break
case 7:w.cy=D.xE
break
default:break}},
$S:34}
B.b0b.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d1j(w.iceGatheringState)},
$S:34}
B.b0c.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d3V(w.signalingState)},
$S:34}
B.b0d.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d3f(w.connectionState)},
$S:34}
B.b0e.prototype={
$1(d){},
$S:34}
B.b0f.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cm8(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dj(w,A.a_(w).i("dj<1,aL>"))
v=J.cy(w,new B.b07(v),y.h)
u.$1(new B.Wv(A.F(v,!0,v.$ti.i("aE.E")),x))}},
$S:27}
B.b07.prototype={
$1(d){return new B.q0(d,d.id,this.a.as)},
$S:z+7}
B.b0g.prototype={
$2(d,e){var x,w,v=y.M.a(A.H9(d)),u=A.z(y.N,y.z)
for(x=v.gdA(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.YJ(d.id,d.type,u))},
$S:1245}
B.b0k.prototype={
$1(d){var x,w="id",v=y.f.a(A.H9(d)),u=J.dt(v)
if(u.ah(v,w))u.j(v,w,C.h.D(A.ic(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.L9(x)},
$S:z+8}
B.b0j.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.H9(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bx(j)
x=d.maxFramerate
x=x==null?o:A.bx(x)
w=d.minBitrate
w=w==null?o:A.bx(w)
v=d.numTemporalLayers
v=v==null?o:A.bx(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bx(t)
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
k=B.cDc(p.h(0,"priority"))
l=k==null?D.xF:k
this.a.push(new B.Lb(q,r,s,u,t,v,w,x,j,l,B.cDc(p.h(0,"networkPriority"))))},
$S:24}
B.b0i.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.H9(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahf())},
$S:24}
B.b0l.prototype={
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
x=$.cHo()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cib.prototype={
$1(d){return J.ih(self.window.navigator.userAgent,A.bD(d,!1,!1))},
$S:6}
B.b0r.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.D)(w),++u)w[u].Y(0)
C.c.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.amD(t)
v=y.bU.c
w.push(A.ia(t,"canplay",new B.b0n(x),!1,v))
w.push(A.ia(t,"resize",new B.b0o(x),!1,v))
w.push(A.ia(t,"error",new B.b0p(t),!1,v))
w.push(A.ia(t,"ended",new B.b0q(),!1,v))
return t},
$S:161}
B.b0n.prototype={
$1(d){this.a.axK()},
$S:24}
B.b0o.prototype={
$1(d){this.a.axK()},
$S:24}
B.b0p.prototype={
$1(d){var x,w,v=this.a.error
A.r2("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Nq.h(0,A.aD(v,"code"))
x.toString
w=!J.r(A.aD(v,"message"),"")?A.aD(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.oM(x,C.Np.h(0,A.aD(v,"code")),w,null))},
$S:22}
B.b0q.prototype={
$1(d){},
$S:24}
B.b0s.prototype={
$0(){},
$S:0}
B.b0u.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b0t.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aQ5("RTCVideoRenderer-"+w.Q)
else w=A.W(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bq(A.W(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1246}
B.aPf.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iz(w.glN(w),new B.aPe(v),w.gua())},
$S:0}
B.aPe.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aty()
x=x.b
x===$&&A.e()
x.ao(0)},
$S:0}
B.bpd.prototype={
$1(d){},
$S:25}
B.aGe.prototype={
$1(d){this.a.da(0,this.b)},
$S:27}
B.aGf.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.MW("Failed to connect WebSocket"))
else this.b.ao7(1006,"error")},
$S:27}
B.aGg.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cP("data")
if(typeof x==="string")w.b=new B.Mn(A.bF(x))
else if(typeof x==="object"&&A.cuN(y.m.a(x),"ArrayBuffer"))w.b=new B.HN(A.Kl(y.R.a(x),0,null))
else throw A.n(A.ar("unexpected message type: "+J.aN(x).l(0)))
v.F(0,w.bl())},
$S:22}
B.aGh.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.da(0,this.b)
this.b.ao7(d.code,d.reason)},
$S:27}
B.aCo.prototype={
$1(d){var x=d.b,w=this.a
new A.dd(x,A.y(x).i("dd<1>")).dj(new B.aCl(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dd(x,A.y(x).i("dd<1>")).bH2(new B.aCm(d),new B.aCn(w,d))
w.f.dz(0)},
$S:z+10}
B.aCl.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Mn
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.HN
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Ic){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ao(0)}}},
$S:z+11}
B.aCm.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.cnp())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.akh(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.akh(new Uint8Array(A.bK(u)))
break $label1$1}t=A.b7("Cannot send "+J.aN(d).l(0))
throw A.n(t)}}catch(r){if(!(A.ae(r) instanceof B.MV))throw r}},
$S:18}
B.aCn.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zU(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.MV))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aCp.prototype={
$1(d){var x,w=d instanceof A.Zu?d:new B.all(J.m(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hu(w)
v=v.a
v===$&&A.e()
v.ao(0)},
$S:34};(function aliases(){var x=B.IP.prototype
x.aLY=x.ao
x=B.a7M.prototype
x.aPW=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a13.prototype,"gaxC","axD",2)
w(v,"gauL","MM",0)
w(v,"gav5","av6",1)
w(v,"gamY","Vs",0)
w(v,"gamX","Vr",0)
w(v,"gamV","Cr",0)
w(v,"gamW","JD",0)
w(v,"gan_","Vt",0)
w(v,"gatH","bfw",1)
x(v=B.aaK.prototype,"gbkq","bkr",6)
w(v,"gbip","abY",1)
w(B.Ww.prototype,"gdI","m",0)
w(B.Wz.prototype,"gbdY","bdZ",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.IP,B.aDT,B.LW,B.ab3,B.b5y,B.aaK,B.aeK,B.b05,B.Ul,B.Kb,B.aW1,B.Wt,B.Wu,B.b0m,B.ajN,B.a1Q,B.ajM,B.Bq,B.wc,B.MW,B.all,B.La,B.cmI,B.ahf,B.Lb,B.L9,B.b0h,B.EP,B.YJ,B.Wv,B.Wx])
v(B.Yi,A.hg)
w(A.BB,[B.b6V,B.cgN,B.bli,B.blh,B.bl7,B.bl5,B.bl8,B.bl9,B.bl4,B.bkJ,B.bkM,B.bkO,B.bkL,B.bkP,B.bkQ,B.bkK,B.bkI,B.bl2,B.bl3,B.bl_,B.bl0,B.bkE,B.bkB,B.bkC,B.bkD,B.bkH,B.bky,B.bkz,B.bkF,B.bkG,B.bkV,B.bkW,B.bkX,B.bkY,B.b5z,B.aHn,B.aW3,B.aW4,B.b0s,B.b0u,B.aPf,B.aPe,B.aCn])
w(A.rl,[B.b6W,B.cgO,B.aDV,B.bl6,B.bla,B.blb,B.blc,B.bkN,B.bkR,B.bkS,B.bkT,B.ble,B.blf,B.bl1,B.bld,B.bkA,B.bkU,B.bkZ,B.chh,B.b5A,B.b5B,B.b5C,B.aHm,B.ci1,B.aWh,B.aWi,B.aWe,B.aWf,B.aWg,B.aW5,B.b08,B.b09,B.b0a,B.b0b,B.b0c,B.b0d,B.b0e,B.b0f,B.b07,B.b0k,B.b0j,B.b0i,B.b0l,B.cib,B.b0r,B.b0n,B.b0o,B.b0p,B.b0q,B.bpd,B.aGe,B.aGf,B.aGg,B.aGh,B.aCo,B.aCl,B.aCm,B.aCp])
w(A.a1,[B.xM,B.Op,B.Wy])
w(A.a3,[B.a13,B.a7M,B.Wz])
w(A.Rk,[B.blg,B.c1g,B.aW2,B.b0g,B.b0t])
w(A.a0,[B.anN,B.a_L,B.Al])
v(B.at0,B.a7M)
v(B.b06,B.b05)
v(B.q0,B.Ul)
v(B.afd,B.Kb)
v(B.Uk,B.aW1)
v(B.ahe,B.Wt)
v(B.ahg,B.Wu)
v(B.cmJ,B.b0m)
v(B.Ww,A.dL)
w(B.ajN,[B.adn,B.aCk])
w(B.wc,[B.Mn,B.HN,B.Ic])
v(B.MV,B.MW)
v(B.ayt,B.IP)
w(A.apx,[B.zk,B.Ws,B.zi,B.oS,B.ahh,B.zj])
x(B.a7M,A.eu)})()
A.ay3(b.typeUniverse,JSON.parse('{"IP":{"eL":["1"]},"Yi":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"Op":{"a1":[],"p":[]},"xM":{"a1":[],"p":[]},"a13":{"a3":["xM"]},"anN":{"a0":[],"p":[]},"a_L":{"a0":[],"p":[]},"Al":{"a0":[],"p":[]},"at0":{"a3":["Op"]},"q0":{"Ul":[]},"afd":{"Kb":[]},"ahe":{"Wt":[]},"ahg":{"Wu":[]},"Ww":{"dL":["Wx"],"b_":[]},"Wy":{"a1":[],"p":[]},"Wz":{"a3":["Wy"]},"a1Q":{"eL":["1"]},"Bq":{"cno":[]},"Mn":{"wc":[]},"HN":{"wc":[]},"Ic":{"wc":[]},"MW":{"bN":[]},"MV":{"bN":[]},"ayt":{"eL":["@"]},"all":{"bN":[]}}'))
A.czk(b.typeUniverse,JSON.parse('{"IP":1,"a1Q":1,"ajN":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("Bq"),L:x("bN"),_:x("aw<@>"),x:x("aw<~>"),T:x("C<at<o,N>>"),t:x("C<at<o,@>>"),Q:x("C<Kb>"),B:x("C<ahf>"),O:x("C<Lb>"),o:x("C<YJ>"),d:x("C<ka<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<af?>"),m:x("aL"),M:x("U_<af?,af?>"),l:x("J<aL>"),F:x("J<at<o,@>>"),J:x("J<YJ>"),j:x("J<@>"),I:x("J<x>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Ul"),G:x("Kb"),h:x("q0"),R:x("rO"),a:x("bZ"),K:x("af"),W:x("L9"),Y:x("Wt"),e:x("Wu"),v:x("EP"),Z:x("ajM<af?>"),N:x("o"),i:x("tv"),k:x("fY"),D:x("wc"),U:x("ac<o>"),g:x("dm<LW>"),n:x("dm<~>"),V:x("bt<Bq>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a1a<aL>"),C:x("qQ<aL>"),cF:x("aM<Bq>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GK"),y:x("N"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("at<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tz=new A.S(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.ai4=new B.ab3(C.bM)
D.anV=new A.T(8,20,8,20)
D.atW=new A.du(1,C.aR,C.yu,null)
D.Ej=new A.a9(57639,"MaterialIcons",null,!1)
D.ax9=new A.a9(58337,"MaterialIcons",null,!1)
D.axa=new A.a9(58341,"MaterialIcons",null,!1)
D.axj=new A.a9(58721,"MaterialIcons",null,!0)
D.axp=new A.a9(58888,"MaterialIcons",null,!1)
D.axq=new A.a9(59048,"MaterialIcons",null,!1)
D.axr=new A.a9(59049,"MaterialIcons",null,!1)
D.azM=new A.ay(C.v6,null,C.f,null,null)
D.azL=new A.ay(C.v6,28,C.f,null,null)
D.axx=new A.a9(61044,"MaterialIcons",null,!1)
D.aA2=new A.ay(D.axx,null,C.f,null,null)
D.Ev=new A.a9(58923,"MaterialIcons",null,!1)
D.aA4=new A.ay(D.Ev,null,C.f,null,null)
D.aA3=new A.ay(D.Ev,20,C.f,null,null)
D.aOY=A.a(x([1,2,4,8,16]),A.aA("C<x>"))
D.HP=A.a(x([]),y.Q)
D.NR=new A.fV("FlutterWebRTC.Method",C.bz,null)
D.bcH=new B.oS(0,"RTCIceConnectionStateNew")
D.bcI=new B.oS(1,"RTCIceConnectionStateChecking")
D.bcJ=new B.oS(2,"RTCIceConnectionStateCompleted")
D.bcK=new B.oS(3,"RTCIceConnectionStateConnected")
D.bcL=new B.oS(4,"RTCIceConnectionStateCount")
D.Sj=new B.oS(5,"RTCIceConnectionStateFailed")
D.bcM=new B.oS(6,"RTCIceConnectionStateDisconnected")
D.Sk=new B.oS(7,"RTCIceConnectionStateClosed")
D.Sl=new B.Ws(0,"RTCIceGatheringStateNew")
D.bcN=new B.Ws(1,"RTCIceGatheringStateGathering")
D.bcO=new B.Ws(2,"RTCIceGatheringStateComplete")
D.xE=new B.zi(0,"RTCPeerConnectionStateClosed")
D.Sm=new B.zi(1,"RTCPeerConnectionStateFailed")
D.Sn=new B.zi(2,"RTCPeerConnectionStateDisconnected")
D.So=new B.zi(3,"RTCPeerConnectionStateNew")
D.Sp=new B.zi(4,"RTCPeerConnectionStateConnecting")
D.Sq=new B.zi(5,"RTCPeerConnectionStateConnected")
D.Sr=new B.zj(0,"veryLow")
D.xF=new B.zj(1,"low")
D.Ss=new B.zj(2,"medium")
D.St=new B.zj(3,"high")
D.bcP=new B.zk(0,"RTCSignalingStateStable")
D.bcQ=new B.zk(1,"RTCSignalingStateHaveLocalOffer")
D.bcR=new B.zk(2,"RTCSignalingStateHaveRemoteOffer")
D.bcS=new B.zk(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bcT=new B.zk(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Su=new B.zk(5,"RTCSignalingStateClosed")
D.bcU=new B.Wx(0,0,0)
D.xG=new B.ahh(0,"RTCVideoViewObjectFitContain")
D.Sv=new B.ahh(1,"RTCVideoViewObjectFitCover")
D.yW=new A.B(!0,C.b1,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.blB=new A.B(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.coD=null
$.cye=!1
$.cwq=1
$.d4l=A.X(["very-low",D.Sr,"low",D.xF,"medium",D.Ss,"high",D.St],y.N,A.aA("zj"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d8e","aBH",()=>new B.b06())
x($,"d6g","cpY",()=>C.d.q(A.aD(A.aD(A.aD(A.cpC(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"ddo","cHo",()=>A.X([D.Sr,"very-low",D.xF,"low",D.Ss,"medium",D.St,"high"],A.aA("zj"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"tr7S7iu1rcBx6p0O6lmLflpssWI=");