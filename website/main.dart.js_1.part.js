((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Hq:function Hq(){},Wh:function Wh(d){this.$ti=d},b2u:function b2u(d){this.a=d},b2v:function b2v(d,e){this.a=d
this.b=e},
cnA(d){var x
B.c2J()
if(d.length===0)return
x=A.bZ(new B.c3r(d))
self.window.addEventListener("beforeunload",x)
$.caP=new B.c3q(x)},
c2J(){var x=$.caP
if(x!=null)x.$0()
$.caP=null},
c3r:function c3r(d){this.a=d},
c3q:function c3q(d){this.a=d},
aAd(d){var x,w,v=new B.aAe(),u=J.M(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ad(u.h(d,"appele_id"))
A.ad(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aAc(t,x,w)},
c9a(d){var x,w,v,u=J.M(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kr(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c3(J.m(u.h(d,"cree_le")))
return new B.Kv(s,x,w,v)},
cvV(d){var x,w,v,u,t,s,r=J.M(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.aeB
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kr(s,u,t))}return new B.a84(x)},
cou(d){var x=J.M(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.ox(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ar0(w,v)},
cLA(d){var x,w,v=J.M(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ar5(u,A.jR(w)?w:null,v)},
aAc:function aAc(d,e,f){this.a=d
this.c=e
this.w=f},
aAe:function aAe(){},
Kv:function Kv(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a84:function a84(d){this.a=d},
axt(d){return B.cMy(d)},
cMy(d){var x=0,w=A.k(y.y),v
var $async$axt=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$axt,w)},
cfA(d,e,f,g,h,i,j,k,l,m){return new B.wO(f,m,h,l,i,d,j,k,e,g,null)},
ckC(d,e,f,g,h,i,j,k,l,m,n){return new B.akK(e,g,f,d,n,k,j,i,h,l,m,null)},
cmu(d,e){var x=null
return new A.N(C.nC,A.d(d.toUpperCase(),x,2,C.X,x,x,A.Q(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
wO:function wO(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ZN:function ZN(d,e){var _=this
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
bg_:function bg_(d){this.a=d},
bfZ:function bfZ(){},
bfO:function bfO(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfN:function bfN(d){this.a=d},
bfQ:function bfQ(d){this.a=d},
bfR:function bfR(){},
bfS:function bfS(d){this.a=d},
bfM:function bfM(d,e){this.a=d
this.b=e},
bfT:function bfT(){},
bfU:function bfU(d){this.a=d},
bfq:function bfq(d){this.a=d},
bft:function bft(d){this.a=d},
bfu:function bfu(d){this.a=d},
bfv:function bfv(d){this.a=d},
bfs:function bfs(d){this.a=d},
bfw:function bfw(d){this.a=d},
bfx:function bfx(d){this.a=d},
bfy:function bfy(d){this.a=d},
bfr:function bfr(d,e){this.a=d
this.b=e},
bfz:function bfz(){},
bfA:function bfA(d){this.a=d},
bfW:function bfW(d){this.a=d},
bfX:function bfX(d){this.a=d},
bfp:function bfp(d){this.a=d},
bfK:function bfK(d){this.a=d},
bfL:function bfL(d){this.a=d},
bfH:function bfH(d,e){this.a=d
this.b=e},
bfI:function bfI(d){this.a=d},
bfJ:function bfJ(d){this.a=d},
bfV:function bfV(){},
bfl:function bfl(d,e){this.a=d
this.b=e},
bfi:function bfi(d,e){this.a=d
this.b=e},
bfj:function bfj(d){this.a=d},
bfk:function bfk(d,e){this.a=d
this.b=e},
bfo:function bfo(d){this.a=d},
bfh:function bfh(d){this.a=d},
bff:function bff(d){this.a=d},
bfg:function bfg(d,e){this.a=d
this.b=e},
bfm:function bfm(){},
bfn:function bfn(){},
bfC:function bfC(d){this.a=d},
bfD:function bfD(d){this.a=d},
bfE:function bfE(d){this.a=d},
bfF:function bfF(d){this.a=d},
bfB:function bfB(d){this.a=d},
bfG:function bfG(d){this.a=d},
bfY:function bfY(d){this.a=d},
akK:function akK(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
YG:function YG(d,e){this.c=d
this.a=e},
zl:function zl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
MX:function MX(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apJ:function apJ(d,e){var _=this
_.d=$
_.e_$=d
_.bb$=e
_.c=_.a=null},
bR0:function bR0(d,e){this.a=d
this.b=e},
a4Z:function a4Z(){},
cPD(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.br(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bk(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.bk(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.bk(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bk(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.bk(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bk(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.bk(k.h(0,"jitter"))
if(r==null)r=d
i=A.bk(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bk(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.bk(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bk(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bk(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.bk(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cnK(d){var x=new B.c3U(),w=J.M(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aA(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c3U:function c3U(){},
b1h:function b1h(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b1j:function b1j(d){this.a=d},
b1k:function b1k(d){this.a=d},
b1l:function b1l(d){this.a=d},
b1i:function b1i(d){this.a=d},
a7L:function a7L(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aDw:function aDw(d){this.a=d},
aDx:function aDx(d){this.a=d},
cnZ(d){var x=y.U,w=A.E(new A.af(A.a(d.split(" "),y.s),new B.c4z(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c4z:function c4z(){},
abG:function abG(){this.a=null},
aX6:function aX6(){},
pb:function pb(d,e,f){this.e=d
this.a=e
this.b=f},
aSi:function aSi(d){this.a=d},
aSj:function aSj(d){this.a=d},
c8q(d){var x=new B.ace(d)
x.aLj(d)
return x},
ace:function ace(d){this.d=d
this.c=null},
aSf:function aSf(d){this.a=d},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
Su:function Su(){},
aS4:function aS4(){},
aS5:function aS5(){},
aS6:function aS6(d){this.a=d},
aS3:function aS3(d){this.a=d},
cBl(d,e){var x=y.N
x=new B.aee(d,e,A.y(x,y.E),A.y(x,y.z))
x.aLt(d,e)
return x},
aee:function aee(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aX8:function aX8(d){this.a=d},
aX9:function aX9(d){this.a=d},
aXa:function aXa(d){this.a=d},
aXb:function aXb(d){this.a=d},
aXc:function aXc(d){this.a=d},
aXd:function aXd(d){this.a=d},
aXe:function aXe(d){this.a=d},
aXf:function aXf(d){this.a=d},
aX7:function aX7(d){this.a=d},
aXg:function aXg(d){this.a=d},
cBo(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.da(x,A.Z(x).i("da<1,aE>"))
x=J.cs(x,new B.aXk(),y.W)
return A.E(x,!0,x.$ti.i("aD.E"))},
cBn(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aXj(w))
return w},
cBm(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aXi(w))
return w},
aXk:function aXk(){},
aXj:function aXj(d){this.a=d},
aXi:function aXi(d){this.a=d},
aeg:function aeg(d){this.a=d},
aXl:function aXl(){},
c9_:function c9_(d){this.a=d},
cNY(){return C.b.mt(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c4H())!==-1},
c4H:function c4H(){},
cio(){var x=A.a([],y.d),w=$.cip
$.cip=w+1
return new B.UE(w,x,D.b4x,$.ag())},
UE:function UE(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXr:function aXr(d){this.a=d},
aXn:function aXn(d){this.a=d},
aXo:function aXo(d){this.a=d},
aXp:function aXp(d){this.a=d},
aXq:function aXq(){},
c90(d,e,f){return new B.UG(d,f,e,null)},
UG:function UG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UH:function UH(){this.c=this.a=null},
aXs:function aXs(){},
aXu:function aXu(d){this.a=d},
aXt:function aXt(d){this.a=d},
cgg(d,e,f,g){var x,w={}
w.a=d
x=new B.aak(g.i("aak<0>"))
x.aL_(e,f,w,g)
return x},
aak:function aak(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLk:function aLk(d,e){this.a=d
this.b=e},
aLj:function aLj(d){this.a=d},
a_v:function a_v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bjz:function bjz(){},
agM:function agM(d){this.b=this.a=$
this.$ti=d},
agN:function agN(){},
c77(d,e){return B.cuV(d,e)},
cuV(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c77=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a07("ws")&&!d.a07("wss"))throw A.l(A.fl(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.An(r,A.i7(null,null,null,!1,y.D))
u=new A.aF($.aL,y.cF)
p=new A.bl(u,y.V)
if(J.q(r.readyState,1))p.d7(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hZ(new B.Lt("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pU(r,"open",!1,y.C).gT(0).bj(0,new B.aCr(p,q),y.H)
t=y.C
s=y.H
new A.pU(r,"error",!1,t).gT(0).bj(0,new B.aCs(p,q),s)
A.hR(r,"message",new B.aCt(q),!1,y.m)
new A.pU(r,"close",!1,t).gT(0).bj(0,new B.aCu(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c77,w)},
An:function An(d,e){this.a=d
this.b=e},
aCr:function aCr(d,e){this.a=d
this.b=e},
aCs:function aCs(d,e){this.a=d
this.b=e},
aCt:function aCt(d){this.a=d},
aCu:function aCu(d,e){this.a=d
this.b=e},
c9G(){return new B.Ls("Connection Closed")},
vi:function vi(){},
KY:function KY(d){this.a=d},
Go:function Go(d){this.a=d},
GO:function GO(d,e){this.a=d
this.b=e},
Lt:function Lt(d){this.a=d},
Ls:function Ls(d){this.a=d},
cud(d){var x=null,w=$.aL,v=new B.agM(y.Z),u=y.X,t=A.i7(x,x,x,!0,u),s=A.i7(x,x,x,!0,u)
v.a=B.cgg(new A.d3(s,A.x(s).i("d3<1>")),new A.Nr(t),!0,u)
v.b=B.cgg(new A.d3(t,A.x(t).i("d3<1>")),new A.Nr(s),!1,u)
v=new B.ayJ(new A.bl(new A.aF(w,y.d4),y.w),v)
v.aKK(d)
return v},
ayJ:function ayJ(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
ayN:function ayN(d){this.a=d},
ayK:function ayK(d){this.a=d},
ayL:function ayL(d){this.a=d},
ayM:function ayM(d,e){this.a=d
this.b=e},
ayO:function ayO(d){this.a=d},
av0:function av0(d,e){this.b=d
this.a=e},
aik:function aik(d){this.a=d},
cNv(d){switch(d){case"new":return D.b4k
case"checking":return D.b4l
case"connected":return D.b4n
case"completed":return D.b4m
case"failed":return D.Qc
case"disconnected":return D.b4p
case"closed":return D.Qd
case"count":return D.b4o}return D.Qd},
cNw(d){switch(d){case"new":return D.Qe
case"gathering":return D.b4q
case"complete":return D.b4r}return D.Qe},
cPW(d){switch(d){case"stable":return D.b4s
case"have-local-offer":return D.b4t
case"have-local-pranswer":return D.b4v
case"have-remote-offer":return D.b4u
case"have-remote-pranswer":return D.b4w
case"closed":return D.Qn}return D.Qn},
cPo(d){switch(d){case"new":return D.Qh
case"connecting":return D.Qi
case"connected":return D.Qj
case"closed":return D.vQ
case"disconnected":return D.Qg
case"failed":return D.Qf}return D.vQ},
coV(d){if(d==null)return null
return $.cQk.h(0,d)},
yn:function yn(d,e){this.a=d
this.b=e},
UA:function UA(d,e){this.a=d
this.b=e},
yl:function yl(d,e){this.a=d
this.b=e},
o2:function o2(d,e){this.a=d
this.b=e},
aeh:function aeh(d,e){this.a=d
this.b=e},
ym:function ym(d,e){this.a=d
this.b=e},
aX5:function aX5(){},
Sv:function Sv(){},
IM:function IM(){},
aS2:function aS2(){},
JL:function JL(d,e,f){this.a=d
this.b=e
this.c=f},
UB:function UB(){},
c8Z:function c8Z(){},
aef:function aef(){},
JM:function JM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JK:function JK(d){this.b=d},
aXh:function aXh(d){this.d=d},
UC:function UC(){},
aXm:function aXm(){},
Dq:function Dq(d,e){this.a=d
this.b=e},
WG:function WG(d,e,f){this.a=d
this.b=e
this.d=f},
UD:function UD(d,e){this.b=d
this.c=e},
UF:function UF(d,e,f){this.a=d
this.b=e
this.c=f},
cb9(){var x=0,w=A.k(y.H),v
var $async$cb9=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cb9,w)},
c83(d){var x=0,w=A.k(y.y)
var $async$c83=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c83,w)},
acy(d){var x=0,w=A.k(y.H),v
var $async$acy=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b70("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$acy)
case 2:return A.i(null,w)}})
return A.j($async$acy,w)},
aUa(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUa=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kr(y.f.a(A.FJ(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Xx(0,u),$async$aUa)
case 5:case 4:v=A.dH(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUa,w)},
b70(d,e,f,g){return B.cEP(d,e,f,g,f.i("0?"))},
cEP(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b70=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7_(),$async$b70)
case 3:v=D.LL.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b70,w)},
b7_(){var x=0,w=A.k(y.H),v,u
var $async$b7_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.ckh?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.LL.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7_)
case 4:$.ckh=!0
case 3:return A.i(null,w)}})
return A.j($async$b7_,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Hq.prototype={
E(d,e){this.a.E(0,e)},
dY(d,e){this.a.dY(d,e)},
aj(d){return this.a.aj(0)},
$iev:1}
B.Wh.prototype={
i6(d){var x=A.cK("subscription"),w=A.i7(new B.b2u(x),null,null,!0,this.$ti.y[1])
x.b=d.ik(new B.b2v(this,w),w.gpk(w),w.gti())
return new A.d3(w,A.x(w).i("d3<1>"))}}
B.aAc.prototype={}
B.Kv.prototype={}
B.a84.prototype={}
B.wO.prototype={
P(){return new B.ZN(A.bb(y.N),C.W)}}
B.ZN.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b1h(B.cio(),B.cio())
p.d!==$&&A.aM()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a7L(new A.de(o,o,y.g),new A.de(o,o,y.n))
p.e!==$&&A.aM()
p.e=v
x.ch=new B.bg_(p)
p.fy=!0
p.fx!==$&&A.aM()
p.fx=new B.abG()
u=w.x
if(u!=null){t=$.jn()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jn()
t=p.r
s=w.e
q=w.d
u.bpW(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Wc()
return}if(x.f)p.Tw()
p.rQ()},
Tw(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Tw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tS("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Tw)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Tw,w)},
l(){var x=this,w=x.cy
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
if(x.fy)w.hv()
w=$.jn()
if(!(w.r&&w.a===x.r&&!x.y)){B.c2J()
w=x.d
w===$&&A.e()
w.hv()
w=x.e
w===$&&A.e()
w.Nn()}x.a7()},
Wc(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Wc=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ap()
s.w=o.gtW()
o=$.jn()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pV(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aN(o,0,!1).eH(m)}B.cnA(s.r)
u=4
s.a.toString
o=$.ap()
x=7
return A.c(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$Wc)
case 7:r=e
for(o=J.ae(r),m=s.f;o.t();){q=o.gG(o)
p=B.c9a(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mh(A.b("Appel termin\xe9"))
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
break}n.f=new B.bfO(s)
n.r=new B.bfP(s)
n.w=new B.bfQ(s)
s.z=!0
if(o)s.m(new B.bfR())
s.dx=A.jg(C.cB,new B.bfS(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c6(n,A.x(n).i("c6<1>")).di(s.gasm())
o=o.w
s.fr=new A.c6(o,A.x(o).i("c6<1>")).di(new B.bfT())
s.cy=A.jg(C.eA,new B.bfU(s))
s.xR()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Wc,w)},
aTI(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dk(C.e4,new B.bfq(this))},
rQ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rQ)
case 10:r=e
j=s.r=B.aAd(r).a
x=8
break
case 9:i=$.ap()
x=11
return A.c(i.F5(j.c),$async$rQ)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jn()
i.bpE(j)
B.cnA(s.r)
if(s.a.f)i.YZ()
q=B.aAd(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mh(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ap()
s.w=j.gtW()
g="ice"
s.a.toString
j=$.ap()
p=j.ZR()
o=s.JW()
x=12
return A.c(p,$async$rQ)
case 12:n=e
m=B.cvV(n)
x=15
return A.c(o,$async$rQ)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.bft(s))
x=16
return A.c(A.i1(C.nr,null,y.z),$async$rQ)
case 16:if(s.c==null){x=1
break}s.mh(null)
x=1
break
case 14:s.aTI()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wz(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rQ)
case 17:j.f=new B.bfu(s)
j.r=new B.bfv(s)
j.w=new B.bfw(s)
if(s.c==null){x=1
break}s.m(new B.bfx(s))
i.bwM()
s.dx=A.jg(C.cB,new B.bfy(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c6(i,A.x(i).i("c6<1>")).di(s.gasm())
i=j.w
s.fr=new A.c6(i,A.x(i).i("c6<1>")).di(new B.bfz())
s.a.toString
i=$.ap()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ap()
j.Yt(C.c.pQ("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.jg(C.eA,new B.bfA(s))
s.xR()
u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
if(s.c==null){x=1
break}A.q6().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aCy(A.t(k)))
j=s.c
j.toString
i=k instanceof A.co?k.a:s.b4_(g)
j.B(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mh(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rQ,w)},
b4_(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
JW(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$JW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a4D(),$async$JW)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.FY(!1),$async$JW)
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
return A.j($async$JW,w)},
a4D(){var x=0,w=A.k(y.y),v,u=this
var $async$a4D=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.axt(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a4D,w)},
xR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ap()
x=7
return A.c(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$xR)
case 7:r=e
for(p=J.ae(r);p.t();){q=p.gG(p)
s.asn(B.c9a(q))}u=2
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
return A.j($async$xR,w)},
asn(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.KP(d)
break
case"reponse":if(!t.a.f)return
v=B.cou(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Xw(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bj(0,new B.bfW(t),y.a).hl(new B.bfX(t))
break
case"candidat_ice":u=B.cLA(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Xq(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IC()
break
case"refuse":t.mh(A.b("Appel refus\xe9"))
break
case"annule":t.mh(A.b("Appel annul\xe9"))
break
case"termine":t.mh(A.b("Appel termin\xe9"))
break}},
IC(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IC=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qA(),$async$IC)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.bfp(s))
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
return A.c(q.Ew(),$async$IC)
case 14:r=e
if(s.c!=null&&!s.y)s.TO("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IC,w)},
KP(d){return this.bc9(d)},
bc9(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$KP=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cou(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qA(),$async$KP)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bfK(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bfL(s))
$.jn().ayx("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Ex(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$KP)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.VH()
s.TO("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$KP,w)},
VH(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$VH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.da()
u.m(new B.bfH(u,!1))
t=$.jn()
t.byY()
s=u.Q
t.ad6(u.as,s)
B.cb9()
case 1:return A.i(v,w)}})
return A.j($async$VH,w)},
xL(d,e,f){return this.aVt(d,e,f)},
TO(d,e){return this.xL(d,e,!0)},
aVt(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xL=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ap()
x=6
return A.c(s.aws(t.r,e,d),$async$xL)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xL,w)},
KE(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$KE=A.f(function(d,e){if(d===1){t=e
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
q=$.ap()
x=9
return A.c(q.NQ(r,"termine"),$async$KE)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c2J()
$.jn().Qd()
r=s.c
if(r!=null)A.O(r,!1).c7()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$KE,w)},
aq0(){var x=this
if(!x.x||x.y)return
$.jn().bAA()
x.m(new B.bfI(x))
$.aZ.aV$.push(new B.bfJ(x))},
mh(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.da()
x=v.r
if(x.length!==0){v.a.toString
w=$.ap()
w.NQ(x,"termine").hl(new B.bfV())}if(d!=null&&v.c!=null)v.c.B(y.q).f.I(A.K(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c2J()
$.jn().Qd()
x=v.c
if(x!=null)A.O(x,!1).c7()},
Su(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Su=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a3D(u),$async$Su)
case 2:if(v.c!=null)v.m(new B.bfl(v,u))
$.jn().ad6(v.as,u)
return A.i(null,w)}})
return A.j($async$Su,w)},
St(){var x=0,w=A.k(y.H),v=this,u,t
var $async$St=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.So(!v.as),$async$St)
case 2:u=$.jn()
t=v.Q
u.ad6(v.as,t)
return A.i(null,w)}})
return A.j($async$St,w)},
So(d){return this.aNk(d)},
aNk(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$So=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Hc(d),$async$So)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.q6().$1("Appel : haut-parleur impossible : "+A.aCy(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.m(new B.bfi(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$So,w)},
BC(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BC=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.DQ(),$async$BC)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Rq(!0),$async$BC)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.bfj(u))
$.jn().ayw(!0)
u.TO("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Rq(q),$async$BC)
case 7:if(u.c!=null)u.m(new B.bfk(u,q))
$.jn().ayw(q)
case 1:return A.i(v,w)}})
return A.j($async$BC,w)},
I0(){var x=0,w=A.k(y.H),v=this,u
var $async$I0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.XF(),$async$I0)
case 2:return A.i(null,w)}})
return A.j($async$I0,w)},
arC(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jn()
if(w.x){u=A.b(v)
x=C.d.au(w.cx.a,1e6)
return u+" "+(C.c.bt(C.d.k(C.d.au(x,60)),2,"0")+":"+C.c.bt(C.d.k(C.d.ac(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Sv(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Sv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.DQ(),$async$Sv)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.bfo(u))
$.jn().ayx("video")
u.TO("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Sv,w)},
HH(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$HH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.RO(),$async$HH)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c_(s)?A.b("Statistiques indisponibles pour cet appel."):B.cnK(s)
t=u.c
t.toString
x=4
return A.c(A.bq(null,null,!0,null,new B.bfh(r),t,null,!0,y.H),$async$HH)
case 4:case 1:return A.i(v,w)}})
return A.j($async$HH,w)},
I2(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$I2=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.DX(),$async$I2)
case 5:if(u.c!=null)u.m(new B.bfm())
x=1
break
case 4:x=6
return A.c(t.Ae(),$async$I2)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.bfn())
case 1:return A.i(v,w)}})
return A.j($async$I2,w)},
b6Y(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aY(!1,u,u,u,!0,u,u,!0,!1,D.atD,u,new B.bfC(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.el,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aW(x?D.aqS:D.aqN,C.h,u,u)
t.push(A.aY(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bfD(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.el,u,u,u),u,u))}if(v.x){t.push(A.aY(!1,u,u,u,!0,u,u,!0,!1,D.atA,u,new B.bfE(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.el,u,u,u),u,u))
t.push(A.aY(!1,u,u,u,!0,u,u,!0,!1,D.atp,u,new B.bfF(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.el,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e6(D.re,new B.bfG(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pV(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ef(p,B.c90(o.e,!1,D.Qo),C.q,!1,p,q.gait(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aX)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bA(A.F(A.a([new B.MX(x,v,u,56,p),C.R,B.cmu(x,22),C.r,A.d(q.arC(),p,p,p,p,p,D.xa,p,p,p)],y.p),C.n,C.f,C.H),p,p)}x=A.a([A.adE(0,x)],y.p)
if(q.ch)x.push(A.hc(p,A.oJ(A.T(12),B.c90(o.d,!0,D.Qo),C.b4),160,p,p,16,16,110))
if(q.ch)x.push(A.hc(p,new A.ax(36,36,A.aI(!1,D.atC,C.k,p,C.o,p,p,p,p,q.gait(),p,A.cw(C.aey,p,p,p,p,C.O,C.cL,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hc(p,new B.YG(q.gaq_(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hc(24,B.ckC(q.ay,!0,v,o,q.gaix(),q.gais(),q.gaiu(),q.gaiv(),q.gaoJ(),q.gapE(),!0),p,p,0,0,p,p))
x=A.eX(C.bG,x,C.i,C.by,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hc(p,A.ph(B.c90(o.e,!1,D.vS),0),1,p,0,p,0,1))
if(q.x)v.push(A.hc(p,new B.YG(q.gaq_(),p),p,p,16,p,16,p))
o=B.cmu(q.a.e,24)
u=A.d(q.arC(),p,p,p,p,p,D.xa,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ah(A.bA(new B.MX(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.R,o,C.r,new A.N(C.nC,u,p),t,B.ckC(q.ay,!1,r,s,q.gaix(),q.gais(),q.gaiu(),q.gaiv(),q.gaoJ(),q.gapE(),q.x),C.R],x),C.n,C.f,C.j))
v=A.eX(C.bG,v,C.i,C.by,p)
o=v}return A.adC(w,A.dX(p,C.m,A.eV(!0,o,C.O,!0),p,p,p),new B.bfY(q),y.K)}}
B.akK.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.ah(new B.zl(C.tC,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aqU:D.aqV,q=A.b("Appel vid\xe9o")
r=A.ah(new B.zl(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aqG:D.aqF
w=y.p
q=A.a6(A.a([s,r,A.ah(new B.zl(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.j,u)
x=A.b("Plus")
return A.a2(u,A.F(A.a([q,C.R,A.a6(A.a([A.ah(new B.zl(C.CP,!1,x,v.r?v.Q:u,u,u),1),A.ah(new B.zl(D.CJ,!1,A.b("Terminer"),v.as,C.es,u),1),D.anD],w),C.n,C.f,C.j,u)],w),C.n,C.f,C.H),C.k,u,u,new A.ai(D.re,u,u,t,u,u,C.y),u,u,u,C.BV,D.ahX,u,u,u)}}
B.YG.prototype={
v(d){var x=null
return A.F(A.a([new A.ax(48,48,A.aI(!1,D.ato,C.k,x,C.o,x,x,x,x,this.c,x,A.cw(C.kG,x,x,x,x,C.O,C.cL,x,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.U7,x,x,x)],y.p),C.n,C.f,C.H)}}
B.zl.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.kG
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cw(s,t,t,t,t,C.O,C.cL,t,t)
return A.ph(A.F(A.a([new A.ax(72,72,A.aI(!1,A.aW(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.r,A.d(u.e,t,t,t,t,t,D.bcu,C.a9,t,t)],y.p),C.n,C.f,C.H),w)}}
B.MX.prototype={
P(){return new B.apJ(null,null)}}
B.apJ.prototype={
X(){var x,w=this
w.a0()
x=A.ci(null,A.cP(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.PV(0,!0)
w.d!==$&&A.aM()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cP(0,0,x?1100:2400,0)
w.PV(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aJW()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lr(v,x,v,v,t):A.lr(C.v,v,A.d(B.cnZ(u.c),v,v,v,v,v,A.Q(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ax(r,r,A.ij(q,new B.bR0(w,s),u),v)}}
B.a4Z.prototype={
l(){var x=this,w=x.bb$
if(w!=null)w.R(0,x.geS())
x.bb$=null
x.a7()},
bQ(){this.cE()
this.cp()
this.eT()}}
B.b1h.prototype={
FY(d){return this.byF(!1)},
byF(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$FY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iB(0),$async$FY)
case 3:$.ay4()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Su().AN(0,A.V(["audio",r,"video",!1],s,y.z)),$async$FY)
case 4:q=f
u.b=q
t.sB0(0,q)
case 1:return A.i(v,w)}})
return A.j($async$FY,w)},
wz(d,e){return this.bzu(d,!1)},
bzu(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wz=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iB(0),$async$wz)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.FY(!1),$async$wz)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ay4().ab3(d,A.y(y.N,y.z)),$async$wz)
case 6:t=v.a=g
s=u.H0(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Xn(0,p,u),$async$wz)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.CY(),$async$wz)
case 11:t.e=new B.b1j(v)
t.Q=new B.b1k(v)
t.d=new B.b1l(v)
return A.i(null,w)}})
return A.j($async$wz,w)},
aTx(d){var x,w,v,u=this
u.c=d
x=d.pV(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sB0(0,d)
u.HU()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sB0(0,d)
v=u.r
if(v!=null)v.$0()}}},
HU(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$HU=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.QS(0)
if(m==null)m=C.a2
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUa(n,s),$async$HU)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.q6().$1("Appel : volume distant impossible : "+A.aCy(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$HU,w)},
CY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$CY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cBo(o)
m=B.cBn(o)
B.cBm(o)
r=new B.aXh(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Hg(r),$async$CY)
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
return A.j($async$CY,w)},
Ew(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Ew=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.YF(0),$async$Ew)
case 3:t=e
x=4
return A.c(s.He(0,t),$async$Ew)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ew,w)},
Ex(d){return this.boR(d)},
boR(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Ex=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Hh(0,new B.Dq(d.h(0,"sdp"),d.h(0,"type"))),$async$Ex)
case 3:x=4
return A.c(s.YC(0),$async$Ex)
case 4:t=f
x=5
return A.c(s.He(0,t),$async$Ex)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ex,w)},
Xw(d){return this.bkx(d)},
bkx(d){var x=0,w=A.k(y.H),v=this,u
var $async$Xw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Hh(0,new B.Dq(d.h(0,"sdp"),d.h(0,"type"))),$async$Xw)
case 2:return A.i(null,w)}})
return A.j($async$Xw,w)},
Xq(d){return this.bkf(d)},
bkf(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Xq=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Xh(new B.JL(A.ad(d.h(0,"candidate")),A.ad(d.h(0,"sdpMid")),A.e0(d.h(0,"sdpMLineIndex")))),$async$Xq)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xq,w)},
a3D(d){return this.aE5(d)},
aE5(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3D=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.QS(0)
if(r==null)r=C.a2
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slB(0,t)
return A.i(null,w)}})
return A.j($async$a3D,w)},
Hc(d){return this.aDV(d)},
aDV(d){var x=0,w=A.k(y.H),v=this
var $async$Hc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.acy(d),$async$Hc)
case 2:v.CW=d
x=3
return A.c(v.HU(),$async$Hc)
case 3:return A.i(null,w)}})
return A.j($async$Hc,w)},
Rq(d){return this.aDN(d)},
aDN(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Rq=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pV(0)
if(s==null)s=C.a2
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slB(0,d)
return A.i(null,w)}})
return A.j($async$Rq,w)},
XF(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$XF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pV(0)
if(s==null)s=D.FS
if(s.length===0){x=1
break}x=3
return A.c(B.c83(C.b.gT(s)),$async$XF)
case 3:case 1:return A.i(v,w)}})
return A.j($async$XF,w)},
qA(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qA=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pV(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ay4()
m=y.N
l=y.S
x=7
return A.c(new B.Su().AN(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qA)
case 7:r=a2
q=J.cds(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f0(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dH(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.d0(m,y.H),$async$qA)
case 8:s.d.sB0(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.ctn(e,p,m),$async$qA)
case 9:o=a2
s.as=o
x=10
return A.c(s.CY(),$async$qA)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cdr(m)
if(m==null)m=C.a2
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a66(n)
if(!i.b(g)){f=new A.aF($.aL,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qA)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qA,w)},
DQ(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$DQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qA(),$async$DQ)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Ew(),$async$DQ)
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
return A.j($async$DQ,w)},
Ae(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ae=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cd()===C.b0){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.ay4()
x=7
return A.c(new B.Su().GP(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Ae)
case 7:q=a3
p=J.cds(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f0(p)
l=s.b
k=l==null?null:l.pV(0)
n=k==null?D.FS:k
s.ax=J.av(n)!==0?J.f0(n):null
x=8
return A.c(r.a2_(o),$async$Ae)
case 8:s.at=q
s.ay=!0
s.d.sB0(0,q)
x=9
return A.c(s.CY(),$async$Ae)
case 9:o.c=new B.b1i(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cdr(l)
if(l==null)l=C.a2
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a66(m)
if(!g.b(e)){d=new A.aF($.aL,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Ae)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ae,w)},
DX(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$DX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2_(q),$async$DX)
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
o=o==null?null:o.H0(0)
if(o==null)o=C.a2
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a66(p)
if(!k.b(i)){h=new A.aF($.aL,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$DX)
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
s.d.sB0(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$DX,w)},
RO(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$RO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.ctN(o),$async$RO)
case 7:r=e
q=B.cPD(r,s.Q)
s.Q=q
A.q6().$1("Appel : statistiques : "+B.cnK(q))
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
return A.j($async$RO,w)},
hv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hv=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.H0(0)
if(p==null)p=C.a2
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a66(r)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hv)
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
return A.c(B.acy(!1),$async$hv)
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
return A.c(y.x.b(p)?p:A.d0(p,y.H),$async$hv)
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
p=p==null?null:p.H0(0)
if(p==null)p=C.a2
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a66(q)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hv)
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
return A.c(s.d.l(),$async$hv)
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
return A.c(s.e.l(),$async$hv)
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
return A.j($async$hv,w)}}
B.a7L.prototype={
gbmU(){return this.b!=null&&!this.e},
Yt(d,e){return this.bmV(d,e)},
bmV(d,e){var x=0,w=A.k(y.H),v=this
var $async$Yt=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.HT(),$async$Yt)
case 2:return A.i(null,w)}})
return A.j($async$Yt,w)},
HT(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$HT=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cud(B.c77(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$HT)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkF().a.E(0,C.aa.fl(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d3(o,A.x(o).i("d3<1>")).bn(s.gbbf(),!0,s.gb9p(),new B.aDw(s))
u=2
x=6
break
case 4:u=3
m=t
s.a7N()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HT,w)},
bbg(d){var x,w,v,u
try{x=C.aa.d8(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.c9a(w))}catch(u){}},
a7N(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aHZ[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dk(A.cP(0,0,0,x),new B.aDx(w))},
Nn(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Nn=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$Nn)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkF().aj(0)
x=7
return A.c(y._.b(s)?s:A.d0(s,y.z),$async$Nn)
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
return A.j($async$Nn,w)}}
B.abG.prototype={
tS(d){return this.bvT(d)},
bvT(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tS=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.OK():r).aS(0),$async$tS)
case 6:r=t.a
r.toString
x=7
return A.c(r.x6(A.we(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$tS)
case 7:x=8
return A.c(t.a.jt(C.Lp),$async$tS)
case 8:x=9
return A.c(t.a.iO(1),$async$tS)
case 9:x=10
return A.c(t.a.ef(0),$async$tS)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.q6().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tS,w)},
da(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$da=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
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
hv(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hv=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$hv)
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
return A.j($async$hv,w)}}
B.aX6.prototype={
ab3(d,e){return this.bot(d,e)},
bot(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$ab3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hL(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c2(t)))
t=J.m(s)
v=B.cBl(C.da.gnj().bp(new A.fm(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ab3,w)}}
B.pb.prototype={
QS(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.da(w,A.Z(w).i("da<1,aE>"))
J.fO(w,new B.aSi(x))
return x},
pV(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.da(w,A.Z(w).i("da<1,aE>"))
J.fO(w,new B.aSj(x))
return x},
H0(d){var x=A.E(this.QS(0),!0,y.G)
C.b.u(x,this.pV(0))
return x}}
B.ace.prototype={
aLj(d){var x=this,w=x.d
w.addEventListener("ended",A.bZ(new B.aSf(x)))
w.addEventListener("mute",A.bZ(new B.aSg(x)))
w.addEventListener("unmute",A.bZ(new B.aSh(x)))},
slB(d,e){this.d.enabled=e},
Xx(d,e){return this.bkA(0,e)},
bkA(d,e){var x=0,w=A.k(y.H),v=this
var $async$Xx=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dB(v.d.applyConstraints(y.m.a(A.c2(e))),y.X),$async$Xx)
case 2:return A.i(null,w)}})
return A.j($async$Xx,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.Su.prototype={
AN(d,e){return this.aCY(0,e)},
aCY(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AN=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cNY())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fP(e.h(0,"video"),"facingMode")
e.cj(0,"video",new B.aS4())
e.cj(0,"audio",new B.aS5())}catch(a0){A.q5("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f3(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fO(s,new B.aS6(r))
J.fP(e.h(0,"audio"),"optional")
J.nf(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bp(a0)
A.q5("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c2(e)
x=10
return A.c(A.dB(o.getUserMedia(h.a(n)),h),$async$AN)
case 10:m=a2
i=m
h=i.id
v=new B.pb(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dB(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$AN)
case 11:l=a2
h=l
g=h.id
v=new B.pb(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$AN,w)},
GP(d){return this.aCk(d)},
aCk(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$GP=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c2(d)
n=y.m
x=10
return A.c(A.dB(s.getDisplayMedia(n.a(r)),n),$async$GP)
case 10:q=f
n=q
m=n.id
v=new B.pb(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c2(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dB(n.getUserMedia({video:m,audio:l}),y.m),$async$GP)
case 11:p=f
l=p
m=l.id
v=new B.pb(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a8(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$GP,w)}}
B.aee.prototype={
aLt(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bZ(new B.aX8(x)))
w.addEventListener("icecandidate",A.bZ(new B.aX9(x)))
w.addEventListener("iceconnectionstatechange",A.bZ(new B.aXa(x)))
w.onicegatheringstatechange=A.bZ(new B.aXb(x))
w.addEventListener("signalingstatechange",A.bZ(new B.aXc(x)))
if(!$.cbZ())w.addEventListener("connectionstatechange",A.bZ(new B.aXd(x)))
w.addEventListener("negotiationneeded",A.bZ(new B.aXe(x)))
w.addEventListener("track",A.bZ(new B.aXf(x)))},
YF(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createOffer(y.m.a(A.c2(A.y(y.N,y.z)))),y.A),$async$YF)
case 3:t=f
v=new B.Dq(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YF,w)},
YC(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createAnswer(y.m.a(A.c2(A.y(y.N,y.z)))),y.A),$async$YC)
case 3:t=f
v=new B.Dq(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YC,w)},
He(d,e){return this.aE_(0,e)},
aE_(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$He=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$He)
case 2:return A.i(null,w)}})
return A.j($async$He,w)},
Hh(d,e){return this.aEf(0,e)},
aEf(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hh=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Hh)
case 2:return A.i(null,w)}})
return A.j($async$Hh,w)},
Xh(d){return this.bjO(d)},
bjO(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Xh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dB(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Xh)
case 2:return A.i(null,w)}})
return A.j($async$Xh,w)},
R4(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$R4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dB(r.getStats(),y.m),$async$R4)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5m(new B.aXg(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$R4,w)},
aj(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dH(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aj,w)},
Xn(d,e,f){return this.bka(0,e,f)},
bka(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Xn=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeg(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Xn,w)}}
B.aeg.prototype={
a2_(d){return this.bB3(d)},
bB3(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2_,w)},
Hg(d){return this.aE7(d)},
aE7(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Hg=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Z(o).i("ab<1,aq<n,@>>")
n=A.c2(A.E(new A.ab(o,new B.aXl(),n),!0,n.i("aD.E")))
o=n==null?A.c2([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dB(p.setParameters(r),y.X),$async$Hg)
case 7:x=8
return A.c(A.dH(!0,y.y),$async$Hg)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a8(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hg,w)}}
B.c9_.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.UE.prototype={
sayK(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Fj()
if(x!=null)x.style.objectFit=e},
asu(){var x=this,w=x.Fj(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.avq(u,x.z!=null,0,t))},
sB0(d,e){var x,w,v,u,t=this
if(e==null){x=t.Fj()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pV(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.da(x,A.Z(x).i("da<1,aE>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.QS(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.da(x,A.Z(x).i("da<1,aE>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aVn()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Fj()
if(u!=null){u.srcObject=t.x
x=t.Fj()
x.toString
t.ai9(x)}t.sp(0,t.a.bnq(t.z!=null))},
aVn(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Fj(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].Z(0)
q=u.Fj()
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
return A.j($async$l,w)},
iB(d){var x=0,w=A.k(y.H),v=this
var $async$iB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.O8()
$.t7().wF("RTCVideoRenderer-"+v.Q,new B.aXr(v),!0)
return A.i(null,w)}})
return A.j($async$iB,w)},
ai9(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.UG.prototype={
P(){return new B.UH()}}
B.UH.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.a9(0,v.gb5G())
x=v.a
w=x.c
w.as=x.e
w.sayK(0,x.d===D.vS?"contain":"cover")},
b5H(){if(this.c!=null)this.m(new B.aXs())},
l(){if(this.c!=null)this.a7()},
aY(d){var x,w
this.ba(d)
A.dk(A.cP(0,0,10,0),new B.aXu(this))
x=this.a
w=x.c
w.sayK(0,x.d===D.vS?"contain":"cover")},
v(d){return new A.mE(new B.aXt(this),null)}}
B.aak.prototype={
aL_(d,e,f,g){var x=this,w=$.aL
x.a!==$&&A.aM()
x.a=new B.a_v(d,x,new A.bl(new A.aF(w,y.c),y.u),e)
if(f.a.giX())f.a=new B.Wh(g.i("@<0>").aQ(g).i("Wh<1,2>")).i6(f.a)
w=A.i7(null,new B.aLk(f,x),null,!0,g)
x.b!==$&&A.aM()
x.b=w},
aoz(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.aj(0)}}
B.a_v.prototype={
E(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dY(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.aY8(d,e)},
hj(d){return this.dY(d,null)},
aY8(d,e){var x=this
if(x.w){x.a.a.dY(d,e)
return}x.c.kg(d,e)
x.aoA()
x.b.aoz()
x.a.a.aj(0).hl(new B.bjz())},
aj(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aoz()
x.c.d7(0,x.a.a.aj(0))}return x.c.a},
aoA(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dl(0)
return},
$iev:1}
B.agM.prototype={}
B.agN.prototype={}
B.An.prototype={
ajy(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.GO(d,e))
x.aj(0)},
afW(d){var x
if((this.b.b&4)!==0)throw A.l(B.c9G())
x=A.c2(d)
x.toString
this.a.send(x)},
z5(d,e,f){return this.bmz(0,e,f)},
bmz(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$z5=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c9G())
u.aj(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$z5,w)},
$ic9F:1}
B.vi.prototype={}
B.KY.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.KY&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.Go.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Go&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hl(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.GO.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.GO&&e.a===this.a&&e.b===this.b},
gF(d){return A.hl([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Lt.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibv:1}
B.Ls.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.ayJ.prototype={
gkF(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.av0(w,x)}return v},
aKK(d){d.iH(0,new B.ayN(this),new B.ayO(this),y.a)}}
B.av0.prototype={
aj(d){var x=this.b
x.e=x.d=null
return this.aG8(0)}}
B.aik.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibv:1}
B.yn.prototype={
K(){return"RTCSignalingState."+this.b}}
B.UA.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yl.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.o2.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeh.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.ym.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aX5.prototype={}
B.Sv.prototype={}
B.IM.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aS2.prototype={}
B.JL.prototype={}
B.UB.prototype={}
B.c8Z.prototype={}
B.aef.prototype={}
B.JM.prototype={}
B.JK.prototype={}
B.aXh.prototype={}
B.UC.prototype={}
B.aXm.prototype={}
B.Dq.prototype={}
B.WG.prototype={}
B.UD.prototype={}
B.UF.prototype={
avq(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.UF(x,w,v)},
bnq(d){return this.avq(null,d,null,null)},
k(d){var x=this
return A.ac(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(Kv)","bM(JL)","bM(UD)","bM(o2)","~(@)","pb(@)","JK(aE)","aq<n,@>(JM)","bM(c9F)","~(vi)"])
B.b2u.prototype={
$0(){return J.ctq(this.a.bf())},
$S:1}
B.b2v.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bp(v)
this.b.dY(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c3r.prototype={
$1(d){var x,w,v,u=$.ap().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.fl(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:21}
B.c3q.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAe.prototype={
$1(d){if(d==null)return null
return A.c3(J.m(d))},
$S:117}
B.bg_.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfZ())},
$S:0}
B.bfZ.prototype={
$0(){},
$S:0}
B.bfO.prototype={
$1(d){this.a.xL("candidat_ice",d,!1)},
$S:143}
B.bfP.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfN(x))},
$S:0}
B.bfN.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bfQ.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bfR.prototype={
$0(){},
$S:0}
B.bfS.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bfM(x,w))},
$S:37}
B.bfM.prototype={
$0(){return this.a.cx=new A.aN(Date.now(),0,!1).eH(this.b)},
$S:0}
B.bfT.prototype={
$1(d){},
$S:217}
B.bfU.prototype={
$1(d){this.a.xR()},
$S:37}
B.bfq.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xL("annule",C.aT,!1)
x.mh(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bft.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bfu.prototype={
$1(d){this.a.xL("candidat_ice",d,!1)},
$S:143}
B.bfv.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfs(x))},
$S:0}
B.bfs.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bfw.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bfx.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bfy.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bfr(x,w))},
$S:37}
B.bfr.prototype={
$0(){return this.a.cx=new A.aN(Date.now(),0,!1).eH(this.b)},
$S:0}
B.bfz.prototype={
$1(d){},
$S:217}
B.bfA.prototype={
$1(d){this.a.xR()},
$S:37}
B.bfW.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.VH()},
$S:39}
B.bfX.prototype={
$1(d){this.a.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bfp.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfK.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfL.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bfH.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aN(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bfI.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bfJ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).c7()},
$S:7}
B.bfV.prototype={
$1(d){return A.y(y.N,y.z)},
$S:194}
B.bfl.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bfi.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bfj.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bfk.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bfo.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bfh.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.el,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.el,x,x,x),x,C.q,x,x,x,C.D)
return A.bx(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bff(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bfg(v,d),x,x)],y.p),D.re,u,x,w)},
$S:6}
B.bff.prototype={
$0(){return A.O(this.a,!1).c7()},
$S:0}
B.bfg.prototype={
$0(){var x,w,v=null
A.wA(new A.qo(this.a))
x=this.b
A.O(x,!1).c7()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.I(A.K(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bfm.prototype={
$0(){},
$S:0}
B.bfn.prototype={
$0(){},
$S:0}
B.bfC.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c7()
x.I0()},
$S:0}
B.bfD.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c7()
x.I2()},
$S:0}
B.bfE.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c7()
x.HH()},
$S:0}
B.bfF.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).OY().bj(0,new B.bfB(x),y.H)},
$S:0}
B.bfB.prototype={
$1(d){return this.a.aq0()},
$S:10}
B.bfG.prototype={
$1(d){return A.eV(!0,A.F(this.a,C.n,C.f,C.H),C.O,!0)},
$S:83}
B.bfY.prototype={
$2(d,e){if(!d)this.a.KE()},
$S:205}
B.bR0.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cjO(A.a2(u,u,C.k,u,u,new A.ai(u,u,A.bX(C.v.b6(t*(1-s)),3),u,u,u,C.aY),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a2(u,u,C.k,u,u,new A.ai(u,u,A.bX(C.v,2),u,u,u,C.aY),u,w,u,u,u,u,u,w)
e.toString
return A.eX(C.a0,A.a([s,w,e],y.p),C.i,C.by,u)},
$S:1152}
B.c3U.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1153}
B.b1j.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b1k.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aTx(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b1l.prototype={
$1(d){var x
if(d===D.Qc){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b1i.prototype={
$0(){var x=this.a
if(x.ay){x.DX()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aDw.prototype={
$1(d){return this.a.a7N()},
$S:23}
B.aDx.prototype={
$0(){var x=this.a
if(!x.e)x.HT()},
$S:0}
B.c4z.prototype={
$1(d){return d.length!==0},
$S:8}
B.aSi.prototype={
$1(d){return this.a.push(B.c8q(d))},
$S:23}
B.aSj.prototype={
$1(d){return this.a.push(B.c8q(d))},
$S:23}
B.aSf.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aSg.prototype={
$1(d){},
$S:27}
B.aSh.prototype={
$1(d){},
$S:27}
B.aS4.prototype={
$0(){return!1},
$S:36}
B.aS5.prototype={
$0(){return!1},
$S:36}
B.aS6.prototype={
$1(d){J.fO(d,new B.aS3(this.a))},
$S:143}
B.aS3.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
B.aX8.prototype={
$1(d){},
$S:27}
B.aX9.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.JL(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.aXa.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cNv(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cbZ())switch(w.cx.a){case 0:w.cy=D.Qh
break
case 1:w.cy=D.Qi
break
case 3:w.cy=D.Qj
break
case 5:w.cy=D.Qf
break
case 6:w.cy=D.Qg
break
case 7:w.cy=D.vQ
break
default:break}},
$S:33}
B.aXb.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cNw(w.iceGatheringState)},
$S:33}
B.aXc.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cPW(w.signalingState)},
$S:33}
B.aXd.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cPo(w.connectionState)},
$S:33}
B.aXe.prototype={
$1(d){},
$S:33}
B.aXf.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.c8q(d.track)
w=d.streams
w=y.l.b(w)?w:new A.da(w,A.Z(w).i("da<1,aE>"))
v=J.cs(w,new B.aX7(v),y.h)
u.$1(new B.UD(A.E(v,!0,v.$ti.i("aD.E")),x))}},
$S:27}
B.aX7.prototype={
$1(d){return new B.pb(d,d.id,this.a.as)},
$S:z+7}
B.aXg.prototype={
$2(d,e){var x,w,v=y.M.a(A.FJ(d)),u=A.y(y.N,y.z)
for(x=v.gdZ(v),x=x.ga2(x);x.t();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.WG(d.id,d.type,u))},
$S:1154}
B.aXk.prototype={
$1(d){var x,w="id",v=y.f.a(A.FJ(d)),u=J.di(v)
if(u.ah(v,w))u.j(v,w,C.e.C(A.iC(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JK(x)},
$S:z+8}
B.aXj.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FJ(d.rid),k=d.active,j=d.maxBitrate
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
k=B.coV(p.h(0,"priority"))
l=k==null?D.vR:k
this.a.push(new B.JM(q,r,s,u,t,v,w,x,j,l,B.coV(p.h(0,"networkPriority"))))},
$S:23}
B.aXi.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bo(v)
u=d.parameters
u=u==null?s:A.FJ(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aef())},
$S:23}
B.aXl.prototype={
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
x=$.ct4()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c4H.prototype={
$1(d){return J.ih(self.window.navigator.userAgent,A.bY(d,!1,!1))},
$S:8}
B.aXr.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].Z(0)
C.b.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ai9(t)
v=y.bU.c
w.push(A.hR(t,"canplay",new B.aXn(x),!1,v))
w.push(A.hR(t,"resize",new B.aXo(x),!1,v))
w.push(A.hR(t,"error",new B.aXp(t),!1,v))
w.push(A.hR(t,"ended",new B.aXq(),!1,v))
return t},
$S:145}
B.aXn.prototype={
$1(d){this.a.asu()},
$S:23}
B.aXo.prototype={
$1(d){this.a.asu()},
$S:23}
B.aXp.prototype={
$1(d){var x,w,v=this.a.error
A.q5("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Lt.h(0,A.az(v,"code"))
x.toString
w=!J.q(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nW(x,C.Ls.h(0,A.az(v,"code")),w,null))},
$S:21}
B.aXq.prototype={
$1(d){},
$S:23}
B.aXs.prototype={
$0(){},
$S:0}
B.aXu.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aXt.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aMb("RTCVideoRenderer-"+w.Q)
else w=A.a2(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bA(A.a2(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1155}
B.aLk.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ik(w.glv(w),new B.aLj(v),w.gti())},
$S:0}
B.aLj.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aoA()
x=x.b
x===$&&A.e()
x.aj(0)},
$S:0}
B.bjz.prototype={
$1(d){},
$S:24}
B.aCr.prototype={
$1(d){this.a.d7(0,this.b)},
$S:27}
B.aCs.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Lt("Failed to connect WebSocket"))
else this.b.ajy(1006,"error")},
$S:27}
B.aCt.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cK("data")
if(typeof x==="string")w.b=new B.KY(A.bz(x))
else if(typeof x==="object"&&A.cgR(y.m.a(x),"ArrayBuffer"))w.b=new B.Go(A.IW(y.R.a(x),0,null))
else throw A.l(A.ao("unexpected message type: "+J.aK(x).k(0)))
v.E(0,w.bf())},
$S:21}
B.aCu.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d7(0,this.b)
this.b.ajy(d.code,d.reason)},
$S:27}
B.ayN.prototype={
$1(d){var x=d.b,w=this.a
new A.d3(x,A.x(x).i("d3<1>")).di(new B.ayK(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d3(x,A.x(x).i("d3<1>")).bwd(new B.ayL(d),new B.ayM(w,d))
w.f.dl(0)},
$S:z+10}
B.ayK.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.KY
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Go
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.GO){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aj(0)}}},
$S:z+11}
B.ayL.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.am(B.c9G())
s=A.c2(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.afW(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.afW(new Uint8Array(A.bu(u)))
break $label1$1}t=A.b2("Cannot send "+J.aK(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a8(r) instanceof B.Ls))throw r}},
$S:17}
B.ayM.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.z5(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.Ls))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.ayO.prototype={
$1(d){var x,w=d instanceof A.Xr?d:new B.aik(J.m(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hj(w)
v=v.a
v===$&&A.e()
v.aj(0)},
$S:33};(function aliases(){var x=B.Hq.prototype
x.aG8=x.aj
x=B.a4Z.prototype
x.aJW=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ZN.prototype,"gasm","asn",2)
w(v,"gapE","KE",0)
w(v,"gaq_","aq0",1)
w(v,"gaiv","Su",0)
w(v,"gaiu","St",0)
w(v,"gais","BC",0)
w(v,"gait","I0",0)
w(v,"gaix","Sv",0)
w(v,"gaoJ","b6Y",1)
x(v=B.a7L.prototype,"gbbf","bbg",6)
w(v,"gb9p","a7N",1)
w(B.UE.prototype,"gec","l",0)
w(B.UH.prototype,"gb5G","b5H",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a7,[B.Hq,B.aAc,B.Kv,B.a84,B.b1h,B.a7L,B.abG,B.aX5,B.Sv,B.IM,B.aS2,B.UB,B.UC,B.aXm,B.agN,B.a_v,B.agM,B.An,B.vi,B.Lt,B.aik,B.JL,B.c8Z,B.aef,B.JM,B.JK,B.aXh,B.Dq,B.WG,B.UD,B.UF])
v(B.Wh,A.h1)
w(A.Ay,[B.b2u,B.c3q,B.bg_,B.bfZ,B.bfP,B.bfN,B.bfQ,B.bfR,B.bfM,B.bfq,B.bft,B.bfv,B.bfs,B.bfw,B.bfx,B.bfr,B.bfp,B.bfK,B.bfL,B.bfH,B.bfI,B.bfl,B.bfi,B.bfj,B.bfk,B.bfo,B.bff,B.bfg,B.bfm,B.bfn,B.bfC,B.bfD,B.bfE,B.bfF,B.b1i,B.aDx,B.aS4,B.aS5,B.aXs,B.aXu,B.aLk,B.aLj,B.ayM])
w(A.qp,[B.b2v,B.c3r,B.aAe,B.bfO,B.bfS,B.bfT,B.bfU,B.bfu,B.bfy,B.bfz,B.bfA,B.bfW,B.bfX,B.bfJ,B.bfV,B.bfh,B.bfB,B.bfG,B.c3U,B.b1j,B.b1k,B.b1l,B.aDw,B.c4z,B.aSi,B.aSj,B.aSf,B.aSg,B.aSh,B.aS6,B.aX8,B.aX9,B.aXa,B.aXb,B.aXc,B.aXd,B.aXe,B.aXf,B.aX7,B.aXk,B.aXj,B.aXi,B.aXl,B.c4H,B.aXr,B.aXn,B.aXo,B.aXp,B.aXq,B.bjz,B.aCr,B.aCs,B.aCt,B.aCu,B.ayN,B.ayK,B.ayL,B.ayO])
w(A.a1,[B.wO,B.MX,B.UG])
w(A.a4,[B.ZN,B.a4Z,B.UH])
w(A.PA,[B.bfY,B.bR0,B.aS3,B.aXg,B.aXt])
w(A.Y,[B.akK,B.YG,B.zl])
v(B.apJ,B.a4Z)
v(B.aX6,B.aX5)
v(B.pb,B.Sv)
v(B.ace,B.IM)
v(B.Su,B.aS2)
v(B.aee,B.UB)
v(B.aeg,B.UC)
v(B.c9_,B.aXm)
v(B.UE,A.dM)
w(B.agN,[B.aak,B.ayJ])
w(B.vi,[B.KY,B.Go,B.GO])
v(B.Ls,B.Lt)
v(B.av0,B.Hq)
w(A.amp,[B.yn,B.UA,B.yl,B.o2,B.aeh,B.ym])
x(B.a4Z,A.eW)})()
A.auD(b.typeUniverse,JSON.parse('{"Hq":{"ev":["1"]},"Wh":{"h1":["1","2"],"h1.S":"1","h1.T":"2"},"MX":{"a1":[],"o":[]},"wO":{"a1":[],"o":[]},"ZN":{"a4":["wO"]},"akK":{"Y":[],"o":[]},"YG":{"Y":[],"o":[]},"zl":{"Y":[],"o":[]},"apJ":{"a4":["MX"]},"pb":{"Sv":[]},"ace":{"IM":[]},"aee":{"UB":[]},"aeg":{"UC":[]},"UE":{"dM":["UF"],"b1":[]},"UG":{"a1":[],"o":[]},"UH":{"a4":["UG"]},"a_v":{"ev":["1"]},"An":{"c9F":[]},"KY":{"vi":[]},"Go":{"vi":[]},"GO":{"vi":[]},"Lt":{"bv":[]},"Ls":{"bv":[]},"av0":{"ev":["@"]},"aik":{"bv":[]}}'))
A.clj(b.typeUniverse,JSON.parse('{"Hq":1,"a_v":1,"agN":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("An"),L:x("bv"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<aq<n,L>>"),t:x("B<aq<n,@>>"),Q:x("B<IM>"),B:x("B<aef>"),O:x("B<JM>"),o:x("B<WG>"),d:x("B<jG<@>>"),s:x("B<n>"),p:x("B<o>"),r:x("B<a7?>"),m:x("aE"),M:x("Sc<a7?,a7?>"),l:x("G<aE>"),F:x("G<aq<n,@>>"),J:x("G<WG>"),j:x("G<@>"),I:x("G<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Sv"),G:x("IM"),h:x("pb"),R:x("qY"),a:x("bM"),K:x("a7"),W:x("JK"),Y:x("UB"),e:x("UC"),v:x("Dq"),Z:x("agM<a7?>"),N:x("n"),i:x("rA"),k:x("fN"),D:x("vi"),U:x("af<n>"),g:x("de<Kv>"),n:x("de<~>"),V:x("bl<An>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("ZU<aE>"),C:x("pU<aE>"),cF:x("aF<An>"),c:x("aF<@>"),d4:x("aF<~>"),q:x("Fk"),y:x("L"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("aq<n,@>?"),X:x("a7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.re=new A.R(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.aeB=new B.a84(C.c1)
D.ahX=new A.S(8,20,8,20)
D.anD=new A.ew(1,C.be,C.wH,null)
D.CJ=new A.a9(57639,"MaterialIcons",null,!1)
D.aqF=new A.a9(58337,"MaterialIcons",null,!1)
D.aqG=new A.a9(58341,"MaterialIcons",null,!1)
D.aqN=new A.a9(58721,"MaterialIcons",null,!0)
D.aqS=new A.a9(58888,"MaterialIcons",null,!1)
D.aqU=new A.a9(59048,"MaterialIcons",null,!1)
D.aqV=new A.a9(59049,"MaterialIcons",null,!1)
D.atp=new A.ar(C.o1,null,C.h,null,null)
D.ato=new A.ar(C.o1,28,C.h,null,null)
D.aqZ=new A.a9(61044,"MaterialIcons",null,!1)
D.atA=new A.ar(D.aqZ,null,C.h,null,null)
D.CX=new A.a9(58923,"MaterialIcons",null,!1)
D.atD=new A.ar(D.CX,null,C.h,null,null)
D.atC=new A.ar(D.CX,20,C.h,null,null)
D.aHZ=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.FS=A.a(x([]),y.Q)
D.LL=new A.fL("FlutterWebRTC.Method",C.bm,null)
D.b4k=new B.o2(0,"RTCIceConnectionStateNew")
D.b4l=new B.o2(1,"RTCIceConnectionStateChecking")
D.b4m=new B.o2(2,"RTCIceConnectionStateCompleted")
D.b4n=new B.o2(3,"RTCIceConnectionStateConnected")
D.b4o=new B.o2(4,"RTCIceConnectionStateCount")
D.Qc=new B.o2(5,"RTCIceConnectionStateFailed")
D.b4p=new B.o2(6,"RTCIceConnectionStateDisconnected")
D.Qd=new B.o2(7,"RTCIceConnectionStateClosed")
D.Qe=new B.UA(0,"RTCIceGatheringStateNew")
D.b4q=new B.UA(1,"RTCIceGatheringStateGathering")
D.b4r=new B.UA(2,"RTCIceGatheringStateComplete")
D.vQ=new B.yl(0,"RTCPeerConnectionStateClosed")
D.Qf=new B.yl(1,"RTCPeerConnectionStateFailed")
D.Qg=new B.yl(2,"RTCPeerConnectionStateDisconnected")
D.Qh=new B.yl(3,"RTCPeerConnectionStateNew")
D.Qi=new B.yl(4,"RTCPeerConnectionStateConnecting")
D.Qj=new B.yl(5,"RTCPeerConnectionStateConnected")
D.Qk=new B.ym(0,"veryLow")
D.vR=new B.ym(1,"low")
D.Ql=new B.ym(2,"medium")
D.Qm=new B.ym(3,"high")
D.b4s=new B.yn(0,"RTCSignalingStateStable")
D.b4t=new B.yn(1,"RTCSignalingStateHaveLocalOffer")
D.b4u=new B.yn(2,"RTCSignalingStateHaveRemoteOffer")
D.b4v=new B.yn(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b4w=new B.yn(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Qn=new B.yn(5,"RTCSignalingStateClosed")
D.b4x=new B.UF(0,0,0)
D.vS=new B.aeh(0,"RTCVideoViewObjectFitContain")
D.Qo=new B.aeh(1,"RTCVideoViewObjectFitCover")
D.xa=new A.A(!0,C.aG,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bcu=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.caP=null
$.ckh=!1
$.cip=1
$.cQk=A.V(["very-low",D.Qk,"low",D.vR,"medium",D.Ql,"high",D.Qm],y.N,A.aA("ym"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cU8","ay4",()=>new B.aX6())
x($,"cSb","cbZ",()=>C.c.q(A.az(A.az(A.az(A.cbD(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cZh","ct4",()=>A.V([D.Qk,"very-low",D.vR,"low",D.Ql,"medium",D.Qm,"high"],A.aA("ym"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"52+BdLFYPQsBGcT+yjAT0QHUNk4=");